import { NextResponse,NextRequest } from "next/server";
import pool from "@/lib/db";
import {cookies} from "next/headers";

export const GET = async () => {
    const cookieStore = await cookies();
    const user_id = cookieStore.get("uuid")?.value;
  try {
    if (!user_id) {
      return NextResponse.json({ error: "User ID not found in cookies" }, { status: 400 });
    }
    const [rows] = await pool.query("SELECT * FROM users WHERE uuid = ?", [user_id]);
    return NextResponse.json({ isLoggedIn: true, data: rows }, { status: 200 });
  }catch (error) {
    console.error("Error retrieving users:", error);
    return NextResponse.json({ message: "Failed to retrieve users" }, { status: 500 });
  }             
} 

export const POST = async (request:NextRequest)=>{
    const cookieStore = await cookies();
    const user_id = cookieStore.get("uuid")?.value;
    const data = await request.json();
    const { name, contact_number, email, blood_group, gender, address, city, state, country, visibility, dob: rawDob } = data;
    const dob = typeof rawDob === "string" && rawDob.trim() !== "" 
      ? rawDob.trim().split("T")[0] 
      : null;
      try {
      if(!user_id){
        return NextResponse.json({ error: "No user_id found" } , { status:400 });
      }
      const result = await pool.query('UPDATE users SET name=?,contact_number=?,email=?,blood_group=?,gender=?,address=?,city=?,state=?,country=?,visibility=?,dob=? WHERE uuid=?',
        [name, contact_number, email, blood_group, gender, address, city, state, country, visibility, dob, user_id]
      );
      return NextResponse.json({Status:'Update success'},{ status:200 })

    } catch (error) {
      console.log(error)
      return NextResponse.json({error},{ status:400 })
      
    }
   
}