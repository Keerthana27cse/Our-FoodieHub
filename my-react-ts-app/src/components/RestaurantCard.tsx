import { Star, Clock, DollarSign } from "lucide-react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

interface RestaurantCardProps {
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  priceRange: string;
  image: string;
  discount?: string;
}

const RestaurantCard = ({
  name,
  cuisine,
  rating,
  deliveryTime,
  priceRange,
  image,
  discount,
}: RestaurantCardProps) => {
  return (
    <Card className="group overflow-hidden border-border hover:shadow-[var(--shadow-card-hover)] transition-[var(--transition-smooth)] cursor-pointer">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {discount && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
            {discount}
          </Badge>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">{cuisine}</p>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-primary">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-medium">{rating}</span>
          </div>
          
          <div className="flex items-center gap-3 text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{deliveryTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              <span>{priceRange}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default RestaurantCard;
