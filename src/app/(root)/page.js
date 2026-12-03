import Image from "next/image";
import HeroSection from "../../features/home/components/HeroSection/HeroSection";
import Destinations from "../../features/home/components/Destinations/Destinations";
import PopularVillas from "@/features/home/components/PopularVillas/PopularVillas";
import WhyVilajo from "@/features/home/components/WhyVilajo/WhyVilajo";
import TravelerReviews from "@/features/home/components/TravelerReviews/TravelerReviews";
import HomeBannerSection from "@/features/home/components/HomeBannerSection/HomeBannerSection";

export default function Home() {
  return (
   <>
       <HeroSection />
       <Destinations/>
       <PopularVillas/>
       <WhyVilajo/>
       <TravelerReviews/>
       <HomeBannerSection/>
   </>

  );
}
