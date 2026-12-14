import type { ReactNode } from "react";

import { Navigate }
    from "react-router-dom";

import { useCurrentUser }
    from "../../hooks/auth/useCurrentUser";

interface Props {
    children: ReactNode;
}

const ProtectedRoute = ({
    children
}: Props) => {

    const {
        data: user,
        isLoading
    } = useCurrentUser();

    if (isLoading) {

        return (
            <h2>
                Checking authentication...
            </h2>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;