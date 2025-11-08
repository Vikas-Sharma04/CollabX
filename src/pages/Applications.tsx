import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, XCircle, Clock, MessageSquare, Star } from "lucide-react";
import { getUser, getUserInitials } from "@/utils/auth";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

interface Application {
  id: string;
  campaignId: string;
  campaignTitle: string;
  creatorId: string;
  creatorName: string;
  creatorEmail: string;
  creatorAvatar?: string;
  pitch: string;
  status: "pending" | "approved" | "rejected" | "completed";
  appliedAt: string;
  portfolio?: string[];
}

const Applications = () => {
  const user = getUser();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [activeTab, setActiveTab] = useState("pending");

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }

    // Load applications from localStorage
    const storedApplications = JSON.parse(localStorage.getItem("applications_data") || "[]");
    setApplications(storedApplications);
  }, [user, navigate]);

  const handleApplicationAction = (applicationId: string, action: "approve" | "reject") => {
    const newStatus: "approved" | "rejected" = action === "approve" ? "approved" : "rejected";
    const updatedApplications = applications.map(app => 
      app.id === applicationId 
        ? { ...app, status: newStatus }
        : app
    );
    
    setApplications(updatedApplications);
    localStorage.setItem("applications_data", JSON.stringify(updatedApplications));
    
    toast({
      title: `Application ${action === "approve" ? "Approved" : "Rejected"}`,
      description: `The creator has been notified of your decision.`,
    });
  };

  const filteredApplications = applications.filter(app => app.status === activeTab);

  function getStatusIcon(status: string) {
    switch (status) {
      case "approved": return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "rejected": return <XCircle className="h-4 w-4 text-red-600" />;
      case "completed": return <Star className="h-4 w-4 text-yellow-600" />;
      default: return <Clock className="h-4 w-4 text-orange-600" />;
    }
  }

  function getStatusColor(status: string) {
    switch (status) {
      case "approved": return "bg-green-100 text-green-700";
      case "rejected": return "bg-red-100 text-red-700";
      case "completed": return "bg-yellow-100 text-yellow-700";
      default: return "bg-orange-100 text-orange-700";
    }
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
          <h1 className="text-3xl font-bold mb-2">Campaign Applications</h1>
          <p className="text-gray-600">Manage applications for your campaigns</p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {filteredApplications.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-xl font-semibold mb-2">No {activeTab} applications</h3>
                  <p className="text-gray-600">Applications will appear here when creators apply to your campaigns.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {filteredApplications.map((application) => (
                  <motion.div
                    key={application.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group"
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-4">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={application.creatorAvatar} />
                              <AvatarFallback>
                                {getUserInitials(application.creatorName)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-semibold text-lg">{application.creatorName}</h3>
                              <p className="text-gray-600">{application.creatorEmail}</p>
                              <p className="text-sm text-gray-500">Applied to: {application.campaignTitle}</p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(application.status)}>
                            {getStatusIcon(application.status)}
                            {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2">Pitch</h4>
                            <p className="text-gray-600">{application.pitch}</p>
                          </div>

                          {application.portfolio && application.portfolio.length > 0 && (
                            <div>
                              <h4 className="font-medium mb-2">Portfolio</h4>
                              <div className="flex space-x-2">
                                {application.portfolio.map((item, index) => (
                                  <Badge key={index} variant="outline">{item}</Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {application.status === "pending" && (
                            <div className="flex space-x-3 pt-4">
                              <Button
                                onClick={() => handleApplicationAction(application.id, "approve")}
                                className="bg-green-600 hover:bg-green-700 text-white"
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Approve
                              </Button>
                              <Button
                                variant="outline"
                                onClick={() => handleApplicationAction(application.id, "reject")}
                                className="border-red-600 text-red-600 hover:bg-red-50"
                              >
                                <XCircle className="h-4 w-4 mr-2" />
                                Reject
                              </Button>
                              <Button variant="outline">
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Message
                              </Button>
                            </div>
                          )}

                          {application.status === "approved" && (
                            <div className="flex space-x-3 pt-4">
                              <Button variant="outline">
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Send Brief
                              </Button>
                              <Button variant="outline">
                                View Progress
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Applications;
