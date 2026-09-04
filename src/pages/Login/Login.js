import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";
import { Loginapi } from "../../Api/loginapi.js";
import { toast, ToastContainer } from "react-toastify";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [bottleOpen, setBottleOpen] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name] || errors.general) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
        general: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsLoggingIn(true);

      const response = await Loginapi(formData);

      console.log("Login response:", response);

      if (response.status === "success") {
        const token = response.token;
        const name = response.name;

        login(token, name);

        // 🔓 Successful login ke baad bottle open
        setBottleOpen(true);

        // 3 seconds baad products
        setTimeout(() => {
          navigate("/products");
        }, 3000);
      } else {
        setIsLoggingIn(false);

        setErrors({
          general:
            response.message ||
            "Invalid email or password",
        });

        toast.error(
          response.message ||
            "Invalid email or password"
        );
      }
    } catch (error) {
      console.error("Login error:", error);

      setIsLoggingIn(false);

      setErrors({
        general:
          "Something went wrong. Please try again.",
      });

      toast.error(
        "Something went wrong. Please try again."
      );
    }
  };

  return (
    <>
      <main className="juice-login-page">

        <div className="juice-login-scene">

          {/* Background glow */}
          <div className="scene-glow scene-glow-one"></div>
          <div className="scene-glow scene-glow-two"></div>

          {/* Orange decoration */}
          <div className="orange orange-left">
            🍊
          </div>

          <div className="orange orange-right">
            🍊
          </div>

          {/* Leaves */}
          <div className="leaf leaf-one">🍃</div>
          <div className="leaf leaf-two">🍃</div>
          <div className="leaf leaf-three">🍃</div>

          {/* ============================
              BOTTLE
          ============================ */}

          <div
            className={`juice-login-bottle ${
              bottleOpen ? "is-open" : ""
            }`}
          >

            {/* Ground */}
            <div className="bottle-ground"></div>

            {/* ================= CAP ================= */}

            <div className="juice-cap">

              <div className="cap-upper"></div>

              <div className="cap-lines">
                {Array.from({ length: 13 }).map(
                  (_, index) => (
                    <span key={index}></span>
                  )
                )}
              </div>

              <div className="cap-ring"></div>

            </div>

            {/* ================= NECK ================= */}

            <div className="juice-neck">

              <div className="neck-liquid"></div>

              <div className="neck-glass-left"></div>

              <div className="neck-glass-right"></div>

              <div className="neck-shine"></div>

            </div>

            {/* ================= SHOULDER ================= */}

            <div className="juice-shoulder">

              <div className="shoulder-liquid"></div>

              <div className="shoulder-shine"></div>

            </div>

            {/* ================= BODY ================= */}

            <div className="juice-body">

              {/* Juice */}
              <div className="juice-liquid">

                <div className="juice-light"></div>

                <div className="juice-dark"></div>

              </div>

              {/* Glass reflections */}
              <div className="glass-reflection-main"></div>
              <div className="glass-reflection-small"></div>
              <div className="glass-side-shadow"></div>

              {/* ================= LABEL ================= */}

              <div className="juice-label">

                <div className="label-decoration">
                  <span></span>

                  PREMIUM QUALITY

                  <span></span>
                </div>

                <div className="natural-badge">
                  100% NATURAL
                </div>

                <div className="label-orange">
                  🍊
                </div>

                <div className="fresh-title">
                  FRESH JUICE
                </div>

                <div className="fresh-subtitle">
                  PURE • NATURAL • HEALTHY
                </div>

                {/* ================= LOGIN ================= */}

                <div className="login-content">

                  <h1>
                    Welcome Back
                  </h1>

                  <p className="login-description">
                    Login to continue
                  </p>

                  {/* {errors.general && (
                    <div className="login-general-error">
                      {errors.general}
                    </div>
                  )} */}

                  <form
                    onSubmit={handleSubmit}
                    className="juice-login-form"
                  >

                    {/* Email */}

                    <div className="juice-field">

                      <label>
                        Email
                      </label>

                      <div className="input-wrapper">

                        <span className="input-icon">
                          ✉
                        </span>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className={
                            errors.email
                              ? "input-error"
                              : ""
                          }
                          disabled={isLoggingIn}
                        />

                      </div>

                      {errors.email && (
                        <span className="field-error">
                          {errors.email}
                        </span>
                      )}

                    </div>

                    {/* Password */}

                    <div className="juice-field">

                      <label>
                        Password
                      </label>

                      <div className="input-wrapper">

                        <span className="input-icon">
                          🔒
                        </span>

                        <input
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Enter your password"
                          className={
                            errors.password
                              ? "input-error"
                              : ""
                          }
                          disabled={isLoggingIn}
                        />

                      </div>

                      {errors.password && (
                        <span className="field-error">
                          {errors.password}
                        </span>
                      )}

                    </div>

                    {/* Login */}

                    <button
                      type="submit"
                      className="juice-login-button"
                      disabled={isLoggingIn}
                    >
                      <span>
                        {isLoggingIn
                          ? "Opening..."
                          : "Login"}
                      </span>

                      {!isLoggingIn && (
                        <span className="button-arrow">
                          →
                        </span>
                      )}
                    </button>

                  </form>

                  <p className="register-text">
                    Don't have an account?{" "}

                    <Link to="/register">
                      Register here
                    </Link>
                  </p>

                </div>

                {/* Bottom label */}

                <div className="label-bottom">
                  FRESH • PURE • PREMIUM
                </div>

              </div>

            </div>

            {/* Bottle shine */}

            <div className="bottle-front-shine"></div>

          </div>

        </div>

      </main>

      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </>
  );
};

export default Login;