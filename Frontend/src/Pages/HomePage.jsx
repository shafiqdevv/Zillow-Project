import Footer from "../components/common/Footer";
import HeroSection from "../components/Home/HeroSection";
import LastSection from "../components/Home/LastSection";
import Section1 from "../components/Home/Section1";
import Section2 from "../components/Home/Section2";
import HomeActionCards from "../components/Home/Section3";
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