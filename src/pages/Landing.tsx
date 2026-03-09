import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import heroFood from "@/assets/hero-food.jpg";
import recipePasta from "@/assets/recipe-pasta.jpg";
import recipeBowl from "@/assets/recipe-bowl.jpg";
import recipeSalmon from "@/assets/recipe-salmon.jpg";
import { ArrowRight, Leaf, ShoppingCart, ChefHat, Sparkles, DollarSign, BarChart3, Heart, Utensils } from "lucide-react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" /> Personalized meal planning
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 text-foreground">
                Meals & groceries,<br />
                <span className="text-primary">planned with love.</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
                Choose the recipes you want to cook. We combine ingredients, check what you already have in your pantry, suggest substitutions based on your dietary preferences, and build a grocery list tailored just for you.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Start Planning <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/recipes"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-border text-foreground font-medium hover:bg-muted transition-colors"
                >
                  Browse Recipes
                </Link>
              </div>
            </div>
            <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src={heroFood} alt="Fresh ingredients" className="w-full h-auto" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-lg p-4 border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">3 items in pantry</p>
                    <p className="text-xs text-muted-foreground">Already accounted for</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-card rounded-xl shadow-lg p-4 border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Tailored for you</p>
                    <p className="text-xs text-muted-foreground">Based on preferences</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl mb-4">How YourCart works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Four simple steps to smarter meals and less food waste.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", icon: Utensils, title: "Pick recipes", desc: "Browse and choose meals you'd love to cook this week." },
              { step: "2", icon: Leaf, title: "We check your pantry", desc: "YourCart knows what you already have at home." },
              { step: "3", icon: Sparkles, title: "Smart substitutions", desc: "We suggest swaps based on your dietary needs." },
              { step: "4", icon: ShoppingCart, title: "Get your list", desc: "A personalized grocery list, ready for Amazon or Walmart." },
            ].map((item) => (
              <div key={item.step} className="bg-card rounded-xl p-6 border shadow-[var(--card-shadow)] text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-xs font-bold text-primary mb-2">STEP {item.step}</div>
                <h3 className="font-serif text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl mb-4">Built around you</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Every feature is designed to make cooking easier and more personal.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: "Personalized to your tastes", desc: "YourCart learns your preferences, dietary needs, and cooking habits to recommend meals you'll actually enjoy.", color: "text-accent" },
              { icon: Leaf, title: "Pantry-aware planning", desc: "Tell us what's in your fridge. We'll factor it into your meal plan so nothing goes to waste.", color: "text-primary" },
              { icon: Sparkles, title: "Smart substitutions", desc: "Allergic to dairy? Prefer low-carb? We suggest ingredient swaps that actually taste great.", color: "text-primary" },
              { icon: ShoppingCart, title: "Optimized grocery lists", desc: "Ingredients are merged, duplicates removed, and pantry items subtracted. Your list is lean and ready.", color: "text-accent" },
              { icon: DollarSign, title: "Retailer comparison", desc: "See side-by-side pricing from Amazon and Walmart. Choose the best deal for your budget.", color: "text-primary" },
              { icon: BarChart3, title: "Waste reduction insights", desc: "Track how much food waste you're preventing and see your environmental impact grow.", color: "text-accent" },
            ].map((f) => (
              <div key={f.title} className="bg-card rounded-xl p-6 border shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-shadow">
                <f.icon className={`w-8 h-8 ${f.color} mb-4`} />
                <h3 className="font-serif text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product preview */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-4">See what's cooking</h2>
              <p className="text-muted-foreground text-lg mb-8">A sneak peek at your personalized dashboard — recipes you'll love, a pantry that works for you, and a grocery list that's actually helpful.</p>
              <div className="space-y-4">
                {["Your liked recipes, front and center", "Pantry items automatically subtracted", "Smart suggestions based on what you have"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <ChefHat className="w-3 h-3 text-primary-foreground" />
                    </div>
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { img: recipePasta, name: "Tomato Basil Pasta", time: "25 min" },
                { img: recipeBowl, name: "Rainbow Buddha Bowl", time: "30 min" },
                { img: recipeSalmon, name: "Lemon Herb Salmon", time: "20 min" },
              ].map((r, i) => (
                <div key={r.name} className={`rounded-xl overflow-hidden bg-card border shadow-[var(--card-shadow)] ${i === 2 ? 'col-span-2' : ''}`}>
                  <img src={r.img} alt={r.name} className={`w-full object-cover ${i === 2 ? 'h-40' : 'h-32'}`} />
                  <div className="p-3">
                    <p className="font-serif text-sm">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-primary rounded-2xl p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl text-primary-foreground mb-4">
              Ready to plan smarter?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg mx-auto">
              Choose what you want to cook. Let YourCart handle the rest.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-card text-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
