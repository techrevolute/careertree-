
import React, { useState, useCallback, useEffect, useRef } from 'react';
import IntroPage from './components/IntroPage';
import WelcomePage from './components/WelcomePage';
import HomePage from './components/HomePage';
import QuizChoicePage from './components/QuizChoicePage';
import QuizPage from './components/QuizPage';
import TextQuizPage from './components/TextQuizPage';
import ResultsPage from './components/ResultsPage';
import ComparisonPage from './components/ComparisonPage';
import PathMapPage from './components/PathMapPage';
import ExplorePage from './components/ExplorePage';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Loader from './components/common/Loader';
import { Answer, Career, Page, RIASEC, RIASECScores, ComparisonData, PathMapData, JournalEntry, Stream, Interest, TextAnswer, ChatMessage } from './types';
import { getCareerMatches, getCareerComparison, getCareerPath, analyzeJournalEntry, startAppChat } from './services/geminiService';
import { BackIcon } from './components/IconComponents';
import { Chat } from '@google/genai';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.INTRO);
  const [userStream, setUserStream] = useState<Stream | null>(null);
  const [userInterest, setUserInterest] = useState<Interest | null>(null);
  const [answers, setAnswers] = useState<(Answer | TextAnswer)[]>([]);
  const [riasecScores, setRiasecScores] = useState<RIASECScores | null>(null);
  const [careerResults, setCareerResults] = useState<Career[]>([]);
  const [comparisonCareers, setComparisonCareers] = useState<Career[]>([]);
  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null);
  const [pathMapCareer, setPathMapCareer] = useState<Pick<Career, 'name'> | null>(null);
  const [pathMapData, setPathMapData] = useState<PathMapData | null>(null);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // Chatbot state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatSending, setIsChatSending] = useState(false);
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    // This can run on start, it doesn't affect page flow
    const savedJournal = localStorage.getItem('careerTreePlusJournal');
    if(savedJournal) {
      try {
        setJournalEntries(JSON.parse(savedJournal));
      } catch(e) {
        console.error("Failed to parse saved journal entries:", e);
        localStorage.removeItem('careerTreePlusJournal');
      }
    }

    // Initialize chat only once
    if (!chatRef.current) {
        chatRef.current = startAppChat();
        setChatMessages([
            { role: 'model', text: "Hi there! I'm Career Talk, your friendly robot guide. How can I help you on your career journey today? ✨" }
        ]);
    }
  }, []);

  const handleSendChatMessage = async (message: string) => {
    if (!message.trim() || !chatRef.current || isChatSending) return;

    const userMessage: ChatMessage = { role: 'user', text: message };
    setChatMessages(prev => [...prev, userMessage]);
    setIsChatSending(true);

    try {
        const response = await chatRef.current.sendMessage({ message });
        const botMessage: ChatMessage = { role: 'model', text: response.text };
        setChatMessages(prev => [...prev, botMessage]);
    } catch (e) {
        console.error("Chatbot error:", e);
        const errorMessage: ChatMessage = { role: 'model', text: "Oops! I'm having a little trouble connecting right now. Please try again in a moment." };
        setChatMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsChatSending(false);
    }
  };

  const handleIntroComplete = () => {
    const savedResults = localStorage.getItem('careerTreePlusResults');
    if (savedResults) {
      try {
        const { scores, careers } = JSON.parse(savedResults);
        if (scores && careers) {
            setRiasecScores(scores);
            setCareerResults(careers);
            setCurrentPage(Page.RESULTS);
            return;
        }
      } catch (e) {
        console.error("Failed to parse saved results:", e);
        localStorage.removeItem('careerTreePlusResults');
      }
    }
    // If no saved results, go to the regular welcome page.
    setCurrentPage(Page.WELCOME);
  };

  const handleWelcomeComplete = () => {
    setCurrentPage(Page.HOME);
  };
  
  const handleHomeContinue = (stream: Stream, interest: Interest) => {
    setUserStream(stream);
    setUserInterest(interest);
    setCurrentPage(Page.QUIZ_CHOICE);
  }

  const handleQuizComplete = useCallback(async (finalAnswers: (Answer | TextAnswer)[]) => {
    setAnswers(finalAnswers);
    setIsLoading(true);
    setCurrentPage(Page.RESULTS);
    setError(null);

    const scores: RIASECScores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    finalAnswers.forEach(answer => {
      scores[answer.selected]++;
    });
    
    setRiasecScores(scores);

    const sortedRiasec = (Object.keys(scores) as RIASEC[]).sort((a, b) => scores[b] - scores[a]);
    const hollandCode = sortedRiasec.slice(0, 3).join('') as string;

    try {
      const careers = await getCareerMatches(hollandCode, scores, userStream, userInterest);
      setCareerResults(careers);
      localStorage.setItem('careerTreePlusResults', JSON.stringify({ scores, careers }));
    } catch (e) {
      setError('Could not fetch career matches. The AI might be busy, please try restarting the quiz.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [userStream, userInterest]);
  
  const handleStartComparison = useCallback(async (careersToCompare: Career[]) => {
    if (careersToCompare.length !== 2) return;
    setComparisonCareers(careersToCompare);
    setIsLoading(true);
    setComparisonData(null);
    setCurrentPage(Page.COMPARISON);
    setError(null);
    try {
      const data = await getCareerComparison(careersToCompare[0].name, careersToCompare[1].name);
      setComparisonData(data);
    } catch (e) {
      setError('Could not fetch career comparison. Please try again later.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleViewPath = useCallback(async (career: Pick<Career, 'name'>) => {
    setPathMapCareer(career);
    setIsLoading(true);
    setPathMapData(null);
    setCurrentPage(Page.PATH_MAP);
    setError(null);
    try {
      const data = await getCareerPath(career.name);
      setPathMapData(data);
    } catch (e) {
      setError('Could not fetch career path. Please try again later.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSaveJournalEntry = useCallback(async (entryText: string) => {
    const analysis = await analyzeJournalEntry(entryText);
    const newEntry: JournalEntry = {
        id: Date.now(),
        text: entryText,
        analysis,
        date: new Date().toISOString(),
    };
    setJournalEntries(prev => {
        const updatedEntries = [newEntry, ...prev];
        localStorage.setItem('careerTreePlusJournal', JSON.stringify(updatedEntries));
        return updatedEntries;
    });
  }, []);

  const handleBackToResults = () => {
    setCurrentPage(Page.RESULTS);
    setComparisonCareers([]);
    setComparisonData(null);
    setPathMapCareer(null);
    setPathMapData(null);
    setError(null);
  };
  
  const handleBackToHome = () => {
    setCurrentPage(Page.HOME);
    setError(null);
  }

  const handleRestart = () => {
    localStorage.removeItem('careerTreePlusResults');
    localStorage.removeItem('careerTreePlusJournal');
    setCurrentPage(Page.HOME);
    setAnswers([]);
    setRiasecScores(null);
    setCareerResults([]);
    setComparisonCareers([]);
    setComparisonData(null);
    setPathMapCareer(null);
    setPathMapData(null);
    setJournalEntries([]);
    setError(null);
    setUserStream(null);
    setUserInterest(null);
  };
  
  const renderPage = () => {
    if (isLoading && (currentPage === Page.COMPARISON || currentPage === Page.PATH_MAP)) {
        return <div className="w-full min-h-screen flex items-center justify-center"><Loader /></div>;
    }
    if (error && !isLoading) {
        return (
            <div className="w-full min-h-screen flex flex-col items-center justify-center text-center p-4">
                <h2 className="text-2xl font-bold text-red-500 mb-4">Oops! Something went wrong.</h2>
                <p className="text-gray-600 mb-6 max-w-md">{error}</p>
                <button onClick={handleRestart} className="flex items-center gap-2 px-6 py-2 bg-indigo-500 text-white rounded-lg shadow-md hover:bg-indigo-600 transition-colors">
                    <BackIcon className="w-5 h-5" />
                    Start Over
                </button>
            </div>
        );
    }

    switch (currentPage) {
      case Page.INTRO:
        return <IntroPage onComplete={handleIntroComplete} />;
      case Page.WELCOME:
        return <WelcomePage onBegin={handleWelcomeComplete} />;
      case Page.HOME:
        return <HomePage onContinue={handleHomeContinue} onExplore={() => setCurrentPage(Page.EXPLORE)} />;
      case Page.QUIZ_CHOICE:
        return <QuizChoicePage onChoice={(type) => setCurrentPage(type === 'image' ? Page.QUIZ : Page.TEXT_QUIZ)} onBack={handleBackToHome} />;
      case Page.QUIZ:
        return <QuizPage onQuizComplete={handleQuizComplete} />;
      case Page.TEXT_QUIZ:
        return <TextQuizPage onQuizComplete={handleQuizComplete} />;
      case Page.RESULTS:
        return (
          <ResultsPage
            scores={riasecScores}
            careers={careerResults}
            onCompare={handleStartComparison}
            onViewPath={handleViewPath}
            onRestart={handleRestart}
            isLoading={isLoading}
            error={error}
            journalEntries={journalEntries}
            onSaveJournalEntry={handleSaveJournalEntry}
          />
        );
      case Page.COMPARISON:
          return (
              <ComparisonPage 
                  careers={comparisonCareers}
                  comparisonData={comparisonData}
                  onBack={handleBackToResults}
              />
          );
      case Page.PATH_MAP:
        return (
          <PathMapPage 
            career={pathMapCareer}
            pathData={pathMapData}
            onBack={handleBackToResults}
          />
        );
      case Page.EXPLORE:
        return <ExplorePage onBack={handleBackToHome} onViewPath={handleViewPath} />;
      default:
        return <IntroPage onComplete={handleIntroComplete} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-gray-800 flex flex-col">
      <main className="flex-grow">
        {renderPage()}
      </main>
      {currentPage !== Page.INTRO && currentPage !== Page.WELCOME && <Footer />}
      {currentPage !== Page.INTRO && currentPage !== Page.WELCOME && (
        <Chatbot
            isOpen={isChatOpen}
            onToggle={() => setIsChatOpen(!isChatOpen)}
            messages={chatMessages}
            onSendMessage={handleSendChatMessage}
            isSending={isChatSending}
        />
      )}
    </div>
  );
};

export default App;