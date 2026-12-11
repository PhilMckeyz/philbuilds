import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  highlightedChannel?: 'email' | 'github' | 'linkedin';
}

export function ContactModal({
  isOpen,
  onClose,
  highlightedChannel = 'email',
}: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-scrim/60 flex items-center justify-center p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-none max-w-xl w-full p-gutter-xl flex flex-col gap-gutter-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant uppercase">
              CONTACT &amp; CHANNELS
            </span>
            <h3
              id="contact-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Get in Touch
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                DIRECT EMAIL
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className={`font-body text-body-md text-light-on-surface hover:underline ${
                  highlightedChannel === 'email' ? 'font-semibold' : ''
                }`}
              >
                {PROFILE.email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md uppercase hover:border-light-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? 'Copied' : 'Copy Email'}
            </button>
          </div>

          <div className="border-t border-light-outline-variant pt-gutter-sm grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between px-gutter-md py-gutter-sm border bg-light-surface-container-lowest hover:border-light-primary transition-colors duration-state-change ${
                highlightedChannel === 'github'
                  ? 'border-light-primary'
                  : 'border-light-outline-variant'
              }`}
            >
              <span className="font-label text-label-md text-light-on-surface uppercase">
                GitHub / {PROFILE.githubHandle}
              </span>
              <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">
                north_east
              </span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between px-gutter-md py-gutter-sm border bg-light-surface-container-lowest hover:border-light-primary transition-colors duration-state-change ${
                highlightedChannel === 'linkedin'
                  ? 'border-light-primary'
                  : 'border-light-outline-variant'
              }`}
            >
              <span className="font-label text-label-md text-light-on-surface uppercase">
                LinkedIn / {PROFILE.linkedinLabel}
              </span>
              <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">
                north_east
              </span>
            </a>
          </div>
        </div>

        {submitted ? (
          <div className="border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-on-surface uppercase">
              MESSAGE PREPARED
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Thank you, {senderName}. Open your email client below to send this message directly to {PROFILE.email}.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  `Portfolio Inquiry from ${senderName}`
                )}&body=${encodeURIComponent(`${message}\n\nReply to: ${senderEmail}`)}`}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                Open Mail Client
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:border-light-primary transition-colors duration-state-change cursor-pointer"
              >
                Send Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Name
                </span>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Inquiry
              </span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the workflow or AI solution you are exploring..."
                className="w-full px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary resize-none"
              />
            </label>

            <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:border-light-primary transition-colors duration-state-change cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span>Send Inquiry</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
