import { useCallback, useEffect, useMemo, useState } from 'react';
import { Farm3DSyncState, FarmViewport3D } from './components/FarmViewport3D';
import { InfoGuideModal } from './components/InfoGuideModal';
import { MissionHub } from './components/MissionHub';
import { Mission3DBridge, MissionWorkspace } from './components/MissionWorkspace';
import { OpeningScene } from './components/OpeningScene';
import { SummativeEvaluation } from './components/SummativeEvaluation';
import { InteractablePayload } from './three/models';
import {
  AnatomyPartId,
  GardenCareVisualState,
  MissionId,
  PlantingMethodFocus,
  ReflectionData,
  ScreenMode,
  StudentProgressState,
  SummativeResult,
} from './types/mpi';
import { soundEngine } from './utils/sound';
import {
  clearProgressState,
  computeCompletedCount,
  loadProgressState,
  saveProgressState,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<StudentProgressState>(() => loadProgressState());
  const [screen, setScreen] = useState<ScreenMode>('opening');
  const [activeMission, setActiveMission] = useState<MissionId>(1);
  const [modalTab, setModalTab] = useState<'guide' | 'info' | null>(null);
  const [cameraResetTrigger, setCameraResetTrigger] = useState<number>(0);

  // Interactive 3D station states
  const [selectedAnatomyPart, setSelectedAnatomyPart] = useState<AnatomyPartId | null>(null);
  const [prepClearedWeeds, setPrepClearedWeeds] = useState<boolean>(false);
  const [prepTilledBed, setPrepTilledBed] = useState<boolean>(false);
  const [prepAddedCompost, setPrepAddedCompost] = useState<boolean>(false);
  const [selectedSeedlingId, setSelectedSeedlingId] = useState<string | null>(null);
  const [plantedCorrectly, setPlantedCorrectly] = useState<boolean>(false);
  const [compareFocus, setCompareFocus] = useState<PlantingMethodFocus>('both');
  const [sackStepCount, setSackStepCount] = useState<number>(0);
  const [careVisualState, setCareVisualState] = useState<GardenCareVisualState>('dry');
  const [harvestPruned, setHarvestPruned] = useState<boolean>(false);
  const [harvestDone, setHarvestDone] = useState<boolean>(false);
  const [cheerTrigger, setCheerTrigger] = useState<number>(0);
  const [last3DClick, setLast3DClick] = useState<{
    type: string;
    id: string;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    soundEngine.setEnabled(progress.soundEnabled);
    saveProgressState(progress);
  }, [progress]);

  const playSound = useCallback(
    (type: 'click' | 'success' | 'hint' | 'water' | 'harvest') => {
      if (!progress.soundEnabled) return;
      if (type === 'click') soundEngine.playClick();
      else if (type === 'success') soundEngine.playSuccess();
      else if (type === 'hint') soundEngine.playHint();
      else if (type === 'water') soundEngine.playWater();
      else if (type === 'harvest') soundEngine.playHarvestFanfare();
    },
    [progress.soundEnabled],
  );

  const handleSelectMission = useCallback(
    (id: MissionId) => {
      playSound('click');
      setActiveMission(id);
      setScreen('mission');
    },
    [playSound],
  );

  const handle3DInteract = useCallback(
    (payload: InteractablePayload) => {
      if (payload.type === 'mission') {
        const mId = Number(payload.id) as MissionId;
        handleSelectMission(mId);
        return;
      }

      // If user clicks a station prop while in hub, jump into that mission
      const typeToMission: Record<string, MissionId> = {
        variety: 1,
        anatomy: 2,
        prep: 3,
        seedling: 4,
        compare: 5,
        harvest: 7,
      };
      const targetMission = typeToMission[payload.type];
      if (targetMission && (screen === 'hub' || activeMission !== targetMission)) {
        setActiveMission(targetMission);
        setScreen('mission');
      }

      setLast3DClick({
        type: payload.type,
        id: payload.id,
        nonce: Date.now() + Math.random(),
      });
    },
    [activeMission, handleSelectMission, screen],
  );

  const handleCompleteMission = useCallback(
    (
      id: MissionId,
      points: number,
      stars: 1 | 2 | 3,
      badgeId: string,
      exploredCount: number,
    ) => {
      setCheerTrigger((c) => c + 1);
      setProgress((prev) => {
        const prevRec = prev.missions[id];
        const nextBadges = prev.earnedBadges.includes(badgeId)
          ? prev.earnedBadges
          : [...prev.earnedBadges, badgeId];
        return {
          ...prev,
          missions: {
            ...prev.missions,
            [id]: {
              completed: true,
              points: Math.max(prevRec.points, points),
              stars: Math.max(prevRec.stars, stars) as 0 | 1 | 2 | 3,
              attempts: prevRec.attempts + 1,
              exploredCount: Math.max(prevRec.exploredCount, exploredCount),
            },
          },
          earnedBadges: nextBadges,
        };
      });
    },
    [],
  );

  const handleSaveSummative = useCallback((result: SummativeResult) => {
    setCheerTrigger((c) => c + 1);
    setProgress((prev) => ({
      ...prev,
      summative: result,
    }));
  }, []);

  const handleSaveReflection = useCallback((reflection: ReflectionData) => {
    setProgress((prev) => ({
      ...prev,
      reflection,
    }));
  }, []);

  const handleResetProgress = useCallback(() => {
    playSound('click');
    const fresh = clearProgressState();
    setProgress(fresh);
    setSelectedAnatomyPart(null);
    setPrepClearedWeeds(false);
    setPrepTilledBed(false);
    setPrepAddedCompost(false);
    setSelectedSeedlingId(null);
    setPlantedCorrectly(false);
    setCompareFocus('both');
    setSackStepCount(0);
    setCareVisualState('dry');
    setHarvestPruned(false);
    setHarvestDone(false);
  }, [playSound]);

  const sync3DState: Farm3DSyncState = useMemo(
    () => ({
      screen,
      activeMission,
      selectedAnatomyPart,
      prepClearedWeeds,
      prepTilledBed,
      prepAddedCompost,
      selectedSeedlingId,
      plantedCorrectly,
      compareFocus,
      sackStepCount,
      careVisualState,
      harvestPruned,
      harvestDone,
      cheerTrigger,
    }),
    [
      screen,
      activeMission,
      selectedAnatomyPart,
      prepClearedWeeds,
      prepTilledBed,
      prepAddedCompost,
      selectedSeedlingId,
      plantedCorrectly,
      compareFocus,
      sackStepCount,
      careVisualState,
      harvestPruned,
      harvestDone,
      cheerTrigger,
    ],
  );

  const bridge3D: Mission3DBridge = useMemo(
    () => ({
      selectedAnatomyPart,
      setSelectedAnatomyPart,
      prepClearedWeeds,
      setPrepClearedWeeds,
      prepTilledBed,
      setPrepTilledBed,
      prepAddedCompost,
      setPrepAddedCompost,
      selectedSeedlingId,
      setSelectedSeedlingId,
      plantedCorrectly,
      setPlantedCorrectly,
      compareFocus,
      setCompareFocus,
      sackStepCount,
      setSackStepCount,
      careVisualState,
      setCareVisualState,
      harvestPruned,
      setHarvestPruned,
      harvestDone,
      setHarvestDone,
      last3DClick,
    }),
    [
      selectedAnatomyPart,
      prepClearedWeeds,
      prepTilledBed,
      prepAddedCompost,
      selectedSeedlingId,
      plantedCorrectly,
      compareFocus,
      sackStepCount,
      careVisualState,
      harvestPruned,
      harvestDone,
      last3DClick,
    ],
  );

  const completedCount = computeCompletedCount(progress);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-sky-100 select-none">
      {/* Persistent Full-Viewport Three.js 3D Farmstead */}
      <FarmViewport3D
        syncState={sync3DState}
        onInteract={handle3DInteract}
        cameraResetTrigger={cameraResetTrigger}
      />

      {/* Scene Overlays */}
      {screen === 'opening' && (
        <OpeningScene
          hasProgress={completedCount > 0}
          completedMissions={completedCount}
          onStart={() => {
            playSound('click');
            setScreen('hub');
          }}
          onOpenGuide={() => {
            playSound('click');
            setModalTab('guide');
          }}
          onOpenInfo={() => {
            playSound('click');
            setModalTab('info');
          }}
        />
      )}

      {screen === 'hub' && (
        <MissionHub
          progress={progress}
          onSelectMission={handleSelectMission}
          onOpenEvaluation={() => {
            playSound('click');
            setScreen('evaluation');
          }}
          onOpenGuide={() => {
            playSound('click');
            setModalTab('guide');
          }}
          onOpenInfo={() => {
            playSound('click');
            setModalTab('info');
          }}
          onBackToOpening={() => {
            playSound('click');
            setScreen('opening');
          }}
          onToggleSound={() => {
            setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }));
          }}
          onUpdateStudentInfo={(name, studentClass) => {
            setProgress((p) => ({ ...p, studentName: name, studentClass }));
          }}
          onResetProgress={handleResetProgress}
          onResetCamera={() => {
            playSound('click');
            setCameraResetTrigger((c) => c + 1);
          }}
        />
      )}

      {screen === 'mission' && (
        <MissionWorkspace
          missionId={activeMission}
          missionRecord={progress.missions[activeMission]}
          bridge={bridge3D}
          onBackToHub={() => {
            playSound('click');
            setScreen('hub');
          }}
          onSelectMission={handleSelectMission}
          onCompleteMission={handleCompleteMission}
          onOpenEvaluation={() => {
            playSound('click');
            setScreen('evaluation');
          }}
          onResetCamera={() => {
            playSound('click');
            setCameraResetTrigger((c) => c + 1);
          }}
          onSound={playSound}
        />
      )}

      {screen === 'evaluation' && (
        <SummativeEvaluation
          progress={progress}
          onBackToHub={() => {
            playSound('click');
            setScreen('hub');
          }}
          onSaveSummative={handleSaveSummative}
          onSaveReflection={handleSaveReflection}
          onSelectMission={handleSelectMission}
          onSound={playSound}
        />
      )}

      {/* Petunjuk & Informasi/Dokumen MPI Modal */}
      {modalTab && (
        <InfoGuideModal
          initialTab={modalTab}
          onClose={() => {
            playSound('click');
            setModalTab(null);
          }}
        />
      )}
    </div>
  );
}
