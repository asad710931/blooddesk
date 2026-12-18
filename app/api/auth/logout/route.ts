import {NextRequest, NextResponse} from "next/server";
import {cookies} from "next/headers";

export async function GET(request: NextRequest) {

  const fetchDest = request.headers.get("sec-fetch-dest");
  const acceptHeader = request.headers.get("accept") || "";

  if (fetchDest === "document" || acceptHeader.includes("text/html")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  //const response = NextResponse.json({ message: "Logged out successfully" });
  const cookieStore = await cookies();
 // cookieStore.delete("uuid");
  cookieStore.set("uuid", "", { maxAge: 0,path: "/" });

  return NextResponse.json({ message: "Logged out successfully" });;
}   
