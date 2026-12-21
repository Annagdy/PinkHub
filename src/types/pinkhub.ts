export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  modality: "Remoto" | "Híbrido" | "Presencial";
  contractType: "CLT" | "PJ" | "Estágio" | "Freelance";
  area: string;
  level: "Júnior" | "Pleno" | "Sênior" | "Estágio";
  isWomenFocused: boolean;
  womenFocusTag: string;
  publishedLabel: string;
  publishedAt: string;
  salaryRange: string;
  summary: string;
  aboutWork: string;
  responsibilities: string[];
  requirementsRequired: string[];
  requirementsNiceToHave: string[];
  benefits: string[];
  companyDescription: string;
  applyUrl: string;
  sourceApi: string;
}

export interface TipReference {
  label: string;
  url: string;
}

export interface CareerTip {
  id: string;
  area: string;
  title: string;
  date: string;
  summary: string;
  imageUrl?: string;
  imageAlt: string;
  sourceName?: string;
  externalUrl?: string;
  paragraphs: string[];
  references: TipReference[];
}
