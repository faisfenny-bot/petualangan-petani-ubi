import React, { useState } from 'react';
import {
  Award,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  RotateCcw,
  Star,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BADGE_DEFINITIONS, MISSIONS } from '../data/materiUbi';
import { MissionId, StudentProgressState } from '../types/mpi';
import { computeCompletedCount, computeTotalPoints } from '../utils/storage';

interface MissionHubProps {
  progress: StudentProgressState;
  onSelectMission: (id: MissionId) => void;
  onOpenEvaluation: () => void;
  onOpenGuide: () => void;
  onOpenInfo: () => void;
  onBackToOpening: () => void;
  onToggleSound: () => void;
  onUpdateStudentInfo: (name: string, studentClass: string) => void;
  onResetProgress: () => void;
  onResetCamera: () => void;
}

export const MissionHub: React.FC<MissionHubProps> = ({
  progress,
  onSelectMission,
  onOpenEvaluation,
  onOpenGuide,
  onOpenInfo,
  onBackToOpening,
  onToggleSound,
  onUpdateStudentInfo,
  onResetProgress,
  onResetCamera,
}) => {
  const [dockExpanded, setDockExpanded] = useState(true);
  const [showBadges, setShowBadges] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalPoints = computeTotalPoints(progress);
  const completedCount = computeCompletedCount(progress);
  const progressPct = Math.round((completedCount / 7) * 100);

  const nextMissionId: MissionId =
    (([1, 2, 3, 4, 5, 6, 7] as MissionId[]).find((id) => !progress.missions[id].completed) ?? 7);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="pointer-events-auto flex items-center justify-between gap-8 px-4 sm:px-6 py-3 bg-[#FAF8F2]/95 border-b border-stone-200 shadow-xs">
        <button
          type="button"
          onClick={onBackToOpening}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#14241B] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#15803D] transition-colors"
        >
          Petualangan Petani Ubi
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
          <button
            type="button"
            onClick={onResetCamera}
            className="hover:text-[#14241B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Peta Kebun 3D
          </button>
          <button
            type="button"
            onClick={onOpenGuide}
            className="hover:text-[#14241B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Petunjuk
          </button>
          <button
            type="button"
            onClick={onOpenInfo}
            className="hover:text-[#14241B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Informasi
          </button>
          <button
            type="button"
            onClick={onOpenEvaluation}
            className="hover:text-[#14241B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Evaluasi Akhir
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onSelectMission(nextMissionId)}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#15803D] rounded-lg hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            {completedCount === 7 ? 'Ulangi Misi 7' : `Mulai Misi ${nextMissionId}`}
          </button>
        </div>
      </header>

      {/* Collapsible Bottom Control Dock (Center 3D Farm stays 100% open!) */}
      <div className="pointer-events-none flex flex-col items-center pb-3 sm:pb-5 px-3">
        <button
          type="button"
          onClick={() => setDockExpanded((v) => !v)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-xl rounded-b-md bg-[#14241B] px-4 py-1.5 text-xs font-semibold text-[#FAF8F2] shadow-md hover:bg-[#1e3528] transition-colors cursor-pointer"
        >
          {dockExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          <span>{dockExpanded ? 'Sembunyikan Peta Misi' : 'Tampilkan Peta Misi'}</span>
        </button>

        {dockExpanded && (
          <div className="pointer-events-auto w-full max-w-5xl rounded-2xl bg-[#FAF8F2]/95 border border-stone-200 shadow-xl p-3.5 sm:p-4 space-y-3">
            {/* Compact Status + Student Name + Action Utilities */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-lg px-2.5 py-1.5">
                  <User className="w-3.5 h-3.5 text-stone-500" />
                  <input
                    type="text"
                    value={progress.studentName}
                    onChange={(e) => onUpdateStudentInfo(e.target.value, progress.studentClass)}
                    placeholder="Nama Siswa..."
                    aria-label="Nama peserta didik"
                    className="w-32 sm:w-40 text-xs font-medium text-[#14241B] bg-transparent focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-600 tabular-nums">
                  <span>Progres: <strong className="text-[#14241B]">{completedCount}/7 Misi ({progressPct}%)</strong></span>
                  <span aria-hidden="true">·</span>
                  <span>Poin: <strong className="text-[#C2410C] font-mono-nums">{totalPoints}</strong></span>
                  <span aria-hidden="true">·</span>
                  <span>Lencana: <strong className="text-[#15803D] font-mono-nums">{progress.earnedBadges.length}/7</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowBadges((b) => !b)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-stone-200 text-[#14241B] hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-amber-600" />
                  <span>Lencana</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenEvaluation}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 border border-amber-200 text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  <span>Evaluasi</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-label={progress.soundEnabled ? 'Matikan suara' : 'Aktifkan suara'}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    aria-label="Ulangi progres"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white border border-stone-200 text-stone-600 hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <div className="flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-lg px-2 py-1 text-xs">
                    <span className="text-rose-800 font-medium">Reset?</span>
                    <button
                      type="button"
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                      }}
                      className="px-2 py-0.5 bg-rose-600 text-white rounded font-semibold cursor-pointer"
                    >
                      Ya
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2 py-0.5 bg-white text-stone-700 rounded border border-stone-200 cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile quick links */}
            <div className="flex md:hidden items-center justify-between gap-2 text-xs font-medium text-stone-700">
              <button type="button" onClick={onResetCamera} className="underline cursor-pointer">
                Reset Kamera 3D
              </button>
              <button type="button" onClick={onOpenGuide} className="underline cursor-pointer">
                Petunjuk
              </button>
              <button type="button" onClick={onOpenInfo} className="underline cursor-pointer">
                Informasi MPI
              </button>
            </div>

            {/* Optional Badges Strip */}
            {showBadges && (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-1">
                {Object.entries(BADGE_DEFINITIONS).map(([id, badge]) => {
                  const earned = progress.earnedBadges.includes(id);
                  return (
                    <div
                      key={id}
                      className={`rounded-lg p-2 border text-xs ${
                        earned ? badge.colorClass : 'bg-stone-100 text-stone-400 border-stone-200'
                      }`}
                    >
                      <div className="font-semibold truncate">{badge.name}</div>
                      <div className="text-[11px] opacity-85 mt-0.5 leading-snug">
                        {earned ? 'Tercapai' : 'Belum terbuka'}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* 7 Interactive Mission Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {MISSIONS.map((m) => {
                const rec = progress.missions[m.id];
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onSelectMission(m.id)}
                    className={`group text-left rounded-xl p-2.5 border transition-colors cursor-pointer min-h-[72px] flex flex-col justify-between ${
                      rec.completed
                        ? 'bg-emerald-50 border-emerald-300 hover:bg-emerald-100'
                        : 'bg-white border-stone-200 hover:border-[#15803D] hover:bg-stone-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono-nums text-[11px] font-semibold text-stone-500">
                        Pos {m.id}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-3 h-3 ${
                              s <= rec.stars
                                ? 'text-amber-500 fill-amber-500'
                                : 'text-stone-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="mt-1">
                      <div className="font-display text-xs font-bold text-[#14241B] leading-snug truncate">
                        {m.shortTitle}
                      </div>
                      <div className="text-[11px] text-stone-500 mt-0.5">
                        {rec.completed ? `${rec.points} poin` : 'Klik jelajahi'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
