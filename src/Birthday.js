import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Birthday() {
  const [birthdays, setBirthdays] = useState([]);
  const [formData, setFormData] = useState({ giftName: '', price: '', image: null });
  const [view, setView] = useState('add');

  useEffect(() => {
    axios.get('http://localhost:5000/api/birthday')
      .then(res => setBirthdays(res.data))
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

    axios.post('http://localhost:5000/api/birthday', data)
      .then(res => {
        setBirthdays([...birthdays, res.data]);
        alert('Birthday gift added successfully!');
        setFormData({ giftName: '', price: '', image: null });
      })
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/birthday/${id}`)
      .then(() => setBirthdays(birthdays.filter(b => b._id !== id)))
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <a className="navbar-brand" href="#">Birthday Admin</a>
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
              <label htmlFor="giftName">Birthday Gift Name</label>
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
            <label htmlFor="giftImage" className="mt-4">Upload Image</label>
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
          {birthdays.map(b => (
            <div key={b._id} className="col-md-4 mb-3">
              <div className="card h-100">
                <img
                  src={`http://localhost:5000/uploads/${b.image}`}
                  className="card-img-top"
                  alt={b.giftName}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{b.giftName}</h5>
                  <p className="card-text">₹{b.price}</p>
                  <div className="mt-auto d-flex justify-content-between">
                    <button className="btn btn-primary">Shop Now</button>
                    <button className="btn btn-danger" onClick={() => handleDelete(b._id)}>Delete</button>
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

export default Birthday;
