export interface ClientStory {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  clientName: string;
  industry: string;
  coverImage: string;
  resultImages?: string[];
  createdAt: Date;
  updatedAt: Date;
  published: boolean;
  views: number;
  likes: number;
}
