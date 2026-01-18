import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function LoginCard({ handleToggleSignup }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/login",
        { username, password },
        { withCredentials: true }
      );

      if (response.status === 200) {
        navigate("/home");
      }
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-card">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        {error && <p>{error}</p>}

        <button type="submit">Login</button>
      </form>

      <div className="oauth-buttons">
        <a href="http://localhost:8080/oauth2/authorization/google">
          <button>Login with Google</button>
        </a>
      </div>

      <button onClick={handleToggleSignup}>
        Create Account
      </button>
    </div>
  );
}

export default LoginCard;
