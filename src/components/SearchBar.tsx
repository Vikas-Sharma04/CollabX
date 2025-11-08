import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, Building, Target, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { useApi } from "@/hooks/useApi";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState({ creators: [], brands: [], campaigns: [] });
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { searchAll, loading } = useApi();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const searchData = async () => {
      if (query.length > 2) {
        const searchResults = await searchAll(query);
        setResults(searchResults);
        setIsOpen(true);
      } else {
        setIsOpen(false);
        setResults({ creators: [], brands: [], campaigns: [] });
      }
    };

    const debounceTimer = setTimeout(searchData, 300);
    return () => clearTimeout(debounceTimer);
  }, [query, searchAll]);

  const handleResultClick = (type: string, id: number) => {
    setIsOpen(false);
    setQuery("");
    
    if (type === "campaign") {
      navigate(`/campaign/${id}`);
    } else if (type === "creator" || type === "brand") {
      navigate("/opportunities");
    }
  };

  const totalResults = results.creators.length + results.brands.length + results.campaigns.length;

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search creators, brands, campaigns..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 pr-4"
          onFocus={() => query.length > 2 && setIsOpen(true)}
        />
        {loading && (
          <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-gray-400" />
        )}
      </div>

      <AnimatePresence>
        {isOpen && totalResults > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-2xl border z-50 max-h-96 overflow-y-auto"
          >
            {results.campaigns.length > 0 && (
              <div className="p-2">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">
                  Campaigns ({results.campaigns.length})
                </div>
                {results.campaigns.map((campaign: any) => (
                  <motion.div
                    key={campaign.id}
                    whileHover={{ backgroundColor: "#f9fafb" }}
                    className="flex items-center space-x-3 p-3 rounded-lg cursor-pointer"
                    onClick={() => handleResultClick("campaign", campaign.id)}
                  >
                    <Target className="h-4 w-4 text-purple-600" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{campaign.title}</div>
                      <div className="text-xs text-gray-500">{campaign.brand} • {campaign.budget}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {results.creators.length > 0 && (
              <div className="p-2 border-t">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">
                  Creators ({results.creators.length})
                </div>
                {results.creators.map((creator: any) => (
                  <motion.div
                    key={creator.id}
                    whileHover={{ backgroundColor: "#f9fafb" }}
                    className="flex items-center space-x-3 p-3 rounded-lg cursor-pointer"
                    onClick={() => handleResultClick("creator", creator.id)}
                  >
                    <User className="h-4 w-4 text-blue-600" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{creator.name}</div>
                      <div className="text-xs text-gray-500">{creator.niche} • {creator.followers} followers</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {results.brands.length > 0 && (
              <div className="p-2 border-t">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">
                  Brands ({results.brands.length})
                </div>
                {results.brands.map((brand: any) => (
                  <motion.div
                    key={brand.id}
                    whileHover={{ backgroundColor: "#f9fafb" }}
                    className="flex items-center space-x-3 p-3 rounded-lg cursor-pointer"
                    onClick={() => handleResultClick("brand", brand.id)}
                  >
                    <Building className="h-4 w-4 text-green-600" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{brand.name}</div>
                      <div className="text-xs text-gray-500">{brand.industry} • {brand.campaigns} campaigns</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
