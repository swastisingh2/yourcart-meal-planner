import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background py-16">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <ShoppingCart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-serif text-xl">YourCart</span>
          </div>
          <p className="text-sm opacity-70 leading-relaxed">
            Meals and groceries, planned with love. Built around your tastes, your pantry, and your week.
          </p>
        </div>
        <div>
          <h4 className="font-sans font-semibold text-sm mb-4 opacity-90">Product</h4>
          <div className="space-y-2">
            {["Recipes", "Meal Planner", "Grocery List", "Pantry", "Preferences"].map((item) => (
              <Link key={item} to="#" className="block text-sm opacity-60 hover:opacity-100 transition-opacity">
                {item}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-sans font-semibold text-sm mb-4 opacity-90">Company</h4>
          <div className="space-y-2">
            {["About", "Blog", "Careers", "Press"].map((item) => (
              <Link key={item} to="#" className="block text-sm opacity-60 hover:opacity-100 transition-opacity">
                {item}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-sans font-semibold text-sm mb-4 opacity-90">Support</h4>
          <div className="space-y-2">
            {["Help Center", "Contact", "Privacy", "Terms"].map((item) => (
              <Link key={item} to="#" className="block text-sm opacity-60 hover:opacity-100 transition-opacity">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 pt-8 text-sm opacity-50 text-center">
        © 2026 YourCart. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
