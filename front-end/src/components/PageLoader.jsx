// Loader.js
// import React from "react";
// import "./Loader.css"; // CSS for spinner

const Loader = () => {
  return (
    <div className="loader-overlay">
      <div className="loader"></div>
      <span style={{position: "absolute"}}>Loading..</span>
    </div>
  );
};

export default Loader;
