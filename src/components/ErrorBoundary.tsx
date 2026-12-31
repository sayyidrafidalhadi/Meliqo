import { Component, type ReactNode } from 'react';

interface Props { children: ReactNode }
interface State { error: Error | null }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-8">
          <div className="max-w-md text-center">
            <p className="text-zinc-400 text-xs uppercase tracking-widest mb-2">Error</p>
            <h1 className="text-xl font-bold mb-4">Something went wrong</h1>
            <pre className="liquid-glass text-sm text-on-surface-variant whitespace-pre-wrap text-left p-4 rounded-2xl">
              {this.state.error.message}
            </pre>
            <button
              onClick={() => { this.setState({ error: null }); window.location.reload(); }}
              className="btn-liquid-glass mt-6 rounded-full text-xs font-bold uppercase tracking-widest px-6 py-3"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
