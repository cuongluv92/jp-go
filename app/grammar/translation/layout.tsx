import { SentenceNotebook } from "@/components/sentence-notebook";

export default function WorkbookLayout({ children }: { children: React.ReactNode }) {
  return <div className="workbook-with-notebook"><SentenceNotebook /><div className="min-w-0">{children}</div></div>;
}
