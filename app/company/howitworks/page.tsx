import HowItWorksHero from "@/components/How-it-works/Hero";
import StepsFlow from "@/components/How-it-works/Stepflow";
import Benefits from "@/components/How-it-works/Benefits";

export const metadata = {
  title: "How It Works | NTANGLENT",
  description: "Learn how NTANGLENT's passwordless authentication works",
};

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHero />
      <StepsFlow />
      <Benefits />
    </>
  );
}