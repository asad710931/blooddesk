import { NextResponse,NextRequest} from "next/server";
import { cookies } from "next/headers";

export async function GET(request:NextRequest) {
  let body = request.json();
}