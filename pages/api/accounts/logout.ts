import { createServerClient } from '@supabase/ssr';
import type { NextApiRequest, NextApiResponse } from 'next';
import { stringifySetCookie } from 'cookie';

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name: string) {
                    return req.cookies[name];
                },
                set(options: any) {
                    res.setHeader(
                        'Set-Cookie',
                        stringifySetCookie({
                            ...options,
                            path: '/',
                        })
                    );
                },
                remove(options: any) {
                    res.setHeader(
                        'Set-Cookie',
                        stringifySetCookie({
                            ...options,
                            path: '/',
                            maxAge: 0,
                        })
                    );
                },
            },
        }
    );

    await supabase.auth.signOut();
    res.status(200).json({ ok: true });
}
