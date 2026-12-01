import Link from "next/link";

interface StudyPassportProps {
  completedDays: number;
  learnedWords: number;
  practiceDays: number;
  loading: boolean;
}

export function StudyPassport({ completedDays, learnedWords, practiceDays, loading }: StudyPassportProps) {
  const stamps = [
    { title: "Hoa anh đào", icon: "🌸", rule: "Hoàn thành 1 ngày lộ trình đang học", value: completedDays, target: 1, href: "/plan", action: "Mở lộ trình", color: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200" },
    { title: "Núi Phú Sĩ", icon: "🗻", rule: "Có 10 từ ở trạng thái Đã nhớ", value: learnedWords, target: 10, href: "/flashcards", action: "Học từ", color: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200" },
    { title: "Vé tàu", icon: "🎫", rule: "Luyện tập 3 ngày trong 7 ngày qua", value: practiceDays, target: 3, href: "/practice", action: "Luyện tập", color: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200" },
  ];
  const earned = stamps.filter(({ value, target }) => value >= target).length;

  return (
    <section aria-labelledby="passport-heading" className="rounded-3xl border border-border bg-gradient-to-br from-accent-soft to-surface p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id="passport-heading" className="text-lg font-bold">Hộ chiếu tiếng Nhật</h2>
        <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-accent">
          {loading ? "Đang tải tiến độ…" : `${earned}/${stamps.length} dấu`}
        </span>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {stamps.map(({ title, icon, rule, value, target, href, action, color }) => {
          const unlocked = !loading && value >= target;
          return (
            <li key={title} className="grid min-w-0 grid-cols-[3.5rem_minmax(0,1fr)] items-start gap-3 rounded-2xl border border-border bg-surface p-3 sm:flex sm:flex-col">
              <span aria-hidden="true" className={`grid aspect-square w-14 place-items-center rounded-2xl border-2 text-2xl ${unlocked ? `-rotate-6 border-double border-current ${color}` : "border-dashed border-border bg-surface-muted grayscale"}`}>
                {icon}
              </span>
              <div className="flex h-full min-w-0 flex-col gap-1">
                <h3 className="text-sm font-bold">{title}</h3>
                <p className="text-xs text-muted">{rule}</p>
                {!loading && <p className="text-xs font-semibold text-foreground">{unlocked ? "✓ Đã đạt" : `${value}/${target}`}</p>}
                {!loading && !unlocked && <Link href={href} className="mt-auto inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-accent">{action} <span aria-hidden>→</span></Link>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
