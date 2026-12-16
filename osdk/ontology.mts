import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkspace = defineObject({
  apiName: "Workspace",
  displayName: "Workspace",
  pluralDisplayName: "Workspaces",
  description: "Top-level container grouping models and revisions under a single authoring context.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    ownerDid: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModel = defineObject({
  apiName: "Model",
  displayName: "Model",
  pluralDisplayName: "Models",
  description: "A CAD model entity that aggregates revisions and is referenced by CID rather than raw geometry bytes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    cid: str(),
    format: str(),
    registeredAt: ts(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevision = defineObject({
  apiName: "Revision",
  displayName: "Revision",
  pluralDisplayName: "Revisions",
  description: "An immutable point-in-time snapshot of a model with lineage tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionLabel: str(),
    parentRevisionId: str(),
    committedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepresentation = defineObject({
  apiName: "Representation",
  displayName: "Representation",
  pluralDisplayName: "Representations",
  description: "A derived visual or tessellated representation produced from a revision by the CAD job pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    representationType: str(),
    wasmModuleRef: str(),
    generatedAt: ts(),
    isReady: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewComment = defineObject({
  apiName: "ReviewComment",
  displayName: "Review Comment",
  pluralDisplayName: "Review Comments",
  description: "An anchored comment on a model revision used for design review workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    anchorCid: str(),
    commentBody: str(),
    postedAt: ts(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryEntry = defineObject({
  apiName: "RegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "An index entry in the AT PDS collection that maps a model to its canonical registry record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    collectionUri: str(),
    indexedAt: ts(),
    coverageScore: dbl(),
    isIndexed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkspaceContainsModel = defineLink({
  apiName: "workspaceContainsModel",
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

export const linkModelHasRevision = defineLink({
  apiName: "modelHasRevision",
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

export const linkRevisionProducesRepresentation = defineLink({
  apiName: "revisionProducesRepresentation",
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

export const linkRevisionReceivesComment = defineLink({
  apiName: "revisionReceivesComment",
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

export const linkModelIndexedByEntry = defineLink({
  apiName: "modelIndexedByEntry",
  one: {
    object: objModel,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryEntry,
    metadata: {
      apiName: "model",
      displayName: "model",
      pluralDisplayName: "model",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cadRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "cadRegistryGovernedRecords",
      displayName: "cadRegistryGovernedRecords",
      pluralDisplayName: "cadRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspace,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "cadRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "cadRegistryDomainItems",
      displayName: "cadRegistryDomainItems",
      pluralDisplayName: "cadRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspace,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterNewModel = defineCreateObjectAction({
  objectType: objModel,
  apiName: "register-new-model",
  displayName: "Register New Model",
  description: "Registers a new CAD model in the registry with a CID reference to geometry stored externally.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    cid: reqStr(),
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
  description: "Commits a new immutable revision snapshot for a model, computing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionLabel: reqStr(),
    parentRevisionId: reqStr(),
    committedAt: reqTs(),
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
  description: "Marks a model as archived, preventing further revisions from being committed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    cid: reqStr(),
    format: reqStr(),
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
  description: "Creates or updates an AT PDS registry entry for a model with coverage scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionUri: reqStr(),
    indexedAt: reqTs(),
    coverageScore: reqDbl(),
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
  description: "Marks a review comment as resolved after the anchored issue has been addressed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    anchorCid: reqStr(),
    commentBody: reqStr(),
    postedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
