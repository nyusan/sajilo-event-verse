
import { Button } from "@/components/ui/button";
import { FileImage, Plus } from "lucide-react";

interface EmptyPostsStateProps {
  filter: string;
  onCreate: () => void;
}

const EmptyPostsState = ({ filter, onCreate }: EmptyPostsStateProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-8 text-center">
      <FileImage className="h-12 w-12 mx-auto mb-4 text-gray-400" />
      <h3 className="text-xl font-semibold mb-2">No posts found</h3>
      <p className="text-gray-500 mb-6">
        {filter !== "all" 
          ? `You don't have any ${filter} posts yet.` 
          : "You haven't created any posts yet."}
      </p>
      <Button onClick={onCreate}>
        <Plus className="mr-2 h-4 w-4" /> Create Your First Post
      </Button>
    </div>
  );
};

export default EmptyPostsState;
