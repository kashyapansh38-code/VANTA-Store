import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("VANTA crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div
        role="alert"
        style={{
          minHeight: "100vh",
          padding: "2rem",
          background: "#0a0a0a",
          color: "#f8f6f1",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1 style={{ fontSize: "1.6rem", marginBottom: "1rem" }}>Something went wrong</h1>
        <p style={{ color: "#a8a8a3", marginBottom: "1rem" }}>
          Copy the message below, it tells us exactly which file is failing.
        </p>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            padding: "1rem",
            background: "#1e1e1e",
            border: "1px solid #c0564b",
            color: "#ff9d8f",
          }}
        >
          {String(this.state.error?.stack || this.state.error)}
        </pre>
      </div>
    );
  }
}