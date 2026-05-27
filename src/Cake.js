import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Cake() {
  const [cakes, setCakes] = useState([]);
  const [formData, setFormData] = useState({ name: '', price: '', image: null });
  const [view, setView] = useState('add');

  useEffect(() => {
    axios.get('http://localhost:5000/api/cakes')
      .then(res => setCakes(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('price', formData.price);
    data.append('image', formData.image);

    axios.post('http://localhost:5000/api/cakes', data)
      .then(res => {
        setCakes([...cakes, res.data]);
        alert('Cake added successfully!');
        setFormData({ name: '', price: '', image: null });
      })
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/cakes/${id}`)
      .then(() => setCakes(cakes.filter(cake => cake._id !== id)))
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <a className="navbar-brand" style={{ fontSize: '1.25rem' }} href="#">Admin Dashboard</a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <button className="btn btn-link nav-link" onClick={() => setView('add')}>Add Cake</button>
            </li>
            <li className="nav-item">
              <button className="btn btn-link nav-link" onClick={() => setView('manage')}>Manage Cakes</button>
            </li>
          </ul>
        </div>
      </nav>

      {view === 'add' && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 border rounded shadow-sm bg-light">
          <div className="form-row">
            <div className="form-group col-md-6">
              <label htmlFor="cakeName">Cake Name</label>
              <input
                type="text"
                id="cakeName"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter cake name"
                required
              />
            </div>
            <div className="form-group col-md-6">
              <label htmlFor="cakePrice">Price</label>
              <input
                type="number"
                id="cakePrice"
                name="price"
                className="form-control"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                required
              />
            </div>
          </div>
          <div className="form-group mt-3">
            <label htmlFor="cakeImage" className="form-label">Upload Image</label>
            <input
              type="file"
              id="cakeImage"
              name="image"
              className="form-control-file ml-3 mt-2"
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-success btn-block mt-3">Add Cake</button>
        </form>
      )}

      {view === 'manage' && (
        <div className="row">
          {cakes.map(cake => (
            <div key={cake._id} className="col-md-4 mb-3">
              <div className="card h-100">
                <img
                  src={`http://localhost:5000/uploads/${cake.image}`}
                  className="card-img-top"
                  alt={cake.name}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{cake.name}</h5>
                  <p className="card-text">₹{cake.price}</p>
                  <div className="mt-auto d-flex justify-content-between">
                    <button className="btn btn-primary">Buy Now</button>
                    <button className="btn btn-danger" onClick={() => handleDelete(cake._id)}>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cake;