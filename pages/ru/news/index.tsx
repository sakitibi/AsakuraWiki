import Head from 'next/head';
import styles from '@/css/index.module.css';
import { useEffect, useState } from 'react';
import MenuRu from '@/utils/pageParts/top/ru/Menu';
import LeftMenuRu from '@/utils/pageParts/top/ru/LeftMenu';
import RightMenuRu from '@/utils/pageParts/top/ru/RightMenu';
import HeaderRu from '@/utils/pageParts/top/ru/Header';
import FooterRu from '@/utils/pageParts/top/ru/Footer';
import { company } from '@/utils/version';

export default function NewsPage() {
    const [menuStatus, setMenuStatus] = useState(false);
    useEffect(() => {
        if(typeof document !== "undefined" && typeof window !== "undefined"){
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
                <title>『Официальные』новости Асакуры!</title>
            </Head>
            <MenuRu handleClick={handleClick} menuStatus={menuStatus}/>
            <div className={styles.contentsWrapper}>
                <HeaderRu handleClick={handleClick}/>
                <div className={styles.contents}>
                    <LeftMenuRu URL='/news'/>
                    <main style={{ padding: '2rem', flex: 1 }}>
                        <h1>『Официальные』новости Асакуры!</h1>
                        <ul>
                            <li>2026/12/12 <a href="/ru/news/2026/12/12/1">Некоторые частные железные дороги Ochibi приостановят работу на некоторых станциях зимой</a></li>
                            <li>2026/11/12 <a href="/ru/news/2026/11/12/1">{company} проведёт грандиозный спортивный фестиваль внутри компании!</a></li>
                            <li>2026/11/08 <a href="/ru/news/2026/11/08/1">Обновлен Asakura Wiki REST API до версии 3.</a></li>
                            <li>2026/10/12 <a href="/ru/news/2026/10/12/1">Вчера мы провели выборы в исполнительный орган. Сегодня мы провели общее собрание сотрудников.</a></li>
                            <li>2026/10/03 <a href="/ru/news/2026/10/03/1">Завтра я проведу церемонию предложения о работе.</a></li>
                            <ol reversed>
                                <li>2026/09/26 <a href="/ru/news/2026/09/26/2">Лучшие новости года</a></li>
                                <li>2026/09/26 <a href="/ru/news/2026/09/26/1">Вчера мы репетировали для церемонии предложения о работе.</a></li>
                            </ol>
                            <li>2026/09/05 <a href="/ru/news/2026/09/05/1">Для получения дополнительной информации нажмите здесь</a></li>
                            <li>2026/08/02 <a href="/ru/news/2026/08/02/1">Завтра состоится 14-я прощальная церемония.</a></li>
                            <li>2026/06/26 <a href="/ru/news/2026/06/26/1">Завтра наконец-то исполняется первая годовщина этой вики!</a></li>
                            <li>2026/05/24 <a href="/ru/news/2026/05/24/1">Что касается маршрута экспресса «Санго» в этом году</a></li>
                            <li>2026/05/02 <a href="/ru/news/2026/05/02/1">У побережья Зеккаинокоту было зафиксировано землетрясение сейсмической интенсивностью 4 балла.</a></li>
                            <li>2026/04/25 <a href="/ru/news/2026/04/25/1">Число жертв НМНГюри превысило 410 человек.</a></li>
                            <li>2026/03/08 <a href="/ru/news/2026/03/08/1">Разработка ИИ для борьбы с NMNGyuri</a></li>
                            <li>2026/01/31 <a href="/ru/news/2026/01/31/1">Срочные новости: Среднесуточное число жертв в НМНГюри достигло рекордного уровня.</a></li>
                            <li>2026/01/25 <a href='/ru/news/2026/01/25/1'>В связи с большим количеством одновременно полученных заявок на членство,</a></li>
                            <li>2025/12/22 <a href='/ru/news/2025/12/22/1'>Примерно 24-го и 25-го числа.</a></li>
                            <li>2025/11/13 <a href='/ru/news/2025/11/13/1'>Наблюдение за сильным снегопадом<br/> в районе снежного поля на западе Асакуры</a></li>
                            <li>2025/09/28</li>
                            <hr/>
                            <ol reversed>
                                <li><a href="/ru/news/2025/09/28/3">Подробности мероприятия послезавтра</a></li>
                                <li><a href="/ru/news/2025/09/28/2">Завтра участница Асакуры Чиби-чан сменит имя</a></li>
                                <li><a href="/ru/news/2025/09/28/1">Ее Величество Император и Императрица приезжают<br/> в дом моей лучшей подруги.</a></li>
                            </ol>
                            <hr/>
                            <li>2025/09/15 <a href="/ru/news/2025/09/15/1">Наконец, завтра Асакура Part 500!</a></li>
                            <li>2025/09/1З <a href="/ru/news/2025/09/13/1">лонамеренный вандализм, произошедший в NMNGyuri</a></li>
                            <li>2025/08/31 <a href="/ru/news/2025/08/31/1">元神 魔王 слишком много нарушений, поэтому он добавляется в уровень <br/>злонамеренных пользователей на уровне отчетности одним выстрелом</a></li>
                            <li>2025/08/17 <a href="/ru/news/2025/08/17/1">Хорошие новости! Кто-то<br/>вчера атаковал мою железную сеть!</a></li>
                            <li>2025/07/26 <a href='/ru/news/2025/07/26/1'>Отличные новости! Minecraft General Transportation (mgtn) забанен!</a></li>
                            {/*<li>2025/07/23 <a href="/ru/news/2025/07/23/1">Внешний вид замка на юго-западной стороне второго города Новый город завершен!</a></li>*/}
                            {/*<li>2025/07/22 <a href="/ru/news/2025/07/22/1">Строится замок на юго-западной стороне второго города Нового города..</a></li>*/}
                            {/*<li>2025/07/18 <a href="/ru/news/2025/07/18/1">Собрание Асакура отложено из-за системных неполадок...</a></li>*/}
                            {/*<li>2025/07/16 <a href="/ru/news/2025/07/16/1">Сильный ветер нанес ущерб юго-востоку Асакуры, будьте осторожны</a></li>*/}
                        </ul>
                        <small>
                            Обратите внимание, что сказанное здесь исходит из уст Асакуры и<br/>может не иметь отношения к реальным новостям.
                        </small>
                    </main>
                    <RightMenuRu/>
                </div>
                <FooterRu/>
            </div>
        </>
    )
}
