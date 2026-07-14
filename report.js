const fs = require('fs');
const path = require('path');

function generateHTMLReport(report) {
  const passed = report.filter((r) => r.Status === 'PASS').length;
  const failed = report.filter((r) => r.Status === 'FAIL').length;
  const overall = failed === 0 ? 'PASS' : 'FAIL';

  const rows = report
    .map(
      (r) => `
      <tr class="${r.Status.toLowerCase()}">
        <td>${r.TestCase}</td>
        <td><span class="badge ${r.Status.toLowerCase()}">${r.Status}</span></td>
        <td>${r.ExecutionTime}</td>
        <td>${escapeHtml(r.Remarks)}</td>
      </tr>`
    )
    .join('');

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Slapwoods Checkout Report</title>
<style>
  body { font-family: -apple-system, Segoe UI, Roboto, sans-serif; background: #f4f5f7; margin: 0; padding: 24px; color: #1a1a1a; }
  .container { max-width: 900px; margin: 0 auto; background: #fff; border-radius: 8px; box-shadow: 0 1px 4px rgba(0,0,0,0.1); overflow: hidden; }
  .header { padding: 20px 24px; border-bottom: 1px solid #eee; }
  .summary { display: flex; gap: 20px; padding: 16px 24px; background: #fafafa; border-bottom: 1px solid #eee; font-size: 14px; }
  table { width: 100%; border-collapse: collapse; }
  th, td { text-align: left; padding: 10px 14px; font-size: 13px; border-bottom: 1px solid #eee; }
  th { background: #fafafa; font-size: 12px; text-transform: uppercase; color: #666; }
  tr.fail { background: #fff5f5; }
  .badge { padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; }
  .badge.pass { background: #d1f7dd; color: #17703a; }
  .badge.fail { background: #ffdde0; color: #c0202f; }
</style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Slapwoods Checkout Test Report</h1>
      <div>Overall: <strong>${overall}</strong></div>
    </div>
    <div class="summary">
      <div>Total: <strong>${report.length}</strong></div>
      <div>Passed: <strong>${passed}</strong></div>
      <div>Failed: <strong>${failed}</strong></div>
      <div>Run at: <strong>${new Date().toLocaleString()}</strong></div>
    </div>
    <table>
      <thead><tr><th>Test Case</th><th>Status</th><th>Time</th><th>Remarks</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
</body>
</html>`;

  const outDir = path.join(__dirname, 'reports');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
  const outPath = path.join(outDir, `report-${Date.now()}.html`);
  fs.writeFileSync(outPath, html);
  console.log(`\nReport written to: ${outPath}`);
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

module.exports = { generateHTMLReport };