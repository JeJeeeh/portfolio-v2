export interface Certification {
  name: string;
  title: string;
  description: string;
  link: string;
  year: string;
}

export interface CertificationResponse {
  id: string;
  name: string;
  title: string;
  description: string;
  link: string;
  year: string;
  enabled: boolean;
}
