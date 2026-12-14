import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = { title: 'Pusat bantuan' };

const faq = (items: [string, string][]) => (
  <div className="faq" style={{ margin: 0 }}>
    {items.map(([q, a]) => (
      <details key={q}>
        <summary>{q}</summary>
        <p>{a}</p>
      </details>
    ))}
  </div>
);

export default function Page() {
  return (
    <InfoPage
      eyebrow="Pusat bantuan"
      title="Ada yang bisa kami bantu?"
      lead="Panduan singkat untuk owner, admin, dan reseller. Tidak ketemu jawabannya? Tim kami siap membantu lewat WhatsApp."
      sections={[
        { title: 'Memulai', body: faq([
          ['Bagaimana cara membuka sesi PO pertama?', 'Masuk ke Sesi PO → Buat sesi, isi nama dan tanggal tutup, pilih produk beserta kuotanya, lalu bagikan link PO ke grup WhatsApp mitra.'],
          ['Bisakah memindahkan data dari spreadsheet?', 'Bisa. Unduh template Excel di halaman Produk → Import, salin datanya, lalu unggah. Tim kami juga bisa membantu saat setup awal.'],
          ['Berapa lama setup sampai siap dipakai?', 'Rata-rata 15 menit: profil usaha, level harga, produk pertama, lalu undang mitra.'],
        ]) },
        { title: 'Pesanan & pembayaran', body: faq([
          ['Bagaimana DP terdeteksi otomatis?', 'Mitra membayar lewat Virtual Account atau QRIS. Begitu dana masuk, status pesanan berubah menjadi DP lunas tanpa perlu cek mutasi.'],
          ['Mitra transfer manual, bagaimana mencatatnya?', 'Buka Tagihan → Catat bayar pada invoice terkait, isi nominal dan metode, lalu tandai lunas.'],
          ['Bisakah mengirim pengingat pelunasan?', 'Bisa, pengingat terkirim otomatis H-3 sebelum jatuh tempo. Kirim manual lewat tombol Kirim pengingat di halaman Pesanan atau Tagihan.'],
        ]) },
        { title: 'Mitra & level harga', body: faq([
          ['Bagaimana mitra melihat harga sesuai levelnya?', 'Setiap mitra masuk dengan akunnya sendiri. Katalog otomatis menampilkan harga sesuai level (Distributor, Agen, Reseller, atau Member).'],
          ['Bisakah memberi harga khusus ke satu mitra?', 'Bisa. Buka detail mitra atau produk, pilih Harga khusus, lalu atur harga dan masa berlakunya.'],
        ]) },
      ]}
      aside={
        <aside className="card card--dark on-dark card--pad stack gap-4 info-aside">
          <h2 className="h3">Butuh bantuan langsung?</h2>
          <p className="small" style={{ color: '#B8BFCC' }}>Senin–Sabtu, 08.00–20.00 WIB. Rata-rata dibalas dalam 5 menit.</p>
          <a className="btn btn--accent" href="#" data-act="wa" data-text="Halo tim Prapesan, saya butuh bantuan.">Chat WhatsApp</a>
          <Link className="btn btn--secondary" href="/demo">Jadwalkan demo</Link>
        </aside>
      }
    />
  );
}
