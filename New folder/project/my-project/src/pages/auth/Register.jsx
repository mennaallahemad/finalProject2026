import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import './Register.css';  

const Register = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    if (data.password !== data.confirm) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await axios.post("https://localhost:7001/api/Account/register", {
        FullName: data.name,
        Email: data.email,
        Password: data.password
      });

      alert("Success! Your account has been created.");
      reset();
      navigate("/login");
    } catch (error) {
      console.error("Registration Error:", error.response?.data);
      // عرض أول خطأ قادم من الباك إند
      const msg = error.response?.data?.message || "Registration failed.";
      alert(msg);
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <div className="register-header">
           <h1 className="register-title">Create your account</h1>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}
          <div className="input-group">
            <label>Full Name</label>
            <input 
              {...register("name", { 
                required: "Name is required",
                pattern: {
                  value: /^[A-Za-z\s]+$/, // حروف إنجليزية ومسافات فقط
                  message: "Name must contain letters only"
                }
              })} 
              type="text" 
              placeholder="Enter your full name" 
            />
            {errors.name && <span className="error-text">{errors.name.message}</span>}
          </div>

          {/* Email */}
          <div className="input-group">
            <label>Email</label>
            <input 
              {...register("email", { 
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format"
                }
              })} 
              type="email" 
              placeholder="Enter your email" 
            />
            {errors.email && <span className="error-text">{errors.email.message}</span>}
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Password</label>
            <input 
              {...register("password", { 
                required: "Password is required",
                minLength: { value: 9, message: "Password must be 9 digits" },
                maxLength: { value: 9, message: "Password must be 9 digits" },
                pattern: { value: /^[0-9]+$/, message: "Numbers only" }
              })} 
              type="password" 
              placeholder="Enter 9 digits" 
            />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </div>

          {/* Confirm Password */}
          <div className="input-group">
            <label>Confirm Password</label>
            <input 
              {...register("confirm", { required: "Please confirm your password" })} 
              type="password" 
              placeholder="Confirm your password" 
            />
            {errors.confirm && <span className="error-text">{errors.confirm.message}</span>}
          </div>

          <button type="submit" className="submit-btn">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Register;