import axiosInstance from "@/lib/axios";
import { TechStack } from "@/models/techStack";

export async function getAllTechStacks() {
  const res = await axiosInstance.get("/techstack");

  return res.data;
}

export async function getTechStacksByCategory(category: string) {
  const res = await axiosInstance.get(`/techstack/search/category/${category}`);

  return res.data;
}

export async function addTechStack(req: TechStack) {
  const res = await axiosInstance.post("/techstack", req);

  return res.data;
}
