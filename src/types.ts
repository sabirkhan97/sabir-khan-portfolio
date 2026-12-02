export type Project = {
  id: string;
  name: string;
  image: string;
  description: string;
  link: string;
  tags: string[];
  featured?: boolean;
  previewMode?: 'iframe' | 'image';
};