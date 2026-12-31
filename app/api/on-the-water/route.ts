import { fetchTrips } from '@/lib/utils/db';
import { NextRequest } from 'next/server';
import { getEmailWithRole } from '@/lib/utils/auth-guard';

export async function GET(request: NextRequest) {
    if (!(await getEmailWithRole('employee'))) {
        return new Response('Unauthorized', { status: 401, headers: { 'Content-Type': 'text/plain' } });
    }
    try {
        const searchParams = request.nextUrl.searchParams;
        const currentTrip = searchParams.get('currentTrip') === 'true';
        const currentPage = parseInt(searchParams.get('page') || '0');

        const result = await fetchTrips(currentTrip, currentPage);

        return new Response(JSON.stringify(result), { headers: { 'Content-Type': 'application/json' } });
    } catch (error) {
        console.log(error)
        return new Response('Error fetching raft data', { status: 500, headers: { 'Content-Type': 'text/plain' } });
    }
}

