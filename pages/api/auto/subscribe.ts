import { NextApiRequest, NextApiResponse } from "next";

const WATCH_CHANNELS: string[] = [
    "UC4YwPX5-38lsN_rlzSgd5kw",
    "UChDD-mCbqd4182eI-T5wGbA",
    "UCONw_JcpiuvPpClHQi3CHXw",
    "UCy0DH4rgPPjDWVZO7wibcSQ",
    "UCE4m8LkxKQc40Pr0YB4d-5w",
    "UC_AoeaCVUk5afzONHvqFRjQ",
    "UCbECstWnFqR9Y8MN_uN4HfA",
    "UCJy7zfLsKBXoo2soFMum7JQ"
];

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== 'GET' && req.method !== 'POST') {
        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).end();
    }

    const cronSecret = process.env.CRON_SECRET;
    const authHeader = req.headers.authorization;
    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
        console.error('不正なアクセスブロック: トークンが一致しません');
        return res.status(401).json({ error: 'Unauthorized' });
    }

    if (WATCH_CHANNELS.length === 0) {
        return res.status(400).json({ error: 'チャンネルIDが配列に設定されていません。' });
    }

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!apiBaseUrl) {
        return res.status(500).json({ error: 'NEXT_PUBLIC_API_BASE_URL が設定されていません。' });
    }

    const HUB_URL = 'https://pubsubhubbub.appspot.com/subscribe';
    // update.ts を配置している実際のAPIパスに合わせてください（例: /api/auto/update）
    const callbackUrl = `${apiBaseUrl.replace(/\/$/, '')}/api/auto/update`;

    const results = [];

    for (const channelId of WATCH_CHANNELS) {
        const params = new URLSearchParams({
            'hub.callback': callbackUrl,
            'hub.topic': `https://www.youtube.com/xml/feeds/videos.xml?channel_id=${channelId}`,
            'hub.mode': 'subscribe',
            'hub.lease_seconds': '432000', // 5日間
        });

        try {
            const response = await fetch(HUB_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: params.toString(),
            });

            if (!response.ok) {
                const errBody = await response.text();
                throw new Error(`HTTP ${response.status}: ${errBody}`);
            }

            console.log(`[成功] チャンネル: ${channelId}`);
            results.push({ channelId, status: 'success' });
        } catch (error: any) {
            console.error(`[失敗] チャンネル: ${channelId} - 原因: ${error.message}`);
            results.push({ channelId, status: 'failed', error: error.message });
        }
    }

    const hasFailure = results.some((r) => r.status === 'failed');
    return res.status(hasFailure ? 207 : 200).json({ success: !hasFailure, details: results });
}