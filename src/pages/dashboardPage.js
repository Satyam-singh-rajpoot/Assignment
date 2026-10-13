import { escapeHtml, optionLabel } from "../components/markup.js";
import { formatCurrency } from "../components/formatters.js";

function recentBills(bills) {
  return bills
    .slice()
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .slice(0, 5);
}

export function renderDashboardPage(bills, options = {}) {
  const latestBills = recentBills(bills);
  const totalFob = bills.reduce((total, bill) => total + (Number(bill.fobValue) || 0), 0);
  const latestRows = latestBills
    .map(
      (bill) => `
        <tr><td><a class="bill-link" href="#/bills/${encodeURIComponent(bill.id)}">${escapeHtml(bill.id)}</a></td>
        <td>${escapeHtml(bill.consigneeName)}</td><td>${escapeHtml(optionLabel(options.countries, bill.destinationCountry))}</td>
        <td><span class="status-pill">${escapeHtml(bill.status)}</span></td>
        <td><a class="table-action" href="#/bills/${encodeURIComponent(bill.id)}">View <span aria-hidden="true">→</span></a></td></tr>`
    )
    .join("");
  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })
    .format(new Date())
    .toUpperCase();

  return `
    <section class="welcome-banner">
      <div><span class="eyebrow">${today}</span><h1>Good to see you, exporter.</h1>
        <p>Your export paperwork, a little more straightforward.</p>
        <a class="button button-light" href="#/create"><span aria-hidden="true">＋</span> Create a shipping bill</a>
      </div>
      <div class="banner-art" aria-hidden="true"><span class="art-sun"></span><span class="art-horizon"></span><span class="art-ship">▰ ▰ ▰</span></div>
    </section>
    <section class="stats-grid" aria-label="Shipping bill summary">
      <article class="stat-card"><span class="stat-icon stat-icon-teal" aria-hidden="true">↗</span><span class="stat-label">Total bills</span><strong>${bills.length}</strong><span class="stat-foot">Saved in your workspace</span></article>
      <article class="stat-card"><span class="stat-icon stat-icon-blue" aria-hidden="true">◎</span><span class="stat-label">Drafts</span><strong>${bills.filter((bill) => bill.status === "Draft").length}</strong><span class="stat-foot">Ready when you are</span></article>
      <article class="stat-card"><span class="stat-icon stat-icon-amber" aria-hidden="true">₹</span><span class="stat-label">Total FOB value</span><strong class="stat-currency">${formatCurrency(totalFob, "INR", 0)}</strong><span class="stat-foot">Across all saved bills</span></article>
    </section>
    <section class="panel recent-panel">
      <div class="panel-heading"><div><h2>Recent shipping bills</h2><p>A quick look at your latest work.</p></div><a class="text-link" href="#/bills">View all bills <span aria-hidden="true">→</span></a></div>
      ${
        latestRows
          ? `<div class="table-scroll"><table><thead><tr><th>Bill number</th><th>Consignee</th><th>Destination</th><th>Status</th><th></th></tr></thead><tbody>${latestRows}</tbody></table></div>`
          : `<div class="empty-state compact-empty"><span class="empty-icon" aria-hidden="true">↗</span><h3>Ready for your first export?</h3><p>Create a shipping bill to start organizing your paperwork.</p><a class="text-link" href="#/create">Start a new bill <span aria-hidden="true">→</span></a></div>`
      }
    </section>
    <p class="demo-note"><span aria-hidden="true">ⓘ</span> Your bills are saved in this browser only. This demo does not submit declarations to customs.</p>`;
}
