import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("harry potter");

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?q=${search}`
      );
      const data = await res.json();
      setBooks(data.docs.slice(0, 12)); // เอาแค่ 12 เล่ม
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchBooks();
  };

  return (
    <div className="container">
      <h1>📚 Book Frontend</h1>

      <form onSubmit={handleSubmit} className="search-box">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search book..."
        />
        <button type="submit">Search</button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid">
          {books.map((book, index) => (
            <div className="card" key={index}>
              {book.cover_i ? (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={book.title}
                />
              ) : (
                <div className="no-image">No Image</div>
              )}
              <h3>{book.title}</h3>
              <p>{book.author_name?.[0]}</p>
              <p>First Publish: {book.first_publish_year}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;