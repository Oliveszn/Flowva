import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RewardCard from "./RewardCard";

// const rewardsData = [
//   {
//     icon: "💸",
//     title: "$5 Bank Transfer",
//     description: "The $5 equivalent will be transferred to your bank account.",
//     points: 5000,
//     status: "Locked",
//   },
//   {
//     icon: "💸",
//     title: "$5 PayPal International",
//     description: "Receive a $5 PayPal balance transfer directly to your PayPal account email.",
//     points: 5000,
//     status: "Locked",
//   },
//   {
//     icon: "🎁",
//     title: "$5 Virtual Visa Card",
//     description: "Use your $5 prepaid card to shop anywhere Visa is accepted online.",
//     points: 5000,
//     status: "Locked",
//   },
//   {
//     icon: "🎁",
//     title: "$5 Apple Gift Card",
//     description: "Redeem this $5 Apple Gift Card for apps, games, music, movies, and more on the App Store and iTunes.",
//     points: 5000,
//     status: "Locked",
//   },
//   {
//     icon: "🎁",
//     title: "$5 Google Play Card",
//     description: "Use this $5 Google Play Gift Card to purchase apps, games, movies, books, and more on the Google Play Store.",
//     points: 5000,
//     status: "Locked",
//   },
//   {
//     icon: "🎁",
//     title: "$5 Amazon Gift Card",
//     description: "Get a $5 digital gift card to spend on your favorite tools or platforms.",
//     points: 5000,
//     status: "Locked",
//   },
//   {
//     icon: "🎁",
//     title: "$10 Amazon Gift Card",
//     description: "Get a $10 digital gift card to spend on your favorite tools or platforms.",
//     points: 10000,
//     status: "Locked",
//   },
//   {
//     icon: "📚",
//     title: "Free Udemy Course",
//     description: "Coming Soon!",
//     points: 0,
//     status: "Coming Soon",
//   },
// ];
type RewardStatus = "Locked" | "Unlocked" | "Coming Soon";

const rewardsData: {
  icon: string;
  title: string;
  description: string;
  points: number;
  status: RewardStatus;
}[] = [
  {
    icon: "💸",
    title: "$5 Bank Transfer",
    description: "The $5 equivalent will be transferred to your bank account.",
    points: 5000,
    status: "Locked",
  },
  {
    icon: "💸",
    title: "$5 PayPal International",
    description:
      "Receive a $5 PayPal balance transfer directly to your PayPal account email.",
    points: 5000,
    status: "Locked",
  },
  {
    icon: "🎁",
    title: "$5 Virtual Visa Card",
    description:
      "Use your $5 prepaid card to shop anywhere Visa is accepted online.",
    points: 5000,
    status: "Locked",
  },
  {
    icon: "🎁",
    title: "$5 Apple Gift Card",
    description:
      "Redeem this $5 Apple Gift Card for apps, games, music, movies, and more on the App Store and iTunes.",
    points: 5000,
    status: "Locked",
  },
  {
    icon: "🎁",
    title: "$5 Google Play Card",
    description:
      "Use this $5 Google Play Gift Card to purchase apps, games, movies, books, and more on the Google Play Store.",
    points: 5000,
    status: "Locked",
  },
  {
    icon: "🎁",
    title: "$5 Amazon Gift Card",
    description:
      "Get a $5 digital gift card to spend on your favorite tools or platforms.",
    points: 5000,
    status: "Locked",
  },
  {
    icon: "🎁",
    title: "$10 Amazon Gift Card",
    description:
      "Get a $10 digital gift card to spend on your favorite tools or platforms.",
    points: 10000,
    status: "Locked",
  },
  {
    icon: "📚",
    title: "Free Udemy Course",
    description: "Coming Soon!",
    points: 0,
    status: "Coming Soon",
  },
];

const RedeemRewards = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filterRewards = () => {
    switch (activeTab) {
      case "locked":
        return rewardsData.filter((r) => r.status === "Locked");
      case "unlocked":
        return rewardsData.filter((r) => r.status === "Unlocked");
      case "coming":
        return rewardsData.filter((r) => r.status === "Coming Soon");
      default:
        return rewardsData;
    }
  };

  return (
    <div className="mt-4">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Rewards</TabsTrigger>
          <TabsTrigger value="locked">Locked</TabsTrigger>
          <TabsTrigger value="unlocked">Unlocked</TabsTrigger>
          <TabsTrigger value="coming">Coming Soon</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {filterRewards().map((reward) => (
              <RewardCard key={reward.title} {...reward} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RedeemRewards;
