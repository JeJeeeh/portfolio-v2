import axiosInstance from "@/lib/axios";
import { Certification } from "@/models/certification";

export async function getAllCertifications() {
  const res = await axiosInstance.get("/certifications");

  return res.data;
}

export async function addCertification(req: Certification) {
  const res = await axiosInstance.post("/certifications", req);

  return res.data;
}
