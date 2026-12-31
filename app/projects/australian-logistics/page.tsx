import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Australian Logistics Performance Dashboard",
  description: "An end-to-end Power BI case study covering delivery reliability, customer profitability, and subcontractor performance using synthetic Australian logistics data.",
};

const pdf = "/Australian_Logistics_Performance_Dashboard.pdf";
const pbix = "/Australian_Logistics_Performance_Dashboard.pbix";

const kpis = [
  { value: "1,500", label: "Delivery records" },
  { value: "AUD 419.38K", label: "Total revenue" },
  { value: "80.35%", label: "On-time delivery rate" },
  { value: "25.87%", label: "Comparable profit margin" },
];

const pages = [
  {
    title: "Executive Overview",
    description: "Financial and operational KPIs, monthly revenue versus known delivery cost, and delivery status distribution.",
  },
  {
    title: "Delivery Performance",
    description: "Completion, on-time and late deliveries, lead time, monthly punctuality and state-level on-time versus late composition.",
  },
  {
    title: "Customer Intelligence",
    description: "Active customers, revenue per customer, top 10 customers by revenue, and an industry-level profitability and service matrix.",
  },
  {
    title: "Subcontractor Performance",
    description: "Ranking of 12 providers by on-time rate, with a delivery, lead-time and cost scorecard and conditional formatting.",
  },
];

const steps = [
  { title: "Power Query · clean and validate", detail: "Set data types, normalize status text, remove one exact duplicate, check unmatched customer keys, and create lead time, delay, punctuality and cost-quality fields. Preserve legitimate undelivered dates and the single missing cost." },
  { title: "Model · star schema", detail: "One delivery fact table connected to Customer, Date, Location and Subcontractor dimensions via active many-to-one relationships. Order date is the active calendar relationship; month names are sorted chronologically." },
  { title: "DAX · semantic measures", detail: "20 explicit measures organized in a dedicated measure table. Distinct delivery counts, filter-aware status totals, on-time delivery rate based on completed deliveries, comparable profit and revenue, and cost coverage." },
  { title: "Report · build and reconcile", detail: "Four report pages with month, state, industry and provider slicers. Validate totals and filter interactions; reconcile 1,092 on-time plus 267 late deliveries to 1,359 completed deliveries." },
  { title: "Deploy · Power BI Service", detail: "Saved the PBIX, exported the four-page PDF, and imported the report and semantic model into Power BI Service. The tenant restricts public embed-code creation, so the public portfolio provides the original report export instead of a live embed." },
];

const findings = [
  { title: "Service reliability", value: "80.35%", detail: "1,092 of 1,359 completed deliveries were on time; 267 were late. Use the state and provider views to prioritize investigations rather than infer causation." },
  { title: "Provider variation", value: "13.50 pp", detail: "Delta Freight led with 86.14% on-time performance, compared with Granite Freight at 72.64%. Check service mix and delivery volume before making allocation decisions." },
  { title: "Customer segmentation", value: "AUD 122.84K", detail: "Wholesale generated the most industry revenue; Healthcare had the highest comparable margin at 26.95%. Revenue and margin support different prioritization decisions." },
  { title: "Cost data quality", value: "99.93%", detail: "1,499 of 1,500 records have cost values. Comparable revenue excludes the missing-cost record, avoiding an overstated comparable profit." },
];

export default function LogisticsCaseStudy() {
  return (
    <article className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <Link href="/projects" className="text-sm font-medium text-accent hover:text-cyan">← All projects</Link>
      <header className="mt-7 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-strong">Completed portfolio project</span>
          <span className="text-xs text-muted">December 2026 · Australia · Synthetic data · AUD</span>
        </div>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Australian Logistics Performance Dashboard</h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">An end-to-end Power BI case study designed to give logistics decision-makers a consistent view of financial performance, delivery reliability, customer segments and subcontractor efficiency.</p>
        <div className="mt-5 flex flex-wrap gap-2">{["Power BI Desktop", "Power Query", "DAX", "Star schema", "Power BI Service"].map((tool) => <Tag key={tool}>{tool}</Tag>)}</div>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={pdf} target="_blank" rel="noreferrer" className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-strong">View original report PDF ↗</a>
          <a href={pdf} download className="rounded-md border border-border px-5 py-3 text-sm font-medium hover:bg-surface">Download PDF</a>
          <a href={pbix} download className="rounded-md border border-border px-5 py-3 text-sm font-medium hover:bg-surface">Download editable PBIX</a>
        </div>
        <p className="mt-3 text-xs text-muted">Original four-page Power BI export and editable PBIX. Public interactive embedding is disabled by tenant permissions.</p>
      </header>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-border bg-card p-4 sm:p-5">
            <p className="text-xl font-semibold tabular-nums text-accent-strong sm:text-2xl">{kpi.value}</p>
            <p className="mt-2 text-xs text-muted sm:text-sm">{kpi.label}</p>
          </div>
        ))}
      </div>
      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">The report</h2>
        <p className="mt-2 text-sm text-muted">Actual Power BI report pages, rendered from the exported PDF. Open each preview at full size.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {pages.map((page, index) => {
            const src = `/australian-logistics-page-${index + 1}.jpg`;
            return (
              <figure key={page.title} className="overflow-hidden rounded-xl border border-border bg-card">
                <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size ${page.title} screenshot`} className="block bg-white">
                  <Image src={src} alt={`Actual Power BI export: ${page.title}`} width={1280} height={734} className="h-auto w-full" unoptimized />
                </a>
                <figcaption className="p-5">
                  <h3 className="font-semibold">{page.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{page.description}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Business challenge and delivery approach</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">The simulated company needs a reconciled operational and financial view across 40 customers, 12 subcontractors and 10 Australian locations. The source workbook was transformed into a reusable model rather than calculating separate KPI definitions for every report page.</p>
        <ol className="mt-5 space-y-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4 rounded-xl border border-border bg-card p-5">
              <span className="mt-0.5 shrink-0 text-sm font-semibold text-accent-strong">{String(i + 1).padStart(2, "0")}</span>
              <div><h3 className="font-semibold">{step.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{step.detail}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Findings from the synthetic scenario</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {findings.map((finding) => (
            <div key={finding.title} className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm text-muted">{finding.title}</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-accent-strong">{finding.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{finding.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">Interpretation notes: amounts are AUD. Comparable profit is comparable revenue less known delivery cost, not accounting net profit. Dates are based on order date; December has partial source coverage. All records and company names are synthetic, not a real client or employer dataset.</p>
      </section>
      <section className="mt-14 rounded-xl border border-border bg-card p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Deliverable and deployment</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">The actual Power BI report and semantic model are deployed to the Power BI Service workspace. Public embedding requires a tenant administrator to enable it. The PDF and previews are static evidence of the completed report. The editable PBIX can be opened in Power BI Desktop on Windows to explore the imported data model and report. A refresh may require re-pointing the Excel source connection; the original local source path may be retained in the file.</p>
        <div className="mt-5 flex flex-wrap gap-3"><a href={pdf} download className="inline-flex rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-strong">Download four-page Power BI report (PDF)</a><a href={pbix} download className="inline-flex rounded-md border border-border px-5 py-3 text-sm font-medium hover:bg-surface">Download editable Power BI project (PBIX)</a></div>
      </section>
    </article>
  );
}
