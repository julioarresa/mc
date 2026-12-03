"use strict";
const hydraulics = (() => {
  const rho = 1000;
  const g = 9.81;
  const coefficients = {70: 0.35, 45: 3.2, 25: 60};
  function bernoulli(flowLpm, diameterMm) {
    const q = flowLpm / 60000;
    const v1 = q / (Math.PI * 0.045 ** 2 / 4);
    const v2 = q / (Math.PI * (diameterMm / 1000) ** 2 / 4);
    const dynamic1 = rho * v1 ** 2 / 2 / 100000;
    const dynamic2 = rho * v2 ** 2 / 2 / 100000;
    return {v1, v2, dynamic1, dynamic2, pressure1: 6, pressure2: 6 + dynamic1 - dynamic2, total: 6 + dynamic1};
  }
  function hose(flow, length, diameter, height, pressure, extra) {
    if (![flow, length, diameter, height, pressure, extra].every(Number.isFinite) || flow <= 0 || length < 0 || pressure < 0 || extra < 0 || !Object.hasOwn(coefficients, diameter)) throw new RangeError("Revisa los valores y sus unidades.");
    const friction = coefficients[diameter] / 10 * (flow / 100) ** 2 * (length / 100);
    const elevation = rho * g * height / 100000;
    return {friction, elevation, pressure: pressure + friction + elevation + extra};
  }
  return {bernoulli, hose};
})();
const formatHydraulic = (value, digits = 2) => value.toLocaleString("es-ES", {minimumFractionDigits: digits, maximumFractionDigits: digits});
document.querySelectorAll('a[href="#images"]').forEach(link => {
  link.addEventListener("click", () => document.querySelector("#tab-images").click());
});
const flowSlider = document.querySelector("#flow-slider");
const diameterSlider = document.querySelector("#diameter-slider");
function renderBernoulli() {
  const flow = Number(flowSlider.value);
  const diameter = Number(diameterSlider.value);
  const values = hydraulics.bernoulli(flow, diameter);
  document.querySelector("#flow-value").value = flow;
  document.querySelector("#diameter-value").value = diameter;
  document.querySelector("#bernoulli-values").innerHTML = `<tr><th scope="row">Entrada · 45 mm</th><td>${formatHydraulic(values.v1)}</td><td>6,00</td><td>${formatHydraulic(values.dynamic1, 3)}</td></tr><tr><th scope="row">Salida · ${diameter} mm</th><td>${formatHydraulic(values.v2)}</td><td>${formatHydraulic(values.pressure2)}</td><td>${formatHydraulic(values.dynamic2, 3)}</td></tr>`;
  document.querySelector("#bernoulli-total").textContent = `Presión total ideal en ambos puntos: ${formatHydraulic(values.total, 3)} bar. ${diameter < 45 ? "Al estrechar, aumenta la velocidad y disminuye la presión estática." : diameter > 45 ? "Al ensanchar, disminuye la velocidad y aumenta la presión estática." : "A igual sección, se mantienen la velocidad y la presión estática."}`;
}
flowSlider.addEventListener("input", renderBernoulli);
diameterSlider.addEventListener("input", renderBernoulli);
renderBernoulli();
const hoseForm = document.querySelector("#hose-form");
function renderHose(event) {
  event?.preventDefault();
  const output = document.querySelector("#hose-result");
  if (!hoseForm.reportValidity()) return;
  const form = new FormData(hoseForm);
  try {
    const values = hydraulics.hose(...["flow", "length", "diameter", "height", "pressure", "extra"].map(key => Number(form.get(key))));
    const pressure = Number(form.get("pressure"));
    const extra = Number(form.get("extra"));
    output.textContent = `Pérdidas en manguera: ${formatHydraulic(values.friction, 3)} bar. Desnivel: ${formatHydraulic(values.elevation, 3)} bar. Presión de bomba: ${formatHydraulic(pressure, 3)} + ${formatHydraulic(values.friction, 3)} + (${formatHydraulic(values.elevation, 3)}) + ${formatHydraulic(extra, 3)} = ${formatHydraulic(values.pressure, 3)} bar. ${values.pressure < 0 ? "El resultado negativo indica que el desnivel aporta más carga que la demanda introducida; este modelo no resuelve el control de ese exceso." : "Resultado del modelo simplificado del resumen."}`;
  } catch (error) {
    output.textContent = error.message;
  }
}
hoseForm.addEventListener("submit", renderHose);
renderHose();
