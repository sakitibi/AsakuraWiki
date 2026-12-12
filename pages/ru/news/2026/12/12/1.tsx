import Head from 'next/head';
import styles from '@/css/index.module.css';
import LeftMenuRu from '@/utils/pageParts/top/ru/LeftMenu';
import MenuRu from '@/utils/pageParts/top/ru/Menu';
import RightMenuRu from '@/utils/pageParts/top/ru/RightMenu';
import { useState, useEffect } from 'react';
import HeaderRu from '@/utils/pageParts/top/ru/Header';
import FooterRu from '@/utils/pageParts/top/ru/Footer';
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
                <title>2026/12/12 Некоторые частные железные дороги Ochibi приостановят работу на некоторых станциях зимой</title>
            </Head>
            <MenuRu handleClick={handleClick} menuStatus={menuStatus}/>
            <div className={styles.contentsWrapper}>
                <HeaderRu handleClick={handleClick}/>
                <div className={styles.contents}>
                    <LeftMenuRu URL="/news/2026/12/12/1"/>
                    <main style={{ padding: '2rem', flex: 1 }}>
                        <h1>2026/12/12 Некоторые частные железные дороги Ochibi приостановят работу на некоторых станциях зимой</h1>
                        <p>Для подготовки к сильному снегу некоторые станции частной железной дороги Ochibi приостановят работу в зимний сезон.</p>
                        <p>Соответствующие станции: Северо-Западный Юкимори, ледник Дансюэ, долина Первозданного леса, северо-западный Тайсэцу, Северо-западный изолированный остров, Кодан, Юй</p>
                        <p>Автор: Куруми Ёсимото</p>
                    </main>
                    <RightMenuRu/>
                </div>
                <FooterRu/>
            </div>
        </>
    )
}