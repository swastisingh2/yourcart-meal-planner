import { Heart, Bookmark, Plus, Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface RecipeCardProps {
  id: string;
  title: string;
  image: string;
  prepTime: string;
  cuisine: string;
  tags: string[];
  liked?: boolean;
  saved?: boolean;
}

const RecipeCard = ({ id, title, image, prepTime, cuisine, tags, liked, saved }: RecipeCardProps) => (
  <Link to={`/recipes/${id}`} className="group block">
    <div className="rounded-xl overflow-hidden bg-card border shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300 group-hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={(e) => { e.preventDefault(); }}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-colors ${liked ? 'bg-destructive text-destructive-foreground' : 'bg-card/70 text-foreground hover:bg-card'}`}
          >
            <Heart className="w-4 h-4" fill={liked ? "currentColor" : "none"} />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); }}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-colors ${saved ? 'bg-primary text-primary-foreground' : 'bg-card/70 text-foreground hover:bg-card'}`}
          >
            <Bookmark className="w-4 h-4" fill={saved ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-card/80 backdrop-blur-md text-xs font-medium text-foreground">
            <Clock className="w-3 h-3" /> {prepTime}
          </span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-primary mb-1">{cuisine}</p>
        <h3 className="font-serif text-lg text-card-foreground mb-2 leading-snug">{title}</h3>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
        <button
          onClick={(e) => { e.preventDefault(); }}
          className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-primary/20 text-primary text-sm font-medium hover:bg-secondary transition-colors"
        >
          <Plus className="w-4 h-4" /> Add to Plan
        </button>
      </div>
    </div>
  </Link>
);

export default RecipeCard;
