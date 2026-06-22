import SectionHead from "@/components/SectionHead";
import { ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/data";

export default function LicensesPage() {
  return (
    <div className="py-24 bg-bg border-t border-muted/10">
      <div className="wrap max-w-4xl text-center">
        <SectionHead
          eyebrow="Trust & Verification"
          title="Licenses & Accreditations"
          align="center"
          description="BAHJA is a fully licensed and registered employment agency in Ethiopia."
        />
        <div className="mt-12 bg-surface p-12 rounded-3xl border border-muted/10 shadow-soft inline-flex flex-col items-center">
           <ShieldCheck size={64} className="text-gold mb-6" />
           <h3 className="text-2xl font-bold text-white mb-2">Ethiopian Ministry of Labor</h3>
           <p className="text-muted text-lg mb-6">Foreign Employment Agency License</p>
           <div className="bg-bg border border-muted/20 px-6 py-3 rounded-xl text-white font-bold tracking-wider">
             {SITE.license}
           </div>
        </div>
      </div>
    </div>
  );
}
