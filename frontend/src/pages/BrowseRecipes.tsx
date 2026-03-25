import Navbar from "@/components/layout/Navbar";
import RecipeCard from "@/components/recipes/RecipeCard";
import {
  buildFilterContext,
  matchesDietFilter,
  matchesUiCuisine,
  UI_CUISINES,
  type DietFilterValue,
  type UiCuisine,
} from "@/lib/recipeFilterModel";
import { recipeApi, type RecipeDto } from "@/services/api";
import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import recipePasta from "@/assets/recipe-pasta.jpg";
import recipeBowl from "@/assets/recipe-bowl.jpg";
import recipeSalmon from "@/assets/recipe-salmon.jpg";
import recipeStirfry from "@/assets/recipe-stirfry.jpg";
import recipeMezze from "@/assets/recipe-mezze.jpg";
import recipePancakes from "@/assets/recipe-pancakes.jpg";

/** Legacy mock image paths → bundled assets (only if old mock ids are still linked). */
const imageMap: Record<string, string> = {
  "/src/assets/recipe-pasta.jpg": recipePasta,
  "/src/assets/recipe-bowl.jpg": recipeBowl,
  "/src/assets/recipe-salmon.jpg": recipeSalmon,
  "/src/assets/recipe-stirfry.jpg": recipeStirfry,
  "/src/assets/recipe-mezze.jpg": recipeMezze,
  "/src/assets/recipe-pancakes.jpg": recipePancakes,
};

const PLACEHOLDER = "/placeholder.svg";

type CardRecipe = {
  id: string;
  title: string;
  image: string;
  prepTime: string;
  prepTimeMins: number | null;
  cuisine: string;
  tags: string[];
  liked?: boolean;
  saved?: boolean;
  /** Inferred bucket for cuisine chips (Italian, Asian, …, Other). */
  uiCuisine: Exclude<UiCuisine, "All">;
  /** Normalized text for diet filters (title + tags + ingredients). */
  filterBlob: string;
};

function mapDtoToCard(r: RecipeDto): CardRecipe {
  const ctx = buildFilterContext(r);
  const tags = r.tags?.length ? r.tags : ["Recipe"];
  const prepTime = r.prepTimeMins != null ? `${r.prepTimeMins} min` : "—";
  const image = r.imageUrl?.trim() || PLACEHOLDER;
  return {
    id: r.id,
    title: r.title,
    image,
    prepTime,
    prepTimeMins: ctx.prepTimeMins,
    cuisine: ctx.displayCuisine,
    tags,
    liked: false,
    saved: false,
    uiCuisine: ctx.uiCuisine,
    filterBlob: ctx.blob,
  };
}

const filters: { label: string; value: DietFilterValue }[] = [
  { label: "All", value: "all" },
  { label: "Vegetarian", value: "Vegetarian" },
  { label: "Vegan", value: "Vegan" },
  { label: "High Protein", value: "High Protein" },
  { label: "Quick", value: "Quick" },
  { label: "Budget", value: "Budget" },
  { label: "Gluten-Free", value: "Gluten-Free" },
  { label: "Breakfast", value: "Breakfast" },
];

const BrowseRecipes = () => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<DietFilterValue>("all");
  const [activeCuisine, setActiveCuisine] = useState<UiCuisine>("All");
  const [recipes, setRecipes] = useState<CardRecipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    recipeApi
      .list()
      .then(({ data }) => {
        if (cancelled) return;
        setRecipes(data.recipes.map(mapDtoToCard));
      })
      .catch(() => {
        if (!cancelled) setLoadError("Could not load recipes. Is the backend running on port 5001?");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      const matchSearch = r.title.toLowerCase().includes(search.toLowerCase());
      const matchDiet = matchesDietFilter(r.filterBlob, r.prepTimeMins, activeFilter);
      const matchCuisine = matchesUiCuisine(r.uiCuisine, activeCuisine);
      return matchSearch && matchDiet && matchCuisine;
    });
  }, [recipes, search, activeFilter, activeCuisine]);

  const resolveImage = (r: CardRecipe) => imageMap[r.image] || r.image;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl mb-2">Browse Recipes</h1>
          <p className="text-muted-foreground">
            Filter by cuisine (inferred from ingredients &amp; tags) and diet. Use &quot;Other&quot; for recipes that
            don&apos;t match a region.
          </p>
        </div>

        {loadError && (
          <p className="mb-4 text-sm text-destructive" role="alert">
            {loadError}
          </p>
        )}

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
          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-muted transition-colors">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Diet / style filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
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

        {/* Cuisine buckets */}
        <div className="flex flex-wrap gap-2 mb-8">
          {UI_CUISINES.map((c) => (
            <button
              key={c}
              type="button"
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
        {loading ? (
          <p className="text-muted-foreground py-8">Loading recipes…</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r) => (
              <RecipeCard
                key={r.id}
                id={r.id}
                title={r.title}
                image={resolveImage(r)}
                prepTime={r.prepTime}
                cuisine={r.cuisine}
                tags={r.tags}
                liked={r.liked}
                saved={r.saved}
              />
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No recipes found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseRecipes;
