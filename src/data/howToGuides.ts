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
}
];
