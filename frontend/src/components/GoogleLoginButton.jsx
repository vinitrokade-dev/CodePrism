import React from "react";
import { GoogleLogin } from "@react-oauth/google";

const API_BASE_URL = "http://localhost:3000";

// Drop this into your AuthPage, above or below the email/password form
const GoogleLoginButton = ({ onAuth, setPage, setError }) => {
  const handleSuccess = async (credentialResponse) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Google sign-in failed");

      localStorage.setItem("cp_token", data.token);
      localStorage.setItem("cp_current_user", JSON.stringify(data.user));
      onAuth(data.user);
      setPage("home");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ margin: "16px 0", display: "flex", justifyContent: "center" }}>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => setError("Google sign-in failed")}
        theme="outline"
        size="large"
        width="320"
      />
    </div>
  );
};

export default GoogleLoginButton;