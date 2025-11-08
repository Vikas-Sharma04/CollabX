import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, LogOut, Settings, Bell, Heart, BarChart3, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getUser, removeUser, getUserInitials, getApplications } from "@/utils/auth";
import { useNavigate } from "react-router-dom";
interface UserProfileProps {
  onClose: () => void;
}
const UserProfile = ({
  onClose
}: UserProfileProps) => {
  const user = getUser();
  const navigate = useNavigate();
  const applications = getApplications();
  if (!user) return null;
  const handleLogout = () => {
    removeUser();
    onClose();
    navigate("/");
    window.location.reload();
  };
  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };
  return <AnimatePresence>
      <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} exit={{
      opacity: 0
    }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <motion.div initial={{
        scale: 0.9,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} exit={{
        scale: 0.9,
        opacity: 0
      }} onClick={e => e.stopPropagation()} className="w-full max-w-md">
          <Card className="border-0 shadow-2xl">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 gradient-collabx rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {user.avatar ? <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" /> : getUserInitials(user.name)}
                </div>
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-gray-600">{user.email}</p>
                <Badge className={`mt-2 ${user.type === "creator" ? "bg-purple-100 text-purple-700" : "bg-orange-100 text-orange-700"}`}>
                  {user.type.charAt(0).toUpperCase() + user.type.slice(1)}
                </Badge>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Heart className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium">
                      {user.type === "creator" ? "Applications" : "Campaigns"}
                    </span>
                  </div>
                  <Badge variant="secondary">
                    {user.type === "creator" ? applications.length : "8"}
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => handleNavigation("/dashboard")}>
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>

                

                <Button variant="outline" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Account Settings
                </Button>

                <Button variant="destructive" className="w-full justify-start" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>;
};
export default UserProfile;