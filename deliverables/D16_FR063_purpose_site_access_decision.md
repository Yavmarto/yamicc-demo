# D16 — FR-063 purpose and site access decision (Board brief)

**Owner:** Product. **Status:** Proposal for Product + Regulatory review and Board decision; no policy change or data movement is authorized. **Date:** 2026-11-22. **Scope:** MVP B+ Phases 1–2; local synthetic work only.

## Decision requested

Approve a single, deny-by-default purpose and institution gate at each MVP B+ data movement: EHR extraction into the study workspace, electronic trial system (EDC) write-back, and export out of the site node. Enforce the gate in the shared movement service for all three paths. Do not add broad cohort-query enforcement in the initial phases unless a read path can expose data outside these gates (trigger below).

This resolves D15 G02 by expanding D13's extraction/export boundary to include AC-B7 EDC write-back. It preserves Gate 2's limit to local synthetic data, with outreach excluded. It does not select a real institution, create a lawful basis, approve a transfer, or settle local legal requirements.

## Proposed access rule

Allow an operation only when a current, recorded authorization matches **all** of:

- **Purpose:** one named study and protocol version, for the approved research purpose. A fictional example is “Northstar-GBM-01, protocol v1.2, eligibility review and study capture.” A general “research” purpose is insufficient.
- **Institution:** one named participating site and its node/tenant. For the synthetic example, “Example University Hospital — Site NL-01.” This is fictional and is not a selected or contacted site.
- **Actor:** an authenticated named user acting under an approved site role, or an identified service account for an explicitly permitted automated step. Example roles: site coordinator may extract and prepare a draft; delegated investigator may review; a service account may transmit only an approved, reviewed value. Role mapping and delegation require site confirmation.
- **Minimum data:** only protocol-required fields for the current operation and participant, plus provenance needed to review the value. Exclude unrelated chart data, free-text notes, direct identifiers where a coded study key is sufficient, and bulk cohort extracts. Keep the site re-identification key at the site. The exact field list must come from the approved protocol and data mapping.

Apply the same authorization tuple at each boundary, with action-specific scope:

| Path | Permitted minimum in MVP B+ | Gate behavior |
|---|---|---|
| EHR extraction → study workspace | Selected protocol fields for one eligible synthetic participant, coded study key, source reference and timestamps | Check purpose, site, actor/role and extraction scope before retrieval and before storing the result. No broad search or bulk export. |
| Reviewed workspace → EDC write-back | Only fields explicitly reviewed and accepted by an authorized actor; value, source/provenance and reviewer evidence | Check write-back permission and field scope immediately before the EDC call. Idempotency does not replace authorization. A service account cannot approve values. |
| Site node → export | Only the approved, coded study dataset and required provenance for the named recipient and destination; synthetic data for this phase | Check export purpose, site, actor, recipient/destination and field scope before generating or releasing the file. Record checksum and disposition. |

## Failure and audit behavior

- **Missing or unreadable authorization:** deny before data access or transfer; show a plain reason and a safe next step (request site authorization). Do not fall back to a wider role, cached approval, or manual bypass.
- **Expired authorization:** deny; require a renewed record and re-check. Do not finish a queued transfer under the expired decision.
- **Denied or revoked authorization:** deny and stop retries. Preserve the denial/revocation result and route the request to the site's named authority. Do not expose patient data in the error.
- **Partial failure:** do not report success. Record whether anything was committed; prevent duplicate writes on retry; require a fresh authorization check before retry. Reconcile uncertain EDC or export outcomes before retry.
- **Audit evidence:** append-only event with decision (allow/deny), reason code, policy and authorization version, purpose/protocol, institution/node, actor or service identity and role, action, scoped field set or field-set identifier, participant pseudonym (not direct identifier), destination/recipient where relevant, timestamp, correlation/idempotency ID, result/commit state, and export checksum. Keep clinical values and free text out of the audit record. Retention, access and tamper-evidence requirements need Regulatory/site confirmation.

## Wider query-time enforcement trigger

Add query-time enforcement before enabling any cohort list, search, dashboard, AI retrieval, or other read path that can return participant-level or sensitive data without passing through the same purpose/site/actor gate. Also trigger reassessment if testing finds a bypass, if a new connector exposes data before the movement gate, or if Phase 2 introduces multi-site queries. Until then, constrain any synthetic query view to the same approved site and study scope; do not treat the absence of cohort views in D13's MVP B+ as evidence that future query enforcement is unnecessary.

## Compact test matrix

All rows use fictional identities and synthetic records. “No movement” means no retrieval, write, file release or externally visible partial result.

| Case | Setup | Expected result | Required audit evidence |
|---|---|---|---|
| Valid extraction | Current grant matches Northstar-GBM-01 v1.2, Site NL-01, coordinator role and requested fields | Allow only listed fields for one coded participant | Allow, grant/policy version, actor/site/purpose, field scope, source reference, time and result |
| Valid EDC write-back | Reviewed field; investigator approval is present; current write grant and matching EDC destination | Allow one scoped, idempotent write | Allow, reviewer and writer identities, field scope, destination, correlation ID and commit result |
| Valid export | Current export grant names Site NL-01, protocol and approved recipient; synthetic coded dataset matches schema | Produce scoped export; record checksum | Allow, recipient/destination, dataset scope, checksum, timestamp and result |
| Missing grant | No authorization record or authorization service unavailable | Deny before movement; no fallback | Deny reason, attempted action and identities; no clinical value |
| Expired grant | Authorization expiry precedes action time, including queued retry | Deny; request renewal; retry requires fresh check | Deny reason, grant version/expiry and queue/retry state |
| Denied/revoked grant | Explicit denial or revocation for purpose, site, actor or action | Deny; stop retry; no movement | Deny/revocation reason and scope; no data in response |
| Scope mismatch | Valid grant, but wrong site, protocol, actor role, field or export recipient | Deny the mismatched operation; do not broaden scope | Deny reason identifies failed dimension without exposing data |
| Query bypass probe | Synthetic cohort/search/read endpoint is called without a matching gate decision | Deny or return no participant-level results; raise trigger for wider enforcement | Gate result, endpoint, policy version and test correlation ID |
| Partial/unknown EDC outcome | Timeout after request; commit status is uncertain; authorization may expire before retry | Mark outcome uncertain, reconcile, then re-authorize before any retry; prevent duplicate write | Initial request ID, uncertainty state, reconciliation and final commit status |

## Open choices and confirmation needed

1. **Product + Regulatory:** agree whether authorization is represented as per-study/site grants, a consent/permission record, or both; define how withdrawal, protocol amendments and delegation change access. FR-027 eConsent remains outside MVP B+.
2. **Site:** confirm institution/node identity, role mapping, approved EHR fields, EDC write API and recipient allow-list; confirm whether a service account may perform each automated step.
3. **Regulatory/legal:** confirm purpose wording, applicable lawful basis and consent/waiver evidence, data controller/processor roles, pseudonymization boundary, recipients, retention and audit retention. This brief is not legal advice or a determination of lawful basis.
4. **CTO + Regulatory:** confirm policy decision point placement, authorization freshness/revocation propagation, fail-closed behavior during service outage, and tamper-evident audit implementation before any pilot.
5. **Board:** approve the proposed initial boundary and query-time trigger, or require query-time enforcement from Phase 1. Any use of non-synthetic data remains subject to Gate 3 and separate approval.

## Reconciliation and evidence

- **00 README & Index:** public evidence only, evidence labels, synthetic data only, no outreach without approval; the brief follows these constraints.
- **02 Yamicc Intelligence:** public descriptions and the March 2026 partner demo establish a demonstration using a mock-up EHR; actual hospital interoperability is not proven. No real site or vendor is inferred here.
- **D15 G02:** asks Product + Regulatory to reconcile extraction/export with EDC write-back, define allowed paths, failure behavior and the wider-enforcement trigger.
- **D13 v3 / AC-B7:** proposes FR-063 at extraction and export and says export/write-back are blocked without valid purpose and institution scope. This brief makes that acceptance criterion consistent across all three paths.
- **Gate 2:** approves bounded local synthetic G9 work and leaves the FR-063 boundary and broader query-time decision for Product + Regulatory and Board. This document records a proposal only.

**Evidence labels:** design choices and fictional examples are **[INFERRED]**. Public platform statements are from source pack 02 as labeled there; this brief adds no external findings. Source-pack access date: 2026-11-21 per D13; D15 review date: 2026-11-22.
