import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FilterBar from "@/components/FilterBar";
import RestaurantCard from "@/components/RestaurantCard";

const restaurants = [
  {
    id: 1,
    name: "Pizza Paradise",
    cuisine: "Italian, Pizza, Fast Food",
    rating: 4.5,
    deliveryTime: "30-40 min",
    priceRange: "30",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=300&fit=crop",
    discount: "20% OFF",
  },
  {
    id: 2,
    name: "Burger House",
    cuisine: "American, Burgers, Fast Food",
    rating: 4.3,
    deliveryTime: "25-35 min",
    priceRange: "$",
    image:
      "https://images.unsplash.com/photo-1533417177250-227597f5b264?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8NnwyNzk4NzZ8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=1000",
    discount: "15% OFF",
  },
  {
    id: 3,
    name: "Sushi Heaven",
    cuisine: "Japanese, Sushi, Asian",
    rating: 4.7,
    deliveryTime: "40-50 min",
    priceRange: "$$$",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&h=300&fit=crop",
    discount: "15% OFF",
  },
  {
    id: 4,
    name: "Taco Fiesta",
    cuisine: "Mexican, Tacos, Street Food",
    rating: 4.4,
    deliveryTime: "20-30 min",
    priceRange: "$",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=300&fit=crop",
    discount: "25% OFF",
  },
  {
    id: 5,
    name: "Dragon Wok",
    cuisine: "Chinese, Asian, Noodles",
    rating: 4.6,
    deliveryTime: "35-45 min",
    priceRange: "$$",
    image:
      "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=500&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Spice Route",
    cuisine: "Indian, Curry, Vegetarian",
    rating: 4.8,
    deliveryTime: "40-50 min",
    priceRange: "$$",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&h=300&fit=crop",
    discount: "30% OFF",
  },
  {
    id: 7,
    name: "Egg Curry",
    cuisine: "Indian, Curry, Vegetarian",
    rating: 4.8,
    deliveryTime: "40-50 min",
    priceRange: "$ 890",
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000",
    discount: "30% OFF",
  },
  {
    id: 8,
    name: "Panneer Masala",
    cuisine: "Indian, Curry, Vegetarian",
    rating: 4.8,
    deliveryTime: "40-50 min",
    priceRange: "$ 890",
    image:
      "https://images.unsplash.com/photo-1551881192-002e02ad3d87?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Zm9vZCUyMHBhbmVlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000",
    discount: "30% OFF",
  },
  {
    id: 9,
    name: "Noodles",
    cuisine: "Chinese, Asian, Noodles",
    rating: 4.8,
    deliveryTime: "40-50 min",
    priceRange: "$ 890",
    image:
      "https://plus.unsplash.com/premium_photo-1694670234085-4f38b261ce5b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000",
  },
  {
    id: 10,
    name: "Paasta",
    cuisine: "Chinese, Asian, Noodles",
    rating: 4.8,
    deliveryTime: "40-50 min",
    priceRange: "$ 890",
    image:
      "https://media.istockphoto.com/id/1139967131/photo/penne-pasta-in-tomato-sauce-and-decorated-with-greens-on-a-background-of-concrete-top-view.jpg?s=612x612&w=0&k=20&c=syzrvJj1ja559Osq1Qi_d50LBVSj945NoqjO9z5BQME=",
  },
];

const Index = () => {
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Combined filter: cuisine + search
 const filteredRestaurants = restaurants.filter((r) => {
  const matchCuisine =
    selectedCuisine === "All" ||
    r.cuisine.toLowerCase().includes(selectedCuisine.toLowerCase());

  const matchSearch =
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (r.discount && r.discount.toLowerCase().includes(searchTerm.toLowerCase()));

  return matchCuisine && matchSearch;
});



return (
    <div className="min-h-screen bg-background">
      <Header onSelectFilter={setSelectedCuisine} />
      <Hero onSearch={setSearchTerm} />
      <FilterBar
        selectedCuisine={selectedCuisine}
        onSelectCuisine={setSelectedCuisine}
      />

      <main className="container px-4 py-8">
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border p-2 rounded w-full md:w-1/2 mb-6"
          />

          <h2 className="text-2xl font-bold text-foreground mb-2">
            Popular Restaurants Near You
          </h2>
          <p className="text-muted-foreground">
            {filteredRestaurants.length} restaurants available
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} {...restaurant} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;