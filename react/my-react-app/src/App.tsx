import { Suspense, Component, type ReactNode } from "react";
import MessageComponent from "./components/MessageComponent";
import "./App.css";

function fetchMessage(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Hello! Data successfully received from the server.");
    }, 2000);
  });
}

const messagePromise = fetchMessage();

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong while loading the message.</h2>;
    }

    return this.props.children;
  }
}

function App() {
  return (
    <main className="container">
      <h1>React use() Hook Practice</h1>

      <ErrorBoundary>
        <Suspense fallback={<p>Loading message...</p>}>
          <MessageComponent messagePromise={messagePromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  );
}

export default App;
