import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services id="services" />
      <WhyUs id="why-us" />
      <Process id="process" />
      <Portfolio id="portfolio" />
      <Testimonials />
      <CTA id="contact" />
    </>
  );
}
