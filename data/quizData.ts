
import { Question, RIASEC } from '../types';

// Using picsum.photos with specific seeds to get consistent "random" images.
// Each question now has 5 options.
// RIASEC types are now single letters for brevity.
export const quizQuestions: Question[] = [
  {
    id: 1,
    options: [
      { imageUrl: 'https://picsum.photos/seed/q1a/400/300', riasecType: 'R', label: "Building Something" },
      { imageUrl: 'https://picsum.photos/seed/q1b/400/300', riasecType: 'I', label: "Lab Work" },
      { imageUrl: 'https://picsum.photos/seed/q1c/400/300', riasecType: 'A', label: "Painting a Mural" },
      { imageUrl: 'https://picsum.photos/seed/q1d/400/300', riasecType: 'S', label: "Helping a Friend" },
      { imageUrl: 'https://picsum.photos/seed/q1e/400/300', riasecType: 'E', label: "Leading a Team" },
    ],
  },
  {
    id: 2,
    options: [
      { imageUrl: 'https://picsum.photos/seed/q2a/400/300', riasecType: 'E', label: "Negotiating a Deal" },
      { imageUrl: 'https://picsum.photos/seed/q2b/400/300', riasecType: 'C', label: "Organizing Files" },
      { imageUrl: 'https://picsum.photos/seed/q2c/400/300', riasecType: 'R', label: "Working on a Car" },
      { imageUrl: 'https://picsum.photos/seed/q2d/400/300', riasecType: 'I', label: "Analyzing Data" },
      { imageUrl: 'https://picsum.photos/seed/q2e/400/300', riasecType: 'S', label: "Community Service" },
    ],
  },
  {
    id: 3,
    options: [
      { imageUrl: 'https://picsum.photos/seed/q3a/400/300', riasecType: 'A', label: "Playing an Instrument" },
      { imageUrl: 'https://picsum.photos/seed/q3b/400/300', riasecType: 'S', label: "Teaching a Class" },
      { imageUrl: 'https://picsum.photos/seed/q3c/400/300', riasecType: 'E', label: "Selling a Product" },
      { imageUrl: 'https://picsum.photos/seed/q3d/400/300', riasecType: 'C', label: "Creating a Schedule" },
      { imageUrl: 'https://picsum.photos/seed/q3e/400/300', riasecType: 'R', label: "Working with Animals" },
    ],
  },
  {
    id: 4,
    options: [
      { imageUrl: 'https://picsum.photos/seed/q4a/400/300', riasecType: 'R', label: "Gardening" },
      { imageUrl: 'https://picsum.photos/seed/q4b/400/300', riasecType: 'A', label: "Designing a Logo" },
      { imageUrl: 'https://picsum.photos/seed/q4c/400/300', riasecType: 'S', label: "Counseling Session" },
      { imageUrl: 'https://picsum.photos/seed/q4d/400/300', riasecType: 'C', label: "Proofreading a Document" },
      { imageUrl: 'https://picsum.photos/seed/q4e/400/300', riasecType: 'I', label: "Solving a Complex Puzzle" },
    ],
  },
  {
    id: 5,
    options: [
      { imageUrl: 'https://picsum.photos/seed/q5a/400/300', riasecType: 'I', label: "Using a Microscope" },
      { imageUrl: 'https://picsum.photos/seed/q5b/400/300', riasecType: 'E', label: "Public Speaking" },
      { imageUrl: 'https://picsum.photos/seed/q5c/400/300', riasecType: 'C', label: "Data Entry" },
      { imageUrl: 'https://picsum.photos/seed/q5d/400/300', riasecType: 'S', label: "Group Volunteering" },
      { imageUrl: 'https://picsum.photos/seed/q5e/400/300', riasecType: 'A', label: "Editing a Video" },
    ],
  },
  {
    id: 6,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q6a/400/300', riasecType: 'R', label: "Operating Machinery" },
        { imageUrl: 'https://picsum.photos/seed/q6b/400/300', riasecType: 'I', label: "Library Research" },
        { imageUrl: 'https://picsum.photos/seed/q6c/400/300', riasecType: 'A', label: "Photography" },
        { imageUrl: 'https://picsum.photos/seed/q6d/400/300', riasecType: 'E', label: "Pitching an Idea" },
        { imageUrl: 'https://picsum.photos/seed/q6e/400/300', riasecType: 'C', label: "Managing a Budget" },
    ],
  },
  {
    id: 7,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q7a/400/300', riasecType: 'S', label: "Nursing Care" },
        { imageUrl: 'https://picsum.photos/seed/q7b/400/300', riasecType: 'C', label: "Auditing Accounts" },
        { imageUrl: 'https://picsum.photos/seed/q7c/400/300', riasecType: 'R', label: "Exploring Nature" },
        { imageUrl: 'https://picsum.photos/seed/q7d/400/300', riasecType: 'A', label: "Acting on Stage" },
        { imageUrl: 'https://picsum.photos/seed/q7e/400/300', riasecType: 'I', label: "Studying Maps" },
    ],
  },
  {
    id: 8,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q8a/400/300', riasecType: 'I', label: "Writing Code" },
        { imageUrl: 'https://picsum.photos/seed/q8b/400/300', riasecType: 'E', label: "Managing a Project" },
        { imageUrl: 'https://picsum.photos/seed/q8c/400/300', riasecType: 'S', label: "Working with Children" },
        { imageUrl: 'https://picsum.photos/seed/q8d/400/300', riasecType: 'R', label: "Building Furniture" },
        { imageUrl: 'https://picsum.photos/seed/q8e/400/300', riasecType: 'C', label: "Organizing an Event" },
    ],
  },
  {
    id: 9,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q9a/400/300', riasecType: 'C', label: "Library Organization" },
        { imageUrl: 'https://picsum.photos/seed/q9b/400/300', riasecType: 'A', label: "Fashion Design" },
        { imageUrl: 'https://picsum.photos/seed/q9c/400/300', riasecType: 'S', label: "Team Collaboration" },
        { imageUrl: 'https://picsum.photos/seed/q9d/400/300', riasecType: 'E', label: "Starting a Business" },
        { imageUrl: 'https://picsum.photos/seed/q9e/400/300', riasecType: 'R', label: "Repairing Electronics" },
    ],
  },
  {
    id: 10,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q10a/400/300', riasecType: 'R', label: "Electrical Work" },
        { imageUrl: 'https://picsum.photos/seed/q10b/400/300', riasecType: 'S', label: "Event Planning" },
        { imageUrl: 'https://picsum.photos/seed/q10c/400/300', riasecType: 'C', label: "Following a Plan" },
        { imageUrl: 'https://picsum.photos/seed/q10d/400/300', riasecType: 'I', label: "Medical Diagnosis" },
        { imageUrl: 'https://picsum.photos/seed/q10e/400/300', riasecType: 'A', label: "Creative Writing" },
    ],
  },
  {
    id: 11,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q11a/400/300', riasecType: 'A', label: "Writing Fiction" },
        { imageUrl: 'https://picsum.photos/seed/q11b/400/300', riasecType: 'E', label: "Marketing a Brand" },
        { imageUrl: 'https://picsum.photos/seed/q11c/400/300', riasecType: 'R', label: "Farming" },
        { imageUrl: 'https://picsum.photos/seed/q11d/400/300', riasecType: 'S', label: "Social Work" },
        { imageUrl: 'https://picsum.photos/seed/q11e/400/300', riasecType: 'C', label: "Bookkeeping" },
    ],
  },
  {
    id: 12,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q12a/400/300', riasecType: 'I', label: "Scientific Experiment" },
        { imageUrl: 'https://picsum.photos/seed/q12b/400/300', riasecType: 'C', label: "Quality Control" },
        { imageUrl: 'https://picsum.photos/seed/q12c/400/300', riasecType: 'A', label: "Composing Music" },
        { imageUrl: 'https://picsum.photos/seed/q12d/400/300', riasecType: 'E', label: "Real Estate" },
        { imageUrl: 'https://picsum.photos/seed/q12e/400/300', riasecType: 'S', label: "Customer Service" },
    ],
  },
  {
    id: 13,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q13a/400/300', riasecType: 'S', label: "Physical Therapy" },
        { imageUrl: 'https://picsum.photos/seed/q13b/400/300', riasecType: 'R', label: "Landscaping" },
        { imageUrl: 'https://picsum.photos/seed/q13c/400/300', riasecType: 'E', label: "Fundraising" },
        { imageUrl: 'https://picsum.photos/seed/q13d/400/300', riasecType: 'C', label: "Office Administration" },
        { imageUrl: 'https://picsum.photos/seed/q13e/400/300', riasecType: 'I', label: "Market Research" },
    ],
  },
  {
    id: 14,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q14a/400/300', riasecType: 'C', label: "Archiving Records" },
        { imageUrl: 'https://picsum.photos/seed/q14b/400/300', riasecType: 'I', label: "Weather Forecasting" },
        { imageUrl: 'https://picsum.photos/seed/q14c/400/300', riasecType: 'S', label: "Human Resources" },
        { imageUrl: 'https://picsum.photos/seed/q14d/400/300', riasecType: 'A', label: "Culinary Arts" },
        { imageUrl: 'https://picsum.photos/seed/q14e/400/300', riasecType: 'E', label: "Managing a Store" },
    ],
  },
  {
    id: 15,
    options: [
        { imageUrl: 'https://picsum.photos/seed/q15a/400/300', riasecType: 'E', label: "Stock Trading" },
        { imageUrl: 'https://picsum.photos/seed/q15b/400/300', riasecType: 'R', label: "Being a Pilot" },
        { imageUrl: 'https://picsum.photos/seed/q15c/400/300', riasecType: 'I', label: "Detective Work" },
        { imageUrl: 'https://picsum.photos/seed/q15d/400/300', riasecType: 'C', label: "Technical Writing" },
        { imageUrl: 'https://picsum.photos/seed/q15e/400/300', riasecType: 'A', label: "Interior Design" },
    ],
  },
];
