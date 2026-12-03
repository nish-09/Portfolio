import { NextResponse } from 'next/server';
import { getFeaturedProjects, getMoreProjects } from '@/lib/projects-data';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    featured: getFeaturedProjects(),
    more: getMoreProjects(),
  });
}
