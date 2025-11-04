function $id(id) { return document.getElementById(id); }

// Bagian halaman index.html
const simpanBtn = $id('simpanBtn');

if (simpanBtn) {
  simpanBtn.addEventListener('click', async () => {
    uiHandler.clearAlert();

    // validasi input dulu
    const res = validasiInput();
    if (!res.ok) {
      // kalau tidak valid, tampilkan pesan dan hentikan proses
      uiHandler.showAlert('danger', res.message);
      return;
    }
    try {
      console.log('Mencoba simpan data:', res.data);

      // panggil fungsi service untuk simpan data ke Firestore
      await dataService.addNilai(res.data);

      uiHandler.showAlert('success', 'Simpan data berhasil.');
      uiHandler.resetForm();

    } catch (err) {
      // tangkap error dan tampilkan pesan umum. Detail ada di console.
      console.error('Gagal simpan:', err);
      uiHandler.showAlert('danger', 'Simpan data gagal. Cek console untuk detail.');
    }
  });
}

// Bagian halaman daftar lengkap
async function loadFullData() {
  const target = $id('tabelBodyFull');
  if (!target) return;

  try {
    // tampilkan loading sederhana
    target.innerHTML = '<tr><td colspan="6" class="text-center">Memuat...</td></tr>';
    const all = await dataService.getAllNilai();
    // render tabel tanpa tombol aksi
    uiHandler.renderTable(all, { targetBodyId: 'tabelBodyFull' });
  } catch (err) {
    console.error('Gagal load data full:', err);
    target.innerHTML = '<tr><td colspan="6" class="text-danger text-center">Gagal memuat data. Cek console.</td></tr>';
  }
}

// Jalankan ketika halaman selesai dimuat
window.addEventListener('load', () => {
  loadFullData().catch(e => console.warn(e));
});
