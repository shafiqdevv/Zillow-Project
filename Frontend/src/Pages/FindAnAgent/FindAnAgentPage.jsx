
import Footer from "../../components/common/Footer";
import FrequentlyQuestion from "../../components/common/FrequentlyQuestion";

import AgentHero from "./components/AgentHero";
import AgentListings from "./components/AgentListings";
import AgentHelpSection from "./components/AgentHelpSection";
import AreYouReal from "./components/AreYouReal";
import AgentDirectoryLinks from "./components/AgentDirectoryLinks";

function FindAnAgentPage() {
  return (
    <>
      <AgentHero />
      <AgentListings />
      <AgentHelpSection />
      <FrequentlyQuestion questions={[]} />
      <AreYouReal />
      <AgentDirectoryLinks />
      <Footer />
    </>
  );
}

export default FindAnAgentPage;
