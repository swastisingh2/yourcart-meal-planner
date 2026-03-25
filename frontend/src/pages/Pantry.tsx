import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { pantryApi, type PantryItemDto } from "@/services/api";
import { Package, Plus, Search, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const Pantry = () => {
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [items, setItems] = useState<PantryItemDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await pantryApi.list();
      setItems(data.items);
    } catch {
      toast.error("Could not load pantry. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      toast.error("Enter an item name");
      return;
    }
    setAdding(true);
    try {
      await pantryApi.add({
        name: trimmed,
        quantity: quantity.trim() || undefined,
      });
      setName("");
      setQuantity("");
      toast.success("Added to pantry");
      await load();
    } catch {
      toast.error("Could not add item");
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await pantryApi.remove(id);
      toast.success("Removed");
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch {
      toast.error("Could not remove item");
    }
  };

  const filtered = items.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl mb-2">My Pantry</h1>
          <p className="text-muted-foreground">
            Add what you have at home. On a recipe page, use <strong>Check ingredients</strong> to see what you still need
            to buy.
          </p>
        </div>

        <form onSubmit={handleAdd} className="bg-card rounded-xl border shadow-[var(--card-shadow)] p-5 mb-8 space-y-4">
          <h2 className="font-serif text-lg flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" /> Add pantry item
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              placeholder="e.g. milk, eggs, garlic"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1"
            />
            <Input
              placeholder="Quantity (optional)"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="sm:w-44"
            />
            <Button type="submit" disabled={adding}>
              {adding ? "Adding…" : "Add"}
            </Button>
          </div>
        </form>

        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search pantry items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="bg-card rounded-xl border shadow-[var(--card-shadow)]">
          <div className="px-5 py-4 border-b flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            <h2 className="font-serif text-lg">Your items</h2>
            <span className="text-sm text-muted-foreground ml-auto">{items.length} total</span>
          </div>
          {loading ? (
            <p className="px-5 py-10 text-center text-muted-foreground">Loading…</p>
          ) : filtered.length === 0 ? (
            <p className="px-5 py-10 text-center text-muted-foreground">
              {items.length === 0 ? "Your pantry is empty. Add items above." : "No items match your search."}
            </p>
          ) : (
            <ul className="divide-y">
              {filtered.map((item) => (
                <li key={item.id} className="flex items-center justify-between px-5 py-3 gap-3">
                  <div>
                    <span className="font-medium">{item.name}</span>
                    {item.quantity && (
                      <span className="text-sm text-muted-foreground ml-2">· {item.quantity}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pantry;
