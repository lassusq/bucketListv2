import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Calendar, Check, Trash2, Plane, Mountain } from "lucide-react";
import type { BucketListItem } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface BucketListItemProps {
  item: BucketListItem;
}

const categoryConfig = {
  travel: { 
    color: "bg-ocean", 
    icon: Plane,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  sports: { 
    color: "bg-sunset", 
    icon: Mountain,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  adventure: { 
    color: "bg-forest", 
    icon: Mountain,
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
};

export default function BucketListItemComponent({ item }: BucketListItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const config = categoryConfig[item.category as keyof typeof categoryConfig] || categoryConfig.adventure;
  const Icon = config.icon;

  const completeMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("PATCH", `/api/bucket-list/${item.id}/complete`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bucket-list"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Adventure Completed! 🎉",
        description: "Congratulations on achieving your goal!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to complete adventure. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("DELETE", `/api/bucket-list/${item.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bucket-list"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Adventure Removed",
        description: "The adventure has been removed from your bucket list.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete adventure. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleComplete = () => {
    if (!item.completed) {
      completeMutation.mutate();
    }
  };

  const handleDelete = () => {
    if (isDeleting) {
      deleteMutation.mutate();
    } else {
      setIsDeleting(true);
      setTimeout(() => setIsDeleting(false), 3000); // Reset after 3 seconds
    }
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group ${item.completed ? 'ring-2 ring-forest' : ''}`}>
      <div 
        className="relative h-48 bg-cover bg-center"
        style={{ backgroundImage: `url('${config.image}')` }}
      >
        {item.completed && (
          <div className="absolute inset-0 bg-green-900 bg-opacity-20"></div>
        )}
        
        <div className="absolute top-3 left-3">
          <span className={`${config.color} text-white px-3 py-1 rounded-full text-sm font-medium`}>
            <Icon className="h-3 w-3 mr-1 inline" />
            {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
          </span>
        </div>
        
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <Button
            size="sm"
            variant="destructive"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className={`w-8 h-8 rounded-full p-0 ${isDeleting ? 'bg-red-600' : 'bg-red-500'}`}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>

        {item.completed && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-forest text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
              <Check className="h-8 w-8" />
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">{item.title}</h3>
        <p className="text-slate-600 text-sm mb-4">{item.description}</p>
        
        <div className="flex items-center justify-between">
          <div className={`flex items-center space-x-2 text-sm ${item.completed ? 'text-forest font-medium' : 'text-slate-500'}`}>
            <Calendar className="h-4 w-4" />
            <span>
              {item.completed && item.completedAt
                ? `Completed ${format(new Date(item.completedAt), 'MMM yyyy')}`
                : `Added ${format(new Date(item.createdAt), 'MMM yyyy')}`
              }
            </span>
          </div>
          
          <Button
            onClick={handleComplete}
            disabled={item.completed || completeMutation.isPending}
            className={`${
              item.completed 
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed' 
                : 'bg-forest hover:bg-forest/90 text-white'
            }`}
          >
            <Check className="h-4 w-4 mr-2" />
            {item.completed ? 'Completed' : 'Complete'}
          </Button>
        </div>
      </div>
    </div>
  );
}
