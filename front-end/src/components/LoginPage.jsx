import axios from 'axios';
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom';


function LoginForm({ loginFormData, handleLoginChange, setPage, setIsLoggedIn }) {
    const navigate = useNavigate();
    async function handleLogin(e) {
        e.preventDefault();
        console.log(loginFormData);
        await axios.post("http://localhost:3000/api/auth/login", loginFormData)
            .then(res => {
                console.log(res.data.user);
                sessionStorage.setItem("user", JSON.stringify(res.data.user));
                toast.success(res.data.msg, {
                    duration: 1000,
                    style: {
                        position: "relative",
                        marginTop: "20px",
                        marginRight: "-900px"
                    }
                });
                setTimeout(() => {
                    navigate("/home");
                    setIsLoggedIn(true);
                },1500)
            })
            .catch(err => {
                if (err.response && err.response.status === 401) {
                    toast.error(err.response.data.msg, {
                        style: {
                            background: "#b91c1c",
                            color: "#ffffff",
                            fontWeight: "500",
                            borderRadius: "8px",
                            position: "relative",
                            marginTop: "20px",
                            marginRight: "-900px"
                        }
                    });
                }
            });
    }

    return (
        <div className="login-container">
            <h2>Login</h2>

            <input type="email" name="email" value={loginFormData.email} onChange={handleLoginChange} placeholder="Email Address" />
            <input type="password" name="password" value={loginFormData.password} onChange={handleLoginChange} placeholder="Password" />

            <button onClick={handleLogin}>Login</button>

            <div className="login-footer">
                <p>
                    Don’t have an account?{" "}
                    <span onClick={() => setPage("signin")} style={{ cursor: "pointer" }}>
                        Sign up
                    </span>
                </p>
            </div>
        </div>
    );
}

function SigninForm({ signinFormData, handleChange, setPage }) {

    async function handleSignin(e) {
        e.preventDefault();
        console.log(signinFormData);
        await axios.post("http://localhost:3000/api/auth/signup", signinFormData)
            .then(res => {
                console.log(res);
                toast.success("Account Created Successfully", {
                    style: {
                        fontWeight: "500",
                        borderRadius: "8px",
                        position: "relative",
                        marginTop: "20px",
                        marginRight: "-900px"
                    }
                });
                setTimeout(() => {
                    setPage("login");
                }, 3000)
            })
            .catch(err => {
                if (err.response && err.response.status === 400) {
                    toast.error(err.response.data.msg, {
                        style: {
                            background: "#b91c1c",
                            color: "#ffffff",
                            fontWeight: "500",
                            borderRadius: "8px",
                            position: "relative",
                            marginTop: "20px",
                            marginRight: "-900px"
                        }
                    });
                }
            });
    }

    return (
        <div className="signin-container">
            <h2>Sign in</h2>

            <input
                type="text"
                name="name"
                value={signinFormData.name}
                onChange={handleChange}
                placeholder="Enter Name"
            />

            <input
                type="email"
                name="email"
                value={signinFormData.email}
                onChange={handleChange}
                placeholder="Enter Email Address"
            />

            <input
                type="password"
                name="password"
                value={signinFormData.password}
                onChange={handleChange}
                placeholder="Enter Password"
            />

            <button onClick={handleSignin}>Sign in</button>

            <div className="signin-footer">
                <p>
                    Already have an account?{" "}
                    <span onClick={() => setPage("login")} style={{ cursor: "pointer" }}>
                        Login
                    </span>
                </p>
            </div>
        </div>
    );
}

import { GiSpellBook } from "react-icons/gi";
import { useState } from "react";

function LoginPage({ setIsLoggedIn }) {
    const [page, setPage] = useState("login");

    const [signinFormData, setSigninFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loginFormData, setLoginFormData] = useState({
        email: "",
        password: ""
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setSigninFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleLoginChange(e) {
        const { name, value } = e.target;
        setLoginFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    return (
        <div className="login-div">
            <div className="login-page">
                <div
                    style={{
                        width: "60%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center"
                    }}
                >
                    <GiSpellBook style={{ color: "#969494", fontSize: "500px" }} />
                    <h1 style={{ color: "#969494" }}>Library Management System</h1>
                </div>

                {page === "login" ? (
                    <LoginForm setPage={setPage} setIsLoggedIn={setIsLoggedIn} loginFormData={loginFormData} handleLoginChange={handleLoginChange} />
                ) : (
                    <SigninForm
                        signinFormData={signinFormData}
                        handleChange={handleChange}
                        setPage={setPage}
                    />
                )}
            </div>
        </div>
    );
}

export default LoginPage;
