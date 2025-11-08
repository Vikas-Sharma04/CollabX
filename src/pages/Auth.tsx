import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Lock, UserPlus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { saveUser, User as UserType } from "@/utils/auth";

const Auth = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [userType, setUserType] = useState<"creator" | "brand">("creator");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSignUp && formData.password !== formData.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match",
        variant: "destructive"
      });
      return;
    }

    const user: UserType = {
      id: Date.now().toString(),
      name: formData.name || formData.email.split('@')[0],
      email: formData.email,
      type: userType,
      createdAt: new Date().toISOString(),
      isOnboarded: false
    };

    saveUser(user);
    
    toast({
      title: isSignUp ? "Account Created!" : "Welcome Back!",
      description: isSignUp ? "Please complete your profile setup" : "You have been signed in successfully",
    });

    if (isSignUp) {
      navigate(`/onboarding?type=${userType}`);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">
            {isSignUp ? "Join CollabX" : "Welcome Back"}
          </h1>
          <p className="text-gray-600">
            {isSignUp ? "Create your account to get started" : "Sign in to your account"}
          </p>
        </motion.div>

        <Card className="border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-center">
              {isSignUp ? "Create Account" : "Sign In"}
            </CardTitle>
            
            {isSignUp && (
              <div className="flex justify-center space-x-2 mt-4">
                <Button
                  variant={userType === "creator" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setUserType("creator")}
                  className={userType === "creator" ? "gradient-collabx text-white border-0" : ""}
                >
                  <User className="h-4 w-4 mr-2" />
                  Creator
                </Button>
                <Button
                  variant={userType === "brand" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setUserType("brand")}
                  className={userType === "brand" ? "gradient-collabx text-white border-0" : ""}
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  Brand
                </Button>
              </div>
            )}
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </div>
              )}
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  required
                />
              </div>

              {isSignUp && (
                <div>
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    required
                  />
                </div>
              )}

              <Button type="submit" className="w-full gradient-collabx text-white border-0">
                {isSignUp ? "Create Account" : "Sign In"}
              </Button>
            </form>

            <div className="mt-6">
              <Separator className="my-4" />
              <div className="text-center">
                <Button
                  variant="link"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-sm"
                >
                  {isSignUp ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
                </Button>
              </div>
              
              {isSignUp && (
                <div className="text-xs text-gray-500 text-center mt-4">
                  By signing up, you agree to our{" "}
                  <Link to="/terms" className="text-purple-600 hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-purple-600 hover:underline">
                    Privacy Policy
                  </Link>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;