import { TechStackCategoryResponse } from "@/models/techStackCategory";
import Link from "next/link";

export default function AdminTechStackCategoryCard(
  category: TechStackCategoryResponse
) {
  return (
    <Link href={`/admin/data/tech/${category.slug}`}>
      <div className="px-2 py-3 rounded-md border-1 border-muted">
        <div>{category.name}</div>
      </div>
    </Link>
  );
}
