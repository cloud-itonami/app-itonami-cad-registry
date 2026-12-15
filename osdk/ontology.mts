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
  description: "Common governed interface for cloud-itonami/app-itonami-cad-registry under ADR-2608130100 and ADR-0093.",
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

export const objWorkspace = defineObject({
  apiName: "Workspace",
  displayName: "Workspace",
  pluralDisplayName: "Workspaces",
  description: "Top-level grouping container that holds models and their revision lineage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    ownerDid: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModel = defineObject({
  apiName: "Model",
  displayName: "Model",
  pluralDisplayName: "Models",
  description: "A CAD model entity within a workspace, referencing geometry via CID rather than embedding bytes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    geometryCid: str(),
    format: str(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevision = defineObject({
  apiName: "Revision",
  displayName: "Revision",
  pluralDisplayName: "Revisions",
  description: "A specific revision of a model, forming part of the revision lineage tracked by the registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionLabel: str(),
    parentRevisionId: str(),
    geometryCid: str(),
    committedAt: ts(),
    isHead: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepresentation = defineObject({
  apiName: "Representation",
  displayName: "Representation",
  pluralDisplayName: "Representations",
  description: "A derived visual or analytical representation of a revision, produced by the CAD job pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    representationType: str(),
    sourceRevisionId: str(),
    producedAt: ts(),
    isStale: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewComment = defineObject({
  apiName: "ReviewComment",
  displayName: "Review Comment",
  pluralDisplayName: "Review Comments",
  description: "An anchored comment attached to a specific revision, forming the review thread for design feedback.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    anchorRevisionId: str(),
    anchorPosition: str(),
    commentBody: str(),
    postedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryEntry = defineObject({
  apiName: "RegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "An AT PDS record entry in the registry, tracking coverage and indexing state for models and revisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    collectionName: str(),
    recordCid: str(),
    indexedAt: ts(),
    coverageStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkspaceContainsModels = defineLink({
  apiName: "workspaceContainsModels",
  one: {
    object: objWorkspace,
    metadata: {
      apiName: "models",
      displayName: "models",
      pluralDisplayName: "models",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModel,
    metadata: {
      apiName: "workspace",
      displayName: "workspace",
      pluralDisplayName: "workspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelHasRevisions = defineLink({
  apiName: "modelHasRevisions",
  one: {
    object: objModel,
    metadata: {
      apiName: "revisions",
      displayName: "revisions",
      pluralDisplayName: "revisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRevision,
    metadata: {
      apiName: "model",
      displayName: "model",
      pluralDisplayName: "model",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRevisionHasRepresentations = defineLink({
  apiName: "revisionHasRepresentations",
  one: {
    object: objRevision,
    metadata: {
      apiName: "representations",
      displayName: "representations",
      pluralDisplayName: "representations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepresentation,
    metadata: {
      apiName: "revision",
      displayName: "revision",
      pluralDisplayName: "revision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRevisionHasComments = defineLink({
  apiName: "revisionHasComments",
  one: {
    object: objRevision,
    metadata: {
      apiName: "comments",
      displayName: "comments",
      pluralDisplayName: "comments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewComment,
    metadata: {
      apiName: "revision",
      displayName: "revision",
      pluralDisplayName: "revision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryTracksModel = defineLink({
  apiName: "registryEntryTracksModel",
  one: {
    object: objRegistryEntry,
    metadata: {
      apiName: "trackedModels",
      displayName: "trackedModels",
      pluralDisplayName: "trackedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModel,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewModel = defineCreateObjectAction({
  objectType: objModel,
  apiName: "register-new-model",
  displayName: "Register New Model",
  description: "Registers a new CAD model within a workspace, referencing geometry by CID.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    geometryCid: reqStr(),
    format: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitRevision = defineCreateObjectAction({
  objectType: objRevision,
  apiName: "commit-revision",
  displayName: "Commit Revision",
  description: "Commits a new revision to the lineage, updating the head pointer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionLabel: reqStr(),
    parentRevisionId: reqStr(),
    geometryCid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveReviewComment = defineCreateObjectAction({
  objectType: objReviewComment,
  apiName: "resolve-review-comment",
  displayName: "Resolve Review Comment",
  description: "Marks a review comment thread as resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    anchorRevisionId: reqStr(),
    anchorPosition: reqStr(),
    commentBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIndexRegistryEntry = defineCreateObjectAction({
  objectType: objRegistryEntry,
  apiName: "index-registry-entry",
  displayName: "Index Registry Entry",
  description: "Creates or updates a registry entry for an AT PDS record, tracking coverage status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionName: reqStr(),
    recordCid: reqStr(),
    indexedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveModel = defineCreateObjectAction({
  objectType: objModel,
  apiName: "archive-model",
  displayName: "Archive Model",
  description: "Archives a model, preventing further revisions from being committed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    geometryCid: reqStr(),
    format: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
