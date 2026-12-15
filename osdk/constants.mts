export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cad-registry" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cad-registry-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cadregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCadRegistry" as const;
export const ONTOLOGY_DISPLAY_NAME = "CAD Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the browser-CAD registry and appview layer, governing workspace, model, revision, representation, and review-comment lifecycles with CID-referenced geometry." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cad-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Workspace": "entityId",
  "Model": "entityId",
  "Revision": "entityId",
  "Representation": "entityId",
  "ReviewComment": "entityId",
  "RegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-model": {
    "objectType": "Model",
    "primaryKey": "entityId"
  },
  "commit-revision": {
    "objectType": "Revision",
    "primaryKey": "entityId"
  },
  "resolve-review-comment": {
    "objectType": "ReviewComment",
    "primaryKey": "entityId"
  },
  "index-registry-entry": {
    "objectType": "RegistryEntry",
    "primaryKey": "entityId"
  },
  "archive-model": {
    "objectType": "Model",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
