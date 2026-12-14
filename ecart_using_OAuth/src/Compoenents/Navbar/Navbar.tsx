import { Link, useNavigate } from "react-router-dom";

import { useCurrentUser } from "../../hooks/auth/useCurrentUser";
import { useLogout } from "../../hooks/auth/useLogout";

import "./Navbar.css";

const Navbar = () => {
    const navigate = useNavigate();

    const { data: user } = useCurrentUser();

    const logoutMutation = useLogout();

    const handleLogout = () => {
        logoutMutation.mutate();
    };

    return (
        <nav className="navbar">

            <div className="navbar-logo">
                <Link to="/home">
                    E-Cart
                </Link>
            </div>

            <div className="navbar-links">

                <Link to="/home">
                    Home
                </Link>

                <Link to="/products">
                    Products
                </Link>

                <Link to="/cart">
                    Cart
                </Link>

                <Link to="/wishlist">
                    Wishlist
                </Link>

                <Link to="/profile">
                    Profile
                </Link>

            </div>

            <div className="navbar-user">

                {user?.picture && (
                    <img
                        src={user.picture}
                        alt="Profile"
                        className="navbar-profile-image"
                    />
                )}

                <span>
                    {user?.name}
                </span>

                <button
                    onClick={handleLogout}
                    disabled={logoutMutation.isPending}
                >
                    {logoutMutation.isPending
                        ? "Logging out..."
                        : "Logout"}
                </button>

            </div>

        </nav>
    );
};

export default Navbar;