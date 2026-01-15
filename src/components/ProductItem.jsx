import axios from "axios";
import { useContext } from "react"; 
import { authContext } from "./AuthContext"; 

const ProductItem = (props) => {
  const product = props.product || {};
  const { user } = useContext(authContext); 

  const deleteProduct = async () => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await axios.delete(`http://localhost:8000/api/products/${product.id}`, {
            withCredentials: true 
        });
        props.onDelete(); 
      } catch (error) {
        console.error("Error deleting product", error);
        alert("Action failed: Only admins can delete products.");
      }
    }
  };

  return (
    <div style={cardStyle}>
      <div style={imageContainer}>
        {product.image ? (
          <img src={product.image} alt={product.name} style={imageStyle} />
        ) : (
          <div style={placeholderStyle}>No Image Available</div>
        )}
      </div>
      <div style={infoStyle}>
        <h3 style={nameStyle}>{product.name}</h3>
        <p style={descStyle}>{product.description}</p>
        <div style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#00d2ff", marginBottom: "15px" }}>
            ₪{product.price}
        </div>
      </div>

      {user?.role === "admin" && (
        <div style={{ padding: "0 15px 20px 15px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <button onClick={() => props.onEdit(product)} style={editButtonStyle}>Edit Details</button>
          <button onClick={deleteProduct} style={deleteStyle}>Delete</button>
        </div>
      )}
    </div>
  );
};

const cardStyle = {
  width: "300px", backgroundColor: "#1a1a1a", borderRadius: "20px",height: "550px",
  overflow: "hidden", border: "1px solid #333", boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
  display: "flex", flexDirection: "column", transition: "transform 0.3s ease", color: "white", justifyContent: "space-between",
};

const imageContainer = {
  width: "100%", height: "200px", backgroundColor: "white",
  display: "flex", alignItems: "center", justifyContent: "center", padding: "10px",boxSizing: "border-box", overflow: "hidden"
};

const imageStyle = { maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block", margin: "0 auto"};

const editButtonStyle = {
    backgroundColor: "transparent", color: "#4CAF50", border: "1px solid #4CAF50",
    padding: "10px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", transition: "0.3s"
};

const deleteStyle = {
    backgroundColor: "transparent", color: "#ff4444", border: "1px solid #ff4444",
    padding: "10px", borderRadius: "8px", cursor: "pointer", transition: "0.3s"
};

const infoStyle = { padding: "20px", textAlign: "center" };
const nameStyle = { fontSize: "1.2rem", margin: "0 0 10px 0", color: "white", fontWeight: "600" };
const descStyle = { fontSize: "0.85rem", color: "#888", height: "40px", overflow: "hidden", marginBottom: "10px" };
const placeholderStyle = { color: "#ccc", fontStyle: "italic" };

export default ProductItem;