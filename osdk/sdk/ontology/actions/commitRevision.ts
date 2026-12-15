import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    committedAt: {
      displayName: 'CommittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    geometryCid: {
      displayName: 'GeometryCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHead: {
      displayName: 'IsHead';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    parentRevisionId: {
      displayName: 'ParentRevisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionLabel: {
      displayName: 'RevisionLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Commits a new revision to the lineage, updating the head pointer.
   */
  export interface Params {
    readonly committedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geometryCid: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHead?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly parentRevisionId: ActionParam.PrimitiveType<'string'>;

    readonly revisionLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits a new revision to the lineage, updating the head pointer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commits a new revision to the lineage, updating the head pointer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [committedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} geometryCid
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHead]
 * @param {ActionParam.PrimitiveType<"string">} parentRevisionId
 * @param {ActionParam.PrimitiveType<"string">} revisionLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitRevision extends ActionDefinition<commitRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitRevision';
    description: 'Commits a new revision to the lineage, updating the head pointer.';
    displayName: 'Commit Revision';
    modifiedEntities: {
      Revision: {
        created: true;
        modified: false;
      };
    };
    parameters: commitRevision.ParamsDefinition;
    rid: 'ri.action.commit-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-revision';

    signatures: commitRevision.Signatures;
  };
  apiName: 'commitRevision';
  type: 'action';
  unsanitizedApiName: 'commit-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitRevision: commitRevision = {
  apiName: 'commitRevision',
  type: 'action',
  unsanitizedApiName: 'commit-revision',
  osdkMetadata: $osdkMetadata,
};
