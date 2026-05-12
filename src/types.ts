export interface StrategyContent {
  section: string;
  title: string;
  subsections: {
    title: string;
    content: string | string[];
    importance?: string;
    conversionBenefit?: string;
    psychology?: string;
  }[];
}

export interface ComponentProps {
  id?: string;
  className?: string;
}
