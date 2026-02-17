export interface PortfolioItem {
  id: string;
  title: string;
  category: 'School' | 'Private' | 'Public';
  description: string;
  imageUrl: string;
  date: string;
}

export interface InquiryForm {
  name: string;
  contact: string;
  type: 'school' | 'private' | 'other';
  message: string;
  file?: File | null;
}