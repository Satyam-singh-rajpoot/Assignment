export const createEmptyShippingBill = () => ({
  exporterName: "",
  exporterIec: "",
  exporterGstin: "",
  exporterAddress: "",
  consigneeName: "",
  consigneeCountry: "",
  consigneeAddress: "",
  invoiceNumber: "",
  invoiceDate: new Date().toISOString().slice(0, 10),
  currency: "USD",
  invoiceValue: "",
  portOfLoading: "",
  destinationCountry: "",
  transportMode: "Sea",
  packageCount: "",
  grossWeight: "",
  netWeight: "",
  goodsDescription: "",
  hsCode: "",
  quantity: "",
  quantityUnit: "PCS",
  fobValue: ""
});

const requiredFields = [
  ["exporterName", "Exporter name"],
  ["exporterIec", "Importer Exporter Code (IEC)"],
  ["exporterAddress", "Exporter address"],
  ["consigneeName", "Consignee name"],
  ["consigneeCountry", "Consignee country"],
  ["consigneeAddress", "Consignee address"],
  ["invoiceNumber", "Invoice number"],
  ["invoiceDate", "Invoice date"],
  ["currency", "Invoice currency"],
  ["invoiceValue", "Invoice value"],
  ["portOfLoading", "Port of loading"],
  ["destinationCountry", "Destination country"],
  ["transportMode", "Transport mode"],
  ["packageCount", "Number of packages"],
  ["grossWeight", "Gross weight"],
  ["netWeight", "Net weight"],
  ["goodsDescription", "Goods description"],
  ["hsCode", "HS code"],
  ["quantity", "Quantity"],
  ["quantityUnit", "Quantity unit"],
  ["fobValue", "FOB value"]
];

const numericFields = [
  ["invoiceValue", "Invoice value"],
  ["packageCount", "Number of packages"],
  ["grossWeight", "Gross weight"],
  ["netWeight", "Net weight"],
  ["quantity", "Quantity"],
  ["fobValue", "FOB value"]
];

export function validateShippingBill(values) {
  const errors = {};

  for (const [field, label] of requiredFields) {
    if (!String(values[field] ?? "").trim()) {
      errors[field] = `${label} is required.`;
    }
  }

  const iec = String(values.exporterIec ?? "").trim();
  if (iec && !/^[A-Za-z0-9]{10}$/.test(iec)) {
    errors.exporterIec = "Enter a valid 10-character IEC.";
  }

  const hsCode = String(values.hsCode ?? "").replace(/\s/g, "");
  if (hsCode && !/^\d{6,8}$/.test(hsCode)) {
    errors.hsCode = "Enter an HS code with 6 to 8 digits.";
  }

  for (const [field, label] of numericFields) {
    const value = String(values[field] ?? "").trim();
    if (!value) continue;

    const amount = Number(value);
    if (!Number.isFinite(amount) || amount <= 0) {
      errors[field] = `${label} must be greater than zero.`;
    }
  }

  const packageCount = Number(values.packageCount);
  if (
    values.packageCount &&
    Number.isFinite(packageCount) &&
    packageCount > 0 &&
    !Number.isInteger(packageCount)
  ) {
    errors.packageCount = "Number of packages must be a whole number.";
  }

  const grossWeight = Number(values.grossWeight);
  const netWeight = Number(values.netWeight);
  if (
    values.grossWeight &&
    values.netWeight &&
    Number.isFinite(grossWeight) &&
    Number.isFinite(netWeight) &&
    grossWeight > 0 &&
    netWeight > 0 &&
    netWeight > grossWeight
  ) {
    errors.netWeight = "Net weight cannot be greater than gross weight.";
  }

  return errors;
}

export function hasValidationErrors(errors) {
  return Object.keys(errors).length > 0;
}

export function formatShippingBill(values) {
  return {
    ...values,
    exporterName: values.exporterName.trim(),
    exporterIec: values.exporterIec.trim().toUpperCase(),
    exporterGstin: values.exporterGstin.trim().toUpperCase(),
    exporterAddress: values.exporterAddress.trim(),
    consigneeName: values.consigneeName.trim(),
    consigneeAddress: values.consigneeAddress.trim(),
    invoiceNumber: values.invoiceNumber.trim(),
    goodsDescription: values.goodsDescription.trim(),
    hsCode: values.hsCode.replace(/\s/g, ""),
    invoiceValue: Number(values.invoiceValue),
    packageCount: Number(values.packageCount),
    grossWeight: Number(values.grossWeight),
    netWeight: Number(values.netWeight),
    quantity: Number(values.quantity),
    fobValue: Number(values.fobValue)
  };
}
