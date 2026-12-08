import { useState } from 'react';
import { Lock, FileCheck2, CalendarClock, BellRing, Shield } from 'lucide-react';

export default function ClientPortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-8 shadow-md">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B45] text-[#B69A72]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-[#172B45]">
            Secure Client Portal
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
            Access encrypted document exchange, assignment tracking, and compliance calendars.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setIsLoggedIn(true);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-[#263445]">Client ID / Email</label>
              <input
                type="email"
                defaultValue="client.demo@mamishra.co"
                className="mt-1.5 w-full rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-3.5 py-2.5 text-sm text-[#263445]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#263445]">Password</label>
              <input
                type="password"
                defaultValue="••••••••••••"
                className="mt-1.5 w-full rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-3.5 py-2.5 text-sm text-[#263445]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#172B45] py-3 text-sm font-bold text-[#FFFFFF] transition hover:bg-[#263445] cursor-pointer"
            >
              Sign In to Demo Workspace
            </button>
          </form>

          <div className="mt-5 flex items-center gap-2 text-[11px] text-[#64748B]">
            <Shield className="h-3.5 w-3.5 text-[#7B3038]" />
            Role-based access control &amp; audit-trailed document vault
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7EBF0] pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
            Client Workspace (Demo)
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#172B45]">
            Welcome, Acme Manufacturing Pvt. Ltd.
          </h1>
        </div>
        <button
          onClick={() => setIsLoggedIn(false)}
          className="rounded-xl border border-[#E7EBF0] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#263445] hover:border-[#B69A72] cursor-pointer"
        >
          Sign Out
        </button>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-6 shadow-xs">
          <FileCheck2 className="h-6 w-6 text-[#7B3038]" />
          <h3 className="mt-4 font-display text-lg font-bold text-[#172B45]">Active Assignments</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#263445]">
            <li className="flex justify-between">
              <span>Statutory Audit FY 25-26</span>
              <span className="text-[#B69A72] font-semibold">In Review</span>
            </li>
            <li className="flex justify-between">
              <span>Q3 GSTR-2B Reconciliation</span>
              <span className="text-[#172B45] font-semibold">Completed</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-6 shadow-xs">
          <CalendarClock className="h-6 w-6 text-[#7B3038]" />
          <h3 className="mt-4 font-display text-lg font-bold text-[#172B45]">Upcoming Deadlines</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#263445]">
            <li className="flex justify-between">
              <span>GSTR-3B Monthly Filing</span>
              <span className="text-[#64748B]">20th Dec</span>
            </li>
            <li className="flex justify-between">
              <span>Advance Tax Q3 Installment</span>
              <span className="text-[#64748B]">15th Dec</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] p-6 shadow-xs">
          <BellRing className="h-6 w-6 text-[#7B3038]" />
          <h3 className="mt-4 font-display text-lg font-bold text-[#172B45]">Document Requests</h3>
          <p className="mt-4 text-sm text-[#64748B]">
            2 pending items: Bank Confirmation Letter &amp; Fixed Asset Additions Schedule.
          </p>
        </div>
      </div>
    </div>
  );
}
