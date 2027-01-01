import Head from "next/head";
import Link from "next/link";
import styles from "@/css/index.module.css";
import HeaderJp from "@/utils/pageParts/top/jp/Header";
import LeftMenuJp from "@/utils/pageParts/top/jp/LeftMenu";
import RightMenuJp from "@/utils/pageParts/top/jp/RightMenu";
import FooterJp from "@/utils/pageParts/top/jp/Footer";
import MenuJp from "@/utils/pageParts/top/jp/Menu";
import { useState, useEffect } from "react";

export default function MinecraftVS() {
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
                <title>マイクラバーサスとは？｜マイクラバーサス 公式</title>
                <meta
                    name="description"
                    content="マイクラバーサスの公式サイト。前身「さきちび学園」からの発祥や歴史、2022年〜2026年の各開催回（第1回〜第7回）の記録をまとめています。"
                />
                <meta
                    property="og:title"
                    content="マイクラバーサスとは？｜マイクラバーサス 公式"
                />
                <meta
                    property="og:description"
                    content="マイクラバーサスの概要と発祥「さきちび学園」からの歴史、各開催回の記録を紹介します。"
                />
                <meta property="og:type" content="website" />
            </Head>

            <MenuJp handleClick={handleClick} menuStatus={menuStatus} />
            <div className={styles.contentsWrapper}>
                <HeaderJp handleClick={handleClick} />
                <div className={styles.contents}>
                    <LeftMenuJp URL="/minecraft/vs" rupages="false" />
                    <main style={{ padding: "2rem", flex: 1 }}>
                        <h1>マイクラバーサスとは</h1>

                        <section className="descriptions">
                            <p>
                                <strong>マイクラバーサス</strong>は、2022年4月1日にスタートした「さきちび学園」を前身とする企画です。ルールやチームの色などは当初からほぼ変わらず受け継がれていますが、<br/>「マイクラバーサス 〜 ハント・アンド・ラン 〜 赤ちゃんモブを見つけよう！」のみ、ハンターズとランナーズに分かれる方式になりました。
                            </p>
                            <p>
                                なお、Minecraft公式のイベントと誤解されることがありますが、歴史のとおり「さきちび学園」を発祥とする企画です。
                            </p>
                        </section>

                        <section id="history" style={{ marginTop: "2.5rem" }}>
                            <h2>マイクラバーサスの歴史・開催記録</h2>
                            <ul>
                                <li>
                                    2022年4月1日 マイクラバーサスの前身となる「さきちび学園」がスタートする
                                    <br />
                                    当初のルールもチームの色も現在とほぼ同じ
                                </li>
                                <li>
                                    2022年4月9日 内容が90%同じな「マインクラフトバーサス」が作成された
                                </li>
                                <li>
                                    2022年9月4日 マインクラフトバーサスの第2回が配信された（一方さきちび学園は第6回に）
                                </li>
                                <li>
                                    2023年3月22日 同年1月26日に旧さきくらが現在のあさクラになったのに合わせて、さきちび学園は廃止された
                                </li>
                                <li>2023年12月10日 マイクラバーサスは第4回を配信した</li>
                                <li>
                                    2024年9月3日 第5回のマイクラサス 〜 サマーバトル！が開催された
                                </li>
                                <li>
                                    2025年9月2日 第6回の
                                    <Link href="/minecraft/vs/happy-ghast-sky-battle">
                                        マイクラバーサス 〜 ハッピーガスト スカイバトル！
                                    </Link>
                                    が開催された
                                </li>
                                <li>
                                    2026年5月5日 第7回の
                                    <Link href="/minecraft/vs/hunt-and-run">
                                        マイクラバーサス 〜 ハント・アンド・ラン 〜 赤ちゃんモブを見つけよう！
                                    </Link>
                                    が開催された
                                </li>
                            </ul>
                        </section>

                        <p style={{ marginTop: "2rem", fontSize: "0.875rem", color: "#666" }}>
                            ※現在、ロシア語ページには対応していません。
                        </p>
                    </main>
                    <RightMenuJp />
                </div>
                <FooterJp />
            </div>
        </>
    );
}