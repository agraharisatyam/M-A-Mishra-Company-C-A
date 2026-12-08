import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Send, UploadCloud } from 'lucide-react';
import { industrySectors } from '../data/industriesData';

export default function EnquiryPage() {
  const [searchParams] = useSearchParams();
  const [businessCategory, setBusinessCategory] = useState(
    searchParams.get('sector') || industrySectors[0].name
  );
  const [serviceType, setServiceType] = useState(
    searchParams.get('service') || 'Internal Audit'
  );
  const [submitted, setSubmitted] = useState(false);

  const isInternalAudit = serviceType.toLowerCase().includes('internal audit');
  const isStartup = businessCategory.toLowerCase().includes('startup');

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#172B45] text-[#B69A72]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold text-[#172B45]">
          Enquiry Logged &amp; Routed
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
          Thank you. Your enquiry for <strong className="text-[#172B45]">{serviceType}</strong> (
          {businessCategory}) has been automatically classified and routed to our specialized
          practice team. Reference ID: <code className="font-semibold text-[#7B3038]">MAM-2026-8492</code>.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 rounded-xl bg-[#172B45] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#263445] cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
        Intelligent Client Engagement
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#172B45] sm:text-4xl">
        Dynamic Service Enquiry
      </h1>
      <p className="mt-3 text-sm text-[#64748B]">
        Our enquiry workflow adapts dynamically based on your business category and selected
        professional requirement.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="mt-8 space-y-6 rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-6 shadow-xs sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#263445]">
              Business Category / Sector
            </label>
            <select
              value={businessCategory}
              onChange={(e) => setBusinessCategory(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-3.5 py-2.5 text-sm text-[#263445] focus:border-[#172B45] focus:outline-none"
            >
              {industrySectors.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#263445]">
              Professional Requirement
            </label>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-3.5 py-2.5 text-sm text-[#263445] focus:border-[#172B45] focus:outline-none"
            >
              <option value="Internal Audit">Internal Audit</option>
              <option value="Statutory Audit">Statutory Audit</option>
              <option value="GST Advisory & Compliance">GST Advisory &amp; Compliance</option>
              <option value="Companies Act & Incorporation">Companies Act &amp; Incorporation</option>
              <option value="FEMA & International Tax">FEMA &amp; International Tax</option>
              <option value="Business Valuation & FDD">Business Valuation &amp; FDD</option>
            </select>
          </div>
        </div>

        {/* Dynamic Conditional Fields */}
        {isInternalAudit && (
          <div className="grid gap-5 rounded-xl border border-[#B69A72]/40 bg-[#F4F5F7] p-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#172B45]">
                Number of Plant / Office Locations
              </label>
              <input
                type="number"
                min={1}
                defaultValue={2}
                className="mt-1.5 w-full rounded-lg border border-[#E7EBF0] bg-[#FFFFFF] px-3 py-2 text-sm text-[#263445]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B45]">
                Annual Turnover Range
              </label>
              <select className="mt-1.5 w-full rounded-lg border border-[#E7EBF0] bg-[#FFFFFF] px-3 py-2 text-sm text-[#263445]">
                <option>₹10 Cr – ₹50 Cr</option>
                <option>₹50 Cr – ₹200 Cr</option>
                <option>Above ₹200 Cr</option>
              </select>
            </div>
          </div>
        )}

        {isStartup && (
          <div className="grid gap-5 rounded-xl border border-[#7B3038]/25 bg-[#7B3038]/5 p-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#7B3038]">
                Entity Stage
              </label>
              <select className="mt-1.5 w-full rounded-lg border border-[#E7EBF0] bg-[#FFFFFF] px-3 py-2 text-sm text-[#263445]">
                <option>Pre-Incorporation</option>
                <option>DPIIT Recognized / Seed</option>
                <option>Series A+ / Foreign Investment</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#7B3038]">
                Foreign Shareholding?
              </label>
              <select className="mt-1.5 w-full rounded-lg border border-[#E7EBF0] bg-[#FFFFFF] px-3 py-2 text-sm text-[#263445]">
                <option>No</option>
                <option>Yes (FEMA / FC-GPR applicable)</option>
              </select>
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#263445]">
            Describe Your Specific Business Requirement
          </label>
          <textarea
            rows={4}
            required
            placeholder="Outline your timeline, regulatory context, or specific challenge..."
            className="mt-2 w-full rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-4 py-3 text-sm text-[#263445] placeholder-[#64748B] focus:border-[#172B45] focus:outline-none"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#263445]">
              Full Name &amp; Designation
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Rajesh Sharma, CFO"
              className="mt-2 w-full rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-3.5 py-2.5 text-sm text-[#263445]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#263445]">
              Work Email
            </label>
            <input
              type="email"
              required
              placeholder="name@company.com"
              className="mt-2 w-full rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-3.5 py-2.5 text-sm text-[#263445]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-dashed border-[#B69A72] bg-[#F4F5F7] p-4">
          <div className="flex items-center gap-3">
            <UploadCloud className="h-5 w-5 text-[#7B3038]" />
            <div>
              <p className="text-xs font-semibold text-[#172B45]">
                Optional Supporting Document (Encrypted)
              </p>
              <p className="text-[11px] text-[#64748B]">PDF, XLSX, or DOCX up to 10MB</p>
            </div>
          </div>
          <input type="file" className="text-xs text-[#64748B] file:mr-3 file:rounded-lg file:border-0 file:bg-[#172B45] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#FFFFFF]" />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#172B45] px-6 py-3.5 text-sm font-bold text-[#FFFFFF] transition hover:bg-[#263445] cursor-pointer"
        >
          <Send className="h-4 w-4 text-[#B69A72]" />
          Submit &amp; Route Enquiry
        </button>
      </form>
    </div>
  );
}
