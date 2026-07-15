import {createUserWithEmailAndPassword, FacebookAuthProvider, GithubAuthProvider, GoogleAuthProvider, sendEmailVerification, sendPasswordResetEmail, signInWithPopup, updateProfile } from "firebase/auth";
import React, { useRef, useState } from 'react';
import { auth } from "../../Firebase/Firebase.config";
import { FaEye, FaEyeSlash, FaFacebook, FaGithub, FaGoogle } from "react-icons/fa";
import { Link } from "react-router";
import { FcGoogle } from "react-icons/fc";



const googleProvider=new GoogleAuthProvider();
const faceBookProvider=new FacebookAuthProvider();
const gitHubProvider=new GithubAuthProvider();


const Register = () => {

    const[success, setSuccess]=useState(false);
    const[error, setError]=useState('');
    const[showPassword, setShowPassword]=useState(false);
    const emailRef=useRef();

const handleRegister=e=>{
    e.preventDefault();

const name=e.target.name.value;
const photo=e.target.photo.value;
const email=e.target.email.value;
const password=e.target.password.value;
const terms=e.target.terms.checked;

console.log(email, password, name, photo, terms);

// default setSuccess and setError
setSuccess(false);
setError('');


// fill the checkbox

if(!terms){
    setError('Do you accept our all terms & conditions?');
    return;
}

//password check with regex

const passwordLength=/^.{8,}$/;
const passwordCase=/^(?=.*[a-z])(?=.*[A-Z]).+$/;
const passwordSpecialCharacter=/^(?=.*[!@#$%^&*(),.?":{}|<>]).+$/;

if(!passwordLength.test(password)){
    setError('Password must be at least 8 characters long.');
    return;
}
else if(!passwordCase.test(password)){
    setError('Password must contain at least one uppercase letter and one lowercase letter.');
    return;
}
else if(!passwordSpecialCharacter.test(password)){
    setError('Password must contain at least one special character.');
    return;
}


// email and password auth

createUserWithEmailAndPassword(auth, email, password)
.then(result=>{
    console.log(result.user);

    const profile={
        displayName: name,
        photoURL: photo
    }

    // update profile
    return updateProfile(result.user, profile)
    .then(()=>{
        console.log('profile updated');

        // email verification
        return sendEmailVerification(result.user)
        .then(()=>{
            alert('please verify your email address');
            setSuccess(true);
            e.target.reset();
        })
    })
})
.catch(error=>{
    console.log(error);
    setError(error.message);
})

}

// toggle password
const handleShowPassword=()=>{
setShowPassword(!showPassword)
}


// forgot password

const handleForgotPassword=()=>{
    
    const email=emailRef.current.value;

    if(!email){
        alert('Please enter your email address first.');
        return;
    }
    sendPasswordResetEmail(auth, email )
    .then(()=>{
        alert('check your email')
    })
    .catch(error=>{
        console.log(error.message);
    })
}

// sign in with google handler

const handleSignInWithGoogle=()=>{
    console.log('sign in with google');
    signInWithPopup(auth, googleProvider)
    .then(result=>{
        console.log(result.user);
    })
    .catch(error=>{
        console.log(error);
    })
}

// sign in with facebook

const handleSignInWithFacebook=()=>{
    console.log('sign in with Facebook');

    signInWithPopup(auth, faceBookProvider)
    .then(result=>{
        console.log(result.user);
    })
    .catch(error=>{
        console.log(error.message);
    })
}

// sign in with GitHub handler

const handleSignInWithGitHub=()=>{
    console.log('sign in with GitHub');
    signInWithPopup(auth, gitHubProvider)
    .then(result=>{
        console.log(result.user);
    })
    .catch(error=>{
        console.log(error);
    })
}
    return (
       <div className="hero bg-base-200 min-h-screen">
  <div>
    <div className="text-center lg:text-left my-6">
      <h1 className="text-5xl font-bold">Register now!</h1>
     
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">

        {/* register form */}
        <form onSubmit={handleRegister}>
            <fieldset className="fieldset">

                {/* user name */}
          <label className="label">Name</label>
          <input type="text" className="input" placeholder="Your Name" name='name' required />

          {/* user photo */}
          <label className="label">URL</label>
          <input type="text" className="input" placeholder="Photo URL" name='photo' required />

          {/* user email */}
          <label className="label">Email</label>
          <input ref={emailRef} type="email" className="input" placeholder="Your Email" name='email' required  />

          {/* password */}
          <div className="relative">
            <label className="label">Password</label>
          <input type={showPassword? 'text' : 'password'} className="input" placeholder="Your Password" name='password' required />
          <button type="button" onClick={handleShowPassword} className="absolute top-8 right-4">{ showPassword? <FaEye></FaEye>: <FaEyeSlash></FaEyeSlash> }</button>
          </div>

          {/* terms checkbox */}
          <label className="label">
    <input type="checkbox" className="checkbox" name="terms" />
    Accept our all terms & conditions.
  </label>

          {/* forgot password */}
          <div onClick={handleForgotPassword} type='button'><a className="link link-hover">Forgot password?</a></div>
          {
            success && <p className="text-green-600 font-bold">Successfully register</p>
          }
          {
            error && <p className="text-red-500 font-bold">{error}</p>
          }
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        </form>

        {/* go to login */}
        <div><p>You already have an account? Please <Link className="text-blue-500 font-bold underline"  to='/login'>LogIn</Link> </p></div>

        {/* sign in with google */}
        <div className="text-center">
            <button onClick={handleSignInWithGoogle} className="btn btn-xs sm:btn-sm lg:btn-md"> <FcGoogle></FcGoogle> Sign In With Google</button>
        </div>

        {/* sign in with facebook */}
         <div className="text-center">
            <button onClick={handleSignInWithFacebook} className="btn btn-xs sm:btn-sm lg:btn-md"> <FaFacebook></FaFacebook> Sign In With facebook</button>
        </div>

        {/* sign in with gitHub */}
        <div className="text-center">
            <button onClick={handleSignInWithGitHub} className="btn btn-xs sm:btn-sm lg:btn-md"> <FaGithub></FaGithub> Sign In With GitHub</button>
        </div>
      </div>
    </div>
  </div>
</div>
    );
};

export default Register;