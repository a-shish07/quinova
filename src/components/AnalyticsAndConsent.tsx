"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import {
  readAnalyticsConsent,
  setAnalyticsConsent,
} from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "";
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() || "";

export default function AnalyticsAndConsent() {
  const hasThirdPartyAnalytics = Boolean(GA_ID || GTM_ID || CLARITY_ID);
  const [consent, setConsent] = useState<"accepted" | "declined" | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setConsent(readAnalyticsConsent());
  }, []);

  if (!hasThirdPartyAnalytics) {
    return null;
  }

  const canLoadScripts = consent === "accepted";

  return (
    <>
      {canLoadScripts && GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
            strategy="afterInteractive"
          />
          <Script id="quinova-ga4" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA_ID)}, { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {canLoadScripts && GTM_ID && (
        <Script id="quinova-gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer',${JSON.stringify(GTM_ID)});`}
        </Script>
      )}

      {canLoadScripts && CLARITY_ID && (
        <Script id="quinova-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", ${JSON.stringify(CLARITY_ID)});`}
        </Script>
      )}

      {mounted && consent === null && (
        <aside
          aria-label="Analytics consent"
          className="fixed bottom-4 left-4 z-40 max-w-sm rounded-2xl border border-[#c7b7df] bg-[#f8f7f3]/95 p-4 text-xs text-[#25242a] shadow-xl backdrop-blur"
        >
          <p className="leading-5 text-[#4c4654]">
            We use privacy-friendly analytics only with your consent to understand
            site traffic. Read our{" "}
            <Link
              href="/privacy"
              className="font-medium text-[#7952d8] underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setAnalyticsConsent("accepted");
                setConsent("accepted");
              }}
              className="min-h-10 rounded-full bg-[#7952d8] px-4 text-xs text-white hover:bg-[#6039b9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => {
                setAnalyticsConsent("declined");
                setConsent("declined");
              }}
              className="min-h-10 rounded-full border border-[#cbbadd] px-4 text-xs text-[#513a75] hover:bg-[#eee7f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
            >
              Decline
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
