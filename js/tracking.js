const { createApp, ref, reactive } = Vue;

createApp({
  setup() {

    // === DATA DUMMY ===
    const paketList = ref(window.DUMMY.paket);
    const ekspedisiList = ref(window.DUMMY.pengirimanList);

    // Data DO hasil input user
    const doList = ref([]);

    // === FORM ===
    const form = reactive({
      noDo: "",
      nim: "",
      nama: "",
      ekspedisi: "",
      paketKode: "",
      tanggalKirim: "",
      totalHarga: 0
    });

    const selectedPaket = ref(null);

    // === GENERATE NOMOR DO ===
    const generateDoNumber = () => {
      const year = new Date().getFullYear();
      const seq = (doList.value.length + 1)
        .toString()
        .padStart(4, "0");

      return `DO${year}-${seq}`;
    };

    // Set nomor DO awal
    form.noDo = generateDoNumber();


    // === PAKET DIPILIH ===
    const selectPaket = () => {
      selectedPaket.value = paketList.value.find(p => p.kode === form.paketKode);

      // Total harga otomatis dari paket
      form.totalHarga = selectedPaket.value ? selectedPaket.value.harga : 0;
    };


    // === SIMPAN DO BARU ===
    const addDO = () => {
      if (!form.nim || !form.nama || !form.ekspedisi || !form.paketKode || !form.tanggalKirim) {
        alert("Semua data harus diisi!");
        return;
      }

      const newDO = {
        noDo: form.noDo,
        nim: form.nim,
        nama: form.nama,
        ekspedisi: ekspedisiList.value.find(e => e.kode === form.ekspedisi)?.nama,
        paket: selectedPaket.value.nama,
        isi: selectedPaket.value.isi,
        tanggalKirim: form.tanggalKirim,
        totalHarga: form.totalHarga
      };

      // Tambahkan ke tabel DO
      doList.value.push(newDO);

      alert("Delivery Order berhasil disimpan!");

      // RESET FORM
      form.noDo = generateDoNumber();
      form.nim = "";
      form.nama = "";
      form.ekspedisi = "";
      form.paketKode = "";
      form.tanggalKirim = "";
      form.totalHarga = 0;
      selectedPaket.value = null;
    };


    return {
      form,
      paketList,
      ekspedisiList,
      doList,
      selectedPaket,
      selectPaket,
      addDO
    };
  }
}).mount("#app");