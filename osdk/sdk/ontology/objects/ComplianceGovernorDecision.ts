import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryProposal } from './MarketEntryProposal.js';
import type { MarketEntryRegistryRecord } from './MarketEntryRegistryRecord.js';
import type { StatutoryFact } from './StatutoryFact.js';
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

export namespace ComplianceGovernorDecision {
  export type PropertyKeys =
    | 'createdAt'
    | 'decidedAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'humanApprovalRequired'
    | 'outcome'
    | 'proposalId'
    | 'rationale'
    | 'statutoryFactId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly proposals: $SingleLinkAccessor<MarketEntryProposal>;
    readonly registryRecords: MarketEntryRegistryRecord.ObjectSet;
    readonly statutoryFacts: $SingleLinkAccessor<StatutoryFact>;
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
     *   display name: 'DecidedAt'
     */
    readonly decidedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HumanApprovalRequired'
     */
    readonly humanApprovalRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Outcome'
     */
    readonly outcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Rationale'
     */
    readonly rationale: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatutoryFactId'
     */
    readonly statutoryFactId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComplianceGovernorDecision, ComplianceGovernorDecision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceGovernorDecision.Props = keyof ComplianceGovernorDecision.Props,
  > = $Osdk.Instance<ComplianceGovernorDecision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceGovernorDecision.Props = keyof ComplianceGovernorDecision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceGovernorDecision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceGovernorDecision';
  primaryKeyApiName: 'decisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceGovernorDecision.ObjectSet;
    props: ComplianceGovernorDecision.Props;
    linksType: ComplianceGovernorDecision.Links;
    strictProps: ComplianceGovernorDecision.StrictProps;
    requiredProps: 'decisionId';
    apiName: 'ComplianceGovernorDecision';
    description: 'An independent decision record produced by the Market-Entry Compliance Governor, censoring or approving each MarketEntry-LLM proposal before it commits to the SSoT.';
    displayName: 'Compliance Governor Decision';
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
      proposals: $ObjectMetadata.Link<MarketEntryProposal, false>;
      registryRecords: $ObjectMetadata.Link<MarketEntryRegistryRecord, true>;
      statutoryFacts: $ObjectMetadata.Link<StatutoryFact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'decisionId';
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
       *   display name: 'DecidedAt'
       */
      decidedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HumanApprovalRequired'
       */
      humanApprovalRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Outcome'
       */
      outcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rationale'
       */
      rationale: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatutoryFactId'
       */
      statutoryFactId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ComplianceGovernorDecision';
    status: 'ACTIVE';
    titleProperty: 'decisionId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceGovernorDecision = {
  type: 'object',
  apiName: 'ComplianceGovernorDecision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'decisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceGovernorDecision',
  },
} satisfies ComplianceGovernorDecision & { internalDoNotUseMetadata: { rid: string } } as ComplianceGovernorDecision;
