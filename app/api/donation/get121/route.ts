import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";

export const POST = async (request: NextRequest) => {
  const fetchDest = request.headers.get("sec-fetch-dest");
  const acceptHeader = request.headers.get("accept") || "";

  if (fetchDest === "document" || acceptHeader.includes("text/html")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
 
  const data = await request.json();
  const {uuid}= data;
  
 // const last_log_date = new Date().toISOString().slice(0, 19).replace('T', '');
  try {
    if(!uuid){
        return NextResponse.json({ message: "Invalid user ID"}, { status: 400 });
      }

     const [rows] = await pool.query("SELECT * FROM donations WHERE donor_id = ?  ORDER BY added_at DESC", [uuid]);
    return NextResponse.json(rows, { status: 200 });
      
  
  } catch (error) {
      console.error("Error during login:", error);
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 });
    
  }

};