import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { BucketListItem } from "@shared/schema";
import HeroSection from "../components/hero-section";
import SearchFilters from "../components/search-filters";
import BucketListItemComponent from "../components/bucket-list-item";
import AddItemModal from "../components/add-item-modal";
import { Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const { data: items = [], isLoading } = useQuery<BucketListItem[]>({
    queryKey: ["/api/bucket-list"],
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Mountain className="h-12 w-12 text-ocean mx-auto mb-4 animate-pulse" />
          <p className="text-slate-600">Loading your adventures...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Mountain className="h-8 w-8 text-ocean" />
              <h1 className="text-xl font-bold text-slate-800">Adventure Bucket List</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-slate-600 hidden sm:block">
                {(stats as any)?.completedItems || 0} completed
              </span>
              <div className="w-8 h-8 bg-ocean rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">A</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <HeroSection stats={stats} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddClick={() => setIsAddModalOpen(true)}
        />

        {filteredItems.length === 0 && !isLoading ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <Mountain className="h-16 w-16 text-slate-300 mx-auto mb-6" />
              <h3 className="text-2xl font-semibold text-slate-800 mb-4">
                {searchQuery || activeCategory !== "all" 
                  ? "No adventures found" 
                  : "Your Adventure Awaits!"
                }
              </h3>
              <p className="text-slate-600 mb-8">
                {searchQuery || activeCategory !== "all"
                  ? "Try adjusting your search or category filter"
                  : "Start building your bucket list of incredible experiences, thrilling adventures, and unforgettable journeys."
                }
              </p>
              <Button 
                onClick={() => setIsAddModalOpen(true)}
                className="bg-sunset hover:bg-sunset/90 text-white shadow-lg hover:shadow-xl"
              >
                <Mountain className="h-4 w-4 mr-2" />
                Add Your First Adventure
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <BucketListItemComponent key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>

      <AddItemModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />

      {/* Footer */}
      <footer className="bg-slate-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Mountain className="h-8 w-8 text-ocean" />
                <h3 className="text-lg font-bold">Adventure Bucket List</h3>
              </div>
              <p className="text-slate-300">Turn your dreams into adventures and your adventures into unforgettable memories.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-slate-300">
                <li>Track Adventures</li>
                <li>Category Organization</li>
                <li>Progress Monitoring</li>
                <li>Mobile Optimized</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center"><Mountain className="h-4 w-4 mr-2" />Travel Destinations</li>
                <li className="flex items-center"><Mountain className="h-4 w-4 mr-2" />Sports Challenges</li>
                <li className="flex items-center"><Mountain className="h-4 w-4 mr-2" />Adventure Activities</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-300">
            <p>&copy; 2024 Adventure Bucket List. Made for dreamers and doers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
