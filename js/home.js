// home.js — logika halaman index (menampilkan ucapan waktu)
const { createApp, ref, onMounted } = Vue;

createApp({
  setup() {
    const greeting = ref("");

    // Fungsi menentukan ucapan berdasarkan jam
    const setGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 11) greeting.value = "Selamat Pagi ☀️";
      else if (hour < 15) greeting.value = "Selamat Siang 🌤️";
      else if (hour < 18) greeting.value = "Selamat Sore 🌇";
      else greeting.value = "Selamat Malam 🌙";
    };

    onMounted(setGreeting);

    return { greeting };
  }
}).mount("#app");

