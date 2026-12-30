import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Send,
  Copy,
  Check,
  Heart,
} from 'lucide-react';
import RoyalDivider from './RoyalDivider';

export default function RsvpSection({ config }) {
  const { rsvp, couple, event } = config;
  const endpointConfigured = Boolean(rsvp.endpoint && rsvp.endpoint.trim().length > 0);

  const [form, setForm] = useState({
    guestName: '',
    guestCount: 2,
    attendance: 'attending',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.guestName.trim() || form.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name.';
    }
    if (form.attendance === 'attending') {
      const count = Number(form.guestCount);
      if (!Number.isFinite(count) || count < 1 || count > (rsvp.maxGuests || 10)) {
        nextErrors.guestCount = `Please select between 1 and ${rsvp.maxGuests || 10} guests.`;
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildSummaryText = () =>
    [
      `RSVP — ${couple.bride.firstName} & ${couple.groom.firstName} Homecoming (${event.dateDisplay})`,
      `Guest Name: ${form.guestName.trim()}`,
      `Attendance: ${form.attendance === 'attending' ? 'Joyfully Attending' : 'Regretfully Declining'}`,
      form.attendance === 'attending' ? `Number of Guests: ${form.guestCount}` : null,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Never display a fake successful submission when no backend endpoint is configured
    if (!endpointConfigured) {
      setStatus({
        type: 'unconfigured',
        message:
          'Live RSVP backend submission is not connected yet. Please configure `rsvp.endpoint` in `src/config/invitationConfig.js` to accept online RSVPs. Meanwhile, you can copy your validated response below.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending your RSVP...' });

    try {
      const res = await fetch(rsvp.endpoint, {
        method: rsvp.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          guestName: form.guestName.trim(),
          guestCount: form.attendance === 'attending' ? Number(form.guestCount) : 0,
          attendance: form.attendance,
          message: form.message.trim(),
          eventDate: event.isoDateTime,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your RSVP has been recorded. We cannot wait to celebrate with you.',
      });
      setForm({ guestName: '', guestCount: 2, attendance: 'attending', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: `We could not reach the RSVP server (${err.message}). Please try again later or copy your RSVP details below.`,
      });
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.88rem 1rem',
    borderRadius: 6,
    border: '1px solid rgba(176, 141, 87, 0.48)',
    background: '#fffdf9',
    color: '#3b1021',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
  };

  return (
    <section
      id="rsvp"
      style={{
        padding: 'clamp(4.5rem, 8vh, 6.5rem) 0',
        background: 'linear-gradient(180deg, #ffffff 0%, #fcf6ee 100%)',
        position: 'relative',
      }}
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="gold-double-frame silk-paper"
          style={{
            maxWidth: 700,
            margin: '0 auto',
            padding: 'clamp(2.5rem, 5.5vw, 4rem) clamp(1.35rem, 4.5vw, 3.2rem)',
            backgroundColor: '#ffffff',
          }}
        >
          <span className="corner-ornament tl" />
          <span className="corner-ornament tr" />
          <span className="corner-ornament bl" />
          <span className="corner-ornament br" />

          <div style={{ textAlign: 'center', marginBottom: '2.2rem', position: 'relative', zIndex: 2 }}>
            <p
              className="font-sans"
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: '#9c7834',
                margin: '0 0 0.65rem',
              }}
            >
              Respond With Love
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.7rem, 3.8vw, 2.5rem)',
                fontWeight: 500,
                color: '#4e0c1e',
                margin: '0 0 1.1rem',
                lineHeight: 1.25,
              }}
            >
              We Would Be Delighted by Your Presence
            </h2>
            <RoyalDivider />
            <p
              className="font-serif"
              style={{
                fontSize: '1.08rem',
                fontStyle: 'italic',
                color: '#664952',
                margin: '1.1rem auto 0',
                maxWidth: 480,
              }}
            >
              Kindly confirm your attendance by {rsvp.deadline}.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            style={{ position: 'relative', zIndex: 2, display: 'grid', gap: '1.25rem' }}
          >
            {/* Guest Name */}
            <div>
              <label
                htmlFor="guestName"
                className="font-sans"
                style={{
                  display: 'block',
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#6e0f24',
                  marginBottom: '0.45rem',
                }}
              >
                Guest Name *
              </label>
              <input
                id="guestName"
                type="text"
                value={form.guestName}
                onChange={(e) => {
                  setForm((f) => ({ ...f, guestName: e.target.value }));
                  if (errors.guestName) setErrors((err) => ({ ...err, guestName: '' }));
                }}
                placeholder="e.g., Mr. & Mrs. Fernando"
                style={{
                  ...inputStyle,
                  borderColor: errors.guestName ? '#a3162d' : 'rgba(176, 141, 87, 0.48)',
                }}
              />
              {errors.guestName && (
                <p style={{ color: '#a3162d', fontSize: '0.78rem', margin: '0.35rem 0 0' }}>
                  {errors.guestName}
                </p>
              )}
            </div>

            {/* Attendance Confirmation */}
            <div>
              <span
                className="font-sans"
                style={{
                  display: 'block',
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#6e0f24',
                  marginBottom: '0.5rem',
                }}
              >
                Will You Be Attending? *
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
                {[
                  { value: 'attending', label: 'Joyfully Accepts' },
                  { value: 'declining', label: 'Regretfully Declines' },
                ].map((opt) => {
                  const active = form.attendance === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, attendance: opt.value }))}
                      style={{
                        padding: '0.88rem 1rem',
                        borderRadius: 6,
                        border: active
                          ? '1.5px solid #6e0f24'
                          : '1px solid rgba(176, 141, 87, 0.45)',
                        background: active
                          ? 'linear-gradient(135deg, rgba(110,15,36,0.08), rgba(212,175,55,0.12))'
                          : '#fffdf9',
                        color: active ? '#6e0f24' : '#5f434c',
                        fontWeight: active ? 600 : 400,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.45rem',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {active && <Heart size={13} fill="#6e0f24" color="#6e0f24" />}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Number of Guests */}
            {form.attendance === 'attending' && (
              <div>
                <label
                  htmlFor="guestCount"
                  className="font-sans"
                  style={{
                    display: 'block',
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#6e0f24',
                    marginBottom: '0.45rem',
                  }}
                >
                  Number of Attending Guests *
                </label>
                <select
                  id="guestCount"
                  value={form.guestCount}
                  onChange={(e) => setForm((f) => ({ ...f, guestCount: Number(e.target.value) }))}
                  style={inputStyle}
                >
                  {Array.from({ length: rsvp.maxGuests || 6 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
                {errors.guestCount && (
                  <p style={{ color: '#a3162d', fontSize: '0.78rem', margin: '0.35rem 0 0' }}>
                    {errors.guestCount}
                  </p>
                )}
              </div>
            )}

            {/* Optional Message */}
            <div>
              <label
                htmlFor="guestMessage"
                className="font-sans"
                style={{
                  display: 'block',
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#6e0f24',
                  marginBottom: '0.45rem',
                }}
              >
                Wishes or Dietary Note (Optional)
              </label>
              <textarea
                id="guestMessage"
                rows={3}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Share a heartfelt wish for the couple..."
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            {/* Submit button */}
            <div style={{ textAlign: 'center', marginTop: '0.35rem' }}>
              <button
                type="submit"
                className="btn-luxury"
                disabled={status.type === 'submitting'}
                style={{ width: '100%', maxWidth: 320 }}
              >
                <Send size={14} />
                <span>{status.type === 'submitting' ? 'Sending...' : 'Confirm Attendance'}</span>
              </button>
            </div>

            {/* Status Feedback — strictly honest */}
            {status.type !== 'idle' && status.type !== 'submitting' && (
              <div
                role="status"
                style={{
                  padding: '1rem 1.15rem',
                  borderRadius: 8,
                  border:
                    status.type === 'success'
                      ? '1px solid rgba(36, 74, 56, 0.4)'
                      : '1px solid rgba(110, 15, 36, 0.35)',
                  background:
                    status.type === 'success'
                      ? 'rgba(36, 74, 56, 0.08)'
                      : 'rgba(110, 15, 36, 0.06)',
                  color: status.type === 'success' ? '#244a38' : '#5c0c1f',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  fontSize: '0.88rem',
                  lineHeight: 1.55,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>{status.message}</span>
                </div>

                {(status.type === 'unconfigured' || status.type === 'error') && (
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="btn-gold-outline"
                      style={{ padding: '0.55rem 1.2rem', fontSize: '0.66rem' }}
                    >
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copied ? 'RSVP Copied!' : 'Copy RSVP Details'}</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
