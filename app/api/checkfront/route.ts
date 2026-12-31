import { fetchBookings } from '@/lib/utils/checkfront';
import { NextRequest } from 'next/server';
import { getEmailWithRole } from '@/lib/utils/auth-guard';

export async function GET(request: NextRequest) {
    if (!(await getEmailWithRole('employee'))) {
        return new Response('Unauthorized', { status: 401, headers: { 'Content-Type': 'text/plain' } });
    }
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');
    try {
        const result = await fetchBookings(date || "");
        return new Response(JSON.stringify(result), { headers: { 'Content-Type': 'application/json' } });
    } catch (error) {
        console.log(error)
        return new Response('Error fetching raft data', { status: 500, headers: { 'Content-Type': 'text/plain' } });
    }
}

