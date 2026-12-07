/**
 * Pusat Data Website Desa (Mode Data Contoh / Placeholder)
 *
 * Cara mengganti dengan data asli desa:
 * Ubah isi objek di bawah ini. Seluruh halaman website akan ikut terbarui otomatis.
 */

export interface StatistikDesa {
  label: string;
  nilai: string;
  satuan: string;
}

export interface LayananWarga {
  id: string;
  nama: string;
  estimasi: string;
  ringkas: string;
  syarat: string[];
  alur: string;
}

export interface ProdukUmkm {
  id: string;
  nama: string;
  pemilik: string;
  dusun: string;
  harga: string;
  deskripsi: string;
}

export const profilDesa = {
  nama: 'Desa Sukamaju',
  kecamatan: 'Kecamatan Cisarua',
  kabupaten: 'Kabupaten Contoh',
  provinsi: 'Jawa Barat',
  tagline: 'Layanan warga yang cepat, anggaran terbuka, dan ruang tumbuh usaha lokal.',
  deskripsiSingkat:
    'Portal resmi pemerintahan Desa Sukamaju. Warga dapat mengecek syarat administrasi, membaca agenda dusun, hingga memesan hasil bumi tetangga sendiri langsung dari ponsel.',
  alamatBalai: 'Jl. Raya Desa Sukamaju No. 12, Dusun Krajan',
  jamLayanan: 'Senin sampai Jumat, 08.00 - 15.00 WIB',
  whatsappAdmin: '6281234567890',
  email: 'halo@desasukamaju.desa.id',
  koordinat: '6.8168° LS, 107.6191° BT',
  luasWilayah: '412 Hektare',
  ketinggian: '680 mdpl',
} as const;

export const statistikDesa: StatistikDesa[] = [
  { label: 'Total Penduduk', nilai: '4.280', satuan: 'Jiwa' },
  { label: 'Kepala Keluarga', nilai: '1.315', satuan: 'KK' },
  { label: 'Wilayah Dusun', nilai: '4', satuan: 'Dusun / 18 RT' },
  { label: 'UMKM Terdaftar', nilai: '36', satuan: 'Unit Usaha' },
];

export const daftarLayanan: LayananWarga[] = [
  {
    id: 'pengantar-ktp-kk',
    nama: 'Surat Pengantar KTP & KK',
    estimasi: '15 Menit',
    ringkas: 'Pengantar resmi dari desa untuk perekaman KTP baru, pindah alamat, atau pembaruan Kartu Keluarga.',
    syarat: [
      'Surat pengantar dari Ketua RT dan RW setempat',
      'Fotokopi Kartu Keluarga lama (2 lembar)',
      'Dokumen pendukung perubahan data (akta lahir atau buku nikah)',
    ],
    alur: 'Bawa berkas fisik ke loket pelayanan Balai Desa atau kirim foto berkas lebih dulu lewat WhatsApp operator agar surat siap diambil.',
  },
  {
    id: 'keterangan-usaha',
    nama: 'Surat Keterangan Usaha (SKU)',
    estimasi: '20 Menit',
    ringkas: 'Bukti legalitas usaha mikro warga untuk syarat pengajuan KUR bank, koperasi, atau pendaftaran NIB.',
    syarat: [
      'Fotokopi KTP pemohon yang masih berlaku',
      'Fotokopi Kartu Keluarga',
      'Foto lokasi usaha atau surat pengantar RT',
    ],
    alur: 'Petugas desa memeriksa data domisili dan jenis usaha, lalu mencetak surat bertanda tangan Kepala Desa.',
  },
  {
    id: 'keterangan-domisili',
    nama: 'Surat Keterangan Domisili',
    estimasi: '15 Menit',
    ringkas: 'Keterangan tempat tinggal bagi warga pendatang, pekerja, atau pelajar yang tinggal sementara di desa.',
    syarat: [
      'Surat pengantar RT/RW tempat tinggal saat ini',
      'Fotokopi KTP asli pemohon',
      'Surat keterangan pemilik rumah/kos (khusus warga mengontrak)',
    ],
    alur: 'Datang ke Balai Desa pada jam kerja. Surat langsung dicetak di hari yang sama tanpa biaya.',
  },
  {
    id: 'sktm',
    nama: 'Surat Keterangan Tidak Mampu',
    estimasi: '30 Menit',
    ringkas: 'Pengantar keringanan biaya pendidikan sekolah, beasiswa kuliah, atau rujukan layanan kesehatan.',
    syarat: [
      'Pengantar RT/RW yang mencantumkan keperluan surat',
      'Fotokopi KTP dan Kartu Keluarga pemohon',
      'Kartu KIS/BPJS atau surat rujukan sekolah/rumah sakit bila ada',
    ],
    alur: 'Data dicocokkan dengan basis DTKS desa terlebih dahulu sebelum surat ditandatangani.',
  },
];

export const daftarUmkm: ProdukUmkm[] = [
  {
    id: 'kopi-lereng',
    nama: 'Kopi Robusta Lereng',
    pemilik: 'Kelompok Tani Harapan',
    dusun: 'Dusun Mekar',
    harga: 'Rp35.000 / 250g',
    deskripsi: 'Biji petik merah dari kebun warga ketinggian 680 mdpl, disangrai medium oleh sangrai lokal.',
  },
  {
    id: 'keripik-singkong',
    nama: 'Keripik Singkong Bumbu Rujak',
    pemilik: 'Dapur Ibu Wati',
    dusun: 'Dusun Krajan',
    harga: 'Rp15.000 / bungkus',
    deskripsi: 'Singkong mentega tipis renyah dengan gula aren asli tanpa pemanis buatan.',
  },
  {
    id: 'anyaman-bambu',
    nama: 'Besek & Nampan Bambu',
    pemilik: 'Perajin Pak Slamet',
    dusun: 'Dusun Kidul',
    harga: 'Mulai Rp25.000',
    deskripsi: 'Anyaman bambu tali kering oven untuk hantaran, wadah katering, hingga dekorasi rumah.',
  },
  {
    id: 'madu-kaliandra',
    nama: 'Madu Murni Kaliandra',
    pemilik: 'Ternak Lebah Sari Alam',
    dusun: 'Dusun Wetan',
    harga: 'Rp85.000 / 500ml',
    deskripsi: 'Panen berkala dari lebah lokal di pinggir hutan desa, disaring bersih tanpa campuran.',
  },
];
