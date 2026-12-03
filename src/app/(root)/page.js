import Image from "next/image";
import HeroSection from "../../features/home/components/HeroSection/HeroSection";
import Destinations from "../../features/home/components/Destinations/Destinations";
import PopularVillas from "@/features/home/components/PopularVillas/PopularVillas";

export default function Home() {
  return (
   <>
       <HeroSection />
       <Destinations/>
       <PopularVillas/>
   </>

  );
}
