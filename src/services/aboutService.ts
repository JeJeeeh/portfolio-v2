import axiosInstance from "@/lib/axios";
import { About } from "@/models/about";

export async function getAbout() {
  const res = await axiosInstance.get("/about");

  return res.data;
}

export async function updateAbout(req: About[]) {
  const res = await axiosInstance.put("/about", req);

  return res.data;
}
