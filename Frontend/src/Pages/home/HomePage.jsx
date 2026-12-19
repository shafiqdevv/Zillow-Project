import Footer from "../../components/common/Footer";
import HeroSection from "./components/HeroSection";
import LastSection from "./components/LastSection";
import Section1 from "./components/Section1";
import Section2 from "./components/Section2";
import HomeActionCards from "./components/Section3";
function HomePage() {
  return (
    <>
      <HeroSection />
      <Section1 />
      <Section2 />
      <HomeActionCards />
      <LastSection />
      <Footer />
    </>
  );
}
export default HomePage;