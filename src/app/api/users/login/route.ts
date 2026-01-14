import {connect} from "@/dbConfig/dbConfig"
import User from "@/models/useModel"
import { NextResponse,NextRequest } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

connect()

export async function POST(request:NextRequest){
    try {
        const reqBody=await request.json()
        const {email,password}=reqBody

        console.log(reqBody)
        if(!email || !password){
            return NextResponse.json({error:"please provide both email and password"},{status:400})
        }

        const existingUser=await User.findOne({email:email})
        if(!existingUser){
            return NextResponse.json({error:"user does not exist please sign Up"},{status:400})
        }
        if (existingUser){const passverify=await bcrypt.compare(password,existingUser.password)
        if(!passverify){
            return NextResponse.json({error:"wrong password!"},{status:400})
        }

        const tokenData={
            id:existingUser._id,
            username:existingUser.username,
            email:existingUser.email
        }
        const token=jwt.sign(tokenData,process.env.TOKEN_SECRET!,{expiresIn:"1d"})

        const response=NextResponse.json({
            message:"Login in successful",
            success:true
        },{status:200})
        response.cookies.set("token",token,{
            httpOnly:true,
            
        })
        return response}else{
    return NextResponse.json(
        { error: "user does not exist please sign up" },
        { status: 400 }
        )
        }

    } catch (error) {
        console.error(error)
    return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
        )
    }
}
