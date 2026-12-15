import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEuiccDevice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeProfileCount: {
      displayName: 'ActiveProfileCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deviceManufacturer: {
      displayName: 'DeviceManufacturer';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceModel: {
      displayName: 'DeviceModel';
      multiplicity: false;
      nullable: false;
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
      nullable: false;
      type: 'string';
    };
    eventId: {
      displayName: 'EventId';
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
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supportedProfiles: {
      displayName: 'SupportedProfiles';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Register a new eUICC device by validating its EID structure and recording it in the provisioning registry.
   */
  export interface Params {
    readonly activeProfileCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceManufacturer: ActionParam.PrimitiveType<'string'>;

    readonly deviceModel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eid: ActionParam.PrimitiveType<'string'>;

    readonly eventId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly supportedProfiles?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new eUICC device by validating its EID structure and recording it in the provisioning registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEuiccDevice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEuiccDevice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new eUICC device by validating its EID structure and recording it in the provisioning registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeProfileCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deviceManufacturer
 * @param {ActionParam.PrimitiveType<"string">} deviceModel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eid
 * @param {ActionParam.PrimitiveType<"string">} [eventId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"integer">} [supportedProfiles]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEuiccDevice extends ActionDefinition<registerEuiccDevice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEuiccDevice';
    description: 'Register a new eUICC device by validating its EID structure and recording it in the provisioning registry.';
    displayName: 'Register eUICC Device';
    modifiedEntities: {
      EuiccDevice: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEuiccDevice.ParamsDefinition;
    rid: 'ri.action.register-euicc-device';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-euicc-device';

    signatures: registerEuiccDevice.Signatures;
  };
  apiName: 'registerEuiccDevice';
  type: 'action';
  unsanitizedApiName: 'register-euicc-device';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEuiccDevice: registerEuiccDevice = {
  apiName: 'registerEuiccDevice',
  type: 'action',
  unsanitizedApiName: 'register-euicc-device',
  osdkMetadata: $osdkMetadata,
};
