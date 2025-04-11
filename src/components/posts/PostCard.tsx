
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { 
  CalendarClock, Edit, 
  Eye, Heart, MessageSquare, 
  Trash2, UserRound
} from "lucide-react";
import { formatDate } from "../../utils/dateUtils";
import { Post } from "../../types";

interface PostCardProps {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (post: Post) => void;
}

const PostCard = ({ post, onEdit, onDelete }: PostCardProps) => {
  return (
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
              onClick={() => onEdit(post)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-red-500"
              onClick={() => onDelete(post)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PostCard;
