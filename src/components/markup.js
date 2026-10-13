export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return entities[character];
  });
}

export function optionLabel(options = [], value) {
  return options.find((option) => option.value === value)?.label ?? value ?? "";
}

export function renderSelectOptions(options, selectedValue, placeholder) {
  const placeholderOption = placeholder
    ? `<option value="">${escapeHtml(placeholder)}</option>`
    : "";
  return (
    placeholderOption +
    options
      .map(
        ({ value, label }) =>
          `<option value="${escapeHtml(value)}"${value === selectedValue ? " selected" : ""}>${escapeHtml(label)}</option>`
      )
      .join("")
  );
}

export function renderField({
  name,
  label,
  value = "",
  type = "text",
  placeholder = "",
  hint = "",
  error = "",
  required = false,
  options = null,
  rows = 3,
  step = null,
  min = null
}) {
  const requiredMark = required ? '<span aria-hidden="true"> *</span>' : "";
  const errorMarkup = error
    ? `<span class="field-error" id="${name}-error">${escapeHtml(error)}</span>`
    : "";
  const hintMarkup = hint
    ? `<span class="field-hint">${escapeHtml(hint)}</span>`
    : "";
  const describedBy = [
    hint ? `${name}-hint` : "",
    error ? `${name}-error` : ""
  ]
    .filter(Boolean)
    .join(" ");
  const accessibility = [
    required ? "required" : "",
    error ? 'aria-invalid="true"' : "",
    describedBy ? `aria-describedby="${describedBy}"` : ""
  ]
    .filter(Boolean)
    .join(" ");
  const hintWithId = hintMarkup
    ? hintMarkup.replace('class="field-hint"', `class="field-hint" id="${name}-hint"`)
    : "";

  let control;
  if (options) {
    control = `<select id="${name}" name="${name}" ${accessibility}>${renderSelectOptions(options, value, placeholder)}</select>`;
  } else if (type === "textarea") {
    control = `<textarea id="${name}" name="${name}" rows="${rows}" placeholder="${escapeHtml(placeholder)}" ${accessibility}>${escapeHtml(value)}</textarea>`;
  } else {
    const numericAttributes = [
      step !== null ? `step="${escapeHtml(step)}"` : "",
      min !== null ? `min="${escapeHtml(min)}"` : ""
    ]
      .filter(Boolean)
      .join(" ");
    control = `<input id="${name}" name="${name}" type="${escapeHtml(type)}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" ${numericAttributes} ${accessibility} />`;
  }

  return `<div class="field"><label for="${name}">${escapeHtml(label)}${requiredMark}</label>${control}${hintWithId}${errorMarkup}</div>`;
}
