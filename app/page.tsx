"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  ExternalLink,
  Github,
  GraduationCap,
  Rocket,
  Sparkles,
  Star,
  Twitter,
} from "lucide-react";
import { useState } from "react";
import ckilliy from "../public/ckilliyA.png";

type ViewType = "profile" | "career" | "future";

const techStack = [
  "TypeScript",
  "React",
  "Next.js",
  "NestJS",
  "Python",
  "Django",
  "C",
  "Gemini",
  "Tailwind CSS",
];

const interestedTech = [
  "Go",
  "Rust",
  "Swift",
  "Unity",
  "Unreal Engine",
  "C++",
  "Hardware",
  "XR",
  "Brainwave Interface",
];

const featuredRepos = [
  {
    name: "Basics",
    description:
      "TypeScriptでプログラミング言語の内部処理を深掘りした学習プロジェクトです。",
    tech: "TypeScript",
    href: "https://github.com/Akkiy-ckiliy/Basics",
  },
  {
    name: "Piscine学習成果物",
    description:
      "42TokyoのPiscineで取り組んだ課題とプロジェクトを集約した成果物です。",
    tech: "C / 学習成果",
    href: "https://github.com/Akkiy-ckiliy",
  },
  {
    name: "bingo-roulette",
    description:
      "TypeScriptで実装したビンゴルーレットアプリ。Webアプリの設計・実装力を示します。",
    tech: "TypeScript",
    href: "https://github.com/Akkiy-ckiliy/bingo-roulette",
  },
];

const tabSummary: Record<ViewType, { title: string; desc: string }> = {
  profile: {
    title: "Profile",
    desc: "自己紹介、学習背景、現在の活動",
  },
  career: {
    title: "Experience",
    desc: "インターンと制作経験",
  },
  future: {
    title: "Interests",
    desc: "これから挑戦したい領域",
  },
};

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewType>("profile");

  const renderSection = () => {
    switch (currentView) {
      case "profile":
        return (
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <SectionCard
              icon={<GraduationCap className="h-5 w-5" />}
              title="自己紹介"
            >
              <p className="leading-7 text-slate-700">
                大学2年生。大学でPythonとDjangoを学び、Web系インターンで
                TypeScriptを習得しました。ReactとNext.jsは実務での使用経験があり、
                NestJSも触れています。
              </p>
              <p className="mt-4 leading-7 text-slate-700">
                42Tokyoでは約4週間のPiscineを経て本科生として学習中で、
                C言語を習得しました。大学・42Tokyo・課外活動を並行しながら、
                継続的に開発経験を増やしています。
              </p>
            </SectionCard>

            <SectionCard
              icon={<Sparkles className="h-5 w-5" />}
              title="現在の活動"
            >
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                <li>大学祭実行委員として、プログラミング体験企画を実施</li>
                <li>ダンスサークルと技術系サークルを両立しながら学習</li>
                <li>技術系サークルではハッカソンや技育祭などのイベントに参加</li>
                <li>今後はゲーム制作サークルと軽音サークルにも参加予定</li>
              </ul>
            </SectionCard>

            <SectionCard
              icon={<Rocket className="h-5 w-5" />}
              title="自己PR"
              className="md:col-span-2"
            >
              <p className="leading-7 text-slate-700">
                新しい技術や分野への好奇心が強く、実際に手を動かして学ぶことを大切にしています。
                学業と複数のコミュニティ活動を両立しながら、Web開発だけでなく
                XRや人間拡張といった領域にも関心を広げています。
              </p>
              <p className="mt-4 leading-7 text-slate-700">
                希望条件には柔軟に対応したいと考えており、まずは経験を積むことを重視して
                インターンに積極的に参加したいです。少しでも興味を持っていただけたら、
                気軽にお声がけいただけるとうれしいです。
              </p>
            </SectionCard>
          </div>
        );
      case "career":
        return (
          <div className="grid gap-6">
            <SectionCard
              icon={<Star className="h-5 w-5" />}
              title="採用担当向けサマリー"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <MiniCard
                  title="実務経験あり"
                  text="React / Next.js を業務で利用。インターンで社内向けアプリ開発に参加しています。"
                />
                <MiniCard
                  title="学習の広さ"
                  text="大学で Python / Django、42Tokyo で C 言語、個人学習で低レイヤーにも継続的に取り組んでいます。"
                />
                <MiniCard
                  title="行動量"
                  text="サークル、ハッカソン、技術イベント参加など、学外でも継続して経験を広げています。"
                />
              </div>
            </SectionCard>

            <SectionCard
              icon={<BriefcaseBusiness className="h-5 w-5" />}
              title="職務経験"
            >
              <div className="rounded-2xl border border-white/60 bg-white/40 p-5">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800">
                      株式会社26
                    </h3>
                    <p className="text-sm text-cyan-700">
                      学生インターン / エンジニア
                    </p>
                  </div>
                  <p className="text-sm font-medium text-slate-500">
                    2025年6月 -
                  </p>
                </div>
                <p className="mt-4 leading-7 text-slate-700">
                  Next.jsとNestJSを用いた社内勤怠管理アプリの作成に携わりました。
                  フロントエンドを中心に、業務で使われるWebアプリケーション開発の流れを経験しています。
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "React",
                    "TypeScript",
                    "NestJS",
                    "Django",
                    "Gemini",
                  ].map((item) => (
                    <Tag key={item} label={item} />
                  ))}
                </div>
              </div>
            </SectionCard>

            <SectionCard
              icon={<Github className="h-5 w-5" />}
              title="注目リポジトリ・活動"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <MiniCard
                  title="ハッカソン参加"
                  text="サークルメンバーとチーム開発を行い、実装だけでなくアイデア整理や短期間でのアウトプット経験を積んでいます。"
                />
                <MiniCard
                  title="コミュニティ参加"
                  text="技育祭などのイベントに参加し、同世代エンジニアや実務エンジニアとの交流を通じて視野を広げています。"
                />
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {featuredRepos.map((repo) => (
                  <RepoCard
                    key={repo.name}
                    name={repo.name}
                    description={repo.description}
                    tech={repo.tech}
                    href={repo.href}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                各リポジトリの詳細は GitHub でご確認ください。実装内容や成果物を随時更新しています。
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <InfoChip label="Public Repos" value="12 repositories" />
                <InfoChip label="Recent Activity" value="継続的に GitHub 更新中" />
                <InfoChip label="Strength" value="フロントからバックエンドまで学習・実装" />
              </div>

              <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
                <LinkButton
                  href="https://github.com/Akkiy-ckiliy"
                  icon={<Github className="h-4 w-4" />}
                  label="GitHubプロフィール"
                  dark={false}
                />
              </div>
            </SectionCard>
          </div>
        );
      case "future":
        return (
          <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
            <SectionCard
              icon={<Rocket className="h-5 w-5" />}
              title="この先やってみたいこと"
            >
              <p className="leading-7 text-slate-700">
                Go、Rust、Swift、Unity、Unreal Engine、C++など、
                低レイヤーからアプリケーションまで幅広く触れていきたいです。
                ハードウェア系の学習にも関心があります。
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {interestedTech.map((item) => (
                  <Tag key={item} label={item} tone="accent" />
                ))}
              </div>
            </SectionCard>

            <SectionCard
              icon={<Sparkles className="h-5 w-5" />}
              title="興味のある研究テーマ"
            >
              <p className="leading-7 text-slate-700">
                特にXRや人間拡張に強い興味があり、将来的にはXRと脳波を融合した研究に取り組んでみたいです。
                新しいデバイス開発のような、ソフトとハードの境界にあるものづくりにも惹かれています。
              </p>
            </SectionCard>
          </div>
        );
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-8 md:px-10 md:py-12">
      <div className="absolute inset-0 -z-20 bg-linear-to-br from-sky-200 via-cyan-100 to-violet-200" />
      <div className="absolute -left-32 -top-20 -z-10 h-72 w-72 rounded-full bg-cyan-300/40 blur-3xl animate-wave" />
      <div className="absolute -bottom-24 -right-16 -z-10 h-80 w-80 rounded-full bg-blue-300/40 blur-3xl animate-wave animation-delay-2000" />
      <div className="pointer-events-none absolute inset-x-0 top-10 -z-10 text-center text-[18vw] font-black tracking-[0.25em] text-white/20">
        CKILLIY
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto flex w-full max-w-6xl flex-col gap-8"
      >
        <section className="rounded-4xl border border-white/60 bg-white/35 p-6 shadow-xl shadow-cyan-950/10 backdrop-blur-2xl md:p-8">
          <div className="grid items-center gap-8 md:grid-cols-[240px_1fr]">
            <div className="mx-auto">
              <Image
                src={ckilliy}
                alt="Akkiy profile image"
                className="h-56 w-56 rounded-4xl object-cover shadow-lg"
                priority
              />
            </div>

            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/55 px-4 py-2 text-sm font-semibold text-cyan-800">
                <span>Student Engineer</span>
              </div>
              <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
                Akkiy / ckilliy
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 md:text-lg">
                大学2年生で、大学ではPythonとDjangoを学び、Web系インターンでTypeScriptの開発経験を積んできました。
                React / Next.jsは実務経験があり、NestJSを使ったバックエンド開発にも取り組んでいます。
              </p>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 md:text-lg">
                42Tokyoでは約4週間のPiscineを修了し、本科生としてC言語を中心に学習中です。
                XRや人間拡張、ハードウェア系の技術を含む新しい領域にも積極的に興味を広げています。
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <InfoChip label="所属" value="大学2年生 / 42Tokyo 本科生" />
                <InfoChip label="経験" value="React / Next.js / NestJS / Django" />
                <InfoChip label="志向" value="XR・脳波・新デバイス開発" />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <InfoChip label="GitHub" value="公開リポジトリ 12件" />
                <InfoChip label="Learning" value="Python / Django / C / TypeScript" />
                <InfoChip label="Looking For" value="経験を広げられるインターン" />
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {techStack.map((item) => (
                  <Tag key={item} label={item} />
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
                <LinkButton
                  href="https://github.com/Akkiy-ckiliy"
                  icon={<Github className="h-4 w-4" />}
                  label="GitHubプロフィール"
                  dark
                />
                <LinkButton
                  href="https://x.com/ckilliy_08"
                  icon={<Twitter className="h-4 w-4" />}
                  label="Xアカウント"
                  dark={false}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {(Object.keys(tabSummary) as ViewType[]).map((key) => {
            const active = currentView === key;
            const item = tabSummary[key];

            return (
              <button
                key={key}
                onClick={() => setCurrentView(key)}
                className="text-left"
                type="button"
              >
                <WaterCard
                  title={item.title}
                  desc={item.desc}
                  active={active}
                />
              </button>
            );
          })}
        </section>

        <motion.section
          key={currentView}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-4xl border border-white/60 bg-white/35 p-6 shadow-xl shadow-cyan-950/10 backdrop-blur-2xl md:p-8"
        >
          {renderSection()}
        </motion.section>
      </motion.div>
    </main>
  );
}

function WaterCard({
  title,
  desc,
  active,
}: {
  title: string;
  desc: string;
  active: boolean;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`rounded-[1.75rem] border p-6 shadow-lg backdrop-blur-2xl transition-all duration-300 ${
        active
          ? "border-cyan-300 bg-white/70 shadow-cyan-950/15"
          : "border-white/60 bg-white/25 shadow-cyan-950/10 hover:bg-white/40"
      }`}
    >
      <h2 className="text-lg font-bold text-slate-800">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
    </motion.div>
  );
}

function SectionCard({
  title,
  icon,
  children,
  className = "",
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[1.75rem] border border-white/60 bg-white/45 p-5 shadow-md shadow-cyan-950/5 ${className}`}
    >
      <div className="mb-4 flex items-center gap-2 text-slate-800">
        {icon}
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function MiniCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/35 p-4">
      <h3 className="text-base font-semibold text-slate-800">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">{text}</p>
    </div>
  );
}

function RepoCard({
  name,
  description,
  tech,
  href,
}: {
  name: string;
  description: string;
  tech: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-2xl border border-white/60 bg-white/40 p-4 transition hover:bg-white/60"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-800">{name}</h3>
        <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
      </div>
      <p className="mt-2 text-sm leading-6 text-slate-700">{description}</p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-700">
        {tech}
      </p>
    </a>
  );
}

function Tag({
  label,
  tone = "default",
}: {
  label: string;
  tone?: "default" | "accent";
}) {
  return (
    <span
      className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
        tone === "accent"
          ? "border-cyan-300 bg-cyan-100/80 text-cyan-900"
          : "border-white/70 bg-white/60 text-slate-700"
      }`}
    >
      {label}
    </span>
  );
}

function InfoChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/45 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
        {label}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{value}</p>
    </div>
  );
}

function LinkButton({
  href,
  icon,
  label,
  dark,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  dark: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-5 py-3 transition ${
        dark
          ? "bg-slate-900 text-white hover:bg-slate-800"
          : "border border-white/70 bg-white/55 text-slate-700 hover:bg-white/75"
      }`}
    >
      {icon}
      {label}
    </a>
  );
}
