import Navbar from "../../Compoenents/Navbar/Navbar";

import { useCurrentUser }
    from "../../hooks/auth/useCurrentUser";

const Profile = () => {

    const {
        data: user,
        isLoading,
        isError
    } = useCurrentUser();

    if (isLoading) {
        return <h2>Loading profile...</h2>;
    }

    if (isError || !user) {
        return <h2>Please login.</h2>;
    }

    return (
        <>
            <Navbar />

            <main>

                <h1>
                    My Profile
                </h1>

                {user.picture && (
                    <img
                        src={user.picture}
                        alt="Profile"
                        width="100"
                    />
                )}

                <h2>
                    {user.name}
                </h2>

                <p>
                    Email: {user.email}
                </p>

                <p>
                    Provider: {user.provider}
                </p>

                <p>
                    Provider User ID:
                    {" "}
                    {user.providerUserId}
                </p>

                <p>
                    Last Login:
                    {" "}
                    {user.lastLogin}
                </p>

            </main>
        </>
    );
};

export default Profile;