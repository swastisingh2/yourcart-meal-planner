import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import BrowseRecipes from "./pages/BrowseRecipes";
import RecipeDetails from "./pages/RecipeDetails";
import Pantry from "./pages/Pantry";
import Preferences from "./pages/Preferences";
import WeeklyPlanner from "./pages/WeeklyPlanner";
import GroceryList from "./pages/GroceryList";
import RetailerComparison from "./pages/RetailerComparison";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/recipes" element={<BrowseRecipes />} />
          <Route path="/recipes/:id" element={<RecipeDetails />} />
          <Route path="/pantry" element={<Pantry />} />
          <Route path="/preferences" element={<Preferences />} />
          <Route path="/planner" element={<WeeklyPlanner />} />
          <Route path="/grocery-list" element={<GroceryList />} />
          <Route path="/retailer-comparison" element={<RetailerComparison />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
