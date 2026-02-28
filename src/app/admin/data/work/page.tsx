"use client";

import WorkExperienceCard from "@/components/admin/workExperience/WorkExperienceCard";
import { Button } from "@/components/ui/button";
import { WorkExperienceResponse } from "@/models/workExperience";
import { getAllWorkExperiences } from "@/services/workExperienceService";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

export default function AdminDataWorkPage() {
  const { data, isLoading, isError, error } = useQuery<
    WorkExperienceResponse[]
  >({
    queryKey: ["getAllWorkExperiences"],
    queryFn: getAllWorkExperiences,
  });

  if (isLoading) return <div>Loading</div>;
  if (isError) return <div>{error.message}</div>;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-semibold">Work Experience</div>
        <Link href={"/admin/data/work/add"}>
          <Button>Add Experience</Button>
        </Link>
      </div>
      <div className="flex flex-col gap-2">
        {data &&
          data.map((work, index) => (
            <WorkExperienceCard key={index} {...work} />
          ))}
      </div>
    </div>
  );
}
