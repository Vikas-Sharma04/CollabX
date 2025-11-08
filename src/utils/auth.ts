export interface User {
  id: string;
  name: string;
  email: string;
  type: "creator" | "brand";
  avatar?: string;
  createdAt: string;
  isOnboarded?: boolean;
  profile?: {
    bio?: string;
    followers?: string;
    niche?: string;
    website?: string;
    platforms?: string[];
    engagement?: string;
    industry?: string;
    brandName?: string;
  };
}

export const AUTH_STORAGE_KEY = "collabx_user";
export const APPLICATIONS_STORAGE_KEY = "collabx_applications";

export const saveUser = (user: User): void => {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
};

export const getUser = (): User | null => {
  const userData = localStorage.getItem(AUTH_STORAGE_KEY);
  return userData ? JSON.parse(userData) : null;
};

export const removeUser = (): void => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  localStorage.removeItem(APPLICATIONS_STORAGE_KEY);
};

export const isAuthenticated = (): boolean => {
  return getUser() !== null;
};

export const getUserInitials = (name: string): string => {
  return name
    .split(" ")
    .map(part => part.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export const saveApplication = (campaignId: string): void => {
  const applications = getApplications();
  if (!applications.includes(campaignId)) {
    applications.push(campaignId);
    localStorage.setItem(APPLICATIONS_STORAGE_KEY, JSON.stringify(applications));
  }
};

export const getApplications = (): string[] => {
  const applications = localStorage.getItem(APPLICATIONS_STORAGE_KEY);
  return applications ? JSON.parse(applications) : [];
};

export const hasApplied = (campaignId: string): boolean => {
  const applications = getApplications();
  return applications.includes(campaignId);
};