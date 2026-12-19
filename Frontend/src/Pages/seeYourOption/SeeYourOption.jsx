import Footer from "../../components/common/Footer";
import sellQuestions from "./components/sellQuestionsDataa";
import BuildSmartSelling from "./components/BuildSmartSelling";
import CashOfferSection from "./components/CashOfferSection";
import FindYourAgentSection from "./components/FindYourAgentSection";
import ForSaleByOwnerSection from "./components/ForSaleByOwnerSection";
import PartnerAgentBenefits from "./components/PartnerAgentBenefits";
import SellingOptionsHero from "./components/SellingOptionsHero";
import SellingPathSection from "./components/SellingPathSection";
import SellingResourcesSection from "./components/SellingResourcesSection";
import FrequentlyQuestion from "../../components/common/FrequentlyQuestion";

function SeeYourOptionPage() {
  return (
    <div className="md:px-30">
      <SellingOptionsHero />
      <PartnerAgentBenefits />
      <CashOfferSection />
      <FindYourAgentSection />
      <ForSaleByOwnerSection />
      <SellingResourcesSection />
      <BuildSmartSelling />
      <FrequentlyQuestion questions={sellQuestions} />
      <SellingPathSection />
      <Footer />
    </div>
  );
}

export default SeeYourOptionPage;
