import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Target, Users, TrendingUp, Award, Heart, Zap, Shield, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import image from "@/assets/image.png"; 

const About = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [missionRef, missionInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [timelineRef, timelineInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [teamRef, teamInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [valuesRef, valuesInView] = useInView({ threshold: 0.1, triggerOnce: true });

  const timeline = [
    { year: "2024", title: "The Beginning", description: "CollabX was founded with a vision to democratize brand collaborations for creators of all sizes." },
    { year: "2024", title: "First 1K Creators", description: "Reached our first milestone of 1,000 active creators on the platform within 3 months." },
    { year: "2024", title: "Brand Partnerships", description: "Launched partnerships with 100+ brands, facilitating over $500K in collaboration deals." },
    { year: "2025", title: "Global Expansion", description: "Expanding internationally with creators and brands from over 25 countries." },
  ];

  const team = [
    {
      name: "Vikas Sharma",
      role: "CEO & Co-Founder",
      bio: "Former marketing executive with 10+ years in influencer marketing and the mind behind CollabX",
      avatar: image
    },
    {
      name: "Ujjwal Parashar",
      role: "CTO & Co-Founder",
      bio: "Tech veteran who previously built scalable platforms at major social media companies",
      avatar: image
    },
    {
      name: "Vicky Yadav",
      role: "Head of Creator Relations",
      bio: "Former content creator with 2M+ followers, now helping others succeed",
      avatar: image
    },
    {
      name: "Utkarsh Pandey",
      role: "Head of Brand Partnerships",
      bio: "Experienced business development leader with expertise in strategic partnerships",
      avatar: image
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "Creator-First",
      description: "We put creators at the heart of everything we do, ensuring fair compensation and meaningful partnerships."
    },
    {
      icon: Shield,
      title: "Trust & Transparency",
      description: "Building trust through transparent processes, clear communication, and reliable payment systems."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Constantly evolving our platform with cutting-edge features and AI-powered matching technology."
    },
    {
      icon: Globe,
      title: "Inclusive Community",
      description: "Creating opportunities for creators of all backgrounds, sizes, and niches to succeed."
    }
  ];

  const partners = [
    "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=150&h=75&fit=crop",
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=75&fit=crop",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=75&fit=crop",
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=150&h=75&fit=crop",
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=150&h=75&fit=crop",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=150&h=75&fit=crop"
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero Section */}
      <section ref={heroRef} className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-collabx opacity-10" />
        <div className="absolute top-20 left-10 w-32 h-32 gradient-collabx rounded-full animate-float opacity-20" />
        <div className="absolute bottom-20 right-20 w-24 h-24 gradient-collabx rounded-full animate-bounce-slow opacity-15" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="gradient-collabx-text">CollabX</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              We're on a mission to revolutionize how creators and brands collaborate, 
              making authentic partnerships accessible to everyone.
            </p>

            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-collabx-text">10K+</div>
                <div className="text-gray-600">Creators</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-collabx-text">500+</div>
                <div className="text-gray-600">Brands</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-collabx-text">$2M+</div>
                <div className="text-gray-600">Paid Out</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section ref={missionRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={missionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Our <span className="gradient-collabx-text">Mission</span>
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                CollabX was born from the belief that every creator deserves access to meaningful 
                brand partnerships, regardless of their follower count or background. We're building 
                the future of influencer marketing—one where authenticity trumps vanity metrics.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our platform uses advanced AI matching algorithms to connect creators with brands 
                that align with their values, audience, and content style, ensuring every collaboration 
                is genuine and impactful.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={missionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <Target className="h-12 w-12 gradient-collabx-text mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Precision Matching</h3>
                  <p className="text-sm text-gray-600">AI-powered algorithm ensures perfect brand-creator fit</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 gradient-collabx-text mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Community First</h3>
                  <p className="text-sm text-gray-600">Building a supportive ecosystem for all creators</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-12 w-12 gradient-collabx-text mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Growth Focused</h3>
                  <p className="text-sm text-gray-600">Tools and insights to help creators scale their business</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <Award className="h-12 w-12 gradient-collabx-text mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Quality Assured</h3>
                  <p className="text-sm text-gray-600">Curated brands and campaigns for premium partnerships</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section ref={timelineRef} className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="gradient-collabx-text">Journey</span>
            </h2>
            <p className="text-xl text-gray-600">From startup to the leading creator collaboration platform</p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 gradient-collabx"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'} mb-12`}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="text-2xl font-bold gradient-collabx-text mb-2">{item.year}</div>
                      <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 gradient-collabx rounded-full border-4 border-white shadow-lg"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Meet Our <span className="gradient-collabx-text">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Passionate individuals working together to revolutionize creator collaborations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={teamInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group"
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:shadow-purple-200/50">
                  <CardContent className="p-6 text-center">
                    <motion.img
                      src={member.avatar}
                      alt={member.name}
                      className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    />
                    <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                    <p className="gradient-collabx-text font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="gradient-collabx-text">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at CollabX
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="text-center group"
                >
                  <motion.div
                    className="w-20 h-20 gradient-collabx rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-2xl transition-shadow duration-300"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                  >
                    <IconComponent className="h-10 w-10 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-4 group-hover:gradient-collabx-text transition-all duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Trusted by <span className="gradient-collabx-text">Leading Brands</span>
            </h2>
            <p className="text-xl text-gray-600">Join hundreds of brands already using CollabX</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img
                  src={partner}
                  alt={`Partner ${index + 1}`}
                  className="w-full h-12 object-contain"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
