import { NextRequest, NextResponse } from 'next/server';
import { getSearchSuggestions } from '@/lib/users-cache';
import { getMemberSession } from '@/lib/users';

export async function GET(request: NextRequest) {
  const session = await getMemberSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q') || '';

  try {
    const suggestions = await getSearchSuggestions(query);
    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error('Error searching users:', error);
    return NextResponse.json(
      { error: 'Failed to search users' },
      { status: 500 }
    );
  }
}
