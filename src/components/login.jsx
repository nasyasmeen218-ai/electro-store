import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { authContext } from './AuthContext'; 

const Login = () => {
    const { setUser } = useContext(authContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: '' 
    });
    const [isHovered, setIsHovered] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:8000/api/auth/login", formData, { 
                withCredentials: true 
            });
            
            setUser(response.data); 
            alert("Connected Successfully!");
            
            navigate("/"); 
            
        } catch (error) {
            console.error("Login Error:", error.response?.data);
            alert("Connection Failed: " + (error.response?.data?.detail || "Check your details"));
        }
    };

    return (
        <div style={containerStyle}>
            <form onSubmit={handleSubmit} style={formStyle}>
                <div style={{ textAlign: "center", marginBottom: "30px" }}>
                    <h2 style={{ color: "white", margin: "0 0 10px 0", fontSize: "28px" }}>Welcome Back</h2>
                    <p style={{ color: "#888", fontSize: "14px" }}>Log in to manage your products</p>
                </div>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div>
                        <label style={labelStyle}>Email Address</label>
                        <input 
                            required 
                            name="email" 
                            type="email" 
                            placeholder="name@example.com" 
                            onChange={handleChange} 
                            style={inputStyle} 
                        />
                    </div>
                    
                    <div>
                        <label style={labelStyle}>Password</label>
                        <input 
                            required 
                            name="password" 
                            type="password" 
                            placeholder="••••••••" 
                            onChange={handleChange} 
                            style={inputStyle} 
                        />
                    </div>
                </div>

                <button 
                    type="submit" 
                    style={{
                        ...buttonStyle,
                        backgroundColor: isHovered ? "#00ced1" : "#00d2ff",
                        transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                        boxShadow: isHovered ? "0 5px 15px rgba(0,210,255,0.4)" : "0 3px 10px rgba(0,0,0,0.2)"
                    }} 
                    onMouseEnter={() => setIsHovered(true)} 
                    onMouseLeave={() => setIsHovered(false)}
                >
                    Log In
                </button>

                <div style={{ textAlign: "center", marginTop: "20px" }}>
                    <span style={{ color: "#666", fontSize: "14px" }}>Don't have an account? </span>
                    <a href="/signup" style={{ color: "#00d2ff", textDecoration: "none", fontWeight: "600" }}>Sign Up</a>
                </div>
            </form>
        </div>
    );
};

const containerStyle = { 
    display: "flex", justifyContent: "center", alignItems: "center", 
    backgroundColor: "#0f0f0f", minHeight: "90vh", padding: "20px"
};

const formStyle = { 
    display: "flex", flexDirection: "column", width: "100%", maxWidth: "400px", 
    padding: "50px 40px", backgroundColor: "#1a1a1a", borderRadius: "24px",
    border: "1px solid #333", boxShadow: "0 25px 60px rgba(0,0,0,0.6)"
};

const labelStyle = {
    color: "#bbb", fontSize: "13px", marginBottom: "8px", display: "block", marginLeft: "5px"
};

const inputStyle = { 
    padding: "14px", borderRadius: "12px", border: "1px solid #333", 
    backgroundColor: "#0a0a0a", color: "white", fontSize: "15px", width: "100%",
    boxSizing: "border-box", outline: "none", transition: "all 0.3s ease"
};

const buttonStyle = {
    transition: "all 0.3s ease", marginTop: "20px", padding: "15px", 
    color: "#000", border: "none", borderRadius: "12px", fontWeight: "800", 
    cursor: "pointer", width: "100%", fontSize: "16px", textTransform: "uppercase", 
    letterSpacing: "1px"
};

export default Login;