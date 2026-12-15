export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-esim" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-esim-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.esimprovisioning" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiEsim" as const;
export const ONTOLOGY_DISPLAY_NAME = "eSIM Remote Provisioning Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for eUICC registration, profile download/install, profile lifecycle management, SM-DS event registration, and subject-level ownership transfer across the eSIM provisioning actor pipe" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/esim-provisioning-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EsimProfile": "profileId",
  "EuiccDevice": "eid",
  "ProvisioningOperation": "operationId",
  "SmDsEvent": "eventId",
  "OwnershipTransfer": "transferId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-euicc-device": {
    "objectType": "EuiccDevice",
    "primaryKey": "eid"
  },
  "download-esim-profile": {
    "objectType": "EsimProfile",
    "primaryKey": "profileId"
  },
  "transition-profile-lifecycle": {
    "objectType": "EsimProfile",
    "primaryKey": "profileId"
  },
  "register-sm-ds-event": {
    "objectType": "SmDsEvent",
    "primaryKey": "eventId"
  },
  "initiate-ownership-transfer": {
    "objectType": "OwnershipTransfer",
    "primaryKey": "transferId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
