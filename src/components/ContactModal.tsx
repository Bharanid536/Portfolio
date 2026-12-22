import React, { useEffect, useState } from 'react';
import { X, Send, Copy, Check, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || 'Anonymous'}\nReply to: ${email.trim() || 'Not provided'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel gradient-border-panel relative w-full max-w-lg overflow-hidden rounded-2xl p-6 shadow-[0_32px_80px_rgba(0,0,0,0.92)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FC1D95]">
              Direct Inquiry
            </p>
            <h2 id="contact-modal-title" className="mt-1 text-2xl font-bold text-white">
              Start a Conversation
            </h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Send a message or copy Bharanidharan&apos;s email directly.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1F1F2E] bg-black/60 text-[#A1A1AA] transition-colors hover:border-[#FC1D95]/60 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Direct copy email row */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[#1F1F2E] bg-black/50 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-[#00A3FE]" />
            <span className="truncate text-sm font-medium text-white">{PROFILE.email}</span>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#1F1F2E] bg-[#0A0A0F] px-3 py-1.5 text-xs font-semibold text-[#D4D4D8] transition-colors hover:border-[#00A3FE]/60 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#00A3FE]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[#D4D4D8]">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Alex Rivera"
                className="mt-1.5 w-full rounded-xl border border-[#1F1F2E] bg-black/70 px-3.5 py-2.5 text-sm text-white placeholder:text-[#52525B] focus:border-[#00A3FE] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[#D4D4D8]">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="alex@studio.com"
                className="mt-1.5 w-full rounded-xl border border-[#1F1F2E] bg-black/70 px-3.5 py-2.5 text-sm text-white placeholder:text-[#52525B] focus:border-[#00A3FE] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-[#D4D4D8]">
              Project or Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSubmitted(false);
              }}
              placeholder="Tell me about your product, timeline, or design role..."
              className="mt-1.5 w-full resize-none rounded-xl border border-[#1F1F2E] bg-black/70 px-3.5 py-2.5 text-sm text-white placeholder:text-[#52525B] focus:border-[#00A3FE] focus:outline-none"
            />
          </div>

          {submitted && (
            <p className="text-xs font-medium text-[#00A3FE]">
              Opening your email client with your message pre-filled.
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="whitespace-nowrap rounded-full border border-[#1F1F2E] px-5 py-2.5 text-xs font-semibold text-[#A1A1AA] transition-colors hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary-neon inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-bold"
            >
              Send Message
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
