import * as React from 'react';
import { Route,  Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home';
import AddTrip from './pages/AddTrip';
import TripsList from './pages/TripsList';


function App() {
 

  return (
    <>
      
      <Navbar/>
      <div className="container ">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/add" element={<AddTrip />} />
          <Route path="/trips" element={<TripsList />} />
        </Routes>
      </div>
   
    </>
  )
}

export default App
