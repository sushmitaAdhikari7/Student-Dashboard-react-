import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './Sidebarcomponents/Sidebar';
import './App.css';
import Overview from './Sidebarcomponents/Overview';
import Details from './Sidebarcomponents/Details';
import UseEffect from './components/hooks/UseEffect';
const App = () => {
  const [currentPage, setCurrentPage] = useState('overview');
 
  
  //const [room, setRoom] = useState('general');
    //const [message, setMessage] = useState('');


  return (
    <>
      <Navbar />
      <Sidebar activePage={currentPage} onNavigate={setCurrentPage} />

      <div className="content-wrapper">
        <Routes>
          {/* Redirect root "/" to "/overview" */}
          <Route path="/" element={<Navigate to="/overview" replace />} />

          {/* Define all routes */}
          <Route path="/overview" element={<Overview />} />
          <Route path="/details" element={<Details />} />

          {/* Optional: catch all unmatched routes */}
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </div>

      <Footer />
    </>
  );
};

export default App;
