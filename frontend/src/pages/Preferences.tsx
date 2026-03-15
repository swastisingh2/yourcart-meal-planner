import Navbar from "@/components/layout/Navbar";
import { Heart, Flame, Leaf, Ban, Globe, DollarSign, Sparkles, Check } from "lucide-react";
import { useState } from "react";

const toggleSet = (set: Set<string>, val: string) => {
  const next = new Set(set);
  next.has(val) ? next.delete(val) : next.add(val);
  return next;
};

const Chip = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
      active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-secondary"
    }`}
  >
    {active && <Check className="w-3 h-3" />}
    {label}
  </button>
);

const Preferences = () => {
  const [restrictions, setRestrictions] = useState<Set<string>>(new Set(["Lactose-free"]));
  const [diets, setDiets] = useState<Set<string>>(new Set(["High Protein"]));
  const [disliked, setDisliked] = useState<Set<string>>(new Set(["Cilantro", "Anchovies"]));
  const [cuisines, setCuisines] = useState<Set<string>>(new Set(["Italian", "Asian", "Mediterranean"]));
  const [budget, setBudget] = useState("moderate");
  const [spice, setSpice] = useState("medium");
  const [subPref, setSubPref] = useState("suggest");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-3xl">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl mb-2">Your Preferences</h1>
          <p className="text-muted-foreground">Tell us about your tastes. The more we know, the better we plan for you.</p>
        </div>

        <div className="space-y-10">
          {/* Dietary restrictions */}
          <section className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-lg mb-1 flex items-center gap-2"><Ban className="w-5 h-5 text-destructive" /> Dietary Restrictions</h2>
            <p className="text-sm text-muted-foreground mb-4">We'll avoid these ingredients entirely.</p>
            <div className="flex flex-wrap gap-2">
              {["Gluten-free", "Lactose-free", "Nut-free", "Soy-free", "Egg-free", "Shellfish-free", "Vegan", "Halal", "Kosher"].map((r) => (
                <Chip key={r} label={r} active={restrictions.has(r)} onClick={() => setRestrictions(toggleSet(restrictions, r))} />
              ))}
            </div>
          </section>

          {/* Dietary preferences */}
          <section className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-lg mb-1 flex items-center gap-2"><Heart className="w-5 h-5 text-accent" /> Dietary Preferences</h2>
            <p className="text-sm text-muted-foreground mb-4">We'll prioritize recipes matching these.</p>
            <div className="flex flex-wrap gap-2">
              {["Vegetarian", "Vegan", "Keto", "Paleo", "Low-carb", "High Protein", "Mediterranean", "Whole30"].map((d) => (
                <Chip key={d} label={d} active={diets.has(d)} onClick={() => setDiets(toggleSet(diets, d))} />
              ))}
            </div>
          </section>

          {/* Disliked ingredients */}
          <section className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-lg mb-1 flex items-center gap-2"><Leaf className="w-5 h-5 text-primary" /> Disliked Ingredients</h2>
            <p className="text-sm text-muted-foreground mb-4">We'll find substitutions or skip these.</p>
            <div className="flex flex-wrap gap-2">
              {["Cilantro", "Anchovies", "Olives", "Mushrooms", "Blue Cheese", "Tofu", "Eggplant", "Beets"].map((d) => (
                <Chip key={d} label={d} active={disliked.has(d)} onClick={() => setDisliked(toggleSet(disliked, d))} />
              ))}
            </div>
          </section>

          {/* Favorite cuisines */}
          <section className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-lg mb-1 flex items-center gap-2"><Globe className="w-5 h-5 text-primary" /> Favorite Cuisines</h2>
            <p className="text-sm text-muted-foreground mb-4">We'll recommend more from these.</p>
            <div className="flex flex-wrap gap-2">
              {["Italian", "Asian", "Mexican", "Mediterranean", "Indian", "American", "French", "Japanese", "Thai", "Korean"].map((c) => (
                <Chip key={c} label={c} active={cuisines.has(c)} onClick={() => setCuisines(toggleSet(cuisines, c))} />
              ))}
            </div>
          </section>

          {/* Budget */}
          <section className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-lg mb-1 flex items-center gap-2"><DollarSign className="w-5 h-5 text-accent" /> Budget Preference</h2>
            <p className="text-sm text-muted-foreground mb-4">How much do you typically want to spend on groceries?</p>
            <div className="flex gap-3">
              {[
                { val: "budget", label: "Budget-friendly", desc: "$40–60/week" },
                { val: "moderate", label: "Moderate", desc: "$60–100/week" },
                { val: "premium", label: "No limit", desc: "Quality first" },
              ].map((b) => (
                <button
                  key={b.val}
                  onClick={() => setBudget(b.val)}
                  className={`flex-1 p-4 rounded-xl border text-center transition-colors ${
                    budget === b.val ? "border-primary bg-primary/5" : "hover:bg-muted"
                  }`}
                >
                  <p className="text-sm font-semibold">{b.label}</p>
                  <p className="text-xs text-muted-foreground">{b.desc}</p>
                </button>
              ))}
            </div>
          </section>

          {/* Spice tolerance */}
          <section className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-lg mb-1 flex items-center gap-2"><Flame className="w-5 h-5 text-accent" /> Spice Tolerance</h2>
            <div className="flex gap-3 mt-4">
              {[
                { val: "mild", label: "Mild", emoji: "🌶️" },
                { val: "medium", label: "Medium", emoji: "🌶️🌶️" },
                { val: "hot", label: "Bring the heat", emoji: "🌶️🌶️🌶️" },
              ].map((s) => (
                <button
                  key={s.val}
                  onClick={() => setSpice(s.val)}
                  className={`flex-1 p-4 rounded-xl border text-center transition-colors ${
                    spice === s.val ? "border-primary bg-primary/5" : "hover:bg-muted"
                  }`}
                >
                  <p className="text-lg mb-1">{s.emoji}</p>
                  <p className="text-sm font-medium">{s.label}</p>
                </button>
              ))}
            </div>
          </section>

          {/* Substitution preferences */}
          <section className="bg-card rounded-xl border p-6 shadow-[var(--card-shadow)]">
            <h2 className="font-serif text-lg mb-1 flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" /> Substitution Preferences</h2>
            <p className="text-sm text-muted-foreground mb-4">How should we handle ingredient swaps?</p>
            <div className="flex gap-3">
              {[
                { val: "suggest", label: "Suggest & let me choose" },
                { val: "auto", label: "Auto-substitute" },
                { val: "none", label: "Don't substitute" },
              ].map((p) => (
                <button
                  key={p.val}
                  onClick={() => setSubPref(p.val)}
                  className={`flex-1 p-4 rounded-xl border text-center transition-colors ${
                    subPref === p.val ? "border-primary bg-primary/5" : "hover:bg-muted"
                  }`}
                >
                  <p className="text-sm font-medium">{p.label}</p>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-10 text-center">
          <button className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default Preferences;
