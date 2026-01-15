import { useEffect, useState } from "react";
import axios from "axios";
import ProductItem from "./ProductItem";
import CreateProduct from "./CreateProduct"; 
import { Modal, Box, Pagination } from "@mui/material";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

const modalStyle = {
    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
    width: 450, bgcolor: '#181818', boxShadow: "0 0 20px rgba(0,210,255,0.2)",
    p: 4, borderRadius: '16px', outline: 'none', border: "1px solid #333"
};

const Products = () => {
    const { user } = useAuth(); 
    const navigate = useNavigate();
    
    const [allProducts, setAllProducts] = useState([]); 
    const [filteredProducts, setFilteredProducts] = useState([]); 
    const [categories, setCategories] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState(null); 
    const [editedProduct, setEditedProduct] = useState(null); 
    const [refetchData, setRefetchData] = useState(false);
    const [page, setPage] = useState(1);

    useEffect(() => {
        axios.get("http://localhost:8000/api/categories/")
            .then(res => setCategories(res.data))
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        const getProducts = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/api/products/?page=${page}`, {
                    withCredentials: true 
                });
                setAllProducts(response.data);
                
                if (selectedCategoryId === null) {
                    setFilteredProducts(response.data);
                } else {
                    const filtered = response.data.filter(p => String(p.category).trim() === String(selectedCategoryId).trim());
                    setFilteredProducts(filtered);
                }
            } catch (e) {
                console.error("Fetch error:", e);
            }
        };
        if (user) getProducts();
    }, [refetchData, page, selectedCategoryId, user]);

    if (!user) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: "#0f0f0f" }}>
                <div style={{ textAlign: 'center', padding: '50px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <h1 style={{ color: '#00d2ff', marginBottom: '20px' }}>Exclusive Store</h1>
                    <p style={{ color: '#bbb', marginBottom: '30px' }}>Please Log in to view our products.</p>
                    <button onClick={() => navigate('/login')} style={{ padding: '12px 35px', backgroundColor: '#00d2ff', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold' }}>
                        Login Now
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ padding: "40px 20px", backgroundColor: "#0f0f0f", minHeight: "100vh", color: "white" }}>
            <h1 style={{ textAlign: "center", marginBottom: "40px", color: "#00d2ff" }}>Electric Goods Store</h1>
            
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "50px", flexWrap: "wrap", gap: "10px" }}>
                <button style={btnStyle(selectedCategoryId === null)} onClick={() => setSelectedCategoryId(null)}>All Products</button>
                {categories.map(cat => (
                    <button key={cat.id} style={btnStyle(selectedCategoryId === cat.id)} onClick={() => setSelectedCategoryId(cat.id)}>
                        {cat.name.trim()}
                    </button>
                ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "30px", justifyContent: "center" }}>
                {filteredProducts.map(p => (
                    <ProductItem key={p.id} product={p} onDelete={() => setRefetchData(!refetchData)} onEdit={setEditedProduct}/>
                ))}
            </div>

            <Modal open={editedProduct !== null} onClose={() => setEditedProduct(null)}>
                <Box sx={modalStyle}>
                    <CreateProduct product={editedProduct} onEditedSuccess={() => {setEditedProduct(null); setRefetchData(!refetchData);}} />
                </Box>
            </Modal>

            <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
                <Pagination count={10} page={page} onChange={(e, v) => setPage(v)} sx={{ '& .MuiPaginationItem-root': { color: 'white' } }} />
            </div>
        </div>
    );
};

const btnStyle = (sel) => ({
    padding: "10px 20px", borderRadius: "25px", cursor: "pointer", border: "1px solid #333",
    backgroundColor: sel ? "#00d2ff" : "transparent", color: sel ? "black" : "#bbb", outline: "none"
});

export default Products;