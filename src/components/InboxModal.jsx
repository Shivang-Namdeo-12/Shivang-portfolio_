import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Lock, RefreshCw, Trash2, X } from 'lucide-react';

export default function InboxModal({ open, onClose, onCountChange }) {
  const [adminKey, setAdminKey] = useState('shivang-2026');
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchInquiries = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/inquiries', {
        headers: { 'x-admin-key': adminKey },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not load inquiries.');
      } else {
        setInquiries(data.inquiries);
        if (onCountChange) onCountChange(data.inquiries.length);
      }
    } catch {
      setError('Backend server unreachable.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) fetchInquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey },
      });
      if (res.ok) {
        const next = inquiries.filter((item) => item.id !== id);
        setInquiries(next);
        if (onCountChange) onCountChange(next.length);
      }
    } catch {
      // Ignore error
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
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
                <Database className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    Recruiter Inquiries (SQLite)
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Live records from server/data/portfolio.db
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div className="relative flex-1">
                <Lock className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  placeholder="Admin key (default: shivang-2026)"
                  className="w-full rounded-xl border border-white/15 bg-black/50 pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <button
                type="button"
                onClick={fetchInquiries}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/15 px-3 py-2 text-xs text-amber-200 hover:bg-amber-400/25 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                {error}
              </div>
            )}

            <div className="mt-5 flex-1 overflow-y-auto space-y-3 pr-1">
              {inquiries.length === 0 && !loading ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center text-xs text-zinc-400">
                  No inquiries stored yet. Submit the contact form to test SQLite persistence!
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4 space-y-2"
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
                        <div className="text-xs text-amber-300">{inq.email}</div>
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
                    <div className="inline-block rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[10px] font-mono-code text-zinc-300">
                      {inq.visitorRole}
                    </div>
                    <p className="text-xs text-zinc-200 leading-relaxed">
                      {inq.message}
                    </p>
                    <div className="text-[10px] font-mono-code text-zinc-500">
                      ID #{inq.id} · {inq.createdAt}
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
