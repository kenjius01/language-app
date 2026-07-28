import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';

import db from '@/db/drizzle';
import { courses } from '@/db/schema';
import { authorizeAdmin } from '@/lib/admin-api';

export const GET = async (req: Request, { params }: { params: Promise<{ courseId: string }> }) => {
  const denied = await authorizeAdmin();
  if (denied) return denied;

  const courseId = Number((await params).courseId);
  const data = await db.query.courses.findFirst({
    where: eq(courses.id, courseId),
  });

  return NextResponse.json(data);
};

export const PUT = async (req: Request, { params }: { params: Promise<{ courseId: string }> }) => {
  const denied = await authorizeAdmin();
  if (denied) return denied;

  const courseId = Number((await params).courseId);
  const body = await req.json();
  const data = await db
    .update(courses)
    .set({
      ...body,
    })
    .where(eq(courses.id, courseId))
    .returning();

  return NextResponse.json(data[0]);
};

export const DELETE = async (
  req: Request,
  { params }: { params: Promise<{ courseId: string }> }
) => {
  const denied = await authorizeAdmin();
  if (denied) return denied;

  const courseId = Number((await params).courseId);
  const data = await db.delete(courses).where(eq(courses.id, courseId)).returning();

  return NextResponse.json(data[0]);
};
