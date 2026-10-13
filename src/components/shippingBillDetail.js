import { escapeHtml, optionLabel } from "./markup.js";
import { formatCurrency, formatDate } from "./formatters.js";

export function renderShippingBillDetail(bill, options = {}) {
  const field = (label, value) => `
    <div class="detail-item"><span>${label}</span><strong>${escapeHtml(value || "—")}</strong></div>`;

  return `
    <div class="page-heading">
      <div><a class="back-link" href="#/bills">← Back to shipping bills</a>
        <span class="eyebrow">SHIPPING BILL</span><h1>${escapeHtml(bill.id)}</h1>
        <p>Created ${formatDate(bill.createdAt)} <span class="status-pill">${escapeHtml(bill.status)}</span></p></div>
      <a class="button button-quiet" href="#/create">Create another bill</a>
    </div>
    <div class="detail-grid">
      <section class="panel detail-card"><h2>Exporter</h2>
        ${field("Exporter name", bill.exporterName)}
        ${field("IEC", bill.exporterIec)}
        ${field("GSTIN", bill.exporterGstin)}
        ${field("Address", bill.exporterAddress)}
      </section>
      <section class="panel detail-card"><h2>Consignee</h2>
        ${field("Consignee name", bill.consigneeName)}
        ${field("Country", optionLabel(options.countries, bill.consigneeCountry))}
        ${field("Address", bill.consigneeAddress)}
      </section>
      <section class="panel detail-card"><h2>Invoice</h2>
        ${field("Invoice number", bill.invoiceNumber)}
        ${field("Invoice date", formatDate(bill.invoiceDate))}
        ${field("Currency", bill.currency)}
        ${field("Invoice value", formatCurrency(bill.invoiceValue, bill.currency))}
        ${field("FOB value (INR)", formatCurrency(bill.fobValue, "INR"))}
      </section>
      <section class="panel detail-card"><h2>Shipment & goods</h2>
        ${field("Port of loading", optionLabel(options.ports, bill.portOfLoading))}
        ${field("Destination country", optionLabel(options.countries, bill.destinationCountry))}
        ${field("Transport mode", optionLabel(options.transportModes, bill.transportMode))}
        ${field("Packages", bill.packageCount)}
        ${field("Gross weight", `${bill.grossWeight} kg`)}
        ${field("Net weight", `${bill.netWeight} kg`)}
        ${field("Goods", bill.goodsDescription)}
        ${field("HS code", bill.hsCode)}
        ${field("Quantity", `${bill.quantity} ${optionLabel(options.units, bill.quantityUnit)}`)}
      </section>
    </div>`;
}
