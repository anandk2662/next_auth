"use client";
import React,{useEffect, useState} from "react"
import axios from "axios";
import { toast } from "react-hot-toast";
import {useRouter} from "next/navigation";
import Link from "next/link";
export default function SignupPage(){
  const router=useRouter()
  const[user,setUser]=useState({
    email:"",
    password:"",
    username:""
  })
  const[buttonDisabled,setButtonDisabled]=useState(false)
  const[loading,setLoading]=useState(false)
  useEffect(()=>{
    if(user.email.length>0 && user.username.length>0 && user.password.length>0){
      setButtonDisabled(false)
    }else{
      setButtonDisabled(true)
    }
  },[user])
  const onSignup=async()=>{
    try {
      setLoading(true)
      const response=await axios.post("/api/users/signup",user)
      console.log("SignUp success",response.data)
      toast.success("signup successful!")
      router.push("/")
    } catch (error:any) {
      console.log("signup failed")
      toast.error(error.message)
    }
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className={`${loading?"text-green-500":"text-white"}`} >{loading ? "processing":"Signup"}</h1>
      <hr />
      <label htmlFor="username">username</label>
      <input  type="text" id="username" className="border rounded p-2 border-gray-300 focus:outline-none focus:border-gray-600 text-black bg-white" placeholder="enter username" value={user.username} onChange={e=>setUser({...user,username:e.target.value})}/>
      <label htmlFor="email">email</label>
      <input type="email" id="email" placeholder="enter email" className="border rounded p-2 border-gray-300 focus:outline-none focus:border-gray-600 text-black bg-white"value={user.email} onChange={e=>setUser({...user,email:e.target.value})}/>
      <label htmlFor="password">password</label>
      <input type="password" id="password" placeholder="enter password" className="border rounded p-2 border-gray-300 focus:outline-none focus:border-gray-600 text-black bg-white" value={user.password} onChange={e=>setUser({...user,password:e.target.value})}/>
      <button disabled={buttonDisabled} onClick={onSignup} className={`px-2 py-2 mt-2 ${buttonDisabled?"bg-red-500":"bg-blue-700 transition-all duration-150 active:scale-95 active:bg-blue-800  hover:shadow-blue-500 hover:shadow-md"} rounded-3xl cursor-pointer `}>
        {buttonDisabled?"enter all fields":"Sign Up"}
      </button>
      <Link href={'/login'}>visit login page</Link>
    </div>
  )
}
