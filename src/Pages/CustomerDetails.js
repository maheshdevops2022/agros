import React, { useState } from "react";
import "../Assets/customer.css";

const CustomerDetails = () => {
  const [form, setForm] = useState({
    name: "",
    surname: "",
    mobile: "",
    village: "",
    mandal: "",
    district: "",
  });

  const [showForm, setShowForm] = useState(false);

  const [farmersData, setFarmersData] = useState([]);

  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  //add customer

  const addFarmer = (e) => {
    e.preventDefault();

    setFarmersData([
      ...farmersData,
      {
        ...form,
        id: Date.now(),
      },
    ]);

    setForm({
      name: "",
      surname: "",
      mobile: "",
      village: "",
      mandal: "",
      district: "",
    });
    setShowForm(false);
  };

  //filter farmer details

  const filteredFarmer = farmersData.filter(
    (farmer) =>
      farmer.name?.toLowerCase().includes(search.toLowerCase()) ||
      farmer.surnamr?.toLowerCase().includes(search.toLowerCase()) ||
      farmer.village?.toLowerCase().includes(search.toLowerCase()) ||
      farmer.mandal?.toLowerCase().includes(search.toLowerCase()) ||
      farmer.mobile?.includes(search)
  );

  return (
    <div className="container">
      <div className="header-container">
        <h3>Farmer Details</h3>
      </div>

      {/* search page */}
      <div className="top-actions">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search Farmer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <button
        className="add-btn"
        onClick={() => {
          setShowForm(true);
          setForm({
            name: "",
            surname: "",
            mobile: "",
            village: "",
            mandal: "",
            district: "",
          });
        }}
      >
        + Add Farmer
      </button>

      {showForm && (
        <div className="form-card">
          <div className="form-header">
            <h3>Farmer Details</h3>
          </div>
          <button className="close-btn" onClick={() => setShowForm(false)}>
            X
          </button>

          <form className="customer-form" onSubmit={addFarmer}>
            <div className="form-group">
              <label>Farmer Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter Farmer Name"
              />
            </div>

            <div className="form-group">
              <label>Surname</label>
              <input
                type="text"
                name="surname"
                value={form.surname}
                onChange={handleChange}
                placeholder="Enter Surname"
              />
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                placeholder="Enter Mobile Number"
              />
            </div>

            <div className="form-group">
              <label>Village</label>
              <input
                type="text"
                name="village"
                value={form.village}
                onChange={handleChange}
                placeholder="Enter Village"
              />
            </div>

            <div className="form-group">
              <label>Mandal</label>
              <input
                type="text"
                name="mandal"
                value={form.mandal}
                onChange={handleChange}
                placeholder="Enter Mandal"
              />
            </div>
            <div className="form-group">
              <label>District</label>
              <input
                type="text"
                name="district"
                value={form.district}
                onChange={handleChange}
                placeholder="Enter District"
              />
            </div>

            <div className="form-group full-width">
              <button type="submit" className="submit-btn">
                Save Farmer
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Farmer Name</th>
              <th>Surname</th>
              <th>Mobile</th>
              <th>Village</th>
              <th>Mandal</th>
              <th>District</th>
            </tr>
          </thead>

          <tbody>
            {farmersData.length > 0 ? (
              filteredFarmer.map((farmer) => (
                <tr key={farmer.id}>
                  <td>{farmer.name}</td>
                  <td>{farmer.surname}</td>
                  <td>{farmer.mobile}</td>
                  <td>{farmer.village}</td>
                  <td>{farmer.mandal}</td>
                  <td>{farmer.district}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10">No Farmers Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerDetails;
