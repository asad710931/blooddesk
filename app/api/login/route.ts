import {NextRequest, NextResponse} from "next/server";
import {cookies} from "next/headers";
import pool from "@/lib/db";
import bcrypt from "bcryptjs";
let attempt = 0;

export const POST = async (request: NextRequest) => {
  
  const fetchDest = request.headers.get("sec-fetch-dest");
  const acceptHeader = request.headers.get("accept") || "";

  if (fetchDest === "document" || acceptHeader.includes("text/html")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const data = await request.json();
  const {contact_number,password,latitude,longitude}= data;
  //console.log(data)
  const cookieStore = await cookies();

console.log("Received data:", data); // Log the received data for debugging
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE contact_number = ?', [contact_number]);
    
    if (Array.isArray(rows) && rows.length > 0) {

      const { uuid } = rows[0] as { uuid: string };
      //const now = Date.now();
      const passwordMatch = await bcrypt.compare(password, (rows[0] as { password_hash: string }).password_hash);
      const last_log_date = new Date().toISOString().slice(0, 19).replace('T', '');
      if (passwordMatch) {
        cookieStore.set({
          name: 'uuid',
          value: uuid,
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          path: '/',
          maxAge: 60 * 60 * 24*7, // 7 day
        });
        pool.query('UPDATE users SET last_login=?,latitude=?,longitude=? WHERE uuid=?',[last_log_date,latitude,longitude,uuid]);
        attempt=0;
        return NextResponse.json({ message: "Login successful", uuid: uuid }, { status: 200 });
      } else {
        attempt+=1;
        if(attempt>3){
          return NextResponse.json({ message: "Many Requests" }, { status: 429 });


        }
        return NextResponse.json({ message: "Invalid contact number or password" }, { status: 401 });
      }
    } else {
      // User not found or password mismatch
      return NextResponse.json({ message: "Invalid contact number or password" }, { status: 401 });
    }
  } catch (error) {
    console.error("Error during login:", error);
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 });
  }
};