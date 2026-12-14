import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { useCurrentUser }
    from "../../hooks/auth/useCurrentUser";

const CompleteProfile = () => {

    const navigate = useNavigate();

    const {
        data: user,
        isLoading,
        isError
    } = useCurrentUser();

    const [name, setName] =
        useState("");

    const [email, setEmail] =
        useState("");

    useEffect(() => {

        if (user) {

            setName(user.name);
            setEmail(user.email);

        }

    }, [user]);

    if (isLoading) {
        return <h2>Loading profile...</h2>;
    }

    if (isError || !user) {

        return (
            <div>

                <h2>
                    Please login first.
                </h2>

                <button
                    onClick={() =>
                        navigate("/login")
                    }
                >
                    Login
                </button>

            </div>
        );
    }

    const handleContinue = () => {

        navigate("/home");
    };

    return (
        <div className="profile-form">

            <h1>
                Complete Your Profile
            </h1>

            {user.picture && (
                <img
                    src={user.picture}
                    alt="Profile"
                    width="80"
                />
            )}

            <div>

                <label>
                    Name
                </label>

                <input
                    value={name}
                    onChange={(event) =>
                        setName(event.target.value)
                    }
                />

            </div>

            <div>

                <label>
                    Email
                </label>

                <input
                    value={email}
                    onChange={(event) =>
                        setEmail(event.target.value)
                    }
                />

            </div>

            <button
                onClick={handleContinue}
            >
                Continue Shopping
            </button>

        </div>
    );
};

export default CompleteProfile;