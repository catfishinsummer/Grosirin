import { Link } from 'react-router-dom';

const KebijakanPrivasi = () => {
  const sections = [
    {
      icon: 'bi-database-check',
      judul: '1. Data yang Kami Kumpulkan',
      isi: [
        'Informasi identitas: nama lengkap, email, nomor telepon yang Anda berikan saat pendaftaran.',
        'Data transaksi: riwayat pembelian, alamat pengiriman, dan informasi pembayaran (tidak termasuk nomor kartu).',
        'Data teknis: alamat IP, jenis browser, sistem operasi, dan halaman yang dikunjungi.',
        'Data komunikasi: pesan yang Anda kirimkan kepada tim layanan pelanggan kami.',
        'Foto profil jika Anda memilih untuk mengunggahnya.',
      ]
    },
    {
      icon: 'bi-gear-wide-connected',
      judul: '2. Bagaimana Kami Menggunakan Data',
      isi: [
        'Memproses dan mengelola pesanan serta pengiriman Anda.',
        'Mengirimkan notifikasi status pesanan dan informasi akun.',
        'Meningkatkan layanan dan pengalaman pengguna di platform kami.',
        'Mencegah penipuan dan memastikan keamanan platform.',
        'Memenuhi kewajiban hukum dan regulasi yang berlaku.',
        'Mengirimkan penawaran dan promosi jika Anda telah memberikan persetujuan.',
      ]
    },
    {
      icon: 'bi-share',
      judul: '3. Berbagi Data dengan Pihak Ketiga',
      isi: [
        'Kami tidak menjual data pribadi Anda kepada siapapun.',
        'Data dapat dibagikan kepada mitra kurir untuk keperluan pengiriman pesanan.',
        'Data dapat dibagikan kepada penyedia layanan pembayaran untuk memproses transaksi.',
        'Kami dapat mengungkapkan data jika diwajibkan oleh hukum atau perintah pengadilan.',
        'Semua mitra pihak ketiga terikat perjanjian kerahasiaan dengan standar keamanan yang ketat.',
      ]
    },
    {
      icon: 'bi-shield-lock',
      judul: '4. Keamanan Data',
      isi: [
        'Kami menggunakan enkripsi SSL/TLS untuk melindungi data yang ditransmisikan.',
        'Kata sandi disimpan dalam bentuk terenkripsi dan tidak dapat dibaca oleh tim kami.',
        'Akses ke data pengguna dibatasi hanya untuk karyawan yang memerlukannya.',
        'Sistem kami diperbarui secara berkala untuk mengatasi kerentanan keamanan.',
        'Kami melakukan audit keamanan secara rutin untuk memastikan perlindungan data.',
      ]
    },
    {
      icon: 'bi-clock-history',
      judul: '5. Retensi Data',
      isi: [
        'Data akun aktif disimpan selama akun Anda masih aktif di platform kami.',
        'Setelah akun dihapus, data akan dihapus dalam 30 hari kecuali ada kewajiban hukum.',
        'Riwayat transaksi dapat disimpan hingga 5 tahun untuk keperluan perpajakan.',
        'Log sistem disimpan maksimal 90 hari untuk tujuan keamanan dan debug.',
      ]
    },
    {
      icon: 'bi-person-gear',
      judul: '6. Hak-Hak Anda',
      isi: [
        'Hak akses: Anda dapat meminta salinan data pribadi yang kami simpan tentang Anda.',
        'Hak koreksi: Anda dapat memperbarui data yang tidak akurat melalui halaman profil.',
        'Hak penghapusan: Anda dapat meminta penghapusan akun dan data pribadi Anda.',
        'Hak keberatan: Anda dapat menolak penggunaan data untuk tujuan pemasaran.',
        'Untuk menggunakan hak-hak ini, hubungi kami di tnurulmus8@gmail.com.',
      ]
    },
    {
      icon: 'bi-cookie',
      judul: '7. Penggunaan Cookie',
      isi: [
        'Kami menggunakan cookie untuk menjaga sesi login Anda tetap aktif.',
        'Cookie analitik digunakan untuk memahami cara pengguna berinteraksi dengan platform.',
        'Cookie preferensi menyimpan pengaturan bahasa dan tampilan Anda.',
        'Anda dapat menonaktifkan cookie melalui pengaturan browser, namun beberapa fitur mungkin tidak berfungsi optimal.',
      ]
    },
  ];

  return (
    <div>
      <section className="py-5 text-white" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
        <div className="container py-4">
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/" className="text-white-50 text-decoration-none">Beranda</Link></li>
              <li className="breadcrumb-item active text-white">Kebijakan Privasi</li>
            </ol>
          </nav>
          <div className="col-lg-7">
            <span className="badge px-3 py-2 rounded-pill mb-3 fw-semibold" style={{ background: 'rgba(255,255,255,0.15)' }}>🔒 Privasi &amp; Keamanan</span>
            <h1 className="display-5 fw-bold mb-3">Kebijakan Privasi</h1>
            <p className="lead opacity-90 mb-0">
              Kami berkomitmen melindungi privasi dan keamanan data pribadi Anda. Dokumen ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda.
            </p>
          </div>
        </div>
      </section>

      <section className="py-3 border-bottom" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <i className="bi bi-calendar3 text-muted"></i>
            <span className="text-muted small">Terakhir diperbarui: 1 Januari 2026</span>
            <span className="text-muted">•</span>
            <i className="bi bi-shield-check text-success"></i>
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
                  <nav className="d-flex flex-column gap-1">
                    {sections.map((s, i) => (
                      <a key={i} href={`#priv-${i}`} className="text-decoration-none text-muted py-1 small"
                        style={{ transition: 'color 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                        onMouseLeave={e => e.currentTarget.style.color = ''}>
                        {s.judul}
                      </a>
                    ))}
                  </nav>
                  <hr className="my-3 opacity-25" />
                  <div className="rounded-3 p-3 text-center" style={{ background: 'rgba(16,185,129,0.08)' }}>
                    <i className="bi bi-shield-check text-success fs-4 mb-2 d-block"></i>
                    <div className="small fw-bold text-success">Data Anda Aman</div>
                    <div className="x-small text-muted mt-1" style={{ fontSize: '0.72rem' }}>Dilindungi enkripsi SSL 256-bit</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-9">
              <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
                <p className="text-muted mb-5 pb-4 border-bottom">
                  Kebijakan Privasi ini berlaku untuk semua layanan yang disediakan oleh <strong>Grosirin</strong>. Dengan menggunakan layanan kami, Anda menyetujui praktik yang dijelaskan dalam kebijakan ini.
                </p>

                {sections.map((section, i) => (
                  <div key={i} id={`priv-${i}`} className="mb-5">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '44px', height: '44px', background: 'rgba(15,23,42,0.08)', flexShrink: 0 }}>
                        <i className={`bi ${section.icon} text-dark`}></i>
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

                <div className="rounded-4 p-4 mt-2" style={{ background: 'rgba(15,23,42,0.04)', border: '1px solid rgba(15,23,42,0.08)' }}>
                  <h6 className="fw-bold mb-2">Perubahan Kebijakan Privasi</h6>
                  <p className="text-muted small mb-3">Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan signifikan akan diinformasikan melalui email atau notifikasi di platform setidaknya 7 hari sebelum berlaku.</p>
                  <div className="d-flex gap-3 flex-wrap">
                    <div className="d-flex align-items-center gap-2 small text-muted">
                      <i className="bi bi-envelope text-primary"></i>
                      <span>tnurulmus8@gmail.com</span>
                    </div>
                    <div className="d-flex align-items-center gap-2 small text-muted">
                      <i className="bi bi-whatsapp text-success"></i>
                      <span>+62 812-3456-7890</span>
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

export default KebijakanPrivasi;
