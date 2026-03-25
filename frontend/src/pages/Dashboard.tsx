import Navbar from "@/components/layout/Navbar";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { recipes } from "@/data/mockData";
import RecipeCard from "@/components/recipes/RecipeCard";
import { recipeApi, type RecipeDto } from "@/services/api";
import { ArrowRight, Heart, Bookmark, ShoppingCart, ChefHat, Leaf, CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";

import recipePasta from "@/assets/recipe-pasta.jpg";
import recipeBowl from "@/assets/recipe-bowl.jpg";
import recipeSalmon from "@/assets/recipe-salmon.jpg";
import recipeStirfry from "@/assets/recipe-stirfry.jpg";
import recipeMezze from "@/assets/recipe-mezze.jpg";
import recipePancakes from "@/assets/recipe-pancakes.jpg";

const imageMap: Record<string, string> = {
  "/src/assets/recipe-pasta.jpg": recipePasta,
  "/src/assets/recipe-bowl.jpg": recipeBowl,
  "/src/assets/recipe-salmon.jpg": recipeSalmon,
  "/src/assets/recipe-stirfry.jpg": recipeStirfry,
  "/src/assets/recipe-mezze.jpg": recipeMezze,
  "/src/assets/recipe-pancakes.jpg": recipePancakes,
};

function dtoToCard(r: RecipeDto) {
  const cuisine = r.cuisine?.trim() || "—";
  const tags = r.tags?.length ? r.tags : ["Recipe"];
  const prepTime = r.prepTimeMins != null ? `${r.prepTimeMins} min` : "—";
  const image = r.imageUrl?.trim() || "/placeholder.svg";
  return {
    id: r.id,
    title: r.title,
    image,
    prepTime,
    cuisine,
    tags,
    liked: false as boolean | undefined,
    saved: false as boolean | undefined,
  };
}

const Dashboard = () => {
  const { user } = useAuth();
  const likedRecipes = recipes.filter((r) => r.liked);
  const savedRecipes = recipes.filter((r) => r.saved);
  const [recommended, setRecommended] = useState<ReturnType<typeof dtoToCard>[]>([]);
  const displayName = user?.name?.split(" ")[0] ?? "there";

  useEffect(() => {
    recipeApi
      .list()
      .then(({ data }) => setRecommended(data.recipes.slice(0, 6).map(dtoToCard)))
      .catch(() => setRecommended([]));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Welcome */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl mb-2">Welcome back, {displayName} 👋</h1>
          <p className="text-muted-foreground">Here's your personalized meal planning hub.</p>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: CalendarDays, label: "Weekly Planner", to: "/planner", color: "bg-primary/10 text-primary" },
            { icon: ShoppingCart, label: "Grocery List", to: "/grocery-list", color: "bg-accent/15 text-accent" },
            { icon: Leaf, label: "My Pantry", to: "/pantry", color: "bg-secondary text-secondary-foreground" },
            { icon: ChefHat, label: "Browse Recipes", to: "/recipes", color: "bg-warm text-warm-foreground" },
          ].map((a) => (
            <Link key={a.label} to={a.to} className="flex flex-col items-center gap-2 p-5 rounded-xl bg-card border shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all hover:-translate-y-0.5">
              <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${a.color}`}>
                <a.icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">{a.label}</span>
            </Link>
          ))}
        </div>

        {/* Meal plan summary */}
        <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] p-6 mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl">This week's plan</h2>
            <Link to="/planner" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
              View planner <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
              <div key={day} className={`rounded-lg p-3 text-center ${i === 0 ? 'bg-primary/10 border-primary/20 border' : 'bg-muted'}`}>
                <p className="text-xs font-semibold text-muted-foreground mb-1">{day}</p>
                <p className="text-xs font-medium truncate">{["Pasta", "Salmon", "Stir-Fry", "Bowl", "Salmon", "Pasta", "Prep"][i]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Liked recipes */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl flex items-center gap-2"><Heart className="w-5 h-5 text-accent" /> Liked Recipes</h2>
            <Link to="/recipes" className="text-sm text-primary font-medium hover:underline">See all</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {likedRecipes.map((r) => (
              <RecipeCard key={r.id} {...r} image={imageMap[r.image] || r.image} />
            ))}
          </div>
        </div>

        {/* Saved recipes */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl flex items-center gap-2"><Bookmark className="w-5 h-5 text-primary" /> Saved Recipes</h2>
            <Link to="/recipes" className="text-sm text-primary font-medium hover:underline">See all</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedRecipes.map((r) => (
              <RecipeCard key={r.id} {...r} image={imageMap[r.image] || r.image} />
            ))}
          </div>
        </div>

        {/* Recommended (from API / database when available) */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl">Recommended for you</h2>
            <Link to="/recipes" className="text-sm text-primary font-medium hover:underline">
              Browse all
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommended.length > 0 ? (
              recommended.map((r) => <RecipeCard key={r.id} {...r} image={imageMap[r.image] || r.image} />)
            ) : (
              recipes.slice(3, 6).map((r) => <RecipeCard key={r.id} {...r} image={imageMap[r.image] || r.image} />)
            )}
          </div>
        </div>

        {/* Pantry preview */}
        <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] p-6 mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl">Pantry snapshot</h2>
            <Link to="/pantry" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
              Manage pantry <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Olive Oil", "Spaghetti", "Tomatoes", "Quinoa", "Chickpeas", "Garlic", "Eggs", "Butter", "Soy Sauce"].map((item) => (
              <span key={item} className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Grocery status */}
        <div className="bg-primary/5 rounded-xl border border-primary/10 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl mb-1">Grocery list ready</h2>
              <p className="text-sm text-muted-foreground">18 items · 5 already in pantry · Est. $67.43</p>
            </div>
            <Link to="/grocery-list" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
              <ShoppingCart className="w-4 h-4" /> View List
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
