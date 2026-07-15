import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import React, { useRef, useState } from "react";
import { auth } from "../../Firebase/Firebase.config";
import {
  GithubAuthProvider,
  GoogleAuthProvider,
} from "firebase/auth/web-extension";
import { Link } from "react-router";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash, FaGithub } from "react-icons/fa";

const googleProvider = new GoogleAuthProvider();
const gitHubProvider = new GithubAuthProvider();

const Login = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);

    // default setError and setSuccess
    setSuccess(false);
    setError("");

    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        setSuccess(true);
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
      });

    e.target.reset();
  };

  // toggle password
  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  // forgot password

  const handleForgotPassword = () => {
    const email = emailRef.current.value;

    if (!email) {
      alert("Please enter your email address first.");
      return;
    }
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("check your email");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  // sign in with google handler

  const handleSignInWithGoogle = () => {
    console.log("sign in with google");
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // sign in with GitHub handler

  const handleSignInWithGitHub = () => {
    console.log("sign in with GitHub");
    signInWithPopup(auth, gitHubProvider)
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleSignOut=()=>{
    console.log('signOut');
    signOut(auth)
    .then(()=>{
        alert('You are SignOut from the Account.')
    })
    .catch(error=>{
        console.log(error);
    })
  }
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div>
        <div className="text-center lg:text-left my-5">
          <h1 className="text-5xl font-bold">Login now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">

            {/* signout btn */}
            <div  className="text-end"><Link to='/' onClick={handleSignOut} className="btn font-bold text-red-500 ">SignOut</Link></div>

            {/* login form */}
            <form onSubmit={handleLogin}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  ref={emailRef}
                  type="email"
                  className="input"
                  placeholder="Email"
                  name="email"
                  required
                />
                {/* password */}
                <div className="relative">
                  <label className="label">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="input"
                    placeholder="Your Password"
                    name="password"
                    required
                  />
                  <button
                    type="button"
                    onClick={handleShowPassword}
                    className="absolute top-8 right-4"
                  >
                    {showPassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>}
                  </button>
                </div>

                {/* forgot password */}
                <div onClick={handleForgotPassword} type="button">
                  <a className="link link-hover">Forgot password?</a>
                </div>
                {success && (
                  <p className="text-green-600 font-bold">
                    Successfully Logged In
                  </p>
                )}
                {error && <p>{error}</p>}
                <button className="btn btn-neutral mt-4">Login</button>
              </fieldset>
            </form>

            {/* go to login */}
            <div>
              <p>
                You don't have an account? Please{" "}
                <Link
                  className="text-blue-500 font-bold underline"
                  to="/register"
                >
                  Register
                </Link>{" "}
              </p>
            </div>

            {/* sign in with google */}
            <div className="text-center">
              <button
                onClick={handleSignInWithGoogle}
                className="btn btn-xs sm:btn-sm lg:btn-md"
              >
                {" "}
                <FcGoogle></FcGoogle> Sign In With Google
              </button>
            </div>

            {/* sign in with gitHub */}
            <div className="text-center">
              <button
                onClick={handleSignInWithGitHub}
                className="btn btn-xs sm:btn-sm lg:btn-md"
              >
                {" "}
                <FaGithub></FaGithub> Sign In With GitHub
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
