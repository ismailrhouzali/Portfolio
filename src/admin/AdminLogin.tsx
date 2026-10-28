import React, { useState } from 'react';
import { adminApi } from './api';
import { useAdminAuth } from './context/AdminAuthContext';
import { 
  Lock, 
  User, 
  ArrowRight, 
  ArrowLeft, 
  AlertCircle, 
  ShieldCheck,
  KeyRound
} from 'lucide-react';

export const AdminLogin: React.FC<{ onReturnToSite: () => void }> = ({ onReturnToSite }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAdminAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await adminApi.login({ username, password });
      login(res.access_token, res.username);
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative selection:bg-blue-600/30 selection:text-blue-300">
      {/* Background blueprint grid */}
      <div className="fixed inset-0 bg-blueprint radial-mask pointer-events-none opacity-30 z-0" />

      <div className="relative z-10 w-full max-w-md space-y-6">
        {/* Top return link */}
        <div className="flex justify-between items-center px-1">
          <button
            type="button"
            onClick={onReturnToSite}
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Portfolio</span>
          </button>
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Local Backend Active
          </span>
        </div>

        {/* Card Box */}
        <div className="rounded-3xl border border-white/10 bg-slate-900/90 shadow-2xl p-8 backdrop-blur-xl space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 mx-auto flex items-center justify-center text-blue-400 shadow-lg shadow-blue-500/10">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold font-sans text-white tracking-tight">
              Local Portfolio Admin
            </h1>
            <p className="text-xs font-mono text-slate-400">
              Content Management &amp; Evidence Repository
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 uppercase tracking-wide block">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="admin"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/10 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-blue-500 transition-colors font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 uppercase tracking-wide block">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/10 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-blue-500 transition-colors font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all mt-2 cursor-pointer"
            >
              {isLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to Console</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Credential Hint for local reviewer convenience */}
          <div className="pt-4 border-t border-white/10 text-[11px] font-mono text-slate-400 space-y-1">
            <div className="flex items-center gap-1.5 text-blue-400 font-semibold">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Initial Local Credentials:</span>
            </div>
            <div className="text-slate-500 bg-slate-950 p-2 rounded-lg border border-white/5 space-y-0.5">
              <div>User: <strong className="text-slate-300 font-mono">admin</strong></div>
              <div>Password: <strong className="text-slate-300 font-mono">adminLocalSecure2026!</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
