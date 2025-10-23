import React from "react";

interface LoginModalProps {
  onClose: () => void;
  redirect?: string;
}

export default function LoginModal({ onClose, redirect }: LoginModalProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-50">
      <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-sm p-6 animate-in fade-in zoom-in">
        <h2 className="font-headline text-2xl font-bold mb-2 text-primary">Login Required</h2>
        <p className="mb-6 text-muted-foreground">Please login to continue.</p>
        <div className="flex gap-2 justify-center">
          <button
            className="bg-primary text-primary-foreground px-5 py-2 rounded-lg font-semibold shadow hover:bg-primary/90 transition-colors"
            onClick={() => {
              if (redirect) {
                window.location.href = `/login?redirect=${encodeURIComponent(redirect)}`;
              } else {
                window.location.href = "/login";
              }
            }}
          >
            Go to Login
          </button>
          <button
            className="px-5 py-2 rounded-lg border border-border bg-background text-primary font-semibold hover:bg-secondary/20 transition-colors"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
