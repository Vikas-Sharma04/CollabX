import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { getUser, isAuthenticated } from "@/utils/auth";
import { Textarea } from "@/components/ui/textarea";

const CreateCampaign = () => {
  const navigate = useNavigate();
  const user = getUser();

  // ✅ Redirect inside useEffect
  useEffect(() => {
    if (!isAuthenticated() || user?.type !== "brand") {
      navigate("/auth");
    }
  }, [navigate, user]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    goal: "",
    niche: "",
    minFollowers: "",
    maxFollowers: "",
    region: "",
    deliverables: [] as string[],
    budget: "",
    deadline: "",
    hashtags: "",
    mentions: "",
    isInviteOnly: false,
  });

  const niches = ["Fashion", "Tech", "Travel", "Food", "Fitness", "Lifestyle", "Gaming", "Beauty"];
  const deliverables = ["Instagram Post", "Instagram Reel", "YouTube Video", "TikTok Video", "Story", "Review"];
  const regions = ["Global", "North America", "Europe", "Asia", "Australia"];

  const handleDeliverableToggle = (deliverable: string) => {
    setFormData((prev) => ({
      ...prev,
      deliverables: prev.deliverables.includes(deliverable)
        ? prev.deliverables.filter((d) => d !== deliverable)
        : [...prev.deliverables, deliverable],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const campaign = {
      id: Date.now(),
      ...formData,
      brand: user?.profile?.brandName || user?.name || "Unknown Brand",
      logo: user?.avatar || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      status: "active",
      applications: 0,
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    const existingCampaigns = JSON.parse(localStorage.getItem("brand_campaigns") || "[]");
    existingCampaigns.push(campaign);
    localStorage.setItem("brand_campaigns", JSON.stringify(existingCampaigns));

    toast({
      title: "Campaign Created!",
      description: "Your campaign has been published and is now live.",
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Create New Campaign</h1>
          <p className="text-gray-600">Set up your collaboration campaign</p>
        </motion.div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="h-5 w-5 mr-2" />
              Campaign Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Label htmlFor="title">Campaign Title</Label>
                  <Input
                    id="title"
                    placeholder="Summer Fashion Collection Launch"
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your campaign goals and requirements..."
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="niche">Target Niche</Label>
                  <Select
                    value={formData.niche}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, niche: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select niche" />
                    </SelectTrigger>
                    <SelectContent>
                      {niches.map((niche) => (
                        <SelectItem key={niche} value={niche.toLowerCase()}>
                          {niche}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="region">Target Region</Label>
                  <Select
                    value={formData.region}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, region: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      {regions.map((region) => (
                        <SelectItem key={region} value={region.toLowerCase()}>
                          {region}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="minFollowers">Min Followers</Label>
                  <Input
                    id="minFollowers"
                    placeholder="10K"
                    value={formData.minFollowers}
                    onChange={(e) => setFormData((prev) => ({ ...prev, minFollowers: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="maxFollowers">Max Followers</Label>
                  <Input
                    id="maxFollowers"
                    placeholder="100K"
                    value={formData.maxFollowers}
                    onChange={(e) => setFormData((prev) => ({ ...prev, maxFollowers: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="budget">Budget</Label>
                  <Input
                    id="budget"
                    placeholder="$2,500 - $5,000"
                    value={formData.budget}
                    onChange={(e) => setFormData((prev) => ({ ...prev, budget: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="deadline">Deadline</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData((prev) => ({ ...prev, deadline: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div>
                <Label>Deliverables</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                  {deliverables.map((deliverable) => (
                    <div key={deliverable} className="flex items-center space-x-2">
                      <Checkbox
                        id={deliverable}
                        checked={formData.deliverables.includes(deliverable)}
                        onCheckedChange={() => handleDeliverableToggle(deliverable)}
                      />
                      <Label htmlFor={deliverable}>{deliverable}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="hashtags">Required Hashtags</Label>
                  <Input
                    id="hashtags"
                    placeholder="#brand #summer #fashion"
                    value={formData.hashtags}
                    onChange={(e) => setFormData((prev) => ({ ...prev, hashtags: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="mentions">Required Mentions</Label>
                  <Input
                    id="mentions"
                    placeholder="@brandname"
                    value={formData.mentions}
                    onChange={(e) => setFormData((prev) => ({ ...prev, mentions: e.target.value }))}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="inviteOnly"
                  checked={formData.isInviteOnly}
                  onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isInviteOnly: checked === true }))}
                />
                <Label htmlFor="inviteOnly">Make this an invite-only campaign</Label>
              </div>

              <Button type="submit" className="w-full gradient-collabx text-white">
                Create Campaign
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CreateCampaign;
