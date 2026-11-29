import React from 'react';
import { BookOpen, Compass, HelpCircle, Play } from 'lucide-react';

interface OpeningSceneProps {
  hasProgress: boolean;
  completedMissions: number;
  onStart: () => void;
  onOpenGuide: () => void;
  onOpenInfo: () => void;
}

export const OpeningScene: React.FC<OpeningSceneProps> = ({
  hasProgress,
  completedMissions,
  onStart,
  onOpenGuide,
  onOpenInfo,
}) => {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-8">
      {/* Top concise context line (unboxed typography, zero pills) */}
      <div className="flex items-center justify-between">
        <div className="pointer-events-auto rounded-xl bg-[#FAF8F2]/95 px-4 py-2.5 border border-stone-200 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-stone-600">
            <span>Prakarya SMP Kelas VII</span>
            <span aria-hidden="true">·</span>
            <span>Multimedia Pembelajaran Interaktif 3D</span>
          </div>
        </div>
      </div>

      {/* Bottom-left focal intro card leaving right & center 3D character + farm unobstructed */}
      <div className="pointer-events-auto w-full max-w-xl rounded-2xl bg-[#FAF8F2]/95 p-6 sm:p-8 border border-stone-200 shadow-lg">
        <p className="text-xs font-semibold tracking-wide text-[#C2410C] mb-2">
          Petualangan Edukatif Budidaya Tanaman Umbi
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14241B] leading-tight text-balance">
          PETUALANGAN PETANI UBI
        </h1>
        <p className="mt-3 text-sm sm:text-base text-stone-700 leading-relaxed">
          Jelajahi kebun ubi pedesaan 3D bersama Raka! Kenali anatomi tanaman ubi,
          siapkan bedengan dan media karung bekas, atasi tantangan kebun, hingga panen
          secara mandiri dan bertanggung jawab.
        </p>

        {hasProgress && (
          <div className="mt-4 flex items-center gap-3 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2">
            <Compass className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">
              Progres tersimpan ditemukan: {completedMissions} dari 7 misi selesai.
            </span>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{hasProgress ? 'Lanjutkan Petualangan' : 'Mulai Petualangan'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-semibold text-[#14241B] border border-stone-300 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
          >
            <HelpCircle className="w-4 h-4 text-[#C2410C]" />
            <span>Petunjuk</span>
          </button>

          <button
            type="button"
            onClick={onOpenInfo}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-semibold text-[#14241B] border border-stone-300 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
          >
            <BookOpen className="w-4 h-4 text-[#15803D]" />
            <span>Informasi</span>
          </button>
        </div>

        <p className="mt-4 text-xs text-stone-500">
          Tips: Seret layar untuk memutar kebun 3D, cubit atau gulir untuk memperbesar tampilan.
        </p>
      </div>
    </div>
  );
};
