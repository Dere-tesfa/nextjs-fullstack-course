import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await response.json();
  return NextResponse.json(data);
  // return console.log(data);

  // return NextResponse.json([
  //   { id: 1, name: "Dereje" },
  //   { id: 2, name: "gebre" },
  // ]);
};
