import { useEffect, useState, type ReactNode } from "react";

interface PvStats {
    today: number;
}

interface EditingStats {
    total: number;
}

const PV_ENDPOINTS = [
    "https://counter.wikiwiki.jp/c/14ninstudio/pv/_app",
    "https://counter.wikiwiki.jp/c/14ninstudio/pv/editing",
    "https://counter.wikiwiki.jp/c/14ninstudio/pv/updating"
];

function DigitDisplay({ value, cActivity }: { value: number; cActivity: string }): ReactNode {
    const formatted = value.toLocaleString("en-US");

    return (
        <span className={`c-activity__number ${cActivity}`}>
            {formatted.split("").map((char, index) =>
                char === "," ? (
                    <i key={index} className="c">,</i>
                ) : (
                    <i key={index} className="d">
                        <span>{char}</span>
                    </i>
                )
            )}
        </span>
    );
}

// 0から目標値まで指定時間でカウントアップするフック
function useCountUp(target: number, duration = 1000): number {
    const [current, setCurrent] = useState<number>(0);

    useEffect(() => {
        if (target <= 0) {
            setCurrent(0);
            return;
        }

        let frameId = 0;
        const startTime = performance.now();

        const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // 後半にかけてゆっくり減速するイージング
            const eased = 1 - Math.pow(1 - progress, 3);

            setCurrent(Math.round(target * eased));

            if (progress < 1) {
                frameId = requestAnimationFrame(step);
            }
        };

        frameId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frameId);
    }, [target, duration]);

    return current;
}

export default function AccessCounter() {
    const [targetViews, setTargetViews] = useState<number>(0);
    const startYear = 2021;
    const yearsActive = new Date().getFullYear() - startYear;
    const [targetEditors, setTargetEditors] = useState<number>(0);
    const [targetUpdates, setTargetUpdates] = useState<number>(0);

    const todayViews = useCountUp(targetViews, 3000);
    const editors = useCountUp(targetEditors, 3000);
    const updates = useCountUp(targetUpdates, 3000);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchTodayViews() {
            try {
                const res = await Promise.all(
                    PV_ENDPOINTS.map((endpoint) => fetch(endpoint, { signal: controller.signal }))
                );
                if (res.some((r) => !r.ok)) return;

                const data: PvStats = await res[0].json();
                const editingData: EditingStats = await res[1].json();
                const updatingData: EditingStats = await res[2].json();

                if (typeof data.today === "number") {
                    setTargetViews(data.today);
                }
                if (typeof editingData.total === "number") {
                    setTargetEditors(editingData.total);
                }
                if (typeof updatingData.total === "number") {
                    setTargetUpdates(updatingData.total);
                }
            } catch (error) {
                if ((error as Error).name !== "AbortError") {
                    console.error("アクセス数の取得に失敗しました:", error);
                }
            }
        }

        fetchTodayViews();
        return () => controller.abort();
    }, []);

    return (
        <div className="c-main-visual">
            <div className="c-activity">
                <div
                    className="c-activity__text"
                    data-updates={targetUpdates}
                    data-people={targetEditors}
                    data-views={targetViews}
                >
                    <p className="visually-hidden">
                        あさクラは{startYear}年にスタートして{yearsActive}
                        年！今も進化を続けています。今日も約{todayViews}回読まれています。
                        {editors.toLocaleString()}人が編集に参加、
                        {updates.toLocaleString()}回更新
                    </p>

                    <p className="c-activity__since" aria-hidden="true">
                        あさクラは<b>{startYear}</b>年に<wbr />スタートして
                        <b>{yearsActive}</b>年！<wbr />今も進化を続けています
                    </p>

                    <p className="c-activity__main" aria-hidden="true">
                        <span className="c-activity__word">今日も約</span>
                        <DigitDisplay value={todayViews} cActivity="c-activity__views" />
                        <span className="c-activity__word">回読まれています</span>
                    </p>

                    <div className="c-activity__more">
                        <p className="c-activity__lead" aria-hidden="true">
                            <DigitDisplay value={editors} cActivity="c-activity__people" />
                            <span className="c-activity__word">人が編集に参加</span>
                        </p>
                        <p className="c-activity__facts" aria-hidden="true">
                            <DigitDisplay value={updates} cActivity="c-activity__updates" />
                            <span className="c-activity__word">回更新</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}