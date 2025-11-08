import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Search, Filter, TrendingUp, DollarSign, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { isAuthenticated, saveApplication, hasApplied } from "@/utils/auth";
import CampaignCard from "@/components/CampaignCard";

const Opportunities = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBudget, setSelectedBudget] = useState("all");
  const [filteredCampaigns, setFilteredCampaigns] = useState([]);
  
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const navigate = useNavigate();

  const handleApplyNow = (campaignId: string, campaignTitle: string) => {
    if (!isAuthenticated()) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to apply for campaigns",
        variant: "destructive"
      });
      navigate("/auth");
      return;
    }

    if (hasApplied(campaignId)) {
      toast({
        title: "Already Applied",
        description: "You have already applied to this campaign",
        variant: "destructive"
      });
      return;
    }

    saveApplication(campaignId);
    toast({
      title: "Application Submitted!",
      description: `Your application for "${campaignTitle}" has been submitted successfully.`,
    });
  };

  const categories = ["all", "fashion", "tech", "lifestyle", "fitness", "food", "travel"];
  const budgetRanges = ["all", "under-1k", "1k-5k", "5k-10k", "10k+"];

  const campaigns = [
    {
      id: 1,
      title: "Summer Fashion Collection Launch",
      brand: "StyleCo",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      budget: "$2,500 - $5,000",
      budgetRange: "1k-5k",
      category: "fashion",
      followers: "50K+",
      deadline: "Dec 31, 2024",
      description: "Promote our new summer collection through authentic lifestyle content showcasing versatile pieces for everyday wear.",
      tags: ["Fashion", "Lifestyle", "Instagram", "TikTok"],
      matchScore: 92,
      applications: 127,
      featured: true
    },
    {
      id: 2,
      title: "Smart Home Tech Review",
      brand: "TechNova",
      logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
      budget: "$1,000 - $3,000",
      budgetRange: "1k-5k",
      category: "tech",
      followers: "100K+",
      deadline: "Jan 15, 2025",
      description: "Create comprehensive reviews of our latest smart home products, highlighting features and real-world usage scenarios.",
      tags: ["Tech", "Review", "YouTube", "Instagram"],
      matchScore: 88,
      applications: 89,
      featured: false
    },
    {
      id: 3,
      title: "Fitness Equipment Partnership",
      brand: "FitLife",
      logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop",
      budget: "$3,000 - $7,500",
      budgetRange: "5k-10k",
      category: "fitness",
      followers: "25K+",
      deadline: "Feb 28, 2025",
      description: "Partner with us to showcase home workout routines using our premium fitness equipment line.",
      tags: ["Fitness", "Health", "Instagram", "YouTube"],
      matchScore: 95,
      applications: 156,
      featured: true
    },
    {
      id: 4,
      title: "Organic Food Brand Collaboration",
      brand: "GreenEats",
      logo: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&h=100&fit=crop",
      budget: "$800 - $2,000",
      budgetRange: "under-1k",
      category: "food",
      followers: "20K+",
      deadline: "Jan 30, 2025",
      description: "Create recipe content featuring our organic ingredients with focus on healthy, sustainable eating.",
      tags: ["Food", "Health", "Organic", "Instagram"],
      matchScore: 85,
      applications: 203,
      featured: false
    },
    {
      id: 5,
      title: "Travel Gear Adventure Campaign",
      brand: "Wanderlust Co",
      logo: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&h=100&fit=crop",
      budget: "$5,000 - $12,000",
      budgetRange: "5k-10k",
      category: "travel",
      followers: "75K+",
      deadline: "Mar 15, 2025",
      description: "Document epic adventures using our travel gear, showcasing durability and functionality in real conditions.",
      tags: ["Travel", "Adventure", "Outdoor", "YouTube"],
      matchScore: 90,
      applications: 98,
      featured: true
    },
    {
      id: 6,
      title: "Luxury Lifestyle Brand Partnership",
      brand: "LuxeLife",
      logo: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop",
      budget: "$10,000+",
      budgetRange: "10k+",
      category: "lifestyle",
      followers: "200K+",
      deadline: "Apr 1, 2025",
      description: "Elevate your content with our luxury lifestyle products, perfect for aspirational lifestyle content creation.",
      tags: ["Luxury", "Lifestyle", "Premium", "Instagram"],
      matchScore: 87,
      applications: 67,
      featured: false
    }
  ];

  useEffect(() => {
    let filtered = campaigns;

    if (searchTerm) {
      filtered = filtered.filter(campaign => 
        campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        campaign.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        campaign.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter(campaign => campaign.category === selectedCategory);
    }

    if (selectedBudget !== "all") {
      filtered = filtered.filter(campaign => campaign.budgetRange === selectedBudget);
    }

    setFilteredCampaigns(filtered);
  }, [searchTerm, selectedCategory, selectedBudget]);

  const getBudgetLabel = (range: string) => {
    switch (range) {
      case "under-1k": return "Under $1K";
      case "1k-5k": return "$1K - $5K";
      case "5k-10k": return "$5K - $10K";
      case "10k+": return "$10K+";
      default: return "All Budgets";
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 py-16 pt-32">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Amazing <span className="gradient-collabx-text">Opportunities</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Browse through hundreds of brand collaboration opportunities perfectly matched to your content style and audience
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-collabx-text">{campaigns.length}</div>
                <div className="text-gray-600">Active Campaigns</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-collabx-text">$2.5M+</div>
                <div className="text-gray-600">Total Budget</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-collabx-text">98%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fixed Filters */}
      <section className="py-8 bg-white/95 backdrop-blur-md sticky top-20 z-40 border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search campaigns, brands, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "gradient-collabx text-white border-0" : ""}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>

            {/* Budget Filter */}
            <div className="flex gap-2 flex-wrap">
              {budgetRanges.map((range) => (
                <Button
                  key={range}
                  variant={selectedBudget === range ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedBudget(range)}
                  className={selectedBudget === range ? "gradient-collabx text-white border-0" : ""}
                >
                  {getBudgetLabel(range)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Campaigns Grid */}
      <section ref={ref} className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatePresence mode="wait">
            {filteredCampaigns.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-semibold mb-2">No campaigns found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredCampaigns.map((campaign, index) => {
                  const applied = hasApplied(campaign.id.toString());
                  
                  return (
                    <CampaignCard
                      key={campaign.id}
                      campaign={campaign}
                      index={index}
                      inView={inView}
                      applied={applied}
                      onApply={handleApplyNow}
                    />
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default Opportunities;