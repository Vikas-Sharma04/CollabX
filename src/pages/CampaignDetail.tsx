import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, DollarSign, Users, TrendingUp, CheckCircle, Clock, Star, Share2, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const CampaignDetail = () => {
  const { id } = useParams();

  // Mock campaign data (in real app, this would come from API)
  const campaign = {
    id: 1,
    title: "Summer Fashion Collection Launch",
    brand: "StyleCo",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop",
    budget: "$2,500 - $5,000",
    category: "Fashion",
    followers: "50K+",
    deadline: "Dec 31, 2024",
    description: "We're looking for authentic fashion creators to showcase our new summer collection through engaging lifestyle content. This campaign focuses on versatile pieces perfect for everyday wear, from casual brunches to evening outings.",
    requirements: [
      "Minimum 50K Instagram followers with 3%+ engagement rate",
      "Previous fashion/lifestyle content experience",
      "High-quality photography and videography skills",
      "Authentic brand storytelling ability",
      "Available for 2-3 posts per week during campaign period"
    ],
    deliverables: [
      "3 Instagram feed posts with professional photography",
      "5 Instagram Stories showcasing different outfits",
      "1 Instagram Reel featuring styling tips",
      "2 TikTok videos with trending audio",
      "Usage rights for 6 months"
    ],
    timeline: "Campaign runs from January 15 - February 28, 2025",
    perks: [
      "Free clothing package worth $500+",
      "Early access to new collections",
      "Potential long-term partnership opportunity",
      "Professional product photography provided",
      "Dedicated brand contact and support"
    ],
    tags: ["Fashion", "Lifestyle", "Instagram", "TikTok"],
    matchScore: 92,
    applications: 127,
    featured: true,
    eligibilityScore: 85,
    brandInfo: {
      name: "StyleCo",
      description: "A modern fashion brand focused on sustainable, versatile pieces for the contemporary woman.",
      website: "www.styleco.com",
      followers: "250K",
      campaigns: 12,
      rating: 4.8
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <Link to="/opportunities">
          <motion.div 
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            whileHover={{ x: -5 }}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Opportunities
          </motion.div>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Campaign Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <motion.img
                        src={campaign.logo}
                        alt={campaign.brand}
                        className="w-16 h-16 rounded-xl object-cover border-2 border-gray-100"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      />
                      <div>
                        <h1 className="text-3xl font-bold mb-2">{campaign.title}</h1>
                        <p className="text-xl text-gray-600">{campaign.brand}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button variant="outline" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button variant="outline" size="sm">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    </div>
                  </div>

                  {campaign.featured && (
                    <div className="mb-4">
                      <Badge className="gradient-collabx text-white border-0">
                        <Star className="h-3 w-3 mr-1" />
                        Featured Campaign
                      </Badge>
                    </div>
                  )}

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <DollarSign className="h-6 w-6 text-green-600 mx-auto mb-2" />
                      <div className="font-semibold text-green-600">{campaign.budget}</div>
                      <div className="text-sm text-gray-600">Budget</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <Users className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                      <div className="font-semibold text-blue-600">{campaign.followers}</div>
                      <div className="text-sm text-gray-600">Min. Followers</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Calendar className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                      <div className="font-semibold text-purple-600">{campaign.deadline}</div>
                      <div className="text-sm text-gray-600">Deadline</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                      <div className="font-semibold text-orange-600">{campaign.applications}</div>
                      <div className="text-sm text-gray-600">Applications</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {campaign.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
              </Card>
            </motion.div>

            {/* Campaign Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <h2 className="text-2xl font-semibold mb-4">Campaign Description</h2>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {campaign.description}
                  </p>
                </CardHeader>
              </Card>
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <h2 className="text-2xl font-semibold mb-4">Requirements</h2>
                  <ul className="space-y-3">
                    {campaign.requirements.map((requirement, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{requirement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardHeader>
              </Card>
            </motion.div>

            {/* Deliverables */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <h2 className="text-2xl font-semibold mb-4">Deliverables</h2>
                  <ul className="space-y-3">
                    {campaign.deliverables.map((deliverable, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-6 h-6 rounded-full gradient-collabx flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-sm font-semibold">{index + 1}</span>
                        </div>
                        <span className="text-gray-700">{deliverable}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardHeader>
              </Card>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <h2 className="text-2xl font-semibold mb-4">Timeline</h2>
                  <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                    <Clock className="h-6 w-6 text-blue-600" />
                    <span className="text-blue-800 font-medium">{campaign.timeline}</span>
                  </div>
                </CardHeader>
              </Card>
            </motion.div>

            {/* Perks */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <h2 className="text-2xl font-semibold mb-4">Creator Perks</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {campaign.perks.map((perk, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg"
                      >
                        <Star className="h-5 w-5 text-purple-600" />
                        <span className="text-gray-700">{perk}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Application Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-lg sticky top-32">
                <CardHeader>
                  <h3 className="text-xl font-semibold mb-4">Apply to Campaign</h3>
                  
                  {/* Match Score */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Match Score</span>
                      <span className="font-bold gradient-collabx-text">{campaign.matchScore}%</span>
                    </div>
                    <Progress value={campaign.matchScore} className="mb-2" />
                    <p className="text-sm text-gray-600">Great match! Your profile aligns well with this campaign.</p>
                  </div>

                  {/* Eligibility Score */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Eligibility Score</span>
                      <span className="font-bold text-green-600">{campaign.eligibilityScore}%</span>
                    </div>
                    <Progress value={campaign.eligibilityScore} className="mb-2" />
                    <p className="text-sm text-gray-600">You meet most requirements for this campaign.</p>
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button className="w-full gradient-collabx text-white border-0 text-lg py-6 animate-glow">
                      Apply Now
                    </Button>
                  </motion.div>
                  
                  <p className="text-xs text-gray-500 text-center mt-3">
                    Application deadline: {campaign.deadline}
                  </p>
                </CardHeader>
              </Card>
            </motion.div>

            {/* Brand Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <h3 className="text-xl font-semibold mb-4">About {campaign.brandInfo.name}</h3>
                  
                  <div className="flex items-center space-x-3 mb-4">
                    <img
                      src={campaign.logo}
                      alt={campaign.brandInfo.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="font-semibold">{campaign.brandInfo.name}</h4>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(campaign.brandInfo.rating)
                                ? "text-yellow-400 fill-current"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-600 ml-1">
                          {campaign.brandInfo.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{campaign.brandInfo.description}</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Website:</span>
                      <span className="font-medium">{campaign.brandInfo.website}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Followers:</span>
                      <span className="font-medium">{campaign.brandInfo.followers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Active Campaigns:</span>
                      <span className="font-medium">{campaign.brandInfo.campaigns}</span>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetail;
