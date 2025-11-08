import { useState, useEffect } from 'react';

// Mock API responses
const mockCreators = [
  {
    id: 1,
    name: "Sarah Johnson",
    niche: "Fashion & Lifestyle",
    followers: "125K",
    engagement: "4.2%",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Alex Chen",
    niche: "Tech Reviews",
    followers: "89K",
    engagement: "3.8%", 
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    niche: "Fitness & Health",
    followers: "156K",
    engagement: "5.1%",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  }
];

const mockBrands = [
  {
    id: 1,
    name: "StyleCo",
    industry: "Fashion",
    campaigns: 12,
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop"
  },
  {
    id: 2,
    name: "TechNova",
    industry: "Technology",
    campaigns: 8,
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop"
  },
  {
    id: 3,
    name: "FitLife",
    industry: "Fitness",
    campaigns: 15,
    logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop"
  }
];

const mockCampaigns = [
  {
    id: 1,
    title: "Summer Fashion Collection Launch",
    brand: "StyleCo",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
    budget: "$2,500 - $5,000",
    budgetRange: "1k-5k",
    category: "fashion",
    followers: "50K+",
    deadline: "Dec 31, 2024",
    description: "Promote our new summer collection through authentic lifestyle content showcasing versatile pieces for everyday wear.",
    tags: ["Fashion", "Lifestyle", "Instagram", "TikTok"],
    matchScore: 92,
    applications: 127,
    featured: true
  },
  {
    id: 2,
    title: "Smart Home Tech Review",
    brand: "TechNova",
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
    budget: "$1,000 - $3,000",
    budgetRange: "1k-5k",
    category: "tech",
    followers: "100K+",
    deadline: "Jan 15, 2025",
    description: "Create comprehensive reviews of our latest smart home products, highlighting features and real-world usage scenarios.",
    tags: ["Tech", "Review", "YouTube", "Instagram"],
    matchScore: 88,
    applications: 89,
    featured: false
  }
];

export const useApi = () => {
  const [loading, setLoading] = useState(false);

  const searchAll = async (query: string) => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const results = {
      creators: mockCreators.filter(creator => 
        creator.name.toLowerCase().includes(query.toLowerCase()) ||
        creator.niche.toLowerCase().includes(query.toLowerCase())
      ),
      brands: mockBrands.filter(brand =>
        brand.name.toLowerCase().includes(query.toLowerCase()) ||
        brand.industry.toLowerCase().includes(query.toLowerCase())
      ),
      campaigns: mockCampaigns.filter(campaign =>
        campaign.title.toLowerCase().includes(query.toLowerCase()) ||
        campaign.brand.toLowerCase().includes(query.toLowerCase()) ||
        campaign.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      )
    };
    
    setLoading(false);
    return results;
  };

  return { searchAll, loading };
};
