import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { saveUser, User } from "@/utils/auth";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

interface OnboardingFormProps {
  userType: "creator" | "brand";
  initialUser: User;
}

const OnboardingForm = ({ userType, initialUser }: OnboardingFormProps) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bio: "",
    niche: "",
    platforms: [] as string[],
    followers: "",
    engagement: "",
    website: "",
    industry: "",
    brandName: "",
    socialLinks: ""
  });

  const niches = ["Fashion", "Tech", "Travel", "Food", "Fitness", "Lifestyle", "Gaming", "Beauty"];
  const platforms = ["Instagram", "YouTube", "TikTok", "Twitter", "LinkedIn", "Twitch"];
  const industries = ["Fashion", "Technology", "Travel", "Food & Beverage", "Health", "Entertainment"];

  const handlePlatformToggle = (platform: string) => {
    setFormData((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter((p) => p !== platform)
        : [...prev.platforms, platform],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedUser: User = {
      ...initialUser,
      isOnboarded: true, // ✅ Mark onboarding completed
      profile: {
        ...(userType === "creator" && {
          bio: formData.bio,
          niche: formData.niche,
          platforms: formData.platforms,
          followers: formData.followers,
          engagement: formData.engagement,
          website: formData.website || formData.socialLinks,
        }),
        ...(userType === "brand" && {
          bio: formData.bio,
          brandName: formData.brandName,
          industry: formData.industry,
          website: formData.socialLinks,
        }),
      },
    };

    saveUser(updatedUser);

    toast({
      title: "Profile Completed!",
      description: "Welcome to CollabX. Your profile has been set up successfully.",
    });

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Complete Your Profile</h1>
          <p className="text-gray-600">Tell us about yourself to get better matches</p>
        </motion.div>

        <Card>
          <CardHeader>
            <CardTitle>
              {userType === "creator" ? "Creator Profile" : "Brand Profile"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="bio">Bio</Label>
                <textarea
                  id="bio"
                  className="w-full mt-1 p-2 border rounded-md"
                  rows={3}
                  placeholder="Tell us about yourself..."
                  value={formData.bio}
                  onChange={(e) => setFormData((prev) => ({ ...prev, bio: e.target.value }))}
                  required
                />
              </div>

              {userType === "creator" ? (
                <>
                  <div>
                    <Label htmlFor="niche">Niche</Label>
                    <Select
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, niche: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your niche" />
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
                    <Label>Platforms</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {platforms.map((platform) => (
                        <div key={platform} className="flex items-center space-x-2">
                          <Checkbox
                            id={platform}
                            checked={formData.platforms.includes(platform)}
                            onCheckedChange={() => handlePlatformToggle(platform)}
                          />
                          <Label htmlFor={platform}>{platform}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="followers">Follower Count</Label>
                      <Input
                        id="followers"
                        placeholder="e.g., 50K"
                        value={formData.followers}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, followers: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="engagement">Engagement Rate</Label>
                      <Input
                        id="engagement"
                        placeholder="e.g., 4.2%"
                        value={formData.engagement}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, engagement: e.target.value }))
                        }
                        required
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <Label htmlFor="brandName">Brand Name</Label>
                    <Input
                      id="brandName"
                      placeholder="Your brand name"
                      value={formData.brandName}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, brandName: e.target.value }))
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="industry">Industry</Label>
                    <Select
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, industry: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {industries.map((industry) => (
                          <SelectItem key={industry} value={industry.toLowerCase()}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="socialLinks">Website & Social Links</Label>
                    <Input
                      id="socialLinks"
                      placeholder="https://yourbrand.com"
                      value={formData.socialLinks}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, socialLinks: e.target.value }))
                      }
                    />
                  </div>
                </>
              )}

              <Button type="submit" className="w-full gradient-collabx text-white">
                Complete Profile
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OnboardingForm;
