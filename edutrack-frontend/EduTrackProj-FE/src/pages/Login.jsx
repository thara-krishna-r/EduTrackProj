import React, { useState } from 'react';
import '../styles/Login.css';
import ApiService from '../services/ApiService';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();
  const { setUserRole } = useUser(); // context

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await ApiService.login(formData);
      console.log(response.data);
      const {
  id,
  role,
  profileComplete,
  email,
  profilePictureUrl
} = response.data;

      // ✅ Store in context & localStorage
      setUserRole(role);
      localStorage.setItem('role', role);
      localStorage.setItem('email', email);
      localStorage.setItem('userId', id);
      localStorage.setItem(
  "profilePicture",
  profilePictureUrl || ""
);

      // Save extra IDs by role
      if (role === 'STUDENT') {
        localStorage.setItem('studentId', id);
      }
      if (role === 'ADMIN') {
        localStorage.setItem('adminId', id);
      }
      if (role === 'PROJECT_IN_CHARGE' || role === 'INTERNAL_GUIDE' || role === 'HOD') {
        localStorage.setItem('facultyId', id);
      }

      // ✅ Redirect logic
      if (!profileComplete) {
        navigate('/completeProfile');
      } else {
        switch (role) {
          case 'STUDENT':
            navigate('/studentDashboard');
            break;
          case 'ADMIN':
            navigate('/adminDashboard');
            break;
          case 'HOD':
            navigate('/hodDashboard');
            break;
          case 'PROJECT_IN_CHARGE':
            navigate('/project-in-chargeDashboard');
            break;
          case 'INTERNAL_GUIDE':
            navigate('/internalGuideDashboard'); // ✅ fixed case
            break;
          default:
            navigate('/');
        }
      }
    } catch (error) {
      console.error('Login failed', error);
      alert('Invalid credentials. Please try again.');
    }
  }

  return (
    <div className='login-container'>
      <h1>Login Here..</h1>
      <form onSubmit={handleSubmit}>
        <label>Username :</label>
        <br /><br />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="Enter your email"
        />
        <br /><br />

        <label>Password :</label>
        <br /><br />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          placeholder="Enter your password"
        />
        <br /><br />

        <button type="submit" className='button'>Login</button>

        <div style={{ marginBottom: "15px" }}>
  <a href="/reset-password">
    Forgot Password?
  </a>
</div>
        
        <div>
          <p style={{ fontSize: '20px' }}>
            Don't have an account? <a href="/register">Register</a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
