import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveReviewComment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorPosition: {
      displayName: 'AnchorPosition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    anchorRevisionId: {
      displayName: 'AnchorRevisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    commentBody: {
      displayName: 'CommentBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    postedAt: {
      displayName: 'PostedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Marks a review comment thread as resolved.
   */
  export interface Params {
    readonly anchorPosition: ActionParam.PrimitiveType<'string'>;

    readonly anchorRevisionId: ActionParam.PrimitiveType<'string'>;

    readonly commentBody: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly postedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a review comment thread as resolved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveReviewComment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveReviewComment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a review comment thread as resolved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} anchorPosition
 * @param {ActionParam.PrimitiveType<"string">} anchorRevisionId
 * @param {ActionParam.PrimitiveType<"string">} commentBody
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [postedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveReviewComment extends ActionDefinition<resolveReviewComment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveReviewComment';
    description: 'Marks a review comment thread as resolved.';
    displayName: 'Resolve Review Comment';
    modifiedEntities: {
      ReviewComment: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveReviewComment.ParamsDefinition;
    rid: 'ri.action.resolve-review-comment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-review-comment';

    signatures: resolveReviewComment.Signatures;
  };
  apiName: 'resolveReviewComment';
  type: 'action';
  unsanitizedApiName: 'resolve-review-comment';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveReviewComment: resolveReviewComment = {
  apiName: 'resolveReviewComment',
  type: 'action',
  unsanitizedApiName: 'resolve-review-comment',
  osdkMetadata: $osdkMetadata,
};
