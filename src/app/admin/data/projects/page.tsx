"use client";

import { Button } from "@/components/ui/button";
import { ProjectResponse } from "@/models/project";
import { getAllProjects } from "@/services/projectService";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

export default function AdminDataProjectsPage() {
  const { data, isLoading, isError, error } = useQuery<ProjectResponse[]>({
    queryKey: ["getAllProjects"],
    queryFn: getAllProjects,
  });

  if (isLoading) return <div>Loading</div>;
  if (isError) return <div>{error.message}</div>;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-semibold">Projects</div>
        <Link href={"/admin/data/projects/add"}>
          <Button>Add Project</Button>
        </Link>
      </div>
      <div className="flex flex-col gap-2">
        {data &&
          data.map((project, index) => <div key={index}>{project.name}</div>)}
      </div>
    </div>
  );
}
