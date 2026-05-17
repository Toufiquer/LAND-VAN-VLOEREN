/*
|-----------------------------------------
| setting up Route for the App
| @author: Toufiquer Rahman<toufiquer.0@gmail.com>
| @copyright: Toufiquer, April, 2026
|-----------------------------------------
*/

import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { secret } = await request.json();

    if (!process.env.REVALIDATION_SECRET || secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json({ message: 'Invalid secret', revalidated: false }, { status: 401 });
    }

    revalidatePath('/');

    return NextResponse.json({ message: 'Home page revalidated successfully.', revalidated: true }, { status: 200 });
  } catch {
    return NextResponse.json({ message: 'Error revalidating home page.', revalidated: false }, { status: 500 });
  }
}
