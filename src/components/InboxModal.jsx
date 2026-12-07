import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Lock, LogOut, RefreshCw, ShieldCheck, Trash2, X } from 'lucide-react';

export default function InboxModal({ open, onClose }) {
  const [adminKey, setAdminKey] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchInquiries = async (keyToUse = adminKey) => {
    if (!keyToUse.trim()) {
      setError('Enter your owner key to view received messages.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/inquiries', {
        headers: { 'x-admin-key': keyToUse.trim() },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setUnlocked(false);
        setInquiries([]);
        setError(data.error || 'Incorrect owner key.');
      } else {
        setUnlocked(true);
        setInquiries(data.inquiries);
      }
    } catch {
      setError('Backend server unreachable.');
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    fetchInquiries(adminKey);
  };

  const handleLock = () => {
    setUnlocked(false);
    setAdminKey('');
    setInquiries([]);
    setError('');
  };

  const handleStatusChange = async (id, status) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey.trim(),
        },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      }
    } catch {
      // Ignore error
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey.trim() },
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // Ignore error
    }
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg h-full bg-zinc-950 border-l border-white/15 p-6 flex flex-col"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    Owner Private Inbox
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Visible only to Shivang Namdeo
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-8 h-8 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!unlocked ? (
              <form onSubmit={handleUnlock} className="my-auto space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <Lock className="w-4 h-4 text-amber-300" />
                    Sign in to read your messages
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Senders can only submit inquiries through the contact form. Enter your private owner key to view messages sent to you.
                  </p>
                  <input
                    type="password"
                    autoFocus
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    placeholder="Enter owner key"
                    className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                  />
                  {error && (
                    <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                      {error}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-amber-300 text-zinc-950 font-semibold text-sm py-2.5 hover:bg-amber-200 transition cursor-pointer disabled:opacity-60"
                  >
                    {loading ? 'Verifying...' : 'Unlock Inbox'}
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono-code text-zinc-400">
                    {inquiries.length} {inquiries.length === 1 ? 'message' : 'messages'} received
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fetchInquiries(adminKey)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/15 px-3 py-1.5 text-xs text-amber-200 hover:bg-amber-400/25 cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                      Refresh
                    </button>
                    <button
                      type="button"
                      onClick={handleLock}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 hover:text-white cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Lock
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                    {error}
                  </div>
                )}

                <div className="mt-5 flex-1 overflow-y-auto space-y-3 pr-1">
                  {inquiries.length === 0 && !loading ? (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center text-xs text-zinc-400">
                      No messages in your inbox yet.
                    </div>
                  ) : (
                    inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-heading text-sm font-semibold text-white">
                              {inq.name}{' '}
                              {inq.company && (
                                <span className="text-zinc-400 font-normal">
                                  · {inq.company}
                                </span>
                              )}
                            </div>
                            <a
                              href={`mailto:${inq.email}`}
                              className="text-xs text-amber-300 hover:underline"
                            >
                              {inq.email}
                            </a>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDelete(inq.id)}
                            title="Delete inquiry"
                            className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[10px] font-mono-code text-zinc-300">
                            {inq.visitorRole}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-mono-code border ${
                              inq.status === 'replied'
                                ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                                : inq.status === 'reviewed'
                                ? 'border-sky-400/40 bg-sky-400/10 text-sky-300'
                                : 'border-amber-400/40 bg-amber-400/10 text-amber-300'
                            }`}
                          >
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            {inq.status}
                          </span>
                        </div>

                        <p className="text-xs text-zinc-200 leading-relaxed whitespace-pre-wrap">
                          {inq.message}
                        </p>

                        <div className="pt-1 flex items-center justify-between gap-2 border-t border-white/5">
                          <span className="text-[10px] font-mono-code text-zinc-500">
                            {inq.createdAt}
                          </span>
                          <div className="flex gap-1.5">
                            {['new', 'reviewed', 'replied'].map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => handleStatusChange(inq.id, st)}
                                className={`px-2 py-0.5 rounded text-[10px] font-mono-code border transition cursor-pointer ${
                                  inq.status === st
                                    ? 'border-amber-300 text-amber-200 bg-amber-300/10'
                                    : 'border-white/10 text-zinc-400 hover:text-white'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
