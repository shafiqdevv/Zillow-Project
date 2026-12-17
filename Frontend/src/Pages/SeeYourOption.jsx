import Footer from "../components/common/Footer";
import sellQuestions from "../components/SeeYourOption/sellQuestionsDataa";
import BuildSmartSelling from "../components/SeeYourOption/BuildSmartSelling";
import CashOfferSection from "../components/SeeYourOption/CashOfferSection";
import FindYourAgentSection from "../components/SeeYourOption/FindYourAgentSection";
import ForSaleByOwnerSection from "../components/SeeYourOption/ForSaleByOwnerSection";
import PartnerAgentBenefits from "../components/SeeYourOption/PartnerAgentBenefits";
import SellingOptionsHero from "../components/SeeYourOption/SellingOptionsHero";
import SellingPathSection from "../components/SeeYourOption/SellingPathSection";
import SellingResourcesSection from "../components/SeeYourOption/SellingResourcesSection";
import FrequentlyQuestion from "../components/common/FrequentlyQuestion";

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
