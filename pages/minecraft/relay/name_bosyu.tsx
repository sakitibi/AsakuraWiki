import Head from "next/head"
import styles from '@/css/index.module.css';
import HeaderJp from '@/utils/pageParts/top/jp/Header';
import LeftMenuJp from '@/utils/pageParts/top/jp/LeftMenu';
import RightMenuJp from '@/utils/pageParts/top/jp/RightMenu';
import FooterJp from '@/utils/pageParts/top/jp/Footer';
import MenuJp from '@/utils/pageParts/top/jp/Menu';
import { useState, useEffect, useRef } from "react";
import { supabaseClient } from "@/lib/supabaseClient";
import type { User } from "@supabase/supabase-js";
import type { ScaptchaSessionProps } from "@/pages/login";

export default function MinecraftRelayNameBosyu(){
    const [menuStatus, setMenuStatus] = useState<boolean>(false);
    const outputRef = useRef<HTMLParagraphElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const [user, setUser] = useState<User | null>();
    const [name, setName] = useState<string>("");
    const [isBot, setIsBot] = useState(true);
    const [scaptcha_params, setScaptcha_params] = useState<string | null>(null);
    const [scaptcha_session, setScaptcha_session] = useState<ScaptchaSessionProps | null>(null);
    const [isenabled, setIsenabled] = useState<boolean | null>(null);

    /* ===============================
        mount & bot detect
    =============================== */
    useEffect(() => {
        if (typeof window === 'undefined') {
            setIsBot(true);
            return;
        }

        const ua = navigator.userAgent;
        const bot =
            /(Googlebot|Google-InspectionTool|AdsBot-Google|bingbot|Slurp|DuckDuckBot|YandexBot|Baiduspider|facebook\.com|HeadlessChrome|Google-Safety|AhrefsBot)/i.test(ua);

        setIsBot(bot);

        console.log('[UA]', ua);
        console.log('[isBot]', bot);
    }, []);

    useEffect(() => {
        const params = localStorage.getItem("scaptcha_params");
        setScaptcha_params(params);
    }, []);
    
    useEffect(() => {
        if (isBot) return;
        if (!scaptcha_params) return;
        (async function(){
            const res = await fetch("/api/scaptcha/token", {
                method: "GET",
                headers: {
                    "x-scaptcha-session": scaptcha_params!
                }
            });
            if (!res.ok) {
                console.error("Error scaptcha tokenget failed.");
                return;
            }
            setScaptcha_session(await res.json());
        })();
    }, [isBot, scaptcha_params]);

    useEffect(() => {
        if (!scaptcha_session || !scaptcha_params) {
            setIsenabled(false);
            return;
        }
        const date = new Date(scaptcha_session?.created_at).getTime();
        const now = new Date().getTime();
        (async function(){
            if (now > date + 18e5) {
                setIsenabled(false);
                const res = await fetch("/api/scaptcha/token", {
                    method: "DELETE",
                    headers: {
                        "x-scaptcha-session": scaptcha_params
                    }
                });
                localStorage.removeItem("scaptcha_params");
                if (!res.ok) {
                    console.error("Error delete failed.");
                }
                return;
            } else {
                localStorage.setItem("scaptcha_params", scaptcha_params);
                setIsenabled(true);
            }
        })();
    }, [scaptcha_session]);

    useEffect(() => {
        if (typeof document !== 'undefined' && typeof window !== "undefined") {
            document.body.style.overflow = menuStatus ? "hidden" : "";
            return () => {
                document.body.style.overflow = "";
            };
        }
    }, [menuStatus]);

    useEffect(() => {
        supabaseClient.auth.getUser().then(({ data }) => {
            if (data.user) {
                setUser(data.user);
            }
        });
    }, []);

    async function OnSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!user) {
            outputRef.current!.textContent = "Error 401 Unauthorized.";
            return;
        }
        const res = await fetch("/api/minecraft/relay/name_bosyu", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: user.email,
                user_id: user.id,
                name: name,
                userAgent: navigator.userAgent
            })
        })
        const data = await res.json();
        if (data.message) {
            outputRef.current!.textContent = data.message;
        }
    }
    const handleClick = () => {
        setMenuStatus(prev => !prev);
    };
    return(
        <>
            <Head>
                <title>マイクラリレー 2027 名前募集</title>
            </Head>
            <MenuJp handleClick={handleClick} menuStatus={menuStatus}/>
            <div className={styles.contentsWrapper}>
                <HeaderJp handleClick={handleClick}/>
                <div className={styles.contents}>
                    <LeftMenuJp URL="/minecraft/relay/name_bosyu" rupages="false"/>
                    <main className={`${styles.MC_Theme_Vanilla} ${styles.MC_Layout_Article}`} style={{ padding: '2rem', flex: 1 }}>
                        <h1 className={`${styles.MC_Heading_1} ${styles.MC_Link_Style_RichText}`}>マイクラリレー 2027 名前募集</h1>
                        <p>現在、次回のマイクラリレーのタイトル名を募集しています。</p>
                        <p>以下のフォームから応募下さい。</p>
                        {(isBot || isenabled ? (
                            <>
                                <form onSubmit={OnSubmit}>
                                    <label htmlFor="name">
                                        名前案:
                                        <input type="text" id="name" name="name" onChange={(e) => setName(e.target.value)} required />
                                    </label>
                                    <button type="submit">送信</button>
                                </form>
                                <p ref={outputRef}></p>
                            </>
                        ) : (
                            <p><a href={`https://sakitibi.github.io/selects/e38182e38195e382afe383a957696b69e7b7a8e99b86?redirect=${encodeURIComponent("/minecraft/relay/name_bosyu")}`}>応募するためにはSCaptcha認証が必要です。</a></p>
                        ))}
                        <p style={{ marginTop: "2rem", fontSize: "0.875rem", color: "#666" }}>
                            ロシア語ページ無くてごめんなさい、
                        </p>
                        <p>作成: 2027年1月2日(土) 最終更新日: 2027年1月2日(土)</p>
                        <p><small>著者: 外村 夏芽</small></p>
                    </main>
                    <RightMenuJp/>
                </div>
                <FooterJp/>
            </div>
        </>
    )
}