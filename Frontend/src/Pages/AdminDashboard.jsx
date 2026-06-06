import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  /* ======================
      STATE MANAGEMENT
  ====================== */
  const [time, setTime] = useState(new Date());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [revenue, setRevenue] = useState(0); // Added Revenue State
  
  // Category Form State
  const [category, setCategory] = useState("");
  const [categoryImage, setCategoryImage] = useState(null);

  // Add Product Form State
  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
  });
  const [productImage, setProductImage] = useState(null);
  
  // Edit Product Form State
  const [editingProduct, setEditingProduct] = useState(null);

  /* ======================
      LOGGED USER
  ====================== */
  const user = JSON.parse(localStorage.getItem("adminUser"));

  /* ======================
      EFFECTS (CLOCK & FETCH)
  ====================== */
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetchUsers();
    fetchCategories();
    fetchProducts();
    fetchRevenue(); // Fetch revenue on mount
  }, []);

  /* ======================
      API CALLS (FETCH)
  ====================== */
  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const fetchRevenue = async () => {
    try {
      // Make sure this endpoint exists in your backend!
      // It should return the total revenue amount.
      const response = await axios.get("http://localhost:5000/api/revenue");
      
      // Assuming the backend returns an object like { total: 145000 } or just the number
      const totalRevenue = response.data.total || response.data || 0;
      setRevenue(totalRevenue);
    } catch (error) {
      console.error("Error fetching revenue:", error);
    }
  };

  /* ======================
      ACTIONS (CRUD)
  ====================== */
  const handleAddCategory = async () => {
    try {
      const formData = new FormData();
      formData.append("name", category);
      formData.append("image", categoryImage);

      await axios.post("http://localhost:5000/api/add-category", formData);
      alert("Category Added");
      setCategory("");
      setCategoryImage(null);
      fetchCategories();
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddProduct = async () => {
    try {
      const formData = new FormData();
      formData.append("title", product.title);
      formData.append("price", product.price);
      formData.append("category", product.category);
      formData.append("image", productImage);

      await axios.post("http://localhost:5000/api/add-product", formData);
      alert("Product Added");
      fetchProducts();
      setProduct({ title: "", price: "", category: "" });
      setProductImage(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/delete-product/${id}`);
      alert("Product Deleted");
      fetchProducts();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditClick = (prod) => {
    setEditingProduct({ ...prod });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateProduct = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/update-product/${editingProduct._id}`,
        {
          title: editingProduct.title,
          price: editingProduct.price,
          category: editingProduct.category,
        }
      );

      alert("Product Updated");
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    navigate("/admin-login");
  };

  return (
    <div className="dashboard">
      {/* MOBILE MENU */}
      <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
        ☰
      </button>

      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "active" : ""}`}>
        <h2>ಹೊಯ್ಸಳ</h2>
        <ul>
          <li>🏠 Dashboard</li>
          <li>👥 Users</li>
          <li>📦 Products</li>
          <li>💰 Revenue</li>
          <li>⚙ Settings</li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        {/* TOPBAR */}
        <div className="topbar">
          <div>
            <h1>Welcome Admin 👋</h1>
            <p className="date">{time.toLocaleDateString()}</p>
            <h2 className="time">{time.toLocaleTimeString()}</h2>
          </div>
          <div className="top-right">
            <div className="admin-user">👤 {user?.email || "Admin"}</div>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        {/* CONDITIONAL EDITING MODAL / SECTION */}
        {editingProduct && (
          <div className="table-section edit-form-container">
            <h2>Edit Product</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <label>Title:</label>
              <input
                type="text"
                name="title"
                value={editingProduct.title || ""}
                onChange={handleEditInputChange}
              />

              <label>Price (₹):</label>
              <input
                type="number"
                name="price"
                value={editingProduct.price || ""}
                onChange={handleEditInputChange}
              />

              <label>Category:</label>
              <select
                name="category"
                value={editingProduct.category || ""}
                onChange={handleEditInputChange}
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
                <button className="logout-btn" onClick={handleUpdateProduct}>
                  Save Changes
                </button>
                <button
                  className="logout-btn"
                  style={{ backgroundColor: "#999" }}
                  onClick={() => setEditingProduct(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CARDS */}
        <div className="cards">
          <div className="card">
            <h3>Total Users</h3>
            <h1>{users.length}</h1>
          </div>
          <div className="card">
            <h3>Categories</h3>
            <h1>{categories.length}</h1>
          </div>
          <div className="card">
            <h3>Products</h3>
            <h1>{products.length}</h1>
          </div>
          <div className="card">
            <h3>Revenue</h3>
            {/* Added toLocaleString for proper Indian Rupee formatting */}
            <h1>₹{Number(revenue).toLocaleString('en-IN')}</h1>
          </div>
        </div>

        {/* ADD CATEGORY */}
        <div className="table-section">
          <h2>Add Category</h2>
          <input
            type="text"
            placeholder="Category Name"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <input
            type="file"
            onChange={(e) => setCategoryImage(e.target.files[0])}
          />
          <button className="logout-btn" onClick={handleAddCategory}>
            Add Category
          </button>
        </div>

        {/* ADD PRODUCT */}
        <div className="table-section">
          <h2>Add Product</h2>
          <input
            type="text"
            placeholder="Product Title"
            value={product.title}
            onChange={(e) => setProduct({ ...product, title: e.target.value })}
          />
          <input
            type="number"
            placeholder="Product Price"
            value={product.price}
            onChange={(e) => setProduct({ ...product, price: e.target.value })}
          />
          <select
            value={product.category}
            onChange={(e) => setProduct({ ...product, category: e.target.value })}
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
          <input
            type="file"
            onChange={(e) => setProductImage(e.target.files[0])}
          />
          <button className="logout-btn" onClick={handleAddProduct}>
            Add Product
          </button>
        </div>

        {/* PRODUCTS TABLE */}
        <div className="table-section">
          <h2>Added Products</h2>
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Category</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod) => (
                <tr key={prod._id}>
                  <td>
                    <img
                      src={`http://localhost:5000/uploads/${prod.image}`}
                      alt="product"
                      width="60"
                      height="60"
                      style={{
                        borderRadius: "10px",
                        objectFit: "cover",
                      }}
                    />
                  </td>
                  <td>{prod.title}</td>
                  <td>₹{prod.price}</td>
                  <td>{prod.category}</td>
                  <td>
                    <button onClick={() => handleEditClick(prod)}>Edit</button>
                  </td>
                  <td>
                    <button onClick={() => handleDeleteProduct(prod._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* USERS TABLE */}
        <div className="table-section">
          <h2>Registered Users</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, index) => (
                <tr key={u._id || index}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;