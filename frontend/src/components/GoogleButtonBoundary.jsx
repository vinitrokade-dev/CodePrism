import React from "react";

// Wrap <GoogleLoginButton /> with this so a Google Identity Services failure
// (bad client ID, network issue, provider not mounted, etc.) only hides the
// Google button itself — it can no longer take down the whole AuthPage,
// which is what was likely making your "Sign in" button disappear too.
class GoogleButtonBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Google Sign-In failed to load:", error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ fontSize: "12px", color: "#9ca3af", textAlign: "center", margin: "12px 0" }}>
          Google Sign-In unavailable right now.
        </div>
      );
    }
    return this.props.children;
  }
}

export default GoogleButtonBoundary;