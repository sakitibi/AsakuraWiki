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

export default function MinecraftRelayNameBosyu(){
    const [menuStatus, setMenuStatus] = useState<boolean>(false);
    const outputRef = useRef<HTMLParagraphElement>(null);
    const [user, setUser] = useState<User | null>();
    const [name, setName] = useState<string>("");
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
                        <form onSubmit={OnSubmit}>
                            <label htmlFor="name">
                                名前案:
                                <input type="text" id="name" name="name" onChange={(e) => setName(e.target.value)} required />
                            </label>
                            <button type="submit">送信</button>
                        </form>
                        <p ref={outputRef}></p>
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