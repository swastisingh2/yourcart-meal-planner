import Navbar from "@/components/layout/Navbar";
import { groceryItems } from "@/data/mockData";
import { ShoppingCart, Check, Leaf, ExternalLink, ArrowRight, Repeat } from "lucide-react";
import { Link } from "react-router-dom";

const GroceryList = () => {
  const toBuy = groceryItems.filter((i) => !i.inPantry);
  const inPantry = groceryItems.filter((i) => i.inPantry);
  const total = toBuy.reduce((s, i) => s + i.price, 0);
  const categories = [...new Set(toBuy.map((i) => i.category))];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl mb-2">Grocery List</h1>
            <p className="text-muted-foreground">Your optimized shopping list for this week.</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Estimated total</p>
            <p className="text-3xl font-serif text-foreground">${total.toFixed(2)}</p>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-xl border p-4 shadow-[var(--card-shadow)] text-center">
            <p className="text-2xl font-serif">{toBuy.length}</p>
            <p className="text-xs text-muted-foreground">Items to buy</p>
          </div>
          <div className="bg-card rounded-xl border p-4 shadow-[var(--card-shadow)] text-center">
            <p className="text-2xl font-serif text-primary">{inPantry.length}</p>
            <p className="text-xs text-muted-foreground">Already in pantry</p>
          </div>
          <div className="bg-card rounded-xl border p-4 shadow-[var(--card-shadow)] text-center">
            <p className="text-2xl font-serif text-accent">3</p>
            <p className="text-xs text-muted-foreground">Substitutions</p>
          </div>
          <div className="bg-card rounded-xl border p-4 shadow-[var(--card-shadow)] text-center">
            <p className="text-2xl font-serif text-primary">~2.1 lbs</p>
            <p className="text-xs text-muted-foreground">Waste prevented</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-8">
          {/* Items by category */}
          <div className="space-y-6">
            {categories.map((cat) => {
              const items = toBuy.filter((i) => i.category === cat);
              return (
                <div key={cat}>
                  <h3 className="font-sans font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">{cat}</h3>
                  <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] divide-y">
                    {items.map((item) => (
                      <div key={item.name} className="flex items-center justify-between px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded border-2 border-primary/30 flex items-center justify-center cursor-pointer hover:bg-primary/10 transition-colors">
                          </div>
                          <span className="text-sm font-medium">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-muted-foreground">{item.qty}</span>
                          <span className="text-sm font-medium">${item.price.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Pantry items */}
            <div>
              <h3 className="font-sans font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" /> Already in Pantry
              </h3>
              <div className="bg-primary/5 rounded-xl border border-primary/10 p-4">
                <div className="flex flex-wrap gap-2">
                  {inPantry.map((item) => (
                    <span key={item.name} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-card border text-sm text-muted-foreground line-through">
                      <Check className="w-3 h-3 text-primary" /> {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Substitutions */}
            <div className="bg-warm rounded-xl border p-5">
              <h3 className="font-serif text-lg mb-3 flex items-center gap-2">
                <Repeat className="w-4 h-4 text-accent" /> Substitutions Applied
              </h3>
              <div className="space-y-3">
                {[
                  { from: "Heavy Cream", to: "Coconut Cream", reason: "Lactose-free" },
                  { from: "Parmesan", to: "Nutritional Yeast", reason: "Vegan option" },
                  { from: "Soy Sauce", to: "Coconut Aminos", reason: "Lower sodium" },
                ].map((s) => (
                  <div key={s.from} className="bg-card rounded-lg p-3 border text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="line-through text-muted-foreground">{s.from}</span>
                      <ArrowRight className="w-3 h-3 text-muted-foreground" />
                      <span className="font-semibold text-primary">{s.to}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{s.reason}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Waste summary */}
            <div className="bg-secondary rounded-xl border p-5">
              <h3 className="font-serif text-lg mb-2 flex items-center gap-2">
                <Leaf className="w-4 h-4 text-primary" /> Waste Reduction
              </h3>
              <p className="text-sm text-muted-foreground mb-3">By using your pantry items and optimizing portions, you're preventing approximately 2.1 lbs of food waste this week.</p>
              <div className="bg-card rounded-lg p-3 border">
                <div className="flex justify-between text-sm">
                  <span>Your monthly impact</span>
                  <span className="font-semibold text-primary">~8.4 lbs saved</span>
                </div>
              </div>
            </div>

            {/* Retailer cards */}
            <div className="space-y-3">
              <h3 className="font-serif text-lg">Shop your list</h3>
              <Link to="/retailer-comparison" className="block bg-card rounded-xl border p-5 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">Amazon Fresh</p>
                    <p className="text-xs text-muted-foreground">Est. ${(total * 1.05).toFixed(2)} · Free delivery</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                </div>
              </Link>
              <Link to="/retailer-comparison" className="block bg-card rounded-xl border p-5 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">Walmart Grocery</p>
                    <p className="text-xs text-muted-foreground">Est. ${(total * 0.95).toFixed(2)} · Pickup available</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroceryList;
