import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Star, Users, TrendingUp, Play, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Home = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [featuresRef, featuresInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [stepsRef, stepsInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [testimonialsRef, testimonialsInView] = useInView({ threshold: 0.1, triggerOnce: true });

  const creators = [
    { name: "Sarah Chen", followers: "2.3M", niche: "Lifestyle", avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop&crop=face" },
    { name: "Alex Rivera", followers: "1.8M", niche: "Tech", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face" },
    { name: "Maya Patel", followers: "3.1M", niche: "Fashion", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face" },
  ];

  const brands = [
    { name: "TechNova", logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=200&fit=crop", campaigns: 12 },
    { name: "StyleCo", logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop", campaigns: 8 },
    { name: "FitLife", logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop", campaigns: 15 },
  ];

  const steps = [
    { 
      number: "01", 
      title: "Create Your Profile", 
      description: "Build a compelling profile showcasing your content style, audience demographics, and collaboration preferences.",
      icon: Users 
    },
    { 
      number: "02", 
      title: "Discover Opportunities", 
      description: "Browse through curated brand campaigns that match your niche, audience size, and content style perfectly.",
      icon: TrendingUp 
    },
    { 
      number: "03", 
      title: "Collaborate & Earn", 
      description: "Apply to campaigns, create amazing content, and get paid for successful collaborations with top brands.",
      icon: Star 
    },
  ];

  const testimonials = [
    {
      name: "Emma Thompson",
      role: "Fashion Influencer",
      content: "CollabX helped me land my dream collaboration with luxury brands. The platform is intuitive and the opportunities are endless!",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face",
      rating: 5
    },
    {
      name: "David Kim",
      role: "Tech Reviewer",
      content: "As a tech creator, finding the right brand partnerships was always challenging. CollabX made it seamless and profitable.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      rating: 5
    },
    {
      name: "Sofia Martinez",
      role: "Lifestyle Creator",
      content: "The quality of brands on CollabX is exceptional. I've built long-term partnerships that have transformed my content career.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen pt-20 sm:pt-0">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 gradient-collabx animate-gradient opacity-20" />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 gradient-collabx rounded-full animate-float opacity-30" />
        <div className="absolute bottom-40 right-20 w-32 h-32 gradient-collabx rounded-full animate-float opacity-20" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 gradient-collabx rounded-full animate-bounce-slow opacity-25" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-4xl md:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={heroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Where <span className="gradient-collabx-text animate-pulse-slow">Brands</span> &{" "}
              <span className="gradient-collabx-text animate-pulse-slow" style={{ animationDelay: '1s' }}>Creators</span>{" "}
              Connect
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              The ultimate platform for influencers and content creators to discover paid collaborations, 
              product campaigns, and affiliate deals with top brands.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link to="/opportunities">
                <Button 
                  size="lg" 
                  className="gradient-collabx text-white border-0 hover:scale-105 transition-transform duration-300 animate-glow px-8 py-6 text-lg font-semibold"
                >
                  Explore Opportunities
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              
              <Link to="/about">
                <Button 
                variant="outline" 
                size="lg" 
                className="border-2 hover:scale-105 transition-transform duration-300 px-8 py-6 text-lg font-semibold"
              >
                About
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-collabx-text">10K+</div>
                <div className="text-gray-600">Active Creators</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-collabx-text">500+</div>
                <div className="text-gray-600">Partner Brands</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-collabx-text">$2M+</div>
                <div className="text-gray-600">Paid Out</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Creators & Brands */}
      <section ref={featuresRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Featured <span className="gradient-collabx-text">Creators</span> & <span className="gradient-collabx-text">Brands</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of successful creators and brands already collaborating on our platform
            </p>
          </motion.div>

          {/* Creators Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {creators.map((creator, index) => (
              <motion.div
                key={creator.name}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={featuresInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:shadow-purple-200/50">
                  <CardContent className="p-6 text-center">
                    <motion.img
                      src={creator.avatar}
                      alt={creator.name}
                      className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    />
                    <h3 className="text-xl font-semibold mb-2">{creator.name}</h3>
                    <p className="text-gray-600 mb-2">{creator.followers} followers</p>
                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm font-medium">
                      {creator.niche}
                    </span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Brands Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={featuresInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: (index + 3) * 0.2 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:shadow-orange-200/50">
                  <CardContent className="p-6 text-center">
                    <motion.img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-16 h-16 rounded-lg mx-auto mb-4 object-cover"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    />
                    <h3 className="text-xl font-semibold mb-2">{brand.name}</h3>
                    <p className="text-gray-600">{brand.campaigns} active campaigns</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section ref={stepsRef} className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={stepsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              How <span className="gradient-collabx-text">CollabX</span> Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started with CollabX in three simple steps and unlock unlimited collaboration opportunities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 50 }}
                  animate={stepsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.3 }}
                  className="text-center group"
                >
                  <motion.div 
                    className="relative mb-8"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-24 h-24 gradient-collabx rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                      <IconComponent className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-gray-100">
                      <span className="text-sm font-bold gradient-collabx-text">{step.number}</span>
                    </div>
                  </motion.div>
                  
                  <h3 className="text-2xl font-semibold mb-4 group-hover:gradient-collabx-text transition-all duration-300">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={testimonialsRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              What Our <span className="gradient-collabx-text">Creators</span> Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from successful creators who have transformed their careers with CollabX
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                animate={testimonialsInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -10, rotateY: 5 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:shadow-purple-200/30 h-full">
                  <CardContent className="p-8">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-gray-700 mb-6 italic leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center">
                      <motion.img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4 border-2 border-gray-200"
                        whileHover={{ scale: 1.1 }}
                      />
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-gray-600 text-sm">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-collabx opacity-10" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your <span className="gradient-collabx-text">Collaboration</span> Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of creators and brands who are already building successful partnerships on CollabX
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    className="gradient-collabx text-white border-0 animate-glow px-8 py-6 text-lg font-semibold"
                  >
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
              
              <Link to="/about">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-2 px-8 py-6 text-lg font-semibold hover:bg-gray-50"
                  >
                    Learn More
                  </Button>
                </motion.div>
              </Link>
            </div>
            
            <div className="flex items-center justify-center mt-8 space-x-8 text-gray-600">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                <span>Free to join</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                <span>No hidden fees</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                <span>Instant payouts</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
