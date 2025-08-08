import { NextRequest, NextResponse } from 'next/server';
import { redis } from '../../../lib/redis';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = body.message?.trim();

    if (!message) {
      return NextResponse.json({ error: 'Pesan kosong tidak dapat dikirim.' }, { status: 400 });
    }

    // Store message in Redis with timestamp
    const timestamp = new Date().toISOString();
    const messageData = {
      message,
      timestamp,
      id: Date.now().toString()
    };

    await redis.lpush('messages', JSON.stringify(messageData));
    
    // Keep only last 100 messages to prevent memory issues
    await redis.ltrim('messages', 0, 99);

    return NextResponse.json({ 
      success: true, 
      message: 'Pesan berhasil disimpan di Redis'
    });
  } catch (err: any) {
    console.error('Redis error:', err);
    return NextResponse.json({ 
      error: 'Gagal menyimpan pesan ke Redis' 
    }, { status: 500 });
  }
} 