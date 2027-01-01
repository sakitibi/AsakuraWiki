import { editMode } from "@/utils/wiki/wiki_settings";
import { User } from "@supabase/supabase-js";
import { NextRouter } from "next/router";
import { supabaseClient } from "@/lib/supabaseClient";
import { base64ToUint8Array } from "@/utils/wiki/wikiFetch";
import { ungzip } from "pako";
import { ScaptchaSessionProps } from "@/pages/login";
import React from "react";
import aiFilter from "./aiFilter";

/**
 * ページ更新 (PUT)
 */
export const handleUpdate = async (
    setLoading: React.Dispatch<React.SetStateAction<boolean>>,
    editMode: editMode,
    user: User | null,
    wikiSlugStr: string,
    pageSlugStr: string,
    title: string,
    content: string,
    router: NextRouter,
    signal: AbortSignal,
    setProgress?: React.Dispatch<React.SetStateAction<number>>
) => {
    // 権限チェック
    if (editMode === 'private' && !user) {
        alert("403 Forbidden あなたは編集する権限がありません");
        router.push(`/wiki/${wikiSlugStr}/${pageSlugStr}`);
        return;
    }

    setLoading(true);

    await aiFilter(user, setProgress, content, signal);

    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        const token = session?.access_token;

        // API v2 へリクエスト
        const res = await fetch(`/api/wiki_v3/contents?wiki_slug=${wikiSlugStr}&page_slug=${pageSlugStr}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ title, content }),
        });

        if (!res.ok) {
            const err = await res.json();
            alert('更新に失敗しました: ' + (err.error || 'Unknown error'));
            return;
        }

        await Promise.all([
            fetch(`https://counter.wikiwiki.jp/c/14ninstudio/pv/updating/${wikiSlugStr}/${pageSlugStr}`),
            fetch(`https://counter.wikiwiki.jp/c/14ninstudio/pv/updating`)
        ]);

        router.push(`/wiki/${wikiSlugStr}/${pageSlugStr}`);
    } catch (e) {
        console.error(e);
        alert('通信エラーが発生しました');
    } finally {
        setLoading(false);
    }
};

/**
 * 編集画面へのリダイレクト
 */
export const handleEdit = async (
    router: NextRouter,
    wikiSlugStr: string,
    pageSlugStr: string,
) => {
    // 既存の独自エディタへのリダイレクトロジックを維持
    const scaptcha_token = localStorage.getItem("scaptcha_params") || "";
    const scaptcha_res = await fetch("/api/scaptcha/token", {
        method: "GET",
        headers: {
            "x-scaptcha-session": scaptcha_token
        }
    });
    const scaptcha_redirurl = `https://sakitibi.github.io/selects/e38182e38195e382afe383a957696b69e7b7a8e99b86?redirect=${encodeURIComponent(`/wiki/${wikiSlugStr}?cmd=edit&page=${pageSlugStr}`)}`;
    // scaptchaトークンが有効かどうかで仕分ける。
    if (scaptcha_res.ok) {
        const scaptcha_session = await scaptcha_res.json() as ScaptchaSessionProps;
        const date = new Date(scaptcha_session?.created_at).getTime();
        const now = new Date().getTime();
        if (now <= date + 18e5) {
            await Promise.all([
                fetch(`https://counter.wikiwiki.jp/c/14ninstudio/pv/editing/${wikiSlugStr}/${pageSlugStr}`),
                fetch(`https://counter.wikiwiki.jp/c/14ninstudio/pv/editing`)
            ]);
            router.push(`/wiki/${wikiSlugStr}?cmd=edit&page=${pageSlugStr}`);
            return;
        } else {
            location.href = scaptcha_redirurl;
            return;
        }
    } else {
        location.href = scaptcha_redirurl;
        return;
    }
};

/**
 * ページ削除 (DELETE)
 */
export const handleDelete = async (
    special_wiki_list_found: boolean,
    wikiSlugStr: string,
    pageSlugStr: string,
    router: NextRouter
) => {
    if (!special_wiki_list_found) {
        const scaptcha_token = localStorage.getItem("scaptcha_params") || "";
        const scaptcha_res = await fetch("/api/scaptcha/token", {
            method: "GET",
            headers: {
                "x-scaptcha-session": scaptcha_token
            }
        });
        const scaptcha_redirurl = `https://sakitibi.github.io/selects/e38182e38195e382afe383a957696b69e7b7a8e99b86?redirect=${encodeURIComponent(`/wiki/${wikiSlugStr}?cmd=delete&page=${pageSlugStr}`)}`;
        // scaptchaトークンが有効かどうかで仕分ける。
        if (scaptcha_res.ok) {
            const scaptcha_session = await scaptcha_res.json() as ScaptchaSessionProps;
            const date = new Date(scaptcha_session?.created_at).getTime();
            const now = new Date().getTime();
            if (now > date + 18e5) {
                location.href = scaptcha_redirurl;
                return;
            }
        } else {
            location.href = scaptcha_redirurl;
            return;
        }
        const ok = confirm(`「${pageSlugStr}」ページを本当に削除しますか？`);
        if (!ok) return;

        try {
            const { data: { session } } = await supabaseClient.auth.getSession();
            const token = session?.access_token;

            const res = await fetch(`/api/wiki_v3/contents?wiki_slug=${wikiSlugStr}&page_slug=${pageSlugStr}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                const data = await res.json();
                alert('削除に失敗しました: ' + data.error);
            } else {
                alert('削除しました');
                router.replace(`/wiki/${wikiSlugStr}`);
            }
        } catch (err: any) {
            console.error(err);
            alert('削除エラー: ' + err.message);
        }
    }
};

/**
 * 凍結 / 凍結解除 (PUT)
 */
export const handleFreeze = async(
    wikiSlugStr: string,
    pageSlugStr: string,
    user: User | null
) => {
    try {
        // Wikiのオーナー確認
        const { data: wikiData } = await supabaseClient
            .from("wikis")
            .select("owner_id")
            .eq("slug", wikiSlugStr)
            .maybeSingle();

        if (user?.id !== wikiData?.owner_id) {
            alert("エラー: 凍結権限がありません（オーナーのみ可能）");
            return;
        }

        // 現在のデータを API v2 から取得
        const res = await fetch(`/api/wiki_v3/contents?wiki_slug=${wikiSlugStr}&page_slug=${pageSlugStr}`);
        if (!res.ok) throw new Error("データの取得に失敗しました");
        const currentPage = await res.json();

        // freezeフラグを反転させて更新リクエスト
        const { data: { session } } = await supabaseClient.auth.getSession();
        const token = session?.access_token;
        console.log("currentPage: ", currentPage);
        const updateRes = await fetch(`/api/wiki_v3/contents?wiki_slug${wikiSlugStr}&page_slug=${pageSlugStr}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({
                title: currentPage.title,
                content: ungzip(base64ToUint8Array(currentPage.content), { toText: true }), // API側がBase64でも生テキストでも受け取れるよう調整が必要
                freeze: !currentPage.freeze   // 新しいフラグを送信
            }),
        });

        if (!updateRes.ok) throw new Error("更新に失敗しました");

        alert(`${currentPage.freeze ? "凍結解除成功!" : "凍結成功!"}`);
        window.location.reload();

    } catch (e: any) {
        console.error("Freeze Error: ", e);
        alert("操作に失敗しました");
    }
}