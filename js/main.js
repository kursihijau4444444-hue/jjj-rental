/**
 * jjj rental - Main JavaScript
 * Rental Motor & Mobil Bandung
 */

// Nomor WhatsApp (format internasional tanpa +)
const WA_PHONE = '6287763311490';

/**
 * Inisialisasi saat DOM siap
 */
document.addEventListener('DOMContentLoaded', function () {
  // Tahun berjalan di footer
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

/**
 * Tombol WA umum (floating & hero)
 * Membuka chat WhatsApp dengan pesan umum
 */
function openGeneralWhatsApp() {
  var text = [
    'Halo Admin jjj rental,',
    '',
    'Saya ingin menanyakan ketersediaan unit rental (motor/mobil) di Bandung.',
    'Mohon informasinya, terima kasih.'
  ].join('\n');

  var url = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(text);
  window.open(url, '_blank');
}

/**
 * Tombol booking per kendaraan
 * Membuka chat WhatsApp dengan pesan template sesuai pesanan
 * @param {string} kategori - Motor / Mobil
 * @param {string} namaKendaraan - Nama unit (misal: Beat Street 2023)
 * @param {string} paket - Paket durasi (misal: 24 jam weekday)
 * @param {string} harga - Harga dalam format string (misal: 80.000)
 */
function orderViaWhatsApp(kategori, namaKendaraan, paket, harga) {
  var text = [
    'Halo Admin jjj rental,',
    '',
    'Saya ingin pesan:',
    '- Kategori: ' + kategori,
    '- Kendaraan: ' + namaKendaraan,
    '',
    'Mohon info ketersediaan unit dan pilihan durasi/harga yang tersedia, terima kasih.'
  ].join('\n');

  var url = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(text);
  window.open(url, '_blank');
}
