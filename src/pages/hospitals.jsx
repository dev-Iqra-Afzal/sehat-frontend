"use client"

import { useState, useEffect } from "react"
import { fetchHospitalsByLocation, fetchHospitalResources } from "../services/hospitals"
import "./hospitals.css"

const defaultResources = {
  icu_beds: "Unknown",
  ventilators: "Unknown",
  monitors: "Unknown",
  defibrillators: "Unknown",
  infusion_pumps: "Unknown",
  oxygen_cylinders: "Unknown",
  xray_machines: "Unknown",
  ultrasound_machines: "Unknown",
  ct_scanners: "Unknown",
  mri_machines: "Unknown",
  ecg_machines: "Unknown",
  dialysis_machines: "Unknown",
}

const resourceLabels = {
  icu_beds: "ICU Beds",
  ventilators: "Ventilators",
  monitors: "Monitors",
  defibrillators: "Defibrillators",
  infusion_pumps: "Infusion Pumps",
  oxygen_cylinders: "Oxygen Cylinders",
  xray_machines: "X-Ray Machines",
  ultrasound_machines: "Ultrasound Machines",
  ct_scanners: "CT Scanners",
  mri_machines: "MRI Machines",
  ecg_machines: "ECG Machines",
  dialysis_machines: "Dialysis Machines",
}

const Hospitals = () => {
  const [location, setLocation] = useState("")
  const [hospitals, setHospitals] = useState([])
  const [searchInput, setSearchInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    getLocationFromBrowser()
  }, [])

  const getLocationFromBrowser = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.")
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          )
          const data = await res.json()
          console.log("location: ", data)

          const rawCity = data.address.neighbourhood || data.address.road || data.address.suburb || data.address.village

          const state = data.address?.state || "Punjab"
          const country = data.address?.country || "Pakistan"

          const city = rawCity ? `${rawCity} in ${state} ${country}` : null

          console.log("final location: ", city)
          if (city) {
            setLocation(city)
            fetchHospitalAndResources(city)
            setShowPopup(false)
            setError("")
          } else {
            setError("Unable to determine city from your location.")
            setShowPopup(true)
          }
        } catch (err) {
          setError("Failed to retrieve location details.")
          setShowPopup(true)
        }
      },
      (error) => {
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

  const fetchHospitalAndResources = async (city) => {
    setLoading(true)
    try {
      const response = await fetchHospitalsByLocation(city)
      const hospitalsList = response?.sources || []
      const hospitalsWithResources = await Promise.all(
        hospitalsList.map(async (hospital) => {
          try {
            const resourceData = await fetchHospitalResources(hospital.name)
            return { ...hospital, resources: resourceData }
          } catch {
            return { ...hospital, resources: defaultResources }
          }
        }),
      )
      setHospitals(hospitalsWithResources)
      setError("")
    } catch (err) {
      console.error(err)
      setError(err.message || "Failed to load hospitals")
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchInput.trim()) {
      setError("")
      setLocation(searchInput)
      fetchHospitalAndResources(searchInput)
      setShowPopup(false)
    }
  }

  return (
    <div className="hospitals-container">
      {showPopup && (
        <div className="location-popup">
          <div className="popup-content">
            <p>We need your location to show nearby hospitals.</p>
            <button onClick={getLocationFromBrowser}>Try Again</button>
          </div>
        </div>
      )}

      <h1>Nearby Hospitals</h1>

      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Search another location or name with complete location"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="loading">Loading hospitals near {location}...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && hospitals.length > 0 && (
        <div className="hospital-list">
          {hospitals.map((hospital, index) => (
            <div key={index} className="hospital-card">
              <h3>{hospital.name}</h3>
              <p>
                <strong>Address:</strong> {hospital.address}
              </p>
              <p>
                <strong>Contact:</strong> {hospital.contact}
              </p>
              <p>
                <strong>Hours:</strong> {hospital.hours}
              </p>
              <div className="resources">
                <p>
                  <strong>Resources:</strong>
                </p>
                <ul>
                  {Object.entries(resourceLabels).map(([key, label]) => (
                    <li key={key}>
                      {label}: {hospital.resources[key]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Hospitals
