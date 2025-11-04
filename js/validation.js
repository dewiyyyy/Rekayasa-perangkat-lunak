//Fungsi validasi input sebelum data dikirim ke Firestore.

window.validasiInput = function() {
  // ambil nilai dari form
  const nim = document.getElementById('nim').value.trim();
  const nama = document.getElementById('nama').value.trim();
  const mataKuliahVal = document.getElementById('mataKuliah').value;
  const nilaiStr = document.getElementById('nilai').value.trim();

  // cek semua field wajib diisi
  if (!nim || !nama || !mataKuliahVal || nilaiStr === '') {
    return { ok: false, message: 'Semua field harus diisi.' };
  }

  // validasi NIM dimana hanya angka, panjang wajar 6-15
  const nimNumeric = /^[0-9]+$/.test(nim);
  if (!nimNumeric || nim.length < 6 || nim.length > 15) {
    return { ok: false, message: 'Format NIM tidak valid. Gunakan angka, panjang 6-15.' };
  }

  // validasi nilai angka antara 0-100
  const nilai = parseFloat(nilaiStr);
  if (isNaN(nilai) || nilai < 0 || nilai > 100) {
    return { ok: false, message: 'Nilai harus angka antara 0 dan 100.' };
  }

  // pisah kode per nama mata kuliah
  const mkParts = mataKuliahVal.split('|');
  const kode_mk = mkParts[0] || '';
  const nama_mk = mkParts[1] || '';

  // siapkan object data yang akan dikirim ke Firestore
  const data = {
    nim_mhs: nim,
    nama_mhs: nama,
    kode_mk: kode_mk,
    nama_mk: nama_mk,
    nilai: parseFloat(nilai.toFixed(2)),
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  return { ok: true, message: 'Valid', data: data };
};
