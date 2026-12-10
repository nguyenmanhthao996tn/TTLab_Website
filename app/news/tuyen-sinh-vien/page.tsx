import type { Metadata } from "next";
import Link from "next/link";
import { recruitment as r, recruitmentPost } from "@/lib/data/recruitment";
import { postDate } from "@/lib/news";

export const metadata: Metadata = {
  title: `${r.title} | TTLab`,
  description: r.excerpt,
  openGraph: { type: "article", title: r.title, description: r.excerpt, images: [r.projects[0].image] },
};

export default function RecruitmentPage() {
  const date = postDate(recruitmentPost);
  const totalSlots = r.projects.reduce((n, p) => n + p.slots, 0);
  const supervisors = [...new Set(r.projects.map((p) => p.supervisor))];

  return (
    <main className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <Link href="/news" className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
        ← Tất cả tin tức
      </Link>

      <article className="mt-6">
        <time dateTime={date.iso} className="text-sm text-neutral-500 dark:text-neutral-400">
          {date.label}
        </time>
        <h1 className="mt-2 text-3xl md:text-4xl font-bold leading-tight text-neutral-900 dark:text-white">{r.title}</h1>

        <div className="news-content mt-8">
          <p>
            Nhóm nghiên cứu <strong>TTLab (The Things Lab)</strong> — Khoa Kỹ thuật Máy tính, Trường ĐH Công nghệ Thông tin,
            ĐHQG-HCM — tuyển <strong>{totalSlots} sinh viên</strong> tham gia {r.projects.length} đề tài nghiên cứu về IoT, truyền
            thông không dây, TinyML và hệ thống nhúng, trong đó có các đề tài phối hợp với <strong>BEI Lab</strong>. Giảng viên
            hướng dẫn:{" "}
            {supervisors.map((s, i) => (
              <span key={s}>
                {i > 0 && ", "}
                <strong>{s}</strong>
              </span>
            ))}
            .
          </p>
        </div>

        <RegisterBox />

        <h2 className="mt-12 text-2xl font-bold text-neutral-900 dark:text-white">Các đề tài</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {r.projects.map((p) => (
            <figure key={p.image} className="rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
              <a href={p.image} target="_blank" rel="noopener noreferrer" title="Xem ảnh lớn">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={`Poster đề tài: ${p.title}`} loading="lazy" className="w-full h-auto hover:opacity-90 transition-opacity" />
              </a>
              <figcaption className="p-4">
                <p className="font-semibold text-neutral-900 dark:text-white">{p.title}</p>
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  GVHD: {p.supervisor} · {p.slots} sinh viên{p.partner && ` · Phối hợp với ${p.partner}`}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="news-content mt-12">
          <h2>Yêu cầu</h2>
          <ul>{r.requirements.map((x) => <li key={x}>{x}</li>)}</ul>
          <h2>Quyền lợi</h2>
          <ul>{r.benefits.map((x) => <li key={x}>{x}</li>)}</ul>
          <h2>Liên hệ</h2>
          <p>
            {r.contacts.map((e, i) => (
              <span key={e}>
                {i > 0 && " / "}
                <a href={`mailto:${e}`}>{e}</a>
              </span>
            ))}
          </p>
        </div>

        <RegisterBox />
      </article>
    </main>
  );
}

function RegisterBox() {
  return (
    <div className="mt-10 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
      <p className="text-neutral-700 dark:text-neutral-300">Quan tâm? Điền form đăng ký để TTLab liên hệ với bạn.</p>
      {r.formUrl ? (
        <a
          href={r.formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-block rounded-md bg-neutral-900 dark:bg-white px-5 py-2.5 font-medium text-white dark:text-neutral-900 hover:opacity-90"
        >
          Đăng ký tham gia →
        </a>
      ) : (
        <span className="shrink-0 text-sm text-neutral-500">Form đăng ký sẽ được cập nhật sớm.</span>
      )}
    </div>
  );
}
