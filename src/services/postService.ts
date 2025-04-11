
import { Post } from "../types";

// Mock post data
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

// Post service
export const postService = {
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
