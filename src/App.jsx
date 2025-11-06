import { useState } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);

  const fetchImages = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
    const URL = `https://api.unsplash.com/search/photos?page=1&query=${query}&per_page=12&client_id=${API_KEY}`;

    try {
      const res = await axios.get(URL);
      setImages(res.data.results);
    } catch (err) {
      console.error("Error fetching images:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
        Domain-Based Image Search (Unsplash API)
      </h1>

      <form onSubmit={fetchImages} className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Enter domain (e.g., sports, travel, food)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border border-gray-300 rounded-l-lg p-2 w-64 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 rounded-r-lg hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {images.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((img) => (
            <div
              key={img.id}
              className="rounded overflow-hidden shadow-md hover:shadow-lg"
            >
              <img
                src={img.urls.small}
                alt={img.alt_description}
                className="w-full h-48 object-cover hover:scale-105 transition-transform duration-200"
              />
              <p className="text-center text-sm text-gray-600 p-2">
                {img.alt_description || "Untitled"}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">
          No images yet. Try searching for something!
        </p>
      )}
    </div>
  );
}

export default App;
