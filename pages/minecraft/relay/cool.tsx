import Head from "next/head"
import styles from '@/css/index.module.css';
import HeaderJp from '@/utils/pageParts/top/jp/Header';
import LeftMenuJp from '@/utils/pageParts/top/jp/LeftMenu';
import RightMenuJp from '@/utils/pageParts/top/jp/RightMenu';
import FooterJp from '@/utils/pageParts/top/jp/Footer';
import MenuJp from '@/utils/pageParts/top/jp/Menu';
import { useState, useEffect } from "react";
import { TableStyles, TdStyles } from "@/pages/minecraft/vs/happy-ghast-sky-battle";
import { GetServerSideProps } from 'next';

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
    res.setHeader(
        'Cache-Control',
        'public, s-maxage=604800, stale-while-revalidate=59'
    );

    return {
        props: {},
    };
}

export default function MinecraftRelay(){
    const [menuStatus, setMenuStatus] = useState<boolean>(false);
    const videos: Object = {
        "": {
            "video_id": "",
            "time": ""
        }
    };
    useEffect(() => {
        if (typeof document !== 'undefined' && typeof window !== "undefined") {
            document.body.style.overflow = menuStatus ? "hidden" : "";
            return () => {
                document.body.style.overflow = "";
            };
        }
    }, [menuStatus]);
    useEffect(() => {
        if(!document) return;
        const video_link = document.getElementsByClassName("video_link") as HTMLCollectionOf<HTMLAnchorElement>;
        for(let i = 0;i < video_link.length;i++){
            video_link[i].href = video_link[i].href + `&list=PLDsY7IAMYhhggK-LpIEx23u8ZYc06m4xM&index=${i + 1}`
        }
    }, []);
    const handleClick = () => {
        setMenuStatus(prev => !prev);
    };
    return(
        <>
            <Head>
                <title>マイクラリレー 2026 〜クールに決めよう！〜 公式</title>
            </Head>
            <MenuJp handleClick={handleClick} menuStatus={menuStatus}/>
            <div className={styles.contentsWrapper}>
                <HeaderJp handleClick={handleClick}/>
                <div className={styles.contents}>
                    <LeftMenuJp URL="/minecraft/relay/many-many-many" rupages="false"/>
                    <main style={{ padding: '2rem', flex: 1 }}>
                        <h1 className={styles.MC_Heading_1}>マイクラリレー 2026 〜クールに決めよう！〜</h1>
                        <p>ロシア語ページ無くてごめんなさい、</p>
                        <p>開催時間: 2026年12月31日(木) 10:00〜21:00</p>
                        <p>再生リスト: <a href="https://youtube.com/playlist?list=PLM8yIDfVIOcU">ここ</a></p>
                        <p>参加者:</p>
                        <section className={`${styles.MC_Bg_Inherit} ${styles.MC_Theme_Vanilla}`}>
                            <div className={styles.MC_articleGridA_sectionRef}></div>
                            <div className={styles.MC_Link_Style_RichText}>
                                <table style={TableStyles} id="MC_article_Table">
                                    <colgroup>
                                        <col width="100"/>
                                        <col width="343"/>
                                    </colgroup>
                                    <tbody>
                                        {Object.entries(videos).map(([key, value]) => {
                                            return (
                                                <tr style={{height: '21.0px'}} key={`MRV-${key}`}>
                                                    <td style={TdStyles}>{value.time}</td>
                                                    <td style={TdStyles}>
                                                        <a className="video_link" href={value.video_id}>{key}</a>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                        <p>上記タイムテーブルの通り、12 月 31 日 (木) 10 時より 11 時間、連続でマインクラフトの実況を楽しんでいただけます。</p>
                        <p>推しクリエイターの動画はもちろん、普段はあまり見る機会のないクリエイターの動画も見てみてはいかがでしょうか！</p>
                    </main>
                    <RightMenuJp/>
                </div>
                <FooterJp/>
            </div>
        </>
    )
}