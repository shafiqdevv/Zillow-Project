import Footer from "../components/common/Footer";
import FrequentlyQuestion from "../components/common/FrequentlyQuestion";

import AgentDirectoryLinks from "../components/findAnAgent/AgentDirectoryLinks";
import AgentListings from "../components/findAnAgent/AgentListings";
import GetHelpAgent from "../components/findAnAgent/GetHelpAgent";
import HeroAgent from "../components/findAnAgent/HeroAgent";
import agentQuestions from "../components/findAnAgent/agentQuestionsData";
import AreYouReal from "../components/findAnAgent/areYouReal";

function FindAnAgent() {
  return (
    <>
      <HeroAgent />
      <AgentListings/>
      <GetHelpAgent/>
      <FrequentlyQuestion questions={agentQuestions}/>
      <AreYouReal/>
      <AgentDirectoryLinks/>
      <Footer/>
    </>
  );
}

export default FindAnAgent;