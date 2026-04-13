import { useState, useEffect, useRef } from "react";
import axios from "axios"
import { Link } from "react-router-dom";

function Dropdown() {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState([]);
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
    axios.get("http://localhost:3000/api/books/category")
      .then(res => setCategory(res.data.data))
  },[]);

  function handleClick() {
    setOpen(false);

  }
  return (
    <div className="dropdown" ref={dropdownRef}>
      <button style={{cursor: "pointer"}}
        className="dropdown-btn"
        onClick={() => setOpen(!open)}
      >
        Categories ▾
      </button>

      {open && (
        <ul className="dropdown-menu">
          {category.map((cat, idx) => (
            <li key={idx} onClick={handleClick}>
              <Link style={{width: "100%",display: "block"}} to={`/category/${encodeURIComponent(cat)}`}>
                {cat}
              </Link>
            </li>
          ))}
        </ul>
      )}

    </div>
  );
}

export default Dropdown;
