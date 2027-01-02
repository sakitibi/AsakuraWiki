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
        console.log("body: ", body);
        // 時刻改ざんされないようにサーバーサイドで取得する。
        const date = new Date().toISOString();
        const response = await fetch("https://14ninstudio.wixsite.com/_api/form-submission-service/v4/submissions", {
            method: "POST",
            headers: {
                authorization: "c9YpAgenZVr8LgpCRcwB7p3UrZE6lGQJEBbaJxAVdSE.eyJpbnN0YW5jZUlkIjoiNWQ4NWIyZTktOGNmNS00NzMwLWJkYWUtNjI0ZTZlOWNhMzA3IiwiYXBwRGVmSWQiOiIyMjVkZDkxMi03ZGVhLTQ3MzgtODY4OC00YjhjNjk1NWZmYzIiLCJtZXRhU2l0ZUlkIjoiYzJmYTZkYmItNWFmMS00Njg4LTg3NTUtMGFkYWJiOTNhNzUxIiwic2lnbkRhdGUiOiIyMDI3LTAxLTAyVDA0OjU5OjUyLjgzNloiLCJkZW1vTW9kZSI6ZmFsc2UsImFpZCI6Ijk2NTAwOTBhLTA2NDktNGMyYi04YzE2LWQxZTk0MzllYjExYiIsImJpVG9rZW4iOiI5ZjdmZGY1Mi1kNjA0LTAxYjgtM2FmYi02ODk0ZDUwZjA0NTYiLCJzaXRlT3duZXJJZCI6IjQwNDY0ODBjLTdhZWEtNGQ5Yy04OTU0LTRjYmI0YWZjODNjNiIsImJzIjoibjBBSTVFNHZEVDkxZEU0ekVFXzhRbVFEZmhwWXJNYVh5ZmFPNzlFS1JVVSIsInNjZCI6IjIwMjUtMDEtMDJUMTM6MTc6NTkuMDYwWiJ9",
                referer: "https://14ninstudio.wixsite.com/sakitibi-com9/_partials/wix-thunderbolt/dist/clientWorker.7802408a.bundle.min.js",
                "sec-fetch-site": "same-origin",
                origin: "https://14ninstudio.wixsite.com",
                "content-type": "application/json",
                accept: "application/json, text/plain, */*",
                "sec-fetch-dest": "empty",
                "accept-language": "ja",
                "x-wix-brand": "wix",
                cookie: "__cf_bm=Nq9sQncdKFGDr1PuF2h6LRqUeiSXzemrXE1sarcmUw8-1798866542.7248693-1.0.1.1-D6nNHBk13vryHbuWR2IAYtUivn5.bEK1DNxGP9KPj3q.LbJjtfPrzJhBStNSEhBTmXgfJBMAK0dPmzspPR9iqNC0bEXPUzK6pkh45BEJTdTQDIqDEd8IxrV.zV2Hlc4T",
                commonconfig: "%7B%22brand%22%3A%22wix%22%2C%22host%22%3A%22VIEWER%22%2C%22BSI%22%3A%22a001d450-11f7-40f1-be91-b8764ac62038%7C1%22%2C%22siteRevision%22%3A%22123%22%2C%22renderingFlow%22%3A%22NONE%22%2C%22language%22%3A%22ja%22%2C%22locale%22%3A%22ja-jp%22%2C%22currency%22%3A%22JPY%22%7D",
                "sec-fetch-mode": "cors",
                priority: "u=1, i",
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
        console.log("response: ", data);

        if (!response.ok) {
            return res.status(400).json({ message: "name send failed." });
        } else {
            return res.status(200).json({ message: "name send succeeded." });
        }
    } else {
        return res.status(405).json({ message: "Method not allowed. "});
    }
}