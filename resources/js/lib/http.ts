// Permintaan ke server: menyertakan token CSRF dan mengubah galat menjadi pesan yang siap ditampilkan.
export type Reply = { title?: string; desc?: string; redirect?: string } & Record<string, unknown>;

const token = () => document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')!.content;

export async function send<T extends Reply = Reply>(method: 'POST' | 'PUT' | 'PATCH' | 'DELETE', url: string, data?: object | FormData): Promise<T> {
  const isForm = data instanceof FormData;
  let res: Response;
  try {
    res = await fetch(url, {
      method,
      headers: { Accept: 'application/json', 'X-CSRF-TOKEN': token(), ...(isForm ? {} : { 'Content-Type': 'application/json' }) },
      body: isForm ? data : JSON.stringify(data ?? {}),
    });
  } catch {
    throw new Error('Tidak terhubung ke server. Periksa koneksi lalu coba lagi.');
  }
  const body = await res.json().catch(() => ({}));
  if (res.ok) return body as T;
  if (res.status === 419 || res.status === 401) throw new Error('Sesimu sudah habis. Muat ulang halaman lalu masuk lagi.');
  if (res.status === 429) throw new Error('Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.');
  const first = Object.values((body as { errors?: Record<string, string[]> }).errors ?? {})[0]?.[0];
  throw new Error(first || (res.status < 500 && (body as { message?: string }).message) || 'Server sedang bermasalah. Coba lagi sebentar lagi.');
}
