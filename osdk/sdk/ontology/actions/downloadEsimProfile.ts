import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace downloadEsimProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activationCode: {
      displayName: 'ActivationCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    downloadUrl: {
      displayName: 'DownloadUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    eid: {
      displayName: 'Eid';
      multiplicity: false;
      nullable: true;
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
    iccid: {
      displayName: 'Iccid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lifecycleState: {
      displayName: 'LifecycleState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileId: {
      displayName: 'ProfileId';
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
   * Initiate a profile download operation by validating ICCID check digit and SM-DP+ URL reachability.
   */
  export interface Params {
    readonly activationCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly downloadUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eid?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iccid: ActionParam.PrimitiveType<'string'>;

    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a profile download operation by validating ICCID check digit and SM-DP+ URL reachability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: downloadEsimProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<downloadEsimProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a profile download operation by validating ICCID check digit and SM-DP+ URL reachability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [activationCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [downloadUrl]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [eid]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iccid
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface downloadEsimProfile extends ActionDefinition<downloadEsimProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'downloadEsimProfile';
    description: 'Initiate a profile download operation by validating ICCID check digit and SM-DP+ URL reachability.';
    displayName: 'Download eSIM Profile';
    modifiedEntities: {
      EsimProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: downloadEsimProfile.ParamsDefinition;
    rid: 'ri.action.download-esim-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'download-esim-profile';

    signatures: downloadEsimProfile.Signatures;
  };
  apiName: 'downloadEsimProfile';
  type: 'action';
  unsanitizedApiName: 'download-esim-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const downloadEsimProfile: downloadEsimProfile = {
  apiName: 'downloadEsimProfile',
  type: 'action',
  unsanitizedApiName: 'download-esim-profile',
  osdkMetadata: $osdkMetadata,
};
