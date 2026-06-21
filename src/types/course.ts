export interface Category {
  _id: string;
  name: string;
}

export interface Course {
  _id: string;
  title: string;
  description: string;
  image?: string;
  duration?: string;
  students?: number;
  level?: string;
  language?: string;
  details?: string;
  learn: string[];

  category: string | Category;
}