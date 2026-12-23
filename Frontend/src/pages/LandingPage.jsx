
import Navbar from "../components/layout/Navbar";
import Hero from "../components/landing/Hero";
import ProductShowcase from "../components/landing/ProductShowcase";
import Features from "../components/landing/Features";
import AnalyticsShowcase from "../components/landing/AnalyticsShowcase";
import HowItWorks from "../components/landing/HowItWorks";
import Footer from "../components/layout/Footer";

function LandingPage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductShowcase />
      <Features />
      <AnalyticsShowcase/>
      <HowItWorks/>
      <Footer/>
    </main>
  );
}

export default LandingPage;
