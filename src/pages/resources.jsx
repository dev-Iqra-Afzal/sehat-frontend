import React, { useEffect, useState } from "react";
import "./resources.css";
import { updateResource } from "../services/resources";
import { fetchResource } from "../services/auth"; // new API helper
import { useUser } from "../contexts/UserContext"; // <-- your UserContext
import { useNavigate } from "react-router-dom";

const Resource = () => {
  const { user } = useUser(); // get logged-in user
  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [filteredResource, setFilteredResource] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }
    if (user.role !== "hospital_professional") {
      alert("Access denied – only hospital professionals can view this page.");
      navigate("/");
      return;
    }
    fetchMyResource();
  }, [user]);

  const fetchMyResource = async () => {
    try {
      console.log("username: ", user.username)
      const res = await fetchResource(user.username);
      if (res) {
        setResources([res]); // wrap in array for rendering
      } else {
        alert("No resource found for this hospital.");
      }
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  const handleQuantityChange = (e, id, field) => {
    const value = parseInt(e.target.value) || 0;
    setResources((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, [field]: value } : r
      )
    );
  };

  const handleSave = async (id, resource) => {
    try {
      const updateData = Object.fromEntries(
        Object.entries(resource).filter(
          ([key, value]) =>
            key !== "id" &&
            key !== "hospital_name" &&
            key !== "hospital_username" &&
            typeof value === "number" &&
            !isNaN(value)
        )
      );

      await updateResource(id, updateData);
      alert("✅ Resource updated");
    } catch (err) {
      console.error("Update failed", err);
      alert("❌ Failed to update");
    }
  };

  const handleSearch = () => {
    const term = searchTerm.trim().toLowerCase().replace(/\s+/g, "_");
    const match = resources.find((r) =>
      Object.keys(r).some(
        (key) => key === term && typeof r[key] === "number"
      )
    );

    if (match) {
      setFilteredResource({ key: term, value: match[term], id: match.id });
    } else {
      alert("❌ Resource not found.");
      setFilteredResource(null);
    }
  };

  return (
    <div className="resource-container">
      <h2>🩺 Sehat App – Manage Hospital Resources</h2>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search resource (e.g., icu beds)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="green-btn" onClick={handleSearch}>Search</button>
      </div>

      {filteredResource ? (
        <div className="resource-card">
          <label>{filteredResource.key.replace(/_/g, " ")}</label>
          <input
            type="number"
            value={filteredResource.value}
            onChange={(e) => {
              const value = parseInt(e.target.value) || 0;
              setFilteredResource((prev) => ({ ...prev, value }));
            }}
          />
          <button
            className="green-outline-btn"
            onClick={() =>
              handleSave(filteredResource.id, {
                [filteredResource.key]: filteredResource.value,
              })
            }
          >
            Save
          </button>
          <button className="reset-btn" onClick={() => setFilteredResource(null)}>← Back</button>
        </div>
      ) : (
        <div className="resource-grid">
          {resources.map((resource) => (
            <div className="resource-card" key={resource.id}>
              {Object.entries(resource).map(([key, value]) => {
                if (key === "id") return null;

                if (key === "hospital_name" || key === "hospital_username") {
                  return (
                    <div className="field-row" key={key}>
                      <label>{key.replace(/_/g, " ")}</label>
                      <input type="text" value={value} disabled />
                    </div>
                  );
                }

                if (typeof value === "number") {
                  return (
                    <div className="field-row" key={key}>
                      <label>{key.replace(/_/g, " ")}</label>
                      <input
                        type="number"
                        value={value}
                        onChange={(e) =>
                          handleQuantityChange(e, resource.id, key)
                        }
                      />
                    </div>
                  );
                }

                return null;
              })}
              <button
                className="green-outline-btn save-btn"
                onClick={() => handleSave(resource.id, resource)}
              >
                Save Changes
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Resource;
