interface Company {
  name: string;
  url: string;
}

interface WorkYear {
  start: number;
  end: number;
}

interface Project {
  title: string;
  description?: string;
}

export interface WorkExperience {
  company: Company;
  position: string;
  workYear: WorkYear;
  project: Project;
}

export interface WorkExperienceResponse {
  id: string;
  company: Company;
  position: string;
  workYear: WorkYear;
  project: Project;
  enabled: boolean;
}
