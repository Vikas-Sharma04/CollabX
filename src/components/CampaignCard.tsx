import { motion } from "framer-motion";
import { DollarSign, Users, Calendar, Star, CheckCircle, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface Campaign {
  id: number;
  title: string;
  brand: string;
  logo: string;
  budget: string;
  budgetRange: string;
  category: string;
  followers: string;
  deadline: string;
  description: string;
  tags: string[];
  matchScore: number;
  applications: number;
  featured: boolean;
}

interface CampaignCardProps {
  campaign: Campaign;
  index: number;
  inView: boolean;
  applied: boolean;
  onApply: (campaignId: string, campaignTitle: string) => void;
}

const CampaignCard = ({ campaign, index, inView, applied, onApply }: CampaignCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group"
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 h-full relative">
        {campaign.featured && (
          <div className="absolute top-4 right-4 z-10">
            <Badge className="gradient-collabx text-white border-0">
              <Star className="h-3 w-3 mr-1" />
              Featured
            </Badge>
          </div>
        )}

        {applied && (
          <div className="absolute top-4 left-4 z-10">
            <Badge className="bg-green-100 text-green-700 border-0">
              <CheckCircle className="h-3 w-3 mr-1" />
              Applied
            </Badge>
          </div>
        )}
        
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <motion.img
                src={campaign.logo}
                alt={campaign.brand}
                className="w-12 h-12 rounded-lg object-cover border-2 border-gray-100"
                whileHover={{ scale: 1.1, rotate: 5 }}
              />
              <div>
                <h3 className="font-semibold text-lg leading-tight">{campaign.title}</h3>
                <p className="text-gray-600 text-sm">{campaign.brand}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center text-green-600 font-semibold">
              <DollarSign className="h-4 w-4 mr-1" />
              {campaign.budget}
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {campaign.followers}
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {campaign.deadline}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Match Score</span>
              <span className="text-sm font-bold gradient-collabx-text">{campaign.matchScore}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="gradient-collabx h-2 rounded-full"
                initial={{ width: 0 }}
                animate={inView ? { width: `${campaign.matchScore}%` } : {}}
                transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {campaign.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {campaign.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              {campaign.applications} applications
            </div>
            
            <div className="flex space-x-2">
              <Link to={`/campaign/${campaign.id}`}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </motion.div>
              </Link>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  className={`${applied ? 'bg-green-600 hover:bg-green-700' : 'gradient-collabx'} text-white border-0 group-hover:shadow-lg`}
                  onClick={() => onApply(campaign.id.toString(), campaign.title)}
                  disabled={applied}
                >
                  {applied ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Applied
                    </>
                  ) : (
                    <>
                      Apply Now
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CampaignCard;
