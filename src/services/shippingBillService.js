import { mockOptions } from "../data/mockOptions.js";
import { mockBills } from "../data/mockBills.js";

const STORAGE_KEY = "harbor.shippingBills";
const MOCK_LATENCY_MS = 250;

function waitForMockResponse() {
  return new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
}

function readStoredBills() {
  try {
    const savedBills = window.localStorage.getItem(STORAGE_KEY);
    if (!savedBills) return mockBills.map((bill) => ({ ...bill }));

    const bills = JSON.parse(savedBills);
    if (!Array.isArray(bills)) {
      throw new Error("Saved shipping bills are not in the expected format.");
    }
    return bills;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("Saved shipping bills could not be read. Clear the browser storage and try again.");
    }
    throw error;
  }
}

export async function getShippingBillOptions() {
  await waitForMockResponse();
  return {
    countries: [...mockOptions.countries],
    currencies: [...mockOptions.currencies],
    transportModes: [...mockOptions.transportModes],
    ports: [...mockOptions.ports],
    units: [...mockOptions.units]
  };
}

export async function getShippingBills() {
  await waitForMockResponse();
  return readStoredBills();
}

export async function saveShippingBill(details) {
  await waitForMockResponse();
  const bills = readStoredBills();
  const year = new Date().getFullYear();
  const sequence = String(bills.length + 1).padStart(4, "0");
  const bill = {
    ...details,
    id: `SB-${year}-${sequence}`,
    status: "Draft",
    createdAt: new Date().toISOString()
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...bills, bill]));
  return bill;
}
