import Navbar from "@/app/components/sections/Navbar";
import Hero from "@/app/components/sections/Hero";
import BrandsStrip from "@/app/components/sections/BrandsStrip";
import Features from "@/app/components/sections/Features";
import Pricing from "@/app/components/sections/Pricing";
import GlobalNetwork from "@/app/components/sections/GlobalNetwork";
import Testimonials from "@/app/components/sections/Testimonials";
import SubscribeBanner from "@/app/components/sections/SubscribeBanner";
import Footer from "@/app/components/sections/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <Hero />
      <BrandsStrip />
      <Features />
      <Pricing />
      <GlobalNetwork />
      <Testimonials />
      <SubscribeBanner />
      <Footer />
    </div>
  );
}
