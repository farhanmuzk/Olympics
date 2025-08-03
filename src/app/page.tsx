


import Navbar from "@/components/navigation/navbarLandingPage";
import { HeroSection } from "@/containers/landing-page/hero-section";
import BentoGridPage from "@/containers/landing-page/info-section";


export default function Home() {
  return (
    <>
    <Navbar />
    <HeroSection />
    <BentoGridPage />
    </>
  );
}
