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
        const response = await fetch("https://14ninstudio.wixsite.com/_api/form-submission-service/v4/submissions", {
            method: "POST",
            headers: {
                "content-type": "application/json",
                accept: "application/json, text/plain, */*",
                "x-wix-brand": "wix",
                commonconfig: "%7B%22brand%22%3A%22wix%22%2C%22host%22%3A%22VIEWER%22%2C%22BSI%22%3A%22a001d450-11f7-40f1-be91-b8764ac62038%7C1%22%2C%22siteRevision%22%3A%22123%22%2C%22renderingFlow%22%3A%22NONE%22%2C%22language%22%3A%22ja%22%2C%22locale%22%3A%22ja-jp%22%2C%22currency%22%3A%22JPY%22%7D",
                "sec-fetch-mode": "cors",
                "accept-encoding": "gzip, deflate, br, zstd",
                "user-agent": body.userAgent,
            },
            body: JSON.stringify({
                "submission": {
                    "formId": "01f2a27e-22b0-4483-b65e-284a59c04175",
                    "submissions": {
                        "form_field_81ea": encodeURIComponent(body.email),
                        "uid": body.user_id,
                        "form_field_1": encodeURIComponent(body.name),
                        "form_field": date,
                        "ua": encodeURIComponent(body.userAgent)
                    },
                    "status": "PENDING"
                }
            }),
        });
        const data = await response.json();
        console.log("reponse: ", data);

        if (!response.ok) {
            return res.status(400).json({ message: "name send failed." });
        } else {
            return res.status(200).json({ message: "name send succeeded." });
        }
    } else {
        return res.status(405).json({ message: "Method not allowed. "});
    }
}