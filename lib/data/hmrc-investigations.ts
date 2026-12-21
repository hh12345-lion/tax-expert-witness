import type { FAQ } from "@/lib/schema";
import type { ContentSection } from "@/lib/data/tax-dispute-types";

export type HmrcInvestigation = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  paragraphs: string[];
  faqs: FAQ[];
  sections?: ContentSection[];
  relatedDispute?: { label: string; href: string };
  relatedService: { label: string; href: string };
};

export const hmrcInvestigations: HmrcInvestigation[] = [
  {
    slug: "code-of-practice-8-cop8",
    title: "Code of Practice 8 (COP8): Tax Expert Witness Support UK",
    shortTitle: "Code of Practice 8 (COP8)",
    metaTitle: "Code of Practice 8 (COP8) Tax Expert Witness Support UK",
    metaDescription:
      "Expert witness support for UK COP8 civil fraud investigations, methodology review, forensic reconstruction challenge, and settlement negotiation.",
    paragraphs: [
      "COP8 (Code of Practice 8) is HMRC's civil investigation of fraud procedure, used where HMRC suspects serious tax fraud but proposes a civil rather than criminal settlement. Expert witnesses review HMRC's financial reconstruction, challenge the methodology where incorrect, and produce independent technical analysis of the correct tax position.",
      "A standard HMRC enquiry under s9A TMA 1970 is an enquiry into a tax return, triggered randomly or by a risk factor. COP8 is specifically for suspected fraud, it carries greater gravity, HMRC has wider powers, and the resolution process typically involves a detailed disclosure and negotiated settlement of the underpaid tax.",
      "Early expert instruction in COP8 investigations allows the taxpayer's advisers to understand the strength of HMRC's reconstruction before engaging in settlement negotiations, and to challenge methodology failures that could significantly reduce the settlement figure.",
    ],
    faqs: [
      {
        question: "What is COP8 and when is expert evidence needed?",
        answer:
          "COP8 (Code of Practice 8) is HMRC's civil investigation of fraud procedure, used where HMRC suspects serious tax fraud but proposes a civil rather than criminal settlement. Expert witnesses review HMRC's financial reconstruction, challenge the methodology where incorrect, and produce independent technical analysis of the correct tax position.",
      },
      {
        question: "How does COP8 differ from a standard HMRC enquiry?",
        answer:
          "A standard HMRC enquiry under s9A TMA 1970 is an enquiry into a tax return, triggered randomly or by a risk factor. COP8 is specifically for suspected fraud, it carries greater gravity, HMRC has wider powers, and the resolution process typically involves a detailed disclosure and negotiated settlement of the underpaid tax.",
      },
    ],
    relatedDispute: { label: "HMRC Business Records Reconstruction", href: "/tax-dispute-types/hmrc-business-records-reconstruction" },
    relatedService: { label: "COP8 / COP9 Expert Support", href: "/services/cop8-cop9-support" },
  },
  {
    slug: "code-of-practice-9-cop9",
    title: "Code of Practice 9 (COP9): Tax Expert Witness Support UK",
    shortTitle: "Code of Practice 9 (COP9)",
    // Previous metaTitle: "Code of Practice 9 (COP9) Tax Expert Witness Support UK | CDF"
    metaTitle: "COP9 & the Contractual Disclosure Facility (CDF)",
    metaDescription:
      "Expert witness support for UK COP9 investigations, Contractual Disclosure Facility, full disclosure review, and 2025 to 2026 methodology debate.",
    paragraphs: [
      // Previous: "COP9 (Code of Practice 9) is HMRC's most serious civil investigation procedure, the Contractual Disclosure Facility (CDF). HMRC offers the taxpayer civil settlement in exchange for full disclosure of all deliberate tax fraud. Refusal leads to criminal investigation. Tax expert witnesses assist by reviewing the financial records before disclosure, ensuring the disclosure is complete and accurate.",
      "COP9 (Code of Practice 9) is the procedure HMRC uses where it suspects tax fraud, through the Contractual Disclosure Facility (CDF). HMRC offers the taxpayer a civil investigation in exchange for a full disclosure of deliberate behaviour. If the offer is rejected, HMRC may begin a criminal investigation. Tax expert witnesses assist by reviewing the financial records before disclosure, helping to make the disclosure complete and accurate.",
      "There is increasing debate in the tax disputes community about whether HMRC is shifting its approach to COP9 investigations in 2025 to 2026, with some practitioners observing changes in how HMRC is applying the process and considering whether the criminal route is more appropriate in certain cases.",
      "Independent forensic review before COP9 disclosure is essential. The tax expert witness reviews HMRC's preliminary reconstruction, challenges methodology where appropriate, and ensures the taxpayer's disclosure accurately reflects the correct tax position, protecting against both under-disclosure and over-disclosure.",
    ],
    faqs: [
      {
        question: "What is COP9 and what does it require?",
        // Previous answer said "Refusal leads to criminal investigation"; HMRC's code says it "may" begin one.
        answer:
          "COP9 (Code of Practice 9) is the procedure HMRC uses where it suspects tax fraud. It offers the Contractual Disclosure Facility (CDF): a civil investigation in exchange for a full disclosure of deliberate behaviour. If the offer is rejected or not answered within 60 days, HMRC may begin a criminal investigation.",
      },
      {
        question: "How long do you have to accept a CDF offer?",
        answer:
          "60 days from the date the offer is received. The acceptance letter and the Outline Disclosure must both be returned within that period.",
      },
      {
        question: "Does the Contractual Disclosure Facility protect against prosecution?",
        answer:
          "Where deliberate behaviour is disclosed, HMRC undertakes not to begin a criminal investigation into the suspected fraud connected with the disclosed behaviour. The protection does not cover anything left out of the disclosure, false statements or documents, or action by other bodies such as the police.",
      },
      {
        question: "Can you ask HMRC for a CDF before it contacts you?",
        answer:
          "Yes. HMRC publishes form CDF1 for taxpayers who want to be considered for a Contractual Disclosure Facility arrangement to disclose tax fraud.",
      },
      {
        question: "Is HMRC shifting its COP9 approach in 2025 to 2026?",
        answer:
          "There is increasing debate in the tax disputes community about whether HMRC is shifting its approach to COP9 investigations, with some practitioners observing changes in how HMRC is applying the process and considering whether the criminal route is more appropriate in certain cases. Expert witnesses with COP9 experience can assist in navigating this evolving landscape.",
      },
    ],
    // Added 2026-12-21 from Keyword Planner and Search Console data.
    sections: [
      {
        heading: "How the Contractual Disclosure Facility works",
        paragraphs: [
          "HMRC's published Code of Practice 9 gives the taxpayer 60 days from receiving the CDF offer to accept or reject it. Accepting means returning a signed acceptance letter and an Outline Disclosure within the same 60 days. If HMRC hears nothing within 60 days, it treats the offer as rejected and may begin a criminal investigation.",
          "The Outline Disclosure must admit deliberate behaviour and describe it. It does not need precise figures at that stage. A Formal Disclosure follows within an agreed period, setting out all deliberate and non-deliberate irregularities, supported by certificates, and the taxpayer pays the tax, interest and penalties due.",
          "Where deliberate behaviour is disclosed, HMRC undertakes not to begin a criminal investigation into the suspected fraud connected with that disclosed behaviour. That protection does not extend to matters left out of the disclosure, to false statements or documents, or to other bodies such as the police.",
          "A taxpayer who has not been contacted by HMRC can ask to be considered for a CDF using form CDF1.",
        ],
      },
      {
        heading: "Where an independent tax expert fits",
        paragraphs: [
          "The adviser who runs the disclosure acts for the taxpayer. An independent tax expert witness plays a different role: reviewing the tax calculations behind the disclosure or HMRC's figures, and, if the matter later reaches the tribunal or a court, giving evidence whose duty is to the tribunal or court.",
          "Disputes after a COP9 case most often concern the amount of tax, the years affected, the behaviour category used for penalties, or HMRC's reconstruction of income. These are the areas where independent technical tax evidence is most useful.",
        ],
      },
    ],
    relatedDispute: { label: "POCA Tax Fraud Proceedings", href: "/tax-dispute-types/poca-tax-fraud-proceedings" },
    relatedService: { label: "COP8 / COP9 Expert Support", href: "/services/cop8-cop9-support" },
  },
  {
    slug: "mtic-vat-fraud-investigation",
    title: "MTIC VAT Fraud Investigation: Tax Expert Witness UK",
    shortTitle: "MTIC VAT Fraud Investigation",
    metaTitle: "MTIC VAT Fraud Investigation Tax Expert Witness UK",
    metaDescription:
      "Expert witness support for UK MTIC VAT fraud investigations, input tax denial, knowledge test evidence, and due diligence review.",
    paragraphs: [
      "MTIC VAT fraud investigations involve HMRC tracing transaction chains to identify businesses connected to missing trader fraud and denying input tax where the knowledge test is met. The investigation procedure involves extensive document requests, transaction tracing, and assessment of the taxpayer's due diligence procedures.",
      // Previous (outcome claim that cannot be verified): "Tax expert witnesses analyse the due diligence conducted by the taxpayer, assess red flags in the transaction chain, and determine whether the knowledge test under Mobilx v HMRC [2010] is satisfied. Expert evidence on the knowledge test has achieved significant successes, including cancellation of VAT assessments exceeding £1.3 million.",
      "Tax expert witnesses analyse the due diligence conducted by the taxpayer, the features of the transaction chain, and the commercial context, so the tribunal can decide whether the knowledge test under Mobilx v HMRC [2010] is satisfied. Our MTIC fraud page, linked below, explains how missing trader and carousel fraud work.",
      "Early expert instruction during the investigation phase, before assessments are finalised, can inform representations that prevent assessments being raised or reduce their scope. Where assessments have been raised, expert evidence is essential for FTT appeal proceedings.",
    ],
    faqs: [
      {
        question: "What happens during an MTIC VAT fraud investigation?",
        answer:
          "HMRC traces transaction chains to identify businesses connected to missing trader fraud. The investigation involves document requests, transaction tracing, and assessment of due diligence procedures. Input tax is denied where HMRC can demonstrate actual or constructive knowledge of the fraud connection under the Mobilx v HMRC [2010] knowledge test.",
      },
      {
        question: "How does expert evidence help during an MTIC investigation?",
        // Previous answer ended: "Expert evidence combined with strong written representations has resulted in HMRC cancelling assessments and penalties entirely."
        answer:
          "The tax expert analyses the due diligence conducted, the features of the transaction chain, and the commercial context. Early expert instruction can inform representations before assessments are finalised.",
      },
    ],
    relatedDispute: { label: "VAT MTIC Fraud Disputes", href: "/tax-dispute-types/vat-mtic-fraud-disputes" },
    relatedService: { label: "VAT Dispute Expert Evidence", href: "/services/vat-dispute-evidence" },
  },
  {
    slug: "transfer-pricing-enquiry",
    title: "HMRC Transfer Pricing Enquiry: Tax Expert Witness UK",
    shortTitle: "Transfer Pricing Enquiry",
    metaTitle: "HMRC Transfer Pricing Enquiry Tax Expert Witness UK",
    metaDescription:
      "Expert witness support for UK HMRC transfer pricing enquiries, documentation review, arm's length analysis, and 2025 enforcement.",
    paragraphs: [
      "HMRC transfer pricing enquiries investigate whether transactions between connected parties were priced at arm's length. The enquiry procedure involves requests for transfer pricing documentation, functional analysis, and comparables data. HMRC's transfer pricing yield increased dramatically in 2025 through more sophisticated enforcement and broader transaction targeting.",
      "Tax expert witnesses review the transfer pricing documentation, assess the method selection and comparables analysis, and produce independent arm's length opinions. Where HMRC proposes adjustments, the expert can challenge the methodology and produce counter-analysis supporting the taxpayer's original pricing.",
      "Advance Pricing Agreements (APAs) can provide certainty for future transactions, but disputes over historical pricing remain common. Expert evidence on arm's length pricing is the primary tool for challenging HMRC adjustments in both enquiry settlement and FTT proceedings.",
    ],
    faqs: [
      {
        question: "What does an HMRC transfer pricing enquiry involve?",
        answer:
          "HMRC requests transfer pricing documentation, functional analysis, and comparables data to assess whether related-party transactions were priced at arm's length. Where adjustments are proposed, the taxpayer must demonstrate the original pricing was correct or negotiate a settlement based on revised analysis.",
      },
      {
        question: "Why is expert evidence critical in transfer pricing enquiries?",
        answer:
          "With HMRC's transfer pricing enforcement increasing significantly in 2025, independent expert evidence on arm's length pricing is essential. The expert reviews method selection, comparables, and functional analysis, producing counter-opinions that challenge HMRC adjustments and support settlement negotiations or FTT proceedings.",
      },
    ],
    relatedDispute: { label: "Transfer Pricing Disputes", href: "/tax-dispute-types/transfer-pricing-disputes" },
    relatedService: { label: "Transfer Pricing Expert Evidence", href: "/services/transfer-pricing-evidence" },
  },
  {
    slug: "hmrc-criminal-investigation",
    title: "HMRC Criminal Investigation: Tax Expert Witness UK",
    shortTitle: "HMRC Criminal Investigation",
    // Previous metaTitle: "HMRC Criminal Investigation Tax Expert Witness UK | CrPR Part 33"
    // (expert evidence is Part 19 of the Criminal Procedure Rules; Part 33 covers confiscation)
    metaTitle: "HMRC Criminal Investigation: Tax Fraud Expert Witness",
    metaDescription:
      "Tax fraud expert witness evidence for HMRC criminal investigations and prosecutions: Criminal Procedure Rules Part 19 reports, tax loss analysis and POCA confiscation.",
    paragraphs: [
      "HMRC pursues criminal investigation where the alleged fraud is serious, there is strong evidence, and prosecution is in the public interest, typically involving deliberate, substantial tax evasion. The HMRC Fraud Investigation Service leads criminal investigations. Tax expert witnesses produce reports under Part 19 of the Criminal Procedure Rules addressing the tax analysis behind the prosecution's figures.",
      // Previous wording: "...with tax expert witnesses producing CrPR Part 33 compliant expert reports challenging the prosecution's financial reconstruction."
      "Tax expert witnesses in criminal tax cases work alongside forensic accountants, the forensic accountant addresses the financial numbers while the tax expert addresses the technical tax analysis. This complementary approach is frequently the most effective strategy in complex criminal tax proceedings.",
      "POCA proceedings often run alongside or following criminal tax prosecution, with the benefit calculation relying on the same forensic reconstruction. Expert challenge of HMRC methodology at the criminal stage can also inform POCA benefit arguments.",
    ],
    faqs: [
      {
        question: "When does HMRC pursue criminal investigation rather than civil?",
        // Previous answer referred to "CrPR Part 33 compliant expert reports"; expert evidence is Part 19.
        answer:
          "HMRC pursues criminal investigation where the alleged fraud is serious, there is strong evidence, and prosecution is in the public interest, typically involving deliberate, substantial tax evasion. Tax expert witnesses in criminal tax cases produce reports under Part 19 of the Criminal Procedure Rules.",
      },
      {
        question: "Can a tax expert witness work alongside a forensic accountant in criminal tax proceedings?",
        answer:
          "Yes, and this is frequently the most effective approach. The forensic accountant addresses the financial numbers (the amount of tax evaded based on financial records); the tax expert addresses the technical tax analysis (whether the HMRC assessment of the correct tax position is correct). The two disciplines complement each other.",
      },
    ],
    // Added 2026-12-21 from Keyword Planner and Search Console data.
    sections: [
      {
        heading: "Common tax fraud offences",
        paragraphs: [
          "Tax fraud prosecutions are brought under several offences, including the common law offence of cheating the public revenue, fraudulent evasion of income tax (section 106A of the Taxes Management Act 1970), fraudulent evasion of VAT (section 72 of the Value Added Tax Act 1994), offences under the Fraud Act 2006, and, for companies, the failure to prevent the facilitation of tax evasion under the Criminal Finances Act 2017.",
        ],
      },
      {
        heading: "Expert evidence in a criminal tax trial",
        paragraphs: [
          "Expert evidence in the criminal courts is governed by Part 19 of the Criminal Procedure Rules. Rule 19.2 sets out the expert's duty to the court, which overrides any obligation to the party instructing them, and rule 19.4 lists what the report must contain, including the expert's qualifications, the facts relied on, and a statement that the expert understands and has complied with that duty.",
          "Both the prosecution and the defence may instruct experts, and the court can direct that a single joint expert gives evidence on an issue. A defence tax expert typically reviews whether the prosecution's figures apply the tax rules correctly: whether income has been attributed to the right person and period, whether allowable expenses and reliefs have been considered, and whether the alleged tax loss is supported by the evidence.",
        ],
      },
    ],
    relatedDispute: { label: "POCA Tax Fraud Proceedings", href: "/tax-dispute-types/poca-tax-fraud-proceedings" },
    relatedService: { label: "HMRC Methodology Challenge", href: "/services/hmrc-methodology-challenge" },
  },
];

export function getHmrcInvestigation(slug: string) {
  return hmrcInvestigations.find((h) => h.slug === slug);
}
