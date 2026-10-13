import { renderField } from "./markup.js";

function field(values, errors, options) {
  return renderField({
    value: values[options.name] ?? "",
    error: errors[options.name] ?? "",
    ...options
  });
}

function formSection(title, description, content, number) {
  return `
    <section class="form-section">
      <div class="section-heading">
        <span class="section-number">${number}</span>
        <div><h2>${title}</h2><p>${description}</p></div>
      </div>
      <div class="field-grid">${content}</div>
    </section>`;
}

export function renderShippingBillForm(values, errors, options, saving = false) {
  const exporterFields = [
    field(values, errors, { name: "exporterName", label: "Exporter / seller name", required: true }),
    field(values, errors, {
      name: "exporterIec",
      label: "Importer Exporter Code (IEC)",
      required: true,
      placeholder: "e.g. ABCDE1234F",
      hint: "10-character code registered to the exporter."
    }),
    field(values, errors, { name: "exporterGstin", label: "GSTIN", placeholder: "Optional" }),
    field(values, errors, {
      name: "exporterAddress",
      label: "Registered address",
      type: "textarea",
      required: true,
      rows: 2,
      placeholder: "Street, city, state and postal code"
    })
  ].join("");

  const consigneeFields = [
    field(values, errors, { name: "consigneeName", label: "Consignee name", required: true }),
    field(values, errors, {
      name: "consigneeCountry",
      label: "Consignee country",
      required: true,
      options: options.countries,
      placeholder: "Select a country"
    }),
    field(values, errors, {
      name: "consigneeAddress",
      label: "Consignee address",
      type: "textarea",
      required: true,
      rows: 2,
      placeholder: "Full delivery address"
    })
  ].join("");

  const invoiceFields = [
    field(values, errors, {
      name: "invoiceNumber",
      label: "Commercial invoice number",
      required: true,
      placeholder: "e.g. INV-2026-014"
    }),
    field(values, errors, { name: "invoiceDate", label: "Invoice date", type: "date", required: true }),
    field(values, errors, {
      name: "currency",
      label: "Invoice currency",
      required: true,
      options: options.currencies
    }),
    field(values, errors, {
      name: "invoiceValue",
      label: "Invoice value",
      type: "number",
      required: true,
      min: "0.01",
      step: "0.01",
      placeholder: "0.00"
    }),
    field(values, errors, {
      name: "fobValue",
      label: "FOB value (INR)",
      type: "number",
      required: true,
      min: "0.01",
      step: "0.01",
      hint: "Free on Board value declared in Indian rupees."
    })
  ].join("");

  const shipmentFields = [
    field(values, errors, {
      name: "portOfLoading",
      label: "Port of loading",
      required: true,
      options: options.ports,
      placeholder: "Select an Indian port"
    }),
    field(values, errors, {
      name: "destinationCountry",
      label: "Destination country",
      required: true,
      options: options.countries,
      placeholder: "Select a country"
    }),
    field(values, errors, {
      name: "transportMode",
      label: "Transport mode",
      required: true,
      options: options.transportModes
    }),
    field(values, errors, {
      name: "packageCount",
      label: "Number of packages",
      type: "number",
      required: true,
      min: "1",
      step: "1",
      placeholder: "e.g. 24"
    }),
    field(values, errors, {
      name: "grossWeight",
      label: "Gross weight (kg)",
      type: "number",
      required: true,
      min: "0.01",
      step: "0.001",
      placeholder: "0.000"
    }),
    field(values, errors, {
      name: "netWeight",
      label: "Net weight (kg)",
      type: "number",
      required: true,
      min: "0.01",
      step: "0.001",
      placeholder: "0.000"
    })
  ].join("");

  const goodsFields = [
    field(values, errors, {
      name: "goodsDescription",
      label: "Description of goods",
      type: "textarea",
      required: true,
      rows: 3,
      placeholder: "Describe the goods clearly, including material or intended use."
    }),
    field(values, errors, {
      name: "hsCode",
      label: "HS code",
      required: true,
      placeholder: "e.g. 610910",
      hint: "Use the 6 to 8 digit commodity classification code."
    }),
    field(values, errors, {
      name: "quantity",
      label: "Quantity",
      type: "number",
      required: true,
      min: "0.001",
      step: "0.001",
      placeholder: "e.g. 120"
    }),
    field(values, errors, {
      name: "quantityUnit",
      label: "Quantity unit",
      required: true,
      options: options.units
    })
  ].join("");

  const validationNotice = Object.keys(errors).length
    ? `<div class="validation-notice" role="alert">${errors._form ? errors._form : "Please review the highlighted fields before saving."}</div>`
    : "";

  return `
    <form id="shipping-bill-form" novalidate>
      <div class="form-intro">
        <div><span class="eyebrow">NEW SHIPPING BILL</span><h1>Create a shipping bill</h1>
          <p>Enter the exporter, invoice and shipment details. Required fields are marked with an asterisk.</p>
        </div>
        <span class="draft-badge"><span></span> Saved as draft</span>
      </div>
      ${validationNotice}
      ${formSection("Exporter details", "Who is sending the goods from India?", exporterFields, "01")}
      ${formSection("Consignee details", "Who will receive the shipment?", consigneeFields, "02")}
      ${formSection("Invoice details", "Use the values from your commercial invoice.", invoiceFields, "03")}
      ${formSection("Shipment details", "How the goods will leave India.", shipmentFields, "04")}
      ${formSection("Goods declaration", "Describe and classify the items being exported.", goodsFields, "05")}
      <div class="form-actions">
        <a class="button button-quiet" href="#/bills">Cancel</a>
        <button class="button button-primary" type="submit" ${saving ? "disabled" : ""}>
          ${saving ? '<span class="button-spinner" aria-hidden="true"></span> Saving…' : "Save shipping bill"}
        </button>
      </div>
    </form>`;
}
