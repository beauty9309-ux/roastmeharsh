import { useEffect, useMemo, useRef, useState } from "react";
import { share, loadFullScreenAd, showFullScreenAd } from "@apps-in-toss/web-framework";
import { QUESTIONS, type TypeKey } from "./data/questions";
import { RESULTS } from "./data/results";

type Screen = "start" | "quiz" | "result";
type Spice = "mild" | "spicy";

// TODO: 출시 전 콘솔에서 발급받은 실제 전면 광고 그룹 ID로 교체하세요.
const AD_GROUP_ID = "ait-ad-test-interstitial-id";

function pickResult(answers: TypeKey[]): TypeKey {
  const counts = new Map<TypeKey, number>();
  answers.forEach((t, i) => {
    // 뒤 문항일수록 가중치 소폭 부여 → 동점 방지
    counts.set(t, (counts.get(t) ?? 0) + 100 + i);
  });
  let best: TypeKey = answers[0];
  let bestScore = -1;
  counts.forEach((score, key) => {
    if (score > bestScore) {
      bestScore = score;
      best = key;
    }
  });
  return best;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [spice, setSpice] = useState<Spice>("spicy");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<TypeKey[]>([]);
  const [copied, setCopied] = useState(false);
  const [oneLinerIdx, setOneLinerIdx] = useState(0);
  const isAdLoaded = useRef(false);

  const resultKey = useMemo(
    () => (answers.length === QUESTIONS.length ? pickResult(answers) : null),
    [answers]
  );

  // 토스 앱 밖(로컬 브라우저 등)에서는 isSupported()가 false 대신 예외를 던지므로 방어적으로 감싼다.
  const isAdApiSupported = (fn: { isSupported(): boolean }) => {
    try {
      return fn.isSupported();
    } catch {
      return false;
    }
  };

  const loadAd = () => {
    if (!isAdApiSupported(loadFullScreenAd)) return;
    loadFullScreenAd({
      options: { adGroupId: AD_GROUP_ID },
      onEvent: (event) => {
        if (event.type === "loaded") isAdLoaded.current = true;
      },
      onError: () => {
        isAdLoaded.current = false;
      },
    });
  };

  useEffect(() => {
    loadAd();
  }, []);

  const start = () => {
    setAnswers([]);
    setStep(0);
    setCopied(false);
    setScreen("quiz");
  };

  const goToResult = (key: TypeKey) => {
    setOneLinerIdx(Math.floor(Math.random() * RESULTS[key].oneLiners.length));
    setScreen("result");
  };

  const answer = (type: TypeKey) => {
    const next = [...answers, type];
    setAnswers(next);
    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
      return;
    }

    const key = pickResult(next);

    if (isAdLoaded.current && isAdApiSupported(showFullScreenAd)) {
      showFullScreenAd({
        options: { adGroupId: AD_GROUP_ID },
        onEvent: (event) => {
          if (event.type === "dismissed" || event.type === "failedToShow") {
            isAdLoaded.current = false;
            loadAd();
            goToResult(key);
          }
        },
        onError: () => {
          isAdLoaded.current = false;
          goToResult(key);
        },
      });
    } else {
      goToResult(key);
    }
  };

  const handleShare = async () => {
    if (!resultKey) return;
    const r = RESULTS[resultKey];
    const oneLiner = r.oneLiners[oneLinerIdx];
    const text = `🔥 팩폭머신 결과 🔥\n${r.emoji} 나는 "${r.title}"\n"${oneLiner}"\n\n너도 뼈 맞아볼래? 토스에서 '팩폭머신' 검색!`;
    try {
      await share({ message: text });
      return;
    } catch {
      /* 토스 앱 밖(로컬 브라우저 등)에서는 SDK 공유가 동작하지 않음 → 웹 폴백 */
    }
    try {
      if (navigator.share) {
        await navigator.share({ title: "팩폭머신", text });
        return;
      }
    } catch {
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert(text);
    }
  };

  if (screen === "start") {
    return (
      <div className="page center">
        <div className="hero">🔥</div>
        <h1 className="title">팩폭머신</h1>
        <p className="desc">
          12개 질문에 답하면
          <br />
          당신의 뼈를 정확히 조준해서 때려드립니다.
        </p>
        <div className="spice-box">
          <p className="spice-label">수위 선택</p>
          <div className="spice-row">
            <button
              className={`spice-btn ${spice === "mild" ? "active" : ""}`}
              onClick={() => setSpice("mild")}
            >
              🍼 순한맛
            </button>
            <button
              className={`spice-btn ${spice === "spicy" ? "active-hot" : ""}`}
              onClick={() => setSpice("spicy")}
            >
              🌶️ 매운맛
            </button>
          </div>
        </div>
        <button className="cta" onClick={start}>
          각오됐으면 시작
        </button>
        <p className="fine">* 재미로 하는 테스트예요. 뼈만 때리고 마음은 안 때립니다.</p>
      </div>
    );
  }

  if (screen === "quiz") {
    const q = QUESTIONS[step];
    const progress = ((step + 1) / QUESTIONS.length) * 100;
    return (
      <div className="page">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="q-count">
          Q{step + 1} / {QUESTIONS.length}
        </p>
        <h2 className="q-text">{q.text}</h2>
        <div className="options">
          {q.options.map((o) => (
            <button key={o.text} className="option" onClick={() => answer(o.type)}>
              {o.text}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const r = RESULTS[resultKey!];
  const roasts = spice === "mild" ? r.mild : r.spicy;

  return (
    <div className="page">
      <div className="card">
        <p className="card-label">당신의 팩폭 유형</p>
        <div className="card-emoji">{r.emoji}</div>
        <h2 className="card-title">{r.title}</h2>
        <p className="card-subtitle">{r.subtitle}</p>
        <div className="roast-list">
          {roasts.map((line) => (
            <p key={line} className="roast">
              {line}
            </p>
          ))}
        </div>
        <div className="one-liner">"{r.oneLiners[oneLinerIdx]}"</div>
        <p className="worst">
          ☠️ 최악의 콤비: {r.worstMatch} ({r.worstMatchReason}) · 궁합 {r.worstMatchPercent}%
        </p>
      </div>
      <button className="cta" onClick={handleShare}>
        {copied ? "복사 완료! 붙여넣기 하세요" : "결과 공유하고 친구도 조지기"}
      </button>
      <button className="cta ghost" onClick={() => setScreen("start")}>
        다시 하기
      </button>
    </div>
  );
}
