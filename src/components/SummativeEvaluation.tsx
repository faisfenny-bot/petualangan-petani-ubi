import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Award,
  CheckCircle2,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { LEARNING_OBJECTIVES, MISSIONS, SUMMATIVE_QUESTIONS } from '../data/materiUbi';
import { MissionId, ReflectionData, StudentProgressState, SummativeResult } from '../types/mpi';
import { computeCompletedCount, computeTotalPoints } from '../utils/storage';

interface SummativeEvaluationProps {
  progress: StudentProgressState;
  onBackToHub: () => void;
  onSaveSummative: (result: SummativeResult) => void;
  onSaveReflection: (reflection: ReflectionData) => void;
  onSelectMission: (id: MissionId) => void;
  onSound: (type: 'click' | 'success' | 'hint' | 'harvest') => void;
}

export const SummativeEvaluation: React.FC<SummativeEvaluationProps> = ({
  progress,
  onBackToHub,
  onSaveSummative,
  onSaveReflection,
  onSelectMission,
  onSound,
}) => {
  const [answers, setAnswers] = useState<Record<string, number | boolean | string[]>>(() => {
    if (progress.summative?.answers) return progress.summative.answers;
    const init: Record<string, number | boolean | string[]> = {};
    SUMMATIVE_QUESTIONS.forEach((q) => {
      if (q.type === 'order' && q.orderItems) {
        init[q.id] = [...q.orderItems];
      }
    });
    return init;
  });

  const [reflection, setReflection] = useState<ReflectionData>(
    progress.reflection ?? {
      responsibility: '',
      independence: '',
      ecoCare: '',
      teamwork: '',
      favoriteLesson: '',
    },
  );
  const [studentNameInput, setStudentNameInput] = useState(progress.studentName);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [reflectionSaved, setReflectionSaved] = useState(Boolean(progress.reflection));

  const result = progress.summative;
  const completedMissions = computeCompletedCount(progress);
  const missionPoints = computeTotalPoints(progress);

  const moveOrderAnswer = (qId: string, fromIdx: number, toIdx: number) => {
    onSound('click');
    setAnswers((prev) => {
      const list = Array.isArray(prev[qId]) ? [...(prev[qId] as string[])] : [];
      if (toIdx < 0 || toIdx >= list.length) return prev;
      const [moved] = list.splice(fromIdx, 1);
      list.splice(toIdx, 0, moved);
      return { ...prev, [qId]: list };
    });
  };

  const isQuestionCorrect = (
    qId: string,
    ansMap: Record<string, number | boolean | string[]>,
  ): boolean => {
    const q = SUMMATIVE_QUESTIONS.find((item) => item.id === qId);
    if (!q) return false;
    const ans = ansMap[q.id];
    if (q.type === 'mcq') return ans === q.correctIndex;
    if (q.type === 'tf') return ans === q.tfAnswer;
    if (q.type === 'order' && q.correctOrder && Array.isArray(ans)) {
      return q.correctOrder.every((step, i) => ans[i] === step);
    }
    return false;
  };

  const handleSubmitQuiz = () => {
    const unanswered = SUMMATIVE_QUESTIONS.filter((q) => {
      if (q.type === 'order') return false;
      return answers[q.id] === undefined;
    });

    if (unanswered.length > 0) {
      onSound('hint');
      setErrorMsg(
        `Masih ada ${unanswered.length} soal yang belum dijawab. Lengkapi semua soal nomor 1–10 terlebih dahulu.`,
      );
      return;
    }

    setErrorMsg(null);
    let correctCount = 0;
    const weakSet = new Set<string>();

    SUMMATIVE_QUESTIONS.forEach((q) => {
      if (isQuestionCorrect(q.id, answers)) {
        correctCount += 1;
      } else {
        weakSet.add(q.objectiveCode);
      }
    });

    const totalQuestions = SUMMATIVE_QUESTIONS.length;
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);

    onSound(scorePercent >= 70 ? 'harvest' : 'success');
    onSaveSummative({
      submitted: true,
      correctCount,
      totalQuestions,
      scorePercent,
      answers,
      weakObjectiveCodes: Array.from(weakSet),
      completedAt: new Date().toISOString(),
    });
  };

  const handleRetake = () => {
    onSound('click');
    const resetInit: Record<string, number | boolean | string[]> = {};
    SUMMATIVE_QUESTIONS.forEach((q) => {
      if (q.type === 'order' && q.orderItems) {
        resetInit[q.id] = [...q.orderItems];
      }
    });
    setAnswers(resetInit);
    onSaveSummative({
      submitted: false,
      correctCount: 0,
      totalQuestions: SUMMATIVE_QUESTIONS.length,
      scorePercent: 0,
      answers: resetInit,
      weakObjectiveCodes: [],
      completedAt: '',
    });
  };

  const handleSaveReflectionForm = (e: React.FormEvent) => {
    e.preventDefault();
    onSound('success');
    onSaveReflection(reflection);
    setReflectionSaved(true);
  };

  const getPredicate = (pct: number) => {
    if (pct >= 90) return 'Sangat Baik (Petani Muda Teladan)';
    if (pct >= 75) return 'Baik (Petani Muda Terampil)';
    if (pct >= 60) return 'Cukup (Petani Muda Berkembang)';
    return 'Perlu Pendampingan & Penguatan Materi';
  };

  return (
    <div className="fixed inset-0 z-30 flex flex-col bg-[#F6F4EC]/96 overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between gap-4 px-4 sm:px-8 py-3.5 bg-white border-b border-stone-200 shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-[#14241B] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Peta Misi</span>
          </button>
          <div>
            <h1 className="font-display text-base sm:text-lg font-bold text-[#14241B]">
              Asesmen Sumatif, Refleksi & Sertifikat
            </h1>
            <p className="text-xs text-stone-500">
              Evaluasi ketercapaian Tujuan Pembelajaran TP 1–TP 6
            </p>
          </div>
        </div>
        <div className="text-right text-xs text-stone-600 tabular-nums hidden sm:block">
          <div>Misi Selesai: <strong>{completedMissions}/7</strong></div>
          <div>Poin Petualangan: <strong className="text-[#C2410C]">{missionPoints}</strong></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto panel-scroll p-4 sm:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Summary Results Panel if Submitted */}
          {result?.submitted && (
            <section className="rounded-2xl bg-white p-6 border border-stone-200 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#15803D]">Hasil Evaluasi Akhir</p>
                  <h2 className="font-display text-2xl font-bold text-[#14241B] mt-0.5">
                    Nilai Akhir: <span className="font-mono-nums">{result.scorePercent}</span> / 100
                  </h2>
                  <p className="text-sm text-stone-600 mt-1">
                    Predikat: <strong className="text-[#14241B]">{getPredicate(result.scorePercent)}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-4 text-center tabular-nums">
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5">
                    <div className="font-mono-nums text-xl font-bold text-[#15803D]">
                      {result.correctCount}
                    </div>
                    <div className="text-xs text-emerald-900">Benar</div>
                  </div>
                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5">
                    <div className="font-mono-nums text-xl font-bold text-rose-700">
                      {result.totalQuestions - result.correctCount}
                    </div>
                    <div className="text-xs text-rose-900">Perlu Diperbaiki</div>
                  </div>
                </div>
              </div>

              {/* Recommendations based on actual wrong answers */}
              {result.weakObjectiveCodes.length > 0 ? (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-2">
                  <h3 className="font-display text-sm font-bold text-amber-950">
                    Rekomendasi Materi yang Perlu Dipelajari Kembali
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-amber-900">
                    {result.weakObjectiveCodes.map((code) => {
                      const obj = LEARNING_OBJECTIVES.find((o) => o.code === code);
                      if (!obj) return null;
                      return (
                        <li key={code} className="flex flex-wrap items-center justify-between gap-2">
                          <span>
                            <strong>{obj.code} ({obj.title}):</strong> {obj.description}
                          </span>
                          <button
                            type="button"
                            onClick={() => onSelectMission(obj.missionIds[0])}
                            className="px-2.5 py-1 rounded-md bg-white border border-amber-300 text-xs font-semibold text-amber-950 hover:bg-amber-100 cursor-pointer"
                          >
                            Buka Misi {obj.missionIds[0]}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-950">
                  Seluruh Tujuan Pembelajaran (TP 1–TP 6) terjawab sempurna! Kamu menunjukkan pemahaman menyeluruh tentang budidaya ubi di lahan dan karung.
                </div>
              )}

              {/* Per-Mission Status Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {MISSIONS.map((m) => {
                  const rec = progress.missions[m.id];
                  return (
                    <div
                      key={m.id}
                      className={`rounded-lg p-2.5 border text-xs ${
                        rec.completed
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-stone-50 border-stone-200 text-stone-500'
                      }`}
                    >
                      <div className="font-semibold">Misi {m.id}</div>
                      <div className="tabular-nums mt-0.5">
                        {rec.completed ? `${rec.points} poin · ${rec.stars}★` : 'Belum selesai'}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm font-semibold text-[#14241B] hover:bg-stone-100 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ulangi Evaluasi Sumatif</span>
                </button>
              </div>
            </section>
          )}

          {/* 10 Summative Questions */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#14241B]">
              Evaluasi Akhir (10 Soal Terpadu)
            </h2>

            {SUMMATIVE_QUESTIONS.map((q, qIdx) => {
              const submitted = Boolean(result?.submitted);
              const correct = submitted ? isQuestionCorrect(q.id, result!.answers) : false;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white p-5 border border-stone-200 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span>
                      Soal {qIdx + 1} · {q.topicLabel}
                    </span>
                    <span className="font-mono-nums font-semibold text-[#15803D]">
                      {q.objectiveCode}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-[#14241B] leading-snug">
                    {q.prompt}
                  </p>

                  {q.type === 'mcq' && q.options && (
                    <div className="space-y-2">
                      {q.options.map((opt, oIdx) => {
                        const chosen = answers[q.id] === oIdx;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={submitted}
                            onClick={() => {
                              onSound('click');
                              setAnswers((p) => ({ ...p, [q.id]: oIdx }));
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default ${
                              chosen
                                ? 'bg-emerald-50 border-[#15803D] text-[#14241B] font-semibold'
                                : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'tf' && (
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { val: true, label: 'Benar' },
                        { val: false, label: 'Salah' },
                      ].map((item) => {
                        const chosen = answers[q.id] === item.val;
                        return (
                          <button
                            key={String(item.val)}
                            type="button"
                            disabled={submitted}
                            onClick={() => {
                              onSound('click');
                              setAnswers((p) => ({ ...p, [q.id]: item.val }));
                            }}
                            className={`py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default ${
                              chosen
                                ? 'bg-emerald-50 border-[#15803D] text-[#14241B]'
                                : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'order' && Array.isArray(answers[q.id]) && (
                    <div className="space-y-2">
                      {(answers[q.id] as string[]).map((stepText, idx) => (
                        <div
                          key={stepText}
                          className="flex items-center justify-between gap-3 rounded-xl bg-stone-50 p-3 border border-stone-200 text-xs sm:text-sm"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono-nums font-bold text-[#15803D]">
                              {idx + 1}.
                            </span>
                            <span className="text-[#14241B] font-medium">{stepText}</span>
                          </div>
                          {!submitted && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveOrderAnswer(q.id, idx, idx - 1)}
                                className="p-1.5 rounded bg-white border border-stone-200 disabled:opacity-30 cursor-pointer"
                                aria-label="Naikkan urutan"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === (answers[q.id] as string[]).length - 1}
                                onClick={() => moveOrderAnswer(q.id, idx, idx + 1)}
                                className="p-1.5 rounded bg-white border border-stone-200 disabled:opacity-30 cursor-pointer"
                                aria-label="Turunkan urutan"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {submitted && (
                    <div
                      className={`rounded-xl p-3.5 border text-xs sm:text-sm leading-relaxed ${
                        correct
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold mb-1">
                        {correct ? (
                          <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#C2410C]" />
                        )}
                        <span>{correct ? 'Jawaban Tepat' : 'Perlu Penguatan Konsep'}</span>
                      </div>
                      <p>{correct ? q.explanationCorrect : q.explanationHint}</p>
                    </div>
                  )}
                </div>
              );
            })}

            {errorMsg && (
              <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 text-sm text-amber-950 font-medium">
                {errorMsg}
              </div>
            )}

            {!result?.submitted && (
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="w-full rounded-xl bg-[#15803D] py-4 text-base font-bold text-white hover:bg-[#166534] transition-colors cursor-pointer shadow-sm"
              >
                Kirim & Hitung Nilai Asesmen Sumatif
              </button>
            )}
          </section>

          {/* Reflection Form (TP 6) */}
          <section className="rounded-2xl bg-white p-6 border border-stone-200 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#14241B]">
              Refleksi Sikap Petani Muda (TP 6)
            </h2>
            <p className="text-sm text-stone-600">
              Tuliskan refleksi singkat pengalaman belajarmu selama merawat kebun ubi 3D:
            </p>
            <form onSubmit={handleSaveReflectionForm} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#14241B] mb-1">
                  1. Tanggung Jawab & Disiplin: Mengapa tanaman ubi perlu dirawat secara teratur?
                </label>
                <input
                  type="text"
                  required
                  value={reflection.responsibility}
                  onChange={(e) => setReflection({ ...reflection, responsibility: e.target.value })}
                  placeholder="Contoh: Agar tanah tetap lembap dan umbi tumbuh optimal..."
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#15803D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#14241B] mb-1">
                  2. Kemandirian & Kepedulian Lingkungan: Bagaimana manfaat menanam di karung bekas?
                </label>
                <input
                  type="text"
                  required
                  value={reflection.ecoCare}
                  onChange={(e) => setReflection({ ...reflection, ecoCare: e.target.value })}
                  placeholder="Contoh: Mengurangi sampah karung dan memanfaatkan halaman sempit..."
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#15803D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#14241B] mb-1">
                  3. Kerja Sama: Jika mempraktikkan di sekolah bersama kelompok, peran apa yang ingin kamu ambil?
                </label>
                <input
                  type="text"
                  required
                  value={reflection.teamwork}
                  onChange={(e) => setReflection({ ...reflection, teamwork: e.target.value })}
                  placeholder="Contoh: Menyiapkan media kompos dan menjadwal piket penyiraman..."
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#15803D]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="rounded-xl bg-[#14241B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e3528] transition-colors cursor-pointer"
                >
                  Simpan Refleksi
                </button>
                {reflectionSaved && (
                  <span className="text-xs font-semibold text-[#15803D]">
                    Refleksi tersimpan ✓
                  </span>
                )}
              </div>
            </form>
          </section>

          {/* Printable Certificate */}
          <section
            id="printable-certificate"
            className="rounded-2xl bg-[#FAF8F2] p-6 sm:p-8 border-2 border-[#15803D] shadow-sm space-y-4 text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-[#15803D] mx-auto">
              <Award className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold tracking-wider text-[#C2410C]">
              SERTIFIKAT PENYELESAIAN PETUALANGAN
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#14241B]">
              Petani Ubi Muda Mandiri
            </h2>
            <p className="text-sm text-stone-600">Diberikan kepada peserta didik SMP Kelas VII:</p>
            <div className="max-w-sm mx-auto">
              <input
                type="text"
                value={studentNameInput}
                onChange={(e) => setStudentNameInput(e.target.value)}
                placeholder="Ketik Nama Lengkapmu di Sini"
                className="w-full text-center font-display text-xl font-bold text-[#14241B] bg-white border-b-2 border-[#15803D] py-1.5 px-3 focus:outline-none"
              />
            </div>
            <p className="text-xs sm:text-sm text-stone-700 max-w-xl mx-auto leading-relaxed">
              Telah mengikuti pembelajaran interaktif 3D <strong>&ldquo;Petualangan Petani Ubi&rdquo;</strong> dengan capaian{' '}
              <strong className="tabular-nums">{completedMissions}/7 misi</strong>, total{' '}
              <strong className="tabular-nums">{missionPoints} poin</strong>, dan nilai evaluasi{' '}
              <strong className="tabular-nums">
                {result?.submitted ? `${result.scorePercent}/100` : 'Belum dikirim'}
              </strong>
              .
            </p>
            <div className="pt-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak / Simpan PDF Sertifikat</span>
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
