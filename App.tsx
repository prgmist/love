import { useMemo, useState } from "react";

/* ─────────────────────────────────────────────
   ТЕКСТЫ — правь здесь
   ───────────────────────────────────────────── */

const INTRO_TITLE = "Ого! Я думал этот сайт уже забросили.";
const INTRO_LEAD = "Его начали делать примерно 20 дней назад! Круто, что кто-то на него зашёл.";
const INTRO_TEXT =
  "Раз уж ты попал, или попала сюда, то скорее всего ты именинник. Надеюсь, что да. Иначе уходи отсюда!";
const BUTTON_TEXT = "Нажми сюда, если у тебя днюха!";

const COUPON_NOTE = "В подарке будут ещё встречаться такие купоны! (конечно, если ты ещё не нашла их)";

const GREETING_TITLE = "С 18-летием, Мила!";
const GREETING_PARAGRAPHS = [
  "Мама, поздравляю тебя с совершеннолетием! Теперь ты официально можешь сама голосовать, брать кредиты и покупать лотерейные билеты. Но, пожалуйста, начни с мороженого.",
  "Восемнадцать лет — это такой возраст, когда вся жизнь только начинается. А у меня она, между прочим, уже вовсю идёт. Так что я тут пока за старшего, а ты просто наслаждайся.",
  "Спасибо, что ты у меня самая красивая, самая добрая и самая молодая мама во всём дворе. Даже слишком молодая — иногда меня в магазине принимают за твоего старшего брата, и я, если честно, не спорю.",
  "Желаю тебе никогда не взрослеть, всегда оставаться такой же яркой, смеяться чаще, чем смотришь в телефон, и чтобы все твои желания исполнялись быстрее, чем я успеваю сказать «мам, а можно…».",
  "Обещаю хорошо себя вести. Ну, почти. Ну, по праздникам точно.",
];
const GREETING_SIGN = "Твой любимый сын 🤍";

/* ───────────────────────────────────────────── */

function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 8 + Math.random() * 12,
        duration: 12 + Math.random() * 14,
        delay: -Math.random() * 20,
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function Coupon({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto max-w-xl">
      <div className="relative overflow-hidden rounded-2xl border border-dashed border-pink-300 bg-white/80 px-6 py-5 text-center shadow-[0_10px_40px_-15px_rgba(244,114,182,0.45)] backdrop-blur">
        {/* вырезы купона */}
        <span className="absolute top-1/2 -left-3 h-6 w-6 -translate-y-1/2 rounded-full border border-pink-200 bg-[#fff7f9]" />
        <span className="absolute top-1/2 -right-3 h-6 w-6 -translate-y-1/2 rounded-full border border-pink-200 bg-[#fff7f9]" />
        <p className="mb-2 text-[10px] font-medium tracking-[0.35em] text-pink-400 uppercase">Купон</p>
        <p className="font-serif text-lg leading-relaxed text-rose-900/80 italic">{children}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-[#fff7f9] to-pink-50 text-rose-950">
      {/* мягкие пятна фона */}
      <div className="drift pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-pink-200/50 blur-3xl" />
      <div
        className="drift pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl"
        style={{ animationDelay: "-6s" }}
      />
      <Petals />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-16">
        {!opened ? (
          <section key="intro" className="text-center">
            <div className="fade-up mx-auto mb-8 h-px w-12 bg-pink-300" />
            <h1
              className="fade-up font-serif text-4xl leading-tight font-normal text-rose-950 sm:text-5xl"
              style={{ animationDelay: "0.1s" }}
            >
              {INTRO_TITLE}
            </h1>
            <p
              className="fade-up mx-auto mt-6 max-w-md text-lg font-light text-rose-900/70"
              style={{ animationDelay: "0.3s" }}
            >
              {INTRO_LEAD}
            </p>

            <p
              className="fade-up mx-auto mt-14 max-w-md text-base leading-relaxed font-light text-rose-900/60"
              style={{ animationDelay: "0.6s" }}
            >
              {INTRO_TEXT}
            </p>

            <div className="fade-up mt-10" style={{ animationDelay: "0.9s" }}>
              <button
                onClick={() => {
                  setOpened(true);
                  window.scrollTo({ top: 0 });
                }}
                className="cursor-pointer rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-lg shadow-pink-200 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-300 active:translate-y-0 active:scale-95"
              >
                {BUTTON_TEXT}
              </button>
            </div>
          </section>
        ) : (
          <section key="greeting" className="w-full py-6">
            <div className="fade-up">
              <Coupon>{COUPON_NOTE}</Coupon>
            </div>

            <div className="fade-up mt-14 text-center" style={{ animationDelay: "0.25s" }}>
              <div className="mx-auto mb-6 h-px w-12 bg-pink-300" />
              <h2 className="font-serif text-4xl leading-tight text-rose-950 sm:text-5xl">{GREETING_TITLE}</h2>
              <div className="mt-3 text-pink-300">✦</div>
            </div>

            <div className="mt-10 space-y-6 text-center text-base leading-relaxed font-light text-rose-900/75 sm:text-lg">
              {GREETING_PARAGRAPHS.map((text, i) => (
                <p key={i} className="fade-up" style={{ animationDelay: `${0.5 + i * 0.25}s` }}>
                  {text}
                </p>
              ))}
            </div>

            <p
              className="fade-up mt-12 text-center font-serif text-2xl text-pink-500 italic"
              style={{ animationDelay: `${0.5 + GREETING_PARAGRAPHS.length * 0.25}s` }}
            >
              {GREETING_SIGN}
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
