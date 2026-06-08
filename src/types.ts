export type LeadStatus =
  | "not_contacted"
  | "drafted"
  | "sent"
  | "replied"
  | "follow_up"
  | "closed"
  | "lost";

export type Lead = {
  id: string;
  businessName: string;
  category: string;
  city: string;
  instagram: string;
  facebook: string;
  website: string;
  whatsapp: string;
  lastActiveDate: string;
  followerCount: number | null;
  evidenceOfPain: string;
  exactCustomerQuote: string;
  currentOrderFlow: string;
  websiteQualityScore: number;
  opportunityScore: number;
  bestOfferAngle: string;
  personalizedDmDraft: string;
  status: LeadStatus;
  nextAction: string;
  notes: string;
};
