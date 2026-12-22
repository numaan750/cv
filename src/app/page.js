import Main from "@/components/Main";
import HomeStructuredData from "@/components/HomeStructuredData";
import { getHomeMetadata } from "@/lib/homeMetadata";

export const metadata = getHomeMetadata("us", "/");

export default function HomePage() {
  return (
    <>
      <HomeStructuredData locale="us" pagePath="/" />
      <Main />
    </>
  );
}
