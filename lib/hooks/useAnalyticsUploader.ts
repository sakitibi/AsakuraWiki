import { useEffect, useState } from 'react';
import { User } from '@supabase/auth-helpers-react';
import { supabaseClient } from '@/lib/supabaseClient';
import { gzip } from 'pako';
import { secureRandomString } from '@/lib/secureObfuscator';
import type { IPAddress } from '@/utils/pageParts/top/indexInterfaces';

export function useAnalyticsUploader(isBot: boolean, user: User | null) {
    const [ipaddress, setIpaddress] = useState<IPAddress | null>(null);
    const [pathname, setPathname] = useState<string>("");

    useEffect(() => {
        if (isBot) return;
        setPathname(location.pathname === "/" ? "/index" : location.pathname);
    }, [isBot]);

    // PVカウンター
    useEffect(() => {
        if (isBot || !pathname) return;
        (async () => {
            try {
                await Promise.all([
                    fetch('https://counter.wikiwiki.jp/c/14ninstudio/pv/_app', { cache: 'no-store' }),
                    fetch(`https://counter.wikiwiki.jp/c/14ninstudio/pv${pathname}`, { cache: 'no-store' })
                ]);
            } catch (e) {
                console.error('counter fetch error', e);
            }
        })();
    }, [isBot, pathname]);

    // IP取得
    useEffect(() => {
        if (isBot) return;
        (async () => {
            try {
                const res = await fetch('https://ipwho.is/?lang=ja');
                const data = (await res.json()) as IPAddress;
                setIpaddress(data);
            } catch (e) {
                console.error('ip fetch error', e);
            }
        })();
    }, [isBot]);

    // Supabaseへのアナリティクス送信
    useEffect(() => {
        if (!ipaddress || isBot) return;

        const upload = async () => {
            const compressed = gzip(JSON.stringify(ipaddress), { level: 9 });
            const b64 = compressed.toBase64();
            const pathname = encodeURIComponent(location.href.replace(process.env.NEXT_PUBLIC_API_BASE_URL || "", ""));

            if (user) {
                await supabaseClient.from('analytics').upsert([
                    {
                        id: user.id,
                        data: b64,
                        updated_at: new Date(),
                        ua: navigator.userAgent,
                        location_pathname: pathname
                    }
                ]);
            } else {
                let id = localStorage.getItem('unique_logouted_id');
                if (!id) {
                    id = secureRandomString(32);
                    localStorage.setItem('unique_logouted_id', id);
                }
                await supabaseClient.from('analytics_withlogouted').upsert([
                    {
                        id,
                        data: b64,
                        updated_at: new Date(),
                        ua: navigator.userAgent,
                        location_pathname: pathname
                    }
                ]);
            }
        };

        upload();
    }, [ipaddress, user, isBot]);
}