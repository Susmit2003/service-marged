import React from "react";

interface InsufficientBalanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  requiredAmount: number;
}

export default function InsufficientBalanceModal({ isOpen,onClose, requiredAmount }: InsufficientBalanceModalProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-50">
      <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-sm p-6 animate-in fade-in zoom-in">
        <h2 className="font-headline text-2xl font-bold mb-2 text-primary">Insufficient Balance</h2>
        <p className="mb-6 text-muted-foreground">You need ₹{requiredAmount} in your wallet to cancel this booking.</p>
        <div className="flex gap-2 justify-center">
          <button
            className="bg-primary text-primary-foreground px-5 py-2 rounded-lg font-semibold shadow hover:bg-primary/90 transition-colors"
            onClick={onClose}
          >
            Okay
          </button>
          <a
            href="/wallet"
            className="px-5 py-2 rounded-lg border border-border bg-background text-primary font-semibold hover:bg-secondary/20 transition-colors"
          >
            Add Money
          </a>
        </div>
      </div>
    </div>
  );
}
