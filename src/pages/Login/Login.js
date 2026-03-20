import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Login.css';
import { Loginapi } from "../../Api/loginapi.js";
import { toast, ToastContainer } from 'react-toastify';

const Login = () => {

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error while typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    // Validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }




    // console.log(formData)

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }


    try {
      const response = await Loginapi(formData);
      console.log("Login response:", response);

      if (response.status === "success") {
        const token = response.token;
        const name = response.name

        login(token, name);              // ✅ Context handles localStorage
        navigate('/products');     // ✅ Redirect after login
      } else {
        setErrors({ general: "Invalid email or password" });
        toast.error(response.message)
      }

    } catch (error) {
      console.error("Login error:", error);
      setErrors({ general: "Something went wrong. Please try again." });
    }
  };

  return (
    <>
    <div className="login">
      <div className="login-container">
        <div className="login-card">
          <h1 className="login-title">Login</h1>
          <p className="login-subtitle">
            Welcome back! Please login to your account.
          </p>

          {errors.general && (
            <p className="error-message">{errors.general}</p>
          )}

          <form onSubmit={handleSubmit} className="login-form">

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && (
                <span className="error-message">{errors.password}</span>
              )}
            </div>

            <button type="submit" className="login-button">
              Login
            </button>

          </form>

          <p className="register-link">
            Don't have an account? <Link to="/register">Register here</Link>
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
       
      toastClassName="custom-toast"
      />
    </>
  );
};

export default Login;