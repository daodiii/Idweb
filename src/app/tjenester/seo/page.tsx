import { SeoPage } from "@/components/sider/seo/seo-page";
import { serviceMetadata } from "@/components/tjenester/pages";

export const metadata = serviceMetadata("seo");

export default function Page() {
  return <SeoPage />;
}
