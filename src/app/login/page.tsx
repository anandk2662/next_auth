"use client";
import React,{useEffect, useState} from "react"
import axios from "axios";
import { toast } from "react-hot-toast";
import {useRouter} from "next/navigation";
import Link from "next/link";

export default function LoginPage(){
  const router=useRouter()
  const[user,setUser]=useState({
    email:"",
    password:""
  })
  const[buttonDisabled,setButtonDisabled]=useState(false)
  const[loading,setLoading]=useState(false)
  useEffect(()=>{
    if(user.email.length>0 && user.password.length>0){
      setButtonDisabled(false)
    }else{
      setButtonDisabled(true)
    }
  },[user])
  const onLogin=async()=>{
    try {
      setLoading(true)
      const response=await axios.post("/api/users/login",user)
      console.log("Login success",response.data)
      toast.success("Login successful!")
      router.push("/profile")
    } catch (error:any) {
      console.log("Login failed")
      toast.error(error.response?.data?.error || "Login failed")
    }finally{
      setLoading(false)
    }
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className={`${loading?"text-green-500":"text-white bold text-2xl"}`} >{loading ? "processing":"Login"}</h1>
      <hr />
      <label htmlFor="email" className="mt-2">email</label>
      <input type="email" id="email" placeholder="enter email" className="border my-2 rounded p-2 border-gray-300 focus:outline-none focus:border-gray-600 text-black bg-white"value={user.email} onChange={e=>setUser({...user,email:e.target.value})}/>
      <label htmlFor="password">password</label>
      <input type="password" id="password" placeholder="enter password" className="my-2 border rounded p-2 border-gray-300 focus:outline-none focus:border-gray-600 text-black bg-white" value={user.password} onChange={e=>setUser({...user,password:e.target.value})}/>
      <button disabled={buttonDisabled || loading} onClick={onLogin} className={`px-2 py-2 mt-2 my-4 ${buttonDisabled?"bg-red-500":"bg-blue-700 transition-all duration-150 active:scale-95 active:bg-blue-800  hover:shadow-blue-500 hover:shadow-md"} rounded-3xl cursor-pointer `}>
        {buttonDisabled?"enter all fields":"Login"}
      </button>
      <Link href={'/signup'}>visit sign up page</Link>
    </div>
  )
}
