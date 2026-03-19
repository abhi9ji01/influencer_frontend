"use client";

// import { Navbar } from "@/components/shared/navbar";
import { useStore } from "@/store";
import { Navbar } from "@/components/shared/navbar";
import { CampaignBuilderSidebar } from "@/components/sidebar/campaign-builder";
import { DiscoverScreen } from "@/components/discover/discover-screen";
import { ShortlistScreen } from "@/components/shortlist/shortlist-screen";
import { SendRequestScreen } from "@/components/send-request/send-request-screen";
import { ChatScreen } from "@/components/chat/chat-screen";
import { ExecutionScreen, PaymentScreen } from "@/components/execution/execution-screens";

// Screens that show the left sidebar
const SIDEBAR_SCREENS = ["discover", "shortlist"];

export default function AppPage() {
  const { screen, setScreen, commitCampaign } = useStore();

  const showSidebar = SIDEBAR_SCREENS.includes(screen);

  const handleFindCreators = () => {
    setScreen("discover");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        {showSidebar && (
          <CampaignBuilderSidebar onFindCreators={handleFindCreators} />
        )}
        <main className="flex-1 min-w-0 overflow-auto">
          {screen === "discover"      && <DiscoverScreen />}
          {screen === "shortlist"     && <ShortlistScreen />}
          {screen === "send_request"  && <SendRequestScreen />}
          {screen === "chat"          && <ChatScreen />}
          {screen === "payment"       && <PaymentScreen />}
          {screen === "execution"     && <ExecutionScreen />}
        </main>
      </div>
    </div>
  );
}
