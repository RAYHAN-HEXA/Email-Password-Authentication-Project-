import React, { useState } from 'react';
import { auth } from '../../Firebase/firebase.config';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link } from 'react-router';


const Register = () => {
    const [error,setError] = useState(null)
    const [success , setSuccess ] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const handleShowPassword = ( event)=>{
      event.preventDefault();
      setShowPassword(!showPassword)
 
    }
    const handleRegister = (event)=>{
        
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;
        const terms = event.target.terms.checked;
        const name = event.target.name.value;
        const photo = event.target.photo.value;
       console.log("clicked:",email,password,terms,name,photo);
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if(!regex.test(password)){
      
      setError("“Password must be at least 8 characters and include lowercase, uppercase, and number.”");
      return;



    }



    //    reset status : success or error 

    setError('');
    setSuccess(false)

    if(!terms){
      setError("You must accept the terms and conditions");
      return;
    }
    



       createUserWithEmailAndPassword(auth, email, password)
        .then(result =>{
            console.log(result.user)
            setSuccess(true)
            event.target.reset();
            // Update User Profile  //
  const profile = { 
    displayName : name,
    photoURL : photo



  }
  updateProfile(result.user,profile)
  .then(()=>{

  })
  .then(error =>{
    console.log(error.message)

  })

            // Email verification//
            sendEmailVerification(result.user)
            .then( () =>{
            alert("Please verify your email address. A verification email has been sent to your inbox.")
            })
        })
        .catch(error=>{
 console.log(error.message)
 setError(error.message)
        })

      

    }
    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col ">
    <div className="text-center lg:text-left">
      <h4 className="text-5xl font-bold">Register</h4>
      
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
      <form onSubmit={handleRegister} >
          <fieldset className="fieldset">
          <label className="label">Name</label>
          <input  type="text" name='name' className="input" placeholder="Name" />
          <label className="label">Photo</label>
          <input  type="text" name='photo' className="input" placeholder="Photo" />
          <label className="label">Email</label>
          <input  type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
        <div className='relative' >
            <input   type={showPassword?'password':'text'} className="input" name ='password' placeholder="Password" />
           <button onClick={handleShowPassword} className=" btn btn-xs absolute right-2 top-2">{showPassword ?<FaEyeSlash />:  <FaEye />}</button>
        </div>
        <div>
         <label >
           <input 
           type="checkbox" 
           name='terms'
           
           defaultChecked className="checkbox checkbox-error" />
           Accept terms and conditions
         </label>
        </div>
          <div><a className="link link-hover">Forgot password?</a></div>
          <p>Already have an account? <Link to='/login' className='
          text-pink-700' >Please Login</Link></p>


          <button  className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        {
            success && <p className='text-green-700' >Sucesfully loged In</p>
        }
          {
        error && <p className='text-red-800' >{error}</p>
      }
      </form>
    
      </div>
    </div>
  </div>
</div>
    );
};

export default Register;