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
import { ScaptchaSessionProps } from "@/pages/login";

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
    const [isBot, setIsBot] = useState(true);
    const [scaptcha_params, setScaptcha_params] = useState<string | null>(null);
    const [scaptcha_session, setScaptcha_session] = useState<ScaptchaSessionProps | null>(null);
    const [isenabled, setIsenabled] = useState<boolean | null>(null);
    const [scaptcha_redirurl, setScaptchaRedirURL] = useState<string>("");
    const playListId = "PLM8yIDfVIOcU";
    const videos: Object = {
        "アットおどろく:マルベロス(30分動画)": {
            video_id: "https://youtube.com/@odoroku_o_o",
            time: "10:00"
        },
        "めめんともり": {
            video_id: "https://youtube.com/@Memento-mori",
            time: "10:30"
        },
        "あかさかの箱": {
            video_id: "https://youtube.com/watch?v=BZlhLiPuwhk",
            time: "10:45"
        },
        "ぷちぷち【ぷちひなフレンズ】": {
            video_id: "https://youtube.com/watch?v=4jRPQW9c8CY",
            time: "11:00"
        },
        "ぼんじゅうる / ドズル社": {
            video_id: "https://youtube.com/@bonj55",
            time: "11:15"
        },
        "ウパパロン": {
            video_id: "https://youtube.com/@upapalon25",
            time: "11:30"
        },
        "さかいさんだー": {
            video_id: "https://youtube.com/watch?v=3xvJStFBiFQ",
            time: "11:45"
        },
        "カズゲームズ/Gaming Kazu": {
            video_id: "https://youtube.com/watch?v=uIRHQPEUh_g",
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
        "みぞれch(30分動画)": {
            video_id: "https://youtube.com/@mizore471",
            time: "12:30"
        },
        "りもこん": {
            video_id: "https://youtube.com/watch?v=cWfOzErr42g",
            time: "13:00"
        },
        "Latte": {
            video_id: "https://youtube.com/@Latte1729",
            time: "13:15"
        },
        "べるちゃんねる！": {
            video_id: "https://youtube.com/@bell_shiny",
            time: "13:30"
        },
        "和音GAMES / わおんげーむず": {
            video_id: "https://youtube.com/@waongames",
            time: "13:45"
        },
        "きゅうのすけch": {
            video_id: "https://youtube.com/@kyunosuke_odomin",
            time: "14:00",
            color: "#00bc77"
        },
        "さぁーもんch【ゆっくり実況】": {
            video_id: "https://youtube.com/@saamon",
            time: "14:15"
        },
        "ぽこにゃん": {
            video_id: "https://youtube.com/@pokonyan",
            time: "14:30"
        },
        "メテヲs7のゆっくり実況部屋": {
            video_id: "https://youtube.com/@meteor_s7",
            time: "14:45"
        },
        "おおはらMEN / ドズル社": {
            video_id: "https://youtube.com/@ooharaMen",
            time: "15:00"
        },
        "さんちゃんく！": {
            video_id: "https://youtube.com/watch?v=Wyde21t8WpI",
            time: "15:15"
        },
        "カラフルピーチ(30分動画)": {
            video_id: "https://youtube.com/watch?v=PX8DjS9-Mr8",
            time: "15:30"
        },
        "14人TV【公式】🌿🥺": {
            video_id: "https://youtube.com/watch?v=PuhXm8jABAA",
            time: "16:00",
            color: "#00bc77"
        },
        "よろずやちゃんねる🍭": {
            video_id: "https://youtube.com/watch?v=nwzWKw3KAR8",
            time: "16:15"
        },
        "ゆっくりなるたく": {
            video_id: "https://youtube.com/watch?v=tNj5IpZqoL0",
            time: "16:30"
        },
        "ゆいねるch.": {
            video_id: "https://youtube.com/watch?v=I7OTZJogmYY",
            time: "16:45"
        },
        "あげるくん": {
            video_id: "https://youtube.com/@SHIMAJIROCH",
            time: "17:00",
            color: "#ffff00"
        },
        "凸もり": {
            video_id: "https://youtube.com/@totsumori-live",
            time: "17:15"
        },
        "せぶーん/dgsseven": {
            video_id: "https://youtube.com/watch?v=D5nt_VnxIVw",
            time: "17:30"
        },
        "HNWL5100": {
            video_id: "https://youtube.com/@HNWL5100",
            time: "17:45"
        },
        "きおきお🟢": {
            video_id: "https://youtube.com/watch?v=qV5UIoOC_RE",
            time: "18:00"
        },
        "ふうはや": {
            video_id: "https://youtube.com/@fuughaya",
            time: "18:15"
        },
        "ななっし～": {
            video_id: "https://youtube.com/@nanashi_ykr",
            time: "18:30"
        },
        "しろくる": {
            video_id: "https://youtube.com/watch?v=8iNAXr_7hLw",
            time: "18:45"
        },
        "赤髪のとものゲーム実況チャンネル!!": {
            video_id: "https://youtube.com/watch?v=lslpLSClIYU",
            time: "19:00"
        },
        "茶子 / ゆっくり実況": {
            video_id: "https://youtube.com/@chaaaco",
            time: "19:15"
        },
        "おらふくん / ドズル社": {
            video_id: "https://youtube.com/@ORAFKUN",
            time: "19:30"
        },
        "ぴくとはうす": {
            video_id: "https://youtube.com/watch?v=T0Lw-X4W1To",
            time: "19:45"
        },
        "しぇいどch": {
            video_id: "https://youtube.com/@shade_dorediadot",
            time: "20:00"
        },
        "おんりー / ドズル社": {
            video_id: "https://youtube.com/watch?v=LbSUjgxYh7U",
            time: "20:15"
        },
        "ドズル社(30分動画)": {
            video_id: "https://youtube.com/watch?v=9iUmOCq_rrg",
            time: "20:30"
        },
    };
    useEffect(() => {
        if (typeof window === 'undefined') {
            setIsBot(true);
            return;
        }

        const ua = navigator.userAgent;
        const bot =
            /(Googlebot|Google-InspectionTool|AdsBot-Google|bingbot|Slurp|DuckDuckBot|YandexBot|Baiduspider|facebook\.com|HeadlessChrome|Google-Safety)/i.test(ua);

        setIsBot(bot);

        console.log('[UA]', ua);
        console.log('[isBot]', bot);
    }, []);
    useEffect(() => {
        if (typeof document !== 'undefined' && typeof window !== "undefined") {
            document.body.style.overflow = menuStatus ? "hidden" : "";
            return () => {
                document.body.style.overflow = "";
            };
        }
    }, [menuStatus]);
    useEffect(() => {
        if (!location || !location.pathname) return;
        setScaptchaRedirURL(`https://sakitibi.github.io/selects/e38182e38195e382afe383a957696b69e7b7a8e99b86?redirect=${encodeURIComponent(`${location.pathname}`)}`);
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
                    <main className={`${styles.MC_Theme_Vanilla} ${styles.MC_Layout_Article}`} style={{ padding: '2rem', flex: 1 }}>
                        {isenabled || isBot ? (
                            <>
                                <h1 className={`${styles.MC_Heading_1} ${styles.MC_Link_Style_RichText}`}>マイクラリレー 2026 〜クールに決めよう！〜</h1>
                                <p>ロシア語ページ無くてごめんなさい、</p>
                                <p>開催時間: <strong>2026年12月31日(木) 10:00〜21:00</strong>※ 当初の2026年12月26日(土)から変更になりました。</p>
                                <p>今回もダイジェスト動画は出しませんのでご注意下さい。</p>
                                <p>再生リスト: <a href={`https://youtube.com/playlist?list=${playListId}`}>ここ</a></p>
                                <p>今年も残すところあとわずかとなりましたが、今回の年末年始はほとんどの人が17連休。みなさんは年末をどのように過ごす予定ですか？実家に帰省する方、おせちを予約してワクワクしている方、大掃除をしてスッキリと新年を迎える方、1 年を振り返りながら来年の計画を立てる方、旅行に行く方 (うらやましいですね)。</p>
                                <p>年末に予定がある方にとっても、著者のようにこたつからなるべく出ないよう細心の注意を払ってマイクラを楽しむ方にとっても、きっと喜んでいただけるお知らせがあります！</p>
                                <p>12月31日(木)に、今年もマイクラリレーを開催します！</p>
                                <p>今回で 9 回目となるマイクラリレーでは、41 組のクリエイターがリレー式でマインクラフトの動画をプレミア公開していきます。</p>
                                <p>毎年異なるテーマでたくさんのクリエイターが繋ぐマイクラリレー。今回のテーマは「冬」に決定しました！雪合戦をしてみたり、ひんやりしたお城を建築してみたり、最近登場した氷の洞窟を探索してみたり...。参加クリエイターは、それぞれが考える「冬」をテーマにした動画を準備しています。</p>
                                <p>12月31日(木)は著者と一緒に、部屋を暖かくして年越しそばを食べながらクールなマイクラ実況を楽しむのはいかがでしょうか？</p>
                                <p>12月31日(木)は著者と一緒に、部屋を暖かくしてクールなマインクラフト実況を楽しむのはいかがでしょうか？</p>
                                <p>果たして、どんなクールな動画が公開されるのか...？それぞれのチャンネルで公開される動画を楽しみにしていてください！</p>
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
                                                    let video_link:string = value.video_id;
                                                    if (video_link.includes("watch?v=")) {
                                                        video_link = video_link + `&list=${playListId}&index=${index + 1}`;
                                                    }
                                                    return (
                                                        <tr style={{height: '21.0px'}} key={`MRV-${key}`}>
                                                            <td style={TdStyles}>{value.time}</td>
                                                            <td style={TdStyles}>
                                                                {value.video_id ?
                                                                    <a
                                                                        style={{color: value.color ? value.color : "inherit"}}
                                                                        className="video_link"
                                                                        href={video_link}
                                                                    >
                                                                        {key}
                                                                    </a> : key}
                                                            </td>
                                                        </tr>
                                                    )
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                </section>
                                <p>上記タイムテーブルの通り、12月31日(木)10時より 11時間、連続でマイクラの実況を楽しんでいただけます。</p>
                                <p>推しクリエイターの動画はもちろん、普段はあまり見る機会のないクリエイターの動画も見てみてはいかがでしょうか！</p>
                                <p>作成: 2026年12月15日(火) 最終更新日: 2026年12月25日(金)</p>
                                <p><small>著者: 髙坂 結衣 タイトル発案: 野田 ひかり</small></p>
                            </>
                        ) : (
                            <>
                                <h1 className={`${styles.MC_Heading_1} ${styles.MC_Link_Style_RichText}`}>現在、アクセスが集中している為、ただいま一時的にSCaptcha認証を導入しています。</h1>
                                <p>このページを閲覧する場合には<a href={scaptcha_redirurl}>SCaptcha認証</a>をして下さい。</p>
                            </>
                        )}
                    </main>
                    <RightMenuJp/>
                </div>
                <FooterJp/>
            </div>
        </>
    )
}