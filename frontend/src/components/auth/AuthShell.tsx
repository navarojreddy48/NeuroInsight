import type {ReactNode} from 'react';
import {Link} from 'react-router-dom';
import {AlertCircle, Eye, EyeOff, Loader2} from 'lucide-react';
import {Backdrop, Logo} from '../Shell';

export function AuthShell({title, intro, back, error, wide = false, children}: {
  title: string; intro: string; back: {to: string; label: string}; error: string | null; wide?: boolean; children: ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Backdrop />
      <header className="page py-5 flex items-center justify-between">
        <Logo />
        <Link to={back.to} className="btn hover:bg-white/60">{back.label}</Link>
      </header>
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className={`glass rise w-full ${wide ? 'max-w-xl' : 'max-w-md'} rounded-[2rem] p-7 sm:p-10 space-y-7`}>
          <div className="space-y-2.5">
            <h1 className="display text-4xl">{title}</h1>
            <p className="text-ink-2 leading-relaxed">{intro}</p>
          </div>
          {error && (
            <div role="alert" className="flex items-start gap-2.5 p-4 rounded-2xl bg-rose-50/90 border border-rose-200 text-rose-800 text-[0.9375rem]">
              <AlertCircle size={18} className="shrink-0 mt-0.5" /><div className="leading-snug">{error}</div>
            </div>
          )}
          {children}
        </div>
      </main>
      <footer className="page py-6 text-center text-sm text-ink-3">NeuroInsight Investigational Research Platform &copy; 2026. For academic evaluation only.</footer>
    </div>
  );
}

export function Field({id, label, reveal, ...input}: {
  id: string; label: string; type: string; value: string; onChange: (v: string) => void; placeholder: string; autoComplete: string;
  reveal?: {shown: boolean; toggle: () => void; name: string};
}) {
  const {onChange, ...rest} = input;
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-[0.9375rem] font-medium">{label}</label>
      <div className="relative">
        <input id={id} required {...rest} onChange={(e) => onChange(e.target.value)} className={`input px-4 py-3 ${reveal ? 'pr-12' : ''}`} />
        {reveal && (
          <button type="button" onClick={reveal.toggle} aria-label={`${reveal.shown ? 'Hide' : 'Show'} ${reveal.name}`}
            className="absolute inset-y-0 right-1 w-11 flex items-center justify-center rounded-xl text-ink-3 hover:text-ink">
            {reveal.shown ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}

export function SubmitButton({loading, busy, children}: {loading: boolean; busy: string; children: ReactNode}) {
  return (
    <button type="submit" disabled={loading} className="btn btn-primary w-full !py-3.5 !text-base">
      {loading ? <><Loader2 size={18} className="animate-spin" /><span>{busy}</span></> : <span>{children}</span>}
    </button>
  );
}
