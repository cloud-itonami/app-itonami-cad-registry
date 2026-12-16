<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cad-registry — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cad-registry-v1`
- **Display Name**: CAD Registry Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cadRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cadRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Workspace` (PK: `entityId`) — Top-level container grouping models and revisions under a single authoring context.
- `Model` (PK: `entityId`) — A CAD model entity that aggregates revisions and is referenced by CID rather than raw geometry bytes.
- `Revision` (PK: `entityId`) — An immutable point-in-time snapshot of a model with lineage tracking.
- `Representation` (PK: `entityId`) — A derived visual or tessellated representation produced from a revision by the CAD job pipeline.
- `ReviewComment` (PK: `entityId`) — An anchored comment on a model revision used for design review workflows.
- `RegistryEntry` (PK: `entityId`) — An index entry in the AT PDS collection that maps a model to its canonical registry record.
