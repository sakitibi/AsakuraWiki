import { NextApiRequest, NextApiResponse } from 'next';
import { parseStringPromise } from 'xml2js';

export const config = {
    api: {
        bodyParser: false,
    },
};

async function getRawBody(readable: NextApiRequest): Promise<string> {
    const chunks: Buffer[] = [];
    for await (const chunk of readable) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
    }
    return Buffer.concat(chunks).toString('utf8');
}

function extractTitle(rawTitle: unknown): string {
    if (!Array.isArray(rawTitle) || rawTitle.length === 0) return 'No Title';
    const first = rawTitle[0];
    if (typeof first === 'string') return first;
    if (typeof first === 'object' && first !== null && '_' in first) {
        return String((first as { _: unknown })._);
    }
    return 'No Title';
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        const challenge = req.query['hub.challenge'];
        if (typeof challenge === 'string' && challenge.length > 0) {
            console.log('Googleからの検証リクエストに成功しました。');
            return res.status(200).send(challenge);
        }
        return res.status(400).send('Bad Request');
    }

    if (req.method === 'POST') {
        try {
            const token = process.env.EXTERNAL_REPO_TOKEN;
            if (!token) {
                console.error('EXTERNAL_REPO_TOKEN が設定されていません。');
                return res.status(500).end();
            }

            const rawBody = await getRawBody(req);
            const result = await parseStringPromise(rawBody);
            const entries = Array.isArray(result?.feed?.entry) ? result.feed.entry : [];

            const GITHUB_OWNER = 'sakitibi';
            const GITHUB_REPO = 'AsakuraWiki';
            const WORKFLOW_ID = 'push-video-id.yml';

            for (const entry of entries) {
                const videoId = Array.isArray(entry?.['yt:videoId']) ? entry['yt:videoId'][0] : null;
                const title = extractTitle(entry?.title);

                if (!videoId) continue;

                console.log(`[自動検知] 新着動画を検出: ${videoId} (${title})`);
                console.log('GitHub ActionsへAPI通信を開始します...');

                const githubResponse = await fetch(
                    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/actions/workflows/${WORKFLOW_ID}/dispatches`,
                    {
                        method: 'POST',
                        headers: {
                            Authorization: `Bearer ${token}`,
                            Accept: 'application/vnd.github+json',
                            'X-GitHub-Api-Version': '2022-11-28',
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            ref: 'main',
                            inputs: {
                                video_id: String(videoId),
                                video_title: title,
                            },
                        }),
                    }
                );

                if (githubResponse.ok) {
                    console.log('GitHub Actionsへの通信に成功。自動起動をリクエストしました！');
                } else {
                    const errText = await githubResponse.text();
                    console.error('GitHub APIへの通信中にエラーが発生しました:', errText);
                    return res.status(502).end();
                }
            }

            return res.status(200).end();
        } catch (error: any) {
            console.error('Webhook受信処理エラー:', error.message);
            return res.status(500).end();
        }
    }

    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).end();
}