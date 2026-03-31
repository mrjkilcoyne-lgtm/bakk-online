import { Guide } from '@/types/database'

export const SEED_GUIDES: Guide[] = [
  {
    id: 'uk-banking-001',
    country: 'UK',
    category: 'Banking & Credit',
    title: 'How to Open a UK Bank Account as a Commonwealth Citizen',
    difficulty: 'essential',
    sort_order: 1,
    created_at: '2024-01-01T00:00:00Z',
    content: `## Opening Your First UK Bank Account

Getting a UK bank account is one of the first things you should do after arriving. You will need it for receiving wages, paying rent, and building a financial identity. The good news: it is much easier than it used to be.

### Which Banks to Try First

**Digital banks (easiest, no proof of address needed):**
- **Monzo** -- download the app, verify your passport or BRP, and you can have a working account with a sort code and account number within 24 hours. No proof of address required to open.
- **Starling Bank** -- similar to Monzo, fully app-based, accepts passport and visa as ID. Excellent for international transfers with low fees.

**High street banks (harder but sometimes preferred by landlords/employers):**
- **HSBC** -- has a specific account for newcomers to the UK. You can start the application online before you arrive. You will need your passport, visa or BRP, and a letter confirming your UK address (even a hostel or temporary address works).
- **Barclays** and **Lloyds** -- both accept BRP as ID. Expect to book an appointment in-branch. Bring your passport, BRP, and any proof of address you have (a tenancy agreement, utility bill, or even a letter from your employer).

### Documents You Need

At minimum, you will need:
- **Passport** (valid, not expired)
- **Visa or BRP** (Biometric Residence Permit)
- **Proof of UK address** -- this is the tricky part. If you do not have a utility bill yet, try a letter from your employer, university, or temporary accommodation provider. Digital banks skip this requirement entirely.

### Building Your UK Credit History

Your credit history from home does **not** transfer to the UK. You start from zero. Here is how to build it:

1. **Register on the electoral roll** -- even if you cannot vote in general elections, Commonwealth citizens can register and vote in local elections. This is the single biggest boost to your credit score. Register at gov.uk/register-to-vote.
2. **Get a credit builder card** -- once your bank account is running, apply for a credit builder card from Aqua, Vanquis, or Capital One. Spend a small amount each month and pay it off in full by direct debit.
3. **Pay bills by direct debit** -- regular payments to phone contracts, utilities, and subscriptions all build your credit file.
4. **Check your credit report** -- sign up for free at ClearScore, Credit Karma, or Experian. Monitor your score and dispute any errors.

### Common Pitfalls

- **Do not apply to too many banks at once.** Each application can leave a hard search on your credit file. Start with one digital bank and one high street bank.
- **Avoid payday lenders.** Even if you are short on cash early on, these will damage your credit file.
- **Set up a direct debit for your credit card.** Missing a payment, even by one day, will hurt your score significantly.
- **Keep your old bank account from home open** for at least six months. You may need it for receiving transfers or as a backup.

### Transferring Money to the UK

Avoid using your home bank for international transfers -- the fees are terrible. Use **Wise** (formerly TransferWise) or **OFX** for the best exchange rates and lowest fees. Both integrate directly with UK bank accounts.`,
  },
  {
    id: 'uk-healthcare-001',
    country: 'UK',
    category: 'Healthcare',
    title: 'Registering with the NHS as a New Arrival',
    difficulty: 'essential',
    sort_order: 1,
    created_at: '2024-01-01T00:00:00Z',
    content: `## Getting Set Up with the NHS

The National Health Service provides healthcare that is free at the point of use for UK residents. If you are on a visa longer than six months and have paid the Immigration Health Surcharge (IHS) as part of your visa application, you are entitled to full NHS care.

### Registering with a GP (General Practitioner)

Your GP is your gateway to the entire NHS. You need to register with one as soon as possible.

1. **Find a GP near you** -- search at nhs.uk/service-search/find-a-gp. Choose one close to your home or workplace.
2. **Walk in or call to register.** You do not need proof of address or immigration status to register. GPs are not allowed to turn you away for lack of documents, but bringing your passport and BRP will speed things up.
3. **Fill in a GMS1 form** -- the practice will give you this. It asks for basic details: name, date of birth, address, previous GP if applicable.
4. **You will receive an NHS number** -- this is your unique identifier in the system. If you have had NHS treatment before, you may already have one. Your GP practice can look it up.

### How to See a Doctor

- **Book an appointment** by calling your GP surgery, usually from 8am. Many practices now offer online booking through the NHS App or their website.
- **Same-day urgent appointments** are usually available if you call early in the morning. If none are free, the receptionist may offer a telephone consultation.
- **NHS 111** -- for non-emergency medical advice, call 111 (free, 24/7) or visit 111.nhs.uk. They can direct you to the right service: pharmacy, GP, walk-in centre, or A&E.

### Prescriptions

- Prescriptions in England cost **£9.90 per item** (2024/25 rate). In Scotland, Wales, and Northern Ireland, prescriptions are free.
- If you take regular medication, buy a **Prescription Prepayment Certificate (PPC)**: £31.25 for 3 months or £111.60 for 12 months. It pays for itself after 4 items per quarter.
- Order PPCs at nhsbsa.nhs.uk/ppc or by calling 0300 330 1341.
- Some people get free prescriptions: if you are pregnant, under 16, over 60, on certain benefits, or have specific medical conditions. Check the full list on the NHS website.

### Dental Care

NHS dental treatment is **not free** for most adults, but it is heavily subsidised:
- **Band 1** (check-up, X-rays, scale and polish): £26.80
- **Band 2** (fillings, extractions, root canal): £73.50
- **Band 3** (crowns, dentures, bridges): £319.10

Finding an NHS dentist can be difficult -- many have full patient lists. Search at nhs.uk/service-search/find-a-dentist and call around. If you cannot find one, call NHS 111 for help. Private dentists are widely available but significantly more expensive.

### Mental Health

- Your GP is the first point of contact for mental health support. They can refer you to NHS talking therapies (counselling and CBT).
- You can also **self-refer** to NHS talking therapies without seeing a GP first. Search "NHS talking therapies" plus your area.
- In a mental health crisis, call 116 123 (Samaritans, free, 24/7) or go to A&E.

### A&E (Accident & Emergency)

For life-threatening emergencies, call **999** or go directly to A&E. A&E is for genuine emergencies: chest pain, heavy bleeding, suspected stroke, serious injuries, breathing difficulties. For everything else, use 111, your GP, or a pharmacy first.`,
  },
  {
    id: 'uk-housing-001',
    country: 'UK',
    category: 'Housing',
    title: 'Finding a Home Without a UK Guarantor',
    difficulty: 'essential',
    sort_order: 1,
    created_at: '2024-01-01T00:00:00Z',
    content: `## Renting in the UK Without a Guarantor

The biggest challenge for newcomers to the UK rental market is the guarantor requirement. Most landlords and letting agents ask for a UK-based guarantor -- someone who owns property in the UK and agrees to cover your rent if you default. As a new arrival, you almost certainly will not have one.

### Alternatives to a UK Guarantor

**Guarantor services (paid):**
- **Housing Hand** -- acts as your guarantor for a fee, typically around 3-5% of your annual rent. You apply online and they assess your employment and visa status.
- **Guarantor My Rent** -- similar service. Accepts most visa types and employed renters.
- **UK Guarantor** -- another option; compare fees before committing.

**Other strategies:**
- **Offer to pay 3-6 months rent upfront.** Many landlords will waive the guarantor requirement if you can demonstrate financial security this way. Get the agreement in writing.
- **Provide a reference from your overseas employer or landlord.** Not all agents accept these, but some will.
- **Use a relocation agent.** If your employer provides relocation support, use it. They often have relationships with landlords who are used to working with international tenants.

### Understanding Your Deposit

Your deposit is protected by law. Your landlord **must** place it in a government-approved scheme within 30 days:
- **DPS** (Deposit Protection Service) -- free custodial scheme
- **MyDeposits** -- custodial or insured options
- **TDS** (Tenancy Deposit Scheme) -- custodial or insured options

If your landlord does not protect your deposit, they cannot legally evict you under Section 21, and you may be entitled to compensation of 1-3 times the deposit amount.

Your deposit is capped at **5 weeks' rent** (for annual rent under £50,000). Letting agent fees to tenants are banned in England.

### Council Tax

Council tax is a local tax based on the value of your property. You **must** register and pay it -- it is not optional.

- **Bands run from A to H.** Band D is the reference point; a typical Band D bill is between £1,500 and £2,200 per year depending on your area.
- **Single person discount:** If you live alone, you get 25% off. Apply through your local council website.
- **Student exemption:** Full-time students are exempt. If all occupants are students, the property is exempt entirely.
- **Payment:** Usually paid in 10 monthly instalments (April to January), but you can request to spread it over 12 months.

### Know Your Rights as a Tenant

- Your landlord must give you at least **2 months' notice** to end your tenancy (Section 21) or prove grounds for eviction (Section 8). Recent reforms are abolishing Section 21 "no fault" evictions.
- Your landlord is responsible for **structural repairs, heating, hot water, and gas/electrical safety.** They must provide a Gas Safety Certificate and an Energy Performance Certificate.
- If your landlord is not meeting their obligations, contact **Shelter** (shelter.org.uk or call 0808 800 4444). They provide free housing advice and are excellent.
- **Shelter's website** has template letters for common disputes: deposit return, disrepair, harassment.

### Where to Search for Properties

- **Rightmove** and **Zoopla** -- the two biggest property listing sites in the UK.
- **OpenRent** -- landlords list directly, so no agent fees and often more flexible on guarantor requirements.
- **SpareRoom** -- for house shares and rooms in shared houses. A good way to keep costs down and meet people.

### Tips for Viewings

- Book viewings quickly. Good properties go fast, especially in London.
- Bring your documents to the viewing: passport, BRP, proof of employment or offer letter, bank statements, previous landlord reference.
- Take photos of everything during the viewing and the move-in inspection. This protects your deposit at the end of the tenancy.`,
  },
  {
    id: 'uk-transport-001',
    country: 'UK',
    category: 'Transport',
    title: 'Getting Around in the UK',
    difficulty: 'essential',
    sort_order: 1,
    created_at: '2024-01-01T00:00:00Z',
    content: `## Transport in the UK

Getting around in the UK without a car is entirely possible, especially in cities. Public transport networks are extensive, and cycling infrastructure is improving. Here is everything you need to know.

### Exchanging Your Driving Licence

Whether you can exchange your overseas licence depends on which country issued it:

**Designated countries (direct exchange, no UK test needed):**
Australia, Canada, and New Zealand are all designated countries. You can exchange your licence directly for a UK one. Apply at gov.uk/exchange-foreign-driving-licence. You will need your current licence, a passport photo, your BRP, and a fee of £43. Processing takes around 3 weeks.

**Important:** You can drive on your overseas licence for **12 months** after becoming a UK resident. After that, you must have a UK licence. Do not wait until the last minute to apply for the exchange.

**Non-designated countries:** You will need to pass the UK driving theory test and practical driving test. Book at gov.uk/book-driving-test.

### London Transport

**Oyster card and contactless:** You do not actually need an Oyster card anymore. Any contactless bank card (Visa, Mastercard, Amex) works on all TfL services: Tube, buses, Overground, DLR, and most National Rail services within London. Fares are capped daily and weekly at the same rates as a Travelcard.

If you prefer a separate card, get an Oyster card from any Tube station (£7 refundable deposit) and top it up as needed.

**Key tips for London:**
- **Buses are £1.75 per journey** (2024/25), with a daily cap of £5.25. Unlimited bus hopping within 1 hour of your first tap for the same £1.75.
- **The Tube** costs £2.80-£6.70 per journey depending on zones and time (peak vs off-peak). Avoid zones 1-2 during peak hours (06:30-09:30 and 16:00-19:00) to save money.
- **Get the TfL Go app** for journey planning and real-time updates.

### Railcards (Save 1/3 on Train Fares)

Railcards cost £30 per year and save you a third on most rail fares across the UK:

- **16-25 Railcard** -- for anyone aged 16-25, or mature students in full-time education.
- **26-30 Railcard** -- for anyone aged 26-30. Only available as a digital card.
- **Two Together Railcard** -- for two named adults who always travel together. Great for couples.
- **Family & Friends Railcard** -- up to 4 adults get 1/3 off and up to 4 children get 60% off.
- **Network Railcard** -- 1/3 off in London and the South East (off-peak only).

Buy railcards at railcard.co.uk or at staffed stations. You can also load a 16-25 or 26-30 Railcard onto your Oyster card for discounted TfL fares.

### Trains Outside London

- **Book in advance** for the cheapest fares. Tickets go on sale 6-12 weeks ahead. Use **Trainline** or **National Rail** (nationalrail.co.uk) to compare prices.
- **Off-peak and super off-peak tickets** are significantly cheaper than anytime fares. Off-peak usually means avoiding weekday morning rush.
- **Season tickets** make sense if you commute daily. Your employer may offer a season ticket loan (interest-free).

### Cycling

Many UK cities have cycle hire schemes: Santander Cycles in London (£1.65 per 30 mins), similar schemes in Manchester, Bristol, Edinburgh, and others. The **Cycle to Work scheme** lets you buy a bike tax-free through your employer -- a saving of 25-39%.

### Car Insurance

If you plan to drive, be aware that **UK car insurance without UK no-claims bonus is very expensive** -- often £1,500-£3,000+ per year for newcomers. Some tips:

- **Some insurers accept overseas no-claims bonus.** Direct Line, Admiral, and LV= have all been reported to accept NCB from Australia, Canada, and New Zealand. Get a letter from your previous insurer confirming your claims history.
- **Telematics (black box) policies** can be cheaper for new UK drivers. Insurers monitor your driving and adjust premiums based on how you drive.
- **Compare prices** at GoCompare, CompareTheMarket, or MoneySupermarket. Do not just accept the first quote.`,
  },
  {
    id: 'uk-employment-001',
    country: 'UK',
    category: 'Employment',
    title: 'Working in the UK: NI Number, Tax, and Your Rights',
    difficulty: 'essential',
    sort_order: 1,
    created_at: '2024-01-01T00:00:00Z',
    content: `## Getting Started with Work in the UK

You can start working in the UK as soon as your visa allows it -- you do not need to wait for a National Insurance number. But getting set up properly from day one will save you money and hassle.

### Getting a National Insurance (NI) Number

Your NI number is your unique tax and benefits identifier. You need one to ensure you pay the correct amount of tax and to access benefits and the state pension.

**How to apply:**
- **Apply online** at gov.uk/apply-national-insurance-number. This is the quickest route since 2024.
- You can also **call 0800 141 2075** (Textphone: 0800 141 2438) -- Monday to Friday, 8am to 6pm.
- You will need to prove your identity. HMRC may ask you to attend an interview at a Jobcentre Plus, but increasingly the process is handled entirely online or by post.
- Processing takes **approximately 4-8 weeks.** You will receive your NI number by post.

**Important:** You can legally start work without an NI number. Give your employer your name, address, and date of birth, and they will set up your payroll on an emergency tax code. Once you receive your NI number, give it to your employer and HMRC will reconcile your tax.

### Right to Work Documents

Your employer is legally required to check your right to work in the UK before you start. You will need to provide one of:
- **Share code** from the Home Office online service (gov.uk/prove-right-to-work) -- this is the modern way and what most employers prefer.
- **BRP (Biometric Residence Permit)** -- your physical card.
- **Passport** with visa stamp (less common now).

### Understanding Your Tax Code

When you get your first payslip, you will see a tax code. The standard tax code is **1257L**, which means you can earn £12,570 per year tax-free (your personal allowance).

**Common codes to know:**
- **1257L** -- standard code, most employees have this.
- **BR** -- all income taxed at basic rate (20%). Usually means HMRC thinks you have another job. If this is wrong, call HMRC.
- **0T** -- no personal allowance. Often an emergency tax code applied when your employer does not have your NI number yet. This will be corrected once your details are on file.

If you think your tax code is wrong, call HMRC on **0300 200 3300** or check and update it through your Personal Tax Account at gov.uk/personal-tax-account.

### PAYE vs Self-Assessment

- **PAYE (Pay As You Earn):** If you are employed, your employer deducts tax and National Insurance before paying you. You do not normally need to do anything else.
- **Self-Assessment:** If you are self-employed, a company director, or have additional income (rental, overseas, over £150,000), you must file a Self-Assessment tax return by 31 January each year. Register at gov.uk/register-for-self-assessment.

### Your Workplace Rights

UK employment law provides strong protections from day one:

- **National Minimum Wage (2024/25):** £11.44 per hour (age 21+), £8.60 (18-20), £6.40 (under 18).
- **Holiday allowance:** Minimum 28 days per year (including bank holidays) for full-time workers. This is pro-rated for part-time.
- **Sick pay:** Statutory Sick Pay (SSP) is £116.75 per week for up to 28 weeks. Many employers offer more generous sick pay schemes.
- **Notice period:** Minimum 1 week after 1 month of employment, increasing by 1 week per year of service up to 12 weeks.
- **Unfair dismissal protection:** After 2 years of continuous employment, you are protected against unfair dismissal.
- **Discrimination protection:** Protected from day one. It is illegal to discriminate based on race, nationality, sex, disability, religion, age, sexual orientation, or pregnancy.

### Finding Work

**Major job sites:**
- **Indeed** (indeed.co.uk) -- largest job board, good for all sectors.
- **LinkedIn** -- essential for professional and white-collar roles. Make your profile visible to UK recruiters.
- **Reed** (reed.co.uk) -- strong for permanent and contract roles.
- **Totaljobs** -- good general job board.
- **Civil Service Jobs** (civilservicejobs.service.gov.uk) -- if you are eligible for public sector roles.

**Sector-specific:** NHS Jobs for healthcare, Tes for teaching, CWJobs for IT, Caterer for hospitality.

**Recruitment agencies** are widely used in the UK, especially for temporary and contract work. Register with several in your sector. They do not charge you -- they are paid by the employer.`,
  },
]
