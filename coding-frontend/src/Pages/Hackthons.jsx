
import React, { useEffect, useState } from "react";
import { getAllHackathons } from "../../../hackathon-frontend/src/services/hackathonApi";
const Hackthons = () => {
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHackathons = async () => {
      try {
        const data = await getAllHackathons();
        setHackathons(data);
      } catch (err) {
        setError(err.message || "Unable to load hackathons");
      } finally {
        setLoading(false);
      }
    };

    fetchHackathons();
  }, []);

  if (loading) {
    return <h2>Loading hackathons...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Hackathons</h1>

      {hackathons.length === 0 ? (
        <p>No hackathons available currently.</p>
      ) : (
        hackathons.map((hackathon) => (
          <div
            key={hackathon.id}
            style={{
              border: "1px solid #748D92",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "15px",
            }}
          >
            <h2>{hackathon.title}</h2>
            <p>{hackathon.description}</p>
            <p>Location: {hackathon.location}</p>
            <p>Status: {hackathon.status}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Hackthons;
