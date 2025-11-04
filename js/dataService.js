window.dataService = (function() {
  const collectionName = 'nilai';

  async function getAllNilai() {
    const snapshot = await db.collection(collectionName).orderBy('createdAt', 'desc').get();
    const arr = [];
    snapshot.forEach(doc => {
      arr.push({ id: doc.id, data: doc.data() });
    });
    return arr;
  }

// Menambah dokumen baru ke koleksi 'nilai'.
  async function addNilai(dataObj) {
    const docRef = await db.collection(collectionName).add(dataObj);
    await db.collection(collectionName).doc(docRef.id).update({ id_nilai: docRef.id });
    return docRef.id;
  }

// fungsi update dan hapus dokumen disediakan untuk pengembangan lebih lanjut.
//Meng-update dokumen yang ada
  async function updateNilai(docId, updateObj) {
    await db.collection(collectionName).doc(docId).update(updateObj);
  }

//Menghapus dokumen berdasarkan id.
  async function deleteNilai(docId) {
    await db.collection(collectionName).doc(docId).delete();
  }

  return {
    getAllNilai,
    addNilai,
    updateNilai,
    deleteNilai
  };
})();
