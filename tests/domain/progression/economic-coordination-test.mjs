import assert from "node:assert/strict";
import {
  assessEconomicCrossOwnerDependencies,
  assessEconomicResourceCoordination,
  assessSustainableFoodMinimum,
  calculateNativeFarmerFood,
  compareSustainableJobsPlan,
} from "../../../src/domain/progression/economic-coordination.ts";
import { planJobs } from "../../../src/domain/civic/jobs.ts";

const jobInputs = {
  initial: {
    craftOnly: false,
    hunterActsAsUnemployed: false,
    autoCraftsmen: false,
    autoCraftWithoutBuilding: false,
    craftsmenMode: "other",
    foundryWeighting: "other",
    manageServants: true,
    setDefault: true,
    servantModifier: 1,
    servantsMaximum: 0,
    skilledServantsMaximum: 0,
    craftsmenMaximum: 0,
    minimumDefault: 0,
    reserveMiner: false,
    defaultJobToken: 3,
    hunterToken: 1,
    farmerToken: 3,
    lumberjackToken: 4,
    quarryToken: 5,
    crystalMinerToken: 6,
    scavengerToken: 7,
    foragerToken: 2,
    entertainerToken: 19,
    minerToken: 13,
    population: 4,
    craftDebug: false,
    lastCraftWinner: null,
    authority: {
      enabled: false,
      current: 0,
      morale: 0,
      moralePotential: 0,
      moraleMaximum: 0,
      moraleCeiling: null,
      entertainerMorale: 0,
      superstarMorale: 0,
      previousCap: null,
      debug: false,
    },
    crafting: [],
    available: true,
    jobs: [
      {
        token: 0,
        id: "unemployed",
        kind: "other",
        workers: 0,
        servants: 0,
        count: 0,
        maximum: -1,
        managed: true,
        unlocked: true,
        smart: false,
        crafting: false,
        serves: false,
        split: false,
        isDefault: false,
        breakpoints: [0, 0, 0],
        uncappedBreakpoints: [0, 0, 0],
        smartMaximum: null,
        farmerMinimum: null,
        storageBackedMinimum: null,
        demonicLumber: false,
        warlordMiner: false,
      },
      {
        token: 3,
        id: "farmer",
        kind: "farmer",
        workers: 4,
        servants: 0,
        count: 4,
        maximum: -1,
        managed: true,
        unlocked: true,
        smart: true,
        crafting: false,
        serves: false,
        split: false,
        isDefault: true,
        breakpoints: [9007199254740991, 9007199254740991, 9007199254740991],
        uncappedBreakpoints: [
          9007199254740991, 9007199254740991, 9007199254740991,
        ],
        smartMaximum: 2,
        farmerMinimum: 2,
        storageBackedMinimum: null,
        demonicLumber: false,
        warlordMiner: false,
      },
    ],
    splitEntries: [
      { jobToken: 4, weighting: 50, breakpoints: [4, 10, 0] },
      { jobToken: 5, weighting: 50, breakpoints: [4, 10, 0] },
      { jobToken: 6, weighting: 50, breakpoints: [2, 5, 0] },
      { jobToken: 7, weighting: 5, breakpoints: [0, 0, 0] },
      { jobToken: 2, weighting: 50, breakpoints: [4, 10, 0] },
    ],
    defaultPreference: [
      {
        jobToken: 5,
        allocationToken: 5,
        requirement: "managed-with-workers",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 4,
        allocationToken: 4,
        requirement: "managed-with-workers",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 6,
        allocationToken: 6,
        requirement: "managed-with-workers",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 7,
        allocationToken: 7,
        requirement: "managed-with-workers",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 2,
        allocationToken: 2,
        requirement: "managed",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 1,
        allocationToken: 1,
        requirement: "managed",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 3,
        allocationToken: 3,
        requirement: "managed",
        managed: true,
        unlocked: true,
      },
      {
        jobToken: 9,
        allocationToken: 9,
        requirement: "managed",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 7,
        allocationToken: 7,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 6,
        allocationToken: 6,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 5,
        allocationToken: 5,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 4,
        allocationToken: 4,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 2,
        allocationToken: 2,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 1,
        allocationToken: 1,
        requirement: "managed",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 0,
        allocationToken: 0,
        requirement: "unlocked",
        managed: true,
        unlocked: true,
      },
    ],
  },
  unlocked: {
    craftOnly: false,
    hunterActsAsUnemployed: false,
    autoCraftsmen: false,
    autoCraftWithoutBuilding: false,
    craftsmenMode: "other",
    foundryWeighting: "other",
    manageServants: true,
    setDefault: true,
    servantModifier: 1,
    servantsMaximum: 0,
    skilledServantsMaximum: 0,
    craftsmenMaximum: 0,
    minimumDefault: 0,
    reserveMiner: false,
    defaultJobToken: 3,
    hunterToken: 1,
    farmerToken: 3,
    lumberjackToken: 4,
    quarryToken: 5,
    crystalMinerToken: 6,
    scavengerToken: 7,
    foragerToken: 2,
    entertainerToken: 19,
    minerToken: 13,
    population: 4,
    craftDebug: false,
    lastCraftWinner: null,
    authority: {
      enabled: false,
      current: 0,
      morale: 0,
      moralePotential: 0,
      moraleMaximum: 0,
      moraleCeiling: null,
      entertainerMorale: 0,
      superstarMorale: 0,
      previousCap: null,
      debug: false,
    },
    crafting: [],
    available: true,
    jobs: [
      {
        token: 0,
        id: "unemployed",
        kind: "other",
        workers: 0,
        servants: 0,
        count: 0,
        maximum: -1,
        managed: true,
        unlocked: true,
        smart: false,
        crafting: false,
        serves: false,
        split: false,
        isDefault: false,
        breakpoints: [0, 0, 0],
        uncappedBreakpoints: [0, 0, 0],
        smartMaximum: null,
        farmerMinimum: null,
        storageBackedMinimum: null,
        demonicLumber: false,
        warlordMiner: false,
      },
      {
        token: 3,
        id: "farmer",
        kind: "farmer",
        workers: 4,
        servants: 0,
        count: 4,
        maximum: -1,
        managed: true,
        unlocked: true,
        smart: true,
        crafting: false,
        serves: false,
        split: false,
        isDefault: true,
        breakpoints: [9007199254740991, 9007199254740991, 9007199254740991],
        uncappedBreakpoints: [
          9007199254740991, 9007199254740991, 9007199254740991,
        ],
        smartMaximum: 2,
        farmerMinimum: 2,
        storageBackedMinimum: null,
        demonicLumber: false,
        warlordMiner: false,
      },
      {
        token: 5,
        id: "quarry_worker",
        kind: "quarry-worker",
        workers: 0,
        servants: 0,
        count: 0,
        maximum: -1,
        managed: true,
        unlocked: true,
        smart: true,
        crafting: false,
        serves: false,
        split: true,
        isDefault: false,
        breakpoints: [4, 10, 0],
        uncappedBreakpoints: [4, 10, 0],
        smartMaximum: 9007199254740991,
        farmerMinimum: null,
        storageBackedMinimum: null,
        demonicLumber: false,
        warlordMiner: false,
      },
    ],
    splitEntries: [
      { jobToken: 4, weighting: 50, breakpoints: [4, 10, 0] },
      { jobToken: 5, weighting: 50, breakpoints: [4, 10, 0] },
      { jobToken: 6, weighting: 50, breakpoints: [2, 5, 0] },
      { jobToken: 7, weighting: 5, breakpoints: [0, 0, 0] },
      { jobToken: 2, weighting: 50, breakpoints: [4, 10, 0] },
    ],
    defaultPreference: [
      {
        jobToken: 5,
        allocationToken: 5,
        requirement: "managed-with-workers",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 4,
        allocationToken: 4,
        requirement: "managed-with-workers",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 6,
        allocationToken: 6,
        requirement: "managed-with-workers",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 7,
        allocationToken: 7,
        requirement: "managed-with-workers",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 2,
        allocationToken: 2,
        requirement: "managed",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 1,
        allocationToken: 1,
        requirement: "managed",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 3,
        allocationToken: 3,
        requirement: "managed",
        managed: true,
        unlocked: true,
      },
      {
        jobToken: 9,
        allocationToken: 9,
        requirement: "managed",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 7,
        allocationToken: 7,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 6,
        allocationToken: 6,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 5,
        allocationToken: 5,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 4,
        allocationToken: 4,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 2,
        allocationToken: 2,
        requirement: "unlocked",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 1,
        allocationToken: 1,
        requirement: "managed",
        managed: false,
        unlocked: false,
      },
      {
        jobToken: 0,
        allocationToken: 0,
        requirement: "unlocked",
        managed: true,
        unlocked: true,
      },
    ],
  },
};
const targetGeneration = {
  rootGeneration: 0,
  progressionGeneration: "0|7:9|4:0|27|human|standard|0|0|anarchy|1|0|0|0",
  controlGeneration: 2,
};
const quarrySnapshotId = "quarry:B:p720:post-gather-purchase-window";

const foodFormula = Object.freeze({
  farmerImpact: 0.82,
  fullFarmBonus: 1.15,
  productionMultiplier: 1.2,
  modifierFingerprint: "standard-human-farm-1-agriculture-2",
  sourceEvidenceIds: Object.freeze([
    "pinned-game:evolve-deadspace.js:105580",
    "pinned-game:evolve-deadspace.js:150654-150678",
    "p37:matched-native-farmer-formula",
  ]),
});

function foodObservation(overrides = {}) {
  return Object.freeze({
    snapshotId: "quarry:B:p688",
    period: 688,
    lineageId: "quarry:B",
    validityEpoch: "quarry-B-replay",
    modifierFingerprint: foodFormula.modifierFingerprint,
    population: 4,
    populationCapacity: 4,
    farmCount: 1,
    farmers: 4,
    foodOutput: 5.315999999999999,
    foodConsumption: 4,
    ...overrides,
  });
}

function jobsAssessmentInput(
  plannerInput,
  observation = foodObservation(),
  overrides = {},
) {
  return {
    snapshotId: observation.snapshotId,
    period: observation.period,
    lineageId: observation.lineageId,
    validityEpoch: observation.validityEpoch,
    ownerWorkCycles: {
      "native:ordinary-jobs": `quarry:B:p${observation.period}:jobs`,
      "native:worker-commitment-registry": `${observation.snapshotId}:worker-commitments`,
      "automation:worker-commitment-registry": `${observation.snapshotId}:worker-commitments`,
    },
    plannerInput,
    plannerEvidence: {
      snapshotId: observation.snapshotId,
      period: observation.period,
      lineageId: observation.lineageId,
      validityEpoch: observation.validityEpoch,
      ownerId: "native:ordinary-jobs",
      workCycleId: `quarry:B:p${observation.period}:jobs`,
      workCycleProvenance: "normalized-from-captured-period",
      evidenceId: "quarry-captured-jobs-input",
      input: plannerInput,
    },
    foodObservation: observation,
    foodFormula,
    availabilityProvenance: "hypothetical",
    productionJobId: "quarry_worker",
    workerCommitments: {
      evidenceStatus: "complete",
      snapshotId: observation.snapshotId,
      period: observation.period,
      validityEpoch: observation.validityEpoch,
      lineageId: observation.lineageId,
      ownerId: "native:worker-commitment-registry",
      workCycleId: `${observation.snapshotId}:worker-commitments`,
      workCycleProvenance: "native-captured",
      evidenceId: "quarry-single-native-jobs-owner-capture",
      minimumByJobId: {},
    },
    ...overrides,
    ...(overrides.workerCommitments === undefined
      ? {}
      : {
          workerCommitments: {
            evidenceStatus: "complete",
            snapshotId: observation.snapshotId,
            period: observation.period,
            validityEpoch: observation.validityEpoch,
            lineageId: observation.lineageId,
            ownerId: "native:worker-commitment-registry",
            workCycleId: `${observation.snapshotId}:worker-commitments`,
            workCycleProvenance: "native-captured",
            evidenceId: "quarry-single-native-jobs-owner-capture",
            minimumByJobId: {},
            ...overrides.workerCommitments,
          },
        }),
  };
}

const gatherCycle = Object.freeze({
  ownerId: "automation:quarry-test-gather",
  workCycleId: "quarry:B:p720",
  workCycleProvenance: "normalized-from-captured-period",
  rootGeneration: targetGeneration.rootGeneration,
  progressionGeneration: targetGeneration.progressionGeneration,
  controlGeneration: targetGeneration.controlGeneration,
  evidenceId: "quarry-quarry-authority-p720",
});
const constructionCycle = Object.freeze({
  ...gatherCycle,
  ownerId: "native:construction",
  evidenceId: "quarry-native-construction-action-p720",
});
const resourceInput = Object.freeze({
  goal: {
    targetId: "city-rock_quarry",
    price: Object.freeze({ Lumber: 50, Stone: 10 }),
    priceComplete: true,
    provenance: Object.freeze({
      source: "economic-goal-graph",
      goalId: "economic:positive-stone-without-food-or-population-sacrifice",
      evidenceIds: Object.freeze([
        "economic-goal-dependencies",
        "quarry-production",
      ]),
      playerSelected: false,
      executionAuthority: "none",
    }),
  },
  proposal: {
    owner: gatherCycle,
    snapshotId: quarrySnapshotId,
    targetId: "city-rock_quarry",
    protectedAmounts: Object.freeze({ Lumber: 50, Stone: 10 }),
  },
  currentTarget: {
    owner: constructionCycle,
    snapshotId: quarrySnapshotId,
    targetId: "city-rock_quarry",
    price: Object.freeze({ Lumber: 50, Stone: 10 }),
    priceComplete: true,
  },
  currentEpoch: {
    snapshotId: quarrySnapshotId,
    snapshotProvenance: "normalized-from-captured-period",
    validityEpoch: "quarry-B-p720-current-generations",
    lineageId: "quarry:B",
    period: 720,
    rootGeneration: targetGeneration.rootGeneration,
    progressionGeneration: targetGeneration.progressionGeneration,
    controlGeneration: targetGeneration.controlGeneration,
    ownerWorkCycles: {
      [gatherCycle.ownerId]: gatherCycle.workCycleId,
      [constructionCycle.ownerId]: constructionCycle.workCycleId,
    },
  },
  stocks: {
    Lumber: {
      name: "Lumber",
      currentQuantity: 49,
      capacity: 500,
      snapshotId: quarrySnapshotId,
      evidenceId: "quarry-B-p720-lumber-stock",
    },
    Stone: {
      name: "Stone",
      currentQuantity: 10,
      capacity: 500,
      snapshotId: quarrySnapshotId,
      evidenceId: "quarry-B-p720-stone-stock",
    },
  },
  nativeQueues: {
    complete: true,
    snapshotId: quarrySnapshotId,
    commitments: [],
  },
  competingAutomationClaims: {
    complete: true,
    snapshotId: quarrySnapshotId,
    claims: [],
  },
  nextPurchase: {
    owner: constructionCycle,
    snapshotId: quarrySnapshotId,
    targetId: "city-basic_housing",
    cost: Object.freeze({ Lumber: 22 }),
    independentlyObserved: true,
    evidenceId: "quarry-B-p720-basic-housing-action-and-stock-delta",
  },
});

{
  const result = assessEconomicResourceCoordination(resourceInput);
  assert.equal(result.status, "conflict");
  assert.equal(result.reservationValidity, "current");
  assert.equal(result.nextPurchaseConflict?.resourceId, "Lumber");
  assert.equal(
    result.nextPurchaseConflict?.targetName,
    "Proposed goal reserve: city-rock_quarry",
  );
  assert.equal(result.proposal?.provenance.playerSelected, false);
  assert.equal(result.executionAuthority, "none");
}

{
  const result = assessEconomicResourceCoordination({
    ...resourceInput,
    proposal: undefined,
  });
  assert.equal(result.status, "unreserved");
}

{
  const stale = {
    ...resourceInput,
    currentEpoch: {
      ...resourceInput.currentEpoch,
      rootGeneration: resourceInput.currentEpoch.rootGeneration + 1,
    },
  };
  const result = assessEconomicResourceCoordination(stale);
  assert.equal(result.status, "unavailable");
  assert.equal(result.reservationValidity, "invalid");
  assert.ok(result.invalidationConditions.includes("root-generation-changed"));
}

{
  const stale = {
    ...resourceInput,
    nextPurchase: {
      ...resourceInput.nextPurchase,
      snapshotId: "quarry:B:p712",
    },
  };
  const result = assessEconomicResourceCoordination(stale);
  assert.equal(result.status, "unavailable");
  assert.equal(result.reservationValidity, "invalid");
  assert.ok(result.invalidationConditions.includes("source-snapshot-changed"));
}

{
  const missingOwnerCycle = {
    ...resourceInput,
    currentTarget: {
      ...resourceInput.currentTarget,
      owner: {
        ...resourceInput.currentTarget.owner,
        workCycleProvenance: undefined,
      },
    },
  };
  const result = assessEconomicResourceCoordination(missingOwnerCycle);
  assert.equal(result.status, "unavailable");
  assert.equal(result.reservationValidity, "invalid");
}

{
  const stale = {
    ...resourceInput,
    stocks: {
      ...resourceInput.stocks,
      Lumber: {
        ...resourceInput.stocks.Lumber,
        snapshotId: "quarry:B:p712",
      },
    },
  };
  const result = assessEconomicResourceCoordination(stale);
  assert.equal(result.status, "unavailable");
  assert.equal(result.reservationValidity, "invalid");
}

{
  const result = assessEconomicResourceCoordination({
    ...resourceInput,
    competingAutomationClaims: {
      complete: false,
      snapshotId: quarrySnapshotId,
      claims: [],
    },
  });
  assert.equal(result.status, "unavailable");
}

{
  const queueOwner = {
    ...constructionCycle,
    ownerId: "native:build-queue",
  };
  const automationOwner = {
    ...gatherCycle,
    ownerId: "automation:other-material-goal",
  };
  const result = assessEconomicResourceCoordination({
    ...resourceInput,
    currentEpoch: {
      ...resourceInput.currentEpoch,
      ownerWorkCycles: {
        ...resourceInput.currentEpoch.ownerWorkCycles,
        [queueOwner.ownerId]: queueOwner.workCycleId,
        [automationOwner.ownerId]: automationOwner.workCycleId,
      },
    },
    nativeQueues: {
      complete: true,
      snapshotId: quarrySnapshotId,
      commitments: [
        {
          name: "Existing native queue item",
          cause: "Queue",
          cost: { Lumber: 30 },
          owner: queueOwner,
        },
      ],
    },
    competingAutomationClaims: {
      complete: true,
      snapshotId: quarrySnapshotId,
      claims: [
        {
          name: "Other automation goal",
          cause: "Automation claim",
          cost: { Lumber: 28 },
          owner: automationOwner,
        },
      ],
    },
  });
  assert.equal(result.status, "conflict");
  assert.ok(
    result.nextPurchaseConflict?.targetNames.includes(
      "Existing native queue item",
    ),
  );
  assert.ok(
    result.nextPurchaseConflict?.targetNames.includes("Other automation goal"),
  );
  assert.ok(
    result.nextPurchaseConflict?.targetNames.includes(
      "Proposed goal reserve: city-rock_quarry",
    ),
  );
}

{
  const result = assessEconomicResourceCoordination({
    ...resourceInput,
    goal: {
      ...resourceInput.goal,
      provenance: { ...resourceInput.goal.provenance, evidenceIds: [] },
    },
  });
  assert.equal(result.status, "unavailable");
}

{
  const result = assessEconomicResourceCoordination({
    ...resourceInput,
    goal: {
      ...resourceInput.goal,
      provenance: { ...resourceInput.goal.provenance, playerSelected: true },
    },
  });
  assert.equal(result.status, "unavailable");
}

{
  const result = assessEconomicResourceCoordination({
    ...resourceInput,
    // This arbitrary object is not evidence of a supported native contract.
    supportedContract: {
      status: "independently-demonstrated",
      contractId: "construction-owner-contract-test-fixture",
      acceptedByOwnerId: constructionCycle.ownerId,
      targetId: "city-rock_quarry",
      protectedAmounts: { Lumber: 50, Stone: 10 },
      authority: constructionCycle,
      evidenceId: "explicit-supported-owner-contract-fixture",
      snapshotId: quarrySnapshotId,
      checkedBeforePurchase: true,
    },
  });
  assert.equal(result.status, "conflict");
  assert.equal(result.executionAuthority, "none");
}

{
  const locked = compareSustainableJobsPlan(
    jobsAssessmentInput(jobInputs.initial, foodObservation(), {
      availabilityProvenance: "observed",
    }),
  );
  assert.equal(locked.status, "sustainable");
  assert.equal(locked.productiveJob.availabilityProvenance, "unavailable");
  assert.equal(locked.productiveJob.currentWorkers, null);
  assert.equal(locked.food.minimumFarmers, 3);
  assert.equal(
    locked.ordinaryProposal?.assignments.find(
      (assignment) => assignment.jobToken === jobInputs.initial.farmerToken,
    )?.workers,
    4,
  );
}

{
  const input = jobsAssessmentInput(jobInputs.unlocked);
  const result = compareSustainableJobsPlan(input);
  const assignments = new Map(
    result.ordinaryProposal?.assignments.map((assignment) => [
      assignment.jobToken,
      assignment.workers,
    ]),
  );
  assert.equal(result.status, "conflict");
  assert.equal(result.food.minimumFarmers, 3);
  assert.equal(assignments.get(jobInputs.unlocked.farmerToken), 2);
  assert.equal(assignments.get(jobInputs.unlocked.quarryToken), 2);
  assert.ok(Math.abs((result.ordinaryFood?.foodOutput ?? 0) - 3.348) < 1e-9);
  assert.ok(Math.abs((result.ordinaryFood?.netFood ?? 0) + 0.652) < 1e-9);
  assert.equal(result.constrainedAlternative?.status, "feasible");
  assert.equal(
    result.constrainedAlternative?.availabilityProvenance,
    "hypothetical",
  );
  assert.deepEqual(
    result.constrainedAlternative?.changedAssignments.map((assignment) => [
      assignment.jobToken,
      assignment.workers,
    ]),
    [
      [jobInputs.unlocked.farmerToken, 3],
      [jobInputs.unlocked.quarryToken, 1],
    ],
  );
  assert.equal(result.constrainedAlternative?.exceedsFarmerSmartMaximum, true);
  assert.equal(result.constrainedAlternative?.workerCommitmentsPreserved, true);
  assert.equal(
    result.constrainedAlternative?.decision?.assignments.reduce(
      (total, assignment) => total + assignment.workers + assignment.servants,
      0,
    ),
    4,
  );
  assert.equal(result.executionAuthority, "none");

  const conditionalCommitments = compareSustainableJobsPlan(
    jobsAssessmentInput(jobInputs.unlocked, foodObservation(), {
      workerCommitments: {
        evidenceStatus: "assumed-empty",
        snapshotId: "quarry:B:p688",
        period: 688,
        validityEpoch: "quarry-B-replay",
        lineageId: "quarry:B",
        ownerId: "automation:worker-commitment-registry",
        workCycleId: "quarry:B:p688:worker-commitments",
        workCycleProvenance: "normalized-from-captured-period",
        evidenceId: "separate-worker-commitment-registry-not-captured",
        minimumByJobId: {},
      },
    }),
  );
  assert.equal(
    conditionalCommitments.constrainedAlternative?.status,
    "conditional",
  );
  assert.equal(
    conditionalCommitments.constrainedAlternative?.workerCommitmentsPreserved,
    false,
  );
  assert.equal(
    conditionalCommitments.constrainedAlternative
      ?.workerCommitmentsEvidenceStatus,
    "assumed-empty",
  );
}

{
  const fiveResidentObservation = foodObservation({
    snapshotId: "quarry:B:p10000",
    period: 10000,
    population: 5,
    populationCapacity: 5,
    farmers: 5,
    foodOutput: 6.3,
    foodConsumption: 5,
  });
  const result = assessSustainableFoodMinimum(
    fiveResidentObservation,
    foodFormula,
    2,
  );
  assert.equal(result.status, "feasible");
  assert.equal(result.minimumFarmers, 4);
  assert.ok(
    Math.abs(calculateNativeFarmerFood(foodFormula, 1, 3) - 4.332) < 1e-9,
  );
  assert.ok(
    Math.abs(calculateNativeFarmerFood(foodFormula, 1, 4) - 5.316) < 1e-9,
  );

  const fiveResidentJobsInput = structuredClone(jobInputs.unlocked);
  fiveResidentJobsInput.population = 5;
  const farmer = fiveResidentJobsInput.jobs.find(
    (job) => job.kind === "farmer",
  );
  farmer.workers = 5;
  farmer.count = 5;
  const jobsResult = compareSustainableJobsPlan(
    jobsAssessmentInput(fiveResidentJobsInput, fiveResidentObservation),
  );
  const ordinary = new Map(
    jobsResult.ordinaryProposal?.assignments.map((assignment) => [
      assignment.jobToken,
      assignment.workers,
    ]),
  );
  const alternative = new Map(
    jobsResult.constrainedAlternative?.decision?.assignments.map(
      (assignment) => [assignment.jobToken, assignment.workers],
    ),
  );
  assert.equal(jobsResult.food.minimumFarmers, 4);
  assert.equal(jobsResult.status, "conflict");
  assert.equal(ordinary.get(fiveResidentJobsInput.farmerToken), 2);
  assert.equal(ordinary.get(fiveResidentJobsInput.quarryToken), 3);
  assert.equal(alternative.get(fiveResidentJobsInput.farmerToken), 4);
  assert.equal(alternative.get(fiveResidentJobsInput.quarryToken), 1);
}

{
  const changedConsumption = assessSustainableFoodMinimum(
    foodObservation({ foodConsumption: 4.5 }),
    foodFormula,
    2,
  );
  assert.equal(changedConsumption.minimumFarmers, 4);
  const changedFormula = {
    ...foodFormula,
    productionMultiplier: 1,
    modifierFingerprint: "standard-human-farm-1-agriculture-2-modified",
  };
  const changedModifiers = assessSustainableFoodMinimum(
    foodObservation({
      foodOutput: calculateNativeFarmerFood(changedFormula, 1, 4),
      modifierFingerprint: changedFormula.modifierFingerprint,
    }),
    changedFormula,
    2,
  );
  assert.equal(changedModifiers.minimumFarmers, 4);
  const missingProduction = assessSustainableFoodMinimum(
    foodObservation({ foodOutput: Number.NaN }),
    foodFormula,
    2,
  );
  const missingProductionField = assessSustainableFoodMinimum(
    foodObservation({ foodOutput: undefined }),
    foodFormula,
    2,
  );
  const missingValidityEpoch = assessSustainableFoodMinimum(
    foodObservation({ validityEpoch: undefined }),
    foodFormula,
    2,
  );
  assert.equal(missingProduction.status, "unavailable");
  assert.equal(missingProductionField.status, "unavailable");
  assert.equal(missingValidityEpoch.status, "unavailable");
  assert.equal(
    assessSustainableFoodMinimum(
      foodObservation(),
      { ...foodFormula, sourceEvidenceIds: [""] },
      2,
    ).status,
    "unavailable",
  );
}

{
  const staleFood = compareSustainableJobsPlan(
    jobsAssessmentInput(
      jobInputs.unlocked,
      foodObservation({ snapshotId: "stale-food-sample" }),
      { snapshotId: "quarry:B:p688" },
    ),
  );
  const missingControls = compareSustainableJobsPlan(
    jobsAssessmentInput(jobInputs.unlocked, foodObservation(), {
      availabilityProvenance: "unavailable",
    }),
  );
  const incompleteCommitments = compareSustainableJobsPlan(
    jobsAssessmentInput(jobInputs.unlocked, foodObservation(), {
      workerCommitments: {
        evidenceStatus: "unavailable",
        evidenceId: "",
        minimumByJobId: {},
      },
    }),
  );
  const completeCommitmentInput = jobsAssessmentInput(jobInputs.unlocked);
  const staleCommitments = compareSustainableJobsPlan({
    ...completeCommitmentInput,
    workerCommitments: {
      ...completeCommitmentInput.workerCommitments,
      validityEpoch: "stale-worker-commitments",
    },
  });
  const staleCommitmentCycle = compareSustainableJobsPlan({
    ...completeCommitmentInput,
    workerCommitments: {
      ...completeCommitmentInput.workerCommitments,
      workCycleId: "older-worker-commitment-cycle",
    },
  });
  const stalePlannerInput = jobsAssessmentInput(jobInputs.unlocked);
  const plannerEvidenceMismatch = compareSustainableJobsPlan({
    ...stalePlannerInput,
    plannerEvidence: {
      ...stalePlannerInput.plannerEvidence,
      input: jobInputs.initial,
    },
  });
  const populationMismatch = compareSustainableJobsPlan(
    jobsAssessmentInput(jobInputs.unlocked, foodObservation({ population: 5 })),
  );
  assert.equal(staleFood.status, "unavailable");
  assert.equal(missingControls.constrainedAlternative?.status, "unavailable");
  assert.equal(incompleteCommitments.status, "unavailable");
  assert.equal(staleCommitments.status, "unavailable");
  assert.equal(staleCommitmentCycle.status, "unavailable");
  assert.equal(plannerEvidenceMismatch.status, "unavailable");
  assert.equal(populationMismatch.status, "unavailable");
  const farmerMismatchInput = structuredClone(jobInputs.initial);
  const capturedFarmer = farmerMismatchInput.jobs.find(
    (job) => job.kind === "farmer",
  );
  capturedFarmer.workers = 3;
  capturedFarmer.count = 3;
  assert.equal(
    compareSustainableJobsPlan(jobsAssessmentInput(farmerMismatchInput)).status,
    "unavailable",
  );
}

{
  const capacityLimited = structuredClone(jobInputs.unlocked);
  capacityLimited.jobs.find((job) => job.kind === "farmer").maximum = 2;
  const capacityResult = compareSustainableJobsPlan(
    jobsAssessmentInput(capacityLimited),
  );
  assert.equal(capacityResult.status, "conflict");
  assert.equal(capacityResult.constrainedAlternative?.status, "unavailable");

  const alreadySustainableCommitment = compareSustainableJobsPlan(
    jobsAssessmentInput(jobInputs.initial, foodObservation(), {
      availabilityProvenance: "observed",
      workerCommitments: {
        evidenceStatus: "complete",
        evidenceId: "farmer-floor-exceeds-current-assignment",
        minimumByJobId: { farmer: 5 },
      },
    }),
  );
  assert.equal(alreadySustainableCommitment.status, "unavailable");

  const commitmentBlocked = compareSustainableJobsPlan(
    jobsAssessmentInput(jobInputs.unlocked, foodObservation(), {
      workerCommitments: {
        evidenceStatus: "complete",
        evidenceId: "native-quarry-worker-commitment",
        minimumByJobId: { quarry_worker: 2 },
      },
    }),
  );
  assert.equal(commitmentBlocked.constrainedAlternative?.status, "unavailable");

  const defaultFloorInput = structuredClone(jobInputs.unlocked);
  const quarry = defaultFloorInput.jobs.find(
    (job) => job.id === "quarry_worker",
  );
  defaultFloorInput.defaultJobToken = quarry.token;
  defaultFloorInput.minimumDefault = 2;
  const defaultFloor = compareSustainableJobsPlan(
    jobsAssessmentInput(defaultFloorInput),
  );
  assert.equal(defaultFloor.status, "conflict");
  assert.equal(defaultFloor.constrainedAlternative?.status, "unavailable");
}

{
  const lockedServantInput = structuredClone(jobInputs.unlocked);
  lockedServantInput.population = 5;
  lockedServantInput.servantsMaximum = 1;
  lockedServantInput.servantModifier = 2;
  const farmer = lockedServantInput.jobs.find((job) => job.kind === "farmer");
  farmer.workers = 5;
  farmer.count = 5;
  const quarry = lockedServantInput.jobs.find(
    (job) => job.id === "quarry_worker",
  );
  quarry.serves = true;
  quarry.unlocked = false;
  quarry.maximum = 3;
  const ordinary = planJobs(lockedServantInput);
  assert.ok(
    (ordinary?.assignments.find(
      (assignment) => assignment.jobToken === quarry.token,
    )?.servants ?? 0) > 0,
  );
  const result = compareSustainableJobsPlan(
    jobsAssessmentInput(
      lockedServantInput,
      foodObservation({
        snapshotId: "quarry:B:p10000",
        period: 10000,
        population: 5,
        populationCapacity: 5,
        farmers: 5,
        foodOutput: 6.3,
        foodConsumption: 5,
      }),
    ),
  );
  assert.equal(result.status, "unavailable");
}

{
  const hypotheticalJobs = compareSustainableJobsPlan(
    jobsAssessmentInput(jobInputs.unlocked),
  );
  const dependencyInput = {
    lineageId: "quarry:B",
    materialAcquisition: {
      status: "observed",
      evidenceId: "quarry-test-only-quarry-lumber-gather-18",
      snapshotId: quarrySnapshotId,
      validityEpoch: resourceInput.currentEpoch.validityEpoch,
      testOnly: true,
      targetId: "city-rock_quarry",
      lineageId: "quarry:B",
      period: 720,
    },
    resourceCoordination: resourceInput,
    constructionOffer: {
      offerObserved: true,
      completePriceObserved: true,
      purchaseAuthorityObserved: false,
      evidenceId: "quarry-B-native-quarry-current-target-p720",
      snapshotId: quarrySnapshotId,
      validityEpoch: resourceInput.currentEpoch.validityEpoch,
      lineageId: "quarry:B",
      period: 720,
      targetId: "city-rock_quarry",
    },
    housingPopulation: {
      snapshotId: "quarry:B:p688",
      lineageId: "quarry:B",
      period: 688,
      validityEpoch: "quarry-B-replay",
      evidenceId: "quarry-B-native-state-p688",
      population: 4,
      capacity: 4,
      retainAllResidents: true,
    },
    jobs: hypotheticalJobs,
    stoneProduction: {
      snapshotId: "quarry:B:p10000",
      lineageId: "quarry:B",
      period: 10000,
      validityEpoch: "quarry-B-replay",
      provenance: "native-observation",
      evidenceId: "native-state-B-p10000",
      amountPerTick: 0,
    },
    goalGraph: {
      snapshotId: "quarry:B:p10000",
      lineageId: "quarry:B",
      period: 10000,
      validityEpoch: "quarry-B-replay",
      objectiveStatus: "unavailable",
      positiveStoneStatus: "unsatisfied",
      evidenceId: "quarry-production-B-p10000-economic-goal-graph",
    },
  };
  const dependencies = assessEconomicCrossOwnerDependencies(dependencyInput);
  assert.equal(
    dependencies.requirements.authorizedMaterialAcquisition.status,
    "provisional",
  );
  assert.equal(
    dependencies.requirements.compatibleResourceCommitment.status,
    "blocked",
  );
  assert.equal(
    dependencies.requirements.currentQuarryOfferAndPurchaseAuthority.status,
    "provisional",
  );
  assert.equal(
    dependencies.requirements.sufficientHousingAndPopulation.status,
    "observed",
  );
  assert.equal(
    dependencies.requirements.sustainableJobsAssignment.status,
    "provisional",
  );
  assert.equal(
    dependencies.requirements.positiveStoneProductionObserved.status,
    "blocked",
  );
  assert.equal(dependencies.objectiveStatus, "unavailable");
  assert.equal(
    dependencies.firstMissingCapability,
    "Construction coordination",
  );
  assert.equal(dependencies.executionAuthority, "none");
  assert.equal(
    assessEconomicResourceCoordination(resourceInput).snapshotProvenance,
    "normalized-from-captured-period",
  );
  const lockedDependency = assessEconomicCrossOwnerDependencies({
    ...dependencyInput,
    jobs: compareSustainableJobsPlan(
      jobsAssessmentInput(jobInputs.initial, foodObservation(), {
        availabilityProvenance: "observed",
      }),
    ),
  });
  assert.equal(
    lockedDependency.requirements.sustainableJobsAssignment.status,
    "unavailable",
  );
  const hypotheticalStone = assessEconomicCrossOwnerDependencies({
    ...dependencyInput,
    stoneProduction: {
      ...dependencyInput.stoneProduction,
      amountPerTick: 0.25,
      provenance: "hypothetical",
    },
    goalGraph: {
      ...dependencyInput.goalGraph,
      objectiveStatus: "unsatisfied",
      positiveStoneStatus: "unsatisfied",
    },
  });
  assert.equal(
    hypotheticalStone.requirements.positiveStoneProductionObserved.status,
    "provisional",
  );
  assert.equal(hypotheticalStone.objectiveStatus, "unsatisfied");

  const emptyProvenance = assessEconomicResourceCoordination({
    ...resourceInput,
    goal: {
      ...resourceInput.goal,
      provenance: {
        ...resourceInput.goal.provenance,
        evidenceIds: [""],
      },
    },
  });
  assert.equal(emptyProvenance.status, "unavailable");

  const mismatchedLineage = assessEconomicCrossOwnerDependencies({
    ...dependencyInput,
    stoneProduction: {
      ...dependencyInput.stoneProduction,
      lineageId: "other-run",
      amountPerTick: 0.25,
    },
  });
  assert.equal(
    mismatchedLineage.requirements.positiveStoneProductionObserved.status,
    "unavailable",
  );
  const mismatchedAcquisition = assessEconomicCrossOwnerDependencies({
    ...dependencyInput,
    materialAcquisition: {
      ...dependencyInput.materialAcquisition,
      snapshotId: "another-snapshot",
    },
  });
  assert.equal(
    mismatchedAcquisition.requirements.authorizedMaterialAcquisition.status,
    "unavailable",
  );
  const mismatchedOfferTarget = assessEconomicCrossOwnerDependencies({
    ...dependencyInput,
    constructionOffer: {
      ...dependencyInput.constructionOffer,
      targetId: "city-basic_housing",
    },
  });
  assert.equal(
    mismatchedOfferTarget.requirements.currentQuarryOfferAndPurchaseAuthority
      .status,
    "unavailable",
  );
  const staleHousingJoin = assessEconomicCrossOwnerDependencies({
    ...dependencyInput,
    housingPopulation: {
      ...dependencyInput.housingPopulation,
      snapshotId: "stale-housing-snapshot",
    },
  });
  assert.equal(
    staleHousingJoin.requirements.sufficientHousingAndPopulation.status,
    "unavailable",
  );
  const staleGoalGraphJoin = assessEconomicCrossOwnerDependencies({
    ...dependencyInput,
    goalGraph: {
      ...dependencyInput.goalGraph,
      validityEpoch: "stale-epoch",
    },
  });
  assert.equal(
    staleGoalGraphJoin.requirements.positiveStoneProductionObserved.status,
    "unavailable",
  );
}

console.log("Economic coordination diagnostic tests passed");
