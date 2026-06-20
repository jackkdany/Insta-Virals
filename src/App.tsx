import { useEffect, useMemo, useState } from "react";

type Post = {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  views: string;
  tag: string;
  accent: string;
  image?: string;
};

const posts: Post[] = [
  {
    id: 1,
    title: "Secret Metro Diaries",
    subtitle: "Quiet stories from the last row.",
    duration: "04:18",
    views: "8.2k",
    tag: "Urban Reel",
    accent: "from-violet-600 via-fuchsia-500 to-rose-500",
  },
  {
    id: 2,
    title: "Late Night Confessions",
    subtitle: "One route, too many feelings.",
    duration: "05:42",
    views: "10.8k",
    tag: "Drama Clip",
    accent: "from-sky-600 via-cyan-500 to-emerald-500",
  },
  {
    id: 3,
    title: "Station Side Story",
    subtitle: "Caught between arrivals and goodbyes.",
    duration: "03:56",
    views: "7.6k",
    tag: "Mini Episode",
    accent: "from-amber-500 via-orange-500 to-red-500",
  },
  {
    id: 4,
    title: "City Hearts Episode",
    subtitle: "A familiar face on an ordinary ride.",
    duration: "06:11",
    views: "15.4k",
    tag: "Trending",
    accent: "from-indigo-600 via-blue-600 to-cyan-500",
  },
  {
    id: 5,
    title: "Rain Window Notes",
    subtitle: "Monsoon thoughts and moving lights.",
    duration: "02:47",
    views: "5.9k",
    tag: "Mood Video",
    accent: "from-slate-700 via-slate-600 to-zinc-500",
  },
  {
    id: 6,
    title: "Route 22 Moments",
    subtitle: "The ride everyone remembers.",
    duration: "07:08",
    views: "11.7k",
    tag: "Full Clip",
    accent: "from-emerald-600 via-teal-500 to-sky-500",
  },
  {
    id: 7,
    title: "Lost & Found Love",
    subtitle: "A bag, a note, and a second chance.",
    duration: "05:14",
    views: "9.3k",
    tag: "Short Story",
    accent: "from-pink-600 via-rose-500 to-orange-500",
  },
  {
    id: 8,
    title: "Campus Ride Reel",
    subtitle: "Friends, jokes, and one awkward silence.",
    duration: "03:21",
    views: "6.4k",
    tag: "Campus Clip",
    accent: "from-lime-500 via-emerald-500 to-teal-600",
  },
  {
    id: 9,
    title: "Post 1 (Full Video)",
    subtitle: "The clip everyone came here for.",
    duration: "06:25",
    views: "12.0k",
    tag: "Featured",
    accent: "from-neutral-700 via-neutral-600 to-neutral-500",
    image: "/images/featured-post.png",
  },
];

const pageSize = 4;

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path
        d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4" strokeLinecap="round" />
      <path d="m15.4 6.5-6.8 4" strokeLinecap="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-4 w-4">
      <path d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18a1 1 0 0 0 0-1.68L9.54 5.98A1 1 0 0 0 8 6.82Z" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AlienMark() {
  return (
    <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-black ring-1 ring-white/10">
      <div className="absolute h-3.5 w-4.5 rounded-[50%] bg-emerald-400 blur-[1px]" />
      <div className="absolute left-[7px] top-[11px] h-1.5 w-1 rounded-full bg-black/80" />
      <div className="absolute right-[7px] top-[11px] h-1.5 w-1 rounded-full bg-black/80" />
      <div className="absolute bottom-[6px] h-[2px] w-2 rounded-full bg-black/80" />
    </div>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className="group w-full max-w-[322px] overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a] shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-2xl hover:shadow-black/20">
      <div className="relative h-[180px] overflow-hidden bg-[#242424] sm:h-[190px]">
        {post.image ? (
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={`relative h-full w-full bg-gradient-to-br ${post.accent}`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_34%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.42),rgba(0,0,0,0.08))]" />
            <div className="relative flex h-full flex-col justify-between p-5">
              <span className="w-fit rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[11px] font-medium text-white/85 backdrop-blur-sm">
                {post.tag}
              </span>
              <div>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm">
                  <PlayIcon />
                </div>
                <p className="max-w-[210px] text-lg font-semibold leading-tight text-white/95">{post.subtitle}</p>
              </div>
            </div>
          </div>
        )}

        <div className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-1 text-xs font-semibold tracking-wide text-white shadow-lg shadow-black/30 backdrop-blur-sm">
          {post.duration}
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white">{post.title}</h2>
          <p className="mt-1 text-sm text-zinc-400">{post.subtitle}</p>
        </div>

        <div className="flex items-center justify-between gap-4 text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <EyeIcon />
            <span>{post.views}</span>
          </div>

          <button
            type="button"
            aria-label={`Share ${post.title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-zinc-300 transition hover:border-white/10 hover:bg-white/5 hover:text-white"
          >
            <ShareIcon />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(3);

  const filteredPosts = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) {
      return posts;
    }

    return posts.filter((post) => {
      return [post.title, post.subtitle, post.tag].some((value) => value.toLowerCase().includes(search));
    });
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));

  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages));
  }, [totalPages]);

  const visiblePosts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPosts.slice(start, start + pageSize);
  }, [currentPage, filteredPosts]);

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <header className="border-b border-white/8 bg-[#141414]">
        <div className="flex min-h-16 items-center justify-between gap-4 px-4 py-3 sm:px-5 lg:px-6">
          <div className="flex items-center gap-3">
            <AlienMark />
            <div>
              <h1 className="text-[1.75rem] font-semibold tracking-tight text-white sm:text-[1.95rem] lg:text-[2rem]">
                Tera Mera Box
              </h1>
            </div>
          </div>

          <label className="hidden w-full max-w-[385px] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-zinc-400 transition focus-within:border-white/20 focus-within:bg-white/[0.06] md:flex">
            <SearchIcon />
            <input
              value={query}
              onChange={(event) => handleSearchChange(event.target.value)}
              type="search"
              placeholder="Search posts..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
            />
          </label>
        </div>

        <div className="px-4 pb-4 sm:px-5 md:hidden">
          <label className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-zinc-400 transition focus-within:border-white/20 focus-within:bg-white/[0.06]">
            <SearchIcon />
            <input
              value={query}
              onChange={(event) => handleSearchChange(event.target.value)}
              type="search"
              placeholder="Search posts..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
            />
          </label>
        </div>
      </header>

      <main className="px-3 py-8 sm:px-4 lg:px-6">
        {visiblePosts.length > 0 ? (
          <section className="flex flex-wrap gap-6">
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </section>
        ) : (
          <section className="flex min-h-[360px] items-center justify-center px-4 text-center">
            <div className="max-w-md rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-10">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.05] text-zinc-300">
                <SearchIcon />
              </div>
              <h2 className="text-xl font-semibold text-white">No posts found</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Try a different keyword or clear your search to browse all video posts.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCurrentPage(3);
                }}
                className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/[0.08]"
              >
                Clear search
              </button>
            </div>
          </section>
        )}

        <nav className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm text-zinc-400">
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={currentPage === 1}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-medium transition hover:text-white disabled:cursor-not-allowed disabled:text-zinc-600"
          >
            <ChevronLeftIcon />
            Previous
          </button>

          {pageNumbers.map((page) => {
            const isActive = page === currentPage;

            return (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`inline-flex h-10 min-w-10 items-center justify-center rounded-xl border px-3 font-semibold transition ${
                  isActive
                    ? "border-white/10 bg-[#171717] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
                    : "border-transparent text-zinc-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
            disabled={currentPage === totalPages}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-medium transition hover:text-white disabled:cursor-not-allowed disabled:text-zinc-600"
          >
            Next
            <ChevronRightIcon />
          </button>
        </nav>
      </main>
    </div>
  );
}
