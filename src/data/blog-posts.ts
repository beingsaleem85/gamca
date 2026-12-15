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

const WEGO_PK: BlogSource = { name: "Wego: GAMCA Pakistan guide (2024)", url: "https://blog.wego.com/gamca-pakistan/" };
const WEGO_SAUDI: BlogSource = { name: "Wego: Medical test for Saudi visa (2024)", url: "https://blog.wego.com/medical-test-for-saudi-visa/" };
const FRAGOMEN_PV: BlogSource = {
  name: "Fragomen: Saudi professional verification for Pakistani applicants (2022)",
  url: "https://www.fragomen.com/insights/saudi-arabiapakistan-professional-verification-scheme-now-applies-to-select-pakistani-visa-applicants.html",
};
const UAE_GOV: BlogSource = {
  name: "UAE government portal: Health conditions for UAE residence visa",
  url: "https://u.ae/information-and-services/health-and-fitness/health-conditions-for-uae-residence-visa",
};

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
  {
    slug: "gamca-medical-for-saudi-arabia",
    title: "GAMCA Medical for Saudi Arabia from Pakistan (2026 Guide)",
    description:
      "GAMCA (Wafid) medical for a Saudi work visa from Pakistan: when you need it, documents, tests, fees, validity and the common mistakes that delay the visa.",
    h1: "GAMCA Medical for Saudi Arabia from Pakistan: Full Guide",
    urduSummary:
      "سعودی عرب کے ورک ویزا کے لیے پاکستان سے گیمکا (وافد) میڈیکل لازمی ہے۔ پہلے وافد ٹوکن بک کریں، پھر منظور شدہ سینٹر پر ٹیسٹ دیں۔ فٹ رزلٹ 2 ماہ کے لیے کار آمد ہوتا ہے، اس لیے اسے فوراً اپنے ایجنٹ یا کمپنی کو دیں۔",
    intro:
      "Saudi Arabia is the biggest destination for Pakistani workers, and almost every Saudi work visa needs a GAMCA (now Wafid) medical first. This guide puts the Saudi-specific points in one place.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "Do I need the GAMCA medical for a Saudi work visa?" },
      {
        type: "p",
        text: "Yes. Wego's guides say expatriates must pass a medical examination before a Saudi work visa is issued, and Pakistan is one of the countries where this is done through the Wafid (GAMCA) programme. The medical comes before the visa, not after.",
      },
      { type: "h2", text: "The steps in order" },
      {
        type: "ol",
        items: [
          "Your Saudi employer or agent gives you the visa details.",
          "Book the Wafid (GAMCA) token for Saudi Arabia in the Pakistani city you prefer. See [how to get a GAMCA medical token](/blog/how-to-get-gamca-medical-token).",
          "Take the medical at the centre named on your slip.",
          "Check your result online with your passport number. See [GAMCA medical report check](/blog/gamca-medical-report-check).",
          "Give the Fit result to your employer or agent so the visa process can continue.",
        ],
      },
      { type: "h2", text: "Documents to take on the test day" },
      {
        type: "ul",
        items: [
          "Printed Wafid slip",
          "Original passport and a copy",
          "CNIC",
          "Passport-size photos (Wego lists four; ask your centre)",
          "Agency letter: Wego's Pakistan guide says centres ask for it for Saudi work visas",
          "Vaccination records if your employer or the centre asks for them",
        ],
      },
      {
        type: "p",
        text: "Our [required documents](/required-documents) page has the full checklist.",
      },
      { type: "h2", text: "Which tests are done?" },
      {
        type: "p",
        text: "The Saudi medical is the standard GCC expatriate exam: a physical check, blood tests (including HIV, hepatitis B and C), urine and stool tests, and a chest X-ray. See the full list in [which tests are done in GAMCA medical](/blog/gamca-medical-tests-list).",
      },
      { type: "h2", text: "Fees and validity" },
      {
        type: "table",
        headers: ["Item", "Detail", "Source"],
        rows: [
          ["Wafid registration (token)", "USD 10, paid online", "Wego, April 2026"],
          ["Medical centre fee", "About PKR 22,000 to 25,000, paid at the centre", "Wego, April 2026 (estimate)"],
          ["Slip validity", "30 days from booking", "Wego, April 2026"],
          ["Fit certificate validity", "2 months from issue", "Wego, April 2026"],
        ],
        note: "Last checked: 15 December 2026. An older Wego page from 2024 says 3 months for Saudi Arabia; the 2026 guide says 2 months, so plan for 2.",
      },
      { type: "h2", text: "Mistakes that delay Saudi visas" },
      {
        type: "ul",
        items: [
          "Choosing the wrong destination country when booking. A slip for UAE or Qatar does not work for a Saudi visa.",
          "A spelling difference between the slip and the passport. Ask the centre for a correction before the test.",
          "Waiting too long after a Fit result. The certificate expires after 2 months.",
          "Going without the agency letter, if your centre asks for one.",
        ],
      },
      { type: "h2", text: "A separate skills test for some trades" },
      {
        type: "p",
        text: "This is not part of the medical. Fragomen reported in 2022 that Saudi Arabia's professional verification scheme applies to some Pakistani applicants in trades such as electrician, mason and automobile technician. Ask your agent whether it applies to your job.",
      },
    ],
    faqs: [
      {
        q: "Can I do the Saudi medical in any city?",
        a: "You choose the city when you book. The centre inside that city is assigned by the Wafid system.",
      },
      {
        q: "Is the Saudi medical different from the UAE or Qatar medical?",
        a: "The tests are largely the same GCC exam, but the slip is booked for one destination country. Book for Saudi Arabia.",
      },
      {
        q: "How long does the result take?",
        a: "Wego's 2026 guide says results usually appear within 2 to 6 days.",
      },
      {
        q: "Does Gamca Centre book Saudi slips?",
        a: "Yes. We book Wafid tokens for Saudi Arabia, UAE, Qatar, Kuwait, Oman and Bahrain, and send the slip on WhatsApp.",
      },
    ],
    cta: "[Book your Saudi GAMCA medical token](/book-medical-token) and get the slip on WhatsApp.",
    sources: [WEGO, WEGO_PK, WEGO_SAUDI, FRAGOMEN_PV],
  },
  {
    slug: "gamca-medical-for-uae",
    title: "GAMCA Medical for Dubai and UAE Work Visa from Pakistan",
    description:
      "Do you need a GAMCA (Wafid) medical for a Dubai or UAE work visa from Pakistan? What is done in Pakistan, what is done again in the UAE, and how to prepare.",
    h1: "GAMCA Medical for Dubai and UAE Work Visa from Pakistan",
    urduSummary:
      "یو اے ای (دبئی، ابوظہبی وغیرہ) کے ورک ویزا کے لیے وافد (گیمکا) میڈیکل پاکستان میں ہوتا ہے۔ یو اے ای پہنچنے کے بعد ریذیڈنس ویزا کے لیے وہاں ایک اور میڈیکل فٹنس ٹیسٹ ہوتا ہے۔ دونوں کی تیاری ایک جیسی ہے۔",
    intro:
      "Workers going to Dubai often ask whether the GAMCA medical is needed at all, because they hear about a medical test inside the UAE too. The short answer: these are two different checks, and you may meet both.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "Check 1: the Wafid (GAMCA) medical in Pakistan" },
      {
        type: "p",
        text: "Wego's 2026 guide lists the UAE among the GCC countries whose work and residence visas go through the Wafid programme. You book a slip for the UAE, take the test at an approved centre in Pakistan, and get a Fit or Unfit result linked to your passport.",
      },
      {
        type: "p",
        text: "Your employer or agent tells you whether your visa type needs it. If they ask for a GAMCA or Wafid slip, book it for the UAE, not for another country.",
      },
      { type: "h2", text: "Check 2: the medical fitness test inside the UAE" },
      {
        type: "p",
        text: "After you arrive, the UAE runs its own medical fitness test for the residence visa. The UAE government portal says foreign residents must be free of communicable diseases such as HIV and tuberculosis. Some job categories are also tested for syphilis and hepatitis B, and Abu Dhabi uses a chest X-ray to screen for TB.",
      },
      { type: "h2", text: "Why you need both" },
      {
        type: "ul",
        items: [
          "The Wafid medical is a screening before you travel, so an Unfit result stops the process early, before you spend on tickets.",
          "The UAE test is part of getting your residence visa and Emirates ID after arrival.",
          "A Fit result in Pakistan does not replace the UAE test, so keep your health steady between the two.",
        ],
      },
      { type: "h2", text: "How to prepare" },
      {
        type: "ul",
        items: [
          "Book the slip for the UAE and take the test within 30 days of booking.",
          "Take the documents on our [required documents](/required-documents) list.",
          "If you have diabetes or high blood pressure, keep it under control and take your medicines as usual. Uncontrolled sugar or pressure is one of the reasons listed for an Unfit result.",
          "Send the Fit result to your employer quickly. It is valid for 2 months.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the medical for Dubai different from Abu Dhabi?",
        a: "The Wafid slip is booked for the UAE as a country. The test inside the UAE is run by each emirate's health authority, and details such as the TB X-ray differ.",
      },
      {
        q: "I am going on a visit visa. Do I need GAMCA?",
        a: "Wafid is for work and residence visas. Ask your agent if you are changing from a visit visa to a work visa.",
      },
      {
        q: "Can I use a Saudi GAMCA result for the UAE?",
        a: "No. The slip and result are for the destination country you booked.",
      },
    ],
    cta: "[Book your UAE GAMCA medical token](/book-medical-token).",
    sources: [WEGO, UAE_GOV],
  },
  {
    slug: "gamca-medical-tests-list",
    title: "GAMCA Medical Tests List 2026: Which Tests Are Done?",
    description:
      "Full list of tests in the GAMCA (Wafid) medical: physical exam, blood tests for HIV, hepatitis B and C, syphilis and malaria, chest X-ray, urine and stool.",
    h1: "Which Tests Are Done in the GAMCA Medical? Full List",
    urduSummary:
      "گیمکا میڈیکل میں جسمانی معائنہ، خون کے ٹیسٹ (ایچ آئی وی، ہیپاٹائٹس بی اور سی، سفلس، ملیریا، شوگر، خون کا گروپ)، سینے کا ایکسرے، پیشاب اور پاخانے کا ٹیسٹ اور مختصر ذہنی معائنہ ہوتا ہے۔ ٹیسٹ سے پہلے 8 سے 10 گھنٹے خالی پیٹ رہنا بہتر ہے۔",
    intro:
      "Knowing what happens at the centre takes away a lot of the worry. Here is the full set of tests in the GCC expatriate medical, as listed in Wego's 2026 Wafid guide.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      {
        type: "table",
        headers: ["Part", "What is checked"],
        rows: [
          ["Physical exam", "Height, weight, blood pressure, general check by a doctor"],
          ["Blood tests", "HIV, hepatitis B (surface antigen), hepatitis C (antibody), syphilis (VDRL or RPR), malaria and microfilaria, blood sugar, complete blood count, blood group"],
          ["Chest X-ray", "Tuberculosis, active or past"],
          ["Urine test", "Kidney function and other markers"],
          ["Stool test", "Parasites"],
          ["Mental status", "A short evaluation by the doctor"],
        ],
        note: "Source: Wego, Wafid (GAMCA) Medical 2026, April 2026. Last checked: 15 December 2026. Destination countries can add tests.",
      },
      { type: "h2", text: "Before the test" },
      {
        type: "ul",
        items: [
          "Wego recommends fasting for 8 to 10 hours before the blood tests. Wafid does not publish one rule for everyone, so follow your centre's instructions.",
          "Keep taking any medicine your doctor has prescribed, and tell the centre's doctor about it.",
          "Take the [required documents](/required-documents) and your printed slip.",
        ],
      },
      { type: "h2", text: "Results that lead to Unfit" },
      {
        type: "p",
        text: "Wego's guide lists conditions such as HIV, hepatitis B or C, malaria, active or past TB on the X-ray, uncontrolled diabetes or blood pressure, and severe anaemia. Read [Unfit in GAMCA medical](/blog/unfit-in-gamca-medical) for what to do if that happens.",
      },
      { type: "h2", text: "Women and children" },
      {
        type: "p",
        text: "Older Wego guidance says pregnant women need extra paperwork, and children under 12 have a lighter check without lab tests. Ask your centre what applies before you go.",
      },
    ],
    faqs: [
      { q: "How long does the medical take?", a: "Usually a few hours at the centre, depending on how busy it is." },
      {
        q: "Is the same test done for every Gulf country?",
        a: "The core GCC exam is the same. Some countries add tests or vaccination checks.",
      },
      {
        q: "When do I get the result?",
        a: "Wego's 2026 guide says 2 to 6 days in most cases. Check it with your passport number on Wafid.",
      },
      {
        q: "Can I eat before the GAMCA medical?",
        a: "Fasting for 8 to 10 hours is recommended for the blood tests. Water is usually fine; ask your centre.",
      },
    ],
    cta: "Ready for the test? [Book your GAMCA medical token](/book-medical-token).",
    sources: [WEGO, WEGO_SAUDI],
  },
  {
    slug: "gamca-medical-photo-size",
    title: "GAMCA Medical Photo Size and Background: What to Bring",
    description:
      "Photos for the GAMCA (Wafid) medical in Pakistan: how many to bring, size, background colour, and how to avoid being sent back from the centre.",
    h1: "GAMCA Medical Photo Size and Background Rules",
    urduSummary:
      "گیمکا میڈیکل کے لیے پاسپورٹ سائز تصاویر ساتھ لے جائیں۔ ویگو کی پاکستان گائیڈ چار تصاویر نیلے بیک گراؤنڈ کے ساتھ بتاتی ہے، لیکن ہر سینٹر کی شرط مختلف ہو سکتی ہے، اس لیے پہلے سینٹر سے پوچھ لیں۔",
    intro:
      "Small things like photos can send you back from the centre and cost you a day. Here is what the guides say, and how to be safe.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "How many photos?" },
      {
        type: "p",
        text: "Wego's Pakistan guide says to bring four passport-size photos. Its 2026 Wafid guide says to bring passport-size photos and check your centre's own requirements. Four is the safe number.",
      },
      { type: "h2", text: "Size and background" },
      {
        type: "table",
        headers: ["Point", "What to do"],
        rows: [
          ["Size", "Standard Pakistani passport size, the same as for your passport application"],
          ["Background", "Wego's Pakistan guide says blue. Some centres accept white, so ask yours."],
          ["Look", "Recent photo, face clearly visible, no dark glasses"],
          ["Print", "Clear print on photo paper, not a photocopy"],
        ],
        note: "Last checked: 15 December 2026. Centres set their own rules; call the centre on your slip if unsure.",
      },
      { type: "h2", text: "Tips" },
      {
        type: "ul",
        items: [
          "Get the photos made a day before, not on the morning of the test.",
          "Keep two extra photos in your bag for the visa process later.",
          "Find your centre's phone number on our [medical centres page](/medical-centers) and ask about photos when you confirm the test day.",
        ],
      },
      { type: "h2", text: "The rest of the documents" },
      {
        type: "p",
        text: "Photos are only one item. See the full [required documents](/required-documents) list, including the printed slip, passport and CNIC.",
      },
    ],
    faqs: [
      { q: "Can I use a mobile phone photo?", a: "Take printed photos. Centres attach them to your file." },
      {
        q: "Do I need photos to book the token?",
        a: "When we book for you, you send passport details on our form. The centre asks for printed photos on the test day.",
      },
      { q: "Is a white background accepted?", a: "Some centres accept it. Ask the centre named on your slip." },
    ],
    cta: "[Book your GAMCA medical token](/book-medical-token) and we send the slip on WhatsApp.",
    sources: [WEGO, WEGO_PK],
  },
  {
    slug: "gamca-medical-centers-lahore",
    title: "GAMCA Medical Centres in Lahore 2026: List and Tips",
    description:
      "All 21 Wafid (GAMCA) approved medical centres in Lahore, by area, with tips for the test day: when to go, what to bring and how the centre is assigned.",
    h1: "GAMCA Medical Centres in Lahore: List and Test-Day Tips",
    urduSummary:
      "لاہور میں وافد کے 21 منظور شدہ میڈیکل سینٹر ہیں، زیادہ تر جوہر ٹاؤن، علامہ اقبال ٹاؤن، گارڈن ٹاؤن اور ماڈل ٹاؤن میں۔ سینٹر وافد سسٹم خود دیتا ہے۔ صبح جلدی جائیں اور جانے سے پہلے سینٹر کو فون کر کے وقت پوچھ لیں۔",
    intro:
      "Lahore has more GAMCA centres than most Pakistani cities, and most of them sit close together in a few areas. Here is the list from the official Wafid directory, grouped by area, with practical tips.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "Can I choose my centre?" },
      {
        type: "p",
        text: "No. You choose Lahore as your city when you book, and the Wafid system assigns the centre. Your slip shows which one. See [how to get a GAMCA medical token](/blog/how-to-get-gamca-medical-token).",
      },
      { type: "h2", text: "Approved centres by area" },
      {
        type: "table",
        headers: ["Area", "Centres"],
        rows: [
          [
            "Johar Town",
            "AL Safa Medical Center, Bestway Medical Clinic, Everest Diagnostic Center, Hum Medical & Diagnostic Center, IMC Diagnostic Center, Infinity Diagnostic Center, Iqra Medical Complex, National Diagnostic Centre, Opal Diagnostic Centre, Ridan Diagnostic Centre, Taj Medical Travellers Clinic",
          ],
          ["Allama Iqbal Town", "Advanced Medical Diagnostic Center, Asslaam Diagnostic Centre"],
          ["Garden Town", "Paramount Medical Clinic, Quest Medical Centre"],
          ["Model Town and Faisal Town", "North Star Medical Diagnostics, Fatima Diagnostic Center"],
          ["Muslim Town", "Canal View Diagnostic Center, Wafi Medical Clinic"],
          ["Quaid-e-Azam Town (College Road)", "Atlantic Medical Center"],
          ["Valencia Town", "Medcare Diagnostics"],
        ],
        note: "Source: Wafid official directory, as listed on our site. Last checked: 15 December 2026. Addresses and phone numbers are on the [Lahore centres page](/medical-centers/lahore).",
      },
      { type: "h2", text: "Timings: call before you go" },
      {
        type: "p",
        text: "Centres set their own hours and the Wafid directory does not publish them. Call the centre on your slip the day before to confirm its timing and whether you should come fasting. Most of the work, including blood samples, happens in the morning, so going early usually means a shorter wait.",
      },
      { type: "h2", text: "Test-day tips for Lahore" },
      {
        type: "ul",
        items: [
          "Johar Town has the most centres. If yours is there, allow extra time for traffic on the Main Boulevard and Canal Road.",
          "Fast for 8 to 10 hours before the blood tests if the centre asks.",
          "Take the printed slip, passport, CNIC and photos. See [required documents](/required-documents).",
          "Pay the centre's fee there. See [GAMCA medical fee in Pakistan](/blog/gamca-medical-fee-pakistan).",
        ],
      },
    ],
    faqs: [
      { q: "How many GAMCA centres are in Lahore?", a: "21, according to the Wafid directory listed on our site." },
      {
        q: "Can I change the centre on my slip?",
        a: "The system assigns it. Ask whoever booked the slip about the options before the test day.",
      },
      {
        q: "Are the centres open on Sunday?",
        a: "It depends on the centre. Call the number on our Lahore centres page.",
      },
    ],
    cta: "Testing in Lahore? [Book your GAMCA medical token](/book-medical-token).",
    sources: [WEGO],
  },
  {
    slug: "fake-gamca-agent",
    title: "How to Spot a Fake GAMCA Agent and Book Safely (2026)",
    description:
      "Warning signs of a fake GAMCA (Wafid) agent or slip, how to check a slip yourself, and what an honest booking service does and does not do.",
    h1: "How to Spot a Fake GAMCA Agent (and Book Safely)",
    urduSummary:
      "اصلی وافد سلپ صرف وافد کے سرکاری پورٹل سے بنتی ہے اور فیس ادا ہونے کے بعد جاری ہوتی ہے۔ کوئی بھی شخص پیسوں کے بدلے ان فٹ کو فٹ نہیں کر سکتا۔ آپ چاہیں تو ٹوکن خود بھی وافد پر بک کر سکتے ہیں۔",
    intro:
      "People going abroad are an easy target, because one delay can cost them the job. Here is how the real Wafid process works, so a fake offer stands out.",
    published: "2026-12-15",
    updated: "2026-12-15",
    body: [
      { type: "h2", text: "How the real process works" },
      {
        type: "ul",
        items: [
          "Slips are made only on the official Wafid portal, and the slip is generated after the registration fee is paid (Wego, 2026).",
          "The medical centre is assigned by the system, not by an agent.",
          "Results are checked on the official Wafid site with your passport number and nationality.",
          "The old GAMCA website is no longer in service. Links to it are not the real portal.",
        ],
      },
      { type: "h2", text: "Warning signs" },
      {
        type: "ul",
        items: [
          "Someone offers to turn an Unfit result into Fit for money. This is fraud and can get your passport blacklisted.",
          "No slip, or a slip only as a photo with details that do not match your passport.",
          "A promise of a \"guaranteed Fit\" or a test without visiting the centre.",
          "Pressure to pay a large amount in cash with no receipt.",
          "A centre name on the slip that is not in the official list. Check our [approved medical centres](/medical-centers).",
        ],
      },
      { type: "h2", text: "Check your slip yourself" },
      {
        type: "ol",
        items: [
          "Compare your name, passport number and destination country with your passport.",
          "Check that the centre on the slip is in the approved list for your city.",
          "After the test, check your status on the official Wafid site. See [GAMCA medical report check](/blog/gamca-medical-report-check).",
        ],
      },
      { type: "h2", text: "You can book it yourself" },
      {
        type: "p",
        text: "You do not need an agent. With an international payment card you can book on the Wafid portal yourself, as explained in [how to get a GAMCA medical token](/blog/how-to-get-gamca-medical-token).",
      },
      { type: "h2", text: "What an honest booking service does" },
      {
        type: "p",
        text: "A service such as Gamca Centre books the same official Wafid slip for you, which helps if you have no card for online payments. We charge Rs 4,500, send the slip on WhatsApp, and do not touch your test or result. The medical centre does the test and sends the result.",
      },
    ],
    faqs: [
      {
        q: "Is Gamca Centre the official Wafid website?",
        a: "No. We are an independent booking service. The official portal is run by the Gulf Health Council's Wafid programme.",
      },
      {
        q: "Can anyone get me a Fit result?",
        a: "No. Only the medical centre's examination decides the result, and buying one is fraud.",
      },
      {
        q: "What should I do if I paid a fake agent?",
        a: "Keep the payment proof and chats, and report it to the FIA. Then book a real slip on Wafid or through a service you trust.",
      },
    ],
    cta: "Book safely: [get your official Wafid slip through Gamca Centre](/book-medical-token).",
    sources: [WEGO, WEGO_PK, GHC],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
