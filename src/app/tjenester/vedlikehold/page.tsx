import { VedlikeholdSide } from "@/components/sider/vedlikehold/page";
import { serviceMetadata } from "@/components/tjenester/pages";

export const metadata = serviceMetadata("vedlikehold");

export default function Page() {
  return <VedlikeholdSide />;
}
