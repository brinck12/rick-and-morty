import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./App.css";

function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const res = await fetch(
          `https://rickandmortyapi.com/api/character/${id}`,
        );

        if (!res.ok) throw new Error("Not found");

        const data = await res.json();
        setCharacter(data);
      } catch {
        setError("Could not load character profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [id]);

  if (loading)
    return (
      <div className="container">
        <p>Loading profile...</p>
      </div>
    );
  if (error)
    return (
      <div className="container">
        <p className="error-message">{error}</p>
      </div>
    );
  if (!character) return null;

  return (
    <div className="container profile-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        &larr; Back to Home
      </button>

      <div className="profile-card">
        <img
          src={character.image}
          alt={character.name}
          className="profile-img"
        />
        <h2>{character.name}</h2>

        <div className="profile-details">
          <p>
            <strong>Status:</strong> {character.status}
          </p>
          <p>
            <strong>Species:</strong> {character.species}
          </p>
          <p>
            <strong>Gender:</strong> {character.gender}
          </p>
          <p>
            <strong>Origin:</strong> {character.origin?.name}
          </p>
          <p>
            <strong>Location:</strong> {character.location?.name}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
