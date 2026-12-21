import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import type { FAQ } from "@/lib/schema";
import { createMetadata } from "@/lib/metadata";

const comparisonFaqs: FAQ[] = [
  {
    question: "Does TaxExpertWitness.co.uk cover non-UK tax disputes?",
    answer:
      "No. This service is limited to United Kingdom tax disputes only, including HMRC investigations and assessments, First-tier Tribunal and Upper Tribunal appeals, and civil proceedings governed by UK tax law. We do not provide expert witness referrals for US, EU, or other non-UK tax jurisdictions.",
  },
  {
    question: "What is the difference between a tax expert witness and a forensic accountant?",
    answer:
      "A forensic accountant focuses on financial numbers, reconstruction, and quantification. A tax expert witness focuses on whether the correct tax analysis was applied, whether HMRC methodology is sound, and what the correct tax treatment should be. Complex HMRC investigations often require both.",
  },
  {
    question: "When should a solicitor instruct a tax expert witness rather than a forensic accountant?",
    answer:
      "Instruct a tax expert witness where the dispute turns on technical tax law, HMRC methodology, tribunal tax analysis, COP8/COP9 technical issues, MTIC knowledge, transfer pricing, or professional negligence standard of care. Instruct a forensic accountant where loss quantification, business valuation, or financial reconstruction is the primary question.",
  },
  // Added 2026-12-21
  {
    question: "Who can act as a tax expert witness?",
    answer:
      "Someone with the specialist tax knowledge and practical experience relevant to the issues in the case, often a Chartered Tax Adviser or chartered accountant with experience in the relevant tax. Formal qualifications help, but the court or tribunal looks at whether the expert's experience matches the questions they are asked to answer.",
  },
  {
    question: "Can my own tax adviser act as my expert witness?",
    answer:
      "It is usually better not to. An expert must be independent and owes their duty to the court or tribunal. An adviser who gave the advice in question, or who acts for you in the dispute, may be seen as lacking independence, which can reduce the weight given to their evidence.",
  },
];

export const metadata = createMetadata({
  // Previous title: "What Is a Tax Expert Witness? | UK Role & Tax Tribunal Standards"
  title: "What Is a Tax Expert Witness? Role, Duties & Reports",
  description:
    "A tax expert witness provides independent technical tax opinions for UK courts and tribunals, challenging HMRC assessments, advising on correct tax treatment, and giving evidence at FTT and Upper Tribunal proceedings.",
  path: "/what-is-a-tax-expert-witness",
});

export default function WhatIsPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(comparisonFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "What Is a Tax Expert Witness?", path: "/what-is-a-tax-expert-witness" },
          ]),
        ]}
      />
      <PageHero
        title="What Is a Tax Expert Witness?"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "What Is a Tax Expert Witness?" },
        ]}
      />
      <section className="py-12 md:py-16">
        <div className="page-container prose-content max-w-3xl min-w-0">
          <h2>Definition</h2>
          <p>
            A tax expert witness is a qualified tax specialist, typically a Chartered Tax Adviser (CTA) or senior tax practitioner, retained to provide an independent expert opinion on technical tax questions in legal proceedings within the United Kingdom. Unlike a forensic accountant who focuses on financial numbers, a tax expert witness focuses on the correct application of UK tax law and HMRC practice to the facts of the case.
          </p>

          <h2>United Kingdom Jurisdiction Only</h2>
          <p>
            Tax expert witnesses instructed through this service address disputes before HMRC, the First-tier Tribunal (Tax Chamber), Upper Tribunal, and UK civil courts. Their expertise applies to UK domestic tax legislation, HMRC guidance, and the procedure rules of the relevant court or tribunal. This does not extend to foreign tax authorities, US federal or state tax courts, or EU tax tribunals outside the United Kingdom.
          </p>

          <h2>Tax Expert Witness vs Forensic Accountant</h2>
          <table>
            <thead>
              <tr>
                <th>Expert</th>
                <th>Primary Question</th>
                <th>Typical Instructions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Forensic accountant</td>
                <td>What are the financial numbers?</td>
                <td>Loss quantification, business valuation, fraud investigation</td>
              </tr>
              <tr>
                <td>Tax expert witness</td>
                <td>Is the tax analysis correct?</td>
                <td>FTT appeals, HMRC methodology challenge, COP8/COP9</td>
              </tr>
              <tr>
                <td>Both together</td>
                <td>Financial numbers + correct tax treatment</td>
                <td>Complex HMRC investigations, POCA with tax element, professional negligence</td>
              </tr>
            </tbody>
          </table>

          <h2>What Tax Expert Witnesses Do</h2>
          <ul>
            <li>Provide independent technical opinion on whether HMRC&apos;s tax analysis is correct</li>
            <li>Challenge HMRC&apos;s reconstruction methodology, including identifying cases where HMRC relied on flawed and untested data, ignored actual circumstances, or did not apply HMRC&apos;s own approved methods</li>
            <li>Advise on the correct tax treatment of a transaction where the law is disputed</li>
            <li>Assess whether a tax adviser&apos;s advice met the required standard of care (professional negligence)</li>
            <li>Give expert evidence before the FTT, Upper Tribunal, and in civil court proceedings</li>
            <li>Produce CPR Part 35 compliant expert reports for tax-related civil claims</li>
          </ul>

          <h2>When Is a Tax Expert Witness Needed?</h2>
          <ul>
            <li>HMRC has issued an assessment based on a disputed technical tax position</li>
            <li>HMRC&apos;s financial reconstruction methodology is challenged</li>
            <li>A COP8 or COP9 investigation involves complex technical tax issues</li>
            <li>VAT input tax has been denied on MTIC fraud grounds and the knowledge test requires expert analysis</li>
            <li>Transfer pricing adjustments are disputed</li>
            <li>An IHT or CGT valuation is in dispute</li>
            <li>Employment-related securities treatment is challenged</li>
            <li>A tax adviser&apos;s advice is alleged to have been negligent</li>
            <li>Tax aspects of a fraud case require specialist evidence</li>
          </ul>

          {/* Previous heading "The FTT & CPR Part 35" and text: "Expert evidence in FTT proceedings is governed by CPR Part 35, the expert must include a summary of their material instructions and the report must meet the independence and objectivity requirements of CPR Part 35.10." (the FTT has its own rules; CPR Part 35 applies in the civil courts) */}
          <h2>The FTT, CPR Part 35 and the Expert&apos;s Duty</h2>
          <p>
            In the civil courts, expert evidence is governed by CPR Part 35: the expert&apos;s overriding duty is to help the court, and the report must set out the substance of the expert&apos;s material instructions and confirm that the expert understands and has complied with that duty. The First-tier Tribunal (Tax Chamber) has its own rules, under which the tribunal directs whether expert evidence is allowed and whether a single joint expert is used; experts are expected to show the same independence. In criminal tax cases, Part 19 of the Criminal Procedure Rules applies.{" "}
            <Link href="/qualifications">Learn about qualifications and CPR Part 35 compliance →</Link>
          </p>

          <h2>Duties of a Tax Expert Witness</h2>
          <ul>
            <li>Give an independent, objective opinion, whoever is paying the fee</li>
            <li>Stay within their own area of tax expertise</li>
            <li>Set out the facts and assumptions relied on, and say where facts are disputed</li>
            <li>Address points that do not support the instructing party&apos;s case</li>
            <li>Say if their opinion changes, for example after seeing new documents</li>
            <li>Leave questions of law and the final decision to the court or tribunal</li>
          </ul>

          <h2>How to Instruct a Tax Expert Witness</h2>
          <p>
            Instructions usually come from the solicitor or barrister acting in the case. They should identify the tax questions for the expert, the documents provided, any assumptions to be made, and the timetable set by the court or tribunal.{" "}
            <Link href="/how-to-instruct">How to instruct a tax expert →</Link>{" "}
            <Link href="/blog/what-should-uk-tax-expert-report-contain-guide">What a tax expert witness report should contain →</Link>
          </p>

          <h2>Key Difference: HMRC Methodology Challenge</h2>
          <p>
            {/* Previous (case example that cannot be verified): "In one case, HMRC relied on a forensic accountant's reconstruction showing undeclared takings of £600,000. Independent review indicated the HMRC report relied on flawed and untested data, ignored actual circumstances, and did not accord with HMRC's own approved reconstruction methods, the correct figure was £100,000." */}
            One of the most important functions of a tax expert witness is challenging HMRC&apos;s own methodology. Reconstructions of undeclared income can rely on untested data, industry mark-ups that do not fit the business, or methods that do not follow HMRC&apos;s own guidance, and an independent review can show whether the figures stand up.{" "}
            <Link href="/guides/hmrc-methodology-challenge-guide">Read our methodology challenge guide →</Link>
          </p>
        </div>
      </section>
      <CTASection />
    </>
  );
}
