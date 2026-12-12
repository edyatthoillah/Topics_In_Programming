# Pertemuan 09 — Struktur Data

Website pembelajaran interaktif untuk mata kuliah **Topics in Programming**. Dibangun menggunakan HTML, CSS, dan Vanilla JavaScript tanpa framework.

## Materi
- Konsep dasar dan klasifikasi struktur data (linear & non-linear).
- Array, Linked List, Stack (LIFO), Queue (FIFO), Binary Search Tree, dan Graph.
- Simulasi tambah, hapus, pencarian, serta traversal.
- Evaluasi performa dan tabel kompleksitas Big-O dengan catatan implementasi.
- Kuis interaktif dengan skor dan pembahasan.

## Menjalankan
Tidak memerlukan instalasi dependency atau proses build.

1. Clone repository.
2. Buka folder `Pertemuan-09-Struktur-Data`.
3. Buka `index.html` melalui browser, atau jalankan Live Server dari editor.

## Struktur folder
```
Pertemuan-09-Struktur-Data/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Evaluasi kompleksitas dan keterbatasan demo

| Struktur | Operasi utama | Kompleksitas | Catatan implementasi |
|---|---|---|---|
| Array | Akses indeks | O(1) | Pencarian O(n); insert/delete di tengah O(n) karena pergeseran. |
| Linked List | Akses/pencarian | O(n) | Insert/delete O(1) setelah node/posisi ditemukan; menemukan posisi tetap O(n). |
| Stack | Push/Pop | O(1) | Implementasi array dinamis; push amortized O(1), pop O(1). |
| Queue | Enqueue/Dequeue | Enqueue O(1), dequeue O(n) pada demo | Demo memakai `Array.shift()`; circular buffer/head index dapat membuat dequeue O(1). |
| Binary Search Tree | Search/Insert/Delete | Rata-rata O(log n), terburuk O(n) | BST tidak self-balancing; data berurutan dapat membentuk pohon miring. |
| Graph | BFS/DFS | O(V + E) secara teoretis dengan adjacency list | Implementasi demo masih memindai daftar edge untuk tiap vertex; adjacency list per vertex akan lebih efisien. |

**n** = jumlah elemen, **V** = jumlah vertex, **E** = jumlah edge.

Big-O adalah analisis asimtotik, bukan hasil benchmark waktu (ms). Hasil nyata bergantung pada perangkat, browser, ukuran input, dan kondisi runtime. Untuk benchmark yang adil, gunakan ukuran input dan lingkungan identik, lakukan warm-up serta beberapa pengulangan, lalu laporkan median.

## Evaluasi per metode

### Array
- Akses indeks: O(1), sangat baik untuk pembacaan acak.
- Search: O(n) tanpa pengurutan.
- Append: O(1) amortized pada array dinamis.
- Insert/delete di tengah: O(n) karena pergeseran.
- Kelebihan: akses cepat dan locality memori baik.
- Kekurangan: perubahan di tengah mahal.

### Linked List
- Akses/search: O(n), harus menelusuri node.
- Insert/delete: O(1) jika referensi node yang relevan sudah diketahui.
- Kelebihan: perubahan struktur node fleksibel.
- Kekurangan: overhead pointer dan locality memori lebih buruk.
- Catatan: simulasi UI merepresentasikan urutan node, belum mengalokasikan node/pointer fisik secara eksplisit.

### Stack
- Push: O(1) amortized; Pop: O(1).
- Search: O(n).
- Kelebihan: sangat efisien untuk pola LIFO.
- Kekurangan: akses hanya dari top sesuai abstraksi stack.

### Queue
- Enqueue: O(1).
- Dequeue pada implementasi demo saat ini: O(n), karena menggunakan `Array.shift()`.
- Solusi performa: circular buffer atau head index agar dequeue O(1).
- Kelebihan: tepat untuk FIFO dan antrean layanan.

### Binary Search Tree
- Search/insert/delete: O(log n) saat tree seimbang, O(n) pada kondisi terburuk.
- In-order traversal: O(n).
- Kelebihan: pencarian dan traversal terurut efisien bila bentuk tree baik.
- Kekurangan: demo belum melakukan self-balancing; AVL/Red-Black Tree cocok untuk kebutuhan jaminan O(log n).

### Graph
- BFS/DFS dengan adjacency list standar: O(V + E).
- Tambah vertex: O(1) pada model daftar vertex.
- Hapus vertex: perlu memperbarui edge yang terhubung, umumnya O(V + E) pada representasi sederhana.
- Kelebihan: fleksibel memodelkan jaringan dan relasi.
- Kekurangan: biaya traversal meningkat mengikuti jumlah simpul dan sisi.
- Catatan: traversal pada demo ini masih memindai semua edge untuk setiap vertex, sehingga implementasinya belum mencapai efisiensi adjacency list per vertex pada semua bentuk graph.

## Catatan pengembangan lanjutan
- Queue dapat diubah menjadi circular buffer agar dequeue O(1).
- Graph dapat memakai adjacency list per vertex dan UI untuk menambah/menghapus edge.
- BST dapat diganti AVL/Red-Black Tree bila dibutuhkan jaminan O(log n).
- Tambahkan benchmark terukur (median waktu) sebelum membuat klaim performa runtime.

---
**Topics in Programming · Pertemuan 09**
