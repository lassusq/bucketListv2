import { Search, Plane, Mountain } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onAddClick: () => void;
}

export default function SearchFilters({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  onAddClick,
}: SearchFiltersProps) {
  const categories = [
    { id: "all", label: "All", icon: null },
    { id: "travel", label: "Travel", icon: Plane },
    { id: "sports", label: "Sports", icon: Mountain },
    { id: "adventure", label: "Adventure", icon: Mountain },
  ];

  return (
    <div className="mb-8">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="w-full lg:w-96">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search your adventures..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 h-12 rounded-xl border-slate-300 focus:ring-2 focus:ring-ocean focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            
            return (
              <Button
                key={category.id}
                variant={isActive ? "default" : "secondary"}
                onClick={() => onCategoryChange(category.id)}
                className={`rounded-full transition-all duration-200 ${
                  isActive 
                    ? "bg-ocean hover:bg-ocean/90 text-white" 
                    : "bg-slate-200 hover:bg-slate-300 text-slate-700"
                }`}
              >
                {Icon && <Icon className="h-4 w-4 mr-2" />}
                {category.label}
              </Button>
            );
          })}
        </div>

        <Button
          onClick={onAddClick}
          className="bg-sunset hover:bg-sunset/90 text-white rounded-xl font-medium shadow-lg hover:shadow-xl"
        >
          <Mountain className="h-4 w-4 mr-2" />
          Add Adventure
        </Button>
      </div>
    </div>
  );
}
