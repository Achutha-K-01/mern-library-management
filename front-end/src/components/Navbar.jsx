import { GiSpellBook } from "react-icons/gi";
import { RiHome2Line } from "react-icons/ri";
import { MdOutlineCategory } from "react-icons/md";
import { FaFeatherAlt } from "react-icons/fa";
import { MdOutlineBookmarkAdd } from "react-icons/md";
import { Link } from "react-router-dom";
import { IoMdLogOut } from "react-icons/io";
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

import CategoryDropdown from "./CategoryDropDown";
import AuthorsDropDown from "./AuthorsDropDown";


function Navbar({ setIsLoggedIn }) {
    const navigate = useNavigate();

    function handleLogout() {
        toast.success("Logged Out Successful", {
            duration: 1000,
            style: {
                fontWeight: "500",
                borderRadius: "8px",
                position: "relative",
                marginTop: "20px",
            }
        });
        setTimeout(() => {
            sessionStorage.clear();
            setIsLoggedIn(false)
            navigate("/login")
        }, 1200)

    }
    return (
        <>
            <nav>
                <div style={{ display: "flex", alignItems: "center" }}>
                    <GiSpellBook style={{ fontSize: "32px", marginTop: "-8px" }} />
                    <h2>Library Management System</h2>
                </div>
                <div style={{ width: "38%", display: "flex", alignItems: "center" }}>
                    <ul style={{ width: "100%" }}>
                        <li><Link to="/home"><span style={{ marginTop: "2px", position: "absolute", marginLeft: "-18px" }}><RiHome2Line /></span>Home</Link></li>
                        {/* <li><span style={{ marginTop: "2px", position: "absolute", marginLeft: "-66px" }}><MdOutlineCategory /></span><CategoryDropdown /></li> */}
                        <li><span style={{ marginTop: "2px", position: "absolute", marginLeft: "-56px" }}><FaFeatherAlt /></span><AuthorsDropDown /></li>
                        <li><Link to="/add_book"><span style={{ marginTop: "2px", position: "absolute", marginLeft: "-18px" }}><MdOutlineBookmarkAdd /></span>Add Books</Link></li>
                        <li style={{ cursor: "pointer" }} onClick={handleLogout}><span style={{ marginTop: "2px", position: "absolute", marginLeft: "-18px", cursor: "pointer" }}><IoMdLogOut /></span>Logout</li>
                    </ul>
                </div>
            </nav>
        </>
    )
}

export default Navbar;