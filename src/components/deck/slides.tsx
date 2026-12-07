import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Scene3D } from "./Scene3D";
import david from "@/assets/david.jpg";
import fortress from "@/assets/fortress.jpg";
import sword from "@/assets/sword.jpg";
import sanasar from "@/assets/sanasar.jpg";
import mher from "@/assets/mher.jpg";
import davidP from "@/assets/david-portrait.jpg";
import pokrMher from "@/assets/pokr-mher.jpg";
import tsovinar from "@/assets/tsovinar.jpg";

const up = (d = 0) => ({ initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const } });

function Frame({ children, n, bg }: { children: ReactNode; n: number; bg?: string }) {
  return (
    <div className="slide-content">
      {bg && (
        <motion.img src={bg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40"
          initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 8, ease: "easeOut" }} />
      )}
      <div className="absolute inset-0 bg-linear-to-r from-night via-night/80 to-transparent" />
      <div className="relative h-full px-[120px] py-[100px]">{children}</div>
      <div className="slide-chrome absolute bottom-10 left-[120px] right-[120px] flex justify-between text-gold/70">
        <span>Սասնա ծռեր × Մաթեմատիկա</span><span>{String(n).padStart(2, "0")}</span>
      </div>
    </div>
  );
}

function Card({ title, children, d }: { title: string; children: ReactNode; d: number }) {
  return (
    <motion.div {...up(d)} className="glass rounded-3xl p-10 min-h-[260px]">
      <div className="slide-subtitle text-gold-gradient font-bold mb-4">{title}</div>
      <div className="slide-body opacity-90">{children}</div>
    </motion.div>
  );
}

const S1 = () => (
  <Frame n={1} bg={david}>
    <Scene3D variant="crystal" className="absolute right-[40px] top-[140px] h-[800px] w-[800px]" />
    <div className="flex h-full max-w-[1050px] flex-col justify-center">
      <motion.div {...up(0.1)} className="slide-kicker mb-8">Հայկական էպոս · Մաթեմատիկական ճամփորդություն</motion.div>
      <motion.h1 {...up(0.3)} className="slide-title-lg text-gold-gradient">Սասունցի Դավիթը մաթեմատիկայի մեջ</motion.h1>
      <motion.p {...up(0.6)} className="slide-body-lg mt-10 opacity-85">Թվեր, երկրաչափություն և տրամաբանություն «Սասնա ծռեր» էպոսի էջերում</motion.p>
    </div>
  </Frame>
);

const generations = [["Սանասար և Բաղդասար", sanasar], ["Մեծ Մհեր", mher], ["Դավիթ", davidP], ["Փոքր Մհեր", pokrMher]] as const;

const heroes = [
  { name: "Ծովինար", role: "Սանասարի և Բաղդասարի մայրը", img: tsovinar },
  { name: "Սանասար և Բաղդասար", role: "Սասունի հիմնադիրները", img: sanasar },
  { name: "Մեծ Մհեր", role: "Առյուծաձև հզոր հերոսը", img: mher },
  { name: "Սասունցի Դավիթ", role: "Թուր Կեծակիի տերը", img: davidP },
  { name: "Փոքր Մհեր", role: "Դավթի որդին", img: pokrMher },
];
const Heroes = () => (
  <Frame n={2}>
    <motion.div {...up(0)} className="slide-kicker">Էպոսի հերոսները</motion.div>
    <motion.h2 {...up(0.15)} className="slide-title mt-4 mb-14">Սասնա ծռերի ընտանիքը</motion.h2>
    <div className="grid grid-cols-5 gap-8">
      {heroes.map((h, i) => (
        <motion.div key={h.name} initial={{ opacity: 0, y: 80, rotateX: 40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.3 + i * 0.2, duration: 0.9 }} whileHover={{ scale: 1.05, y: -10 }}
          className="glass overflow-hidden rounded-3xl" style={{ transformPerspective: 1200 }}>
          <img src={h.img} alt={h.name} className="h-[400px] w-full object-cover" />
          <div className="p-6">
            <div className="slide-body font-bold text-gold-gradient">{h.name}</div>
            <div className="slide-caption mt-2 opacity-80">{h.role}</div>
          </div>
        </motion.div>
      ))}
    </div>
  </Frame>
);
const S2 = () => (
  <Frame n={3}>
    <motion.div {...up(0)} className="slide-kicker">Հաջորդականություններ</motion.div>
    <motion.h2 {...up(0.15)} className="slide-title mt-4 mb-10">Էպոսի 4 ճյուղը՝ որպես հաջորդականություն</motion.h2>
    <div className="flex items-center gap-6">
      {generations.map((g, i) => (
        <div key={g[0]} className="flex items-center gap-6">
          <motion.div initial={{ opacity: 0, scale: 0.5, rotateY: 90 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.4 + i * 0.3, duration: 0.8 }} className="glass relative overflow-hidden rounded-3xl w-[340px] h-[420px]">
            <img src={g[1]} alt={g[0]} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-night via-night/40 to-transparent" />
            <div className="absolute bottom-0 p-6">
              <div className="slide-subtitle font-bold text-gold-gradient">a<sub>{i + 1}</sub></div>
              <div className="slide-body">{g[0]}</div>
            </div>
          </motion.div>
          {i < 3 && <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7 + i * 0.3 }} className="h-1 w-12 origin-left bg-gold" />}
        </div>
      ))}
    </div>
    <motion.p {...up(1.8)} className="slide-body-lg mt-10 max-w-[1300px]">Յուրաքանչյուր սերունդ կախված է նախորդից՝ ինչպես ռեկուրսիվ բանաձևում․ <span className="text-gold">aₙ₊₁ = f(aₙ)</span></motion.p>
  </Frame>
);

const S3 = () => (
  <Frame n={4} bg={fortress}>
    <motion.div {...up(0)} className="slide-kicker">Թվերի խորհուրդը</motion.div>
    <motion.h2 {...up(0.15)} className="slide-title mt-4 mb-14">Էպոսի սիրված թվերը</motion.h2>
    <div className="grid grid-cols-3 gap-10">
      {[["40", "«Քառասուն օր, քառասուն գիշեր»՝ ժամանակի չափ։ 40 = 2³ · 5"], ["7", "Հեքիաթային լեռներ ու տարիներ։ 7-ը պարզ թիվ է"], ["3", "Երեք փորձություն, երեք հարված։ Ամենափոքր կենտ պարզ թիվը"]].map(([n, t], i) => (
        <motion.div key={n} {...up(0.4 + i * 0.25)} className="glass rounded-3xl p-10 min-h-[340px]">
          <div className="text-gold-gradient font-display font-black" style={{ fontSize: 160, lineHeight: 1 }}>{n}</div>
          <div className="slide-body mt-6">{t}</div>
        </motion.div>
      ))}
    </div>
  </Frame>
);

const S4 = () => (
  <Frame n={5} bg={sword}>
    <motion.div {...up(0)} className="slide-kicker">Ֆիզիկա և հանրահաշիվ</motion.div>
    <motion.h2 {...up(0.15)} className="slide-title mt-4">Թուր Կեծակու թռիչքը՝ պարաբոլ</motion.h2>
    <svg viewBox="0 0 1600 600" className="mt-6 w-[1500px]">
      <line x1="40" y1="560" x2="1560" y2="560" stroke="var(--gold)" strokeOpacity=".4" strokeWidth="3" />
      <motion.path d="M 60 560 Q 800 -280 1540 560" fill="none" stroke="var(--gold-glow)" strokeWidth="8" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 2.2, ease: "easeInOut" }} style={{ filter: "drop-shadow(0 0 16px var(--gold))" }} />
      <motion.circle r="18" fill="var(--ember)" initial={{ offsetDistance: "0%" }} animate={{ offsetDistance: "100%" }}
        transition={{ delay: 0.5, duration: 2.2, ease: "easeInOut" }} style={{ offsetPath: "path('M 60 560 Q 800 -280 1540 560')" }} />
    </svg>
    <motion.div {...up(2.4)} className="glass rounded-3xl px-10 py-6 inline-block slide-body-lg">
      y = x·tgα − <span className="text-gold">g·x² / (2v₀²cos²α)</span> · առավելագույն հեռավորություն α = 45°-ի դեպքում
    </motion.div>
  </Frame>
);

const S5 = () => (
  <Frame n={6}>
    <Scene3D variant="sword" className="absolute right-[80px] top-[120px] h-[820px] w-[620px]" />
    <motion.div {...up(0)} className="slide-kicker">Խնդիր</motion.div>
    <motion.h2 {...up(0.15)} className="slide-title mt-4 mb-12 max-w-[1100px]">Քուռկիկ Ջալալին և արագությունը</motion.h2>
    <div className="max-w-[1050px] space-y-8">
      <Card title="Պայման" d={0.4}>Դավիթը Քուռկիկ Ջալալիով անցնում է 120 կմ 2 ժամում, իսկ թշնամու զորքը՝ նույն ճանապարհը 6 ժամում։ Քանի՞ անգամ է Ջալալին արագ։</Card>
      <Card title="Լուծում" d={0.8}>v₁ = 120 / 2 = 60 կմ/ժ, v₂ = 120 / 6 = 20 կմ/ժ → <span className="text-gold">3 անգամ</span></Card>
    </div>
  </Frame>
);

const S6 = () => (
  <Frame n={7} bg={fortress}>
    <motion.div {...up(0)} className="slide-kicker">Երկրաչափություն</motion.div>
    <motion.h2 {...up(0.15)} className="slide-title mt-4 mb-10">Սասնա բերդի պարիսպը</motion.h2>
    <div className="grid grid-cols-[600px_1fr] gap-16 items-center">
      <svg viewBox="0 0 600 600" className="w-[600px]">
        <motion.circle cx="300" cy="300" r="250" fill="none" stroke="var(--gold)" strokeWidth="6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 1.8 }} />
        <motion.polygon points="300,50 516,425 84,425" fill="none" stroke="var(--ember)" strokeWidth="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.6, duration: 1.4 }} />
        <motion.line x1="300" y1="300" x2="550" y2="300" stroke="var(--gold-glow)" strokeWidth="4" strokeDasharray="12 10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }} />
        <motion.text x="400" y="285" fill="var(--gold-glow)" fontSize="40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }}>r</motion.text>
      </svg>
      <div className="space-y-8">
        <Card title="Շրջանագծային պարիսպ" d={0.8}>Եթե r = 100 մ, պարսպի երկարությունը՝ L = 2πr ≈ <span className="text-gold">628 մ</span></Card>
        <Card title="Ներգծյալ աշտարակներ" d={1.6}>Հավասարակողմ եռանկյան կողմը՝ a = r√3 ≈ <span className="text-gold">173 մ</span></Card>
      </div>
    </div>
  </Frame>
);

const S7 = () => (
  <Frame n={8}>
    <motion.div {...up(0)} className="slide-kicker">Հավանականություն և խաղերի տեսություն</motion.div>
    <motion.h2 {...up(0.15)} className="slide-title mt-4 mb-14">Դավիթ ընդդեմ Մսրա Մելիքի</motion.h2>
    <div className="grid grid-cols-2 gap-12">
      <Card title="Երեք հարված" d={0.4}>Մելիքը հարվածում է երեք անգամ։ Եթե ամեն հարվածից Դավիթը փրկվում է p = 0.9 հավանականությամբ, երեքից էլ փրկվելու հավանականությունը՝ <span className="text-gold">0.9³ ≈ 0.73</span></Card>
      <Card title="Ճիշտ ռազմավարություն" d={0.8}>Դավիթը չի շտապում, պահպանում է ուժը և հարվածում մեկ անգամ՝ վճռական պահին։ Սա օպտիմալ ռազմավարություն է՝ <span className="text-gold">մեկ ճշգրիտ քայլ</span></Card>
    </div>
  </Frame>
);

const S8 = () => (
  <Frame n={9}>
    <Scene3D variant="rings" className="absolute right-[60px] top-[100px] h-[860px] w-[860px]" />
    <motion.div {...up(0)} className="slide-kicker">Համաչափություն</motion.div>
    <motion.h2 {...up(0.15)} className="slide-title mt-4 mb-12 max-w-[900px]">Հայկական զարդանախշի մաթեմատիկան</motion.h2>
    <div className="max-w-[880px] space-y-8">
      <Card title="Պտտական համաչափություն" d={0.4}>Հավերժության նշանը չի փոխվում 60°-ով պտտելիս՝ 6-րդ կարգի համաչափություն։</Card>
      <Card title="Հայելային համաչափություն" d={0.8}>Խաչքարի նախշերը կրկնվում են առանցքի երկու կողմում։</Card>
    </div>
  </Frame>
);

const S9 = () => (
  <Frame n={10} bg={david}>
    <div className="flex h-full flex-col items-center justify-center text-center">
      <motion.div {...up(0)} className="slide-kicker mb-8">Եզրակացություն</motion.div>
      <motion.h2 {...up(0.2)} className="slide-title-lg text-gold-gradient max-w-[1500px]">Էպոսը պատմում է, մաթեմատիկան՝ բացատրում</motion.h2>
      <motion.p {...up(0.6)} className="slide-body-lg mt-10 max-w-[1200px] opacity-90">Թվերը, ձևերը և տրամաբանությունը օգնում են նոր աչքով տեսնել Սասունցի Դավթի սխրանքները։</motion.p>
      <motion.div {...up(1)} className="slide-subtitle mt-16 font-display">Շնորհակալություն</motion.div>
    </div>
  </Frame>
);

export const slides = [
  { title: "Սասունցի Դավիթը մաթեմատիկայի մեջ", C: S1 },
  { title: "Հերոսները", C: Heroes },
  { title: "4 ճյուղ", C: S2 },
  { title: "Թվեր", C: S3 },
  { title: "Թուր Կեծակի", C: S4 },
  { title: "Քուռկիկ Ջալալի", C: S5 },
  { title: "Սասնա բերդ", C: S6 },
  { title: "Մսրա Մելիք", C: S7 },
  { title: "Համաչափություն", C: S8 },
  { title: "Եզրակացություն", C: S9 },
];
