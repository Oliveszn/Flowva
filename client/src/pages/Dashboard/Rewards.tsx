import RedeemRewards from "@/components/dashboard/Rewards/RedeemRewards";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

const Rewards = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList>
        <TabsTrigger value="earn">Earn Points</TabsTrigger>
        <TabsTrigger value="redeem">Redeem Rewards</TabsTrigger>
      </TabsList>

      <TabsContent value="earn">
        <p>This is the content for Tab One</p>
      </TabsContent>

      <TabsContent value="redeem">
        <RedeemRewards />
      </TabsContent>
    </Tabs>
  );
};

export default Rewards;
