import {NextRequest, NextResponse} from "next/server";
import pool from "@/lib/db";
import bcrypt from "bcryptjs";

export const GET = async (request: NextRequest) => {
 
 
  //const data = await request.json();
  //const {uuid,password,}= data;
  const searchParams=request.nextUrl.searchParams;
  const phone=searchParams.get('phone')?.toString();
  const contact_number=phone?.startsWith(' ')? `+${phone.trim()}`:phone;
  
 // const last_log_date = new Date().toISOString().slice(0, 19).replace('T', '');
  try {
        pool.query('UPDATE users SET verify=? WHERE contact_number=?',[1,contact_number])
        return NextResponse.json({ message: "Verification Updated successful,"},{ status: 200 });

  
  } catch (error) {
      console.error("Error during login:", error);
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 });
    
  }

};
