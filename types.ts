export enum Page {
  INTRO,
  WELCOME,
  HOME,
  QUIZ_CHOICE,
  QUIZ,
  TEXT_QUIZ,
  RESULTS,
  COMPARISON,
  PATH_MAP,
  EXPLORE
}

export type RIASEC = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export const RIASEC_MAP: { [key in RIASEC]: string } = {
    R: 'Realistic',
    I: 'Investigative',
    A: 'Artistic',
    S: 'Social',
    E: 'Enterprising',
    C: 'Conventional',
};

export type RIASECScores = {
  [key in RIASEC]: number;
};

export interface QuestionOption {
  imageUrl: string;
  riasecType: RIASEC;
  label: string;
}

export interface Question {
  id: number;
  options: [QuestionOption, QuestionOption, QuestionOption, QuestionOption, QuestionOption];
}

export interface TextQuestion {
    id: number;
    text: string;
    options: { text: string, riasecType: RIASEC }[];
}

export interface Answer {
  questionId: number;
  selected: RIASEC;
}

export interface TextAnswer {
    questionId: number;
    selected: RIASEC;
}

export type MatchStrength = 'Strong Match' | 'Neutral Fit' | 'Poor Fit';

export interface Career {
  name: string;
  description: string;
  keySkills: string[];
  educationPaths: string[];
  salaryRangeInLakhs: string;
  growthScope: string;
  whyThisCareer: string;
  matchStrength: MatchStrength;
  riasecType: string;
}

export interface ComparisonMetric {
    name: string;
    career1Value: string;
    career2Value: string;
}

export interface ComparisonData {
    comparison: ComparisonMetric[];
}

export interface PathMapStep {
    step: number;
    title: string;
    description: string;
    exams: string[];
    skills: string[];
}

export interface PathMapData {
    name: string;
    description: string;
    studyPath: string;
    careerFlow: string[];
    path: PathMapStep[];
}

export interface JournalEntry {
    id: number;
    text: string;
    analysis: string;
    date: string;
}

export enum Stream {
    Science = 'Science',
    Commerce = 'Commerce',
    Arts = 'Arts',
    Other = 'Other'
}

export enum Interest {
    Technology = 'Technology',
    Creativity = 'Creativity',
    People = 'Helping People',
    Business = 'Business',
    Nature = 'Nature & Outdoors',
    Other = 'Other'
}

export interface ExplorerCareer {
    name: string;
    stream: Stream[];
    interest: Interest[];
    description: string;
    salaryRangeInLakhs: string;
}

export interface Leader {
    name: string;
    bio: string;
    achievement: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}