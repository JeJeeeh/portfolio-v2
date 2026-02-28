import axiosInstance from "@/lib/axios";
import { WorkExperience } from "@/models/workExperience";

export async function getAllWorkExperiences() {
  const res = await axiosInstance.get("/work");

  return res.data;
}

export async function addWorkExperience(req: WorkExperience) {
  const res = await axiosInstance.post("/work", req);

  return res.data;
}
