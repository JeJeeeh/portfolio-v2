import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const items = [
  {
    groupLabel: "General",
    groupItems: [
      {
        title: "Home",
        url: "/admin",
      },
      {
        title: "About",
        url: "/admin/about",
      },
      {
        title: "Socials",
        url: "/admin/socials",
      },
    ],
  },
  {
    groupLabel: "Data",
    groupItems: [
      {
        title: "Overview",
        url: "/admin/data",
      },
      {
        title: "Work Experiences",
        url: "/admin/data/work",
      },
      {
        title: "Projects",
        url: "/admin/data/projects",
      },
      {
        title: "Tech stacks",
        url: "/admin/data/tech",
      },
      {
        title: "Certifications",
        url: "/admin/data/certifications",
      },
      {
        title: "Education",
        url: "/admin/data/education",
      },
      {
        title: "Languages",
        url: "/admin/data/languages",
      },
      {
        title: "Recommendations",
        url: "/admin/data/recommendations",
      },
    ],
  },
];

export function AdminSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        {items.map((item) => (
          <SidebarGroup key={item.groupLabel}>
            <SidebarGroupLabel>{item.groupLabel}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.groupItems.map((subitem) => (
                  <SidebarMenuItem key={subitem.title}>
                    <SidebarMenuButton asChild>
                      <a href={subitem.url}>
                        <span>{subitem.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
