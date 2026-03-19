import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NabBar';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import BookRequest from './pages/BookRequest';
import EventFeedback from './pages/EventFeedback';

const App: React.FC = () => {
  return (
    <>
      <NavBar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-request" element={<BookRequest />} />
          <Route path="/event-feedback" element={<EventFeedback />} />
        </Routes>
      </div>
    </>
  );
};

export default App;