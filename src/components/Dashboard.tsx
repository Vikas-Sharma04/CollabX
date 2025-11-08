import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, DollarSign, TrendingUp, Users, Star, CheckCircle, Plus, BarChart3, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getUser, getApplications } from "@/utils/auth";
import { useNavigate, Link } from "react-router-dom";

const Dashboard = () => {
  const user = getUser();
  const navigate = useNavigate();
  const applications = getApplications();
  const [stats, setStats] = useState({
    totalApplications: 0,
    approvedCampaigns: 0,
    totalEarnings: 0,
    completedCampaigns: 0,
    activeCampaigns: 0,
    pendingPayments: 0
  });

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }

    // Mock stats based on applications and user type
    if (user.type === "creator") {
      setStats({
        totalApplications: applications.length,
        approvedCampaigns: Math.floor(applications.length * 0.6),
        totalEarnings: applications.length * 150,
        completedCampaigns: Math.floor(applications.length * 0.4),
        activeCampaigns: Math.floor(applications.length * 0.2),
        pendingPayments: Math.floor(applications.length * 0.1) * 1200
      });
    } else {
      // Brand stats
      setStats({
        totalApplications: 0,
        approvedCampaigns: 0,
        totalEarnings: 0,
        completedCampaigns: 15,
        activeCampaigns: 8,
        pendingPayments: 0
      });
    }
  }, [applications, user, navigate]);

  if (!user) return null;

  const mockActiveCampaigns = user.type === "creator" ? [
    {
      id: 1,
      title: "Summer Fashion Collection",
      brand: "StyleCo",
      status: "In Progress",
      deadline: "Dec 31, 2024",
      budget: "$2,500",
      progress: 75
    },
    {
      id: 2,
      title: "Smart Home Tech Review",
      brand: "TechNova", 
      status: "Review",
      deadline: "Jan 15, 2025",
      budget: "$1,500",
      progress: 90
    }
  ] : [
    {
      id: 1,
      title: "Fitness Equipment Campaign",
      creator: "Sarah Johnson",
      status: "In Progress",
      deadline: "Jan 20, 2025",
      budget: "$3,000",
      applications: 25
    },
    {
      id: 2,
      title: "Organic Food Review",
      creator: "Alex Chen",
      status: "Completed",
      deadline: "Dec 15, 2024",
      budget: "$2,000",
      applications: 18
    }
  ];

  const quickActions = user.type === "creator" ? [
    { 
      label: "Browse Opportunities", 
      href: "/opportunities", 
      icon: <TrendingUp className="h-4 w-4" />,
      color: "bg-purple-100 text-purple-700"
    },
    { 
      label: "View Wallet", 
      href: "/wallet", 
      icon: <DollarSign className="h-4 w-4" />,
      color: "bg-green-100 text-green-700"
    },
    { 
      label: "Analytics", 
      href: "/analytics", 
      icon: <BarChart3 className="h-4 w-4" />,
      color: "bg-blue-100 text-blue-700"
    }
  ] : [
    { 
      label: "Create Campaign", 
      href: "/create-campaign", 
      icon: <Plus className="h-4 w-4" />,
      color: "bg-purple-100 text-purple-700"
    },
    { 
      label: "View Applications", 
      href: "/applications", 
      icon: <Users className="h-4 w-4" />,
      color: "bg-orange-100 text-orange-700"
    },
    { 
      label: "Analytics", 
      href: "/analytics", 
      icon: <BarChart3 className="h-4 w-4" />,
      color: "bg-blue-100 text-blue-700"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">
            {user.type === "creator" 
              ? "Here's your collaboration overview" 
              : "Manage your campaigns and find creators"
            }
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.href}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${action.color}`}>
                          {action.icon}
                        </div>
                        <span className="font-medium">{action.label}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {user.type === "creator" ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Applications</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.totalApplications}</div>
                    <p className="text-xs text-muted-foreground">+2 from last month</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active</CardTitle>
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.activeCampaigns}</div>
                    <p className="text-xs text-muted-foreground">Campaigns in progress</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
                    <DollarSign className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${stats.totalEarnings}</div>
                    <p className="text-xs text-muted-foreground">+12% from last month</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Completed</CardTitle>
                    <Star className="h-4 w-4 text-yellow-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.completedCampaigns}</div>
                    <p className="text-xs text-muted-foreground">4.8 avg rating</p>
                  </CardContent>
                </Card>
              </motion.div>
            </>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.activeCampaigns}</div>
                    <p className="text-xs text-muted-foreground">Currently running</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">284</div>
                    <p className="text-xs text-muted-foreground">+18 this week</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Completed</CardTitle>
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.completedCampaigns}</div>
                    <p className="text-xs text-muted-foreground">Successful campaigns</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg ROI</CardTitle>
                    <Star className="h-4 w-4 text-yellow-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">4.2x</div>
                    <p className="text-xs text-muted-foreground">Return on investment</p>
                  </CardContent>
                </Card>
              </motion.div>
            </>
          )}
        </div>

        {/* Active Campaigns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>
                {user.type === "creator" ? "Active Collaborations" : "Recent Campaigns"}
              </CardTitle>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockActiveCampaigns.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">🚀</div>
                    <h3 className="font-medium mb-1">
                      {user.type === "creator" ? "No active collaborations" : "No campaigns yet"}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {user.type === "creator" 
                        ? "Apply to campaigns to start collaborating" 
                        : "Create your first campaign to find creators"
                      }
                    </p>
                  </div>
                ) : (
                  mockActiveCampaigns.map((campaign) => (
                    <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex-1">
                        <h4 className="font-semibold">{campaign.title}</h4>
                        <p className="text-sm text-gray-600">
                          {user.type === "creator" ? campaign.brand : `Creator: ${campaign.creator}`}
                        </p>
                        <div className="flex items-center space-x-4 mt-2">
                          <Badge variant={campaign.status === "In Progress" ? "default" : "secondary"}>
                            {campaign.status}
                          </Badge>
                          <span className="text-sm text-gray-500 flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {campaign.deadline}
                          </span>
                          {user.type === "brand" && (
                            <span className="text-sm text-gray-500 flex items-center">
                              <Users className="h-4 w-4 mr-1" />
                              {campaign.applications} applications
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-green-600">{campaign.budget}</div>
                        {user.type === "creator" && campaign.progress && (
                          <div className="text-sm text-gray-500">{campaign.progress}% complete</div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
