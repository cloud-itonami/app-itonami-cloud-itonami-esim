import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EsimProfile } from './EsimProfile.js';
import type { ProvisioningOperation } from './ProvisioningOperation.js';
import type { SmDsEvent } from './SmDsEvent.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EuiccDevice {
  export type PropertyKeys =
    | 'activeProfileCount'
    | 'createdAt'
    | 'deviceManufacturer'
    | 'deviceModel'
    | 'egressPermitted'
    | 'eid'
    | 'eventId'
    | 'executionMode'
    | 'governanceStatus'
    | 'operationId'
    | 'registeredAt'
    | 'registrationStatus'
    | 'supportedProfiles'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly profiles: EsimProfile.ObjectSet;
    readonly sourceEvent: $SingleLinkAccessor<SmDsEvent>;
    readonly sourceOperation: $SingleLinkAccessor<ProvisioningOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveProfileCount'
     */
    readonly activeProfileCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceManufacturer'
     */
    readonly deviceManufacturer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceModel'
     */
    readonly deviceModel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Eid'
     */
    readonly eid: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EventId'
     */
    readonly eventId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationStatus'
     */
    readonly registrationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupportedProfiles'
     */
    readonly supportedProfiles: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EuiccDevice, EuiccDevice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EuiccDevice.Props = keyof EuiccDevice.Props,
  > = $Osdk.Instance<EuiccDevice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EuiccDevice.Props = keyof EuiccDevice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EuiccDevice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EuiccDevice';
  primaryKeyApiName: 'eid';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EuiccDevice.ObjectSet;
    props: EuiccDevice.Props;
    linksType: EuiccDevice.Links;
    strictProps: EuiccDevice.StrictProps;
    requiredProps: 'eid';
    apiName: 'EuiccDevice';
    description: 'An embedded Universal Integrated Circuit Card device capable of receiving and managing eSIM profiles.';
    displayName: 'eUICC Device';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      profiles: $ObjectMetadata.Link<EsimProfile, true>;
      sourceEvent: $ObjectMetadata.Link<SmDsEvent, false>;
      sourceOperation: $ObjectMetadata.Link<ProvisioningOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'eid';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveProfileCount'
       */
      activeProfileCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceManufacturer'
       */
      deviceManufacturer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceModel'
       */
      deviceModel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Eid'
       */
      eid: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventId'
       */
      eventId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationStatus'
       */
      registrationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupportedProfiles'
       */
      supportedProfiles: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EuiccDevice';
    status: 'ACTIVE';
    titleProperty: 'eid';
    type: 'object';
    visibility: undefined;
  };
}

export const EuiccDevice = {
  type: 'object',
  apiName: 'EuiccDevice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'eid',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EuiccDevice',
  },
} satisfies EuiccDevice & { internalDoNotUseMetadata: { rid: string } } as EuiccDevice;
