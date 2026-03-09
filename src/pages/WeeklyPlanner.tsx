import Navbar from "@/components/layout/Navbar";
import { weeklyPlan } from "@/data/mockData";
import { Sparkles, DollarSign, Leaf, Clock, Zap, Scale, Minus, Plus } from "lucide-react";
import { useState } from "react";

const modes = [
  { id: "balanced", label: "Balanced", icon: Scale, desc: "Best overall plan" },
  { id: "cheapest", label: "Cheapest", icon: DollarSign, desc: "Lowest grocery cost" },
  { id: "fastest", label: "Fastest", icon: Clock, desc: "Minimal prep time" },
  { id: "least-waste", label: "Least Waste", icon: Leaf, desc: "Use what you have" },
];

const WeeklyPlanner = () => {
  const [activeMode, setActiveMode] = useState("balanced");
  const [servings, setServings] = useState(2);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl mb-2">Weekly Planner</h1>
            <p className="text-muted-foreground">Your meals for the week, organized and optimized.</p>
          </div>
          <div className="flex items-center gap-3 bg-card border rounded-xl px-4 py-2">
            <span className="text-sm font-medium">Servings</span>
            <button onClick={() => setServings(Math.max(1, servings - 1))} className="p-1 rounded hover:bg-muted"><Minus className="w-4 h-4" /></button>
            <span className="font-semibold text-lg w-6 text-center">{servings}</span>
            <button onClick={() => setServings(servings + 1)} className="p-1 rounded hover:bg-muted"><Plus className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Planner grid */}
          <div>
            {/* Plan modes */}
            <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
              {modes.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setActiveMode(m.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium whitespace-nowrap transition-colors ${
                    activeMode === m.id ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted"
                  }`}
                >
                  <m.icon className="w-4 h-4" /> {m.label}
                </button>
              ))}
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-card rounded-xl border p-4 text-center shadow-[var(--card-shadow)]">
                <p className="text-xs text-muted-foreground mb-1">Waste Score</p>
                <p className="text-2xl font-serif text-primary">92%</p>
                <p className="text-xs text-muted-foreground">Low waste</p>
              </div>
              <div className="bg-card rounded-xl border p-4 text-center shadow-[var(--card-shadow)]">
                <p className="text-xs text-muted-foreground mb-1">Est. Cost</p>
                <p className="text-2xl font-serif text-foreground">$67</p>
                <p className="text-xs text-muted-foreground">for {servings} people</p>
              </div>
              <div className="bg-card rounded-xl border p-4 text-center shadow-[var(--card-shadow)]">
                <p className="text-xs text-muted-foreground mb-1">Convenience</p>
                <p className="text-2xl font-serif text-accent">High</p>
                <p className="text-xs text-muted-foreground">Avg 23 min prep</p>
              </div>
            </div>

            {/* Weekly plan table */}
            <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] overflow-hidden">
              <div className="grid grid-cols-4 bg-muted px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Day</span>
                <span>Breakfast</span>
                <span>Lunch</span>
                <span>Dinner</span>
              </div>
              {weeklyPlan.map((day, i) => (
                <div key={day.day} className={`grid grid-cols-4 px-5 py-4 text-sm ${i % 2 === 0 ? '' : 'bg-muted/30'}`}>
                  <span className="font-semibold">{day.day}</span>
                  <span className="text-muted-foreground">{day.breakfast}</span>
                  <span className="text-muted-foreground">{day.lunch}</span>
                  <span className="font-medium">{day.dinner}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Assistant panel */}
          <div className="bg-card rounded-xl border shadow-[var(--card-shadow)] p-6 h-fit sticky top-24">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-serif text-lg">AI Planning Assistant</h3>
            </div>
            <div className="space-y-3 mb-4">
              <div className="bg-secondary rounded-lg p-3 text-sm">
                <p className="font-medium text-secondary-foreground mb-1">💡 Suggestion</p>
                <p className="text-xs text-muted-foreground">You have avocados expiring soon. I've added them to Wednesday's lunch.</p>
              </div>
              <div className="bg-secondary rounded-lg p-3 text-sm">
                <p className="font-medium text-secondary-foreground mb-1">♻️ Waste tip</p>
                <p className="text-xs text-muted-foreground">Using leftover pasta from Monday for Tuesday's lunch saves ~$3.</p>
              </div>
              <div className="bg-secondary rounded-lg p-3 text-sm">
                <p className="font-medium text-secondary-foreground mb-1">🎯 Personalized</p>
                <p className="text-xs text-muted-foreground">Based on your preferences, I swapped dairy cream for coconut cream in Monday's dinner.</p>
              </div>
            </div>
            <button className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <Zap className="w-4 h-4" /> Regenerate Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklyPlanner;
