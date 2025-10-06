import React from 'react'
import { Link } from 'react-router-dom'



function Home() {
  return (
    <>

     <div className="d-flex flex-column justify-content-center align-items-center text-center "  style={{
        width:"100wh",
    height: "100vh",
    backgroundImage:
    `
      linear-gradient(rgba(0, 0, 0, 0.51), rgba(0, 0, 0, 0.49)),
      url('https://thumbs.dreamstime.com/b/glimpse-past-blank-vintage-travel-journal-page-antique-map-compass-perfect-embark-journey-time-371996578.jpg')
    `,
    
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "#fff" 
  }}>
      <h1 className=" my-4 text-center " style={{color:"#f1c871ff"}}>🌍 Welcome To Your Travel Journal</h1>
      <p className="" style={{color:"#679ff5ff"}}>
        Record your amazing trips and memories easily !!
      </p>
      <Link to="/add" className="btn btn-primary btn-lg m-2">
        Add  Trips
      </Link>
      {/* <Link to="/trips" className="btn btn-outline-primary btn-lg m-2">
        View All Trips
      </Link> */}
    </div> 


   
    
  
    
    </>
  )
}

export default Home