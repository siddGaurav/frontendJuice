import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";
import { singpApi } from "../../Api/signup.js";
import { toast, ToastContainer } from "react-toastify";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [isRegistering, setIsRegistering] = useState(false);

  const navigate = useNavigate();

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

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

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

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone =
        "Enter a valid 10 digit phone number";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsRegistering(true);

      const response = await singpApi(formData);

      console.log("Signup response:", response);

      if (response.status === "success") {
        toast.success("Account created successfully! 🍊");

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setIsRegistering(false);

        setErrors({
          general:
            response.message || "Registration failed",
        });

        toast.error(
          response.message || "Registration failed"
        );
      }
    } catch (error) {
      console.error("Signup error:", error);

      setIsRegistering(false);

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
      <div className="register-page">

        <div className="register-background-circle circle-one"></div>
        <div className="register-background-circle circle-two"></div>

        <div className="register-container">

          {/* Left Section */}

          <div className="register-intro">

            <div className="register-logo">
              🍊
            </div>

            <span className="register-small-title">
              FRESH • NATURAL • HEALTHY
            </span>

            <h1>
              Freshness starts
              <span> with you.</span>
            </h1>

            <p>
              Create your account and discover
              fresh, natural and healthy juices
              delivered straight to your door.
            </p>

            <div className="register-features">

              <div>
                <span>✓</span>
                100% Fresh Ingredients
              </div>

              <div>
                <span>✓</span>
                Freshly Prepared
              </div>

              <div>
                <span>✓</span>
                Fast Delivery
              </div>

            </div>

          </div>


          {/* Register Card */}

          <div className="register-card">

            <div className="register-card-header">

              <div className="register-card-icon">
                🍊
              </div>

              <div>
                <h2>Create Account</h2>

                <p>
                  Join Fresh Juice Store today
                </p>
              </div>

            </div>


            {errors.general && (
              <div className="register-general-error">
                {errors.general}
              </div>
            )}


            <form
              onSubmit={handleSubmit}
              className="register-form"
            >

              {/* Name */}

              <div className="register-field">

                <label htmlFor="name">
                  Full Name
                </label>

                <div className="register-input-box">

                  <span>👤</span>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={
                      errors.name
                        ? "input-error"
                        : ""
                    }
                    disabled={isRegistering}
                  />

                </div>

                {errors.name && (
                  <small>
                    {errors.name}
                  </small>
                )}

              </div>


              {/* Email */}

              <div className="register-field">

                <label htmlFor="email">
                  Email Address
                </label>

                <div className="register-input-box">

                  <span>✉️</span>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={
                      errors.email
                        ? "input-error"
                        : ""
                    }
                    disabled={isRegistering}
                  />

                </div>

                {errors.email && (
                  <small>
                    {errors.email}
                  </small>
                )}

              </div>


              {/* Phone */}

              <div className="register-field">

                <label htmlFor="phone">
                  Phone Number
                </label>

                <div className="register-input-box">

                  <span>📱</span>

                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10 digit number"
                    maxLength="10"
                    className={
                      errors.phone
                        ? "input-error"
                        : ""
                    }
                    disabled={isRegistering}
                  />

                </div>

                {errors.phone && (
                  <small>
                    {errors.phone}
                  </small>
                )}

              </div>


              {/* Password */}

              <div className="register-field">

                <label htmlFor="password">
                  Password
                </label>

                <div className="register-input-box">

                  <span>🔒</span>

                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create password"
                    className={
                      errors.password
                        ? "input-error"
                        : ""
                    }
                    disabled={isRegistering}
                  />

                </div>

                {errors.password && (
                  <small>
                    {errors.password}
                  </small>
                )}

              </div>


              {/* Confirm Password */}

              <div className="register-field">

                <label htmlFor="confirmPassword">
                  Confirm Password
                </label>

                <div className="register-input-box">

                  <span>🔐</span>

                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    className={
                      errors.confirmPassword
                        ? "input-error"
                        : ""
                    }
                    disabled={isRegistering}
                  />

                </div>

                {errors.confirmPassword && (
                  <small>
                    {errors.confirmPassword}
                  </small>
                )}

              </div>


              {/* Button */}

              <button
                type="submit"
                className="register-button"
                disabled={isRegistering}
              >

                {isRegistering ? (
                  <>
                    <span className="register-loader"></span>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <span>→</span>
                  </>
                )}

              </button>

            </form>


            <div className="register-divider">
              <span>OR</span>
            </div>


            <p className="register-login">
              Already have an account?

              <Link to="/login">
                Login here
              </Link>
            </p>

          </div>

        </div>

      </div>


      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </>
  );
};

export default Register;