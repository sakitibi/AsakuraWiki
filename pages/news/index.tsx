import Head from 'next/head';
import { useState, useEffect } from 'react';
import styles from '@/css/index.module.css';
import MenuJp from '@/utils/pageParts/top/jp/Menu';
import LeftMenuJp from '@/utils/pageParts/top/jp/LeftMenu';
import RightMenuJp from '@/utils/pageParts/top/jp/RightMenu';
import HeaderJp from '@/utils/pageParts/top/jp/Header';
import FooterJp from '@/utils/pageParts/top/jp/Footer';
import { kokuseiChousaStr } from '@/pages/news/2025/10/08/1';
import { GetServerSideProps } from 'next';
import { company } from '@/utils/version';

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
    res.setHeader(
        'Cache-Control',
        'public, s-maxage=300, stale-while-revalidate=59'
    );

    return {
        props: {},
    };
}

export default function NewsPage() {
    const [menuStatus, setMenuStatus] = useState(false);
    useEffect(() => {
        if(typeof document !== "undefined"){
            document.body.style.overflow = menuStatus ? "hidden" : "";
            return () => {
                document.body.style.overflow = "";
            };
        }
    }, [menuStatus]);
    const handleClick = () => {
        setMenuStatus(prev => !prev);
    };
    return (
        <>
            <Head>
                <title>『公式』あさクラニュース!</title>
            </Head>
            <MenuJp handleClick={handleClick} menuStatus={menuStatus}/>
            <div className={styles.contentsWrapper}>
                <HeaderJp handleClick={handleClick}/>
                <div className={styles.contents}>
                    <LeftMenuJp URL="/news"/>
                    <main style={{ padding: '2rem', flex: 1 }}>
                        <h1>『公式』あさクラニュース!</h1>
                        <ul>
                            <li>2026/12/16 <a href="/news/2026/12/16/1">大晦日にマイクラリレーを開催します!</a></li>
                            <li>2026/12/12 <a href="/news/2026/12/12/1">おちび私鉄で一部の駅を冬季運休</a></li>
                            <li>2026/11/12 <a href="/news/2026/11/12/1">{company}社内で大体育祭を実施します!</a></li>
                            <li>2026/11/08 <a href="/news/2026/11/08/1">あさクラWikiのREST APIをv3にアップグレードしました。</a></li>
                            <li>2026/10/12 <a href="/news/2026/10/12/1">昨日、役員選挙をしました。今日、社員総会をしました。</a></li>
                            <li>2026/10/03 <a href="/news/2026/10/03/1">明日、内定式をします。</a></li>
                            <ol reversed>
                                <li>2026/09/26 <a href="/news/2026/09/26/2">今年一番の朗報</a></li>
                                <li>2026/09/26 <a href="/news/2026/09/26/1">昨日、内定式の予行をしました。</a></li>
                            </ol>
                            <li>2026/09/05 <a href="/news/2026/09/05/1">名前は長い方が有利に対して緊急事態発令</a></li>
                            <li>2026/08/02 <a href="/news/2026/08/02/1">明日、第十四回退社式を実行します</a></li>
                            <ol reversed>
                                <li>2026/07/19 <a href="/news/2026/07/19/3">広報委員会の写真撮影活動について 3ページ目</a></li>
                                <li>2026/07/19 <a href="/news/2026/07/19/2">広報委員会の写真撮影活動について 2ページ目</a></li>
                                <li>2026/07/19 <a href="/news/2026/07/19/1">広報委員会の写真撮影活動について</a></li>
                            </ol>
                            <li>2026/07/07 <a href="/news/2026/07/07/1">臨時列車運転のお知らせ</a></li>
                            <li>2026/06/26 <a href="/news/2026/06/26/1">明日でついに当Wiki1周年!</a></li>
                            <li>2026/05/24 <a href="/news/2026/05/24/1">今年の特急サンゴの運行経路について</a></li>
                            <li>2026/05/02 <a href="/news/2026/05/02/1">絶海の孤島沖で震度4を観測</a></li>
                            <li>2026/04/25 <a href="/news/2026/04/25/1">名前は長い方が有利の被害者が410人を超えました。</a></li>
                            <li>2026/03/08 <a href="/news/2026/03/08/1">名前は長い方が有利対策のAI開発</a></li>
                            <li>2026/02/23 <a href="/news/2026/02/23/1">大事なお知らせ</a></li>
                            <li>2026/01/31 <a href="/news/2026/01/31/1">緊急速報 名前は長い方が有利の被害者が1日平均過去最大です</a></li>
                            <li>2026/01/25 <a href="/news/2026/01/25/1">また同じ時期に大量のメンバー申請が来た為、</a></li>
                            <li>2025/12/22 <a href="/news/2025/12/22/1">24日〜25日について</a></li>
                            <li>2025/12/14 <a href="/news/2025/12/14/1">18日〜14ninGamesStore本格開設!</a></li>
                            <li>2025/11/13 <a href="/news/2025/11/13/1">あさクラ西部の雪原地帯で大雪観測</a></li>
                            <li>2025/10/08 <a href="/news/2025/10/08/1">「{kokuseiChousaStr}」は個人情報を抜くための罠です!!</a></li>
                            <hr/>
                            <li>2025/09/28</li>
                            <ol reversed>
                                <li><a href="/news/2025/09/28/3">明後日のイベントの詳細</a></li>
                                <li><a href="/news/2025/09/28/2">明日あさクラメンバーのちびちゃんが名前変更します</a></li>
                                <li><a href="/news/2025/09/28/1">親友の家に天皇皇后陛下様が来るので.</a></li>
                            </ol>
                            <hr/>
                            <li>2025/09/15 <a href="/news/2025/09/15/1">ついに明日であさクラパート500!</a></li>
                            <li>2025/09/13 <a href="/news/2025/09/13/1">名前は長い方が有利の配信で<br/>起こった悪質な荒らし行為</a></li>
                            <li>2025/08/31 <a href="/news/2025/08/31/1">元神 魔王を違反点多すぎるので一発で<br/>通報レベルで悪質なユーザーに追加</a></li>
                            <li>2025/08/28 <a href="/news/2025/08/28/1">マイクラバーサス ハッピーガスト スカイバトル! が開催されます!</a></li>
                            <li>2025/08/17 <a href="/news/2025/08/17/1">朗報!、おととい〜昨日ごろ、マイ鉄ネットワークに<br/>誰かが攻撃してくれました!</a></li>
                            {/*<li>2025/07/26 <a href='/news/2025/07/26/1'>超朗報! Minecraft総合交通(mgtn)<br/>がBANされたあああぁ!</a></li>*/}
                            {/*<li>2025/07/23 <a href="/news/2025/07/23/1">第二都市ニュータウン南西側の城の外観完成!</a></li>*/}
                            {/*<li>2025/07/22 <a href="/news/2025/07/22/1">第二都市ニュータウン南西側に城建設中..</a></li>*/}
                            {/*<li>2025/07/18 <a href="/news/2025/07/18/1">あさクラ会議がシステムトラブルで延期に..</a></li>*/}
                            {/*<li>2025/07/16 <a href="/news/2025/07/16/1">あさクラ南東部で強風被害が出ています、ご注意下さい</a></li>*/}
                        </ul>
                        <small>
                            注意 ここに出て来るものはあさクラ内の話です、<br/>実際のニュースとは関係無いものもあります、<br/>ネット系は全て関係あります、
                        </small>
                    </main>
                    <RightMenuJp/>
                </div>
                <FooterJp/>
            </div>
        </>
    )
}
