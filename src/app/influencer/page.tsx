"use client";

import { useStore } from "@/store";
import { InfluencerNavbar } from "@/components/influencer/influencer-navbar";
import { DashboardScreen } from "@/components/influencer/dashboard-screen";
import { RequestsScreen } from "@/components/influencer/requests-screen";
import { InfluencerChatScreen } from "@/components/influencer/influencer-chat-screen";
import { UploadScreen } from "@/components/influencer/upload-screen";
import { EarningsScreen } from "@/components/influencer/earnings-screen";
import { ProfileScreen } from "@/components/influencer/profile-screen";
import { CalendarScreen } from "@/components/influencer/calendar-screen";
import { CreatorAnalyticsScreen } from "@/components/influencer/creator-analytics-screen";

export default function InfluencerPage() {
  const { infScreen } = useStore();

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
          {infScreen === "inf_calendar"  && <CalendarScreen />}
          {infScreen === "inf_analytics" && <CreatorAnalyticsScreen />}
        </main>
      </div>
    </div>
  );
}
