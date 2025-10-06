import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

function AddTrip() {

  const navigate = useNavigate();
  const location = useLocation();
  const editingTrip = location.state?.trip;
  const editIndex = location.state?.index;

  const [form, setForm] = useState({
    destination: "",
    date: "",
    description: "",
     image: "" 
  });

  // form if editing 
  useEffect(() => {
    if (editingTrip) setForm(editingTrip);
  }, [editingTrip]);

   // handle image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, image: reader.result }); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let trips = JSON.parse(localStorage.getItem("trips")) || [];

    if (editIndex !== undefined) {
      trips[editIndex] = form;
    } else {
      trips.push(form);
    }

    localStorage.setItem("trips", JSON.stringify(trips));
    navigate("/trips");
  };

  return (
    <>
    <div className="card p-4 shadow mt-5 " style={{
    background: "linear-gradient(to right, #5494f3ff, #ecd050ff)", 
    color: "white" 
  }}>
      <h3 className="text-warning mb-3 text-center">
        {editIndex !== undefined ? "✏️ EDIT TRIP" : "➕ ADD NEW TRIP "}
      </h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control my-2"
          placeholder="Destination"
          value={form.destination}
          onChange={(e) => setForm({ ...form, destination: e.target.value })}
        />
        <input
          type="date"
          className="form-control my-2"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <textarea
          className="form-control my-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

         {/* Image Upload */}
        <input
          type="file"
          accept="image/*"
          className="form-control my-2"
          onChange={handleImageChange}
        />

        {/* Preview uploaded image */}
        {form.image && (
          <img
            src={form.image}
            alt="Trip"
            className="img-fluid my-2"
            style={{ maxHeight: "200px", borderRadius: "8px" }}
          />
        )}

        <button className="btn btn-primary w-100 text-bold">
          {editIndex !== undefined ? "Update Trip" : "Add Trip"}
        </button>
      </form>
    </div>
    </>
  )
}

export default AddTrip