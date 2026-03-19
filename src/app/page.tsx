"use client";

import { useStore } from "@/store";
import { Navbar } from "@/components/shared/navbar";
import { CampaignBuilderSidebar } from "@/components/sidebar/campaign-builder";
import { DiscoverScreen } from "@/components/discover/discover-screen";
import { ShortlistScreen } from "@/components/shortlist/shortlist-screen";
import { SendRequestScreen } from "@/components/send-request/send-request-screen";
import { ChatScreen } from "@/components/chat/chat-screen";
import { ExecutionScreen, PaymentScreen } from "@/components/execution/execution-screens";

// Influencer components
import { InfluencerNavbar } from "@/components/influencer/influencer-navbar";
import { DashboardScreen } from "@/components/influencer/dashboard-screen";
import { RequestsScreen } from "@/components/influencer/requests-screen";
import { InfluencerChatScreen } from "@/components/influencer/influencer-chat-screen";
import { UploadScreen } from "@/components/influencer/upload-screen";
import { EarningsScreen } from "@/components/influencer/earnings-screen";
import { ProfileScreen } from "@/components/influencer/profile-screen";

// Screens that show the left sidebar (business side only)
const SIDEBAR_SCREENS = ["discover", "shortlist"];

export default function AppPage() {
  const { role, screen, setScreen, infScreen } = useStore();

  const handleFindCreators = () => {
    setScreen("discover");
  };

  // ── Influencer View ──────────────────────────────────────
  if (role === "creator") {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <InfluencerNavbar />
        <div className="flex flex-1 overflow-hidden">
          <main className="flex-1 min-w-0 overflow-auto">
            {infScreen === "inf_dashboard" && <DashboardScreen />}
            {infScreen === "inf_requests"  && <RequestsScreen />}
            {infScreen === "inf_chat"      && <InfluencerChatScreen />}
            {infScreen === "inf_upload"    && <UploadScreen />}
            {infScreen === "inf_earnings"  && <EarningsScreen />}
            {infScreen === "inf_profile"   && <ProfileScreen />}
          </main>
        </div>
      </div>
    );
  }

  // ── Business View ────────────────────────────────────────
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
        </main>
      </div>
    </div>
  );
}

