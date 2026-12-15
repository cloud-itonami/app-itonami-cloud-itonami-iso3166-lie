import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceGovernorDecision } from './ComplianceGovernorDecision.js';
import type { CultureFact } from './CultureFact.js';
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

export namespace StatutoryFact {
  export type PropertyKeys =
    | 'createdAt'
    | 'cultureFactId'
    | 'effectiveFrom'
    | 'egressPermitted'
    | 'executionMode'
    | 'factDescription'
    | 'governanceStatus'
    | 'isCurrent'
    | 'legalBasis'
    | 'statutoryFactId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cultureFacts: $SingleLinkAccessor<CultureFact>;
    readonly governorDecisions: ComplianceGovernorDecision.ObjectSet;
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
     *   display name: 'CultureFactId'
     */
    readonly cultureFactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveFrom'
     */
    readonly effectiveFrom: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactDescription'
     */
    readonly factDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCurrent'
     */
    readonly isCurrent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalBasis'
     */
    readonly legalBasis: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatutoryFactId'
     */
    readonly statutoryFactId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<StatutoryFact, StatutoryFact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryFact.Props = keyof StatutoryFact.Props,
  > = $Osdk.Instance<StatutoryFact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryFact.Props = keyof StatutoryFact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatutoryFact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatutoryFact';
  primaryKeyApiName: 'statutoryFactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatutoryFact.ObjectSet;
    props: StatutoryFact.Props;
    linksType: StatutoryFact.Links;
    strictProps: StatutoryFact.StrictProps;
    requiredProps: 'statutoryFactId';
    apiName: 'StatutoryFact';
    description: 'A canonical statutory fact derived from Liechtenstein law, used as a reference datum by the governor and the market-entry operation graph.';
    displayName: 'Statutory Fact';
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
      cultureFacts: $ObjectMetadata.Link<CultureFact, false>;
      governorDecisions: $ObjectMetadata.Link<ComplianceGovernorDecision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statutoryFactId';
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
       *   display name: 'CultureFactId'
       */
      cultureFactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveFrom'
       */
      effectiveFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactDescription'
       */
      factDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCurrent'
       */
      isCurrent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalBasis'
       */
      legalBasis: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatutoryFactId'
       */
      statutoryFactId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.StatutoryFact';
    status: 'ACTIVE';
    titleProperty: 'statutoryFactId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatutoryFact = {
  type: 'object',
  apiName: 'StatutoryFact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statutoryFactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatutoryFact',
  },
} satisfies StatutoryFact & { internalDoNotUseMetadata: { rid: string } } as StatutoryFact;
