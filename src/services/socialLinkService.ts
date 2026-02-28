import axiosInstance from "@/lib/axios";
import { SocialLink } from "@/models/socialLink";

export async function getSocialLinks() {
  const res = await axiosInstance.get("/socials");

  return res.data;
}

export async function updateSocialLinks(req: SocialLink[]) {
  const res = await axiosInstance.put("/socials", req);

  return res.data;
}
