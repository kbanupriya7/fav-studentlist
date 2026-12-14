import { Link } from "react-router-dom";
import { useContext } from "react";
import { StudentContext } from "../context/StudentContextValue";

function Navbar() {
    const { favourites } = useContext(StudentContext);

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                Student List
            </Link>

            <div className="nav-links">
                <Link to="/">
                    All Students
                </Link>

                <Link to="/favourites">
                    Favourites
                    <span className="favourite-count">
                        {favourites.length}
                    </span>
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;