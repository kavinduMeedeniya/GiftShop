import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', category: '', image: '', availability: true });
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      const token = localStorage.getItem('token');
      axios.get('http://localhost:5000/api/products', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => setProducts(res.data))
        .catch(err => console.error('Error fetching products:', err));

      axios.get('http://localhost:5000/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => {
        console.log('Orders fetched:', res.data);
        setOrders(res.data);
      })
        .catch(err => console.error('Error fetching orders:', err));

      axios.get('http://localhost:5000/api/contacts', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => {
        console.log('Contacts fetched:', res.data);
        setContacts(res.data);
      })
        .catch(err => console.error('Error fetching contacts:', err));
    }
  }, [isAuthenticated]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', credentials);
      localStorage.setItem('token', res.data.token);
      setIsAuthenticated(true);
    } catch (err) {
      alert('Invalid credentials');
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/products', newProduct, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts([...products, res.data]);
      setNewProduct({ name: '', price: '', description: '', category: '', image: '', availability: true });
    } catch (err) {
      console.error('Error adding product:', err);
      alert('Failed to add product');
    }
  };

  const handleEditProduct = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(`http://localhost:5000/api/products/${editProduct._id}`, editProduct, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(products.map(p => (p._id === editProduct._id ? res.data : p)));
      setEditProduct(null);
    } catch (err) {
      console.error('Error editing product:', err);
      alert('Failed to edit product');
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      console.error('Error deleting product:', err);
      alert(err.response?.data?.message || 'Failed to delete product');
    }
  };

  const handleToggleAvailability = async (id, availability) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(`http://localhost:5000/api/products/${id}`, { availability }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(products.map(p => (p._id === id ? res.data : p)));
    } catch (err) {
      console.error('Error toggling availability:', err);
      alert('Failed to toggle availability');
    }
  };

  const handleDeleteOrder = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(orders.filter(o => o._id !== id));
    } catch (err) {
      console.error('Error deleting order:', err);
      alert('Failed to delete order');
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/orders/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(orders.map(o => o._id === id ? { ...o, status } : o));
    } catch (err) {
      console.error('Error updating order status:', err);
      alert('Failed to update order status');
    }
  };

  const handleDeleteContact = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/contacts/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContacts(contacts.filter(c => c._id !== id));
    } catch (err) {
      console.error('Error deleting contact message:', err);
      alert('Failed to delete message');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container">
        <h1>Admin Login</h1>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={credentials.username}
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
          />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <h2>{editProduct ? 'Edit Product' : 'Add Product'}</h2>
      <form onSubmit={editProduct ? handleEditProduct : handleAddProduct}>
        <input
          type="text"
          placeholder="Name"
          value={editProduct ? editProduct.name : newProduct.name}
          onChange={(e) => (editProduct
            ? setEditProduct({ ...editProduct, name: e.target.value })
            : setNewProduct({ ...newProduct, name: e.target.value }))}
        />
        <input
          type="number"
          placeholder="Price"
          value={editProduct ? editProduct.price : newProduct.price}
          onChange={(e) => (editProduct
            ? setEditProduct({ ...editProduct, price: e.target.value })
            : setNewProduct({ ...newProduct, price: e.target.value }))}
        />
        <textarea
          placeholder="Description"
          value={editProduct ? editProduct.description : newProduct.description}
          onChange={(e) => (editProduct
            ? setEditProduct({ ...editProduct, description: e.target.value })
            : setNewProduct({ ...newProduct, description: e.target.value }))}
        />
        <select
          value={editProduct ? editProduct.category : newProduct.category}
          onChange={(e) => (editProduct
            ? setEditProduct({ ...editProduct, category: e.target.value })
            : setNewProduct({ ...newProduct, category: e.target.value }))}
        >
          <option value="">Select Category</option>
          <option value="gifts">Gifts</option>
          <option value="flowers">Flowers</option>
        </select>
        <input
          type="text"
          placeholder="Image URL"
          value={editProduct ? editProduct.image : newProduct.image}
          onChange={(e) => (editProduct
            ? setEditProduct({ ...editProduct, image: e.target.value })
            : setNewProduct({ ...newProduct, image: e.target.value }))}
        />
        <label>
          Available:
          <input
            type="checkbox"
            checked={editProduct ? editProduct.availability : newProduct.availability}
            onChange={(e) => (editProduct
              ? setEditProduct({ ...editProduct, availability: e.target.checked })
              : setNewProduct({ ...newProduct, availability: e.target.checked }))}
          />
        </label>
        <button type="submit">{editProduct ? 'Update Product' : 'Add Product'}</button>
        {editProduct && <button type="button" onClick={() => setEditProduct(null)}>Cancel</button>}
      </form>
      <h2>Products</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Image</th> {/* New Image column */}
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Availability</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product._id}>
              <td>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  onError={(e) => { e.target.src = '/placeholder-image.jpg'; }} // Fallback image
                />
              </td>
              <td>{product.name}</td>
              <td>LKR{product.price}</td>
              <td>{product.category}</td>
              <td>
                <input
                  type="checkbox"
                  checked={product.availability}
                  onChange={(e) => handleToggleAvailability(product._id, e.target.checked)}
                />
                {product.availability ? 'Available' : 'Unavailable'}
              </td>
              <td>
                <button onClick={() => setEditProduct(product)}>Edit</button>
                <button onClick={() => handleDeleteProduct(product._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Orders</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone Number</th>
            <th>Address</th>
            <th>Additional Details</th>
            <th>Items</th>
            <th>Delivery Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order._id}>
              <td>{order.fullName}</td>
              <td>{order.phone || 'N/A'}</td>
              <td>{order.address}</td>
              <td>{order.customMessage || 'N/A'}</td> 
              <td className="items-column">
                {order.items.map(item => (
                  <div key={item._id || item.product?._id || Math.random()}>
                    {item.product ? `${item.product.name} (Qty: ${item.quantity})` : `Deleted Product (Qty: ${item.quantity})`}
                  </div>
                ))}
              </td>
              <td>{order.deliveryDate}</td>
              <td>{order.status}</td>
              <td>
                <select
                  value={order.status}
                  onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                >
                  <option value="New">New</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Delivered">Delivered</option>
                </select>
                <button onClick={() => handleDeleteOrder(order._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Contact Messages</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map(contact => (
            <tr key={contact._id}>
              <td>{contact.name}</td>
              <td>{contact.email}</td>
              <td>{contact.message}</td>
              <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
              <td>
                <button onClick={() => handleDeleteContact(contact._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;