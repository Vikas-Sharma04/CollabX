import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, TrendingUp, Award, Users } from "lucide-react";
import { getUser } from "@/utils/auth";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

interface Rating {
  id: string;
  campaignTitle: string;
  brandName: string;
  brandLogo: string;
  rating: number;
  review: string;
  date: string;
  response?: string;
}

interface Review {
  id: string;
  campaignTitle: string;
  creatorName: string;
  creatorAvatar?: string;
  rating: number;
  review: string;
  date: string;
  canRespond: boolean;
}

const Ratings = () => {
  const user = getUser();
  const navigate = useNavigate();
  const [ratings, setRatings] = useState<Rating[]>([
    {
      id: "1",
      campaignTitle: "Summer Fashion Collection",
      brandName: "StyleCo",
      brandLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      rating: 5,
      review: "Excellent collaboration! The brand was very professional and the brief was clear. Payment was on time.",
      date: "2025-01-15"
    },
    {
      id: "2",
      campaignTitle: "Tech Review Campaign",
      brandName: "TechNova",
      brandLogo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
      rating: 4,
      review: "Good experience overall. Clear communication and fair compensation. Would work with them again.",
      date: "2025-01-10"
    }
  ]);

  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "1",
      campaignTitle: "Fitness Equipment Campaign",
      creatorName: "Sarah Johnson",
      creatorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      review: "Amazing content quality! Sarah delivered exactly what we asked for and more. Highly recommend!",
      date: "2025-01-12",
      canRespond: true
    }
  ]);

  const [averageRating, setAverageRating] = useState(4.7);
  const [totalReviews, setTotalReviews] = useState(48);

  useEffect(() => {
    if (!user) {
      navigate("/auth");
    }
  }, [user, navigate]);

  const renderStars = (rating: number, interactive = false, onRate?: (rating: number) => void) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating 
                ? "text-yellow-400 fill-yellow-400" 
                : "text-gray-300"
            } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
            onClick={() => interactive && onRate && onRate(star)}
          />
        ))}
      </div>
    );
  };

  const handleRateCreator = (creatorId: string, rating: number) => {
    toast({
      title: "Rating Submitted",
      description: "Thank you for your feedback!",
    });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Ratings & Reviews</h1>
          <p className="text-gray-600">View and manage your reputation</p>
        </motion.div>

        {/* Rating Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Average Rating</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold mb-2">{averageRating}</div>
                <div className="flex justify-center mb-2">
                  {renderStars(averageRating)}
                </div>
                <div className="text-sm text-gray-500">Based on {totalReviews} reviews</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold mb-2">{totalReviews}</div>
                <div className="flex items-center justify-center text-sm text-green-600">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +8 this month
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Reputation Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold mb-2">95%</div>
                <Badge className="bg-green-100 text-green-700">
                  <Award className="h-4 w-4 mr-1" />
                  Top Performer
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <Tabs defaultValue={user.type === "creator" ? "received" : "given"} className="space-y-6">
          <TabsList>
            {user.type === "creator" ? (
              <>
                <TabsTrigger value="received">Reviews Received</TabsTrigger>
                <TabsTrigger value="given">Reviews Given</TabsTrigger>
              </>
            ) : (
              <>
                <TabsTrigger value="given">Reviews Given</TabsTrigger>
                <TabsTrigger value="received">Reviews Received</TabsTrigger>
              </>
            )}
          </TabsList>

          <TabsContent value="received">
            <div className="space-y-6">
              {reviews.map((review) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                            {review.creatorName.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-semibold">{review.creatorName}</h3>
                            <p className="text-sm text-gray-600">{review.campaignTitle}</p>
                            <p className="text-xs text-gray-500">{review.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {renderStars(review.rating)}
                          <div className="text-sm text-gray-500 mt-1">{review.rating}/5</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{review.review}</p>
                      {review.canRespond && (
                        <Button variant="outline" size="sm">
                          <Users className="h-4 w-4 mr-2" />
                          Respond
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="given">
            <div className="space-y-6">
              {ratings.map((rating) => (
                <motion.div
                  key={rating.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <img
                            src={rating.brandLogo}
                            alt={rating.brandName}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <h3 className="font-semibold">{rating.brandName}</h3>
                            <p className="text-sm text-gray-600">{rating.campaignTitle}</p>
                            <p className="text-xs text-gray-500">{rating.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {renderStars(rating.rating)}
                          <div className="text-sm text-gray-500 mt-1">{rating.rating}/5</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">{rating.review}</p>
                      {rating.response && (
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm font-medium text-gray-700">Brand Response:</p>
                          <p className="text-sm text-gray-600 mt-1">{rating.response}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Rate Creator Section - only for brands */}
        {user.type === "brand" && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Rate a Creator</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Star className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium mb-2">No Pending Reviews</h3>
                <p className="text-gray-600">Completed collaborations will appear here for rating</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Ratings;
