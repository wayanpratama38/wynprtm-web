# Kenapa Javascript?

> "JavaScript adalah bahasa pemrograman yang paling banyak disalahpahami di dunia." — Douglas Crockford

## Raja yang Tidak Disengaja

Javascript hanya dibuat dalam 10 hari oleh Brendan Eich pada tahun 1995. Tidak ada yang memprediksi bahwa bahasa ini akan menjadi bahasa pemrograman yang paling banyak digunakan di planet ini. Sekarang, Javascript bisa dijalankan di:

- **Browser** (frontend)
- **Server** (Node.js, Deno, Bun)
- **Aplikasi mobile** (React Native)
- **Aplikasi desktop** (Electron)
- **Perangkat IoT**

## Kenapa Vanilla JS Masih Relevan

Di era framework yang bertumpuk-tumpuk, kembali ke vanilla JavaScript sebenarnya membuat kamu jadi developer yang **lebih baik**. Alasannya:

### 1. Kamu Memahami Fondasinya

Ketika kamu memahami cara kerja `event loop`, cara `prototypal inheritance` bekerja, dan cara `closure` menangkap variabel — kamu tidak hanya menyalin jawaban dari Stack Overflow. Kamu benar-benar *paham*.

```javascript
// Ini bukan sihir kalau kamu paham closure
function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.getCount();  // 2
```

### 2. Lebih Sedikit Masalah Dependency

Setiap `npm install` adalah sebuah komitmen. Kamu mempercayakan orang lain untuk menjaga kode di project kamu. Vanilla JS punya **nol dependency**.

```bash
# Ironi dari pengembangan web modern
$ npm install left-pad
# 11 baris kode. Sekarang dengan 4 dependency tambahan.
```

### 3. Performa

Tidak ada virtual DOM diffing. Tidak ada overhead framework. Tidak ada bundle size yang membengkak.

```javascript
// Manipulasi DOM vanilla itu cepat
document.querySelector('#app').innerHTML = '<h1>Halo Dunia</h1>';

// vs React yang perlu createRoot, rekonsiliasi, dll.
```

### 4. Platform Web Sekarang Sudah Sangat Kuat

Browser modern memberikan banyak fitur secara gratis:

- **Web Components** — model komponen native
- **Fetch API** — tidak perlu axios
- **CSS Container Queries** — responsive tanpa JS
- **View Transitions API** — animasi tanpa library
- **Web Workers** — multithreading bawaan

## Kapan Harus Pakai Framework

Framework itu tidak buruk. Gunakan ketika:

- Membangun SPA besar dengan state management yang kompleks
- Bekerja dalam tim yang butuh struktur dan konvensi
- Project-nya memang membutuhkan

## Kesimpulan

Pelajari vanilla JavaScript dulu. Baru kemudian pilih framework dengan **sengaja**, bukan karena tutorial menyuruhmu. Developer terbaik adalah yang memahami apa yang terjadi di balik layar.

> "Sembarang orang bisa menulis kode yang dimengerti komputer. Programmer yang baik menulis kode yang dimengerti manusia." — Martin Fowler

---

*Gimana menurut kamu? Tim vanilla atau tim framework? Tulis di kolom komentar.*
