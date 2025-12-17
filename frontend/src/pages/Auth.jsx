import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        // 🔐 LOGIN
        const res = await axios.post(
          "http://localhost:5000/api/users/login",
          {
            email: form.email,
            password: form.password
          }
        );

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        navigate("/"); // ✅ redirect to homepage
      } else {
        // 📝 SIGNUP
        await axios.post(
          "http://localhost:5000/api/users/signup",
          {
            name: form.name,
            email: form.email,
            password: form.password
          }
        );

        alert("Signup successful. Please login.");
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={styles.container}>
      <h2>{isLogin ? "Login" : "Signup"}</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        {!isLogin && (
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
          />
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">
          {isLogin ? "Login" : "Signup"}
        </button>
      </form>

      <p style={{ marginTop: "15px" }}>
        {isLogin ? (
          <>
            Don’t have an account?{" "}
            <span style={styles.link} onClick={() => setIsLogin(false)}>
              Signup
            </span>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <span style={styles.link} onClick={() => setIsLogin(true)}>
              Login
            </span>
          </>
        )}
      </p>
    </div>
  );
};

const styles = {
  container: {
    width: "350px",
    margin: "80px auto",
    textAlign: "center",
    padding: "30px",
    borderRadius: "8px",
    background: "#f9f9f9"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  link: {
    color: "#007bff",
    cursor: "pointer"
  }
};

export default Auth;
