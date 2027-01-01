// How-To guides: original wording, steps checked against official
// sources (linked per guide). Codes/fees appear only where the
// official source states them. Add a guide = add one entry here;
// hub, guide page, search and sitemap pick it up automatically
// (sitemap reads slugs from this file at build time).
export type HowToCategory = 'Money & Banks' | 'Phone & Data' | 'School & JAMB' | 'Government & NIN' | 'Business' | 'Tech & Tools' | 'Health & Safety' | 'Home & Utilities' | 'Travel' | 'Jobs & CV';

export interface HowToGuide {
  slug: string;
  title: string; // "How to ..."
  category: HowToCategory;
  summary: string;
  checked: string; // date steps were checked, e.g. "1 January 2027"
  sources: { label: string; url: string }[];
  steps: { heading: string; body: string }[];
  notes?: string[];
  faqs: { q: string; a: string }[];
  related?: string[]; // slugs
}

export const HOW_TO_CATEGORIES: HowToCategory[] = [
  'Money & Banks', 'Phone & Data', 'School & JAMB', 'Government & NIN', 'Business', 'Tech & Tools', 'Health & Safety', 'Home & Utilities', 'Travel', 'Jobs & CV',
];

export const HOW_TO_GUIDES: HowToGuide[] = [
  {
    "slug": "check-gtbank-account-balance",
    "title": "How to Check Your GTBank Account Balance",
    "category": "Money & Banks",
    "summary": "Check your GTBank balance by USSD with *737*6*1# or in the GTWorld app — no need to visit a branch.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "GTBank 737 banking",
        "url": "https://www.gtbank.com/business-banking/services/e-business-services/bank-737"
      },
      {
        "label": "GTBank 737 FAQs",
        "url": "https://737.gtbank.com/faqs"
      }
    ],
    "steps": [
      {
        "heading": "Use your registered number",
        "body": "Dial from the phone number GTBank has on your account. USSD banking will not work properly from another line."
      },
      {
        "heading": "Dial the balance code",
        "body": "Dial *737*6*1# and follow the prompts. Your balance is shown on screen."
      },
      {
        "heading": "Or use the app",
        "body": "Open GTWorld, sign in, and your balance is on the home screen. GTBank also offers quick balance access in the app."
      }
    ],
    "notes": [
      "Bank USSD sessions carry a network charge (NCC end-user billing is ₦6.98 per session); some bank pages still list older ₦10 enquiry charges. Confirm any charge shown on your phone before you continue.",
      "The same code is listed by GTBank for account number and BVN enquiries."
    ],
    "faqs": [
      {
        "q": "What is the GTBank balance code?",
        "a": "*737*6*1# from your registered number."
      },
      {
        "q": "Can I check without the app?",
        "a": "Yes — the USSD code works on any phone, no internet needed."
      }
    ],
    "related": [
      "check-access-bank-balance",
      "transfer-money-ussd-nigeria"
    ]
  },
  {
    "slug": "check-access-bank-balance",
    "title": "How to Check Your Access Bank Account Balance",
    "category": "Money & Banks",
    "summary": "Dial *901*00# from your registered number, enter your USSD PIN, and your Access Bank balance shows on screen.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "Access Bank help",
        "url": "https://www.accessbankplc.com/help"
      },
      {
        "label": "Access USSD banking FAQ",
        "url": "https://www.accessbankplc.com/help/frequently-asked-questions/ussd-banking"
      }
    ],
    "steps": [
      {
        "heading": "Use your registered number",
        "body": "Dial from the number linked to your Access Bank account."
      },
      {
        "heading": "Dial *901*00#",
        "body": "Enter your 4-digit USSD PIN when asked. Your balance is displayed."
      },
      {
        "heading": "First time on *901#?",
        "body": "Dial *901# (or *901*0#), enter your account number and date of birth as DDMMYYYY, then create your PIN."
      }
    ],
    "notes": [
      "Access states a ₦6.98 network charge applies to USSD financial transactions.",
      "Emergency: dial *901*911# to block your account if your phone is stolen."
    ],
    "faqs": [
      {
        "q": "What is the Access Bank balance code?",
        "a": "*901*00#, then your USSD PIN."
      },
      {
        "q": "I forgot my USSD PIN. What do I do?",
        "a": "Use the AccessMore app or contact Access Bank through its official channels — never share your PIN with anyone offering to reset it for you."
      }
    ],
    "related": [
      "check-gtbank-account-balance",
      "block-lost-atm-card-nigeria"
    ]
  },
  {
    "slug": "check-firstbank-account-balance",
    "title": "How to Check Your FirstBank Account Balance",
    "category": "Money & Banks",
    "summary": "FirstBank customers dial *894*00# from their registered number to see their balance.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "FirstBank USSD banking",
        "url": "https://firstbankgroup.com/ng/personal/ways-to-bank/ussd/"
      }
    ],
    "steps": [
      {
        "heading": "Register if you have not",
        "body": "Dial *894*0#, enter the 4-digit PIN linked to your debit card, then create a 5-digit PIN."
      },
      {
        "heading": "Dial the balance code",
        "body": "Dial *894*00# from your registered number and follow the prompts."
      }
    ],
    "notes": [
      "Bank USSD sessions carry a network charge (NCC end-user billing is ₦6.98 per session); some bank pages still list older ₦10 enquiry charges. Confirm any charge shown on your phone before you continue.",
      "FirstBank says the service is for individual account holders whose numbers are on its SMS alert platform; joint and corporate accounts are not eligible."
    ],
    "faqs": [
      {
        "q": "What is the FirstBank balance code?",
        "a": "*894*00# after registering with *894*0#."
      },
      {
        "q": "Why does it not work on my line?",
        "a": "You may not be registered yet, or the number is not the one on your account. Register with *894*0# or update your number at a branch."
      }
    ],
    "related": [
      "check-uba-account-balance",
      "check-gtbank-account-balance"
    ]
  },
  {
    "slug": "check-uba-account-balance",
    "title": "How to Check Your UBA Account Balance",
    "category": "Money & Banks",
    "summary": "UBA customers dial *919*00# on their registered line, or check the dashboard in the UBA mobile app.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "UBA self-service",
        "url": "https://www.ubagroup.com/nigeria/self-service/"
      },
      {
        "label": "UBA *919# banking",
        "url": "https://www.ubagroup.com/nigeria/personal-banking/digital-banking/919-ussd-banking/"
      }
    ],
    "steps": [
      {
        "heading": "Enrol first",
        "body": "UBA says you must enrol on *919# before using it. Dial *919# on your registered line and follow the steps."
      },
      {
        "heading": "Dial the balance code",
        "body": "Dial *919*00# and follow the prompts. Your balance is shown."
      },
      {
        "heading": "Or use the app",
        "body": "Sign in to UBA Mobile Banking — your balance is on the dashboard."
      }
    ],
    "notes": [
      "Bank USSD sessions carry a network charge (NCC end-user billing is ₦6.98 per session); some bank pages still list older ₦10 enquiry charges. Confirm any charge shown on your phone before you continue."
    ],
    "faqs": [
      {
        "q": "What is the UBA balance code?",
        "a": "*919*00# on your registered line."
      },
      {
        "q": "Can I check on WhatsApp/chat?",
        "a": "UBA lists Leo chat banking: send “CHECK BALANCE” and authenticate with your PIN."
      }
    ],
    "related": [
      "check-firstbank-account-balance",
      "check-access-bank-balance"
    ]
  },
  {
    "slug": "check-opay-balance",
    "title": "How to Check Your OPay Balance",
    "category": "Money & Banks",
    "summary": "Open the OPay app and your wallet balance is on the home screen. Here is how, plus the official lock codes if your phone is stolen.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "OPay FAQs",
        "url": "https://static.opayweb.com/faqs/"
      },
      {
        "label": "OPay security",
        "url": "https://static.opayweb.com/security"
      }
    ],
    "steps": [
      {
        "heading": "Open the OPay app",
        "body": "Sign in with your phone number and password, or fingerprint/face if you set it up."
      },
      {
        "heading": "Read your balance",
        "body": "Your wallet balance shows at the top of the home screen. Tap it to hide or show the amount."
      }
    ],
    "notes": [
      "We could not verify an OPay balance-check USSD code on OPay’s official site, so we do not publish one. Be careful with codes from blogs and social media.",
      "Phone stolen? OPay lists *955*131# to lock your account and *955*132# to lock your card."
    ],
    "faqs": [
      {
        "q": "Is there an OPay USSD code for balance?",
        "a": "OPay has not published one on its official site that we could verify. Use the app."
      },
      {
        "q": "How do I lock my OPay account fast?",
        "a": "Dial *955*131# for the account, *955*132# for the card."
      }
    ],
    "related": [
      "open-opay-palmpay-account",
      "check-gtbank-account-balance"
    ]
  },
  {
    "slug": "transfer-money-ussd-nigeria",
    "title": "How to Transfer Money by USSD in Nigeria (GTBank & Access)",
    "category": "Money & Banks",
    "summary": "Send money without internet: GTBank *737# and Access *901# formats, with the name check that protects you from wrong transfers.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "GTBank 737 features",
        "url": "https://737.gtbank.com/features"
      },
      {
        "label": "Access USSD FAQ",
        "url": "https://www.accessbankplc.com/help/frequently-asked-questions/ussd-banking"
      }
    ],
    "steps": [
      {
        "heading": "GTBank to GTBank",
        "body": "Dial *737*1*Amount*AccountNumber# from your registered number. Example format only — put your real amount and the receiver’s account number."
      },
      {
        "heading": "GTBank to other banks",
        "body": "Dial *737*2*Amount*AccountNumber#, then authenticate with your 737 PIN, token, or the last 4 digits of your debit card as prompted."
      },
      {
        "heading": "Access Bank to any bank",
        "body": "Dial *901*Amount*AccountNumber#, choose the receiving bank on screen, confirm the name, then enter your 4-digit USSD PIN."
      },
      {
        "heading": "Always confirm the name",
        "body": "Before entering your PIN, check the receiver name shown matches who you intend to pay. If it does not, cancel."
      }
    ],
    "notes": [
      "Create a GTBank 737 PIN with *737*5# if you have none.",
      "Fees vary — check the confirmation screen; do not rely on a fixed fee from old posts."
    ],
    "faqs": [
      {
        "q": "Can I transfer without data?",
        "a": "Yes, USSD works without internet on your registered line."
      },
      {
        "q": "I sent money to the wrong account. What now?",
        "a": "Contact your bank immediately through official channels with the transaction details. Recovery is not guaranteed, which is why the name check matters."
      }
    ],
    "related": [
      "check-gtbank-account-balance",
      "block-lost-atm-card-nigeria"
    ]
  },
  {
    "slug": "block-lost-atm-card-nigeria",
    "title": "How to Block a Lost ATM Card or Bank Account Fast",
    "category": "Money & Banks",
    "summary": "Lost card or stolen phone: block first, ask questions later. Official GTBank, Access and OPay codes and numbers.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "GTBank complaints & enquiries",
        "url": "https://www.gtbank.com/help-centre/complaints-enquiries"
      },
      {
        "label": "Access Bank IVR",
        "url": "https://www.accessbankplc.com/contact-us/interactive-voice-response-(ivr)"
      },
      {
        "label": "OPay security",
        "url": "https://static.opayweb.com/security"
      }
    ],
    "steps": [
      {
        "heading": "GTBank card",
        "body": "Dial *737*51*10# from your registered number to hotlist your debit card. Or GTWorld app → Account Details → Cards → Block Card."
      },
      {
        "heading": "Access Bank account",
        "body": "Dial *901*911# from any phone and follow the prompts to block the account, or lock the card in the AccessMore app."
      },
      {
        "heading": "OPay",
        "body": "Dial *955*131# to lock the account and *955*132# to lock the card."
      },
      {
        "heading": "Then call your bank",
        "body": "GTConnect: +234 700 4826 66328. Access Contact Centre: 0700 300 0000. Report the loss and ask for a replacement card."
      }
    ],
    "notes": [
      "A hotlisted GTBank Naira Mastercard cannot be unblocked — you will be issued a new card.",
      "Never accept help from anyone who asks for your PIN or OTP to “block” your card."
    ],
    "faqs": [
      {
        "q": "Should I block the card or the account?",
        "a": "Block the card if only the card is lost. Block the account too if your phone/SIM is gone."
      },
      {
        "q": "Will my money still be there?",
        "a": "Blocking stops further card/USSD use. Check your balance after blocking and report any transaction you did not make."
      }
    ],
    "related": [
      "check-access-bank-balance",
      "check-opay-balance"
    ]
  },
  {
    "slug": "check-mtn-data-balance-buy-data",
    "title": "How to Check MTN Data Balance and Buy Data",
    "category": "Phone & Data",
    "summary": "MTN data balance is *323*4#, airtime is *310#, and you can buy data with *312*1# or *904#.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "MTN data bundles help",
        "url": "https://www.mtn.ng/helppersonal/data-bundles/"
      },
      {
        "label": "NCC harmonised short codes",
        "url": "https://consumer.ncc.gov.ng/articles/77-harmonized-short-codes-for-all-service-providers-13-new-universal-short-codes"
      }
    ],
    "steps": [
      {
        "heading": "Check airtime",
        "body": "Dial *310#."
      },
      {
        "heading": "Check data balance",
        "body": "Dial *323*4# for your main bundle and bonus, or text 2 to 323. The myMTN app also shows it."
      },
      {
        "heading": "Buy data",
        "body": "Dial *312*1# or *904# and pick a plan, send the bundle keyword by SMS to 312, or buy in the myMTN app."
      }
    ],
    "notes": [
      "Balance checks are not charged the banking USSD fee; telecom balance enquiry USSD is zero-rated under NCC rules."
    ],
    "faqs": [
      {
        "q": "Why is my data finishing fast?",
        "a": "Check per-app usage in your phone settings and turn off auto-play/auto-update on mobile data. See our data usage guide."
      },
      {
        "q": "What is the MTN data balance code?",
        "a": "*323*4#."
      }
    ],
    "related": [
      "check-airtel-data-balance",
      "check-data-usage-phone"
    ]
  },
  {
    "slug": "check-airtel-data-balance",
    "title": "How to Check Airtel Data and Airtime Balance",
    "category": "Phone & Data",
    "summary": "Airtel data balance: dial *323#. Airtime balance: *310# — free.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "Airtel FAQ",
        "url": "https://www.airtel.com.ng/ng/personal/faq"
      },
      {
        "label": "Airtel service guide",
        "url": "https://www.airtel.com.ng/voice/call_services/service_guide"
      }
    ],
    "steps": [
      {
        "heading": "Check data",
        "body": "Dial *323# and follow the option shown if prompted."
      },
      {
        "heading": "Check airtime",
        "body": "Dial *310#. Airtel lists balance enquiry as free."
      },
      {
        "heading": "Or use the app",
        "body": "The MyAirtel app shows your balance and data usage."
      }
    ],
    "notes": [],
    "faqs": [
      {
        "q": "What is the Airtel data balance code?",
        "a": "*323#."
      },
      {
        "q": "Is checking free?",
        "a": "Airtel lists balance enquiry as free."
      }
    ],
    "related": [
      "check-mtn-data-balance-buy-data",
      "check-glo-data-balance"
    ]
  },
  {
    "slug": "check-glo-data-balance",
    "title": "How to Check Glo Data Balance",
    "category": "Phone & Data",
    "summary": "Glo data balance: dial *323#. Alternatives Glo lists are *312#, *323*0#, or SMS “info” to 312.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "Glo data plans FAQ",
        "url": "https://www.gloworld.com/ng/personal/data/data-plans/data-plans-faqs"
      }
    ],
    "steps": [
      {
        "heading": "Dial the code",
        "body": "Dial *323# and your data balance is shown."
      },
      {
        "heading": "Alternatives",
        "body": "Glo also lists *312# or *323*0# for bundle balance, SMS “info” to 312, the Glo Café app, or hsi.glo.com on a Glo SIM."
      },
      {
        "heading": "Buy more data",
        "body": "Dial *312# and follow the prompts, or use the Glo Café app."
      }
    ],
    "notes": [],
    "faqs": [
      {
        "q": "What is the Glo data balance code?",
        "a": "*323#."
      },
      {
        "q": "The code is not responding. What else can I try?",
        "a": "Try *323*0# or the Glo Café app, and check you have network signal."
      }
    ],
    "related": [
      "check-airtel-data-balance",
      "borrow-airtime-nigeria"
    ]
  },
  {
    "slug": "borrow-airtime-nigeria",
    "title": "How to Borrow Airtime on MTN and Airtel",
    "category": "Phone & Data",
    "summary": "Dial *303# on MTN or Airtel, read the amount, fee and repayment on screen, and accept only if you agree. Borrowed airtime is a loan.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "MTN mPulse",
        "url": "https://www.mtn.ng/helppersonal/mpulse/"
      },
      {
        "label": "Airtel FAQ",
        "url": "https://www.airtel.com.ng/ng/personal/faq"
      },
      {
        "label": "NCC harmonised codes",
        "url": "https://consumer.ncc.gov.ng/articles/77-harmonized-short-codes-for-all-service-providers-13-new-universal-short-codes"
      }
    ],
    "steps": [
      {
        "heading": "Dial *303#",
        "body": "On MTN or Airtel, dial *303# and follow the borrow menu."
      },
      {
        "heading": "Read before you accept",
        "body": "The screen shows how much you get and what will be deducted later. Eligibility and amounts are set by the network."
      },
      {
        "heading": "Repay automatically",
        "body": "Your next recharges repay the loan plus the service fee before you can use the balance."
      }
    ],
    "notes": [
      "Airtel states you need at least 2 months on the network, with regular recharges, to qualify for larger amounts.",
      "We did not verify a fixed service-fee percentage on official pages — trust the confirmation screen, not posts quoting a percentage."
    ],
    "faqs": [
      {
        "q": "Is borrowed airtime free?",
        "a": "No. It is an advance repaid from your next recharge, with a service fee."
      },
      {
        "q": "Why am I not eligible?",
        "a": "Eligibility depends on how long you have used the line and your recharge history."
      }
    ],
    "related": [
      "check-mtn-data-balance-buy-data",
      "check-airtel-data-balance"
    ]
  },
  {
    "slug": "check-jamb-result",
    "title": "How to Check Your JAMB UTME Result",
    "category": "School & JAMB",
    "summary": "Check your UTME result through your JAMB candidate profile on the E-Facility portal.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "JAMB official site",
        "url": "https://jamb.gov.ng/"
      }
    ],
    "steps": [
      {
        "heading": "Go to jamb.gov.ng",
        "body": "Open the official JAMB website yourself — do not follow result links sent by strangers."
      },
      {
        "heading": "Open E-Facility",
        "body": "Choose E-Facility, which JAMB describes for checking admission status and results."
      },
      {
        "heading": "Log in and view",
        "body": "Sign in to your candidate profile and open the result section. Print your result slip there when JAMB enables it."
      }
    ],
    "notes": [
      "We could not verify an SMS result code or slip fee on JAMB’s official pages, so we do not publish one. Beware sites charging to “release” results.",
      "JAMB verifies 55019/66019 for profile-code generation (text NIN and your number), which is different from result checking."
    ],
    "faqs": [
      {
        "q": "Can I check JAMB result by SMS?",
        "a": "JAMB’s official pages we checked do not confirm an SMS result service. Use your E-Facility profile."
      },
      {
        "q": "My result is not showing. What do I do?",
        "a": "Wait for JAMB’s official release announcement, confirm you are in the right exam year profile, then contact JAMB support through jamb.gov.ng."
      }
    ],
    "related": [
      "accept-jamb-admission-caps",
      "check-waec-result"
    ]
  },
  {
    "slug": "accept-jamb-admission-caps",
    "title": "How to Accept JAMB Admission on CAPS and Print Admission Letter",
    "category": "School & JAMB",
    "summary": "Accept your admission offer on JAMB CAPS, then print your official admission letter from the JAMB portal.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "JAMB official site",
        "url": "https://jamb.gov.ng/"
      },
      {
        "label": "JAMB admission letter printing",
        "url": "https://portal.jamb.gov.ng/adminprinting.htm"
      }
    ],
    "steps": [
      {
        "heading": "Open CAPS",
        "body": "On jamb.gov.ng, open CAPS (Candidates) and log in. JAMB uses CAPS to check admission status and accept offers."
      },
      {
        "heading": "Accept the offer",
        "body": "If your school has offered you admission, accept it on CAPS. JAMB states admission not processed through CAPS, or without the official JAMB admission letter, is invalid."
      },
      {
        "heading": "Print the letter",
        "body": "On the JAMB portal choose Print Admission Letter, note your Transaction ID, pay through a listed gateway, then enter your exam year and JAMB registration number to print."
      }
    ],
    "notes": [
      "Accept on CAPS before going for institutional registration.",
      "Keep printed copies and a soft copy of your admission letter."
    ],
    "faqs": [
      {
        "q": "I accepted on the school portal only. Is that enough?",
        "a": "No — JAMB requires formal acceptance on CAPS as well."
      },
      {
        "q": "What do I need to print the letter?",
        "a": "Your exam year, JAMB registration number, and payment through the portal gateway."
      }
    ],
    "related": [
      "check-jamb-result",
      "check-neco-result"
    ]
  },
  {
    "slug": "check-waec-result",
    "title": "How to Check Your WAEC Result",
    "category": "School & JAMB",
    "summary": "Use WAEC’s official channels — WAEC Nigeria and WAECDirect — and avoid sites selling fake result checkers.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "WAEC Nigeria FAQ",
        "url": "https://www.waecnigeria.org/faq"
      }
    ],
    "steps": [
      {
        "heading": "Start from WAEC Nigeria",
        "body": "Go to waecnigeria.org yourself and follow its links to WAECDirect, the official result service WAEC lists."
      },
      {
        "heading": "Follow the checker prompts",
        "body": "Enter the details the official checker asks for, exactly as on your exam documents."
      },
      {
        "heading": "Save your result",
        "body": "Screenshot or print the result page for your records."
      }
    ],
    "notes": [
      "We could not verify PIN prices, SMS formats or number of uses on official WAEC pages, so we do not publish them. Confirm current details on WAECDirect before paying anyone.",
      "WAEC does not release results through WhatsApp agents or social media pages."
    ],
    "faqs": [
      {
        "q": "Where is the official WAEC result checker?",
        "a": "WAECDirect, reached from waecnigeria.org."
      },
      {
        "q": "Someone offered to upgrade my result. Is it real?",
        "a": "No. Result upgrading is fraud and can get your result cancelled."
      }
    ],
    "related": [
      "check-neco-result",
      "check-jamb-result"
    ]
  },
  {
    "slug": "check-neco-result",
    "title": "How to Check Your NECO Result",
    "category": "School & JAMB",
    "summary": "Go to results.neco.gov.ng, enter your registration number, token and exam year. Each token works 5 times.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "NECO FAQ",
        "url": "https://neco.gov.ng/faq"
      },
      {
        "label": "NECO results",
        "url": "https://neco.gov.ng/results"
      }
    ],
    "steps": [
      {
        "heading": "Open the NECO results site",
        "body": "Go to results.neco.gov.ng yourself."
      },
      {
        "heading": "Enter your details",
        "body": "Type your registration number, token number and examination year."
      },
      {
        "heading": "View and save",
        "body": "Your result is displayed. Save a copy before your token runs out."
      }
    ],
    "notes": [
      "NECO says each token can be used 5 times; buy more tokens only through official channels if you need more checks.",
      "SSCE/BECE checking uses tokens; NCEE/NGE do not require one."
    ],
    "faqs": [
      {
        "q": "How many times can I use a NECO token?",
        "a": "Five times, according to NECO’s FAQ."
      },
      {
        "q": "What do I need to check?",
        "a": "Registration number, token number and exam year."
      }
    ],
    "related": [
      "check-waec-result",
      "accept-jamb-admission-caps"
    ]
  },
  {
    "slug": "get-or-retrieve-nin",
    "title": "How to Get Your NIN and Retrieve a Forgotten NIN",
    "category": "Government & NIN",
    "summary": "Enrolment for NIN is free at NIMC centres. Forgot your NIN? Dial *346# — do not enrol again.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "NIMC NIN page",
        "url": "https://nimc.gov.ng/nin/"
      },
      {
        "label": "NIMC FAQs",
        "url": "https://nimc.gov.ng/pdfs/FAQs_January_2019.pdf"
      }
    ],
    "steps": [
      {
        "heading": "New NIN: find a centre",
        "body": "Locate a NIMC enrolment centre on nimc.gov.ng and go with a valid ID. Enrolment is free, from age 0 for citizens and legal residents."
      },
      {
        "heading": "Capture your biometrics",
        "body": "Fill the form, capture fingerprints, photo and signature, and submit your supporting document. You get a Transaction Slip, then your NIN Slip after verification. Nobody can enrol for you by proxy."
      },
      {
        "heading": "Forgotten NIN: dial *346#",
        "body": "NIMC’s FAQ says dial *346# (listed charge ₦20) using the phone number you gave at enrolment, or visit an enrolment centre with your phone number, date of birth and fingerprints."
      }
    ],
    "notes": [
      "Your NIN is 11 digits. Do not enrol twice — retrieve the existing one.",
      "Never pay anyone who promises a NIN without biometric capture."
    ],
    "faqs": [
      {
        "q": "Is NIN enrolment free?",
        "a": "Yes, NIMC says enrolment is free."
      },
      {
        "q": "I lost my NIN slip. What do I do?",
        "a": "Dial *346# from your enrolment number or visit a NIMC centre to retrieve it."
      }
    ],
    "related": [
      "link-nin-to-sim",
      "check-bvn"
    ]
  },
  {
    "slug": "link-nin-to-sim",
    "title": "How to Link Your NIN to Your SIM (MTN, Airtel, All Networks)",
    "category": "Government & NIN",
    "summary": "Dial *996# on the SIM to link your NIN on any network, free. MTN and Airtel also have their own codes listed by the NCC.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "NCC SIM-NIN integration FAQ",
        "url": "https://consumer.ncc.gov.ng/information-education/faqs/44-sim-and-nin-integration"
      },
      {
        "label": "NCC SIM-NIN linkage",
        "url": "https://consumer.ncc.gov.ng/information-education/faqs/82-sim-nin-linkage"
      }
    ],
    "steps": [
      {
        "heading": "Confirm your NIN",
        "body": "Check your NIN slip or dial *346# if you have forgotten it."
      },
      {
        "heading": "Dial *996#",
        "body": "On the SIM you want to link, dial *996# and follow the prompts, or dial *996*YourNIN#. The NCC says *996# is free."
      },
      {
        "heading": "Confirm linkage",
        "body": "Wait for the operator’s SMS, or dial *996# again to confirm. Your provider validates the NIN against the NIMC database."
      },
      {
        "heading": "Network options",
        "body": "MTN: *785# or *785*YourNIN#. Airtel: *121*1#, choose NIN Capture, enter your NIN."
      }
    ],
    "notes": [
      "You can link a maximum of 4 SIMs per network, per the NCC.",
      "Only link your own NIN to SIMs you use."
    ],
    "faqs": [
      {
        "q": "Is linking NIN to SIM free?",
        "a": "The NCC says *996# is free."
      },
      {
        "q": "How do I know it worked?",
        "a": "You receive a confirmation SMS from your operator; *996# also confirms status."
      }
    ],
    "related": [
      "get-or-retrieve-nin",
      "check-bvn"
    ]
  },
  {
    "slug": "check-bvn",
    "title": "How to Check Your BVN",
    "category": "Government & NIN",
    "summary": "Dial *565*0# from the phone number you used for BVN enrolment to see your BVN.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "CBN BVN page",
        "url": "https://www.cbn.gov.ng/PaymentsSystem/BVN.html"
      }
    ],
    "steps": [
      {
        "heading": "Use your enrolment number",
        "body": "The code works from the mobile number submitted during your BVN enrolment."
      },
      {
        "heading": "Dial *565*0#",
        "body": "Your BVN is displayed on screen. Keep it private — treat it like a password."
      },
      {
        "heading": "No BVN yet?",
        "body": "Enrol through your bank or another authorised BVN channel. The CBN notes BVN enrolment is restricted to age 18+ from 1 May 2026."
      }
    ],
    "notes": [
      "Never give your BVN to callers, SMS links or social media “bank staff”. Your bank will not ask for it that way.",
      "The CBN notes a BVN-linked phone number may be amended only once, so keep your number updated carefully."
    ],
    "faqs": [
      {
        "q": "What is the BVN check code?",
        "a": "*565*0# from your BVN enrolment number."
      },
      {
        "q": "The code shows another number’s BVN. Why?",
        "a": "You are likely dialling from a SIM that was used for someone else’s enrolment, or your number changed. Visit your bank to sort it out."
      }
    ],
    "related": [
      "get-or-retrieve-nin",
      "link-nin-to-sim"
    ]
  },
  {
    "slug": "apply-nigerian-passport",
    "title": "How to Apply for a Nigerian Passport",
    "category": "Government & NIN",
    "summary": "Apply and pay online at passport.immigration.gov.ng, book an appointment, then attend a passport office for biometrics.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "Nigeria Immigration passport portal",
        "url": "https://passport.immigration.gov.ng/"
      },
      {
        "label": "How to apply — NIS",
        "url": "https://immigration.gov.ng/info-center/how-to-apply-for-standard-passport/"
      }
    ],
    "steps": [
      {
        "heading": "Apply online first",
        "body": "Go to passport.immigration.gov.ng, choose fresh passport or renewal/re-issue, complete the form and upload your documents."
      },
      {
        "heading": "Pay online",
        "body": "Pay the processing fee on the portal. Official fees in the NIS service agreement (April 2026): 32-page/5-year ₦100,000; 64-page/10-year ₦200,000. Fees are non-refundable."
      },
      {
        "heading": "Book and attend",
        "body": "Book your appointment and attend the passport office for enrolment and biometrics with your documents, including NIN slip and birth certificate or declaration of age."
      }
    ],
    "notes": [
      "NIS timelines in its service agreement: fresh/change of data 42 days after successful enrolment; renewal/re-issue 21 days.",
      "Apply only on the official portal. Agents cannot fast-track biometrics."
    ],
    "faqs": [
      {
        "q": "How much is a Nigerian passport?",
        "a": "Officially ₦100,000 for 32-page/5-year and ₦200,000 for 64-page/10-year, per the NIS April 2026 service agreement. Confirm on the portal before paying."
      },
      {
        "q": "Can I apply fully from home?",
        "a": "Application and payment are online, but biometrics must be captured in person at a passport office."
      }
    ],
    "related": [
      "get-or-retrieve-nin",
      "check-bvn"
    ]
  },
  {
    "slug": "nysc-registration-call-up",
    "title": "How to Register for NYSC and Get Your Call-Up Letter",
    "category": "Government & NIN",
    "summary": "Verify your name on the Senate list, register only on official NYSC sites, capture biometrics yourself, then get your call-up number and letter.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "NYSC FAQ",
        "url": "https://www.nysc.gov.ng/faq.html"
      },
      {
        "label": "NYSC mobilization registration",
        "url": "https://www.nysc.gov.ng/mobreg.html"
      }
    ],
    "steps": [
      {
        "heading": "Verify the Senate list",
        "body": "Nigeria-trained graduates should first verify their details on the NYSC portal Senate list and check the mobilization timetable on nysc.gov.ng."
      },
      {
        "heading": "Register on official sites only",
        "body": "Use nysc.gov.ng, nysc.org.ng or portal.nysc.org.ng. Create an account with a working email and Nigerian GSM number, activate via the email link, and fill your details."
      },
      {
        "heading": "Biometrics and uploads",
        "body": "Capture biometrics personally (no proxy), upload an off-white-background passport photo, preview, sign and submit."
      },
      {
        "heading": "Call-up letter",
        "body": "Successful registration generates your call-up number, then your call-up letter. Online printing/SMS is optional and paid (₦2,786.24 on NYSC’s page); otherwise collect from your school."
      }
    ],
    "notes": [
      "Part-time graduates register online to print their Exclusion Letter.",
      "Ignore registration links from social media — use the official NYSC domains above."
    ],
    "faqs": [
      {
        "q": "Must I pay to register for NYSC?",
        "a": "Registration itself is through the portal; the listed ₦2,786.24 is only for SMS call-up number and online call-up letter printing."
      },
      {
        "q": "Can someone register for me?",
        "a": "No — biometric capture must be done personally."
      }
    ],
    "related": [
      "accept-jamb-admission-caps",
      "get-or-retrieve-nin"
    ]
  },
  {
    "slug": "register-business-name-cac",
    "title": "How to Register a Business Name with CAC in Nigeria",
    "category": "Business",
    "summary": "Register online on the CAC portal: reserve a name (₦1,000), file form CAC-BN01, pay ₦20,000, get your electronic certificate.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "CAC business name service",
        "url": "https://www.cac.gov.ng/services/business-name"
      },
      {
        "label": "CAC fees",
        "url": "https://www.cac.gov.ng/api/download-fees"
      },
      {
        "label": "CAC timelines",
        "url": "https://www.cac.gov.ng/services/service-timelines"
      }
    ],
    "steps": [
      {
        "heading": "Check and reserve your name",
        "body": "Search name availability on the CAC Company Registration Portal and reserve your chosen name. Official fee: ₦1,000 (₦5,000 for restricted words)."
      },
      {
        "heading": "Complete form CAC-BN01",
        "body": "Fill the pre-registration form online and upload the required documents. Sole proprietors can do this without a lawyer."
      },
      {
        "heading": "Pay and receive your certificate",
        "body": "Pay the registration fee online (₦20,000 with certified copy in the 2025 gazetted schedule). Registration is end-to-end online; you receive an electronic Certificate of Registration and Certified Extract."
      }
    ],
    "notes": [
      "Standard total is about ₦21,000 plus any portal/gateway charge shown at checkout. Annual return is ₦5,000.",
      "CAC timeline is 24 working hours for new business names once documents are complete."
    ],
    "faqs": [
      {
        "q": "How much does CAC business name registration cost?",
        "a": "About ₦21,000 officially: ₦1,000 name reservation plus ₦20,000 registration, plus any checkout charge shown."
      },
      {
        "q": "Do I need a lawyer?",
        "a": "No. Individuals can register a business name themselves online."
      }
    ],
    "related": [
      "get-tin-tax-id-nigeria",
      "open-opay-palmpay-account"
    ]
  },
  {
    "slug": "get-tin-tax-id-nigeria",
    "title": "How to Get Your TIN (Tax ID) in Nigeria",
    "category": "Business",
    "summary": "TIN is now a 13-digit Tax ID. Retrieve it free with your NIN for individuals, or your CAC number for businesses.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "NRS Tax ID portal",
        "url": "https://taxid.nrs.gov.ng"
      },
      {
        "label": "Joint Revenue Board Tax ID",
        "url": "https://taxid.jrb.gov.ng"
      }
    ],
    "steps": [
      {
        "heading": "Go to the official portal",
        "body": "Type taxid.nrs.gov.ng or taxid.jrb.gov.ng yourself. Retrieval is free — do not pay an agent."
      },
      {
        "heading": "Individuals: use your NIN",
        "body": "Choose Individual, then National Identification Number. Enter your 11-digit NIN, give consent, choose Retrieve Tax ID, then enter your first/last name and date of birth exactly as NIMC holds them."
      },
      {
        "heading": "Businesses: use your CAC number",
        "body": "Choose Corporate, select your organisation type, and enter your CAC BN/RC number exactly as on your certificate."
      },
      {
        "heading": "Save your Tax ID",
        "body": "Your 13-digit Tax ID is displayed. Screenshot or write it down and keep it safe."
      }
    ],
    "notes": [
      "From 1 January 2026 the old TIN was replaced by the 13-digit Tax ID run by the Nigeria Revenue Service and Joint Revenue Board.",
      "Forgot your NIN? Dial *346# from the number registered with NIMC."
    ],
    "faqs": [
      {
        "q": "Is getting a Tax ID free?",
        "a": "Yes, retrieval on the official portal is free."
      },
      {
        "q": "I already had a TIN. Do I need a new one?",
        "a": "Retrieve your Tax ID on the portal with your NIN or CAC number to see your current 13-digit ID."
      }
    ],
    "related": [
      "register-business-name-cac",
      "get-or-retrieve-nin"
    ]
  },
  {
    "slug": "open-opay-palmpay-account",
    "title": "How to Open an OPay or PalmPay Account",
    "category": "Business",
    "summary": "Download the official app, register with your Nigerian number, and verify with BVN or NIN. Higher limits need both.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "OPay terms",
        "url": "https://static.opayweb.com/terms-and-conditions"
      },
      {
        "label": "PalmPay terms",
        "url": "https://www.palmpay.com/legal/termsAndConditions/"
      }
    ],
    "steps": [
      {
        "heading": "Download the official app",
        "body": "Get OPay or PalmPay only from Google Play or the App Store. Avoid APK links from social media."
      },
      {
        "heading": "Register your number",
        "body": "Sign up with your Nigerian phone number, enter the OTP sent to you, and create your password/PIN."
      },
      {
        "heading": "Verify your identity",
        "body": "Enter your name and date of birth exactly as on your BVN/NIN and complete the face/ID checks the app requests."
      },
      {
        "heading": "Raise your limit",
        "body": "Higher tiers require both BVN and NIN, and may ask for valid ID and proof of address."
      }
    ],
    "notes": [
      "CBN rule: no new Tier 1 account without BVN or NIN; Tiers 2–3 require both.",
      "Never share your PIN or OTP. OPay support: 0700 8888 328."
    ],
    "faqs": [
      {
        "q": "What do I need to open OPay or PalmPay?",
        "a": "A Nigerian phone number and BVN or NIN to start; both for higher limits."
      },
      {
        "q": "Can I open with only NIN?",
        "a": "Tier 1 can start with BVN or NIN, but higher tiers need both."
      }
    ],
    "related": [
      "check-opay-balance",
      "check-bvn"
    ]
  },
  {
    "slug": "buy-electricity-token-prepaid",
    "title": "How to Buy Prepaid Electricity Token and Check Meter Balance",
    "category": "Business",
    "summary": "Buy through your DISCO, bank app or authorised vendor, confirm your name on screen, then load the 20-digit token on your meter.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "Ikeja Electric MOJEC guide",
        "url": "https://www.ikejaelectric.com/mojec-meter-activation-guide/"
      },
      {
        "label": "Ikeja Electric FAQs",
        "url": "https://www.ikejaelectric.com/all-faqs/"
      }
    ],
    "steps": [
      {
        "heading": "Choose a trusted channel",
        "body": "Use your DISCO’s official portal/app, your bank app (Bills → Electricity), or an authorised vending point."
      },
      {
        "heading": "Enter meter details",
        "body": "Select the correct DISCO and Prepaid, enter your meter number, and confirm the customer name and address shown are yours."
      },
      {
        "heading": "Pay and get your token",
        "body": "Enter the amount and pay. You receive a 20-digit token that works only on that meter."
      },
      {
        "heading": "Load the token",
        "body": "Type all 20 digits on the meter keypad/UIU and press Enter. If your receipt shows KCT1/KCT2 key-change tokens, load those first, then the energy token. Keep the receipt."
      },
      {
        "heading": "Check remaining units",
        "body": "This depends on meter brand. Example: on Ikeja Electric MOJEC meters, enter 009 and press Enter to display units. Check your meter manual or DISCO for other brands."
      }
    ],
    "notes": [
      "A token bought for the wrong meter number cannot be used on yours — always confirm the name before paying."
    ],
    "faqs": [
      {
        "q": "Why did my token reject?",
        "a": "Common causes: wrong meter number, KCT tokens not loaded first, or typing errors. Re-enter carefully, then contact your DISCO with the receipt."
      },
      {
        "q": "Can I buy token by USSD?",
        "a": "Many banks offer electricity vending in app/USSD bills menus. Confirm your DISCO and name on screen before paying."
      }
    ],
    "related": [
      "renew-dstv-gotv",
      "transfer-money-ussd-nigeria"
    ]
  },
  {
    "slug": "renew-dstv-gotv",
    "title": "How to Renew DStv and GOtv Subscription",
    "category": "Business",
    "summary": "Renew in the MyDStv/MyGOtv app or dial *288#. Keep your decoder on and confirm package and amount before paying.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "DStv Nigeria",
        "url": "https://www.dstv.com/en-ng/campaign/price-lock-2025/"
      },
      {
        "label": "GOtv self-service",
        "url": "https://www.gotvafrica.com/en-ng/selfservice/contact-us"
      }
    ],
    "steps": [
      {
        "heading": "Keep the decoder on",
        "body": "Switch on your decoder and have your smartcard/IUC number ready."
      },
      {
        "heading": "Renew in the app",
        "body": "MyDStv or MyGOtv app: log in, choose Pay/Renew, pick your package and months, then pay."
      },
      {
        "heading": "Or dial *288#",
        "body": "DStv lists *288# for renewal. GOtv lists *288# from your registered number to check amount owed, reconnect and fix errors."
      },
      {
        "heading": "Wait for reconnection",
        "body": "Keep the decoder on after payment while the signal refreshes. Use the app/USSD error-fix option if channels do not return."
      }
    ],
    "notes": [
      "Package prices change — confirm the current price in the app or USSD menu before paying; do not rely on old price posts.",
      "Bank apps also offer Cable TV payment under Bills."
    ],
    "faqs": [
      {
        "q": "What is the DStv/GOtv renewal code?",
        "a": "*288#."
      },
      {
        "q": "I paid but channels are not showing. What do I do?",
        "a": "Keep the decoder on, then use the fix-errors/reconnect option in the app or *288# menu."
      }
    ],
    "related": [
      "buy-electricity-token-prepaid",
      "check-mtn-data-balance-buy-data"
    ]
  },
  {
    "slug": "convert-pdf-to-word-free",
    "title": "How to Convert PDF to Word Free — Safely",
    "category": "Tech & Tools",
    "summary": "Convert PDF to editable Word with FideTV free tools in your browser, so your file is not uploaded. Plus when to avoid online converters.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "FideTV free file tools",
        "url": "https://fidetv.online/tools"
      },
      {
        "label": "Adobe PDF to Word guide",
        "url": "https://www.adobe.com/acrobat/how-to/pdf-to-word-doc-converter.html"
      }
    ],
    "steps": [
      {
        "heading": "Open FideTV tools",
        "body": "Go to fidetv.online/tools and choose PDF to Word. Files are processed in your browser and never uploaded."
      },
      {
        "heading": "Add your PDF",
        "body": "Tap to choose the PDF, or drop it in. Wait for conversion to finish on your device."
      },
      {
        "heading": "Download and check",
        "body": "Download the Word file and compare tables, headings and page breaks with the original before you rely on it."
      },
      {
        "heading": "Scanned PDFs",
        "body": "A scanned PDF is a picture of text. Conversion may come up empty or messy; you need OCR, which desktop Acrobat and Word can do locally."
      }
    ],
    "notes": [
      "Many “free converter” sites upload your file to their server. For ID, bank, medical or contract documents, convert offline or in-browser only.",
      "Never install software or enter card details because a converter site asks."
    ],
    "faqs": [
      {
        "q": "Is PDF to Word conversion really free here?",
        "a": "Yes — FideTV tools run in your browser at no charge and do not upload your file."
      },
      {
        "q": "Why did my converted file lose formatting?",
        "a": "PDFs store layout, not editable structure. Complex tables and columns often need manual fixing after conversion."
      }
    ],
    "related": [
      "merge-pdf-files-free",
      "check-data-usage-phone"
    ]
  },
  {
    "slug": "merge-pdf-files-free",
    "title": "How to Merge PDF Files Free",
    "category": "Tech & Tools",
    "summary": "Combine two or more PDFs into one with FideTV tools in your browser — reorder pages, download, done. No upload.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "FideTV free file tools",
        "url": "https://fidetv.online/tools"
      },
      {
        "label": "Adobe merge PDF",
        "url": "https://www.adobe.com/uk/acrobat/online/merge-pdf.html"
      }
    ],
    "steps": [
      {
        "heading": "Open Merge PDF",
        "body": "Go to fidetv.online/tools and choose Merge PDF."
      },
      {
        "heading": "Add your files",
        "body": "Select the PDFs in the order you want them, or reorder them in the tool."
      },
      {
        "heading": "Merge and download",
        "body": "Run the merge on your device and download the single combined PDF. Open it to confirm every page is present."
      }
    ],
    "notes": [
      "Your files stay on your device with FideTV tools; many other sites upload them to a server.",
      "Very large files are limited by your phone/computer memory. Split huge jobs into smaller batches."
    ],
    "faqs": [
      {
        "q": "Can I merge PDFs on my phone?",
        "a": "Yes, in your phone browser at fidetv.online/tools."
      },
      {
        "q": "Is there a file limit?",
        "a": "Only your device memory. If it fails, merge fewer files at a time."
      }
    ],
    "related": [
      "convert-pdf-to-word-free",
      "check-data-usage-phone"
    ]
  },
  {
    "slug": "check-data-usage-phone",
    "title": "How to Check Data Usage on Android and iPhone",
    "category": "Tech & Tools",
    "summary": "See which apps are eating your data: Android Settings → Network & internet, iPhone Settings → Cellular.",
    "checked": "1 January 2027",
    "sources": [
      {
        "label": "Google Pixel data usage help",
        "url": "https://support.google.com/pixelphone/answer/2819524"
      },
      {
        "label": "Apple cellular data help",
        "url": "https://support.apple.com/en-us/109323"
      }
    ],
    "steps": [
      {
        "heading": "Android",
        "body": "Open Settings → Network & internet → Internet, tap the settings icon beside your carrier to see the total, then App data usage for the per-app list. Samsung: Settings → Connections → Data usage → Mobile data usage."
      },
      {
        "heading": "iPhone",
        "body": "Open Settings → Cellular (or Mobile Data) to see the current period total and per-app usage."
      },
      {
        "heading": "Track a fresh cycle",
        "body": "On iPhone, scroll to Reset Statistics and reset on your plan renewal day — it does not reset automatically. On Android, set your billing cycle dates in the same screen."
      }
    ],
    "notes": [
      "Phone figures are estimates. Your network’s balance figure is the one that governs your plan — check it with your network code."
    ],
    "faqs": [
      {
        "q": "Which app uses the most data?",
        "a": "The per-app list in the screens above shows it, highest first. Video and social apps usually top it."
      },
      {
        "q": "How do I reduce data use?",
        "a": "Turn off auto-play video and app auto-updates on mobile data, and download on Wi-Fi where possible."
      }
    ],
    "related": [
      "check-mtn-data-balance-buy-data",
      "convert-pdf-to-word-free"
    ]
  },
{
  "category": "Business",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Is a limited company different from a business name?",
      "a": "Yes. A limited company has a separate legal identity and limited liability for shareholders; a business name is mainly the registered trading name of its proprietor or partners."
    },
    {
      "q": "Can I register without visiting a CAC office?",
      "a": "The normal route is online through the official CAC portal. Use CAC support channels if the portal asks for something you cannot resolve online."
    }
  ],
  "notes": [
    "Fees depend on matters such as share capital and can change; confirm the amount generated on the official portal before paying. Do not pay an agent's personal account for CAC fees.",
    "CAC lists a 24-working-hour service timeline for company registration, but queries or incomplete documents can take longer.",
    "Registration is not the end: keep company records updated, file annual returns and confirm your tax position with the relevant tax authority."
  ],
  "related": [
    "file-cac-annual-returns-nigeria",
    "open-business-bank-account-nigeria",
    "create-professional-invoice-nigeria"
  ],
  "slug": "register-limited-company-cac-nigeria",
  "sources": [
    {
      "label": "Corporate Affairs Commission (CAC)",
      "url": "https://cac.gov.ng/"
    },
    {
      "label": "CAC service timelines",
      "url": "https://www.cac.gov.ng/services/service-timelines"
    }
  ],
  "steps": [
    {
      "heading": "Decide that a limited company fits you: it is a separate legal person ",
      "body": "Decide that a limited company fits you: it is a separate legal person from its owners, unlike a business name. Prepare the company name, registered office address, business objects, directors, shareholders and how the shares are split."
    },
    {
      "heading": "Go to the official CAC website yourself and follow its link to the Com",
      "body": "Go to the official CAC website yourself and follow its link to the Company Registration Portal. Create your portal account with an email you control and verify it. Do not register through links sent on WhatsApp or social media."
    },
    {
      "heading": "Search for your proposed name and reserve it if it is available",
      "body": "Search for your proposed name and reserve it if it is available. Avoid names that are too similar to an existing company or that use restricted words without consent."
    },
    {
      "heading": "Start the company incorporation using the reserved name",
      "body": "Start the company incorporation using the reserved name. Enter the registered address, objects, share capital, directors, shareholders, persons with significant control and company secretary details where the form asks for them."
    },
    {
      "heading": "Upload clear copies of the identity documents, passport photographs an",
      "body": "Upload clear copies of the identity documents, passport photographs and signatures the portal requests for each director and shareholder. Make sure names and dates of birth match their official ID."
    },
    {
      "heading": "Review every page before submitting, then pay only through the payment",
      "body": "Review every page before submitting, then pay only through the payment options shown inside the official portal. Keep the payment receipt and application reference."
    },
    {
      "heading": "Watch your portal account and email for approval or a query",
      "body": "Watch your portal account and email for approval or a query. If CAC raises a query, correct exactly what was queried instead of starting a fresh application."
    },
    {
      "heading": "When approved, download and safely store the certificate of incorporat",
      "body": "When approved, download and safely store the certificate of incorporation, status report and memorandum and articles of association. You will need them for a business bank account and tax records."
    }
  ],
  "summary": "Register a private company limited by shares on the official CAC portal: reserve the name, enter directors, shareholders and share capital, upload documents, pay on the portal and download your certificate.",
  "title": "How to Register a Limited Company (Ltd) with CAC in Nigeria"
},
{
  "category": "Business",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Do I file annual returns if the business made no money?",
      "a": "Generally, registered entities still have filing duties even when dormant. Check the requirement for your entity type on the CAC portal."
    },
    {
      "q": "Can I file several missed years together?",
      "a": "The portal may let you select outstanding years and will show the total payable. Review each year carefully before paying."
    }
  ],
  "notes": [
    "An annual return is a CAC filing, not a tax return. You may still have separate tax obligations.",
    "Deadlines and required attachments differ by entity type, so follow the dates and checklist shown for your registration and get professional help for a company with complex accounts.",
    "Late filing can attract penalties and long-term default can put the registration at risk, so do not wait until you need a bank or contract document."
  ],
  "related": [
    "register-limited-company-cac-nigeria",
    "open-business-bank-account-nigeria",
    "create-professional-invoice-nigeria"
  ],
  "slug": "file-cac-annual-returns-nigeria",
  "sources": [
    {
      "label": "Corporate Affairs Commission (CAC)",
      "url": "https://cac.gov.ng/"
    },
    {
      "label": "CAC service timelines",
      "url": "https://www.cac.gov.ng/services/service-timelines"
    },
    {
      "label": "CAC schedule of fees",
      "url": "https://www.cac.gov.ng/api/download-fees"
    }
  ],
  "steps": [
    {
      "heading": "Gather your CAC registration number, current registered address, direc",
      "body": "Gather your CAC registration number, current registered address, directors or proprietors, shareholders and shareholding, and the financial information or statements the portal requests for your entity type."
    },
    {
      "heading": "Check whether any details changed during the year",
      "body": "Check whether any details changed during the year. Annual returns confirm or update the register; some changes may first need a separate post-registration filing."
    },
    {
      "heading": "Sign in through the official CAC portal, open post-registration servic",
      "body": "Sign in through the official CAC portal, open post-registration services and select annual returns for the correct company or business name."
    },
    {
      "heading": "Choose the year or years you are filing for",
      "body": "Choose the year or years you are filing for. If several years are outstanding, work through them in the order the portal presents."
    },
    {
      "heading": "Enter and review the registered office, directors, shareholders, share",
      "body": "Enter and review the registered office, directors, shareholders, share capital and other requested particulars. Attach the financial statements or supporting documents where required."
    },
    {
      "heading": "Review the fee and any late-filing penalty generated by the portal bef",
      "body": "Review the fee and any late-filing penalty generated by the portal before paying through its official payment channel."
    },
    {
      "heading": "Submit the return and download the acknowledgement and payment receipt",
      "body": "Submit the return and download the acknowledgement and payment receipt. Store them with your CAC certificate and set a reminder for the next filing."
    }
  ],
  "summary": "File your yearly CAC annual return online, update directors, shareholders and address details, pay the amount shown on the portal and keep the acknowledgement.",
  "title": "How to File CAC Annual Returns in Nigeria"
},
{
  "category": "Business",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Do I need CAC registration for a POS?",
      "a": "Requirements vary by provider, account tier and whether you are an agent or merchant. Complete the document checklist shown in the official app; registering the business also helps with banking and compliance."
    },
    {
      "q": "Who provides the cash float?",
      "a": "The agent normally provides their own float. The provider supplies the terminal and transaction platform, not your operating cash."
    }
  ],
  "notes": [
    "Moniepoint's official page states a minimum funding amount for its POS request and breaks it into caution, logistics and insurance; amounts and terminal offers can change, so rely on the figure in your app on the day you apply.",
    "Never buy a terminal from a random social-media seller or pay into a personal account. A terminal must be linked to your verified merchant or agent account.",
    "Keep your float, cash and terminal secure, never ask customers for their card PIN, and follow current Central Bank and provider rules for agent banking."
  ],
  "related": [
    "open-business-bank-account-nigeria",
    "register-limited-company-cac-nigeria",
    "create-whatsapp-business-catalogue"
  ],
  "slug": "get-pos-terminal-nigeria-moniepoint-opay",
  "sources": [
    {
      "label": "Moniepoint POS terminal",
      "url": "https://moniepoint.com/ng/point-of-sale-terminal"
    }
  ],
  "steps": [
    {
      "heading": "Decide whether you need the terminal to accept card payments for your ",
      "body": "Decide whether you need the terminal to accept card payments for your shop or to run agent services such as withdrawals and transfers. Confirm you have a fixed, verifiable business location."
    },
    {
      "heading": "Prepare your BVN, valid government ID, phone number, business details,",
      "body": "Prepare your BVN, valid government ID, phone number, business details, proof of address and CAC documents where the provider asks for them. Names should match across your records."
    },
    {
      "heading": "For Moniepoint, create or sign in to your Moniepoint business account,",
      "body": "For Moniepoint, create or sign in to your Moniepoint business account, open the POS menu and choose the option to request a new POS, then follow the instructions for the terminal offered."
    },
    {
      "heading": "For OPay, use the official OPay app or merchant channel, complete the ",
      "body": "For OPay, use the official OPay app or merchant channel, complete the required account verification level and apply for the merchant or POS service shown in your account."
    },
    {
      "heading": "Enter the correct shop address for delivery and verification",
      "body": "Enter the correct shop address for delivery and verification. Fund the account and pay the terminal, caution, logistics or insurance amount shown in the official app; confirm what each charge covers and what is refundable."
    },
    {
      "heading": "Meet the assigned officer or delivery agent, verify their identity thr",
      "body": "Meet the assigned officer or delivery agent, verify their identity through the app where possible, inspect the terminal and complete activation with your own account details."
    },
    {
      "heading": "Do a small test transaction, learn how to check transaction status and",
      "body": "Do a small test transaction, learn how to check transaction status and print or share receipts, and keep support contacts and dispute procedures where staff can find them."
    }
  ],
  "summary": "Apply for a POS terminal through the provider's own app or website, complete identity and business verification, pay only in the official channel and receive activation and training.",
  "title": "How to Get a POS Terminal in Nigeria (Moniepoint or OPay)"
},
{
  "category": "Business",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can a business name open a business account?",
      "a": "Yes, banks commonly offer accounts for registered business names, with a shorter document list than a limited company."
    },
    {
      "q": "Why does a company need a board resolution?",
      "a": "It proves the company authorised the account and identifies who may operate it and how they must sign."
    }
  ],
  "notes": [
    "Document lists, opening deposits and charges differ by bank and account type. Confirm them on the bank's official page or at a branch before transferring money.",
    "Spelling or date-of-birth differences between CAC, BVN, NIN and ID records commonly delay account opening; correct them at the source.",
    "Never share your BVN, PIN, password or one-time code with someone claiming they can fast-track the account."
  ],
  "related": [
    "register-limited-company-cac-nigeria",
    "get-pos-terminal-nigeria-moniepoint-opay",
    "open-paystack-account-nigeria"
  ],
  "slug": "open-business-bank-account-nigeria",
  "sources": [
    {
      "label": "Stanbic IBTC business current account requirements",
      "url": "https://www.stanbicibtcbank.com/nigeriabank/business/products-and-services/bank-with-us/business-bank-accounts/business-current-account"
    }
  ],
  "steps": [
    {
      "heading": "Choose the bank or licensed business fintech and ask for the current c",
      "body": "Choose the bank or licensed business fintech and ask for the current checklist for your exact registration type: business name or limited company."
    },
    {
      "heading": "Prepare your CAC certificate and status report",
      "body": "Prepare your CAC certificate and status report. A limited company should also prepare its memorandum and articles of association."
    },
    {
      "heading": "Get your business Tax ID or TIN ready and confirm the business name an",
      "body": "Get your business Tax ID or TIN ready and confirm the business name and address match your CAC records."
    },
    {
      "heading": "Prepare valid ID, BVN and passport photographs for the proprietor or f",
      "body": "Prepare valid ID, BVN and passport photographs for the proprietor or for directors, signatories and significant shareholders as the bank requests."
    },
    {
      "heading": "For a limited company, prepare a board resolution authorising the acco",
      "body": "For a limited company, prepare a board resolution authorising the account and naming the signatories and signing mandate, such as either signatory or both jointly."
    },
    {
      "heading": "Add a recent utility bill or other accepted proof of business address",
      "body": "Add a recent utility bill or other accepted proof of business address. Some banks also ask for references from existing current-account holders or sector documents such as SCUML where applicable."
    },
    {
      "heading": "Complete the bank's online or branch application, attend any address o",
      "body": "Complete the bank's online or branch application, attend any address or identity verification, and fund the account with the opening amount the bank confirms."
    },
    {
      "heading": "Test a small transfer in and out, set transaction alerts and limits, a",
      "body": "Test a small transfer in and out, set transaction alerts and limits, and keep business income separate from personal money from the first day."
    }
  ],
  "summary": "Open an account in your registered business name with your CAC documents, tax ID, identity documents, BVNs, proof of address and, for a company, a board resolution.",
  "title": "How to Open a Business Bank Account in Nigeria"
},
{
  "category": "Business",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Do I need CAC registration to use Paystack?",
      "a": "Paystack offers starter and registered business types. The documents, limits and payout account requirements differ, so choose the type that matches your real status."
    },
    {
      "q": "Why was my activation not instant?",
      "a": "Paystack may need to review documents or ask you to correct information. Watch the email linked to the account and respond through official channels."
    }
  ],
  "notes": [
    "You start in test mode; real payments require completed compliance and activation.",
    "Check current transaction fees and settlement timing on Paystack's official pricing or dashboard before pricing your products.",
    "Keep secret API keys private. Never paste them into public code, screenshots or chats."
  ],
  "related": [
    "open-business-bank-account-nigeria",
    "sell-ebook-on-selar-nigeria",
    "create-professional-invoice-nigeria"
  ],
  "slug": "open-paystack-account-nigeria",
  "sources": [
    {
      "label": "Paystack Support: How to activate your business",
      "url": "https://support.paystack.com/en/articles/2125506"
    }
  ],
  "steps": [
    {
      "heading": "Go to Paystack's official website yourself and create an account with ",
      "body": "Go to Paystack's official website yourself and create an account with your legal name, business email and a strong password. Verify your email."
    },
    {
      "heading": "Confirm your legal business name, country and business type",
      "body": "Confirm your legal business name, country and business type. Choose a starter business if you are not registered, or a registered business if you have CAC registration."
    },
    {
      "heading": "Open the Compliance page and complete each section shown",
      "body": "Open the Compliance page and complete each section shown. Starter businesses complete profile, contact, owner and account sections; registered businesses complete profile, contact, account and documents sections."
    },
    {
      "heading": "Enter accurate business description, industry, contact details and add",
      "body": "Enter accurate business description, industry, contact details and address. For the owner section, provide the identity and address information Paystack requests."
    },
    {
      "heading": "Add the payout bank account",
      "body": "Add the payout bank account. A starter business uses a personal account, while a registered business must provide a corporate account in the same name as its registration document."
    },
    {
      "heading": "Upload clear, current documents where requested and save each section ",
      "body": "Upload clear, current documents where requested and save each section until the compliance checks are complete."
    },
    {
      "heading": "Select Activate Business",
      "body": "Select Activate Business. If Paystack's review team emails you about a document or detail, correct it through the dashboard rather than opening duplicate accounts."
    },
    {
      "heading": "Test in test mode first, then make one small live payment and confirm ",
      "body": "Test in test mode first, then make one small live payment and confirm the settlement and receipt before sharing payment links or integrating checkout."
    }
  ],
  "summary": "Create a Paystack business, complete the compliance sections for a starter or registered business, add your payout bank account and activate live payments.",
  "title": "How to Open and Activate a Paystack Account in Nigeria"
},
{
  "category": "Business",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Do I need a website to sell on Selar?",
      "a": "No. Selar provides the product page and checkout; you share the link where your audience already is."
    },
    {
      "q": "Can buyers pay in naira?",
      "a": "Selar supports local-currency selling for supported countries. Confirm the currencies and payment methods shown for your account during setup."
    }
  ],
  "notes": [
    "Confirm Selar's current plan, transaction fees and payout timing in your dashboard before setting your final price.",
    "Only sell work you own or have the right to sell. Downloadable files can be copied, so do not promise buyers that sharing is impossible.",
    "Do not share your Selar password with marketers or affiliates; use official affiliate or team features where available."
  ],
  "related": [
    "open-paystack-account-nigeria",
    "create-whatsapp-business-catalogue",
    "create-google-business-profile-nigeria"
  ],
  "slug": "sell-ebook-on-selar-nigeria",
  "sources": [
    {
      "label": "Selar: How it works",
      "url": "https://selar.com/how-it-works"
    },
    {
      "label": "Selar blog: Selling ebooks on Selar",
      "url": "https://selar.com/blog/how-nigerians-are-making-money-selling-ebooks-on-selar/"
    }
  ],
  "steps": [
    {
      "heading": "Finish and proofread the ebook, export a clean PDF and check every pag",
      "body": "Finish and proofread the ebook, export a clean PDF and check every page, link and image on a phone. Prepare a clear cover image and a short description of who the book helps."
    },
    {
      "heading": "Create your Selar account through the official Selar website and compl",
      "body": "Create your Selar account through the official Selar website and complete your seller or store profile with your real name or brand, photo and bio."
    },
    {
      "heading": "Add your payout bank details and preferred selling currencies in setti",
      "body": "Add your payout bank details and preferred selling currencies in settings. Double-check the account name and number before saving."
    },
    {
      "heading": "Choose Add Product and select the ebook or digital product type",
      "body": "Choose Add Product and select the ebook or digital product type. Enter the title, description, cover image and price."
    },
    {
      "heading": "Upload the ebook file and choose whether buyers can download it or rea",
      "body": "Upload the ebook file and choose whether buyers can download it or read it online, based on the options Selar presents and how you want to protect the file."
    },
    {
      "heading": "Preview the product page as a buyer",
      "body": "Preview the product page as a buyer. Check the title, price, cover, description and delivery setting, then publish it."
    },
    {
      "heading": "Copy the product or store link and share it on your website and social",
      "body": "Copy the product or store link and share it on your website and social pages. Make one test purchase or ask a trusted person to test checkout and delivery."
    },
    {
      "heading": "Watch orders and payouts in the dashboard, answer buyer questions prom",
      "body": "Watch orders and payouts in the dashboard, answer buyer questions promptly and update the file or description when you release a corrected edition."
    }
  ],
  "summary": "Create a Selar account, add payout details, upload your ebook as a downloadable or read-online product, set the price and share the product link.",
  "title": "How to Sell an Ebook on Selar in Nigeria"
},
{
  "category": "Business",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I list services, not only physical products?",
      "a": "Yes. A service can be listed with an image, name, description and price or starting price where appropriate."
    },
    {
      "q": "Why is my item not showing?",
      "a": "It may still be under review or may have been rejected. Open the item in the catalogue to see its status and correct the photo or details if needed."
    }
  ],
  "notes": [
    "Each item needs a unique title, at least one image and a country of origin; price and description are optional but usually help customers decide.",
    "Items are reviewed against WhatsApp commerce rules and may not appear until approved. Do not list prohibited or misleading products.",
    "A catalogue does not replace good order records. Confirm availability, delivery and payment in chat and keep your own sales record."
  ],
  "related": [
    "create-google-business-profile-nigeria",
    "sell-ebook-on-selar-nigeria",
    "get-pos-terminal-nigeria-moniepoint-opay"
  ],
  "slug": "create-whatsapp-business-catalogue",
  "sources": [
    {
      "label": "WhatsApp Business catalogue guide",
      "url": "https://convertchat.co/blog/whatsapp-business-catalog"
    }
  ],
  "steps": [
    {
      "heading": "Install or open the official WhatsApp Business app and complete your b",
      "body": "Install or open the official WhatsApp Business app and complete your business profile: name, category, description, address or service area, opening hours, email and website."
    },
    {
      "heading": "Open Tools and tap Catalog",
      "body": "Open Tools and tap Catalog. On some versions, the catalogue is under Settings and Business tools."
    },
    {
      "heading": "Tap Add new item and add clear photos or videos of the real product or",
      "body": "Tap Add new item and add clear photos or videos of the real product or service. Use your own images where possible."
    },
    {
      "heading": "Enter a unique product or service name that customers would naturally ",
      "body": "Enter a unique product or service name that customers would naturally search for or ask about."
    },
    {
      "heading": "Select the country of origin, then add the price, sale price if any, d",
      "body": "Select the country of origin, then add the price, sale price if any, description, website link and product code where relevant."
    },
    {
      "heading": "Save the item and wait for WhatsApp review",
      "body": "Save the item and wait for WhatsApp review. Repeat for your best-selling items first instead of uploading poor photos for everything at once."
    },
    {
      "heading": "Group related items into collections, such as best sellers or a servic",
      "body": "Group related items into collections, such as best sellers or a service category, if collections are available in your app."
    },
    {
      "heading": "Share the catalogue or individual item link in chats and on your socia",
      "body": "Share the catalogue or individual item link in chats and on your social pages, and update prices and availability whenever they change."
    }
  ],
  "summary": "Add products or services with photos, names, prices and descriptions to your WhatsApp Business profile so customers can browse and enquire inside chat.",
  "title": "How to Create a WhatsApp Business Catalogue"
},
{
  "category": "Business",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Is Google Business Profile free?",
      "a": "Creating and verifying a profile is free. Google may offer separate paid advertising, but you do not need it to have a profile."
    },
    {
      "q": "Why can I not edit my profile?",
      "a": "You may be signed into the wrong Google Account or the profile may not be verified or claimed by you yet."
    }
  ],
  "notes": [
    "Do not create duplicate profiles for the same business or stuff keywords and locations into the business name; this can cause suspension.",
    "A home-based business should consider using a service area instead of publishing a private home address.",
    "Nobody can guarantee a top Maps ranking for a fee. Keep information accurate and earn genuine reviews."
  ],
  "related": [
    "create-whatsapp-business-catalogue",
    "register-limited-company-cac-nigeria",
    "sell-ebook-on-selar-nigeria"
  ],
  "slug": "create-google-business-profile-nigeria",
  "sources": [
    {
      "label": "Google Business Profile Help: Verify your business",
      "url": "https://support.google.com/business/answer/7107242?hl=en-gb"
    },
    {
      "label": "Google Business Profile Help: Edit your profile",
      "url": "https://support.google.com/business/answer/3039617?hl=en"
    }
  ],
  "steps": [
    {
      "heading": "Sign in with a Google Account the business controls",
      "body": "Sign in with a Google Account the business controls. Search Google for your business name and city to see whether a profile already exists."
    },
    {
      "heading": "If it exists and you do not control it, claim it",
      "body": "If it exists and you do not control it, claim it. If it does not exist, add the business through Google Search or Maps."
    },
    {
      "heading": "Enter the real business name exactly as customers know it, choose the ",
      "body": "Enter the real business name exactly as customers know it, choose the closest primary category and add other categories only where they truly apply."
    },
    {
      "heading": "Add the address if customers visit you, or your service area if you tr",
      "body": "Add the address if customers visit you, or your service area if you travel to customers. Add phone, website, opening hours and a clear description of what you offer."
    },
    {
      "heading": "Complete the verification method Google offers for your profile, such ",
      "body": "Complete the verification method Google offers for your profile, such as video, phone, text, email or postcard where available. Verification methods are set by Google and cannot simply be swapped."
    },
    {
      "heading": "Wait for Google's review",
      "body": "Wait for Google's review. Google says verification review can take up to five business days after the steps are completed."
    },
    {
      "heading": "After verification, add real photos of your premises, team, products o",
      "body": "After verification, add real photos of your premises, team, products or completed work, list services and keep hours updated for holidays."
    },
    {
      "heading": "Reply politely to reviews, correct wrong information quickly and add t",
      "body": "Reply politely to reviews, correct wrong information quickly and add trusted managers instead of sharing your Google password."
    }
  ],
  "summary": "Add or claim your business on Google Search and Maps, verify ownership and keep your name, category, hours, phone, photos and services accurate.",
  "title": "How to Create a Google Business Profile in Nigeria"
},
{
  "category": "Business",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Should I add VAT to every invoice?",
      "a": "Only if your business and the supply are within the VAT rules. Check your status instead of copying another business's invoice."
    },
    {
      "q": "Is an invoice the same as a receipt?",
      "a": "No. An invoice requests payment; a receipt confirms payment was received."
    }
  ],
  "notes": [
    "Not every small business has the same VAT duty. Confirm whether you must register, charge and file VAT with the Nigeria Revenue Service or a qualified tax adviser.",
    "A VAT invoice should include the supplier's Tax ID, invoice number, supplier name and address, registration number where applicable, date of supply, client name, gross amount and VAT charged and rate.",
    "Agree scope, price and payment terms before work starts; an invoice alone does not fix a vague agreement."
  ],
  "related": [
    "open-paystack-account-nigeria",
    "open-business-bank-account-nigeria",
    "register-limited-company-cac-nigeria"
  ],
  "slug": "create-professional-invoice-nigeria",
  "sources": [
    {
      "label": "Nigeria Revenue Service: Value Added Tax",
      "url": "https://www.nrs.gov.ng/tax-services/value-added-tax"
    }
  ],
  "steps": [
    {
      "heading": "Put your business name, address, phone, email, CAC registration number",
      "body": "Put your business name, address, phone, email, CAC registration number where applicable and Tax ID at the top of the invoice."
    },
    {
      "heading": "Give the invoice a unique sequential number and the invoice or supply ",
      "body": "Give the invoice a unique sequential number and the invoice or supply date. Do not reuse numbers for different sales."
    },
    {
      "heading": "Add the client's correct name and address",
      "body": "Add the client's correct name and address. For business clients, include their tax details if they provide them and your records require them."
    },
    {
      "heading": "List each product or service on its own line with a clear description,",
      "body": "List each product or service on its own line with a clear description, quantity, unit price and line total."
    },
    {
      "heading": "Show the subtotal, any agreed discount and delivery or other charges s",
      "body": "Show the subtotal, any agreed discount and delivery or other charges separately so the client can follow the calculation."
    },
    {
      "heading": "If you are required to charge VAT, show the VAT rate and amount separa",
      "body": "If you are required to charge VAT, show the VAT rate and amount separately. The Nigeria Revenue Service states the standard VAT rate is 7.5 percent, with some supplies zero-rated or exempt."
    },
    {
      "heading": "Show the grand total in figures, payment due date and the exact busine",
      "body": "Show the grand total in figures, payment due date and the exact business bank account or payment link to use."
    },
    {
      "heading": "Send the invoice as a PDF, keep a copy with the contract or delivery e",
      "body": "Send the invoice as a PDF, keep a copy with the contract or delivery evidence and mark it paid only after the money reflects."
    }
  ],
  "summary": "Create a clear, sequential invoice with your business and tax details, client name, itemised work, totals, VAT treatment where applicable and payment instructions.",
  "title": "How to Create a Professional Invoice in Nigeria"
},
{
  "category": "Jobs & CV",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Should I include a photo on my CV?",
      "a": "Only if the employer asks for one or it is normal for that specific role. Your skills and evidence matter more for most jobs."
    },
    {
      "q": "What if I have no work experience?",
      "a": "Use NYSC, SIWES, school projects, volunteering, leadership roles and personal projects, and show concrete results from each."
    }
  ],
  "notes": [
    "Never invent a degree, grade, employer, certificate or skill. Employers can verify documents and test claimed skills.",
    "One page is enough for many new graduates; two pages are acceptable when the extra content is relevant.",
    "Name the file clearly, for example with your name and CV, and keep the phone and email active throughout the recruitment."
  ],
  "related": [
    "create-linkedin-profile-nigeria",
    "apply-federal-civil-service-jobs-nigeria",
    "apply-3mtt-nigeria"
  ],
  "slug": "write-cv-nigeria-graduate",
  "sources": [
    {
      "label": "National Careers Service: How to write a CV",
      "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
    }
  ],
  "steps": [
    {
      "heading": "Read the job advert first and note the exact skills, tools, qualificat",
      "body": "Read the job advert first and note the exact skills, tools, qualification and experience the employer asks for."
    },
    {
      "heading": "Start with your full name, phone number, professional email, city and ",
      "body": "Start with your full name, phone number, professional email, city and state, and a LinkedIn or portfolio link if it is current. Do not put your full home address."
    },
    {
      "heading": "Write a three- or four-line summary saying your field, strongest relev",
      "body": "Write a three- or four-line summary saying your field, strongest relevant skills, one piece of proof and the kind of role you want."
    },
    {
      "heading": "As a recent graduate, put education near the top: qualification, insti",
      "body": "As a recent graduate, put education near the top: qualification, institution, dates and grade or class if it helps or the employer asks for it."
    },
    {
      "heading": "Add NYSC, SIWES, internships, volunteering, freelance and part-time wo",
      "body": "Add NYSC, SIWES, internships, volunteering, freelance and part-time work, most recent first. For each role, use short bullets that show what you did and the result."
    },
    {
      "heading": "Add a projects section if your work experience is light",
      "body": "Add a projects section if your work experience is light. Describe the problem, tools used and what you built or improved, with a working link where appropriate."
    },
    {
      "heading": "List specific skills you can demonstrate, such as software, languages,",
      "body": "List specific skills you can demonstrate, such as software, languages, equipment or methods. Remove vague claims you cannot explain in an interview."
    },
    {
      "heading": "Tailor the CV to each application, keep the layout clean and readable,",
      "body": "Tailor the CV to each application, keep the layout clean and readable, proofread names and dates, and save as PDF unless the employer asks for another format."
    }
  ],
  "summary": "Write a focused one- or two-page CV with contact details, a short summary, education, experience, projects and skills matched to the job advert.",
  "title": "How to Write a CV as a Nigerian Graduate"
},
{
  "category": "Jobs & CV",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Should Open to Work be public?",
      "a": "Use the public frame if you want everyone to know. Choose recruiters only if you are employed and want a more discreet search."
    },
    {
      "q": "Can students and corps members use LinkedIn?",
      "a": "Yes. Add your school, course, SIWES, NYSC placement, projects and skills you are building."
    }
  ],
  "notes": [
    "Keep dates, titles and qualifications consistent with your CV and certificates.",
    "Do not pay anyone who promises a job through LinkedIn messages, and move applications to the employer's official careers page where possible.",
    "Do not publish your full home address, BVN, NIN, bank details or identity documents on your profile."
  ],
  "related": [
    "write-cv-nigeria-graduate",
    "apply-3mtt-nigeria",
    "apply-federal-civil-service-jobs-nigeria"
  ],
  "slug": "create-linkedin-profile-nigeria",
  "sources": [
    {
      "label": "LinkedIn profile guidance for Nigerian job seekers",
      "url": "https://techfaculty.ng/blog/linkedin-profile-tips-nigeria"
    }
  ],
  "steps": [
    {
      "heading": "Create the account with your real name and an email you check often",
      "body": "Create the account with your real name and an email you check often. Use a strong, unique password and turn on extra account security where available."
    },
    {
      "heading": "Add a recent, clear head-and-shoulders photo with good light and a pla",
      "body": "Add a recent, clear head-and-shoulders photo with good light and a plain background. Add a simple banner related to your field if you have one."
    },
    {
      "heading": "Write a headline with the role you want and two or three key skills, f",
      "body": "Write a headline with the role you want and two or three key skills, for example your target title, main tools and area of strength. Avoid only writing graduate or seeking opportunities."
    },
    {
      "heading": "Set your correct city and country",
      "body": "Set your correct city and country. If you can relocate or work remotely, reflect that in your job preferences rather than using a false location."
    },
    {
      "heading": "Write an About section in short paragraphs: what you do, proof or achi",
      "body": "Write an About section in short paragraphs: what you do, proof or achievements, tools and skills, and the roles you want."
    },
    {
      "heading": "Add experience, NYSC, SIWES, internships, volunteering and freelance w",
      "body": "Add experience, NYSC, SIWES, internships, volunteering and freelance work with dates and result-focused bullets. Add education, licences, certifications and projects."
    },
    {
      "heading": "Add skills that match the jobs you want and pin the most relevant ones",
      "body": "Add skills that match the jobs you want and pin the most relevant ones. Customise your profile URL to a clean version of your name and put it on your CV."
    },
    {
      "heading": "Turn on Open to Work if you are job hunting and choose whether all mem",
      "body": "Turn on Open to Work if you are job hunting and choose whether all members or only recruiters can see it. Then connect with people in your field and engage genuinely."
    }
  ],
  "summary": "Build a LinkedIn profile recruiters can find: clear photo, keyword headline, honest About section, experience with results, skills, location and Open to Work settings.",
  "title": "How to Create a Strong LinkedIn Profile in Nigeria"
},
{
  "category": "Jobs & CV",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I apply for several FCSC vacancies at once?",
      "a": "Follow the current advert. FCSC vacancy pages have instructed eligible applicants to submit an application for only one available position."
    },
    {
      "q": "What if a blog says the portal is open?",
      "a": "Verify it on the Commission's official website and portal first. Do not upload NIN, BVN or documents to a lookalike site."
    }
  ],
  "notes": [
    "Recruitment windows open and close. A vacancy page showing old posts does not prove a new application window is open; rely on a current official advert.",
    "Do not pay for forms, shortlisting, test slots, appointment letters or a guaranteed federal job. Treat such offers as scams.",
    "Uniformed services, agencies and parastatals may run separate recruitment on their own official portals, so check who is actually recruiting."
  ],
  "related": [
    "write-cv-nigeria-graduate",
    "create-linkedin-profile-nigeria",
    "apply-3mtt-nigeria"
  ],
  "slug": "apply-federal-civil-service-jobs-nigeria",
  "sources": [
    {
      "label": "Federal Civil Service Commission recruitment vacancies",
      "url": "https://recruitment.fedcivilservice.gov.ng/vacancies"
    }
  ],
  "steps": [
    {
      "heading": "Confirm there is a real recruitment exercise",
      "body": "Confirm there is a real recruitment exercise. Check the Federal Civil Service Commission's official channels and the advert's closing date before creating any account."
    },
    {
      "heading": "Type the official recruitment portal address yourself instead of follo",
      "body": "Type the official recruitment portal address yourself instead of following forwarded links. Check that the domain is the Commission's recruitment domain."
    },
    {
      "heading": "Read every vacancy carefully: ministry or agency, job title, grade lev",
      "body": "Read every vacancy carefully: ministry or agency, job title, grade level, qualification, professional requirements and any location or experience condition."
    },
    {
      "heading": "Prepare clear scans of your certificates, NYSC discharge or exemption ",
      "body": "Prepare clear scans of your certificates, NYSC discharge or exemption where required, birth record or age declaration, local government identification and other documents named in the advert."
    },
    {
      "heading": "Create your account with an active email and phone number, complete yo",
      "body": "Create your account with an active email and phone number, complete your personal and education details exactly as they appear on your documents."
    },
    {
      "heading": "Apply for only one position where the portal or advert states that rul",
      "body": "Apply for only one position where the portal or advert states that rule. Choose the vacancy that best matches your qualification rather than applying everywhere."
    },
    {
      "heading": "Upload readable documents in the requested format, review the full app",
      "body": "Upload readable documents in the requested format, review the full application and submit before the deadline. Save screenshots, your application reference and confirmation email."
    },
    {
      "heading": "Monitor the official portal and your email for shortlist, test or inte",
      "body": "Monitor the official portal and your email for shortlist, test or interview notices. Prepare using the duties and requirements in the original advert."
    }
  ],
  "summary": "Wait for an official FCSC advert, apply for one suitable vacancy on the official recruitment portal, upload clear documents and ignore anyone selling forms or slots.",
  "title": "How to Apply for Federal Civil Service Jobs in Nigeria"
},
{
  "category": "Jobs & CV",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Do I need a degree or previous tech experience?",
      "a": "Some tracks welcome beginners and recent announcements have not required a degree, but each cohort or partner track can set its own conditions. Read the current portal notice."
    },
    {
      "q": "I applied in an earlier cohort. Should I register again?",
      "a": "First try signing in with your original email and follow the dashboard instructions, so you do not create duplicate records."
    }
  ],
  "notes": [
    "3MTT is a free government tech-skills programme. Do not pay a registration, acceptance or fast-track fee to anyone.",
    "Registering does not guarantee selection, a scholarship or a job. Cohort dates, tracks and partner arrangements change, so follow your dashboard.",
    "Budget for your own data, transport and meals unless the official notice for your cohort says otherwise."
  ],
  "related": [
    "write-cv-nigeria-graduate",
    "create-linkedin-profile-nigeria",
    "apply-federal-civil-service-jobs-nigeria"
  ],
  "slug": "apply-3mtt-nigeria",
  "sources": [
    {
      "label": "3MTT application guidance",
      "url": "https://naijasabi.com.ng/3mtt-portal-login-fellow-application-2026-how-to-apply/"
    },
    {
      "label": "Punch: FG and Google 3MTT scholarships",
      "url": "https://punchng.com/?p=2339489"
    }
  ],
  "steps": [
    {
      "heading": "Start from the official 3MTT website linked by NITDA or the Federal Mi",
      "body": "Start from the official 3MTT website linked by NITDA or the Federal Ministry of Communications, Innovation and Digital Economy. Check which cohort or track is currently accepting applications."
    },
    {
      "heading": "Choose the fellow or learner application route and create your account",
      "body": "Choose the fellow or learner application route and create your account with an email address and phone number you actively use."
    },
    {
      "heading": "Complete identity verification only on the official application pages ",
      "body": "Complete identity verification only on the official application pages the portal sends you to. Never send your NIN, BVN, password or one-time code to an agent on social media."
    },
    {
      "heading": "Fill in your personal details, education, current skills, work experie",
      "body": "Fill in your personal details, education, current skills, work experience, state of residence and learning preferences accurately."
    },
    {
      "heading": "Choose a technical track that matches the work you want, such as softw",
      "body": "Choose a technical track that matches the work you want, such as software development, data, cybersecurity, cloud, product, design or quality assurance where offered."
    },
    {
      "heading": "Complete every onboarding task, foundation course, interest test or en",
      "body": "Complete every onboarding task, foundation course, interest test or entry assessment shown on your dashboard. Incomplete onboarding can stop you being considered."
    },
    {
      "heading": "Save your login details securely and check your dashboard and email fo",
      "body": "Save your login details securely and check your dashboard and email for matching, screening, training or scholarship updates."
    },
    {
      "heading": "If selected, attend orientation and training as instructed, complete p",
      "body": "If selected, attend orientation and training as instructed, complete projects and assessments and keep evidence of your work for your CV and LinkedIn profile."
    }
  ],
  "summary": "Register as a 3MTT fellow through the official portal, verify your identity, complete onboarding and assessments, choose a learning track and monitor your dashboard.",
  "title": "How to Apply for 3MTT in Nigeria"
},
{
  "category": "Home & Utilities",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Why does my keypad show nothing?",
      "a": "It may need batteries, mains power or to be closer to and paired with the meter. Follow the manual for your model and avoid plugging it into an inverter socket while loading or checking if your DisCo warns against that."
    },
    {
      "q": "Will typing a wrong balance code remove my units?",
      "a": "A display code should not consume units, but stop guessing and use the correct code for your meter model."
    }
  ],
  "notes": [
    "Balance codes vary by brand and model, and the same code can mean something else on another meter. Your DisCo's guide for your exact meter is the final authority.",
    "Do not climb a pole or open a sealed meter box to read a balance. Use the indoor unit or ask the DisCo for help.",
    "If units fall rapidly with appliances off, switch off safely at the breaker and contact your DisCo or a qualified electrician to check for a fault or unauthorised connection."
  ],
  "related": [
    "save-electricity-at-home-nigeria",
    "change-cooking-gas-cylinder-safely"
  ],
  "slug": "check-prepaid-meter-balance-nigeria",
  "sources": [
    {
      "label": "Prepaid meter help and balance codes",
      "url": "https://www.enapoint.com/prepaid-meter-help"
    }
  ],
  "steps": [
    {
      "heading": "Look at the meter or indoor customer interface unit first",
      "body": "Look at the meter or indoor customer interface unit first. Many meters scroll through screens and show remaining units in kWh without any code."
    },
    {
      "heading": "Find the meter brand on the keypad and the first digits of your meter ",
      "body": "Find the meter brand on the keypad and the first digits of your meter number on the meter, bill or vending receipt. The correct balance code depends on the meter type."
    },
    {
      "heading": "For common examples, meters starting with 45 often use 009 then Enter,",
      "body": "For common examples, meters starting with 45 often use 009 then Enter, meters starting with 04 often use #009#, meters starting with 62 often use 801 then Enter, and meters starting with 95 often use 019 then Enter."
    },
    {
      "heading": "Type the code on the indoor keypad, press Enter and read the kWh figur",
      "body": "Type the code on the indoor keypad, press Enter and read the kWh figure. For example, 35.6 means 35.6 units of electricity remain, not 35.6 naira."
    },
    {
      "heading": "If the code gives an error, do not keep guessing random codes",
      "body": "If the code gives an error, do not keep guessing random codes. Check the manual for your exact model or contact your distribution company with your meter number."
    },
    {
      "heading": "Write down the balance at the same time on two days to estimate daily ",
      "body": "Write down the balance at the same time on two days to estimate daily use. Divide units left by average daily use to estimate how many days remain."
    },
    {
      "heading": "Buy and load a new token before the balance reaches zero, especially i",
      "body": "Buy and load a new token before the balance reaches zero, especially if your indoor unit needs mains power or fresh batteries to communicate with the meter."
    }
  ],
  "summary": "Read the units left on your meter or indoor keypad using the balance code for your meter brand or meter-number prefix, and know when to ask your DisCo for help.",
  "title": "How to Check Your Prepaid Meter Balance in Nigeria"
},
{
  "category": "Home & Utilities",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I keep the cylinder inside a closed kitchen cabinet?",
      "a": "Avoid unventilated enclosed spaces. Keep it upright in a ventilated spot away from heat, following local safety guidance and your supplier's instructions."
    },
    {
      "q": "What flame colour should I expect?",
      "a": "A steady blue flame is normal for many cookers. Persistent yellow, lifting or noisy flames can signal a problem; stop and get the cooker checked."
    }
  ],
  "notes": [
    "Never use a match, lighter or candle to search for a gas leak. Use soapy water only.",
    "If you smell gas, do not switch lights or appliances on or off. Close the valve if safe, ventilate, leave the area and call emergency services on 112 or your gas supplier from outside.",
    "If bubbles continue after reseating the regulator, close the valve and do not cook. Replace the faulty hose or regulator or take the cylinder to a licensed gas plant or qualified technician."
  ],
  "related": [
    "check-prepaid-meter-balance-nigeria",
    "save-electricity-at-home-nigeria"
  ],
  "slug": "change-cooking-gas-cylinder-safely",
  "sources": [
    {
      "label": "Connecting a gas cylinder, regulator, hose and cooker safely",
      "url": "https://www.busivelgroup.com/news/how-to-connect-gas-cylinder-regulator-hose"
    },
    {
      "label": "Gas cylinder danger signs and leak test",
      "url": "https://9jatoday.com/22-gas-cylinder-danger-signs-to-watch-out-for/"
    }
  ],
  "steps": [
    {
      "heading": "Turn off all cooker knobs",
      "body": "Turn off all cooker knobs. Close the old cylinder valve fully by hand and make sure there are no candles, matches, cigarettes or other flames nearby."
    },
    {
      "heading": "Open doors and windows for ventilation",
      "body": "Open doors and windows for ventilation. Inspect the replacement cylinder: do not use it if it is badly rusted, dented, bulging, leaking, has a damaged valve or looks overdue for testing."
    },
    {
      "heading": "Remove the regulator gently following its design",
      "body": "Remove the regulator gently following its design. Do not force it, strike it or use tools that could spark or damage the valve."
    },
    {
      "heading": "Stand the full cylinder upright on a firm, level surface in a ventilat",
      "body": "Stand the full cylinder upright on a firm, level surface in a ventilated place away from heat. Secure it so it cannot fall, and never lay it on its side for use."
    },
    {
      "heading": "Check the regulator seal and hose",
      "body": "Check the regulator seal and hose. Replace cracked, hard, swollen or loose hoses and damaged regulators before connecting."
    },
    {
      "heading": "Fit the regulator to the cylinder valve exactly as its manufacturer in",
      "body": "Fit the regulator to the cylinder valve exactly as its manufacturer instructs. Some screw on and some clip or push on; it should seat firmly without force."
    },
    {
      "heading": "With cooker knobs still off, open the cylinder valve slowly",
      "body": "With cooker knobs still off, open the cylinder valve slowly. Brush soapy water over the valve, regulator joint, hose ends and cooker inlet. Growing bubbles mean a leak."
    },
    {
      "heading": "If there are no bubbles and no gas smell, light the burner according t",
      "body": "If there are no bubbles and no gas smell, light the burner according to the cooker instructions and check for a steady flame. After cooking, turn off the cooker knobs and close the cylinder valve."
    }
  ],
  "summary": "Turn everything off, fit the regulator without force, keep the cylinder upright and ventilated, and do a soapy-water leak test before lighting the cooker.",
  "title": "How to Change a Cooking Gas Cylinder Safely"
},
{
  "category": "Home & Utilities",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Which appliances usually use the most units?",
      "a": "Appliances that make heat or cooling, such as water heaters, irons, kettles, electric cookers, air conditioners and old freezers, usually use far more than bulbs and fans."
    },
    {
      "q": "Does unplugging chargers really help?",
      "a": "One charger is small, but many standby devices together add up over a month. Switching them off also reduces heat and wear."
    }
  ],
  "notes": [
    "Do not overload extension boxes or use damaged cables to save money. Electrical faults can cause fire and waste more power.",
    "A faulty freezer, water heater or unauthorised connection can drain units quickly; use a qualified electrician or your DisCo to investigate abnormal use.",
    "Savings depend on your tariff band, appliances and habits, so measure your own meter rather than trusting a promised percentage."
  ],
  "related": [
    "check-prepaid-meter-balance-nigeria",
    "change-cooking-gas-cylinder-safely"
  ],
  "slug": "save-electricity-at-home-nigeria",
  "sources": [
    {
      "label": "Singapore Energy Market Authority: Energy-saving habits",
      "url": "https://www.ema.gov.sg/news-events/news/feature-stories/2025/powering-down-for-a-greener-singapore-tomorrow"
    },
    {
      "label": "Fairfax County: Energy saving tips",
      "url": "https://www.fairfaxcounty.gov/environment-energy-coordination/node/178"
    }
  ],
  "steps": [
    {
      "heading": "Record your prepaid meter balance at the same time each day for a week",
      "body": "Record your prepaid meter balance at the same time each day for a week. Note when you use the iron, kettle, water heater, freezer and air conditioner so you can see what consumes the most units."
    },
    {
      "heading": "Replace the most-used bulbs with good-quality LED bulbs and turn light",
      "body": "Replace the most-used bulbs with good-quality LED bulbs and turn lights off in empty rooms. Use daylight where it is safe and practical."
    },
    {
      "heading": "Switch off televisions, decoders, chargers, computers and other standb",
      "body": "Switch off televisions, decoders, chargers, computers and other standby loads at the socket when not in use, or group them on one switchable extension you can turn off."
    },
    {
      "heading": "Use heat-making appliances deliberately: boil only the water you need,",
      "body": "Use heat-making appliances deliberately: boil only the water you need, iron clothes in batches, avoid leaving the water heater on and do not use an electric cooker longer than necessary."
    },
    {
      "heading": "Set air conditioning to a comfortable but not excessively cold tempera",
      "body": "Set air conditioning to a comfortable but not excessively cold temperature, clean filters, close doors and windows while it runs and use a fan to circulate cool air."
    },
    {
      "heading": "Check fridge and freezer door seals, avoid overfilling or leaving door",
      "body": "Check fridge and freezer door seals, avoid overfilling or leaving doors open, let hot food cool before refrigerating and keep the appliance away from direct heat."
    },
    {
      "heading": "Wash full loads where practical, use cold or warm water when suitable ",
      "body": "Wash full loads where practical, use cold or warm water when suitable and air-dry clothes instead of using a dryer."
    },
    {
      "heading": "Review your daily units again after two weeks",
      "body": "Review your daily units again after two weeks. Keep the changes that saved units without making the home unsafe or uncomfortable."
    }
  ],
  "summary": "Cut prepaid units by tracking daily use, switching to LED bulbs, unplugging standby loads, managing cooling and heat appliances and fixing fridge and wiring waste.",
  "title": "How to Save Electricity at Home in Nigeria"
},
{
  "category": "Money & Banks",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I check from a different phone number?",
      "a": "No. Zenith says to dial from your alert phone number. If you changed numbers, update your details with the bank first."
    },
    {
      "q": "Do I need data?",
      "a": "No. *966# EazyBanking works over USSD on a basic phone, as long as you have network signal."
    }
  ],
  "notes": [
    "A small USSD session fee may be taken from your airtime by your network; check the prompt before you confirm.",
    "Never tell anyone your PIN, password or one-time code. Zenith staff do not need them to check your balance for you."
  ],
  "related": [
    "check-stanbic-ibtc-balance-ussd",
    "buy-airtime-with-bank-ussd"
  ],
  "slug": "check-zenith-bank-balance-ussd",
  "sources": [
    {
      "label": "Zenith Bank customer service",
      "url": "https://www.zenithbank.com/customer-service"
    }
  ],
  "steps": [
    {
      "body": "Put the SIM for the phone number linked to your Zenith account in your phone. USSD banking is tied to that number, so another line will not show the account.",
      "heading": "Use your alert number"
    },
    {
      "body": "Dial *966*00# and press call. Follow any prompt on screen and enter your USSD PIN only if Zenith asks for it in that session.",
      "heading": "Dial the balance code"
    },
    {
      "body": "Your balance is shown on screen. Note it privately and end the session; do not screenshot and share it with anyone who asks.",
      "heading": "Read and close the session"
    },
    {
      "body": "If the code does not go through, sign in to the Zenith mobile app or internet banking from a device you trust, or contact Zenith through its official customer-service page.",
      "heading": "Try the app if USSD fails"
    }
  ],
  "summary": "Dial *966*00# from the phone number Zenith has for your alerts to see your balance without internet data.",
  "title": "How to Check Your Zenith Bank Balance with USSD"
},
{
  "category": "Money & Banks",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "What is Stanbic IBTC's general USSD code?",
      "a": "*909#. It covers services such as airtime and data purchase, transfers and balance enquiry."
    },
    {
      "q": "Why does the code reject my number?",
      "a": "The line may not be the one registered on the account, or USSD may not be set up yet. Confirm your registered number with the bank."
    }
  ],
  "notes": [
    "Keep your USSD PIN to yourself and shield the screen in public places.",
    "If the balance looks wrong, check recent transactions in the app before repeating the USSD session."
  ],
  "related": [
    "check-zenith-bank-balance-ussd",
    "check-fidelity-bank-balance-ussd"
  ],
  "slug": "check-stanbic-ibtc-balance-ussd",
  "sources": [
    {
      "label": "Stanbic IBTC e-channels FAQs",
      "url": "https://www.stanbicibtcbank.com/nigeriabank/personal/help/General-FAQs/echannels/frequently-asked-questions-echannels"
    },
    {
      "label": "Stanbic IBTC USSD banking",
      "url": "https://www.stanbicibtcbank.com/nigeriabank/personal/ways-to-bank/self-service-banking/ussd-banking"
    }
  ],
  "steps": [
    {
      "body": "Use the phone number Stanbic IBTC has on your account. If you have not set up USSD, dial *909*11*1# and follow the prompts to create a PIN with your debit card or BVN, as the bank directs.",
      "heading": "Dial from your registered line"
    },
    {
      "body": "Dial *909*1*1# and follow the prompts, entering your PIN when asked.",
      "heading": "Use the direct balance code"
    },
    {
      "body": "Dial *909#, choose the option for others, then My Bank, then account balance, and follow the prompts. Menu numbering can change, so read each screen.",
      "heading": "Or use the menu"
    },
    {
      "body": "You can also sign in to the Stanbic IBTC mobile app or internet banking and select the account to display its balance.",
      "heading": "Confirm in the app if needed"
    }
  ],
  "summary": "Dial *909*1*1# from your registered number, or work through the *909# menu to My Bank and account balance.",
  "title": "How to Check Your Stanbic IBTC Balance with USSD"
},
{
  "category": "Money & Banks",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "What is Fidelity's general USSD code?",
      "a": "*770# for Instant Banking; *770*0# is the balance shortcut listed by the bank."
    },
    {
      "q": "Can someone else check for me?",
      "a": "They would need your phone and PIN, which you should never share. Check it yourself or visit a branch with ID."
    }
  ],
  "notes": [
    "No data connection is needed for USSD, but your network may charge a small session fee.",
    "Do not create or enter your PIN on a phone or link sent to you by a stranger."
  ],
  "related": [
    "check-wema-alat-balance-ussd",
    "buy-airtime-with-bank-ussd"
  ],
  "slug": "check-fidelity-bank-balance-ussd",
  "sources": [
    {
      "label": "Fidelity Bank FAQs",
      "url": "https://fidelitybank.ng/help-support/faqs"
    }
  ],
  "steps": [
    {
      "body": "Fidelity Instant Banking works only with the phone number registered with the bank, so dial from that SIM.",
      "heading": "Use the linked number"
    },
    {
      "body": "Dial *770*0# and follow the prompts, entering your PIN when asked.",
      "heading": "Dial the balance code"
    },
    {
      "body": "Dial *770#, pick a transaction from the menu, then register when prompted by entering your account number and creating a PIN, following Fidelity's on-screen steps.",
      "heading": "First time on *770#?"
    },
    {
      "body": "Read the balance shown and end the session. If it fails, retry once when you have better signal, or use the Fidelity mobile app.",
      "heading": "Check the result"
    }
  ],
  "summary": "Dial *770*0# on the number linked to your Fidelity account to see your balance through Instant Banking.",
  "title": "How to Check Your Fidelity Bank Balance with USSD"
},
{
  "category": "Money & Banks",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Is ALAT separate from Wema Bank?",
      "a": "ALAT is Wema Bank's digital banking platform, so your ALAT balance is your Wema account balance."
    },
    {
      "q": "Do I need the app to check?",
      "a": "No. The *945*0# USSD shortcut works without data, from your registered number."
    }
  ],
  "notes": [
    "Wema says *945# works on MTN, Airtel, Glo and 9mobile lines.",
    "Wema will never ask you to send your password, PIN or one-time code by email or message."
  ],
  "related": [
    "check-fidelity-bank-balance-ussd",
    "check-kuda-balance-app"
  ],
  "slug": "check-wema-alat-balance-ussd",
  "sources": [
    {
      "label": "Wema Bank account balance help",
      "url": "https://purpleconnect.wemabank.com/support/solutions/articles/67000660371-account-balance"
    },
    {
      "label": "Wema Bank USSD activities",
      "url": "https://purpleconnect.wemabank.com/support/solutions/articles/67000511753-what-activities-can-i-perform-using-this-service-"
    }
  ],
  "steps": [
    {
      "body": "From the number linked to your account, dial *945*0# and follow the prompts, entering your PIN if asked.",
      "heading": "Dial the USSD shortcut"
    },
    {
      "body": "Sign in to the ALAT app with your own login details and view the balance on your account screen.",
      "heading": "Or open ALAT"
    },
    {
      "body": "If you hold more than one Wema or ALAT account, confirm the account name or number on screen before relying on the figure.",
      "heading": "Check which account you viewed"
    },
    {
      "body": "If neither channel works, use the help options on Wema Bank's official website rather than numbers sent by text message.",
      "heading": "Get help through official channels"
    }
  ],
  "summary": "Dial *945*0# from your registered number, or sign in to the ALAT app to see your Wema balance.",
  "title": "How to Check Your Wema or ALAT Balance"
},
{
  "category": "Money & Banks",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I check my Kuda balance without data?",
      "a": "Kuda is digital-first and balance checks are done in the app, which needs an internet connection."
    },
    {
      "q": "How do I get a statement instead?",
      "a": "In the app, tap More, then Statements and Reports, to request an account statement."
    }
  ],
  "notes": [
    "Be wary of any USSD code advertised as a Kuda balance code; we could not verify one on Kuda's official pages, so this guide does not list one.",
    "Lock your phone and keep the app updated, since your balance and transfers sit behind that login."
  ],
  "related": [
    "check-palmpay-balance-app",
    "check-moniepoint-balance-ussd"
  ],
  "slug": "check-kuda-balance-app",
  "sources": [
    {
      "label": "Kuda FAQs",
      "url": "https://www.kuda.com/faq/"
    },
    {
      "label": "Kuda Help Center FAQs",
      "url": "https://help.kuda.com/en/articles/8954669-faqs"
    }
  ],
  "steps": [
    {
      "body": "Use the Kuda app you installed from your phone's official app store. Do not sign in through a link sent by SMS, WhatsApp or social media.",
      "heading": "Open the official Kuda app"
    },
    {
      "body": "Log in with your own details or biometrics on your own phone. Never share your PIN or one-time code with anyone claiming to be Kuda support.",
      "heading": "Sign in securely"
    },
    {
      "body": "Your account balance is shown on the app home screen after sign-in. Tap through to your transactions if you want to see what changed it.",
      "heading": "View your balance"
    },
    {
      "body": "Use the in-app help route once you regain access, or contact Kuda through its official website. Kuda says almost everything, including help, happens in the app.",
      "heading": "No access to the app?"
    }
  ],
  "summary": "Kuda is app-first: sign in to the Kuda app to see your balance. Kuda does not publish a balance USSD code for personal accounts, so avoid codes shared on social media.",
  "title": "How to Check Your Kuda Balance in the App"
},
{
  "category": "Money & Banks",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Which networks does Moniepoint USSD work on?",
      "a": "Moniepoint says it works on MTN, Airtel, Glo and 9mobile in Nigeria."
    },
    {
      "q": "Why does *5573# not work for me?",
      "a": "USSD may not be switched on in the app yet, or you may be dialling from a different number than the registered one."
    }
  ],
  "notes": [
    "Moniepoint lists a ₦10 fee for transactional USSD services including balance checks; emergency blocking through *5573*911# is free.",
    "Sensitive actions always need your PIN. Never share it, even with someone claiming to be Moniepoint staff."
  ],
  "related": [
    "check-kuda-balance-app",
    "check-palmpay-balance-app"
  ],
  "slug": "check-moniepoint-balance-ussd",
  "sources": [
    {
      "label": "Moniepoint USSD guide",
      "url": "https://moniepoint.com/ng/moniepoint-ussd"
    },
    {
      "label": "Moniepoint balance by USSD",
      "url": "https://moniepoint.com/blog/check-account-balance-with-ussd"
    }
  ],
  "steps": [
    {
      "body": "Open the Moniepoint personal or business app, tap your profile picture, open Settings and turn on the USSD feature, creating or confirming your USSD PIN.",
      "heading": "Switch USSD on first"
    },
    {
      "body": "USSD works through your SIM, so dial from the same number you used to register the Moniepoint account.",
      "heading": "Dial from your registered number"
    },
    {
      "body": "Dial *5573*5# for the balance flow, or dial *5573# and choose Check Balance from the menu. Select the account if you have more than one, then enter your PIN.",
      "heading": "Check the balance"
    },
    {
      "body": "Your account name, number and balance are displayed on screen. End the session and keep the details private.",
      "heading": "Read the result"
    }
  ],
  "summary": "After switching USSD on in the Moniepoint app, dial *5573*5# or use the *5573# menu from your registered number.",
  "title": "How to Check Your Moniepoint Balance with USSD"
},
{
  "category": "Money & Banks",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I check PalmPay balance without the app?",
      "a": "PalmPay is an app-based service, so the reliable route is signing in to the app with an internet connection."
    },
    {
      "q": "Is PalmPay licensed?",
      "a": "PalmPay says it is licensed by the Central Bank of Nigeria as a mobile money operator and insured by the NDIC."
    }
  ],
  "notes": [
    "We could not verify a PalmPay balance USSD code on PalmPay's official pages, so this guide deliberately does not list one.",
    "Check the sender of any debit alert before acting; fraudsters copy bank alert formats."
  ],
  "related": [
    "check-kuda-balance-app",
    "check-moniepoint-balance-ussd"
  ],
  "slug": "check-palmpay-balance-app",
  "sources": [
    {
      "label": "PalmPay Nigeria",
      "url": "https://palmpay.com/nigeria/"
    },
    {
      "label": "PalmPay app",
      "url": "https://www.palmpay.com/personal/palmPayApp/"
    }
  ],
  "steps": [
    {
      "body": "Use the PalmPay app from your phone's official app store. Avoid download links or login pages sent by strangers.",
      "heading": "Open the official PalmPay app"
    },
    {
      "body": "Log in with your registered number and your own PIN or biometrics. Never give your one-time code to an agent or caller.",
      "heading": "Sign in on your own phone"
    },
    {
      "body": "Your available balance is shown on the app home screen. Open your transaction history if the figure is not what you expected.",
      "heading": "View the wallet balance"
    },
    {
      "body": "Use PalmPay's in-app support or the contact routes on its official website. PalmPay says support and its fraud desk run 24/7.",
      "heading": "If you cannot sign in"
    }
  ],
  "summary": "Sign in to the PalmPay app to see your wallet balance. PalmPay does not publish a personal balance USSD code, so treat codes circulating online with caution.",
  "title": "How to Check Your PalmPay Balance in the App"
},
{
  "category": "Money & Banks",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I buy airtime for another network?",
      "a": "Yes. Bank top-up generally works across MTN, Airtel, Glo and 9mobile/T2 numbers; GTBank lists all four."
    },
    {
      "q": "The money left my account but no airtime arrived. What next?",
      "a": "Keep the debit alert and transaction details, then contact your bank through official channels. Do not pay anyone who offers to reverse it for a fee."
    }
  ],
  "notes": [
    "Airtime bought for a wrong number usually cannot be reversed, so read the number back digit by digit before entering your PIN.",
    "Limits and fees differ by bank and can change; the confirmation screen is the final word."
  ],
  "related": [
    "load-recharge-card-pin-nigeria",
    "check-airtime-balance-all-networks"
  ],
  "slug": "buy-airtime-with-bank-ussd",
  "sources": [
    {
      "label": "GTBank *737# features",
      "url": "https://737.gtbank.com/features"
    },
    {
      "label": "Fidelity Bank FAQs",
      "url": "https://fidelitybank.ng/help-support/faqs"
    },
    {
      "label": "Stanbic IBTC USSD banking",
      "url": "https://www.stanbicibtcbank.com/nigeriabank/personal/ways-to-bank/self-service-banking/ussd-banking"
    },
    {
      "label": "Zenith Bank customer service",
      "url": "https://www.zenithbank.com/customer-service"
    }
  ],
  "steps": [
    {
      "body": "Bank USSD only works from the phone number your bank has for the account. Have the amount and, if topping up someone else, their exact number ready.",
      "heading": "Dial from your registered number"
    },
    {
      "body": "For your own line, dial *737*amount#, for example *737*1000#. For another person, dial *737*amount*recipient number# and check the number carefully before confirming.",
      "heading": "GTBank example"
    },
    {
      "body": "Dial *770*phone number*amount# to buy airtime. Fidelity lists a daily top-up limit of ₦20,000 for recharge on this channel.",
      "heading": "Fidelity example"
    },
    {
      "body": "Dial your bank's general code, such as *966# for Zenith or *909# for Stanbic IBTC, choose the airtime option, then enter the number and amount and confirm with your PIN.",
      "heading": "Other banks: use the menu"
    },
    {
      "body": "Wait for the success message and check the airtime balance with *310# before assuming the top-up landed.",
      "heading": "Confirm the credit"
    }
  ],
  "summary": "Top up your own line or someone else's from your bank account using your bank's USSD code, with no data needed.",
  "title": "How to Buy Airtime from Your Bank with USSD"
},
{
  "category": "Phone & Data",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "The PIN says already used. What should I do?",
      "a": "Check your balance first in case it loaded silently. If not, return to the seller with the card, or contact your network on 300 with the card details."
    },
    {
      "q": "Can I load a card from another network?",
      "a": "No. A recharge PIN only works on its own network, even though the *311*PIN# format is the same everywhere."
    }
  ],
  "notes": [
    "Bonus offers sometimes use different loading codes, such as MTN GistPlus or Airtel SmartRECHARGE codes. Only use a bonus code if you actually want that offer, as the credit may sit in a bonus account with its own rules.",
    "Never send a recharge PIN to anyone who promises to double it; that is a common scam."
  ],
  "related": [
    "check-airtime-balance-all-networks",
    "buy-airtime-with-bank-ussd"
  ],
  "slug": "load-recharge-card-pin-nigeria",
  "sources": [
    {
      "label": "NCC harmonised short codes",
      "url": "https://consumer.ncc.gov.ng/articles/77-harmonized-short-codes-for-all-service-providers-13-new-universal-short-codes"
    },
    {
      "label": "MTN mPulse help",
      "url": "https://www.mtn.ng/helppersonal/mpulse/"
    },
    {
      "label": "Glo prepaid roaming",
      "url": "https://www.gloworld.com/ng/personal/voice/roaming/prepaid-roaming"
    }
  ],
  "steps": [
    {
      "body": "Scratch the silver panel lightly with a coin. If you scratch off digits, the PIN may be unusable, so stop and contact the seller or your network.",
      "heading": "Reveal the PIN carefully"
    },
    {
      "body": "On MTN, Airtel, Glo or 9mobile/T2, dial *311* followed by the PIN, then #, for example *311*123456789012345#. The NCC set 311 as the common credit-recharge code for all networks.",
      "heading": "Dial the harmonised recharge code"
    },
    {
      "body": "A message should confirm the amount credited and your new balance. If nothing arrives, check your balance with *310# before trying the PIN again.",
      "heading": "Wait for confirmation"
    },
    {
      "body": "Hold on to the card or e-PIN receipt until the credit reflects, in case you need the serial number for a complaint.",
      "heading": "Keep the card until it works"
    }
  ],
  "summary": "Scratch the card gently, then dial *311*PIN# on any Nigerian network to credit the airtime to your line.",
  "title": "How to Load a Recharge Card PIN on MTN, Airtel, Glo and 9mobile"
},
{
  "category": "Phone & Data",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Why is my bonus balance different from my main balance?",
      "a": "Bonuses sit in separate accounts with their own expiry and usage rules. The main balance is the one you can spend freely."
    },
    {
      "q": "Does *310# show my data balance?",
      "a": "It focuses on airtime. Use *323# for data plan balance under the harmonised codes."
    }
  ],
  "notes": [
    "Checking with *310# does not need data. If the session fails, move to better signal and try again rather than dialling repeatedly.",
    "A balance can drop because of an active subscription; dial *305# to review and stop value-added services you no longer want."
  ],
  "related": [
    "load-recharge-card-pin-nigeria",
    "transfer-airtime-nigeria-networks"
  ],
  "slug": "check-airtime-balance-all-networks",
  "sources": [
    {
      "label": "NCC harmonised short codes",
      "url": "https://consumer.ncc.gov.ng/articles/77-harmonized-short-codes-for-all-service-providers-13-new-universal-short-codes"
    },
    {
      "label": "Airtel service guide",
      "url": "https://www.airtel.com.ng/voice/call_services/service_guide"
    },
    {
      "label": "MTN BetaGist help",
      "url": "https://www.mtn.ng/helppersonal/betagist/"
    }
  ],
  "steps": [
    {
      "body": "On a dual-SIM phone, make sure the call is going from the line whose balance you want to check.",
      "heading": "Pick the right SIM"
    },
    {
      "body": "The NCC harmonised balance code is 310, so *310# works the same way on every Nigerian mobile network.",
      "heading": "Dial *310#"
    },
    {
      "body": "The reply usually separates your main balance from bonus balances and shows expiry dates. Bonus airtime often cannot be transferred or used for data.",
      "heading": "Read the full message"
    },
    {
      "body": "For a breakdown of bonuses and subscriptions, open your network's official app, such as myMTN, My Airtel or GloCafé.",
      "heading": "Use the network app for detail"
    }
  ],
  "summary": "Dial *310# on MTN, Airtel, Glo or 9mobile/T2 to see your main airtime balance, free of data charges.",
  "title": "How to Check Your Airtime Balance on Any Network"
},
{
  "category": "Phone & Data",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I check without airtime?",
      "a": "Yes. The network app over Wi-Fi, phone settings, or a free call to 300 from the line can reveal it without spending airtime."
    },
    {
      "q": "My phone shows a different number in settings. Why?",
      "a": "The stored number can be wrong after a SIM swap or port. Trust the number shown when you call another phone, or confirm with customer care."
    }
  ],
  "notes": [
    "We did not list a network USSD code for this because we could not verify one on the operators' official pages; codes shared online may be outdated.",
    "Check the SIM pack or registration slip if you still have it; the number is often printed on it."
  ],
  "related": [
    "register-new-sim-nigeria",
    "port-your-number-nigeria"
  ],
  "slug": "check-your-phone-number-nigeria",
  "sources": [
    {
      "label": "My Airtel app",
      "url": "https://www.airtel.com.ng/my-airtel-app"
    },
    {
      "label": "GloCafé app",
      "url": "https://www.gloworld.com/ng/glocafe-app-v3"
    },
    {
      "label": "NCC harmonised short codes",
      "url": "https://consumer.ncc.gov.ng/articles/77-harmonized-short-codes-for-all-service-providers-13-new-universal-short-codes"
    }
  ],
  "steps": [
    {
      "body": "Open your network's official app, such as myMTN, My Airtel, GloCafé or the T2 app, and look at the account or profile screen. The registered number is usually displayed there.",
      "heading": "Check the network app"
    },
    {
      "body": "On many Android phones, open Settings, then About phone or SIM status, to see the number stored for each SIM. Some SIMs do not store it, so a blank field does not mean the line is faulty.",
      "heading": "Check phone settings"
    },
    {
      "body": "If you have airtime, call or send an SMS to a family member or a second phone you control. Your number will appear on their screen. On dual-SIM phones, choose the correct SIM before dialling.",
      "heading": "Call or text a trusted phone"
    },
    {
      "body": "Dial 300, the harmonised call-centre code, from the line itself and ask the agent to confirm the number after verifying your identity.",
      "heading": "Ask customer care"
    }
  ],
  "summary": "Forgot the number of a SIM? Find it in your network app or phone settings, or reveal it with a quick call or text to a trusted phone.",
  "title": "How to Check Your Own Phone Number on MTN, Airtel, Glo or 9mobile"
},
{
  "category": "Phone & Data",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I transfer airtime to a different network?",
      "a": "No. MTN Share and Airtel Me2U work within their own networks. To top up another network, buy airtime from your bank or a recharge card instead."
    },
    {
      "q": "Is there a fee?",
      "a": "MTN and Airtel both describe their airtime transfer services as free of charge."
    }
  ],
  "notes": [
    "Bonus airtime generally cannot be transferred; only your main balance moves.",
    "Never share your transfer PIN. Anyone with your phone and PIN can empty your airtime."
  ],
  "related": [
    "check-airtime-balance-all-networks",
    "buy-airtime-with-bank-ussd"
  ],
  "slug": "transfer-airtime-nigeria-networks",
  "sources": [
    {
      "label": "MTN Share",
      "url": "https://www.mtn.ng/personal/mtn-share/"
    },
    {
      "label": "Airtel Me2U",
      "url": "https://www.airtel.com.ng/airtel-me2u"
    },
    {
      "label": "NCC harmonised short codes",
      "url": "https://consumer.ncc.gov.ng/articles/77-harmonized-short-codes-for-all-service-providers-13-new-universal-short-codes"
    }
  ],
  "steps": [
    {
      "body": "On MTN, dial *321# to create your Share PIN before transferring. On Airtel Me2U, dial *321#, open PIN management and change the default PIN to one only you know.",
      "heading": "Set or change your transfer PIN first"
    },
    {
      "body": "Dial *321#, select Airtime share, then Transfer Airtime. Enter the receiver's MTN number, an amount of at least ₦50, and your PIN. MTN caps a single transfer at ₦10,000 and daily transfers at ₦100,000.",
      "heading": "MTN transfer"
    },
    {
      "body": "Dial *321# and follow the Me2U menu to share airtime with another Airtel number. Airtel says the service is free with no limit on the number of transactions.",
      "heading": "Airtel transfer"
    },
    {
      "body": "The NCC harmonised share code is 321, so dial *321# and follow your network's menu. If the menu differs or fails, use the network's official app or dial 300 for guidance.",
      "heading": "Glo and 9mobile/T2"
    },
    {
      "body": "Read the recipient number and amount on the confirmation screen. Airtime sent to a wrong number is rarely recoverable.",
      "heading": "Confirm before you finish"
    }
  ],
  "summary": "Use the harmonised share code *321# on MTN and Airtel, following the menu and your transfer PIN. Airtime can only move within the same network.",
  "title": "How to Transfer Airtime to Another Number in Nigeria"
},
{
  "category": "Phone & Data",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Does 2442 work on all networks?",
      "a": "Yes. The NCC directed all operators to use the common 2442 short code for DND."
    },
    {
      "q": "Will DND block my bank alerts?",
      "a": "Full DND blocks unsolicited messages. If you want banking messages, use partial DND and select category 1 instead of full STOP."
    }
  ],
  "notes": [
    "DND targets unsolicited marketing. Messages you signed up for, and important service or bank alerts, may still arrive depending on your settings.",
    "If promotional messages continue after activation, complain to your network on 300, then to the NCC toll-free line 622 if it is not resolved."
  ],
  "related": [
    "check-airtime-balance-all-networks",
    "register-new-sim-nigeria"
  ],
  "slug": "stop-unsolicited-sms-dnd-2442",
  "sources": [
    {
      "label": "NCC Do Not Disturb service",
      "url": "https://consumer.ncc.gov.ng/articles/111-do-not-disturb-dnd-service-in-nigeria"
    },
    {
      "label": "NCC understanding DND",
      "url": "https://consumer.ncc.gov.ng/articles/67-understanding-dnd"
    }
  ],
  "steps": [
    {
      "body": "Send the word STOP by SMS to 2442 from the line receiving the messages. This switches on full Do Not Disturb and should stop unsolicited promotional SMS and calls.",
      "heading": "Activate full DND"
    },
    {
      "body": "Text HELP to 2442 to see categories, then send the category number to 2442 to keep only those messages, for example 1 for banking and financial products or 11 for news alerts.",
      "heading": "Or choose partial DND"
    },
    {
      "body": "Text STATUS to 2442 at any time to confirm whether DND is active on your line and which option is set.",
      "heading": "Check your status"
    },
    {
      "body": "Text ALLOW to 2442 to opt out of DND entirely and start receiving promotional messages again.",
      "heading": "Turn DND off if you change your mind"
    }
  ],
  "summary": "Text STOP to 2442 to block promotional messages on any network, or use partial DND to keep only the categories you want.",
  "title": "How to Stop Unsolicited SMS with Do Not Disturb (2442)"
},
{
  "category": "Phone & Data",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can someone register a SIM for me by proxy?",
      "a": "No. The NCC says there is no proxy NIN-SIM linkage for individuals; you must present yourself for capture."
    },
    {
      "q": "What if my details do not match my NIN?",
      "a": "The linkage will fail. Correct the mismatch with NIMC or your operator before relying on the line for banking."
    }
  ],
  "notes": [
    "You may register a maximum of four SIM cards per network operator, according to the NCC.",
    "Never register a SIM in your name for someone else. Anything done with that line can be traced back to you."
  ],
  "related": [
    "retrieve-lost-sim-nigeria",
    "check-your-phone-number-nigeria"
  ],
  "slug": "register-new-sim-nigeria",
  "sources": [
    {
      "label": "NCC SIM-NIN linkage FAQs",
      "url": "https://consumer.ncc.gov.ng/information-education/faqs/82-sim-nin-linkage"
    },
    {
      "label": "NCC Telecoms Consumer Handbook",
      "url": "https://consumer.ncc.gov.ng/images/documents/NCC_Telecoms_Consumer_Handbook-Min.pdf"
    }
  ],
  "steps": [
    {
      "body": "You need a National Identification Number to register a SIM. If you do not have one, enrol at a NIMC enrolment centre or through a service provider licensed for NIN enrolment.",
      "heading": "Get your NIN ready"
    },
    {
      "body": "Go to a branded shop or authorised registration point of the network you want. Registration should happen in a proper, traceable outlet, not through a stranger with a laptop by the roadside.",
      "heading": "Visit an authorised outlet"
    },
    {
      "body": "Present your NIN, fill the KYC form where required, and let the agent capture your photo and fingerprints. Make sure the name and details match your NIN record.",
      "heading": "Complete KYC and biometrics"
    },
    {
      "body": "After activation, dial *996# from the new line to verify the SIM registration and NIN-SIM linkage status, and keep the SIM pack with your number and PUK somewhere safe.",
      "heading": "Confirm linkage"
    }
  ],
  "summary": "Take your NIN to an authorised outlet of your chosen network, complete the KYC and biometric capture, and confirm the linkage before you leave.",
  "title": "How to Register a New SIM Card in Nigeria"
},
{
  "category": "Phone & Data",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Will I keep my number and airtime?",
      "a": "Replacement restores the same number. Ask the outlet to confirm your balance and subscriptions once the new SIM is active."
    },
    {
      "q": "What if the SIM was never registered in my name?",
      "a": "Go to the operator's shop with your NIN and proof of ownership and usage, such as frequently dialled numbers and last recharge, to re-register, as the NCC directs."
    }
  ],
  "notes": [
    "Only the operator or its accredited agents may carry out SIM replacement. Avoid anyone offering a fast replacement without NIN and biometric checks; that is how SIM-swap fraud starts.",
    "Act quickly: a stolen SIM can be used to reset passwords and receive bank one-time codes."
  ],
  "related": [
    "register-new-sim-nigeria",
    "port-your-number-nigeria"
  ],
  "slug": "retrieve-lost-sim-nigeria",
  "sources": [
    {
      "label": "NCC SIM replacement policy",
      "url": "https://old.ncc.gov.ng/media-centre/news-headlines/933-press-release-sim-replacement-policy-for-the-nigerian-telecommunications-industry"
    },
    {
      "label": "NCC SIM-NIN linkage FAQs",
      "url": "https://consumer.ncc.gov.ng/information-education/faqs/82-sim-nin-linkage"
    }
  ],
  "steps": [
    {
      "body": "If the lost phone had banking apps or USSD access, contact your banks immediately through official numbers to restrict the accounts, and change passwords from a safe device.",
      "heading": "Secure your money first"
    },
    {
      "body": "Call your operator's customer care on 300 from another line, or visit an outlet, and ask for the lost line to be blocked pending replacement.",
      "heading": "Report to your network"
    },
    {
      "body": "SIM replacement requires your NIN, verified against the NIMC database, plus identity checks. Be ready to prove ownership, for example with frequently dialled numbers or recent recharge details.",
      "heading": "Visit an authorised outlet with your NIN"
    },
    {
      "body": "The replacement keeps your old number. Insert it, confirm calls and SMS work, dial *996# to check linkage, then re-secure banking apps and two-factor authentication tied to the number.",
      "heading": "Collect and test the new SIM"
    }
  ],
  "summary": "Protect your bank accounts first, then visit your network's outlet with your NIN for a verified SIM replacement on the same number.",
  "title": "How to Retrieve a Lost or Stolen SIM in Nigeria"
},
{
  "category": "Phone & Data",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Will my contacts still reach me?",
      "a": "Yes. Your number stays the same; only the network behind it changes."
    },
    {
      "q": "What happens to my airtime and data?",
      "a": "They stay with the old network and are lost, so spend or gift them before you start the port."
    }
  ],
  "notes": [
    "Porting is free; you should not be charged extra fees for it.",
    "An unregistered or blocked SIM cannot be ported, and there is a waiting period before you can port again, so choose the new network carefully and confirm eligibility at the shop."
  ],
  "related": [
    "retrieve-lost-sim-nigeria",
    "check-your-phone-number-nigeria"
  ],
  "slug": "port-your-number-nigeria",
  "sources": [
    {
      "label": "NCC mobile number portability guide",
      "url": "https://consumer.ncc.gov.ng/articles/106-mobile-number-portability-key-things-to-know"
    },
    {
      "label": "NCC portability FAQs",
      "url": "https://consumer.ncc.gov.ng/information-education/faqs/35-legal-and-regulatory-services"
    }
  ],
  "steps": [
    {
      "body": "Use up airtime and data first, because balances do not move with you, and clear any outstanding postpaid bills with your current provider.",
      "heading": "Prepare the line"
    },
    {
      "body": "Go to a shop of the network you want to join, request to port, complete the porting form and present a valid ID. Porting cannot be done by proxy.",
      "heading": "Visit the new provider"
    },
    {
      "body": "From the number you are porting, text PORT to 3232, the official porting short code, and follow any confirmation instructions promptly.",
      "heading": "Send the confirmation SMS"
    },
    {
      "body": "You will receive a new SIM from the new provider while keeping your old number. The NCC says the process takes about 24 to 48 hours, and the line may be inactive for a few hours during the switch.",
      "heading": "Swap SIMs when told"
    }
  ],
  "summary": "Keep your number and change networks: visit the new provider with ID, complete the porting form, and text PORT to 3232.",
  "title": "How to Port Your Number to Another Network in Nigeria"
},
{
  "slug": "compress-pdf",
  "title": "How to Compress a PDF Without Making It Unreadable",
  "category": "Tech & Tools",
  "summary": "Reduce a PDF file size for upload or email while keeping text and images clear enough to read.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Adobe Acrobat — Compress PDFs",
      "url": "https://www.adobe.com/acrobat/online/compress-pdf.html"
    },
    {
      "label": "Adobe Help — Optimize PDFs",
      "url": "https://helpx.adobe.com/acrobat/desktop/create-documents/optimize-pdfs/reduce-file-size.html"
    }
  ],
  "steps": [
    {
      "heading": "Keep a copy of the original PDF before you start",
      "body": "Keep a copy of the original PDF before you start."
    },
    {
      "heading": "Open FideTV Tools at /tools/pdf-compress and choose the PDF, or open i",
      "body": "Open FideTV Tools at /tools/pdf-compress and choose the PDF, or open it in Adobe Acrobat and choose All tools, then Compress a PDF."
    },
    {
      "heading": "Pick a medium or balanced compression level first; use the strongest l",
      "body": "Pick a medium or balanced compression level first; use the strongest level only if the upload limit is very small."
    },
    {
      "heading": "Compress the file and download it with a new name, for example adding ",
      "body": "Compress the file and download it with a new name, for example adding '-small' to the filename."
    },
    {
      "heading": "Open the new PDF and zoom in on text, stamps, signatures and photos to",
      "body": "Open the new PDF and zoom in on text, stamps, signatures and photos to check they are still readable."
    },
    {
      "heading": "Check the new file size against the limit for the portal or email you ",
      "body": "Check the new file size against the limit for the portal or email you are sending it to, and re-compress at a different level if needed."
    }
  ],
  "notes": [
    "Try it on FideTV: /tools/pdf-compress. Related FideTV tools: /tools/pdf-merge and /tools/pdf-split.",
    "Compression mainly shrinks images inside the PDF, so a text-only PDF may not get much smaller.",
    "Do not upload sensitive documents to a site you do not trust; check what the tool says about deleting files."
  ],
  "faqs": [
    {
      "q": "Will compressing a PDF remove pages?",
      "a": "No. Compression reduces file size; it should not remove pages. Always open the result and count the pages before sending."
    },
    {
      "q": "Why is my compressed PDF blurry?",
      "a": "The compression level was probably too strong for scanned pages or photos. Compress the original again at a lighter level."
    }
  ],
  "related": [
    "jpg-to-pdf",
    "split-pdf"
  ]
},
{
  "slug": "jpg-to-pdf",
  "title": "How to Convert JPG Photos to One PDF",
  "category": "Tech & Tools",
  "summary": "Turn one or more JPG images, such as scanned documents or receipts, into a single PDF in the right order.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Adobe Acrobat — JPG to PDF",
      "url": "https://acrobat.adobe.com/jpg-to-pdf"
    }
  ],
  "steps": [
    {
      "heading": "Put the JPG files in the order they should appear, renaming them 01, 0",
      "body": "Put the JPG files in the order they should appear, renaming them 01, 02, 03 if that helps."
    },
    {
      "heading": "Open FideTV Tools at /tools/images-to-pdf and add the images, or use A",
      "body": "Open FideTV Tools at /tools/images-to-pdf and add the images, or use Adobe Acrobat's JPG to PDF converter."
    },
    {
      "heading": "Check the page order and rotate any sideways image before converting",
      "body": "Check the page order and rotate any sideways image before converting."
    },
    {
      "heading": "Convert the images and download the PDF",
      "body": "Convert the images and download the PDF."
    },
    {
      "heading": "Open the PDF and check every page is upright, complete and readable",
      "body": "Open the PDF and check every page is upright, complete and readable."
    }
  ],
  "notes": [
    "Try it on FideTV: /tools/images-to-pdf. If the PDF is too large to upload, use /tools/pdf-compress next.",
    "Photograph documents straight-on in good light; a blurry photo stays blurry inside a PDF.",
    "Crop out table edges and fingers before converting so the document fills the page."
  ],
  "faqs": [
    {
      "q": "Can I put several JPGs in one PDF?",
      "a": "Yes. Add all the images before converting and arrange them in order; each image normally becomes one page."
    },
    {
      "q": "Does JPG to PDF make text searchable?",
      "a": "Not by itself. The page is still a picture of text unless the tool also runs text recognition (OCR)."
    }
  ],
  "related": [
    "compress-pdf",
    "split-pdf",
    "passport-photo-with-phone"
  ]
},
{
  "slug": "split-pdf",
  "title": "How to Split a PDF or Extract Pages From It",
  "category": "Tech & Tools",
  "summary": "Separate a long PDF into smaller files, or pull out only the pages you need to send.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Adobe Acrobat — Split PDF files",
      "url": "https://www.adobe.com/acrobat/how-to/split-pdf-pages.html?msockid=3b2c30aea69068373c282621a78a69d1"
    },
    {
      "label": "Adobe Help — Extract pages from PDFs",
      "url": "https://helpx.adobe.com/acrobat/desktop/edit-documents/organize-pages/extract-pages.html"
    }
  ],
  "steps": [
    {
      "heading": "Open the PDF and note the page numbers you need; page numbers in the v",
      "body": "Open the PDF and note the page numbers you need; page numbers in the viewer may differ from numbers printed on the pages."
    },
    {
      "heading": "Open FideTV Tools at /tools/pdf-split and upload the PDF, or in Adobe ",
      "body": "Open FideTV Tools at /tools/pdf-split and upload the PDF, or in Adobe Acrobat choose All tools, then Organize pages, then Split or Extract pages."
    },
    {
      "heading": "Choose whether to split by page ranges, every set number of pages, or ",
      "body": "Choose whether to split by page ranges, every set number of pages, or extract selected pages into one new PDF."
    },
    {
      "heading": "Run the split and download the resulting file or files",
      "body": "Run the split and download the resulting file or files."
    },
    {
      "heading": "Open each result and confirm the first and last pages are the ones you",
      "body": "Open each result and confirm the first and last pages are the ones you expected before sending."
    }
  ],
  "notes": [
    "Try it on FideTV: /tools/pdf-split. To join files back together, use /tools/pdf-merge.",
    "Keep the original PDF unchanged until you have checked the split files.",
    "A password-protected PDF may block splitting until you unlock it with its password."
  ],
  "faqs": [
    {
      "q": "What is the difference between split and extract?",
      "a": "Split divides the whole document into several PDFs. Extract copies only the pages you choose into a new PDF."
    },
    {
      "q": "Can I split a scanned PDF?",
      "a": "Yes. Splitting works on pages, whether the pages are text or scanned images."
    }
  ],
  "related": [
    "compress-pdf",
    "jpg-to-pdf"
  ]
},
{
  "slug": "remove-image-background",
  "title": "How to Remove the Background From a Photo",
  "category": "Tech & Tools",
  "summary": "Cut out a person or product from a photo and save it as a transparent PNG for flyers, listings and designs.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Adobe Express Help — Remove background from images",
      "url": "https://helpx.adobe.com/express/mobile/image-creation-and-editing/edit-images/remove-background-images.html"
    }
  ],
  "steps": [
    {
      "heading": "Choose a sharp photo where the subject stands out clearly from the bac",
      "body": "Choose a sharp photo where the subject stands out clearly from the background."
    },
    {
      "heading": "Open FideTV Tools at /tools and upload the photo, or open it in Adobe ",
      "body": "Open FideTV Tools at /tools and upload the photo, or open it in Adobe Express and select Remove background."
    },
    {
      "heading": "Wait for the automatic cutout, then zoom in and check hair, fingers, e",
      "body": "Wait for the automatic cutout, then zoom in and check hair, fingers, edges and any transparent or shiny parts."
    },
    {
      "heading": "Use erase or restore controls if the tool offers them to fix parts wro",
      "body": "Use erase or restore controls if the tool offers them to fix parts wrongly removed or kept."
    },
    {
      "heading": "Download as a transparent PNG if you want to place the subject on anot",
      "body": "Download as a transparent PNG if you want to place the subject on another background; use JPG only if you want a solid background."
    }
  ],
  "notes": [
    "Try it on FideTV: /tools. You can then place the PNG in a flyer or convert documents with /tools/images-to-pdf.",
    "JPG cannot store transparency, so a JPG download will fill the empty area with a solid colour.",
    "Do not use background removal or filters on official ID or passport photos; many authorities reject edited photos."
  ],
  "faqs": [
    {
      "q": "Why did part of the subject disappear?",
      "a": "Automatic removal can struggle where the subject and background have similar colours or fine detail. Retake the photo against a plainer, contrasting background."
    },
    {
      "q": "Which format should I download?",
      "a": "Transparent PNG for designs and overlays; JPG for a finished picture with a solid background."
    }
  ],
  "related": [
    "passport-photo-with-phone",
    "jpg-to-pdf"
  ]
},
{
  "slug": "create-whatsapp-qr-code",
  "title": "How to Create and Share Your WhatsApp QR Code",
  "category": "Tech & Tools",
  "summary": "Find the QR code built into WhatsApp so customers or friends can add you without typing your number.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WhatsApp Help Center — How to share your QR code",
      "url": "https://faq.whatsapp.com/1097692684282332"
    },
    {
      "label": "WhatsApp Help Center — Print your WhatsApp Business QR code",
      "url": "https://faq.whatsapp.com/1200511167164090/?helpref=hc_fnav&cms_platform=android"
    }
  ],
  "steps": [
    {
      "heading": "Open WhatsApp on your phone",
      "body": "Open WhatsApp on your phone. On Android tap the three-dot menu, then Settings; on iPhone tap Settings or your profile photo."
    },
    {
      "heading": "Tap the QR code icon next to your name to show your personal code",
      "body": "Tap the QR code icon next to your name to show your personal code."
    },
    {
      "heading": "Let the other person scan it, or tap the share icon to send the code i",
      "body": "Let the other person scan it, or tap the share icon to send the code image through a chat or another app."
    },
    {
      "heading": "For a shop or business, open WhatsApp Business, go to Settings, tap th",
      "body": "For a shop or business, open WhatsApp Business, go to Settings, tap the QR icon next to your business name, then share or print the code."
    },
    {
      "heading": "Test the printed code with another phone before putting it on a flyer ",
      "body": "Test the printed code with another phone before putting it on a flyer or counter."
    }
  ],
  "notes": [
    "You can also make a general QR code with FideTV Tools at /tools/whatsapp-link, but WhatsApp's own code is the safest way to share your WhatsApp contact.",
    "Anyone who scans your code can add you as a contact, and the image can be forwarded. Share it only where you want people to reach you.",
    "If your code spreads too far, reset it from the QR code screen so the old image stops working."
  ],
  "faqs": [
    {
      "q": "Is the contact QR code the same as the WhatsApp Web code?",
      "a": "No. Your contact QR code adds you as a contact. The Linked devices code signs your account in on a computer and must never be shared."
    },
    {
      "q": "Can I print my WhatsApp QR code?",
      "a": "Yes, especially with WhatsApp Business. Print it large and clear, then test-scan the printout."
    }
  ],
  "related": [
    "whatsapp-two-step-verification",
    "recover-gmail-account"
  ]
},
{
  "slug": "passport-photo-with-phone",
  "title": "How to Take a Passport-Style Photo With Your Phone",
  "category": "Tech & Tools",
  "summary": "Take a clear, plain-background ID photo at home, and check the exact rules of the office or portal that will receive it.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "U.S. Department of State — Passport Photos",
      "url": "https://travel.state.gov/en/passports/apply/help/photos.html"
    },
    {
      "label": "Nigeria Immigration Service — Passport services",
      "url": "https://passport.immigration.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "First read the photo rules on the exact form or portal you are applyin",
      "body": "First read the photo rules on the exact form or portal you are applying through; size, background colour and file limits differ between countries and agencies."
    },
    {
      "heading": "Stand in front of a plain light wall with no shadows, patterns or obje",
      "body": "Stand in front of a plain light wall with no shadows, patterns or objects behind you, facing a window for even light."
    },
    {
      "heading": "Ask someone else to hold the phone at eye level, a short distance away",
      "body": "Ask someone else to hold the phone at eye level, a short distance away, and frame your head and shoulders with space around your head."
    },
    {
      "heading": "Face the camera directly with a neutral expression, eyes open and mout",
      "body": "Face the camera directly with a neutral expression, eyes open and mouth closed, and remove hats or anything covering your face unless the rules allow it for religious or medical reasons."
    },
    {
      "heading": "Take several shots, choose the sharpest one, and crop or resize it onl",
      "body": "Take several shots, choose the sharpest one, and crop or resize it only to the size the application asks for."
    },
    {
      "heading": "Upload the original, unfiltered photo and keep a copy in case the port",
      "body": "Upload the original, unfiltered photo and keep a copy in case the portal rejects the first attempt."
    }
  ],
  "notes": [
    "FideTV Tools can help you resize or crop at /tools/passport-photo, but do not use background removal or beauty filters for official photos; edited photos are commonly rejected.",
    "For a Nigerian passport, enrolment photo and biometrics are captured through the Nigeria Immigration Service process, so follow the instructions on the official passport portal.",
    "A phone photo is fine for many school, job and online forms if it meets that form's stated size and background rules."
  ],
  "faqs": [
    {
      "q": "Can I take a selfie for a passport photo?",
      "a": "It is risky. Official guidance usually expects someone else to take it so the framing, distance and lighting are correct."
    },
    {
      "q": "Can I change the background to white with an app?",
      "a": "For official passport photos, no. Retake the photo against a plain background instead of editing it."
    }
  ],
  "related": [
    "remove-image-background",
    "renew-nigerian-passport",
    "jpg-to-pdf"
  ]
},
{
  "slug": "recover-gmail-account",
  "title": "How to Recover a Gmail or Google Account",
  "category": "Tech & Tools",
  "summary": "Use Google's official account recovery flow if you forgot your password or cannot get verification codes.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Account Help — How to recover your Google Account or Gmail",
      "url": "https://support.google.com/chrome/answer/7682439?hl=en&sjid=13517136999347322908-EU&ai1hc=1"
    }
  ],
  "steps": [
    {
      "heading": "Use a phone, computer and location you have signed in from before, if ",
      "body": "Use a phone, computer and location you have signed in from before, if possible."
    },
    {
      "heading": "Go to Google's account recovery page from the official Google Account ",
      "body": "Go to Google's account recovery page from the official Google Account Help article and enter your Gmail address."
    },
    {
      "heading": "Answer the questions as accurately as you can, including a previous pa",
      "body": "Answer the questions as accurately as you can, including a previous password if you remember one."
    },
    {
      "heading": "If a verification option is not available to you, choose 'Try another ",
      "body": "If a verification option is not available to you, choose 'Try another way' and continue through the options Google offers."
    },
    {
      "heading": "When prompted, set a strong new password that you have not used on tha",
      "body": "When prompted, set a strong new password that you have not used on that account before."
    },
    {
      "heading": "After signing in, update your recovery phone and recovery email and tu",
      "body": "After signing in, update your recovery phone and recovery email and turn on 2-Step Verification."
    }
  ],
  "notes": [
    "Google says you cannot call Google to sign in for you, and it does not work with services that claim to recover accounts. Never pay anyone or share a verification code.",
    "If you changed recovery information recently, Google notes changes may take up to 7 days to take effect; try recovery again after a few days.",
    "Work or school accounts are controlled by their administrator, so contact them if the normal steps do not work."
  ],
  "faqs": [
    {
      "q": "Can someone recover my Gmail for a fee?",
      "a": "No legitimate service can bypass Google's verification. Anyone asking for your password or code is a scam risk."
    },
    {
      "q": "What if I forgot which email I used?",
      "a": "Google's recovery flow can help find your username if you know the recovery phone or email and the full name on the account."
    }
  ],
  "related": [
    "whatsapp-two-step-verification",
    "create-whatsapp-qr-code"
  ]
},
{
  "slug": "whatsapp-two-step-verification",
  "title": "How to Turn On WhatsApp Two-Step Verification",
  "category": "Tech & Tools",
  "summary": "Add a PIN or password so a stolen registration code alone cannot take over your WhatsApp number.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WhatsApp two-step verification guide checked against WhatsApp Help Center",
      "url": "https://techbrief.africa/whatsapp-two-step-verification-nigeria/"
    }
  ],
  "steps": [
    {
      "heading": "Open WhatsApp on your main phone and go to Settings; on Android, Setti",
      "body": "Open WhatsApp on your main phone and go to Settings; on Android, Settings is in the three-dot menu."
    },
    {
      "heading": "Tap Account, then Two-step verification",
      "body": "Tap Account, then Two-step verification."
    },
    {
      "heading": "Turn it on and create the PIN or password your app asks for; avoid bir",
      "body": "Turn it on and create the PIN or password your app asks for; avoid birth dates and repeated numbers."
    },
    {
      "heading": "Add an email address you control and verify it if WhatsApp asks, so yo",
      "body": "Add an email address you control and verify it if WhatsApp asks, so you can reset the PIN or password if you forget it."
    },
    {
      "heading": "Confirm the setting shows as on, and store the PIN or password somewhe",
      "body": "Confirm the setting shows as on, and store the PIN or password somewhere safe, such as a password manager."
    }
  ],
  "notes": [
    "Never share your registration code, PIN or password. WhatsApp staff will not ask for them.",
    "Menu names vary by app version; newer versions may ask for a password instead of a six-digit PIN.",
    "Without a recovery email, forgetting the PIN can mean waiting several days before you can register your number again."
  ],
  "faqs": [
    {
      "q": "Is two-step verification the same as the SMS code?",
      "a": "No. The SMS or call code proves you hold the number; two-step verification adds a secret only you know."
    },
    {
      "q": "What if WhatsApp asks for a PIN I never set?",
      "a": "Someone else may have turned it on. Use 'Verify another way' if offered and do not keep guessing."
    }
  ],
  "related": [
    "create-whatsapp-qr-code",
    "recover-gmail-account"
  ]
},
{
  "slug": "first-aid-for-burns",
  "title": "First Aid for Burns: What to Do First",
  "category": "Health & Safety",
  "summary": "Cool the burn, cover it cleanly and know the warning signs that need urgent medical care.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "World Health Organization — Burns fact sheet",
      "url": "https://www.who.int/mediacentre/factsheets/fs365/en/."
    }
  ],
  "steps": [
    {
      "heading": "Make the area safe, stop contact with the heat source and put out flam",
      "body": "Make the area safe, stop contact with the heat source and put out flames safely if clothing is burning."
    },
    {
      "heading": "Cool a heat burn promptly under cool running water; WHO notes about 20",
      "body": "Cool a heat burn promptly under cool running water; WHO notes about 20 minutes is commonly advised for smaller burns where this can be done safely, while keeping the rest of the person warm."
    },
    {
      "heading": "Remove rings, watches and tight items early, and remove clothing that ",
      "body": "Remove rings, watches and tight items early, and remove clothing that is not stuck to the burn."
    },
    {
      "heading": "Cover the burn with a clean, non-stick dressing or clean cloth",
      "body": "Cover the burn with a clean, non-stick dressing or clean cloth."
    },
    {
      "heading": "Seek urgent medical care for deep or large burns, electrical or chemic",
      "body": "Seek urgent medical care for deep or large burns, electrical or chemical burns, burns on the face, hands, feet or genitals, or if smoke may have been inhaled."
    }
  ],
  "notes": [
    "General information only, not medical advice. If you are unsure how serious a burn is, seek professional care promptly.",
    "Do not apply ice, oils, butter, toothpaste or traditional pastes, do not pull off material stuck to the wound, and do not deliberately break blisters.",
    "For chemical burns, avoid touching the substance, remove contaminated clothing safely and rinse with plenty of water unless the chemical's safety guidance says otherwise."
  ],
  "faqs": [
    {
      "q": "Should I put ice on a burn?",
      "a": "No. WHO advises cool running water, not ice or household substances."
    },
    {
      "q": "When is a burn an emergency?",
      "a": "Large, deep, electrical or chemical burns, burns to sensitive areas, breathing difficulty, or a person who is faint, confused or in severe pain needs urgent care."
    }
  ],
  "related": [
    "cpr-basics",
    "malaria-test-before-treatment",
    "check-blood-pressure"
  ]
},
{
  "slug": "cpr-basics",
  "title": "CPR Basics: Call for Help and Push Hard and Fast",
  "category": "Health & Safety",
  "summary": "The first steps if a teen or adult collapses, is unresponsive and is not breathing normally.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "American Heart Association — How to Do Hands-Only CPR",
      "url": "https://www.heart.org/-/media/Files/Nation-of-Lifesavers/How-to-Perform-CPR-Infographic.pdf"
    },
    {
      "label": "American Heart Association — Hands-Only CPR FAQ",
      "url": "https://cpr.heart.org:443/-/media/CPR-Files/Courses-and-Kits/Hands-Only-CPR/HandsOnly-CPR-FAQs-ucm_494175.pdf"
    }
  ],
  "steps": [
    {
      "heading": "Check the scene is safe, then check whether the person responds to sho",
      "body": "Check the scene is safe, then check whether the person responds to shouting and shaking their shoulders."
    },
    {
      "heading": "Shout for help",
      "body": "Shout for help. Send a specific person to call your local emergency number or the nearest hospital and to bring an AED (automated external defibrillator) if one is available; put your phone on speaker if you are alone."
    },
    {
      "heading": "If the person is unresponsive and not breathing normally, lay them on ",
      "body": "If the person is unresponsive and not breathing normally, lay them on their back on a firm, flat surface."
    },
    {
      "heading": "Place the heel of one hand in the centre of the chest, put the other h",
      "body": "Place the heel of one hand in the centre of the chest, put the other hand on top, keep your arms straight and push hard and fast at 100 to 120 pushes per minute."
    },
    {
      "heading": "Let the chest come fully back up between pushes and keep going with as",
      "body": "Let the chest come fully back up between pushes and keep going with as few pauses as possible until help takes over, an AED tells you to pause, or the person starts breathing normally."
    },
    {
      "heading": "If an AED arrives, switch it on and follow its voice instructions",
      "body": "If an AED arrives, switch it on and follow its voice instructions."
    }
  ],
  "notes": [
    "General information only, not a substitute for CPR training or emergency care. Take a certified first-aid or CPR course to practise the full skill.",
    "Hands-only CPR is for teens and adults who suddenly collapse. Compressions with rescue breaths are especially important for babies, children, drowning and drug overdose; trained responders should follow their training.",
    "In Nigeria, also call the nearest hospital or local emergency response quickly and send someone to guide help to your location."
  ],
  "faqs": [
    {
      "q": "What if I am not trained in CPR?",
      "a": "Call for help and do hands-only CPR: push hard and fast in the centre of the chest until help arrives."
    },
    {
      "q": "When should I stop?",
      "a": "Stop when emergency help takes over, an AED instructs a pause, the scene becomes unsafe, or the person recovers normal breathing."
    }
  ],
  "related": [
    "first-aid-for-burns",
    "check-blood-pressure"
  ]
},
{
  "slug": "malaria-test-before-treatment",
  "title": "Fever in Nigeria: Test for Malaria Before Treatment",
  "category": "Health & Safety",
  "summary": "Why a malaria test should come before malaria medicine, and the danger signs that need hospital care immediately.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "World Health Organization — Diagnostic testing for malaria",
      "url": "https://www.who.int/activities/treating-malaria/diagnostic-testing-for-malaria"
    },
    {
      "label": "World Health Organization — Malaria rapid diagnostic tests",
      "url": "https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/rapid-diagnostic-tests"
    }
  ],
  "steps": [
    {
      "heading": "If you or your child has fever, go promptly to a clinic, hospital or q",
      "body": "If you or your child has fever, go promptly to a clinic, hospital or qualified health worker for assessment."
    },
    {
      "heading": "Ask for a malaria test before malaria treatment: WHO recommends prompt",
      "body": "Ask for a malaria test before malaria treatment: WHO recommends prompt diagnosis by microscopy or a rapid diagnostic test (RDT) for suspected malaria before treatment."
    },
    {
      "heading": "If the test is positive, take only the medicine prescribed or dispense",
      "body": "If the test is positive, take only the medicine prescribed or dispensed by a qualified professional and follow their instructions fully."
    },
    {
      "heading": "If the test is negative but fever continues or the person gets worse, ",
      "body": "If the test is negative but fever continues or the person gets worse, return for further assessment because other illnesses also cause fever."
    },
    {
      "heading": "Go to hospital immediately for danger signs such as convulsions, repea",
      "body": "Go to hospital immediately for danger signs such as convulsions, repeated vomiting, inability to drink, extreme weakness, confusion, difficulty breathing, dark urine or loss of consciousness."
    }
  ],
  "notes": [
    "General information only, not medical advice. This guide does not diagnose malaria or recommend any medicine or dose; a qualified health professional must assess and treat you.",
    "Do not assume every fever is malaria, and do not buy treatment based only on symptoms when testing is available.",
    "Pregnant people, babies and young children with fever should seek care promptly rather than self-treating."
  ],
  "faqs": [
    {
      "q": "How fast is a malaria rapid test?",
      "a": "WHO notes RDT results are commonly available within about 15 to 30 minutes from a finger-prick blood sample."
    },
    {
      "q": "What if the malaria test is negative?",
      "a": "A negative test means the health worker should look for another cause of fever; return promptly if symptoms continue or worsen."
    }
  ],
  "related": [
    "first-aid-for-burns",
    "check-blood-pressure"
  ]
},
{
  "slug": "check-blood-pressure",
  "title": "How to Check Your Blood Pressure Correctly at Home",
  "category": "Health & Safety",
  "summary": "Prepare, sit and measure properly so home blood-pressure readings are worth showing to a health professional.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "CDC — Measuring Your Blood Pressure",
      "url": "https://tools.cdc.gov/api/v2/resources/media/234070/content.html"
    }
  ],
  "steps": [
    {
      "heading": "Use a validated upper-arm monitor with a cuff that fits your arm, and ",
      "body": "Use a validated upper-arm monitor with a cuff that fits your arm, and follow the device instructions."
    },
    {
      "heading": "Avoid eating, caffeine, alcohol, smoking and exercise for 30 minutes b",
      "body": "Avoid eating, caffeine, alcohol, smoking and exercise for 30 minutes before measuring, and empty your bladder first."
    },
    {
      "heading": "Sit in a chair with your back supported, feet flat on the floor and le",
      "body": "Sit in a chair with your back supported, feet flat on the floor and legs uncrossed, and rest quietly for at least 5 minutes."
    },
    {
      "heading": "Place the cuff on your bare upper arm, snug but not tight, and rest yo",
      "body": "Place the cuff on your bare upper arm, snug but not tight, and rest your arm on a table so the cuff is at chest height."
    },
    {
      "heading": "Stay still and do not talk while the monitor measures",
      "body": "Stay still and do not talk while the monitor measures."
    },
    {
      "heading": "Take at least two readings 1 or 2 minutes apart, record both with the ",
      "body": "Take at least two readings 1 or 2 minutes apart, record both with the date and time, and measure at the same time each day if you are keeping a log."
    }
  ],
  "notes": [
    "General information only, not medical advice. One reading does not diagnose high blood pressure; discuss your log with a qualified health professional.",
    "Do not stop or change prescribed medicine because of home readings without professional advice.",
    "Seek urgent care if you feel seriously unwell, for example with chest pain, severe breathlessness, weakness, vision changes or difficulty speaking, whatever the reading shows."
  ],
  "faqs": [
    {
      "q": "Why do my readings differ each time?",
      "a": "Blood pressure changes through the day and is affected by activity, caffeine, talking, posture and cuff position. Consistent technique makes readings comparable."
    },
    {
      "q": "Can I measure over my sleeve?",
      "a": "No. The CDC advises placing the cuff on your bare upper arm for an accurate reading."
    }
  ],
  "related": [
    "cpr-basics",
    "malaria-test-before-treatment",
    "first-aid-for-burns"
  ]
},
{
  "slug": "book-flight-in-nigeria",
  "title": "How to Book a Flight in Nigeria Safely Online",
  "category": "Travel",
  "summary": "Book on the airline's official site, check fare rules and baggage, and confirm your ticket before travel day.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Air Peace — How to Book Your Flight",
      "url": "https://flyairpeace.com/blog/how-to-book-your-air-peace-flight-in-3-simple-steps/"
    }
  ],
  "steps": [
    {
      "heading": "Go directly to the airline's official website or app by typing its add",
      "body": "Go directly to the airline's official website or app by typing its address yourself; do not follow payment links from random messages or adverts."
    },
    {
      "heading": "Search your route and dates, then compare departure times, total price",
      "body": "Search your route and dates, then compare departure times, total price, baggage allowance and change or refund rules, not just the headline fare."
    },
    {
      "heading": "Enter passenger names exactly as they appear on the ID or passport eac",
      "body": "Enter passenger names exactly as they appear on the ID or passport each person will travel with."
    },
    {
      "heading": "Review the route, date, time and passenger details carefully before pa",
      "body": "Review the route, date, time and passenger details carefully before paying."
    },
    {
      "heading": "Pay through the airline's checkout and save the confirmation email, bo",
      "body": "Pay through the airline's checkout and save the confirmation email, booking reference and e-ticket."
    },
    {
      "heading": "Retrieve the booking later with your booking reference and surname to ",
      "body": "Retrieve the booking later with your booking reference and surname to confirm it is still valid and to check in when check-in opens."
    }
  ],
  "notes": [
    "Fares, baggage and check-in deadlines change by airline and ticket type; the conditions shown at booking and on your ticket are what count.",
    "If money is debited but no ticket arrives, contact the airline through its official channels with the payment evidence; do not pay a stranger who promises to 'release' the ticket.",
    "Arrive at the airport early with the ID used for booking; online check-in does not remove airport document checks."
  ],
  "faqs": [
    {
      "q": "What is a booking reference?",
      "a": "It is the code, often six characters, that identifies your reservation. You use it with your surname to view or manage the booking."
    },
    {
      "q": "Can I book for someone else?",
      "a": "Yes, but their name must match their travel ID exactly, and they should carry the booking confirmation."
    }
  ],
  "related": [
    "check-flight-status",
    "renew-nigerian-passport",
    "choose-travel-insurance"
  ]
},
{
  "slug": "check-flight-status",
  "title": "How to Check Your Flight Status Before Leaving Home",
  "category": "Travel",
  "summary": "Confirm your flight is operating on time using your booking reference and the airline's official channels.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Air Peace — How to Book Your Flight",
      "url": "https://flyairpeace.com/blog/how-to-book-your-air-peace-flight-in-3-simple-steps/"
    },
    {
      "label": "Air Peace — Online Extra Baggage and Manage Booking",
      "url": "https://flyairpeace.com/online-extra-baggage/"
    }
  ],
  "steps": [
    {
      "heading": "Find your booking reference, surname, flight number and travel date on",
      "body": "Find your booking reference, surname, flight number and travel date on your e-ticket or confirmation email."
    },
    {
      "heading": "Check the latest email or SMS from the airline first; schedule changes",
      "body": "Check the latest email or SMS from the airline first; schedule changes are usually sent there."
    },
    {
      "heading": "Open the airline's official website or app and use Manage Booking or M",
      "body": "Open the airline's official website or app and use Manage Booking or My Booking with your booking reference and surname to view the current itinerary."
    },
    {
      "heading": "Compare the departure time, terminal and check-in deadline with your t",
      "body": "Compare the departure time, terminal and check-in deadline with your ticket, and complete online check-in if it is open."
    },
    {
      "heading": "If the times differ between messages, or the flight shows cancelled, c",
      "body": "If the times differ between messages, or the flight shows cancelled, contact the airline through its official customer-care channels before travelling to the airport."
    }
  ],
  "notes": [
    "A timetable shows planned flights; your retrieved booking shows whether the airline still expects you on that flight.",
    "Third-party flight trackers can lag behind the airline. For decisions about leaving home, trust the airline and airport information first.",
    "Keep your phone charged and reachable on travel day so delay or gate messages reach you."
  ],
  "faqs": [
    {
      "q": "What details do I need to check my booking?",
      "a": "Usually your booking reference and the passenger surname exactly as booked."
    },
    {
      "q": "The airline changed my flight time. What should I do?",
      "a": "Follow the instructions in the airline's message, retrieve the booking to see the new itinerary, and contact the airline if the new time does not work for you."
    }
  ],
  "related": [
    "book-flight-in-nigeria",
    "choose-travel-insurance"
  ]
},
{
  "slug": "renew-nigerian-passport",
  "title": "How to Renew or Re-issue a Nigerian Passport",
  "category": "Travel",
  "summary": "Start on the official Nigeria Immigration Service passport portal, book your appointment and track the application.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigeria Immigration Service — Passport Application Services",
      "url": "https://passport.immigration.gov.ng/"
    },
    {
      "label": "Nigeria Immigration Service — Passport Application Tracking",
      "url": "https://track.immigration.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Go to the official Nigeria Immigration Service passport portal and cho",
      "body": "Go to the official Nigeria Immigration Service passport portal and choose Apply for Renewal/Re-issue."
    },
    {
      "heading": "Create or sign in to your account and complete the application careful",
      "body": "Create or sign in to your account and complete the application carefully with details that match your existing passport and supporting documents."
    },
    {
      "heading": "Pay only through the payment options presented on the official portal ",
      "body": "Pay only through the payment options presented on the official portal and keep the receipt and application or reference numbers."
    },
    {
      "heading": "Check centre availability, book an appointment for enrolment, and note",
      "body": "Check centre availability, book an appointment for enrolment, and note the documents the portal tells you to bring."
    },
    {
      "heading": "Attend the passport office on your appointment date for capture and ve",
      "body": "Attend the passport office on your appointment date for capture and verification with your old passport and required documents."
    },
    {
      "heading": "Track the application on the official tracking portal with your applic",
      "body": "Track the application on the official tracking portal with your application and reference numbers, and collect the passport as instructed."
    }
  ],
  "notes": [
    "Requirements, fees and timelines change; follow the current instructions on the official portal rather than social-media posts or agents.",
    "Do not pay anyone who promises to bypass the portal or appointment system; keep payments and receipts traceable.",
    "Start early if you have travel plans, and check that your passport validity meets your destination and airline rules before booking non-refundable travel."
  ],
  "faqs": [
    {
      "q": "Where do I start a renewal?",
      "a": "On the Nigeria Immigration Service passport portal, under Apply for Renewal/Re-issue."
    },
    {
      "q": "How do I know when it is ready?",
      "a": "Use the official tracking portal with your application and reference numbers, and follow the collection instructions given to you."
    }
  ],
  "related": [
    "passport-photo-with-phone",
    "book-flight-in-nigeria",
    "choose-travel-insurance"
  ]
},
{
  "slug": "choose-travel-insurance",
  "title": "How to Choose Travel Insurance From Nigeria",
  "category": "Travel",
  "summary": "Verify the insurer, match cover to your destination and visa rules, and read exclusions before you pay.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "NAICOM — Frequently Asked Questions and Verify an Operator",
      "url": "https://naicom.gov.ng/faq-2"
    },
    {
      "label": "NAICOM — Policy verification portal information",
      "url": "https://portal.naicom.gov.ng/Public/Public_Introduction.aspx"
    },
    {
      "label": "EU External Action Service — Schengen travel medical insurance",
      "url": "https://www.eeas.europa.eu/kazakhstan/travel-study_en"
    }
  ],
  "steps": [
    {
      "heading": "List your destinations, travel dates, activities and any visa requirem",
      "body": "List your destinations, travel dates, activities and any visa requirement for insurance before asking for quotes."
    },
    {
      "heading": "Check the insurer's legal name with NAICOM's Verify an Operator tool o",
      "body": "Check the insurer's legal name with NAICOM's Verify an Operator tool or licensed entities list before paying."
    },
    {
      "heading": "Compare medical cover, emergency evacuation and repatriation, cancella",
      "body": "Compare medical cover, emergency evacuation and repatriation, cancellation, baggage and delay benefits, plus limits, excess and exclusions."
    },
    {
      "heading": "For a Schengen short-stay visa, confirm the policy provides at least E",
      "body": "For a Schengen short-stay visa, confirm the policy provides at least EUR 30,000 of travel medical cover, valid across the Schengen area for the whole stay, including emergency treatment, hospitalisation and repatriation."
    },
    {
      "heading": "Enter traveller names and dates exactly as in the passport, pay throug",
      "body": "Enter traveller names and dates exactly as in the passport, pay through the insurer's official channel, and save the policy certificate and emergency assistance number."
    },
    {
      "heading": "If the policy has a unique policy ID, verify it on NAICOM's portal and",
      "body": "If the policy has a unique policy ID, verify it on NAICOM's portal and check the details match what the insurer gave you."
    }
  ],
  "notes": [
    "A cheap certificate that does not meet your visa or destination rules can lead to refusal; the policy wording, not the advert, decides what is covered.",
    "Declare pre-existing medical conditions and planned activities honestly; undisclosed facts can invalidate a claim.",
    "Keep receipts, medical reports, police reports and airline notices if anything goes wrong; claims depend on evidence."
  ],
  "faqs": [
    {
      "q": "Is travel insurance compulsory?",
      "a": "It depends on the destination and visa. Schengen short-stay applicants must show qualifying travel medical insurance; for many other trips it is optional but still protects against large medical and disruption costs."
    },
    {
      "q": "How do I check a Nigerian insurer is licensed?",
      "a": "Use NAICOM's Verify an Operator tool with the company name or licence number, and match the underwriter named on your policy."
    }
  ],
  "related": [
    "book-flight-in-nigeria",
    "check-flight-status",
    "renew-nigerian-passport"
  ]
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I register for JAMB without a NIN?",
      "a": "No. JAMB profile creation is tied to your National Identification Number."
    },
    {
      "q": "Can I complete JAMB registration fully at home?",
      "a": "You can start pre-registration online, but biometric capture and completion are done at an accredited CBT centre."
    }
  ],
  "notes": [
    "Do not pay anyone or a cybercafe to do the free pre-registration for you; JAMB warns against this.",
    "Use one valid phone number and email address you control.",
    "Confirm the current registration window and approved centres on jamb.gov.ng before travelling."
  ],
  "related": [
    "print-jamb-exam-slip",
    "jamb-direct-entry-registration",
    "post-utme-screening-nigeria"
  ],
  "slug": "jamb-registration-nigeria",
  "sources": [
    {
      "label": "jamb.gov.ng",
      "url": "https://jamb.gov.ng/"
    },
    {
      "label": "prereg.jamb.gov.ng",
      "url": "https://prereg.jamb.gov.ng/sign-in"
    },
    {
      "label": "jamb.gov.ng",
      "url": "https://www.jamb.gov.ng/News"
    }
  ],
  "steps": [
    {
      "heading": "Get your NIN ready and generate a JAMB profile code free on jamb",
      "body": "Get your NIN ready and generate a JAMB profile code free on jamb.gov.ng or the pre-registration portal, or by sending NIN followed by your 11-digit NIN to 55019 or 66019 from the phone number you will use for registration."
    },
    {
      "heading": "Use the profile code to obtain your UTME ePIN only through a channel J",
      "body": "Use the profile code to obtain your UTME ePIN only through a channel JAMB lists for the current exercise, and keep the payment evidence."
    },
    {
      "heading": "Check the subject combination and entry requirements for your chosen c",
      "body": "Check the subject combination and entry requirements for your chosen course and institution on JAMB IBASS before you finalise your choices."
    },
    {
      "heading": "Go to a JAMB-accredited CBT centre with your profile code and ePIN for",
      "body": "Go to a JAMB-accredited CBT centre with your profile code and ePIN for biometric capture and completion of registration, then verify every detail on your registration slip before leaving."
    }
  ],
  "summary": "Create your JAMB profile with your NIN, buy the ePIN through an approved channel, then complete biometric registration at an accredited CBT centre.",
  "title": "How to Register for JAMB UTME in Nigeria"
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "What if my centre or time looks wrong?",
      "a": "Contact JAMB through official support or visit a JAMB office promptly."
    },
    {
      "q": "Do I need the slip to enter?",
      "a": "Take the printed slip; it identifies you and shows where and when you write."
    }
  ],
  "notes": [
    "Examination slip differs from registration slip; it carries exam schedule and venue.",
    "Keep a soft copy as backup."
  ],
  "related": [
    "jamb-registration-nigeria",
    "jamb-change-of-course-institution",
    "post-utme-screening-nigeria"
  ],
  "slug": "print-jamb-exam-slip",
  "sources": [
    {
      "label": "jamb.gov.ng",
      "url": "https://jamb.gov.ng/"
    },
    {
      "label": "jamb.gov.ng",
      "url": "https://www.jamb.gov.ng/News"
    }
  ],
  "steps": [
    {
      "heading": "Wait for JAMB to announce that examination slip printing is open for y",
      "body": "Wait for JAMB to announce that examination slip printing is open for your UTME year on jamb.gov.ng."
    },
    {
      "heading": "Follow the slip-printing or e-Facility link from the official JAMB web",
      "body": "Follow the slip-printing or e-Facility link from the official JAMB website; do not use a look-alike site."
    },
    {
      "heading": "Enter the detail the portal requests, such as registration number, reg",
      "body": "Enter the detail the portal requests, such as registration number, registered email or phone, and generate the slip."
    },
    {
      "heading": "Check name, photograph, registration number, subjects, centre, date an",
      "body": "Check name, photograph, registration number, subjects, centre, date and time, then download and print clear copies."
    }
  ],
  "summary": "When JAMB activates slip printing, retrieve your examination slip from the official portal to confirm centre, date and time.",
  "title": "How to Print Your JAMB Examination Slip"
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I do it from home?",
      "a": "Yes, through the JAMB portal."
    },
    {
      "q": "When is it effective?",
      "a": "After JAMB processes and approves it."
    }
  ],
  "notes": [
    "Service is available after results and has a time lapse; check it is open.",
    "Confirm requirements on IBASS; change does not guarantee admission."
  ],
  "related": [
    "jamb-registration-nigeria",
    "post-utme-screening-nigeria",
    "print-jamb-admission-letter"
  ],
  "slug": "jamb-change-of-course-institution",
  "sources": [
    {
      "label": "portal.jamb.gov.ng",
      "url": "https://portal.jamb.gov.ng/changeOfCourse_Inst.htm"
    },
    {
      "label": "portal.jamb.gov.ng",
      "url": "https://portal.jamb.gov.ng/correction.htm"
    }
  ],
  "steps": [
    {
      "heading": "Sign in to the JAMB portal with registered email and password",
      "body": "Sign in to the JAMB portal with registered email and password."
    },
    {
      "heading": "Select Correction of Data, then Course/Institution, and note the Trans",
      "body": "Select Correction of Data, then Course/Institution, and note the Transaction ID."
    },
    {
      "heading": "Pay through a gateway offered on the portal and confirm payment in My ",
      "body": "Pay through a gateway offered on the portal and confirm payment in My Payment."
    },
    {
      "heading": "Enter exam year and registration number, choose new course/institution",
      "body": "Enter exam year and registration number, choose new course/institution, review and submit."
    }
  ],
  "summary": "Use Correction of Data on the JAMB portal to change preferred course or institution after results.",
  "title": "How to Do JAMB Change of Course or Institution"
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Do Direct Entry candidates write UTME?",
      "a": "Admission is based on approved qualification, but register with JAMB and CAPS."
    },
    {
      "q": "Does it guarantee 200 level?",
      "a": "Institution decides based on requirements and places."
    }
  ],
  "notes": [
    "Requirements differ by course/institution.",
    "Confirm current window on jamb.gov.ng."
  ],
  "related": [
    "jamb-registration-nigeria",
    "post-utme-screening-nigeria",
    "print-jamb-admission-letter"
  ],
  "slug": "jamb-direct-entry-registration",
  "sources": [
    {
      "label": "jamb.gov.ng",
      "url": "https://www.jamb.gov.ng/News"
    },
    {
      "label": "ibass.jamb.gov.ng",
      "url": "https://ibass.jamb.gov.ng/eligibility-checker"
    },
    {
      "label": "portal.jamb.gov.ng",
      "url": "https://portal.jamb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm on IBASS your qualification is accepted for your course/instit",
      "body": "Confirm on IBASS your qualification is accepted for your course/institution."
    },
    {
      "heading": "Generate JAMB profile code with NIN through official JAMB channels",
      "body": "Generate JAMB profile code with NIN through official JAMB channels."
    },
    {
      "heading": "Obtain Direct Entry document/ePIN through a channel JAMB lists",
      "body": "Obtain Direct Entry document/ePIN through a channel JAMB lists."
    },
    {
      "heading": "Complete registration and biometrics at accredited CBT centre with acc",
      "body": "Complete registration and biometrics at accredited CBT centre with accurate certificate details."
    }
  ],
  "summary": "For A-level or approved qualifications seeking 200 level; check eligibility, then register through JAMB.",
  "title": "How to Register for JAMB Direct Entry"
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Does every school hold a test?",
      "a": "No, some screen documents/scores online."
    },
    {
      "q": "Is school list enough without CAPS?",
      "a": "No, accept offer on CAPS too."
    }
  ],
  "notes": [
    "Format/score/charges are institution-specific.",
    "Upload O-level to JAMB record.",
    "Beware fake portals."
  ],
  "related": [
    "jamb-change-of-course-institution",
    "print-jamb-admission-letter",
    "jamb-registration-nigeria"
  ],
  "slug": "post-utme-screening-nigeria",
  "sources": [
    {
      "label": "jamb.gov.ng",
      "url": "https://jamb.gov.ng/"
    },
    {
      "label": "ibass.jamb.gov.ng",
      "url": "https://ibass.jamb.gov.ng/eligibility-checker"
    }
  ],
  "steps": [
    {
      "heading": "Read screening advert on institution official website fully",
      "body": "Read screening advert on institution official website fully."
    },
    {
      "heading": "Confirm UTME requirement, choice and O-level credits; change instituti",
      "body": "Confirm UTME requirement, choice and O-level credits; change institution first if required/open."
    },
    {
      "heading": "Register on admissions portal named in advert, pay only approved chann",
      "body": "Register on admissions portal named in advert, pay only approved channel, print confirmation."
    },
    {
      "heading": "Sit test or document screening as directed, monitor portal and CAPS, a",
      "body": "Sit test or document screening as directed, monitor portal and CAPS, accept offer promptly."
    }
  ],
  "summary": "Screening is run by each institution; follow its official advert/portal, then watch CAPS.",
  "title": "How to Apply for Post-UTME Screening in Nigeria"
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Who is a private candidate?",
      "a": "Candidate registering personally, not through school."
    },
    {
      "q": "Can I choose exact centre?",
      "a": "Choose town; WAEC assigns centre."
    }
  ],
  "notes": [
    "Official title WASSCE for Private Candidates.",
    "Check names before submitting.",
    "Confirm series/date/payment officially."
  ],
  "related": [
    "neco-gce-registration",
    "jamb-registration-nigeria",
    "post-utme-screening-nigeria"
  ],
  "slug": "waec-gce-registration",
  "sources": [
    {
      "label": "registration.waecdirect.org",
      "url": "https://registration.waecdirect.org/Home/HowToRegister"
    }
  ],
  "steps": [
    {
      "heading": "Go to WAEC private-candidate portal and confirm registration open",
      "body": "Go to WAEC private-candidate portal and confirm registration open."
    },
    {
      "heading": "Enrol fingerprints/personal details with Biometric Data Capture softwa",
      "body": "Enrol fingerprints/personal details with Biometric Data Capture software or at centre."
    },
    {
      "heading": "Enter biodata, picture, contacts, examination state/town; centre assig",
      "body": "Enter biodata, picture, contacts, examination state/town; centre assigned automatically."
    },
    {
      "heading": "Select subjects (English/Maths compulsory, 8-9 subjects), preview, sub",
      "body": "Select subjects (English/Maths compulsory, 8-9 subjects), preview, submit, print admission notice/photo card."
    }
  ],
  "summary": "Register on WAEC Nigeria portal with fingerprint capture, biodata, town and subjects.",
  "title": "How to Register for WAEC GCE (WASSCE for Private Candidates)"
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Can I register myself?",
      "a": "Yes, or via cybercafe, then biometrics."
    },
    {
      "q": "Proof complete?",
      "a": "Uploaded record and photo card."
    }
  ],
  "notes": [
    "External is outside school system.",
    "Confirm fees/dates/mode officially."
  ],
  "related": [
    "waec-gce-registration",
    "jamb-registration-nigeria",
    "post-utme-screening-nigeria"
  ],
  "slug": "neco-gce-registration",
  "sources": [
    {
      "label": "neco.gov.ng",
      "url": "https://neco.gov.ng/exams/ssce-external"
    },
    {
      "label": "neco.gov.ng",
      "url": "https://neco.gov.ng/faq"
    }
  ],
  "steps": [
    {
      "heading": "Read current SSCE External guidelines/timetable on neco",
      "body": "Read current SSCE External guidelines/timetable on neco.gov.ng."
    },
    {
      "heading": "Create/activate account with email/phone and log in",
      "body": "Create/activate account with email/phone and log in."
    },
    {
      "heading": "Pay through approved options and purchase token/quota as directed",
      "body": "Pay through approved options and purchase token/quota as directed."
    },
    {
      "heading": "Register biodata/subjects, capture biometrics at reputable point for u",
      "body": "Register biodata/subjects, capture biometrics at reputable point for upload."
    },
    {
      "heading": "Print photo card with examination number",
      "body": "Print photo card with examination number."
    }
  ],
  "summary": "Create account on NECO external portal, pay, enter biodata and capture biometrics.",
  "title": "How to Register for NECO GCE (SSCE External)"
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Print before CAPS accept?",
      "a": "Accept first."
    },
    {
      "q": "Why school asks JAMB letter?",
      "a": "National record/matriculation list."
    }
  ],
  "notes": [
    "Verify letter/result slip with institution admission officer.",
    "Check name/course/institution match CAPS."
  ],
  "related": [
    "post-utme-screening-nigeria",
    "jamb-change-of-course-institution",
    "nysc-mobilization-list"
  ],
  "slug": "print-jamb-admission-letter",
  "sources": [
    {
      "label": "portal.jamb.gov.ng",
      "url": "https://portal.jamb.gov.ng/adminprinting.htm"
    },
    {
      "label": "efacility.jamb.gov.ng",
      "url": "https://efacility.jamb.gov.ng/CheckMatriculationList"
    }
  ],
  "steps": [
    {
      "heading": "Accept admission offer on CAPS first",
      "body": "Accept admission offer on CAPS first."
    },
    {
      "heading": "Sign in to JAMB portal",
      "body": "Sign in to JAMB portal."
    },
    {
      "heading": "Select Print Admission Letter and note Transaction ID",
      "body": "Select Print Admission Letter and note Transaction ID."
    },
    {
      "heading": "Pay via portal gateway and confirm",
      "body": "Pay via portal gateway and confirm."
    },
    {
      "heading": "Enter exam year/registration number, print letter, keep copies",
      "body": "Enter exam year/registration number, print letter, keep copies."
    }
  ],
  "summary": "After accepting CAPS offer, use Print Admission Letter on JAMB portal.",
  "title": "How to Print Your JAMB Admission Letter"
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Name not on list?",
      "a": "Contact institution first."
    },
    {
      "q": "Correct DOB myself?",
      "a": "Some self-services exist; raise list errors with institution."
    }
  ],
  "notes": [
    "Only approved-list graduates can register.",
    "Foreign-trained separate process.",
    "Use official NYSC sites only."
  ],
  "related": [
    "nysc-relocation",
    "print-jamb-admission-letter",
    "birth-certificate-npc-nigeria"
  ],
  "slug": "nysc-mobilization-list",
  "sources": [
    {
      "label": "nysc.gov.ng",
      "url": "https://www.nysc.gov.ng/faq.html"
    },
    {
      "label": "nysc.gov.ng",
      "url": "https://www.nysc.gov.ng/mobtable.html"
    }
  ],
  "steps": [
    {
      "heading": "Check mobilization timetable on nysc",
      "body": "Check mobilization timetable on nysc.gov.ng."
    },
    {
      "heading": "Verify details uploaded by institution via Senate list page",
      "body": "Verify details uploaded by institution via Senate list page."
    },
    {
      "heading": "Confirm name/DOB/course/qualification; report errors to institution",
      "body": "Confirm name/DOB/course/qualification; report errors to institution."
    },
    {
      "heading": "When registration opens and name listed, create NYSC account and regis",
      "body": "When registration opens and name listed, create NYSC account and register."
    }
  ],
  "summary": "Verify Senate/Academic Board approved list details on NYSC portal before registration.",
  "title": "How to Check the NYSC Mobilization (Senate) List"
},
{
  "category": "School & JAMB",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "When apply?",
      "a": "Dashboard self-service during/after camp as available."
    },
    {
      "q": "Where letter?",
      "a": "Dashboard after approval."
    }
  ],
  "notes": [
    "Not guaranteed; vetted online.",
    "Do not travel on unapproved application."
  ],
  "related": [
    "nysc-mobilization-list",
    "marriage-certificate-nigeria",
    "birth-certificate-npc-nigeria"
  ],
  "slug": "nysc-relocation",
  "sources": [
    {
      "label": "nysc.gov.ng",
      "url": "https://www.nysc.gov.ng/faq.html"
    },
    {
      "label": "nysc.gov.ng",
      "url": "https://www.nysc.gov.ng/corpmob.html"
    }
  ],
  "steps": [
    {
      "heading": "Log in dashboard, open relocation service when available",
      "body": "Log in dashboard, open relocation service when available."
    },
    {
      "heading": "State ground truthfully, select state",
      "body": "State ground truthfully, select state."
    },
    {
      "heading": "Upload documents: marriage certificate/change of name/domicile/ID, or ",
      "body": "Upload documents: marriage certificate/change of name/domicile/ID, or medical report from federal/state general hospital."
    },
    {
      "heading": "Submit, monitor dashboard, print letter if approved, report as directe",
      "body": "Submit, monitor dashboard, print letter if approved, report as directed."
    }
  ],
  "summary": "Apply online via NYSC dashboard with documents for marriage/health grounds.",
  "title": "How to Apply for NYSC Relocation"
},
{
  "category": "Government & NIN",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Moved state, register again?",
      "a": "No, transfer record."
    },
    {
      "q": "Downloadable PVC?",
      "a": "Eligible online transfer/update/replacement slip to print."
    }
  ],
  "notes": [
    "Citizen 18+, resident/working/originating area.",
    "Windows close before elections.",
    "Vote where registered."
  ],
  "related": [
    "birth-certificate-npc-nigeria",
    "driver-licence-new-renewal-nigeria",
    "police-character-certificate-nigeria"
  ],
  "slug": "voter-registration-pvc-transfer",
  "sources": [
    {
      "label": "inecnigeria.org",
      "url": "https://inecnigeria.org/press/get-your-downloadable-pvc"
    },
    {
      "label": "inecnigeria.org",
      "url": "https://inecnigeria.org/"
    },
    {
      "label": "inecnigeria.org",
      "url": "https://inecnigeria.org/voters/education"
    }
  ],
  "steps": [
    {
      "heading": "Check inecnigeria",
      "body": "Check inecnigeria.org exercise/services open."
    },
    {
      "heading": "Go to INEC portal linked officially, create/sign in",
      "body": "Go to INEC portal linked officially, create/sign in."
    },
    {
      "heading": "Choose new/transfer/update/replacement; do not register afresh if reco",
      "body": "Choose new/transfer/update/replacement; do not register afresh if record exists."
    },
    {
      "heading": "Complete form, attend INEC centre for biometrics if directed, keep sli",
      "body": "Complete form, attend INEC centre for biometrics if directed, keep slip."
    },
    {
      "heading": "Collect PVC or download eligible PVC slip via portal",
      "body": "Collect PVC or download eligible PVC slip via portal."
    }
  ],
  "summary": "INEC CVR portal/offices handle registration, transfer, update and PVC replacement when open.",
  "title": "How to Register to Vote, Transfer or Replace Your PVC"
},
{
  "category": "Government & NIN",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Renew without centre?",
      "a": "Bypass capture for some; portal shows eligibility."
    },
    {
      "q": "Who issues?",
      "a": "FRSC centre temporary, state office permanent."
    }
  ],
  "notes": [
    "At least 18 for private licence.",
    "Confirm fee/validity officially; avoid agents."
  ],
  "related": [
    "vehicle-papers-renewal-nigeria",
    "voter-registration-pvc-transfer",
    "police-character-certificate-nigeria"
  ],
  "slug": "driver-licence-new-renewal-nigeria",
  "sources": [
    {
      "label": "frsc.gov.ng",
      "url": "https://frsc.gov.ng/wp-content/uploads/2024/05/SLAs-TO-PEBEC.pdf"
    },
    {
      "label": "frsc.gov.ng",
      "url": "https://frsc.gov.ng/home/?p=143"
    }
  ],
  "steps": [
    {
      "heading": "New: learner permit, accredited driving school",
      "body": "New: learner permit, accredited driving school."
    },
    {
      "heading": "Complete training/exams, certificate, driving test/checks",
      "body": "Complete training/exams, certificate, driving test/checks."
    },
    {
      "heading": "Submit application online via FRSC-linked portal, pay approved channel",
      "body": "Submit application online via FRSC-linked portal, pay approved channel."
    },
    {
      "heading": "Confirm payment at BIR/MVAA, attend FRSC centre vision/biometrics",
      "body": "Confirm payment at BIR/MVAA, attend FRSC centre vision/biometrics."
    },
    {
      "heading": "Collect temporary, then permanent; renewal same payment/confirmation/c",
      "body": "Collect temporary, then permanent; renewal same payment/confirmation/capture."
    }
  ],
  "summary": "New: driving school/tests. Renewal: online form, payment confirmation, vision/biometrics.",
  "title": "How to Get or Renew a Driver's Licence in Nigeria"
},
{
  "category": "Government & NIN",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Third-party compulsory?",
      "a": "Yes."
    },
    {
      "q": "Renew different state?",
      "a": "Normally state of registration; ask authorities if moved."
    }
  ],
  "notes": [
    "Insurance legally required; avoid fake certificates.",
    "State portals/charges differ."
  ],
  "related": [
    "driver-licence-new-renewal-nigeria",
    "police-character-certificate-nigeria",
    "voter-registration-pvc-transfer"
  ],
  "slug": "vehicle-papers-renewal-nigeria",
  "sources": [
    {
      "label": "frsc.gov.ng",
      "url": "https://frsc.gov.ng/wp-content/uploads/2024/05/SLAs-TO-PEBEC.pdf"
    },
    {
      "label": "naicom.gov.ng",
      "url": "https://naicom.gov.ng/2025/04/14/beware-of-illegal-third-party-motor-insurance-operators"
    }
  ],
  "steps": [
    {
      "heading": "Gather licence, ownership, plate/details, check expiry",
      "body": "Gather licence, ownership, plate/details, check expiry."
    },
    {
      "heading": "Renew vehicle licence via state MLA/MVAA or official portal, approved ",
      "body": "Renew vehicle licence via state MLA/MVAA or official portal, approved payment."
    },
    {
      "heading": "Vehicle inspection for roadworthiness certificate",
      "body": "Vehicle inspection for roadworthiness certificate."
    },
    {
      "heading": "Buy/renew third-party insurance from NAICOM-licensed insurer, verify l",
      "body": "Buy/renew third-party insurance from NAICOM-licensed insurer, verify list."
    },
    {
      "heading": "Collect documents, check plate/chassis/engine, keep in vehicle",
      "body": "Collect documents, check plate/chassis/engine, keep in vehicle."
    }
  ],
  "summary": "Renew licence, roadworthiness and compulsory third-party insurance via state authority/licensed insurer.",
  "title": "How to Renew Your Vehicle Papers and Insurance in Nigeria"
},
{
  "category": "Government & NIN",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Adult no certificate?",
      "a": "Birth attestation."
    },
    {
      "q": "Baby without NIN?",
      "a": "Yes with parent/guardian valid NIN."
    }
  ],
  "notes": [
    "Account creators 18+.",
    "Download after approval."
  ],
  "related": [
    "marriage-certificate-nigeria",
    "voter-registration-pvc-transfer",
    "nysc-mobilization-list"
  ],
  "slug": "birth-certificate-npc-nigeria",
  "sources": [
    {
      "label": "nationalpopulation.gov.ng",
      "url": "https://nationalpopulation.gov.ng/FAQs"
    },
    {
      "label": "nationalpopulation.gov.ng",
      "url": "https://nationalpopulation.gov.ng/faq-vitalreg"
    },
    {
      "label": "nationalpopulation.gov.ng",
      "url": "https://nationalpopulation.gov.ng/civil-registration"
    }
  ],
  "steps": [
    {
      "heading": "Choose registration 0-17 or attestation 18+",
      "body": "Choose registration 0-17 or attestation 18+."
    },
    {
      "heading": "nationalpopulation",
      "body": "nationalpopulation.gov.ng Services, account with name/email/NIN, facial verification if required."
    },
    {
      "heading": "Enter details; parent/guardian NIN can register child without child NI",
      "body": "Enter details; parent/guardian NIN can register child without child NIN."
    },
    {
      "heading": "Submit documents/payment as portal requires",
      "body": "Submit documents/payment as portal requires."
    },
    {
      "heading": "Check dashboard, download after approval or visit NPC LGA centre",
      "body": "Check dashboard, download after approval or visit NPC LGA centre."
    }
  ],
  "summary": "NPC registers ages 0-17, attestation for adults via VitalReg/centres.",
  "title": "How to Get a Birth Certificate or Attestation from NPC"
},
{
  "category": "Government & NIN",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Church/customary same?",
      "a": "Not automatically statutory."
    },
    {
      "q": "Traditional already?",
      "a": "Ask registry confirmation of marriage."
    }
  ],
  "notes": [
    "Incomplete documents can stop marriage.",
    "Confirm fee/availability officially."
  ],
  "related": [
    "birth-certificate-npc-nigeria",
    "nysc-relocation",
    "police-character-certificate-nigeria"
  ],
  "slug": "marriage-certificate-nigeria",
  "sources": [
    {
      "label": "candb.interior.gov.ng",
      "url": "https://candb.interior.gov.ng/marriage/"
    },
    {
      "label": "candb.interior.gov.ng",
      "url": "https://candb.interior.gov.ng/home-2/"
    },
    {
      "label": "candb.interior.gov.ng",
      "url": "https://candb.interior.gov.ng/faq/"
    }
  ],
  "steps": [
    {
      "heading": "Create account on marriage portal, choose ordinary/special",
      "body": "Create account on marriage portal, choose ordinary/special."
    },
    {
      "heading": "Enter partners, upload birth/age, photos, bachelorhood/spinsterhood af",
      "body": "Enter partners, upload birth/age, photos, bachelorhood/spinsterhood affidavit, divorce/death evidence if applicable."
    },
    {
      "heading": "Pay approved channel, keep evidence/appointment",
      "body": "Pay approved channel, keep evidence/appointment."
    },
    {
      "heading": "Attend registry oath/interview with originals and witness each side",
      "body": "Attend registry oath/interview with originals and witness each side."
    },
    {
      "heading": "Complete ceremony, collect certificate, check details",
      "body": "Complete ceremony, collect certificate, check details."
    }
  ],
  "summary": "Apply on Ministry of Interior portal, upload documents, attend registry oath/ceremony.",
  "title": "How to Get a Marriage Certificate from a Federal Marriage Registry"
},
{
  "category": "Government & NIN",
  "checked": "1 January 2027",
  "faqs": [
    {
      "q": "Pay biometrics?",
      "a": "No, free per POSSAP."
    },
    {
      "q": "ID needed?",
      "a": "Recognised ID; details retrieved NIMC/NIBSS."
    }
  ],
  "notes": [
    "Different from Police Extract.",
    "Official portal only."
  ],
  "related": [
    "birth-certificate-npc-nigeria",
    "driver-licence-new-renewal-nigeria",
    "vehicle-papers-renewal-nigeria"
  ],
  "slug": "police-character-certificate-nigeria",
  "sources": [
    {
      "label": "possap.gov.ng",
      "url": "https://possap.gov.ng/"
    },
    {
      "label": "possap.gov.ng",
      "url": "https://www.possap.gov.ng/faq"
    },
    {
      "label": "npf.gov.ng",
      "url": "https://npf.gov.ng/all/services"
    }
  ],
  "steps": [
    {
      "heading": "Create/sign in possap",
      "body": "Create/sign in possap.gov.ng with recognised ID."
    },
    {
      "heading": "Select Police Character Certificate, fill form, upload photo/documents",
      "body": "Select Police Character Certificate, fill form, upload photo/documents."
    },
    {
      "heading": "Generate invoice, pay bank/app/POS/card",
      "body": "Generate invoice, pay bank/app/POS/card."
    },
    {
      "heading": "Attend biometric/physical inspection as directed; capturing free",
      "body": "Attend biometric/physical inspection as directed; capturing free."
    },
    {
      "heading": "Track portal, collect/download when issued",
      "body": "Track portal, collect/download when issued."
    }
  ],
  "summary": "Request via POSSAP police portal, then biometric capture as directed.",
  "title": "How to Apply for a Police Character Certificate in Nigeria"
},
{
  "slug": "cac-post-incorporation-changes-nigeria",
  "title": "How to Make CAC Post-Incorporation Changes in Nigeria",
  "category": "Business",
  "summary": "Update directors, shareholders, address or other company details with the Corporate Affairs Commission after incorporation, and keep your records consistent everywhere.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Corporate Affairs Commission",
      "url": "https://www.cac.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Decide exactly what is changing",
      "body": "List the old and new details side by side: registered address, directors, shareholders, share capital, company secretary or objects. Check your memorandum and articles first, because some changes need a special resolution or an amendment, not just a form."
    },
    {
      "heading": "Hold and record the proper meeting",
      "body": "Convene the board or general meeting your articles require, pass the resolution, and keep signed minutes. Banks, auditors and future investors may ask for the resolution long after CAC has approved the filing."
    },
    {
      "heading": "File on the CAC portal",
      "body": "Log in to the CAC Company Registration Portal, open the post-incorporation section for your company, complete the relevant form, upload the resolution and supporting documents, and pay only through the portal payment channel shown there."
    },
    {
      "heading": "Update every other record",
      "body": "After approval, download the updated documents and notify your bank, tax office, landlord, insurers and major customers. A CAC record that disagrees with your bank mandate or tax file creates delays when you need a loan, tender or contract."
    }
  ],
  "notes": [
    "Keep the CAC acknowledgement and approved documents with your incorporation certificate, not in a chat thread.",
    "Do not backdate minutes. Record the real meeting date and file promptly."
  ],
  "faqs": [
    {
      "q": "Can an agent file for me?",
      "a": "Yes, many people use an accredited agent or lawyer, but ask for the portal acknowledgement and approved documents in your company name and keep your own portal access."
    },
    {
      "q": "What if I only moved office?",
      "a": "A registered-address change still needs to be filed with CAC and then updated with your bank and tax office, so official letters reach you."
    }
  ],
  "related": []
},
{
  "slug": "register-trademark-nigeria",
  "title": "How to Register a Trademark in Nigeria",
  "category": "Business",
  "summary": "Protect your business name, logo or slogan as a trademark through Nigeria's intellectual property office, starting with a search before you spend on branding.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Intellectual Property Office Nigeria",
      "url": "https://www.iponigeria.com/"
    },
    {
      "label": "Corporate Affairs Commission",
      "url": "https://www.cac.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Search before you file",
      "body": "Search the trademark register and also check CAC names, social handles and domains for similar marks in your line of business. A name can be available at CAC and still clash with an existing trademark."
    },
    {
      "heading": "Choose the right classes",
      "body": "Trademarks are registered for classes of goods or services. List what you actually sell now and what you credibly plan to sell, because protection is tied to those classes."
    },
    {
      "heading": "File the application",
      "body": "Prepare a clear image of the mark, the owner's correct legal name and address, and the class list, then file through the IP office or an accredited trademark agent. Keep the filing acknowledgement and application number safe."
    },
    {
      "heading": "Respond and watch for publication",
      "body": "Answer any office objections within the time given and monitor publication for opposition. Once registered, use the mark consistently and diarise renewal so protection does not lapse."
    }
  ],
  "notes": [
    "Registering a business name at CAC is not the same as owning a trademark.",
    "Keep dated evidence of first use: invoices, packaging, adverts and screenshots."
  ],
  "faqs": [
    {
      "q": "Can I trademark a slogan?",
      "a": "Possibly, if it distinguishes your goods or services and is not merely descriptive. A search and professional advice help before you print packaging."
    },
    {
      "q": "Do I need a logo first?",
      "a": "You can often protect a word mark, a logo, or both. Decide which version customers actually recognise before filing."
    }
  ],
  "related": []
},
{
  "slug": "nafdac-product-registration-nigeria",
  "title": "How to Register a Product with NAFDAC in Nigeria",
  "category": "Business",
  "summary": "Understand the NAFDAC route for food, drinks, cosmetics, drugs and related products, from facility standards to labelling and approval.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "NAFDAC",
      "url": "https://www.nafdac.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm your product category",
      "body": "Check whether your product is food, a beverage, cosmetic, drug, medical device or another regulated item, and whether it is made in Nigeria or imported. The category decides the documents, tests and facility requirements."
    },
    {
      "heading": "Get your facility and process ready",
      "body": "NAFDAC looks beyond the recipe: premises, hygiene, equipment, water, storage, staff practices and batch records matter. Fix obvious gaps before inspection instead of hoping they will be overlooked."
    },
    {
      "heading": "Prepare documents and samples",
      "body": "Assemble business registration, product specifications, ingredient or composition details, labels, and samples exactly as the current NAFDAC guidance for your category requires. Make sure the label name, net content and manufacturer details match your application."
    },
    {
      "heading": "Apply, respond and maintain approval",
      "body": "Submit through the official NAFDAC channel, respond to queries, and complete any inspection or laboratory steps. After approval, keep production consistent with what was registered and renew or vary the registration when required."
    }
  ],
  "notes": [
    "Do not sell first and register later; unregistered regulated products can be seized and your adverts can be taken down.",
    "Use only contact details and payment channels published on the official NAFDAC website."
  ],
  "faqs": [
    {
      "q": "Does a CAC certificate replace NAFDAC approval?",
      "a": "No. CAC registers the business; NAFDAC regulates the safety and quality of the product itself."
    },
    {
      "q": "Can I change my label after approval?",
      "a": "Material label or formulation changes may need NAFDAC notification or a variation. Check before printing new packaging in bulk."
    }
  ],
  "related": []
},
{
  "slug": "son-product-certification-nigeria",
  "title": "How to Get SON Product Certification in Nigeria",
  "category": "Business",
  "summary": "Work through Standards Organisation of Nigeria certification for manufactured and imported products, including testing and factory or consignment checks.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Standards Organisation of Nigeria",
      "url": "https://son.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Identify the applicable standard",
      "body": "Find the Nigerian Industrial Standard or mandatory requirement for your product. If you manufacture locally, ask about the Mandatory Conformity Assessment Programme; importers should check the offshore conformity route before shipping."
    },
    {
      "heading": "Prepare your product and documents",
      "body": "Gather specifications, test reports, labels, business registration and production or import documents. Make sure samples sent for testing are the same quality customers will receive."
    },
    {
      "heading": "Apply and complete testing",
      "body": "Apply through the official SON channel for your route, pay only through official channels, and complete laboratory testing or factory inspection. Correct any failures at source rather than resubmitting the same product unchanged."
    },
    {
      "heading": "Use the mark correctly and stay compliant",
      "body": "Only use SON marks as authorised, keep batch and quality records, and prepare for surveillance checks. Certification is maintained, not earned once and forgotten."
    }
  ],
  "notes": [
    "Check SON requirements before importing a full container; correcting non-compliant goods after arrival is far more expensive.",
    "Keep test reports tied to batch numbers so you can answer customer or regulator queries."
  ],
  "faqs": [
    {
      "q": "Is SON the same as NAFDAC?",
      "a": "No. SON covers standards and product conformity broadly, while NAFDAC regulates food, drugs and related products. Some products need both."
    },
    {
      "q": "Can a small maker apply?",
      "a": "Yes, small manufacturers can apply, but the product and process still have to meet the standard for that item."
    }
  ],
  "related": []
},
{
  "slug": "vat-basics-small-business-nigeria",
  "title": "VAT Basics for Small Businesses in Nigeria",
  "category": "Business",
  "summary": "Understand when Value Added Tax applies, how to charge and record it, and why your invoice and filing records must agree.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Inland Revenue Service",
      "url": "https://www.firs.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm whether you must register and charge VAT",
      "body": "VAT rules and small-business thresholds change, so confirm your current obligation with the tax authority or a qualified tax adviser before you start adding VAT to prices. Do not copy another trader's practice blindly."
    },
    {
      "heading": "Show VAT clearly on invoices",
      "body": "Where VAT applies, show the amount for the goods or services, the VAT element and the total separately, with your business name, customer details and date. Clear invoices reduce disputes and make filing easier."
    },
    {
      "heading": "Track input and output VAT separately",
      "body": "Record VAT you charge customers and VAT you pay on eligible business purchases in separate columns. Mixing them into general sales and expenses makes your return hard to defend."
    },
    {
      "heading": "File and pay on time",
      "body": "Prepare your return from your records for the correct period, file through the official tax portal, and keep the acknowledgement and payment receipt. If sales were nil, check whether a nil return is still required."
    }
  ],
  "notes": [
    "VAT you collect is not your profit; set it aside so filing day does not become a cash-flow crisis.",
    "Confirm the current rate and threshold from official guidance before quoting prices."
  ],
  "faqs": [
    {
      "q": "Should I add VAT to every price?",
      "a": "Only if your business and supply are within the VAT rules. Get advice for your sector, especially for exempt or zero-rated items."
    },
    {
      "q": "What records should I keep?",
      "a": "Sales invoices, purchase invoices, receipts, bank statements and filed returns, organised by month."
    }
  ],
  "related": []
},
{
  "slug": "withholding-tax-basics-nigeria",
  "title": "Withholding Tax Basics in Nigeria",
  "category": "Business",
  "summary": "Learn how withholding tax deductions on contracts, rent, commissions and professional fees work, and how to claim credit for tax already deducted.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Inland Revenue Service",
      "url": "https://www.firs.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Identify payments that attract withholding",
      "body": "Withholding commonly applies to certain contract, consultancy, commission, rent and professional payments. The rate and treatment depend on the payment type and the recipient, so check current official guidance for each category."
    },
    {
      "heading": "Agree the treatment before payment",
      "body": "State in the contract or invoice whether the amount is gross or net and who bears the deduction. Surprises at payment time damage supplier relationships."
    },
    {
      "heading": "Deduct, remit and issue evidence",
      "body": "When you are the payer, deduct correctly, remit to the appropriate tax authority, and give the recipient evidence of the deduction. When a customer deducts from you, chase the credit note or receipt immediately."
    },
    {
      "heading": "Use credits in your tax filing",
      "body": "Keep withholding receipts by period and reconcile them with your sales ledger before filing company or personal income tax, so tax already deducted is not paid twice."
    }
  ],
  "notes": [
    "A deduction without a receipt is hard to claim later; follow up while the payer still has the file open.",
    "State and federal tax authorities have different roles depending on the taxpayer and payment."
  ],
  "faqs": [
    {
      "q": "Is withholding tax an extra tax?",
      "a": "Generally it is an advance collection credited against the recipient's final tax, provided you have the proper evidence."
    },
    {
      "q": "What if a client deducted but gave no receipt?",
      "a": "Ask in writing for the credit evidence and keep the remittance details with the invoice until it arrives."
    }
  ],
  "related": []
},
{
  "slug": "paye-employer-basics-nigeria",
  "title": "PAYE Basics for Employers in Nigeria",
  "category": "Business",
  "summary": "Set up Pay As You Earn deductions correctly when you employ staff, from payroll records to remittance and annual returns.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Inland Revenue Service",
      "url": "https://www.firs.gov.ng/"
    },
    {
      "label": "Joint Tax Board",
      "url": "https://www.jtb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Register and understand your state obligations",
      "body": "PAYE is generally administered by the state tax authority where employees work. Confirm registration, filing format and deadlines with that authority before your first payroll."
    },
    {
      "heading": "Build a clean payroll",
      "body": "For each employee record gross pay, allowances, pension and other deductions, taxable income and PAYE deducted. Use a consistent template and keep contracts and payslips that match the payroll."
    },
    {
      "heading": "Deduct and remit every month",
      "body": "Deduct PAYE when you pay salaries and remit it within the deadline your state requires, keeping the payment receipt and schedule. Late remittance can attract penalties and interest."
    },
    {
      "heading": "File annual returns and give staff evidence",
      "body": "Complete the employer's annual PAYE return and give employees evidence of tax deducted. Staff need it for visas, loans and personal filings, and you need it if the tax office audits you."
    }
  ],
  "notes": [
    "Do not treat deducted PAYE as working capital; it belongs to the tax authority from payday.",
    "Confirm current reliefs and bands from official guidance rather than old payroll screenshots."
  ],
  "faqs": [
    {
      "q": "Do casual workers count?",
      "a": "Treatment depends on the working relationship and state rules. Get advice instead of assuming casual pay is outside PAYE."
    },
    {
      "q": "What should a payslip show?",
      "a": "Gross pay, each deduction by name, net pay, pay period and employer details."
    }
  ],
  "related": []
},
{
  "slug": "write-business-plan-nigeria",
  "title": "How to Write a Business Plan in Nigeria",
  "category": "Business",
  "summary": "Write a practical business plan that explains your customer, offer, costs, pricing and cash flow clearly enough for a bank, grant panel or partner.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "SMEDAN",
      "url": "https://smedan.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Start with the customer and problem",
      "body": "Name the specific customer, where they are, what problem they pay to solve, and what they use today. A plan for 'everybody in Nigeria' convinces nobody."
    },
    {
      "heading": "Describe the offer and how you will sell",
      "body": "Explain the product or service, why it wins, your price, and the exact channels you will use to reach buyers in the first six months. Include evidence: enquiries, pre-orders, pilot sales or letters of intent."
    },
    {
      "heading": "Build honest numbers",
      "body": "List start-up costs, monthly fixed costs, cost per sale, expected sales volume and break-even point. Show a cautious case as well as your target case, and state your assumptions in plain language."
    },
    {
      "heading": "Add operations, risks and milestones",
      "body": "Cover suppliers, staff, licences, record-keeping and the main risks with your response to each. End with dated milestones for the next 90 days and 12 months so progress can be measured."
    }
  ],
  "notes": [
    "A short, evidence-based plan beats a long copied template with foreign examples.",
    "Update the plan after real sales; your first assumptions will be wrong in useful ways."
  ],
  "faqs": [
    {
      "q": "How long should it be?",
      "a": "Long enough to answer customer, offer, numbers and risks clearly. Many small-business plans work at 8 to 15 pages plus financial tables."
    },
    {
      "q": "Do I need a plan if I am self-funding?",
      "a": "Yes. It is your own decision tool for pricing, stock and hiring, not only a document for lenders."
    }
  ],
  "related": []
},
{
  "slug": "price-your-products-services-nigeria",
  "title": "How to Price Your Products and Services in Nigeria",
  "category": "Business",
  "summary": "Price with your full costs, delivery, platform fees, tax and profit in view, instead of copying competitors or guessing.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "SMEDAN",
      "url": "https://smedan.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Calculate your true cost per sale",
      "body": "Add materials or stock, packaging, transport, data, platform and payment fees, and a fair share of rent, power and your time. If your time is free in the calculation, the business is quietly subsidising customers."
    },
    {
      "heading": "Check the market without copying blindly",
      "body": "Compare similar offers, quality and delivery speed, then decide where you sit: budget, mid-range or premium. A lower price needs a cost or volume advantage, not just hope."
    },
    {
      "heading": "Set margin and test",
      "body": "Choose a margin that covers overheads, tax, replacements and profit, then test the price on real customers. Track enquiries, conversion and complaints, not only sales."
    },
    {
      "heading": "Review on a schedule",
      "body": "Review prices when exchange rates, fuel, supplier or delivery costs move materially. Announce changes clearly to regular customers and honour prices already quoted for a stated period."
    }
  ],
  "notes": [
    "Discounts should buy something: volume, upfront payment, off-peak work or a testimonial you can use.",
    "Keep a simple price list with the date it took effect so staff quote consistently."
  ],
  "faqs": [
    {
      "q": "What if competitors are cheaper?",
      "a": "Compete on reliability, speed, warranty, packaging or service, and make the difference visible. Matching an unsustainable price helps nobody."
    },
    {
      "q": "Should delivery be inside the price?",
      "a": "Either way works if it is clear before payment. Hidden delivery charges cause abandoned orders and disputes."
    }
  ],
  "related": []
},
{
  "slug": "manage-inventory-small-shop-nigeria",
  "title": "How to Manage Inventory in a Small Shop in Nigeria",
  "category": "Business",
  "summary": "Keep stock records that prevent theft, expiry losses and empty shelves, using simple counts your staff can actually maintain.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "SMEDAN",
      "url": "https://smedan.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Create a stock list with codes",
      "body": "Give every product a short code, name, unit, cost price and selling price. Similar items with different sizes or colours need separate lines, or counts will never agree."
    },
    {
      "heading": "Record every movement",
      "body": "Log purchases, sales, returns, damages and transfers the same day. A notebook or spreadsheet updated daily beats expensive software nobody opens."
    },
    {
      "heading": "Count on a rota and investigate gaps",
      "body": "Count fast-moving and high-value items weekly and the full shop monthly. Investigate differences calmly: receiving errors, unrecorded sales and expiry explain many gaps before theft does."
    },
    {
      "heading": "Set reorder points",
      "body": "For each key item, note how many days stock lasts and how long suppliers take, then set a reorder level. Review slow stock monthly and discount or bundle before it expires or goes out of fashion."
    }
  ],
  "notes": [
    "Separate the person receiving goods from the person recording them where staffing allows.",
    "Photograph delivery notes and keep them with the stock record for the month."
  ],
  "faqs": [
    {
      "q": "Do I need inventory software?",
      "a": "Start with a disciplined spreadsheet or notebook. Move to software when volume or multiple locations make manual records unreliable."
    },
    {
      "q": "How do I reduce expiry losses?",
      "a": "Use first-in, first-out shelving, mark expiry dates visibly, and promote short-dated stock early."
    }
  ],
  "related": []
},
{
  "slug": "whatsapp-business-labels-nigeria",
  "title": "How to Use WhatsApp Business Labels to Organise Customers",
  "category": "Business",
  "summary": "Use labels and chat organisation in WhatsApp Business so enquiries, orders, payments and follow-ups do not get lost.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WhatsApp Help Centre",
      "url": "https://faq.whatsapp.com/"
    }
  ],
  "steps": [
    {
      "heading": "Design a small label system",
      "body": "Create labels that match your workflow, such as New enquiry, Awaiting payment, Paid, Delivered and Follow up. Too many labels become another mess, so keep the list short enough for staff to use consistently."
    },
    {
      "heading": "Label at the moment of action",
      "body": "Apply or change the label when the status changes, not at the end of the week from memory. Add the customer to contacts with a real name and location where they have shared it."
    },
    {
      "heading": "Work the lists daily",
      "body": "Each morning open Awaiting payment and Follow up first, then New enquiry. Close the loop with a polite message and update the label so another staff member does not repeat the same chase."
    },
    {
      "heading": "Combine labels with catalogue and quick replies",
      "body": "Keep your catalogue prices current and save quick replies for delivery areas, payment details and opening hours. Labels organise people; the catalogue and replies reduce repeated typing."
    }
  ],
  "notes": [
    "Labels are private to your business account; customers do not see them.",
    "Back up chats and protect the phone with a screen lock, because customer data lives there."
  ],
  "faqs": [
    {
      "q": "Can I label group chats?",
      "a": "Label features are designed mainly for customer chats; check the current WhatsApp Business app for what your version supports."
    },
    {
      "q": "How many labels should I use?",
      "a": "Start with five to eight that reflect real stages in your sales process."
    }
  ],
  "related": []
},
{
  "slug": "whatsapp-broadcast-lists-safely-nigeria",
  "title": "How to Use WhatsApp Broadcast Lists Safely for Business",
  "category": "Business",
  "summary": "Send useful updates to customers who want them, without spamming people or risking your WhatsApp number.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WhatsApp Help Centre",
      "url": "https://faq.whatsapp.com/"
    }
  ],
  "steps": [
    {
      "heading": "Build lists from real customers",
      "body": "Add people who have bought from you or clearly asked for updates, and save their numbers in your contacts with real names. A bought list of strangers is spam, however cheap it was."
    },
    {
      "heading": "Segment by interest",
      "body": "Split lists by product interest, location or customer type so a message about a restock only reaches people it concerns. Relevant messages get replies; generic blasts get blocks."
    },
    {
      "heading": "Keep messages short and useful",
      "body": "Lead with the benefit, price and how to order, and send at reasonable hours. One clear message beats five follow-ups, and every message should be easy to ignore or opt out of."
    },
    {
      "heading": "Watch responses and clean the list",
      "body": "Remove people who ask to stop, note numbers that never receive messages, and slow down if blocks or reports rise. Protecting your main business number is worth more than one campaign."
    }
  ],
  "notes": [
    "Broadcast recipients only receive your message if they have saved your number, so ask customers to save it when they buy.",
    "Never use unofficial bulk-sending tools on your main business line; bans can cut off your customers overnight."
  ],
  "faqs": [
    {
      "q": "What is the difference between broadcast and a group?",
      "a": "Broadcast sends individual chats to many people; recipients cannot see each other. A group is one shared conversation."
    },
    {
      "q": "How often should I broadcast?",
      "a": "Only when you have something genuinely useful: a restock, price change or deadline. Quality beats frequency."
    }
  ],
  "related": []
},
{
  "slug": "set-up-facebook-shop-nigeria",
  "title": "How to Set Up a Facebook Shop for Your Business",
  "category": "Business",
  "summary": "Create a shop on your Facebook Page with clear product photos, prices and checkout or messaging options customers trust.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Meta Business Help Centre",
      "url": "https://www.facebook.com/business/help"
    }
  ],
  "steps": [
    {
      "heading": "Prepare your Page and business details",
      "body": "Use a complete Facebook Page with your real business name, contact details, location and opening hours. Make sure you are an admin and that the Page category matches what you sell."
    },
    {
      "heading": "Add products properly",
      "body": "Upload bright, honest photos, a clear title, price, condition and delivery information for each item. Avoid stock photos that do not match what will arrive; mismatches drive returns and bad reviews."
    },
    {
      "heading": "Choose how customers buy",
      "body": "Depending on availability in your region and account, customers may check out on Facebook or message you to complete the order. Test the full journey yourself from a customer's view before announcing the shop."
    },
    {
      "heading": "Keep the catalogue alive",
      "body": "Update prices and remove sold-out items promptly, answer messages quickly, and post regularly so the shop does not look abandoned. Review insights to see which products people actually view."
    }
  ],
  "notes": [
    "Availability of checkout features varies by country and account; check Meta Business Help for your current options.",
    "Keep payment and delivery terms written on the product or in a pinned post."
  ],
  "faqs": [
    {
      "q": "Do I need a website to have a Facebook Shop?",
      "a": "Not always; you can start with a Page catalogue and messaging, then add a website as you grow."
    },
    {
      "q": "Why was my product rejected?",
      "a": "Common reasons include prohibited items, misleading claims or poor images. Read the rejection notice and fix the specific issue."
    }
  ],
  "related": []
},
{
  "slug": "set-up-instagram-shop-nigeria",
  "title": "How to Set Up an Instagram Shop in Nigeria",
  "category": "Business",
  "summary": "Turn your Instagram profile into a storefront with tagged products, clear prices and a smooth path from post to purchase.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Instagram Help Centre",
      "url": "https://help.instagram.com/"
    },
    {
      "label": "Meta Business Help Centre",
      "url": "https://www.facebook.com/business/help"
    }
  ],
  "steps": [
    {
      "heading": "Switch to a professional account",
      "body": "Use a business or creator account, complete your bio with what you sell and where, and connect the Facebook Page and catalogue Meta asks for in your region."
    },
    {
      "heading": "Build a clean catalogue",
      "body": "Add products with real photos, prices, sizes and delivery notes. Keep titles searchable: include the item, material or use, not only a cute nickname."
    },
    {
      "heading": "Tag products in content",
      "body": "Tag items in posts, Reels and Stories so viewers can tap through to details. Show the product in use, state the price in the caption where possible, and answer comments with ordering steps."
    },
    {
      "heading": "Manage orders and trust",
      "body": "Reply to DMs promptly, confirm orders in writing, share delivery timelines honestly and post customer proof with permission. Remove or mark sold-out items so followers are not disappointed."
    }
  ],
  "notes": [
    "Shopping features and checkout availability vary; check Instagram Help for your account's current eligibility.",
    "Never ask customers to pay into an account with a name that does not match your business without explaining why."
  ],
  "faqs": [
    {
      "q": "Can I sell without a website?",
      "a": "Many sellers start with catalogue plus DM ordering. A website helps later for search traffic and payments."
    },
    {
      "q": "How often should I post products?",
      "a": "Mix product posts with useful tips, behind-the-scenes and customer results so the feed is not only adverts."
    }
  ],
  "related": []
},
{
  "slug": "google-ads-basics-nigeria",
  "title": "Google Ads Basics for Nigerian Small Businesses",
  "category": "Business",
  "summary": "Run your first search advert carefully: tight keywords, a clear landing page, a small test budget and conversion tracking.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Ads Help",
      "url": "https://support.google.com/google-ads/"
    }
  ],
  "steps": [
    {
      "heading": "Start with one offer and one area",
      "body": "Advertise a single service or product to the locations you can actually serve. A plumber in Ibadan does not need clicks from everywhere in Nigeria."
    },
    {
      "heading": "Choose search keywords buyers use",
      "body": "Pick phrases people type when ready to buy, add negative keywords for jobs, free and unrelated meanings, and write adverts that match the search and state your area and next step."
    },
    {
      "heading": "Send clicks to a page that converts",
      "body": "The landing page must load fast on mobile, repeat the offer, show price guidance or proof, and make calling or messaging one tap. Sending paid clicks to a vague homepage wastes money."
    },
    {
      "heading": "Measure and prune weekly",
      "body": "Track calls, messages or sales, not only clicks. Pause keywords that spend without enquiries, improve the page, and only raise budget on what already produces customers."
    }
  ],
  "notes": [
    "Set a daily budget you can afford to lose while learning, and check the account yourself.",
    "Never let an agent own your ad account; you should be the admin with full billing visibility."
  ],
  "faqs": [
    {
      "q": "How much should I start with?",
      "a": "Start with a small test you can measure over a week or two, then scale the keywords that bring real enquiries."
    },
    {
      "q": "Are clicks the same as customers?",
      "a": "No. Judge adverts by calls, messages and sales, and by the cost of each real enquiry."
    }
  ],
  "related": []
},
{
  "slug": "email-marketing-small-business-nigeria",
  "title": "How to Start Email Marketing for a Small Business",
  "category": "Business",
  "summary": "Build a permission-based email list and send useful campaigns that bring repeat sales without landing in spam.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Mailchimp Help",
      "url": "https://mailchimp.com/help/"
    }
  ],
  "steps": [
    {
      "heading": "Collect emails with permission",
      "body": "Ask at checkout, on your website and at events, and say what subscribers will receive and how often. Never buy or scrape email lists; they damage deliverability and trust."
    },
    {
      "heading": "Set up your sender properly",
      "body": "Use an email platform, authenticate your domain as the platform instructs, and send from a recognisable business name and address. Test every campaign on your own phone before sending."
    },
    {
      "heading": "Write one useful message at a time",
      "body": "Each email should have one main job: a restock, a guide, an offer or a story with a clear button. Subject lines should be honest and specific, not clickbait."
    },
    {
      "heading": "Clean and learn from results",
      "body": "Remove hard bounces, respect unsubscribes immediately, and watch clicks and sales more than opens. Segment loyal customers from new subscribers as your list grows."
    }
  ],
  "notes": [
    "Keep a welcome email ready so new subscribers hear from you while they remember signing up.",
    "Include your business name, location and an unsubscribe link in every campaign."
  ],
  "faqs": [
    {
      "q": "How often should I send?",
      "a": "Start with a rhythm you can keep, such as twice a month, and increase only if content stays useful."
    },
    {
      "q": "Can I use my normal Gmail to bulk send?",
      "a": "Use a proper email platform for bulk mail; ordinary inboxes are not built for lists and can be restricted."
    }
  ],
  "related": []
},
{
  "slug": "join-cooperative-society-nigeria",
  "title": "How to Join a Cooperative Society in Nigeria",
  "category": "Business",
  "summary": "Evaluate and join a cooperative for savings, loans and member benefits, after checking registration, rules and how money is controlled.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Ministry of Industry, Trade and Investment",
      "url": "https://fmiti.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Verify the cooperative is real",
      "body": "Ask for registration details, office address, executives and recent audited or annual reports. Visit the office and speak to ordinary members, not only the person recruiting you."
    },
    {
      "heading": "Read the bye-laws before paying",
      "body": "Understand share capital, monthly contributions, loan eligibility, interest, guarantor rules, withdrawal terms and what happens if you miss payments or leave."
    },
    {
      "heading": "Start with contributions you can sustain",
      "body": "Begin with an amount that fits your income in a bad month, not only a good one. Keep every receipt and check your balance regularly against your own record."
    },
    {
      "heading": "Use loans for planned purposes",
      "body": "Borrow for stock, equipment, school fees or other planned needs with a repayment source you can name. Avoid taking a cooperative loan to fund consumption you cannot repay."
    }
  ],
  "notes": [
    "A cooperative promising unrealistic returns is a warning sign, whatever it calls itself.",
    "Confirm who the signatories are and how members approve large spending."
  ],
  "faqs": [
    {
      "q": "Is a cooperative the same as a bank?",
      "a": "No. It is member-owned and regulated differently. Check its registration and rules before saving large sums."
    },
    {
      "q": "Can I withdraw anytime?",
      "a": "It depends on the bye-laws and loan status. Ask before joining, not when you need the money."
    }
  ],
  "related": []
},
{
  "slug": "apply-business-grants-safely-nigeria",
  "title": "How to Apply for Business Grants in Nigeria Safely",
  "category": "Business",
  "summary": "Find genuine grant and support programmes, prepare a strong application, and avoid the scams that target small businesses.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "SMEDAN",
      "url": "https://smedan.gov.ng/"
    },
    {
      "label": "Tony Elumelu Foundation",
      "url": "https://www.tonyelumelufoundation.org/"
    }
  ],
  "steps": [
    {
      "heading": "Verify the programme at the source",
      "body": "Go to the official website of the agency or foundation, not a forwarded flyer or a lookalike page. Genuine programmes publish eligibility, deadlines and how to apply without asking for payment to a personal account."
    },
    {
      "heading": "Check you actually qualify",
      "body": "Read sector, location, business age, registration and turnover requirements carefully. Applying for programmes you do not qualify for wastes the time you need for ones you do."
    },
    {
      "heading": "Prepare your documents early",
      "body": "Keep CAC documents, tax identification, bank details in the business name, a short business plan, financial records and clear photos of your operation ready before deadlines open."
    },
    {
      "heading": "Write a specific, honest application",
      "body": "Explain the problem, your customers, what the grant will buy and what will change in numbers: jobs, output or sales. Vague promises and copied text are easy for reviewers to spot."
    }
  ],
  "notes": [
    "Never pay a 'processing fee' to a personal account to release a grant.",
    "Keep copies of everything you submit and the acknowledgement or reference number."
  ],
  "faqs": [
    {
      "q": "Do grants need to be repaid?",
      "a": "A true grant usually does not, but some programmes mix grants with loans or training conditions. Read the terms before accepting."
    },
    {
      "q": "Can an agent guarantee a grant?",
      "a": "No honest agent can guarantee selection. Paying for a guarantee is a common scam pattern."
    }
  ],
  "related": []
},
{
  "slug": "keep-business-records-nigeria",
  "title": "How to Keep Business Records That Save You Money",
  "category": "Business",
  "summary": "Set up simple daily, weekly and monthly records for sales, expenses, stock and tax so you know whether the business is truly making money.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "SMEDAN",
      "url": "https://smedan.gov.ng/"
    },
    {
      "label": "Federal Inland Revenue Service",
      "url": "https://www.firs.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Separate business and personal money",
      "body": "Use a business account or at least a dedicated wallet and record every transfer between you and the business. Mixed money makes profit impossible to prove."
    },
    {
      "heading": "Record daily, reconcile weekly",
      "body": "Log sales, expenses, stock movements and debts the same day, then reconcile with bank and POS records weekly. Small daily discipline prevents month-end archaeology."
    },
    {
      "heading": "Keep source documents",
      "body": "File invoices, receipts, delivery notes, contracts and tax acknowledgements by month, with phone photos as backup. Records without evidence are weak for loans, tax and disputes."
    },
    {
      "heading": "Review three numbers monthly",
      "body": "Check total sales, gross margin and cash left after expenses, and compare with last month. Decide one action from the numbers: reprice, cut a cost, push a product or chase debts."
    }
  ],
  "notes": [
    "Back up records outside the shop phone; a lost phone should not erase the business history.",
    "Give staff a simple template and check it, rather than expecting perfect bookkeeping unaided."
  ],
  "faqs": [
    {
      "q": "Notebook or spreadsheet?",
      "a": "Either works if updated daily. A spreadsheet is easier to total, search and share with an accountant."
    },
    {
      "q": "How long should I keep records?",
      "a": "Keep tax and company records for several years as advised by your accountant or tax authority, and longer for property and contracts."
    }
  ],
  "related": []
},
{
  "slug": "win-supply-contracts-tenders-nigeria",
  "title": "How to Prepare for Supply Contracts and Tenders in Nigeria",
  "category": "Business",
  "summary": "Get tender-ready with compliance documents, realistic pricing and delivery capacity before chasing government or corporate supply contracts.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Bureau of Public Procurement",
      "url": "https://www.bpp.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Build your compliance file",
      "body": "Keep CAC documents, tax clearance, bank details, company profile, past job evidence and any sector licences current in one folder, with expiry dates diarised."
    },
    {
      "heading": "Read the tender documents fully",
      "body": "Check specifications, quantities, delivery location and timeline, bid security, submission format and deadline. Many bids fail on a missing document or wrong format, not on price."
    },
    {
      "heading": "Price the whole job",
      "body": "Include transport, loading, taxes, payment-delay cost and a contingency for price movement. Winning a contract that loses money or cannot be delivered damages your record for the next one."
    },
    {
      "heading": "Deliver and document professionally",
      "body": "Confirm orders in writing, deliver to specification, get signed delivery notes, invoice correctly and follow up payment politely with documents attached."
    }
  ],
  "notes": [
    "Verify tender notices on official portals; fake award letters asking for fees are a known fraud.",
    "Never pay to 'secure' a contract outside official, receipted channels."
  ],
  "faqs": [
    {
      "q": "Do small businesses win tenders?",
      "a": "Yes, especially smaller lots and local supply needs, if documents are complete and pricing is realistic."
    },
    {
      "q": "What is bid security?",
      "a": "A guarantee some tenders require to show seriousness. Read the exact form and amount required before arranging it."
    }
  ],
  "related": []
},
{
  "slug": "start-freelancing-upwork-nigeria",
  "title": "How to Start Freelancing on Upwork from Nigeria",
  "category": "Jobs & CV",
  "summary": "Create an Upwork profile that wins first clients with a narrow skill, strong samples and proposals written for each job.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Upwork Support",
      "url": "https://support.upwork.com/"
    }
  ],
  "steps": [
    {
      "heading": "Pick one sellable skill",
      "body": "Start with a service buyers already search for, such as bookkeeping, design, writing, data entry with a niche, or web fixes. 'I can do everything' reads as 'I am expert in nothing'."
    },
    {
      "heading": "Build proof before applying",
      "body": "Create two or three samples that look like real client work, with the problem, your process and the result. Use your portfolio link and keep files ready to attach."
    },
    {
      "heading": "Write proposals that answer the brief",
      "body": "Open with the client's problem, your relevant sample, your approach and one sensible question. Copy-paste proposals that ignore the brief are easy to spot and easy to skip."
    },
    {
      "heading": "Deliver, communicate and earn reviews",
      "body": "Agree scope and milestones in Upwork messages, update before deadlines, and ask satisfied clients for honest reviews. Early reputation is worth more than squeezing the first fee."
    }
  ],
  "notes": [
    "Keep work and payment on the platform until you understand its rules and protections.",
    "Check current identity, tax and payment-method requirements in Upwork Support for Nigeria."
  ],
  "faqs": [
    {
      "q": "How many proposals should I send?",
      "a": "Send fewer, better-matched proposals you can tailor properly, and track which niches reply."
    },
    {
      "q": "Should I work for free for reviews?",
      "a": "Avoid free work that breaks platform rules. Small, fairly priced starter projects with clear scope are safer."
    }
  ],
  "related": []
},
{
  "slug": "start-selling-fiverr-nigeria",
  "title": "How to Start Selling Services on Fiverr from Nigeria",
  "category": "Jobs & CV",
  "summary": "Package a clear Fiverr gig with honest samples, tiered pricing and delivery promises you can keep.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Fiverr Help Centre",
      "url": "https://help.fiverr.com/"
    }
  ],
  "steps": [
    {
      "heading": "Package one clear outcome",
      "body": "Define exactly what the buyer receives: for example a logo set, a cleaned spreadsheet, or a product description. Vague gigs attract vague buyers and disputes."
    },
    {
      "heading": "Create honest gig media",
      "body": "Show your own samples, explain your process in the description, and state what you need from the buyer to start. Do not use another seller's portfolio images."
    },
    {
      "heading": "Price in tiers with boundaries",
      "body": "Offer basic, standard and premium packages that differ by scope, revisions or speed, and list extras separately. Protect yourself from unlimited revisions in writing."
    },
    {
      "heading": "Respond fast and deliver early",
      "body": "Answer messages professionally, confirm requirements before starting, and deliver with a short summary of files included. Early, tidy delivery earns repeat buyers."
    }
  ],
  "notes": [
    "Read Fiverr's current rules on communication and payment; taking buyers off-platform can cost your account.",
    "Keep source files organised by order so revisions are quick."
  ],
  "faqs": [
    {
      "q": "Why is my gig not getting orders?",
      "a": "Check title keywords, thumbnail clarity, price against competitors and whether your samples prove the exact service."
    },
    {
      "q": "Can I offer several gigs?",
      "a": "Yes, but launch one strong gig first, learn what buyers ask, then expand into related services."
    }
  ],
  "related": []
},
{
  "slug": "find-remote-jobs-nigeria",
  "title": "How to Find Remote Jobs from Nigeria",
  "category": "Jobs & CV",
  "summary": "Search for legitimate remote work, prove you can work across time zones, and avoid scams that target job seekers.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "LinkedIn Help",
      "url": "https://www.linkedin.com/help/linkedin"
    }
  ],
  "steps": [
    {
      "heading": "Target roles that hire across borders",
      "body": "Focus on roles where output is digital and measurable: support, design, writing, development, operations, sales and data. Check each advert for location and work-authorisation limits before applying."
    },
    {
      "heading": "Prove remote readiness",
      "body": "Show reliable internet and power backup plans, clear written communication, and tools you know such as Slack, Zoom, Google Workspace or project boards. Put time-zone availability in your application."
    },
    {
      "heading": "Apply with evidence, not volume",
      "body": "Tailor your CV and cover note to the role, link samples, and answer screening questions directly. Fifty generic applications lose to ten strong ones."
    },
    {
      "heading": "Verify the employer before sharing documents",
      "body": "Check the company website, staff profiles and email domain. Legitimate employers do not ask you to pay for training, equipment or processing before you start."
    }
  ],
  "notes": [
    "Never pay to receive a job offer, laptop or training slot.",
    "Keep a tracker of applications, dates, contacts and follow-ups."
  ],
  "faqs": [
    {
      "q": "Do I need foreign experience?",
      "a": "No, but you need proof of skill and communication. Freelance, volunteer and personal projects can provide that proof."
    },
    {
      "q": "How do I handle time zones?",
      "a": "State your working hours in the employer's time zone and be reliably present for agreed overlap hours."
    }
  ],
  "related": []
},
{
  "slug": "make-cv-ats-friendly-nigeria",
  "title": "How to Make Your CV ATS-Friendly",
  "category": "Jobs & CV",
  "summary": "Format your CV so applicant tracking systems and human recruiters can both read it, with keywords taken honestly from the job advert.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Jobberman",
      "url": "https://www.jobberman.com/"
    }
  ],
  "steps": [
    {
      "heading": "Use a simple, readable structure",
      "body": "Use standard headings such as Summary, Experience, Education and Skills, one clean font, and no tables, text boxes or images carrying important information. Save as PDF unless the advert asks for Word."
    },
    {
      "heading": "Mirror the advert's language honestly",
      "body": "Include the exact skills, tools and qualifications the advert asks for, where you genuinely have them. Keyword stuffing skills you cannot discuss in interview backfires."
    },
    {
      "heading": "Write achievement bullets",
      "body": "Start bullets with action verbs and add numbers where true: customers served, reports produced, time saved, sales supported. Duties alone do not separate you from other applicants."
    },
    {
      "heading": "Check contact details and file name",
      "body": "Use a professional email, a phone number that reaches you, and a file name with your name and role. Proofread aloud and ask someone else to check for errors."
    }
  ],
  "notes": [
    "Keep a master CV, then tailor a copy for each application.",
    "Do not include your full home address, bank details or ID numbers on a CV."
  ],
  "faqs": [
    {
      "q": "Should I include a photo?",
      "a": "Only if the employer or sector expects it. For many corporate and remote roles, a clean text CV is safer."
    },
    {
      "q": "How long should my CV be?",
      "a": "One page for early career, two for experienced professionals, unless an academic CV is requested."
    }
  ],
  "related": []
},
{
  "slug": "write-cover-letter-nigeria",
  "title": "How to Write a Cover Letter That Gets Read",
  "category": "Jobs & CV",
  "summary": "Write a short, specific cover letter that connects your experience to the employer's problem instead of repeating your CV.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Jobberman",
      "url": "https://www.jobberman.com/"
    }
  ],
  "steps": [
    {
      "heading": "Open with the role and your fit",
      "body": "Name the exact job, where you saw it, and your strongest relevant qualification in two sentences. Hiring managers skim; make the fit obvious immediately."
    },
    {
      "heading": "Prove it with two examples",
      "body": "Pick two achievements that match the advert's main requirements and give brief numbers or outcomes. This is evidence, not a list of adjectives about yourself."
    },
    {
      "heading": "Show you know the organisation",
      "body": "Mention a real product, programme or challenge of the employer and how your skills help. One specific sentence beats a paragraph of generic praise."
    },
    {
      "heading": "Close with a clear next step",
      "body": "Thank them, state your availability for interview, and sign off professionally. Keep the whole letter to one page and proofread names and job title carefully."
    }
  ],
  "notes": [
    "Never send a letter addressed to the wrong company; recruiters notice instantly.",
    "Match the tone to the sector: formal for banks and government, warmer for startups and NGOs."
  ],
  "faqs": [
    {
      "q": "Do I need a cover letter if it is optional?",
      "a": "Yes, a short tailored one can separate you from similar CVs, especially for competitive roles."
    },
    {
      "q": "Can I reuse one letter?",
      "a": "Reuse the structure, but rewrite the fit, examples and organisation sentence for each application."
    }
  ],
  "related": []
},
{
  "slug": "prepare-job-interview-nigeria",
  "title": "How to Prepare for a Job Interview in Nigeria",
  "category": "Jobs & CV",
  "summary": "Prepare stories, research and questions for your interview, and handle logistics so you arrive calm and on time.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Jobberman",
      "url": "https://www.jobberman.com/"
    }
  ],
  "steps": [
    {
      "heading": "Research the organisation and role",
      "body": "Read the employer's website, recent news and the job description, and note how the role contributes. Prepare to explain why this organisation, not just any job."
    },
    {
      "heading": "Prepare STAR stories",
      "body": "For common questions, prepare short stories: Situation, Task, Action, Result. Cover teamwork, a problem you solved, a mistake you fixed and a result you are proud of."
    },
    {
      "heading": "Practise aloud and prepare questions",
      "body": "Rehearse answers out loud, record yourself if possible, and prepare thoughtful questions about the team, success measures and next steps. Avoid asking only about salary in a first interview."
    },
    {
      "heading": "Plan logistics and documents",
      "body": "Confirm venue or video link, test your connection and camera for virtual interviews, plan transport with spare time, and carry copies of your CV and credentials if attending in person."
    }
  ],
  "notes": [
    "Dress one level more formally than the workplace norm unless told otherwise.",
    "Send a brief thank-you message after the interview, restating your interest."
  ],
  "faqs": [
    {
      "q": "What if I do not know an answer?",
      "a": "Say so honestly, explain how you would find out, and give a related example. Bluffing is usually obvious."
    },
    {
      "q": "Should I discuss salary?",
      "a": "If asked, give a researched range and flexibility based on the full package, rather than one rigid figure."
    }
  ],
  "related": []
},
{
  "slug": "optimise-linkedin-profile-job-search",
  "title": "How to Optimise Your LinkedIn Profile for Job Search",
  "category": "Jobs & CV",
  "summary": "Turn your LinkedIn profile into a searchable, credible summary of your skills, results and availability for recruiters.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "LinkedIn Help",
      "url": "https://www.linkedin.com/help/linkedin"
    }
  ],
  "steps": [
    {
      "heading": "Write a headline with role and value",
      "body": "State your role, sector and a key skill or result, not only your job title or 'seeking opportunities'. Recruiters search by keywords, so use the words employers use."
    },
    {
      "heading": "Make the About section specific",
      "body": "Explain what you do, who you help, your strongest tools and one or two achievements, in first person. End with the roles or collaborations you welcome."
    },
    {
      "heading": "Fill experience with achievements",
      "body": "For each role add scope and results with numbers where true, plus media or links to work. Keep dates and titles consistent with your CV."
    },
    {
      "heading": "Engage and signal availability carefully",
      "body": "Follow target companies, comment usefully, share work you have done, and use LinkedIn's job-seeking settings thoughtfully if you do not want your current employer alerted."
    }
  ],
  "notes": [
    "Use a clear, recent profile photo and a banner that does not distract.",
    "Ask former colleagues for recommendations that mention specific work, not generic praise."
  ],
  "faqs": [
    {
      "q": "Should I post every day?",
      "a": "No. Consistent, useful posts and comments beat daily noise. Quality and relevance matter."
    },
    {
      "q": "Can recruiters find me without connections?",
      "a": "Yes, if your headline, skills and location use searchable terms and your profile is complete."
    }
  ],
  "related": []
},
{
  "slug": "build-portfolio-website-nigeria",
  "title": "How to Build a Portfolio Website That Wins Work",
  "category": "Jobs & CV",
  "summary": "Show your best work, results and contact details on a fast portfolio site clients and employers can trust.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Search Central",
      "url": "https://developers.google.com/search"
    }
  ],
  "steps": [
    {
      "heading": "Choose your best, relevant work",
      "body": "Show six to ten strong pieces for the work you want next, not everything you have ever done. For each, state the client or context, your role, the process and the result."
    },
    {
      "heading": "Make the homepage answer three questions",
      "body": "Who you are, what you do and how to hire you should be clear within seconds, with a visible contact button. Put your location and availability where clients look for them."
    },
    {
      "heading": "Keep it fast and mobile-friendly",
      "body": "Compress images, avoid heavy animations, and test on a mid-range phone with mobile data. Most Nigerian clients will first see your site on a phone."
    },
    {
      "heading": "Add proof and keep it updated",
      "body": "Include testimonials with permission, links to live work, and a short about section. Review the site quarterly, remove weak early work and add recent results."
    }
  ],
  "notes": [
    "Use your own domain if you can; it looks established and travels with you between jobs.",
    "Never publish client work you do not have permission to show."
  ],
  "faqs": [
    {
      "q": "Do I need to code my portfolio?",
      "a": "No. Website builders are fine if the site is fast, clear and easy to update."
    },
    {
      "q": "What if I have no client work yet?",
      "a": "Show well-made personal, volunteer or redesign projects and label them honestly as such."
    }
  ],
  "related": []
},
{
  "slug": "nysc-ppa-placement-nigeria",
  "title": "How to Handle NYSC PPA Placement and Documentation",
  "category": "Jobs & CV",
  "summary": "Navigate NYSC posting to your Place of Primary Assignment, acceptance, documentation and monthly clearance without avoidable problems.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "NYSC",
      "url": "https://www.nysc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm your posting and reporting details",
      "body": "Check your dashboard and call-up information for camp and posting instructions, and keep copies of your credentials, call-up letter and identity documents together."
    },
    {
      "heading": "Report to your PPA promptly",
      "body": "After camp posting, report to the Place of Primary Assignment within the time given, present your posting letter politely, and confirm whether you are accepted. Get acceptance or rejection documented properly."
    },
    {
      "heading": "Complete documentation with your LGI",
      "body": "Follow your Local Government Inspector's instructions for documentation, file opening and monthly clearance. Keep your own copies of every stamped form."
    },
    {
      "heading": "Serve professionally and plan ahead",
      "body": "Agree your duties and hours with your PPA supervisor, keep attendance clean, and use service year to build skills and contacts. Start job or business preparation before passing out, not after."
    }
  ],
  "notes": [
    "Only follow instructions from NYSC officials and official channels; beware anyone selling postings or redeployment.",
    "Keep your NYSC documents safe; replacements are stressful and slow."
  ],
  "faqs": [
    {
      "q": "What if my PPA rejects me?",
      "a": "Return to your LGI with the documented rejection and follow the reposting process instead of staying home."
    },
    {
      "q": "Can I change my PPA?",
      "a": "Changes follow NYSC rules and approval. Ask your LGI about the proper process rather than arranging it privately."
    }
  ],
  "related": []
},
{
  "slug": "find-internship-nigeria",
  "title": "How to Find an Internship in Nigeria",
  "category": "Jobs & CV",
  "summary": "Find internships that teach real skills, apply with a focused pitch, and turn the placement into experience you can prove.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Jobberman",
      "url": "https://www.jobberman.com/"
    }
  ],
  "steps": [
    {
      "heading": "Target organisations that train",
      "body": "List companies, agencies, NGOs and startups in your field and city, and check their careers pages and social accounts. Smaller organisations often give interns broader, faster learning."
    },
    {
      "heading": "Apply with a specific pitch",
      "body": "Send a short email naming the department you want, skills you bring, your availability and one sample of work. Generic 'I need IT placement' messages are easy to ignore."
    },
    {
      "heading": "Confirm terms before starting",
      "body": "Agree duration, hours, supervisor, stipend or transport support if any, and what you will work on. Get the acceptance letter your school requires, signed correctly."
    },
    {
      "heading": "Document everything you learn",
      "body": "Keep a weekly log of tasks, tools and results, save samples you may show, and ask for feedback and a reference before you leave. Your log becomes CV bullets and interview stories."
    }
  ],
  "notes": [
    "Never pay an agent or staff member for an internship slot.",
    "Treat the internship like a job interview that lasts months: punctuality and attitude are noticed."
  ],
  "faqs": [
    {
      "q": "What if internships are unpaid?",
      "a": "Weigh transport and feeding costs against real training and mentorship. A short, structured unpaid placement can help; open-ended free labour should not."
    },
    {
      "q": "Can I intern remotely?",
      "a": "Yes for digital roles, if you agree deliverables, meeting times and supervision in writing."
    }
  ],
  "related": []
},
{
  "slug": "find-apprenticeship-nigeria",
  "title": "How to Find and Complete an Apprenticeship in Nigeria",
  "category": "Jobs & CV",
  "summary": "Choose a trade and a good master or training centre, agree terms clearly, and finish with skills and proof you can sell.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Industrial Training Fund",
      "url": "https://www.itf.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Choose a trade with real demand",
      "body": "Look at what people in your area pay for repeatedly: electrical work, plumbing, tailoring, hairdressing, welding, phone repair, catering or digital services. Talk to working artisans about income and seasonality."
    },
    {
      "heading": "Vet the master or centre",
      "body": "Visit the workshop, see finished work, speak to current and former apprentices, and ask how long training takes and what you will be able to do at the end."
    },
    {
      "heading": "Agree terms in writing",
      "body": "Record duration, fees or stipend, working hours, tools you must provide, safety expectations and any certificate or freedom ceremony requirements. Clarity now prevents disputes later."
    },
    {
      "heading": "Practise, document and plan your exit",
      "body": "Keep photos of your work, note jobs you can do unaided, save towards your own tools, and build customer relationships honestly without poaching your master's clients."
    }
  ],
  "notes": [
    "Safety gear and safe methods are part of the trade, not optional extras.",
    "Ask about recognised certification routes that can strengthen your credentials."
  ],
  "faqs": [
    {
      "q": "How long should an apprenticeship last?",
      "a": "It depends on the trade and your practice hours. Judge by skills mastered, not only months served."
    },
    {
      "q": "Should I pay to learn?",
      "a": "Many trades charge training fees. Confirm total cost and what it covers before starting, and get receipts."
    }
  ],
  "related": []
},
{
  "slug": "learn-excel-for-work-nigeria",
  "title": "How to Learn Excel for Work",
  "category": "Jobs & CV",
  "summary": "Build job-ready Excel skills in the right order: clean data, formulas, pivot tables and clear reports employers actually need.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Microsoft Excel support",
      "url": "https://support.microsoft.com/en-us/excel"
    }
  ],
  "steps": [
    {
      "heading": "Master the foundations first",
      "body": "Learn cell formatting, sorting, filters, freeze panes, print setup and tidy table structure. Most workplace spreadsheets fail on messy data, not advanced formulas."
    },
    {
      "heading": "Learn the core formulas",
      "body": "Practise SUM, AVERAGE, IF, COUNTIF, SUMIF, VLOOKUP or XLOOKUP and basic text and date functions on realistic Nigerian business data such as sales, stock and payroll lists."
    },
    {
      "heading": "Use pivot tables and charts",
      "body": "Summarise data with pivot tables, then present it with simple charts that have clear titles and labels. Managers want answers, not raw tables."
    },
    {
      "heading": "Build a small portfolio",
      "body": "Create three sample workbooks: a sales dashboard, a stock tracker and a budget. Keep them clean and be ready to explain every formula in an interview or test."
    }
  ],
  "notes": [
    "Practise a little daily on real data rather than watching tutorials passively.",
    "Learn keyboard shortcuts gradually; speed matters in data-heavy roles."
  ],
  "faqs": [
    {
      "q": "Excel or Google Sheets?",
      "a": "Learn spreadsheet thinking in either; many employers use Excel, and skills transfer well between them."
    },
    {
      "q": "How long to become employable?",
      "a": "With focused daily practice, core workplace skills can be built in a few months. Depth grows with real projects."
    }
  ],
  "related": []
},
{
  "slug": "learn-canva-for-business-nigeria",
  "title": "How to Learn Canva for Business Design",
  "category": "Jobs & CV",
  "summary": "Design clean social posts, flyers and price lists in Canva that look professional and stay consistent with your brand.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Canva Help Centre",
      "url": "https://www.canva.com/help/"
    }
  ],
  "steps": [
    {
      "heading": "Set up your brand basics",
      "body": "Save your logo, brand colours and fonts, and reuse them. Consistency makes a small business look established across Instagram, WhatsApp and print."
    },
    {
      "heading": "Start from templates, then simplify",
      "body": "Choose a template near your goal, replace text and images, then remove clutter. One message, one strong image and clear contact details beat a crowded flyer."
    },
    {
      "heading": "Design for the phone first",
      "body": "Most customers see your design on a small screen. Use large readable text, strong contrast and enough spacing, and check the exported image at phone size before posting."
    },
    {
      "heading": "Export and organise correctly",
      "body": "Export PNG or JPG for social media and PDF for print, name files clearly, and keep editable copies in folders by campaign or month."
    }
  ],
  "notes": [
    "Check you have the right to use photos and elements commercially, especially for products you sell.",
    "Avoid stretching images and mixing many fonts; two fonts are usually enough."
  ],
  "faqs": [
    {
      "q": "Is Canva enough for a logo?",
      "a": "It can produce a starter logo, but check trademark and uniqueness issues before building a big brand on a template."
    },
    {
      "q": "What size for Instagram posts?",
      "a": "Use Canva's Instagram post preset and keep important text away from the edges."
    }
  ],
  "related": []
},
{
  "slug": "start-learning-coding-nigeria",
  "title": "How to Start Learning Coding in Nigeria",
  "category": "Jobs & CV",
  "summary": "Choose a path, learn by building small projects, and prepare for freelance or junior roles without wasting money on the wrong course.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "freeCodeCamp",
      "url": "https://www.freecodecamp.org/"
    },
    {
      "label": "MDN Web Docs",
      "url": "https://developer.mozilla.org/"
    }
  ],
  "steps": [
    {
      "heading": "Pick one path and stick to it",
      "body": "Web development is a practical start for many beginners: HTML, CSS and JavaScript, then a framework. Avoid switching languages every month because a new video promised faster money."
    },
    {
      "heading": "Learn by building weekly",
      "body": "After each topic, build something small: a price calculator, a business landing page, a to-do app. Projects expose gaps tutorials hide and become your portfolio."
    },
    {
      "heading": "Use free, quality resources first",
      "body": "Work through structured free curricula and official documentation, and join a developer community for feedback. Pay for a course only when you know the exact gap it fills."
    },
    {
      "heading": "Prepare for work early",
      "body": "Put code on GitHub, write clear project descriptions, practise explaining your work, and apply for internships or small freelance jobs once you can build complete, tidy projects."
    }
  ],
  "notes": [
    "Budget for data and power backup realistically; consistency beats occasional marathon sessions.",
    "Typing speed and English communication are career skills for developers, not extras."
  ],
  "faqs": [
    {
      "q": "Do I need a computer science degree?",
      "a": "It helps for some employers, but a strong portfolio and demonstrable skill open many doors, especially in freelance and startup work."
    },
    {
      "q": "Which language first?",
      "a": "For web work, JavaScript after HTML and CSS. For data or automation, Python is a friendly start."
    }
  ],
  "related": []
},
{
  "slug": "negotiate-salary-nigeria",
  "title": "How to Negotiate Your Salary in Nigeria",
  "category": "Jobs & CV",
  "summary": "Research the market, present your value and negotiate the full package professionally without burning the offer.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Jobberman",
      "url": "https://www.jobberman.com/"
    }
  ],
  "steps": [
    {
      "heading": "Research before the conversation",
      "body": "Check salary ranges for the role, sector and city, and know your current total package including allowances, pension, health cover and bonuses. Negotiate from evidence, not need alone."
    },
    {
      "heading": "Let them name a figure where possible",
      "body": "If pressed, give a researched range with the lower end still acceptable to you, and link it to the role's scope and your experience."
    },
    {
      "heading": "Negotiate the whole package",
      "body": "If base pay is fixed, discuss allowances, transport, data, training, review timing, work-from-home days or title. Get every agreed item in the offer letter."
    },
    {
      "heading": "Stay professional whatever the outcome",
      "body": "Thank them, ask for time to review the written offer, and respond by the agreed date. Never accept verbally under pressure and then disappear."
    }
  ],
  "notes": [
    "Do not invent a competing offer; it can unravel during reference checks.",
    "Confirm whether figures quoted are gross or net, and what deductions apply."
  ],
  "faqs": [
    {
      "q": "Can a fresh graduate negotiate?",
      "a": "Yes, politely and with research, though flexibility may be smaller. Package items and review timing are fair topics."
    },
    {
      "q": "What if the offer is below my minimum?",
      "a": "Decline graciously and keep the relationship. Accepting pay you resent usually ends in a quick, unhappy exit."
    }
  ],
  "related": []
},
{
  "slug": "write-resignation-letter-nigeria",
  "title": "How to Write a Resignation Letter in Nigeria",
  "category": "Jobs & CV",
  "summary": "Resign professionally with correct notice, a clean handover and relationships intact for references and future work.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Jobberman",
      "url": "https://www.jobberman.com/"
    }
  ],
  "steps": [
    {
      "heading": "Check your contract first",
      "body": "Confirm your notice period, leave balance, and any bond, loan or company property obligations. Resigning correctly protects your final pay and reference."
    },
    {
      "heading": "Write a short, gracious letter",
      "body": "State your role, your last working day based on the notice period, and brief thanks for opportunities. You do not need to detail grievances or your next employer."
    },
    {
      "heading": "Hand over properly",
      "body": "Prepare a handover note covering current tasks, files, passwords through proper channels, key contacts and deadlines, and train whoever takes over where possible."
    },
    {
      "heading": "Close out formally",
      "body": "Return company property, confirm final salary, pension and tax documents, and keep copies of your resignation acknowledgement and clearance. Leave on good terms; industries are smaller than they look."
    }
  ],
  "notes": [
    "Tell your manager in person or by call before the letter circulates, where the relationship allows.",
    "Do not resign in anger by message; sleep on it and write professionally."
  ],
  "faqs": [
    {
      "q": "How much notice should I give?",
      "a": "Whatever your contract states, unless you negotiate a different date in writing with your employer."
    },
    {
      "q": "Must I state my reason?",
      "a": "No. A brief, positive reason such as pursuing a new opportunity is enough."
    }
  ],
  "related": []
},
{
  "slug": "check-pension-rsa-nigeria",
  "title": "How to Check Your Pension RSA in Nigeria",
  "category": "Jobs & CV",
  "summary": "Find your Retirement Savings Account, check contributions are being remitted, and keep your pension records correct.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Pension Commission",
      "url": "https://www.pencom.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Identify your Pension Fund Administrator",
      "body": "Find your RSA PIN and PFA from your payslip, HR department or old pension statements. Keep the PIN private; it is a key financial identifier."
    },
    {
      "heading": "Register for online access",
      "body": "Create an account on your PFA's official website or app using your RSA PIN and personal details, and confirm your phone, email and next-of-kin information are current."
    },
    {
      "heading": "Check contributions monthly",
      "body": "Compare deductions on your payslip with credits in your RSA. If your employer deducts but does not remit, raise it with HR in writing and escalate to PenCom if it persists."
    },
    {
      "heading": "Review statements and beneficiaries",
      "body": "Read periodic statements, understand your fund type, and update beneficiaries after marriage, children or other life changes. Tell a trusted family member where pension documents are kept."
    }
  ],
  "notes": [
    "Only use contact details and links from PenCom or your PFA's official website.",
    "Changing jobs does not require a new RSA; give the same PIN to the new employer."
  ],
  "faqs": [
    {
      "q": "What if I have two RSA PINs?",
      "a": "Contact your PFA or PenCom to harmonise them so your savings are not scattered."
    },
    {
      "q": "Can I withdraw pension before retirement?",
      "a": "Access is restricted by pension law and your circumstances. Ask your PFA for current rules rather than relying on rumours."
    }
  ],
  "related": []
},
{
  "slug": "prepare-aptitude-test-nigeria",
  "title": "How to Prepare for an Aptitude Test in Nigeria",
  "category": "Jobs & CV",
  "summary": "Prepare for bank, corporate and government aptitude tests with timed practice in verbal, numerical and abstract reasoning.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Jobberman",
      "url": "https://www.jobberman.com/"
    }
  ],
  "steps": [
    {
      "heading": "Find out the test format",
      "body": "Check the invitation for provider, sections, duration and whether it is online or at a centre. Banks, multinationals and public agencies use different mixes of verbal, numerical, abstract and situational questions."
    },
    {
      "heading": "Practise under time pressure",
      "body": "Use timed sets, not untimed reading. Learn to skip hard questions, return later, and guess sensibly where there is no penalty for wrong answers."
    },
    {
      "heading": "Refresh core maths and English",
      "body": "Revise percentages, ratios, averages, data tables, synonyms, comprehension and basic logic. Most questions test speed and accuracy on familiar material, not advanced theory."
    },
    {
      "heading": "Prepare logistics and documents",
      "body": "Test your device and internet for online tests, charge backups, and carry required ID and invitation for centre-based tests. Arrive early and follow instructions exactly."
    }
  ],
  "notes": [
    "Beware anyone selling 'leaked questions' or promising to write the test for you; both can end your candidacy.",
    "Sleep well before the test; tired candidates make simple arithmetic errors."
  ],
  "faqs": [
    {
      "q": "How long should I prepare?",
      "a": "Daily timed practice for two to four weeks suits most candidates, longer if maths is rusty."
    },
    {
      "q": "What if my internet fails during an online test?",
      "a": "Contact the test organiser immediately through the channel in your invitation and keep evidence of the failure."
    }
  ],
  "related": []
},
{
  "slug": "hire-first-employee-nigeria",
  "title": "How to Hire Your First Employee in Nigeria",
  "category": "Business",
  "summary": "Hire your first staff member with a clear role, written terms, proper payroll setup and a probation plan that protects both sides.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "SMEDAN",
      "url": "https://smedan.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Define the role before advertising",
      "body": "Write the tasks, hours, location, skills and results you expect in the first 90 days. Hiring 'a helper' without a defined role leads to confusion and disappointment on both sides."
    },
    {
      "heading": "Interview and check references",
      "body": "Ask candidates to demonstrate key skills where possible, such as a short sales, bookkeeping or design task, and call referees. Verify identity and credentials for roles handling money or stock."
    },
    {
      "heading": "Put terms in writing",
      "body": "Issue an offer letter or contract covering pay, hours, leave, probation, notice, confidentiality and conduct. Register payroll obligations such as PAYE and pension where they apply before the first salary."
    },
    {
      "heading": "Onboard and review during probation",
      "body": "Train the new hire on your systems, introduce customers and suppliers properly, and review performance weekly at first. Confirm, extend or end probation based on evidence, communicated honestly."
    }
  ],
  "notes": [
    "Budget the full cost of employment, not only salary: pension, tax administration, tools, transport and training.",
    "Never keep an employee's original certificates as security; take copies and return originals."
  ],
  "faqs": [
    {
      "q": "Should I hire family first?",
      "a": "Only if they meet the role requirements and you can manage them by the same rules as other staff."
    },
    {
      "q": "What if I cannot afford full-time staff?",
      "a": "Consider part-time, contract or outsourced support with clear deliverables until revenue supports a full-time hire."
    }
  ],
  "related": []
},
{
  "slug": "open-gtbank-account-online-nigeria",
  "title": "How to Open a GTBank Account in Nigeria",
  "category": "Money & Banks",
  "summary": "Open a GTBank savings or current account through the bank's official channels, prepare your BVN and identification first, and understand what limits apply until your details are fully verified.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "GTBank official website",
      "url": "https://www.gtbank.com"
    },
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Decide the account type",
      "body": "Choose savings for personal use or current if you need cheque facilities and higher transaction activity. Read the account features on GTBank's official site before applying, because documentation and operating conditions differ between account types."
    },
    {
      "heading": "Prepare your documents",
      "body": "Have your Bank Verification Number, a valid government identity document, a recent passport photograph, and proof of address ready if requested. Use a phone number and email address that only you control, as alerts and recovery messages will go there."
    },
    {
      "heading": "Apply only through official channels",
      "body": "Start from GTBank's website, its official mobile app, or a branch — never from a link sent by an unknown person on social media. Fill in your name exactly as it appears on your BVN and identity document to avoid verification delays."
    },
    {
      "heading": "Complete verification and secure access",
      "body": "Follow the bank's instructions to finish identity verification and collect or activate any debit card issued. Set your app password and card PIN privately, turn on transaction alerts, and make a small first transaction to confirm the account works."
    }
  ],
  "notes": [
    "Never share your BVN, PIN, password, or one-time code with anyone claiming to help you open an account; bank staff do not need your PIN or OTP.",
    "A newly opened account may have transaction limits until the bank completes full verification of your documents."
  ],
  "faqs": [
    {
      "q": "Can I open a GTBank account without visiting a branch?",
      "a": "Many personal accounts can be started online or in the app, but the bank may still ask you to visit a branch to complete verification or collect a card, depending on the account type."
    },
    {
      "q": "What if my name differs from my BVN record?",
      "a": "Correct the mismatch at the bank where your BVN was enrolled or follow GTBank's guidance before applying again, because inconsistent names are a common cause of failed account opening."
    }
  ],
  "related": [
    "check-gtbank-account-balance",
    "check-bvn",
    "open-business-bank-account-nigeria"
  ]
},
{
  "slug": "open-access-bank-account-nigeria",
  "title": "How to Open an Access Bank Account in Nigeria",
  "category": "Money & Banks",
  "summary": "A practical route to opening an Access Bank personal account in Nigeria: choose the right product, gather BVN and identity documents, apply through official channels, and secure the account from day one.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Access Bank official website",
      "url": "https://www.accessbankplc.com"
    },
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Compare account options",
      "body": "Look at Access Bank's savings and current account options on its official website and note who each account is designed for. Students, salary earners, and traders often need different features, so do not pick based only on advertising."
    },
    {
      "heading": "Get your details ready",
      "body": "Prepare your BVN, valid identification, passport photograph, and address details. Make sure the phone number you provide is active and registered in a way you can keep, because it will receive alerts and security codes."
    },
    {
      "heading": "Submit the application",
      "body": "Apply through the bank's official website, mobile app, or a branch. Enter your personal details carefully and review them before submitting, especially the spelling of your name and your date of birth."
    },
    {
      "heading": "Verify, fund, and protect the account",
      "body": "Complete any identity checks the bank requests, then fund the account with a small amount and confirm you receive an alert. Create a strong app password, keep your card PIN secret, and decline help from strangers offering to activate the account for you."
    }
  ],
  "notes": [
    "Access Bank will not ask for your full PIN or OTP by phone, email, or social media; treat any such request as fraud.",
    "Ask the bank to explain any account maintenance or card charges before you agree to optional services."
  ],
  "faqs": [
    {
      "q": "Do I need a BVN to open an Access Bank account?",
      "a": "In practice, yes for a normal Nigerian bank account. If you do not have one, ask the bank how to enrol for BVN with proper identification."
    },
    {
      "q": "Can someone else open the account for me?",
      "a": "No. Open it yourself with your own details and documents so that you control the phone number, email, password, and PIN attached to the account."
    }
  ],
  "related": [
    "check-access-bank-balance",
    "check-bvn",
    "transfer-money-ussd-nigeria"
  ]
},
{
  "slug": "open-firstbank-account-nigeria",
  "title": "How to Open a FirstBank Account in Nigeria",
  "category": "Money & Banks",
  "summary": "Open a FirstBank account in Nigeria with the right documents, through official digital or branch channels, and learn how to verify, fund, and protect the new account.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "FirstBank official website",
      "url": "https://www.firstbanknigeria.com"
    },
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Choose savings or current",
      "body": "Decide whether a savings account meets your needs or whether you require a current account for business-style payments and cheques. Check the requirements for each option on FirstBank's official website or at a branch."
    },
    {
      "heading": "Prepare identification and BVN",
      "body": "Bring or have ready your BVN, a valid identity document, a passport photograph, and proof of address where required. Your details should match across documents; resolve differences first to prevent the application being paused."
    },
    {
      "heading": "Apply through an official route",
      "body": "Use FirstBank's website, its official app, an authorised agent where appropriate, or a branch. Avoid people who promise instant accounts for a fee outside the bank, as they may misuse your identity details."
    },
    {
      "heading": "Activate and test carefully",
      "body": "Complete verification, set your PIN and app credentials in private, and confirm alerts reach your phone. Test with a small deposit or transfer and keep the account number and bank confirmation safely for your records."
    }
  ],
  "notes": [
    "Keep your BVN private. It is an identity number for banking, not something to post online or give to online sellers.",
    "If an agent helps you, confirm the account number directly from the bank by alert or official channel before paying money in."
  ],
  "faqs": [
    {
      "q": "Can I open a FirstBank account from my phone?",
      "a": "You can start through official digital channels for eligible accounts, but the bank may require additional verification before the account is fully operational."
    },
    {
      "q": "What should I do if I do not receive alerts?",
      "a": "Check that the phone number on the account is correct and ask the bank to confirm your alert subscription; do not rely on screenshots from other people as proof of payment."
    }
  ],
  "related": [
    "check-firstbank-account-balance",
    "check-bvn",
    "block-lost-atm-card-nigeria"
  ]
},
{
  "slug": "request-new-debit-card-nigeria-bank",
  "title": "How to Request a New Debit Card from Your Nigerian Bank",
  "category": "Money & Banks",
  "summary": "Request a replacement or first debit card in Nigeria through your bank app or branch, block a missing card first, and check collection, delivery, and activation requirements.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "GTBank official website",
      "url": "https://www.gtbank.com"
    }
  ],
  "steps": [
    {
      "heading": "Block a lost or stolen card first",
      "body": "If the old card is missing, block or hotlist it immediately through your bank app, official phone line, or a branch before requesting a replacement. This stops someone else using the card while you wait for a new one."
    },
    {
      "heading": "Choose app or branch request",
      "body": "Many banks let you request a card inside the mobile app under cards or account services; others require a branch visit with identification. Use only the app you downloaded from the official app store and signed into yourself."
    },
    {
      "heading": "Confirm cost and delivery",
      "body": "Ask the bank what issuance or delivery charges apply and whether the card will be collected at a branch or delivered. Never pay a personal account for a card; legitimate charges are debited by the bank or paid through official channels."
    },
    {
      "heading": "Collect, activate, and set PIN",
      "body": "Collect the card with valid identification if required, check your name and card details, then activate it through the bank's official process. Choose a PIN that is not your birth year or phone number and do not write it on the card."
    }
  ],
  "notes": [
    "Your bank will never need your full card number, PIN, and OTP together to issue a replacement; anyone asking for all three is likely a fraudster.",
    "Destroy an expired or replaced card by cutting through the chip and magnetic strip before disposal."
  ],
  "faqs": [
    {
      "q": "How long does a replacement card take?",
      "a": "Timing varies by bank and whether the card is instant-issue at a branch or personalised and delivered. Ask the bank for its current timeline when you request it."
    },
    {
      "q": "Will my account number change with a new card?",
      "a": "Usually the account number stays the same and only the card details change, but confirm with your bank, especially if fraud was involved."
    }
  ],
  "related": [
    "block-lost-atm-card-nigeria",
    "check-gtbank-account-balance",
    "check-access-bank-balance"
  ]
},
{
  "slug": "activate-new-debit-card-nigeria",
  "title": "How to Activate a New Debit Card in Nigeria",
  "category": "Money & Banks",
  "summary": "Activate a newly issued Nigerian debit card safely through your bank's app, ATM, or branch, set a private PIN, and test it without exposing your details to strangers.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Access Bank official website",
      "url": "https://www.accessbankplc.com"
    }
  ],
  "steps": [
    {
      "heading": "Check the card and envelope",
      "body": "Confirm the card bears your name, the envelope was sealed, and it is linked to the account you expect. If anything looks tampered with, do not activate it; return it to the bank and ask for a replacement."
    },
    {
      "heading": "Use the bank's activation channel",
      "body": "Follow the instructions supplied by your bank, which may involve the mobile app, an ATM, or a branch. Type the bank's website address yourself rather than following activation links in unsolicited messages."
    },
    {
      "heading": "Create your PIN privately",
      "body": "Choose a four-digit PIN you can remember but others cannot guess, avoiding repeated digits, birthdays, and parts of your phone number. Shield the keypad at an ATM and never tell the PIN to bank staff or helpers."
    },
    {
      "heading": "Test with a small transaction",
      "body": "Check your balance or make a small purchase or withdrawal and confirm the alert matches. If the card declines everywhere, contact the bank through its official line rather than handing the card to someone to test."
    }
  ],
  "notes": [
    "Activation should not require sending your PIN or OTP to a person on WhatsApp or social media.",
    "Keep the card separate from any written record of the PIN."
  ],
  "faqs": [
    {
      "q": "Can I use the card online immediately after activation?",
      "a": "Online use may need a separate enablement in your bank app and may be limited by the card type. Check the card settings in the official app."
    },
    {
      "q": "What if I forget the PIN I just set?",
      "a": "Use your bank's official PIN reset process in the app, at an ATM where supported, or in a branch with identification. Do not keep guessing, as repeated attempts can block the card."
    }
  ],
  "related": [
    "block-lost-atm-card-nigeria",
    "buy-airtime-with-bank-ussd",
    "check-firstbank-account-balance"
  ]
},
{
  "slug": "change-atm-card-pin-safely-nigeria",
  "title": "How to Change Your ATM Card PIN Safely in Nigeria",
  "category": "Money & Banks",
  "summary": "Change a debit card PIN through your bank app, ATM, or branch in Nigeria, choose a PIN that is hard to guess, and know what to do if you suspect the old PIN is known.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Zenith Bank official website",
      "url": "https://www.zenithbank.com"
    }
  ],
  "steps": [
    {
      "heading": "Decide whether to block instead",
      "body": "If the card itself is missing or you believe a fraudster has both card and PIN, block the card immediately rather than only changing the PIN. A PIN change is enough when the card is safely in your possession."
    },
    {
      "heading": "Open the official PIN-change route",
      "body": "Look for card PIN change inside your bank's mobile app, at your bank's ATM, or ask in a branch. Do not search for random PIN-change codes or follow instructions from unsolicited messages."
    },
    {
      "heading": "Enter old and new PIN privately",
      "body": "Enter the current PIN, then a new PIN that is not your date of birth, phone digits, or a simple sequence. Shield your hand from cameras and people nearby, and cancel if the ATM screen looks unusual."
    },
    {
      "heading": "Confirm and monitor alerts",
      "body": "Wait for the success message and test the new PIN with a balance enquiry. Watch your alerts over the next few days and report any transaction you did not make to the bank immediately."
    }
  ],
  "notes": [
    "No bank official needs your new PIN after a change; keep it to yourself.",
    "Avoid using the same PIN for your bank card, phone lock, and mobile money account."
  ],
  "faqs": [
    {
      "q": "Can I change my PIN if I have forgotten the old one?",
      "a": "Usually you will need the bank's reset process through the app or a branch with identification, rather than the normal change option."
    },
    {
      "q": "How often should I change my PIN?",
      "a": "Change it whenever you suspect someone saw it, after using a suspicious ATM, or if you previously shared it. There is no benefit in changing it so often that you write it down."
    }
  ],
  "related": [
    "block-lost-atm-card-nigeria",
    "check-zenith-bank-balance-ussd",
    "check-uba-account-balance"
  ]
},
{
  "slug": "increase-bank-transfer-limit-nigeria",
  "title": "How to Increase Your Bank Transfer Limit in Nigeria",
  "category": "Money & Banks",
  "summary": "Raise a daily or per-transaction transfer limit through your Nigerian bank app or branch, understand verification requirements, and avoid setting limits higher than you need.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "UBA official website",
      "url": "https://www.ubagroup.com"
    }
  ],
  "steps": [
    {
      "heading": "Check your current limit",
      "body": "Open your bank app's transfer or account settings to see daily and single-transaction limits for app, USSD, and card channels. Limits often differ by channel, so identify which one is blocking your payment."
    },
    {
      "heading": "Prepare for verification",
      "body": "Banks may require stronger identity verification, an upgraded account tier, or a branch visit before raising limits. Have your identification and BVN details ready and ensure your phone number and email on file are current."
    },
    {
      "heading": "Request the increase officially",
      "body": "Use the limit-management option in the official app or submit the bank's form in a branch. State the amount you genuinely need; staff should not ask for your PIN or OTP to process the request."
    },
    {
      "heading": "Confirm the new limit",
      "body": "After approval, check the limit in the app and make a test transfer within the new range. If the change was temporary, note when it expires so a future urgent payment is not delayed."
    }
  ],
  "notes": [
    "Higher limits increase loss if your phone or credentials are compromised, so raise them only as far as your real needs require.",
    "Never pay an unofficial person who promises to lift your limit instantly."
  ],
  "faqs": [
    {
      "q": "Why is my USSD limit lower than my app limit?",
      "a": "Banks commonly set lower limits on channels they consider higher risk. The app or internet banking may allow more after stronger authentication."
    },
    {
      "q": "Can a limit increase be reversed?",
      "a": "Yes, you can usually lower limits again in the app or through the bank, and doing so after a large one-off payment is a sensible safety step."
    }
  ],
  "related": [
    "transfer-money-ussd-nigeria",
    "check-uba-account-balance",
    "check-bvn"
  ]
},
{
  "slug": "dispute-failed-transfer-debited-nigeria",
  "title": "What to Do When a Transfer Fails but You Are Debited in Nigeria",
  "category": "Money & Banks",
  "summary": "If a Nigerian bank transfer fails and your account is still debited, gather evidence, report it to your bank promptly, track the reference, and escalate properly if it is not resolved.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Nigeria Deposit Insurance Corporation",
      "url": "https://ndic.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Confirm what actually happened",
      "body": "Check your transaction history and balance, and ask the receiver to check theirs rather than relying on a screenshot. Note the date, time, amount, destination account, and transaction reference exactly as shown."
    },
    {
      "heading": "Report to your own bank first",
      "body": "Use the dispute or transaction-complaint option in your bank app, its official phone line, or a branch. Your bank is responsible for tracing a debit from your account even if the receiver banks elsewhere."
    },
    {
      "heading": "Keep the reference and follow up",
      "body": "Write down the complaint reference and the timeframe the bank gives you. Follow up through official channels with that reference, and keep copies of alerts and statements showing the debit and any reversal."
    },
    {
      "heading": "Escalate if unresolved",
      "body": "If the bank misses its stated timeframe, ask for escalation within the bank and then consider a complaint to the Central Bank of Nigeria through its official consumer-protection channels, attaching your evidence and complaint reference."
    }
  ],
  "notes": [
    "Do not pay anyone who claims they can reverse the transaction for a fee, and never share your PIN or OTP during a dispute.",
    "Avoid repeating the same transfer immediately until you know whether the first one is pending, to prevent a double payment."
  ],
  "faqs": [
    {
      "q": "How long should a reversal take?",
      "a": "It depends on whether the transfer stayed within one bank or went to another bank. Ask your bank for the applicable timeframe and hold it to that date."
    },
    {
      "q": "The receiver says nothing arrived but my bank says successful. What next?",
      "a": "Ask your bank for the transaction status and reference details the receiving bank can trace, then have the receiver raise it with their bank using that reference."
    }
  ],
  "related": [
    "transfer-money-ussd-nigeria",
    "check-gtbank-account-balance",
    "check-opay-balance"
  ]
},
{
  "slug": "update-bvn-details-bank-nigeria",
  "title": "How to Update Your BVN Details at a Bank in Nigeria",
  "category": "Money & Banks",
  "summary": "Correct BVN name, date of birth, phone number, or other details through a Nigerian bank branch, with supporting documents, and understand why some changes need extra approval.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "National Identity Management Commission",
      "url": "https://nimc.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Identify the exact error",
      "body": "Compare your BVN record with your valid identity document and note precisely what is wrong, such as spelling of name, date of birth, or phone number. Banks treat minor corrections and major identity changes differently."
    },
    {
      "heading": "Gather supporting documents",
      "body": "Take valid identification and any document that proves the correct detail, such as a birth certificate, marriage certificate, or court affidavit where the bank requires it. Ask the bank beforehand so you do not make repeated trips."
    },
    {
      "heading": "Apply in a branch",
      "body": "BVN corrections are normally handled in person at a bank branch, often the bank where you enrolled or where you hold an account. Complete the bank's form yourself and do not hand your BVN and documents to an unofficial agent."
    },
    {
      "heading": "Confirm the update",
      "body": "Ask how long approval will take and how you will be notified. Afterwards, confirm the corrected details reflect when you use banking services, and update any account that still holds the old information."
    }
  ],
  "notes": [
    "Never pay a stranger online who promises to change your BVN remotely; BVN data is sensitive identity information.",
    "Changing a BVN phone number affects where security codes go, so complete it only through the bank."
  ],
  "faqs": [
    {
      "q": "Can I update BVN details from my phone?",
      "a": "Some banks let you view details digitally, but corrections generally require a branch visit and supporting documents because of identity-fraud risk."
    },
    {
      "q": "Will updating BVN affect my existing accounts?",
      "a": "Your accounts remain yours, but banks may need the corrected details to match before certain services work smoothly, so notify your banks after approval."
    }
  ],
  "related": [
    "check-bvn",
    "open-opay-palmpay-account",
    "open-business-bank-account-nigeria"
  ]
},
{
  "slug": "upgrade-bank-account-tier-nigeria",
  "title": "How to Upgrade Your Bank Account Tier in Nigeria",
  "category": "Money & Banks",
  "summary": "Upgrade a limited Nigerian bank or wallet account by completing identity verification, linking BVN or NIN where required, and confirming your new transaction limits.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "OPay official website",
      "url": "https://www.opayweb.com"
    }
  ],
  "steps": [
    {
      "heading": "Check why your account is limited",
      "body": "Open the account or profile section of your bank or fintech app to see your current tier and what is missing. Limits usually relate to identity verification, address confirmation, or BVN/NIN linkage."
    },
    {
      "heading": "Prepare identity documents",
      "body": "Have your BVN, NIN, valid identity document, and proof of address ready as requested. Details must match across records; a name mismatch is a common reason upgrades stall."
    },
    {
      "heading": "Complete verification in the official app or branch",
      "body": "Follow the upgrade flow in the official app or visit a branch for a traditional bank account. Upload documents only inside the app or hand them to bank staff, not to contacts on messaging apps."
    },
    {
      "heading": "Confirm new limits",
      "body": "After approval, re-check your tier and daily limits in the app and test a transaction that previously failed. If approval is pending, keep the reference and follow up through official support."
    }
  ],
  "notes": [
    "Account upgrade should not require sharing your PIN or OTP with a support agent.",
    "Higher tiers allow larger transactions, so strengthen your app password and phone lock at the same time."
  ],
  "faqs": [
    {
      "q": "Does upgrading cost money?",
      "a": "Ask the provider directly and check any charge shown in the official app before confirming; do not pay unofficial upgrade fees to individuals."
    },
    {
      "q": "What if my BVN and NIN names differ?",
      "a": "Correct the record with the relevant institution first, then retry the upgrade, because automated checks will keep failing while names conflict."
    }
  ],
  "related": [
    "open-opay-palmpay-account",
    "check-bvn",
    "check-opay-balance"
  ]
},
{
  "slug": "get-dollar-virtual-card-nigeria-safely",
  "title": "How to Get a Dollar Virtual Card in Nigeria Safely",
  "category": "Money & Banks",
  "summary": "Choose a regulated Nigerian bank or fintech dollar virtual card for online payments, check funding and currency-conversion terms, and protect the card details like cash.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Kuda official website",
      "url": "https://www.kuda.com"
    }
  ],
  "steps": [
    {
      "heading": "Choose a regulated provider",
      "body": "Use a licensed Nigerian bank or fintech whose official app offers a dollar virtual card, and verify the provider through its official website. Avoid websites selling card numbers or asking you to fund a stranger's card."
    },
    {
      "heading": "Read funding and fee terms",
      "body": "Check how the card is funded, what exchange rate applies, and what issuance, maintenance, or transaction charges the provider discloses in the app. Compare the total cost of a payment, not just the headline rate."
    },
    {
      "heading": "Create the card in the app",
      "body": "Complete identity verification, open the cards section, and create the virtual card yourself. Set spending controls if available and fund only what you need for planned online payments."
    },
    {
      "heading": "Use and protect the details",
      "body": "Enter card details only on the genuine website or app you intend to pay, checking the address carefully. Freeze or delete the virtual card in the app if details are exposed or a merchant charges you unexpectedly."
    }
  ],
  "notes": [
    "A virtual card number is as sensitive as a physical card; never send screenshots of it to anyone.",
    "Some merchants and subscriptions may still decline Nigerian-issued cards; check merchant acceptance before funding large amounts."
  ],
  "faqs": [
    {
      "q": "Can I withdraw cash with a virtual dollar card?",
      "a": "No, a virtual card is for online payments. Cash access requires a physical card and an account arrangement your provider supports."
    },
    {
      "q": "What happens if a subscription renews unexpectedly?",
      "a": "Cancel with the merchant first, then freeze or replace the virtual card in your provider's app and dispute any unauthorised charge through official support."
    }
  ],
  "related": [
    "check-kuda-balance-app",
    "open-opay-palmpay-account",
    "block-lost-atm-card-nigeria"
  ]
},
{
  "slug": "open-domiciliary-account-nigeria",
  "title": "How to Open a Domiciliary Account in Nigeria",
  "category": "Money & Banks",
  "summary": "Open a foreign-currency domiciliary account with a Nigerian bank, understand the documents and referees that may be required, and confirm how deposits and withdrawals work.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "FirstBank official website",
      "url": "https://www.firstbanknigeria.com"
    }
  ],
  "steps": [
    {
      "heading": "Confirm you need one",
      "body": "A domiciliary account holds foreign currency such as dollars, pounds, or euros with a Nigerian bank. It suits people receiving foreign income or paying foreign obligations, but it is not necessary for ordinary naira banking."
    },
    {
      "heading": "Ask the bank for requirements",
      "body": "Requirements vary and may include BVN, valid identification, proof of address, passport photographs, and referees, plus an existing naira account with the bank. Get the current list from the branch or official website before visiting."
    },
    {
      "heading": "Complete the application",
      "body": "Fill in the bank's forms accurately, stating the currency you want and the expected source of funds. Banks must understand the source of foreign-currency inflows, so be ready to explain and document legitimate income."
    },
    {
      "heading": "Confirm operating rules",
      "body": "Ask how foreign transfers are received, what charges and documentation apply, how withdrawals work, and what exchange arrangements are available. Keep transfer confirmations and supporting documents for every inflow."
    }
  ],
  "notes": [
    "Foreign-currency rules can change; rely on current guidance from your bank and the Central Bank of Nigeria, not old social-media posts.",
    "Never receive foreign funds for a stranger through your domiciliary account; you could be liable for money laundering."
  ],
  "faqs": [
    {
      "q": "Must I already have a naira account with the bank?",
      "a": "Many banks require or prefer an existing relationship. Ask your chosen bank, as policies differ."
    },
    {
      "q": "Can I spend from a domiciliary account with a card?",
      "a": "Some banks issue cards linked to domiciliary accounts for foreign transactions. Confirm availability, limits, and charges with the bank."
    }
  ],
  "related": [
    "open-business-bank-account-nigeria",
    "check-bvn",
    "check-firstbank-account-balance"
  ]
},
{
  "slug": "open-savings-account-vs-current-nigeria",
  "title": "Savings vs Current Account in Nigeria: Which Should You Open?",
  "category": "Money & Banks",
  "summary": "Compare Nigerian savings and current accounts by purpose, cheque access, documentation, and transaction needs so you open the account that fits how you actually use money.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Fidelity Bank official website",
      "url": "https://www.fidelitybank.ng"
    }
  ],
  "steps": [
    {
      "heading": "Start with how you will use it",
      "body": "For personal saving, salary, and everyday transfers, a savings account is usually sufficient. If you run a business, issue cheques, or handle frequent large payments, a current account may fit better."
    },
    {
      "heading": "Compare requirements",
      "body": "Current accounts often need more documentation, such as referees or business registration for business accounts. Savings accounts are generally simpler to open, including through digital channels."
    },
    {
      "heading": "Check charges and limits",
      "body": "Ask each bank about account maintenance, card, transfer, and cheque charges, plus transaction limits for your verification tier. Compare the full cost for your expected usage rather than assuming one type is always cheaper."
    },
    {
      "heading": "Open and review after a few months",
      "body": "Open the account that matches your current needs through official channels, then review statements after a few months. If your usage changes, ask the bank about opening the other type rather than running business money through a personal account."
    }
  ],
  "notes": [
    "Using a personal savings account for heavy business transactions can trigger bank compliance questions; keep business money separate.",
    "Interest on savings varies and may have conditions; ask the bank how it is calculated."
  ],
  "faqs": [
    {
      "q": "Can I have both a savings and a current account?",
      "a": "Yes, many customers hold both, using savings for personal funds and current for business or cheque needs."
    },
    {
      "q": "Can a student open a current account?",
      "a": "It depends on the bank and documentation. A student savings account is usually the simpler starting point."
    }
  ],
  "related": [
    "open-business-bank-account-nigeria",
    "check-fidelity-bank-balance-ussd",
    "check-bvn"
  ]
},
{
  "slug": "bank-loan-application-caution-nigeria",
  "title": "How to Apply for a Bank Loan in Nigeria Without Falling for Scams",
  "category": "Money & Banks",
  "summary": "Apply for a Nigerian bank or licensed lender loan through official channels, compare total repayment cost, and spot advance-fee loan scams before you share documents or money.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Federal Competition and Consumer Protection Commission",
      "url": "https://fccpc.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Check the lender is legitimate",
      "body": "Borrow only from your bank or a lender you can verify through official channels. Be suspicious of unsolicited loan offers on social media, especially those promising approval without checks."
    },
    {
      "heading": "Compare total repayment, not just monthly payment",
      "body": "Ask for the interest rate, fees, tenor, total amount repayable, and penalties for late payment in writing. A small monthly payment over a long period can cost far more overall."
    },
    {
      "heading": "Apply through official channels",
      "body": "Submit applications in the bank's app, website, or branch, and provide documents only there. A legitimate lender should not ask you to pay an upfront processing fee into a personal account."
    },
    {
      "heading": "Read before you accept",
      "body": "Review the offer terms, repayment dates, and what happens if you miss a payment before signing or tapping accept. Keep copies of the agreement and set reminders so repayments do not damage your credit record."
    }
  ],
  "notes": [
    "Never share your BVN, PIN, or OTP with a loan agent, and never pay an advance fee to unlock a loan.",
    "Borrow only what you have a clear repayment plan for; loan apps that harass contacts are a warning sign."
  ],
  "faqs": [
    {
      "q": "Why was my loan application declined?",
      "a": "Common reasons include insufficient income evidence, existing debts, or incomplete verification. Ask the lender what can be improved before reapplying repeatedly."
    },
    {
      "q": "What should I do about a loan app threatening me?",
      "a": "Keep evidence, stop engaging with threats, and report through official consumer-protection and regulatory channels. Do not pay extra unofficial charges out of fear."
    }
  ],
  "related": [
    "borrow-airtime-nigeria",
    "check-bvn",
    "check-opay-balance"
  ]
},
{
  "slug": "become-pos-agent-bank-nigeria",
  "title": "How to Become a POS Agent in Nigeria",
  "category": "Money & Banks",
  "summary": "Start POS agent banking in Nigeria through a licensed bank or fintech, meet identity and location requirements, plan float and security, and keep proper records from day one.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Moniepoint official website",
      "url": "https://moniepoint.com"
    }
  ],
  "steps": [
    {
      "heading": "Choose a licensed provider",
      "body": "Apply through a bank or fintech that offers agency banking, such as established POS providers, using their official website or office. Confirm the provider is a real regulated business before paying for any terminal."
    },
    {
      "heading": "Meet identity and location requirements",
      "body": "Expect to provide BVN, NIN, valid identification, proof of address, and details of your shop or operating location. Providers assess agents because you will handle other people's cash and transactions."
    },
    {
      "heading": "Plan float, power, and security",
      "body": "You need working capital (float) in your agent account and cash on hand, plus reliable power and network. Think through security: safe cash handling, not displaying large amounts, and a plan for closing time."
    },
    {
      "heading": "Learn the rules and keep records",
      "body": "Complete the provider's training, display required signage and charges clearly, issue receipts, and reconcile transactions daily. Report failed transactions through the provider's official support instead of settling disputes from your pocket without records."
    }
  ],
  "notes": [
    "Never buy a POS terminal from an unknown seller who cannot link it to your own agent account with a licensed provider.",
    "Do not ask customers for their PIN; customers should enter it themselves, shielded from view."
  ],
  "faqs": [
    {
      "q": "Do I need a shop to be a POS agent?",
      "a": "Providers usually require a fixed, verifiable operating location, though exact requirements differ. Ask the provider before investing."
    },
    {
      "q": "How do POS agents earn?",
      "a": "Agents typically earn commissions set by their provider on transactions. Confirm the current commission structure and charges directly with the provider."
    }
  ],
  "related": [
    "get-pos-terminal-nigeria-moniepoint-opay",
    "open-business-bank-account-nigeria",
    "check-moniepoint-balance-ussd"
  ]
},
{
  "slug": "agent-banking-safety-nigeria",
  "title": "How to Use a POS Agent Safely in Nigeria",
  "category": "Money & Banks",
  "summary": "Withdraw, deposit, and transfer through Nigerian POS agents safely: verify the agent, shield your PIN, confirm amounts and alerts, and keep receipts for disputes.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Moniepoint official website",
      "url": "https://moniepoint.com"
    }
  ],
  "steps": [
    {
      "heading": "Use an identifiable agent",
      "body": "Choose an agent operating from a fixed location with provider branding and clear charges displayed. Be cautious with roadside operators who cannot show which bank or fintech they represent."
    },
    {
      "heading": "State the transaction and confirm charges",
      "body": "Say clearly whether you want withdrawal, deposit, or transfer, and agree the service charge before the transaction starts. For transfers, read back the destination account name shown by the agent before confirming."
    },
    {
      "heading": "Enter your PIN yourself",
      "body": "Insert or present your card as required and type your PIN shielded by your hand. Never say the PIN aloud or hand the card over for the agent to operate out of sight."
    },
    {
      "heading": "Verify completion before leaving",
      "body": "Count cash received, check your alert or balance, and collect a receipt or transaction reference. If a transaction fails but you are debited, keep the reference and report it to your bank and the agent's provider."
    }
  ],
  "notes": [
    "A genuine agent does not need your BVN, OTP, or full card details to process a normal transaction.",
    "Avoid large cash withdrawals in isolated places; consider a bank ATM or branch for safety."
  ],
  "faqs": [
    {
      "q": "The agent says the transaction failed but I got a debit alert. What do I do?",
      "a": "Keep the receipt and reference, ask the agent to log it with their provider, and also dispute it with your own bank promptly."
    },
    {
      "q": "Is it safe to deposit cash with a POS agent?",
      "a": "It is a recognised service when done through a licensed provider's agent. Confirm the money reflects in your account before leaving the agent's location."
    }
  ],
  "related": [
    "get-pos-terminal-nigeria-moniepoint-opay",
    "block-lost-atm-card-nigeria",
    "transfer-money-ussd-nigeria"
  ]
},
{
  "slug": "open-kuda-account-nigeria",
  "title": "How to Open a Kuda Account in Nigeria",
  "category": "Money & Banks",
  "summary": "Open a Kuda account in Nigeria through the official app, complete BVN-based verification, understand tiers and limits, and secure the account before funding it.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Kuda official website",
      "url": "https://www.kuda.com"
    },
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Download the official app",
      "body": "Get the Kuda app from your phone's official app store and check the publisher name before installing. Avoid APK files or links sent by strangers, which can be modified to steal login details."
    },
    {
      "heading": "Register with your own details",
      "body": "Sign up with your legal name, active phone number, and email address. Use details that match your BVN record so verification does not fail."
    },
    {
      "heading": "Complete identity verification",
      "body": "Follow the in-app steps to verify your BVN and identity and set a strong password and transaction PIN. Never share the verification codes sent to your phone with anyone claiming to assist."
    },
    {
      "heading": "Fund and test the account",
      "body": "Note your account number, make a small transfer in, and confirm the alert and balance in the app. Review your account tier and limits, and upgrade verification if you need higher limits."
    }
  ],
  "notes": [
    "Kuda support will not ask for your PIN, password, or OTP; report anyone who does.",
    "Keep your phone locked, because app access plus your PIN can move money."
  ],
  "faqs": [
    {
      "q": "Do I need to visit a branch to open Kuda?",
      "a": "Kuda is app-based, so account opening and most support happen in the app through official channels."
    },
    {
      "q": "Can I use Kuda for business payments?",
      "a": "Check Kuda's current business offerings in the app or on its official site and keep business records separate from personal spending."
    }
  ],
  "related": [
    "check-kuda-balance-app",
    "open-opay-palmpay-account",
    "check-bvn"
  ]
},
{
  "slug": "open-moniepoint-business-account-nigeria",
  "title": "How to Open a Moniepoint Business Account in Nigeria",
  "category": "Money & Banks",
  "summary": "Open a Moniepoint business account for a Nigerian business, prepare owner and business documents, complete verification, and set up POS or transfers correctly.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Moniepoint official website",
      "url": "https://moniepoint.com"
    },
    {
      "label": "Corporate Affairs Commission",
      "url": "https://www.cac.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Prepare business and owner details",
      "body": "Have the business name, registration details if registered, owner BVN and NIN, valid identification, and business address ready. The name on documents should be consistent to avoid verification delays."
    },
    {
      "heading": "Apply through official channels",
      "body": "Start from Moniepoint's official website or app, or through a verified Moniepoint representative whose identity you can confirm. Do not pay account-opening fees into a personal account."
    },
    {
      "heading": "Complete verification",
      "body": "Follow the identity and business verification steps and set strong login credentials and a transaction PIN privately. Confirm the account name customers will see before printing it on receipts or banners."
    },
    {
      "heading": "Set up collections and records",
      "body": "Test a small transfer into the account, confirm alerts, and arrange POS terminal setup through Moniepoint if you need one. Keep daily records of sales and settlements separate from personal money."
    }
  ],
  "notes": [
    "Confirm any terminal or service charges with Moniepoint directly before agreeing; keep receipts for every payment.",
    "Staff should never know the owner's PIN; use proper staff access controls where available."
  ],
  "faqs": [
    {
      "q": "Must my business be registered first?",
      "a": "Requirements depend on the account type. Moniepoint will tell you what is needed for your category, and registering the business helps with higher limits and credibility."
    },
    {
      "q": "Can I receive transfers before getting a POS?",
      "a": "A business account can generally receive transfers once active; POS is a separate service arranged with the provider."
    }
  ],
  "related": [
    "get-pos-terminal-nigeria-moniepoint-opay",
    "open-business-bank-account-nigeria",
    "check-moniepoint-balance-ussd"
  ]
},
{
  "slug": "freeze-bank-account-fraud-nigeria",
  "title": "How to Freeze Your Bank Account If You Suspect Fraud in Nigeria",
  "category": "Money & Banks",
  "summary": "Act fast when fraud is suspected on a Nigerian bank account: block cards and channels, contact the bank through official lines, document unauthorised transactions, and secure your phone and email.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Nigeria Deposit Insurance Corporation",
      "url": "https://ndic.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Block the card and channels immediately",
      "body": "Use your bank app's card-block or account-freeze option if available, or call the bank's official number from its website or the back of your card. Speed matters more than investigating on your own first."
    },
    {
      "heading": "Tell the bank exactly what is unauthorised",
      "body": "List transactions you did not make, with dates, amounts, and references from alerts or statements. Ask the bank to restrict further debits and give you a complaint reference."
    },
    {
      "heading": "Secure phone, email, and passwords",
      "body": "Change your bank app password and email password from a safe device, review SIM security with your network if you suspect SIM swap, and turn on two-factor authentication where available."
    },
    {
      "heading": "Follow up and escalate",
      "body": "Submit any written complaint the bank requires and keep copies. If the bank does not resolve it within its stated timeframe, escalate within the bank and then to the Central Bank of Nigeria's consumer-protection channels."
    }
  ],
  "notes": [
    "Do not use phone numbers from unsolicited fraud-alert messages; look up the bank's number yourself.",
    "Never share OTPs with anyone claiming to be reversing fraud for you."
  ],
  "faqs": [
    {
      "q": "Will freezing stop salary or transfers coming in?",
      "a": "Restrictions vary; ask the bank exactly what is blocked and what credits can still arrive, and tell your employer if you must change accounts."
    },
    {
      "q": "Can I unfreeze the account later?",
      "a": "Yes, through the bank's verification process once the risk is addressed, often with new credentials and a replacement card."
    }
  ],
  "related": [
    "block-lost-atm-card-nigeria",
    "check-gtbank-account-balance",
    "check-access-bank-balance"
  ]
},
{
  "slug": "update-bank-phone-number-email-nigeria",
  "title": "How to Update Your Phone Number and Email with Your Nigerian Bank",
  "category": "Money & Banks",
  "summary": "Change the phone number or email on your Nigerian bank account through the app or branch so alerts and security codes reach you, and avoid losing access when you change SIMs.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng"
    },
    {
      "label": "Wema Bank official website",
      "url": "https://wemabank.com"
    }
  ],
  "steps": [
    {
      "heading": "Update before you lose the old number",
      "body": "If you still have the old SIM, update bank details before discarding it, because verification codes may be sent there. If the number is already lost, expect a branch visit with identification."
    },
    {
      "heading": "Use app or branch process",
      "body": "Look for profile or contact-detail update in your bank's official app; many banks require a branch form for phone-number changes because the number controls account security."
    },
    {
      "heading": "Verify the new contact",
      "body": "Complete the bank's confirmation, such as entering a code sent to the new number or email. Type codes only into the official app or website you opened yourself."
    },
    {
      "heading": "Test alerts and access",
      "body": "Make a small transaction and confirm the alert arrives on the new number or email. Also update your contact details with other banks and fintech apps so nothing still points to the old SIM."
    }
  ],
  "notes": [
    "A recycled phone number can expose your banking alerts to a stranger, so update banks promptly when you change numbers.",
    "Bank staff should not ask for your PIN or OTP to change contact details."
  ],
  "faqs": [
    {
      "q": "Can I update my number by calling the bank?",
      "a": "Policies differ; many banks require in-person verification for phone changes. Call the official line to ask what your bank requires."
    },
    {
      "q": "What if my email was hacked?",
      "a": "Secure the email account first, then ask the bank to update it and review recent account activity with you."
    }
  ],
  "related": [
    "check-wema-alat-balance-ussd",
    "retrieve-lost-sim-nigeria",
    "check-your-phone-number-nigeria"
  ]
},
{
  "slug": "activate-esim-nigeria-phone",
  "title": "How to Activate an eSIM on Your Phone in Nigeria",
  "category": "Phone & Data",
  "summary": "Check whether your phone and Nigerian network support eSIM, get activation from the network through official channels, and keep your physical SIM and number safe during setup.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigerian Communications Commission",
      "url": "https://www.ncc.gov.ng"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Confirm phone and network support",
      "body": "Check your phone manufacturer's specifications for eSIM support and ask your network whether it currently offers eSIM for your line type. Availability and process differ by network and may require a service-centre visit."
    },
    {
      "heading": "Prepare identity and line details",
      "body": "Have valid identification and your NIN-linked line details ready, as SIM changes in Nigeria require proper registration. Back up contacts before making changes to your SIM setup."
    },
    {
      "heading": "Activate through the network",
      "body": "Follow the network's official activation process, which may involve scanning a QR code provided by the network or using its app. Only scan eSIM QR codes issued to you by the network, never codes from strangers."
    },
    {
      "heading": "Test calls, SMS, and data",
      "body": "Make a call, send and receive an SMS, and browse with mobile data. If you use dual SIM, label each line and set default data and calling preferences so you do not spend from the wrong line."
    }
  ],
  "notes": [
    "An eSIM QR code can be used to take over a line; treat it like a password and do not share screenshots of it.",
    "Keep your old physical SIM until the eSIM is working and the network confirms the change is complete."
  ],
  "faqs": [
    {
      "q": "Can I keep my number when moving to eSIM?",
      "a": "Networks generally allow moving an existing number to eSIM where the service is offered, subject to identity verification. Confirm with your network first."
    },
    {
      "q": "What happens if I change phones?",
      "a": "You will usually need the network to reissue or transfer the eSIM to the new phone; do not assume it moves automatically."
    }
  ],
  "related": [
    "register-new-sim-nigeria",
    "retrieve-lost-sim-nigeria",
    "port-your-number-nigeria"
  ]
},
{
  "slug": "data-rollover-mtn-airtel-glo-nigeria",
  "title": "How Data Rollover Works in Nigeria and How to Keep Unused Data",
  "category": "Phone & Data",
  "summary": "Understand data rollover on Nigerian networks: renew before expiry where required, check plan terms in the official app, and avoid losing unused data at the end of a bundle.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "MTN Nigeria",
      "url": "https://www.mtn.ng"
    },
    {
      "label": "Airtel Nigeria",
      "url": "https://www.airtel.com.ng"
    }
  ],
  "steps": [
    {
      "heading": "Check your plan's rollover terms",
      "body": "Rollover rules differ by network and plan. Open your network's official app or website and read whether unused data rolls over, how long it lasts, and whether you must renew before expiry."
    },
    {
      "heading": "Track expiry dates",
      "body": "Check your data balance and expiry regularly in the official app, especially near the end of a monthly plan. Set a phone reminder a day before expiry if you usually have data left."
    },
    {
      "heading": "Renew in time where required",
      "body": "Many plans only roll over unused data if you buy a new qualifying bundle before the old one expires. Renew through the official app or your bank and confirm the new balance includes the rolled-over amount."
    },
    {
      "heading": "Adjust your bundle size",
      "body": "If data keeps expiring unused, buy a smaller bundle; if you finish early, consider a larger one. Matching bundle size to real usage saves more than relying on rollover."
    }
  ],
  "notes": [
    "Promotional and bonus data often expires separately and may not roll over; check each balance type in the app.",
    "Do not buy data from unofficial sellers promising rollover tricks; use official channels."
  ],
  "faqs": [
    {
      "q": "Does all unused data roll over automatically?",
      "a": "No. It depends on the network, plan, and renewal timing. The plan terms in the official app are the reliable source."
    },
    {
      "q": "Why did my rolled-over data disappear?",
      "a": "Rolled-over data usually has its own shorter validity. Check expiry details in the app and ask the network's official support if it differs from the terms."
    }
  ],
  "related": [
    "check-mtn-data-balance-buy-data",
    "check-airtel-data-balance",
    "check-glo-data-balance"
  ]
},
{
  "slug": "share-data-family-nigeria-networks",
  "title": "How to Share Data with Family on Nigerian Networks",
  "category": "Phone & Data",
  "summary": "Share or gift data to family on MTN, Airtel, Glo, or 9mobile through official apps, confirm the receiver's number, and control how much of your bundle others can use.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "MTN Nigeria",
      "url": "https://www.mtn.ng"
    },
    {
      "label": "Glo official website",
      "url": "https://www.gloworld.com"
    }
  ],
  "steps": [
    {
      "heading": "Choose gift or shared plan",
      "body": "Networks offer options such as gifting a bundle, transferring data, or adding numbers to a shared plan, and availability changes. Check your network's official app for the current data-sharing feature and its terms."
    },
    {
      "heading": "Confirm the receiver's number",
      "body": "Read the phone number back carefully and confirm the person is on the same network if the feature requires it. Data sent to a wrong number usually cannot be recovered."
    },
    {
      "heading": "Set the amount and confirm",
      "body": "Enter the amount to share, review any charge shown, and confirm in the app. Never enter your app password or a code on a page linked from an unsolicited message promising free data."
    },
    {
      "heading": "Verify both balances",
      "body": "Check your remaining balance and ask the receiver to confirm theirs in their network app. If it does not reflect, keep the transaction reference and contact the network's official support."
    }
  ],
  "notes": [
    "Shared-plan members can consume your bundle quickly; set limits where the network allows and review usage.",
    "Do not share your network app login so family can help themselves to data; use the sharing feature instead."
  ],
  "faqs": [
    {
      "q": "Can I share data to a different network?",
      "a": "Data sharing is normally within the same network. For another network, you would buy a bundle directly for that number through an official channel."
    },
    {
      "q": "Can I remove someone from a shared plan?",
      "a": "Networks that offer shared plans usually allow the owner to manage members in the app. Check the feature settings or ask official support."
    }
  ],
  "related": [
    "transfer-airtime-nigeria-networks",
    "check-mtn-data-balance-buy-data",
    "check-airtel-data-balance"
  ]
},
{
  "slug": "night-data-plan-caution-nigeria",
  "title": "Night Data Plans in Nigeria: How to Use Them Without Surprises",
  "category": "Phone & Data",
  "summary": "Use Nigerian night data plans wisely by checking valid hours and expiry in the official app, scheduling downloads, and avoiding daytime charges when the night bundle ends.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Airtel Nigeria",
      "url": "https://www.airtel.com.ng"
    },
    {
      "label": "MTN Nigeria",
      "url": "https://www.mtn.ng"
    }
  ],
  "steps": [
    {
      "heading": "Read the exact valid hours",
      "body": "Night plans are only valid during specific hours stated by the network. Confirm those hours, the data amount, and expiry in the official app before buying, because offers change frequently."
    },
    {
      "heading": "Plan downloads in advance",
      "body": "Queue large downloads, app updates, and cloud backups to run during the valid window. Start them after the window begins so they do not consume your regular daytime bundle."
    },
    {
      "heading": "Watch the switch-over",
      "body": "When the night window ends, your phone may continue downloading from your main balance. Pause downloads before the window closes or turn on data saver to limit background use."
    },
    {
      "heading": "Check balances after use",
      "body": "Review night and main balances separately in the network app the next morning. If data was deducted outside the stated terms, keep screenshots and contact official support."
    }
  ],
  "notes": [
    "Cheap night data is poor value if it forces you to stay awake or expires unused; compare with regular bundles you will actually finish.",
    "Avoid unofficial night-plan sellers; buy through the network app, your bank, or authorised channels."
  ],
  "faqs": [
    {
      "q": "Can night data be used during the day?",
      "a": "Generally no; it is restricted to the stated night hours. Daytime use draws from another bundle or airtime depending on your settings."
    },
    {
      "q": "Why did my main data reduce at night?",
      "a": "The download may have started before the window, continued after it, or used a service excluded from the plan. Check timings and plan terms in the app."
    }
  ],
  "related": [
    "check-mtn-data-balance-buy-data",
    "check-airtel-data-balance",
    "borrow-airtime-nigeria"
  ]
},
{
  "slug": "fix-sim-registration-nin-issue-nigeria",
  "title": "How to Fix SIM Registration and NIN Linkage Issues in Nigeria",
  "category": "Phone & Data",
  "summary": "Resolve blocked lines and SIM-NIN mismatch problems in Nigeria by verifying your records, visiting your network's service centre with identification, and avoiding unofficial fixers.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigerian Communications Commission",
      "url": "https://www.ncc.gov.ng"
    },
    {
      "label": "National Identity Management Commission",
      "url": "https://nimc.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Find out the exact problem",
      "body": "Check messages from your network and test whether calls, SMS, or data are blocked. Note whether the issue is NIN linkage, a name mismatch, or incomplete SIM registration, as each has a different fix."
    },
    {
      "heading": "Verify your NIN record",
      "body": "Confirm your name and date of birth on your NIN record match your SIM registration details. If the NIN record itself is wrong, NIMC correction processes apply before the network can fix linkage."
    },
    {
      "heading": "Visit an official service centre",
      "body": "Take valid identification and the SIM to your network's service centre or authorised outlet. Staff should verify you biometrically or with documents; do not hand your NIN and phone to roadside fixers."
    },
    {
      "heading": "Confirm the line is fully restored",
      "body": "Before leaving, test outgoing and incoming calls, SMS, and data. Ask how long full restoration takes if it is not immediate, and keep any reference number given."
    }
  ],
  "notes": [
    "Your NIN is sensitive identity information; never post it online or send it to unknown people promising to unblock your line.",
    "A line registered in another person's name can be hard to recover; register SIMs in your own name."
  ],
  "faqs": [
    {
      "q": "Can I fix NIN linkage from home?",
      "a": "Some checks and linkage steps are available through official network or NIMC channels, but mismatches usually need in-person verification. Start from official websites or apps."
    },
    {
      "q": "What if my SIM was registered with wrong details?",
      "a": "Visit your network's service centre with identification and explain the error; they will advise whether correction or a fresh registration is required."
    }
  ],
  "related": [
    "register-new-sim-nigeria",
    "retrieve-lost-sim-nigeria",
    "check-your-phone-number-nigeria"
  ]
},
{
  "slug": "set-up-phone-hotspot-safely",
  "title": "How to Set Up a Phone Hotspot Safely",
  "category": "Phone & Data",
  "summary": "Turn your Android or iPhone into a hotspot with a strong password, data limits, and automatic switch-off so sharing internet does not drain your Nigerian data bundle.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Android Help",
      "url": "https://support.google.com/android"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Open hotspot settings",
      "body": "On Android, look under Settings for network, connections, or hotspot options; on iPhone, open Settings and Personal Hotspot. Menu names vary by brand, so use the settings search if needed."
    },
    {
      "heading": "Set a strong password",
      "body": "Rename the hotspot to something neutral and set a password you do not use elsewhere. Do not leave it open, as strangers can consume your data and misuse the connection."
    },
    {
      "heading": "Set limits and timeout",
      "body": "Where available, set a data limit for hotspot use and automatic turn-off when no device is connected. Check your network plan terms, as some bundles treat hotspot use differently."
    },
    {
      "heading": "Connect and monitor",
      "body": "Connect your laptop or other device, then watch data usage in phone settings during the session. Turn the hotspot off when finished to save battery and prevent background downloads."
    }
  ],
  "notes": [
    "Hotspot use can finish a data bundle quickly, especially with laptop updates; check balances in your network app.",
    "Never share your hotspot password publicly or leave it unchanged after sharing with many people."
  ],
  "faqs": [
    {
      "q": "Why is my hotspot slow?",
      "a": "Signal strength, network congestion, distance, and many connected devices all affect speed. Move closer to the phone and disconnect unused devices."
    },
    {
      "q": "Does hotspot use extra charges?",
      "a": "It normally uses your data bundle, but plan terms differ. Confirm with your network if a specific bundle restricts tethering."
    }
  ],
  "related": [
    "check-mtn-data-balance-buy-data",
    "check-airtel-data-balance",
    "check-glo-data-balance"
  ]
},
{
  "slug": "roaming-abroad-nigerian-sim",
  "title": "How to Use Your Nigerian SIM While Roaming Abroad",
  "category": "Phone & Data",
  "summary": "Prepare a Nigerian line for travel: check roaming availability and charges with your network, control data roaming, and use Wi-Fi or local options to avoid bill shock.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "MTN Nigeria",
      "url": "https://www.mtn.ng"
    },
    {
      "label": "Airtel Nigeria",
      "url": "https://www.airtel.com.ng"
    }
  ],
  "steps": [
    {
      "heading": "Check roaming before you travel",
      "body": "Ask your network whether roaming works in your destination, whether you must activate it, and what calls, SMS, and data cost. Charges vary widely by country, so get current rates from the official app or website."
    },
    {
      "heading": "Load airtime or buy a roaming bundle",
      "body": "If you plan to roam, load sufficient airtime or buy the network's roaming bundle through official channels before departure. Confirm the bundle's validity period covers your trip."
    },
    {
      "heading": "Control data roaming",
      "body": "Keep data roaming off until you need it, turn off automatic app updates and cloud backups, and prefer trusted Wi-Fi for large downloads. Receiving bank OTPs by SMS is a common reason to keep the Nigerian line active."
    },
    {
      "heading": "Consider a local or travel eSIM",
      "body": "For heavy data use, compare a local SIM or travel eSIM with roaming, while keeping your Nigerian SIM in the phone for bank and identity messages if it is dual-SIM."
    }
  ],
  "notes": [
    "Roaming data can be very expensive; a few background updates can consume a large balance.",
    "Protect your Nigerian SIM abroad, as it receives banking codes; report loss to your network and bank immediately."
  ],
  "faqs": [
    {
      "q": "Will I be charged for receiving calls while roaming?",
      "a": "Often yes, depending on destination and network. Check your network's current roaming rates before answering freely."
    },
    {
      "q": "Can I buy airtime from abroad?",
      "a": "Usually through your bank app or network app with internet access. Test your banking app login before travelling."
    }
  ],
  "related": [
    "check-your-phone-number-nigeria",
    "port-your-number-nigeria",
    "retrieve-lost-sim-nigeria"
  ]
},
{
  "slug": "call-forwarding-android-iphone-nigeria",
  "title": "How to Set Up Call Forwarding on Android and iPhone in Nigeria",
  "category": "Phone & Data",
  "summary": "Forward calls from your Nigerian number to another line using phone settings, understand network charges and conditions, and turn forwarding off when you no longer need it.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Android Help",
      "url": "https://support.google.com/android"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Decide the forwarding condition",
      "body": "Choose whether all calls forward, or only when busy, unanswered, or unreachable. Forwarding all calls is useful when your main phone is off, but conditional forwarding is less disruptive day to day."
    },
    {
      "heading": "Open call settings",
      "body": "On Android, open the Phone app settings and look for calling accounts or supplementary services; on iPhone, open Settings, then Phone, then Call Forwarding. Options depend on network support and dual-SIM selection."
    },
    {
      "heading": "Enter the destination number",
      "body": "Type the full number that should receive forwarded calls and confirm. Test by calling your number from another phone and checking the destination rings as expected."
    },
    {
      "heading": "Check charges and switch off later",
      "body": "Ask your network whether forwarded calls are charged to your line. When finished, return to the same settings and turn forwarding off, then test again so calls are not silently going elsewhere."
    }
  ],
  "notes": [
    "Forwarding your bank-alert number's calls does not forward SMS or OTPs; those still go to the original SIM.",
    "Only forward to numbers you control, as callers may share private information."
  ],
  "faqs": [
    {
      "q": "Why is call forwarding missing from my settings?",
      "a": "Some networks and dual-SIM setups hide or restrict the option. Ask your network's official support how forwarding is managed on your line."
    },
    {
      "q": "Can I forward calls to an international number?",
      "a": "Possibly, subject to network support and charges. Confirm rates with your network first to avoid unexpected costs."
    }
  ],
  "related": [
    "check-your-phone-number-nigeria",
    "port-your-number-nigeria",
    "stop-unsolicited-sms-dnd-2442"
  ]
},
{
  "slug": "set-up-voicemail-nigeria-phone",
  "title": "How to Set Up Voicemail on Your Phone in Nigeria",
  "category": "Phone & Data",
  "summary": "Check whether your Nigerian network offers voicemail, set it up through official channels, record a greeting, and protect the mailbox with a PIN.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigerian Communications Commission",
      "url": "https://www.ncc.gov.ng"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Confirm your network offers voicemail",
      "body": "Voicemail availability and setup differ by Nigerian network and plan. Check your network's official app or website, or ask its support, rather than dialling codes from random websites."
    },
    {
      "heading": "Activate through the network",
      "body": "Follow the network's activation instructions and set a mailbox PIN that is not your birth year. Activation may involve call-forwarding settings so unanswered calls go to the mailbox."
    },
    {
      "heading": "Record a clear greeting",
      "body": "State your name and ask callers to leave a message and callback number. Avoid announcing personal details such as your address or that you are away from home for a long period."
    },
    {
      "heading": "Test and manage messages",
      "body": "Call your number from another phone, leave a test message, and confirm you can retrieve and delete it. Check whether retrieving messages is charged under your plan."
    }
  ],
  "notes": [
    "Change any default voicemail PIN immediately; default PINs let strangers listen to your messages.",
    "Voicemail does not replace SMS alerts for banking; keep your SIM active for codes."
  ],
  "faqs": [
    {
      "q": "Why do callers not reach voicemail?",
      "a": "Forwarding to voicemail may not be active, or the service may not be provisioned on your line. Ask your network to check."
    },
    {
      "q": "Can I turn voicemail off?",
      "a": "Yes, through your network's official channels or call-forwarding settings. Test afterwards to confirm callers hear ringing or busy tone as expected."
    }
  ],
  "related": [
    "check-your-phone-number-nigeria",
    "stop-unsolicited-sms-dnd-2442",
    "register-new-sim-nigeria"
  ]
},
{
  "slug": "block-unwanted-number-android-iphone",
  "title": "How to Block an Unwanted Number on Android and iPhone",
  "category": "Phone & Data",
  "summary": "Block nuisance callers and message senders on Android and iPhone, report spam where available, and understand what blocking does not stop.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Android Help",
      "url": "https://support.google.com/android"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Open the call or message",
      "body": "Find the unwanted number in your recent calls or messages. Blocking from the actual conversation helps ensure you block the right number rather than a similar one."
    },
    {
      "heading": "Block and report spam",
      "body": "On Android, open the number's details or options and choose block, reporting spam if offered. On iPhone, open the contact or info screen and choose Block this Caller, with similar options in Messages."
    },
    {
      "heading": "Review blocked list",
      "body": "Check blocked numbers in phone settings occasionally and remove any blocked by mistake, such as a delivery rider or bank number you actually need."
    },
    {
      "heading": "Handle persistent harassment",
      "body": "If the person uses new numbers, save evidence, tighten privacy settings on messaging apps, and consider reporting to your network or the police if there are threats."
    }
  ],
  "notes": [
    "Blocking stops calls and messages from that number on your phone, but the person may still contact you from other numbers or apps.",
    "Do not block your bank's official alert numbers by mistake; verify numbers before blocking."
  ],
  "faqs": [
    {
      "q": "Will the blocked person know?",
      "a": "They generally are not notified, though calls may go to voicemail or fail, which they might notice."
    },
    {
      "q": "Can I block unknown or private numbers?",
      "a": "Phones offer silence-unknown-callers type features with different names. Check phone settings, noting it may also silence legitimate first-time callers."
    }
  ],
  "related": [
    "stop-unsolicited-sms-dnd-2442",
    "check-your-phone-number-nigeria",
    "register-new-sim-nigeria"
  ]
},
{
  "slug": "truecaller-privacy-settings-nigeria",
  "title": "Truecaller Privacy Settings Nigerians Should Check",
  "category": "Phone & Data",
  "summary": "Review Truecaller privacy and spam settings in Nigeria: control profile visibility, contact sharing, call recording and blocking, and decide what the app can access.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Truecaller official website",
      "url": "https://www.truecaller.com"
    },
    {
      "label": "Nigeria Data Protection Commission",
      "url": "https://ndpc.gov.ng"
    }
  ],
  "steps": [
    {
      "heading": "Review app permissions",
      "body": "Open phone settings and check what Truecaller can access, such as contacts, calls, SMS, and notifications. Remove permissions you do not want it to have, noting some features will stop working."
    },
    {
      "heading": "Check profile and visibility settings",
      "body": "Inside Truecaller's settings, review how your name and photo appear to others and any availability or profile options. Use a name you are comfortable strangers seeing when you call."
    },
    {
      "heading": "Tune spam blocking",
      "body": "Set spam and fraud blocking to a level that protects you without blocking banks, delivery services, or customers. Review blocked calls so important numbers are not silently rejected."
    },
    {
      "heading": "Decide whether to keep the account",
      "body": "If you no longer want the service, use Truecaller's official account-deactivation or unlisting options and then uninstall. Confirm through its official website rather than third-party removal services."
    }
  ],
  "notes": [
    "Caller-ID apps rely on contact data; think carefully before uploading your full address book.",
    "A name shown by an app is not proof of identity; fraudsters can spoof numbers, so verify bank callers independently."
  ],
  "faqs": [
    {
      "q": "Why does Truecaller show a wrong name for me?",
      "a": "Names come from user data and may be outdated. Correct your profile in the app or use its official unlisting process."
    },
    {
      "q": "Can I use Truecaller without sharing contacts?",
      "a": "You can limit permissions, but caller identification features may be reduced. Review current options in the app's privacy settings."
    }
  ],
  "related": [
    "stop-unsolicited-sms-dnd-2442",
    "check-your-phone-number-nigeria",
    "register-new-sim-nigeria"
  ]
},
{
  "slug": "turn-on-two-factor-authentication-phone-apps",
  "title": "How to Turn On Two-Factor Authentication for Important Apps",
  "category": "Phone & Data",
  "summary": "Protect email, banking, and social accounts with two-factor authentication, prefer authenticator apps where possible, and store recovery codes safely offline.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Account Help",
      "url": "https://support.google.com/accounts"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Start with email and money apps",
      "body": "Secure your main email first, because it resets other accounts, then banking, fintech, and social accounts. Use a unique password for each before adding the second factor."
    },
    {
      "heading": "Choose the strongest available method",
      "body": "Where offered, an authenticator app or passkey is generally stronger than SMS, though SMS is better than nothing. Follow the setup inside each app's official security settings."
    },
    {
      "heading": "Save recovery codes offline",
      "body": "Write recovery or backup codes on paper and store them somewhere safe at home, not as a phone screenshot. These codes are your way back in if the phone is lost."
    },
    {
      "heading": "Test and review sessions",
      "body": "Sign out and back in on one device to confirm the second factor works, and review active sessions in security settings, signing out devices you do not recognise."
    }
  ],
  "notes": [
    "Never share a two-factor code with anyone, including people claiming to be bank or network staff.",
    "If you change SIMs, update two-factor settings before losing access to the old number."
  ],
  "faqs": [
    {
      "q": "What if I lose the phone with my authenticator?",
      "a": "Use your saved recovery codes or the service's account-recovery process, then set up two-factor again on the new phone."
    },
    {
      "q": "Is SMS two-factor still worth using?",
      "a": "Yes if it is the only option, but protect your SIM and be alert to SIM-swap fraud; prefer app-based methods where available."
    }
  ],
  "related": [
    "retrieve-lost-sim-nigeria",
    "check-opay-balance",
    "check-palmpay-balance-app"
  ]
},
{
  "slug": "free-up-phone-storage-android-iphone",
  "title": "How to Free Up Storage on Android and iPhone",
  "category": "Phone & Data",
  "summary": "Reclaim phone storage safely by finding large apps, videos, and downloads, backing up important files first, and clearing caches without deleting what you need.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Android Help",
      "url": "https://support.google.com/android"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "See what is using space",
      "body": "Open storage settings on Android or iPhone storage settings on iOS to see whether photos, apps, or system files dominate. Work on the largest category first for the fastest result."
    },
    {
      "heading": "Back up before deleting",
      "body": "Copy important photos, documents, and chat backups to a computer or trusted cloud account and confirm they open. Deleting the only copy of family photos or business records to gain space is a costly mistake."
    },
    {
      "heading": "Remove large, unused items",
      "body": "Delete downloaded videos you have watched, duplicate files, old app installers, and apps you no longer use. Review messaging-app media folders, which often hold years of forwarded videos."
    },
    {
      "heading": "Clear caches and review downloads",
      "body": "Clear cache for heavy apps in settings where available, and empty trash or recently-deleted folders to actually reclaim space. Restart the phone and check storage again."
    }
  ],
  "notes": [
    "Avoid cleaner apps that demand broad permissions and show alarming warnings; built-in storage tools are usually enough.",
    "Do not delete system files or folders you do not recognise."
  ],
  "faqs": [
    {
      "q": "Why does storage fill up again quickly?",
      "a": "Messaging apps auto-downloading media, camera videos, and offline downloads are common causes. Turn off auto-download on mobile data."
    },
    {
      "q": "Will clearing cache delete my account?",
      "a": "Clearing cache should not delete account data, but clearing app data or storage can sign you out. Choose cache specifically."
    }
  ],
  "related": [
    "check-mtn-data-balance-buy-data",
    "load-recharge-card-pin-nigeria",
    "check-airtime-balance-all-networks"
  ]
},
{
  "slug": "fix-mobile-data-not-working-nigeria",
  "title": "How to Fix Mobile Data Not Working on a Nigerian Network",
  "category": "Phone & Data",
  "summary": "Troubleshoot mobile data on MTN, Airtel, Glo, or 9mobile: check balance and expiry, SIM and APN settings, network mode, and when to contact the network.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigerian Communications Commission",
      "url": "https://www.ncc.gov.ng"
    },
    {
      "label": "MTN Nigeria",
      "url": "https://www.mtn.ng"
    }
  ],
  "steps": [
    {
      "heading": "Check the basics first",
      "body": "Confirm mobile data is on, aeroplane mode is off, and you have an active data bundle that has not expired, checking in the network's official app. On dual-SIM phones, confirm data is set to the correct SIM."
    },
    {
      "heading": "Restart and test signal",
      "body": "Restart the phone and try browsing in a location with good signal. Test whether calls work; if there is no network at all, the issue may be SIM registration, outage, or coverage rather than data settings."
    },
    {
      "heading": "Review APN and network mode",
      "body": "Compare access point name settings with those published by your network on its official website or app, and ensure network mode allows the service available in your area. Reset network settings only as a later step, as it removes saved Wi-Fi passwords."
    },
    {
      "heading": "Contact the network with details",
      "body": "If data still fails, contact official support with your number, location, phone model, and when the problem started. Keep any reference number and avoid paying unofficial fixers."
    }
  ],
  "notes": [
    "Do not install configuration profiles or apps sent by strangers claiming to fix data; they can compromise the phone.",
    "Check whether a VPN or data-saver app is blocking connections before changing SIM settings."
  ],
  "faqs": [
    {
      "q": "Why does data work on one SIM but not the other?",
      "a": "Common causes are no active bundle on that SIM, wrong default data SIM, or incorrect APN for that network. Check each in settings."
    },
    {
      "q": "What if only one app has no internet?",
      "a": "Check that app's mobile-data permission and data-saver restrictions, and update the app, rather than resetting the whole phone."
    }
  ],
  "related": [
    "check-mtn-data-balance-buy-data",
    "check-airtel-data-balance",
    "check-glo-data-balance"
  ]
},
{
  "slug": "check-data-usage-by-app-phone",
  "title": "How to Check Which Apps Use Your Data",
  "category": "Phone & Data",
  "summary": "See per-app mobile data usage on Android and iPhone, spot background consumption, and restrict heavy apps so your Nigerian data bundle lasts longer.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Android Help",
      "url": "https://support.google.com/android"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Open data-usage settings",
      "body": "On Android, look under network or connections settings for data usage; on iPhone, open Settings, then Mobile Data or Cellular. Note the period covered, as phone statistics may not match your network bundle cycle."
    },
    {
      "heading": "Identify the heaviest apps",
      "body": "Sort or scan for apps using the most mobile data, paying attention to video, social, and messaging apps with auto-play or auto-download enabled."
    },
    {
      "heading": "Restrict background use",
      "body": "Turn off background mobile data or auto-download for heavy apps, set video quality lower on mobile data, and schedule updates for Wi-Fi where possible."
    },
    {
      "heading": "Reset statistics and monitor",
      "body": "Reset usage statistics at the start of a new bundle on phones that allow it, then check after a few days to confirm changes worked. Compare with the network app balance for the authoritative figure."
    }
  ],
  "notes": [
    "Phone usage figures are estimates; your network's balance is what determines when a bundle finishes.",
    "Restricting messaging apps too aggressively can delay important messages; test after changing settings."
  ],
  "faqs": [
    {
      "q": "Why does my data finish overnight?",
      "a": "Background backups, updates, and auto-downloads are likely. Check per-app usage and disable those activities on mobile data."
    },
    {
      "q": "Does Wi-Fi usage count in these figures?",
      "a": "Mobile-data screens usually separate Wi-Fi. Make sure you are reading the mobile or cellular section."
    }
  ],
  "related": [
    "check-mtn-data-balance-buy-data",
    "check-airtel-data-balance",
    "check-glo-data-balance"
  ]
},
{
  "slug": "data-saver-mode-android-iphone",
  "title": "How to Use Data Saver Mode on Android and iPhone",
  "category": "Phone & Data",
  "summary": "Turn on Data Saver or Low Data Mode to stretch a Nigerian data bundle, choose which apps may still use background data, and understand the trade-offs.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Android Help",
      "url": "https://support.google.com/android"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Find the setting",
      "body": "On Android, search settings for Data Saver under network options; on iPhone, open mobile data options and look for Low Data Mode or Data Mode. Names vary by phone brand and software version."
    },
    {
      "heading": "Turn it on for mobile data",
      "body": "Enable the mode for your mobile connection and, if offered, decide whether it also applies on Wi-Fi. This reduces background data, automatic updates, and high-quality media loading."
    },
    {
      "heading": "Allow essential apps",
      "body": "Whitelist apps that must work in the background, such as banking alerts or work messaging, where the phone allows exceptions. Test those apps after enabling the mode."
    },
    {
      "heading": "Combine with in-app settings",
      "body": "Also reduce video quality, disable auto-play, and stop messaging apps auto-downloading media on mobile data. Data saver works best alongside these habits."
    }
  ],
  "notes": [
    "Data saver can delay email, backups, and app refresh; turn it off on trusted Wi-Fi if you need everything current.",
    "It does not create free data; it only reduces consumption."
  ],
  "faqs": [
    {
      "q": "Will data saver slow my browsing?",
      "a": "Pages may load with lower-quality images and less preloading, which can feel different but usually saves data. Try it for a bundle cycle and compare."
    },
    {
      "q": "Can I schedule data saver?",
      "a": "Some phones and automation features allow scheduling, but availability varies. A manual toggle before heavy browsing days is simpler."
    }
  ],
  "related": [
    "check-mtn-data-balance-buy-data",
    "borrow-airtime-nigeria",
    "check-airtime-balance-all-networks"
  ]
},
{
  "slug": "find-lost-android-iphone-nigeria",
  "title": "How to Find or Lock a Lost Android Phone or iPhone in Nigeria",
  "category": "Phone & Data",
  "summary": "Locate, lock, or erase a lost phone using Google Find My Device or Apple Find My, protect bank and SIM access, and report the loss properly.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Account Help",
      "url": "https://support.google.com/accounts"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Try locating it immediately",
      "body": "Sign in to Google Find My Device or Apple Find My from another device or computer using your own account. If the phone is nearby and online, play a sound or view its last location."
    },
    {
      "heading": "Lock and display a message",
      "body": "Use lost mode to lock the phone and show a callback number that is not the lost line. Do not put your home address or banking details in the message."
    },
    {
      "heading": "Protect SIM and bank access",
      "body": "Contact your network to block or suspend the SIM and tell your banks and fintechs the phone is lost, especially if banking apps were signed in. Change email and important passwords from a safe device."
    },
    {
      "heading": "Erase only when necessary and report",
      "body": "Remote erase protects data but may end location tracking, so use it when recovery looks unlikely. Report theft to the police with the phone's IMEI if you have it recorded."
    }
  ],
  "notes": [
    "Never share your account password or verification codes with anyone claiming they found the phone and need them to unlock it.",
    "Record your IMEI and keep phone-finding features turned on before a loss happens."
  ],
  "faqs": [
    {
      "q": "Can I locate a phone that is switched off?",
      "a": "You may see a last known location, and some devices report location briefly after powering down. Check the official finding service for what it shows."
    },
    {
      "q": "Should I retrieve the SIM or get a new number?",
      "a": "Retrieving the same number through your network keeps bank alerts working, after proper identity verification."
    }
  ],
  "related": [
    "retrieve-lost-sim-nigeria",
    "block-lost-atm-card-nigeria",
    "check-your-phone-number-nigeria"
  ]
},
{
  "slug": "back-up-photos-contacts-phone",
  "title": "How to Back Up Photos and Contacts from Your Phone",
  "category": "Phone & Data",
  "summary": "Back up Android or iPhone photos and contacts to a trusted cloud account or computer, verify the backup, and avoid losing everything when a phone is lost or damaged.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Account Help",
      "url": "https://support.google.com/accounts"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Choose where backups will live",
      "body": "Use your Google account or iCloud for automatic backup, or copy files to a computer or external drive. Consider data cost in Nigeria: run large first backups on trusted Wi-Fi."
    },
    {
      "heading": "Turn on photo and contact sync",
      "body": "Enable photo backup in Google Photos or iCloud Photos and confirm contacts sync to your account rather than only the SIM or phone memory. Check the account shown is one you control."
    },
    {
      "heading": "Verify the backup",
      "body": "Open the cloud service on another device or computer and confirm recent photos and contacts are present. A backup you have never checked may have stopped months ago."
    },
    {
      "heading": "Keep a second copy of the irreplaceable",
      "body": "For family photos, certificates, and business records, keep an additional copy on a computer or drive stored safely. Review backup settings after changing phones or accounts."
    }
  ],
  "notes": [
    "Protect the backup account with a strong password and two-factor authentication; it holds your private photos and contacts.",
    "Free cloud storage fills up; check remaining space so backups do not silently stop."
  ],
  "faqs": [
    {
      "q": "Does backing up use my data bundle?",
      "a": "Uploading photos uses data unless restricted to Wi-Fi. Set backup to Wi-Fi only if your bundle is limited."
    },
    {
      "q": "Are WhatsApp chats included in phone backup?",
      "a": "Chats have their own backup settings inside WhatsApp. Check them separately, including whether videos are included."
    }
  ],
  "related": [
    "retrieve-lost-sim-nigeria",
    "register-new-sim-nigeria",
    "check-your-phone-number-nigeria"
  ]
},
{
  "slug": "update-phone-software-safely",
  "title": "How to Update Your Phone Software Safely",
  "category": "Phone & Data",
  "summary": "Install Android or iPhone software updates safely with backup, battery, and Wi-Fi checks, and avoid fake update prompts that install malware.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Android Help",
      "url": "https://support.google.com/android"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/iphone"
    }
  ],
  "steps": [
    {
      "heading": "Back up and free space",
      "body": "Back up photos and important files, then check storage, as updates need free space to download and install. Charge the phone or plug it in before starting."
    },
    {
      "heading": "Use trusted Wi-Fi",
      "body": "Download large updates on trusted Wi-Fi to protect your data bundle and reduce interruption. Avoid starting an update when you urgently need the phone for banking codes or travel."
    },
    {
      "heading": "Update from settings only",
      "body": "Open the software-update section in phone settings and install what the manufacturer offers there. Ignore browser pop-ups and messages claiming your phone is infected and must update through a link."
    },
    {
      "heading": "Check apps after updating",
      "body": "After restart, open banking, messaging, and network apps to confirm they work, and install app updates from the official store. Review permissions if the update introduced new privacy controls."
    }
  ],
  "notes": [
    "Never enter your bank PIN or password into a page reached from an update warning message.",
    "If an update fails repeatedly, note the error and seek the manufacturer or network service centre rather than unofficial flashing."
  ],
  "faqs": [
    {
      "q": "Will updating delete my photos?",
      "a": "Normal updates are designed to keep your data, but a backup beforehand protects you if something goes wrong."
    },
    {
      "q": "My phone no longer receives updates. What should I do?",
      "a": "Keep apps updated, avoid sensitive use if the phone is very old, and plan replacement when possible, especially for banking."
    }
  ],
  "related": [
    "check-mtn-data-balance-buy-data",
    "load-recharge-card-pin-nigeria",
    "check-airtime-balance-all-networks"
  ]
},
{
  "slug": "reduce-spam-calls-nigeria-phone",
  "title": "How to Reduce Spam and Scam Calls in Nigeria",
  "category": "Phone & Data",
  "summary": "Cut down spam and scam calls on a Nigerian line with phone spam filters, Do Not Disturb registration, careful number sharing, and safe habits when unknown callers claim to be your bank.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigerian Communications Commission",
      "url": "https://www.ncc.gov.ng"
    },
    {
      "label": "Google Android Help",
      "url": "https://support.google.com/android"
    }
  ],
  "steps": [
    {
      "heading": "Turn on built-in spam protection",
      "body": "Enable caller ID and spam protection in your phone app settings where available, and report spam numbers when prompted. Review blocked calls so legitimate delivery or bank numbers are not caught."
    },
    {
      "heading": "Use Do Not Disturb for marketing",
      "body": "Registering for the network Do Not Disturb service reduces unsolicited marketing messages and calls. Follow your network's official guidance and understand it may not stop fraudsters using personal numbers."
    },
    {
      "heading": "Share your number carefully",
      "body": "Avoid posting your main banking number publicly on social media and marketplaces. Consider a separate line for public business enquiries if spam becomes heavy."
    },
    {
      "heading": "Handle bank-imposter calls safely",
      "body": "If a caller claims to be your bank and asks for PIN, OTP, or card details, hang up and call the bank on the number from its official website or your card. Urgency and threats are classic scam tactics."
    }
  ],
  "notes": [
    "No genuine bank, network, or government agency needs your OTP or PIN to fix an account problem.",
    "Blocking one number will not stop a scammer using others; reporting and caution matter more."
  ],
  "faqs": [
    {
      "q": "Why do I still get spam after Do Not Disturb?",
      "a": "Do Not Disturb mainly controls legitimate marketing. Fraudulent callers ignore it, so keep using blocking and reporting tools."
    },
    {
      "q": "Should I call back unknown missed numbers?",
      "a": "Be cautious, especially with unfamiliar international numbers. Search the number or wait for a message if it is genuinely important."
    }
  ],
  "related": [
    "stop-unsolicited-sms-dnd-2442",
    "check-your-phone-number-nigeria",
    "block-lost-atm-card-nigeria"
  ]
},
{
  "slug": "jamb-caps-transfer-approval",
  "title": "How to Approve a Transfer on JAMB CAPS",
  "category": "School & JAMB",
  "summary": "What a CAPS transfer approval means and how to accept or decline a change of programme or institution offered through JAMB CAPS.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "JAMB e-Facility",
      "url": "https://efacility.jamb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Check why you were transferred",
      "body": "Sign in to your JAMB profile and open CAPS. Read the proposed institution, programme and reason shown carefully, and compare them with the choice you originally applied for."
    },
    {
      "heading": "Confirm you meet the new requirements",
      "body": "Check the subject combination and O'Level requirements for the proposed programme on the institution's or JAMB's official information before deciding. Do not approve a programme you do not want or cannot qualify for."
    },
    {
      "heading": "Approve or decline in CAPS",
      "body": "Use the transfer approval option shown in CAPS and choose to accept or decline. Follow the confirmation prompt exactly as displayed and confirm the current procedure on the portal before submitting."
    },
    {
      "heading": "Save proof and follow up",
      "body": "Screenshot or print the confirmation page and keep it with your admission documents. Then monitor CAPS and the receiving institution's portal for admission and screening instructions."
    }
  ],
  "notes": [
    "Approving a transfer is a decision about where and what you will study, so discuss it with a parent, guardian or adviser if you are unsure."
  ],
  "faqs": [
    {
      "q": "Can I reverse a transfer approval?",
      "a": "Do not assume it can be reversed. Confirm the current rules on the JAMB portal or at a JAMB office before you approve or decline."
    },
    {
      "q": "Does transfer approval mean I am admitted?",
      "a": "No. It only records your response to the proposed change. Admission still depends on the institution and on what CAPS later shows."
    }
  ],
  "related": []
},
{
  "slug": "create-jamb-profile-code",
  "title": "How to Create Your JAMB Profile Code",
  "category": "School & JAMB",
  "summary": "How JAMB profile creation works, why your personal details must match your other records, and how to keep your profile code safe.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Joint Admissions and Matriculation Board",
      "url": "https://www.jamb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Prepare accurate personal details",
      "body": "Use your correct legal name, date of birth and other details exactly as they appear on your official records. A mismatch can cause problems later with admission, results and NYSC."
    },
    {
      "heading": "Use only official JAMB channels",
      "body": "Follow the profile-creation instructions published by JAMB for the current admission cycle and confirm them on the JAMB website. Avoid agents who ask for your password or promise a shortcut."
    },
    {
      "heading": "Create the profile and save the code",
      "body": "Complete the process using a phone number and email address you control. Write down the profile code returned to you and also save a screenshot in a safe place."
    },
    {
      "heading": "Verify before registration",
      "body": "Check that the name and details attached to the profile are correct before using the code for registration. If anything is wrong, seek correction through official JAMB channels before proceeding."
    }
  ],
  "notes": [
    "Never share your JAMB password or one-time codes with an agent or on social media."
  ],
  "faqs": [
    {
      "q": "What if I lose my profile code?",
      "a": "Use the retrieval option or guidance currently published by JAMB, and confirm the method on the official portal."
    },
    {
      "q": "Can I create two profiles?",
      "a": "Avoid creating multiple profiles. If you think you already have one, confirm with JAMB before creating another."
    }
  ],
  "related": []
},
{
  "slug": "choose-utme-subject-combination",
  "title": "How to Choose the Right UTME Subject Combination",
  "category": "School & JAMB",
  "summary": "How to check the UTME subjects required for your intended course so a wrong combination does not block your admission.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Joint Admissions and Matriculation Board",
      "url": "https://www.jamb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Start from the course, not guesswork",
      "body": "Write down the exact course and institutions you want. Requirements can differ between institutions for similar-sounding programmes, so check each one separately."
    },
    {
      "heading": "Check the official brochure",
      "body": "Use the JAMB brochure or other official JAMB guidance for the current cycle to see the compulsory and optional UTME subjects for that course."
    },
    {
      "heading": "Match your O'Level subjects too",
      "body": "Confirm you also have the required O'Level subjects and grades. A correct UTME combination will not help if a compulsory O'Level subject is missing."
    },
    {
      "heading": "Recheck before you submit",
      "body": "Before completing registration, compare the subjects selected on your profile with the brochure entry one final time and save a copy of your registration details."
    }
  ],
  "notes": [
    "English Language is commonly compulsory, but always confirm the full combination for your specific course and institution on official sources."
  ],
  "faqs": [
    {
      "q": "What if my school subject differs from the brochure?",
      "a": "Follow the brochure and the institution's published requirement, and ask JAMB or the institution for clarification before registering."
    },
    {
      "q": "Can I change subjects after registration?",
      "a": "Confirm whether and how changes are allowed for the current cycle on the JAMB portal; do not rely on old information."
    }
  ],
  "related": []
},
{
  "slug": "correct-jamb-profile-data",
  "title": "How to Correct Wrong Data on Your JAMB Profile",
  "category": "School & JAMB",
  "summary": "What to do when your name, date of birth or other details on your JAMB profile do not match your official documents.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "JAMB e-Facility",
      "url": "https://efacility.jamb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Identify the exact error",
      "body": "Compare your JAMB profile with your birth record, O'Level result and other official documents. Note precisely which field is wrong and what the correct entry should be."
    },
    {
      "heading": "Check what JAMB allows you to change",
      "body": "Sign in to the JAMB e-Facility portal and look for the data-correction options available for the current cycle. Confirm eligibility, required documents and any charge on the portal itself."
    },
    {
      "heading": "Submit supporting evidence",
      "body": "Provide clear copies of the documents JAMB requests to prove the correct detail. Make sure scans are readable and that names on the evidence match the correction you want."
    },
    {
      "heading": "Track and re-verify",
      "body": "Keep your payment and submission receipts, then check your profile again after processing. Confirm the corrected detail appears everywhere it is needed before admission or NYSC mobilisation."
    }
  ],
  "notes": [
    "Correct errors early; a name mismatch can delay admission letters, certificates and NYSC records."
  ],
  "faqs": [
    {
      "q": "Can an agent correct my data faster?",
      "a": "Use official JAMB channels only. Giving your login details to an agent puts your profile at risk."
    },
    {
      "q": "Will correction change my result slip?",
      "a": "Ask JAMB how the correction reflects on already-printed documents and reprint only through official channels if advised."
    }
  ],
  "related": []
},
{
  "slug": "upload-olevel-result-jamb-caps",
  "title": "How to Upload Your O'Level Result to JAMB CAPS",
  "category": "School & JAMB",
  "summary": "Why institutions need your O'Level result on CAPS and how to make sure the uploaded grades are complete and correct.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "JAMB e-Facility",
      "url": "https://efacility.jamb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Get your result details ready",
      "body": "Have your examination body, year, exam number and grades for every sitting you are using. If you are combining results, prepare both sets of details."
    },
    {
      "heading": "Use an approved centre or official route",
      "body": "Follow the upload method JAMB directs for the current cycle, commonly through an accredited centre. Confirm the current instruction on the JAMB portal before paying anyone."
    },
    {
      "heading": "Check every grade before submitting",
      "body": "Read the screen carefully: subject names, grades, exam year and number must match your result exactly. Do not let anyone submit grades you have not seen."
    },
    {
      "heading": "Verify on CAPS afterwards",
      "body": "Sign in to CAPS later and confirm your O'Level grades are visible and correct. Keep the upload receipt and a screenshot for your records."
    }
  ],
  "notes": [
    "An awaiting-result entry is not the same as uploaded grades; update it once your result is released, following JAMB's current guidance."
  ],
  "faqs": [
    {
      "q": "Can I upload two sittings?",
      "a": "Many institutions accept combinations, but confirm your institution's policy and make sure both results are uploaded correctly."
    },
    {
      "q": "What if a grade is wrong on CAPS?",
      "a": "Return through official JAMB channels with your result evidence and ask for the correction procedure."
    }
  ],
  "related": []
},
{
  "slug": "jamb-regularisation-nigeria",
  "title": "How to Do JAMB Regularisation in Nigeria",
  "category": "School & JAMB",
  "summary": "When regularisation is needed for admissions done outside the normal JAMB process and how to regularise your record officially.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "JAMB e-Facility",
      "url": "https://efacility.jamb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm you actually need it",
      "body": "Regularisation is generally for candidates admitted through routes that were not properly captured by JAMB. Ask your institution's admissions office to confirm your status in writing."
    },
    {
      "heading": "Gather your admission evidence",
      "body": "Prepare your admission letter, school identity details, O'Level results and any JAMB documents you already have. Names and dates must be consistent across them."
    },
    {
      "heading": "Apply through official JAMB channels",
      "body": "Follow the regularisation procedure currently published on the JAMB e-Facility portal and confirm required documents and any charge there. Submit only accurate information."
    },
    {
      "heading": "Confirm the outcome with your school",
      "body": "Save the approval or confirmation you receive and give a copy to your institution. Verify that your record now supports graduation and NYSC mobilisation."
    }
  ],
  "notes": [
    "Do not pay anyone who promises regularisation without going through JAMB and your institution."
  ],
  "faqs": [
    {
      "q": "Does regularisation guarantee NYSC mobilisation?",
      "a": "It helps regularise your admission record, but mobilisation also depends on your institution submitting correct data to NYSC."
    },
    {
      "q": "How long does it take?",
      "a": "Processing times vary. Confirm current timelines on the JAMB portal and keep your receipts for follow-up."
    }
  ],
  "related": []
},
{
  "slug": "waec-certificate-collection",
  "title": "How to Collect Your WAEC Certificate",
  "category": "School & JAMB",
  "summary": "How to collect your original WAEC certificate from your school or WAEC office and what to check before you leave.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "West African Examinations Council, Nigeria",
      "url": "https://www.waec.org.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Find out where your certificate is",
      "body": "Certificates for school candidates are usually sent to the school where you sat the examination. Contact the school first; private candidates should confirm the collection point with WAEC."
    },
    {
      "heading": "Take identification and result details",
      "body": "Go with a valid means of identification and your examination details. If someone is collecting for you, ask the school or WAEC office first what authorisation they require."
    },
    {
      "heading": "Check the certificate carefully",
      "body": "Before leaving, confirm your name, examination number, year and subjects or grades are correct and that the certificate is signed and sealed as expected."
    },
    {
      "heading": "Report errors immediately",
      "body": "If anything is wrong, raise it at once through the school or WAEC office and ask for the official correction process. Keep photocopies and a clear scan of the certificate."
    }
  ],
  "notes": [
    "Your original certificate is a lifetime document; store it flat, dry and away from direct sunlight."
  ],
  "faqs": [
    {
      "q": "What if my school has closed?",
      "a": "Contact the WAEC office for your state and ask where certificates for that school were transferred."
    },
    {
      "q": "Can I get a replacement if it is lost?",
      "a": "Ask WAEC about its current attestation or confirmation process; confirm requirements on the official WAEC website."
    }
  ],
  "related": []
},
{
  "slug": "neco-certificate-collection",
  "title": "How to Collect Your NECO Certificate",
  "category": "School & JAMB",
  "summary": "How to trace and collect your original NECO certificate and verify the details printed on it.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Examinations Council",
      "url": "https://neco.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Start with your examination centre or school",
      "body": "Ask the school or centre where you wrote the examination whether certificates have been received. Have your examination year and candidate number ready."
    },
    {
      "heading": "Confirm collection requirements",
      "body": "Ask what identification or documents are needed for collection, especially if a parent or guardian will collect on your behalf. Confirm any charge officially; do not pay unofficial collectors."
    },
    {
      "heading": "Inspect the certificate",
      "body": "Check your full name, examination number, year and grades before signing any collection register. Note any error and report it immediately."
    },
    {
      "heading": "Keep safe copies",
      "body": "Make clear photocopies and a scan for applications, and keep the original in a waterproof folder. Use copies for everyday submissions unless an original is expressly requested."
    }
  ],
  "notes": [
    "If your certificate is not ready, ask for the expected channel for updates rather than relying on rumours."
  ],
  "faqs": [
    {
      "q": "What if I wrote as a private candidate?",
      "a": "Confirm the collection point with NECO through its official website or state office."
    },
    {
      "q": "My name is misspelt on the certificate. What next?",
      "a": "Report it to NECO through your school or centre and follow the official correction guidance."
    }
  ],
  "related": []
},
{
  "slug": "nabteb-registration-nigeria",
  "title": "How to Register for NABTEB Examinations",
  "category": "School & JAMB",
  "summary": "A plain guide to registering for NABTEB school or private candidate examinations through an approved centre.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Business and Technical Examinations Board",
      "url": "https://www.nabteb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Choose the right examination and subjects",
      "body": "Decide whether you are entering as a school or private candidate and select subjects that match your technical, business or general education goals."
    },
    {
      "heading": "Register through an approved centre",
      "body": "Use a school or centre recognised for NABTEB registration and confirm the current registration window and requirements on the NABTEB website."
    },
    {
      "heading": "Provide accurate biodata",
      "body": "Ensure your name, date of birth and photograph are correct before submission. Errors here follow you onto your result and certificate."
    },
    {
      "heading": "Keep your registration proof",
      "body": "Collect and save your registration slip or candidate details, then confirm your subjects and centre before the examination timetable is released."
    }
  ],
  "notes": [
    "Confirm all fees and deadlines on the official NABTEB website or through your centre; do not rely on forwarded messages."
  ],
  "faqs": [
    {
      "q": "Is NABTEB accepted for admission?",
      "a": "Many institutions accept NABTEB for relevant programmes, but confirm the requirement for your exact course and institution."
    },
    {
      "q": "Can I register late?",
      "a": "Late registration depends on NABTEB's current policy. Confirm on the official website."
    }
  ],
  "related": []
},
{
  "slug": "check-nabteb-result",
  "title": "How to Check Your NABTEB Result",
  "category": "School & JAMB",
  "summary": "How to view your NABTEB result through official channels and what to do if a subject is missing or wrong.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Business and Technical Examinations Board",
      "url": "https://www.nabteb.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Get your candidate details ready",
      "body": "Have your examination number, year and other details requested by the official result-checking channel. Use the details exactly as registered."
    },
    {
      "heading": "Use the official NABTEB channel",
      "body": "Go to the NABTEB website and follow its current result-checking instructions. Confirm any scratch card or access requirement there rather than buying from unverified sellers."
    },
    {
      "heading": "Save and verify your result",
      "body": "Download or print the result slip and check your name, subjects and grades carefully. Keep a digital copy with your other school documents."
    },
    {
      "heading": "Query problems officially",
      "body": "If a subject is missing or a grade looks wrong, contact your centre or NABTEB through official channels and ask about the review or correction process."
    }
  ],
  "notes": [
    "A printed result slip is not your certificate; ask your centre when certificates will be available."
  ],
  "faqs": [
    {
      "q": "Why is my result not showing?",
      "a": "Check that you entered the correct year and examination number, then confirm release status on the NABTEB website."
    },
    {
      "q": "Can I use the result for JAMB?",
      "a": "Upload it through the JAMB process if your institution accepts it for your course; confirm the requirement first."
    }
  ],
  "related": []
},
{
  "slug": "verify-waec-certificate-authenticity",
  "title": "How to Verify a WAEC Result or Certificate",
  "category": "School & JAMB",
  "summary": "How employers and institutions confirm WAEC results, and how candidates can support a verification request.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "West African Examinations Council, Nigeria",
      "url": "https://www.waec.org.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Prepare the exact examination details",
      "body": "Verification needs accurate candidate name, examination number, year and type of examination. Small errors in these details can cause a failed match."
    },
    {
      "heading": "Use WAEC's official verification route",
      "body": "Institutions and employers should follow the verification service described on the WAEC Nigeria website. Candidates should not pay strangers who claim to verify results privately."
    },
    {
      "heading": "Give consent where required",
      "body": "If an employer or school asks for your consent or documents to verify your result, provide copies through their official channel and keep a record of what you sent."
    },
    {
      "heading": "Resolve mismatches with evidence",
      "body": "If verification fails because of a name or number error, contact WAEC or your school with supporting documents and ask for the correction procedure."
    }
  ],
  "notes": [
    "Never alter a result slip; verification compares it against WAEC's own records."
  ],
  "faqs": [
    {
      "q": "Can I verify my own result?",
      "a": "Follow the candidate-facing options on the WAEC website, or ask the institution requesting verification what they need from you."
    },
    {
      "q": "What if my school made a name error?",
      "a": "Raise it with the school and WAEC early, with your birth record and other evidence."
    }
  ],
  "related": []
},
{
  "slug": "pay-school-fees-safely-nigeria",
  "title": "How to Pay School Fees Safely in Nigeria",
  "category": "School & JAMB",
  "summary": "How to pay tuition and other school charges through official channels and keep proof that protects you if records go wrong.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Ministry of Education",
      "url": "https://education.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm the official amount and channel",
      "body": "Get the current fee schedule and payment instructions from your institution's portal or bursary. Confirm amounts there; do not rely on screenshots circulating on social media."
    },
    {
      "heading": "Pay only through approved channels",
      "body": "Use the payment portal, bank or platform your institution names. Check that the account name or payment page belongs to the institution before sending money."
    },
    {
      "heading": "Use your correct student details",
      "body": "Enter your matriculation or registration number, name, department and session exactly as required so the payment posts to the right record."
    },
    {
      "heading": "Save and verify your receipt",
      "body": "Download the electronic receipt, keep bank evidence, and later confirm on the student portal that the payment reflects. Report any mismatch to the bursary with your evidence."
    }
  ],
  "notes": [
    "Avoid paying fees into a personal account, even if the person claims to work in the school."
  ],
  "faqs": [
    {
      "q": "What if I paid but the portal shows unpaid?",
      "a": "Take your receipt and bank evidence to the bursary or ICT unit and ask them to trace the transaction."
    },
    {
      "q": "Can I pay in instalments?",
      "a": "Only if your institution allows it. Confirm the instalment policy on the official portal or from the bursary."
    }
  ],
  "related": []
},
{
  "slug": "request-academic-transcript-nigeria",
  "title": "How to Request Your Academic Transcript",
  "category": "School & JAMB",
  "summary": "How to apply for your transcript from a Nigerian institution and have it sent to another school, employer or evaluation body.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Ministry of Education",
      "url": "https://education.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm the receiving body's requirements",
      "body": "Ask the school or organisation receiving the transcript whether it must come directly from your institution, and note the exact address or upload portal they specify."
    },
    {
      "heading": "Apply through your institution",
      "body": "Use your institution's transcript application portal or records office. Provide your matriculation number, programme, years of study and graduation details accurately."
    },
    {
      "heading": "Pay only official charges",
      "body": "Confirm the current transcript and courier charges on the institution's official channel and keep your payment receipt. Do not pay personal accounts."
    },
    {
      "heading": "Track delivery and keep copies",
      "body": "Ask for the dispatch reference or confirmation, follow up with the receiving body, and keep copies of your application and receipt until they confirm receipt."
    }
  ],
  "notes": [
    "Start early; transcript processing and delivery can take longer than admission deadlines allow."
  ],
  "faqs": [
    {
      "q": "Can I collect my transcript by hand?",
      "a": "Many receiving bodies require it sent directly. Confirm both institutions' rules before choosing hand delivery."
    },
    {
      "q": "What if I still owe school fees?",
      "a": "Your institution may withhold the transcript until records are cleared. Confirm your clearance status with the bursary."
    }
  ],
  "related": []
},
{
  "slug": "nelfund-student-loan-application",
  "title": "How to Apply for the NELFUND Student Loan",
  "category": "School & JAMB",
  "summary": "How eligible students in Nigerian tertiary institutions apply for the federal student loan through the official NELFUND portal.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigerian Education Loan Fund",
      "url": "https://nelf.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm your institution is covered",
      "body": "Check on the NELFUND website that your institution and programme are eligible for the current application cycle before you begin."
    },
    {
      "heading": "Prepare your identity and school details",
      "body": "Have your NIN, admission or matriculation details, and bank information ready. Your names should match across your school, NIN and bank records."
    },
    {
      "heading": "Apply on the official portal",
      "body": "Create your account and complete the application on the NELFUND portal, reviewing every field before submission. Confirm current requirements and deadlines on the portal."
    },
    {
      "heading": "Monitor approval and disbursement",
      "body": "Track your application status on the portal and through your institution. Read the loan terms carefully so you understand repayment obligations before accepting."
    }
  ],
  "notes": [
    "A student loan is debt, not a grant. Read the terms and discuss them with a trusted adviser."
  ],
  "faqs": [
    {
      "q": "Does NELFUND pay me or my school?",
      "a": "Confirm the current disbursement method on the NELFUND portal, as arrangements are explained there for each cycle."
    },
    {
      "q": "What if my details do not match?",
      "a": "Correct mismatches with your school, NIMC or bank first, then follow NELFUND's guidance for updating your application."
    }
  ],
  "related": []
},
{
  "slug": "nysc-exemption-certificate",
  "title": "How to Get an NYSC Exemption Certificate",
  "category": "School & JAMB",
  "summary": "Who qualifies for NYSC exemption, how to apply, and how to collect and verify the certificate.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Youth Service Corps",
      "url": "https://www.nysc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm you qualify",
      "body": "Exemption generally applies to categories defined by NYSC, such as graduates above the service age or certain professional and military categories. Confirm current eligibility on the NYSC website."
    },
    {
      "heading": "Apply through your institution or NYSC",
      "body": "Follow the application route NYSC directs for your category, usually beginning with your institution's mobilisation process. Provide accurate graduation and identity details."
    },
    {
      "heading": "Submit supporting documents",
      "body": "Provide the documents requested to prove your category, such as evidence of age or professional status, exactly as specified on official guidance."
    },
    {
      "heading": "Collect and verify the certificate",
      "body": "Collect through the channel NYSC announces, check your name and details on the certificate, and keep scanned copies for employment and further study."
    }
  ],
  "notes": [
    "Exemption is different from exclusion or a certificate of national service; employers may ask which one you hold."
  ],
  "faqs": [
    {
      "q": "Can I choose service instead of exemption?",
      "a": "Ask NYSC about the rules for your category before mobilisation deadlines pass."
    },
    {
      "q": "What if my name is wrong on the certificate?",
      "a": "Report it through NYSC official channels with supporting documents and ask for the correction process."
    }
  ],
  "related": []
},
{
  "slug": "nysc-camp-registration-clearance",
  "title": "How to Clear NYSC Camp Registration",
  "category": "School & JAMB",
  "summary": "Documents and checks to expect during NYSC orientation camp registration, and how to avoid clearance problems.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Youth Service Corps",
      "url": "https://www.nysc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Print and arrange your documents",
      "body": "Bring your call-up letter, statement of result or certificate, school identity card and other documents listed in your call-up instructions. Keep originals and photocopies separate."
    },
    {
      "heading": "Confirm your details match",
      "body": "Your name, date of birth and institution details should agree across your documents and NYSC record. Resolve serious mismatches with your institution before camp if possible."
    },
    {
      "heading": "Complete camp registration queues",
      "body": "Follow officials' directions for verification, kit collection and platoon allocation. Keep your documents with you and do not hand originals to unofficial helpers."
    },
    {
      "heading": "Keep your camp identity safe",
      "body": "Guard your NYSC identity card and state code details. Report any loss or error in your recorded details to camp officials immediately."
    }
  ],
  "notes": [
    "Confirm the current document list in your call-up letter and on the NYSC website; requirements can change by batch."
  ],
  "faqs": [
    {
      "q": "What if I forget a document?",
      "a": "Speak to camp officials promptly and follow their instruction; do not buy forged replacements."
    },
    {
      "q": "Can someone register for me?",
      "a": "No. Camp registration involves identity checks you must complete in person."
    }
  ],
  "related": []
},
{
  "slug": "nysc-monthly-clearance-biometrics",
  "title": "How NYSC Monthly Clearance Works",
  "category": "School & JAMB",
  "summary": "How corps members complete monthly clearance and biometric verification so allowances and service records stay correct.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Youth Service Corps",
      "url": "https://www.nysc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Know your clearance schedule",
      "body": "Confirm the clearance period and venue from your Local Government Inspector or NYSC state secretariat each month. Do not rely on dates from previous batches."
    },
    {
      "heading": "Get your PPA clearance ready",
      "body": "Obtain the required clearance from your Place of Primary Assignment as directed, ensuring your name and state code are written correctly."
    },
    {
      "heading": "Complete biometric verification in person",
      "body": "Attend the designated clearance point with your NYSC identity card and complete the biometric check yourself. Never send someone else in your place."
    },
    {
      "heading": "Confirm your record afterwards",
      "body": "Keep any clearance slip or confirmation and check that your status is correctly recorded. Report errors to your inspector immediately, before payment processing."
    }
  ],
  "notes": [
    "Missing clearance can affect your allowance and final passing-out; if you are ill or travelling, inform your inspector through official channels."
  ],
  "faqs": [
    {
      "q": "What if the biometric device rejects my fingerprint?",
      "a": "Ask officials to try the approved alternative verification process and record the issue officially."
    },
    {
      "q": "Can I clear in another state?",
      "a": "Only with official approval. Confirm the procedure with your state secretariat first."
    }
  ],
  "related": []
},
{
  "slug": "nysc-cds-attendance",
  "title": "How to Handle NYSC CDS Attendance",
  "category": "School & JAMB",
  "summary": "What Community Development Service requires of corps members and how to keep your attendance record clean.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Youth Service Corps",
      "url": "https://www.nysc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Join your assigned CDS group",
      "body": "Report to the CDS group or schedule assigned by your Local Government Inspector and confirm the meeting day, venue and group executives."
    },
    {
      "heading": "Attend and sign in properly",
      "body": "Arrive on time, participate in group activities or projects, and ensure your attendance is recorded correctly each week. Check your name and state code on the register."
    },
    {
      "heading": "Document approved absences",
      "body": "If you cannot attend because of illness, official duty or an emergency, inform your inspector or group leader through the approved channel and keep evidence."
    },
    {
      "heading": "Keep your CDS record for passing-out",
      "body": "Retain any CDS card, clearance or project evidence given to you. Resolve missing attendance entries long before final clearance begins."
    }
  ],
  "notes": [
    "CDS is a core part of national service, not an optional social meeting."
  ],
  "faqs": [
    {
      "q": "Can I change my CDS group?",
      "a": "Ask your inspector; changes usually need approval and a valid reason."
    },
    {
      "q": "What if my attendance was not recorded?",
      "a": "Raise it with your group executives and inspector promptly, with any evidence of attendance."
    }
  ],
  "related": []
},
{
  "slug": "nysc-saed-programme",
  "title": "How to Join the NYSC SAED Programme",
  "category": "School & JAMB",
  "summary": "How corps members enrol in Skills Acquisition and Entrepreneurship Development training during and after orientation camp.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Youth Service Corps",
      "url": "https://www.nysc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Choose a skill with a market",
      "body": "During camp SAED sensitisation, compare the skills offered with demand where you will serve and live afterwards. Pick training you can realistically practise and fund."
    },
    {
      "heading": "Register through the official SAED channel",
      "body": "Enrol with the accredited trainer or SAED unit as directed in camp and confirm the training schedule, venue and any materials you must provide."
    },
    {
      "heading": "Attend consistently and practise",
      "body": "Complete the in-camp and post-camp training sessions, keep attendance records, and practise the skill while serving so you finish with usable competence."
    },
    {
      "heading": "Plan your next step",
      "body": "Ask about certification, starter support, cooperative or loan information through official NYSC and partner channels, and verify any offer before paying money."
    }
  ],
  "notes": [
    "Be cautious of anyone charging unofficial fees for SAED placement or promising grants; confirm offers with the NYSC SAED unit."
  ],
  "faqs": [
    {
      "q": "Is SAED compulsory?",
      "a": "Participation expectations are explained in camp. Confirm the current requirement with NYSC officials."
    },
    {
      "q": "Can I learn more than one skill?",
      "a": "Ask the SAED unit whether schedules allow it without clashing with CDS and PPA duties."
    }
  ],
  "related": []
},
{
  "slug": "correct-nin-details-nimc",
  "title": "How to Correct Wrong Details on Your NIN",
  "category": "Government & NIN",
  "summary": "How to fix errors in your name, date of birth or other NIMC records so your NIN matches your other documents.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Identity Management Commission",
      "url": "https://nimc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Identify the mismatch",
      "body": "Compare your NIN slip or NIMC record with your birth certificate and other official documents. Note exactly which field is wrong and what it should be."
    },
    {
      "heading": "Confirm the correction route",
      "body": "Check the NIMC website for the current correction process, required supporting documents and any official charge. Some changes may require visiting a NIMC enrolment centre."
    },
    {
      "heading": "Submit evidence and biometrics if required",
      "body": "Provide the documents NIMC requests, such as a birth certificate or court affidavit where applicable, and complete any identity verification asked of you."
    },
    {
      "heading": "Verify the updated record",
      "body": "After processing, confirm the corrected details reflect when your NIN is verified, and update banks, school or employers that hold the old details."
    }
  ],
  "notes": [
    "Correct your NIN before it blocks bank, passport, SIM or school transactions."
  ],
  "faqs": [
    {
      "q": "Can I correct my date of birth?",
      "a": "Date-of-birth changes are tightly controlled. Confirm eligibility and evidence required on the NIMC website."
    },
    {
      "q": "Will my NIN number change?",
      "a": "Corrections normally update the record attached to your NIN; confirm with NIMC if you are told otherwise."
    }
  ],
  "related": []
},
{
  "slug": "use-nimc-mobile-id-app",
  "title": "How to Use the NIMC Mobile ID App",
  "category": "Government & NIN",
  "summary": "How to access your digital identity through NIMC's official mobile app and keep your account secure.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Identity Management Commission",
      "url": "https://nimc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Download only the official app",
      "body": "Get the NIMC app through the link or name published on the NIMC website. Avoid look-alike apps that ask for your NIN and passwords."
    },
    {
      "heading": "Verify your identity to sign in",
      "body": "Follow the app's sign-in and verification steps using your own NIN details. Confirm current access requirements on the NIMC website if sign-in fails."
    },
    {
      "heading": "Check your displayed details",
      "body": "Review your name, photograph and other identity details shown in the app. If anything is wrong, use NIMC's correction process rather than editing documents yourself."
    },
    {
      "heading": "Protect your account",
      "body": "Use a strong phone lock, never share one-time codes, and sign out or secure the app if you change or lose your phone."
    }
  ],
  "notes": [
    "Your digital ID does not replace correcting errors in the underlying NIMC record."
  ],
  "faqs": [
    {
      "q": "What if the app cannot verify me?",
      "a": "Confirm your details match NIMC records and follow the support guidance on the NIMC website or visit an enrolment centre."
    },
    {
      "q": "Is the app accepted everywhere?",
      "a": "Acceptance varies by organisation. Carry other identification when an institution asks for it."
    }
  ],
  "related": []
},
{
  "slug": "link-bvn-and-nin",
  "title": "How to Link Your BVN and NIN Records",
  "category": "Government & NIN",
  "summary": "How to make sure your Bank Verification Number and National Identification Number records match and are linked through your bank.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Central Bank of Nigeria",
      "url": "https://www.cbn.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Check for name and date mismatches",
      "body": "Compare the name, date of birth and phone number on your bank and NIMC records. Mismatches are the commonest reason linking fails."
    },
    {
      "heading": "Ask your bank for its linking channel",
      "body": "Use your bank's official app, internet banking, branch or other channel the bank publishes for NIN updates. Confirm the channel on the bank's official website."
    },
    {
      "heading": "Submit your NIN and consent",
      "body": "Provide your NIN through that official channel only and complete any verification the bank requests. Never send your BVN, NIN or codes to strangers on social media."
    },
    {
      "heading": "Confirm the update",
      "body": "Ask the bank to confirm your NIN is recorded and test that your accounts operate normally. If it fails, ask which record must be corrected, bank or NIMC, and fix that first."
    }
  ],
  "notes": [
    "Your bank will never need your PIN, password or one-time code to link your NIN."
  ],
  "faqs": [
    {
      "q": "What if I have accounts in several banks?",
      "a": "Confirm with each bank whether your NIN is recorded, especially if your details differ between banks."
    },
    {
      "q": "Can I link BVN and NIN myself online?",
      "a": "Only through channels your bank or NIMC officially publish. Confirm the current method before entering your details anywhere."
    }
  ],
  "related": []
},
{
  "slug": "book-passport-biometrics-appointment",
  "title": "How to Book a Nigerian Passport Biometrics Appointment",
  "category": "Government & NIN",
  "summary": "How to choose a passport office and appointment after applying online, and what to bring on the day.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigeria Immigration Service Passport Portal",
      "url": "https://passport.immigration.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Complete the online application first",
      "body": "Apply and pay through the official Nigeria Immigration Service passport portal, confirming current requirements and charges there before payment."
    },
    {
      "heading": "Choose office and appointment",
      "body": "Select your preferred passport office and an available appointment slot as the portal directs. Choose a date you can realistically attend with all documents ready."
    },
    {
      "heading": "Print and arrange your documents",
      "body": "Print the application and appointment slips and gather the supporting documents listed for your application type, with originals and copies."
    },
    {
      "heading": "Attend and capture biometrics",
      "body": "Arrive early with your documents, complete document verification and biometric capture, and keep every slip given to you for collection follow-up."
    }
  ],
  "notes": [
    "Book only through the official passport portal; agents cannot legitimately sell appointment slots."
  ],
  "faqs": [
    {
      "q": "Can I reschedule my appointment?",
      "a": "Use the rescheduling option or guidance currently shown on the passport portal."
    },
    {
      "q": "What if I miss my appointment?",
      "a": "Follow the portal or passport office guidance for rebooking and confirm whether your application remains valid."
    }
  ],
  "related": []
},
{
  "slug": "collect-nigerian-passport",
  "title": "How to Collect Your Nigerian Passport",
  "category": "Government & NIN",
  "summary": "How to know when your passport is ready, collect it in person and check the details before leaving the office.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigeria Immigration Service",
      "url": "https://immigration.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm readiness officially",
      "body": "Track your application through the official passport portal or the collection notice from your passport office. Do not rely on unofficial messages asking for money."
    },
    {
      "heading": "Go with your collection documents",
      "body": "Take the slips issued at biometrics and a valid means of identification. Confirm with the office if anything else is required for your application type."
    },
    {
      "heading": "Collect and inspect the passport",
      "body": "Check your name spelling, date of birth, photograph and passport number against your documents before signing for collection."
    },
    {
      "heading": "Report errors immediately",
      "body": "If any detail is wrong, raise it at the passport office at once and ask for the official correction process. Keep a scan of the data page in a safe place."
    }
  ],
  "notes": [
    "Collection is normally in person because your identity must be verified."
  ],
  "faqs": [
    {
      "q": "Can someone collect my passport for me?",
      "a": "Ask the passport office; do not assume a third party will be allowed."
    },
    {
      "q": "How long will collection take?",
      "a": "Timelines vary by office and application. Confirm current guidance on the Immigration website or at your office."
    }
  ],
  "related": []
},
{
  "slug": "collect-pvc-inec",
  "title": "How to Collect Your Permanent Voter Card",
  "category": "Government & NIN",
  "summary": "How to find your PVC collection point, collect your card from INEC and check the details on it.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Independent National Electoral Commission",
      "url": "https://www.inec.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm collection has started in your area",
      "body": "Follow INEC announcements for PVC collection in your state and local government area, and confirm the collection centre through official INEC channels."
    },
    {
      "heading": "Go with your registration slip or ID",
      "body": "Take the slip issued at registration or another identification INEC asks for. Go to the centre for the ward or polling unit where you registered."
    },
    {
      "heading": "Verify your card before leaving",
      "body": "Check your name, photograph, polling unit and other details on the PVC. Report errors to INEC officials at the centre immediately."
    },
    {
      "heading": "Keep your PVC safe",
      "body": "Store the card securely and do not sell, lend or hand it to anyone collecting cards on behalf of politicians or groups."
    }
  ],
  "notes": [
    "Collection arrangements and dates are announced by INEC; confirm them on the INEC website rather than social media."
  ],
  "faqs": [
    {
      "q": "What if my PVC is not at the centre?",
      "a": "Ask officials to check the register and advise where unclaimed or transferred cards are held."
    },
    {
      "q": "Can I collect for a family member?",
      "a": "INEC generally requires personal collection. Confirm the current rule at your collection centre."
    }
  ],
  "related": []
},
{
  "slug": "check-polling-unit-inec",
  "title": "How to Check Your Polling Unit with INEC",
  "category": "Government & NIN",
  "summary": "How to confirm where you are registered to vote so election day does not catch you at the wrong polling unit.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Independent National Electoral Commission",
      "url": "https://www.inec.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Have your voter details ready",
      "body": "Keep your PVC or voter registration details handy, including the name and date of birth used at registration."
    },
    {
      "heading": "Use INEC's official voter services",
      "body": "Go to the INEC website and follow its current voter verification or polling-unit locator service. Confirm the service address from the INEC site itself."
    },
    {
      "heading": "Read your polling unit details carefully",
      "body": "Note the state, local government area, ward and polling unit name or code shown, and compare them with your PVC."
    },
    {
      "heading": "Resolve errors before election period",
      "body": "If your details are missing or wrong, visit the INEC local government office for guidance on correction or transfer within the allowed window."
    }
  ],
  "notes": [
    "Check early; transfers and corrections are only possible within periods INEC announces."
  ],
  "faqs": [
    {
      "q": "My polling unit changed. Why?",
      "a": "INEC sometimes creates or relocates polling units. Rely on the current INEC record and your PVC details."
    },
    {
      "q": "Can I vote where I now live without transferring?",
      "a": "You vote where you are registered. Ask INEC about transfer during the continuous voter registration period."
    }
  ],
  "related": []
},
{
  "slug": "prepare-driver-licence-driving-test",
  "title": "How to Prepare for the Driver Licence Driving Test",
  "category": "Government & NIN",
  "summary": "What the FRSC and state licensing driving test assesses and how first-time applicants should prepare legitimately.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Road Safety Corps",
      "url": "https://frsc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Train with an accredited driving school",
      "body": "Enrol in a driving school recognised for licence applicants and complete the required training for your licence class. Confirm current requirements through FRSC or your state licensing authority."
    },
    {
      "heading": "Learn the Highway Code",
      "body": "Study road signs, markings, right-of-way rules and safe driving practices. The test assesses knowledge as well as vehicle control."
    },
    {
      "heading": "Practise the test manoeuvres",
      "body": "Practise starting, stopping, turning, reversing, parking and observing mirrors and signals under an instructor until you can do them calmly and safely."
    },
    {
      "heading": "Attend the official test",
      "body": "Go through the Vehicle Inspection Office or licensing process as directed, with the documents requested. If you do not pass, ask what to improve and when you may retake."
    }
  ],
  "notes": [
    "Never pay for a licence without training and testing; an untested licence puts you and others at risk."
  ],
  "faqs": [
    {
      "q": "What vehicle will I test with?",
      "a": "Confirm with the testing authority whether a vehicle is provided or you must bring one in good condition."
    },
    {
      "q": "Can I drive while waiting for my licence?",
      "a": "Only drive as the law and your learner status permit. Confirm the rules with FRSC or the licensing authority."
    }
  ],
  "related": []
},
{
  "slug": "register-vehicle-first-time-nigeria",
  "title": "How to Register a Vehicle for the First Time in Nigeria",
  "category": "Government & NIN",
  "summary": "The main steps for first-time vehicle registration, number plates and the documents motorists should keep.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Road Safety Corps",
      "url": "https://frsc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm ownership documents",
      "body": "Gather proof of ownership, purchase or import documents and your identification. For imported vehicles, ensure customs clearance documents are complete."
    },
    {
      "heading": "Apply through the state licensing authority",
      "body": "Vehicle registration is handled through state motor vehicle administration offices working with FRSC systems. Confirm the current process and charges with your state authority."
    },
    {
      "heading": "Complete inspection and plate issuance",
      "body": "Present the vehicle for any required inspection, complete registration forms accurately, and obtain your number plates and registration documents through official channels."
    },
    {
      "heading": "Keep documents and renew on time",
      "body": "Keep registration, insurance and roadworthiness documents valid and accessible. Note renewal dates and confirm current requirements before they expire."
    }
  ],
  "notes": [
    "Verify a used vehicle's documents and plate history before paying for it."
  ],
  "faqs": [
    {
      "q": "Can I register in a different state from where I live?",
      "a": "Ask the licensing authority about residency and address requirements before applying."
    },
    {
      "q": "What if the vehicle was imported?",
      "a": "Customs documents must be in order first. Confirm the checklist with the licensing authority and Nigeria Customs Service."
    }
  ],
  "related": []
},
{
  "slug": "land-certificate-of-occupancy-basics",
  "title": "Land Certificate of Occupancy Basics in Nigeria",
  "category": "Government & NIN",
  "summary": "What a Certificate of Occupancy is, why it matters, and the basic route to applying through your state government.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Ministry of Housing and Urban Development",
      "url": "https://housing.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Understand what a C of O proves",
      "body": "A Certificate of Occupancy evidences a statutory right of occupancy granted by the state governor. It strengthens title but does not remove the need to verify the land's history."
    },
    {
      "heading": "Verify the land before applying",
      "body": "Conduct a search at the state land registry, confirm the survey plan, and check for government acquisition, disputes or existing titles before committing money."
    },
    {
      "heading": "Apply through the state lands authority",
      "body": "Submit the application, survey and supporting documents your state requires, and confirm current fees and process at the state ministry or land bureau."
    },
    {
      "heading": "Collect, register and safeguard it",
      "body": "After approval and required payments, collect the certificate, ensure subsequent transactions are properly consented to and registered, and keep certified copies safely."
    }
  ],
  "notes": [
    "Land matters are state-specific and high-value; use a qualified lawyer and licensed surveyor."
  ],
  "faqs": [
    {
      "q": "Is a C of O the only valid title?",
      "a": "Other registered titles and deeds exist. A lawyer can advise on the strength of the title offered to you."
    },
    {
      "q": "Can family land have a C of O?",
      "a": "Yes, if the title process is properly completed with the right consents. Verify ownership within the family first."
    }
  ],
  "related": []
},
{
  "slug": "swear-affidavit-court-nigeria",
  "title": "How to Swear an Affidavit in a Nigerian Court",
  "category": "Government & NIN",
  "summary": "When an affidavit is used, how to prepare one truthfully and where to swear it before an authorised officer.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Judicial Council",
      "url": "https://www.njc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Be clear what fact you are declaring",
      "body": "An affidavit is a sworn statement of facts within your knowledge, such as loss of a document or confirmation of identity details. Never swear to facts you know are false."
    },
    {
      "heading": "Draft it accurately",
      "body": "Prepare the statement with your correct name, address and the facts in clear paragraphs, attaching supporting documents where relevant. A lawyer can help for sensitive matters."
    },
    {
      "heading": "Swear before an authorised officer",
      "body": "Take the unsigned affidavit and identification to a court registry or other authorised commissioner for oaths as directed in your state, and sign in their presence."
    },
    {
      "heading": "Keep copies and use it as directed",
      "body": "Collect the stamped affidavit, make copies, and submit it to the organisation that requested it. Keep the original safely."
    }
  ],
  "notes": [
    "Swearing a false affidavit can have legal consequences."
  ],
  "faqs": [
    {
      "q": "Can an affidavit replace a lost certificate?",
      "a": "It supports your explanation but does not replace the certificate. The issuing body decides what else is required."
    },
    {
      "q": "Where exactly do I swear it?",
      "a": "Confirm the authorised locations and current charges with your state judiciary or court registry."
    }
  ],
  "related": []
},
{
  "slug": "npc-birth-attestation",
  "title": "How to Get an NPC Birth Attestation",
  "category": "Government & NIN",
  "summary": "How adults without a birth certificate obtain an attestation of birth from the National Population Commission.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Population Commission",
      "url": "https://nationalpopulation.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm attestation is what you need",
      "body": "Birth attestation is generally for people whose birth was not registered at the time or who need NPC confirmation of birth details for official purposes."
    },
    {
      "heading": "Visit an NPC office with evidence",
      "body": "Go to the NPC office serving your area with identification and any supporting records of your birth or age. Confirm current requirements on the NPC website first."
    },
    {
      "heading": "Complete the declaration process",
      "body": "Provide accurate details of your name, date and place of birth and parents as requested, and complete any declaration the Commission requires."
    },
    {
      "heading": "Check and safeguard the document",
      "body": "Verify every detail on the attestation before leaving, then keep the original safe and use copies for applications."
    }
  ],
  "notes": [
    "Your attestation details should match your NIN, school and passport records to avoid future mismatches."
  ],
  "faqs": [
    {
      "q": "Is attestation the same as a birth certificate?",
      "a": "They serve related purposes but are issued in different circumstances. Ask NPC which document fits your case."
    },
    {
      "q": "Can I apply online?",
      "a": "Confirm current online options on the NPC website; some steps may require an office visit."
    }
  ],
  "related": []
},
{
  "slug": "registry-marriage-notice-nigeria",
  "title": "How to Give Notice for a Registry Marriage",
  "category": "Government & NIN",
  "summary": "The basic steps for statutory marriage at a federal marriage registry, from notice to the ceremony.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Ministry of Interior",
      "url": "https://interior.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm the registry and requirements",
      "body": "Statutory marriages are conducted through federal marriage registries under the Ministry of Interior. Confirm the registry serving your area and its current document requirements."
    },
    {
      "heading": "File notice of marriage",
      "body": "Both parties provide identification and required details and file the notice as directed. Confirm current fees and waiting period with the registry."
    },
    {
      "heading": "Complete declarations and counselling steps",
      "body": "Attend any interview, declaration or counselling the registry requires and resolve issues such as previous marriages honestly and lawfully."
    },
    {
      "heading": "Attend the ceremony and collect certificate",
      "body": "Appear with your witnesses on the appointed date, complete the ceremony, and check names and details on the marriage certificate before leaving."
    }
  ],
  "notes": [
    "A registry marriage is a legal marriage; understand its implications and seek legal advice if either party was previously married."
  ],
  "faqs": [
    {
      "q": "Can we marry immediately after notice?",
      "a": "A waiting period normally applies. Confirm the current period and any special licence process with the registry."
    },
    {
      "q": "Is a church or mosque wedding enough legally?",
      "a": "Recognition depends on the type of marriage and registration. Confirm your position with the registry or a lawyer."
    }
  ],
  "related": []
},
{
  "slug": "police-report-lost-item-nigeria",
  "title": "How to Make a Police Report for a Lost Item",
  "category": "Government & NIN",
  "summary": "How to report a lost phone, document or other item at a Nigerian police station and obtain an extract for official use.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigeria Police Force",
      "url": "https://www.npf.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Go to the nearest police station promptly",
      "body": "Report the loss as soon as possible, ideally where it occurred or where you live. For stolen items or emergencies, tell officers clearly that a crime may be involved."
    },
    {
      "heading": "Give a clear, truthful account",
      "body": "Provide your identification, describe the item, when and where it was last seen, and any serial or document numbers you have."
    },
    {
      "heading": "Ask for the report extract",
      "body": "Request the police extract or report copy that banks, schools or agencies may ask for, and confirm any official process for obtaining it."
    },
    {
      "heading": "Use it to protect yourself",
      "body": "Give copies to your bank, network provider, school or issuing agency as needed to block misuse and support replacement applications."
    }
  ],
  "notes": [
    "A police report does not by itself replace a lost document; the issuing agency sets replacement requirements."
  ],
  "faqs": [
    {
      "q": "Should I pay for a police report?",
      "a": "Ask what official charges, if any, apply and request a receipt. Report extortion through police complaint channels."
    },
    {
      "q": "What if my phone was stolen, not lost?",
      "a": "Report it as theft with any suspect or tracking information you have, and also notify your network provider and bank."
    }
  ],
  "related": []
},
{
  "slug": "verify-vehicle-number-plate-frsc",
  "title": "How to Verify a Vehicle Number Plate with FRSC",
  "category": "Government & NIN",
  "summary": "How to check that a Nigerian number plate is genuine and matches the vehicle before buying or travelling.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Road Safety Corps",
      "url": "https://frsc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Note the plate and vehicle details",
      "body": "Write down the plate number exactly and compare the vehicle make, model and colour with any documents the owner presents."
    },
    {
      "heading": "Use FRSC's official verification channel",
      "body": "Follow the number-plate verification service described on the FRSC website. Confirm the current channel there rather than using random websites."
    },
    {
      "heading": "Compare the result with documents",
      "body": "The verification result should be consistent with the registration documents. Investigate any mismatch in owner, vehicle or plate status before proceeding."
    },
    {
      "heading": "Report suspected fake plates",
      "body": "If a plate appears fake or cloned, do not buy the vehicle. Report to FRSC or the police and keep evidence of the offer."
    }
  ],
  "notes": [
    "Verification is a check, not a full title search; also verify ownership documents with the licensing authority."
  ],
  "faqs": [
    {
      "q": "What if the plate returns no record?",
      "a": "Treat it as a red flag and confirm with FRSC or the state licensing authority before paying anything."
    },
    {
      "q": "Can I verify someone else's plate?",
      "a": "Use only the public verification FRSC provides and respect privacy; do not buy personal data from unofficial sources."
    }
  ],
  "related": []
},
{
  "slug": "verify-customs-duty-imported-vehicle",
  "title": "How to Verify Customs Duty on an Imported Vehicle",
  "category": "Government & NIN",
  "summary": "How buyers check that customs duty was properly paid on an imported vehicle before purchase.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigeria Customs Service",
      "url": "https://customs.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Ask for the customs documents",
      "body": "Request the customs clearance documents for the vehicle and check that the chassis or VIN on them matches the vehicle itself."
    },
    {
      "heading": "Use the Customs VIN verification channel",
      "body": "Follow the vehicle duty verification service published on the Nigeria Customs Service website and enter the VIN exactly as shown."
    },
    {
      "heading": "Compare duty status with the papers",
      "body": "Confirm the verification result agrees with the documents presented. Any mismatch should be resolved with Customs before you pay for the vehicle."
    },
    {
      "heading": "Keep the evidence after purchase",
      "body": "Retain copies of customs and registration documents with your ownership papers for future registration, resale or road checks."
    }
  ],
  "notes": [
    "A cheap imported vehicle with unpaid duty can become expensive or be seized; verify before payment."
  ],
  "faqs": [
    {
      "q": "What if duty was underpaid?",
      "a": "Ask Customs about regularisation and the amount payable through official channels before buying."
    },
    {
      "q": "Does verification replace registration checks?",
      "a": "No. Also verify registration and ownership with the state licensing authority and FRSC channels."
    }
  ],
  "related": []
},
{
  "slug": "ecowas-travel-certificate-nigeria",
  "title": "How to Get an ECOWAS Travel Certificate",
  "category": "Government & NIN",
  "summary": "What the ECOWAS travel certificate is for and how Nigerians apply through the Immigration Service.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigeria Immigration Service",
      "url": "https://immigration.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm it suits your trip",
      "body": "The ECOWAS travel certificate supports travel within ECOWAS member states. Confirm current acceptance and entry requirements for your destination before relying on it."
    },
    {
      "heading": "Apply through Immigration",
      "body": "Follow the application process published by the Nigeria Immigration Service, providing identification and supporting documents as directed."
    },
    {
      "heading": "Complete verification and capture",
      "body": "Attend any interview or biometric capture required and keep the slips or references issued to you."
    },
    {
      "heading": "Collect and check the document",
      "body": "Verify your name, photograph and document number on collection, and keep a copy separately from the original while travelling."
    }
  ],
  "notes": [
    "Border rules can change; confirm destination requirements with Immigration and the destination country before travel."
  ],
  "faqs": [
    {
      "q": "Can I use it outside ECOWAS?",
      "a": "It is intended for ECOWAS travel. For other countries you generally need an international passport and any required visa."
    },
    {
      "q": "Which is better, passport or travel certificate?",
      "a": "A passport is more widely accepted. Ask Immigration which document fits your travel plans."
    }
  ],
  "related": []
},
{
  "slug": "file-annual-tax-return-nigeria",
  "title": "How to File Your Annual Tax Return",
  "category": "Government & NIN",
  "summary": "How individuals and businesses in Nigeria file annual tax returns through the relevant tax authority.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Inland Revenue Service",
      "url": "https://www.firs.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Know which authority taxes you",
      "body": "Employees and many individuals deal with their state internal revenue service, while companies and federal taxes involve the Federal Inland Revenue Service. Confirm where you must file."
    },
    {
      "heading": "Gather income records",
      "body": "Collect payslips, bank and business records, withholding tax credits and evidence of allowable expenses for the year. Accurate records make filing easier."
    },
    {
      "heading": "File through the official portal or office",
      "body": "Use the tax authority's official e-filing portal or office, complete the return truthfully, and confirm current deadlines and forms there."
    },
    {
      "heading": "Pay assessed tax and keep evidence",
      "body": "Pay through official channels only, keep receipts and filed-return acknowledgements, and respond promptly if the authority raises queries."
    }
  ],
  "notes": [
    "Filing a return and paying tax are related but separate duties; do both within the authority's deadlines."
  ],
  "faqs": [
    {
      "q": "My employer deducts PAYE. Must I still file?",
      "a": "In many cases yes. Confirm the annual filing requirement with your state revenue service."
    },
    {
      "q": "What if I earned no income?",
      "a": "Ask the tax authority whether a nil return is required to keep your record current."
    }
  ],
  "related": []
},
{
  "slug": "open-pension-rsa-nigeria",
  "title": "How to Open a Pension Retirement Savings Account",
  "category": "Government & NIN",
  "summary": "How employees open a Retirement Savings Account with a Pension Fund Administrator under Nigeria's contributory pension scheme.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Pension Commission",
      "url": "https://www.pencom.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Choose a licensed PFA",
      "body": "Select a Pension Fund Administrator licensed by the National Pension Commission. Compare service quality and access, not promises of unrealistic returns."
    },
    {
      "heading": "Register with accurate details",
      "body": "Complete the PFA's registration with your NIN and employment details, ensuring your name and date of birth match your official records."
    },
    {
      "heading": "Give your RSA details to your employer",
      "body": "Provide your RSA PIN to your employer so pension contributions are remitted to your account as required by law."
    },
    {
      "heading": "Monitor your contributions",
      "body": "Check statements from your PFA regularly and query missing or late remittances with your employer and PFA promptly. Keep your beneficiary details updated."
    }
  ],
  "notes": [
    "Your RSA is yours even when you change jobs; give the same PIN to a new employer."
  ],
  "faqs": [
    {
      "q": "Can I open an RSA if I am self-employed?",
      "a": "Ask a licensed PFA about the micro pension plan and its current requirements."
    },
    {
      "q": "Can I change my PFA?",
      "a": "Transfers are allowed under PenCom rules. Confirm the current transfer window and process with PenCom or your PFA."
    }
  ],
  "related": []
},
{
  "slug": "enrol-nhia-health-insurance",
  "title": "How to Enrol in NHIA Health Insurance",
  "category": "Government & NIN",
  "summary": "How Nigerians enrol in health insurance through the National Health Insurance Authority and accredited providers.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "National Health Insurance Authority",
      "url": "https://www.nhia.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Find your enrolment route",
      "body": "Enrolment may come through your employer, a state health insurance scheme, or an accredited Health Maintenance Organisation. Confirm options on the NHIA website."
    },
    {
      "heading": "Provide identity and dependant details",
      "body": "Submit accurate personal details and information for eligible dependants, with photographs or identification as requested."
    },
    {
      "heading": "Choose an accredited provider",
      "body": "Select a hospital or clinic accredited under the scheme near where you live, and confirm the services covered under your plan."
    },
    {
      "heading": "Collect your card and learn the rules",
      "body": "Keep your enrollee card or number safe, understand referral and authorisation rules, and confirm how to access care in an emergency."
    }
  ],
  "notes": [
    "Coverage and premiums differ by programme; confirm the current benefit package before enrolling or paying."
  ],
  "faqs": [
    {
      "q": "Can informal-sector workers enrol?",
      "a": "Ask NHIA or your state scheme about programmes for self-employed and informal-sector enrolees."
    },
    {
      "q": "What if my hospital refuses my card?",
      "a": "Contact your HMO or scheme administrator immediately and keep records of the refusal."
    }
  ],
  "related": []
},
{
  "slug": "register-lasrra-lagos-resident-id",
  "title": "How to Register for a LASRRA Lagos Resident ID",
  "category": "Government & NIN",
  "summary": "How Lagos residents register with the Lagos State Residents Registration Agency and keep their record updated.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Lagos State Residents Registration Agency",
      "url": "https://lasrra.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Confirm you should register in Lagos",
      "body": "LASRRA registration is for people resident in Lagos State. Confirm current eligibility and registration centres on the LASRRA website."
    },
    {
      "heading": "Prepare your details and documents",
      "body": "Have identification and accurate personal and address details ready. Your name and date of birth should match your other official records."
    },
    {
      "heading": "Complete registration and capture",
      "body": "Register through the channel LASRRA directs and complete biometric capture at a registration centre if required."
    },
    {
      "heading": "Collect and update your ID",
      "body": "Collect your resident card or confirmation as directed, check the details, and update LASRRA when your address or personal details change."
    }
  ],
  "notes": [
    "Other states run their own resident or identity schemes; confirm the correct agency where you live."
  ],
  "faqs": [
    {
      "q": "Is LASRRA the same as NIN?",
      "a": "No. NIN is federal identity managed by NIMC; LASRRA is a Lagos State residents register."
    },
    {
      "q": "What if my details are wrong?",
      "a": "Ask LASRRA about its correction process and take supporting documents."
    }
  ],
  "related": []
},
{
  "slug": "word-to-pdf-free",
  "title": "How to Convert Word to PDF Free",
  "category": "Tech & Tools",
  "summary": "Turn a Word document into a PDF that keeps its layout on any phone or computer, using Word, Google Docs or a free file tool.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Microsoft Word support",
      "url": "https://support.microsoft.com/en-us/word"
    },
    {
      "label": "Google Docs help",
      "url": "https://support.google.com/docs"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Open the document and check page breaks, images and spelling before you convert it."
    },
    {
      "heading": "Step 2",
      "body": "In Word choose File, then Save As or Export, and select PDF; in Google Docs choose File, Download, then PDF Document."
    },
    {
      "heading": "Step 3",
      "body": "If you use an online converter, upload only documents you are allowed to share and delete the file from the tool afterwards."
    },
    {
      "heading": "Step 4",
      "body": "Open the finished PDF and scroll through every page to confirm nothing moved or disappeared before sending it."
    }
  ],
  "notes": [
    "Keep the original Word file — a PDF is for sharing and printing, not easy editing."
  ],
  "faqs": [
    {
      "q": "Will fonts change in the PDF?",
      "a": "Usually no, PDF keeps the layout, but check unusual fonts on the final file."
    },
    {
      "q": "Can I convert on my phone?",
      "a": "Yes, Word and Google Docs mobile apps can export or share a document as PDF."
    }
  ],
  "related": [
    "convert-pdf-to-word-free",
    "merge-pdf-files-free",
    "compress-pdf"
  ]
},
{
  "slug": "pdf-to-excel-free",
  "title": "How to Convert PDF to Excel Free",
  "category": "Tech & Tools",
  "summary": "Extract tables from a PDF into an Excel spreadsheet you can sort, total and edit, then check the numbers carefully.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Microsoft Excel support",
      "url": "https://support.microsoft.com/en-us/excel"
    },
    {
      "label": "Adobe Acrobat online tools",
      "url": "https://www.adobe.com/acrobat/online.html"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Check the PDF contains real text by trying to select a number; scanned image PDFs need OCR first."
    },
    {
      "heading": "Step 2",
      "body": "In Excel, use Data, Get Data, From File, From PDF if available, then choose the table you need."
    },
    {
      "heading": "Step 3",
      "body": "Or upload the PDF to a trusted converter, choose Excel/XLSX output, and download the result."
    },
    {
      "heading": "Step 4",
      "body": "Compare totals and a few rows against the original PDF, and fix merged cells or dates that changed format."
    }
  ],
  "notes": [
    "Never upload bank statements or ID documents to a converter you do not trust."
  ],
  "faqs": [
    {
      "q": "Why are numbers stored as text?",
      "a": "The converter may keep formatting; use Excel number formats or VALUE carefully and re-check totals."
    },
    {
      "q": "Can a scanned PDF convert?",
      "a": "Yes with OCR, but accuracy is lower, so verify every important figure."
    }
  ],
  "related": [
    "excel-to-pdf-free",
    "convert-pdf-to-word-free",
    "compress-pdf"
  ]
},
{
  "slug": "excel-to-pdf-free",
  "title": "How to Convert Excel to PDF Free",
  "category": "Tech & Tools",
  "summary": "Save a spreadsheet as a clean PDF for sharing or printing, with the right sheets, page size and print area.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Microsoft Excel support",
      "url": "https://support.microsoft.com/en-us/excel"
    },
    {
      "label": "Google Sheets help",
      "url": "https://support.google.com/docs"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Select only the sheets you want to share and hide any private sheets or columns first."
    },
    {
      "heading": "Step 2",
      "body": "Set the print area, page orientation and fit-to-page options so columns are not cut off."
    },
    {
      "heading": "Step 3",
      "body": "Choose File, Save As or Export, then PDF; in Google Sheets use File, Download, PDF."
    },
    {
      "heading": "Step 4",
      "body": "Preview the PDF page by page for cut-off columns, tiny text or extra blank pages before sending."
    }
  ],
  "notes": [
    "Formulas do not travel in a PDF — send the Excel file too if the receiver must edit figures."
  ],
  "faqs": [
    {
      "q": "Why is my sheet split over many pages?",
      "a": "Adjust print area, orientation and scaling, or split the report into smaller sheets."
    },
    {
      "q": "Can I password-protect it?",
      "a": "Some PDF tools offer passwords, but share the password through a separate channel."
    }
  ],
  "related": [
    "pdf-to-excel-free",
    "word-to-pdf-free",
    "merge-pdf-files-free"
  ]
},
{
  "slug": "compress-image-without-losing-quality",
  "title": "How to Compress an Image Without Losing Quality",
  "category": "Tech & Tools",
  "summary": "Reduce a photo or graphic file size for upload, email or a website while keeping it sharp enough for its purpose.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Photos help",
      "url": "https://support.google.com/photos"
    },
    {
      "label": "Adobe Express",
      "url": "https://www.adobe.com/express/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Keep an untouched copy of the original photo before compressing anything."
    },
    {
      "heading": "Step 2",
      "body": "Resize first: for web or WhatsApp, a width around 1600 pixels is usually plenty."
    },
    {
      "heading": "Step 3",
      "body": "Export as JPG for photos and PNG for logos or screenshots with sharp text, at about 75–85% quality."
    },
    {
      "heading": "Step 4",
      "body": "Compare the result at full size; if faces or text look blurry, raise quality and export again."
    }
  ],
  "notes": [
    "Compressing an already-compressed image again makes quality worse each time."
  ],
  "faqs": [
    {
      "q": "What size should a website image be?",
      "a": "Aim for the smallest file that still looks sharp at the size it will display."
    },
    {
      "q": "JPG or PNG?",
      "a": "JPG suits photos; PNG suits logos, diagrams and transparent backgrounds."
    }
  ],
  "related": [
    "jpg-to-pdf",
    "remove-image-background",
    "crop-image-online-free"
  ]
},
{
  "slug": "crop-image-online-free",
  "title": "How to Crop an Image Online Free",
  "category": "Tech & Tools",
  "summary": "Crop a photo to remove distractions or fit a profile picture, post or document size without installing software.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Photos help",
      "url": "https://support.google.com/photos"
    },
    {
      "label": "Adobe Express",
      "url": "https://www.adobe.com/express/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Open the image in your phone gallery editor or a trusted online crop tool and keep the original."
    },
    {
      "heading": "Step 2",
      "body": "Choose the aspect ratio you need, such as square for profiles or 4:5 for many social posts."
    },
    {
      "heading": "Step 3",
      "body": "Drag the crop box so faces and important text stay inside, leaving a small margin at the edges."
    },
    {
      "heading": "Step 4",
      "body": "Export at the highest quality offered and check the result before uploading it anywhere."
    }
  ],
  "notes": [
    "Cropping cannot restore detail outside the frame, so avoid cropping a small image too tightly."
  ],
  "faqs": [
    {
      "q": "What ratio for a profile photo?",
      "a": "Square 1:1 works on most platforms, with the face centred."
    },
    {
      "q": "Will cropping reduce quality?",
      "a": "It removes pixels, so start from the largest original you have."
    }
  ],
  "related": [
    "compress-image-without-losing-quality",
    "passport-photo-with-phone",
    "remove-image-background"
  ]
},
{
  "slug": "convert-video-to-mp3-free",
  "title": "How to Convert Video to MP3 Free",
  "category": "Tech & Tools",
  "summary": "Extract the audio from a video you own or have permission to use, for listening, transcription or editing.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "VLC media player",
      "url": "https://www.videolan.org/vlc/"
    },
    {
      "label": "Microsoft Clipchamp support",
      "url": "https://support.microsoft.com/en-us/clipchamp"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Confirm you own the video or have permission to reuse its audio."
    },
    {
      "heading": "Step 2",
      "body": "Open it in an editor such as Clipchamp or VLC and choose export or convert to audio/MP3."
    },
    {
      "heading": "Step 3",
      "body": "Pick a bitrate around 128–192 kbps for speech or music unless you need a smaller file."
    },
    {
      "heading": "Step 4",
      "body": "Play the MP3 from start to finish to check for silence, cut-offs or the wrong track."
    }
  ],
  "notes": [
    "Do not extract and redistribute copyrighted music or films you do not have rights to."
  ],
  "faqs": [
    {
      "q": "Why is the MP3 silent?",
      "a": "The video may use a codec the tool cannot read; try another exporter or format."
    },
    {
      "q": "What bitrate for voice notes?",
      "a": "64–96 kbps mono is usually clear enough for speech."
    }
  ],
  "related": [
    "compress-video-for-whatsapp",
    "check-data-usage-phone"
  ]
},
{
  "slug": "compress-video-for-whatsapp",
  "title": "How to Compress a Video for WhatsApp",
  "category": "Tech & Tools",
  "summary": "Shrink a video so it sends faster and uses less data, while keeping faces and text readable.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WhatsApp Help Center",
      "url": "https://faq.whatsapp.com/"
    },
    {
      "label": "VLC media player",
      "url": "https://www.videolan.org/vlc/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Trim the start and end first — removing seconds saves more size than any setting."
    },
    {
      "heading": "Step 2",
      "body": "Export at 720p for most phone videos, or 480p for long clips where detail matters less."
    },
    {
      "heading": "Step 3",
      "body": "Use MP4 with H.264 video and AAC audio for the widest compatibility."
    },
    {
      "heading": "Step 4",
      "body": "Send a short test to yourself or a friend and check picture, sound and file size before sharing widely."
    }
  ],
  "notes": [
    "WhatsApp compresses videos again, so do not over-compress before sending."
  ],
  "faqs": [
    {
      "q": "Why does WhatsApp reject my video?",
      "a": "It may be too large or in an unsupported format; export MP4 and reduce length or resolution."
    },
    {
      "q": "How do I keep quality for status?",
      "a": "Use 1080x1920 for vertical status and keep clips short."
    }
  ],
  "related": [
    "convert-video-to-mp3-free",
    "check-data-usage-phone",
    "create-whatsapp-qr-code"
  ]
},
{
  "slug": "free-up-google-storage-gmail-drive-photos",
  "title": "How to Free Up Google Storage in Gmail, Drive and Photos",
  "category": "Tech & Tools",
  "summary": "Find what is filling your Google account storage and safely clear space across Gmail, Drive and Google Photos.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Google Account storage help",
      "url": "https://support.google.com/accounts"
    },
    {
      "label": "Google Drive help",
      "url": "https://support.google.com/drive"
    },
    {
      "label": "Google Photos help",
      "url": "https://support.google.com/photos"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Open Google One storage settings to see whether Gmail, Drive or Photos uses the most space."
    },
    {
      "heading": "Step 2",
      "body": "In Drive, sort by storage used and delete large duplicates, old backups and files in Trash."
    },
    {
      "heading": "Step 3",
      "body": "In Gmail, search for large attachments and old promotional mail, then empty Trash and Spam."
    },
    {
      "heading": "Step 4",
      "body": "In Photos, review large videos and blurry duplicates, download anything precious first, then empty the bin."
    }
  ],
  "notes": [
    "Deleting in Drive or Photos can remove synced copies everywhere — check before confirming."
  ],
  "faqs": [
    {
      "q": "Does emptying Trash matter?",
      "a": "Yes, trashed items still count until permanently deleted."
    },
    {
      "q": "What if I still need the files?",
      "a": "Download them to a computer or external drive and verify the copies open."
    }
  ],
  "related": [
    "recover-gmail-account",
    "backup-android-phone-before-repair",
    "check-data-usage-phone"
  ]
},
{
  "slug": "backup-android-phone-before-repair",
  "title": "How to Back Up an Android Phone Before Repair",
  "category": "Tech & Tools",
  "summary": "Save photos, chats, contacts and files before handing your Android phone to a technician or resetting it.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Android backup help",
      "url": "https://support.google.com/android/answer/2819582"
    },
    {
      "label": "Google Photos help",
      "url": "https://support.google.com/photos"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Connect to Wi-Fi and a charger, then turn on Google backup for apps, contacts, messages and settings."
    },
    {
      "heading": "Step 2",
      "body": "Open Google Photos and confirm backup is complete, not just switched on."
    },
    {
      "heading": "Step 3",
      "body": "Back up WhatsApp chats inside WhatsApp settings and copy important files to Drive or a computer."
    },
    {
      "heading": "Step 4",
      "body": "Write down account passwords, remove your SIM and memory card if advised, and sign out before repair."
    }
  ],
  "notes": [
    "A backup you have not verified is only a hope — spot-check photos and files on another device."
  ],
  "faqs": [
    {
      "q": "Will backup save banking apps?",
      "a": "You will usually need to sign in again and re-verify banking and authenticator apps."
    },
    {
      "q": "How long does backup take?",
      "a": "It depends on data size and network speed; large photo libraries can take hours."
    }
  ],
  "related": [
    "backup-iphone-to-icloud-or-computer",
    "free-up-google-storage-gmail-drive-photos",
    "recover-gmail-account"
  ]
},
{
  "slug": "backup-iphone-to-icloud-or-computer",
  "title": "How to Back Up an iPhone to iCloud or a Computer",
  "category": "Tech & Tools",
  "summary": "Protect photos, messages and app data with an iCloud or computer backup before repair, upgrade or reset.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Apple iCloud support",
      "url": "https://support.apple.com/icloud"
    },
    {
      "label": "Apple Support",
      "url": "https://support.apple.com/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Connect to Wi-Fi and power, then open Settings, your name, iCloud, iCloud Backup."
    },
    {
      "heading": "Step 2",
      "body": "Tap Back Up Now and wait until it shows a completed time and date."
    },
    {
      "heading": "Step 3",
      "body": "For a computer backup, connect by cable to Finder on Mac or Apple Devices/iTunes on Windows and choose Back Up Now."
    },
    {
      "heading": "Step 4",
      "body": "Check you know your Apple ID password and passcode, which you will need to restore."
    }
  ],
  "notes": [
    "An encrypted computer backup also saves saved passwords and health data."
  ],
  "faqs": [
    {
      "q": "Why is iCloud full?",
      "a": "Large photo libraries and old device backups are common causes; review iCloud storage settings."
    },
    {
      "q": "Does iCloud sync equal backup?",
      "a": "Not fully — synced deletions can spread, so a dated backup still matters."
    }
  ],
  "related": [
    "backup-android-phone-before-repair",
    "free-up-google-storage-gmail-drive-photos"
  ]
},
{
  "slug": "set-up-password-manager-safely",
  "title": "How to Set Up a Password Manager Safely",
  "category": "Tech & Tools",
  "summary": "Use one strong master password to protect unique passwords for every account, and keep recovery options safe.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "CISA password guidance",
      "url": "https://www.cisa.gov/secure-our-world/use-strong-passwords"
    },
    {
      "label": "NIST cybersecurity",
      "url": "https://www.nist.gov/cybersecurity"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Choose a reputable password manager and install it only from its official site or app store listing."
    },
    {
      "heading": "Step 2",
      "body": "Create a long master passphrase you can remember but nobody can guess, and never reuse it elsewhere."
    },
    {
      "heading": "Step 3",
      "body": "Add your most important accounts first — email, banking, social media — and change reused passwords."
    },
    {
      "heading": "Step 4",
      "body": "Save recovery codes offline in a safe place and turn on two-factor authentication for the manager itself."
    }
  ],
  "notes": [
    "Never share your master password; legitimate support will never ask for it."
  ],
  "faqs": [
    {
      "q": "What if I forget the master password?",
      "a": "Recovery options vary and may be limited, which is why offline recovery codes matter."
    },
    {
      "q": "Is the browser password saver enough?",
      "a": "It is better than reuse, but a dedicated manager works across devices and browsers."
    }
  ],
  "related": [
    "turn-on-two-factor-authentication",
    "spot-online-scams-nigeria",
    "recover-gmail-account"
  ]
},
{
  "slug": "turn-on-two-factor-authentication",
  "title": "How to Turn On Two-Factor Authentication",
  "category": "Tech & Tools",
  "summary": "Add a second sign-in step to email, banking and social accounts so a stolen password alone is not enough.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "CISA multifactor authentication",
      "url": "https://www.cisa.gov/mfa"
    },
    {
      "label": "Google Account help",
      "url": "https://support.google.com/accounts"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Start with email, banking and social accounts, opening Security or Privacy settings in each app."
    },
    {
      "heading": "Step 2",
      "body": "Choose an authenticator app or security key where offered; SMS codes are better than nothing."
    },
    {
      "heading": "Step 3",
      "body": "Scan the setup code, enter the confirmation code, and test sign-in before closing settings."
    },
    {
      "heading": "Step 4",
      "body": "Save backup/recovery codes offline so a lost phone does not lock you out."
    }
  ],
  "notes": [
    "Never read a one-time code to anyone who calls or messages asking for it."
  ],
  "faqs": [
    {
      "q": "Authenticator app or SMS?",
      "a": "Authenticator apps resist SIM-swap and interception better than SMS."
    },
    {
      "q": "What if I change phones?",
      "a": "Transfer authenticator accounts first or use saved recovery codes, then re-enrol."
    }
  ],
  "related": [
    "whatsapp-two-step-verification",
    "set-up-password-manager-safely",
    "spot-online-scams-nigeria"
  ]
},
{
  "slug": "spot-online-scams-nigeria",
  "title": "How to Spot Online Scams in Nigeria",
  "category": "Tech & Tools",
  "summary": "Recognise fake bank alerts, investment schemes, job offers and impersonation messages before you send money or codes.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "CISA phishing guidance",
      "url": "https://www.cisa.gov/phishing"
    },
    {
      "label": "EFCC Nigeria",
      "url": "https://www.efcc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Slow down when a message creates urgency, fear or a too-good-to-be-true profit promise."
    },
    {
      "heading": "Step 2",
      "body": "Check the sender address, phone number and links carefully; contact the bank or company on its official number."
    },
    {
      "heading": "Step 3",
      "body": "Never share OTPs, PINs, passwords or remote-access codes, even with someone claiming to be staff."
    },
    {
      "heading": "Step 4",
      "body": "Verify investments and jobs through official channels, and confirm payment in your own banking app, not a screenshot."
    }
  ],
  "notes": [
    "If you already sent money or codes, contact your bank immediately and change passwords from a clean device."
  ],
  "faqs": [
    {
      "q": "How do I verify a bank alert?",
      "a": "Open your banking app yourself instead of trusting an SMS or screenshot."
    },
    {
      "q": "Should I pay a fee to release a prize or loan?",
      "a": "That is a classic scam pattern — stop and verify independently."
    }
  ],
  "related": [
    "turn-on-two-factor-authentication",
    "set-up-password-manager-safely"
  ]
},
{
  "slug": "restart-wifi-router-and-fix-no-internet",
  "title": "How to Restart a Wi-Fi Router and Fix No Internet",
  "category": "Tech & Tools",
  "summary": "Restore a dropped home or office connection with safe restart steps and basic checks before calling your provider.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "FCC consumer guides",
      "url": "https://www.fcc.gov/consumers"
    },
    {
      "label": "Microsoft Windows support",
      "url": "https://support.microsoft.com/en-us/windows"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Check power, cables and whether the provider app or status light shows an outage."
    },
    {
      "heading": "Step 2",
      "body": "Unplug the router (and modem if separate) for 30 seconds, then plug the modem in first."
    },
    {
      "heading": "Step 3",
      "body": "Wait several minutes for lights to stabilise, then reconnect one device and test a known website."
    },
    {
      "heading": "Step 4",
      "body": "If Wi-Fi connects but pages fail, forget and rejoin the network, then contact the provider with light status."
    }
  ],
  "notes": [
    "Do not press the factory-reset pinhole unless you know the settings and password needed to set it up again."
  ],
  "faqs": [
    {
      "q": "Restart or reset — what is the difference?",
      "a": "Restart keeps settings; factory reset erases them."
    },
    {
      "q": "Why is only one room slow?",
      "a": "Distance, walls and interference affect signal; move the router centrally and higher."
    }
  ],
  "related": [
    "starlink-setup-basics-nigeria",
    "check-data-usage-phone"
  ]
},
{
  "slug": "starlink-setup-basics-nigeria",
  "title": "Starlink Setup Basics in Nigeria",
  "category": "Home & Utilities",
  "summary": "Set up a Starlink kit with a clear sky view, safe cable routing and basic checks when speed drops.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Starlink support",
      "url": "https://www.starlink.com/support"
    },
    {
      "label": "Nigerian Communications Commission",
      "url": "https://www.ncc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Use the Starlink app obstruction check to find a spot with the widest clear view of the sky."
    },
    {
      "heading": "Step 2",
      "body": "Mount the dish securely, route the cable without sharp bends, and keep connectors dry."
    },
    {
      "heading": "Step 3",
      "body": "Power on, connect to the new Wi-Fi, and complete setup in the official app with your account."
    },
    {
      "heading": "Step 4",
      "body": "Run speed tests at different times and check the app for obstructions or updates if performance drops."
    }
  ],
  "notes": [
    "Keep the dish and cable away from generator exhaust, flooding and places where people trip over cables."
  ],
  "faqs": [
    {
      "q": "Why does rain affect speed?",
      "a": "Heavy rain can weaken satellite signals temporarily."
    },
    {
      "q": "Can I move the dish later?",
      "a": "Yes, but re-check obstructions and update service location rules in your account if required."
    }
  ],
  "related": [
    "restart-wifi-router-and-fix-no-internet",
    "generator-safety-at-home"
  ]
},
{
  "slug": "generator-safety-at-home",
  "title": "Generator Safety at Home",
  "category": "Home & Utilities",
  "summary": "Run a petrol or diesel generator without carbon-monoxide poisoning, fire or damage to appliances.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "CDC carbon monoxide prevention",
      "url": "https://www.cdc.gov/carbon-monoxide/"
    },
    {
      "label": "WHO household energy",
      "url": "https://www.who.int/news-room/fact-sheets/detail/household-air-pollution"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Place the generator outdoors, far from windows, doors and vents — never inside a room, garage or balcony enclosure."
    },
    {
      "heading": "Step 2",
      "body": "Let it cool before refuelling, keep fuel away from heat, and check cables for damage."
    },
    {
      "heading": "Step 3",
      "body": "Start the generator before plugging in heavy loads, and add appliances one at a time."
    },
    {
      "heading": "Step 4",
      "body": "Switch off and unplug before refuelling or moving it, and keep children away from hot parts."
    }
  ],
  "notes": [
    "Carbon monoxide has no smell; headache, dizziness or nausea near a generator means get to fresh air and seek help."
  ],
  "faqs": [
    {
      "q": "Can I run it under a canopy?",
      "a": "Only if fully open-air and exhaust cannot drift into the house; when in doubt, move it further away."
    },
    {
      "q": "Why do appliances trip it?",
      "a": "Starting surges from fridges and pumps exceed small generator capacity."
    }
  ],
  "related": [
    "inverter-and-solar-basics-for-home",
    "save-electricity-at-home-nigeria",
    "change-cooking-gas-cylinder-safely"
  ]
},
{
  "slug": "inverter-and-solar-basics-for-home",
  "title": "Inverter and Solar Basics for Home",
  "category": "Home & Utilities",
  "summary": "Understand loads, batteries and panels so an inverter system lasts longer and does not get overloaded.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "International Energy Agency solar",
      "url": "https://www.iea.org/energy-system/renewables/solar-pv"
    },
    {
      "label": "Nigerian Electricity Regulatory Commission",
      "url": "https://nerc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "List what you must power — lights, fans, TV, fridge — and add up their watts before buying."
    },
    {
      "heading": "Step 2",
      "body": "Size the inverter and battery for that load with room to spare, using a qualified installer."
    },
    {
      "heading": "Step 3",
      "body": "Keep batteries ventilated, terminals clean and tight, and follow the maker's charging guidance."
    },
    {
      "heading": "Step 4",
      "body": "During outages, switch off heavy appliances first to stretch backup time for essentials."
    }
  ],
  "notes": [
    "Never connect an inverter output into house wiring without proper changeover protection installed by an electrician."
  ],
  "faqs": [
    {
      "q": "Why does backup finish quickly?",
      "a": "Overload, ageing batteries or incomplete charging are common causes."
    },
    {
      "q": "Can solar replace grid power fully?",
      "a": "It can for sized loads, but cost and battery capacity decide what is realistic."
    }
  ],
  "related": [
    "generator-safety-at-home",
    "save-electricity-at-home-nigeria",
    "prepaid-meter-token-not-accepting"
  ]
},
{
  "slug": "prepaid-meter-token-not-accepting",
  "title": "What to Do When a Prepaid Meter Token Is Not Accepting",
  "category": "Home & Utilities",
  "summary": "Troubleshoot a rejected electricity token safely: check digits, meter number, old tokens and when to call your DisCo.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigerian Electricity Regulatory Commission",
      "url": "https://nerc.gov.ng/"
    },
    {
      "label": "Federal Competition and Consumer Protection Commission",
      "url": "https://fccpc.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Confirm the token was bought for the exact meter number shown on your meter and receipt."
    },
    {
      "heading": "Step 2",
      "body": "Re-enter all 20 digits slowly, checking for similar-looking numbers, with the meter powered."
    },
    {
      "heading": "Step 3",
      "body": "If you have older unused tokens, load them in order first, as some meters reject newer tokens before older ones."
    },
    {
      "heading": "Step 4",
      "body": "If it still rejects, photograph the error and receipt and contact your distribution company or vendor."
    }
  ],
  "notes": [
    "Do not open or bypass a meter — it is illegal and dangerous; report faults to your DisCo."
  ],
  "faqs": [
    {
      "q": "Why does it say used already?",
      "a": "The token may already have loaded, or digits were mistyped; check units before and after."
    },
    {
      "q": "Can a token expire?",
      "a": "Policies vary; ask your DisCo with the receipt details if an old token fails."
    }
  ],
  "related": [
    "buy-electricity-token-prepaid",
    "check-prepaid-meter-balance-nigeria",
    "save-electricity-at-home-nigeria"
  ]
},
{
  "slug": "store-drinking-water-safely",
  "title": "How to Store Drinking Water Safely at Home",
  "category": "Home & Utilities",
  "summary": "Keep stored water clean with covered containers, safe drawing methods and regular cleaning.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WHO drinking-water fact sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/drinking-water"
    },
    {
      "label": "CDC water storage",
      "url": "https://www.cdc.gov/drinking-water/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Use clean, food-grade containers with tight lids, kept off the floor and away from chemicals."
    },
    {
      "heading": "Step 2",
      "body": "Draw water with a tap or clean dedicated cup; never dip hands or used cups into storage."
    },
    {
      "heading": "Step 3",
      "body": "Label containers with the fill date and use older water first, refreshing stored water regularly."
    },
    {
      "heading": "Step 4",
      "body": "Wash and rinse containers before refilling, and treat water from doubtful sources as advised locally."
    }
  ],
  "notes": [
    "Clear-looking water is not always safe; follow local health guidance after flooding or pipe repairs."
  ],
  "faqs": [
    {
      "q": "How long can I store water?",
      "a": "In clean sealed containers it keeps for months, but rotate and inspect regularly."
    },
    {
      "q": "Should I boil stored water?",
      "a": "Boil if safety is in doubt, then cool and store covered."
    }
  ],
  "related": [
    "clean-overhead-water-tank",
    "wash-hands-properly"
  ]
},
{
  "slug": "fix-small-plumbing-leak-at-home",
  "title": "How to Fix a Small Plumbing Leak at Home",
  "category": "Home & Utilities",
  "summary": "Stop a dripping tap or small pipe leak, limit water damage and know when to call a plumber.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "US EPA WaterSense leaks",
      "url": "https://www.epa.gov/watersense/fix-leak-week"
    },
    {
      "label": "CDC water safety",
      "url": "https://www.cdc.gov/drinking-water/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Turn off the water supply to the fixture or the main valve, then open a tap to drain pressure."
    },
    {
      "heading": "Step 2",
      "body": "Dry the area and identify whether the leak is from a washer, joint, hose or cracked pipe."
    },
    {
      "heading": "Step 3",
      "body": "Tighten loose fittings gently or replace a worn tap washer with the same size."
    },
    {
      "heading": "Step 4",
      "body": "Turn water back on slowly and watch the joint; if leaking continues, shut off and call a plumber."
    }
  ],
  "notes": [
    "Burst pipes, sewage leaks and leaks near electricity need a professional immediately."
  ],
  "faqs": [
    {
      "q": "Why does my tap drip after closing?",
      "a": "A worn washer or cartridge usually causes it."
    },
    {
      "q": "Can tape fix a pipe leak?",
      "a": "Plumber's tape seals threads; it is not a repair for cracked pipe."
    }
  ],
  "related": [
    "unblock-kitchen-sink-drain",
    "store-drinking-water-safely"
  ]
},
{
  "slug": "fix-dstv-no-signal-error",
  "title": "How to Fix DStv No Signal and Common Errors",
  "category": "Home & Utilities",
  "summary": "Clear DStv no-signal, E16 and similar errors by checking cables, weather, account status and decoder resets.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "DStv Nigeria",
      "url": "https://www.dstv.com/en-ng/"
    },
    {
      "label": "MultiChoice Africa",
      "url": "https://www.multichoice.com/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Check the dish cable is tight at the decoder and wall plate, and look for obvious dish movement or damage."
    },
    {
      "heading": "Step 2",
      "body": "Note the exact error code; for account errors such as E16, confirm subscription and payment status."
    },
    {
      "heading": "Step 3",
      "body": "Restart the decoder by unplugging it for 30 seconds, then allow it to rescan fully."
    },
    {
      "heading": "Step 4",
      "body": "If signal stays weak in clear weather, book an accredited installer to check alignment and LNB."
    }
  ],
  "notes": [
    "Do not climb onto a roof in rain or near power lines to adjust a dish."
  ],
  "faqs": [
    {
      "q": "Why does rain cause no signal?",
      "a": "Heavy rain weakens satellite signals; it usually returns as weather clears."
    },
    {
      "q": "Payment made but channels locked?",
      "a": "Keep proof of payment and contact DStv support with your smartcard number."
    }
  ],
  "related": [
    "renew-dstv-gotv",
    "restart-wifi-router-and-fix-no-internet"
  ]
},
{
  "slug": "unblock-kitchen-sink-drain",
  "title": "How to Unblock a Kitchen Sink Drain",
  "category": "Home & Utilities",
  "summary": "Clear a slow or blocked sink with a plunger and trap cleaning, without harsh chemicals or pipe damage.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "US EPA safer chemicals",
      "url": "https://www.epa.gov/saferchoice"
    },
    {
      "label": "CDC home safety",
      "url": "https://www.cdc.gov/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Remove standing water and food debris, and check whether other drains are also slow."
    },
    {
      "heading": "Step 2",
      "body": "Use a plunger over the drain with enough water to cover it, sealing the overflow hole with a cloth."
    },
    {
      "heading": "Step 3",
      "body": "If needed, place a bucket under the trap, unscrew it by hand and clear trapped grease and debris."
    },
    {
      "heading": "Step 4",
      "body": "Refit the trap, run water and check for leaks; call a plumber for repeated or whole-house blockages."
    }
  ],
  "notes": [
    "Never mix drain chemicals, and avoid pouring boiling water into plastic pipes."
  ],
  "faqs": [
    {
      "q": "Why does grease block sinks?",
      "a": "It cools and solidifies in pipes; wipe pans before washing."
    },
    {
      "q": "Are chemical drain cleaners safe?",
      "a": "They can damage pipes and injure skin; mechanical clearing is safer first."
    }
  ],
  "related": [
    "fix-small-plumbing-leak-at-home",
    "store-drinking-water-safely"
  ]
},
{
  "slug": "test-smoke-alarm-and-change-battery",
  "title": "How to Test a Smoke Alarm and Change Its Battery",
  "category": "Home & Utilities",
  "summary": "Keep smoke alarms working with monthly tests, battery changes and replacement when they age out.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "US Fire Administration smoke alarms",
      "url": "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/"
    },
    {
      "label": "NFPA smoke alarms",
      "url": "https://www.nfpa.org/education-and-research/home-fire-safety/smoke-alarms"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Press and hold the test button until the alarm sounds; test every alarm monthly."
    },
    {
      "heading": "Step 2",
      "body": "If it chirps or fails, replace the battery with the type printed inside the unit."
    },
    {
      "heading": "Step 3",
      "body": "Vacuum dust gently from the cover and keep alarms away from steam-heavy spots that cause false alarms."
    },
    {
      "heading": "Step 4",
      "body": "Replace the whole alarm by the date printed on it, commonly after about 10 years."
    }
  ],
  "notes": [
    "If an alarm sounds and you see or smell smoke, get everyone out first and call emergency services from outside."
  ],
  "faqs": [
    {
      "q": "Why does it chirp at night?",
      "a": "A low battery is the usual cause; replace it promptly."
    },
    {
      "q": "Where should alarms go?",
      "a": "Inside and outside sleeping areas and on each level, per local fire guidance."
    }
  ],
  "related": [
    "generator-safety-at-home",
    "first-aid-for-burns",
    "change-cooking-gas-cylinder-safely"
  ]
},
{
  "slug": "clean-overhead-water-tank",
  "title": "How to Clean an Overhead Water Tank",
  "category": "Home & Utilities",
  "summary": "Clean and disinfect a household storage tank safely, or prepare properly for a professional cleaner.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WHO drinking-water fact sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/drinking-water"
    },
    {
      "label": "CDC drinking water",
      "url": "https://www.cdc.gov/drinking-water/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Turn off inflow and power to pumps, then drain the tank through taps or its outlet."
    },
    {
      "heading": "Step 2",
      "body": "Scrub walls and floor with a clean brush and water, removing sediment without entering a confined tank alone."
    },
    {
      "heading": "Step 3",
      "body": "Disinfect only with products and doses meant for drinking-water tanks, following the label exactly."
    },
    {
      "heading": "Step 4",
      "body": "Rinse, refill, run taps until clear, and keep the lid sealed against insects, dust and animals."
    }
  ],
  "notes": [
    "Tank cleaning at height is risky — hire a professional if access, ladders or entry are unsafe."
  ],
  "faqs": [
    {
      "q": "How often should tanks be cleaned?",
      "a": "At least yearly for many homes, sooner if water tastes, smells or looks off."
    },
    {
      "q": "Why is water brown after cleaning?",
      "a": "Loosened sediment; flush taps until it clears before drinking."
    }
  ],
  "related": [
    "store-drinking-water-safely",
    "fix-small-plumbing-leak-at-home"
  ]
},
{
  "slug": "wash-hands-properly",
  "title": "How to Wash Hands Properly",
  "category": "Health & Safety",
  "summary": "Wash hands at the moments that matter, with soap and enough time to remove germs.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WHO hand hygiene",
      "url": "https://www.who.int/campaigns/world-hand-hygiene-day"
    },
    {
      "label": "CDC handwashing",
      "url": "https://www.cdc.gov/clean-hands/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Wet hands under clean running water and apply soap."
    },
    {
      "heading": "Step 2",
      "body": "Scrub palms, backs, between fingers, thumbs and nails for at least 20 seconds."
    },
    {
      "heading": "Step 3",
      "body": "Rinse well and dry with a clean towel or air dry."
    },
    {
      "heading": "Step 4",
      "body": "Wash before eating or cooking, after toilet use, coughing, waste handling and caring for someone sick."
    }
  ],
  "notes": [
    "Hand sanitiser helps when soap is unavailable, but visibly dirty hands need soap and water."
  ],
  "faqs": [
    {
      "q": "Does water temperature matter?",
      "a": "Comfortable water is fine; soap and scrubbing time matter more."
    },
    {
      "q": "How do I help children remember?",
      "a": "Sing a short song for the scrub time and keep soap within reach."
    }
  ],
  "related": [
    "store-drinking-water-safely",
    "use-mosquito-net-correctly-prevent-malaria"
  ]
},
{
  "slug": "use-mosquito-net-correctly-prevent-malaria",
  "title": "How to Use a Mosquito Net Correctly to Prevent Malaria",
  "category": "Health & Safety",
  "summary": "Hang, tuck and maintain an insecticide-treated net so it actually protects sleepers all night.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WHO malaria fact sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/malaria"
    },
    {
      "label": "CDC malaria prevention",
      "url": "https://www.cdc.gov/malaria/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Hang the net so it covers the whole bed or mat with no gaps at the sides."
    },
    {
      "heading": "Step 2",
      "body": "Tuck edges under the mattress or mat before sleeping and check nobody is pressed against the net."
    },
    {
      "heading": "Step 3",
      "body": "Repair small holes promptly and keep the net away from candles and cooking flames."
    },
    {
      "heading": "Step 4",
      "body": "Wash gently only as directed on the label, and replace nets that are torn or worn out."
    }
  ],
  "notes": [
    "A net lowers risk but fever still needs prompt testing and care at a health facility."
  ],
  "faqs": [
    {
      "q": "Should babies sleep under nets?",
      "a": "Yes, young children are at higher risk and should sleep under treated nets."
    },
    {
      "q": "What if mosquitoes are inside the net?",
      "a": "Check for holes and gaps, and tuck in carefully after entering."
    }
  ],
  "related": [
    "malaria-test-before-treatment",
    "wash-hands-properly"
  ]
},
{
  "slug": "keep-vaccination-card-safe-and-replace-lost",
  "title": "How to Keep a Vaccination Card Safe and Replace a Lost One",
  "category": "Health & Safety",
  "summary": "Protect immunisation records for children and adults, and ask the right facility about replacement.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WHO immunization",
      "url": "https://www.who.int/health-topics/vaccines-and-immunization"
    },
    {
      "label": "UNICEF immunization",
      "url": "https://www.unicef.org/immunization"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Photograph both sides of the card and store copies in your phone and a trusted cloud or email account."
    },
    {
      "heading": "Step 2",
      "body": "Keep the original in a waterproof folder with other family health documents."
    },
    {
      "heading": "Step 3",
      "body": "If lost, return to the clinic or immunisation centre where vaccines were given with any copies or details you have."
    },
    {
      "heading": "Step 4",
      "body": "Ask staff to verify records and advise on replacement or catch-up; do not guess past doses."
    }
  ],
  "notes": [
    "Bring the card to every clinic visit so doses are recorded correctly."
  ],
  "faqs": [
    {
      "q": "Can a photo replace the card?",
      "a": "It helps staff trace records, but facilities may still issue an official replacement."
    },
    {
      "q": "What if doses were missed?",
      "a": "Ask the clinic about catch-up schedules rather than restarting on your own."
    }
  ],
  "related": [
    "wash-hands-properly",
    "prepare-for-blood-pressure-check"
  ]
},
{
  "slug": "first-aid-choking-adult-child",
  "title": "First Aid for Choking: Adults and Children",
  "category": "Health & Safety",
  "summary": "Recognise choking and respond with back blows and abdominal thrusts while calling for emergency help.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "NHS choking",
      "url": "https://www.nhs.uk/conditions/choking/"
    },
    {
      "label": "American Red Cross first aid",
      "url": "https://www.redcross.org/take-a-class/first-aid"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Ask if they are choking; if they can cough strongly, encourage coughing and watch closely."
    },
    {
      "heading": "Step 2",
      "body": "If they cannot breathe, speak or cough effectively, call emergency services or send someone to call."
    },
    {
      "heading": "Step 3",
      "body": "Give up to five firm back blows between the shoulder blades, checking after each."
    },
    {
      "heading": "Step 4",
      "body": "If still blocked, give up to five abdominal thrusts as trained, alternating with back blows until help arrives or the object clears."
    }
  ],
  "notes": [
    "For babies, pregnant people and larger bodies, technique differs — get first-aid training and follow emergency operator guidance."
  ],
  "faqs": [
    {
      "q": "Should I do a blind finger sweep?",
      "a": "No, only remove an object you can clearly see and reach."
    },
    {
      "q": "They recovered — still seek care?",
      "a": "Yes, get checked after choking, especially if thrusts were used or coughing persists."
    }
  ],
  "related": [
    "cpr-basics",
    "first-aid-stop-bleeding",
    "first-aid-for-burns"
  ]
},
{
  "slug": "first-aid-stop-bleeding",
  "title": "First Aid to Stop Bleeding",
  "category": "Health & Safety",
  "summary": "Control bleeding with direct pressure and elevation, and recognise when urgent hospital care is needed.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "American Red Cross first aid",
      "url": "https://www.redcross.org/take-a-class/first-aid"
    },
    {
      "label": "NHS cuts and grazes",
      "url": "https://www.nhs.uk/conditions/cuts-and-grazes/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Call emergency services for heavy bleeding, then apply firm direct pressure with a clean cloth or dressing."
    },
    {
      "heading": "Step 2",
      "body": "Keep pressing without repeatedly lifting to check; add more cloth on top if blood soaks through."
    },
    {
      "heading": "Step 3",
      "body": "Raise the injured limb above heart level if possible and keep the person warm and still."
    },
    {
      "heading": "Step 4",
      "body": "Do not remove embedded objects; pad around them and get urgent medical care."
    }
  ],
  "notes": [
    "Seek urgent care for spurting blood, deep wounds, numbness, or bleeding that will not slow with pressure."
  ],
  "faqs": [
    {
      "q": "Should I use a tourniquet?",
      "a": "Only if trained and bleeding is life-threatening and uncontrolled, following emergency guidance."
    },
    {
      "q": "How do I clean a minor cut?",
      "a": "Rinse with clean water, cover with a sterile dressing and watch for infection signs."
    }
  ],
  "related": [
    "first-aid-for-burns",
    "first-aid-choking-adult-child",
    "cpr-basics"
  ]
},
{
  "slug": "get-mental-health-help-in-nigeria",
  "title": "How to Get Mental Health Help in Nigeria",
  "category": "Health & Safety",
  "summary": "Find support for stress, anxiety, depression or crisis in Nigeria, with caution about unverified services.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WHO mental health",
      "url": "https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response"
    },
    {
      "label": "Nigeria Ministry of Health",
      "url": "https://health.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Talk to a trusted person and consider a primary-care doctor, who can assess and refer you."
    },
    {
      "heading": "Step 2",
      "body": "Ask a teaching hospital, federal medical centre or state hospital about psychiatry or psychology clinics."
    },
    {
      "heading": "Step 3",
      "body": "Verify any helpline or online therapist through official hospital, government or professional sources before paying."
    },
    {
      "heading": "Step 4",
      "body": "If you or someone else may act on thoughts of self-harm, stay with them and seek emergency help immediately, including calling 112."
    }
  ],
  "notes": [
    "This guide is general information, not diagnosis or treatment; a qualified professional should assess your situation."
  ],
  "faqs": [
    {
      "q": "Is feeling low always depression?",
      "a": "No — only a qualified professional can assess causes and treatment."
    },
    {
      "q": "How do I support someone struggling?",
      "a": "Listen without judgement, encourage professional help and act urgently if safety is at risk."
    }
  ],
  "related": [
    "prepare-for-blood-pressure-check",
    "wash-hands-properly"
  ]
},
{
  "slug": "prepare-for-blood-pressure-check",
  "title": "How to Prepare for a Blood Pressure Check",
  "category": "Health & Safety",
  "summary": "Get a more reliable blood pressure reading by preparing properly and sharing results with a clinician.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WHO hypertension fact sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/hypertension"
    },
    {
      "label": "CDC high blood pressure",
      "url": "https://www.cdc.gov/high-blood-pressure/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Avoid caffeine, smoking and exercise for at least 30 minutes before the check if possible."
    },
    {
      "heading": "Step 2",
      "body": "Sit quietly for five minutes with back supported, feet flat and arm at heart level."
    },
    {
      "heading": "Step 3",
      "body": "Use the correct cuff size on a bare arm and do not talk during measurement."
    },
    {
      "heading": "Step 4",
      "body": "Record the readings, date, time and symptoms, and discuss patterns with a clinician rather than self-diagnosing."
    }
  ],
  "notes": [
    "One reading does not diagnose hypertension; seek urgent care for chest pain, weakness, speech change or severe headache."
  ],
  "faqs": [
    {
      "q": "Why do readings differ each time?",
      "a": "Activity, stress, cuff size and technique all affect results."
    },
    {
      "q": "Should I change medication based on home readings?",
      "a": "No — discuss readings with the prescribing clinician first."
    }
  ],
  "related": [
    "check-blood-pressure",
    "prepare-for-diabetes-screening-check"
  ]
},
{
  "slug": "prepare-for-diabetes-screening-check",
  "title": "How to Prepare for a Diabetes Screening Check",
  "category": "Health & Safety",
  "summary": "Prepare for a blood sugar screening test, understand fasting instructions and follow up results with a clinician.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "WHO diabetes fact sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/diabetes"
    },
    {
      "label": "CDC diabetes testing",
      "url": "https://www.cdc.gov/diabetes/diabetes-testing/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Ask the facility whether your test needs fasting and for how many hours; follow their instruction exactly."
    },
    {
      "heading": "Step 2",
      "body": "Tell staff about medicines, illness, pregnancy or symptoms that could affect results."
    },
    {
      "heading": "Step 3",
      "body": "Bring previous results and a list of medicines so the clinician can interpret the test in context."
    },
    {
      "heading": "Step 4",
      "body": "Collect your result and discuss what it means and next steps; do not start or stop treatment on one reading alone."
    }
  ],
  "notes": [
    "Screening is not a diagnosis by itself — confirmatory testing and clinical review may be needed."
  ],
  "faqs": [
    {
      "q": "Can I drink water while fasting?",
      "a": "Usually plain water is allowed, but confirm with the facility."
    },
    {
      "q": "What symptoms need prompt care?",
      "a": "Excess thirst, frequent urination, weight loss, vomiting or confusion need medical advice promptly."
    }
  ],
  "related": [
    "prepare-for-blood-pressure-check",
    "check-blood-pressure"
  ]
},
{
  "slug": "check-passport-validity-before-travel",
  "title": "How to Check Passport Validity Before Travel",
  "category": "Travel",
  "summary": "Confirm your passport expiry, blank pages and name details meet your destination and airline rules.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigeria Immigration Service",
      "url": "https://immigration.gov.ng/"
    },
    {
      "label": "IATA travel documents",
      "url": "https://www.iata.org/en/services/compliance/timatic/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Check the expiry date and count months remaining from your return date, not just departure."
    },
    {
      "heading": "Step 2",
      "body": "Confirm you have enough blank pages and that names match your ticket and visa exactly."
    },
    {
      "heading": "Step 3",
      "body": "Check destination and transit-country rules through official government or airline sources."
    },
    {
      "heading": "Step 4",
      "body": "Renew early if validity is short, pages are few or the passport is damaged."
    }
  ],
  "notes": [
    "Many countries require six months validity beyond travel; rules differ, so verify for your exact route."
  ],
  "faqs": [
    {
      "q": "Can I travel with a damaged passport?",
      "a": "Damage can cause refusal; ask immigration about replacement before booking."
    },
    {
      "q": "Name differs by one letter?",
      "a": "Fix the ticket or document before travel; airlines may deny boarding."
    }
  ],
  "related": [
    "apply-for-visa-general-steps",
    "book-flight-in-nigeria",
    "airport-check-in-without-stress"
  ]
},
{
  "slug": "apply-for-visa-general-steps",
  "title": "How to Apply for a Visa: General Steps",
  "category": "Travel",
  "summary": "Prepare a visa application carefully with official requirements, honest documents and enough processing time.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigeria Immigration Service",
      "url": "https://immigration.gov.ng/"
    },
    {
      "label": "IATA travel documents",
      "url": "https://www.iata.org/en/services/compliance/timatic/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Start from the destination country's official embassy or immigration website for your nationality and purpose."
    },
    {
      "heading": "Step 2",
      "body": "Gather passport, photos, forms, proof of funds, itinerary and supporting letters exactly as listed."
    },
    {
      "heading": "Step 3",
      "body": "Complete forms truthfully and consistently; names and dates must match your passport and documents."
    },
    {
      "heading": "Step 4",
      "body": "Book biometrics or submission through official channels, pay only official fees and track the application."
    }
  ],
  "notes": [
    "No agent can guarantee a visa; false documents can lead to refusal and future bans."
  ],
  "faqs": [
    {
      "q": "How early should I apply?",
      "a": "As early as the destination allows, allowing for delays and extra checks."
    },
    {
      "q": "Should I buy tickets first?",
      "a": "Check official advice; refundable bookings reduce risk if a visa is refused."
    }
  ],
  "related": [
    "check-passport-validity-before-travel",
    "book-hotel-safely-online",
    "choose-travel-insurance"
  ]
},
{
  "slug": "airport-check-in-without-stress",
  "title": "How to Check In at the Airport Without Stress",
  "category": "Travel",
  "summary": "Arrive prepared with documents, baggage and timing so check-in, security and boarding go smoothly.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Federal Airports Authority of Nigeria",
      "url": "https://faan.gov.ng/"
    },
    {
      "label": "IATA passenger guidance",
      "url": "https://www.iata.org/en/programs/passenger/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Check your airline's check-in deadline and arrive early, especially for international flights."
    },
    {
      "heading": "Step 2",
      "body": "Keep passport, visa, ticket and any health documents in hand luggage, not checked bags."
    },
    {
      "heading": "Step 3",
      "body": "Weigh bags at home, remove prohibited items and keep liquids and electronics easy to reach for security."
    },
    {
      "heading": "Step 4",
      "body": "After check-in, confirm gate and boarding time on screens and go through security promptly."
    }
  ],
  "notes": [
    "Boarding gates can change; keep checking airport screens and airline messages."
  ],
  "faqs": [
    {
      "q": "When does check-in close?",
      "a": "It varies by airline and route — your booking confirmation states the deadline."
    },
    {
      "q": "Can I check in online?",
      "a": "Often yes, but document checks may still be required at the airport."
    }
  ],
  "related": [
    "pack-luggage-and-check-baggage-rules",
    "check-flight-status",
    "book-flight-in-nigeria"
  ]
},
{
  "slug": "pack-luggage-and-check-baggage-rules",
  "title": "How to Pack Luggage and Check Baggage Rules",
  "category": "Travel",
  "summary": "Pack within weight and size limits, protect valuables and avoid prohibited items in checked and cabin bags.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "IATA baggage guidance",
      "url": "https://www.iata.org/en/programs/ops-infra/baggage/"
    },
    {
      "label": "FAAN Nigeria",
      "url": "https://faan.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Read your ticket's cabin and checked baggage allowance, including weight and dimensions."
    },
    {
      "heading": "Step 2",
      "body": "Put medicines, documents, chargers, valuables and a change of clothes in your cabin bag."
    },
    {
      "heading": "Step 3",
      "body": "Check prohibited items rules for liquids, batteries, sharp objects and flammables before packing."
    },
    {
      "heading": "Step 4",
      "body": "Weigh bags at home, label them inside and out, and photograph contents for reference."
    }
  ],
  "notes": [
    "Lithium batteries and power banks usually belong in cabin baggage, subject to airline limits."
  ],
  "faqs": [
    {
      "q": "What if my bag is overweight?",
      "a": "Remove items or pay excess fees; repacking at the counter costs time and money."
    },
    {
      "q": "Should I lock checked bags?",
      "a": "Use approved locks where required and keep valuables with you."
    }
  ],
  "related": [
    "airport-check-in-without-stress",
    "book-flight-in-nigeria",
    "what-to-do-if-your-flight-is-delayed"
  ]
},
{
  "slug": "book-hotel-safely-online",
  "title": "How to Book a Hotel Safely Online",
  "category": "Travel",
  "summary": "Compare total price, location, cancellation terms and reviews, and avoid fake booking sites.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "FTC travel guidance",
      "url": "https://consumer.ftc.gov/articles/travel-scams"
    },
    {
      "label": "Nigeria Tourism Development Authority",
      "url": "https://ntda.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Book through the hotel's official site or a well-known platform you reached independently, not a random ad link."
    },
    {
      "heading": "Step 2",
      "body": "Compare the full price including taxes, service charges, breakfast, parking and cancellation terms."
    },
    {
      "heading": "Step 3",
      "body": "Read recent reviews for cleanliness, safety, noise and whether photos match reality."
    },
    {
      "heading": "Step 4",
      "body": "Save the confirmation, address and contact number offline, and confirm late-arrival arrangements."
    }
  ],
  "notes": [
    "Never pay by untraceable transfer to a personal account for a hotel you cannot verify."
  ],
  "faqs": [
    {
      "q": "Why is the final price higher?",
      "a": "Taxes and fees may be added late; compare totals, not headline rates."
    },
    {
      "q": "Can I cancel free?",
      "a": "Only if your rate says so; screenshot the cancellation policy."
    }
  ],
  "related": [
    "apply-for-visa-general-steps",
    "choose-travel-insurance",
    "airport-check-in-without-stress"
  ]
},
{
  "slug": "what-to-do-if-your-flight-is-delayed",
  "title": "What to Do If Your Flight Is Delayed",
  "category": "Travel",
  "summary": "Handle delays calmly: confirm status, protect connections, ask about care and keep receipts.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "Nigerian Civil Aviation Authority",
      "url": "https://ncaa.gov.ng/"
    },
    {
      "label": "IATA passenger guidance",
      "url": "https://www.iata.org/en/programs/passenger/"
    }
  ],
  "steps": [
    {
      "heading": "Step 1",
      "body": "Check the airline app, airport screens and messages for the new departure time and reason."
    },
    {
      "heading": "Step 2",
      "body": "If you have a connection, ask the airline desk about rebooking before leaving the airport."
    },
    {
      "heading": "Step 3",
      "body": "Ask what meals, hotel or transport the airline provides under its policy and applicable rules."
    },
    {
      "heading": "Step 4",
      "body": "Keep boarding passes, receipts and delay notices if you later claim expenses or compensation."
    }
  ],
  "notes": [
    "Do not leave the airport without confirming whether you must stay for rebooking or baggage."
  ],
  "faqs": [
    {
      "q": "Who pays for a hotel overnight?",
      "a": "It depends on cause, airline policy and local rules; ask and get the answer in writing."
    },
    {
      "q": "Should I book another airline myself?",
      "a": "Check refund and rebooking options first to avoid losing your original ticket value."
    }
  ],
  "related": [
    "check-flight-status",
    "airport-check-in-without-stress",
    "pack-luggage-and-check-baggage-rules"
  ]
},
{
  "slug": "check-how-to-guide-sources-safely",
  "title": "How to Check a Guide Against Official Sources",
  "category": "Tech & Tools",
  "summary": "Verify any online guide on the official website before you pay money or share personal details.",
  "checked": "1 January 2027",
  "sources": [
    {
      "label": "NITDA Nigeria",
      "url": "https://nitda.gov.ng/"
    }
  ],
  "steps": [
    {
      "heading": "Find the official site",
      "body": "Type the agency or company name yourself and open its official domain, not a link sent by a stranger."
    },
    {
      "heading": "Compare the steps",
      "body": "Check that the portal name, documents and process in the guide match what the official site shows today."
    },
    {
      "heading": "Confirm charges there",
      "body": "Only trust fees, codes and deadlines shown on the official page or inside your own account."
    },
    {
      "heading": "Stop if asked for secrets",
      "body": "Leave any page that asks for your PIN, OTP, password or BVN to 'verify' you."
    }
  ],
  "notes": [
    "Official pages change; the date checked on each FideTV guide tells you when steps were last compared."
  ],
  "faqs": [
    {
      "q": "A site looks official but the address is strange. What should I do?",
      "a": "Close it and type the known official address yourself."
    },
    {
      "q": "Someone offers to fast-track it for a fee. Is that safe?",
      "a": "Treat it as a scam risk and use the official channel only."
    }
  ],
  "related": [
    "recover-gmail-account"
  ]
}
];
