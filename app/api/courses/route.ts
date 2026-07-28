import { NextResponse } from 'next/server';

import db from '@/db/drizzle';
import { courses } from '@/db/schema';
import { adminListResponse, authorizeAdmin } from '@/lib/admin-api';

export const GET = async () => {
  const denied = await authorizeAdmin();
  if (denied) return denied;

  const data = await db.query.courses.findMany();

  return adminListResponse('courses', data);
};

export const POST = async (req: Request) => {
  const denied = await authorizeAdmin();
  if (denied) return denied;

  const body = await req.json();

  const data = await db
    .insert(courses)
    .values({
      ...body,
    })
    .returning();

  return NextResponse.json(data[0]);
};
