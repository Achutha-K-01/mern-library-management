import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  FaBriefcase,      // Business
  FaChild,          // Children
  FaUtensils,       // Cooking
  FaGraduationCap,  // Education
  FaRocket,         // Entrepreneurship
  FaLeaf,           // Environment
  FaBookOpen,       // Fiction
  FaHeartbeat,      // Health
  FaLandmark,       // History
  FaPenFancy,       // Literature
  FaFeatherAlt,     // Poetry
  FaBrain,          // Psychology
  FaFlask,          // Science
  FaOm,             // Spirituality
  FaLaptopCode,      // Technology
  FaChevronLeft,
  FaChevronRight
} from "react-icons/fa";


const bookCategories = [
  { name: "Science", icon: FaFlask },
  { name: "Technology", icon: FaLaptopCode },  
  { name: "Business", icon: FaBriefcase },
  { name: "Children", icon: FaChild },
  { name: "Cooking", icon: FaUtensils },
  { name: "Education", icon: FaGraduationCap },
  { name: "Entrepreneurship", icon: FaRocket },
  { name: "Environment", icon: FaLeaf },
  { name: "Fiction", icon: FaBookOpen },
  { name: "Health", icon: FaHeartbeat },
  { name: "History", icon: FaLandmark },
  { name: "Literature", icon: FaPenFancy },
  { name: "Poetry", icon: FaFeatherAlt },
  { name: "Psychology", icon: FaBrain },
  { name: "Spirituality", icon: FaOm },
];

export default function CategoryWindow() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    const scrollAmount = 260;
    scrollRef.current.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div style={{
      position: "sticky",
      top: 50,
      zIndex: 10,
      height: "76px", backgroundColor: "#e7eaed"
    }}>
      <div style={{ position: "relative" }}>
        {/* Navigation Buttons */}
        <button
          onClick={() => scroll("prev")}
          style={navButtonStyle("left")}
        >
          <FaChevronLeft />
        </button>

        <button
          onClick={() => scroll("next")}
          style={navButtonStyle("right")}
        >
          <FaChevronRight />
        </button>

        {/* Scrollable Grid */}
        <div
          ref={scrollRef}
          style={{
            overflowX: "auto",
            overflow: "hidden",
            display: "grid",
            gridAutoFlow: "column",
            gridAutoColumns: "180px",
            gap: "16px",
            padding: "10px 40px",
            scrollBehavior: "smooth",
          }}
        >
          {bookCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link key={index} style={{width: "100%",display: "block"}} to={`/category/${encodeURIComponent(category.name)}`}>
              <div
                key={index}
                style={{
                  background: "#bfd0e6",
                  borderRadius: "8px",
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  cursor: "pointer",
                  boxShadow: "0px 2px 5px rgba(30, 58, 138, 0.15)",
                  transition: "transform 0.25s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-4px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <Icon size={22} color="#1E3A8A" />
                <span
                  style={{
                    fontWeight: 600,
                    fontSize: "14px",
                    color: "#1F2937",
                  }}
                >
                  {category.name}
                </span>
              </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* Button styles */
const navButtonStyle = (position) => ({
  position: "absolute",
  top: "50%",
  [position]: "5px",
  transform: "translateY(-50%)",
  background: "#1E3A8A",
  color: "#fff",
  border: "none",
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  boxShadow: "0 6px 14px rgba(30, 58, 138, 0.3)",
  zIndex: 10,
});
