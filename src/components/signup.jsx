import React, { useState } from 'react';
import axios from 'axios';

const Signup = () => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        address: '',
        phone: '',
        gender: ''
    });

    const [isHovered, setIsHovered] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const isValid = validate(e); 
        if (!isValid) return;

        try {
            await axios.post("http://localhost:8000/api/auth/signup", formData, {
                withCredentials: true
            });
            alert("Registration Successful");
        } catch (error) {
            alert("Registration Failed");
            console.error(error);
        }
    };

    const validate = (event) => {
        let isFormValid = true;
        const form = event.target;

        if (formData.first_name === "") {
            form.first_name.setCustomValidity("First name is required");
            isFormValid = false;
        } else {
            form.first_name.setCustomValidity("");
        }

        form.reportValidity(); 
        return isFormValid;
    };

    return (
        <div style={containerStyle}>
            <form onSubmit={handleSubmit} style={formStyle}>
                <div style={{ textAlign: "center", marginBottom: "20px" }}>
                    <h2 style={{ color: "white", margin: "0 0 10px 0", fontSize: "28px" }}>Create Account</h2>
                    <p style={{ color: "#888", fontSize: "14px" }}>Join our electric goods community</p>
                </div>
                
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                    <input required name="first_name" placeholder="First Name" onChange={handleChange} style={inputStyle} />
                    <input required name="last_name" placeholder="Last Name" onChange={handleChange} style={inputStyle} />
                </div>
                
                <input required name="email" type="email" placeholder="Email Address" onChange={handleChange} style={inputStyle} />
                <input required name="password" type="password" placeholder="Password" onChange={handleChange} style={inputStyle} />                
                <input name="address" placeholder="Shipping Address" onChange={handleChange} style={inputStyle} />
                <input name="phone" placeholder="Phone Number" onChange={handleChange} style={inputStyle} />
                
                <select name="gender" onChange={handleChange} style={inputStyle}>
                    <option value="" style={{backgroundColor: "#1a1a1a"}}>Select Gender</option>
                    <option value="male" style={{backgroundColor: "#1a1a1a"}}>Male</option>
                    <option value="female" style={{backgroundColor: "#1a1a1a"}}>Female</option>
                </select>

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
                    Sign Up Now
                </button>

                <p style={{ textAlign: "center", color: "#666", fontSize: "13px", marginTop: "10px" }}>
                    Already have an account? <a href="/login" style={{ color: "#00d2ff", textDecoration: "none" }}>Log in</a>
                </p>
            </form>
        </div>
    );
};

// Styles
const containerStyle = { 
    display: "flex", 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#0f0f0f", 
    minHeight: "100vh",
    padding: "20px"
};

const formStyle = { 
    display: "flex", 
    flexDirection: "column", 
    gap: "15px", 
    width: "100%", 
    maxWidth: "450px", 
    padding: "40px", 
    backgroundColor: "#1a1a1a", 
    borderRadius: "24px",
    border: "1px solid #333",
    boxShadow: "0 20px 50px rgba(0,0,0,0.5)"
};

const inputStyle = { 
    padding: "14px", 
    borderRadius: "10px", 
    border: "1px solid #333", 
    backgroundColor: "#0a0a0a", 
    color: "white",
    fontSize: "15px",
    outline: "none",
    transition: "border-color 0.3s ease"
};

const buttonStyle = {
    transition: "all 0.3s ease",
    marginTop: "15px",
    padding: "15px",
    color: "#000",
    border: "none",
    borderRadius: "10px",
    fontWeight: "800",
    cursor: "pointer",
    width: "100%",
    fontSize: "16px",
    textTransform: "uppercase",
    letterSpacing: "1px"
};

export default Signup;