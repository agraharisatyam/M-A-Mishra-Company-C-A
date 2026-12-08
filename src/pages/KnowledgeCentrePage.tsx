import { useState } from 'react';
import { Search, FileText, Download } from 'lucide-react';
import { knowledgeItems, KnowledgeCategory } from '../data/knowledgeData';

const categories: ('All' | KnowledgeCategory)[] = [
  'All',
  'Income Tax',
  'GST',
  'Companies Act',
  'Ind AS',
  'ICAI',
  'Checklists',
];

export default function KnowledgeCentrePage() {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<'All' | KnowledgeCategory>('All');

  const filtered = knowledgeItems.filter((item) => {
    const matchesCat = selectedCat === 'All' || item.category === selectedCat;
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.summary.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
          Knowledge Centre &amp; Regulatory Intelligence
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#172B45] sm:text-5xl">
          Regulatory Updates &amp; Insights
        </h1>
        <p className="mt-4 text-base text-[#64748B]">
          Searchable repository of Income Tax updates, GST notifications, Companies Act circulars,
          Ind AS developments, and downloadable compliance checklists.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search circulars, Ind AS, GST, checklists..."
            className="w-full rounded-xl border border-[#E7EBF0] bg-[#FFFFFF] py-2.5 pl-10 pr-4 text-sm text-[#263445] placeholder-[#64748B] focus:border-[#172B45] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                selectedCat === cat
                  ? 'bg-[#172B45] text-[#FFFFFF]'
                  : 'border border-[#E7EBF0] bg-[#FFFFFF] text-[#263445] hover:border-[#B69A72]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-6 shadow-xs transition hover:border-[#B69A72] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-md bg-[#7B3038]/10 px-2.5 py-1 font-semibold text-[#7B3038]">
                  {item.category}
                </span>
                <span className="text-[#64748B]">{item.date}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#172B45]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.summary}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#E7EBF0] pt-4 text-xs">
              <span className="flex items-center gap-1.5 text-[#64748B]">
                <FileText className="h-3.5 w-3.5 text-[#B69A72]" />
                {item.readTime}
              </span>
              <button className="inline-flex items-center gap-1 font-semibold text-[#172B45] hover:text-[#7B3038] cursor-pointer">
                {item.isChecklist ? (
                  <>
                    <Download className="h-3.5 w-3.5" /> Download
                  </>
                ) : (
                  'Read Brief'
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
