
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Dialog, DialogContent, DialogDescription, 
  DialogFooter, DialogHeader, DialogTitle 
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import { toast } from "sonner";
import { 
  CalendarClock, Edit, FileImage, 
  MessageSquare, Plus, Trash2, UserRound, 
  Eye, Share2, Heart
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { formatDate } from "../utils/dateUtils";

// Post type definition (would usually be in types/index.ts)
type Post = {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  artistId: string;
  artistName: string;
  createdAt: string;
  likes: number;
  comments: number;
  status: 'draft' | 'published' | 'rejected';
};

// Mock post service (would usually be in a separate file)
const mockPosts: Post[] = [
  {
    id: "post_1",
    title: "Upcoming Acoustic Night",
    content: "Join us for an intimate acoustic session featuring some of Nepal's best talents. Limited seats available!",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1074&ixlib=rb-4.0.3",
    artistId: "artist_1",
    artistName: "Sajilo Artist",
    createdAt: "2023-11-10T14:30:00",
    likes: 24,
    comments: 5,
    status: 'published'
  },
  {
    id: "post_2",
    title: "Behind the Scenes - New Album",
    content: "Here's a sneak peek into our recording sessions for the upcoming album. Can't wait to share the full tracks with you all!",
    imageUrl: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1170&ixlib=rb-4.0.3",
    artistId: "artist_1",
    artistName: "Sajilo Artist",
    createdAt: "2023-11-05T09:15:00",
    likes: 42,
    comments: 8,
    status: 'published'
  },
  {
    id: "post_3",
    title: "Special Thanks to Our Fans",
    content: "Last night's show was incredible! Thank you to everyone who came out to support us. Your energy was unmatched!",
    imageUrl: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1170&ixlib=rb-4.0.3",
    artistId: "artist_1",
    artistName: "Sajilo Artist",
    createdAt: "2023-10-28T22:45:00",
    likes: 87,
    comments: 15,
    status: 'published'
  },
  {
    id: "post_4",
    title: "New Tour Dates Coming Soon",
    content: "We're finalizing details for our nationwide tour. Stay tuned for dates and venues!",
    imageUrl: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=1074&ixlib=rb-4.0.3",
    artistId: "artist_1",
    artistName: "Sajilo Artist",
    createdAt: "2023-10-20T11:20:00",
    likes: 56,
    comments: 12,
    status: 'draft'
  }
];

// Mock post service
const postService = {
  getArtistPosts: async (artistId: string): Promise<Post[]> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockPosts.filter(post => post.artistId === artistId);
  },
  
  createPost: async (post: Omit<Post, 'id' | 'createdAt' | 'likes' | 'comments'>): Promise<Post> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newPost: Post = {
      ...post,
      id: `post_${Date.now()}`,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0
    };
    return newPost;
  },
  
  updatePost: async (id: string, updates: Partial<Post>): Promise<Post> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const postIndex = mockPosts.findIndex(p => p.id === id);
    if (postIndex === -1) throw new Error("Post not found");
    
    const updatedPost = { ...mockPosts[postIndex], ...updates };
    return updatedPost;
  },
  
  deletePost: async (id: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return true;
  }
};

const ArtistPostsPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    imageUrl: "",
    status: "draft" as const
  });
  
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
    setDialogOpen(true);
  };
  
  const handleSubmit = async () => {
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
  
  const confirmDelete = (post: Post) => {
    setSelectedPost(post);
    setDeleteDialogOpen(true);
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
      
      <div className="mb-6">
        <div className="flex flex-wrap gap-3">
          <Button 
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All Posts
          </Button>
          <Button 
            variant={filter === "published" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("published")}
          >
            Published
          </Button>
          <Button 
            variant={filter === "draft" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("draft")}
          >
            Drafts
          </Button>
          <Button 
            variant={filter === "rejected" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("rejected")}
          >
            Rejected
          </Button>
        </div>
      </div>
      
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((_, index) => (
            <Card key={index} className="animate-pulse">
              <div className="h-48 bg-gray-200 rounded-t-lg"></div>
              <CardContent className="p-4">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6 mb-4"></div>
                <div className="flex justify-between items-center">
                  <div className="h-8 bg-gray-200 rounded w-24"></div>
                  <div className="h-8 bg-gray-200 rounded w-20"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.imageUrl} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
                <div className="absolute top-2 right-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    post.status === 'published' ? 'bg-green-100 text-green-800' : 
                    post.status === 'draft' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-red-100 text-red-800'
                  }`}>
                    {post.status}
                  </span>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-bold mb-2 line-clamp-1">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.content}</p>
                
                <div className="flex items-center text-gray-500 text-xs mb-4">
                  <UserRound className="h-3 w-3 mr-1" />
                  <span className="mr-3">{post.artistName}</span>
                  <CalendarClock className="h-3 w-3 mr-1" />
                  <span>{formatDate(post.createdAt)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3 text-sm">
                    <div className="flex items-center text-gray-500">
                      <Heart className="h-4 w-4 mr-1" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      <span>{post.comments}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-1">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => toast.info("View post details coming soon!")}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => {
                        setSelectedPost(post);
                        handleCreateOrEdit();
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="text-red-500"
                      onClick={() => confirmDelete(post)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <FileImage className="h-12 w-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold mb-2">No posts found</h3>
          <p className="text-gray-500 mb-6">
            {filter !== "all" 
              ? `You don't have any ${filter} posts yet.` 
              : "You haven't created any posts yet."}
          </p>
          <Button onClick={() => {
            setSelectedPost(null);
            handleCreateOrEdit();
          }}>
            <Plus className="mr-2 h-4 w-4" /> Create Your First Post
          </Button>
        </div>
      )}
      
      {/* Create/Edit Post Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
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
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {selectedPost ? "Update Post" : "Create Post"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Post</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this post? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ArtistPostsPage;
