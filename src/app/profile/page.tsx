"use client";
import axios from "axios"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import toast from "react-hot-toast"

const profile = () => {
  const router=useRouter()
  const[data,setData]=useState("")

  const getUserDetails=async()=>{
    try {
      const res=await axios.get("/api/users/me")
      console.log(res.data.data);
      setData(res.data.data._id)
    } catch (error:any) {
      console.log(error.message)
      toast.error(error.response?.data?.error || "cannot fetch profile")
    }
  }
  const logout=async()=>{
    try {
      await axios.get("/api/users/logout")
      toast.success("logout successfull!")
      router.push("/login")
    } catch (error:any) {
      console.log(error.message)
      toast.error(error.response?.data?.error || "logout failed")
      
    }
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile Page</h1>
      <hr/>
      <h2>{data==="" ? "NOTHING":<Link href={`/profile/${data}`}>{data}</Link>}</h2>
      <hr />
      <button className="bg-green-500 mt-4 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-2xl" onClick={getUserDetails}>getProfile</button>
      <button onClick={logout} className="px-4 py-2 mt-2 bg-white text-black rounded-2xl shadow-md active:scale-95 hover:text-xl hover:shadow-white/35">Logout</button>

    </div>
  )
}

export default profile
