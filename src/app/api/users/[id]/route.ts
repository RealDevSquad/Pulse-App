import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase-admin';
import { getSession } from '@/lib/auth';
import { isRootUser, isAdminUser } from '@/lib/users';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session?.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const [{ id }, isRoot, isAdmin] = await Promise.all([
    params,
    isRootUser(session.userId),
    isAdminUser(session.userId),
  ]);

  // Must be at least an admin
  if (!isRoot && !isAdmin) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const userDoc = await db.collection('users').doc(id).get();

    if (!userDoc.exists) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const userData = userDoc.data();

    // Never return the raw document: it holds secrets (chaincode, tokens).
    // Admins get display fields; root also gets contact and profile fields.
    const displayFields = ['username', 'first_name', 'last_name', 'picture'] as const;
    const rootFields = [
      ...displayFields, 'email', 'phone', 'status', 'designation', 'company', 'company_name',
      'yoe', 'website', 'github_id', 'twitter_id', 'linkedin_id', 'instagram_id', 'discordId',
      'roles', 'created_at', 'updated_at',
    ] as const;
    const fields: readonly string[] = isRoot ? rootFields : displayFields;
    const user: Record<string, unknown> = { id: userDoc.id };
    for (const field of fields) {
      if (userData?.[field] !== undefined) user[field] = userData[field];
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}
