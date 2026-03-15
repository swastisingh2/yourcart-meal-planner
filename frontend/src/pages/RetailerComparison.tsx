import Navbar from "@/components/layout/Navbar";
import { groceryItems } from "@/data/mockData";
import { ExternalLink, Check, X, DollarSign, Truck, Clock } from "lucide-react";

const RetailerComparison = () => {
  const toBuy = groceryItems.filter((i) => !i.inPantry);
  const total = toBuy.reduce((s, i) => s + i.price, 0);
  const amazonTotal = +(total * 1.05).toFixed(2);
  const walmartTotal = +(total * 0.95).toFixed(2);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl mb-2">Retailer Comparison</h1>
          <p className="text-muted-foreground">Compare prices and convenience between Amazon Fresh and Walmart Grocery.</p>
        </div>

        {/* Basket estimate cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl">Amazon Fresh</h2>
              <span className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">Most Convenient</span>
            </div>
            <p className="text-4xl font-serif mb-2">${amazonTotal.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground mb-6">Estimated basket total</p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="w-4 h-4 text-primary" /> <span>Free 2-hour delivery (Prime)</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-primary" /> <span>Next available: Today 2–4 PM</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-primary" /> <span>{toBuy.length - 1}/{toBuy.length} items matched</span>
              </div>
            </div>
            <a href="#" className="w-full py-3 rounded-xl bg-foreground text-background font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-sm">
              View on Amazon <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl">Walmart Grocery</h2>
              <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">Best Value</span>
            </div>
            <p className="text-4xl font-serif mb-2">${walmartTotal.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground mb-6">Estimated basket total</p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="w-4 h-4 text-primary" /> <span>Free pickup · $7.95 delivery</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-primary" /> <span>Pickup: Tomorrow 8 AM</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-primary" /> <span>{toBuy.length}/{toBuy.length} items matched</span>
              </div>
            </div>
            <a href="#" className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-sm">
              View on Walmart <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Convenience summary */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="bg-card rounded-xl border p-5 text-center shadow-[var(--card-shadow)]">
            <DollarSign className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="font-serif text-lg mb-1">Save ${(amazonTotal - walmartTotal).toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">by choosing Walmart</p>
          </div>
          <div className="bg-card rounded-xl border p-5 text-center shadow-[var(--card-shadow)]">
            <Truck className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="font-serif text-lg mb-1">Faster delivery</p>
            <p className="text-xs text-muted-foreground">Amazon: today · Walmart: tomorrow</p>
          </div>
          <div className="bg-card rounded-xl border p-5 text-center shadow-[var(--card-shadow)]">
            <Check className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="font-serif text-lg mb-1">Better availability</p>
            <p className="text-xs text-muted-foreground">Walmart: all items in stock</p>
          </div>
        </div>

        {/* Item-level comparison */}
        <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] overflow-hidden">
          <div className="grid grid-cols-4 bg-muted px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Item</span>
            <span>Qty</span>
            <span className="text-center">Amazon</span>
            <span className="text-center">Walmart</span>
          </div>
          {toBuy.map((item, i) => {
            const amzPrice = +(item.price * 1.05).toFixed(2);
            const wmPrice = +(item.price * 0.95).toFixed(2);
            const cheaper = amzPrice < wmPrice ? "amazon" : "walmart";
            return (
              <div key={item.name} className={`grid grid-cols-4 px-5 py-3 text-sm items-center ${i % 2 === 0 ? '' : 'bg-muted/30'}`}>
                <span className="font-medium">{item.name}</span>
                <span className="text-muted-foreground">{item.qty}</span>
                <span className={`text-center ${cheaper === "amazon" ? "font-semibold text-primary" : ""}`}>
                  ${amzPrice.toFixed(2)}
                </span>
                <span className={`text-center ${cheaper === "walmart" ? "font-semibold text-primary" : ""}`}>
                  ${wmPrice.toFixed(2)}
                </span>
              </div>
            );
          })}
          <div className="grid grid-cols-4 px-5 py-4 bg-muted font-semibold text-sm">
            <span>Total</span>
            <span></span>
            <span className="text-center">${amazonTotal.toFixed(2)}</span>
            <span className="text-center text-primary">${walmartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetailerComparison;
