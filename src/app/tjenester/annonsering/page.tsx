import { AnnonseringPage } from "@/components/sider/annonsering/annonsering-page";
import { serviceMetadata } from "@/components/tjenester/pages";

export const metadata = serviceMetadata("annonsering");

export default function Page() {
  return <AnnonseringPage />;
}
