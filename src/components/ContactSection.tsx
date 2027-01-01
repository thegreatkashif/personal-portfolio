import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send, Terminal, X } from 'lucide-react';

interface ContactSectionProps {
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

const EMAIL_ADDRESS = 'kashifrather54@gmail.com';

export function ContactSection({
  modalOpen,
  onOpenModal,
  onCloseModal,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Security / Embedded Engineering Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!modalOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    dialog.showModal();
    return () => {
      dialog.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [modalOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDispatch = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const body = encodeURIComponent(
      `From: ${senderName} (${senderEmail})\n\n${message}`
    );
    const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailtoUrl;
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onCloseModal();
  };

  return (
    <>
      <section
        id="contact"
        className="py-24 relative overflow-hidden text-center"
      >
        <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-block font-mono text-xs text-[#f43f5e] tracking-widest uppercase mb-4">
            // direct contact
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 text-balance">
            Have an audacious challenge or venture in mind?
          </h2>

          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-10 font-light">
            Open for high-impact cybersecurity, embedded engineering roles, corporate
            collaborations, and venture consultations.
          </p>

          <div className="mb-8">
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="text-2xl sm:text-4xl md:text-5xl font-mono font-bold text-white hover:text-[#8b5cf6] transition-colors break-all underline decoration-[#8b5cf6]/40 hover:decoration-[#8b5cf6]"
            >
              {EMAIL_ADDRESS}
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={onOpenModal}
              className="px-6 py-3 rounded bg-[#8b5cf6] hover:bg-[#8b5cf6]/90 text-white font-mono text-xs font-semibold tracking-wider transition-all shadow-lg shadow-[#8b5cf6]/30 flex items-center space-x-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
            >
              <Mail className="w-4 h-4" />
              <span>SEND MESSAGE</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`px-6 py-3 rounded border bg-[#100e18] hover:bg-[#13111f] font-mono text-xs tracking-wider transition-all flex items-center space-x-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#8b5cf6] ${
                copied
                  ? 'border-emerald-400 text-emerald-400'
                  : 'border-[#232038] text-slate-300'
              }`}
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-slate-400" />
              )}
              <span>{copied ? 'COPIED TO CLIPBOARD!' : 'COPY EMAIL'}</span>
            </button>
          </div>

          <div className="mt-8 font-mono text-[11px] text-slate-500">
            PGP Key &amp; Encrypted Handshake available upon request. Average response time &lt;
            24h.
          </div>
        </div>
      </section>

      {modalOpen && (
        <dialog
          ref={dialogRef}
          aria-modal="true"
          aria-labelledby="contact-terminal-title"
          className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none open:flex items-center justify-center p-4 bg-transparent text-slate-300 backdrop:bg-black/75 backdrop:backdrop-blur-sm"
          onCancel={(event) => {
            event.preventDefault();
            resetAndClose();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) resetAndClose();
          }}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#100e18] border border-[#3b3558] shadow-2xl max-h-full overflow-y-auto text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#232038] bg-[#13111f]">
              <div className="flex items-center space-x-2 font-mono text-xs text-[#8b5cf6]">
                <Terminal className="w-4 h-4" />
                <span id="contact-terminal-title">CONTACT_TERMINAL // DIRECT HANDSHAKE</span>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close contact terminal"
                className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-[#232038]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#8b5cf6]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleDispatch} className="p-6 space-y-4">
              {submitted ? (
                <div className="p-4 rounded-lg bg-[#07060b] border border-emerald-400/40 font-mono text-xs space-y-2">
                  <div className="text-emerald-400 font-semibold">
                    Handshake packet prepared for {EMAIL_ADDRESS}
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Your default mail client has been invoked with the pre-filled transmission. You
                    can also copy the address directly below.
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="px-3 py-1.5 rounded bg-[#13111f] border border-[#232038] text-slate-200 hover:border-[#8b5cf6]"
                    >
                      {copied ? 'Copied!' : 'Copy Email'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-3 py-1.5 rounded text-slate-400 hover:text-white"
                    >
                      Compose Another
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] text-slate-400 mb-1.5"
                      >
                        Name / Callsign
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="w-full px-3 py-2 rounded-lg bg-[#07060b] border border-[#232038] text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#8b5cf6]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] text-slate-400 mb-1.5"
                      >
                        Return Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="alex@domain.com"
                        className="w-full px-3 py-2 rounded-lg bg-[#07060b] border border-[#232038] text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#8b5cf6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[11px] text-slate-400 mb-1.5"
                    >
                      Channel / Subject
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#07060b] border border-[#232038] text-sm text-white focus:outline-none focus:border-[#8b5cf6]"
                    >
                      <option value="Security / Embedded Engineering Inquiry">
                        Security / Embedded Engineering Inquiry
                      </option>
                      <option value="Zykash Pharmaceuticals / Executive Venture">
                        Zykash Pharmaceuticals / Executive Venture
                      </option>
                      <option value="Chinar Roots Partnership">
                        Chinar Roots Partnership
                      </option>
                      <option value="PGP Key & Encrypted Handshake Request">
                        PGP Key &amp; Encrypted Handshake Request
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] text-slate-400 mb-1.5"
                    >
                      Payload
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Outline your technical challenge, role, or venture proposal..."
                      className="w-full px-3 py-2 rounded-lg bg-[#07060b] border border-[#232038] text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#8b5cf6]"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono text-[11px] text-slate-500">
                      To: {EMAIL_ADDRESS}
                    </span>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded bg-[#8b5cf6] hover:bg-[#8b5cf6]/90 text-white font-mono text-xs font-semibold flex items-center space-x-2 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Transmit</span>
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </dialog>
      )}
    </>
  );
}
