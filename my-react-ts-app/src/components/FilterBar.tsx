import { Button } from "@/components/ui/button";

const filters = [
  "All",
  "Fast Food",
  "Italian",
  "Chinese",
  "Indian",
  "Mexican",
  "Japanese",
  "American",
];

const FilterBar = ({ selectedCuisine, onSelectCuisine }) => {
  return (
    <div className="border-b border-border bg-card sticky top-0 z-10">
      <div className="container px-4 py-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={selectedCuisine === filter ? "default" : "outline"}
              size="sm"
              className={`transition-colors ${
                selectedCuisine === filter
                  ? "bg-primary text-white"
                  : "hover:border-primary hover:text-primary"
              }`}
              onClick={() => onSelectCuisine(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
