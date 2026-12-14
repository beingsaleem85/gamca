/**
 * Blog articles. Inline links in any text use the form [link text](/path).
 * Facts were checked against the sources listed on each article on 14 Dec 2026.
 * Recheck fees on the official Wafid portal before changing an article.
 */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][]; note?: string };

export interface BlogSource {
  name: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string; // <title> tag
  description: string; // meta description
  h1: string;
  urduSummary: string;
  intro: string;
  published: string; // ISO date
  updated: string; // ISO date
  body: BlogBlock[];
  faqs: { q: string; a: string }[];
  cta: string;
  sources: BlogSource[];
}

const WEGO: BlogSource = { name: "Wego: Wafid (GAMCA) Medical 2026", url: "https://blog.wego.com/gamca-medical/" };
const CHAMBERS: BlogSource = {
  name: "Chambers: Kuwait adopts updated Wafid regulations",
  url: "https://chambers.com/articles/kuwait-adopts-the-updated-wafid-programme-regulations",
};
const KPMG: BlogSource = {
  name: "KPMG flash alert 2026-131",
  url: "https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-131.html",
};
const GHC: BlogSource = { name: "Gulf Health Council: Expatriates", url: "https://www.ghc.sa/en/expatriates" };

export const blogPosts: BlogPost[] = [
  {
    slug: "gamca-medical-report-check",
    title: "GAMCA Medical Report Check Online 2026 (Wafid Status)",
    description:
      "Check your GAMCA (Wafid) medical report online with your passport number in 2 minutes. Step-by-step guide for Pakistani passport holders, with fixes for \"no record found\".",
    h1: "How to Check Your GAMCA Medical Report Online (2026)",
    urduSummary:
      "گیمکا میڈیکل رپورٹ اب وافد کی ویب سائٹ پر چیک ہوتی ہے۔ اپنا پاسپورٹ نمبر اور قومیت (پاکستان) ڈالیں، کیپچا حل کریں اور رزلٹ دیکھیں۔ رزلٹ عام طور پر ٹیسٹ کے چند دن بعد آتا ہے۔",
    intro:
      "After your GAMCA medical, the result is not handed to you on paper first. It is uploaded to the Wafid system of the Gulf Health Council, and you check it online with your passport number. Here is how to do it, how long it takes, and what to do if nothing shows up.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "What you need" },
      {
        type: "ul",
        items: [
          "Your passport number, exactly as printed",
          "Your nationality (Pakistan)",
          "A phone or computer with internet",
        ],
      },
      { type: "h2", text: "Steps to check your result" },
      {
        type: "ol",
        items: [
          "Open the official Wafid website and go to the Medical Status Search page.",
          "Enter your passport number with no spaces.",
          "Select Pakistan as nationality.",
          "Solve the captcha and press Search.",
          "Your record shows the medical centre, the date, and your status: Fit or Unfit.",
        ],
      },
      { type: "p", text: "You can also ask the medical centre for a printed copy once the result is final." },
      { type: "h2", text: "How long does the result take?" },
      {
        type: "p",
        text: "Wego's 2026 guide says results usually appear within 2 to 6 days of the test. Kuwait's 2026 Wafid rules require approved centres to issue the fitness certificate within 3 days of the examination. If more than a week has passed, call the centre with your slip number.",
      },
      { type: "h2", text: "\"No record found\": what it means" },
      {
        type: "ul",
        items: [
          "Too soon: the centre has not uploaded the result yet. Try again the next day.",
          "Typing error: one wrong letter or digit in the passport number. Copy it from the passport, not from memory.",
          "Wrong nationality selected: check the dropdown.",
          "Details mismatch: if the name or passport number on your slip was wrong, the record may not match. Contact the centre.",
        ],
      },
      { type: "h2", text: "What to do with a Fit result" },
      {
        type: "p",
        text: "A Fit result goes to your employer or agent for the visa process. The fitness certificate is valid for 2 months from the date of issue (Wego 2026; Kuwait's 2026 rules say the same), so pass it on quickly. See [GAMCA medical validity](/blog/gamca-medical-validity).",
      },
      { type: "h2", text: "If the result says Unfit" },
      {
        type: "p",
        text: "Read our guide [Unfit in GAMCA Medical? Reasons and What to Do Next](/blog/unfit-in-gamca-medical).",
      },
    ],
    faqs: [
      { q: "Can I check my GAMCA report by name?", a: "No. The search uses your passport number and nationality." },
      {
        q: "Is the old GAMCA website still working?",
        a: "No. Wego reports the old GAMCA site is discontinued; results are on Wafid.",
      },      {
        q: "Does Gamca Centre check results for me?",
        a: "No. We book the token only. The medical centre sends your result to you by courier, and you can check your status on Wafid as shown above.",
      },
    ],
    cta: "Need a token first? [Book your GAMCA medical token](/book-medical-token).",
    sources: [WEGO, CHAMBERS],
  },
  {
    slug: "gamca-medical-fee-pakistan",
    title: "GAMCA Medical Fee in Pakistan 2026: Token and Test Fee",
    description:
      "How much the GAMCA (Wafid) medical costs in Pakistan in 2026: the registration fee, the medical centre fee, how to pay, and what a booking service adds.",
    h1: "GAMCA Medical Fee in Pakistan (2026 Update)",
    urduSummary:
      "گیمکا میڈیکل کی دو فیسیں ہوتی ہیں: ایک وافد رجسٹریشن (ٹوکن) فیس جو آن لائن دی جاتی ہے، اور دوسری میڈیکل سینٹر کی فیس جو ٹیسٹ کے دن سینٹر پر ادا کی جاتی ہے۔ تازہ ریٹ بکنگ سے پہلے ضرور چیک کریں۔",
    intro:
      "The GAMCA medical has two separate costs. Many people only hear about one and get a surprise at the centre. This page explains both, as of December 2026.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "The two fees" },
      {
        type: "table",
        headers: ["Fee", "Paid to", "How", "Approximate amount", "Source"],
        rows: [
          [
            "Wafid registration (token / slip)",
            "Wafid portal",
            "Online, by card",
            "USD 10, about PKR 4,000 to 4,500 depending on the exchange rate and card charges",
            "Wego, April 2026",
          ],
          [
            "Medical examination",
            "The approved medical centre",
            "At the centre, on the test day",
            "About PKR 22,000 to 25,000",
            "Wego, April 2026 (estimate)",
          ],
          [
            "Booking assistance (optional)",
            "A service such as Gamca Centre",
            "JazzCash or Raast",
            "Rs 4,500 at Gamca Centre",
            "Our price",
          ],
        ],
        note: "Last checked: 14 December 2026. The centre fee is set by each centre and can change; ask your centre before you go.",
      },
      { type: "h2", text: "Why the token fee looks different on different websites" },
      {
        type: "p",
        text: "The Wafid registration is charged in US dollars, so the rupee amount moves with the exchange rate and your bank's card charges. Older articles from 2024 quote lower figures for the same reason.",
      },
      { type: "h2", text: "Paying for the token yourself vs using a service" },
      {
        type: "p",
        text: "You can book and pay on the Wafid portal yourself if you have an international debit or credit card and are comfortable entering passport details correctly. Many candidates use a booking service because they have no card that works for international payments, or want someone to check the details so the slip is right the first time.",
      },
      { type: "h2", text: "What is not included" },
      {
        type: "ul",
        items: [
          "Travel to the centre",
          "Extra tests if the doctor asks for a repeat",
          "Vaccinations some countries require (Kuwait's 2026 rules require vaccination records to be uploaded to Wafid)",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the GAMCA fee the same in Lahore and Karachi?",
        a: "The Wafid registration is the same everywhere. The centre fee is set by each centre and can differ.",
      },
      {
        q: "Can I pay the medical centre fee online?",
        a: "Usually you pay at the centre on the day of the test. Confirm with your centre.",
      },
      {
        q: "Is the fee refundable if I am Unfit?",
        a: "The medical centre's fee pays for the test itself, so ask the centre about its own policy. Gamca Centre's Rs 4,500 token booking fee is non-refundable.",
      },
    ],
    cta: "[Book your GAMCA medical token](/book-medical-token) and we send the slip on WhatsApp.",
    sources: [WEGO, CHAMBERS],
  },
  {
    slug: "gamca-is-now-wafid",
    title: "GAMCA Is Now Wafid: What Changed for Pakistani Workers",
    description:
      "GAMCA medical is now called Wafid. What the new name means, who runs it, which countries need it, and what stays the same for Pakistani candidates.",
    h1: "GAMCA Is Now Wafid: What It Means for You",
    urduSummary:
      "گیمکا کا نیا نام وافد ہے۔ یہ پروگرام خلیجی ہیلتھ کونسل چلاتی ہے۔ میڈیکل ٹیسٹ، منظور شدہ سینٹر اور فٹ یا ان فٹ رزلٹ کا طریقہ وہی ہے، صرف ویب سائٹ اور نام بدلا ہے۔",
    intro:
      "If you are going to the Gulf for work, everyone still says \"GAMCA medical\". Officially, the programme is now called Wafid. Here is what changed and what did not.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "Who runs it" },
      {
        type: "p",
        text: "The Wafid programme is run by the Gulf Health Council. The council's website says GCC health ministers decided to set up the programme in 1995, and it has since grown to 29 countries and 574 accredited health centres.",
      },
      { type: "h2", text: "What changed" },
      {
        type: "ul",
        items: [
          "Name: GAMCA (the old association of approved medical centres) is now Wafid.",
          "Website: the old GAMCA website is discontinued, according to Wego's 2026 guide. Booking and result checks are on the Wafid portal.",
          "Payment: the registration fee is paid online on the Wafid portal by card.",
        ],
      },
      { type: "h2", text: "What stayed the same" },
      {
        type: "ul",
        items: [
          "You still need the medical before a work or residence visa for Saudi Arabia, UAE, Qatar, Kuwait, Bahrain or Oman.",
          "The test is still done only at approved centres. In Pakistan these are in Lahore, Karachi, Islamabad, Rawalpindi, Peshawar, Multan, Faisalabad, Gujranwala, Sialkot, Bahawalpur and Chakdara. [See all centres](/medical-centers).",
          "The result is still Fit or Unfit, checked online with your passport number. See [GAMCA medical report check](/blog/gamca-medical-report-check).",
        ],
      },
      { type: "h2", text: "New in 2026: Kuwait's updated rules" },
      {
        type: "p",
        text: "Kuwait adopted updated Wafid regulations in May 2026 (Ministerial Decision No. 139 of 2026). Among other points, centres must issue fitness certificates within 3 days of the examination, and vaccination records must be uploaded to Wafid. KPMG reports that Kuwait may also re-test workers after arrival.",
      },
    ],
    faqs: [
      {
        q: "Is a GAMCA slip and a Wafid slip the same thing?",
        a: "Yes. People use both names for the appointment slip issued by Wafid.",
      },
      {
        q: "Do I need a new medical if I did GAMCA before?",
        a: "The fitness certificate is valid for 2 months, so a new visa application usually needs a new medical.",
      },
      {
        q: "Can my agent still book it?",
        a: "Yes, an agent or booking service can book it for you using your passport details. Make sure they give you the official Wafid slip.",
      },
    ],
    cta: "[Book your Wafid (GAMCA) medical token](/book-medical-token).",
    sources: [GHC, WEGO, CHAMBERS, KPMG],
  },
  {
    slug: "how-to-get-gamca-medical-token",
    title: "How to Get a GAMCA Medical Token in Pakistan (2026)",
    description:
      "Step-by-step: book your GAMCA (Wafid) medical token in Pakistan, pay the fee, get the slip and prepare for the test day. Book yourself or with help.",
    h1: "How to Get a GAMCA Medical Token in Pakistan, Step by Step",
    urduSummary:
      "گیمکا ٹوکن (وافد سلپ) کے لیے پاسپورٹ، ویزا ملک اور شہر کی تفصیل چاہیے۔ آپ خود وافد کی ویب سائٹ پر کارڈ سے بک کر سکتے ہیں یا ہم سے بکنگ کروا سکتے ہیں۔ سلپ پرنٹ کر کے مقررہ سینٹر جائیں۔",
    intro:
      "The GAMCA medical token (also called the Wafid slip) is your appointment for the medical test. Without it, an approved centre will not test you. Here is the full process.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "Before you start" },
      {
        type: "ul",
        items: [
          "Your passport must be valid. The details you enter must match it exactly.",
          "Know which country your visa is for.",
          "Choose the city where you will take the test.",
          "For self-booking, you need a card that works for online international payments.",
        ],
      },
      { type: "h2", text: "Option 1: Book yourself on Wafid" },
      {
        type: "ol",
        items: [
          "Open the official Wafid portal and choose Book a medical examination appointment.",
          "Select the destination country and your city in Pakistan.",
          "Enter your personal and passport details.",
          "Pay the registration fee (USD 10, per Wego's 2026 guide) by card.",
          "Download the slip. It shows your assigned centre.",
        ],
      },
      { type: "h2", text: "Option 2: Book with Gamca Centre" },
      {
        type: "ol",
        items: [
          "Fill in [our form](/book-medical-token) with your passport and visa details.",
          "Pay Rs 4,500 by JazzCash or Raast and upload the screenshot.",
          "We book the token and send the slip to your WhatsApp.",
        ],
      },
      { type: "h2", text: "Can I choose the medical centre?" },
      {
        type: "p",
        text: "You choose the city. The centre inside that city is assigned by the system, and the slip shows which one. See the [approved centres by city](/medical-centers).",
      },
      { type: "h2", text: "On the test day" },
      {
        type: "ul",
        items: [
          "Take the printed slip, original passport, CNIC and photos. See [required documents](/required-documents).",
          "Expect a physical check, blood and urine tests and a chest X-ray. Wego's guide lists the full set, including HIV, hepatitis B and C, and a short mental status check; it varies a little by country.",
          "Pay the centre's examination fee there. See [GAMCA medical fee in Pakistan](/blog/gamca-medical-fee-pakistan).",
        ],
      },
      { type: "h2", text: "After the test" },
      {
        type: "p",
        text: "Check your result online after a few days: see [GAMCA medical report check](/blog/gamca-medical-report-check).",
      },
    ],
    faqs: [
      {
        q: "How long is the slip valid?",
        a: "Wego's 2026 guide says 30 days from the booking date. See our GAMCA medical validity guide.",
      },
      { q: "Can someone else book for me?", a: "Yes, using your passport details. The slip is in your name." },
      {
        q: "I made a spelling mistake on the slip. What now?",
        a: "Contact whoever booked it before the test day. A slip that does not match the passport can be refused.",
      },
    ],
    cta: "[Book your GAMCA medical token](/book-medical-token) and get the slip on WhatsApp.",
    sources: [WEGO],
  },
  {
    slug: "unfit-in-gamca-medical",
    title: "Unfit in GAMCA Medical? Reasons and What to Do Next",
    description:
      "Got an Unfit result in your GAMCA (Wafid) medical? Common reasons, what a re-examination means, and the steps to take with your centre and employer.",
    h1: "Unfit in GAMCA Medical: What It Means and What to Do",
    urduSummary:
      "اگر گیمکا میڈیکل میں ان فٹ آ جائیں تو پہلے سینٹر سے وجہ پوچھیں اور رپورٹ کی کاپی لیں۔ کچھ وجوہات عارضی ہوتی ہیں جن میں علاج کے بعد دوبارہ ٹیسٹ ممکن ہے۔ کسی ایجنٹ کو \"رزلٹ بدلوانے\" کے پیسے نہ دیں۔",
    intro:
      "An Unfit result is stressful, especially after you have paid for the visa process. It does not always mean the end. This guide explains what Unfit means and the sensible next steps.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "What \"Unfit\" means" },
      {
        type: "p",
        text: "Unfit means the approved centre found a condition that, under the destination country's Wafid standards, does not allow a work or residence visa at this time. The decision is recorded in the Wafid system against your passport.",
      },
      { type: "h2", text: "Common reasons" },
      {
        type: "p",
        text: "Wego's 2026 guide, citing the Wafid FAQ, lists conditions that lead to an Unfit result, including:",
      },
      {
        type: "ul",
        items: [
          "HIV",
          "Hepatitis B or C",
          "Active or past tuberculosis (seen on the chest X-ray)",
          "Uncontrolled diabetes or high blood pressure",
          "Severe anaemia (haemoglobin below 7 g/dL)",
        ],
      },
      {
        type: "p",
        text: "Standards differ slightly by country, and the centre's doctor is the one who can tell you the exact reason in your case.",
      },
      { type: "h2", text: "What to do next" },
      {
        type: "ol",
        items: [
          "Ask the centre for the reason and a copy of your report. You are entitled to know which test failed.",
          "See your own doctor with that report. Some reasons, such as uncontrolled blood pressure or sugar, may be treatable.",
          "Ask about re-examination. Wego reports that Wafid has a complaints and re-examination mechanism, and that there is no single waiting period for all cases. The centre can tell you what applies to you.",
          "Tell your employer or agent honestly. They may hold the visa or advise on timing.",
        ],
      },
      { type: "h2", text: "Beware of \"result change\" offers" },
      {
        type: "p",
        text: "Anyone who offers to turn an Unfit into a Fit for money is offering fraud. It can get your passport blacklisted and cost you the job. Do not pay.",
      },
    ],
    faqs: [
      {
        q: "Can I take the GAMCA medical again at another centre straight away?",
        a: "The result is linked to your passport in Wafid, so a quick retest elsewhere does not erase it. Follow the centre's re-examination advice.",
      },
      { q: "Will I get my fee back?", a: "Fees pay for the test itself. Ask the centre about its policy." },
      {
        q: "Does Unfit for one country mean Unfit for all?",
        a: "Standards differ slightly by destination. Ask the centre whether your result applies to other GCC countries.",
      },
    ],
    cta: "Questions about your next booking? [Chat with us or book a new token](/book-medical-token).",
    sources: [WEGO],
  },
  {
    slug: "gamca-medical-validity",
    title: "GAMCA Medical Validity 2026: Slip and Report Validity",
    description:
      "How long is a GAMCA (Wafid) slip and medical report valid? 30 days for the slip and 2 months for the fitness certificate, with sources and tips.",
    h1: "How Long Is a GAMCA Medical Valid?",
    urduSummary:
      "وافد سلپ (ٹوکن) بکنگ کی تاریخ سے 30 دن کے لیے ہوتی ہے، اور فٹنس سرٹیفکیٹ جاری ہونے کی تاریخ سے 2 ماہ کے لیے۔ اس دوران ویزا کا عمل مکمل کریں۔",
    intro:
      "Two different things have a validity date in the GAMCA process, and mixing them up causes most of the confusion online.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      {
        type: "table",
        headers: ["Item", "Valid for", "Counted from", "Source"],
        rows: [
          ["Wafid slip (token)", "30 days", "The booking date", "Wego, April 2026"],
          [
            "Medical fitness certificate (Fit result)",
            "2 months",
            "The date of issue",
            "Wego, April 2026; Kuwait Ministerial Decision 139 of 2026 (Article 45)",
          ],
        ],
        note: "Last checked: 14 December 2026.",
      },
      { type: "h2", text: "What this means in practice" },
      {
        type: "ul",
        items: [
          "Take the test within 30 days of booking. If the slip expires, you need a new booking.",
          "Finish the visa within 2 months of the Fit result. Send the result to your employer or agent as soon as it shows on Wafid.",
          "A new visa usually means a new medical once the 2 months have passed.",
        ],
      },
      { type: "h2", text: "Why other websites say 21 days or other numbers" },
      {
        type: "p",
        text: "Older articles and blogs quote different periods, and some mix up the slip and the certificate. Rules can also differ by destination country. If your employer gives a different deadline, follow theirs.",
      },
    ],
    faqs: [
      {
        q: "Can I extend my GAMCA medical?",
        a: "No extension is described in the sources above. Plan your visa steps inside the 2 months.",
      },
      {
        q: "My slip expired before the test. Is my money lost?",
        a: "The registration covered that booking. You will need to book again.",
      },
      {
        q: "Does the validity change for Kuwait?",
        a: "Kuwait's 2026 rules also set 2 months for the certificate, and Kuwait may re-test after arrival, according to KPMG.",
      },
    ],
    cta: "[Book your GAMCA medical token](/book-medical-token).",
    sources: [WEGO, CHAMBERS, KPMG],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
