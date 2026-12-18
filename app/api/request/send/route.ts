import {NextRequest, NextResponse} from "next/server";
import pool from "@/lib/db";

import { cookies } from "next/headers";
import { RowDataPacket } from "mysql2";


export const GET = async (request: NextRequest) => {
  const fetchDest = request.headers.get("sec-fetch-dest");
  const acceptHeader = request.headers.get("accept") || "";

  if (fetchDest === "document" || acceptHeader.includes("text/html")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
     const cookieStore = await cookies();
     const user_id = cookieStore.get('uuid')?.value;
  try {
    if (!user_id) {
      return NextResponse.json([], { status: 400 });
    }
    const [raws] = await pool.query<(RowDataPacket & { name: string, contact_number:string,blood_group:string,country:string })[]>("SELECT * FROM users WHERE uuid=? LIMIT 1",[user_id]);

    const [rows] = await pool.query("SELECT * FROM request WHERE contact_number=? ORDER BY requested_at DESC LIMIT 20",[raws[0]?.contact_number]);
   
    return NextResponse.json(rows,{status:200});
  }         catch (error) {
    console.error("Error retrieving users:", error);
    return NextResponse.json({ message: "Failed to retrieve users" }, { status: 500 });
  }             
}               