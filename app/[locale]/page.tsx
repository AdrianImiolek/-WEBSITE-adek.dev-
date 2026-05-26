import HomeAboutUs from "@/components/home/HomeAboutUs";
import HomeHeroSection from "@/components/home/HomeHeroSection";
import HomeServices from "@/components/home/HomeServices";


export default function WelcomePage() {
  return (
    <>
      <HomeHeroSection />
      <main className="main">
          <HomeAboutUs />
          <HomeServices />
      </main>
    </>
  );
}
