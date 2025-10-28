import { Link } from "react-router-dom";
import { Badge } from "./ui/badge";

interface ArticleCardProps {
  id: string;
  title: string;
  category: string;
  image: string;
  date: string;
  excerpt?: string;
  featured?: boolean;
}

export const ArticleCard = ({ id, title, category, image, date, excerpt, featured }: ArticleCardProps) => {
  if (featured) {
    return (
      <Link to={`/artikel/${id}`} className="block group">
        <div className="relative overflow-hidden rounded-lg aspect-[16/9]">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <Badge className="mb-3 bg-primary hover:bg-primary">{category}</Badge>
            <h2 className="text-2xl md:text-3xl font-bold mb-2 line-clamp-2">{title}</h2>
            <p className="text-sm text-white/80">{date}</p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/artikel/${id}`} className="block group">
      <div className="bg-card rounded-lg overflow-hidden border hover:shadow-lg transition-shadow">
        <div className="relative aspect-[16/9] overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-4">
          <Badge variant="secondary" className="mb-2 text-primary">{category}</Badge>
          <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          {excerpt && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{excerpt}</p>
          )}
          <p className="text-xs text-muted-foreground">{date}</p>
        </div>
      </div>
    </Link>
  );
};
