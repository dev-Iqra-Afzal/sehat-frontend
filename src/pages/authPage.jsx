import React, { useState, useEffect, useCallback } from 'react';
import './authPage.css';
import { loginUser, registerUser, fetchResource } from '../services/auth';
import { fetchHospitalsByName } from '../services/hospitals';
import { fetchNotifications } from '../services/notifications';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext.jsx';

const AuthPage = () => {
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('user');
  const [verificationSent, setVerificationSent] = useState(false);
  const [enteredVerificationCode, setEnteredVerificationCode] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [hospitalSuggestions, setHospitalSuggestions] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState(null);

  const navigate = useNavigate();
  const { user, setUser, setNotifications } = useUser();

  useEffect(() => {
    if (!location) {
      getLocationFromBrowser();
    }
  }, []);

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setRole('user');
    setVerificationSent(false);
    setError('');
    setFormData({
      name: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
    setHospitalSuggestions([]);
    setSelectedHospital(null);
    setEnteredVerificationCode('');
    setGeneratedCode('');
  };

  const getLocationFromBrowser = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
        )
          .then((res) => res.json())
          .then((data) => {
            const rawCity =
              data.address.neighbourhood ||
              data.address.road ||
              data.address.suburb ||
              data.address.village;

            const state = data.address?.state || 'Punjab';
            const country = data.address?.country || 'Pakistan';

            const fullCity = rawCity
              ? `${rawCity} in ${state} ${country}`
              : null;

            if (fullCity) {
              setLocation(fullCity);
              setError('');
            } else {
              setError('Unable to determine city from your location.');
            }
          })
          .catch(() => {
            setError('Failed to retrieve location details.');
          });
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError('Location permission denied. Please allow it in your browser.');
            break;
          case error.POSITION_UNAVAILABLE:
            setError('Location position unavailable. Check device/network.');
            break;
          case error.TIMEOUT:
            setError('Location request timed out.');
            break;
          default:
            setError('Unknown geolocation error.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const handleChange = useCallback(
    (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    },
    [formData]
  );

  const handleHospitalInputChange = async (e) => {
    const inputValue = e.target.value;
    setFormData({ ...formData, name: inputValue });
    setSelectedHospital(null);

    if (inputValue.length > 2 && location) {
      try {
        const hospitals = await fetchHospitalsByName(`${inputValue} in ${location}`);
        setHospitalSuggestions(hospitals.sources || []);
      } catch (error) {
        setHospitalSuggestions([]);
      }
    } else {
      setHospitalSuggestions([]);
    }
  };

  const handleHospitalSelect = (hospital) => {
    setSelectedHospital(hospital);
    setFormData({ ...formData, name: hospital.name });
    setHospitalSuggestions([]);
  };

  const sendVerificationCode = async () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setVerificationSent(true);

    try {
      const response = await fetch('http://127.0.0.1:8001/send-verification-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to_email: formData.email.trim(),
          code: code,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to send email');
      }

      alert('Verification code sent to your email.');
    } catch (err) {
      alert(`Error sending verification code: ${err.message}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, username, password, confirmPassword } = formData;

    if (!isLogin) {
      if (!name || !email || !username || !password || !confirmPassword) {
        setError('Please fill all required fields.');
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      if (role === 'hospital_professional') {
        if (!selectedHospital) {
          setError('Please select a hospital from the suggestions.');
          return;
        }

        const hospitalEmail = selectedHospital?.email?.trim().toLowerCase();
        if (!hospitalEmail || hospitalEmail !== email.trim().toLowerCase()) {
          setError('Email does not match hospital records.');
          return;
        }

        if (!verificationSent) {
          sendVerificationCode();
          return;
        }

        if (enteredVerificationCode !== generatedCode) {
          setError('Invalid verification code.');
          return;
        }
      }
    }

    try {
      setLoading(true);
      setError('');

      if (isLogin) {
        // Login
        const result = await loginUser(username.trim(), password);
        setUser(result.user);

        // Save token if needed
        if (result.access_token) {
          localStorage.setItem("access_token", result.access_token);
        }

        // Fetch notifications
        const userId = result.user.id || result.user.username;
        const notifs = await fetchNotifications(userId);
        setNotifications(notifs);

        navigate('/');
      } else {
        // Register
        const result = await registerUser(
          name.trim(),
          username.trim(),
          email.trim(),
          password,
          role
        );
        alert('Account created! You can now login.');
        toggleForm();
      }
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8001/logout", {
        method: "POST",
        credentials: "include",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`,
          "Content-Type": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      localStorage.removeItem("access_token");
      setUser(null);
      setNotifications([]);
      alert("Logged out successfully");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Error logging out");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {user ? (
          <>
            <h2 className="auth-title">Hello, {user.username} 👋</h2>
            <button onClick={handleLogout} className="auth-button logout-button">
              Logout
            </button>
          </>
        ) : (
          <>
            <h2 className="auth-title">{isLogin ? 'Welcome Back 👋' : 'Join Sehat 📝'}</h2>

            <div className="auth-toggle">
              <button
                className={`toggle-button ${isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(true)}
              >
                Login
              </button>
              <button
                className={`toggle-button ${!isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </button>
            </div>

            {!isLogin && (
              <fieldset className="role-selector">
                <legend>Select your role</legend>
                <label>
                  <input
                    type="radio"
                    name="role"
                    value="user"
                    checked={role === 'user'}
                    onChange={() => setRole('user')}
                  />
                  Regular User
                </label>
                <label>
                  <input
                    type="radio"
                    name="role"
                    value="hospital_professional"
                    checked={role === 'hospital_professional'}
                    onChange={() => setRole('hospital_professional')}
                  />
                  Hospital Professional
                </label>
              </fieldset>
            )}

            {error && <div className="auth-error">{error}</div>}

            <form className="auth-form" onSubmit={handleSubmit}>
              {!isLogin &&
                (role === 'hospital_professional' ? (
                  <div className="hospital-input-container">
                    <input
                      type="text"
                      name="name"
                      placeholder="Hospital Name"
                      value={formData.name}
                      onChange={handleHospitalInputChange}
                      className="auth-input"
                      autoComplete="off"
                      aria-label="Hospital Name"
                    />
                    {hospitalSuggestions.length > 0 && (
                      <ul className="suggestions-list">
                        {hospitalSuggestions.map((hospital, index) => (
                          <li
                            key={hospital.name + index}
                            onClick={() => handleHospitalSelect(hospital)}
                            className="suggestion-item"
                          >
                            {hospital.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="auth-input"
                    autoComplete="name"
                  />
                ))}

              {!isLogin && (
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="auth-input"
                  autoComplete="email"
                />
              )}

              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className="auth-input"
                autoComplete="username"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="auth-input"
                autoComplete={isLogin ? 'current-password' : 'new-password'}
              />

              {!isLogin && (
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="auth-input"
                  autoComplete="new-password"
                />
              )}

              {!isLogin && role === 'hospital_professional' && verificationSent && (
                <input
                  type="text"
                  placeholder="Enter Verification Code"
                  value={enteredVerificationCode}
                  onChange={(e) => setEnteredVerificationCode(e.target.value)}
                  className="auth-input"
                  autoComplete="off"
                />
              )}

              <button type="submit" className="auth-button" disabled={loading}>
                {loading ? 'Please wait...' : isLogin ? 'Login' : 'Sign Up'}
              </button>
            </form>

            {!isLogin && role === 'hospital_professional' && !verificationSent && (
              <button onClick={sendVerificationCode} className="auth-button verify-button">
                Send Verification Code
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
