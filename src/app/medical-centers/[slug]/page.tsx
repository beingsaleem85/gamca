import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getMedicalCenterBySlug,
  getAllMedicalCenters,
  getCityBySlug,
  getAllCitySlugs,
  slugifyCity,
  getCityGuide,
  getCleanAddress,
  getCenterArea,
  getCityProvince,
  isCenterNoIndex,
  getSimilarNamedCenters,
  getNearbyCenters,
  getAreaCount,
} from "@/lib/medical-centers";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/metadata";
import MedicalCentersClient from "../MedicalCentersClient";
import LazyMapEmbed from "@/components/common/LazyMapEmbed";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  ArrowLeft,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
  Info,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

export const revalidate = 86400; // Cache and revalidate daily

export async function generateStaticParams() {
  const centers = getAllMedicalCenters();
  const centerParams = centers.map((center) => ({ slug: center.slug }));
  const cityParams = getAllCitySlugs().map((c) => ({ slug: c.slug }));
  return [...centerParams, ...cityParams];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (city) {
    return constructMetadata({
      title: `GAMCA Medical Centers in ${city}: Wafid Approved List | Gamca Centre`,
      description: `Find Wafid/GAMCA approved medical examination centers in ${city}, Pakistan. Get your medical appointment token for Saudi Arabia, UAE, Qatar & other GCC countries with Gamca Centre.`,
      path: `/medical-centers/${slug}`,
    });
  }

  const center = getMedicalCenterBySlug(slug);

  if (!center) {
    return constructMetadata({
      title: "Medical Center Not Found | Gamca Centre",
      description: "The requested medical center could not be found.",
      path: `/medical-centers/${slug}`,
      noIndex: true,
    });
  }

  const area = getCenterArea(center);
  const where = area ? `${area}, ${center.city}` : center.city;
  return constructMetadata({
    title: `${center.name}, ${center.city}: GAMCA Medical Centre Address & Phone | Gamca Centre`,
    description: `${center.name} in ${where} is a Wafid (GAMCA) approved medical centre. See its address, phone, nearby centres and how to get your GAMCA medical token.`,
    path: `/medical-centers/${center.slug}`,
    noIndex: isCenterNoIndex(center),
    follow: true,
  });
}

export default async function MedicalCenterSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (city) {
    const citySlug = slugifyCity(city);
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
          name: "Medical Centers",
          item: `${siteConfig.url}/medical-centers`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: city,
          item: `${siteConfig.url}/medical-centers/${citySlug}`,
        },
      ],
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <MedicalCentersClient
          initialCity={city}
          pageTitle={`GAMCA (Wafid) Medical Centers in ${city}`}
          pageSubtitle={`Find Wafid/GAMCA approved medical examination centers in ${city}, Pakistan. Get your medical appointment token for Saudi Arabia, UAE, Qatar & other GCC countries with Gamca Centre.`}
        />
      </>
    );
  }

  const center = getMedicalCenterBySlug(slug);

  if (!center) {
    notFound();
  }

  const citySlug = slugifyCity(center.city);
  const cleanAddress = getCleanAddress(center);
  const cityInAddress = cleanAddress.toLowerCase().includes(center.city.toLowerCase().slice(0, 5));
  const fullAddress = [cleanAddress, cityInAddress ? "" : center.city, "Pakistan"]
    .filter(Boolean)
    .join(", ");
  const area = getCenterArea(center);
  const province = getCityProvince(center.city);
  const areaCount = getAreaCount(center);
  const { sameArea, others, cityTotal } = getNearbyCenters(center);
  const similar = getSimilarNamedCenters(center);
  const cityGuide = getCityGuide(center.city);
  const listedContacts = [
    center.phone ? "a phone number" : "",
    center.email ? "an email address" : "",
    center.website ? "a website" : "",
  ].filter(Boolean);
  const contactList =
    listedContacts.length > 1
      ? `${listedContacts.slice(0, -1).join(", ")} and ${listedContacts[listedContacts.length - 1]}`
      : listedContacts[0];

  const medicalClinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: center.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: cleanAddress,
      addressLocality: center.city,
      ...(province ? { addressRegion: province } : {}),
      addressCountry: "PK",
    },
    telephone: center.phone,
    ...(center.email ? { email: center.email } : {}),
    ...(center.website ? { url: center.website } : {}),
  };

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
        name: "Medical Centers",
        item: `${siteConfig.url}/medical-centers`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: center.city,
        item: `${siteConfig.url}/medical-centers/${citySlug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: center.name,
        item: `${siteConfig.url}/medical-centers/${center.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalClinicSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="min-h-screen bg-[#FAF9F6] pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Visible Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Link href="/" className="hover:text-amber-700 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <Link href="/medical-centers" className="hover:text-amber-700 transition-colors">
              Medical Centers
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <Link href={`/medical-centers/${citySlug}`} className="hover:text-amber-700 transition-colors">
              {center.city}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-slate-800 font-semibold truncate max-w-[180px] sm:max-w-xs">{center.name}</span>
          </nav>

          {/* Details Hero Header */}
          <div className="bg-[#061224] text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-500/30 mb-8 relative overflow-hidden">
            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/medical-centers/${citySlug}`}
                  className="px-3.5 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/40 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-amber-500/30 transition-colors"
                >
                  📍 {center.city}, Pakistan
                </Link>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {center.name}
              </h1>

              {fullAddress && (
                <p className="text-sm text-slate-300 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{fullAddress}</span>
                </p>
              )}
            </div>
          </div>

          {/* Content Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200 space-y-8">
            
            {/* Contact Details Grid */}
            <div>
              <h2 className="text-lg font-bold text-[#061224] mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-amber-600" />
                Medical Center Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                {center.phone && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Telephone</span>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-amber-600" />
                      <a href={`tel:${center.phone}`} className="font-bold text-[#061224] hover:text-amber-600">
                        {center.phone}
                      </a>
                    </div>
                  </div>
                )}

                {center.email && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Email Address</span>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-amber-600" />
                      <a href={`mailto:${center.email}`} className="font-semibold text-slate-800 hover:text-amber-600 truncate">
                        {center.email}
                      </a>
                    </div>
                  </div>
                )}

                {center.website && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 sm:col-span-2">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Official Reference Portal / Website</span>
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-amber-600" />
                      <a href={center.website} target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-700 underline flex items-center gap-1 truncate">
                        {center.website} <ExternalLink className="w-3 h-3 flex-shrink-0" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* About this centre: built only from the Wafid directory record */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-[#061224] pb-2 border-b border-slate-100 flex items-center gap-2">
                <Info className="w-5 h-5 text-amber-600" />
                About {center.name}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {center.name} is a Wafid (GAMCA) approved medical centre in {center.city}
                {area ? <> ({area})</> : null}
                {province && province !== center.city ? <>, {province}</> : null}. It is one of{" "}
                {cityTotal} approved centres in {center.city}
                {area && areaCount > 1 ? (
                  <>
                    , and one of {areaCount} in the {area} area
                  </>
                ) : null}
                .
              </p>
              {contactList && (
                <p className="text-sm text-slate-700 leading-relaxed">
                  The Wafid directory lists {contactList} for this centre. It does not list opening hours, fees
                  or whether walk-ins are accepted, so call {center.phone ? <strong>{center.phone}</strong> : "the centre"}{" "}
                  before you go to confirm the timing for your appointment.
                </p>
              )}
              <p className="text-sm text-slate-700 leading-relaxed">
                You cannot book {center.name} directly through Wafid. When you book a token for {center.city}, the
                Wafid system picks one of the {cityTotal} centres and prints its name and address on your slip, so
                only come here if your slip names {center.name}.
              </p>
            </div>

            {similar.length > 0 && (
              <div className="p-5 bg-sky-50 border border-sky-200 rounded-2xl text-sm text-slate-700 space-y-2">
                <h2 className="font-bold text-[#061224] text-sm">Similar names, different clinics</h2>
                <p className="leading-relaxed">
                  {center.name} in {center.city} is not the same clinic as:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  {similar.map((c) => (
                    <li key={c.id}>
                      <Link href={`/medical-centers/${c.slug}`} className="text-amber-700 font-semibold hover:underline">
                        {c.name}
                      </Link>{" "}
                      in {c.city}
                      {getCenterArea(c) ? <> ({getCenterArea(c)})</> : null}
                    </li>
                  ))}
                </ul>
                <p className="leading-relaxed">Check the centre name and city on your slip before you travel.</p>
              </div>
            )}

            {/* Nearby centres in the same city */}
            {(sameArea.length > 0 || others.length > 0) && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#061224] pb-2 border-b border-slate-100 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-amber-600" />
                  {sameArea.length > 0 && area
                    ? `Other GAMCA centres in ${area}, ${center.city}`
                    : `Other GAMCA centres in ${center.city}`}
                </h2>
                <ul className="divide-y divide-slate-100 text-sm">
                  {[...sameArea, ...others].map((c) => (
                    <li key={c.id} className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <Link href={`/medical-centers/${c.slug}`} className="font-semibold text-[#061224] hover:text-amber-700">
                        {c.name}
                      </Link>
                      <span className="text-xs text-slate-500">{getCenterArea(c) ?? c.city}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/medical-centers/${citySlug}`} className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline">
                  See all {cityTotal} GAMCA medical centres in {center.city} <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {/* Getting there, city-level note */}
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#061224] pb-2 border-b border-slate-100 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-600" />
                Where GAMCA centres are in {center.city}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{cityGuide.districts}</p>
            </div>

            {/* What happens at the medical */}
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#061224] pb-2 border-b border-slate-100 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-600" />
                What happens at your GAMCA medical
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Every Wafid approved centre, including {center.name}, follows the same GCC health screening. It
                usually includes a physical examination, blood tests, a urine test, a chest X-ray and a vision
                check. The centre sends the result to the Wafid system, and you can check it online with your
                passport number.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                See the{" "}
                <Link href="/blog/gamca-medical-tests-list" className="text-amber-700 font-semibold hover:underline">
                  full GAMCA medical tests list
                </Link>{" "}
                and{" "}
                <Link href="/blog/gamca-medical-report-check" className="text-amber-700 font-semibold hover:underline">
                  how to check your GAMCA medical report
                </Link>
                .
              </p>
            </div>

            {/* Map & Directions Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#061224] flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-amber-600" />
                  Clinic Location &amp; Directions
                </h2>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${center.name}, ${center.addressLine1}, ${center.city}, Pakistan`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1 hover:underline"
                >
                  Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <LazyMapEmbed
                query={`${center.name}, ${center.addressLine1}, ${center.city}, Pakistan`}
                centerName={center.name}
                cityName={center.city}
                address={fullAddress}
              />
              <p className="text-xs text-slate-500 italic">
                {center.name} is located at {fullAddress}. For route planning and navigation, use the interactive map above or open in Google Maps.
              </p>
            </div>

            {/* Essential Candidate Guidance & Contextual Internal Links */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
              <h2 className="text-sm font-bold text-[#061224] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Candidate Preparation for {center.name}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Before visiting {center.name} in {center.city}, please make sure your Wafid appointment token is officially confirmed and printed. Candidates must present valid identity documents and adhere to GCC Health Council pre-departure screening protocols.
              </p>
              
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <Link
                  href="/required-documents"
                  className="p-3 bg-white rounded-xl border border-slate-200/90 hover:border-amber-500/50 text-slate-800 hover:text-amber-800 font-semibold transition-all shadow-sm flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Required Documents Checklist</span>
                </Link>
                <Link
                  href="/medical-process"
                  className="p-3 bg-white rounded-xl border border-slate-200/90 hover:border-amber-500/50 text-slate-800 hover:text-amber-800 font-semibold transition-all shadow-sm flex items-center gap-2"
                >
                  <Info className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Medical Examination Process</span>
                </Link>
                <Link
                  href={`/medical-centers/${citySlug}`}
                  className="p-3 bg-white rounded-xl border border-slate-200/90 hover:border-amber-500/50 text-slate-800 hover:text-amber-800 font-semibold transition-all shadow-sm flex items-center gap-2"
                >
                  <Building2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>All {center.city} Medical Centers</span>
                </Link>
              </div>
            </div>

            {/* Wafid Medical Token Rule Notice */}
            <div className="p-5 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs text-amber-900 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
                <Info className="w-4 h-4 text-amber-700" />
                Appointment Assignment Policy:
              </div>
              <p className="leading-relaxed">
                Medical center information is referenced directly from Wafid official records. Applicants select <strong>{center.city}</strong> as their examination city on the booking form. The Wafid portal assigns candidate medical centers automatically.
              </p>
            </div>

            {/* Action CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
              <a
                href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
                  `Hi Gamca Centre, I need assistance for Wafid medical token booking in ${center.city} (${center.name}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs uppercase tracking-wider font-extrabold flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>

              <Link
                href={`/book-medical-token?city=${encodeURIComponent(center.city)}`}
                className="w-full sm:w-auto gold-btn px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider font-extrabold flex items-center justify-center gap-2 shadow-lg"
              >
                <ShieldCheck className="w-4 h-4" />
                Get Medical Token Now
              </Link>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
