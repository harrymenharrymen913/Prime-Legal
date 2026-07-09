export interface PracticeArea {
  id: string;
  title: string;
  icon: string;
  shortDescription: string;
  longDescription: string;
  keyServices: string[];
}

export interface Attorney {
  name: string;
  position: string;
  bio: string;
  longBio: string;
  email: string;
  linkedin: string;
  phone: string;
  images: {
    blueSuit: string;
    greyThinking: string;
    greyCrossed: string;
  };
  education: string[];
  admissions: string[];
  memberships: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}
