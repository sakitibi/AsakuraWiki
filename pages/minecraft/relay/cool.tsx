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

export default function MinecraftRelayCool(){
    const [menuStatus, setMenuStatus] = useState<boolean>(false);
    const playListId = "PLM8yIDfVIOcU";
    const videos: Object = {
        "アットおどろく:マルベロス": {
            video_id: "https://youtube.com/@odoroku_o_o",
            time: "10:00"
        },
        "めめんともり": {
            video_id: "https://youtube.com/@Memento-mori",
            time: "10:15"
        },
        "ぼんじゅうる / ドズル社": {
            video_id: "https://youtube.com/@bonj55",
            time: "10:30"
        },
        "あかさかの箱": {
            video_id: "https://youtube.com/@akasakabox",
            time: "10:45"
        },
        "ぷちぷち【ぷちひなフレンズ】": {
            video_id: "https://youtube.com/@putiputi_dayo",
            time: "11:00"
        },
        "ウパパロン": {
            video_id: "https://youtube.com/@upapalon25",
            time: "11:15"
        },
        "みぞれch": {
            video_id: "https://youtube.com/@mizore471",
            time: "11:30"
        },
        "さかいさんだー": {
            video_id: "https://youtube.com/@Sakai_Thunder",
            time: "11:45"
        },
        "カズゲームズ/Gaming Kazu": {
            video_id: "https://youtube.com/@kazukura",
            time: "12:00"
        },
        "ヒナの隠れ家": {
            video_id: "https://youtube.com/@HinaRuka21",
            time: "12:15"
        },
        "SKNewRoles(投稿のみ)": {
            video_id: "https://youtube.com/@SKNewRoles/posts",
            time: "12:30"
        },
    };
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
                <title>マイクラリレー 2026 〜クールに決めよう！〜 公式</title>
            </Head>
            <MenuJp handleClick={handleClick} menuStatus={menuStatus}/>
            <div className={styles.contentsWrapper}>
                <HeaderJp handleClick={handleClick}/>
                <div className={styles.contents}>
                    <LeftMenuJp URL="/minecraft/relay/cool" rupages="false"/>
                    <main style={{ padding: '2rem', flex: 1 }}>
                        <h1 className={styles.MC_Heading_1}>マイクラリレー 2026 〜クールに決めよう！〜</h1>
                        <p>ロシア語ページ無くてごめんなさい、</p>
                        <p>開催時間: 2026年12月31日(木) 10:00〜21:00</p>
                        <p>再生リスト: <a href={`https://youtube.com/playlist?list=${playListId}`}>ここ</a></p>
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
                                        {Object.entries(videos).map(([key, value], index) => {
                                            return (
                                                <tr style={{height: '21.0px'}} key={`MRV-${key}`}>
                                                    <td style={TdStyles}>{value.time}</td>
                                                    <td style={TdStyles}>
                                                        {value.video_id ?
                                                            <a className="video_link" href={value.video_id + `&list=${playListId}&index=${index + 1}`}>{key}</a> : key}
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