import test from "node:test";
import assert from "node:assert/strict";
import {
  createEmptyShippingBill,
  formatShippingBill,
  validateShippingBill
} from "../src/domain/shippingBill.js";

function validBill() {
  return {
    ...createEmptyShippingBill(),
    exporterName: "  Harbor Textiles  ",
    exporterIec: "abcde1234f",
    exporterAddress: "  Chennai, India ",
    consigneeName: "Northstar Retail",
    consigneeCountry: "US",
    consigneeAddress: "Portland, Oregon",
    invoiceNumber: "INV-2026-014",
    invoiceDate: "2026-10-13",
    currency: "USD",
    invoiceValue: "12500.50",
    portOfLoading: "INMAA1",
    destinationCountry: "US",
    transportMode: "Sea",
    packageCount: "24",
    grossWeight: "180",
    netWeight: "160",
    goodsDescription: "Cotton shirts",
    hsCode: "610910",
    quantity: "120",
    quantityUnit: "PCS",
    fobValue: "1045000"
  };
}

test("accepts a complete shipping bill with sensible weights and identifiers", () => {
  assert.deepEqual(validateShippingBill(validBill()), {});
});

test("requires core declaration fields", () => {
  const errors = validateShippingBill(createEmptyShippingBill());
  assert.match(errors.exporterName, /required/);
  assert.match(errors.invoiceValue, /required/);
  assert.match(errors.goodsDescription, /required/);
});

test("rejects malformed IEC and HS codes", () => {
  const values = { ...validBill(), exporterIec: "ABC123", hsCode: "61A910" };
  const errors = validateShippingBill(values);
  assert.match(errors.exporterIec, /10-character/);
  assert.match(errors.hsCode, /6 to 8 digits/);
});

test("rejects non-positive values, fractional package counts and net weight over gross weight", () => {
  const values = {
    ...validBill(),
    packageCount: "1.5",
    invoiceValue: "0",
    netWeight: "200"
  };
  const errors = validateShippingBill(values);
  assert.match(errors.packageCount, /whole number/);
  assert.match(errors.invoiceValue, /greater than zero/);
  assert.match(errors.netWeight, /greater than gross weight/);
});

test("normalizes user-entered identifiers and converts amounts to numbers", () => {
  const bill = formatShippingBill(validBill());
  assert.equal(bill.exporterName, "Harbor Textiles");
  assert.equal(bill.exporterIec, "ABCDE1234F");
  assert.equal(bill.invoiceValue, 12500.5);
  assert.equal(bill.packageCount, 24);
});
