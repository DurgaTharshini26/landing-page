import Intro from "@/components/About/Intro";
import Mission from "@/components/About/Mision";
import WhoWeAre from "@/components/About/Whoweare";

export const metadata = {
  title: "About Us | NTANGLENT",
  description: "Learn about NTANGLENT's mission to secure digital identities",
};

export default function AboutPage() {
  return (
    <>
      <Intro />
      <Mission />
      <WhoWeAre />
    </>
  );
}