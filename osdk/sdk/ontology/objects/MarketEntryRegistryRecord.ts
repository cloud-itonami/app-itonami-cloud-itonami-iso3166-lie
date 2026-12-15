import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceGovernorDecision } from './ComplianceGovernorDecision.js';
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

export namespace MarketEntryRegistryRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'customsUnionAgreement'
    | 'decisionId'
    | 'eeaMemberStatus'
    | 'egressPermitted'
    | 'entrantLegalName'
    | 'executionMode'
    | 'governanceStatus'
    | 'registeredAt'
    | 'registryEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governorDecisions: $SingleLinkAccessor<ComplianceGovernorDecision>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustomsUnionAgreement'
     */
    readonly customsUnionAgreement: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EeaMemberStatus'
     */
    readonly eeaMemberStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntrantLegalName'
     */
    readonly entrantLegalName: $PropType['string'] | undefined;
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
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryEntryId'
     */
    readonly registryEntryId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<MarketEntryRegistryRecord, MarketEntryRegistryRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryRegistryRecord.Props = keyof MarketEntryRegistryRecord.Props,
  > = $Osdk.Instance<MarketEntryRegistryRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryRegistryRecord.Props = keyof MarketEntryRegistryRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryRegistryRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryRegistryRecord';
  primaryKeyApiName: 'registryEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryRegistryRecord.ObjectSet;
    props: MarketEntryRegistryRecord.Props;
    linksType: MarketEntryRegistryRecord.Links;
    strictProps: MarketEntryRegistryRecord.StrictProps;
    requiredProps: 'registryEntryId';
    apiName: 'MarketEntryRegistryRecord';
    description: 'An append-only record in the single source of truth (SSoT) registry, representing a committed market-entry outcome for Liechtenstein.';
    displayName: 'Market-Entry Registry Record';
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
      governorDecisions: $ObjectMetadata.Link<ComplianceGovernorDecision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registryEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustomsUnionAgreement'
       */
      customsUnionAgreement: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EeaMemberStatus'
       */
      eeaMemberStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntrantLegalName'
       */
      entrantLegalName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryEntryId'
       */
      registryEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.MarketEntryRegistryRecord';
    status: 'ACTIVE';
    titleProperty: 'registryEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryRegistryRecord = {
  type: 'object',
  apiName: 'MarketEntryRegistryRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registryEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryRegistryRecord',
  },
} satisfies MarketEntryRegistryRecord & { internalDoNotUseMetadata: { rid: string } } as MarketEntryRegistryRecord;
