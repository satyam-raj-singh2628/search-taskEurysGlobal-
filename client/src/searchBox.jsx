import { useState, useEffect, useRef, useCallback } from "react";
import { debounce } from "./utils/debounce";
import { searchApi } from "./services/api";
import "./App.css";

export default function SearchBox() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const abortRef = useRef(null);

  const fetchResults = useCallback(async (term) => {
    if (abortRef.current) {
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      setLoading(true);

      const data = await searchApi(term, controller.signal);

      setResults(data.results);
      setQuery(data.query);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const debouncedSearch = useCallback(debounce(fetchResults, 400), [
    fetchResults,
  ]);

  useEffect(() => {
    const value = input.trim();

    if (!value) {
      if (abortRef.current) {
        abortRef.current.abort();
      }
      setResults([]);
      setQuery("");
      return;
    }

    debouncedSearch(value);
  }, [input, debouncedSearch]);

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search technologies..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {loading && <p className="loading">Loading...</p>}

      {results.length > 0 ? (
        <ul className="results-list">
          {results.map((item) => (
            <li key={item} className="results-item">
              {item}
            </li>
          ))}
        </ul>
      ) : query ? (
        <p className="no-results">Element not found</p>
      ) : null}
    </div>
  );
}
