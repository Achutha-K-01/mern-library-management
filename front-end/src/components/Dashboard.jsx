import {FaUser, FaTags } from "react-icons/fa";
import { GiBlackBook    } from "react-icons/gi";

function Dashboard({totalBook, totalCategories, totalAuthors }) {
    const dashboardCards = [
        { title: "Total Books", value: totalBook, icon: GiBlackBook  , color: "#3254b1" },
        { title: "Authors", value: totalAuthors, icon: FaUser, color: "#2e77d6" },
        { title: "Categories", value: totalCategories, icon: FaTags, color: "#3c63cc" },
    ];
   return (
    <div style={{ display: "flex", gap: "40px", padding: "30px" }}>
      {dashboardCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div
            key={index}
            style={{
              backgroundColor: card.color,
              borderRadius: "12px",
              padding: "50px",
              color: "#fff",
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
              gap: "16px",
              boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
            }}
          >
            <Icon size={100} />
            <div>
              <h4 style={{ margin: 0, fontWeight: 600, fontSize: "24px" }}>{card.title}</h4>
              <p style={{ margin: 0, fontSize: "42px", fontWeight: 400 }}>
                {card.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Dashboard;