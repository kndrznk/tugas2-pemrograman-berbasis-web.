const { createApp, ref, reactive, watch, onMounted } = Vue;

createApp({
  setup() {

    // ==========================
    // DATA DASAR
    // ==========================
    const dataAsli = reactive([...window.DUMMY.stok]);
    const upbjjList = ref(window.DUMMY.upbjjList);

    // FILTER & SORT
    const filters = reactive({
      upbjj: "",
      kategori: "",
      stokSpecial: ""
    });

    const sortBy = ref("");

    // Kategori yang muncul bergantung UT daerah
    const kategoriOptions = ref([]);


    // ==========================
    // WATCH UT-DAERAH → UPDATE KATEGORI
    // ==========================
    watch(() => filters.upbjj, (baru) => {
      if (!baru) {
        kategoriOptions.value = [];
        filters.kategori = "";
        return;
      }

      kategoriOptions.value = [
        ...new Set(
          dataAsli
            .filter(item => item.upbjj === baru)
            .map(item => item.kategori)
        )
      ];

      // reset kategori
      filters.kategori = "";
    });


    // ==========================
    // DISPLAY LIST
    // ==========================
    const displayedList = ref([...dataAsli]);

    const applyFilters = () => {
      let list = [...dataAsli];

      if (filters.upbjj)
        list = list.filter(i => i.upbjj === filters.upbjj);

      if (filters.kategori)
        list = list.filter(i => i.kategori === filters.kategori);

      // stok < safety
      if (filters.stokSpecial === "belowSafety")
        list = list.filter(i => i.qty < i.safety && i.qty > 0);

      // stok = 0
      if (filters.stokSpecial === "zero")
        list = list.filter(i => i.qty === 0);

      // SORT
      switch (sortBy.value) {
        case "judul": list.sort((a, b) => a.judul.localeCompare(b.judul)); break;
        case "qtyAsc": list.sort((a, b) => a.qty - b.qty); break;
        case "qtyDesc": list.sort((a, b) => b.qty - a.qty); break;
        case "hargaAsc": list.sort((a, b) => a.harga - b.harga); break;
        case "hargaDesc": list.sort((a, b) => b.harga - a.harga); break;
      }

      displayedList.value = list;
    };


    const resetFilters = () => {
      filters.upbjj = "";
      filters.kategori = "";
      filters.stokSpecial = "";
      sortBy.value = "";
      kategoriOptions.value = [];
      displayedList.value = [...dataAsli];
    };


    // ==========================
    // TOAST
    // ==========================
    const toast = reactive({
      show: false,
      message: "",
      type: "success"
    });

    const showToast = (msg, type = "success") => {
      toast.message = msg;
      toast.type = type;
      toast.show = true;

      setTimeout(() => {
        toast.show = false;
      }, 2000);
    };


    // ==========================
    // MODAL ADD & EDIT
    // ==========================
    const modal = reactive({
      show: false,
      mode: "add",
      originalKode: null,
      form: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: ""
      }
    });

    const openAddModal = () => {
      modal.show = true;
      modal.mode = "add";
      modal.originalKode = null;
      modal.form = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: ""
      };
    };

    const openEditModal = (item) => {
      modal.show = true;
      modal.mode = "edit";

      modal.originalKode = item.kode;   // primary key
      modal.form = { ...item };         // isi form dari data asli
    };

    const closeModal = () => {
      modal.show = false;
    };


    // ==========================
    // CRUD FUNCTIONS
    // ==========================
    const doAdd = () => {
      dataAsli.push({ ...modal.form });
      applyFilters();
      showToast("Data berhasil ditambahkan ✅", "success");
      closeModal();
    };


    const doUpdate = () => {
      const targetIndex = dataAsli.findIndex(
        d => d.kode === modal.originalKode
      );

      if (targetIndex !== -1) {
        dataAsli[targetIndex] = { ...modal.form };

        applyFilters();
        showToast("Perubahan disimpan ✅", "success");
      }

      closeModal();
    };


    const removeItem = (idx) => {
      if (confirm("Hapus data ini?")) {
        dataAsli.splice(idx, 1);
        applyFilters();
        showToast("Data dihapus 🗑️", "error");
      }
    };


    // ==========================
    // GREETING
    // ==========================
    const greeting = ref("");
    onMounted(() => {
      const hour = new Date().getHours();
      greeting.value =
        hour < 11 ? "Selamat Pagi ☀️" :
        hour < 15 ? "Selamat Siang 🌤️" :
        hour < 18 ? "Selamat Sore 🌇" :
                     "Selamat Malam 🌙";
    });


    // ==========================
    // RETURN KE TEMPLATE
    // ==========================
    return {
      upbjjList,
      kategoriOptions,
      filters,
      sortBy,
      displayedList,
      modal,
      toast,

      greeting,

      applyFilters,
      resetFilters,

      openAddModal,
      openEditModal,
      closeModal,

      doAdd,
      doUpdate,
      removeItem
    };
  }
}).mount("#app");