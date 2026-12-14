import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Login
    from "../pages/Login/Login";

import CompleteProfile
    from "../pages/CompleteProfile/CompleteProfile";

import Home
    from "../pages/Home/Home";

import Products
    from "../pages/Products/Products";

import Cart
    from "../pages/Cart/Cart";

import Wishlist
    from "../pages/Wishlist/Wishlist";

import Profile
    from "../pages/Profile/Profile";

import ProtectedRoute
    from "../Compoenents/ProtectedRoute/ProtectedRoute";

const AppRoutes = () => {

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/complete-profile"
                    element={
                        <ProtectedRoute>
                            <CompleteProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/home"
                    element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/products"
                    element={
                        <ProtectedRoute>
                            <Products />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/wishlist"
                    element={
                        <ProtectedRoute>
                            <Wishlist />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
};

export default AppRoutes;