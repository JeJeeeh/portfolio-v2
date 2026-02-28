import AdminTechStackCategoryClient from "./_components/AdminTechStackCategoryClient";

export default async function AdminDataTechStackCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  return <AdminTechStackCategoryClient category={category} />;
}
