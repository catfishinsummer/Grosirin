import { Link } from 'react-router-dom';

const SyaratKetentuan = () => {
  const sections = [
    {
      icon: 'bi-person-check',
      judul: '1. Persyaratan Pengguna',
      isi: [
        'Pengguna harus berusia minimal 17 tahun atau memiliki izin dari orang tua/wali.',
        'Satu orang hanya diperbolehkan memiliki satu akun aktif di platform Grosirin.',
        'Pengguna wajib memberikan informasi yang akurat, lengkap, dan terkini saat pendaftaran.',
        'Pengguna bertanggung jawab menjaga kerahasiaan kata sandi dan keamanan akun mereka.',
        'Grosirin berhak menangguhkan atau menghapus akun yang melanggar ketentuan ini.',
      ]
    },
    {
      icon: 'bi-bag-check',
      judul: '2. Proses Pemesanan & Transaksi',
      isi: [
        'Pemesanan dianggap sah setelah pengguna menyelesaikan proses checkout dan pembayaran.',
        'Harga yang tertera adalah harga final termasuk PPN kecuali disebutkan lain.',
        'Grosirin berhak membatalkan pesanan jika terjadi kesalahan harga atau ketersediaan stok.',
        'Konfirmasi pesanan akan dikirimkan ke email terdaftar pengguna setelah pembayaran berhasil.',
        'Pengguna bertanggung jawab memastikan kebenaran data penerima dan alamat pengiriman.',
      ]
    },
    {
      icon: 'bi-credit-card',
      judul: '3. Pembayaran',
      isi: [
        'Pembayaran harus diselesaikan sesuai batas waktu yang ditentukan setelah pemesanan.',
        'Grosirin tidak menyimpan informasi kartu kredit/debit pengguna.',
        'Segala biaya transfer atau transaksi perbankan menjadi tanggung jawab pengguna.',
        'Pembayaran yang tidak terverifikasi dalam 24 jam akan menyebabkan pesanan dibatalkan otomatis.',
      ]
    },
    {
      icon: 'bi-arrow-counterclockwise',
      judul: '4. Pengembalian & Refund',
      isi: [
        'Pengembalian barang dapat dilakukan dalam 24 jam setelah penerimaan jika ada cacat produk.',
        'Bukti foto kerusakan wajib disertakan saat mengajukan klaim pengembalian.',
        'Refund diproses dalam 3-7 hari kerja setelah pengajuan disetujui.',
        'Pengembalian tidak berlaku untuk produk yang sudah dibuka atau digunakan.',
        'Biaya pengiriman pengembalian ditanggung oleh Grosirin jika kesalahan ada pada pihak kami.',
      ]
    },
    {
      icon: 'bi-shield-exclamation',
      judul: '5. Larangan Penggunaan',
      isi: [
        'Dilarang menggunakan platform untuk kegiatan ilegal atau penipuan.',
        'Dilarang mencoba meretas, merusak, atau mengganggu sistem platform.',
        'Dilarang menyebarkan konten berbahaya, menyesatkan, atau melanggar hak kekayaan intelektual.',
        'Dilarang melakukan transaksi palsu atau manipulasi ulasan produk.',
        'Pelanggaran akan berakibat pemblokiran akun dan tindakan hukum sesuai peraturan berlaku.',
      ]
    },
    {
      icon: 'bi-file-earmark-text',
      judul: '6. Perubahan Ketentuan',
      isi: [
        'Grosirin berhak mengubah syarat dan ketentuan ini kapan saja.',
        'Perubahan akan diinformasikan melalui email atau notifikasi di platform.',
        'Dengan terus menggunakan layanan, pengguna dianggap menyetujui perubahan tersebut.',
        'Versi terbaru syarat dan ketentuan selalu tersedia di halaman ini.',
      ]
    },
  ];

  return (
    <div>
      <section className="py-5 text-white" style={{ background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)' }}>
        <div className="container py-4">
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/" className="text-white-50 text-decoration-none">Beranda</Link></li>
              <li className="breadcrumb-item active text-white">Syarat &amp; Ketentuan</li>
            </ol>
          </nav>
          <div className="col-lg-7">
            <span className="badge bg-white text-dark px-3 py-2 rounded-pill mb-3 fw-semibold">📋 Legal</span>
            <h1 className="display-5 fw-bold mb-3">Syarat &amp; Ketentuan</h1>
            <p className="lead opacity-90 mb-0">Harap baca dokumen ini dengan seksama. Dengan menggunakan layanan Grosirin, Anda menyetujui seluruh syarat dan ketentuan yang berlaku.</p>
          </div>
        </div>
      </section>

      <section className="py-4 border-bottom" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <i className="bi bi-calendar3 text-muted"></i>
            <span className="text-muted small">Terakhir diperbarui: 1 Januari 2026</span>
            <span className="text-muted">•</span>
            <i className="bi bi-translate text-muted"></i>
            <span className="text-muted small">Bahasa Indonesia</span>
            <span className="text-muted">•</span>
            <i className="bi bi-geo-alt text-muted"></i>
            <span className="text-muted small">Berlaku di wilayah Indonesia</span>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 d-none d-lg-block">
              <div className="sticky-top pt-3" style={{ top: '100px' }}>
                <div className="card border-0 shadow-sm rounded-4 p-3">
                  <h6 className="fw-bold mb-3 small text-uppercase text-muted">Daftar Isi</h6>
                  <nav>
                    {sections.map((s, i) => (
                      <a key={i} href={`#section-${i}`} className="d-block text-decoration-none text-muted py-1 small hover-text-primary" style={{ transition: 'color 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                        onMouseLeave={e => e.currentTarget.style.color = ''}>
                        {s.judul}
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
                <p className="text-muted mb-5 pb-3 border-bottom">
                  Selamat datang di <strong>Grosirin</strong>. Syarat dan ketentuan ini mengatur penggunaan platform belanja grosir kami. Harap baca dengan seksama sebelum menggunakan layanan kami.
                </p>
                {sections.map((section, i) => (
                  <div key={i} id={`section-${i}`} className="mb-5">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '44px', height: '44px', flexShrink: 0 }}>
                        <i className={`bi ${section.icon}`}></i>
                      </div>
                      <h5 className="fw-bold mb-0">{section.judul}</h5>
                    </div>
                    <ul className="text-muted ps-3">
                      {section.isi.map((poin, j) => (
                        <li key={j} className="mb-2 small">{poin}</li>
                      ))}
                    </ul>
                    {i < sections.length - 1 && <hr className="my-4 opacity-25" />}
                  </div>
                ))}
                <div className="alert border-0 rounded-4 mt-4" style={{ background: 'rgba(99,102,241,0.08)' }}>
                  <div className="d-flex align-items-start gap-3">
                    <i className="bi bi-info-circle text-primary fs-5 mt-1"></i>
                    <div>
                      <strong>Hubungi Kami</strong>
                      <p className="mb-0 small text-muted mt-1">Jika Anda memiliki pertanyaan mengenai syarat dan ketentuan ini, hubungi kami di <strong>tnurulmus8@gmail.com</strong> atau WhatsApp <strong>+62 812-3456-7890</strong>.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SyaratKetentuan;
