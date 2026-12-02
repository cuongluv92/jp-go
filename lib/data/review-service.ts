import type { SupabaseClient } from "@supabase/supabase-js";

/** Trang chủ chỉ cần số lượng. Giữ cùng điều kiện với các danh sách trong /review. */
export async function getDueReviewCount(supabase: SupabaseClient, userId: string, now = new Date()) {
  const timestamp = now.toISOString();
  const options = { head: true, count: "exact" } as const;
  const results = await Promise.all([
    supabase.from("jp_review_schedules").select("id", options).eq("user_id", userId)
      .is("completed_at", null).lte("scheduled_date", timestamp.slice(0, 10)),
    supabase.from("jp_kanji_progress").select("kanji_id,jp_kanji!inner(kanji_character)", options)
      .eq("user_id", userId).lte("next_review_at", timestamp),
    supabase.from("jp_personal_examples").select("id", options).eq("user_id", userId).lte("next_review_at", timestamp),
    supabase.from("jp_grammar_reviews").select("grammar_id,jp_grammar!inner(grammar_pattern)", options)
      .eq("user_id", userId).lte("next_review_at", timestamp),
  ]);
  return results.reduce((total, result) => {
    if (result.error) throw result.error;
    return total + (result.count ?? 0);
  }, 0);
}

export interface ReviewScheduleRow {
  id: string;
  user_id: string;
  study_day_id: string;
  stage: 5 | 15;
  scheduled_date: string;
  completed_at: string | null;
  study_day: {
    day_number: number;
    word_ids: string[];
    plan: { name: string | null; jlpt_level: string } | null;
  } | null;
}

/**
 * Lịch ôn tập đến hạn (scheduled_date <= hôm nay) và chưa hoàn thành. Kèm
 * tên/cấp độ lộ trình gốc (`study_day.plan`) để phân biệt rõ khi người dùng
 * có nhiều lộ trình song song (VD "ngày 5" có thể trùng số giữa 2 lộ trình
 * khác nhau).
 */
export async function getDueReviewSchedules(
  supabase: SupabaseClient,
  userId: string,
  now: Date = new Date(),
): Promise<ReviewScheduleRow[]> {
  const today = now.toISOString().slice(0, 10);
  const { data, error } = await supabase
    .from("jp_review_schedules")
    .select("*, study_day:jp_study_days(day_number, word_ids, plan:jp_study_plans(name, jlpt_level))")
    .eq("user_id", userId)
    .is("completed_at", null)
    .lte("scheduled_date", today)
    .order("scheduled_date", { ascending: true });

  if (error) throw error;
  return (data ?? []) as unknown as ReviewScheduleRow[];
}

/** Đánh dấu hoàn thành 1 lượt ôn tập (đã chọn 1 hoặc nhiều lịch để gộp thành 1 buổi). */
export async function completeReviewSchedules(supabase: SupabaseClient, ids: string[]): Promise<void> {
  if (ids.length === 0) return;
  const { error } = await supabase.from("jp_review_schedules")
    .update({ completed_at: new Date().toISOString() }).in("id", ids).is("completed_at", null);
  if (error) throw error;
}
