import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react';
import { servicePillars } from '../data/servicesData';

export default function ServicesPage() {
  const [activePillarId, setActivePillarId] = useState(servicePillars[0].id);
  const [selectedServiceId, setSelectedServiceId] = useState(servicePillars[0].services[0].id);

  const activePillar =
    servicePillars.find((p) => p.id === activePillarId) ?? servicePillars[0];
  const activeService =
    activePillar.services.find((s) => s.id === selectedServiceId) ?? activePillar.services[0];

  const handlePillarChange = (pillarId: string) => {
    setActivePillarId(pillarId);
    const nextPillar = servicePillars.find((p) => p.id === pillarId);
    if (nextPillar && nextPillar.services.length > 0) {
      setSelectedServiceId(nextPillar.services[0].id);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
          Professional Services Architecture
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#172B45] sm:text-5xl">
          Dedicated Practice Areas
        </h1>
        <p className="mt-4 text-base text-[#64748B]">
          Select a practice pillar and service module to inspect scope of work, applicable business
          scenarios, and regulatory FAQs.
        </p>
      </div>

      {/* Pillar Tabs */}
      <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#E7EBF0] pb-6">
        {servicePillars.map((pillar) => (
          <button
            key={pillar.id}
            onClick={() => handlePillarChange(pillar.id)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
              pillar.id === activePillarId
                ? 'bg-[#172B45] text-[#FFFFFF] shadow-xs'
                : 'border border-[#E7EBF0] bg-[#FFFFFF] text-[#263445] hover:border-[#B69A72]'
            }`}
          >
            {pillar.title}
          </button>
        ))}
      </div>

      {/* Master-Detail Layout */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Service List */}
        <div className="space-y-2 lg:col-span-4">
          {activePillar.services.map((service) => (
            <button
              key={service.id}
              onClick={() => setSelectedServiceId(service.id)}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition cursor-pointer ${
                service.id === activeService.id
                  ? 'border-[#172B45] bg-[#172B45] text-[#FFFFFF] shadow-xs'
                  : 'border-[#E7EBF0] bg-[#FFFFFF] text-[#263445] hover:border-[#B69A72]'
              }`}
            >
              <span>{service.name}</span>
              <ChevronDown
                className={`h-4 w-4 -rotate-90 transition ${
                  service.id === activeService.id ? 'text-[#B69A72]' : 'text-[#64748B]'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Service Detail */}
        <div className="rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-7 shadow-xs lg:col-span-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#7B3038]">
            {activePillar.title}
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#172B45]">
            {activeService.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            {activeService.shortDesc}
          </p>

          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#172B45]">
                Scope of Work
              </h3>
              <ul className="mt-3 space-y-2.5">
                {activeService.scopeOfWork.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#263445]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7B3038]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#172B45]">
                Applicable Business Scenarios
              </h3>
              <ul className="mt-3 space-y-2.5">
                {activeService.scenarios.map((sc) => (
                  <li
                    key={sc}
                    className="rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-3.5 py-2.5 text-sm text-[#263445]"
                  >
                    {sc}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {activeService.faqs.length > 0 && (
            <div className="mt-8 border-t border-[#E7EBF0] pt-6">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#172B45]">
                Frequently Asked Questions
              </h3>
              <div className="mt-3 space-y-3">
                {activeService.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] p-4"
                  >
                    <p className="text-sm font-semibold text-[#172B45]">{faq.q}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-[#E7EBF0] pt-6">
            <p className="text-xs text-[#64748B]">
              Need assistance with {activeService.name}?
            </p>
            <Link
              to={`/enquiry?service=${encodeURIComponent(activeService.name)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#172B45] px-5 py-2.5 text-xs font-bold text-[#FFFFFF] transition hover:bg-[#263445]"
            >
              Enquire for {activeService.name}
              <ArrowRight className="h-3.5 w-3.5 text-[#B69A72]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
