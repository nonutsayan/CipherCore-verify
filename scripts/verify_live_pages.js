Promise.all([
  fetch('https://nonutsayan.github.io/CipherCore-verify/?t=' + Date.now()).then(async r => ({ status: r.status, html: await r.text() })),
  fetch('https://nonutsayan.github.io/CipherCore-verify/portal.html?t=' + Date.now()).then(async r => ({ status: r.status, html: await r.text() }))
]).then(([idx, prt]) => {
  console.log('Landing Status:', idx.status, 'Bytes:', idx.html.length);
  console.log('Landing Has cvEvidenceModal?', idx.html.includes('id="cvEvidenceModal"'));
  console.log('Landing Has forensicDiffModal?', idx.html.includes('id="forensicDiffModal"'));
  console.log('Landing Has openCvEvidenceModal?', idx.html.includes('openCvEvidenceModal'));
  console.log('Landing Has openForensicDiffModal?', idx.html.includes('openForensicDiffModal'));
  console.log('Landing Has openReportModal?', idx.html.includes('openReportModal'));
  console.log('Landing Has SYNTH_LAND_DEED_PUNE_ALTERED?', idx.html.includes('SYNTH_LAND_DEED_PUNE_ALTERED.pdf'));
  console.log('Landing B64 bloat removed?', !idx.html.includes('LAB_FACILITY_PHOTO_B64'));

  console.log('Portal Status:', prt.status, 'Bytes:', prt.html.length);
  console.log('Portal Has reportModal?', prt.html.includes('id="reportModal"'));
  console.log('Portal Has inspectUploadedDocumentBytes?', prt.html.includes('inspectUploadedDocumentBytes'));
  console.log('Portal Has getModalTargetApp?', prt.html.includes('getModalTargetApp'));
  console.log('Portal Has cc-theme sync?', prt.html.includes("localStorage.getItem('cc-theme')"));
  console.log('Portal Has Client Sandbox pill?', prt.html.includes('Client Sandbox'));

  const ok = idx.status === 200 && prt.status === 200
    && idx.html.includes('id="cvEvidenceModal"')
    && idx.html.includes('id="forensicDiffModal"')
    && idx.html.includes('SYNTH_LAND_DEED_PUNE_ALTERED.pdf')
    && !idx.html.includes('LAB_FACILITY_PHOTO_B64')
    && prt.html.includes('id="reportModal"')
    && prt.html.includes('inspectUploadedDocumentBytes')
    && prt.html.includes('getModalTargetApp')
    && prt.html.includes("localStorage.getItem('cc-theme')");

  if (!ok) {
    console.error('LIVE VERIFICATION FAILED');
    process.exit(1);
  }
  console.log('ALL LIVE PAGE CHECKS PASSED');
});
