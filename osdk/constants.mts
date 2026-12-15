export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-lie" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.liemarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Lie" as const;
export const ONTOLOGY_DISPLAY_NAME = "Liechtenstein Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Liechtenstein's public-sector market-entry and procurement compliance actor, modelling the LLM advisor, compliance governor, registry, audit ledger, and statutory facts that toge" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lie-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryProposal": "proposalId",
  "ComplianceGovernorDecision": "decisionId",
  "MarketEntryRegistryRecord": "registryEntryId",
  "StatutoryFact": "statutoryFactId",
  "AuditLedgerEntry": "ledgerEntryId",
  "CultureFact": "cultureFactId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-proposal": {
    "objectType": "MarketEntryProposal",
    "primaryKey": "proposalId"
  },
  "issue-governor-decision": {
    "objectType": "ComplianceGovernorDecision",
    "primaryKey": "decisionId"
  },
  "commit-registry-record": {
    "objectType": "MarketEntryRegistryRecord",
    "primaryKey": "registryEntryId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "register-statutory-fact": {
    "objectType": "StatutoryFact",
    "primaryKey": "statutoryFactId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
