import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getUser } from "@/utils/auth";
import OnboardingForm from "@/components/OnboardingForm";

const Onboarding = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const user = getUser();
  const userType = searchParams.get("type") as "creator" | "brand";

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }

    if (user.isOnboarded) {
      navigate("/dashboard");
      return;
    }

    if (!userType || (userType !== "creator" && userType !== "brand")) {
      navigate("/auth");
      return;
    }
  }, [user, userType, navigate]);

  if (!user || !userType) return null;

  return <OnboardingForm userType={userType} initialUser={user} />;
};

export default Onboarding;