import { useState, useEffect } from "react";
import { MapPin, User } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface HeaderProps {
  onSelectFilter: (filter: string) => void;
}

const Header = ({ onSelectFilter }: HeaderProps) => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // ✅ Load profile from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("userProfile");
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    localStorage.setItem("userProfile", JSON.stringify(profile));
    alert("Profile saved successfully ✅");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Left side - logo & nav */}
        <div className="flex items-center gap-8">
          <h1
            onClick={() => onSelectFilter("All")}
            className="cursor-pointer text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
          >
            FoodieHub
          </h1>

          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onSelectFilter("All")}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => onSelectFilter("All")}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Restaurants
            </button>
            <button
              onClick={() => onSelectFilter("All")}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Cuisines
            </button>
          </nav>
        </div>

        {/* Right side buttons */}
        <div className="flex items-center gap-4">

          {/* 📍 Location Dialog */}
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="hidden md:flex items-center gap-2"
              >
                <MapPin className="h-4 w-4" />
                <span className="text-sm">Location</span>
              </Button>
            </DialogTrigger>

            <DialogContent className="max-w-2xl">
              <iframe
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.368413547441!2d77.394!3d12.912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15f9a5d1c7b3%3A0xb5a!2sHexaware%20Technologies!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="400"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-md"
              ></iframe>
            </DialogContent>
          </Dialog>

          {/* 👤 Profile Dialog */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </DialogTrigger>

            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSave}>Save</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
};

export default Header;
