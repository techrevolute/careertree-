
import React, { useState, useEffect, useRef } from 'react';
import { JournalEntry } from '../types';
import { JournalIcon, MicIcon, StopIcon } from './IconComponents';

// Web Speech API interfaces
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

declare global {
  interface Window {
    SpeechRecognition: { new (): SpeechRecognition };
    webkitSpeechRecognition: { new (): SpeechRecognition };
  }
}

interface MyProgressDiaryProps {
  entries: JournalEntry[];
  onSave: (text: string) => void;
}

const MyProgressDiary: React.FC<MyProgressDiaryProps> = ({ entries, onSave }) => {
    const [text, setText] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<SpeechRecognition | null>(null);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn("Speech recognition not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-IN';

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            let interimTranscript = '';
            let finalTranscript = '';
            for (let i = 0; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
             setText(text + finalTranscript + interimTranscript);
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            console.error("Speech recognition error", event.error);
            setIsListening(false);
        };
        
        recognition.onend = () => {
            setIsListening(false);
        };

        recognitionRef.current = recognition;
    }, [text]);

    const handleListen = () => {
        if (isListening) {
            recognitionRef.current?.stop();
        } else {
            recognitionRef.current?.start();
        }
        setIsListening(!isListening);
    };

    const handleSave = async () => {
        if(!text.trim()) return;
        setIsSaving(true);
        if(isListening) {
          recognitionRef.current?.stop();
          setIsListening(false);
        }
        await onSave(text);
        setText("");
        setIsSaving(false);
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg mt-10">
            <div className="flex items-center gap-3 mb-4">
                <JournalIcon className="w-8 h-8 text-rose-500" />
                <h2 className="text-2xl font-bold text-gray-700">My Progress Diary</h2>
            </div>
            <p className="text-gray-600 mb-4">Reflect on your interests. What did you enjoy today? What new skill are you curious about? Use your voice or type below. Our AI will help find patterns.</p>
            <div className="relative">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Today I felt connected to..."
                    className="w-full p-3 pr-12 border border-gray-300 rounded-lg h-28 focus:ring-2 focus:ring-rose-400"
                    disabled={isSaving}
                />
                <button onClick={handleListen} className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}>
                    {isListening ? <StopIcon className="w-5 h-5"/> : <MicIcon className="w-5 h-5"/>}
                </button>
            </div>
            <button onClick={handleSave} disabled={isSaving || !text.trim()} className="mt-3 bg-rose-500 text-white font-bold py-2 px-6 rounded-full shadow-lg transition-all duration-300 disabled:bg-gray-300 hover:bg-rose-600">
                {isSaving ? "Analyzing..." : "Save & Analyze"}
            </button>

            <div className="mt-6">
                <h3 className="font-bold text-gray-700 mb-3">Past Entries:</h3>
                <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                    {entries.length === 0 && <p className="text-gray-500 text-sm">Your diary is empty. Write your first entry to get started!</p>}
                    {entries.map(entry => (
                        <div key={entry.id} className="bg-rose-50 p-3 rounded-lg">
                            <p className="text-gray-800 text-sm">{entry.text}</p>
                            <p className="text-rose-700 font-semibold text-xs mt-2">✨ AI Reflection: {entry.analysis}</p>
                            <p className="text-gray-400 text-xs text-right mt-1">{new Date(entry.date).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MyProgressDiary;
