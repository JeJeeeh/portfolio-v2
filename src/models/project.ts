export interface Project {
  name: string;
  slug: string;
  techstacks: string[];
  introduction: string;
  description: string;
  imageUrl: string | null;
}

export interface ProjectResponse {
  id: string;
  name: string;
  slug: string;
  techstacks: string[];
  tags: string[];
  introduction: string;
  description: string;
  imageUrl: string | null;
}
