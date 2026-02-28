export interface TechStack {
  name: string;
  slug: string;
  categoryId: string;
  icon: string;
}

export interface TechStackResponse {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  icon: string;
  order: number;
}
