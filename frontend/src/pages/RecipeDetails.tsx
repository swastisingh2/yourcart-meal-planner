import Navbar from "@/components/layout/Navbar";
import { useParams, Link } from "react-router-dom";
import { recipes } from "@/data/mockData";
import { Clock, Users, Flame, ArrowLeft, Plus, ArrowRight, Repeat, ThumbsUp } from "lucide-react";
import FeedbackModal from "@/components/FeedbackModal";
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

const RecipeDetails = () => {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === id);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl mb-4">Recipe not found</h1>
          <Link to="/recipes" className="text-primary hover:underline">Back to recipes</Link>
        </div>
      </div>
    );
  }

  const img = imageMap[recipe.image] || recipe.image;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <Link to="/recipes" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to recipes
        </Link>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Image */}
          <div>
            <div className="rounded-2xl overflow-hidden">
              <img src={img} alt={recipe.title} className="w-full h-auto max-h-[500px] object-cover" />
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {recipe.tags.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">{t}</span>
              ))}
            </div>
            <p className="text-sm text-primary font-medium mb-1">{recipe.cuisine}</p>
            <h1 className="text-3xl md:text-4xl mb-3">{recipe.title}</h1>
            <p className="text-muted-foreground mb-6">{recipe.description}</p>

            <div className="flex gap-6 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" /> {recipe.prepTime}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-muted-foreground" /> {recipe.servings} servings
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Flame className="w-4 h-4 text-muted-foreground" /> {recipe.calories} cal
              </div>
            </div>

            <button className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mb-3">
              <Plus className="w-4 h-4" /> Add to Weekly Plan
            </button>
            <button
              onClick={() => setFeedbackOpen(true)}
              className="w-full py-3 rounded-xl border text-sm font-medium hover:bg-muted transition-colors flex items-center justify-center gap-2"
            >
              <ThumbsUp className="w-4 h-4" /> I cooked this — Give feedback
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mt-12">
          {/* Ingredients */}
          <div className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-xl mb-4">Ingredients</h2>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded border-2 border-primary/30 flex-shrink-0" />
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-xl mb-4">Instructions</h2>
            <ol className="space-y-4">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Substitutions */}
        <div className="mt-10 bg-warm rounded-xl border p-6">
          <h2 className="font-serif text-xl mb-4 flex items-center gap-2">
            <Repeat className="w-5 h-5 text-accent" /> Smart Substitutions
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {recipe.substitutions.map((s) => (
              <div key={s.original} className="bg-card rounded-lg p-4 border">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm line-through text-muted-foreground">{s.original}</span>
                  <ArrowRight className="w-3 h-3 text-muted-foreground" />
                  <span className="text-sm font-semibold text-primary">{s.sub}</span>
                </div>
                <p className="text-xs text-muted-foreground">{s.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* User feedback snippet */}
        <div className="mt-10 bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
          <h2 className="font-serif text-xl mb-4">What others are saying</h2>
          <div className="space-y-3">
            {[
              { user: "Maria K.", text: "Made this last week — the coconut cream substitution was amazing!", rating: 5 },
              { user: "Jake R.", text: "Super easy weeknight dinner. Kids loved it.", rating: 4 },
            ].map((f) => (
              <div key={f.user} className="flex items-start gap-3 p-3 rounded-lg bg-muted">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-xs font-bold text-primary">
                  {f.user[0]}
                </div>
                <div>
                  <p className="text-sm font-medium">{f.user} · {"⭐".repeat(f.rating)}</p>
                  <p className="text-sm text-muted-foreground">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FeedbackModal recipeName={recipe.title} isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </div>
  );
};

export default RecipeDetails;
