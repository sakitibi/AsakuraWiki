import Head from "next/head"
import styles from '@/css/index.module.css';
import HeaderJp from '@/utils/pageParts/top/jp/Header';
import LeftMenuJp from '@/utils/pageParts/top/jp/LeftMenu';
import RightMenuJp from '@/utils/pageParts/top/jp/RightMenu';
import FooterJp from '@/utils/pageParts/top/jp/Footer';
import MenuJp from '@/utils/pageParts/top/jp/Menu';
import { useState, useEffect } from "react";
import { company } from "@/utils/version";

export default function MinecraftRelay(){
    const [menuStatus, setMenuStatus] = useState<boolean>(false);
    useEffect(() => {
        if (typeof document !== 'undefined' && typeof window !== "undefined") {
            document.body.style.overflow = menuStatus ? "hidden" : "";
            return () => {
                document.body.style.overflow = "";
            };
        }
    }, [menuStatus]);
    const handleClick = () => {
        setMenuStatus(prev => !prev);
    };
    return(
        <>
            <Head>
                <title>マイクラリレー 公式</title>
            </Head>
            <MenuJp handleClick={handleClick} menuStatus={menuStatus}/>
            <div className={styles.contentsWrapper}>
                <HeaderJp handleClick={handleClick}/>
                <div className={styles.contents}>
                    <LeftMenuJp URL="/minecraft/relay" rupages="false"/>
                    <main style={{ padding: '2rem', flex: 1 }}>
                        <h1>マイクラリレー</h1>
                        <section className="descriptions">
                            <h2>マイクラリレーとは</h2>
                            <p>{company}が開催する動画企画で、多数のクリエイターがテーマに沿ったマイクラ動画をリレー形式で順番にプレミア公開していくイベントです。</p>
                            <p>開催ごとに共通のテーマが設けられ、各クリエイターが独自の解釈で企画や建築、サバイバル挑戦などの動画を制作します。</p>
                        </section>
                        <p>ロシア語ページ無くてごめんなさい、</p>
                        {/*<p>今回のマイクラリレーは</p>
                        <p><strong>マイクラリレー 〜クールに決めよう！〜</strong></p>
                        <p>に決定!</p>
                        <p><a href="/minecraft/relay/cool">詳しくはこちらで</a></p>*/}
                        <p>過去に開催されたマイクラリレー</p>
                        <ul>
                            <li><a href="/minecraft/relay/cool">マイクラリレー 2026 〜クールに決めよう！〜</a></li>
                            <li><a href="/minecraft/relay/many-many-many">マイクラリレー2025〜メニー！メニー！メニー!〜</a></li>
                            <li><a href="https://youtube.com/playlist?list=PLDsY7IAMYhhjb576bbS0QVR0lcrZA5INq">あさクラ4周年記念！マイクラリレー2024〜勇気をつなげよう〜</a></li>
                            <li>マイクラリレー <br/> 〜君の世界をカタチにしよう〜(2023分の振り替え)</li>
                            <li>マイクラリレー 2023 未開催</li>
                            <li>マイクラリレー 2022<br/>〜 みんなのストーリー</li>
                            <li>マイクラリレー 2021 〜 アップデート！</li>
                            <li>マイクラリレー 〜 年越し 2020</li>
                            <li>Minecraft10周年特別企画：マイクラリレー (2019)</li>
                        </ul>
                    </main>
                    <RightMenuJp/>
                </div>
                <FooterJp/>
            </div>
        </>
    )
}