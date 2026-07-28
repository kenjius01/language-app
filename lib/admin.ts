import { auth, currentUser } from '@clerk/nextjs/server';
import { cache } from 'react';

export type AdminAccess = {
  allowed: boolean;
  userId: string | null;
  reason: 'signed-out' | 'admin' | 'not-configured' | 'forbidden';
};

const listFromEnv = (value?: string) =>
  new Set(
    (value ?? '')
      .split(',')
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean)
  );

export const getAdminAccess = cache(async (): Promise<AdminAccess> => {
  const session = await auth();
  if (!session.userId) return { allowed: false, userId: null, reason: 'signed-out' };

  const allowedIds = listFromEnv(process.env.ADMIN_USER_IDS);
  const allowedEmails = listFromEnv(process.env.ADMIN_EMAILS);
  const organizationRole = 'orgRole' in session ? String(session.orgRole ?? '') : '';
  if (allowedIds.has(session.userId.toLowerCase()) || organizationRole === 'org:admin') {
    return { allowed: true, userId: session.userId, reason: 'admin' };
  }

  const user = await currentUser();
  const metadataRole = String(
    user?.privateMetadata.role ?? user?.publicMetadata.role ?? ''
  ).toLowerCase();
  const emails = user?.emailAddresses.map((entry) => entry.emailAddress.toLowerCase()) ?? [];
  if (metadataRole === 'admin' || emails.some((email) => allowedEmails.has(email))) {
    return { allowed: true, userId: session.userId, reason: 'admin' };
  }

  const hasConfiguration = allowedIds.size > 0 || allowedEmails.size > 0;
  if (process.env.NODE_ENV === 'development' && !hasConfiguration) {
    return { allowed: true, userId: session.userId, reason: 'not-configured' };
  }
  return {
    allowed: false,
    userId: session.userId,
    reason: hasConfiguration ? 'forbidden' : 'not-configured',
  };
});

export const isAdmin = async () => (await getAdminAccess()).allowed;
