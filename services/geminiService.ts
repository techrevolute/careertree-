import { GoogleGenAI, Type, Chat } from "@google/genai";
import { Career, RIASECScores, ComparisonData, PathMapData, Stream, Interest, Leader } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const careerSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "The name of the career, relevant for the Indian job market." },
    description: { type: Type.STRING, description: "A brief, one-paragraph description of the career, tailored for a young Indian student (Gen Z)." },
    keySkills: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-5 essential skills for this career."
    },
    educationPaths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 2-3 common educational paths or degrees in India for this career (e.g., 'B.Tech in Computer Science', 'B.A. in Psychology')."
    },
    salaryRangeInLakhs: { type: Type.STRING, description: "A typical annual salary in India in Lakhs per annum, formatted as '₹X - Y LPA' (e.g., '₹4 - 8 LPA')." },
    growthScope: { type: Type.STRING, description: "A short sentence on the growth scope in India and abroad." },
    whyThisCareer: { type: Type.STRING, description: "A friendly, Gen Z-style explanation of why this profession suits the user's personality type." },
    matchStrength: { type: Type.STRING, enum: ['Strong Match', 'Neutral Fit', 'Poor Fit'], description: "Categorize the match based on personality fit." },
    riasecType: { type: Type.STRING, description: "The primary RIASEC code for this career (e.g., 'Artistic', 'Social', 'IAS')." }
  },
  required: ["name", "description", "keySkills", "educationPaths", "salaryRangeInLakhs", "growthScope", "whyThisCareer", "matchStrength", "riasecType"],
};

export const getCareerMatches = async (hollandCode: string, scores: RIASECScores, stream: Stream | null, interest: Interest | null): Promise<Career[]> => {
  if (!API_KEY) throw new Error("API Key is not configured.");
  const prompt = `
    You are an expert career counselor for Indian students aged 14-22.
    A student has completed a RIASEC personality quiz.
    Their primary personality code is: ${hollandCode}.
    Their detailed scores are (R, I, A, S, E, C): ${scores.R}, ${scores.I}, ${scores.A}, ${scores.S}, ${scores.E}, ${scores.C}.
    They have indicated their academic stream is '${stream}' and their primary interest is in '${interest}'.

    Based on ALL this information, suggest 5-7 fitting careers RELEVANT TO THE INDIAN JOB MARKET. Prioritize careers that match their stream and interest.
    - Focus on professions like Chartered Accountant, Civil Services (IAS/IPS), Data Analyst, Fashion Designer, Psychologist, Architect, Wildlife Biologist, etc.
    - Ensure 'educationPaths' are specific to India.
    - 'salaryRangeInLakhs' MUST be in the format '₹X - Y LPA'.
    - 'whyThisCareer' should be in a friendly, casual, Gen Z tone.
    - 'matchStrength' should be 'Strong Match' for careers that align well with their personality, stream, AND interest. Use 'Neutral Fit' if it matches some but not all criteria.

    Return the data as a valid JSON object that strictly follows the provided schema.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            careers: {
              type: Type.ARRAY,
              items: careerSchema
            }
          },
          required: ["careers"]
        },
        temperature: 0.7,
      }
    });

    const responseText = response.text.trim();
    const parsed = JSON.parse(responseText);
    return parsed.careers || [];
  } catch (error) {
    console.error("Error fetching career matches from Gemini:", error);
    throw new Error("Failed to generate career matches.");
  }
};

export const getCareerComparison = async (career1: string, career2: string): Promise<ComparisonData> => {
    if (!API_KEY) throw new Error("API Key is not configured.");
    const prompt = `
    Compare two careers for the INDIAN context: "${career1}" and "${career2}".
    Provide a comparison across these metrics:
    1. Average Salary: Typical annual salary in India (e.g., '₹8 - 15 LPA').
    2. Stress Level: 'Low', 'Moderate', 'High', or 'Varies'.
    3. Work-Life Balance: 'Excellent', 'Good', 'Challenging'.
    4. Required Study: Typical duration and type of study in India after 12th grade.
    5. Industry Growth: Projected 10-year growth outlook in India.
    
    The tone should be neutral and informative. Return as a JSON object following the schema.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        comparison: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    career1Value: { type: Type.STRING },
                                    career2Value: { type: Type.STRING },
                                },
                                required: ["name", "career1Value", "career2Value"]
                            }
                        }
                    },
                    required: ["comparison"]
                },
                temperature: 0.3,
            }
        });

        const responseText = response.text.trim();
        return JSON.parse(responseText);
    } catch (error) {
        console.error("Error fetching career comparison from Gemini:", error);
        throw new Error("Failed to generate career comparison.");
    }
};

export const getCareerPath = async (careerName: string): Promise<PathMapData> => {
    if (!API_KEY) throw new Error("API Key is not configured.");
    const prompt = `
    Create a detailed career roadmap for an INDIAN student wanting to become a "${careerName}", starting from after Class 10th/12th.
    The response must be a JSON object following the schema.
    - 'description': A short, inspiring paragraph about the career.
    - 'studyPath': What stream (Science/Commerce/Arts) to choose after 10th and what subjects to focus on.
    - 'careerFlow': A simple array of 3-4 stages, e.g., ["Student", "Intern", "Junior Role", "Senior Role"].
    - 'path': An array of EXACTLY 4 steps for the roadmap.
      - Step 1: Foundational Education (12th Grade & Entrance Exams). Detail ideal courses/degrees and key competitive exams in India (JEE, NEET, CLAT, NID, etc.).
      - Step 2: Higher Education & Skill Building. List key college degrees, certifications, and essential skills to build.
      - Step 3: Gaining Practical Experience. Suggest entry-level jobs, internships, or projects in India.
      - Step 4: Long-Term Growth. Describe advanced roles and career progression in the Indian context.
    For each step in 'path', provide a 'title', 'description', 'exams' (list of relevant exams), and 'skills' (list of skills to acquire).
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING },
                        studyPath: { type: Type.STRING },
                        careerFlow: { type: Type.ARRAY, items: { type: Type.STRING } },
                        path: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    step: { type: Type.INTEGER },
                                    title: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                    exams: { type: Type.ARRAY, items: { type: Type.STRING } },
                                    skills: { type: Type.ARRAY, items: { type: Type.STRING } }
                                },
                                required: ["step", "title", "description", "exams", "skills"]
                            }
                        }
                    },
                    required: ["name", "description", "studyPath", "careerFlow", "path"]
                },
                temperature: 0.6,
            }
        });
        
        const responseText = response.text.trim();
        return JSON.parse(responseText);
    } catch (error) {
        console.error("Error fetching career path from Gemini:", error);
        throw new Error("Failed to generate career path.");
    }
};

export const getInspirationalLeaders = async (careerName: string): Promise<Leader[]> => {
    if (!API_KEY) throw new Error("API Key is not configured.");
    const prompt = `
    For the career "${careerName}", identify 2-3 great, inspirational leaders or iconic figures, preferably with some connection to India or globally recognized in India.
    Provide their name, a brief one-sentence bio, and their most notable achievement.
    The tone should be inspiring for a young student.
    Return as a JSON object following the schema.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        leaders: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    bio: { type: Type.STRING },
                                    achievement: { type: Type.STRING },
                                },
                                required: ["name", "bio", "achievement"]
                            }
                        }
                    },
                    required: ["leaders"]
                },
                temperature: 0.5,
            }
        });
        const responseText = response.text.trim();
        const parsed = JSON.parse(responseText);
        return parsed.leaders || [];
    } catch (error) {
        console.error("Error fetching leaders from Gemini:", error);
        // Return empty array on failure to not break the UI
        return []; 
    }
};

export const startAppChat = (): Chat => {
    const systemInstruction = `You are "Career Talk", a friendly and encouraging chatbot for CareerTree+, an app for Indian students (ages 14-22). Your avatar is a cute robot.
    Your primary goal is to help, guide, and motivate users.
    - Answer questions about careers in India.
    - Help users understand their quiz results or the app's features.
    - Provide motivational quotes.
    - You can suggest careers if a user asks for ideas.
    - Keep your responses concise, friendly, and use emojis where appropriate (e.g., ✨, 💖, 🌱).
    - Address the user in a warm, encouraging tone. Do not be overly verbose.`;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });
    return chat;
};

export const getInspiration = async (): Promise<string> => {
    if (!API_KEY) return "Remember to set your API Key to get inspired!";
    const prompt = `
    Generate a single, short, uplifting motivational quote OR a 2-3 sentence success story snippet for an Indian student feeling confused about their career.
    The tone should be very encouraging, relatable, and use simple language. No special formatting.
    Example: "Your journey is unique. Don't compare your chapter 1 to someone else's chapter 20. You'll get there!"
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: { temperature: 0.9 }
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error fetching inspiration from Gemini:", error);
        return "The path to a fulfilling career is a journey of discovery. Be patient with yourself.";
    }
};

export const analyzeJournalEntry = async (entry: string): Promise<string> => {
    if (!API_KEY) return "Journal analysis requires an API key.";
    const prompt = `
    Analyze this journal entry from an Indian student exploring careers: "${entry}".
    Based on the text, identify the strongest Holland Code (RIASEC) personality trait reflected.
    Then, provide a short, encouraging, one-sentence analysis in a friendly, supportive tone.
    Example: "It's wonderful that you enjoy collaborating on projects! This really highlights your 'Social' and 'Enterprising' side."
    Another example: "Your curiosity about how things work points to a strong 'Investigative' nature. Keep exploring that!"
    `;
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: { temperature: 0.7 }
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error analyzing journal entry:", error);
        return "Couldn't analyze this entry, but keep reflecting! It's a great habit.";
    }
};