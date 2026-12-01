
import React, { useState } from 'react';
import api from "../Services/api";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {

  const navigate = useNavigate();

  const [inputChange, setInputChange] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  let handleinputChange = (e) => {
    setInputChange({
      ...inputChange,
      [e.target.name]: e.target.value
    });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (inputChange.password !== inputChange.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
     console.log(inputChange);
    try {

      const response = await api.post("/auth/register", {
        fullName: inputChange.fullName,
        email: inputChange.email,
        password: inputChange.password
      });

      setMessage("Registration successful! Please login.");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );

    }
  };

  return (
    <div className="register-container" style={RegisterStyle}>

      <div className="register-card" style={RegistercardStyle}>

        <form onSubmit={handleSubmit}>

          <h2>SpaceCoder</h2>

          <h5>Create your account and start coding</h5>

          <div>
            <label htmlFor="fullName">Full Name:</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              onChange={handleinputChange}
              value={inputChange.fullName}
              required
            />
          </div>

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

          <div>
            <label htmlFor="confirmPassword">Confirm Password:</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              onChange={handleinputChange}
              value={inputChange.confirmPassword}
              required
            />
          </div>

          <button type="submit" >Register</button>

          {message && <p className="success-message">{message}</p>}

          {error && <p className="error-message">{error}</p>}

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>

        </form>

      </div>
    </div>
  );
};

const RegisterStyle = {
  minHeight: '90vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '20px'
};

const RegistercardStyle = {
  width: "100%",
  height: "600px",
  maxWidth: "520px",
  padding: "35px",
  background: "white",
  borderRadius: "12px",
  color: "#124E66",
  textAlign: "center",
  border: "2px solid #212A31"
};

export default Register;
