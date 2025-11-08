import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Search, Filter, Users, Star, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { isAuthenticated } from "@/utils/auth";

const CreatorsList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNiche, setSelectedNiche] = useState("all");
  const [selectedFollowers, setSelectedFollowers] = useState("all");
  const [filteredCreators, setFilteredCreators] = useState([]);
  
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const navigate = useNavigate();

  const niches = ["all", "fashion", "tech", "lifestyle", "fitness", "food", "travel", "beauty"];
  const followerRanges = ["all", "10k-50k", "50k-100k", "100k-500k", "500k+"];

  const creators = [
    {
      id: 1,
      name: "Sarah Johnson",
      username: "@sarahjohnson",
      niche: "fashion",
      bio: "Fashion & lifestyle creator passionate about sustainable style",
      followers: "125K",
      followersRange: "100k-500k",
      engagement: "4.2%",
      location: "Los Angeles, CA",
      avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop&crop=face",
      platforms: ["Instagram", "TikTok", "YouTube"],
      rating: 4.8,
      completedCampaigns: 23,
      avgResponse: "2 hours",
      featured: true
    },
    {
      id: 2,
      name: "Alex Chen",
      username: "@alextech",
      niche: "tech",
      bio: "Tech reviewer and gadget enthusiast sharing honest reviews",
      followers: "89K",
      followersRange: "50k-100k",
      engagement: "3.8%",
      location: "San Francisco, CA",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      platforms: ["YouTube", "Instagram", "Twitter"],
      rating: 4.9,
      completedCampaigns: 31,
      avgResponse: "4 hours",
      featured: false
    },
    {
      id: 3,
      name: "Maria Rodriguez",
      username: "@mariafit",
      niche: "fitness",
      bio: "Certified trainer helping people achieve their fitness goals",
      followers: "156K",
      followersRange: "100k-500k",
      engagement: "5.1%",
      location: "Miami, FL",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      platforms: ["Instagram", "TikTok", "YouTube"],
      rating: 4.7,
      completedCampaigns: 19,
      avgResponse: "1 hour",
      featured: true
    },
    {
      id: 4,
      name: "David Kim",
      username: "@davidfoodie",
      niche: "food",
      bio: "Food blogger exploring culinary adventures around the world",
      followers: "78K",
      followersRange: "50k-100k",
      engagement: "4.5%",
      location: "New York, NY",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      platforms: ["Instagram", "YouTube", "TikTok"],
      rating: 4.6,
      completedCampaigns: 27,
      avgResponse: "3 hours",
      featured: false
    },
    {
      id: 5,
      name: "Emma Thompson",
      username: "@emmatravel",
      niche: "travel",
      bio: "Travel photographer capturing beautiful moments worldwide",
      followers: "203K",
      followersRange: "100k-500k",
      engagement: "3.9%",
      location: "London, UK",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      platforms: ["Instagram", "YouTube", "Pinterest"],
      rating: 4.8,
      completedCampaigns: 35,
      avgResponse: "2 hours",
      featured: true
    },
    {
      id: 6,
      name: "James Wilson",
      username: "@jamesstyle",
      niche: "lifestyle",
      bio: "Lifestyle content creator focusing on minimalism and productivity",
      followers: "92K",
      followersRange: "50k-100k",
      engagement: "4.1%",
      location: "Toronto, CA",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      platforms: ["Instagram", "YouTube", "TikTok"],
      rating: 4.5,
      completedCampaigns: 22,
      avgResponse: "5 hours",
      featured: false
    }
  ];

  useEffect(() => {
    let filtered = creators;

    if (searchTerm) {
      filtered = filtered.filter(creator => 
        creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        creator.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        creator.niche.toLowerCase().includes(searchTerm.toLowerCase()) ||
        creator.bio.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedNiche !== "all") {
      filtered = filtered.filter(creator => creator.niche === selectedNiche);
    }

    if (selectedFollowers !== "all") {
      filtered = filtered.filter(creator => creator.followersRange === selectedFollowers);
    }

    setFilteredCreators(filtered);
  }, [searchTerm, selectedNiche, selectedFollowers]);

  const getFollowersLabel = (range) => {
    switch (range) {
      case "10k-50k": return "10K - 50K";
      case "50k-100k": return "50K - 100K";
      case "100k-500k": return "100K - 500K";
      case "500k+": return "500K+";
      default: return "All Followers";
    }
  };

  const handleHireCreator = (creatorId, creatorName) => {
    if (!isAuthenticated()) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to hire creators",
        variant: "destructive"
      });
      navigate("/auth");
      return;
    }

    toast({
      title: "Hire Request Sent!",
      description: `Your hire request for ${creatorName} has been sent successfully.`,
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Header */}
      <section className="bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Amazing <span className="gradient-collabx-text">Creators</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Connect with talented creators perfectly matched to your brand and campaign needs
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-collabx-text">{creators.length}</div>
                <div className="text-gray-600">Active Creators</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-collabx-text">4.7</div>
                <div className="text-gray-600">Avg Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-collabx-text">95%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fixed Filters */}
      <section className="py-8 bg-white/95 backdrop-blur-md top-24 z-40 border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search creators, niches, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Niche Filter */}
            <div className="flex gap-2 flex-wrap">
              {niches.map((niche) => (
                <Button
                  key={niche}
                  variant={selectedNiche === niche ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedNiche(niche)}
                  className={selectedNiche === niche ? "gradient-collabx text-white border-0" : ""}
                >
                  {niche.charAt(0).toUpperCase() + niche.slice(1)}
                </Button>
              ))}
            </div>

            {/* Followers Filter */}
            <div className="flex gap-2 flex-wrap">
              {followerRanges.map((range) => (
                <Button
                  key={range}
                  variant={selectedFollowers === range ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFollowers(range)}
                  className={selectedFollowers === range ? "gradient-collabx text-white border-0" : ""}
                >
                  {getFollowersLabel(range)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Creators Grid */}
      <section ref={ref} className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatePresence mode="wait">
            {filteredCreators.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-semibold mb-2">No creators found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredCreators.map((creator, index) => (
                  <motion.div
                    key={creator.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
                      <CardContent className="p-0">
                        <div className="relative">
                          {creator.featured && (
                            <Badge className="absolute top-4 left-4 z-10 gradient-collabx text-white border-0">
                              Featured
                            </Badge>
                          )}
                          
                          <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 text-center">
                            <div className="relative inline-block mb-4">
                              <img
                                src={creator.avatar}
                                alt={creator.name}
                                className="w-20 h-20 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
                              />
                              <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-2 border-white"></div>
                            </div>
                            <h3 className="text-xl font-bold mb-1">{creator.name}</h3>
                            <p className="text-purple-600 text-sm mb-2">{creator.username}</p>
                            <Badge variant="secondary" className="text-xs">
                              {creator.niche.charAt(0).toUpperCase() + creator.niche.slice(1)}
                            </Badge>
                          </div>

                          <div className="p-6">
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{creator.bio}</p>
                            
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <span className="text-sm font-medium">{creator.rating}</span>
                              </div>
                              <div className="flex items-center space-x-1 text-gray-500">
                                <MapPin className="h-4 w-4" />
                                <span className="text-sm">{creator.location}</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                              <div>
                                <span className="text-gray-500">Followers</span>
                                <p className="font-semibold">{creator.followers}</p>
                              </div>
                              <div>
                                <span className="text-gray-500">Engagement</span>
                                <p className="font-semibold text-green-600">{creator.engagement}</p>
                              </div>
                              <div>
                                <span className="text-gray-500">Campaigns</span>
                                <p className="font-semibold">{creator.completedCampaigns}</p>
                              </div>
                              <div>
                                <span className="text-gray-500">Response</span>
                                <p className="font-semibold">{creator.avgResponse}</p>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1 mb-4">
                              {creator.platforms.map((platform) => (
                                <Badge key={platform} variant="outline" className="text-xs">
                                  {platform}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1"
                              >
                                <ExternalLink className="h-4 w-4 mr-1" />
                                View Profile
                              </Button>
                              <Button
                                size="sm"
                                className="flex-1 gradient-collabx text-white border-0"
                                onClick={() => handleHireCreator(creator.id, creator.name)}
                              >
                                Hire Now
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default CreatorsList;
