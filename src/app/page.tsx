import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import RackReel from "@/components/RackReel";
import Story from "@/components/Story";
import Inside from "@/components/Inside";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Navigation />
      <main>
        <Hero />
        <Ticker />
        <RackReel />
        <Story />
        <Inside />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
