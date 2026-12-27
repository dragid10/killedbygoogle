import { NextResponse } from 'next/server';

import { getItems } from '../../../lib/graveyard';

// Built once with the site, because the item files aren't there at run time.
export const dynamic = 'force-static';

export async function GET() {
    return NextResponse.json(getItems(), {
        status: 200,
        headers: {
            'Cache-Control': 'max-age=3600, public',
            'Access-Control-Allow-Origin': '*',
        },
    });
}
