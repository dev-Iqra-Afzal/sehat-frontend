// NgoSources.jsx
import React, { useState, useEffect } from 'react';
import { fetchNgoSources } from '../services/ngoSources';
import './ngoSources.css';

const NgoSources = () => {
  const [location, setLocation] = useState('');
  const [sources, setSources] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    getLocationFromBrowser();
  }, []);

  const fetchSources = async (loc) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchNgoSources(loc);
      setSources(data.sources);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const getLocationFromBrowser = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.")
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords

        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
          .then((res) => res.json())
          .then((data) => {
            const rawCity =
              data.address.neighbourhood || data.address.road || data.address.suburb || data.address.village

            const state = data.address?.state || "Punjab"
            const country = data.address?.country || "Pakistan"

            const city = rawCity ? `${rawCity} in ${state} ${country}` : null

            if (city) {
              setLocation(city)
              fetchSources(city)
              setShowPopup(false)
              setError("")
            } else {
              setError("Unable to determine city from your location.")
              setShowPopup(true)
            }
          })
          .catch(() => {
            setError("Failed to retrieve location details.")
            setShowPopup(true)
          })
      },
      (error) => {
        console.error("Geolocation error:", error)
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError("Location permission denied. Please allow it in your browser.")
            break
          case error.POSITION_UNAVAILABLE:
            setError("Location position unavailable. Check device/network.")
            break
          case error.TIMEOUT:
            setError("Location request timed out.")
            break
          default:
            setError("Unknown geolocation error.")
        }
        setShowPopup(true)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    )
  }

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setError('');
      setLocation(searchInput);
      fetchSources(searchInput);
      setShowPopup(false);
    }
  };

  return (
    <div className="ngo-sources-container">
      {showPopup && (
        <div className="location-popup">
          <div className="popup-content">
            <p>We need your location to show nearby ngo centers.</p>
            <button onClick={getLocationFromBrowser}>Try Again</button>
          </div>
        </div>
      )}

      <h1>Ngo Donation Centers</h1>

      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Search another location..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="loading">Loading data for {location}...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && sources.length > 0 && (
        <div className="sources-list">
          {sources.map((source, index) => (
            <div key={index} className="source-card">
              <h3>{source.name}</h3>
              <p><strong>Address:</strong> {source.address}</p>
              <p><strong>Contact:</strong> {source.contact}</p>
              <p><strong>Hours:</strong> {source.hours}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NgoSources;
