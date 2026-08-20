export interface PhraseItem {
  id: string;
  phrase: string;
  translationPt: string;
  category: 'interview' | 'error-handling' | 'agile-build' | 'agile-deploy' | 'slack' | 'meeting';
  tag?: string;
  context: string;
  exampleSentence?: string;
  audioText?: string;
  proTip?: string;
}

export interface FalseFriendItem {
  id: string;
  wrong: string;
  correct: string;
  explanationPt: string;
  category: string;
  exampleWrong: string;
  exampleCorrect: string;
}

export interface AgileTerm {
  id: string;
  term: string;
  meaningPt: string;
  stage: 'build' | 'deploy';
  iconName: string;
  exampleDialog: {
    speaker: string;
    text: string;
  }[];
}

export interface CicdStep {
  number: number;
  title: string;
  summary: string;
  detailPt: string;
  actionableExercise: string;
}

export interface UserCustomIntro {
  role: string;
  years: string;
  techStack: string;
}
