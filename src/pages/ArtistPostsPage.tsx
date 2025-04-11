
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { Post } from "../types";
import { postService } from "../services/postService";
import PostFilterButtons from "../components/posts/PostFilterButtons";
import PostCard from "../components/posts/PostCard";
import EmptyPostsState from "../components/posts/EmptyPostsState";
import PostFormDialog from "../components/posts/PostFormDialog";
import DeletePostDialog from "../components/posts/DeletePostDialog";
import PostsLoadingState from "../components/posts/PostsLoadingState";

const ArtistPostsPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [filter, setFilter] = useState<string>("all");
  
  const { user } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchPosts = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        const artistPosts = await postService.getArtistPosts(user.id);
        setPosts(artistPosts);
      } catch (error) {
        console.error("Error fetching posts:", error);
        toast.error("Failed to load posts");
      } finally {
        setLoading(false);
      }
    };
    
    fetchPosts();
  }, [user]);
  
  const handleCreateOrEdit = () => {
    setDialogOpen(true);
  };
  
  const handleSubmit = async (formData: {
    title: string;
    content: string;
    imageUrl: string;
    status: 'draft' | 'published' | 'rejected';
  }) => {
    if (!user) return;
    
    try {
      if (selectedPost) {
        // Update existing post
        await postService.updatePost(selectedPost.id, formData);
        setPosts(prevPosts => 
          prevPosts.map(post => 
            post.id === selectedPost.id 
              ? { ...post, ...formData }
              : post
          )
        );
        toast.success("Post updated successfully");
      } else {
        // Create new post
        const newPost = await postService.createPost({
          ...formData,
          artistId: user.id,
          artistName: user.name || "Unknown Artist",
        });
        setPosts(prevPosts => [newPost, ...prevPosts]);
        toast.success("Post created successfully");
      }
      setDialogOpen(false);
    } catch (error) {
      console.error("Error saving post:", error);
      toast.error("Failed to save post");
    }
  };
  
  const confirmDelete = (post: Post) => {
    setSelectedPost(post);
    setDeleteDialogOpen(true);
  };
  
  const handleDelete = async () => {
    if (!selectedPost) return;
    
    try {
      await postService.deletePost(selectedPost.id);
      setPosts(prevPosts => prevPosts.filter(post => post.id !== selectedPost.id));
      toast.success("Post deleted successfully");
      setDeleteDialogOpen(false);
    } catch (error) {
      console.error("Error deleting post:", error);
      toast.error("Failed to delete post");
    }
  };
  
  const filteredPosts = filter === "all" 
    ? posts 
    : posts.filter(post => post.status === filter);
  
  return (
    <div className="container mx-auto py-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Posts</h1>
          <p className="text-gray-500 mt-1">
            Create and manage posts to engage with your audience
          </p>
        </div>
        <Button 
          onClick={() => {
            setSelectedPost(null);
            handleCreateOrEdit();
          }}
          className="mt-4 md:mt-0"
        >
          <Plus className="mr-2 h-4 w-4" /> Create New Post
        </Button>
      </div>
      
      <PostFilterButtons 
        currentFilter={filter} 
        onFilterChange={setFilter} 
      />
      
      {loading ? (
        <PostsLoadingState />
      ) : filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <PostCard 
              key={post.id}
              post={post}
              onEdit={(post) => {
                setSelectedPost(post);
                handleCreateOrEdit();
              }}
              onDelete={confirmDelete}
            />
          ))}
        </div>
      ) : (
        <EmptyPostsState 
          filter={filter}
          onCreate={() => {
            setSelectedPost(null);
            handleCreateOrEdit();
          }}
        />
      )}
      
      {/* Post Form Dialog */}
      <PostFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        selectedPost={selectedPost}
        onSubmit={handleSubmit}
      />
      
      {/* Delete Confirmation Dialog */}
      <DeletePostDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default ArtistPostsPage;
