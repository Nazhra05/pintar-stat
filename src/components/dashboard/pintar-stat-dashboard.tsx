"use client";

import { useReducer, useState } from "react";
import { AppShell, type DashboardTab } from "@/components/dashboard/app-shell";
import { CredentialsView } from "@/components/dashboard/credentials-view";
import { LearningJourney } from "@/components/dashboard/learning-journey";
import { OpdLeaderboardView } from "@/components/dashboard/opd-leaderboard-view";
import { UtilitiesView } from "@/components/dashboard/utilities-view";
import {
  CHECKLIST_ITEMS,
  DEMO_PROFILE,
  LEARNING_UNITS,
  type ChecklistItemState,
  type LearningNode,
  type LearningUnit,
} from "@/domain/dashboard/dashboard-view-model";

interface LearningProgressState {
  units: LearningUnit[];
  activeDaysThisWeek: number;
  totalPoints: number;
}

type LearningProgressAction = {
  type: "COMPLETE_NODE";
  unitId: string;
  nodeId: string;
};

function createInitialProgressState(): LearningProgressState {
  return {
    units: LEARNING_UNITS.map((unit) => ({
      ...unit,
      nodes: unit.nodes.map((node) => ({ ...node })),
    })),
    activeDaysThisWeek: DEMO_PROFILE.activeDaysThisWeek,
    totalPoints: DEMO_PROFILE.totalPoints,
  };
}

function learningProgressReducer(
  state: LearningProgressState,
  action: LearningProgressAction,
): LearningProgressState {
  if (action.type !== "COMPLETE_NODE") {
    return state;
  }

  const targetUnit = state.units.find((unit) => unit.id === action.unitId);
  const targetNode = targetUnit?.nodes.find(
    (node) => node.id === action.nodeId,
  );
  if (!targetUnit || !targetNode || targetNode.status === "completed") {
    return state;
  }

  const nextUnits = state.units.map((unit) => {
    if (unit.id !== action.unitId) {
      return unit;
    }

    const hasOtherCurrent = unit.nodes.some(
      (other) => other.id !== action.nodeId && other.status === "current",
    );
    let promotedNext = false;

    const updatedNodes: LearningNode[] = unit.nodes.map((node) => {
      if (node.id === action.nodeId) {
        return {
          ...node,
          status: "completed",
          bestScore: node.bestScore ?? 100,
        };
      }
      if (!promotedNext && !hasOtherCurrent && node.status === "upcoming") {
        promotedNext = true;
        return {
          ...node,
          status: "current",
        };
      }
      return node;
    });

    return {
      ...unit,
      nodes: updatedNodes,
    };
  });

  return {
    units: nextUnits,
    totalPoints: state.totalPoints + 25,
    activeDaysThisWeek: Math.min(7, state.activeDaysThisWeek + 1),
  };
}

function createInitialChecklist(): ChecklistItemState[] {
  return CHECKLIST_ITEMS.map((item) => ({
    id: item.id,
    checked: item.defaultChecked,
  }));
}

export function PintarStatDashboard() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("belajar");
  const [progressState, dispatchProgress] = useReducer(
    learningProgressReducer,
    undefined,
    createInitialProgressState,
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    LEARNING_UNITS[0].id,
  );
  const [checklistItems, setChecklistItems] = useState<ChecklistItemState[]>(
    createInitialChecklist,
  );

  const unit1 = progressState.units.find((unit) => unit.unitNumber === 1);
  const completedUnit1Count = unit1
    ? unit1.nodes.filter((node) => node.status === "completed").length
    : 0;

  const completedCoreCount = progressState.units
    .filter((unit) => unit.unitNumber >= 2)
    .flatMap((unit) => unit.nodes)
    .filter((node) => node.status === "completed").length;

  function handleCompleteNode(unitId: string, nodeId: string) {
    dispatchProgress({ type: "COMPLETE_NODE", unitId, nodeId });
  }

  function handleToggleChecklist(id: string) {
    setChecklistItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  }

  function handleGoToLearn() {
    setActiveTab("belajar");
  }

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      userProfile={{
        ...DEMO_PROFILE,
        activeDaysThisWeek: progressState.activeDaysThisWeek,
        totalPoints: progressState.totalPoints,
      }}
    >
      {activeTab === "belajar" && (
        <LearningJourney
          units={progressState.units}
          selectedUnitId={selectedUnitId}
          onSelectUnit={setSelectedUnitId}
          activeDaysThisWeek={progressState.activeDaysThisWeek}
          weeklyTargetDays={DEMO_PROFILE.weeklyTargetDays}
          totalPoints={progressState.totalPoints}
          userOpdShortName={DEMO_PROFILE.opdShortName}
          onCompleteNode={handleCompleteNode}
          onOpenLeaderboard={() => setActiveTab("peringkat")}
        />
      )}

      {activeTab === "peringkat" && (
        <OpdLeaderboardView
          userOpdShortName={DEMO_PROFILE.opdShortName}
          onGoToLearn={handleGoToLearn}
        />
      )}

      {activeTab === "pencapaian" && (
        <CredentialsView
          completedUnit1Count={completedUnit1Count}
          completedCoreCount={completedCoreCount}
          onGoToLearn={handleGoToLearn}
        />
      )}

      {activeTab === "utilitas" && (
        <UtilitiesView
          checklistItems={checklistItems}
          onToggleChecklist={handleToggleChecklist}
          completedUnit1Count={completedUnit1Count}
          completedCoreCount={completedCoreCount}
          onGoToLearn={handleGoToLearn}
        />
      )}
    </AppShell>
  );
}
