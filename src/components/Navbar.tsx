import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, User, Bell, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getUser, isAuthenticated, getUserInitials } from "@/utils/auth";
import UserProfile from "./UserProfile";
import SearchBar from "./SearchBar";
import favicon from "../assets/favicon.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState("up");
  const location = useLocation();
  const user = getUser();
  const authenticated = isAuthenticated();

  useEffect(() => {
    let lastScroll = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 20);

      if (currentScroll > lastScroll && currentScroll > 100) {
        setScrollDirection("down");
      } else if (currentScroll < lastScroll) {
        setScrollDirection("up");
      }

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getNavLinks = () => {
    const baseLinks = [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" }
    ];

    if (authenticated && user) {
      if (user.type === "creator") {
        return [
          ...baseLinks,
          { name: "Opportunities", href: "/opportunities" }
        ];
      } else {
        return [
          ...baseLinks,
          { name: "Creators", href: "/creators" },
          { name: "Dashboard", href: "/dashboard" }
        ];
      }
    }

    return [...baseLinks, { name: "Opportunities", href: "/opportunities" }];
  };

  const navLinks = getNavLinks();
  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: scrollDirection === "down" ? -100 : 0 }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="group inline-block">
              <div className="flex items-center space-x-2 transition-transform duration-300 group-hover:rotate-6">
                <img src={favicon} className="w-8 h-8" alt="CollabX Logo" />
                <span className="text-2xl font-bold gradient-collabx-text">CollabX</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-10">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`relative text-base font-semibold transition-all duration-200
                      after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] 
                      after:bg-purple-600 after:transition-all after:duration-300
                      ${active ? "text-purple-600 after:w-4/5" : scrolled ? "text-gray-700 after:w-0" : "text-gray-600 after:w-0"}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Search Bar */}
            <div className="hidden lg:block flex-1 max-w-md mx-8">
              <SearchBar />
            </div>

            {/* Auth Section */}
            <div className="hidden md:flex items-center space-x-4">
              {authenticated && user ? (
                <div className="flex items-center space-x-3">

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsProfileOpen(true)}
                    className="flex items-center space-x-2"
                  >
                    <div className="w-8 h-8 gradient-collabx rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        getUserInitials(user.name)
                      )}
                    </div>
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link to="/auth">
                    <Button
                      size="sm"
                      className="gradient-collabx text-white border-0 transition-all duration-300 hover:scale-105 active:scale-95 text-base px-5 py-2"
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden z-50">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-800 hover:bg-gray-100"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t shadow-lg"
            >
              <div className="px-4 py-6 space-y-4">
                <div className="lg:hidden">
                  <SearchBar />
                </div>

                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`block text-base font-medium transition-colors hover:text-purple-600 ${
                      isActive(link.href)
                        ? "text-purple-600 font-semibold"
                        : "text-gray-700"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}

                {/* Mobile Auth */}
                {authenticated && user ? (
                  <div className="pt-4 border-t">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 gradient-collabx rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {user.avatar ? (
                          <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                        ) : (
                          getUserInitials(user.name)
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mb-2"
                      onClick={() => {
                        setIsProfileOpen(true);
                        setIsMenuOpen(false);
                      }}
                    >
                      <User className="h-4 w-4 mr-2" />
                      View Profile
                    </Button>
                  </div>
                ) : (
                  <div className="pt-4 border-t space-y-2">
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full">
                        Sign In
                      </Button>
                    </Link>
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                      <Button size="sm" className="w-full gradient-collabx text-white border-0 text-base">
                        Get Started
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* User Profile Modal */}
      {isProfileOpen && <UserProfile onClose={() => setIsProfileOpen(false)} />}
    </>
  );
};

export default Navbar;
