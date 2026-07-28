import { NextResponse } from 'next/server';

import { isAdmin } from '@/lib/admin';

export async function authorizeAdmin() {
  if (await isAdmin()) return null;
  return NextResponse.json({ message: 'Admin access required' }, { status: 403 });
}

export function adminListResponse(resource: string, data: unknown[]) {
  const end = Math.max(0, data.length - 1);
  return NextResponse.json(data, {
    headers: {
      'Content-Range': `${resource} 0-${end}/${data.length}`,
      'Access-Control-Expose-Headers': 'Content-Range',
    },
  });
}
