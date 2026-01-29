// import { NextRequest, NextResponse } from "next/server";
// import prisma from "../../lib/db";

// export const GET = async () => {
//   const users = await prisma.user.findMany();
//   return NextResponse.json(users);
// };
// // // export const GET = async (request: NextRequest) => {
// // //   const response = await fetch("https://jsonplaceholder.typicode.com/posts");
// // //   const data = await response.json();
// // //   return NextResponse.json(data);
// // //   // return console.log(data);

// //   // return NextResponse.json([
// //   //   { id: 1, name: "Dereje" },
// //   //   { id: 2, name: "gebre" },
// //   // ]);
// // };

// export const POST = async (request: NextRequest) => {
//   const body = await request.json();
//   if (!body.name)
//     return NextResponse.json({ error: "not found" }, { status: 404 });
//   return NextResponse.json({ id: body.id, name: body.name });
// };

// export const PUT = async (
//   request: NextRequest,
//   { params }: { params: { id: string } },
// ) => {
//   const body = await request.json();

//   if (!body.name) {
//     return NextResponse.json({ error: "Name is required" }, { status: 400 });
//   }

//   const id = Number(params.id);

//   if (id > 10) {
//     return NextResponse.json({ error: "Not found!" }, { status: 404 });
//   }

//   return NextResponse.json({
//     id,
//     name: body.name,
//   });
// };

import { NextResponse } from "next/server";
import prisma from "../../lib/db"; // make sure the path is correct

export async function GET() {
  const users = await prisma.user.findMany();
  return NextResponse.json(users);
}

export async function POST(req: Request) {
  const body = await req.json();
  const user = await prisma.user.findUnique({
    where: { email: body.email },
  });

  if (user) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  const newUser = await prisma.user.create({
    data: {
      email: body.email,
      name: body.name,
    },
  });

  return NextResponse.json(newUser);
}
