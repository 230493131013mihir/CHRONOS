
import { BookOpen, Clock } from "lucide-react";

const articles = [
  {
    id: 1,
    category: "HOROLOGY",
    title: "The Art of Mechanical Watchmaking",
    description:
      "Discover the extraordinary craftsmanship behind mechanical timepieces and the intricate movements that bring them to life.",
    read: "5 MIN READ",
  },
  {
    id: 2,
    category: "COLLECTOR'S GUIDE",
    title: "Building a Timeless Watch Collection",
    description:
      "Explore the essentials of collecting luxury watches and choosing timepieces that preserve their value and heritage.",
    read: "7 MIN READ",
  },
  {
    id: 3,
    category: "HERITAGE",
    title: "The Legacy of Vintage Timepieces",
    description:
      "Travel through horological history and discover why vintage watches remain treasured by collectors worldwide.",
    read: "6 MIN READ",
  },
];

function Journal() {
  return (
    <main className="min-h-screen bg-[#0c0c0c] text-[#f5f0e8] px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <BookOpen className="mx-auto text-[#c5a46d] mb-5" size={35} />

          <p className="text-[#c5a46d] tracking-[0.35em] text-sm">
            STORIES BEYOND TIME
          </p>

          <h1 className="text-5xl font-serif mt-5">
            The Collector's Journal
          </h1>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto">
            A celebration of horological heritage,
            craftsmanship and timeless elegance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="border border-[#393126] p-7 hover:border-[#c5a46d] transition duration-300"
            >
              <p className="text-[#c5a46d] text-xs tracking-widest">
                {article.category}
              </p>

              <h2 className="font-serif text-2xl mt-6 mb-5">
                {article.title}
              </h2>

              <p className="text-gray-400 leading-7">
                {article.description}
              </p>

              <div className="flex items-center gap-2 mt-8 text-xs text-[#c5a46d]">
                <Clock size={15} />
                {article.read}
              </div>
            </article>
          ))}
        </div>

      </div>
    </main>
  );
}

export default Journal;
