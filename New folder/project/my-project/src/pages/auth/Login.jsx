import React, { useState } from 'react';
import './Login.css';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom'; 
import axios from 'axios'; // استيراد مكتبة الربط

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate(); // للتوجيه بعد نجاح الدخول

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); 

    // 1. التحقق من المدخلات في الفرونت (Validation)
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // ملاحظة: لو الباك إند بتاعك بيقبل باسورد أكتر من أرقام فقط أو طول مختلف،
    // لازم تعدلي الشروط دي عشان متعملش بلوك لليوزر قبل ما يوصل للباك.
    if (!/^[0-9]+$/.test(password)) {
      setError("Password must contain numbers only!");
      return;
    }

    if (password.length !== 9) {
      setError("Password must be exactly 9 digits");
      return;
    }

    try {
      // 2. إرسال طلب تسجيل الدخول للباك إند
      const response = await axios.post("https://localhost:7001/api/Account/login", {
        email: email,
        password: password
      });

      // 3. النجاح: استقبال التوكن وحفظه
      if (response.data.token) {
        // بنخزن التوكن في الـ Local Storage عشان نستخدمه في ريكويستس الـ AI لاحقاً
        localStorage.setItem("userToken", response.data.token);
        
        alert("Login Successful!");
        
        // توجيه اليوزر لصفحة رفع صور النباتات (تأكدي من المسار الصحيح عندك)
        navigate("/dashboard"); 
      }

    } catch (err) {
      // 4. معالجة أخطاء السيرفر (بيانات غلط أو سيرفر واقع)
      console.error("Login Error:", err.response?.data);
      setError(err.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div className="main-container">
      <div className="glass-card">
        <div className="logo-section">
          <div className="icon-badge">
            <Lock size={30} color="#006400" />
          </div>
          <h1>Login to Your Account</h1>
        </div>

        <form onSubmit={handleLogin}>
          <div className="input-box">
            <label>Email Address</label>
            <div className="field">
              <Mail className="side-icon" size={18} />
              <input 
                type="text" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-box">
            <div className="label-row">
              <label>Password</label>
              <span className="forgot" onClick={() => alert("Redirecting to reset page...")}>
                Forgot password?
              </span>
            </div>
            <div className="field">
              <Lock className="side-icon" size={18} />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter 9 digits" 
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
                required
              />
              <div className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </div>
            </div>
          </div>

          {error && <p className="error-msg" style={{color: 'red', fontSize: '0.8rem', marginTop: '5px'}}>{error}</p>}

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="footer-text">
          Don't have an account? <Link to="/register">Create an account</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;