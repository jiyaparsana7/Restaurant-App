import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setShowLogoutConfirm(false);
    navigate('/');
  };

  const navStyle = {
    backgroundColor: '#FAF1E6',
    padding: '15px 0',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
  };

  const navListStyle = {
    listStyle: 'none',
    display: 'flex',
    gap: '50px',
    padding: 0,
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center'
  };

  const linkStyle = {
    textDecoration: 'none',
    color: '#8B0000',
    fontSize: '18px',
    fontWeight: 'bold',
    fontFamily: "'Times New Roman', serif",
    transition: 'color 0.3s ease'
  };

  const activeLinkStyle = {
    ...linkStyle,
    color: '#dc7a03',
    textDecoration: 'underline'
  };

  const buttonStyle = {
    padding: '8px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
    transition: 'background-color 0.3s ease'
  };

  const loginButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#8B0000',
    color: '#fff'
  };

  const signupButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#dc7a03',
    color: '#fff'
  };

  const logoutButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#dc7a03',
    color: '#fff',
    marginLeft: '10px'
  };

  const userWelcomeStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    color: '#8B0000',
    fontWeight: 'bold',
    fontSize: '16px',
    fontFamily: "'Times New Roman', serif"
  };

  const modalOverlay = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  };

  const modalStyle = {
    backgroundColor: '#FAF1E6',
    padding: '30px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
    maxWidth: '400px'
  };

  const modalButtonContainer = {
    display: 'flex',
    gap: '15px',
    marginTop: '20px',
    justifyContent: 'center'
  };

  const modalButton = {
    padding: '10px 25px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px'
  };

  return (
    <>
      <header style={navStyle}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: '30px' }}>
          <ul style={navListStyle}>
            <li>
              <Link 
                to="/homepage" 
                style={isActive('/homepage') || isActive('/') ? activeLinkStyle : linkStyle}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/order" 
                style={isActive('/order') ? activeLinkStyle : linkStyle}
              >
                Order
              </Link>
            </li>
            <li>
              <Link 
                to="/feedback" 
                style={isActive('/feedback') ? activeLinkStyle : linkStyle}
              >
                Feedback
              </Link>
            </li>
            <li>
              <Link 
                to="/donate" 
                style={isActive('/donate') ? activeLinkStyle : linkStyle}
              >
                Donate
              </Link>
            </li>
          </ul>

          {!isAuthenticated ? (
            // Show Login and Sign Up buttons when not logged in
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to="/login" style={{ textDecoration: 'none' }}>
                <button style={loginButtonStyle}>
                  Login
                </button>
              </Link>
              <Link to="/signup" style={{ textDecoration: 'none' }}>
                <button style={signupButtonStyle}>
                  Sign Up
                </button>
              </Link>
            </div>
          ) : (
            // Show welcome message and logout button when logged in
            <div style={userWelcomeStyle}>
              <span>Welcome, {user?.fullName || user?.email || 'User'}! 👋</span>
              <button 
                style={logoutButtonStyle}
                onClick={() => setShowLogoutConfirm(true)}
              >
                Logout
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div style={modalOverlay} onClick={() => setShowLogoutConfirm(false)}>
          <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: '#8B0000', marginBottom: '15px' }}>Confirm Logout</h2>
            <p style={{ marginBottom: '20px', color: '#333' }}>Are you sure you want to logout?</p>
            <div style={modalButtonContainer}>
              <button
                style={{...modalButton, backgroundColor: '#8B0000', color: '#fff'}}
                onClick={handleLogout}
              >
                Yes, Logout
              </button>
              <button
                style={{...modalButton, backgroundColor: '#ccc', color: '#333'}}
                onClick={() => setShowLogoutConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;