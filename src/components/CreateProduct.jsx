import React, { useEffect, useState } from 'react'
import axios from "axios"
import { useAuth } from "./AuthContext"; 
import { useNavigate } from "react-router-dom";

const CreateProduct = (props) => {
    const { user } = useAuth(); 
    const navigate = useNavigate();

    const product = props.product || {};
    const isEditMode = !!product.id; 

    const [name, setName] = useState(product.name || "");
    const [price, setPrice] = useState(product.price || "");
    const [description, setDescription] = useState(product.description || "");
    const [categoryId, setCategoryId] = useState(product.category || ""); 
    const [quantity, setQuantity] = useState(product.quantity || "");
    const [image, setImage] = useState(product.image || "");
    const [categories, setCategories] = useState([]);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        async function getCategories() {
            try {
                const result = await axios.get("http://localhost:8000/api/categories", { 
                    withCredentials: true 
                });
                setCategories(result.data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        }
        getCategories();
    }, []);

    if (user?.role !== 'admin') {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', color: 'white' }}>
                <div style={{ textAlign: 'center', padding: '50px', background: '#1a1a1a', borderRadius: '24px', border: '1px solid #ff4444' }}>
                    <h2 style={{ color: '#ff4444' }}>Access Denied</h2>
                    <p style={{ color: '#aaa', margin: '20px 0' }}>This area is reserved for administrators only.</p>
                    <button onClick={() => navigate('/')} style={{ ...buttonStyle, backgroundColor: "#00d2ff", padding: "10px 20px" }}>Go Back Home</button>
                </div>
            </div>
        );
    }

    const handleFileChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        const filesFormData = new FormData();
        filesFormData.append("image_file", file);
        try {
            const result = await axios.post("http://localhost:8000/api/products/upload-image", filesFormData, {
                withCredentials: true
            });
            setImage(result.data); 
        } catch (error) {
            console.error("Image upload failed:", error);
            alert("Failed to upload image.");
        }
    };

    const sendData = async (event) => {
        event.preventDefault();
        if (!categoryId) {
            alert("Please select a category!");
            return;
        }
        const productToSend = {
            name,
            price: Number(price),
            description,
            category: String(categoryId), 
            quantity: Number(quantity),
            image };
        try {
            if (isEditMode) {
                await axios.put(`http://localhost:8000/api/products/${product.id}`, productToSend, {
                    withCredentials: true
                });
                props.onEditedSuccess(); 
            } else {
                await axios.post("http://localhost:8000/api/products", productToSend, {
                    withCredentials: true
                });
                alert("Product created!");
                window.location.reload();}
        } catch (error) {
            console.error("Save error:", error.response?.data);
            alert("Error: Only admins can perform this action.");
        }
    };

    const dynamicFormStyle = {
        ...formStyle,
        maxWidth: isEditMode ? "360px" : "700px", 
        padding: isEditMode ? "15px" : "40px",     
    };

    const dynamicScrollStyle = {
        ...scrollableContent,
        maxHeight: isEditMode ? "55vh" : "none", 
        overflowY: isEditMode ? "auto" : "visible"
    };

    return (
        <div style={containerStyle}>
            <form onSubmit={sendData} style={dynamicFormStyle}>
                <h2 style={{ color: "#00d2ff", textAlign: "center", fontSize: isEditMode ? "18px" : "32px", marginBottom: "25px" }}>
                    {isEditMode ? "Edit Product Details" : "Create New Product"}
                </h2>
                
                <div style={dynamicScrollStyle}>
                    <div style={inputGroup}>
                        <label style={labelStyle}>Product Name</label>
                        <input required value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
                    </div>

                    <div style={{ display: "flex", gap: "20px" }}>
                        <div style={{ flex: 1, ...inputGroup }}>
                            <label style={labelStyle}>Price (₪)</label>
                            <input required type="number" value={price} onChange={(e) => setPrice(e.target.value)} style={inputStyle} />
                        </div>
                        <div style={{ flex: 1, ...inputGroup }}>
                            <label style={labelStyle}>Stock Quantity</label>
                            <input required type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} style={inputStyle} />
                        </div>
                    </div>

                    <div style={inputGroup}>
                        <label style={labelStyle}>Category</label>
                        <select required value={categoryId} style={inputStyle} onChange={(e) => setCategoryId(e.target.value)}>
                            <option value="">-- Select a Category --</option>
                            {categories.map(c => (
                                <option key={c.id} value={c.id}>{c.name.trim()}</option>
                            ))}
                        </select>
                    </div>

                    <div style={inputGroup}>
                        <label style={labelStyle}>Description</label>
                        <textarea required value={description} onChange={(e) => setDescription(e.target.value)} 
                                  style={{...inputStyle, height: isEditMode ? "50px" : "120px", resize: "vertical"}} />
                    </div>

                    <div style={inputGroup}>
                        <label style={labelStyle}>Product Image</label>
                        <input type="file" onChange={handleFileChange} style={{...inputStyle, padding: "10px"}} />
                    </div>

                    {image && (
                        <div style={{ textAlign: 'center', marginTop: "15px" }}>
                            <img src={image} alt="preview" style={{ height: isEditMode ? "50px" : "120px", borderRadius: "8px", border: "1px solid #444" }} />
                        </div>
                    )}
                </div>

                <button 
                    type="submit" 
                    style={{...buttonStyle, height: isEditMode ? "45px" : "60px", fontSize: isEditMode ? "15px" : "18px", backgroundColor: isHovered ? "#00ced1" : "#00d2ff"}} 
                    onMouseEnter={() => setIsHovered(true)} 
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {isEditMode ? "Update Product" : "Publish Product"}
                </button>
            </form>
        </div>
    )
}

const containerStyle = { display: "flex", justifyContent: "center", width: "100%", padding: "40px 20px" };
const formStyle = { display: "flex", flexDirection: "column", width: "100%", backgroundColor: "#1a1a1a", borderRadius: "24px", border: "1px solid #333", boxShadow: "0 10px 30px rgba(0,0,0,0.5)", transition: "all 0.4s ease" };
const scrollableContent = { display: "flex", flexDirection: "column", gap: "20px", marginBottom: "25px" };
const inputGroup = { display: "flex", flexDirection: "column", gap: "10px" };
const labelStyle = { color: "#aaa", fontSize: "14px", fontWeight: "600", marginLeft: "5px" };
const inputStyle = { padding: "14px", borderRadius: "12px", border: "1px solid #333", backgroundColor: "#0a0a0a", color: "white", fontSize: "16px", width: "100%", boxSizing: "border-box" };
const buttonStyle = { marginTop: "10px", color: "#000", border: "none", borderRadius: "14px", fontWeight: "900", cursor: "pointer", transition: "0.3s", textTransform: "uppercase", letterSpacing: "1px" };

export default CreateProduct;