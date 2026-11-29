import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Droplets,
  HelpCircle,
  RotateCcw,
  Shovel,
  Sparkles,
  Sprout,
  Star,
} from 'lucide-react';
import {
  ANATOMY_PARTS,
  CARE_SCENARIOS,
  COMPARISON_STATEMENTS,
  CULTIVATION_STAGES,
  MISSIONS,
  SACK_PLANTING_STEPS,
  SEEDLING_CANDIDATES,
  VARIETY_SPECIMENS,
} from '../data/materiUbi';
import {
  AnatomyPartId,
  GardenCareVisualState,
  MissionId,
  MissionProgressRecord,
  PlantingMethodFocus,
} from '../types/mpi';

export interface Mission3DBridge {
  selectedAnatomyPart: AnatomyPartId | null;
  setSelectedAnatomyPart: (p: AnatomyPartId | null) => void;
  prepClearedWeeds: boolean;
  setPrepClearedWeeds: (v: boolean) => void;
  prepTilledBed: boolean;
  setPrepTilledBed: (v: boolean) => void;
  prepAddedCompost: boolean;
  setPrepAddedCompost: (v: boolean) => void;
  selectedSeedlingId: string | null;
  setSelectedSeedlingId: (id: string | null) => void;
  plantedCorrectly: boolean;
  setPlantedCorrectly: (v: boolean) => void;
  compareFocus: PlantingMethodFocus;
  setCompareFocus: (f: PlantingMethodFocus) => void;
  sackStepCount: number;
  setSackStepCount: (n: number) => void;
  careVisualState: GardenCareVisualState;
  setCareVisualState: (s: GardenCareVisualState) => void;
  harvestPruned: boolean;
  setHarvestPruned: (v: boolean) => void;
  harvestDone: boolean;
  setHarvestDone: (v: boolean) => void;
  last3DClick: { type: string; id: string; nonce: number } | null;
}

interface MissionWorkspaceProps {
  missionId: MissionId;
  missionRecord: MissionProgressRecord;
  bridge: Mission3DBridge;
  onBackToHub: () => void;
  onSelectMission: (id: MissionId) => void;
  onCompleteMission: (
    id: MissionId,
    points: number,
    stars: 1 | 2 | 3,
    badgeId: string,
    exploredCount: number,
  ) => void;
  onOpenEvaluation: () => void;
  onResetCamera: () => void;
  onSound: (type: 'click' | 'success' | 'hint' | 'water' | 'harvest') => void;
}

type MissionTab = 'materi' | 'eksplorasi' | 'tantangan';

interface FeedbackBanner {
  type: 'success' | 'hint';
  title: string;
  message: string;
}

export const MissionWorkspace: React.FC<MissionWorkspaceProps> = ({
  missionId,
  missionRecord,
  bridge,
  onBackToHub,
  onSelectMission,
  onCompleteMission,
  onOpenEvaluation,
  onResetCamera,
  onSound,
}) => {
  const mission = MISSIONS.find((m) => m.id === missionId)!;

  const [collapsed, setCollapsed] = useState(false);
  const [tab, setTab] = useState<MissionTab>('materi');
  const [feedback, setFeedback] = useState<FeedbackBanner | null>(null);
  const [mistakes, setMistakes] = useState(0);

  // Mission 1 state
  const [exploredVarieties, setExploredVarieties] = useState<string[]>([]);
  const [activeVarietyId, setActiveVarietyId] = useState<string | null>(null);
  const [m1Q1, setM1Q1] = useState<number | null>(null);
  const [m1Q2, setM1Q2] = useState<boolean | null>(null);

  // Mission 2 state (Anatomy click + Drag & Drop matching)
  const [exploredAnatomy, setExploredAnatomy] = useState<AnatomyPartId[]>([]);
  const [dragPartId, setDragPartId] = useState<AnatomyPartId | null>(null);
  const [anatomyMatches, setAnatomyMatches] = useState<Partial<Record<AnatomyPartId, AnatomyPartId>>>({});

  // Mission 3 state (Prep 3D + Drag/Reorder 5 Stages)
  const [stageOrder, setStageOrder] = useState<string[]>(() => [
    'stage-3',
    'stage-1',
    'stage-5',
    'stage-2',
    'stage-4',
  ]);
  const [dragStageIdx, setDragStageIdx] = useState<number | null>(null);

  // Mission 4 state (Seedling inspection + 45 deg planting sim)
  const [inspectedSeedlings, setInspectedSeedlings] = useState<string[]>([]);
  const [chosenSeedling, setChosenSeedling] = useState<string | null>(null);
  const [chosenAngle, setChosenAngle] = useState<string | null>(null);

  // Mission 5 state (Sack step assembly + Compare Lahan vs Karung)
  const [sackCompletedOrder, setSackCompletedOrder] = useState<number>(0);
  const [compareAnswers, setCompareAnswers] = useState<Record<string, 'lahan' | 'karung'>>({});

  // Mission 6 state (4 Care Scenarios)
  const [careCaseIdx, setCareCaseIdx] = useState<number>(0);
  const [careSolvedCases, setCareSolvedCases] = useState<number[]>([]);

  // Mission 7 state (Harvest simulation)
  const [harvestReadinessChecked, setHarvestReadinessChecked] = useState(false);

  // Reset mission local state on missionId change
  useEffect(() => {
    setTab('materi');
    setFeedback(null);
    setMistakes(0);
    setCollapsed(false);

    if (missionId === 6) {
      setCareCaseIdx(0);
      setCareSolvedCases([]);
      bridge.setCareVisualState(CARE_SCENARIOS[0].visualState);
    }
    if (missionId === 5) {
      bridge.setCompareFocus('both');
    }
  }, [missionId]);

  // Listen to 3D raycast clicks from FarmViewport3D
  useEffect(() => {
    const click = bridge.last3DClick;
    if (!click) return;

    if (missionId === 1 && click.type === 'variety') {
      onSound('click');
      setTab('eksplorasi');
      setActiveVarietyId(click.id);
      setExploredVarieties((prev) => (prev.includes(click.id) ? prev : [...prev, click.id]));
    } else if (missionId === 2 && click.type === 'anatomy') {
      onSound('click');
      const partId = click.id as AnatomyPartId;
      setTab('eksplorasi');
      bridge.setSelectedAnatomyPart(partId);
      setExploredAnatomy((prev) => (prev.includes(partId) ? prev : [...prev, partId]));
    } else if (missionId === 3 && click.type === 'prep') {
      onSound('click');
      setTab('eksplorasi');
      if (click.id === 'gulma') bridge.setPrepClearedWeeds(true);
      if (click.id === 'bedengan') bridge.setPrepTilledBed(true);
      if (click.id === 'kompos') bridge.setPrepAddedCompost(true);
    } else if (missionId === 4 && click.type === 'seedling') {
      onSound('click');
      setTab('eksplorasi');
      bridge.setSelectedSeedlingId(click.id);
      setInspectedSeedlings((prev) => (prev.includes(click.id) ? prev : [...prev, click.id]));
    } else if (missionId === 5 && click.type === 'compare') {
      onSound('click');
      setTab('eksplorasi');
      bridge.setCompareFocus(click.id as PlantingMethodFocus);
    } else if (missionId === 7 && click.type === 'harvest') {
      onSound('click');
      setTab('eksplorasi');
    }
  }, [bridge.last3DClick]);

  const finishMission = (exploredCount: number) => {
    const stars: 1 | 2 | 3 = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    const ratio = stars === 3 ? 1 : stars === 2 ? 0.85 : 0.7;
    const points = Math.round(mission.maxPoints * ratio);
    onSound('success');
    onCompleteMission(mission.id, points, stars, mission.badgeId, exploredCount);
  };

  const renderChallengeM1 = () => {
    const checkM1 = () => {
      if (m1Q1 === null || m1Q2 === null) {
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Lengkapi Kedua Pertanyaan',
          message: 'Pilih jawaban untuk pertanyaan 1 dan 2 terlebih dahulu ya.',
        });
        return;
      }
      if (m1Q1 === 0 && m1Q2 === true) {
        setFeedback({
          type: 'success',
          title: 'Hebat! Pemahaman Konsep Dasar Tepat',
          message:
            'Benar sekali! Ubi jalar tumbuh baik di tanah gembur berdrainase lancar serta kaya karbohidrat, vitamin A (ubi oranye), dan antioksidan (ubi ungu).',
        });
        finishMission(exploredVarieties.length);
      } else {
        setMistakes((m) => m + 1);
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Ayo Cek Kembali Konsepnya',
          message:
            m1Q1 !== 0
              ? 'Petunjuk: Umbi berkembang di dalam tanah, sehingga tanah harus gembur dan air tidak boleh menggenang. Coba ubah pilihan nomor 1!'
              : 'Petunjuk: Cek kembali keranjang ubi 3D. Ubi ungu mengandung antioksidan antosianin dan ubi oranye kaya beta-karoten (pro-vitamin A).',
        });
      }
    };

    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-white p-4 border border-stone-200 space-y-2.5">
          <p className="text-xs font-semibold text-stone-500">Pertanyaan 1 (Pilihan Ganda)</p>
          <p className="text-sm font-semibold text-[#14241B]">
            Kondisi tanah seperti apa yang paling dibutuhkan agar umbi ubi jalar tumbuh besar dan tidak busuk?
          </p>
          <div className="space-y-2 pt-1">
            {[
              'Tanah gembur dengan drainase baik dan sinar matahari cukup',
              'Tanah liat keras yang selalu tergenang air hujan',
              'Tanah yang tertutup bayangan pohon lebat tanpa matahari',
            ].map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  onSound('click');
                  setM1Q1(idx);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
                  m1Q1 === idx
                    ? 'bg-emerald-50 border-[#15803D] text-[#14241B] font-semibold'
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 border border-stone-200 space-y-2.5">
          <p className="text-xs font-semibold text-stone-500">Pertanyaan 2 (Benar / Salah)</p>
          <p className="text-sm font-semibold text-[#14241B]">
            Ubi jalar tidak hanya menjadi sumber karbohidrat, tetapi varietas oranye juga kaya vitamin A dan ubi ungu mengandung antioksidan alami.
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {[
              { val: true, label: 'Benar' },
              { val: false, label: 'Salah' },
            ].map((item) => (
              <button
                key={String(item.val)}
                type="button"
                onClick={() => {
                  onSound('click');
                  setM1Q2(item.val);
                }}
                className={`py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  m1Q2 === item.val
                    ? 'bg-emerald-50 border-[#15803D] text-[#14241B]'
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={checkM1}
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
        >
          Periksa Jawaban Misi 1
        </button>
      </div>
    );
  };

  const renderChallengeM2 = () => {
    const functionSlots: { targetPart: AnatomyPartId; prompt: string }[] = [
      { targetPart: 'daun', prompt: 'Melakukan fotosintesis menghasilkan energi karbohidrat' },
      { targetPart: 'batang', prompt: 'Menyalurkan hasil fotosintesis & memiliki buku untuk stek bibit' },
      { targetPart: 'akar', prompt: 'Menyerap air serta unsur hara dari dalam tanah gembur' },
      { targetPart: 'umbi', prompt: 'Menyimpan cadangan makanan yang kelak dipanen' },
    ];

    const assignPart = (slotPart: AnatomyPartId, picked: AnatomyPartId) => {
      onSound('click');
      setAnatomyMatches((prev) => ({ ...prev, [slotPart]: picked }));
      setDragPartId(null);
    };

    const checkM2 = () => {
      const filled = functionSlots.every((s) => Boolean(anatomyMatches[s.targetPart]));
      if (!filled) {
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Lengkapi Semua Pasangan',
          message: 'Seret atau ketuk keempat bagian tanaman ke dalam fungsi yang sesuai.',
        });
        return;
      }
      const wrongSlot = functionSlots.find((s) => anatomyMatches[s.targetPart] !== s.targetPart);
      if (!wrongSlot) {
        setFeedback({
          type: 'success',
          title: 'Luar Biasa! Anatomi Tanaman Ubi Dikuasai',
          message:
            'Kamu berhasil memetakan seluruh bagian tanaman ubi: daun untuk fotosintesis, batang berbuku untuk penyaluran & stek, akar serabut penyerap air, dan umbi penyimpan cadangan makanan.',
        });
        finishMission(exploredAnatomy.length);
      } else {
        setMistakes((m) => m + 1);
        onSound('hint');
        const correctInfo = ANATOMY_PARTS.find((p) => p.id === wrongSlot.targetPart)!;
        setFeedback({
          type: 'hint',
          title: 'Ada Pasangan yang Belum Tepat',
          message: `Petunjuk untuk "${wrongSlot.prompt}": perhatikan kembali karakteristik ${correctInfo.name} pada model 3D. ${correctInfo.characteristic}`,
        });
      }
    };

    return (
      <div className="space-y-3.5">
        <p className="text-xs text-stone-600 leading-relaxed">
          Seret kartu bagian tanaman di bawah (atau ketuk kartu lalu ketuk kotak fungsi) ke posisi yang benar:
        </p>

        {/* Draggable / Tap-Selectable Chips */}
        <div className="grid grid-cols-2 gap-2">
          {ANATOMY_PARTS.map((part) => {
            const isSelected = dragPartId === part.id;
            return (
              <button
                key={part.id}
                type="button"
                draggable
                onDragStart={() => setDragPartId(part.id)}
                onClick={() => {
                  onSound('click');
                  setDragPartId(isSelected ? null : part.id);
                }}
                className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-colors cursor-grab active:cursor-grabbing ${
                  isSelected
                    ? 'bg-[#14241B] text-white border-[#14241B]'
                    : 'bg-white text-[#14241B] border-stone-300 hover:border-[#15803D]'
                }`}
              >
                {part.name}
              </button>
            );
          })}
        </div>

        {/* Drop Targets */}
        <div className="space-y-2">
          {functionSlots.map((slot) => {
            const assigned = anatomyMatches[slot.targetPart];
            const assignedInfo = ANATOMY_PARTS.find((p) => p.id === assigned);
            return (
              <div
                key={slot.targetPart}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragPartId) assignPart(slot.targetPart, dragPartId);
                }}
                onClick={() => {
                  if (dragPartId) assignPart(slot.targetPart, dragPartId);
                }}
                className="rounded-xl bg-white p-3 border border-stone-200 hover:border-[#15803D] transition-colors cursor-pointer"
              >
                <div className="text-xs text-stone-700 leading-snug">{slot.prompt}</div>
                <div className="mt-2 flex items-center justify-between">
                  <span
                    className={`text-xs font-semibold ${
                      assignedInfo ? 'text-[#15803D]' : 'text-stone-400'
                    }`}
                  >
                    {assignedInfo ? `Dipilih: ${assignedInfo.name}` : 'Seret atau ketuk bagian di sini'}
                  </span>
                  {assigned && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAnatomyMatches((prev) => {
                          const copy = { ...prev };
                          delete copy[slot.targetPart];
                          return copy;
                        });
                      }}
                      className="text-[11px] text-stone-500 underline cursor-pointer"
                    >
                      Hapus
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={checkM2}
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
        >
          Periksa Pasangan Anatomi
        </button>
      </div>
    );
  };

  const renderChallengeM3 = () => {
    const moveStage = (fromIdx: number, toIdx: number) => {
      if (toIdx < 0 || toIdx >= stageOrder.length) return;
      onSound('click');
      setStageOrder((prev) => {
        const next = [...prev];
        const [moved] = next.splice(fromIdx, 1);
        next.splice(toIdx, 0, moved);
        return next;
      });
    };

    const checkM3 = () => {
      const expected = ['stage-1', 'stage-2', 'stage-3', 'stage-4', 'stage-5'];
      const isCorrect = stageOrder.every((id, idx) => id === expected[idx]);
      if (isCorrect) {
        setFeedback({
          type: 'success',
          title: 'Urutan Budidaya Sangat Runtut!',
          message:
            'Tepat! Budidaya ubi dimulai dari menyiapkan lahan/media gembur, memilih bibit stek sehat, menanam stek, merawat secara rutin, lalu memanen saat berumur 3,5–4,5 bulan.',
        });
        const prepCount =
          Number(bridge.prepClearedWeeds) +
          Number(bridge.prepTilledBed) +
          Number(bridge.prepAddedCompost);
        finishMission(prepCount);
      } else {
        setMistakes((m) => m + 1);
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Urutan Belum Sesuai Alur Logis',
          message:
            'Petunjuk: Sebelum bibit ditanam, tempat tumbuhnya (lahan/media) harus disiapkan terlebih dahulu. Lalu pilih bibit stek, tanam, rawat, dan akhiri dengan panen.',
        });
      }
    };

    return (
      <div className="space-y-3">
        <p className="text-xs text-stone-600 leading-relaxed">
          Seret kartu atau gunakan tombol panah atas/bawah untuk mengurutkan 5 tahapan budidaya ubi dari langkah ke-1 hingga ke-5:
        </p>

        <div className="space-y-2">
          {stageOrder.map((id, idx) => {
            const stage = CULTIVATION_STAGES.find((s) => s.id === id)!;
            return (
              <div
                key={id}
                draggable
                onDragStart={() => setDragStageIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragStageIdx !== null && dragStageIdx !== idx) {
                    moveStage(dragStageIdx, idx);
                  }
                  setDragStageIdx(null);
                }}
                className="flex items-center justify-between gap-2 rounded-xl bg-white p-3 border border-stone-200 hover:border-[#15803D] cursor-grab active:cursor-grabbing"
              >
                <div className="flex items-start gap-2.5">
                  <span className="font-mono-nums text-xs font-bold text-[#15803D] mt-0.5">
                    {idx + 1}.
                  </span>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-[#14241B]">
                      {stage.title}
                    </div>
                    <div className="text-[11px] text-stone-600 mt-0.5 leading-snug">
                      {stage.summary}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="Geser ke atas"
                    disabled={idx === 0}
                    onClick={() => moveStage(idx, idx - 1)}
                    className="p-1 rounded bg-stone-100 hover:bg-stone-200 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Geser ke bawah"
                    disabled={idx === stageOrder.length - 1}
                    onClick={() => moveStage(idx, idx + 1)}
                    className="p-1 rounded bg-stone-100 hover:bg-stone-200 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={checkM3}
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
        >
          Periksa Urutan Tahapan
        </button>
      </div>
    );
  };

  const renderChallengeM4 = () => {
    const checkM4 = () => {
      if (!chosenSeedling || !chosenAngle) {
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Pilih Bibit dan Teknik Tanam',
          message: 'Tentukan bibit stek terbaik dan cara menanam yang benar terlebih dahulu.',
        });
        return;
      }

      const candidate = SEEDLING_CANDIDATES.find((c) => c.id === chosenSeedling)!;
      if (!candidate.isOptimal) {
        setMistakes((m) => m + 1);
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Bibit Pilihan Belum Optimal',
          message: candidate.feedbackWrong,
        });
        return;
      }

      if (chosenAngle !== 'miring-45') {
        setMistakes((m) => m + 1);
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Perbaiki Teknik Penanaman',
          message:
            'Bibitmu sudah tepat! Namun jika ditanam terbalik atau hanya diletakkan di permukaan tanah, akar tidak tumbuh maksimal. Tanam miring 45 derajat dengan membenamkan 2–3 buku!',
        });
        return;
      }

      bridge.setPlantedCorrectly(true);
      setFeedback({
        type: 'success',
        title: 'Bibit Unggul Berhasil Ditanam di Model 3D!',
        message: `${candidate.feedbackCorrect} Lihat pada gundukan tanah 3D: stek tertanam miring 45° sehingga 2–3 buku siap menumbuhkan akar dan calon umbi.`,
      });
      finishMission(inspectedSeedlings.length);
    };

    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-white p-4 border border-stone-200 space-y-2">
          <p className="text-xs font-semibold text-stone-500">Langkah 1: Pilih Bibit Stek Terbaik</p>
          <div className="space-y-2">
            {SEEDLING_CANDIDATES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onSound('click');
                  setChosenSeedling(s.id);
                  bridge.setSelectedSeedlingId(s.id);
                }}
                className={`w-full text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                  chosenSeedling === s.id
                    ? 'bg-emerald-50 border-[#15803D]'
                    : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <div className="font-semibold text-[#14241B]">
                  {s.label} · {s.lengthCm} · {s.nodes}
                </div>
                <div className="text-stone-600 mt-0.5">{s.condition}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 border border-stone-200 space-y-2">
          <p className="text-xs font-semibold text-stone-500">Langkah 2: Simulasi Cara Penanaman</p>
          <div className="space-y-2">
            {[
              { id: 'permukaan', label: 'Letakkan mendatar di atas permukaan tanah tanpa ditimbun' },
              { id: 'miring-45', label: 'Tanam miring ±45° dengan 2–3 buku terbenam tanah gembur' },
              { id: 'terbalik', label: 'Tancapkan tegak terbalik dengan pucuk menghadap ke bawah' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  onSound('click');
                  setChosenAngle(opt.id);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                  chosenAngle === opt.id
                    ? 'bg-emerald-50 border-[#15803D] text-[#14241B] font-semibold'
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={checkM4}
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
        >
          Jalankan Simulasi Tanam 3D
        </button>
      </div>
    );
  };

  const renderChallengeM5 = () => {
    const handleSackStepClick = (stepOrder: number) => {
      if (stepOrder === sackCompletedOrder + 1) {
        onSound(stepOrder === 4 ? 'water' : 'click');
        setSackCompletedOrder(stepOrder);
        bridge.setSackStepCount(stepOrder);
        bridge.setCompareFocus('karung');
        setFeedback({
          type: 'success',
          title: `Langkah ${stepOrder}/4 Karung Berhasil!`,
          message: SACK_PLANTING_STEPS[stepOrder - 1].detail,
        });
      } else if (stepOrder > sackCompletedOrder + 1) {
        setMistakes((m) => m + 1);
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Ikuti Urutan Langkah Perakitan Karung',
          message: `Lakukan langkah ke-${sackCompletedOrder + 1} terlebih dahulu (${SACK_PLANTING_STEPS[sackCompletedOrder].title}). Ingat: lubang drainase harus dibuat sebelum karung diisi tanah!`,
        });
      }
    };

    const checkM5 = () => {
      if (sackCompletedOrder < 4) {
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Selesaikan Simulasi Karung 3D',
          message: 'Klik langkah 1 hingga 4 secara berurutan untuk merakit media tanam karung pada model 3D.',
        });
        return;
      }

      const allAnswered = COMPARISON_STATEMENTS.every((s) => Boolean(compareAnswers[s.id]));
      if (!allAnswered) {
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Lengkapi Perbandingan Lahan vs Karung',
          message: 'Kelompokkan seluruh pernyataan ke kategori Lahan Langsung atau Media Karung.',
        });
        return;
      }

      const wrong = COMPARISON_STATEMENTS.find((s) => compareAnswers[s.id] !== s.target);
      if (wrong) {
        setMistakes((m) => m + 1);
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Periksa Kembali Klasifikasi',
          message: `Untuk pernyataan "${wrong.text}": ${wrong.explanation}`,
        });
        return;
      }

      setFeedback({
        type: 'success',
        title: 'Sempurna! Menguasai Lahan Langsung & Media Karung',
        message:
          'Kamu mampu merakit media karung ramah lingkungan dan membedakan karakteristik budidaya ubi di lahan terbuka maupun karung bekas.',
      });
      finishMission(4);
    };

    return (
      <div className="space-y-4">
        {/* Part A: Interactive 3D Sack Builder */}
        <div className="rounded-xl bg-white p-4 border border-stone-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-stone-500">
              Bagian A: Rakit Media Karung di 3D ({sackCompletedOrder}/4)
            </p>
            <span className="font-mono-nums text-xs font-semibold text-[#15803D]">
              {Math.round((sackCompletedOrder / 4) * 100)}%
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {SACK_PLANTING_STEPS.map((step) => {
              const done = sackCompletedOrder >= step.order;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleSackStepClick(step.order)}
                  className={`text-left p-2.5 rounded-lg border text-xs transition-colors cursor-pointer flex items-start gap-2 ${
                    done
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-stone-50 border-stone-200 hover:border-[#15803D] text-stone-800'
                  }`}
                >
                  <span className="font-mono-nums font-bold shrink-0">
                    {done ? '✓' : `${step.order}.`}
                  </span>
                  <span>{step.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Part B: Comparison Classification */}
        <div className="rounded-xl bg-white p-4 border border-stone-200 space-y-3">
          <p className="text-xs font-semibold text-stone-500">
            Bagian B: Kelompokkan Ciri Lahan Langsung vs Media Karung
          </p>
          {COMPARISON_STATEMENTS.map((stmt) => (
            <div key={stmt.id} className="space-y-1.5 border-b border-stone-100 pb-2.5 last:border-0 last:pb-0">
              <p className="text-xs text-stone-800 leading-snug">{stmt.text}</p>
              <div className="grid grid-cols-2 gap-2">
                {(['lahan', 'karung'] as const).map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => {
                      onSound('click');
                      setCompareAnswers((prev) => ({ ...prev, [stmt.id]: choice }));
                    }}
                    className={`py-1.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                      compareAnswers[stmt.id] === choice
                        ? 'bg-[#14241B] text-white border-[#14241B]'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {choice === 'lahan' ? 'Lahan Langsung' : 'Media Karung'}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={checkM5}
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
        >
          Verifikasi Simulasi & Perbandingan
        </button>
      </div>
    );
  };

  const renderChallengeM6 = () => {
    const activeScenario = CARE_SCENARIOS[careCaseIdx];
    const isCaseSolved = careSolvedCases.includes(careCaseIdx);

    const handleChooseCare = (optionIdx: number) => {
      const opt = activeScenario.options[optionIdx];
      bridge.setCareVisualState(opt.resultingState);
      if (opt.isCorrect) {
        onSound(careCaseIdx === 0 ? 'water' : 'success');
        setFeedback({
          type: 'success',
          title: 'Keputusan Tepat! Lihat Perubahan di Kebun 3D',
          message: opt.feedback,
        });
        const updated = careSolvedCases.includes(careCaseIdx)
          ? careSolvedCases
          : [...careSolvedCases, careCaseIdx];
        setCareSolvedCases(updated);

        if (updated.length === CARE_SCENARIOS.length) {
          finishMission(4);
        }
      } else {
        setMistakes((m) => m + 1);
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Kondisi Tanaman Belum Membaik',
          message: opt.feedback,
        });
      }
    };

    const goNextCase = (idx: number) => {
      onSound('click');
      setCareCaseIdx(idx);
      setFeedback(null);
      bridge.setCareVisualState(
        careSolvedCases.includes(idx) ? 'healthy' : CARE_SCENARIOS[idx].visualState,
      );
    };

    return (
      <div className="space-y-3.5">
        <div className="grid grid-cols-4 gap-1.5">
          {CARE_SCENARIOS.map((sc, idx) => {
            const solved = careSolvedCases.includes(idx);
            const active = idx === careCaseIdx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => goNextCase(idx)}
                className={`py-2 px-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#14241B] text-white border-[#14241B]'
                    : solved
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-white text-stone-700 border-stone-200'
                }`}
              >
                Kasus {idx + 1} {solved ? '✓' : ''}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-white p-4 border border-stone-200 space-y-2">
          <h4 className="font-display font-bold text-sm text-[#14241B]">
            {activeScenario.title}
          </h4>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            {activeScenario.problemSummary}
          </p>
          <p className="text-xs font-medium text-[#C2410C]">
            Petunjuk gejala: {activeScenario.symptomClue}
          </p>
        </div>

        <div className="space-y-2">
          {activeScenario.options.map((opt, idx) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleChooseCare(idx)}
              className="w-full text-left p-3 rounded-xl bg-white border border-stone-200 hover:border-[#15803D] hover:bg-emerald-50/40 text-xs sm:text-sm font-medium text-[#14241B] transition-colors cursor-pointer"
            >
              {opt.label}
            </button>
          ))}
        </div>

        {isCaseSolved && careCaseIdx < CARE_SCENARIOS.length - 1 && (
          <button
            type="button"
            onClick={() => goNextCase(careCaseIdx + 1)}
            className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
          >
            Lanjut ke Kasus {careCaseIdx + 2}
          </button>
        )}
      </div>
    );
  };

  const renderChallengeM7 = () => {
    const handlePrune = () => {
      onSound('click');
      bridge.setHarvestPruned(true);
      setFeedback({
        type: 'success',
        title: 'Langkah 1 Selesai: Batang Dipangkas',
        message:
          'Memangkas batang menjalar terlebih dahulu membuat ruang galian terbuka luas sehingga kamu mudah melihat posisi guludan umbi.',
      });
    };

    const handleDigSafe = () => {
      if (!harvestReadinessChecked || !bridge.harvestPruned) {
        setMistakes((m) => m + 1);
        onSound('hint');
        setFeedback({
          type: 'hint',
          title: 'Periksa Urutan Panen Aman',
          message:
            'Centang dulu pemeriksaan ciri siap panen (umur 3,5–4,5 bulan, daun mulai menguning), lalu pangkas batang sebelum menggali umbi!',
        });
        return;
      }
      onSound('harvest');
      bridge.setHarvestDone(true);
      setFeedback({
        type: 'success',
        title: 'Panen Berhasil! Umbi Masuk Peti Tanpa Tergores',
        message:
          'Menggali perlahan dari sisi luar bedengan menjaga kulit umbi tetap mulus sehingga awet disimpan. Sekarang ayo selesaikan Asesmen Sumatif & Refleksi!',
      });
      finishMission(3);
    };

    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-white p-4 border border-stone-200 space-y-2.5">
          <p className="text-xs font-semibold text-stone-500">
            Langkah 1: Cek Ciri Tanaman Siap Panen
          </p>
          <label className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-800 cursor-pointer">
            <input
              type="checkbox"
              checked={harvestReadinessChecked}
              onChange={(e) => {
                onSound('click');
                setHarvestReadinessChecked(e.target.checked);
              }}
              className="mt-1 w-4 h-4 accent-[#15803D]"
            />
            <span>
              Tanaman sudah berumur ±4 bulan, daun bagian bawah mulai menguning, dan tanah di pangkal batang retak-retak.
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handlePrune}
            className={`p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              bridge.harvestPruned
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-white border-stone-200 hover:border-[#15803D] text-[#14241B]'
            }`}
          >
            1. Pangkas Batang Menjalar
          </button>

          <button
            type="button"
            onClick={handleDigSafe}
            className={`p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              bridge.harvestDone
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-[#C2410C] border-[#C2410C] hover:bg-[#9A3412] text-white'
            }`}
          >
            2. Gali Perlahan dari Luar Guludan
          </button>
        </div>

        {missionRecord.completed && (
          <button
            type="button"
            onClick={onOpenEvaluation}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Buka Asesmen Sumatif & Sertifikat</span>
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between">
      {/* Compact Header */}
      <header className="pointer-events-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-[#FAF8F2]/95 border-b border-stone-200 shadow-xs">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-xs font-semibold text-[#14241B] hover:bg-stone-100 transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Peta Misi</span>
          </button>
          <div className="min-w-0">
            <h2 className="font-display text-sm sm:text-base font-bold text-[#14241B] truncate">
              {mission.title}
            </h2>
            <p className="text-[11px] text-stone-500 truncate">
              {mission.locationName} · {mission.objectiveCodes.join(', ')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onResetCamera}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Fokus 3D</span>
          </button>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14241B] text-white text-xs font-semibold hover:bg-[#1e3528] transition-colors cursor-pointer"
          >
            {collapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{collapsed ? 'Buka Panel' : 'Lihat 3D'}</span>
          </button>
        </div>
      </header>

      {/* Right-aligned (Desktop) / Bottom Sheet (Mobile) Workspace leaving 3D Subject Clear */}
      {!collapsed && (
        <div className="pointer-events-none flex-1 flex items-end lg:items-stretch justify-end p-3 sm:p-4 overflow-hidden">
          <aside className="pointer-events-auto flex flex-col w-full lg:w-[440px] xl:w-[470px] max-h-[64vh] lg:max-h-full rounded-2xl bg-[#FAF8F2]/96 border border-stone-200 shadow-xl overflow-hidden">
            {/* Sub-Tab Selector */}
            <div className="grid grid-cols-3 gap-1 p-1.5 bg-stone-100 border-b border-stone-200 shrink-0">
              {(
                [
                  { id: 'materi', label: '1. Materi' },
                  { id: 'eksplorasi', label: '2. Eksplorasi 3D' },
                  { id: 'tantangan', label: '3. Tantangan' },
                ] as { id: MissionTab; label: string }[]
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onSound('click');
                    setTab(t.id);
                  }}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    tab === t.id
                      ? 'bg-white text-[#14241B] shadow-xs'
                      : 'text-stone-600 hover:text-[#14241B]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto panel-scroll p-4 space-y-4">
              {tab === 'materi' && (
                <div className="space-y-3.5">
                  <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5">
                    <p className="text-[11px] font-semibold text-amber-900 mb-1">
                      Pesan Raka (Petani Muda)
                    </p>
                    <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
                      {mission.introNarration}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {mission.corePoints.map((pt, idx) => (
                      <div key={idx} className="rounded-xl bg-white p-3.5 border border-stone-200">
                        <h3 className="font-display text-sm font-bold text-[#14241B]">
                          {pt.heading}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {pt.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSound('click');
                      setTab('eksplorasi');
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
                  >
                    <span>Lanjut ke Eksplorasi 3D</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {tab === 'eksplorasi' && (
                <div className="space-y-3.5">
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5">
                    <p className="text-xs font-semibold text-emerald-900 mb-1">
                      Instruksi Eksplorasi Objek 3D
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                      {mission.explorationPrompt}
                    </p>
                  </div>

                  {/* Mission-specific 3D exploration inspector */}
                  {missionId === 1 && (
                    <div className="space-y-2.5">
                      <p className="text-xs text-stone-500 font-medium tabular-nums">
                        Varietas diamati: {exploredVarieties.length}/3
                      </p>
                      {VARIETY_SPECIMENS.map((v) => {
                        const active = activeVarietyId === v.id;
                        const seen = exploredVarieties.includes(v.id);
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => {
                              onSound('click');
                              setActiveVarietyId(v.id);
                              setExploredVarieties((p) => (p.includes(v.id) ? p : [...p, v.id]));
                            }}
                            className={`w-full text-left rounded-xl p-3 border transition-colors cursor-pointer ${
                              active
                                ? 'bg-white border-[#C2410C] shadow-xs'
                                : 'bg-white border-stone-200 hover:border-stone-300'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-display font-bold text-sm text-[#14241B]">
                                {v.name}
                              </span>
                              <span className="text-[11px] font-semibold text-[#15803D]">
                                {seen ? 'Teramati ✓' : 'Klik di 3D / sini'}
                              </span>
                            </div>
                            <p className="text-xs font-medium text-[#C2410C] mt-1">{v.highlight}</p>
                            <p className="text-xs text-stone-600 mt-1">{v.benefit}</p>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {missionId === 2 && (
                    <div className="space-y-2.5">
                      <p className="text-xs text-stone-500 font-medium tabular-nums">
                        Bagian tanaman teridentifikasi: {exploredAnatomy.length}/4
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {ANATOMY_PARTS.map((part) => {
                          const active = bridge.selectedAnatomyPart === part.id;
                          const seen = exploredAnatomy.includes(part.id);
                          return (
                            <button
                              key={part.id}
                              type="button"
                              onClick={() => {
                                onSound('click');
                                bridge.setSelectedAnatomyPart(part.id);
                                setExploredAnatomy((p) => (p.includes(part.id) ? p : [...p, part.id]));
                              }}
                              className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#14241B] text-white border-[#14241B]'
                                  : seen
                                  ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                                  : 'bg-white text-[#14241B] border-stone-200'
                              }`}
                            >
                              {part.name} {seen ? '✓' : ''}
                            </button>
                          );
                        })}
                      </div>

                      {bridge.selectedAnatomyPart && (() => {
                        const info = ANATOMY_PARTS.find((p) => p.id === bridge.selectedAnatomyPart)!;
                        return (
                          <div className="rounded-xl bg-white p-3.5 border border-stone-200 space-y-1.5">
                            <div className="font-display font-bold text-sm text-[#14241B]">
                              {info.name}
                            </div>
                            <p className="text-xs text-stone-700 leading-relaxed">
                              <strong>Ciri:</strong> {info.characteristic}
                            </p>
                            <p className="text-xs text-stone-700 leading-relaxed">
                              <strong>Fungsi:</strong> {info.functionText}
                            </p>
                            <p className="text-xs text-[#15803D] leading-relaxed">
                              <strong>Tips Budidaya:</strong> {info.cultivationTip}
                            </p>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {missionId === 3 && (
                    <div className="space-y-2.5">
                      <p className="text-xs text-stone-600">
                        Klik aksi persiapan lahan di bawah atau langsung pada objek di Petak Lahan 3D:
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onSound('click');
                          bridge.setPrepClearedWeeds(true);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                          bridge.prepClearedWeeds
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-white border-stone-200 hover:border-[#15803D]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Sprout className="w-4 h-4 text-[#15803D]" />
                          <span>1. Bersihkan Gulma & Rumput Liar</span>
                        </span>
                        <span>{bridge.prepClearedWeeds ? 'Selesai ✓' : 'Klik'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSound('click');
                          bridge.setPrepTilledBed(true);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                          bridge.prepTilledBed
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-white border-stone-200 hover:border-[#15803D]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Shovel className="w-4 h-4 text-[#C2410C]" />
                          <span>2. Cangkul Gembur & Buat Bedengan</span>
                        </span>
                        <span>{bridge.prepTilledBed ? 'Selesai ✓' : 'Klik'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSound('click');
                          bridge.setPrepAddedCompost(true);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                          bridge.prepAddedCompost
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-white border-stone-200 hover:border-[#15803D]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Droplets className="w-4 h-4 text-amber-700" />
                          <span>3. Campurkan Pupuk Kompos Organik</span>
                        </span>
                        <span>{bridge.prepAddedCompost ? 'Selesai ✓' : 'Klik'}</span>
                      </button>
                    </div>
                  )}

                  {missionId === 4 && (
                    <div className="space-y-2.5">
                      <p className="text-xs text-stone-500 tabular-nums">
                        Bibit diperiksa: {inspectedSeedlings.length}/4
                      </p>
                      {SEEDLING_CANDIDATES.map((s) => {
                        const active = bridge.selectedSeedlingId === s.id;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              onSound('click');
                              bridge.setSelectedSeedlingId(s.id);
                              setInspectedSeedlings((p) => (p.includes(s.id) ? p : [...p, s.id]));
                            }}
                            className={`w-full text-left p-3 rounded-xl border text-xs transition-colors cursor-pointer ${
                              active
                                ? 'bg-white border-[#15803D] shadow-xs'
                                : 'bg-white border-stone-200 hover:border-stone-300'
                            }`}
                          >
                            <div className="font-semibold text-[#14241B]">{s.label}</div>
                            <div className="text-stone-600 mt-0.5">
                              Panjang: {s.lengthCm} · Ruas: {s.nodes}
                            </div>
                            {active && (
                              <div className="text-stone-700 mt-1.5 pt-1.5 border-t border-stone-100">
                                {s.condition}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {missionId === 5 && (
                    <div className="space-y-2.5">
                      <p className="text-xs text-stone-600">
                        Pilih fokus kamera 3D untuk membandingkan media tanam:
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: 'both', label: 'Keduanya' },
                            { id: 'lahan', label: 'Lahan' },
                            { id: 'karung', label: 'Karung' },
                          ] as { id: PlantingMethodFocus; label: string }[]
                        ).map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => {
                              onSound('click');
                              bridge.setCompareFocus(f.id);
                            }}
                            className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                              bridge.compareFocus === f.id
                                ? 'bg-[#14241B] text-white border-[#14241B]'
                                : 'bg-white text-stone-700 border-stone-200'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                      <div className="rounded-xl bg-white p-3.5 border border-stone-200 text-xs text-stone-700 leading-relaxed space-y-1.5">
                        <p>
                          <strong>Lahan Langsung (Kiri):</strong> Bedengan tinggi 30–40 cm dengan parit samping, cocok untuk skala banyak dan kelembapan stabil.
                        </p>
                        <p>
                          <strong>Media Karung (Kanan):</strong> Karung bekas berlubang drainase diisi tanah gembur + kompos + sekam (2:1:1). Praktis di halaman sempit dan mudah dibongkar saat panen.
                        </p>
                      </div>
                    </div>
                  )}

                  {(missionId === 6 || missionId === 7) && (
                    <div className="rounded-xl bg-white p-3.5 border border-stone-200 text-xs sm:text-sm text-stone-700 leading-relaxed">
                      Putar dan perbesar viewport 3D di sebelah kiri untuk mengamati kondisi tanah, daun, gulma, serta peti panen. Lalu buka tab <strong>3. Tantangan</strong> untuk menjalankan simulasi interaktifnya!
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      onSound('click');
                      setTab('tantangan');
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors cursor-pointer"
                  >
                    <span>Mulai Tantangan Misi {mission.id}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {tab === 'tantangan' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#14241B]">
                      {mission.challengeTitle}
                    </h3>
                  </div>

                  {missionId === 1 && renderChallengeM1()}
                  {missionId === 2 && renderChallengeM2()}
                  {missionId === 3 && renderChallengeM3()}
                  {missionId === 4 && renderChallengeM4()}
                  {missionId === 5 && renderChallengeM5()}
                  {missionId === 6 && renderChallengeM6()}
                  {missionId === 7 && renderChallengeM7()}

                  {/* Educational Feedback Banner */}
                  {feedback && (
                    <div
                      className={`rounded-xl p-3.5 border text-xs sm:text-sm leading-relaxed ${
                        feedback.type === 'success'
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : 'bg-amber-50 border-amber-300 text-amber-950'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-display font-bold mb-1">
                        {feedback.type === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                        ) : (
                          <HelpCircle className="w-4 h-4 text-[#C2410C] shrink-0" />
                        )}
                        <span>{feedback.title}</span>
                      </div>
                      <p>{feedback.message}</p>
                    </div>
                  )}

                  {/* Mission Completed Reward Summary */}
                  {missionRecord.completed && (
                    <div className="rounded-xl bg-[#14241B] text-[#FAF8F2] p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-amber-300 font-display font-bold text-sm">
                          <Award className="w-4 h-4" />
                          <span>Lencana Terbuka: {mission.badgeName}</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3].map((s) => (
                            <Star
                              key={s}
                              className={`w-4 h-4 ${
                                s <= missionRecord.stars
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-stone-600'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-stone-300 tabular-nums">
                        <span>Skor Misi: {missionRecord.points} poin</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setFeedback(null);
                              setMistakes(0);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Ulangi</span>
                          </button>
                          {missionId < 7 ? (
                            <button
                              type="button"
                              onClick={() => onSelectMission((missionId + 1) as MissionId)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-semibold cursor-pointer"
                            >
                              <span>Misi {missionId + 1}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={onOpenEvaluation}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-[#14241B] font-semibold cursor-pointer"
                            >
                              <span>Evaluasi Akhir</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
