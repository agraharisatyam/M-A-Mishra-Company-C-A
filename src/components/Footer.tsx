import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#E7EBF0] bg-[#172B45] pt-14 pb-8 text-[#F4F5F7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFFFFF] text-[#172B45] font-extrabold border border-[#B69A72]">
                MA
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#FFFFFF]">
                  M A Mishra &amp; Company
                </p>
                <p className="text-xs uppercase tracking-widest text-[#B69A72]">
                  Chartered Accountants
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E7EBF0]/80">
              An AI-enabled Chartered Accountancy digital ecosystem integrating Audit &amp; Assurance,
              Taxation, Corporate &amp; Regulatory Advisory, and Business Intelligence.
            </p>
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#B69A72]/30 bg-[#263445]/60 p-3.5 text-xs text-[#E7EBF0]/90">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#B69A72] mt-0.5" />
              <p>
                <strong className="text-[#FFFFFF]">ICAI Compliance Notice:</strong> This website is
                designed solely for informational purposes and client engagement in accordance with
                the guidelines issued by the Institute of Chartered Accountants of India (ICAI). It
                does not constitute solicitation or advertisement.
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#B69A72]">
              Practice Areas
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7EBF0]/80">
              <li><Link to="/services" className="hover:text-[#B69A72] transition">Audit &amp; Assurance</Link></li>
              <li><Link to="/services" className="hover:text-[#B69A72] transition">Direct &amp; Indirect Tax</Link></li>
              <li><Link to="/services" className="hover:text-[#B69A72] transition">Corporate &amp; Regulatory</Link></li>
              <li><Link to="/services" className="hover:text-[#B69A72] transition">Business &amp; Financial Advisory</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#B69A72]">
              Digital Ecosystem
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7EBF0]/80">
              <li><Link to="/industries" className="hover:text-[#B69A72] transition">Industry Sectors</Link></li>
              <li><Link to="/knowledge" className="hover:text-[#B69A72] transition">Knowledge Centre</Link></li>
              <li><Link to="/portal" className="hover:text-[#B69A72] transition">Secure Client Portal</Link></li>
              <li><Link to="/enquiry" className="hover:text-[#B69A72] transition">Intelligent Enquiry</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#263445] pt-6 text-xs text-[#E7EBF0]/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} M A Mishra &amp; Company, Chartered Accountants. All rights reserved.</p>
          <p>Built with modern security, accessibility &amp; ICAI-compliant architecture.</p>
        </div>
      </div>
    </footer>
  );
}
