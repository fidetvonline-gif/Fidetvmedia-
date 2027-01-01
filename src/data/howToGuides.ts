// How-To guides: original wording, steps checked against official
// sources (linked per guide). Codes/fees appear only where the
// official source states them. Add a guide = add one entry here;
// hub, guide page, search and sitemap pick it up automatically
// (sitemap reads slugs from this file at build time).
export type HowToCategory = 'Money & Banks' | 'Phone & Data' | 'School & JAMB' | 'Government & NIN' | 'Business' | 'Tech & Tools';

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
  'Money & Banks', 'Phone & Data', 'School & JAMB', 'Government & NIN', 'Business', 'Tech & Tools',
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
  }
];
