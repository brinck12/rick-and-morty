import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Home() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentUrl, setCurrentUrl] = useState(
    "https://rickandmortyapi.com/api/character/",
  );
  const [nextUrl, setNextUrl] = useState(null);
  const [prevUrl, setPrevUrl] = useState(null);

  useEffect(() => {
    const loadCharacters = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(currentUrl);

        if (res.status === 404) {
          // nincs találat
          setCharacters([]);
          setNextUrl(null);
          setPrevUrl(null);
        } else if (!res.ok) {
          throw new Error("Fetch failed");
        } else {
          const json = await res.json();
          setCharacters(json.results);
          setNextUrl(json.info.next);
          setPrevUrl(json.info.prev);
        }
      } catch {
        setError("Failed to load characters");
      }

      setLoading(false);
    };

    // Karakterek betöltése, ha a currentUrl megváltozik
    loadCharacters();
  }, [currentUrl]);

  const handleSearch = (e) => {
    const newSearchTerm = e.target.value;
    setSearchTerm(newSearchTerm);
    if (newSearchTerm) {
      setCurrentUrl(
        `https://rickandmortyapi.com/api/character/?name=${newSearchTerm}`,
      );
    } else {
      setCurrentUrl(`https://rickandmortyapi.com/api/character/`);
    }
  };

  return (
    <div className="container">
      <h2>Rick and Morty Characters</h2>

      <div className="controls">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <p>Loading characters...</p>
      ) : (
        <>
          <table className="character-table">
            <thead>
              <tr>
                <th>Avatar</th>
                <th>Name</th>
                <th>Species</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {characters.length > 0 ? (
                characters.map((char) => (
                  <tr key={char.id}>
                    <td>
                      <img
                        src={char.image}
                        alt={char.name}
                        className="avatar-img"
                      />
                    </td>
                    <td>
                      <Link to={`/profile/${char.id}`}>{char.name}</Link>
                    </td>
                    <td>{char.species}</td>
                    <td>{char.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">
                    No characters found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="pagination">
            <button onClick={() => setCurrentUrl(prevUrl)} disabled={!prevUrl}>
              Previous
            </button>
            <button onClick={() => setCurrentUrl(nextUrl)} disabled={!nextUrl}>
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
