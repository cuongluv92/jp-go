/** Official external resources only; see JLPT Site Policy §2 (Links).
 * No embedded pages, downloads, tracking, prefetch, or exam imports. */
const RESOURCES = [
  { title: "Câu hỏi mẫu N5–N1", url: "https://www.jlpt.jp/e/samples/forlearners.html", description: "Làm quen từng dạng câu hỏi." },
  { title: "Đề luyện chính thức 2012 và 2018", url: "https://www.jlpt.jp/e/samples/sampleindex.html", description: "PDF, đáp án và audio theo cấp độ." },
] as const;

export function OfficialJlptResources() {
  return (
    <details className="rounded-2xl border border-border bg-surface p-3">
      <summary className="cursor-pointer text-sm font-semibold">Nguồn luyện thi chính thức JLPT</summary>
      <div className="mt-3 space-y-2">
        <p className="text-xs text-muted">Mở website JLPT chính thức ở tab mới. Đây là tài liệu luyện thi, không phải đề thật của từng kỳ. Kết quả làm bài bên ngoài không được lưu vào JP-GO.</p>
        {RESOURCES.map(({ title, url, description }) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 flex-col justify-center rounded-xl border border-border px-3 py-2">
            <span className="text-sm font-semibold text-accent">{title} ↗</span>
            <span className="text-xs text-muted">{description}</span>
          </a>
        ))}
      </div>
    </details>
  );
}
