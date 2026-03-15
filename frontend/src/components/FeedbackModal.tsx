import { Star, ThumbsUp, ThumbsDown, X } from "lucide-react";
import { useState } from "react";

interface FeedbackModalProps {
  recipeName: string;
  isOpen: boolean;
  onClose: () => void;
}

const FeedbackModal = ({ recipeName, isOpen, onClose }: FeedbackModalProps) => {
  const [rating, setRating] = useState(0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm">
      <div className="bg-card rounded-2xl shadow-xl max-w-md w-full mx-4 p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-serif text-xl text-card-foreground">How was it?</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-muted transition-colors">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <p className="text-sm text-muted-foreground mb-4">You cooked <span className="font-semibold text-foreground">{recipeName}</span>. Tell us how it went!</p>

        <div className="mb-5">
          <p className="text-sm font-medium mb-2">Did you enjoy it?</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} onClick={() => setRating(star)} className="p-1">
                <Star className={`w-6 h-6 transition-colors ${star <= rating ? 'text-accent fill-accent' : 'text-border'}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 mb-5">
          {["Would you make it again?", "Did the substitution work?", "Was the quantity right?"].map((q) => (
            <div key={q} className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <span className="text-sm">{q}</span>
              <div className="flex gap-2">
                <button className="p-1.5 rounded-md hover:bg-secondary transition-colors"><ThumbsUp className="w-4 h-4 text-primary" /></button>
                <button className="p-1.5 rounded-md hover:bg-destructive/10 transition-colors"><ThumbsDown className="w-4 h-4 text-destructive" /></button>
              </div>
            </div>
          ))}
        </div>

        <textarea
          placeholder="Any notes? (optional)"
          className="w-full p-3 rounded-lg border bg-background text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-ring mb-4"
        />

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg border text-sm font-medium hover:bg-muted transition-colors">
            Skip
          </button>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
