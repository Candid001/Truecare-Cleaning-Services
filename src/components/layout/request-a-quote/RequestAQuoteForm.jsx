import { useState } from "react";
import BookingEmbed from "@/components/layout/request-a-quote/BookingEmbed.jsx";
import MultiStepQuoteForm from "@/components/layout/request-a-quote/MultiStepQuoteForm.jsx";
import BookingSidebar from "@/components/layout/request-a-quote/BookingSidebar.jsx";
import { Phone, ShieldCheck, Leaf, BadgeCheck } from "lucide-react";

const pills = [
    { icon: ShieldCheck, label: "Insured & Bonded" },
    { icon: Leaf, label: "Eco-Friendly" },
    { icon: BadgeCheck, label: "Satisfaction Guaranteed" },
];

function RequestAQuoteForm() {
    const [tab, setTab] = useState("book");
    const tabs = [
        { id: "book", label: "Book Online" },
        { id: "quote", label: "Request a Quote" },
    ];
    return (
        <>
            {/* Compact header band */}
            <div className="bg-gradient-to-br from-blue-tertiary via-deep-blue to-btn-primary text-white">
                <div className="w-[92%] max-w-6xl mx-auto py-8 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                    <div className="space-y-2">
                        <p className="text-[#5EE6B0] text-sm font-semibold uppercase tracking-wide">Book Your Cleaning</p>
                        <h1 className="text-3xl md:text-5xl font-semibold leading-tight">Book Your Cleaning Online</h1>
                        <p className="text-white/85 max-w-xl">Pick a time that works for you, or send us a quote request. Quick, simple, no pressure.</p>
                    </div>
                    <div className="space-y-3">
                        <a href="tel:+16397400692" className="inline-flex items-center gap-2 bg-white text-deep-blue rounded-full px-5 py-3 font-semibold text-sm">
                            <Phone size={16} /> +1 (639) 740-0692
                        </a>
                        <div className="flex flex-wrap gap-2">
                            {pills.map(({ icon: Icon, label }) => (
                                <span key={label} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs">
                                    <Icon size={13} className="text-btn-sec" /> {label}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Form + sidebar */}
            <div className="w-[92%] max-w-6xl mx-auto py-8 md:py-12 grid lg:grid-cols-[1.6fr_1fr] gap-8 items-start">
                <div className="space-y-5 min-w-0">
                    <div role="tablist" className="inline-flex rounded-full bg-muted-blue border border-border-grey p-1">
                        {tabs.map((t) => (
                            <button
                                key={t.id}
                                role="tab"
                                aria-selected={tab === t.id}
                                onClick={() => setTab(t.id)}
                                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${tab === t.id ? "bg-btn-primary text-white shadow" : "text-deep-blue hover:bg-white"}`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                    {tab === "book" ? <BookingEmbed /> : <MultiStepQuoteForm split />}
                </div>
                <BookingSidebar />
            </div>
        </>
    );
}

export default RequestAQuoteForm;
