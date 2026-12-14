import type { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = { title: 'Kebijakan privasi' };

const P = ({ children }: { children: React.ReactNode }) => <p className="muted">{children}</p>;

export default function Page() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Kebijakan privasi"
      lead="Data usaha dan pelanggan kamu adalah milik kamu. Halaman ini menjelaskan data apa yang kami simpan dan bagaimana kami menjaganya."
      updated="1 Maret 2027"
      sections={[
        { title: 'Data yang kami kumpulkan', body: <P>Data akun (nama, email, nomor WhatsApp), data usaha (produk, harga, sesi PO), data mitra yang kamu undang, serta data transaksi yang diproses lewat mitra pembayaran kami.</P> },
        { title: 'Cara kami memakai data', body: <P>Data dipakai untuk menjalankan layanan: mencatat pesanan, membuat tagihan, mengirim notifikasi, dan menyusun rekap produksi. Kami tidak menjual data kepada pihak mana pun.</P> },
        { title: 'Penyimpanan & keamanan', body: <P>Data disimpan di pusat data di Indonesia dengan enkripsi saat dikirim dan saat disimpan. Akses tim internal dibatasi dan tercatat.</P> },
        { title: 'Hak kamu', body: <P>Kamu bisa mengunduh seluruh data dalam format Excel kapan saja, meminta koreksi, atau meminta penghapusan akun. Data dihapus permanen paling lambat 30 hari setelah permintaan.</P> },
        { title: 'Kontak', body: <P>Pertanyaan soal privasi bisa dikirim ke privasi@prapesan.id atau lewat WhatsApp tim dukungan.</P> },
      ]}
    />
  );
}
