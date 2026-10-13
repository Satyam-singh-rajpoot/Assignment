import { escapeHtml, optionLabel } from "../components/markup.js";
import { formatCurrency } from "../components/formatters.js";

export function renderReportsPage(bills, options = {}) {
  const destinationCounts = bills.reduce((counts, bill) => {
    const country = optionLabel(options.countries, bill.destinationCountry) || "Not specified";
    counts.set(country, (counts.get(country) || 0) + 1);
    return counts;
  }, new Map());
  const destinationRows = [...destinationCounts.entries()]
    .sort((left, right) => right[1] - left[1])
    .map(
      ([country, count]) =>
        `<div class="report-row"><span>${escapeHtml(country)}</span><strong>${count} ${count === 1 ? "bill" : "bills"}</strong></div>`
    )
    .join("");
  const fobTotal = bills.reduce((total, bill) => total + (Number(bill.fobValue) || 0), 0);

  return `
    <div class="page-heading"><div><span class="eyebrow">YOUR WORKSPACE</span><h1>Reports</h1>
      <p>A simple overview of the shipping bills saved in this browser.</p></div></div>
    <section class="stats-grid">
      <article class="stat-card"><span class="stat-label">Bills created</span><strong>${bills.length}</strong><span class="stat-foot">All saved drafts</span></article>
      <article class="stat-card"><span class="stat-label">Total FOB value</span><strong class="stat-currency">${formatCurrency(fobTotal, "INR", 0)}</strong><span class="stat-foot">Declared in Indian rupees</span></article>
      <article class="stat-card"><span class="stat-label">Export destinations</span><strong>${destinationCounts.size}</strong><span class="stat-foot">Unique countries</span></article>
    </section>
    <section class="panel report-panel"><div class="panel-heading"><div><h2>Bills by destination</h2><p>Based on the destination entered for each bill.</p></div></div>
      ${destinationRows || '<div class="empty-state compact-empty"><h3>No data to report yet</h3><p>Save a shipping bill and its destination will show here.</p><a class="text-link" href="#/create">Create a shipping bill <span aria-hidden="true">→</span></a></div>'}
    </section>`;
}
