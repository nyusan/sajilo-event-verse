
import { useState, useEffect } from "react";
import { 
  Dialog, DialogContent, DialogDescription, 
  DialogFooter, DialogHeader, DialogTitle 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import { Post } from "../../types";

interface PostFormData {
  title: string;
  content: string;
  imageUrl: string;
  status: 'draft' | 'published' | 'rejected';
}

interface PostFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedPost: Post | null;
  onSubmit: (formData: PostFormData) => void;
}

const PostFormDialog = ({ 
  open, 
  onOpenChange, 
  selectedPost, 
  onSubmit 
}: PostFormDialogProps) => {
  const [formData, setFormData] = useState<PostFormData>({
    title: "",
    content: "",
    imageUrl: "",
    status: "draft"
  });

  // Update form data when selected post changes
  useEffect(() => {
    if (selectedPost) {
      setFormData({
        title: selectedPost.title,
        content: selectedPost.content,
        imageUrl: selectedPost.imageUrl,
        status: selectedPost.status
      });
    } else {
      setFormData({
        title: "",
        content: "",
        imageUrl: "",
        status: "draft"
      });
    }
  }, [selectedPost]);

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{selectedPost ? "Edit Post" : "Create New Post"}</DialogTitle>
          <DialogDescription>
            {selectedPost 
              ? "Update your post details below"
              : "Fill in the details for your new post"}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Title
            </label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="Enter post title"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="content" className="text-sm font-medium">
              Content
            </label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
              placeholder="Write your post content here..."
              rows={5}
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="imageUrl" className="text-sm font-medium">
              Image URL
            </label>
            <Input
              id="imageUrl"
              value={formData.imageUrl}
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
              placeholder="Enter image URL for your post"
            />
            {formData.imageUrl && (
              <div className="mt-2 h-32 w-full overflow-hidden rounded-md">
                <img 
                  src={formData.imageUrl}
                  alt="Post preview"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://placehold.co/400x300?text=Preview+Unavailable";
                  }}
                />
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <label htmlFor="status" className="text-sm font-medium">
              Status
            </label>
            <Select
              value={formData.status}
              onValueChange={(value) => setFormData({
                ...formData, 
                status: value as 'draft' | 'published' | 'rejected'
              })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select post status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {selectedPost ? "Update Post" : "Create Post"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PostFormDialog;
