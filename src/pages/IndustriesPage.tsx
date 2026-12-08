import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, AlertCircle, Shield, ArrowRight } from 'lucide-react';
import { industrySectors } from '../data/industriesData';

export default function IndustriesPage() {
  const [selectedId, setSelectedId] = useState(industrySectors[0].id);
  const active = industrySectors.find((s) => s.id === selectedId) ?? industrySectors[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
          Industry Experience &amp; Sector Presentation
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#172B45] sm:text-5xl">
          10 Specialized Industry Verticals
        </h1>
        <p className="mt-4 text-base text-[#64748B]">
          Explore how M A Mishra &amp; Company addresses sector-specific business environments,
          financial challenges, and regulatory frameworks.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Sector Selector */}
        <div className="space-y-2 lg:col-span-4">
          {industrySectors.map((sector, idx) => (
            <button
              key={sector.id}
              onClick={() => setSelectedId(sector.id)}
              className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition cursor-pointer ${
                sector.id === active.id
                  ? 'border-[#172B45] bg-[#172B45] text-[#FFFFFF] shadow-xs'
                  : 'border-[#E7EBF0] bg-[#FFFFFF] text-[#263445] hover:border-[#B69A72]'
              }`}
            >
              <span
                className={`text-xs font-bold ${
                  sector.id === active.id ? 'text-[#B69A72]' : 'text-[#64748B]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="truncate">{sector.name}</span>
            </button>
          ))}
        </div>

        {/* Sector Detail Card */}
        <div className="rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-8 shadow-xs lg:col-span-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#172B45] text-[#B69A72]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#172B45]">{active.name}</h2>
              <p className="text-xs font-semibold text-[#7B3038]">{active.tagline}</p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Business Environment
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#263445]">{active.environment}</p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7B3038]">
                <AlertCircle className="h-4 w-4" />
                Financial Challenges
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#263445]">
                {active.challenges.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#172B45]">
                <Shield className="h-4 w-4 text-[#B69A72]" />
                Regulatory Requirements
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#263445]">
                {active.regulatory.map((r) => (
                  <li key={r}>• {r}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Relevant Professional Services
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {active.relevantServices.map((srv) => (
                <span
                  key={srv}
                  className="rounded-lg border border-[#B69A72]/40 bg-[#F4F5F7] px-3 py-1.5 text-xs font-semibold text-[#172B45]"
                >
                  {srv}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-end border-t border-[#E7EBF0] pt-5">
            <Link
              to={`/enquiry?sector=${encodeURIComponent(active.name)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#172B45] px-5 py-2.5 text-xs font-bold text-[#FFFFFF] transition hover:bg-[#263445]"
            >
              Discuss {active.name}
              <ArrowRight className="h-3.5 w-3.5 text-[#B69A72]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
