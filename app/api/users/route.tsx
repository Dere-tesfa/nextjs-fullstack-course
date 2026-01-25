import { NextRequest, NextResponse } from "next/server";

export const GET = (request: NextRequest) => {
  return NextResponse.json([
    { id: 1, name: "Dereje" },
    { id: 2, name: "gebre" },
  ]);
};
