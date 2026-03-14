export type QuestionCategory = 'Coding' | 'Listening' | 'Math' | 'Reading' | 'Aptitude' | 'Speech';

export interface RubricCriterion {
  weight: number;
  description: string;
  maxScore: number;
}

export interface RubricMatrix {
  logic?: RubricCriterion;
  grammar?: RubricCriterion;
  accuracy?: RubricCriterion;
  structure?: RubricCriterion;
  comprehension?: RubricCriterion;
  methodology?: RubricCriterion;
  tone?: RubricCriterion;
  creativity?: RubricCriterion;
}

export interface Question {
  id: string;
  title: string;
  description: string;
  category: QuestionCategory;
  type: string;
  mediaUrl?: string;
  rubricMatrix: RubricMatrix;
  correctReference: string;
}

export interface TestConfig {
  categories: { category: QuestionCategory; count: number }[];
}

export interface TestAssignment {
  email: string;
  testConfig: TestConfig;
  assignedAt: string;
  testName: string;
}

export interface StudentAnswer {
  questionId: string;
  answer: string;
  inputMethod: 'typed' | 'spoken';
}

export interface ScoreBreakdown {
  [criterion: string]: {
    score: number;
    maxScore: number;
    comment: string;
  };
}

export interface EvaluationResult {
  scoreBreakdown: ScoreBreakdown;
  totalScore: number;
  maxTotalScore: number;
  feedback: string;
  improvementHint: string;
}

export interface SubmissionResult {
  questionId: string;
  question: Question;
  studentAnswer: string;
  evaluation: EvaluationResult;
}

export interface TestSubmission {
  email: string;
  submittedAt: string;
  results: SubmissionResult[];
  totalScore: number;
  maxTotalScore: number;
}

export interface PseudoCodeHint {
  hint: string;
  logicCorrection: string;
  isOnTrack: boolean;
}

export type UserRole = 'student' | 'admin';

export interface User {
  email: string;
  name: string;
  role: UserRole;
}
