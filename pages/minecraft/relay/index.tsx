import Head from "next/head";
import Link from "next/link";
import styles from "@/css/index.module.css";
import HeaderJp from "@/utils/pageParts/top/jp/Header";
import LeftMenuJp from "@/utils/pageParts/top/jp/LeftMenu";
import RightMenuJp from "@/utils/pageParts/top/jp/RightMenu";
import FooterJp from "@/utils/pageParts/top/jp/Footer";
import MenuJp from "@/utils/pageParts/top/jp/Menu";
import { useState, useEffect } from "react";
import { company } from "@/utils/version";

export default function MinecraftRelay() {
    const [menuStatus, setMenuStatus] = useState<boolean>(false);

    useEffect(() => {
        if (typeof document !== "undefined" && typeof window !== "undefined") {
            document.body.style.overflow = menuStatus ? "hidden" : "";
            return () => {
                document.body.style.overflow = "";
            };
        }
    }, [menuStatus]);

    const handleClick = () => {
        setMenuStatus((prev) => !prev);
    };

    return (
        <>
            <Head>
                <title>マイクラリレーとは？企画概要と魅力｜マイクラリレー 公式</title>
                <meta
                    name="description"
                    content={`${company}が開催するマイクラリレーとは、多数のクリエイターが共通テーマに沿って動画をリレー形式でプレミア公開する企画です。企画の仕組みや特徴、過去の開催記録を掲載しています。`}
                />
                <meta property="og:title" content="マイクラリレーとは？企画概要と魅力｜マイクラリレー 公式" />
                <meta
                    property="og:description"
                    content={`${company}が開催するマイクラリレーの概要と楽しみ方、過去の開催記録を紹介します。`}
                />
                <meta property="og:type" content="website" />
            </Head>

            <MenuJp handleClick={handleClick} menuStatus={menuStatus} />
            <div className={styles.contentsWrapper}>
                <HeaderJp handleClick={handleClick} />
                <div className={styles.contents}>
                    <LeftMenuJp URL="/minecraft/relay" rupages="false" />
                    <main style={{ padding: "2rem", flex: 1 }}>
                        <h1>マイクラリレーとは</h1>

                        <section className="descriptions">
                            <p>
                                <strong>マイクラリレー</strong>は、{company}
                                が開催する動画企画で、多数のクリエイターがテーマに沿ったマイクラ動画をリレー形式で順番にプレミア公開していくイベントです。
                            </p>
                            <h2>企画の特徴・見どころ</h2>
                            <ul>
                                <li>開催ごとに共通のテーマが設けられる</li>
                                <li>各クリエイターが独自の解釈で企画や建築、サバイバル挑戦などの動画を制作する</li>
                                <li>リレー形式で順番にプレミア公開されるため、すぐ次の動画を楽しめる</li>
                            </ul>
                        </section>

                        <section className="history" style={{ marginTop: "2.5rem" }}>
                            <h2>過去に開催されたマイクラリレー</h2>
                            <ul>
                                <li>
                                    <Link href="/minecraft/relay/cool">
                                        マイクラリレー 2026 〜クールに決めよう！〜
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/minecraft/relay/many-many-many">
                                        マイクラリレー2025〜メニー！メニー！メニー!〜
                                    </Link>
                                </li>
                                <li>
                                    <a
                                        href="https://youtube.com/playlist?list=PLDsY7IAMYhhjb576bbS0QVR0lcrZA5INq"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        あさクラ4周年記念！マイクラリレー2024〜勇気をつなげよう〜
                                    </a>
                                </li>
                                <li>
                                    マイクラリレー <br /> 〜君の世界をカタチにしよう〜(2023分の振り替え)
                                </li>
                                <li>マイクラリレー 2023 未開催</li>
                                <li>
                                    マイクラリレー 2022
                                    <br />〜 みんなのストーリー
                                </li>
                                <li>マイクラリレー 2021 〜 アップデート！</li>
                                <li>マイクラリレー 〜 年越し 2020</li>
                                <li>Minecraft10周年特別企画：マイクラリレー (2019)</li>
                            </ul>
                        </section>

                        <p style={{ marginTop: "2rem", fontSize: "0.875rem", color: "#666" }}>
                            ロシア語ページ無くてごめんなさい、
                        </p>
                    </main>
                    <RightMenuJp />
                </div>
                <FooterJp />
            </div>
        </>
    );
}