import axiosInstance from "@/lib/axios";
import { TechStackCategory } from "@/models/techStackCategory";

export async function getAllTechStackCategories() {
  const res = await axiosInstance.get("/categories");

  return res.data;
}

export async function addTechStackCategory(req: TechStackCategory) {
  const res = await axiosInstance.post("/categories", req);

  return res.data;
}
