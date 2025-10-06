import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaEdit } from "react-icons/fa";




function TripsList() {

      const [trips, setTrips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("trips")) || [];
    setTrips(stored);
  }, []);

  const deleteTrip = (index) => {
    const updated = trips.filter((_, i) => i !== index);
    setTrips(updated);
    localStorage.setItem("trips", JSON.stringify(updated));
  };

  const editTrip = (index) => {
    navigate("/add", { state: { trip: trips[index], index } });
  };

  return (
    <>

     <div className="container"> 
                <h2 className="text-success mb-5 text-center mt-4 fw-bold">🌍 MY TRIPS....</h2> 
                {trips.length === 0 ? (
                    <p className="text-muted text-center lead">No trips added yet. Start planning your next adventure!</p>
                ) : (
                    <div className="row g-4"> 
                        {trips.map((trip, index) => (
                            <div key={index} className="col-md-6 col-lg-4"> 
                              
                                <div className="card shadow-lg h-100 border-success border-3 card-hover-lift" style={{ background: "linear-gradient(to right, #f0d870ff, #298ddfff)",}}> 
                                 
                                    {trip.image && (
                                        <img
                                            src={trip.image}
                                            alt={trip.destination}
                                            className="card-img-top"
                                            style={{ 
                                                height: "250px", 
                                                objectFit: "cover",
                                                
                                                borderTopLeftRadius: "0.3rem",
                                                borderTopRightRadius: "0.3rem",
                                            }}
                                        />
                                    )}
                                    <div className="card-body d-flex flex-column">
                                     
                                        <h4 className="card-title fw-bolder text-center text-danger mb-1">{trip.destination}</h4> 
                                      
                                        <p className="text-secondary text-center fw-bold mb-3">{trip.date}</p> 
                                       
                                        <p className="card-text flex-grow-1">{trip.description || "No description provided."}</p> 
                                        
                                        <div className="mt-3"> 
                                            <div className="d-flex justify-content-between">
                                                <button
                                                    className="btn btn-primary text-white btn-outline-info" 
                                                    onClick={() => editTrip(index)}
                                                >
                                                    <FaEdit className="me-1" /> Edit
                                                </button>
                                                <button
                                                    className="btn btn-sm  btn-danger"
                                                    onClick={() => deleteTrip(index)}
                                                >
                                                    <FaTrash className="me-1" /> Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>



    
    
    </>
  )
}

export default TripsList