import Navbar from "@/components/layout/Navbar";
import RecipeCard from "@/components/recipes/RecipeCard";
import { recipes } from "@/data/mockData";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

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

const filters = [
  { label: "All", value: "all" },
  { label: "Vegetarian", value: "Vegetarian" },
  { label: "Vegan", value: "Vegan" },
  { label: "High Protein", value: "High Protein" },
  { label: "Quick", value: "Quick" },
  { label: "Budget", value: "Budget" },
  { label: "Gluten-Free", value: "Gluten-Free" },
  { label: "Breakfast", value: "Breakfast" },
];

const cuisines = ["All", "Italian", "Asian", "American", "Mediterranean", "Fusion"];

const BrowseRecipes = () => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeCuisine, setActiveCuisine] = useState("All");

  const filtered = recipes.filter((r) => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === "all" || r.tags.includes(activeFilter);
    const matchCuisine = activeCuisine === "All" || r.cuisine === activeCuisine;
    return matchSearch && matchFilter && matchCuisine;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl mb-2">Browse Recipes</h1>
          <p className="text-muted-foreground">Find your next favorite meal. Filter by taste, diet, or time.</p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-muted transition-colors">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === f.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Cuisines */}
        <div className="flex flex-wrap gap-2 mb-8">
          {cuisines.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCuisine(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                activeCuisine === c
                  ? "border-primary text-primary bg-primary/5"
                  : "border-border text-muted-foreground hover:border-primary/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((r) => (
            <RecipeCard key={r.id} {...r} image={imageMap[r.image] || r.image} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No recipes found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseRecipes;
