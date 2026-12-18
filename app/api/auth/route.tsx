import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(req: Request) {
  
  const fetchDest = req.headers.get("sec-fetch-dest");
  const acceptHeader = req.headers.get("accept") || "";

  if (fetchDest === "document" || acceptHeader.includes("text/html")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }


  const cookieStore = await cookies();
  const uuid = cookieStore.get("uuid")?.value;

  if (uuid) {
    return NextResponse.json({ loggedIn: true, uuid: uuid });
  } else {
    return NextResponse.json({ loggedIn: false });
  }
}