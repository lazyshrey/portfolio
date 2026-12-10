"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { sendContactMessage } from "@/app/actions";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

export const ContactForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await sendContactMessage(email, message);
      if (result.success) {
        toast.success("Message transmitted successfully.");
        setEmail("");
        setMessage("");
      } else {
        toast.error(result.error || "Failed to send message.");
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Failed to send message.";
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SpotlightCard className="rounded-2xl border border-border p-5 sm:p-6">
      <div className="relative z-10">
        <h3 className="font-editorial italic text-lg text-foreground mb-1">
          Send a message
        </h3>
        <p className="text-xs text-foreground-secondary mb-5">
          Goes straight to my Discord inbox.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-foreground-secondary mb-1.5"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-lg border border-border bg-background/70 px-3.5 py-2 text-sm text-foreground placeholder:text-foreground-secondary/50 focus:border-foreground/50 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-medium text-foreground-secondary mb-1.5"
            >
              Message
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your note here..."
              className="w-full rounded-lg border border-border bg-background/70 px-3.5 py-2 text-sm text-foreground placeholder:text-foreground-secondary/50 focus:border-foreground/50 focus:outline-none transition-colors resize-none"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-5 py-2 text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>
          </div>
        </form>
      </div>
    </SpotlightCard>
  );
};
