import type { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = { title: 'Syarat layanan' };

const P = ({ children }: { children: React.ReactNode }) => <p className="muted">{children}</p>;

export default function Page() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Syarat layanan"
      lead="Ketentuan penggunaan Prapesan untuk owner usaha, tim, dan mitra yang memesan lewat sistem."
      updated="1 Maret 2027"
      sections={[
        { title: 'Akun & tanggung jawab', body: <P>Owner bertanggung jawab atas akun usaha, anggota tim yang diundang, serta kebenaran informasi produk dan harga yang ditampilkan kepada mitra.</P> },
        { title: 'Uji coba & paket', body: <P>Uji coba gratis berlaku 14 hari tanpa kartu kredit. Setelah itu, paket dapat diaktifkan secara bulanan atau tahunan dan dapat dihentikan kapan saja tanpa biaya penalti.</P> },
        { title: 'Pembayaran', body: <P>Pembayaran mitra diproses oleh penyedia pembayaran berlisensi Bank Indonesia. Dana diteruskan ke rekening usaha sesuai jadwal settlement penyedia pembayaran.</P> },
        { title: 'Penggunaan yang dilarang', body: <P>Layanan tidak boleh dipakai untuk menjual barang terlarang, penipuan, atau aktivitas yang melanggar hukum Republik Indonesia.</P> },
        { title: 'Perubahan ketentuan', body: <P>Perubahan penting diberitahukan lewat email dan WhatsApp paling lambat 14 hari sebelum berlaku.</P> },
      ]}
    />
  );
}
