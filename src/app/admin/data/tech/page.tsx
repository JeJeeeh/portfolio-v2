"use client";

import AdminTechStackCategoryCard from "@/components/admin/techStackCategory/TechStackCategoryCard";
import { TechStackCategoryResponse } from "@/models/techStackCategory";
import { getAllTechStackCategories } from "@/services/techStackCategoriesService";
import { useQuery } from "@tanstack/react-query";

export default function AdminDataTechPage() {
  const { data, isLoading, isError, error } = useQuery<
    TechStackCategoryResponse[]
  >({
    queryKey: ["getAllTechStackCategories"],
    queryFn: getAllTechStackCategories,
  });

  if (isLoading) return <div>Loading</div>;
  if (isError) return <div>{error.message}</div>;

  return (
    <div className="flex flex-col gap-4">
      <div className="text-2xl font-semibold">Tech Stack Categories</div>
      <div className="flex flex-col gap-2">
        {data &&
          data.map((category, index) => (
            <AdminTechStackCategoryCard key={index} {...category} />
          ))}
      </div>
    </div>
  );
}
