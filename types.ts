export enum CognitivePattern {
  InterpretationBias = "Interpretation Bias",
  Catastrophizing = "Catastrophizing",
  NegativeMetacognition = "Negative Metacognition",
  ShouldStatements = "'Should' Statements",
  Personalization = "Personalization",
  IntoleranceOfUncertainty = "Intolerance of Uncertainty",
  Adaptive = "Adaptive Response",
}

export interface Option {
  text: string;
  score: number;
  pattern: CognitivePattern;
}

export interface Question {
  text: string;
  options: Option[];
}

export interface Answer {
    score: number;
    pattern: CognitivePattern;
}

export interface ResultCategory {
  level: string;
  minScore: number;
  description: string;
  color: string;
  detailedFeedback: string;
}