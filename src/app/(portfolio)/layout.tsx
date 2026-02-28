import RootClient from "@/components/layout/RootClient";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootClient>{children}</RootClient>;
}
