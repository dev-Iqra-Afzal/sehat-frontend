import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import AuthPage from './pages/authPage.jsx';
import BloodSources from './pages/bloodSources.jsx';
import NgoSources from './pages/ngoSources.jsx';
import Resource from './pages/resources.jsx';
import Hospitals from './pages/hospitals.jsx';
import Support from './pages/support.jsx';
import Homepage from './pages/homePage.jsx';
import Notifications from './pages/notifications.jsx';
import { UserProvider } from './contexts/UserContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/blood" element={<BloodSources />} />
          <Route path="/ngo" element={<NgoSources />} />
          <Route path="/resource" element={<Resource />} />
          <Route path="/hospitals" element={<Hospitals />} />
          <Route path="/support" element={<Support />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  </React.StrictMode>
);
