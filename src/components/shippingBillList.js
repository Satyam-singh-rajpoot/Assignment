import { escapeHtml, optionLabel } from "./markup.js";
import { formatCurrency, formatDate } from "./formatters.js";

export function renderShippingBillList(bills, query = "", options = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const matchingBills = bills.filter((bill) =>
    [
      bill.id,
      bill.exporterName,
      bill.consigneeName,
      bill.invoiceNumber,
      bill.destinationCountry
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery)
  );

  const rows = matchingBills
    .map(
      (bill) => `
        <tr>
          <td><a class="bill-link" href="#/bills/${encodeURIComponent(bill.id)}">${escapeHtml(bill.id)}</a></td>
          <td><span class="table-primary">${escapeHtml(bill.consigneeName)}</span><span class="table-secondary">${escapeHtml(optionLabel(options.countries, bill.destinationCountry))}</span></td>
          <td>${escapeHtml(bill.invoiceNumber)}</td>
          <td>${formatDate(bill.invoiceDate)}</td>
          <td>${formatCurrency(bill.invoiceValue, bill.currency)}</td>
          <td><span class="status-pill">${escapeHtml(bill.status)}</span></td>
          <td><a class="table-action" href="#/bills/${encodeURIComponent(bill.id)}" aria-label="View ${escapeHtml(bill.id)}">View <span aria-hidden="true">→</span></a></td>
        </tr>`
    )
    .join("");

  return `
    <div class="page-heading">
      <div><span class="eyebrow">YOUR WORKSPACE</span><h1>Shipping bills</h1>
        <p>Keep track of your export declarations in one place.</p></div>
      <a class="button button-primary" href="#/create"><span aria-hidden="true">＋</span> Create shipping bill</a>
    </div>
    <section class="panel table-panel">
      <div class="list-toolbar">
        <div><h2>All bills <span class="count-badge">${matchingBills.length}</span></h2><p>Your saved shipping bill drafts.</p></div>
        <form id="bill-search-form" class="search-form">
          <label class="visually-hidden" for="bill-search">Search bills</label>
          <span aria-hidden="true">⌕</span>
          <input id="bill-search" name="query" type="search" value="${escapeHtml(query)}" placeholder="Search bills" />
          <button type="submit">Search</button>
        </form>
      </div>
      ${
        matchingBills.length
          ? `<div class="table-scroll"><table><thead><tr><th>Bill number</th><th>Consignee</th><th>Invoice</th><th>Invoice date</th><th>Invoice value</th><th>Status</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
          : `<div class="empty-state"><span class="empty-icon" aria-hidden="true">↗</span><h3>${bills.length ? "No matching bills" : "No shipping bills yet"}</h3><p>${bills.length ? "Try a different search, or clear the search field." : "Once you create a bill, it will appear here for easy access."}</p>${bills.length ? "" : '<a class="button button-primary" href="#/create">Create your first bill</a>'}</div>`
      }
    </section>`;
}
