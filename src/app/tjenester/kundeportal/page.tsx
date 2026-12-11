import { KundeportalSide } from "@/components/sider/kundeportal/page";
import { serviceMetadata } from "@/components/tjenester/pages";

export const metadata = serviceMetadata("kundeportal");

export default function Page() {
  return <KundeportalSide />;
}
