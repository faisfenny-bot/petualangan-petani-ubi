import React, { useState } from 'react';
import { X, CheckCircle2, Compass, GraduationCap, Layers } from 'lucide-react';
import { LEARNING_OBJECTIVES, MISSIONS } from '../data/materiUbi';
import { FEATURE_TEST_CHECKLIST, STORYBOARD_DATA } from '../data/dokumenMpi';

interface InfoGuideModalProps {
  initialTab: 'guide' | 'info';
  onClose: () => void;
}

export const InfoGuideModal: React.FC<InfoGuideModalProps> = ({ initialTab, onClose }) => {
  const [tab, setTab] = useState<'guide' | 'info'>(initialTab);
  const [infoSubTab, setInfoSubTab] = useState<'materi' | 'alur' | 'storyboard' | 'desain'>('materi');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Petunjuk dan Informasi MPI"
    >
      <div className="flex flex-col w-full max-w-4xl max-h-[90vh] rounded-2xl bg-[#FAF8F2] text-[#14241B] border border-stone-300 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-stone-200 bg-white">
          <div className="flex items-center gap-2 p-1 rounded-lg bg-stone-100">
            <button
              type="button"
              onClick={() => setTab('guide')}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'guide'
                  ? 'bg-white text-[#14241B] shadow-sm'
                  : 'text-stone-600 hover:text-[#14241B]'
              }`}
            >
              Petunjuk Penggunaan
            </button>
            <button
              type="button"
              onClick={() => setTab('info')}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'info'
                  ? 'bg-white text-[#14241B] shadow-sm'
                  : 'text-stone-600 hover:text-[#14241B]'
              }`}
            >
              Informasi & Dokumen MPI
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-stone-600 hover:bg-stone-100 hover:text-[#14241B] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto panel-scroll p-5 sm:p-6 space-y-6">
          {tab === 'guide' ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl bg-white p-5 border border-stone-200">
                  <div className="flex items-center gap-2 text-[#15803D] font-display font-bold text-base mb-3">
                    <Compass className="w-5 h-5" />
                    <span>Petunjuk untuk Peserta Didik</span>
                  </div>
                  <ol className="space-y-2.5 text-sm text-stone-700 list-decimal list-inside leading-relaxed">
                    <li>
                      <strong>Navigasi Dunia 3D:</strong> Seret layar untuk memutar sudut pandang kebun, gulir atau cubit layar untuk memperbesar/memperkecil, dan klik langsung objek atau papan pos 3D yang disorot.
                    </li>
                    <li>
                      <strong>Selesaikan 7 Misi Berurutan:</strong> Mulai dari Pos 1 (Mengenal Ubi) hingga Pos 7 (Panen). Pada setiap misi, baca pengantar singkat, lakukan eksplorasi 3D, lalu selesaikan tantangan interaktif.
                    </li>
                    <li>
                      <strong>Belajar dari Umpan Balik:</strong> Jika pilihan belum tepat, baca petunjuk yang muncul dan coba kembali hingga kamu benar-benar memahami konsepnya.
                    </li>
                    <li>
                      <strong>Progres Tersimpan Otomatis:</strong> Poin, bintang, lencana, dan jawaban evaluasimu otomatis tersimpan di browser perangkat ini.
                    </li>
                  </ol>
                </div>

                <div className="rounded-xl bg-white p-5 border border-stone-200">
                  <div className="flex items-center gap-2 text-[#C2410C] font-display font-bold text-base mb-3">
                    <GraduationCap className="w-5 h-5" />
                    <span>Petunjuk untuk Guru Prakarya</span>
                  </div>
                  <ol className="space-y-2.5 text-sm text-stone-700 list-decimal list-inside leading-relaxed">
                    <li>
                      <strong>Sasaran Kurikulum:</strong> Dirancang khusus untuk siswa SMP Kelas VII (usia 12–13 tahun) pada topik Budidaya Tanaman Umbi (Ubi Jalar / <em>Ipomoea batatas</em>) di lahan langsung dan media karung.
                    </li>
                    <li>
                      <strong>Pendekatan Learning by Doing:</strong> Gunakan sebagai media eksplorasi mandiri atau diskusi kelompok sebelum praktik nyata di kebun sekolah/pekarangan.
                    </li>
                    <li>
                      <strong>Asesmen Terukur:</strong> Tab <em>Evaluasi Akhir</em> merekam skor aktual dari 10 soal (PG, Benar-Salah, Pengurutan), memetakan kelemahan per Tujuan Pembelajaran (TP 1–TP 6), serta menyediakan refleksi karakter dan sertifikat cetak.
                    </li>
                    <li>
                      <strong>Kebutuhan Koneksi:</strong> Seluruh model 3D, tekstur, dan efek suara dibuat secara prosedural di perangkat sehingga ringan; koneksi internet hanya dibutuhkan untuk memuat font Google saat pertama dibuka.
                    </li>
                  </ol>
                </div>
              </div>

              <div className="rounded-xl bg-white p-5 border border-stone-200">
                <h3 className="font-display font-bold text-base text-[#14241B] mb-2">
                  Cara Mengoperasikan Aktivitas Interaktif
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-stone-700 mt-3">
                  <div>
                    <p className="font-semibold text-[#14241B]">1. Klik & Putar 3D</p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">
                      Pada Meja Anatomi (Misi 2), Rak Bibit (Misi 4), dan Lahan vs Karung (Misi 5), klik langsung bagian 3D untuk mengamati detailnya.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#14241B]">2. Drag & Drop / Ketuk</p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">
                      Di laptop kamu bisa menyeret kartu, atau cukup ketuk kartu lalu ketuk kotak tujuan agar nyaman dipakai di layar sentuh smartphone.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#14241B]">3. Simulasi & Keputusan</p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">
                      Pada Misi 6 dan 7, amati perubahan tanah, daun, dan hama di dunia 3D setelah kamu memilih tindakan perawatan.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {/* Sub-navigation inside Dokumen MPI */}
              <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-3">
                {[
                  { id: 'materi', label: 'Analisis & Peta Materi' },
                  { id: 'alur', label: 'Alur Pembelajaran' },
                  { id: 'storyboard', label: 'Storyboard MPI (10 Scene)' },
                  { id: 'desain', label: 'Desain 3D & Uji Fitur' },
                ].map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setInfoSubTab(sub.id as typeof infoSubTab)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      infoSubTab === sub.id
                        ? 'bg-[#14241B] text-white'
                        : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>

              {infoSubTab === 'materi' && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed">
                    <strong>Catatan Sumber Materi:</strong> Karena tidak terdapat lampiran dokumen teks terpisah pada permintaan, substansi materi disusun selaras dengan standar kurikulum Prakarya SMP Kelas VII tentang Budidaya Tanaman Umbi-umbian (<em>Ubi Jalar / Ipomoea batatas</em>) di lahan langsung dan media karung secara akurat secara ilmiah.
                  </div>

                  <h3 className="font-display font-bold text-base text-[#14241B]">
                    Peta Keterkaitan Tujuan Pembelajaran, Materi, Aktivitas, dan Asesmen
                  </h3>

                  <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="bg-stone-100 text-[#14241B] border-b border-stone-200">
                          <th className="p-3 font-semibold">Kode</th>
                          <th className="p-3 font-semibold">Tujuan Pembelajaran</th>
                          <th className="p-3 font-semibold">Misi Terkait</th>
                          <th className="p-3 font-semibold">Aktivitas & Asesmen</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200 text-stone-700">
                        {LEARNING_OBJECTIVES.map((obj) => (
                          <tr key={obj.id}>
                            <td className="p-3 font-mono-nums font-semibold text-[#15803D] whitespace-nowrap">
                              {obj.code}
                            </td>
                            <td className="p-3">
                              <div className="font-semibold text-[#14241B]">{obj.title}</div>
                              <div className="text-xs text-stone-600 mt-0.5">{obj.description}</div>
                            </td>
                            <td className="p-3 whitespace-nowrap">
                              Misi {obj.missionIds.join(', ')}
                            </td>
                            <td className="p-3 text-xs">
                              Eksplorasi 3D, tantangan formatif misi, dan soal sumatif berkode {obj.code}.
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {infoSubTab === 'alur' && (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-base text-[#14241B]">
                    Peta Alur Petualangan Pembelajaran (7 Pos Misi + Evaluasi)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {MISSIONS.map((m) => (
                      <div key={m.id} className="rounded-xl bg-white p-4 border border-stone-200">
                        <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                          <span>Pos {m.id} · {m.locationName}</span>
                          <span className="font-mono-nums font-semibold text-[#15803D]">
                            {m.objectiveCodes.join(', ')}
                          </span>
                        </div>
                        <p className="font-display font-bold text-sm text-[#14241B]">{m.title}</p>
                        <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                          Tantangan: {m.challengeTitle}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {infoSubTab === 'storyboard' && (
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-base text-[#14241B]">
                    Storyboard Multimedia Pembelajaran Interaktif (Scene 1–10)
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
                    <table className="w-full text-left text-xs border-collapse min-w-[720px]">
                      <thead>
                        <tr className="bg-stone-100 text-[#14241B] border-b border-stone-200">
                          <th className="p-2.5 font-semibold">Scene</th>
                          <th className="p-2.5 font-semibold">Tujuan</th>
                          <th className="p-2.5 font-semibold">Visual 3D</th>
                          <th className="p-2.5 font-semibold">Aktivitas Siswa</th>
                          <th className="p-2.5 font-semibold">Respons & Umpan Balik</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200 text-stone-700">
                        {STORYBOARD_DATA.map((row) => (
                          <tr key={row.sceneNo} className="align-top">
                            <td className="p-2.5">
                              <div className="font-semibold text-[#14241B]">{row.sceneNo}</div>
                              <div className="text-stone-500">{row.sceneName}</div>
                            </td>
                            <td className="p-2.5">{row.objective}</td>
                            <td className="p-2.5">{row.visual3D}</td>
                            <td className="p-2.5">{row.studentActivity}</td>
                            <td className="p-2.5">
                              <div>{row.systemResponse}</div>
                              <div className="text-stone-500 mt-1">{row.feedback}</div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {infoSubTab === 'desain' && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-white p-5 border border-stone-200 space-y-2">
                    <div className="flex items-center gap-2 font-display font-bold text-base text-[#14241B]">
                      <Layers className="w-5 h-5 text-[#15803D]" />
                      <span>Arsitektur Visual & Interaksi 3D (Three.js)</span>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      Dunia kebun 3D dibangun menggunakan Three.js dengan pencahayaan siang tropis (Key Sunlight + Cool Hemisphere Sky/Ground Fill + PMREM RoomEnvironment + Exponential Horizon Fog). Seluruh objek—mulai dari karakter Raka bercaping bambu, penampang anatomi tanaman ubi 3D (daun jantung, batang berbuku, akar serabut, umbi), petak guludan, rak bibit stek, model perbandingan lahan vs karung, hingga petak simulasi perawatan dan panen—dirakit secara prosedural dengan material PBR dan tekstur kanvas tanpa aset eksternal rawan gagal muat.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-5 border border-stone-200">
                    <h4 className="font-display font-bold text-sm text-[#14241B] mb-3">
                      Daftar Pemeriksaan Fungsionalitas MPI
                    </h4>
                    <ul className="space-y-2">
                      {FEATURE_TEST_CHECKLIST.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                          <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
