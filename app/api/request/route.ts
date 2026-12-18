import {NextRequest, NextResponse} from "next/server";
import pool from "@/lib/db";
import { cookies } from "next/headers";
import { RowDataPacket } from "mysql2";

export const POST = async (request: NextRequest) => {
  const data = await request.json();
  const { message,blood_group,needby,location } = data;

  //console.log(message,blood_group,needby,location)
  const user_id =(await cookies()).get('uuid')?.value
 // console.log(user_id) 
  try {
  const [rows] = await pool.query<(RowDataPacket & { name: string,contact_number:string,country:string })[]>("SELECT * FROM users WHERE uuid=? LIMIT 1",[user_id]);

   console.log(rows[0]?.name,rows[0]?.contact_number,rows[0]?.country)
     const [result] = await pool.query("INSERT INTO request (donor_id, message, request_from, contact_number, blood_group, location, country, needby) VALUES (?, ?, ?, ?, ?, ?, ?,?)",
      [user_id, message, rows[0]?.name, rows[0]?.contact_number, blood_group, location,rows[0]?.country, needby]
     );

    return NextResponse.json({ message: "Add an Request successfully", }, { status: 200 });
  } catch (error) {
    console.error("Error adding user:", error);
    return NextResponse.json({ message: "Failed to add user" }, { status: 500 });
  }
};

//all Messages/Request that donor will get in recived section
export const GET = async (request: NextRequest) => {
  const fetchDest = request.headers.get("sec-fetch-dest");
  const acceptHeader = request.headers.get("accept") || "";

  if (fetchDest === "document" || acceptHeader.includes("text/html")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

     const current_day = new Date().toISOString().slice(0, 19).replace('T',' ');
     //const current_day = new Date().toLocaleDateString('en-CA', {timeZone: 'Asia/Dhaka'})
     const cookieStore = await cookies();
     const user_id = cookieStore.get('uuid')?.value;
  try {
    if (!user_id) {
      return NextResponse.json([], { status: 400 });
    }
    const [raws] = await pool.query<(RowDataPacket & { name: string, contact_number:string,blood_group:string,country:string })[]>("SELECT * FROM users WHERE uuid=? LIMIT 1",[user_id]);

    const [rows] = await pool.query("SELECT * FROM request WHERE blood_group=? AND needby >= ? ORDER BY needby ASC LIMIT 10", 
      [raws[0]?.blood_group, current_day]);
    return NextResponse.json(rows,{status:200});
  }         catch (error) {
    console.error("Error retrieving users:", error);
    return NextResponse.json({ message: "Failed to retrieve users" }, { status: 500 });
  }             
}               