import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import heroImage from "../assets/hero-food.jpg";

const Hero = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    onSearch(query); // ✅ send to parent
  };

  return (
    <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
      </div>

      <div className="relative z-10 container px-4 text-center text-white">
        <h2 className="text-5xl md:text-6xl font-bold mb-4">
          Discover the Best Restaurants
        </h2>
        <p className="text-xl md:text-2xl mb-8 text-white/90">
          Order food from your favorite restaurants
        </p>

        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-3 bg-white rounded-lg p-2 shadow-xl">
            <div className="flex-1 flex items-center gap-2 px-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for restaurants, cuisines, or dishes..."
                className="border-0 focus-visible:ring-0 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90"
              onClick={handleSearch}
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
