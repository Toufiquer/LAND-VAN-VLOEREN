/*
|-----------------------------------------
| setting up WhatsApp Settings Route
|-----------------------------------------
*/

import { NextResponse } from 'next/server';

import connectDB from '@/app/api/utils/mongoose';

import { handleRateLimit } from '../utils/rate-limit';
import { getWhatsAppSettings, updateWhatsAppSettings } from './controller';
import { isUserHasAccessByRole, IWantAccess } from '../utils/is-user-has-access-by-role';

export async function GET(req: Request) {
  const rateLimitResponse = handleRateLimit(req);
  if (rateLimitResponse) return rateLimitResponse;
  if (process.env.AuthorizationEnable === 'true') {
    const wantToAccess: IWantAccess = {
      db_name: 'whatsapp editor',
      access: 'read',
    };
    const isAccess = await isUserHasAccessByRole(wantToAccess);
    if (isAccess) return isAccess;
  }

  try {
    await connectDB();
    const settings = await getWhatsAppSettings();
    return NextResponse.json(settings);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch WhatsApp settings' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const rateLimitResponse = handleRateLimit(req);
  if (rateLimitResponse) return rateLimitResponse;
  if (process.env.AuthorizationEnable === 'true') {
    const wantToAccess: IWantAccess = {
      db_name: 'whatsapp editor',
      access: 'update',
    };
    const isAccess = await isUserHasAccessByRole(wantToAccess);
    if (isAccess) return isAccess;
  }

  try {
    await connectDB();
    const body = await req.json();
    const settings = await updateWhatsAppSettings(body);
    return NextResponse.json(settings);
  } catch {
    return NextResponse.json({ error: 'Failed to update WhatsApp settings' }, { status: 500 });
  }
}
