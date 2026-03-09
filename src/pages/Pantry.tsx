import Navbar from "@/components/layout/Navbar";
import { pantryItems } from "@/data/mockData";
import { Plus, AlertTriangle, Search, Package, Trash2 } from "lucide-react";
import { useState } from "react";

const Pantry = () => {
  const [search, setSearch] = useState("");

  const today = new Date("2026-03-09");
  const expiringItems = pantryItems.filter((item) => {
    if (!item.expiry) return false;
    const exp = new Date(item.expiry);
    const diff = (exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 5 && diff >= 0;
  });

  const staples = pantryItems.filter((item) => item.staple);
  const categories = [...new Set(pantryItems.map((i) => i.category))];

  const filtered = pantryItems.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl mb-2">My Pantry</h1>
            <p className="text-muted-foreground">Keep track of what you have. We'll plan around it.</p>
          </div>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>

        {/* Expiring soon */}
        {expiringItems.length > 0 && (
          <div className="bg-accent/10 border border-accent/20 rounded-xl p-5 mb-8">
            <h2 className="font-serif text-lg flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-accent" /> Expiring Soon
            </h2>
            <div className="flex flex-wrap gap-2">
              {expiringItems.map((item) => (
                <div key={item.name} className="flex items-center gap-2 px-3 py-2 bg-card rounded-lg border text-sm">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-xs text-accent font-medium">
                    {item.expiry && new Date(item.expiry).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search pantry items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Staples */}
        <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] p-6 mb-8">
          <h2 className="font-serif text-lg mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" /> Pantry Staples
          </h2>
          <div className="flex flex-wrap gap-2">
            {staples.map((item) => (
              <span key={item.name} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                {item.name}
                <span className="text-xs text-muted-foreground">· {item.quantity}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Full inventory by category */}
        <div className="space-y-6">
          {categories.map((cat) => {
            const items = filtered.filter((i) => i.category === cat);
            if (items.length === 0) return null;
            return (
              <div key={cat}>
                <h3 className="font-sans font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">{cat}</h3>
                <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] divide-y">
                  {items.map((item) => (
                    <div key={item.name} className="flex items-center justify-between px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium">{item.name}</span>
                        {item.staple && <span className="text-xs px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground">Staple</span>}
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">{item.quantity}</span>
                        {item.expiry && (
                          <span className="text-xs text-muted-foreground">
                            Exp: {new Date(item.expiry).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                          </span>
                        )}
                        <button className="p-1 rounded hover:bg-destructive/10 transition-colors">
                          <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Pantry;
