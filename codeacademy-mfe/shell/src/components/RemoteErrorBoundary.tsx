import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { name: string; children: ReactNode };
type State = { hasError: boolean; message: string };

export default class RemoteErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`Remote MFE "${this.props.name}" failed:`, error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="narrow">
          <div className="error">
            <strong>{this.props.name} micro-frontend is unavailable.</strong>
            <p className="tiny">
              Make sure the remote server is built and running. ({this.state.message})
            </p>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
