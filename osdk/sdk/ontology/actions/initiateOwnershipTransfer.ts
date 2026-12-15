import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateOwnershipTransfer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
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
    initiatedAt: {
      displayName: 'InitiatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceSubject: {
      displayName: 'SourceSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetSubject: {
      displayName: 'TargetSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferId: {
      displayName: 'TransferId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferStatus: {
      displayName: 'TransferStatus';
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
    verificationMethod: {
      displayName: 'VerificationMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Begin a subject-level ownership transfer between two verified parties with identity verification.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceSubject: ActionParam.PrimitiveType<'string'>;

    readonly targetSubject: ActionParam.PrimitiveType<'string'>;

    readonly transferId: ActionParam.PrimitiveType<'string'>;

    readonly transferStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationMethod?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Begin a subject-level ownership transfer between two verified parties with identity verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateOwnershipTransfer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateOwnershipTransfer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Begin a subject-level ownership transfer between two verified parties with identity verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [initiatedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceSubject
 * @param {ActionParam.PrimitiveType<"string">} targetSubject
 * @param {ActionParam.PrimitiveType<"string">} transferId
 * @param {ActionParam.PrimitiveType<"string">} transferStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationMethod]
 */
export interface initiateOwnershipTransfer extends ActionDefinition<initiateOwnershipTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateOwnershipTransfer';
    description: 'Begin a subject-level ownership transfer between two verified parties with identity verification.';
    displayName: 'Initiate Ownership Transfer';
    modifiedEntities: {
      OwnershipTransfer: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateOwnershipTransfer.ParamsDefinition;
    rid: 'ri.action.initiate-ownership-transfer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-ownership-transfer';

    signatures: initiateOwnershipTransfer.Signatures;
  };
  apiName: 'initiateOwnershipTransfer';
  type: 'action';
  unsanitizedApiName: 'initiate-ownership-transfer';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateOwnershipTransfer: initiateOwnershipTransfer = {
  apiName: 'initiateOwnershipTransfer',
  type: 'action',
  unsanitizedApiName: 'initiate-ownership-transfer',
  osdkMetadata: $osdkMetadata,
};
