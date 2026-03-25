import Navbar from "@/components/layout/Navbar";
import { useParams, Link } from "react-router-dom";
import { recipes as mockRecipes } from "@/data/mockData";
import { recipeApi, recipeCheckApi, type PantryCheckResponse, type RecipeDto } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import {
  Clock,
  Users,
  Flame,
  ArrowLeft,
  Plus,
  ArrowRight,
  Repeat,
  ThumbsUp,
  Refrigerator,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import FeedbackModal from "@/components/FeedbackModal";
import { useEffect, useState } from "react";
import { toast } from "sonner";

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

const PLACEHOLDER = "/placeholder.svg";

type DetailRecipe =
  | {
      source: "api";
      data: RecipeDto;
    }
  | {
      source: "mock";
      data: (typeof mockRecipes)[number];
    };

const RecipeDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [recipe, setRecipe] = useState<DetailRecipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [pantryCheck, setPantryCheck] = useState<PantryCheckResponse | null>(null);
  const [checkLoading, setCheckLoading] = useState(false);

  useEffect(() => {
    if (!id) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setNotFound(false);

    const mock = mockRecipes.find((r) => r.id === id);
    if (mock) {
      setRecipe({ source: "mock", data: mock });
      setLoading(false);
      return;
    }

    recipeApi
      .get(id)
      .then(({ data }) => {
        if (!cancelled) setRecipe({ source: "api", data: data.recipe });
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    setPantryCheck(null);
  }, [id]);

  const handlePantryCheck = async () => {
    if (!user) {
      toast.error("Sign in to compare with your pantry");
      return;
    }
    if (!recipe || recipe.source !== "api") return;
    setCheckLoading(true);
    try {
      const { data } = await recipeCheckApi.checkPantry(recipe.data.id);
      setPantryCheck(data);
    } catch (e: unknown) {
      const status =
        e && typeof e === "object" && "response" in e
          ? (e as { response?: { status?: number } }).response?.status
          : undefined;
      if (status === 401) toast.error("Sign in to compare with your pantry");
      else toast.error("Could not check pantry");
    } finally {
      setCheckLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center text-muted-foreground">Loading recipe…</div>
      </div>
    );
  }

  if (notFound || !recipe) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl mb-4">Recipe not found</h1>
          <Link to="/recipes" className="text-primary hover:underline">
            Back to recipes
          </Link>
        </div>
      </div>
    );
  }

  if (recipe.source === "mock") {
    const r = recipe.data;
    const img = imageMap[r.image] || r.image;
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 lg:px-8 py-8">
          <Link
            to="/recipes"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to recipes
          </Link>

          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <div className="rounded-2xl overflow-hidden">
                <img src={img} alt={r.title} className="w-full h-auto max-h-[500px] object-cover" />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                {r.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-sm text-primary font-medium mb-1">{r.cuisine}</p>
              <h1 className="text-3xl md:text-4xl mb-3">{r.title}</h1>
              <p className="text-muted-foreground mb-6">{r.description}</p>

              <div className="flex gap-6 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-muted-foreground" /> {r.prepTime}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-muted-foreground" /> {r.servings} servings
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Flame className="w-4 h-4 text-muted-foreground" /> {r.calories} cal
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
            <div className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
              <h2 className="font-serif text-xl mb-4">Ingredients</h2>
              <ul className="space-y-2">
                {r.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded border-2 border-primary/30 flex-shrink-0" />
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
              <h2 className="font-serif text-xl mb-4">Instructions</h2>
              <ol className="space-y-4">
                {r.instructions.map((step, i) => (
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

          <div className="mt-10 bg-warm rounded-xl border p-6">
            <h2 className="font-serif text-xl mb-4 flex items-center gap-2">
              <Repeat className="w-5 h-5 text-accent" /> Smart Substitutions
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {r.substitutions.map((s) => (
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
                    <p className="text-sm font-medium">
                      {f.user} · {"⭐".repeat(f.rating)}
                    </p>
                    <p className="text-sm text-muted-foreground">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <FeedbackModal recipeName={r.title} isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
      </div>
    );
  }

  const r = recipe.data;
  const img = r.imageUrl?.trim() ? r.imageUrl : PLACEHOLDER;
  const prepDisplay = r.prepTimeMins != null ? `${r.prepTimeMins} min` : "—";
  const tags = r.tags?.length ? r.tags : ["Recipe"];
  const description =
    r.instructions?.[0]?.trim() || "Recipe from your library. Add it to your weekly plan when you’re ready.";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <Link to="/recipes" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to recipes
        </Link>

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <div className="rounded-2xl overflow-hidden">
              <img src={img} alt={r.title} className="w-full h-auto max-h-[500px] object-cover" />
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {tags.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                  {t}
                </span>
              ))}
            </div>
            <p className="text-sm text-primary font-medium mb-1">{r.cuisine?.trim() || "—"}</p>
            <h1 className="text-3xl md:text-4xl mb-3">{r.title}</h1>
            <p className="text-muted-foreground mb-6">{description}</p>

            <div className="flex gap-6 mb-6 flex-wrap">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" /> {prepDisplay}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-muted-foreground" /> {r.servings ?? "—"} servings
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Flame className="w-4 h-4 text-muted-foreground" /> {r.calories ?? "—"} cal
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
            <button
              type="button"
              onClick={handlePantryCheck}
              disabled={checkLoading}
              className="w-full py-3 rounded-xl border border-primary/30 text-primary text-sm font-medium hover:bg-secondary transition-colors flex items-center justify-center gap-2 mt-3 disabled:opacity-60"
            >
              <Refrigerator className="w-4 h-4" /> {checkLoading ? "Checking…" : "Check ingredients"}
            </button>
            <p className="text-xs text-muted-foreground text-center mt-2">
              Compares this recipe to your{" "}
              <Link to="/pantry" className="text-primary hover:underline">
                pantry
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mt-12">
          <div className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-xl mb-4">Ingredients</h2>
            <ul className="space-y-2">
              {r.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded border-2 border-primary/30 flex-shrink-0" />
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-xl mb-4">Instructions</h2>
            <ol className="space-y-4">
              {r.instructions.map((step, i) => (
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

        {pantryCheck && (
          <div className="mt-10 bg-card rounded-xl border p-6 shadow-[var(--card-shadow)] space-y-6">
            <h2 className="font-serif text-xl flex items-center gap-2">
              <Refrigerator className="w-5 h-5 text-primary" /> Pantry check
            </h2>
            {pantryCheck.message && (
              <p className="text-sm text-muted-foreground border border-muted rounded-lg px-4 py-3">{pantryCheck.message}</p>
            )}
            {pantryCheck.totalIngredients > 0 && (
              <p className="text-sm text-muted-foreground">
                {pantryCheck.pantryMatches} of {pantryCheck.totalIngredients} ingredients matched your pantry.
              </p>
            )}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-primary mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> You already have
                </h3>
                {pantryCheck.available.length === 0 ? (
                  <p className="text-sm text-muted-foreground">None matched yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {pantryCheck.available.map((line) => (
                      <li key={line} className="text-sm flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-destructive mb-3 flex items-center gap-2">
                  <XCircle className="w-4 h-4" /> You need to buy
                </h3>
                {pantryCheck.missing.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Nothing else needed — you&apos;re stocked.</p>
                ) : (
                  <ul className="space-y-2">
                    {pantryCheck.toBuy.map((line) => (
                      <li key={line} className="text-sm flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="mt-10 bg-warm rounded-xl border p-6">
          <h2 className="font-serif text-xl mb-4 flex items-center gap-2">
            <Repeat className="w-5 h-5 text-accent" /> Smart Substitutions
          </h2>
          <p className="text-sm text-muted-foreground">
            Substitution suggestions aren’t stored for scraped recipes yet. Tune ingredients in Preferences or your pantry.
          </p>
        </div>

        <div className="mt-10 bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
          <h2 className="font-serif text-xl mb-4">What others are saying</h2>
          <p className="text-sm text-muted-foreground">Community reviews will appear here in a future update.</p>
        </div>
      </div>

      <FeedbackModal recipeName={r.title} isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </div>
  );
};

export default RecipeDetails;
