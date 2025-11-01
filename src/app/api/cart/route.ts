import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src', 'data', 'db.json');

async function readDB() {
  const data = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

async function writeDB(db: any) {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

// GET all cart items
export async function GET() {
  try {
    const db = await readDB();
    return NextResponse.json(db.cart);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch cart' }, { status: 500 });
  }
}

// POST - Add item to cart
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { productId, quantity } = body;
    
    const db = await readDB();
    
    // Generate random ID
    const newId = Math.random().toString(36).substr(2, 4);
    
    const newItem = {
      id: newId,
      productId: productId.toString(),
      quantity: quantity || 1
    };
    
    db.cart.push(newItem);
    await writeDB(db);
    
    return NextResponse.json(newItem);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add to cart' }, { status: 500 });
  }
}
