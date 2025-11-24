"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";

export default function Home() {
  const posterRef = useRef<HTMLDivElement | null>(null);

  const [clinicName, setClinicName] = useState("?????? ?????");
  const [headline, setHeadline] = useState("??? ?? ???????");
  const [services, setServices] = useState(
    "????? ?????? ? ????? ??????? ? ????? ??????? ? ???? ????? ? ?????"
  );
  const [offer, setOffer] = useState("??????? ?????? ????? ??????");
  const [cta, setCta] = useState("???? ????");
  const [phone, setPhone] = useState("050 000 0000");
  const [whatsApp, setWhatsApp] = useState("0500000000");
  const [location, setLocation] = useState("?????? - ?? ??????");

  const caption = `
${clinicName} - ${headline}

???????:
${services}

${offer}

?? ??????: ${location}
?? ????? ??????????: ${phone}
??????: wa.me/${whatsApp}

#??_??????? #??????? #?????_??????? #?????_??????? #???? #????_??? #?????_?????
`.trim();

  async function downloadPng() {
    if (!posterRef.current) return;
    const node = posterRef.current;
    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        quality: 1,
        width: 1080,
        height: 1080,
        backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      link.download = `${clinicName.replace(/\s+/g, "-")}-dental-post.png`;
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.error(e);
      alert("???? ??? ??????. ???? ??? ????.");
    }
  }

  async function copyCaption() {
    try {
      await navigator.clipboard.writeText(caption);
      alert("?? ??? ????");
    } catch {
      alert("???? ?????? ???? ??????.");
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex items-start justify-center p-6 sm:p-10 font-sans">
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Poster Preview */}
        <section className="flex flex-col items-center gap-4">
          <h1 className="text-2xl font-semibold">????? ???????? ???? ?? ???????</h1>
          <div
            ref={posterRef}
            className="w-[540px] h-[540px] sm:w-[680px] sm:h-[680px] lg:w-[540px] lg:h-[540px] bg-white shadow-xl rounded-xl overflow-hidden border border-zinc-200"
            style={{ aspectRatio: 1 }}
          >
            {/* 1080x1080 design scaled via CSS sizes */}
            <div className="relative w-full h-full">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-sky-100" />

              {/* Decorative shapes */}
              <div className="absolute -left-24 -top-24 w-72 h-72 bg-cyan-200/30 rounded-full blur-2xl" />
              <div className="absolute -right-24 -bottom-24 w-72 h-72 bg-sky-300/30 rounded-full blur-2xl" />

              {/* Header */}
              <div className="relative z-10 p-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ToothIcon className="w-10 h-10 text-cyan-600" />
                  <div className="text-cyan-700 text-lg font-bold">{clinicName}</div>
                </div>
                <div className="text-xs text-zinc-500">@{clinicName.replace(/\s+/g, "_")}</div>
              </div>

              {/* Main content */}
              <div className="relative z-10 px-8 mt-2">
                <div className="inline-block rounded-full bg-cyan-600 text-white text-xs tracking-wide px-4 py-1">
                  {headline}
                </div>

                <h2 className="mt-4 text-4xl font-extrabold leading-[1.3] text-zinc-900">
                  ??????? ???? ???? ?? ???
                </h2>
                <p className="mt-4 text-zinc-700 leading-8">
                  {services}
                </p>

                <div className="mt-6 p-4 rounded-xl bg-white/70 backdrop-blur border border-cyan-200 text-cyan-900 font-semibold">
                  {offer}
                </div>
              </div>

              {/* Footer CTA */}
              <div className="absolute left-0 right-0 bottom-0 p-8">
                <div className="w-full rounded-2xl bg-gradient-to-l from-cyan-600 to-sky-600 text-white px-6 py-5 flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-3">
                    <WhatsAppIcon className="w-6 h-6 text-white" />
                    <div className="text-lg font-bold">{cta}</div>
                  </div>
                  <div className="text-sm font-semibold">{phone}</div>
                </div>
                <div className="mt-3 text-right text-xs text-zinc-600">{location}</div>
              </div>
            </div>
          </div>

          <button
            onClick={downloadPng}
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-zinc-900 text-white px-4 py-2 hover:bg-zinc-800"
          >
            ????? ?????? (PNG)
          </button>
        </section>

        {/* Controls */}
        <section className="bg-white rounded-xl border border-zinc-200 shadow-sm p-5 flex flex-col gap-4">
          <h2 className="text-lg font-semibold">?????? ???????</h2>

          <LabeledInput label="??? ??????" value={clinicName} onChange={setClinicName} />
          <LabeledInput label="??????? ???????" value={headline} onChange={setHeadline} />
          <LabeledInput label="???????" value={services} onChange={setServices} />
          <LabeledInput label="???/????" value={offer} onChange={setOffer} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <LabeledInput label="?????? ???????" value={cta} onChange={setCta} />
            <LabeledInput label="??? ??????" value={phone} onChange={setPhone} />
            <LabeledInput label="?????? (????? ???)" value={whatsApp} onChange={setWhatsApp} />
            <LabeledInput label="??????" value={location} onChange={setLocation} />
          </div>

          <div className="flex items-center justify-between mt-2">
            <h3 className="text-base font-semibold">?? ????? (Caption)</h3>
            <button
              onClick={copyCaption}
              className="text-sm rounded-md border border-zinc-300 px-3 py-1.5 hover:bg-zinc-50"
            >
              ??? ????
            </button>
          </div>
          <textarea
            className="w-full h-48 rounded-lg border border-zinc-300 p-3 leading-7 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={caption}
            readOnly
          />
        </section>
      </main>
    </div>
  );
}

function LabeledInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm text-zinc-600">{label}</span>
      <input
        className="rounded-lg border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function ToothIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M15.5 4.5c1.6-.1 3 .9 3.1 2.5.1 1.9-1.3 3.8-2.2 6.7-.9 3-.9 4.5-1.7 5.1-.9.6-2.1 0-2.7-.9-.7-1-1-2.4-1.3-3.7-.4-1.5-.7-2.9-1.5-3.4-.8-.5-2.1-.1-3-1.1-.8-1-.7-2.9.1-4.1.9-1.4 2.7-2.3 4.6-2 1.3.2 2.2.9 2.8 1.4.6-.6 1.6-1.4 3.1-1.5z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
      <path d="M19.11 17.59c-.32-.16-1.9-.94-2.19-1.05-.29-.11-.5-.16-.71.16-.21.32-.82 1.05-1 1.27-.18.21-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.6-.96-.86-1.6-1.92-1.78-2.24-.18-.32-.02-.49.14-.65.14-.14.32-.37.47-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.63-.52-.54-.71-.55-.18-.01-.4-.01-.61-.01-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64 0 1.56 1.13 3.06 1.29 3.27.16.21 2.22 3.39 5.38 4.76.75.32 1.34.51 1.8.65.76.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.13-.29-.21-.61-.37z"/>
      <path d="M27.27 4.73C24.37 1.83 20.35.37 16.18.78 7.58 1.62.98 8.88 1.85 17.45c.22 2.15.93 4.22 2.07 6.04L2 32l8.68-1.83c1.76.96 3.74 1.49 5.76 1.6h.01c8.59.37 15.76-6.4 16.14-14.99.18-3.64-1.13-7.22-3.67-9.86zM16.4 28.97h-.01c-1.76-.01-3.48-.45-5.01-1.29l-.36-.21-5.16 1.09 1.1-5.04-.24-.37c-1.07-1.67-1.78-3.58-1.99-5.56-.72-7.06 4.65-13.36 11.72-14.07 3.43-.35 6.8.79 9.27 3.13 2.47 2.34 3.77 5.61 3.59 8.96-.31 6.33-5.52 11.37-11.91 11.37z"/>
    </svg>
  );
}
