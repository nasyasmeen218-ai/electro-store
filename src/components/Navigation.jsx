import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext'; 
import axios from 'axios';

const Navigation = () => {
  const { user, setUser } = useAuth(); 
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:8000/api/auth/logout", {}, { withCredentials: true });
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed", error);
      setUser(null);
      navigate("/login");
    }
  };

  return (
      <div style={navStyle}>
      <div style={logoStyle}>
        <span style={{ marginRight: "1px", fontSize: "30px" ,filter: "drop-shadow(0 0 8px #00d2ff) drop-shadow(0 0 2px #00d2ff)"}}>🔌</span>
        ELECTRO <span style={{ color: "white" }}>STORE</span>
      </div>
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/" style={buttonStyle}>All products</Link>
        
        {user?.role === "admin" && (
          <Link to="/create" style={buttonStyle}>Create product</Link>
        )}
        
        {user ? (
          <>
            <span style={{ color: "#00d2ff", fontWeight: "600" }}>
                Hello, {user?.username || user?.first_name}
            </span>
            <button onClick={handleLogout} style={logoutButtonStyle}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/signup" style={buttonStyle}>Sign up</Link>
            <Link to="/login" style={{...buttonStyle, backgroundColor: "#00d2ff", color: "black"}}>Log in</Link>
          </>
        )}
      </div>
    </div>
  );
};

const navStyle = { 
    display: "flex", padding: "15px 50px", justifyContent: "space-between", 
    alignItems: "center", backgroundColor: "#0a0a0a", borderBottom: "2px solid #222", 
    position: "sticky", top: 0, zIndex: 1000 
};

const logoStyle = { fontSize: "20px", fontWeight: "900", color: "#00d2ff", letterSpacing: "1px" };

const buttonStyle = { 
    textDecoration: "none", color: "white", padding: "8px 18px", 
    borderRadius: "6px", fontWeight: "600", fontSize: "14px", transition: "0.3s"
};

const logoutButtonStyle = {
    ...buttonStyle,
    backgroundColor: "transparent",
    border: "1px solid #ff4444",
    color: "#ff4444",
    cursor: "pointer"
};

export default Navigation;