"use client";

import { useStore, type Screen } from "@/store";
import { Navbar } from "@/components/shared/navbar";
import { CampaignBuilderSidebar } from "@/components/sidebar/campaign-builder";
import { DiscoverScreen } from "@/components/discover/discover-screen";
import { ShortlistScreen } from "@/components/shortlist/shortlist-screen";
import { SendRequestScreen } from "@/components/send-request/send-request-screen";
import { ChatScreen } from "@/components/chat/chat-screen";
import { ExecutionScreen, PaymentScreen } from "@/components/execution/execution-screens";
import { CampaignListScreen } from "@/components/discover/campaign-list-screen";
import { SettingsScreen } from "@/components/discover/settings-screen";
import { AnalyticsScreen } from "@/components/discover/analytics-screen";

const SIDEBAR_SCREENS: Screen[] = ["discover", "shortlist"];

export default function BusinessPage() {
  const { screen, setScreen } = useStore();

  const handleFindCreators = () => setScreen("discover");
  const showSidebar = SIDEBAR_SCREENS.includes(screen);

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
          {screen === "campaigns"     && <CampaignListScreen />}
          {screen === "settings"      && <SettingsScreen />}
          {screen === "analytics"     && <AnalyticsScreen />}
        </main>
      </div>
    </div>
  );
}
