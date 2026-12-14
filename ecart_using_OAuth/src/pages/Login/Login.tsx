import "./Login.css";

const Login = () => {

    const handleGoogleLogin = () => {

        window.location.href =
            `${import.meta.env.VITE_API_URL}/oauth2/authorization/google`;
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <h1>E-Cart</h1>

                <p>
                    Login to continue shopping
                </p>

                <button
                    onClick={handleGoogleLogin}
                >
                    Continue with Google
                </button>

            </div>

        </div>
    );
};

export default Login;