import Link from "next/link";
import { constructMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import BookMedicalTokenClient from "./BookMedicalTokenClient";

export const metadata = constructMetadata({
  title: "Book GAMCA Medical Token Online in Pakistan | Rs 4,500",
  description:
    "Book your GAMCA (Wafid) medical token online from any city in Pakistan. Send your passport details, pay Rs 4,500 and get the Wafid slip on WhatsApp.",
  path: "/book-medical-token",
});

const bookingFaqs = [
  {
    q: "Is Gamca Centre the official Wafid website?",
    a: "No. We are an independent service that books the Wafid appointment for you. The official process runs through the Wafid platform of the Gulf Health Council.",
  },
  {
    q: "Which countries is this token for?",
    a: "Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, Oman and Yemen.",
  },
  {
    q: "Can I choose a specific medical centre?",
    a: "You choose the city. Wafid allocates the centre within that city, and we share the name and address with you.",
  },
  {
    q: "My passport details changed after booking. What now?",
    a: "Message us on WhatsApp before your appointment date. A slip with wrong details can be refused at the centre.",
  },
  {
    q: "How long does it take to get my token?",
    a: "Usually within 1 hour of submitting the form and payment. If it takes longer, contact us on WhatsApp.",
  },
  {
    q: "Can I get a refund?",
    a: "No. GAMCA tokens are non-refundable, so please check your details before you submit.",
  },
  {
    q: "How do I check my result after the test?",
    a: "We do not check results for candidates. The medical centre sends your result to you by courier, and you can also see your status on the Wafid website with your passport number. Read our GAMCA medical report check guide.",
  },
];

export default function BookMedicalTokenPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Book Medical Token",
        item: `${siteConfig.url}/book-medical-token`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: bookingFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, faqSchema]) }}
      />
      <BookMedicalTokenClient />

      <section className="bg-[#FAF9F6] pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200/90 space-y-8 text-sm text-slate-700 leading-relaxed">
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-[#061224]">What happens after you submit</h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  We check your passport number, name spelling, nationality and visa country against what you
                  entered. A wrong letter is the most common reason a slip has to be redone.
                </li>
                <li>
                  You pay the fee by {siteConfig.paymentInfo.bankName} and upload the payment screenshot.
                </li>
                <li>We book your appointment on Wafid at an approved medical centre in the city you chose.</li>
                <li>
                  You receive the token slip as a PDF on WhatsApp, usually within 1 hour of submitting. If it takes
                  longer, contact us on WhatsApp.
                </li>
                <li>
                  Print the slip and take it to the centre with your original passport, CNIC and photos. See the{" "}
                  <Link href="/required-documents" className="text-amber-700 font-semibold underline">
                    required documents list
                  </Link>
                  .
                </li>
              </ol>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-[#061224]">What the Rs 4,500 covers</h2>
              <p>
                The fee covers our booking service and the Wafid appointment slip. It does not cover the medical
                examination itself, which you pay at the medical centre on the day of your test. Centres set their
                own examination fee, so ask your centre before you go. Read more in our{" "}
                <Link href="/blog/gamca-medical-fee-pakistan" className="text-amber-700 font-semibold underline">
                  GAMCA medical fee guide
                </Link>
                .
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-[#061224]">Choosing your city and centre</h2>
              <p>
                We book in all major cities, including{" "}
                <Link href="/medical-centers/lahore" className="text-amber-700 font-semibold underline">Lahore</Link>,{" "}
                <Link href="/medical-centers/karachi" className="text-amber-700 font-semibold underline">Karachi</Link>,{" "}
                <Link href="/medical-centers/islamabad" className="text-amber-700 font-semibold underline">Islamabad</Link>,{" "}
                <Link href="/medical-centers/rawalpindi" className="text-amber-700 font-semibold underline">Rawalpindi</Link>{" "}
                and{" "}
                <Link href="/medical-centers/peshawar" className="text-amber-700 font-semibold underline">Peshawar</Link>.
                Wafid assigns the centre within your city, and we tell you which one before you travel.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-[#061224]">Refunds</h2>
              <p>
                GAMCA tokens are non-refundable. Please check your passport details, city and destination country
                carefully before you submit.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#061224]">Frequently asked questions</h2>
              {bookingFaqs.map((item) => (
                <div key={item.q} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <h3 className="font-bold text-[#061224]">{item.q}</h3>
                  <p className="mt-1">
                    {item.a}
                    {item.q.startsWith("How do I check") && (
                      <>
                        {" "}
                        <Link href="/blog/gamca-medical-report-check" className="text-amber-700 font-semibold underline">
                          Open the guide
                        </Link>
                        .
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
