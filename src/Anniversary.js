import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Anniversary() {
  const [anniversaries, setAnniversaries] = useState([]);
  const [formData, setFormData] = useState({ giftName: '', price: '', image: null });
  const [view, setView] = useState('add');

  useEffect(() => {
    axios.get('http://localhost:5000/api/anniversary')
      .then(res => setAnniversaries(res.data))
      .catch(err => console.error(err));
  }, []);

  // Controlled form handleChange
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
    data.append('giftName', formData.giftName);
    data.append('price', formData.price);
    data.append('image', formData.image);

    axios.post('http://localhost:5000/api/anniversary', data)
      .then(res => {
        setAnniversaries([...anniversaries, res.data]);
        alert('Anniversary gift added successfully!');
        setFormData({ giftName: '', price: '', image: null });
      })
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/anniversary/${id}`)
      .then(() => setAnniversaries(anniversaries.filter(a => a._id !== id)))
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <a className="navbar-brand" href="#">Anniversary Admin</a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <button className="btn btn-link nav-link" onClick={() => setView('add')}>Add Gift</button>
            </li>
            <li className="nav-item">
              <button className="btn btn-link nav-link" onClick={() => setView('manage')}>Manage Gifts</button>
            </li>
          </ul>
        </div>
      </nav>

      {view === 'add' && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 border rounded shadow-sm bg-light">
          <div className="form-row">
            <div className="form-group col-md-6">
              <label htmlFor="giftName">Anniversary Gift Name</label>
              <input
                type="text"
                id="giftName"
                name="giftName"
                className="form-control"
                value={formData.giftName}
                onChange={handleChange}
                placeholder="Enter gift name"
                required
              />
            </div>
            <div className="form-group col-md-6">
              <label htmlFor="giftPrice">Price</label>
              <input
                type="number"
                id="giftPrice"
                name="price"
                className="form-control"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="giftImage" className='mt-3'>Upload Image</label>
            <input
              type="file"
              id="giftImage"
              name="image"
              className="form-control-file ml-3"
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-success btn-block mt-3">Add Gift</button>
        </form>
      )}

      {view === 'manage' && (
        <div className="row">
          {anniversaries.map(a => (
            <div key={a._id} className="col-md-4 mb-3">
              <div className="card h-100">
                <img
                  src={`http://localhost:5000/uploads/${a.image}`}
                  className="card-img-top"
                  alt={a.giftName}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{a.giftName}</h5>
                  <p className="card-text">₹{a.price}</p>
                  <div className="mt-auto d-flex justify-content-between">
                    <button className="btn btn-primary">Shop Now</button>
                    <button className="btn btn-danger" onClick={() => handleDelete(a._id)}>Delete</button>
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

export default Anniversary;
