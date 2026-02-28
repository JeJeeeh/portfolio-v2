import axiosInstance from "@/lib/axios";
import { Project } from "@/models/project";

export async function getAllProjects() {
  const res = await axiosInstance.get("/projects");

  return res.data;
}

export async function addProject(req: Project) {
  const res = await axiosInstance.post("/projects", req);

  return res.data;
}
