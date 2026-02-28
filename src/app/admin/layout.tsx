import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/features/admin/AdminSidebar";
import AdminLogoutButton from "./_components/LogoutButton";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <div className="flex flex-col space-y-2 w-full">
        <div className="bg-sidebar w-full px-6 py-2 flex flex-row-reverse">
          <AdminLogoutButton />
        </div>
        <div className="px-6 py-2">{children}</div>
      </div>
    </SidebarProvider>
  );
}
