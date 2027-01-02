import type { NextApiRequest, NextApiResponse } from "next";

interface RequestBodyProps {
    email: string;
    user_id: string;
    name: string;
    userAgent: string;
}

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method === "OPTIONS") {
        return res.status(200).json({ message: "ok" });
    } else if (req.method === "POST") {
        const body:RequestBodyProps = req.body;
        // 時刻改ざんされないようにサーバーサイドで取得する。
        const date = new Date().toISOString();
        const response = await fetch("https://sakitibi-com9.webnode.jp/api/minecraft/relay/name-bosyu", {
            method: "POST",
            headers: {
                "user-agent": body.userAgent,
                origin: "https://sakitibi-com9.webnode.jp",
                accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
                "sec-fetch-dest": "document",
                referer: "https://sakitibi-com9.webnode.jp/api/minecraft/relay/name-bosyu/",
                "sec-fetch-user": "?1",
                "content-type": "application/x-www-form-urlencoded",
                "cache-control": "max-age=0",
                "upgrade-insecure-requests": "1",
                "sec-ch-ua-mobile": "?0",
                "sec-ch-ua": "\"Microsoft Edge\";v=\"159\", \"Not/A)Brand\";v=\"8\", \"Chromium\";v=\"159\"",
                "accept-encoding": "gzip, deflate, br, zstd",
                cookie: "preferred_lang=ja",
                "sec-fetch-mode": "navigate",
            },
            body: 
            `wnd_EmailField_99971798859811255584=${encodeURIComponent(body.email)}&wnd_ShortTextField_2871798859827548206=${encodeURIComponent(body.user_id)}&wnd_ShortTextField_7861798859693836465=${encodeURIComponent(body.name)}&wnd_ShortTextField_63231798859781098798=${encodeURIComponent(date)}&wnd_ShortTextField_97931798859794422555=${encodeURIComponent(body.userAgent)}&send=wnd_FormBlock_76061798859599846115`,
        });

        if (!response.ok) {
            return res.status(400).json({ message: "name send failed." });
        } else {
            return res.status(200).json({ message: "name send succeeded." });
        }
    } else {
        return res.status(405).json({ message: "Method not allowed. "});
    }
}