import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, MessageSquare, CheckCircle, Clock, Star, DollarSign } from "lucide-react";
import { getUser } from "@/utils/auth";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

interface CollaborationData {
  id: string;
  campaignId: string;
  campaignTitle: string;
  brand: string;
  creator: string;
  status: "brief_sent" | "in_progress" | "review" | "revision_requested" | "completed" | "paid";
  deliverables: string[];
  deadline: string;
  budget: string;
  hashtags: string;
  mentions: string;
  submittedContent?: {
    type: string;
    url: string;
    description: string;
    submittedAt: string;
  }[];
  revisions: number;
  maxRevisions: number;
  brief: string;
  progress: number;
}

const Collaboration = () => {
  const { id } = useParams();
  const user = getUser();
  const navigate = useNavigate();
  const [collaboration, setCollaboration] = useState<CollaborationData | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }

    // Mock collaboration data - in real app this would come from API
    const mockCollaboration: CollaborationData = {
      id: id || "1",
      campaignId: "1",
      campaignTitle: "Summer Fashion Collection Launch",
      brand: "StyleCo",
      creator: user.name,
      status: "in_progress",
      deliverables: ["Instagram Post", "Instagram Reel"],
      deadline: "2025-01-15",
      budget: "$2,500",
      hashtags: "#StyleCo #SummerFashion #OOTD",
      mentions: "@styleco_official",
      revisions: 0,
      maxRevisions: 3,
      brief: "Create authentic content showcasing our summer collection. Focus on versatile pieces that can be styled for different occasions. Content should feel natural and align with your personal style while highlighting key product features.",
      progress: 60
    };

    setCollaboration(mockCollaboration);
  }, [id, user, navigate]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const handleSubmitContent = () => {
    if (uploadedFiles.length === 0) {
      toast({
        title: "No Content",
        description: "Please upload your content before submitting.",
        variant: "destructive"
      });
      return;
    }

    const updatedCollaboration = {
      ...collaboration!,
      status: "review" as const,
      submittedContent: uploadedFiles.map(file => ({
        type: file.type.startsWith('video/') ? 'video' : 'image',
        url: URL.createObjectURL(file),
        description: file.name,
        submittedAt: new Date().toISOString()
      })),
      progress: 85
    };

    setCollaboration(updatedCollaboration);
    setUploadedFiles([]);
    
    toast({
      title: "Content Submitted!",
      description: "Your content has been submitted for review.",
    });
  };

  const handleMarkComplete = () => {
    const updatedCollaboration = {
      ...collaboration!,
      status: "completed" as const,
      progress: 100
    };

    setCollaboration(updatedCollaboration);
    
    toast({
      title: "Campaign Completed!",
      description: "Payment will be released to your wallet within 3-5 days.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-700";
      case "paid": return "bg-blue-100 text-blue-700";
      case "review": return "bg-yellow-100 text-yellow-700";
      case "revision_requested": return "bg-orange-100 text-orange-700";
      default: return "bg-purple-100 text-purple-700";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "brief_sent": return "Brief Received";
      case "in_progress": return "In Progress";
      case "review": return "Under Review";
      case "revision_requested": return "Revision Requested";
      case "completed": return "Completed";
      case "paid": return "Paid";
      default: return status;
    }
  };

  if (!collaboration) return null;

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">{collaboration.campaignTitle}</h1>
              <p className="text-gray-600">Collaboration with {collaboration.brand}</p>
            </div>
            <Badge className={getStatusColor(collaboration.status)}>
              {getStatusText(collaboration.status)}
            </Badge>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Campaign Progress</span>
              <span className="text-sm font-normal">{collaboration.progress}% Complete</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={collaboration.progress} className="w-full" />
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>Brief Received</span>
              <span>Content Created</span>
              <span>Review</span>
              <span>Completed</span>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="brief" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="brief">Brief</TabsTrigger>
            <TabsTrigger value="deliverables">Deliverables</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="payment">Payment</TabsTrigger>
          </TabsList>

          <TabsContent value="brief">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Brief</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-gray-600">{collaboration.brief}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Required Hashtags</h4>
                    <p className="text-gray-600">{collaboration.hashtags}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Required Mentions</h4>
                    <p className="text-gray-600">{collaboration.mentions}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Deadline</h4>
                    <p className="text-gray-600">{collaboration.deadline}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Budget</h4>
                    <p className="text-gray-600">{collaboration.budget}</p>
                  </div>
                </div>

                {collaboration.status === "brief_sent" && (
                  <Button 
                    onClick={() => setCollaboration({...collaboration, status: "in_progress", progress: 30})}
                    className="gradient-collabx text-white"
                  >
                    Accept Brief & Start Working
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deliverables">
            <Card>
              <CardHeader>
                <CardTitle>Required Deliverables</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {collaboration.deliverables.map((deliverable, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <span>{deliverable}</span>
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content">
            <Card>
              <CardHeader>
                <CardTitle>Content Submission</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {collaboration.submittedContent && collaboration.submittedContent.length > 0 ? (
                  <div>
                    <h4 className="font-medium mb-3">Submitted Content</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {collaboration.submittedContent.map((content, index) => (
                        <div key={index} className="border rounded-lg p-3">
                          <div className="aspect-video bg-gray-100 rounded mb-2 flex items-center justify-center">
                            {content.type === 'video' ? '🎥' : '📷'}
                          </div>
                          <p className="text-sm font-medium">{content.description}</p>
                          <p className="text-xs text-gray-500">
                            Submitted: {new Date(content.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                    
                    {collaboration.status === "review" && (
                      <div className="text-center py-4">
                        <Clock className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
                        <p className="text-gray-600">Content is under review by the brand</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <h3 className="text-lg font-medium mb-2">Upload Your Content</h3>
                      <p className="text-gray-600 mb-4">Upload images, videos, or other deliverables</p>
                      <input
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload">
                        <Button variant="outline" className="cursor-pointer">
                          Choose Files
                        </Button>
                      </label>
                    </div>

                    {uploadedFiles.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Ready to Submit</h4>
                        <div className="space-y-2 mb-4">
                          {uploadedFiles.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <span className="text-sm">{file.name}</span>
                              <Badge variant="outline">{file.type.split('/')[0]}</Badge>
                            </div>
                          ))}
                        </div>
                        <Button onClick={handleSubmitContent} className="gradient-collabx text-white">
                          Submit Content for Review
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                <div className="text-sm text-gray-500">
                  Revisions used: {collaboration.revisions}/{collaboration.maxRevisions}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payment">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  Payment Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{collaboration.budget}</div>
                    <div className="text-sm text-gray-600">Campaign Budget</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {collaboration.status === "paid" ? "Paid" : "Pending"}
                    </div>
                    <div className="text-sm text-gray-600">Payment Status</div>
                  </div>
                </div>

                {collaboration.status === "completed" && (
                  <div className="text-center py-6">
                    <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-600" />
                    <h3 className="text-lg font-medium mb-2">Campaign Completed!</h3>
                    <p className="text-gray-600 mb-4">
                      Payment will be released to your wallet within 3-5 business days
                    </p>
                    <Button onClick={handleMarkComplete} className="gradient-collabx text-white">
                      Confirm Completion
                    </Button>
                  </div>
                )}

                {collaboration.status === "paid" && (
                  <div className="text-center py-6">
                    <Star className="h-12 w-12 mx-auto mb-4 text-yellow-600" />
                    <h3 className="text-lg font-medium mb-2">Payment Received!</h3>
                    <p className="text-gray-600 mb-4">
                      Don't forget to rate your experience with this brand
                    </p>
                    <Button variant="outline">
                      Rate Brand
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Collaboration;
