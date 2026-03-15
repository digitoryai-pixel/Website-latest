import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Problem from "@/components/Problem";
import ChaosToClarity from "@/components/ChaosToClarity";
import Philosophy from "@/components/Philosophy";
import HowItWorks from "@/components/HowItWorks";
import Partnership from "@/components/Partnership";
import Outcomes from "@/components/Outcomes";
import RestaurantTypes from "@/components/RestaurantTypes";
import FounderPhilosophy from "@/components/FounderPhilosophy";
import DemoCTA from "@/components/DemoCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SocialProof />
      <Problem />
      <ChaosToClarity />
      <Philosophy />
      <HowItWorks />
      <Partnership />
      <Outcomes />
      <RestaurantTypes />
      <FounderPhilosophy />
      <DemoCTA />
      <Footer />
    </>
  );
}
