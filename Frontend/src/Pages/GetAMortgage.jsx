import Footer from "../components/common/Footer";
import FrequentlyQuestion from "../components/common/FrequentlyQuestion";

import Find from "../components/GetAMortgage/Find";
import Get from "../components/GetAMortgage/Get";
import HomeLoansFooter from "../components/GetAMortgage/HomeLoansFooter";
import How from "../components/GetAMortgage/How";
import LearnMore from "../components/GetAMortgage/LearnMore";
import Testimonials from "../components/GetAMortgage/Testimonials";
import Why from "../components/GetAMortgage/Why";

import mortgageQuestions from "../components/GetAMortgage/mortgageQuestions";

function GetAMortgage() {
  return (
    <div>
        <Get/>
        <Why/>
        <How/>
        <Find/>
        <FrequentlyQuestion questions={mortgageQuestions} />
        <Testimonials/>
        <LearnMore/>
        <HomeLoansFooter/>
        <Footer/>
    </div>
  );
}

export default GetAMortgage;
