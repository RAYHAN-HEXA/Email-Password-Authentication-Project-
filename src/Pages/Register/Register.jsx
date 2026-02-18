import React, { useState } from 'react';
import { auth } from '../../Firebase/firebase.config';
import { createUserWithEmailAndPassword } from 'firebase/auth';


const Register = () => {
    const [error,setError] = useState(null)
    const [success , setSuccess ] = useState(false)
    const handleRegister = (event)=>{
        
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;
       console.log("clicked:",email,password);
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if(!regex.test(password)){
      
      setError("“Password must be at least 8 characters and include lowercase, uppercase, and number.”");
      return;



    }



    //    reset status : success or error 

    setError('');
    setSuccess(false)
    



       createUserWithEmailAndPassword(auth, email, password)
        .then(result =>{
            console.log(result.user)
            setSuccess(true)
            event.target.reset();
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
          <label className="label">Email</label>
          <input  type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input   type="password" className="input" name ='password' placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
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