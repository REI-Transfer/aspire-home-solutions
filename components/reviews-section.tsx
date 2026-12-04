import { Star, ThumbsUp } from "lucide-react"
import { REVIEWS, REVIEW_SUMMARY, type Review } from "@/lib/reviews"

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-[#FBBC05] text-[#FBBC05]`} />
      ))}
    </div>
  )
}

function SourceBadge({ source }: { source: Review["source"] }) {
  const isGoogle = source === "google"
  return (
    <span
      className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium"
      style={
        isGoogle
          ? { backgroundColor: "#F1F3F4", color: "#3C4043" }
          : { backgroundColor: "#E7F0FD", color: "#1877F2" }
      }
    >
      {isGoogle ? "Google review" : "Facebook review"}
    </span>
  )
}

export function ReviewsSection({ companyName }: { companyName: string }) {
  if (REVIEWS.length === 0) return null
  const s = REVIEW_SUMMARY

  return (
    <section className="mt-12 md:mt-16" aria-labelledby="reviews-heading">
      <div className="text-center">
        <h2 id="reviews-heading" className="text-2xl md:text-3xl font-extrabold text-[#0F1D2F]">
          What Homeowners Say About {companyName}
        </h2>
        <div className="mt-3 flex justify-center">
          <Stars className="h-5 w-5" />
        </div>
        <p className="mt-2 text-sm md:text-base font-medium" style={{ color: "var(--accent)" }}>
          {s.googleRating} stars on Google ({s.googleCount} reviews)
          <span className="mx-2 text-[#94A3B8]">·</span>
          {s.facebookRecommendPct}% recommend on Facebook ({s.facebookCount} reviews)
        </p>
      </div>

      <div className="mt-6 md:mt-8 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((r) => (
          <figure
            key={r.name}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-5 md:p-6 text-left shadow-sm"
          >
            <figcaption className="flex items-center justify-between gap-3">
              <span className="font-semibold text-[#0F1D2F]">{r.name}</span>
              <SourceBadge source={r.source} />
            </figcaption>
            <div className="mt-3">
              {r.source === "google" ? (
                <Stars />
              ) : (
                <span className="flex items-center gap-1.5 text-sm font-medium text-[#1877F2]">
                  <ThumbsUp className="h-4 w-4" /> Recommended on Facebook
                </span>
              )}
            </div>
            <blockquote className="mt-3 text-[15px] leading-relaxed text-[#334155]">{r.text}</blockquote>
          </figure>
        ))}
      </div>
    </section>
  )
}
