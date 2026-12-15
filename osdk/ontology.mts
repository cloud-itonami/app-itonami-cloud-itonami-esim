import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-esim under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEsimProfile = defineObject({
  apiName: "EsimProfile",
  displayName: "eSIM Profile",
  pluralDisplayName: "eSIM Profiles",
  description: "A single eSIM profile record representing a downloadable operator profile with lifecycle state tracking.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    iccid: str(),
    operatorName: str(),
    lifecycleState: str(),
    downloadUrl: str(),
    activationCode: str(),
    eid: str(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEuiccDevice = defineObject({
  apiName: "EuiccDevice",
  displayName: "eUICC Device",
  pluralDisplayName: "eUICC Devices",
  description: "An embedded Universal Integrated Circuit Card device capable of receiving and managing eSIM profiles.",
  primaryKeyPropertyApiName: "eid",
  titlePropertyApiName: "eid",
  implementsInterfaces: interfaceMapping,
  properties: {
    eid: str(),
    deviceManufacturer: str(),
    deviceModel: str(),
    registrationStatus: str(),
    supportedProfiles: int(),
    activeProfileCount: int(),
    registeredAt: ts(),
    operationId: str(),
    eventId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisioningOperation = defineObject({
  apiName: "ProvisioningOperation",
  displayName: "Provisioning Operation",
  pluralDisplayName: "Provisioning Operations",
  description: "A single provisioning operation tracked through the StateGraph pipeline from intake to commit or hold.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    currentPhase: str(),
    governorVerdict: str(),
    requiresApproval: bool(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSmDsEvent = defineObject({
  apiName: "SmDsEvent",
  displayName: "SM-DS Event",
  pluralDisplayName: "SM-DS Events",
  description: "A Discovery Service event registered for triggering eSIM profile download on a target device.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    targetEid: str(),
    eventUrl: str(),
    eventStatus: str(),
    registeredAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnershipTransfer = defineObject({
  apiName: "OwnershipTransfer",
  displayName: "Ownership Transfer",
  pluralDisplayName: "Ownership Transfers",
  description: "A subject-level ownership transfer record for moving eSIM profile entitlements between parties.",
  primaryKeyPropertyApiName: "transferId",
  titlePropertyApiName: "transferId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transferId: str(),
    sourceSubject: str(),
    targetSubject: str(),
    transferStatus: str(),
    verificationMethod: str(),
    initiatedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record capturing state transitions and decisions in the provisioning pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    operationId: str(),
    phase: str(),
    actorIdentity: str(),
    decision: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceHasProfile = defineLink({
  apiName: "deviceHasProfile",
  one: {
    object: objEuiccDevice,
    metadata: {
      apiName: "profiles",
      displayName: "profiles",
      pluralDisplayName: "profiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEsimProfile,
    metadata: {
      apiName: "hostDevice",
      displayName: "hostDevice",
      pluralDisplayName: "hostDevice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eid",
});

export const linkOperationTargetsProfile = defineLink({
  apiName: "operationTargetsProfile",
  one: {
    object: objProvisioningOperation,
    metadata: {
      apiName: "targetedOperations",
      displayName: "targetedOperations",
      pluralDisplayName: "targetedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEsimProfile,
    metadata: {
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationTargetsDevice = defineLink({
  apiName: "operationTargetsDevice",
  one: {
    object: objProvisioningOperation,
    metadata: {
      apiName: "targetedOperationsViaOperationTargetsDevice",
      displayName: "targetedOperationsViaOperationTargetsDevice",
      pluralDisplayName: "targetedOperationsViaOperationTargetsDevice",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEuiccDevice,
    metadata: {
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkSmDsEventTargetsDevice = defineLink({
  apiName: "smDsEventTargetsDevice",
  one: {
    object: objSmDsEvent,
    metadata: {
      apiName: "targetedEvents",
      displayName: "targetedEvents",
      pluralDisplayName: "targetedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEuiccDevice,
    metadata: {
      apiName: "sourceEvent",
      displayName: "sourceEvent",
      pluralDisplayName: "sourceEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkOperationHasLedgerEntry = defineLink({
  apiName: "operationHasLedgerEntry",
  one: {
    object: objProvisioningOperation,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const actionRegisterEuiccDevice = defineCreateObjectAction({
  objectType: objEuiccDevice,
  apiName: "register-euicc-device",
  displayName: "Register eUICC Device",
  description: "Register a new eUICC device by validating its EID structure and recording it in the provisioning registry.",
  status: "active",
  parameterConfiguration: {
    eid: reqStr(),
    deviceManufacturer: reqStr(),
    deviceModel: reqStr(),
    registrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDownloadEsimProfile = defineCreateObjectAction({
  objectType: objEsimProfile,
  apiName: "download-esim-profile",
  displayName: "Download eSIM Profile",
  description: "Initiate a profile download operation by validating ICCID check digit and SM-DP+ URL reachability.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    iccid: reqStr(),
    operatorName: reqStr(),
    lifecycleState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionProfileLifecycle = defineCreateObjectAction({
  objectType: objEsimProfile,
  apiName: "transition-profile-lifecycle",
  displayName: "Transition Profile Lifecycle",
  description: "Execute a governed lifecycle transition (enable, disable, delete) after governor approval of reachability.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    iccid: reqStr(),
    operatorName: reqStr(),
    lifecycleState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSmDsEvent = defineCreateObjectAction({
  objectType: objSmDsEvent,
  apiName: "register-sm-ds-event",
  displayName: "Register SM-DS Event",
  description: "Register a Discovery Service event targeting a specific eUICC device for deferred profile download.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    targetEid: reqStr(),
    eventUrl: reqStr(),
    eventStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateOwnershipTransfer = defineCreateObjectAction({
  objectType: objOwnershipTransfer,
  apiName: "initiate-ownership-transfer",
  displayName: "Initiate Ownership Transfer",
  description: "Begin a subject-level ownership transfer between two verified parties with identity verification.",
  status: "active",
  parameterConfiguration: {
    transferId: reqStr(),
    sourceSubject: reqStr(),
    targetSubject: reqStr(),
    transferStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the append-only audit ledger recording a pipeline phase transition.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    operationId: reqStr(),
    phase: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
