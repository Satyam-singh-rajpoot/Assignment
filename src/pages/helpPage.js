export function renderHelpPage() {
  return `
    <div class="page-heading"><div><span class="eyebrow">A QUICK GUIDE</span><h1>Help & guidance</h1>
      <p>A few notes to help you prepare the information for a shipping bill.</p></div></div>
    <div class="help-grid">
      <section class="panel help-card"><span class="help-number">01</span><h2>Start with your invoice</h2><p>Enter the commercial invoice number, date, currency and value as they appear on your invoice. FOB means “Free on Board” and should be entered in Indian rupees here.</p></section>
      <section class="panel help-card"><span class="help-number">02</span><h2>Check your goods details</h2><p>Use a clear description, the appropriate 6–8 digit HS classification and matching quantity and unit. Package count must be a whole number.</p></section>
      <section class="panel help-card"><span class="help-number">03</span><h2>Confirm shipment weights</h2><p>Enter both weights in kilograms. Gross weight includes packaging, so it should be equal to or greater than net weight.</p></section>
      <section class="panel help-card"><span class="help-number">04</span><h2>Understand this demo</h2><p>This app uses sample options and saves drafts in your browser. It does not connect to customs, validate official records or file a declaration.</p></section>
    </div>
    <section class="assumptions-note"><strong>Working assumptions</strong><p>IEC is treated as a 10-character alphanumeric code; HS codes are accepted at 6–8 digits; INR is used for FOB value; weights are recorded in kilograms. Confirm requirements with your customs broker before filing.</p></section>`;
}
