
import { Button } from "@/components/ui/button";

interface PostFilterButtonsProps {
  currentFilter: string;
  onFilterChange: (filter: string) => void;
}

const PostFilterButtons = ({ currentFilter, onFilterChange }: PostFilterButtonsProps) => {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap gap-3">
        <Button 
          variant={currentFilter === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange("all")}
        >
          All Posts
        </Button>
        <Button 
          variant={currentFilter === "published" ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange("published")}
        >
          Published
        </Button>
        <Button 
          variant={currentFilter === "draft" ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange("draft")}
        >
          Drafts
        </Button>
        <Button 
          variant={currentFilter === "rejected" ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange("rejected")}
        >
          Rejected
        </Button>
      </div>
    </div>
  );
};

export default PostFilterButtons;
