import { NextRequest, NextResponse } from "next/server";

export const GET = (request: NextRequest) => {
  return NextResponse.json([
    { id: 1, name: "phone", price: 299 },
    { id: 2, name: "laptop", price: 899 },
    { id: 3, name: "tablet", price: 499 },
  ]);
};
export const POST = async (request: NextRequest) => {
  const body = await request.json();
  if (!body.name || !body.price)
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  return NextResponse.json({ id: body.id, name: body.name, price: body.price });
};

export const PUT = async (
  request: NextRequest,
  { params }: { params: { id: string } },
) => {
  const body = await request.json();

  if (!body.name || !body.price) {
    return NextResponse.json(
      { error: "Name and Price are required" },
      { status: 400 },
    );
  }

  const id = Number(params.id);

  if (id > 3) {
    return NextResponse.json({ error: "Not found!" }, { status: 404 });
  }

  return NextResponse.json({
    id,
    name: body.name,
    price: body.price,
  });
};
export const DELETE = async (
  request: NextRequest,
  { params }: { params: { id: string } },
) => {
  const id = Number(params.id);

  if (id > 3) {
    return NextResponse.json({ error: "Not found!" }, { status: 404 });
  }

  return NextResponse.json({
    message: `Product with id ${id} deleted successfully`,
  });
};
