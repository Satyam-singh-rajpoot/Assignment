import {
  createEmptyShippingBill,
  formatShippingBill,
  hasValidationErrors,
  validateShippingBill
} from "./domain/shippingBill.js";
import {
  getShippingBillOptions,
  getShippingBills,
  saveShippingBill
} from "./services/shippingBillService.js";
import { renderShippingBillForm } from "./components/shippingBillForm.js";
import { renderShippingBillList } from "./components/shippingBillList.js";
import { renderShippingBillDetail } from "./components/shippingBillDetail.js";
import {
  escapeHtml
} from "./components/markup.js";
import { renderDashboardPage } from "./pages/dashboardPage.js";
import { renderHelpPage } from "./pages/helpPage.js";
import { renderReportsPage } from "./pages/reportsPage.js";

const navigation = [
  { route: "dashboard", label: "Overview", icon: "▦" },
  { route: "create", label: "Create shipping bill", icon: "＋" },
  { route: "bills", label: "Shipping bills", icon: "▤" },
  { route: "reports", label: "Reports", icon: "▥" },
  { route: "help", label: "Help & guidance", icon: "?" }
];

const state = {
  bills: [],
  options: null,
  loadStatus: "loading",
  loadError: "",
  form: createEmptyShippingBill(),
  formErrors: {},
  saving: false,
  notice: "",
  searchQuery: ""
};

const app = document.querySelector("#app");

function currentRoute() {
  const routeParts = location.hash.replace(/^#\/?/, "").split("/");
  return {
    page: routeParts[0] || "dashboard",
    id: routeParts[1] ? decodeURIComponent(routeParts.slice(1).join("/")) : ""
  };
}

function linkIsActive(route, page) {
  if (route === "bills") return page === "bills";
  return route === page;
}

function renderSidebar(page) {
  return `
    <aside class="sidebar">
      <a class="brand" href="#/dashboard" aria-label="Harbor home">
        <span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span></span>
        <span>harbor<span class="brand-period">.</span><small>EXPORT WORKSPACE</small></span>
      </a>
      <div class="workspace-switcher"><span class="workspace-avatar">S</span><span><strong>Satya Exports</strong><small>India workspace</small></span><span class="switcher-chevron" aria-hidden="true">⌄</span></div>
      <span class="nav-label">WORKSPACE</span>
      <nav aria-label="Main navigation">
        ${navigation
          .map(
            ({ route, label, icon }) => `
              <a class="nav-link${linkIsActive(route, page) ? " active" : ""}" href="#/${route}"${linkIsActive(route, page) ? ' aria-current="page"' : ""}>
                <span class="nav-icon" aria-hidden="true">${icon}</span><span>${label}</span>
                ${route === "bills" ? `<span class="nav-count">${state.bills.length}</span>` : ""}
              </a>`
          )
          .join("")}
      </nav>
      <div class="sidebar-bottom">
        <div class="support-card"><span class="support-icon" aria-hidden="true">✳</span><strong>Need a hand?</strong><p>Find simple guidance for your export paperwork.</p><a href="#/help">Visit help centre <span aria-hidden="true">→</span></a></div>
        <div class="profile-row"><span class="profile-avatar">S</span><span><strong>Satya</strong><small>Exporter account</small></span><span class="profile-menu" aria-hidden="true">···</span></div>
      </div>
    </aside>`;
}

function renderHeader(page, id) {
  const labels = {
    dashboard: "Overview",
    create: "Create shipping bill",
    bills: "Shipping bills",
    reports: "Reports",
    help: "Help & guidance"
  };
  const pageLabel = page === "bills" && id ? "Shipping bill" : labels[page] || "Shipping bill";
  return `
    <header class="topbar">
      <div class="breadcrumb"><span>Workspace</span><span aria-hidden="true">/</span><strong>${escapeHtml(pageLabel)}</strong></div>
      <div class="topbar-actions"><span class="environment-badge"><span></span> Demo workspace</span><button class="icon-button" type="button" aria-label="Notifications" title="No new notifications">♧</button></div>
    </header>`;
}

function renderMainPage(page, id) {
  if (state.loadStatus === "loading") {
    return `<div class="loading-state"><span class="loader" aria-hidden="true"></span><p>Loading your workspace…</p></div>`;
  }

  if (state.loadStatus === "error") {
    return `<div class="error-state" role="alert"><span class="error-symbol" aria-hidden="true">!</span><h1>We couldn't load your workspace</h1><p>${escapeHtml(state.loadError)}</p><button class="button button-primary" type="button" data-retry>Try again</button></div>`;
  }

  switch (page) {
    case "dashboard":
      return renderDashboardPage(state.bills, state.options);
    case "create":
      return state.options
        ? renderShippingBillForm(state.form, state.formErrors, state.options, state.saving)
        : `<div class="error-state" role="alert"><h1>Form options are unavailable</h1><p>${escapeHtml(state.loadError || "Try loading the form options again.")}</p><button class="button button-primary" type="button" data-retry>Try again</button></div>`;
    case "bills":
      if (id) {
        const bill = state.bills.find((item) => item.id === id);
        return bill
          ? renderShippingBillDetail(bill, state.options)
          : `<div class="error-state"><span class="error-symbol" aria-hidden="true">?</span><h1>Shipping bill not found</h1><p>This bill may have been removed or the link may be incorrect.</p><a class="button button-primary" href="#/bills">Back to shipping bills</a></div>`;
      }
      return renderShippingBillList(state.bills, state.searchQuery, state.options);
    case "reports":
      return renderReportsPage(state.bills, state.options);
    case "help":
      return renderHelpPage();
    default: {
      return `<div class="error-state"><span class="error-symbol" aria-hidden="true">?</span><h1>Page not found</h1><p>This page link may be incorrect.</p><a class="button button-primary" href="#/dashboard">Back to overview</a></div>`;
    }
  }
}

function renderNotice() {
  if (!state.notice) return "";
  return `<div class="toast" role="status"><span class="toast-check" aria-hidden="true">✓</span><span>${escapeHtml(state.notice)}</span><button type="button" data-dismiss-notice aria-label="Dismiss message">×</button></div>`;
}

function render() {
  const { page, id } = currentRoute();
  app.innerHTML = `
    <div class="app-shell">
      ${renderSidebar(page)}
      <div class="main-column">${renderHeader(page, id)}<main class="main-content">${renderMainPage(page, id)}</main></div>
    </div>
    ${renderNotice()}`;
}

async function loadWorkspace() {
  state.loadStatus = "loading";
  state.loadError = "";
  render();
  try {
    const [options, bills] = await Promise.all([
      getShippingBillOptions(),
      getShippingBills()
    ]);
    state.options = options;
    state.bills = bills;
    state.loadStatus = "ready";
  } catch (error) {
    state.loadStatus = "error";
    state.loadError = error instanceof Error ? error.message : "An unexpected error occurred.";
  }
  render();
}

async function submitShippingBill(formElement) {
  const values = Object.fromEntries(new FormData(formElement).entries());
  state.form = { ...state.form, ...values };
  state.formErrors = validateShippingBill(state.form);

  if (hasValidationErrors(state.formErrors)) {
    render();
    document.querySelector(".validation-notice")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  state.saving = true;
  render();
  try {
    const savedBill = await saveShippingBill(formatShippingBill(state.form));
    state.bills = [...state.bills, savedBill];
    state.form = createEmptyShippingBill();
    state.formErrors = {};
    state.searchQuery = "";
    state.notice = `${savedBill.id} was saved as a draft.`;
    location.hash = "#/bills";
  } catch (error) {
    state.notice = "";
    state.formErrors = {
      ...state.formErrors,
      _form: error instanceof Error ? error.message : "The shipping bill could not be saved."
    };
    render();
    const notice = document.querySelector(".validation-notice");
    if (notice) {
      notice.textContent = state.formErrors._form;
    }
  } finally {
    state.saving = false;
    render();
  }
}

app.addEventListener("input", (event) => {
  const target = event.target;
  if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) {
    if (target.form?.id === "shipping-bill-form") {
      state.form[target.name] = target.value;
      if (state.formErrors[target.name]) delete state.formErrors[target.name];
    }
  }
});

app.addEventListener("change", (event) => {
  const target = event.target;
  if (target instanceof HTMLSelectElement && target.form?.id === "shipping-bill-form") {
    state.form[target.name] = target.value;
  }
});

app.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (event.target.id === "shipping-bill-form" && !state.saving) {
    await submitShippingBill(event.target);
  } else if (event.target.id === "bill-search-form") {
    state.searchQuery = new FormData(event.target).get("query").toString();
    render();
  }
});

app.addEventListener("click", async (event) => {
  const target = event.target.closest("[data-retry], [data-dismiss-notice]");
  if (!target) return;
  if (target.hasAttribute("data-retry")) await loadWorkspace();
  if (target.hasAttribute("data-dismiss-notice")) {
    state.notice = "";
    render();
  }
});

window.addEventListener("hashchange", render);
render();
loadWorkspace();
