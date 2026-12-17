import Footer from "../components/common/Footer";
import HeroSection from "./home/HeroSection";
import LastSection from "./home/LastSection";
import Section1 from "./home/Section1";
import Section2 from "./home/Section2";
import HomeActionCards from "./home/Section3";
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