
import Footer from "../../components/common/Footer";
import FrequentlyQuestion from "../../components/common/FrequentlyQuestion";

import MortgageHero from "./components/MortgageHero";
import WhyChooseUs from "./components/WhyChooseUs";
import HowItWorks from "./components/HowItWorks";
import FindMortgage from "./components/FindMortgage";
import Testimonials from "./components/Testimonials";
import LearnMore from "./components/LearnMore";
import MortgageFooter from "./components/MortgageFooter";

function MortgagePage() {
  return (
    <div>
      <MortgageHero />
      <WhyChooseUs />
      <HowItWorks />
      <FindMortgage />

      {/* FAQ data will come from the backend */}
      <FrequentlyQuestion questions={[]} />

      <Testimonials />
      <LearnMore />
      <MortgageFooter />
      <Footer />
    </div>
  );
}

export default MortgagePage;
