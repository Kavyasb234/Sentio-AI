
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import api from "../services/api";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Failed to load products:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName("");
    setCategory("");
    setPrice("");
    setStock("");
    setEditingId(null);
    setShowForm(false);
  };

  const addProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await api.post("/products", {
        name,
        category,
        price: Number(price),
        stock: Number(stock),
      });

      setProducts([...products, response.data]);
      resetForm();
    } catch (error) {
      console.error("Failed to add product:", error);
      alert("Failed to add product.");
    }
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setName(product.name);
    setCategory(product.category);
    setPrice(String(product.price));
    setStock(String(product.stock));
    setShowForm(true);
  };

  const updateProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId === null) return;

    try {
      const response = await api.put(
        `/products/${editingId}`,
        {
          name,
          category,
          price: Number(price),
          stock: Number(stock),
        }
      );

      setProducts(
        products.map((product) =>
          product.id === editingId
            ? response.data
            : product
        )
      );

      resetForm();
    } catch (error) {
      console.error("Failed to update product:", error);
      alert("Failed to update product.");
    }
  };

  const deleteProduct = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/products/${id}`);

      setProducts(
        products.filter((product) => product.id !== id)
      );
    } catch (error) {
      console.error("Failed to delete product:", error);
      alert("Failed to delete product.");
    }
  };

  if (loading) {
    return <p>Loading products...</p>;
  }

  return (
    <div className="dashboard">

      {/* Header */}
      <div className="dashboard-heading">
        <div>
          <h1>Products</h1>
          <p>Manage your products and inventory.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="product-form-card">

          <div className="form-header">
            <div>
              <h2>
                {editingId === null
                  ? "Add Product"
                  : "Edit Product"}
              </h2>

              <p>
                {editingId === null
                  ? "Enter the product details below."
                  : "Update the product details below."}
              </p>
            </div>

            <button
              className="close-button"
              onClick={resetForm}
            >
              <X size={20} />
            </button>
          </div>

          <form
            onSubmit={
              editingId === null
                ? addProduct
                : updateProduct
            }
          >
            <div className="form-grid">

              <div className="form-group">
                <label>Product Name</label>

                <input
                  type="text"
                  placeholder="e.g. Chair"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>

                <input
                  type="text"
                  placeholder="e.g. Furniture"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Price</label>

                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  value={price}
                  onChange={(e) =>
                    setPrice(e.target.value)
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Stock</label>

                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  value={stock}
                  onChange={(e) =>
                    setStock(e.target.value)
                  }
                  required
                />
              </div>

            </div>

            <div className="form-actions">

              <button
                type="button"
                className="secondary-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-button"
              >
                {editingId === null
                  ? "Add Product"
                  : "Save Changes"}
              </button>

            </div>
          </form>
        </div>
      )}

      {/* Product Table */}
      <div className="dashboard-section">

        <div className="section-header">
          <div>
            <h2>Product Inventory</h2>
            <p>
              {products.length} products available
            </p>
          </div>
        </div>

        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="products-table-wrapper">

            <table className="products-table">

              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>

                    <td>
                      <strong>
                        {product.name}
                      </strong>
                    </td>

                    <td>
                      {product.category}
                    </td>

                    <td>
                      ₹
                      {product.price.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      <span
                        className={
                          product.stock <= 5
                            ? "stock-low"
                            : "stock-normal"
                        }
                      >
                        {product.stock}
                      </span>
                    </td>

                    <td>
                      <div className="table-actions">

                        <button
                          className="icon-button"
                          title="Edit product"
                          onClick={() =>
                            startEdit(product)
                          }
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="icon-button delete-button"
                          title="Delete product"
                          onClick={() =>
                            deleteProduct(product.id)
                          }
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}
      </div>

    </div>
  );
}

export default ProductsPage;