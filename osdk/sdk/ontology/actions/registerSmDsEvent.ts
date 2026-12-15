import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSmDsEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    eventId: {
      displayName: 'EventId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventStatus: {
      displayName: 'EventStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventUrl: {
      displayName: 'EventUrl';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetEid: {
      displayName: 'TargetEid';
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
   * Register a Discovery Service event targeting a specific eUICC device for deferred profile download.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventId: ActionParam.PrimitiveType<'string'>;

    readonly eventStatus: ActionParam.PrimitiveType<'string'>;

    readonly eventUrl: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetEid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a Discovery Service event targeting a specific eUICC device for deferred profile download.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSmDsEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSmDsEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a Discovery Service event targeting a specific eUICC device for deferred profile download.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eventId
 * @param {ActionParam.PrimitiveType<"string">} eventStatus
 * @param {ActionParam.PrimitiveType<"string">} eventUrl
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} targetEid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSmDsEvent extends ActionDefinition<registerSmDsEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSmDsEvent';
    description: 'Register a Discovery Service event targeting a specific eUICC device for deferred profile download.';
    displayName: 'Register SM-DS Event';
    modifiedEntities: {
      SmDsEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSmDsEvent.ParamsDefinition;
    rid: 'ri.action.register-sm-ds-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-sm-ds-event';

    signatures: registerSmDsEvent.Signatures;
  };
  apiName: 'registerSmDsEvent';
  type: 'action';
  unsanitizedApiName: 'register-sm-ds-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSmDsEvent: registerSmDsEvent = {
  apiName: 'registerSmDsEvent',
  type: 'action',
  unsanitizedApiName: 'register-sm-ds-event',
  osdkMetadata: $osdkMetadata,
};
