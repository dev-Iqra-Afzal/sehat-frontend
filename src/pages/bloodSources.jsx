// // BloodSources.jsx
"use client"
import { fetchBloodSources } from '../services/bloodSources';
import { useState, useEffect } from "react"
import styles from "./blood-sources.module.css"

const BloodSources = () => {
  const [location, setLocation] = useState("")
  const [sources, setSources] = useState([])
  const [searchInput, setSearchInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    getLocationFromBrowser()
  }, [])

  const fetchSources = async (loc) => {
    setLoading(true)
    setError("")
    try {
      const data = await fetchBloodSources(loc)
      setSources(data.sources)
    } catch (err) {
      setError(err.message || "Failed to fetch data")
    } finally {
      setLoading(false)
    }
  }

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
    e.preventDefault()
    if (searchInput.trim()) {
      setError("")
      setLocation(searchInput)
      fetchSources(searchInput)
      setShowPopup(false)
    }
  }

  return (
    <div className={styles.bloodSourcesContainer}>
      <div className={styles.backgroundElements}>
        <div className={styles.floatingOrb1}></div>
        <div className={styles.floatingOrb2}></div>
        <div className={styles.floatingOrb3}></div>
      </div>

      {showPopup && (
        <div className={styles.locationPopup}>
          <div className={styles.popupContent}>
            <div className={styles.popupIcon}>📍</div>
            <h3>Location Access Required</h3>
            <p>We need your location to show nearby blood centers and save lives together.</p>
            <button onClick={getLocationFromBrowser} className={styles.tryAgainBtn}>
              <span>🎯</span> Try Again
            </button>
          </div>
        </div>
      )}

      <div className={styles.header}>
        <div className={styles.headerIcon}>🩸</div>
        <h1 className={styles.title}>Blood Donation Centers</h1>
        <p className={styles.subtitle}>Find nearby centers and help save lives</p>
      </div>

      <form onSubmit={handleSearch} className={styles.searchBar}>
        <div className={styles.searchContainer}>
          <div className={styles.searchIcon}>🔍</div>
          <input
            type="text"
            placeholder="Search another location..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>
            Search
          </button>
        </div>
      </form>

      {loading && (
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <p className={styles.loadingText}>
            <span className={styles.pulse}>🔄</span>
            Loading blood centers for {location}...
          </p>
        </div>
      )}

      {error && (
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>⚠️</div>
          <p className={styles.errorText}>{error}</p>
        </div>
      )}

      {!loading && sources.length > 0 && (
        <div className={styles.sourcesList}>
          <div className={styles.resultsHeader}>
            <h2>Found {sources.length} centers near you</h2>
            <div className={styles.locationBadge}>📍 {location}</div>
          </div>

          <div className={styles.cardsGrid}>
            {sources.map((source, index) => (
              <div key={index} className={`${styles.sourceCard} ${styles[`card${(index % 4) + 1}`]}`}>
                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>🏥</div>
                  <div className={styles.cardBadge}>Available</div>
                </div>

                <h3 className={styles.cardTitle}>{source.name}</h3>

                <div className={styles.cardDetails}>
                  <div className={styles.detail}>
                    <span className={styles.detailIcon}>📍</span>
                    <div>
                      <strong>Address</strong>
                      <p>{source.address}</p>
                    </div>
                  </div>

                  <div className={styles.detail}>
                    <span className={styles.detailIcon}>📞</span>
                    <div>
                      <strong>Contact</strong>
                      <p>{source.contact}</p>
                    </div>
                  </div>

                  <div className={styles.detail}>
                    <span className={styles.detailIcon}>🕒</span>
                    <div>
                      <strong>Hours</strong>
                      <p>{source.hours}</p>
                    </div>
                  </div>
                </div>

                <div className={styles.cardActions}>
                  <button className={styles.callBtn}>📞 Call Now</button>
                  <button className={styles.directionsBtn}>🗺️ Directions</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default BloodSources
