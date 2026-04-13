import { useState, useEffect, useRef } from "react";
import axios from "axios"
import { Link } from "react-router-dom";

function AuthorsDropDown() {
  const [open, setOpen] = useState(false);
  const [authors, setAuthors] = useState([]);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    axios.get("http://localhost:3000/api/books/authors")
      .then(res => setAuthors(res.data.data))
  })

  function handleClick() {
    setOpen(false);

  }
  return (
    <div className="dropdown" ref={dropdownRef}>
      <button
        className="dropdown-btn" style={{cursor: "pointer"}}
        onClick={() => setOpen(!open)}
      >
        Authors ▾
      </button>

      {open && (
        <ul className="dropdown-menu">
          {authors.map((author, idx) => (
            <li key={idx} onClick={handleClick}>
              <Link style={{width: "100%",display: "block"}}to={`/author/${encodeURIComponent(author)}`}>
                {author}
              </Link>
            </li>
          ))}
        </ul>
      )}

    </div>
  );
}

export default AuthorsDropDown;
