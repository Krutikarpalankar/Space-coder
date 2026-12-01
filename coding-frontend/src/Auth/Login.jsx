import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../Services/api";

const Login = () => {
  const navigate = useNavigate();

  const [inputChange, setInputChange] = useState({
    email: "",
    password: "",
  });

  const [message, setmessage] = useState("");
  const [error, setError] = useState("");

  const handleinputChange = (e) => {
    setInputChange({
      ...inputChange,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setmessage("");
    setError("");

    try {
      const response = await api.post("/auth/login", {
        email: inputChange.email,
        password: inputChange.password,
      });

      // Store JWT token first
      localStorage.setItem("token", response.data.token);

      setmessage("Login Successfully!");

      // Navigate after successful login
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your email or password.",
      );
    }
  };

  return (
    <div className="container" style={loginStyle}>
      <div className="login-card" style={logincardStyle}>
        <form onSubmit={handleSubmit}>
          <h2>SpaceCoder</h2>
          <p>Welcome back, developer!</p>
          <p>Login to continue your coding journey</p>

          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              onChange={handleinputChange}
              value={inputChange.email}
              required
            />
          </div>

          <div>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              onChange={handleinputChange}
              value={inputChange.password}
              required
            />
          </div>

          <button type="submit">Log in</button>

          {message && <p className="success-message">{message}</p>}

          {error && <p className="error-message">{error}</p>}

          <p>
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>
         <p>
 
    <Link to="/change-password">Forgot Password?</Link>

        </p>
        </form>
      </div>
    </div>
  );
};

const loginStyle = {
  minHeight: "90vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
};

const logincardStyle = {
  width: "100%",
  height: "600px",
  maxWidth: "520px",
  padding: "35px",
  background: "white",
  borderRadius: "12px",
  color: "#124E66",
  textAlign: "center",
  border: "2px solid #212A31",
};

export default Login;
