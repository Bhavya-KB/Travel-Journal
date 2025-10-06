import React from 'react'
import { Link } from "react-router-dom";
import { FaPlaneDeparture } from "react-icons/fa";
import { MdOutlineTravelExplore } from "react-icons/md";

function Navbar() {
  return (
    <>

     <nav className="navbar navbar-expand-lg navbar-dark " style={{backgroundColor:"cream"}}>
      <div className="container">
        <Link className="navbar-brand" to="/" >
          {/* <FaPlaneDeparture className="me-2" /> */}
          <MdOutlineTravelExplore className='me-2 ' style={{ fontSize: "40px" }} />
          
          Travel Journal
        </Link>
        <div>
          <Link to="/" className=" text-white  me-3" style={{textDecoration:"none",}}>
            Home
          </Link>
          <Link to="/add" className="text-white me-3" style={{textDecoration:"none",}}>
            Add Trip
          </Link>
          <Link to="/trips" className="text-white" style={{textDecoration:"none",}}>
            View Trips
          </Link>
        </div>
      </div>
    </nav>


    </>
  )
}

export default Navbar