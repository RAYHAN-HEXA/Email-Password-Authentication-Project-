import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import { auth } from '../../Firebase/firebase.config';

const Login = () => {
    const [error,setError] = useState(null)
    const emailRef = useRef();

    const handleLogin = (e)=>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log("Login clicked:",email,password);
       setError('') // reset error message before login attempt

        signInWithEmailAndPassword(auth,email,password)
        .then(result => {
            console.log(result);
            if(!result.user.emailVerified
){
    alert("Please verify your email address before logging in. A verification email has been sent to your inbox.")
}
            
        
    })
    .catch(error =>{
        console.log(error.message);
        setError(error.message)
    })
}
const handleForgotPassword = (e)=>{
    e.preventDefault();
   
    const email = emailRef.current.value;
     console.log("Forgot password clicked",email);
    sendPasswordResetEmail(auth,  email)
    .then(() => {
        alert("Password reset email sent. Please check your inbox.")
        

    })
    .catch((error)=>{
            console.log(error.message);
            setError(error.message)
        })
}
    return (
       <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
     
      
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl text-center">
      <div className="card-body">
         <h1 className="text-3xl font-bold">Login now!</h1>
        <form onSubmit={handleLogin}  >

          <fieldset className="fieldset">
          <label className="label">Email</label>
          <input
           type="email" name='email'
           
           ref={emailRef}
            className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password"
           name='password'

           
           className="input" placeholder="Password" />
          <div onClick={handleForgotPassword} ><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
        </form>
        {
            error && <p className='text-red-500 mt-4'>{error}</p>
        }
           <p>New To Our Website? <Link to='/register' className='
          text-green-700' >Please Register</Link></p>
      </div>
    </div>
  </div>
</div>
    );
};

export default Login;