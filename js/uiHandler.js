window.uiHandler = (function() {
  const alertArea = document.getElementById('alertArea');

// Menampilkan pesan singkat di atas halaman.
  function showAlert(type, message) {
    const escaped = String(message).replace(/</g, "&lt;").replace(/>/g, "&gt;");
    alertArea.innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show" role="alert">
        ${escaped}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>`;
    window.scrollTo({top:0, behavior:'smooth'});
  }

// Menghapus alert yang sedang tampil.
  function clearAlert() {
    alertArea.innerHTML = '';
  }

// Mereset form input
  function resetForm() {
    const f = document.getElementById('nilaiForm');
    if (f) f.reset();
  }

//Merender baris tabel berdasarkan data yang diberikan.
  function renderTable(rows, options = {}) {
    const targetBodyId = options.targetBodyId || 'tabelBody';
    const tbody = document.getElementById(targetBodyId);
    if (!tbody) return;

    if (!rows || rows.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center">Belum ada data.</td></tr>';
      return;
    }

    let i = 1;
    let html = '';
    rows.forEach(r => {
      const d = r.data || {};
      html += `
        <tr>
          <td>${i++}</td>
          <td>${escapeHtml(d.nim_mhs || '')}</td>
          <td>${escapeHtml(d.nama_mhs || '')}</td>
          <td>${escapeHtml(d.kode_mk || '')}</td>
          <td>${escapeHtml(d.nama_mk || '')}</td>
          <td>${d.nilai !== undefined ? d.nilai : ''}</td>
        </tr>
      `;
    });
    tbody.innerHTML = html;
  }

// escape berfungsi untuk mengganti karakter berbahaya supaya aman ditampilkan di HTML.
  function escapeHtml(text) {
    if (!text) return '';
    return String(text).replace(/[&<>"'`=\/]/g, function(s){
      return ({
        '&':'&amp;',
        '<':'&lt;',
        '>':'&gt;',
        '"':'&quot;',
        "'":'&#39;',
        '/':'&#x2F;',
        '`':'&#x60;',
        '=':'&#x3D;'
      })[s];
    });
  }

  return {
    showAlert,
    clearAlert,
    resetForm,
    renderTable
  };
})();
