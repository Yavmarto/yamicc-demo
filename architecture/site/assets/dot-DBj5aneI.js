var e=e=>{switch(e){case`index`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=index,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    researchnurse [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Coordinator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI proposals in UI-005 (Accept,<BR/>Correct, Reject, Defer), manages<BR/>participant screening/enrolment, triggers<BR/>FHIR sync and AI runs, closes queries, and<BR/>exports verified data.</FONT></TD></TR></TABLE>>,
        likec4_id=researchNurse,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Yamicc Clinical<BR/>Research Platform</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">AI-native clinical oncology research data<BR/>platform (Demo v3). Combines FHIR R4<BR/>ingestion, pseudonymization, source-<BR/>grounded AI extraction with human<BR/>verification (UI-005), tamper-evident</FONT></TD></TR></TABLE>>,
        likec4_id=yamicc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    researchnurse -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="156" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Reviews AI proposals,<BR/>manages participants,<BR/>triggers sync &amp; exports</FONT></TD></TR></TABLE>>,
        likec4_id="10oz08g",
        minlen=1,
        style=solid];
    principalinvestigator [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study KPIs and enrolment,<BR/>reviews AI proposals, opens and closes<BR/>data queries, inspects audit trail<BR/>verification, and exports verified datasets.</FONT></TD></TR></TABLE>>,
        likec4_id=principalInvestigator,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    principalinvestigator -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="171" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Oversees study KPIs,<BR/>reviews proposals, opens<BR/>queries, exports data</FONT></TD></TR></TABLE>>,
        likec4_id=hjkywh,
        minlen=1,
        style=solid];
    clinicalmonitor [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Clinical Monitor (CRA)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Performs source data verification (SDV),<BR/>opens and closes data queries, and<BR/>inspects the hash-chained audit trail.<BR/>Read-only for AI proposal review.</FONT></TD></TR></TABLE>>,
        likec4_id=clinicalMonitor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    clinicalmonitor -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="164" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Performs SDV, manages<BR/>queries, verifies audit<BR/>chain (read-only review)</FONT></TD></TR></TABLE>>,
        likec4_id=cyu0et,
        minlen=1,
        style=solid];
    studyadmin [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study / Platform Admin</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Operates the local/hybrid stack, seeds<BR/>synthetic study definitions, monitors FHIR<BR/>integration runs, and verifies platform<BR/>health.</FONT></TD></TR></TABLE>>,
        likec4_id=studyAdmin,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    studyadmin -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="204" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Operates stack, seeds studies,<BR/>monitors FHIR integrations</FONT></TD></TR></TABLE>>,
        likec4_id="1s9eq8m",
        minlen=1,
        style=solid];
    hospitalehr [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Hospital clinical source systems (e.g.<BR/>ChipSoft HiX, Epic, lab, pathology, PACS).<BR/>Read-only source of FHIR R4, HL7v2, CSV,<BR/>and clinical documents; Yamicc never<BR/>writes back to the EHR.</FONT></TD></TR></TABLE>>,
        likec4_id=hospitalEhr,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    hospitalehr -> yamicc [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="166" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Provides clinical records<BR/>&amp; documents (FHIR R4 /<BR/>HL7v2 / CSV, read-only)</FONT></TD></TR></TABLE>>,
        likec4_id=zdnrel,
        minlen=1,
        style=dotted];
    ollamaruntime [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Ollama · localhost:11434 · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Local open-weight LLM server running on-<BR/>machine with JSON-schema constrained<BR/>output (temperature 0, seed 42). Zero<BR/>external network egress.</FONT></TD></TR></TABLE>>,
        likec4_id=ollamaRuntime,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc -> ollamaruntime [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="204" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Requests local structured<BR/>extraction (no external egress)</FONT></TD></TR></TABLE>>,
        likec4_id="3slu94",
        minlen=1,
        style=dashed];
    externaledc [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Sponsor / External EDC</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">External clinical trial EDC or sponsor<BR/>repository (e.g. REDCap, OpenClinica,<BR/>Castor, LogiqSuite) receiving verified<BR/>CDISC ODM 1.3.2 XML and FHIR R4<BR/>Bundles.</FONT></TD></TR></TABLE>>,
        likec4_id=externalEdc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc -> externaledc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="189" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Exports verified CDISC ODM<BR/>XML &amp; FHIR R4 Bundles</FONT></TD></TR></TABLE>>,
        likec4_id="1pn4kjt",
        minlen=1,
        style=solid];
    terminologysources [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Standard Terminologies</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Clinical coding systems referenced in<BR/>eCRF fields and mappings: SNOMED CT,<BR/>LOINC, ICD-10, ICD-O-3, NCIt,<BR/>RxNorm/ATC, HGNC/HGVS.</FONT></TD></TR></TABLE>>,
        likec4_id=terminologySources,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc -> terminologysources [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="177" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Validates and maps coded<BR/>clinical values (SNOMED,<BR/>LOINC, ICD-O-3, NCIt)</FONT></TD></TR></TABLE>>,
        likec4_id="6pr8hv",
        minlen=1,
        style=dotted];
    ontology [fixedsize=true,
        height=2.5,
        label=<<FONT POINT-SIZE="20">Yamicc Clinical Research<BR/>Domain Ontology</FONT>>,
        likec4_id=ontology,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
}
`;case`flow_ingest`:return`digraph {
  likec4_viewId = "flow_ingest";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "studyadmin" [
    likec4_id = "studyAdmin";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study / Platform Admin</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Operates the local/hybrid stack, seeds<BR/>synthetic study definitions, monitors FHIR<BR/>integration runs, and verifies platform<BR/>health.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "integrationsscreen" [
    likec4_id = "yamicc.flutterApp.integrationsScreen";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Integrations Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/integrations/integrations_screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Displays HAPI FHIR connection status,<BR/>sync run history, and triggers live FHIR R4<BR/>synchronization.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "apiclient" [
    likec4_id = "yamicc.flutterApp.apiClient";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">API &amp; SSE Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/api/api.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Typed REST client (Bearer JWT,<BR/>camelCase JSON) and EventSource SSE<BR/>subscriber for extraction run progress.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "fhiringest" [
    likec4_id = "yamicc.backendApi.fhirIngest";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Ingest &amp; Pseudonymizer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/routes.py, sync.py, fhir.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Pulls Patient, Condition, Observation,<BR/>Procedure, MedicationRequest,<BR/>MedicationStatement,<BR/>MedicationAdministration, Medication,<BR/>DocumentReference, DiagnosticReport</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "hospitalehr" [
    likec4_id = "hospitalEhr";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Hospital clinical source systems (e.g.<BR/>ChipSoft HiX, Epic, lab, pathology, PACS).<BR/>Read-only source of FHIR R4, HL7v2, CSV,<BR/>and clinical documents; Yamicc never<BR/>writes back to the EHR.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "hapifhir" [
    likec4_id = "yamicc.hapiFhir";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR JPA R4</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker-</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Local FHIR R4 server seeded by fhir-<BR/>seed/load.py to simulate a hospital FHIR<BR/>endpoint and receive exported<BR/>QuestionnaireResponse/Observation/Prov<BR/>enance bundles.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.556;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
    penwidth = 2;
    shape = "cylinder";
  ];
  "ingestpseudodb" [
    likec4_id = "yamicc.postgresDb.ingestPseudoDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Ingest &amp; Pseudonym Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">002_ingest.sql · fhir_sync_run, pseudonym_map,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Tracks FHIR synchronization runs, local-<BR/>to-pseudonym ID mappings, and ingested<BR/>FHIR clinical facts.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "yammicoperationaldb" [
    likec4_id = "yamicc.postgresDb.yammicOperationalDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational &amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql · study, site, app_user, participant,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Stores study metadata, participants, visits,<BR/>source documents, AI extraction<BR/>runs/proposals, human review history,<BR/>verified eCRF values, and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "auditledger" [
    likec4_id = "yamicc.backendApi.auditLedger";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Ledger</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Appends canonical JSON events under<BR/>pg_advisory_xact_lock with SHA-256<BR/>chaining (prev_hash -&gt; hash) and verifies<BR/>full chain integrity via GET /audit/verify.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditchainstore" [
    likec4_id = "yamicc.postgresDb.auditChainStore";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Append-Only Audit Chain</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Hash-chained audit_event table protected<BR/>by PostgreSQL triggers blocking UPDATE,<BR/>DELETE, and TRUNCATE, with optional off-<BR/>DB head-hash anchor.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "aiorchestrator" [
    likec4_id = "yamicc.backendApi.aiOrchestrator";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Run Queue &amp; Span Validator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/routes.py, span.py, registry.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Queues extraction runs, serves prompt<BR/>registry (extract_v1..v4) and eval metrics,<BR/>and enforces HTTP 422 evidence-span<BR/>matching against stored source_document<BR/>text.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "studyadmin" -> "integrationsscreen" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Clicks Sync FHIR arrivals</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "integrationsscreen" -> "apiclient" [
    likec4_id = "step-02";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. Triggers POST /integrations/fhir/sync</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "apiclient" -> "fhiringest" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Authenticated sync request (Bearer<BR/>JWT)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "hospitalehr" -> "hapifhir" [
    likec4_id = "step-04";
    style = "dotted";
    color = "#64748b";
    fontcolor = "#cbd5e1";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Clinical Patient, DocumentReference,<BR/>Observation &amp; Condition seeded/exposed<BR/>(read-only)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhiringest" -> "hapifhir" [
    likec4_id = "step-05";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Queries FHIR R4 resources (Patient,<BR/>Condition, Observation, Procedure,<BR/>MedicationRequest, MedicationStatement,<BR/>MedicationAdministration, Medication,<BR/>DocumentReference, DiagnosticReport)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhiringest" -> "ingestpseudodb" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. Maps hospital IDs -&gt; GBM-NL-00x in<BR/>pseudonym_map &amp; stores fhir_fact /<BR/>fhir_sync_run</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhiringest" -> "yammicoperationaldb" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Upserts participant &amp; source_document<BR/>(with SHA-256 hash)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhiringest" -> "auditledger" [
    likec4_id = "step-08";
    color = "#AC4D39";
    fontcolor = "#fcd9d2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Records fhir.sync audit event</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditledger" -> "auditchainstore" [
    likec4_id = "step-09";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">9. Appends hash-chained audit_event</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhiringest" -> "aiorchestrator" [
    likec4_id = "step-10";
    color = "#b45309";
    fontcolor = "#FFE0C2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">10. Auto-queues extraction_run for new<BR/>documents</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`flow_screening_enrolment`:return`digraph {
  likec4_viewId = "flow_screening_enrolment";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "researchnurse" [
    likec4_id = "researchNurse";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Coordinator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI proposals in UI-005 (Accept,<BR/>Correct, Reject, Defer), manages<BR/>participant screening/enrolment, triggers<BR/>FHIR sync and AI runs, closes queries, and<BR/>exports verified data.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "dashboardscreen" [
    likec4_id = "yamicc.flutterApp.dashboardScreen";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Dashboard Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/dashboard/dashboard_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Displays SQL-computed study KPIs:<BR/>enrolment vs target, eCRF completeness,<BR/>AI acceptance rate, needs-attention<BR/>count, open queries, SDV progress, and<BR/>audit count.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.75;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "apiclient" [
    likec4_id = "yamicc.flutterApp.apiClient";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">API &amp; SSE Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/api/api.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Typed REST client (Bearer JWT,<BR/>camelCase JSON) and EventSource SSE<BR/>subscriber for extraction run progress.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "studyreviewrouter" [
    likec4_id = "yamicc.backendApi.studyReviewRouter";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study, Review &amp; Query Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Handles /studies/{id}/dashboard,<BR/>/participants, /ecrf,<BR/>/extractions/{eid}/decision<BR/>(Accept/Correct/Reject/Defer), monitor-<BR/>only /sdv, /queries, and SSE</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "yammicoperationaldb" [
    likec4_id = "yamicc.postgresDb.yammicOperationalDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational &amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql · study, site, app_user, participant,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Stores study metadata, participants, visits,<BR/>source documents, AI extraction<BR/>runs/proposals, human review history,<BR/>verified eCRF values, and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "clinicalmonitor" [
    likec4_id = "clinicalMonitor";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Clinical Monitor (CRA)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Performs source data verification (SDV),<BR/>opens and closes data queries, and<BR/>inspects the hash-chained audit trail.<BR/>Read-only for AI proposal review.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "participantscreen" [
    likec4_id = "yamicc.flutterApp.participantScreen";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Participants &amp; eCRF Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/participant/participant_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Lists pseudonymised participants (GBM-<BR/>NL-00x), visits, screening/enrolment<BR/>status, source documents, verified eCRF<BR/>values, and monitor SDV actions.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.514;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditledger" [
    likec4_id = "yamicc.backendApi.auditLedger";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Ledger</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Appends canonical JSON events under<BR/>pg_advisory_xact_lock with SHA-256<BR/>chaining (prev_hash -&gt; hash) and verifies<BR/>full chain integrity via GET /audit/verify.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "researchnurse" -> "dashboardscreen" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Opens study dashboard (enrolment vs<BR/>target, completeness)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "dashboardscreen" -> "apiclient" [
    likec4_id = "step-02";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. GET /studies/{study_id}/dashboard</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "apiclient" -> "studyreviewrouter" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Fetches SQL-computed KPIs &amp; alerts</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "studyreviewrouter" -> "yammicoperationaldb" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Queries study, site, participant,<BR/>ecrf_value &amp; data_query</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "researchnurse" -> "participantscreen" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Opens participant record (GBM-NL-00x)<BR/>for screening &amp; visit status</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "apiclient" -> "participantscreen" [
    likec4_id = "step-06";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. GET /participants/{pid} &amp;<BR/>/participants/{pid}/ecrf</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "apiclient" -> "studyreviewrouter" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Loads pseudonymised participant,<BR/>visits &amp; eCRF state</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "clinicalmonitor" -> "participantscreen" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Performs Source Data Verification<BR/>(SDV) on verified eCRF field</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "studyreviewrouter" -> "participantscreen" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">9. POST<BR/>/participants/{pid}/ecrf/{field}/sdv<BR/>(monitor-only RBAC)</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "studyreviewrouter" -> "auditledger" [
    likec4_id = "step-10";
    color = "#AC4D39";
    fontcolor = "#fcd9d2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">10. Logs SDV verification in<BR/>hash-chained audit ledger</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`flow_governance`:return`digraph {
  likec4_viewId = "flow_governance";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "principalinvestigator" [
    likec4_id = "principalInvestigator";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study KPIs and enrolment,<BR/>reviews AI proposals, opens and closes<BR/>data queries, inspects audit trail<BR/>verification, and exports verified datasets.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "sessionauth" [
    likec4_id = "yamicc.flutterApp.sessionAuth";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Session &amp; Login</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/data/session.dart,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Manages JWT session state, user role<BR/>(nurse/pi/monitor), and read-only offline<BR/>snapshot fallback.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "authsecurity" [
    likec4_id = "yamicc.backendApi.authSecurity";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Auth &amp; RBAC Security</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/security.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">PBKDF2 password hashing, HS256 JWT<BR/>(8h), and server-side role enforcement for<BR/>nurse, pi, monitor, and service accounts.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "apiclient" [
    likec4_id = "yamicc.flutterApp.apiClient";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">API &amp; SSE Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/api/api.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Typed REST client (Bearer JWT,<BR/>camelCase JSON) and EventSource SSE<BR/>subscriber for extraction run progress.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "apigateway" [
    likec4_id = "yamicc.backendApi.apiGateway";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI App &amp;<BR/>OpenAPI Contract</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/main.py, schemas.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Entry point wiring routers, CORS<BR/>middleware, camelCase Pydantic<BR/>schemas, and committed<BR/>backend/openapi.json contract.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "fhiringest" [
    likec4_id = "yamicc.backendApi.fhirIngest";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Ingest &amp; Pseudonymizer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/routes.py, sync.py, fhir.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Pulls Patient, Condition, Observation,<BR/>Procedure, MedicationRequest,<BR/>MedicationStatement,<BR/>MedicationAdministration, Medication,<BR/>DocumentReference, DiagnosticReport</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "hapifhir" [
    likec4_id = "yamicc.hapiFhir";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR JPA R4</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker-</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Local FHIR R4 server seeded by fhir-<BR/>seed/load.py to simulate a hospital FHIR<BR/>endpoint and receive exported<BR/>QuestionnaireResponse/Observation/Prov<BR/>enance bundles.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.556;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
    penwidth = 2;
    shape = "cylinder";
  ];
  "ingestpseudodb" [
    likec4_id = "yamicc.postgresDb.ingestPseudoDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Ingest &amp; Pseudonym Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">002_ingest.sql · fhir_sync_run, pseudonym_map,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Tracks FHIR synchronization runs, local-<BR/>to-pseudonym ID mappings, and ingested<BR/>FHIR clinical facts.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "auditledger" [
    likec4_id = "yamicc.backendApi.auditLedger";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Ledger</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Appends canonical JSON events under<BR/>pg_advisory_xact_lock with SHA-256<BR/>chaining (prev_hash -&gt; hash) and verifies<BR/>full chain integrity via GET /audit/verify.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditchainstore" [
    likec4_id = "yamicc.postgresDb.auditChainStore";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Append-Only Audit Chain</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Hash-chained audit_event table protected<BR/>by PostgreSQL triggers blocking UPDATE,<BR/>DELETE, and TRUNCATE, with optional off-<BR/>DB head-hash anchor.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "principalinvestigator" -> "sessionauth" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Signs in with role credentials (nurse<BR/>/ pi / monitor)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "sessionauth" -> "authsecurity" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. POST /auth/login (PBKDF2 verification<BR/>-&gt; HS256 JWT, 8h)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "apiclient" -> "apigateway" [
    likec4_id = "step-03";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Sends Bearer JWT on every API &amp; SSE<BR/>request (TB1)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "authsecurity" -> "apigateway" [
    likec4_id = "step-04";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Enforces role permissions server-side<BR/>(monitor blocked from review; service<BR/>restricted to runs)</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "fhiringest" -> "hapifhir" [
    likec4_id = "step-05";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Pulls FHIR resources read-only (no<BR/>Consent check in the demo)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhiringest" -> "ingestpseudodb" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. Enforces pseudonymization boundary<BR/>(hospital identifiers isolated in<BR/>pseudonym_map)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "authsecurity" -> "auditledger" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Records actor, role, and action<BR/>provenance on every governed mutation</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditledger" -> "auditchainstore" [
    likec4_id = "step-08";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Persists immutable governance trail</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`flow_ai_verify`:return`digraph {
  likec4_viewId = "flow_ai_verify";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "TB";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "researchnurse" [
    likec4_id = "researchNurse";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Coordinator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI proposals in UI-005 (Accept,<BR/>Correct, Reject, Defer), manages<BR/>participant screening/enrolment, triggers<BR/>FHIR sync and AI runs, closes queries, and<BR/>exports verified data.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "participantscreen" [
    likec4_id = "yamicc.flutterApp.participantScreen";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Participants &amp; eCRF Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/participant/participant_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Lists pseudonymised participants (GBM-<BR/>NL-00x), visits, screening/enrolment<BR/>status, source documents, verified eCRF<BR/>values, and monitor SDV actions.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.514;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "aiorchestrator" [
    likec4_id = "yamicc.backendApi.aiOrchestrator";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Run Queue &amp; Span Validator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/routes.py, span.py, registry.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Queues extraction runs, serves prompt<BR/>registry (extract_v1..v4) and eval metrics,<BR/>and enforces HTTP 422 evidence-span<BR/>matching against stored source_document<BR/>text.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "workerloop" [
    likec4_id = "yamicc.aiWorker.workerLoop";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Worker Polling<BR/>Loop &amp; API Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/service.py, client.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Polls GET /runs?status=queued, fetches<BR/>source documents and eCRF fields, runs<BR/>extraction with automatic fallback, and<BR/>posts proposal batches.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "apigateway" [
    likec4_id = "yamicc.backendApi.apiGateway";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI App &amp;<BR/>OpenAPI Contract</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/main.py, schemas.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Entry point wiring routers, CORS<BR/>middleware, camelCase Pydantic<BR/>schemas, and committed<BR/>backend/openapi.json contract.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "ollamaprovider" [
    likec4_id = "yamicc.aiWorker.ollamaProvider";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Ollama LLM Provider</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/providers/ollama.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Calls local Ollama qwen2.5:7b-instruct<BR/>with structured JSON schema, versioned<BR/>prompt extract_v4, and confidence caps<BR/>(0.45 hedged, 0.35 unsupported).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "ollamaruntime" [
    likec4_id = "ollamaRuntime";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Ollama · localhost:11434 · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Local open-weight LLM server running on-<BR/>machine with JSON-schema constrained<BR/>output (temperature 0, seed 42). Zero<BR/>external network egress.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "rulesprovider" [
    likec4_id = "yamicc.aiWorker.rulesProvider";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Deterministic Rules Provider</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/providers/rules.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Offline regex and terminology extractor<BR/>(&lt;10 ms/doc) used as deterministic<BR/>baseline and automatic fallback if Ollama<BR/>is unreachable or times out.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "yammicoperationaldb" [
    likec4_id = "yamicc.postgresDb.yammicOperationalDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational &amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql · study, site, app_user, participant,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Stores study metadata, participants, visits,<BR/>source documents, AI extraction<BR/>runs/proposals, human review history,<BR/>verified eCRF values, and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "studyreviewrouter" [
    likec4_id = "yamicc.backendApi.studyReviewRouter";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study, Review &amp; Query Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Handles /studies/{id}/dashboard,<BR/>/participants, /ecrf,<BR/>/extractions/{eid}/decision<BR/>(Accept/Correct/Reject/Defer), monitor-<BR/>only /sdv, /queries, and SSE</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "reviewworkspace" [
    likec4_id = "yamicc.flutterApp.reviewWorkspace";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Review Workspace (UI-005)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/review/review_screen.dart,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Three-column HITL review screen: source<BR/>document with highlighted evidence<BR/>spans, AI proposals with<BR/>confidence/abstention badges, and target<BR/>eCRF field actions (Accept, Correct,</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.75;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditledger" [
    likec4_id = "yamicc.backendApi.auditLedger";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Ledger</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Appends canonical JSON events under<BR/>pg_advisory_xact_lock with SHA-256<BR/>chaining (prev_hash -&gt; hash) and verifies<BR/>full chain integrity via GET /audit/verify.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "researchnurse" -> "participantscreen" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Queues extraction (POST<BR/>/participants/{pid}/extract)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "participantscreen" -> "aiorchestrator" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. Creates queued extraction_run</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "workerloop" -> "apigateway" [
    likec4_id = "step-03";
    color = "#b45309";
    fontcolor = "#FFE0C2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Polls GET /runs?status=queued &amp; reads<BR/>source document (service JWT, TB4)</FONT></TD></TR></TABLE>>;
    arrowhead = "vee";
  ];
  "workerloop" -> "ollamaprovider" [
    likec4_id = "step-04";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Runs structured extraction (prompt<BR/>extract_v4, temp 0, confidence caps)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "ollamaprovider" -> "ollamaruntime" [
    likec4_id = "step-05";
    color = "#b45309";
    fontcolor = "#FFE0C2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Local inference qwen2.5:7b-instruct<BR/>(localhost:11434)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "workerloop" -> "rulesprovider" [
    likec4_id = "step-06";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. Automatic fallback if Ollama is<BR/>unavailable or times out (240s)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "aiorchestrator" -> "workerloop" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. POST /runs/{id}/extractions<BR/>(proposals + evidence spans)</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "aiorchestrator" -> "yammicoperationaldb" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Verifies exact quote span in<BR/>source_document (HTTP 422 on mismatch) &amp;<BR/>stores proposals</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "studyreviewrouter" -> "reviewworkspace" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">9. Streams run progress over SSE<BR/>(/runs/{rid}/events)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "researchnurse" -> "reviewworkspace" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">10. Inspects highlighted span &amp; submits<BR/>Accept / Correct / Reject / Defer</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "studyreviewrouter" -> "reviewworkspace" [
    likec4_id = "step-11";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>10</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">11. POST /extractions/{eid}/decision</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "yammicoperationaldb" -> "studyreviewrouter" [
    likec4_id = "step-12";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>11</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">12. Writes review_decision &amp; updates<BR/>verified ecrf_value in one DB<BR/>transaction</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "studyreviewrouter" -> "auditledger" [
    likec4_id = "step-13";
    color = "#AC4D39";
    fontcolor = "#fcd9d2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>12</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">13. Logs extraction.decision +<BR/>ecrf.value_set/cleared (source=human +<BR/>AI model/prompt)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`flow_export`:return`digraph {
  likec4_viewId = "flow_export";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "principalinvestigator" [
    likec4_id = "principalInvestigator";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study KPIs and enrolment,<BR/>reviews AI proposals, opens and closes<BR/>data queries, inspects audit trail<BR/>verification, and exports verified datasets.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "exportscreen" [
    likec4_id = "yamicc.flutterApp.exportScreen";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Export Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/export/export_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Downloads verified-only CDISC ODM 1.3.2<BR/>XML per study and FHIR R4 Bundles per<BR/>participant, or pushes verified bundles to<BR/>HAPI FHIR.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.514;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "apiclient" [
    likec4_id = "yamicc.flutterApp.apiClient";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">API &amp; SSE Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/api/api.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Typed REST client (Bearer JWT,<BR/>camelCase JSON) and EventSource SSE<BR/>subscriber for extraction run progress.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "exportengine" [
    likec4_id = "yamicc.backendApi.exportEngine";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ODM &amp; FHIR Export Engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/export/routes.py, odm.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Exports verified eCRF values only (never<BR/>unverified AI proposals) as XSD-validated<BR/>CDISC ODM 1.3.2 XML and FHIR R4<BR/>QuestionnaireResponse/Observation/Prov<BR/>enance Bundles.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "yammicoperationaldb" [
    likec4_id = "yamicc.postgresDb.yammicOperationalDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational &amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql · study, site, app_user, participant,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Stores study metadata, participants, visits,<BR/>source documents, AI extraction<BR/>runs/proposals, human review history,<BR/>verified eCRF values, and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "externaledc" [
    likec4_id = "externalEdc";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Sponsor / External EDC</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">External clinical trial EDC or sponsor<BR/>repository (e.g. REDCap, OpenClinica,<BR/>Castor, LogiqSuite) receiving verified<BR/>CDISC ODM 1.3.2 XML and FHIR R4<BR/>Bundles.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "hapifhir" [
    likec4_id = "yamicc.hapiFhir";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR JPA R4</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker-</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Local FHIR R4 server seeded by fhir-<BR/>seed/load.py to simulate a hospital FHIR<BR/>endpoint and receive exported<BR/>QuestionnaireResponse/Observation/Prov<BR/>enance bundles.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.556;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
    penwidth = 2;
    shape = "cylinder";
  ];
  "auditledger" [
    likec4_id = "yamicc.backendApi.auditLedger";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Ledger</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Appends canonical JSON events under<BR/>pg_advisory_xact_lock with SHA-256<BR/>chaining (prev_hash -&gt; hash) and verifies<BR/>full chain integrity via GET /audit/verify.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditchainstore" [
    likec4_id = "yamicc.postgresDb.auditChainStore";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Append-Only Audit Chain</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Hash-chained audit_event table protected<BR/>by PostgreSQL triggers blocking UPDATE,<BR/>DELETE, and TRUNCATE, with optional off-<BR/>DB head-hash anchor.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "principalinvestigator" -> "exportscreen" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Requests study ODM XML or participant<BR/>FHIR R4 export</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportscreen" -> "apiclient" [
    likec4_id = "step-02";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. GET /studies/{id}/export/odm or<BR/>/participants/{pid}/export/fhir</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "apiclient" -> "exportengine" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Authenticated export request</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportengine" -> "yammicoperationaldb" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Reads verified ecrf_value, ecrf_field<BR/>(CDISC OIDs) &amp; review provenance only</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportengine" -> "externaledc" [
    likec4_id = "step-05";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Streams XSD-validated CDISC ODM 1.3.2<BR/>XML &amp; FHIR R4 Bundle (TB6)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportengine" -> "hapifhir" [
    likec4_id = "step-06";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. Optional POST /export/fhir/push -&gt;<BR/>QuestionnaireResponse, Observation &amp;<BR/>Provenance</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportengine" -> "auditledger" [
    likec4_id = "step-07";
    color = "#AC4D39";
    fontcolor = "#fcd9d2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Logs export.odm / export.fhir event<BR/>with actor &amp; timestamp</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditledger" -> "auditchainstore" [
    likec4_id = "step-08";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Appends hash-chained audit_event</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`flow_audit`:return`digraph {
  likec4_viewId = "flow_audit";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "studyreviewrouter" [
    likec4_id = "yamicc.backendApi.studyReviewRouter";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study, Review &amp; Query Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Handles /studies/{id}/dashboard,<BR/>/participants, /ecrf,<BR/>/extractions/{eid}/decision<BR/>(Accept/Correct/Reject/Defer), monitor-<BR/>only /sdv, /queries, and SSE</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditledger" [
    likec4_id = "yamicc.backendApi.auditLedger";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Ledger</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Appends canonical JSON events under<BR/>pg_advisory_xact_lock with SHA-256<BR/>chaining (prev_hash -&gt; hash) and verifies<BR/>full chain integrity via GET /audit/verify.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditchainstore" [
    likec4_id = "yamicc.postgresDb.auditChainStore";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Append-Only Audit Chain</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Hash-chained audit_event table protected<BR/>by PostgreSQL triggers blocking UPDATE,<BR/>DELETE, and TRUNCATE, with optional off-<BR/>DB head-hash anchor.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "clinicalmonitor" [
    likec4_id = "clinicalMonitor";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Clinical Monitor (CRA)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Performs source data verification (SDV),<BR/>opens and closes data queries, and<BR/>inspects the hash-chained audit trail.<BR/>Read-only for AI proposal review.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "auditscreen" [
    likec4_id = "yamicc.flutterApp.auditScreen";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Audit Trail Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/audit/audit_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Paginated audit log viewer with<BR/>actor/source/model provenance and one-<BR/>click SHA-256 chain integrity verification.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "apiclient" [
    likec4_id = "yamicc.flutterApp.apiClient";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">API &amp; SSE Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/api/api.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Typed REST client (Bearer JWT,<BR/>camelCase JSON) and EventSource SSE<BR/>subscriber for extraction run progress.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "studyreviewrouter" -> "auditledger" [
    likec4_id = "step-01";
    color = "#AC4D39";
    fontcolor = "#fcd9d2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Emits mutation payload (actor, role,<BR/>action, before/after, source, model,<BR/>promptVersion)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditledger" -> "auditchainstore" [
    likec4_id = "step-02";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. Acquires pg_advisory_xact_lock,<BR/>hashes prev_hash + canonical JSON -&gt;<BR/>INSERT audit_event</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "clinicalmonitor" -> "auditscreen" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Opens Audit Trail &amp; clicks Verify<BR/>Chain</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditscreen" -> "apiclient" [
    likec4_id = "step-04";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. GET /audit &amp; GET /audit/verify</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditledger" -> "apiclient" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Requests full chain walk</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "auditledger" -> "auditchainstore" [
    likec4_id = "step-06";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. Recomputes SHA-256 links from genesis<BR/>(64 zeros) to headHash</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditledger" -> "auditscreen" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Returns {ok, count, brokenSeq,<BR/>headHash}</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`ontology_overview`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=ontology_overview,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_ontology {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>YAMICC CLINICAL RESEARCH DOMAIN ONTOLOGY</B></FONT>>,
            likec4_depth=1,
            likec4_id=ontology,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        site [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Site</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Participating clinical institution or hospital<BR/>node (e.g. Erasmus MC, UMC Utrecht,<BR/>Amsterdam UMC).</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.site",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        study [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Clinical research protocol or registry study<BR/>with versioned ODM-shaped form<BR/>definitions, milestones, and target<BR/>enrolment.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.study",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        auditevent [color="#853A2D",
            fillcolor="#AC4D39",
            fixedsize=true,
            fontcolor="#FBD3CB",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AuditEvent</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Append-only, SHA-256 hash-chained<BR/>operational record of every creation, AI<BR/>proposal, human decision, SDV, sync, and<BR/>export.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.auditEvent",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        evidencespan [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">EvidenceSpan</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Exact character offset [start, end] and<BR/>verbatim quote verified against<BR/>SourceDocument text (HTTP 422 if<BR/>mismatched).</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.evidenceSpan",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        sdv [color="#853A2D",
            fillcolor="#AC4D39",
            fixedsize=true,
            fontcolor="#FBD3CB",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">SourceDataVerification (SDV)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Monitor-only verification attesting that a<BR/>verified Observation matches primary<BR/>hospital source documentation.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.sdv",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        dataquery [color="#853A2D",
            fillcolor="#AC4D39",
            fixedsize=true,
            fontcolor="#FBD3CB",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">DataQuery</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Open or closed discrepancy query raised<BR/>by PI or Monitor on a participant eCRF<BR/>field.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.dataQuery",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        provenance [color="#853A2D",
            fillcolor="#AC4D39",
            fixedsize=true,
            fontcolor="#FBD3CB",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Provenance</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Mandatory lineage record capturing<BR/>source document, AI model/prompt<BR/>version, evidence span, and human verifier<BR/>for every derived value.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.provenance",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        mappingspec [color="#853A2D",
            fillcolor="#AC4D39",
            fixedsize=true,
            fontcolor="#FBD3CB",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">MappingSpec</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Semver-versioned transformation<BR/>specification (T1–T7) with pinned code-<BR/>system versions and explicit information-<BR/>loss class (LOSSLESS, LOSSY-<BR/>DOCUMENTED, UNMAPPED,</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.mappingSpec",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        patient [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Patient</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Pseudonymised individual receiving care<BR/>(e.g. GBM-NL-00x). Direct identifiers stay<BR/>inside the hospital node (Zone Z1).</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.patient",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        verificationdecision [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">VerificationDecision</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Human review action (Accept, Correct,<BR/>Reject, Defer) by Nurse or PI that gates<BR/>promotion of an AiProposal into a verified<BR/>Observation.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.verificationDecision",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        consent [color="#853A2D",
            fillcolor="#AC4D39",
            fixedsize=true,
            fontcolor="#FBD3CB",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Consent</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Granular, revocable participant permission<BR/>governing data sharing, purpose, and<BR/>institutional access (enforced by policy<BR/>engine).</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.consent",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        condition [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Condition</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Oncology diagnosis, histology, grade, and<BR/>stage (mCODE PrimaryCancerCondition /<BR/>ICD-O-3 / SNOMED CT).</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.condition",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        medicationadmin [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">MedicationAdministration</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Recorded clinical treatment exposure<BR/>(chemotherapy, targeted therapy,<BR/>dose/cycle) rather than self-reported<BR/>medication.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.medicationAdmin",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        procedure [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Procedure</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Clinical intervention such as surgical<BR/>resection or biopsy linked to study visits<BR/>and specimens.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.procedure",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        observation [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Observation (Verified<BR/>eCRF Value)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Human-verified clinical data point (labs,<BR/>MGMT methylation, KPS, dates) linked to<BR/>source document, coding, and<BR/>provenance.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.observation",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        enrolment [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Enrolment (ResearchSubject)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Association linking a Patient to a Study at<BR/>a Site, tracking screening, enrolment,<BR/>active treatment, and follow-up lifecycle.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.enrolment",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        specimen [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Specimen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Biological sample (tumour tissue, biobank<BR/>material) linked to pathology documents<BR/>and biomarker observations.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.specimen",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        terminologystandard [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Terminology Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Pinned clinical vocabularies served via<BR/>FHIR terminology operations: SNOMED<BR/>CT, LOINC, ICD-10, ICD-O-3, NCIt,<BR/>RxNorm/ATC, HGNC/HGVS.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.terminologyStandard",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        visit [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Visit</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Scheduled or unscheduled clinical study<BR/>encounter (e.g. Screening, Baseline,<BR/>Follow-up) anchoring form capture.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.visit",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        sourcedocument [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">SourceDocument</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Clinical free-text or structured report<BR/>(pathology, radiology/MRI, surgery note)<BR/>stored with SHA-256 content hash.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.sourceDocument",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        extractionrun [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ExtractionRun</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Tracked execution of an AI provider<BR/>(ollama or rules) over a participant or<BR/>document with pinned model and prompt<BR/>SHA-256 version.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.extractionRun",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        fhirr4standard [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.667,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HL7 FHIR R4 (+<BR/>mCODE / Nictiz zib)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">D9 Canonical Operational Model (DR-01):<BR/>ResearchStudy, ResearchSubject, Patient,<BR/>Questionnaire/Response, Observation,<BR/>Condition, MedicationAdministration,<BR/>Procedure, Specimen,</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.fhirR4Standard",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        aiproposal [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AiProposal (Extraction)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Untrusted candidate value or abstention<BR/>produced by AI with confidence score,<BR/>proposed terminology code, and review<BR/>state. Never exported unverified.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.aiProposal",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        omopcdmstandard [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">OMOP CDM (+ Oncology Ext)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">D9 Derived Observational/Federated View<BR/>(T3/T6): PERSON, VISIT_OCCURRENCE,<BR/>CONDITION_OCCURRENCE,<BR/>MEASUREMENT, OBSERVATION,<BR/>DRUG_EXPOSURE,</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.omopCdmStandard",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        ecrffield [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">EcrfField</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Versioned study data element definition<BR/>carrying value type, terminology binding,<BR/>and CDISC ODM/CDASH/SDTM metadata.</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.ecrfField",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        cdiscstandard [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.667,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CDISC (ODM / CDASH<BR/>/ SDTM / ADaM)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">D9 Study Definition (ODM/CDASH) &amp;<BR/>Derived Regulatory Tabulation View<BR/>(T5/T7: SDTM domains DM, AE, MH, LB,<BR/>VS, DS, EX, TU/TR/RS; ADaM deferred to<BR/>post-Phase 1).</FONT></TD></TR></TABLE>>,
            likec4_id="ontology.cdiscStandard",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
    }
    site -> patient [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="150" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">hosts pseudonymised<BR/>identity (Zone Z1 key)</FONT></TD></TR></TABLE>>,
        likec4_id="1khrqia",
        style=solid];
    site -> enrolment [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="102" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">participates in</FONT></TD></TR></TABLE>>,
        likec4_id="7fq7hl",
        style=solid];
    study -> enrolment [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="65" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">includes</FONT></TD></TR></TABLE>>,
        likec4_id="12c59al",
        style=solid];
    study -> ecrffield [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="195" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">defines versioned form items</FONT></TD></TR></TABLE>>,
        likec4_id=iwsn3p,
        style=solid];
    auditevent -> verificationdecision [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">hash-chains every decision</FONT></TD></TR></TABLE>>,
        likec4_id=wwewzm,
        style=dashed];
    auditevent -> consent [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="142" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">hash-chains consent<BR/>&amp; access events</FONT></TD></TR></TABLE>>,
        likec4_id=j12udh,
        style=dashed];
    auditevent -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="167" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AuditEvent (export view)</FONT></TD></TR></TABLE>>,
        likec4_id="10qm7z7",
        style=dashed];
    auditevent -> aiproposal [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="203" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">hash-chains every AI proposal</FONT></TD></TR></TABLE>>,
        likec4_id=mg9l7z,
        style=dashed];
    evidencespan -> sourcedocument [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="172" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">quotes exact offsets from</FONT></TD></TR></TABLE>>,
        likec4_id="12fg42v",
        style=dotted];
    sdv -> observation [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="204" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">verifies against primary source</FONT></TD></TR></TABLE>>,
        likec4_id=ecgia1,
        minlen=1,
        style=dashed];
    dataquery -> observation [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="141" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">flags discrepancy on</FONT></TD></TR></TABLE>>,
        likec4_id="1i32p82",
        minlen=1,
        style=dashed];
    provenance -> verificationdecision [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="162" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">captures human verifier</FONT></TD></TR></TABLE>>,
        likec4_id="44cu6y",
        style=dotted];
    provenance -> observation [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="124" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records lineage of</FONT></TD></TR></TABLE>>,
        likec4_id="1pvwjrl",
        style=dotted];
    provenance -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="167" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Provenance (mandatory)</FONT></TD></TR></TABLE>>,
        likec4_id="1gsogqj",
        style=dashed];
    provenance -> aiproposal [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="222" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">captures model &amp; prompt version</FONT></TD></TR></TABLE>>,
        likec4_id="1s9l1iv",
        style=dotted];
    mappingspec -> fhirr4standard [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="225" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">versions T1 profile &amp; IG mappings</FONT></TD></TR></TABLE>>,
        likec4_id=muju5n,
        style=dashed];
    mappingspec -> omopcdmstandard [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="155" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">versions T3/T6 ETL &amp;<BR/>detects concept-0 loss</FONT></TD></TR></TABLE>>,
        likec4_id=zitsrz,
        style=dashed];
    mappingspec -> cdiscstandard [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="158" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">versions T5/T7<BR/>ODM/SDTM derivations</FONT></TD></TR></TABLE>>,
        likec4_id="1fxkvie",
        style=dashed];
    patient -> consent [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="113" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">grants / revokes</FONT></TD></TR></TABLE>>,
        likec4_id="13p4oif",
        style=dashed];
    patient -> condition [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="108" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">diagnosed with</FONT></TD></TR></TABLE>>,
        likec4_id="1obyoui",
        style=solid];
    patient -> medicationadmin [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="65" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">receives</FONT></TD></TR></TABLE>>,
        likec4_id=gmtwy5,
        style=solid];
    patient -> procedure [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="79" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">undergoes</FONT></TD></TR></TABLE>>,
        likec4_id="18k0h6c",
        style=solid];
    patient -> enrolment [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="86" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">enrolled via</FONT></TD></TR></TABLE>>,
        likec4_id=l5nonl,
        style=solid];
    patient -> sourcedocument [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="93" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">described by</FONT></TD></TR></TABLE>>,
        likec4_id=zyg97,
        style=solid];
    patient -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="170" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Patient (pseudonymised)</FONT></TD></TR></TABLE>>,
        likec4_id="1tl9ywh",
        style=dashed];
    verificationdecision -> observation [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="176" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">promotes verified value to</FONT></TD></TR></TABLE>>,
        likec4_id="1ucp96p",
        style=solid];
    verificationdecision -> aiproposal [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="212" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Accept / Correct / Reject / Defer</FONT></TD></TR></TABLE>>,
        likec4_id=al3eav,
        style=dashed];
    consent -> enrolment [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="179" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">scopes permitted data use</FONT></TD></TR></TABLE>>,
        likec4_id="1unh9t8",
        style=dashed];
    consent -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="64" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Consent</FONT></TD></TR></TABLE>>,
        likec4_id="1tyuwdo",
        style=dashed];
    condition -> terminologystandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">coded with ICD-O-3 /<BR/>SNOMED CT / ICD-10</FONT></TD></TR></TABLE>>,
        likec4_id=i9q76h,
        style=dashed];
    condition -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="170" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Condition (mCODE<BR/>PrimaryCancerCondition)</FONT></TD></TR></TABLE>>,
        likec4_id=xupub5,
        style=dashed];
    medicationadmin -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="175" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">MedicationAdministration</FONT></TD></TR></TABLE>>,
        likec4_id=w5sx12,
        style=dashed];
    procedure -> specimen [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="61" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">collects</FONT></TD></TR></TABLE>>,
        likec4_id="1br4val",
        style=solid];
    procedure -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="77" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Procedure</FONT></TD></TR></TABLE>>,
        likec4_id=a7903z,
        style=dashed];
    observation -> terminologystandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="169" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">coded with SNOMED CT<BR/>/ LOINC / ICD-O-3 / NCIt</FONT></TD></TR></TABLE>>,
        likec4_id=omn1go,
        style=dashed];
    observation -> sourcedocument [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="92" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">derivedFrom</FONT></TD></TR></TABLE>>,
        likec4_id=u5ie8q,
        style=dotted];
    observation -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="162" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Observation +<BR/>QuestionnaireResponse</FONT></TD></TR></TABLE>>,
        likec4_id="1scyg0",
        style=dashed];
    observation -> ecrffield [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="86" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">instantiates</FONT></TD></TR></TABLE>>,
        likec4_id="1rllnx4",
        style=solid];
    enrolment -> visit [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="76" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">schedules</FONT></TD></TR></TABLE>>,
        likec4_id="8mi7g3",
        style=solid];
    enrolment -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="228" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ResearchSubject + ResearchStudy</FONT></TD></TR></TABLE>>,
        likec4_id="1qeyxyi",
        style=dashed];
    specimen -> sourcedocument [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reported in pathology</FONT></TD></TR></TABLE>>,
        likec4_id="1i5c8cy",
        style=dotted];
    specimen -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="75" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Specimen</FONT></TD></TR></TABLE>>,
        likec4_id="1a20nmw",
        style=dashed];
    visit -> sourcedocument [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="67" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">captures</FONT></TD></TR></TABLE>>,
        likec4_id="16s30i1",
        style=solid];
    sourcedocument -> extractionrun [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="96" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">processed by</FONT></TD></TR></TABLE>>,
        likec4_id=y704s4,
        style=dashed];
    sourcedocument -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="141" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">DocumentReference</FONT></TD></TR></TABLE>>,
        likec4_id="1a1mn5c",
        style=dashed];
    extractionrun -> aiproposal [arrowhead=vee,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="71" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">produces</FONT></TD></TR></TABLE>>,
        likec4_id=rz80rm,
        style=dashed];
    fhirr4standard -> omopcdmstandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="216" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">T3/T6 derived ETL (loss tracked;<BR/>never operational input)</FONT></TD></TR></TABLE>>,
        likec4_id=s995pq,
        style=dashed];
    fhirr4standard -> cdiscstandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="228" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">T5/T7 derived SDTM / ODM export</FONT></TD></TR></TABLE>>,
        likec4_id="1sn066f",
        style=dashed];
    aiproposal -> evidencespan [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="87" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">grounded in</FONT></TD></TR></TABLE>>,
        likec4_id=ztlo5t,
        style=dotted];
    aiproposal -> ecrffield [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="56" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">targets</FONT></TD></TR></TABLE>>,
        likec4_id="1l3b9a",
        style=solid];
    ecrffield -> cdiscstandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="155" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ODM ItemDef / CDASH<BR/>/ Questionnaire.item</FONT></TD></TR></TABLE>>,
        likec4_id="9zm4rj",
        style=dashed];
}
`;case`ontology_standards`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=ontology_standards,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    patient [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Patient</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Pseudonymised individual receiving care<BR/>(e.g. GBM-NL-00x). Direct identifiers stay<BR/>inside the hospital node (Zone Z1).</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.patient",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    condition [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Condition</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Oncology diagnosis, histology, grade, and<BR/>stage (mCODE PrimaryCancerCondition /<BR/>ICD-O-3 / SNOMED CT).</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.condition",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    patient -> condition [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="108" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">diagnosed with</FONT></TD></TR></TABLE>>,
        likec4_id="1obyoui",
        style=solid];
    medicationadmin [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">MedicationAdministration</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Recorded clinical treatment exposure<BR/>(chemotherapy, targeted therapy,<BR/>dose/cycle) rather than self-reported<BR/>medication.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.medicationAdmin",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    patient -> medicationadmin [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="65" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">receives</FONT></TD></TR></TABLE>>,
        likec4_id=gmtwy5,
        style=solid];
    procedure [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Procedure</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Clinical intervention such as surgical<BR/>resection or biopsy linked to study visits<BR/>and specimens.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.procedure",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    patient -> procedure [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="79" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">undergoes</FONT></TD></TR></TABLE>>,
        likec4_id="18k0h6c",
        style=solid];
    consent [color="#853A2D",
        fillcolor="#AC4D39",
        fixedsize=true,
        fontcolor="#FBD3CB",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Consent</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Granular, revocable participant permission<BR/>governing data sharing, purpose, and<BR/>institutional access (enforced by policy<BR/>engine).</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.consent",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    patient -> consent [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="113" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">grants / revokes</FONT></TD></TR></TABLE>>,
        likec4_id="13p4oif",
        style=dashed];
    enrolment [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Enrolment (ResearchSubject)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Association linking a Patient to a Study at<BR/>a Site, tracking screening, enrolment,<BR/>active treatment, and follow-up lifecycle.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.enrolment",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    patient -> enrolment [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="86" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">enrolled via</FONT></TD></TR></TABLE>>,
        likec4_id=l5nonl,
        style=solid];
    sourcedocument [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">SourceDocument</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Clinical free-text or structured report<BR/>(pathology, radiology/MRI, surgery note)<BR/>stored with SHA-256 content hash.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.sourceDocument",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    patient -> sourcedocument [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="93" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">described by</FONT></TD></TR></TABLE>>,
        likec4_id=zyg97,
        style=solid];
    fhirr4standard [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.667,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HL7 FHIR R4 (+<BR/>mCODE / Nictiz zib)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">D9 Canonical Operational Model (DR-01):<BR/>ResearchStudy, ResearchSubject, Patient,<BR/>Questionnaire/Response, Observation,<BR/>Condition, MedicationAdministration,<BR/>Procedure, Specimen,</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.fhirR4Standard",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    patient -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="170" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Patient (pseudonymised)</FONT></TD></TR></TABLE>>,
        likec4_id="1tl9ywh",
        style=dashed];
    provenance [color="#853A2D",
        fillcolor="#AC4D39",
        fixedsize=true,
        fontcolor="#FBD3CB",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Provenance</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Mandatory lineage record capturing<BR/>source document, AI model/prompt<BR/>version, evidence span, and human verifier<BR/>for every derived value.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.provenance",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    observation [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Observation (Verified<BR/>eCRF Value)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Human-verified clinical data point (labs,<BR/>MGMT methylation, KPS, dates) linked to<BR/>source document, coding, and<BR/>provenance.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.observation",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    provenance -> observation [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="124" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records lineage of</FONT></TD></TR></TABLE>>,
        likec4_id="1pvwjrl",
        style=dotted];
    provenance -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="167" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Provenance (mandatory)</FONT></TD></TR></TABLE>>,
        likec4_id="1gsogqj",
        style=dashed];
    auditevent [color="#853A2D",
        fillcolor="#AC4D39",
        fixedsize=true,
        fontcolor="#FBD3CB",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AuditEvent</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Append-only, SHA-256 hash-chained<BR/>operational record of every creation, AI<BR/>proposal, human decision, SDV, sync, and<BR/>export.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.auditEvent",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    auditevent -> consent [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="142" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">hash-chains consent<BR/>&amp; access events</FONT></TD></TR></TABLE>>,
        likec4_id=j12udh,
        style=dashed];
    auditevent -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="167" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AuditEvent (export view)</FONT></TD></TR></TABLE>>,
        likec4_id="10qm7z7",
        style=dashed];
    mappingspec [color="#853A2D",
        fillcolor="#AC4D39",
        fixedsize=true,
        fontcolor="#FBD3CB",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">MappingSpec</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f5b2a3">Semver-versioned transformation<BR/>specification (T1–T7) with pinned code-<BR/>system versions and explicit information-<BR/>loss class (LOSSLESS, LOSSY-<BR/>DOCUMENTED, UNMAPPED,</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.mappingSpec",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    mappingspec -> fhirr4standard [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="225" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">versions T1 profile &amp; IG mappings</FONT></TD></TR></TABLE>>,
        likec4_id=muju5n,
        style=dashed];
    omopcdmstandard [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">OMOP CDM (+ Oncology Ext)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">D9 Derived Observational/Federated View<BR/>(T3/T6): PERSON, VISIT_OCCURRENCE,<BR/>CONDITION_OCCURRENCE,<BR/>MEASUREMENT, OBSERVATION,<BR/>DRUG_EXPOSURE,</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.omopCdmStandard",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    mappingspec -> omopcdmstandard [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="155" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">versions T3/T6 ETL &amp;<BR/>detects concept-0 loss</FONT></TD></TR></TABLE>>,
        likec4_id=zitsrz,
        style=dashed];
    cdiscstandard [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.667,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CDISC (ODM / CDASH<BR/>/ SDTM / ADaM)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">D9 Study Definition (ODM/CDASH) &amp;<BR/>Derived Regulatory Tabulation View<BR/>(T5/T7: SDTM domains DM, AE, MH, LB,<BR/>VS, DS, EX, TU/TR/RS; ADaM deferred to<BR/>post-Phase 1).</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.cdiscStandard",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    mappingspec -> cdiscstandard [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="158" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">versions T5/T7<BR/>ODM/SDTM derivations</FONT></TD></TR></TABLE>>,
        likec4_id="1fxkvie",
        style=dashed];
    terminologystandard [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Terminology Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Pinned clinical vocabularies served via<BR/>FHIR terminology operations: SNOMED<BR/>CT, LOINC, ICD-10, ICD-O-3, NCIt,<BR/>RxNorm/ATC, HGNC/HGVS.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.terminologyStandard",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    condition -> terminologystandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">coded with ICD-O-3 /<BR/>SNOMED CT / ICD-10</FONT></TD></TR></TABLE>>,
        likec4_id=i9q76h,
        style=dashed];
    condition -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="170" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Condition (mCODE<BR/>PrimaryCancerCondition)</FONT></TD></TR></TABLE>>,
        likec4_id=xupub5,
        style=dashed];
    medicationadmin -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="175" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">MedicationAdministration</FONT></TD></TR></TABLE>>,
        likec4_id=w5sx12,
        style=dashed];
    specimen [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Specimen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Biological sample (tumour tissue, biobank<BR/>material) linked to pathology documents<BR/>and biomarker observations.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.specimen",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    procedure -> specimen [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="61" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">collects</FONT></TD></TR></TABLE>>,
        likec4_id="1br4val",
        style=solid];
    procedure -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="77" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Procedure</FONT></TD></TR></TABLE>>,
        likec4_id=a7903z,
        style=dashed];
    ecrffield [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">EcrfField</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Versioned study data element definition<BR/>carrying value type, terminology binding,<BR/>and CDISC ODM/CDASH/SDTM metadata.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.ecrfField",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    observation -> ecrffield [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="86" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">instantiates</FONT></TD></TR></TABLE>>,
        likec4_id="1rllnx4",
        style=solid];
    observation -> terminologystandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="169" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">coded with SNOMED CT<BR/>/ LOINC / ICD-O-3 / NCIt</FONT></TD></TR></TABLE>>,
        likec4_id=omn1go,
        style=dashed];
    observation -> sourcedocument [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="92" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">derivedFrom</FONT></TD></TR></TABLE>>,
        likec4_id=u5ie8q,
        style=dotted];
    observation -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="162" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Observation +<BR/>QuestionnaireResponse</FONT></TD></TR></TABLE>>,
        likec4_id="1scyg0",
        style=dashed];
    consent -> enrolment [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="179" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">scopes permitted data use</FONT></TD></TR></TABLE>>,
        likec4_id="1unh9t8",
        style=dashed];
    consent -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="64" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Consent</FONT></TD></TR></TABLE>>,
        likec4_id="1tyuwdo",
        style=dashed];
    specimen -> sourcedocument [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reported in pathology</FONT></TD></TR></TABLE>>,
        likec4_id="1i5c8cy",
        style=dotted];
    specimen -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="75" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Specimen</FONT></TD></TR></TABLE>>,
        likec4_id="1a20nmw",
        style=dashed];
    ecrffield -> cdiscstandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="155" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ODM ItemDef / CDASH<BR/>/ Questionnaire.item</FONT></TD></TR></TABLE>>,
        likec4_id="9zm4rj",
        style=dashed];
    enrolment -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="228" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ResearchSubject + ResearchStudy</FONT></TD></TR></TABLE>>,
        likec4_id="1qeyxyi",
        style=dashed];
    sourcedocument -> fhirr4standard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="141" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">DocumentReference</FONT></TD></TR></TABLE>>,
        likec4_id="1a1mn5c",
        style=dashed];
    fhirr4standard -> omopcdmstandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="216" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">T3/T6 derived ETL (loss tracked;<BR/>never operational input)</FONT></TD></TR></TABLE>>,
        likec4_id=s995pq,
        style=dashed];
    fhirr4standard -> cdiscstandard [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="228" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">T5/T7 derived SDTM / ODM export</FONT></TD></TR></TABLE>>,
        likec4_id="1sn066f",
        style=dashed];
}
`;case`c4_l1_context`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c4_l1_context,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    researchnurse [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Coordinator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI proposals in UI-005 (Accept,<BR/>Correct, Reject, Defer), manages<BR/>participant screening/enrolment, triggers<BR/>FHIR sync and AI runs, closes queries, and<BR/>exports verified data.</FONT></TD></TR></TABLE>>,
        likec4_id=researchNurse,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Yamicc Clinical<BR/>Research Platform</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">AI-native clinical oncology research data<BR/>platform (Demo v3). Combines FHIR R4<BR/>ingestion, pseudonymization, source-<BR/>grounded AI extraction with human<BR/>verification (UI-005), tamper-evident</FONT></TD></TR></TABLE>>,
        likec4_id=yamicc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    researchnurse -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="156" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Reviews AI proposals,<BR/>manages participants,<BR/>triggers sync &amp; exports</FONT></TD></TR></TABLE>>,
        likec4_id="10oz08g",
        minlen=1,
        style=solid];
    principalinvestigator [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study KPIs and enrolment,<BR/>reviews AI proposals, opens and closes<BR/>data queries, inspects audit trail<BR/>verification, and exports verified datasets.</FONT></TD></TR></TABLE>>,
        likec4_id=principalInvestigator,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    principalinvestigator -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="171" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Oversees study KPIs,<BR/>reviews proposals, opens<BR/>queries, exports data</FONT></TD></TR></TABLE>>,
        likec4_id=hjkywh,
        minlen=1,
        style=solid];
    clinicalmonitor [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Clinical Monitor (CRA)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Performs source data verification (SDV),<BR/>opens and closes data queries, and<BR/>inspects the hash-chained audit trail.<BR/>Read-only for AI proposal review.</FONT></TD></TR></TABLE>>,
        likec4_id=clinicalMonitor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    clinicalmonitor -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="164" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Performs SDV, manages<BR/>queries, verifies audit<BR/>chain (read-only review)</FONT></TD></TR></TABLE>>,
        likec4_id=cyu0et,
        minlen=1,
        style=solid];
    studyadmin [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study / Platform Admin</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Operates the local/hybrid stack, seeds<BR/>synthetic study definitions, monitors FHIR<BR/>integration runs, and verifies platform<BR/>health.</FONT></TD></TR></TABLE>>,
        likec4_id=studyAdmin,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    studyadmin -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="204" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Operates stack, seeds studies,<BR/>monitors FHIR integrations</FONT></TD></TR></TABLE>>,
        likec4_id="1s9eq8m",
        minlen=1,
        style=solid];
    hospitalehr [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Hospital clinical source systems (e.g.<BR/>ChipSoft HiX, Epic, lab, pathology, PACS).<BR/>Read-only source of FHIR R4, HL7v2, CSV,<BR/>and clinical documents; Yamicc never<BR/>writes back to the EHR.</FONT></TD></TR></TABLE>>,
        likec4_id=hospitalEhr,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    hospitalehr -> yamicc [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="166" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Provides clinical records<BR/>&amp; documents (FHIR R4 /<BR/>HL7v2 / CSV, read-only)</FONT></TD></TR></TABLE>>,
        likec4_id=zdnrel,
        minlen=1,
        style=dotted];
    ollamaruntime [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Ollama · localhost:11434 · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Local open-weight LLM server running on-<BR/>machine with JSON-schema constrained<BR/>output (temperature 0, seed 42). Zero<BR/>external network egress.</FONT></TD></TR></TABLE>>,
        likec4_id=ollamaRuntime,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc -> ollamaruntime [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="204" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Requests local structured<BR/>extraction (no external egress)</FONT></TD></TR></TABLE>>,
        likec4_id="3slu94",
        minlen=1,
        style=dashed];
    externaledc [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Sponsor / External EDC</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">External clinical trial EDC or sponsor<BR/>repository (e.g. REDCap, OpenClinica,<BR/>Castor, LogiqSuite) receiving verified<BR/>CDISC ODM 1.3.2 XML and FHIR R4<BR/>Bundles.</FONT></TD></TR></TABLE>>,
        likec4_id=externalEdc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc -> externaledc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="189" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Exports verified CDISC ODM<BR/>XML &amp; FHIR R4 Bundles</FONT></TD></TR></TABLE>>,
        likec4_id="1pn4kjt",
        minlen=1,
        style=solid];
    terminologysources [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Standard Terminologies</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Clinical coding systems referenced in<BR/>eCRF fields and mappings: SNOMED CT,<BR/>LOINC, ICD-10, ICD-O-3, NCIt,<BR/>RxNorm/ATC, HGNC/HGVS.</FONT></TD></TR></TABLE>>,
        likec4_id=terminologySources,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc -> terminologysources [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="177" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Validates and maps coded<BR/>clinical values (SNOMED,<BR/>LOINC, ICD-O-3, NCIt)</FONT></TD></TR></TABLE>>,
        likec4_id="6pr8hv",
        minlen=1,
        style=dotted];
}
`;case`c4_l2_containers`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c4_l2_containers,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_yamicc {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>YAMICC CLINICAL RESEARCH PLATFORM</B></FONT>>,
            likec4_depth=1,
            likec4_id=yamicc,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        flutterapp [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            group=yamicc,
            height=2.75,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Flutter Web App</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Flutter / Dart · :8080 (app/lib)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Role-aware clinical research workspace<BR/>(Synthetic banner, Dashboard,<BR/>Participants, AI Review UI-005, Audit,<BR/>Integrations, AI Quality, Export). Talks<BR/>exclusively to the Backend API.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        aiworker [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            group=yamicc,
            height=2.389,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Extraction Worker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">Python process · python -m app.ai</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Isolated worker process authenticated<BR/>with role "service". Holds zero database<BR/>credentials; polls queued runs, extracts<BR/>proposals with evidence spans, and<BR/>posts them back via REST.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.aiWorker",
            likec4_level=1,
            margin="0.278,0.223",
            width=4.445];
        backendapi [fixedsize=true,
            group=yamicc,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI Backend API</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Python / FastAPI / uvicorn · :8000 (backend/app)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">System-of-record application API owning<BR/>authentication, server-side RBAC, review<BR/>state transitions, evidence-span<BR/>validation, FHIR ingest/pseudonymization,<BR/>verified-only export, and the hash-chained</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        hapifhir [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=yamicc,
            height=2.556,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR JPA R4</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker-</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Local FHIR R4 server seeded by fhir-<BR/>seed/load.py to simulate a hospital FHIR<BR/>endpoint and receive exported<BR/>QuestionnaireResponse/Observation/Prov<BR/>enance bundles.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.hapiFhir",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        postgresdb [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=yamicc,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">PostgreSQL 16</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">postgres:16 · 127.0.0.1:5433 (docker-</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Relational system of record hosting the<BR/>yammic operational/audit database (least-<BR/>privilege yammic_app role) and the hapi<BR/>database for HAPI FHIR.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgresDb",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
    }
    researchnurse [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Coordinator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI proposals in UI-005 (Accept,<BR/>Correct, Reject, Defer), manages<BR/>participant screening/enrolment, triggers<BR/>FHIR sync and AI runs, closes queries, and<BR/>exports verified data.</FONT></TD></TR></TABLE>>,
        likec4_id=researchNurse,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    researchnurse -> flutterapp [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="195" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses web workspace (:8080)</FONT></TD></TR></TABLE>>,
        likec4_id=aryplj,
        minlen=1,
        style=solid];
    principalinvestigator [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study KPIs and enrolment,<BR/>reviews AI proposals, opens and closes<BR/>data queries, inspects audit trail<BR/>verification, and exports verified datasets.</FONT></TD></TR></TABLE>>,
        likec4_id=principalInvestigator,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    principalinvestigator -> flutterapp [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="195" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses web workspace (:8080)</FONT></TD></TR></TABLE>>,
        likec4_id=v9fkxi,
        minlen=1,
        style=solid];
    clinicalmonitor [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Clinical Monitor (CRA)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Performs source data verification (SDV),<BR/>opens and closes data queries, and<BR/>inspects the hash-chained audit trail.<BR/>Read-only for AI proposal review.</FONT></TD></TR></TABLE>>,
        likec4_id=clinicalMonitor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    clinicalmonitor -> flutterapp [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="172" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses web workspace<BR/>(:8080, read-only review)</FONT></TD></TR></TABLE>>,
        likec4_id=w6f82,
        minlen=1,
        style=solid];
    studyadmin [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study / Platform Admin</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Operates the local/hybrid stack, seeds<BR/>synthetic study definitions, monitors FHIR<BR/>integration runs, and verifies platform<BR/>health.</FONT></TD></TR></TABLE>>,
        likec4_id=studyAdmin,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    studyadmin -> flutterapp [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="223" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Monitors integrations &amp; AI quality</FONT></TD></TR></TABLE>>,
        likec4_id="1ahb06p",
        minlen=1,
        style=solid];
    hospitalehr [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Hospital clinical source systems (e.g.<BR/>ChipSoft HiX, Epic, lab, pathology, PACS).<BR/>Read-only source of FHIR R4, HL7v2, CSV,<BR/>and clinical documents; Yamicc never<BR/>writes back to the EHR.</FONT></TD></TR></TABLE>>,
        likec4_id=hospitalEhr,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    hospitalehr -> hapifhir [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="231" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Simulates hospital FHIR R4 source<BR/>feed (fhir-seed/load.py, TB3)</FONT></TD></TR></TABLE>>,
        likec4_id=yjgbau,
        minlen=1,
        style=dotted];
    flutterapp -> backendapi [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="169" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">REST + SSE (Bearer JWT,<BR/>camelCase JSON, TB1)</FONT></TD></TR></TABLE>>,
        likec4_id=o8i2rj,
        style=solid,
        weight=2];
    aiworker -> backendapi [arrowhead=vee,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="195" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Polls queued runs, reads<BR/>docs, posts span-checked<BR/>proposals (service JWT, TB4)</FONT></TD></TR></TABLE>>,
        likec4_id="1ui1u7c",
        style=dashed,
        weight=2];
    ollamaruntime [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Ollama · localhost:11434 · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Local open-weight LLM server running on-<BR/>machine with JSON-schema constrained<BR/>output (temperature 0, seed 42). Zero<BR/>external network egress.</FONT></TD></TR></TABLE>>,
        likec4_id=ollamaRuntime,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    aiworker -> ollamaruntime [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="227" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">POST /api/chat (qwen2.5:7b-<BR/>instruct, JSON schema, local only)</FONT></TD></TR></TABLE>>,
        likec4_id="19rnlg8",
        minlen=1,
        style=dashed];
    backendapi -> hapifhir [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="186" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Pulls clinical FHIR<BR/>resources &amp; pushes verified<BR/>export bundles (FHIR R4)</FONT></TD></TR></TABLE>>,
        likec4_id="1dbsws3",
        style=solid,
        weight=2];
    externaledc [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Sponsor / External EDC</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">External clinical trial EDC or sponsor<BR/>repository (e.g. REDCap, OpenClinica,<BR/>Castor, LogiqSuite) receiving verified<BR/>CDISC ODM 1.3.2 XML and FHIR R4<BR/>Bundles.</FONT></TD></TR></TABLE>>,
        likec4_id=externalEdc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    backendapi -> externaledc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="229" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Streams verified CDISC ODM 1.3.2<BR/>XML &amp; FHIR R4 Bundles (TB6)</FONT></TD></TR></TABLE>>,
        likec4_id="1rb4kwr",
        minlen=1,
        style=solid];
    terminologysources [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Standard Terminologies</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Clinical coding systems referenced in<BR/>eCRF fields and mappings: SNOMED CT,<BR/>LOINC, ICD-10, ICD-O-3, NCIt,<BR/>RxNorm/ATC, HGNC/HGVS.</FONT></TD></TR></TABLE>>,
        likec4_id=terminologySources,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    backendapi -> terminologysources [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="133" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Maps and validates<BR/>field terminologies</FONT></TD></TR></TABLE>>,
        likec4_id=guavkh,
        minlen=1,
        style=dotted];
    backendapi -> postgresdb [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Reads/writes operational,<BR/>ingest &amp; append-only audit<BR/>tables (psycopg, TB5)</FONT></TD></TR></TABLE>>,
        likec4_id="15o9eqz",
        style=solid,
        weight=2];
    hapifhir -> postgresdb [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="175" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Persists FHIR R4<BR/>resources (JDBC, db hapi)</FONT></TD></TR></TABLE>>,
        likec4_id="1h3cyxe",
        style=solid,
        weight=2];
}
`;case`c4_l3_backend`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c4_l3_backend,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_backendapi {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>FASTAPI BACKEND API</B></FONT>>,
            likec4_depth=1,
            likec4_id="yamicc.backendApi",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        apigateway [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI App &amp;<BR/>OpenAPI Contract</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/main.py, schemas.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Entry point wiring routers, CORS<BR/>middleware, camelCase Pydantic<BR/>schemas, and committed<BR/>backend/openapi.json contract.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.apiGateway",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        authsecurity [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Auth &amp; RBAC Security</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/security.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">PBKDF2 password hashing, HS256 JWT<BR/>(8h), and server-side role enforcement for<BR/>nurse, pi, monitor, and service accounts.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.authSecurity",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        studyreviewrouter [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study, Review &amp; Query Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Handles /studies/{id}/dashboard,<BR/>/participants, /ecrf,<BR/>/extractions/{eid}/decision<BR/>(Accept/Correct/Reject/Defer), monitor-<BR/>only /sdv, /queries, and SSE</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.studyReviewRouter",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        fhiringest [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Ingest &amp; Pseudonymizer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/routes.py, sync.py, fhir.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Pulls Patient, Condition, Observation,<BR/>Procedure, MedicationRequest,<BR/>MedicationStatement,<BR/>MedicationAdministration, Medication,<BR/>DocumentReference, DiagnosticReport</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.fhirIngest",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        exportengine [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ODM &amp; FHIR Export Engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/export/routes.py, odm.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Exports verified eCRF values only (never<BR/>unverified AI proposals) as XSD-validated<BR/>CDISC ODM 1.3.2 XML and FHIR R4<BR/>QuestionnaireResponse/Observation/Prov<BR/>enance Bundles.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.exportEngine",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        aiorchestrator [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Run Queue &amp; Span Validator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/routes.py, span.py, registry.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Queues extraction runs, serves prompt<BR/>registry (extract_v1..v4) and eval metrics,<BR/>and enforces HTTP 422 evidence-span<BR/>matching against stored source_document<BR/>text.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.aiOrchestrator",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        auditledger [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Ledger</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Appends canonical JSON events under<BR/>pg_advisory_xact_lock with SHA-256<BR/>chaining (prev_hash -&gt; hash) and verifies<BR/>full chain integrity via GET /audit/verify.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.auditLedger",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        dbaccess [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Database &amp; Migration Layer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/db.py, seed.py, devpg.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">psycopg3 connection management using<BR/>least-privilege yammic_app role, SQL<BR/>migrations (001..003), synthetic study<BR/>seeder, and embedded Postgres fallback.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.dbAccess",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_postgresdb {
        graph [color="#2d333d",
            fillcolor="#3e4651",
            label=<<FONT POINT-SIZE="11" COLOR="#cbd5e1b3"><B>POSTGRESQL 16</B></FONT>>,
            likec4_depth=1,
            likec4_id="yamicc.postgresDb",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        auditchainstore [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Append-Only Audit Chain</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Hash-chained audit_event table protected<BR/>by PostgreSQL triggers blocking UPDATE,<BR/>DELETE, and TRUNCATE, with optional off-<BR/>DB head-hash anchor.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgresDb.auditChainStore",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        yammicoperationaldb [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational &amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">001_init.sql · study, site, app_user, participant,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Stores study metadata, participants, visits,<BR/>source documents, AI extraction<BR/>runs/proposals, human review history,<BR/>verified eCRF values, and data queries.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgresDb.yammicOperationalDb",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        ingestpseudodb [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Ingest &amp; Pseudonym Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">002_ingest.sql · fhir_sync_run, pseudonym_map,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Tracks FHIR synchronization runs, local-<BR/>to-pseudonym ID mappings, and ingested<BR/>FHIR clinical facts.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgresDb.ingestPseudoDb",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        hapibackingdb [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR Backing DB</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">PostgreSQL database "hapi" (role hapi)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Dedicated database schema backing HAPI<BR/>FHIR JPA R4 resource storage.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgresDb.hapiBackingDb",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
    }
    flutterapp [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.75,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Flutter Web App</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Flutter / Dart · :8080 (app/lib)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Role-aware clinical research workspace<BR/>(Synthetic banner, Dashboard,<BR/>Participants, AI Review UI-005, Audit,<BR/>Integrations, AI Quality, Export). Talks<BR/>exclusively to the Backend API.</FONT></TD></TR></TABLE>>,
        likec4_id="yamicc.flutterApp",
        likec4_level=0,
        margin="0.278,0.306",
        width=4.445];
    flutterapp -> apigateway [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="209" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">HTTP REST + SSE (Bearer JWT)</FONT></TD></TR></TABLE>>,
        likec4_id="1dsyk1d",
        minlen=1,
        style=solid];
    aiworker [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.389,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Extraction Worker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">Python process · python -m app.ai</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Isolated worker process authenticated<BR/>with role "service". Holds zero database<BR/>credentials; polls queued runs, extracts<BR/>proposals with evidence spans, and<BR/>posts them back via REST.</FONT></TD></TR></TABLE>>,
        likec4_id="yamicc.aiWorker",
        likec4_level=0,
        margin="0.278,0.223",
        width=4.445];
    aiworker -> apigateway [arrowhead=vee,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="225" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Polls /runs, fetches /documents &amp;<BR/>/ecrf, posts /runs/{id}/extractions</FONT></TD></TR></TABLE>>,
        likec4_id="6iyjk6",
        minlen=1,
        style=dashed];
    apigateway -> authsecurity [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Authenticates JWT<BR/>&amp; enforces RBAC</FONT></TD></TR></TABLE>>,
        likec4_id="11bapec",
        minlen=1,
        style=solid,
        weight=2];
    apigateway -> studyreviewrouter [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="176" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes core study, review,<BR/>SDV &amp; query endpoints</FONT></TD></TR></TABLE>>,
        likec4_id=zx3lhw,
        style=solid,
        weight=2];
    apigateway -> fhiringest [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="178" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /integrations/fhir/*</FONT></TD></TR></TABLE>>,
        likec4_id=agsfb1,
        style=solid,
        weight=2];
    apigateway -> exportengine [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="217" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /studies/{id}/export/odm<BR/>&amp; /participants/{id}/export/fhir*</FONT></TD></TR></TABLE>>,
        likec4_id=mcmzls,
        style=solid,
        weight=3];
    apigateway -> aiorchestrator [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="169" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /ai/* and<BR/>/participants/{id}/extract</FONT></TD></TR></TABLE>>,
        likec4_id=dbxv70,
        style=solid,
        weight=3];
    studyreviewrouter -> aiorchestrator [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="190" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Validates evidence spans on<BR/>POST /runs/{id}/extractions</FONT></TD></TR></TABLE>>,
        likec4_id="1b8o9o2",
        style=solid,
        weight=3];
    studyreviewrouter -> auditledger [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="168" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Logs extraction.decision,<BR/>ecrf.value_set/cleared,<BR/>SDV &amp; query events</FONT></TD></TR></TABLE>>,
        likec4_id=uu8o10,
        style=dashed,
        weight=3];
    studyreviewrouter -> dbaccess [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="191" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Reads/writes study,<BR/>participant, ecrf_value,<BR/>review_decision, data_query</FONT></TD></TR></TABLE>>,
        likec4_id=wkeaxi,
        style=solid,
        weight=3];
    fhiringest -> aiorchestrator [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="172" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Queues extraction run for<BR/>newly arrived documents</FONT></TD></TR></TABLE>>,
        likec4_id="1p116yj",
        style=dashed,
        weight=3];
    hapifhir [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.556,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR JPA R4</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker-</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Local FHIR R4 server seeded by fhir-<BR/>seed/load.py to simulate a hospital FHIR<BR/>endpoint and receive exported<BR/>QuestionnaireResponse/Observation/Prov<BR/>enance bundles.</FONT></TD></TR></TABLE>>,
        likec4_id="yamicc.hapiFhir",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    fhiringest -> hapifhir [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="178" HEIGHT="92" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET Patient, Condition,<BR/>Observation, Procedure,<BR/>MedicationRequest,<BR/>MedicationStatement,<BR/>MedicationAdministration,</FONT></TD></TR></TABLE>>,
        likec4_id="6pw48a",
        style=solid];
    fhiringest -> auditledger [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="210" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Logs fhir.sync and ingest events</FONT></TD></TR></TABLE>>,
        likec4_id="901w99",
        style=dashed,
        weight=3];
    fhiringest -> dbaccess [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="178" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Persists pseudonym_map,<BR/>fhir_sync_run, fhir_fact,<BR/>source_document</FONT></TD></TR></TABLE>>,
        likec4_id="1k8iwin",
        style=solid,
        weight=3];
    externaledc [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Sponsor / External EDC</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">External clinical trial EDC or sponsor<BR/>repository (e.g. REDCap, OpenClinica,<BR/>Castor, LogiqSuite) receiving verified<BR/>CDISC ODM 1.3.2 XML and FHIR R4<BR/>Bundles.</FONT></TD></TR></TABLE>>,
        likec4_id=externalEdc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    exportengine -> externaledc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="170" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Generates XSD-validated<BR/>CDISC ODM 1.3.2 XML &amp;<BR/>FHIR R4 Bundles</FONT></TD></TR></TABLE>>,
        likec4_id=jurynz,
        minlen=1,
        style=solid];
    exportengine -> hapifhir [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="201" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">POST verified FHIR R4 Bundle<BR/>(QuestionnaireResponse +<BR/>Provenance)</FONT></TD></TR></TABLE>>,
        likec4_id="1vutsrb",
        style=solid,
        weight=2];
    exportengine -> auditledger [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="144" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Logs export.odm and<BR/>export.fhir events</FONT></TD></TR></TABLE>>,
        likec4_id="19npl80",
        style=dashed,
        weight=3];
    exportengine -> dbaccess [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="169" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Reads verified ecrf_value<BR/>&amp; study metadata only</FONT></TD></TR></TABLE>>,
        likec4_id=tf5sua,
        style=dotted,
        weight=3];
    aiorchestrator -> auditledger [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="231" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Logs extraction.proposed<BR/>(source=ai, model, promptVersion)</FONT></TD></TR></TABLE>>,
        likec4_id="1z0hw9o",
        style=dashed,
        weight=3];
    aiorchestrator -> dbaccess [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="211" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Queues extraction_run &amp; stores<BR/>validated extraction proposals</FONT></TD></TR></TABLE>>,
        likec4_id="1mmzhbi",
        style=solid,
        weight=3];
    terminologysources [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Standard Terminologies</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Clinical coding systems referenced in<BR/>eCRF fields and mappings: SNOMED CT,<BR/>LOINC, ICD-10, ICD-O-3, NCIt,<BR/>RxNorm/ATC, HGNC/HGVS.</FONT></TD></TR></TABLE>>,
        likec4_id=terminologySources,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    aiorchestrator -> terminologysources [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="129" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Resolves clinical<BR/>terminology codes</FONT></TD></TR></TABLE>>,
        likec4_id=qx2fh5,
        minlen=1,
        style=dotted];
    hapifhir -> hapibackingdb [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="188" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Hibernate JPA / JDBC (hapi)</FONT></TD></TR></TABLE>>,
        likec4_id=jlpby9,
        minlen=1,
        style=solid];
    auditledger -> auditchainstore [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="218" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Appends SHA-256 hash-chained<BR/>audit_event under advisory lock</FONT></TD></TR></TABLE>>,
        likec4_id="1jrvodg",
        minlen=1,
        style=solid];
    dbaccess -> yammicoperationaldb [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="215" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">SQL via psycopg3 (yammic_app)</FONT></TD></TR></TABLE>>,
        likec4_id="1vj0dgl",
        minlen=1,
        style=solid];
    dbaccess -> ingestpseudodb [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="215" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">SQL via psycopg3 (yammic_app)</FONT></TD></TR></TABLE>>,
        likec4_id="112n7md",
        minlen=1,
        style=solid];
}
`;case`c4_l3_app`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c4_l3_app,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_flutterapp {
        graph [color="#0b3c57",
            fillcolor="#0d4b6c",
            label=<<FONT POINT-SIZE="11" COLOR="#b6ecf7b3"><B>FLUTTER WEB APP</B></FONT>>,
            likec4_depth=1,
            likec4_id="yamicc.flutterApp",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        appshell [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">App Shell &amp; Design System</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/shell/shell.dart, theme/tokens.dart, ui/*</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Persistent synthetic-data banner,<BR/>responsive sidebar, role/connection status<BR/>pills, offline snapshot banner, and read-<BR/>only monitor banner.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.appShell",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        sessionauth [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Session &amp; Login</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/data/session.dart,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Manages JWT session state, user role<BR/>(nurse/pi/monitor), and read-only offline<BR/>snapshot fallback.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.sessionAuth",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        dashboardscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.75,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Dashboard Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/dashboard/dashboard_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Displays SQL-computed study KPIs:<BR/>enrolment vs target, eCRF completeness,<BR/>AI acceptance rate, needs-attention<BR/>count, open queries, SDV progress, and<BR/>audit count.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.dashboardScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        participantscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.514,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Participants &amp; eCRF Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/participant/participant_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Lists pseudonymised participants (GBM-<BR/>NL-00x), visits, screening/enrolment<BR/>status, source documents, verified eCRF<BR/>values, and monitor SDV actions.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.participantScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        reviewworkspace [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.75,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Review Workspace (UI-005)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/review/review_screen.dart,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Three-column HITL review screen: source<BR/>document with highlighted evidence<BR/>spans, AI proposals with<BR/>confidence/abstention badges, and target<BR/>eCRF field actions (Accept, Correct,</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.reviewWorkspace",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        auditscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Audit Trail Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/audit/audit_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Paginated audit log viewer with<BR/>actor/source/model provenance and one-<BR/>click SHA-256 chain integrity verification.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.auditScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        integrationsscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Integrations Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/integrations/integrations_screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Displays HAPI FHIR connection status,<BR/>sync run history, and triggers live FHIR R4<BR/>synchronization.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.integrationsScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        aiqualityscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.514,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Quality Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/ai_quality/ai_quality_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Shows active AI providers (ollama/rules),<BR/>prompt registry versions with SHA-256<BR/>tags, evaluation metrics, and extraction<BR/>run queue status.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.aiQualityScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        exportscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.514,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Export Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/export/export_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Downloads verified-only CDISC ODM 1.3.2<BR/>XML per study and FHIR R4 Bundles per<BR/>participant, or pushes verified bundles to<BR/>HAPI FHIR.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.exportScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        apiclient [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">API &amp; SSE Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/api/api.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Typed REST client (Bearer JWT,<BR/>camelCase JSON) and EventSource SSE<BR/>subscriber for extraction run progress.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.apiClient",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_backendapi {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>FASTAPI BACKEND API</B></FONT>>,
            likec4_depth=1,
            likec4_id="yamicc.backendApi",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        apigateway [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI App &amp;<BR/>OpenAPI Contract</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/main.py, schemas.py,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Entry point wiring routers, CORS<BR/>middleware, camelCase Pydantic<BR/>schemas, and committed<BR/>backend/openapi.json contract.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.apiGateway",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    researchnurse [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Coordinator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI proposals in UI-005 (Accept,<BR/>Correct, Reject, Defer), manages<BR/>participant screening/enrolment, triggers<BR/>FHIR sync and AI runs, closes queries, and<BR/>exports verified data.</FONT></TD></TR></TABLE>>,
        likec4_id=researchNurse,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    researchnurse -> appshell [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        lhead=cluster_flutterapp,
        likec4_id=aryplj,
        minlen=1,
        style=solid,
        xlabel=<<TABLE FIXEDSIZE="TRUE" WIDTH="195" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses web workspace (:8080)</FONT></TD></TR></TABLE>>];
    principalinvestigator [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study KPIs and enrolment,<BR/>reviews AI proposals, opens and closes<BR/>data queries, inspects audit trail<BR/>verification, and exports verified datasets.</FONT></TD></TR></TABLE>>,
        likec4_id=principalInvestigator,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    principalinvestigator -> appshell [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        lhead=cluster_flutterapp,
        likec4_id=v9fkxi,
        minlen=1,
        style=solid,
        xlabel=<<TABLE FIXEDSIZE="TRUE" WIDTH="195" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses web workspace (:8080)</FONT></TD></TR></TABLE>>];
    clinicalmonitor [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Clinical Monitor (CRA)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Performs source data verification (SDV),<BR/>opens and closes data queries, and<BR/>inspects the hash-chained audit trail.<BR/>Read-only for AI proposal review.</FONT></TD></TR></TABLE>>,
        likec4_id=clinicalMonitor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    clinicalmonitor -> appshell [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        lhead=cluster_flutterapp,
        likec4_id=w6f82,
        minlen=1,
        style=solid,
        xlabel=<<TABLE FIXEDSIZE="TRUE" WIDTH="172" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses web workspace<BR/>(:8080, read-only review)</FONT></TD></TR></TABLE>>];
    studyadmin [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study / Platform Admin</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Operates the local/hybrid stack, seeds<BR/>synthetic study definitions, monitors FHIR<BR/>integration runs, and verifies platform<BR/>health.</FONT></TD></TR></TABLE>>,
        likec4_id=studyAdmin,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    studyadmin -> appshell [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        lhead=cluster_flutterapp,
        likec4_id="1ahb06p",
        minlen=1,
        style=solid,
        xlabel=<<TABLE FIXEDSIZE="TRUE" WIDTH="223" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Monitors integrations &amp; AI quality</FONT></TD></TR></TABLE>>];
    appshell -> sessionauth [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="144" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Reads role, auth<BR/>state, and offline flag</FONT></TD></TR></TABLE>>,
        likec4_id="31r5sz",
        style=solid];
    appshell -> dashboardscreen [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="65" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /</FONT></TD></TR></TABLE>>,
        likec4_id=s5c6t9,
        style=solid];
    appshell -> participantscreen [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="140" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /participants</FONT></TD></TR></TABLE>>,
        likec4_id=u3o84m,
        style=solid];
    appshell -> reviewworkspace [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="106" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /review</FONT></TD></TR></TABLE>>,
        likec4_id="16acnai",
        style=solid];
    appshell -> auditscreen [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="97" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /audit</FONT></TD></TR></TABLE>>,
        likec4_id=jv8n04,
        style=solid];
    appshell -> integrationsscreen [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="140" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /integrations</FONT></TD></TR></TABLE>>,
        likec4_id=uaua5w,
        style=solid];
    appshell -> aiqualityscreen [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="124" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /ai-quality</FONT></TD></TR></TABLE>>,
        likec4_id="1oloz4s",
        style=solid];
    appshell -> exportscreen [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="106" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Routes /export</FONT></TD></TR></TABLE>>,
        likec4_id="7hujvh",
        style=solid];
    sessionauth -> apiclient [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="181" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">POST /auth/login, GET /me</FONT></TD></TR></TABLE>>,
        likec4_id=h67asd,
        style=solid,
        weight=3];
    dashboardscreen -> apiclient [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="191" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /studies/{id}/dashboard</FONT></TD></TR></TABLE>>,
        likec4_id="14wjojn",
        style=solid,
        weight=3];
    participantscreen -> apiclient [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="162" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /participants, /ecrf,<BR/>POST /sdv, /extract</FONT></TD></TR></TABLE>>,
        likec4_id="8c2j2w",
        style=solid,
        weight=3];
    reviewworkspace -> apiclient [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /extractions,<BR/>/documents, POST /decision,<BR/>SSE /runs/{id}/events</FONT></TD></TR></TABLE>>,
        likec4_id="11hmi1g",
        style=solid,
        weight=3];
    auditscreen -> apiclient [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="193" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /audit, GET /audit/verify</FONT></TD></TR></TABLE>>,
        likec4_id="1otzr62",
        style=solid,
        weight=3];
    integrationsscreen -> apiclient [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /integrations, POST<BR/>/integrations/fhir/sync</FONT></TD></TR></TABLE>>,
        likec4_id=vdvhu2,
        style=solid,
        weight=3];
    aiqualityscreen -> apiclient [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="149" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /ai/providers,<BR/>/prompts, /eval, /runs</FONT></TD></TR></TABLE>>,
        likec4_id=jbkxk2,
        style=solid,
        weight=3];
    exportscreen -> apiclient [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="203" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /export/odm, /export/fhir,<BR/>POST /export/fhir/push</FONT></TD></TR></TABLE>>,
        likec4_id=bbhpb7,
        style=solid,
        weight=3];
    apiclient -> apigateway [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="209" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">HTTP REST + SSE (Bearer JWT)</FONT></TD></TR></TABLE>>,
        likec4_id="1vncbum",
        minlen=1,
        style=solid];
}
`;case`deployment_demo`:return`digraph {
  likec4_viewId = "deployment_demo";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "TB";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.806;
  ranksep = 1.806;
  pad = 0.209;
  fontname = "Arial";
  newrank = true;
  clusterrank = "global";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "aiworker" [
    likec4_id = "localWorkstation.tb4AiZone.aiWorkerHost.aiWorker";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Extraction Worker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">Python process · python -m app.ai</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Isolated worker process authenticated<BR/>with role "service". Holds zero database<BR/>credentials; polls queued runs, extracts<BR/>proposals with evidence spans, and<BR/>posts them back via REST.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.223";
    width = 4.445;
    height = 2.389;
    fixedsize = true;
    fillcolor = "#A35829";
    fontcolor = "#FFE0C2";
    color = "#7E451D";
  ];
  "flutterapp" [
    likec4_id = "localWorkstation.tb1BrowserZone.flutterHost.flutterApp";
    likec4_level = 1;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Flutter Web App</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Flutter / Dart · :8080 (app/lib)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Role-aware clinical research workspace<BR/>(Synthetic banner, Dashboard,<BR/>Participants, AI Review UI-005, Audit,<BR/>Integrations, AI Quality, Export). Talks<BR/>exclusively to the Backend API.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.75;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "hospitalehr" [
    likec4_id = "localWorkstation.tb3Tb6External.hospitalSite.hospitalEhr";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Hospital clinical source systems (e.g.<BR/>ChipSoft HiX, Epic, lab, pathology, PACS).<BR/>Read-only source of FHIR R4, HL7v2, CSV,<BR/>and clinical documents; Yamicc never<BR/>writes back to the EHR.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "ollamaruntime" [
    likec4_id = "localWorkstation.tb4AiZone.ollamaHost.ollamaRuntime";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Ollama · localhost:11434 · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Local open-weight LLM server running on-<BR/>machine with JSON-schema constrained<BR/>output (temperature 0, seed 42). Zero<BR/>external network egress.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "backendapi" [
    likec4_id = "localWorkstation.tb5AppZone.uvicornHost.backendApi";
    likec4_level = 1;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI Backend API</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Python / FastAPI / uvicorn · :8000 (backend/app)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">System-of-record application API owning<BR/>authentication, server-side RBAC, review<BR/>state transitions, evidence-span<BR/>validation, FHIR ingest/pseudonymization,<BR/>verified-only export, and the hash-chained</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
  ];
  "hapifhir" [
    likec4_id = "localWorkstation.composeNet.hapiContainer.hapiFhir";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR JPA R4</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker-</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Local FHIR R4 server seeded by fhir-<BR/>seed/load.py to simulate a hospital FHIR<BR/>endpoint and receive exported<BR/>QuestionnaireResponse/Observation/Prov<BR/>enance bundles.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.556;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
    penwidth = 2;
    shape = "cylinder";
  ];
  "externaledc" [
    likec4_id = "localWorkstation.tb3Tb6External.sponsorEdc.externalEdc";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Sponsor / External EDC</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">External clinical trial EDC or sponsor<BR/>repository (e.g. REDCap, OpenClinica,<BR/>Castor, LogiqSuite) receiving verified<BR/>CDISC ODM 1.3.2 XML and FHIR R4<BR/>Bundles.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "postgresdb" [
    likec4_id = "localWorkstation.composeNet.postgresContainer.postgresDb";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">PostgreSQL 16</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">postgres:16 · 127.0.0.1:5433 (docker-</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Relational system of record hosting the<BR/>yammic operational/audit database (least-<BR/>privilege yammic_app role) and the hapi<BR/>database for HAPI FHIR.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  subgraph "cluster_tb4aizone" {
    likec4_id = "localWorkstation.tb4AiZone";
    likec4_level = 0;
    likec4_depth = 2;
    fillcolor = "#573027";
    color = "#43241f";
    style = "filled";
    margin = 50;
    label = <<FONT POINT-SIZE="11" COLOR="#f5b2a3b3"><B>TB4 · UNTRUSTED AI EXECUTION BOUNDARY (ROLE:</B></FONT>>;
    subgraph "cluster_aiworkerhost" {
      likec4_id = "localWorkstation.tb4AiZone.aiWorkerHost";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#0d4b6c";
      color = "#0b3c57";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#b6ecf7b3"><B>AI EXTRACTION WORKER (PYTHON -M APP.AI)</B></FONT>>;
      "aiworker";
    }
    subgraph "cluster_ollamahost" {
      likec4_id = "localWorkstation.tb4AiZone.ollamaHost";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#0d4b6c";
      color = "#0b3c57";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#b6ecf7b3"><B>OLLAMA RUNTIME (LOCALHOST:11434)</B></FONT>>;
      "ollamaruntime";
    }
  }
  subgraph "cluster_tb1browserzone" {
    likec4_id = "localWorkstation.tb1BrowserZone";
    likec4_level = 0;
    likec4_depth = 1;
    fillcolor = "#603329";
    color = "#4b2720";
    style = "filled";
    margin = 32;
    label = <<FONT POINT-SIZE="11" COLOR="#f5b2a3b3"><B>TB1 · USER &amp; BROWSER BOUNDARY (JWT HS256 / REF:</B></FONT>>;
    "flutterapp";
  }
  subgraph "cluster_tb3tb6external" {
    likec4_id = "localWorkstation.tb3Tb6External";
    likec4_level = 0;
    likec4_depth = 2;
    fillcolor = "#573027";
    color = "#43241f";
    style = "filled";
    margin = 50;
    label = <<FONT POINT-SIZE="11" COLOR="#f5b2a3b3"><B>TB3 / TB6 · EXTERNAL CLINICAL &amp; SPONSOR BOUNDARIES</B></FONT>>;
    subgraph "cluster_hospitalsite" {
      likec4_id = "localWorkstation.tb3Tb6External.hospitalSite";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#3e4651";
      color = "#2d333d";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#cbd5e1b3"><B>HOSPITAL CLINICAL SITE (TB3 READ-ONLY SOURCE)</B></FONT>>;
      "hospitalehr";
    }
    subgraph "cluster_sponsoredc" {
      likec4_id = "localWorkstation.tb3Tb6External.sponsorEdc";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#3e4651";
      color = "#2d333d";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#cbd5e1b3"><B>SPONSOR / EXTERNAL EDC (TB6 EXPORT TARGET)</B></FONT>>;
      "externaledc";
    }
  }
  subgraph "cluster_tb5appzone" {
    likec4_id = "localWorkstation.tb5AppZone";
    likec4_level = 0;
    likec4_depth = 1;
    fillcolor = "#603329";
    color = "#4b2720";
    style = "filled";
    margin = 32;
    label = <<FONT POINT-SIZE="11" COLOR="#f5b2a3b3"><B>ZONE Z3 · OPERATIONAL APPLICATION BOUNDARY (HOST</B></FONT>>;
    "backendapi";
  }
  subgraph "cluster_composenet" {
    likec4_id = "localWorkstation.composeNet";
    likec4_level = 0;
    likec4_depth = 2;
    fillcolor = "#232598";
    color = "#292481";
    style = "filled";
    margin = 50;
    label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>DOCKER COMPOSE NETWORK: YAMMIC-DEMO (TB5 ·</B></FONT>>;
    subgraph "cluster_hapicontainer" {
      likec4_id = "localWorkstation.composeNet.hapiContainer";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#194b9e";
      color = "#1b3d88";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>YAMMIC-HAPI (HAPIPROJECT/HAPI R4 · 127.0.0.1:8090)</B></FONT>>;
      "hapifhir";
    }
    subgraph "cluster_postgrescontainer" {
      likec4_id = "localWorkstation.composeNet.postgresContainer";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#194b9e";
      color = "#1b3d88";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>YAMMIC-POSTGRES (POSTGRES:16 · 127.0.0.1:5433)</B></FONT>>;
      "postgresdb";
    }
  }
  "aiworker" -> "ollamaruntime" [
    likec4_id = "xxa01s";
    style = "dashed";
    weight = 3;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#b45309";
    fontcolor = "#FFE0C2";
    arrowhead = "normal";
  ];
  "hapifhir" -> "postgresdb" [
    likec4_id = "1rcr58v";
    style = "solid";
    weight = 3;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#15803d";
    fontcolor = "#bbfcd3";
    arrowhead = "normal";
  ];
  "flutterapp" -> "backendapi" [
    likec4_id = "1sazvgy";
    style = "solid";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    arrowhead = "normal";
  ];
  "backendapi" -> "postgresdb" [
    likec4_id = "1t4i8nk";
    style = "solid";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#15803d";
    fontcolor = "#bbfcd3";
    arrowhead = "normal";
  ];
  "backendapi" -> "hapifhir" [
    likec4_id = "1ytxj4z";
    style = "solid";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "backendapi" -> "externaledc" [
    likec4_id = "bj9j4f";
    style = "solid";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#15803d";
    fontcolor = "#bbfcd3";
    arrowhead = "normal";
  ];
  "aiworker" -> "backendapi" [
    likec4_id = "1ek1q4y";
    style = "dashed";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#b45309";
    fontcolor = "#FFE0C2";
    arrowhead = "vee";
  ];
  "hospitalehr" -> "hapifhir" [
    likec4_id = "121e5jp";
    style = "dotted";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="231" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Simulates hospital FHIR R4 source<BR/>feed (fhir-seed/load.py, TB3)</FONT></TD></TR></TABLE>>;
    color = "#64748b";
    fontcolor = "#cbd5e1";
    arrowhead = "normal";
  ];
}`;default:throw Error(`Unknown viewId: `+e)}},t=e=>{switch(e){case`index`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2500pt" height="928pt"
 viewBox="0.00 0.00 2500.00 928.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 913.05)">
<!-- researchnurse -->
<g id="node1" class="node">
<title>researchnurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-898 0,-898 0,-718 320.04,-718 320.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="27.18" y="-847" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Coordinator</text>
<text xml:space="preserve" text-anchor="start" x="25.8" y="-824" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI proposals in UI&#45;005 (Accept,</text>
<text xml:space="preserve" text-anchor="start" x="49.98" y="-806" font-family="Arial" font-size="15.00" fill="#cbd5e1">Correct, Reject, Defer), manages</text>
<text xml:space="preserve" text-anchor="start" x="26.2" y="-788" font-family="Arial" font-size="15.00" fill="#cbd5e1">participant screening/enrolment, triggers</text>
<text xml:space="preserve" text-anchor="start" x="15.79" y="-770" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes queries, and</text>
<text xml:space="preserve" text-anchor="start" x="90.4" y="-752" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports verified data.</text>
</g>
<!-- yamicc -->
<g id="node2" class="node">
<title>yamicc</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-539 860,-539 860,-359 1180.04,-359 1180.04,-539"/>
<text xml:space="preserve" text-anchor="start" x="952.23" y="-500" font-family="Arial" font-size="20.00" fill="#eff6ff">Yamicc Clinical</text>
<text xml:space="preserve" text-anchor="start" x="937.21" y="-476" font-family="Arial" font-size="20.00" fill="#eff6ff">Research Platform</text>
<text xml:space="preserve" text-anchor="start" x="885.78" y="-453" font-family="Arial" font-size="15.00" fill="#bfdbfe">AI&#45;native clinical oncology research data</text>
<text xml:space="preserve" text-anchor="start" x="886.65" y="-435" font-family="Arial" font-size="15.00" fill="#bfdbfe">platform (Demo v3). Combines FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="896.2" y="-417" font-family="Arial" font-size="15.00" fill="#bfdbfe">ingestion, pseudonymization, source&#45;</text>
<text xml:space="preserve" text-anchor="start" x="904.12" y="-399" font-family="Arial" font-size="15.00" fill="#bfdbfe">grounded AI extraction with human</text>
<text xml:space="preserve" text-anchor="start" x="900.39" y="-381" font-family="Arial" font-size="15.00" fill="#bfdbfe">verification (UI&#45;005), tamper&#45;evident</text>
</g>
<!-- principalinvestigator -->
<g id="node3" class="node">
<title>principalinvestigator</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-898 430,-898 430,-718 750.04,-718 750.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="478.31" y="-838" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="467.88" y="-815" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study KPIs and enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="458.28" y="-797" font-family="Arial" font-size="15.00" fill="#cbd5e1">reviews AI proposals, opens and closes</text>
<text xml:space="preserve" text-anchor="start" x="484.54" y="-779" font-family="Arial" font-size="15.00" fill="#cbd5e1">data queries, inspects audit trail</text>
<text xml:space="preserve" text-anchor="start" x="452.03" y="-761" font-family="Arial" font-size="15.00" fill="#cbd5e1">verification, and exports verified datasets.</text>
</g>
<!-- clinicalmonitor -->
<g id="node4" class="node">
<title>clinicalmonitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-898 860,-898 860,-718 1180.04,-718 1180.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="921.11" y="-838" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Monitor (CRA)</text>
<text xml:space="preserve" text-anchor="start" x="885.81" y="-815" font-family="Arial" font-size="15.00" fill="#cbd5e1">Performs source data verification (SDV),</text>
<text xml:space="preserve" text-anchor="start" x="901.6" y="-797" font-family="Arial" font-size="15.00" fill="#cbd5e1">opens and closes data queries, and</text>
<text xml:space="preserve" text-anchor="start" x="898.28" y="-779" font-family="Arial" font-size="15.00" fill="#cbd5e1">inspects the hash&#45;chained audit trail.</text>
<text xml:space="preserve" text-anchor="start" x="909.13" y="-761" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only for AI proposal review.</text>
</g>
<!-- studyadmin -->
<g id="node5" class="node">
<title>studyadmin</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-898 1290,-898 1290,-718 1610.04,-718 1610.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="1347.76" y="-838" font-family="Arial" font-size="20.00" fill="#f8fafc">Study / Platform Admin</text>
<text xml:space="preserve" text-anchor="start" x="1322.87" y="-815" font-family="Arial" font-size="15.00" fill="#cbd5e1">Operates the local/hybrid stack, seeds</text>
<text xml:space="preserve" text-anchor="start" x="1312.05" y="-797" font-family="Arial" font-size="15.00" fill="#cbd5e1">synthetic study definitions, monitors FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1326.63" y="-779" font-family="Arial" font-size="15.00" fill="#cbd5e1">integration runs, and verifies platform</text>
<text xml:space="preserve" text-anchor="start" x="1427.5" y="-761" font-family="Arial" font-size="15.00" fill="#cbd5e1">health.</text>
</g>
<!-- hospitalehr -->
<g id="node6" class="node">
<title>hospitalehr</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2040.04,-898 1720,-898 1720,-718 2040.04,-718 2040.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="1810.55" y="-859" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1806.67" y="-835" font-family="Arial" font-size="20.00" fill="#f0f9ff">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="1757.06" y="-812" font-family="Arial" font-size="15.00" fill="#b6ecf7">Hospital clinical source systems (e.g.</text>
<text xml:space="preserve" text-anchor="start" x="1738.29" y="-794" font-family="Arial" font-size="15.00" fill="#b6ecf7">ChipSoft HiX, Epic, lab, pathology, PACS).</text>
<text xml:space="preserve" text-anchor="start" x="1734.13" y="-776" font-family="Arial" font-size="15.00" fill="#b6ecf7">Read&#45;only source of FHIR R4, HL7v2, CSV,</text>
<text xml:space="preserve" text-anchor="start" x="1754.55" y="-758" font-family="Arial" font-size="15.00" fill="#b6ecf7">and clinical documents; Yamicc never</text>
<text xml:space="preserve" text-anchor="start" x="1801.66" y="-740" font-family="Arial" font-size="15.00" fill="#b6ecf7">writes back to the EHR.</text>
</g>
<!-- ollamaruntime -->
<g id="node7" class="node">
<title>ollamaruntime</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="750.04,-180 430,-180 430,0 750.04,0 750.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="469.41" y="-129.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="452.72" y="-108.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">Ollama · localhost:11434 · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="449.52" y="-87.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Local open&#45;weight LLM server running on&#45;</text>
<text xml:space="preserve" text-anchor="start" x="454.55" y="-69.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">machine with JSON&#45;schema constrained</text>
<text xml:space="preserve" text-anchor="start" x="464.95" y="-51.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">output (temperature 0, seed 42). Zero</text>
<text xml:space="preserve" text-anchor="start" x="508.31" y="-33.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">external network egress.</text>
</g>
<!-- externaledc -->
<g id="node8" class="node">
<title>externaledc</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1180.04,-180 860,-180 860,0 1180.04,0 1180.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="913.86" y="-129" font-family="Arial" font-size="20.00" fill="#f0f9ff">Sponsor / External EDC</text>
<text xml:space="preserve" text-anchor="start" x="898.31" y="-106" font-family="Arial" font-size="15.00" fill="#b6ecf7">External clinical trial EDC or sponsor</text>
<text xml:space="preserve" text-anchor="start" x="891.22" y="-88" font-family="Arial" font-size="15.00" fill="#b6ecf7">repository (e.g. REDCap, OpenClinica,</text>
<text xml:space="preserve" text-anchor="start" x="897.46" y="-70" font-family="Arial" font-size="15.00" fill="#b6ecf7">Castor, LogiqSuite) receiving verified</text>
<text xml:space="preserve" text-anchor="start" x="894.98" y="-52" font-family="Arial" font-size="15.00" fill="#b6ecf7">CDISC ODM 1.3.2 XML and FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="990.83" y="-34" font-family="Arial" font-size="15.00" fill="#b6ecf7">Bundles.</text>
</g>
<!-- terminologysources -->
<g id="node9" class="node">
<title>terminologysources</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1610.04,-180 1290,-180 1290,0 1610.04,0 1610.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1343.85" y="-120" font-family="Arial" font-size="20.00" fill="#f0f9ff">Standard Terminologies</text>
<text xml:space="preserve" text-anchor="start" x="1326.22" y="-97" font-family="Arial" font-size="15.00" fill="#b6ecf7">Clinical coding systems referenced in</text>
<text xml:space="preserve" text-anchor="start" x="1310.39" y="-79" font-family="Arial" font-size="15.00" fill="#b6ecf7">eCRF fields and mappings: SNOMED CT,</text>
<text xml:space="preserve" text-anchor="start" x="1345.84" y="-61" font-family="Arial" font-size="15.00" fill="#b6ecf7">LOINC, ICD&#45;10, ICD&#45;O&#45;3, NCIt,</text>
<text xml:space="preserve" text-anchor="start" x="1353.77" y="-43" font-family="Arial" font-size="15.00" fill="#b6ecf7">RxNorm/ATC, HGNC/HGVS.</text>
</g>
<!-- ontology -->
<g id="node10" class="node">
<title>ontology</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-898 2150,-898 2150,-718 2470.04,-718 2470.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="2196.65" y="-812" font-family="Arial" font-size="20.00" fill="#eff6ff">Yamicc Clinical Research</text>
<text xml:space="preserve" text-anchor="start" x="2232.76" y="-788" font-family="Arial" font-size="20.00" fill="#eff6ff">Domain Ontology</text>
</g>
<!-- researchnurse&#45;&gt;yamicc -->
<g id="edge1" class="edge">
<title>researchnurse&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.73,-720.04C395.58,-680.49 488.23,-634.66 574.02,-599 663.57,-561.77 766.05,-527.01 850.18,-500.44"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="850.83,-502.99 857.2,-498.23 849.25,-497.98 850.83,-502.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="574.02,-599 574.02,-658 730.02,-658 730.02,-599 574.02,-599"/>
<text xml:space="preserve" text-anchor="start" x="574.02" y="-644" font-family="Arial" font-size="14.00" fill="#eff5fd">Reviews AI proposals,</text>
<text xml:space="preserve" text-anchor="start" x="574.02" y="-627.2" font-family="Arial" font-size="14.00" fill="#eff5fd">manages participants,</text>
<text xml:space="preserve" text-anchor="start" x="574.02" y="-610.4" font-family="Arial" font-size="14.00" fill="#eff5fd">triggers sync &amp; exports</text>
</g>
<!-- yamicc&#45;&gt;ollamaruntime -->
<g id="edge6" class="edge">
<title>yamicc&#45;&gt;ollamaruntime</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M870.97,-359.2C842.9,-340.45 814.41,-319.97 789.02,-299 748.28,-265.37 707.26,-224.05 673.13,-187.12"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="675.46,-185.77 668.45,-182.03 671.59,-189.32 675.46,-185.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="789.02,-248.5 789.02,-290.5 993.02,-290.5 993.02,-248.5 789.02,-248.5"/>
<text xml:space="preserve" text-anchor="start" x="789.02" y="-276.5" font-family="Arial" font-size="14.00" fill="#ffe0c2">Requests local structured</text>
<text xml:space="preserve" text-anchor="start" x="789.02" y="-259.7" font-family="Arial" font-size="14.00" fill="#ffe0c2">extraction (no external egress)</text>
</g>
<!-- yamicc&#45;&gt;externaledc -->
<g id="edge7" class="edge">
<title>yamicc&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1020.02,-359.29C1020.02,-307.99 1020.02,-243.31 1020.02,-190.31"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1022.65,-190.4 1020.02,-182.9 1017.4,-190.4 1022.65,-190.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1020.02,-248.5 1020.02,-290.5 1209.02,-290.5 1209.02,-248.5 1020.02,-248.5"/>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-276.5" font-family="Arial" font-size="14.00" fill="#bbfcd3">Exports verified CDISC ODM</text>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-259.7" font-family="Arial" font-size="14.00" fill="#bbfcd3">XML &amp; FHIR R4 Bundles</text>
</g>
<!-- yamicc&#45;&gt;terminologysources -->
<g id="edge8" class="edge">
<title>yamicc&#45;&gt;terminologysources</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M1156.23,-359.19C1183.28,-340.13 1211.02,-319.53 1236.02,-299 1277.87,-264.63 1321.23,-223.65 1357.88,-187.19"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1359.52,-189.25 1362.98,-182.1 1355.81,-185.54 1359.52,-189.25"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1297.64,-240 1297.64,-299 1474.64,-299 1474.64,-240 1297.64,-240"/>
<text xml:space="preserve" text-anchor="start" x="1297.64" y="-285" font-family="Arial" font-size="14.00" fill="#cbd5e1">Validates and maps coded</text>
<text xml:space="preserve" text-anchor="start" x="1297.64" y="-268.2" font-family="Arial" font-size="14.00" fill="#cbd5e1">clinical values (SNOMED,</text>
<text xml:space="preserve" text-anchor="start" x="1297.64" y="-251.4" font-family="Arial" font-size="14.00" fill="#cbd5e1">LOINC, ICD&#45;O&#45;3, NCIt)</text>
</g>
<!-- principalinvestigator&#45;&gt;yamicc -->
<g id="edge2" class="edge">
<title>principalinvestigator&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M685.47,-718.08C726.75,-680.5 776.05,-636.79 822.02,-599 843.72,-581.16 867.24,-562.73 890.22,-545.16"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="891.55,-547.46 895.92,-540.82 888.37,-543.28 891.55,-547.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="822.02,-599 822.02,-658 993.02,-658 993.02,-599 822.02,-599"/>
<text xml:space="preserve" text-anchor="start" x="822.02" y="-644" font-family="Arial" font-size="14.00" fill="#eff5fd">Oversees study KPIs,</text>
<text xml:space="preserve" text-anchor="start" x="822.02" y="-627.2" font-family="Arial" font-size="14.00" fill="#eff5fd">reviews proposals, opens</text>
<text xml:space="preserve" text-anchor="start" x="822.02" y="-610.4" font-family="Arial" font-size="14.00" fill="#eff5fd">queries, exports data</text>
</g>
<!-- clinicalmonitor&#45;&gt;yamicc -->
<g id="edge3" class="edge">
<title>clinicalmonitor&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1020.02,-718.29C1020.02,-666.99 1020.02,-602.31 1020.02,-549.31"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1022.65,-549.4 1020.02,-541.9 1017.4,-549.4 1022.65,-549.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1020.02,-599 1020.02,-658 1184.02,-658 1184.02,-599 1020.02,-599"/>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-644" font-family="Arial" font-size="14.00" fill="#eff5fd">Performs SDV, manages</text>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-627.2" font-family="Arial" font-size="14.00" fill="#eff5fd">queries, verifies audit</text>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-610.4" font-family="Arial" font-size="14.00" fill="#eff5fd">chain (read&#45;only review)</text>
</g>
<!-- studyadmin&#45;&gt;yamicc -->
<g id="edge4" class="edge">
<title>studyadmin&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1350.46,-718.25C1307.94,-680.9 1257.5,-637.31 1211.02,-599 1189.63,-581.37 1166.6,-562.94 1144.18,-545.3"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1145.85,-543.27 1138.33,-540.7 1142.61,-547.4 1145.85,-543.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1277.6,-607.5 1277.6,-649.5 1481.6,-649.5 1481.6,-607.5 1277.6,-607.5"/>
<text xml:space="preserve" text-anchor="start" x="1277.6" y="-635.5" font-family="Arial" font-size="14.00" fill="#eff5fd">Operates stack, seeds studies,</text>
<text xml:space="preserve" text-anchor="start" x="1277.6" y="-618.7" font-family="Arial" font-size="14.00" fill="#eff5fd">monitors FHIR integrations</text>
</g>
<!-- hospitalehr&#45;&gt;yamicc -->
<g id="edge5" class="edge">
<title>hospitalehr&#45;&gt;yamicc</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M1738.32,-718.07C1670.64,-678.09 1587.46,-632.48 1509.02,-599 1405.94,-555.01 1285.57,-518.16 1190.05,-492.11"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1190.85,-489.61 1182.92,-490.18 1189.47,-494.68 1190.85,-489.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1624.8,-599 1624.8,-658 1790.8,-658 1790.8,-599 1624.8,-599"/>
<text xml:space="preserve" text-anchor="start" x="1624.8" y="-644" font-family="Arial" font-size="14.00" fill="#cbd5e1">Provides clinical records</text>
<text xml:space="preserve" text-anchor="start" x="1624.8" y="-627.2" font-family="Arial" font-size="14.00" fill="#cbd5e1">&amp; documents (FHIR R4 /</text>
<text xml:space="preserve" text-anchor="start" x="1624.8" y="-610.4" font-family="Arial" font-size="14.00" fill="#cbd5e1">HL7v2 / CSV, read&#45;only)</text>
</g>
</g>
</svg>
`;case`flow_ingest`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3897pt" height="1444pt"
 viewBox="0.00 0.00 3897.00 1444.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1429.05)">
<!-- studyadmin -->
<g id="node1" class="node">
<title>studyadmin</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-760 0,-760 0,-580 320.04,-580 320.04,-760"/>
<text xml:space="preserve" text-anchor="start" x="57.76" y="-700" font-family="Arial" font-size="20.00" fill="#f8fafc">Study / Platform Admin</text>
<text xml:space="preserve" text-anchor="start" x="32.87" y="-677" font-family="Arial" font-size="15.00" fill="#cbd5e1">Operates the local/hybrid stack, seeds</text>
<text xml:space="preserve" text-anchor="start" x="22.05" y="-659" font-family="Arial" font-size="15.00" fill="#cbd5e1">synthetic study definitions, monitors FHIR</text>
<text xml:space="preserve" text-anchor="start" x="36.63" y="-641" font-family="Arial" font-size="15.00" fill="#cbd5e1">integration runs, and verifies platform</text>
<text xml:space="preserve" text-anchor="start" x="137.5" y="-623" font-family="Arial" font-size="15.00" fill="#cbd5e1">health.</text>
</g>
<!-- integrationsscreen -->
<g id="node2" class="node">
<title>integrationsscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="972.55,-760 652.51,-760 652.51,-580 972.55,-580 972.55,-760"/>
<text xml:space="preserve" text-anchor="start" x="725.81" y="-700.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Integrations Screen</text>
<text xml:space="preserve" text-anchor="start" x="674.14" y="-679.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/integrations/integrations_screen</text>
<text xml:space="preserve" text-anchor="start" x="682.48" y="-658.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Displays HAPI FHIR connection status,</text>
<text xml:space="preserve" text-anchor="start" x="671.65" y="-640.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">sync run history, and triggers live FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="758.33" y="-622.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">synchronization.</text>
</g>
<!-- apiclient -->
<g id="node3" class="node">
<title>apiclient</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1696.68,-760 1376.64,-760 1376.64,-580 1696.68,-580 1696.68,-760"/>
<text xml:space="preserve" text-anchor="start" x="1459.96" y="-700.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">API &amp; SSE Client</text>
<text xml:space="preserve" text-anchor="start" x="1483.54" y="-679.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/api/api.dart</text>
<text xml:space="preserve" text-anchor="start" x="1427.46" y="-658.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Typed REST client (Bearer JWT,</text>
<text xml:space="preserve" text-anchor="start" x="1397.85" y="-640.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">camelCase JSON) and EventSource SSE</text>
<text xml:space="preserve" text-anchor="start" x="1410.36" y="-622.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">subscriber for extraction run progress.</text>
</g>
<!-- fhiringest -->
<g id="node4" class="node">
<title>fhiringest</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2410.74,-760 2090.7,-760 2090.7,-580 2410.74,-580 2410.74,-760"/>
<text xml:space="preserve" text-anchor="start" x="2116.22" y="-718.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Ingest &amp; Pseudonymizer</text>
<text xml:space="preserve" text-anchor="start" x="2117.03" y="-697.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/routes.py, sync.py, fhir.py,</text>
<text xml:space="preserve" text-anchor="start" x="2126.48" y="-676.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Pulls Patient, Condition, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="2145.66" y="-658.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Procedure, MedicationRequest,</text>
<text xml:space="preserve" text-anchor="start" x="2178.18" y="-640.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationStatement,</text>
<text xml:space="preserve" text-anchor="start" x="2124.41" y="-622.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationAdministration, Medication,</text>
<text xml:space="preserve" text-anchor="start" x="2120.24" y="-604.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">DocumentReference, DiagnosticReport</text>
</g>
<!-- hospitalehr -->
<g id="node5" class="node">
<title>hospitalehr</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2410.74,-1414 2090.7,-1414 2090.7,-1234 2410.74,-1234 2410.74,-1414"/>
<text xml:space="preserve" text-anchor="start" x="2181.25" y="-1375" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="2177.37" y="-1351" font-family="Arial" font-size="20.00" fill="#f0f9ff">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="2127.76" y="-1328" font-family="Arial" font-size="15.00" fill="#b6ecf7">Hospital clinical source systems (e.g.</text>
<text xml:space="preserve" text-anchor="start" x="2108.98" y="-1310" font-family="Arial" font-size="15.00" fill="#b6ecf7">ChipSoft HiX, Epic, lab, pathology, PACS).</text>
<text xml:space="preserve" text-anchor="start" x="2104.83" y="-1292" font-family="Arial" font-size="15.00" fill="#b6ecf7">Read&#45;only source of FHIR R4, HL7v2, CSV,</text>
<text xml:space="preserve" text-anchor="start" x="2125.24" y="-1274" font-family="Arial" font-size="15.00" fill="#b6ecf7">and clinical documents; Yamicc never</text>
<text xml:space="preserve" text-anchor="start" x="2172.36" y="-1256" font-family="Arial" font-size="15.00" fill="#b6ecf7">writes back to the EHR.</text>
</g>
<!-- hapifhir -->
<g id="node6" class="node">
<title>hapifhir</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M3152.81,-1375.29C3152.81,-1384.52 3081.09,-1392.02 2992.79,-1392.02 2904.49,-1392.02 2832.77,-1384.52 2832.77,-1375.29 2832.77,-1375.29 2832.77,-1224.71 2832.77,-1224.71 2832.77,-1215.48 2904.49,-1207.98 2992.79,-1207.98 3081.09,-1207.98 3152.81,-1215.48 3152.81,-1224.71 3152.81,-1224.71 3152.81,-1375.29 3152.81,-1375.29"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M3152.81,-1375.29C3152.81,-1366.05 3081.09,-1358.56 2992.79,-1358.56 2904.49,-1358.56 2832.77,-1366.05 2832.77,-1375.29"/>
<text xml:space="preserve" text-anchor="start" x="2906.66" y="-1348.8" font-family="Arial" font-size="20.00" fill="#f8fafc">HAPI FHIR JPA R4</text>
<text xml:space="preserve" text-anchor="start" x="2859.82" y="-1327.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2868.99" y="-1306.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">Local FHIR R4 server seeded by fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2858.14" y="-1288.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">seed/load.py to simulate a hospital FHIR</text>
<text xml:space="preserve" text-anchor="start" x="2891.88" y="-1270.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">endpoint and receive exported</text>
<text xml:space="preserve" text-anchor="start" x="2852.3" y="-1252.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">QuestionnaireResponse/Observation/Prov</text>
<text xml:space="preserve" text-anchor="start" x="2937.75" y="-1234.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">enance bundles.</text>
</g>
<!-- ingestpseudodb -->
<g id="node7" class="node">
<title>ingestpseudodb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3152.81,-1033.64C3152.81,-1042.67 3081.09,-1050 2992.79,-1050 2904.49,-1050 2832.77,-1042.67 2832.77,-1033.64 2832.77,-1033.64 2832.77,-886.36 2832.77,-886.36 2832.77,-877.33 2904.49,-870 2992.79,-870 3081.09,-870 3152.81,-877.33 3152.81,-886.36 3152.81,-886.36 3152.81,-1033.64 3152.81,-1033.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3152.81,-1033.64C3152.81,-1024.61 3081.09,-1017.27 2992.79,-1017.27 2904.49,-1017.27 2832.77,-1024.61 2832.77,-1033.64"/>
<text xml:space="preserve" text-anchor="start" x="2867.72" y="-990.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Ingest &amp; Pseudonym Tables</text>
<text xml:space="preserve" text-anchor="start" x="2849.35" y="-969.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">002_ingest.sql · fhir_sync_run, pseudonym_map,</text>
<text xml:space="preserve" text-anchor="start" x="2857.75" y="-948.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Tracks FHIR synchronization runs, local&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2853.96" y="-930.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">to&#45;pseudonym ID mappings, and ingested</text>
<text xml:space="preserve" text-anchor="start" x="2930.7" y="-912.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR clinical facts.</text>
</g>
<!-- yammicoperationaldb -->
<g id="node8" class="node">
<title>yammicoperationaldb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3152.81,-743.64C3152.81,-752.67 3081.09,-760 2992.79,-760 2904.49,-760 2832.77,-752.67 2832.77,-743.64 2832.77,-743.64 2832.77,-596.36 2832.77,-596.36 2832.77,-587.33 2904.49,-580 2992.79,-580 3081.09,-580 3152.81,-587.33 3152.81,-596.36 3152.81,-596.36 3152.81,-743.64 3152.81,-743.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3152.81,-743.64C3152.81,-734.61 3081.09,-727.27 2992.79,-727.27 2904.49,-727.27 2832.77,-734.61 2832.77,-743.64"/>
<text xml:space="preserve" text-anchor="start" x="2869.96" y="-709.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Operational &amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="2857.3" y="-688.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql · study, site, app_user, participant,</text>
<text xml:space="preserve" text-anchor="start" x="2852.31" y="-667.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Stores study metadata, participants, visits,</text>
<text xml:space="preserve" text-anchor="start" x="2885.66" y="-649.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">source documents, AI extraction</text>
<text xml:space="preserve" text-anchor="start" x="2866.48" y="-631.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">runs/proposals, human review history,</text>
<text xml:space="preserve" text-anchor="start" x="2861.05" y="-613.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">verified eCRF values, and data queries.</text>
</g>
<!-- auditledger -->
<g id="node9" class="node">
<title>auditledger</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3152.81,-470 2832.77,-470 2832.77,-290 3152.81,-290 3152.81,-470"/>
<text xml:space="preserve" text-anchor="start" x="2869.38" y="-419.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Ledger</text>
<text xml:space="preserve" text-anchor="start" x="2930.99" y="-398.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="2861.88" y="-377.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Appends canonical JSON events under</text>
<text xml:space="preserve" text-anchor="start" x="2868.98" y="-359.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock with SHA&#45;256</text>
<text xml:space="preserve" text-anchor="start" x="2855" y="-341.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">chaining (prev_hash &#45;&gt; hash) and verifies</text>
<text xml:space="preserve" text-anchor="start" x="2863.16" y="-323.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">full chain integrity via GET /audit/verify.</text>
</g>
<!-- auditchainstore -->
<g id="node10" class="node">
<title>auditchainstore</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3866.92,-453.64C3866.92,-462.67 3795.19,-470 3706.9,-470 3618.6,-470 3546.88,-462.67 3546.88,-453.64 3546.88,-453.64 3546.88,-306.36 3546.88,-306.36 3546.88,-297.33 3618.6,-290 3706.9,-290 3795.19,-290 3866.92,-297.33 3866.92,-306.36 3866.92,-306.36 3866.92,-453.64 3866.92,-453.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3866.92,-453.64C3866.92,-444.61 3795.19,-437.27 3706.9,-437.27 3618.6,-437.27 3546.88,-444.61 3546.88,-453.64"/>
<text xml:space="preserve" text-anchor="start" x="3594.05" y="-419.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Append&#45;Only Audit Chain</text>
<text xml:space="preserve" text-anchor="start" x="3569.22" y="-398.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</text>
<text xml:space="preserve" text-anchor="start" x="3568.05" y="-377.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Hash&#45;chained audit_event table protected</text>
<text xml:space="preserve" text-anchor="start" x="3564.76" y="-359.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">by PostgreSQL triggers blocking UPDATE,</text>
<text xml:space="preserve" text-anchor="start" x="3559.34" y="-341.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">DELETE, and TRUNCATE, with optional off&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3631.85" y="-323.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">DB head&#45;hash anchor.</text>
</g>
<!-- aiorchestrator -->
<g id="node11" class="node">
<title>aiorchestrator</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3152.81,-180 2832.77,-180 2832.77,0 3152.81,0 3152.81,-180"/>
<text xml:space="preserve" text-anchor="start" x="2851.59" y="-138.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Run Queue &amp; Span Validator</text>
<text xml:space="preserve" text-anchor="start" x="2858.38" y="-117.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/routes.py, span.py, registry.py,</text>
<text xml:space="preserve" text-anchor="start" x="2863.57" y="-96.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Queues extraction runs, serves prompt</text>
<text xml:space="preserve" text-anchor="start" x="2855.66" y="-78.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">registry (extract_v1..v4) and eval metrics,</text>
<text xml:space="preserve" text-anchor="start" x="2862.3" y="-60.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">and enforces HTTP 422 evidence&#45;span</text>
<text xml:space="preserve" text-anchor="start" x="2851.46" y="-42.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">matching against stored source_document</text>
<text xml:space="preserve" text-anchor="start" x="2978.62" y="-24.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">text.</text>
</g>
<!-- studyadmin&#45;&gt;integrationsscreen -->
<g id="edge1" class="edge">
<title>studyadmin&#45;&gt;integrationsscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.74,-670C417.45,-670 542.63,-670 642.24,-670"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="642.19,-672.63 649.69,-670 642.19,-667.38 642.19,-672.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-673 383.04,-705.8 407.04,-705.8 407.04,-673 383.04,-673"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-686.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-673 410.04,-705.8 589.51,-705.8 589.51,-673 410.04,-673"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-683.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Clicks Sync FHIR arrivals</text>
</g>
<!-- integrationsscreen&#45;&gt;apiclient -->
<g id="edge2" class="edge">
<title>integrationsscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M972.45,-670C1089.16,-670 1247.45,-670 1366.51,-670"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1366.29,-672.63 1373.79,-670 1366.29,-667.38 1366.29,-672.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1035.55,-673 1035.55,-705.8 1059.55,-705.8 1059.55,-673 1035.55,-673"/>
<text xml:space="preserve" text-anchor="start" x="1043.66" y="-686.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1062.55,-673 1062.55,-705.8 1313.64,-705.8 1313.64,-673 1062.55,-673"/>
<text xml:space="preserve" text-anchor="start" x="1065.55" y="-683.8" font-family="Arial" font-size="14.00" fill="#eff5fd">2. Triggers POST /integrations/fhir/sync</text>
</g>
<!-- apiclient&#45;&gt;fhiringest -->
<g id="edge3" class="edge">
<title>apiclient&#45;&gt;fhiringest</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1696.57,-670C1810.66,-670 1964.19,-670 2080.55,-670"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2080.45,-672.63 2087.95,-670 2080.45,-667.38 2080.45,-672.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1759.68,-673 1759.68,-712.6 1783.68,-712.6 1783.68,-673 1759.68,-673"/>
<text xml:space="preserve" text-anchor="start" x="1767.78" y="-689.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1786.68,-673 1786.68,-712.6 2027.7,-712.6 2027.7,-673 1786.68,-673"/>
<text xml:space="preserve" text-anchor="start" x="1789.68" y="-695.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">3. Authenticated sync request (Bearer</text>
<text xml:space="preserve" text-anchor="start" x="1890.47" y="-678.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">JWT)</text>
</g>
<!-- fhiringest&#45;&gt;hapifhir -->
<g id="edge5" class="edge">
<title>fhiringest&#45;&gt;hapifhir</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M2308.85,-759.74C2349.54,-819.49 2407.95,-897.47 2470.74,-956 2577.93,-1055.94 2717.23,-1146.26 2824.82,-1209.25"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2823.41,-1211.47 2831.21,-1212.98 2826.05,-1206.93 2823.41,-1211.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2473.74,-1178.52 2473.74,-1268.52 2497.74,-1268.52 2497.74,-1178.52 2473.74,-1178.52"/>
<text xml:space="preserve" text-anchor="start" x="2481.84" y="-1220.32" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2500.74,-1178.52 2500.74,-1268.52 2769.77,-1268.52 2769.77,-1178.52 2500.74,-1178.52"/>
<text xml:space="preserve" text-anchor="start" x="2513.1" y="-1251.52" font-family="Arial" font-size="14.00" fill="#eff5fd">5. Queries FHIR R4 resources (Patient,</text>
<text xml:space="preserve" text-anchor="start" x="2525.92" y="-1234.72" font-family="Arial" font-size="14.00" fill="#eff5fd">Condition, Observation, Procedure,</text>
<text xml:space="preserve" text-anchor="start" x="2503.74" y="-1217.92" font-family="Arial" font-size="14.00" fill="#eff5fd">MedicationRequest, MedicationStatement,</text>
<text xml:space="preserve" text-anchor="start" x="2517.36" y="-1201.12" font-family="Arial" font-size="14.00" fill="#eff5fd">MedicationAdministration, Medication,</text>
<text xml:space="preserve" text-anchor="start" x="2511.14" y="-1184.32" font-family="Arial" font-size="14.00" fill="#eff5fd">DocumentReference, DiagnosticReport)</text>
</g>
<!-- fhiringest&#45;&gt;ingestpseudodb -->
<g id="edge6" class="edge">
<title>fhiringest&#45;&gt;ingestpseudodb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2410.48,-732.21C2531.77,-779.74 2698.59,-845.11 2822.42,-893.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2821.25,-895.99 2829.2,-896.29 2823.17,-891.11 2821.25,-895.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2483.29,-869.2 2483.29,-925.6 2507.29,-925.6 2507.29,-869.2 2483.29,-869.2"/>
<text xml:space="preserve" text-anchor="start" x="2491.4" y="-894.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2510.29,-869.2 2510.29,-925.6 2760.21,-925.6 2760.21,-869.2 2510.29,-869.2"/>
<text xml:space="preserve" text-anchor="start" x="2513.29" y="-908.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">6. Maps hospital IDs &#45;&gt; GBM&#45;NL&#45;00x in</text>
<text xml:space="preserve" text-anchor="start" x="2523.2" y="-891.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">pseudonym_map &amp; stores fhir_fact /</text>
<text xml:space="preserve" text-anchor="start" x="2593.23" y="-875" font-family="Arial" font-size="14.00" fill="#c9c9c9">fhir_sync_run</text>
</g>
<!-- fhiringest&#45;&gt;yammicoperationaldb -->
<g id="edge7" class="edge">
<title>fhiringest&#45;&gt;yammicoperationaldb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2410.48,-670C2531.52,-670 2697.92,-670 2821.68,-670"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2821.49,-672.63 2828.99,-670 2821.49,-667.38 2821.49,-672.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2474.91,-673 2474.91,-712.6 2498.91,-712.6 2498.91,-673 2474.91,-673"/>
<text xml:space="preserve" text-anchor="start" x="2483.02" y="-689.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2501.91,-673 2501.91,-712.6 2768.6,-712.6 2768.6,-673 2501.91,-673"/>
<text xml:space="preserve" text-anchor="start" x="2504.91" y="-695.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. Upserts participant &amp; source_document</text>
<text xml:space="preserve" text-anchor="start" x="2570.67" y="-678.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">(with SHA&#45;256 hash)</text>
</g>
<!-- fhiringest&#45;&gt;auditledger -->
<g id="edge8" class="edge">
<title>fhiringest&#45;&gt;auditledger</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M2410.48,-607.79C2532.08,-560.14 2699.44,-494.56 2823.37,-445.99"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2824.13,-448.52 2830.15,-443.34 2822.21,-443.63 2824.13,-448.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2507.21,-579.2 2507.21,-612 2531.21,-612 2531.21,-579.2 2507.21,-579.2"/>
<text xml:space="preserve" text-anchor="start" x="2515.31" y="-592.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#fcd9d2">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2534.21,-579.2 2534.21,-612 2736.3,-612 2736.3,-579.2 2534.21,-579.2"/>
<text xml:space="preserve" text-anchor="start" x="2537.21" y="-590" font-family="Arial" font-size="14.00" fill="#fcd9d2">8. Records fhir.sync audit event</text>
</g>
<!-- fhiringest&#45;&gt;aiorchestrator -->
<g id="edge10" class="edge">
<title>fhiringest&#45;&gt;aiorchestrator</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M2312.65,-580.12C2353.23,-524.45 2410.08,-453.83 2470.74,-401.4 2578.04,-308.66 2716.52,-227.37 2823.75,-171.12"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="2824.93,-173.47 2830.36,-167.67 2822.49,-168.81 2824.93,-173.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2482.68,-404.4 2482.68,-444 2506.68,-444 2506.68,-404.4 2482.68,-404.4"/>
<text xml:space="preserve" text-anchor="start" x="2490.79" y="-421" font-family="Arial" font-weight="bold" font-size="14.00" fill="#ffe0c2">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2509.68,-404.4 2509.68,-444 2760.83,-444 2760.83,-404.4 2509.68,-404.4"/>
<text xml:space="preserve" text-anchor="start" x="2512.68" y="-427" font-family="Arial" font-size="14.00" fill="#ffe0c2">10. Auto&#45;queues extraction_run for new</text>
<text xml:space="preserve" text-anchor="start" x="2601.01" y="-410.2" font-family="Arial" font-size="14.00" fill="#ffe0c2">documents</text>
</g>
<!-- hospitalehr&#45;&gt;hapifhir -->
<g id="edge4" class="edge">
<title>hospitalehr&#45;&gt;hapifhir</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M2410.48,-1318.85C2531.52,-1314.93 2697.92,-1309.53 2821.68,-1305.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2821.58,-1308.15 2828.99,-1305.28 2821.41,-1302.9 2821.58,-1308.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2476.06,-1319.24 2476.06,-1375.64 2500.06,-1375.64 2500.06,-1319.24 2476.06,-1319.24"/>
<text xml:space="preserve" text-anchor="start" x="2484.16" y="-1344.24" font-family="Arial" font-weight="bold" font-size="14.00" fill="#cbd5e1">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2503.06,-1319.24 2503.06,-1375.64 2767.45,-1375.64 2767.45,-1319.24 2503.06,-1319.24"/>
<text xml:space="preserve" text-anchor="start" x="2511.14" y="-1358.64" font-family="Arial" font-size="14.00" fill="#cbd5e1">4. Clinical Patient, DocumentReference,</text>
<text xml:space="preserve" text-anchor="start" x="2506.06" y="-1341.84" font-family="Arial" font-size="14.00" fill="#cbd5e1">Observation &amp; Condition seeded/exposed</text>
<text xml:space="preserve" text-anchor="start" x="2601.41" y="-1325.04" font-family="Arial" font-size="14.00" fill="#cbd5e1">(read&#45;only)</text>
</g>
<!-- auditledger&#45;&gt;auditchainstore -->
<g id="edge9" class="edge">
<title>auditledger&#45;&gt;auditchainstore</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M3152.71,-380C3266.42,-380 3419.28,-380 3535.5,-380"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3535.39,-382.63 3542.89,-380 3535.39,-377.38 3535.39,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3215.81,-383 3215.81,-415.8 3239.81,-415.8 3239.81,-383 3215.81,-383"/>
<text xml:space="preserve" text-anchor="start" x="3223.92" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3242.81,-383 3242.81,-415.8 3483.88,-415.8 3483.88,-383 3242.81,-383"/>
<text xml:space="preserve" text-anchor="start" x="3245.81" y="-393.8" font-family="Arial" font-size="14.00" fill="#bbfcd3">9. Appends hash&#45;chained audit_event</text>
</g>
</g>
</svg>
`;case`flow_screening_enrolment`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3227pt" height="1189pt"
 viewBox="0.00 0.00 3227.00 1189.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1174.24)">
<!-- researchnurse -->
<g id="node1" class="node">
<title>researchnurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-577.19 0,-577.19 0,-397.19 320.04,-397.19 320.04,-577.19"/>
<text xml:space="preserve" text-anchor="start" x="27.18" y="-526.19" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Coordinator</text>
<text xml:space="preserve" text-anchor="start" x="25.8" y="-503.19" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI proposals in UI&#45;005 (Accept,</text>
<text xml:space="preserve" text-anchor="start" x="49.98" y="-485.19" font-family="Arial" font-size="15.00" fill="#cbd5e1">Correct, Reject, Defer), manages</text>
<text xml:space="preserve" text-anchor="start" x="26.2" y="-467.19" font-family="Arial" font-size="15.00" fill="#cbd5e1">participant screening/enrolment, triggers</text>
<text xml:space="preserve" text-anchor="start" x="15.79" y="-449.19" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes queries, and</text>
<text xml:space="preserve" text-anchor="start" x="90.4" y="-431.19" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports verified data.</text>
</g>
<!-- dashboardscreen -->
<g id="node2" class="node">
<title>dashboardscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1052,-771.19 731.96,-771.19 731.96,-573.19 1052,-573.19 1052,-771.19"/>
<text xml:space="preserve" text-anchor="start" x="808.59" y="-720.99" font-family="Arial" font-size="20.00" fill="#f0f9ff">Dashboard Screen</text>
<text xml:space="preserve" text-anchor="start" x="753.93" y="-699.99" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/dashboard/dashboard_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="771.09" y="-678.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">Displays SQL&#45;computed study KPIs:</text>
<text xml:space="preserve" text-anchor="start" x="753.58" y="-660.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">enrolment vs target, eCRF completeness,</text>
<text xml:space="preserve" text-anchor="start" x="773.57" y="-642.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">AI acceptance rate, needs&#45;attention</text>
<text xml:space="preserve" text-anchor="start" x="758.56" y="-624.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">count, open queries, SDV progress, and</text>
<text xml:space="preserve" text-anchor="start" x="853.2" y="-606.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">audit count.</text>
</g>
<!-- apiclient -->
<g id="node3" class="node">
<title>apiclient</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1762.96,-853.19 1442.92,-853.19 1442.92,-673.19 1762.96,-673.19 1762.96,-853.19"/>
<text xml:space="preserve" text-anchor="start" x="1526.24" y="-793.99" font-family="Arial" font-size="20.00" fill="#f0f9ff">API &amp; SSE Client</text>
<text xml:space="preserve" text-anchor="start" x="1549.82" y="-772.99" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/api/api.dart</text>
<text xml:space="preserve" text-anchor="start" x="1493.75" y="-751.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">Typed REST client (Bearer JWT,</text>
<text xml:space="preserve" text-anchor="start" x="1464.13" y="-733.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">camelCase JSON) and EventSource SSE</text>
<text xml:space="preserve" text-anchor="start" x="1476.64" y="-715.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">subscriber for extraction run progress.</text>
</g>
<!-- studyreviewrouter -->
<g id="node4" class="node">
<title>studyreviewrouter</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2490.22,-1014.19 2170.18,-1014.19 2170.18,-834.19 2490.22,-834.19 2490.22,-1014.19"/>
<text xml:space="preserve" text-anchor="start" x="2194.03" y="-972.99" font-family="Arial" font-size="20.00" fill="#f0f9ff">Study, Review &amp; Query Router</text>
<text xml:space="preserve" text-anchor="start" x="2264.43" y="-951.99" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="2222.21" y="-930.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">Handles /studies/{id}/dashboard,</text>
<text xml:space="preserve" text-anchor="start" x="2268.92" y="-912.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">/participants, /ecrf,</text>
<text xml:space="preserve" text-anchor="start" x="2245.15" y="-894.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">/extractions/{eid}/decision</text>
<text xml:space="preserve" text-anchor="start" x="2200.16" y="-876.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">(Accept/Correct/Reject/Defer), monitor&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2235.98" y="-858.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">only /sdv, /queries, and SSE</text>
</g>
<!-- yammicoperationaldb -->
<g id="node5" class="node">
<title>yammicoperationaldb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3196.46,-1142.83C3196.46,-1151.86 3124.74,-1159.19 3036.44,-1159.19 2948.15,-1159.19 2876.42,-1151.86 2876.42,-1142.83 2876.42,-1142.83 2876.42,-995.55 2876.42,-995.55 2876.42,-986.53 2948.15,-979.19 3036.44,-979.19 3124.74,-979.19 3196.46,-986.53 3196.46,-995.55 3196.46,-995.55 3196.46,-1142.83 3196.46,-1142.83"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3196.46,-1142.83C3196.46,-1133.8 3124.74,-1126.46 3036.44,-1126.46 2948.15,-1126.46 2876.42,-1133.8 2876.42,-1142.83"/>
<text xml:space="preserve" text-anchor="start" x="2913.61" y="-1108.99" font-family="Arial" font-size="20.00" fill="#f8fafc">Operational &amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="2900.95" y="-1087.99" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql · study, site, app_user, participant,</text>
<text xml:space="preserve" text-anchor="start" x="2895.97" y="-1066.39" font-family="Arial" font-size="15.00" fill="#cbd5e1">Stores study metadata, participants, visits,</text>
<text xml:space="preserve" text-anchor="start" x="2929.31" y="-1048.39" font-family="Arial" font-size="15.00" fill="#cbd5e1">source documents, AI extraction</text>
<text xml:space="preserve" text-anchor="start" x="2910.14" y="-1030.39" font-family="Arial" font-size="15.00" fill="#cbd5e1">runs/proposals, human review history,</text>
<text xml:space="preserve" text-anchor="start" x="2904.71" y="-1012.39" font-family="Arial" font-size="15.00" fill="#cbd5e1">verified eCRF values, and data queries.</text>
</g>
<!-- clinicalmonitor -->
<g id="node6" class="node">
<title>clinicalmonitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2490.22,-236.19 2170.18,-236.19 2170.18,-56.19 2490.22,-56.19 2490.22,-236.19"/>
<text xml:space="preserve" text-anchor="start" x="2231.29" y="-176.19" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Monitor (CRA)</text>
<text xml:space="preserve" text-anchor="start" x="2195.99" y="-153.19" font-family="Arial" font-size="15.00" fill="#cbd5e1">Performs source data verification (SDV),</text>
<text xml:space="preserve" text-anchor="start" x="2211.78" y="-135.19" font-family="Arial" font-size="15.00" fill="#cbd5e1">opens and closes data queries, and</text>
<text xml:space="preserve" text-anchor="start" x="2208.46" y="-117.19" font-family="Arial" font-size="15.00" fill="#cbd5e1">inspects the hash&#45;chained audit trail.</text>
<text xml:space="preserve" text-anchor="start" x="2219.31" y="-99.19" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only for AI proposal review.</text>
</g>
<!-- participantscreen -->
<g id="node7" class="node">
<title>participantscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3196.46,-322.7 2876.42,-322.7 2876.42,-141.69 3196.46,-141.69 3196.46,-322.7"/>
<text xml:space="preserve" text-anchor="start" x="2911.4" y="-271.99" font-family="Arial" font-size="20.00" fill="#f0f9ff">Participants &amp; eCRF Screen</text>
<text xml:space="preserve" text-anchor="start" x="2899.86" y="-250.99" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/participant/participant_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="2901.81" y="-229.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">Lists pseudonymised participants (GBM&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2916.81" y="-211.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">NL&#45;00x), visits, screening/enrolment</text>
<text xml:space="preserve" text-anchor="start" x="2900.97" y="-193.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">status, source documents, verified eCRF</text>
<text xml:space="preserve" text-anchor="start" x="2925.56" y="-175.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">values, and monitor SDV actions.</text>
</g>
<!-- auditledger -->
<g id="node8" class="node">
<title>auditledger</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3196.46,-869.19 2876.42,-869.19 2876.42,-689.19 3196.46,-689.19 3196.46,-869.19"/>
<text xml:space="preserve" text-anchor="start" x="2913.03" y="-818.99" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Ledger</text>
<text xml:space="preserve" text-anchor="start" x="2974.65" y="-797.99" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="2905.53" y="-776.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">Appends canonical JSON events under</text>
<text xml:space="preserve" text-anchor="start" x="2912.63" y="-758.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock with SHA&#45;256</text>
<text xml:space="preserve" text-anchor="start" x="2898.66" y="-740.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">chaining (prev_hash &#45;&gt; hash) and verifies</text>
<text xml:space="preserve" text-anchor="start" x="2906.81" y="-722.39" font-family="Arial" font-size="15.00" fill="#b6ecf7">full chain integrity via GET /audit/verify.</text>
</g>
<!-- researchnurse&#45;&gt;dashboardscreen -->
<g id="edge1" class="edge">
<title>researchnurse&#45;&gt;dashboardscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.86,-527.45C438.67,-557.56 600.84,-598.66 722.02,-629.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="721.3,-631.9 729.21,-631.19 722.59,-626.81 721.3,-631.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-615.35 383.04,-654.95 407.04,-654.95 407.04,-615.35 383.04,-615.35"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-631.95" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-615.35 410.04,-654.95 668.96,-654.95 668.96,-615.35 410.04,-615.35"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-637.95" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Opens study dashboard (enrolment vs</text>
<text xml:space="preserve" text-anchor="start" x="472.19" y="-621.15" font-family="Arial" font-size="14.00" fill="#c9c9c9">target, completeness)</text>
</g>
<!-- researchnurse&#45;&gt;participantscreen -->
<g id="edge5" class="edge">
<title>researchnurse&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.88,-457.94C467.34,-433.35 693.22,-402.19 890.98,-402.19 890.98,-402.19 890.98,-402.19 2331.2,-402.19 2518.39,-402.19 2725.96,-344.73 2866.94,-296.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2867.44,-299.23 2873.68,-294.31 2865.74,-294.26 2867.44,-299.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1454.56,-405.19 1454.56,-444.79 1478.56,-444.79 1478.56,-405.19 1454.56,-405.19"/>
<text xml:space="preserve" text-anchor="start" x="1462.66" y="-421.79" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1481.56,-405.19 1481.56,-444.79 1751.32,-444.79 1751.32,-405.19 1481.56,-405.19"/>
<text xml:space="preserve" text-anchor="start" x="1484.56" y="-427.79" font-family="Arial" font-size="14.00" fill="#c9c9c9">5. Opens participant record (GBM&#45;NL&#45;00x)</text>
<text xml:space="preserve" text-anchor="start" x="1534.74" y="-410.99" font-family="Arial" font-size="14.00" fill="#c9c9c9">for screening &amp; visit status</text>
</g>
<!-- dashboardscreen&#45;&gt;apiclient -->
<g id="edge2" class="edge">
<title>dashboardscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1051.64,-692.56C1164.96,-707.1 1317.18,-726.64 1432.8,-741.48"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1432.39,-744.08 1440.17,-742.43 1433.06,-738.87 1432.39,-744.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1115,-736.76 1115,-769.56 1139,-769.56 1139,-736.76 1115,-736.76"/>
<text xml:space="preserve" text-anchor="start" x="1123.1" y="-749.96" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1142,-736.76 1142,-769.56 1379.92,-769.56 1379.92,-736.76 1142,-736.76"/>
<text xml:space="preserve" text-anchor="start" x="1145" y="-747.56" font-family="Arial" font-size="14.00" fill="#eff5fd">2. GET /studies/{study_id}/dashboard</text>
</g>
<!-- apiclient&#45;&gt;studyreviewrouter -->
<g id="edge3" class="edge">
<title>apiclient&#45;&gt;studyreviewrouter</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1728.61,-853.14C1758.24,-870.4 1790.66,-886.18 1822.96,-896.19 1931.67,-929.88 2059.71,-936.68 2159.82,-935.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2159.86,-937.78 2167.32,-935.02 2159.77,-932.54 2159.86,-937.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1825.96,-938.13 1825.96,-970.93 1849.96,-970.93 1849.96,-938.13 1825.96,-938.13"/>
<text xml:space="preserve" text-anchor="start" x="1834.07" y="-951.33" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1852.96,-938.13 1852.96,-970.93 2107.18,-970.93 2107.18,-938.13 1852.96,-938.13"/>
<text xml:space="preserve" text-anchor="start" x="1855.96" y="-948.93" font-family="Arial" font-size="14.00" fill="#c9c9c9">3. Fetches SQL&#45;computed KPIs &amp; alerts</text>
</g>
<!-- apiclient&#45;&gt;studyreviewrouter -->
<g id="edge7" class="edge">
<title>apiclient&#45;&gt;studyreviewrouter</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1762.91,-769.45C1863.91,-776.52 1996.55,-791.57 2110.18,-823.59 2126.91,-828.31 2143.99,-834.14 2160.85,-840.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2159.43,-842.87 2167.37,-843.16 2161.34,-837.99 2159.43,-842.87"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1836.05,-826.59 1836.05,-866.19 1860.05,-866.19 1860.05,-826.59 1836.05,-826.59"/>
<text xml:space="preserve" text-anchor="start" x="1844.16" y="-843.19" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1863.05,-826.59 1863.05,-866.19 2097.09,-866.19 2097.09,-826.59 1863.05,-826.59"/>
<text xml:space="preserve" text-anchor="start" x="1866.05" y="-849.19" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. Loads pseudonymised participant,</text>
<text xml:space="preserve" text-anchor="start" x="1920.56" y="-832.39" font-family="Arial" font-size="14.00" fill="#c9c9c9">visits &amp; eCRF state</text>
</g>
<!-- apiclient&#45;&gt;participantscreen -->
<g id="edge6" class="edge">
<title>apiclient&#45;&gt;participantscreen</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1772.75,-700.57C2051.51,-597.17 2604.25,-392.14 2876.43,-291.18"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1771.91,-698.09 1765.79,-703.16 1773.73,-703.01 1771.91,-698.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2229.26,-553.48 2229.26,-593.08 2253.26,-593.08 2253.26,-553.48 2229.26,-553.48"/>
<text xml:space="preserve" text-anchor="start" x="2237.37" y="-570.08" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2256.26,-553.48 2256.26,-593.08 2431.13,-593.08 2431.13,-553.48 2256.26,-553.48"/>
<text xml:space="preserve" text-anchor="start" x="2259.26" y="-576.08" font-family="Arial" font-size="14.00" fill="#eff5fd">6. GET /participants/{pid} &amp;</text>
<text xml:space="preserve" text-anchor="start" x="2276.38" y="-559.28" font-family="Arial" font-size="14.00" fill="#eff5fd">/participants/{pid}/ecrf</text>
</g>
<!-- studyreviewrouter&#45;&gt;yammicoperationaldb -->
<g id="edge4" class="edge">
<title>studyreviewrouter&#45;&gt;yammicoperationaldb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2490.12,-956.91C2601.86,-979.92 2751.2,-1010.67 2865.34,-1034.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2864.74,-1036.72 2872.61,-1035.66 2865.79,-1031.58 2864.74,-1036.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2562.94,-1025.29 2562.94,-1064.89 2586.94,-1064.89 2586.94,-1025.29 2562.94,-1025.29"/>
<text xml:space="preserve" text-anchor="start" x="2571.05" y="-1041.89" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2589.94,-1025.29 2589.94,-1064.89 2803.7,-1064.89 2803.7,-1025.29 2589.94,-1025.29"/>
<text xml:space="preserve" text-anchor="start" x="2592.94" y="-1047.89" font-family="Arial" font-size="14.00" fill="#c9c9c9">4. Queries study, site, participant,</text>
<text xml:space="preserve" text-anchor="start" x="2620.94" y="-1031.09" font-family="Arial" font-size="14.00" fill="#c9c9c9">ecrf_value &amp; data_query</text>
</g>
<!-- studyreviewrouter&#45;&gt;participantscreen -->
<g id="edge9" class="edge">
<title>studyreviewrouter&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2440.61,-826.95C2460.27,-804.08 2478.27,-778.37 2490.22,-751.19 2553.44,-607.37 2434.51,-153.06 2550.22,-46.79 2637.36,33.24 2705.33,-6.09 2816.42,-46.79 2869.52,-66.25 2918.58,-104.89 2956.76,-141.89"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2438.87,-824.96 2435.89,-832.32 2442.81,-828.42 2438.87,-824.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2567.2,-49.79 2567.2,-106.19 2591.2,-106.19 2591.2,-49.79 2567.2,-49.79"/>
<text xml:space="preserve" text-anchor="start" x="2575.31" y="-74.79" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2594.2,-49.79 2594.2,-106.19 2799.44,-106.19 2799.44,-49.79 2594.2,-49.79"/>
<text xml:space="preserve" text-anchor="start" x="2669.98" y="-89.19" font-family="Arial" font-size="14.00" fill="#c9c9c9">9. POST</text>
<text xml:space="preserve" text-anchor="start" x="2597.2" y="-72.39" font-family="Arial" font-size="14.00" fill="#c9c9c9">/participants/{pid}/ecrf/{field}/sdv</text>
<text xml:space="preserve" text-anchor="start" x="2632.25" y="-55.59" font-family="Arial" font-size="14.00" fill="#c9c9c9">(monitor&#45;only RBAC)</text>
</g>
<!-- studyreviewrouter&#45;&gt;auditledger -->
<g id="edge10" class="edge">
<title>studyreviewrouter&#45;&gt;auditledger</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M2490.12,-891.47C2602.16,-868.4 2751.99,-837.55 2866.24,-814.03"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2866.71,-816.61 2873.53,-812.53 2865.65,-811.47 2866.71,-816.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2580.83,-880.29 2580.83,-919.89 2604.83,-919.89 2604.83,-880.29 2580.83,-880.29"/>
<text xml:space="preserve" text-anchor="start" x="2588.94" y="-896.89" font-family="Arial" font-weight="bold" font-size="14.00" fill="#fcd9d2">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2607.83,-880.29 2607.83,-919.89 2785.81,-919.89 2785.81,-880.29 2607.83,-880.29"/>
<text xml:space="preserve" text-anchor="start" x="2610.83" y="-902.89" font-family="Arial" font-size="14.00" fill="#fcd9d2">10. Logs SDV verification in</text>
<text xml:space="preserve" text-anchor="start" x="2616.26" y="-886.09" font-family="Arial" font-size="14.00" fill="#fcd9d2">hash&#45;chained audit ledger</text>
</g>
<!-- clinicalmonitor&#45;&gt;participantscreen -->
<g id="edge8" class="edge">
<title>clinicalmonitor&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2490.04,-137.25C2585.39,-134.94 2708.7,-137.33 2816.42,-156.59 2832.98,-159.55 2849.96,-163.56 2866.8,-168.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2865.84,-170.65 2873.77,-170.17 2867.27,-165.6 2865.84,-170.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2553.22,-159.59 2553.22,-199.19 2577.22,-199.19 2577.22,-159.59 2553.22,-159.59"/>
<text xml:space="preserve" text-anchor="start" x="2561.33" y="-176.19" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2580.22,-159.59 2580.22,-199.19 2813.42,-199.19 2813.42,-159.59 2580.22,-159.59"/>
<text xml:space="preserve" text-anchor="start" x="2583.22" y="-182.19" font-family="Arial" font-size="14.00" fill="#c9c9c9">8. Performs Source Data Verification</text>
<text xml:space="preserve" text-anchor="start" x="2608.51" y="-165.39" font-family="Arial" font-size="14.00" fill="#c9c9c9">(SDV) on verified eCRF field</text>
</g>
</g>
</svg>
`;case`flow_governance`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3272pt" height="891pt"
 viewBox="0.00 0.00 3272.00 891.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 876.06)">
<!-- principalinvestigator -->
<g id="node1" class="node">
<title>principalinvestigator</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-204 0,-204 0,-24 320.04,-24 320.04,-204"/>
<text xml:space="preserve" text-anchor="start" x="48.31" y="-144" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="37.88" y="-121" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study KPIs and enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="28.28" y="-103" font-family="Arial" font-size="15.00" fill="#cbd5e1">reviews AI proposals, opens and closes</text>
<text xml:space="preserve" text-anchor="start" x="54.54" y="-85" font-family="Arial" font-size="15.00" fill="#cbd5e1">data queries, inspects audit trail</text>
<text xml:space="preserve" text-anchor="start" x="22.03" y="-67" font-family="Arial" font-size="15.00" fill="#cbd5e1">verification, and exports verified datasets.</text>
</g>
<!-- sessionauth -->
<g id="node2" class="node">
<title>sessionauth</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1048.9,-204 728.86,-204 728.86,-24 1048.9,-24 1048.9,-204"/>
<text xml:space="preserve" text-anchor="start" x="816.61" y="-144.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Session &amp; Login</text>
<text xml:space="preserve" text-anchor="start" x="816.61" y="-123.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/data/session.dart,</text>
<text xml:space="preserve" text-anchor="start" x="761.33" y="-102.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Manages JWT session state, user role</text>
<text xml:space="preserve" text-anchor="start" x="757.98" y="-84.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">(nurse/pi/monitor), and read&#45;only offline</text>
<text xml:space="preserve" text-anchor="start" x="828.84" y="-66.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">snapshot fallback.</text>
</g>
<!-- authsecurity -->
<g id="node3" class="node">
<title>authsecurity</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1783.94,-204 1463.9,-204 1463.9,-24 1783.94,-24 1783.94,-204"/>
<text xml:space="preserve" text-anchor="start" x="1524.44" y="-144.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Auth &amp; RBAC Security</text>
<text xml:space="preserve" text-anchor="start" x="1553.82" y="-123.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/security.py</text>
<text xml:space="preserve" text-anchor="start" x="1487.61" y="-102.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">PBKDF2 password hashing, HS256 JWT</text>
<text xml:space="preserve" text-anchor="start" x="1485.52" y="-84.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">(8h), and server&#45;side role enforcement for</text>
<text xml:space="preserve" text-anchor="start" x="1489.27" y="-66.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">nurse, pi, monitor, and service accounts.</text>
</g>
<!-- apiclient -->
<g id="node4" class="node">
<title>apiclient</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1783.94,-518 1463.9,-518 1463.9,-338 1783.94,-338 1783.94,-518"/>
<text xml:space="preserve" text-anchor="start" x="1547.22" y="-458.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">API &amp; SSE Client</text>
<text xml:space="preserve" text-anchor="start" x="1570.8" y="-437.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/api/api.dart</text>
<text xml:space="preserve" text-anchor="start" x="1514.73" y="-416.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Typed REST client (Bearer JWT,</text>
<text xml:space="preserve" text-anchor="start" x="1485.11" y="-398.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">camelCase JSON) and EventSource SSE</text>
<text xml:space="preserve" text-anchor="start" x="1497.62" y="-380.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">subscriber for extraction run progress.</text>
</g>
<!-- apigateway -->
<g id="node5" class="node">
<title>apigateway</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2525.98,-494 2205.94,-494 2205.94,-314 2525.98,-314 2525.98,-494"/>
<text xml:space="preserve" text-anchor="start" x="2300.37" y="-455.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FastAPI App &amp;</text>
<text xml:space="preserve" text-anchor="start" x="2284.81" y="-431.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">OpenAPI Contract</text>
<text xml:space="preserve" text-anchor="start" x="2264.07" y="-410.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/main.py, schemas.py,</text>
<text xml:space="preserve" text-anchor="start" x="2257.17" y="-389.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Entry point wiring routers, CORS</text>
<text xml:space="preserve" text-anchor="start" x="2255.08" y="-371.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">middleware, camelCase Pydantic</text>
<text xml:space="preserve" text-anchor="start" x="2282.59" y="-353.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">schemas, and committed</text>
<text xml:space="preserve" text-anchor="start" x="2262.14" y="-335.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">backend/openapi.json contract.</text>
</g>
<!-- fhiringest -->
<g id="node6" class="node">
<title>fhiringest</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-640 0,-640 0,-460 320.04,-460 320.04,-640"/>
<text xml:space="preserve" text-anchor="start" x="25.52" y="-598.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Ingest &amp; Pseudonymizer</text>
<text xml:space="preserve" text-anchor="start" x="26.34" y="-577.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/routes.py, sync.py, fhir.py,</text>
<text xml:space="preserve" text-anchor="start" x="35.79" y="-556.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Pulls Patient, Condition, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="54.96" y="-538.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Procedure, MedicationRequest,</text>
<text xml:space="preserve" text-anchor="start" x="87.48" y="-520.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationStatement,</text>
<text xml:space="preserve" text-anchor="start" x="33.71" y="-502.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationAdministration, Medication,</text>
<text xml:space="preserve" text-anchor="start" x="29.54" y="-484.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">DocumentReference, DiagnosticReport</text>
</g>
<!-- hapifhir -->
<g id="node7" class="node">
<title>hapifhir</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M1048.9,-844.29C1048.9,-853.52 977.18,-861.02 888.88,-861.02 800.58,-861.02 728.86,-853.52 728.86,-844.29 728.86,-844.29 728.86,-693.71 728.86,-693.71 728.86,-684.48 800.58,-676.98 888.88,-676.98 977.18,-676.98 1048.9,-684.48 1048.9,-693.71 1048.9,-693.71 1048.9,-844.29 1048.9,-844.29"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M1048.9,-844.29C1048.9,-835.05 977.18,-827.56 888.88,-827.56 800.58,-827.56 728.86,-835.05 728.86,-844.29"/>
<text xml:space="preserve" text-anchor="start" x="802.75" y="-817.8" font-family="Arial" font-size="20.00" fill="#f8fafc">HAPI FHIR JPA R4</text>
<text xml:space="preserve" text-anchor="start" x="755.91" y="-796.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker&#45;</text>
<text xml:space="preserve" text-anchor="start" x="765.08" y="-775.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">Local FHIR R4 server seeded by fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="754.23" y="-757.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">seed/load.py to simulate a hospital FHIR</text>
<text xml:space="preserve" text-anchor="start" x="787.97" y="-739.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">endpoint and receive exported</text>
<text xml:space="preserve" text-anchor="start" x="748.39" y="-721.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">QuestionnaireResponse/Observation/Prov</text>
<text xml:space="preserve" text-anchor="start" x="833.83" y="-703.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">enance bundles.</text>
</g>
<!-- ingestpseudodb -->
<g id="node8" class="node">
<title>ingestpseudodb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1048.9,-550.64C1048.9,-559.67 977.18,-567 888.88,-567 800.58,-567 728.86,-559.67 728.86,-550.64 728.86,-550.64 728.86,-403.36 728.86,-403.36 728.86,-394.33 800.58,-387 888.88,-387 977.18,-387 1048.9,-394.33 1048.9,-403.36 1048.9,-403.36 1048.9,-550.64 1048.9,-550.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1048.9,-550.64C1048.9,-541.61 977.18,-534.27 888.88,-534.27 800.58,-534.27 728.86,-541.61 728.86,-550.64"/>
<text xml:space="preserve" text-anchor="start" x="763.81" y="-507.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Ingest &amp; Pseudonym Tables</text>
<text xml:space="preserve" text-anchor="start" x="745.43" y="-486.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">002_ingest.sql · fhir_sync_run, pseudonym_map,</text>
<text xml:space="preserve" text-anchor="start" x="753.84" y="-465.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Tracks FHIR synchronization runs, local&#45;</text>
<text xml:space="preserve" text-anchor="start" x="750.05" y="-447.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">to&#45;pseudonym ID mappings, and ingested</text>
<text xml:space="preserve" text-anchor="start" x="826.78" y="-429.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR clinical facts.</text>
</g>
<!-- auditledger -->
<g id="node9" class="node">
<title>auditledger</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2525.98,-180 2205.94,-180 2205.94,0 2525.98,0 2525.98,-180"/>
<text xml:space="preserve" text-anchor="start" x="2242.54" y="-129.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Ledger</text>
<text xml:space="preserve" text-anchor="start" x="2304.16" y="-108.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="2235.04" y="-87.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Appends canonical JSON events under</text>
<text xml:space="preserve" text-anchor="start" x="2242.15" y="-69.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock with SHA&#45;256</text>
<text xml:space="preserve" text-anchor="start" x="2228.17" y="-51.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">chaining (prev_hash &#45;&gt; hash) and verifies</text>
<text xml:space="preserve" text-anchor="start" x="2236.32" y="-33.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">full chain integrity via GET /audit/verify.</text>
</g>
<!-- auditchainstore -->
<g id="node10" class="node">
<title>auditchainstore</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3242.34,-163.64C3242.34,-172.67 3170.62,-180 3082.32,-180 2994.02,-180 2922.3,-172.67 2922.3,-163.64 2922.3,-163.64 2922.3,-16.36 2922.3,-16.36 2922.3,-7.33 2994.02,0 3082.32,0 3170.62,0 3242.34,-7.33 3242.34,-16.36 3242.34,-16.36 3242.34,-163.64 3242.34,-163.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3242.34,-163.64C3242.34,-154.61 3170.62,-147.27 3082.32,-147.27 2994.02,-147.27 2922.3,-154.61 2922.3,-163.64"/>
<text xml:space="preserve" text-anchor="start" x="2969.47" y="-129.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Append&#45;Only Audit Chain</text>
<text xml:space="preserve" text-anchor="start" x="2944.64" y="-108.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</text>
<text xml:space="preserve" text-anchor="start" x="2943.48" y="-87.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Hash&#45;chained audit_event table protected</text>
<text xml:space="preserve" text-anchor="start" x="2940.18" y="-69.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">by PostgreSQL triggers blocking UPDATE,</text>
<text xml:space="preserve" text-anchor="start" x="2934.77" y="-51.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">DELETE, and TRUNCATE, with optional off&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3007.27" y="-33.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">DB head&#45;hash anchor.</text>
</g>
<!-- principalinvestigator&#45;&gt;sessionauth -->
<g id="edge1" class="edge">
<title>principalinvestigator&#45;&gt;sessionauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.63,-114C437.54,-114 598.16,-114 718.55,-114"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="718.45,-116.63 725.95,-114 718.45,-111.38 718.45,-116.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="389.67,-117 389.67,-156.6 413.67,-156.6 413.67,-117 389.67,-117"/>
<text xml:space="preserve" text-anchor="start" x="397.78" y="-133.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="416.67,-117 416.67,-156.6 659.23,-156.6 659.23,-117 416.67,-117"/>
<text xml:space="preserve" text-anchor="start" x="419.67" y="-139.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Signs in with role credentials (nurse</text>
<text xml:space="preserve" text-anchor="start" x="497.1" y="-122.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">/ pi / monitor)</text>
</g>
<!-- sessionauth&#45;&gt;authsecurity -->
<g id="edge2" class="edge">
<title>sessionauth&#45;&gt;authsecurity</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1048.49,-114C1168.05,-114 1331.73,-114 1453.78,-114"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1453.45,-116.63 1460.95,-114 1453.45,-111.38 1453.45,-116.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1111.9,-117 1111.9,-156.6 1135.9,-156.6 1135.9,-117 1111.9,-117"/>
<text xml:space="preserve" text-anchor="start" x="1120.01" y="-133.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1138.9,-117 1138.9,-156.6 1400.9,-156.6 1400.9,-117 1138.9,-117"/>
<text xml:space="preserve" text-anchor="start" x="1141.9" y="-139.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">2. POST /auth/login (PBKDF2 verification</text>
<text xml:space="preserve" text-anchor="start" x="1209.8" y="-122.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">&#45;&gt; HS256 JWT, 8h)</text>
</g>
<!-- authsecurity&#45;&gt;apigateway -->
<g id="edge4" class="edge">
<title>authsecurity&#45;&gt;apigateway</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1793.27,-179.97C1917.18,-228.53 2084.54,-294.11 2206.14,-341.77"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1794.43,-177.61 1786.49,-177.32 1792.52,-182.5 1794.43,-177.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1853.56,-313.2 1853.56,-369.6 1877.56,-369.6 1877.56,-313.2 1853.56,-313.2"/>
<text xml:space="preserve" text-anchor="start" x="1861.67" y="-338.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1880.56,-313.2 1880.56,-369.6 2136.32,-369.6 2136.32,-313.2 1880.56,-313.2"/>
<text xml:space="preserve" text-anchor="start" x="1883.56" y="-352.6" font-family="Arial" font-size="14.00" fill="#eff5fd">4. Enforces role permissions server&#45;side</text>
<text xml:space="preserve" text-anchor="start" x="1892.51" y="-335.8" font-family="Arial" font-size="14.00" fill="#eff5fd">(monitor blocked from review; service</text>
<text xml:space="preserve" text-anchor="start" x="1953.98" y="-319" font-family="Arial" font-size="14.00" fill="#eff5fd">restricted to runs)</text>
</g>
<!-- authsecurity&#45;&gt;auditledger -->
<g id="edge7" class="edge">
<title>authsecurity&#45;&gt;auditledger</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1783.72,-76.96C1803.89,-73.43 1824.33,-70.42 1843.94,-68.4 1961.04,-56.34 2093.61,-62.1 2195.72,-70.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2195.41,-73.31 2203.11,-71.33 2195.86,-68.07 2195.41,-73.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1853.14,-71.4 1853.14,-111 1877.14,-111 1877.14,-71.4 1853.14,-71.4"/>
<text xml:space="preserve" text-anchor="start" x="1861.24" y="-88" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1880.14,-71.4 1880.14,-111 2136.74,-111 2136.74,-71.4 1880.14,-71.4"/>
<text xml:space="preserve" text-anchor="start" x="1905.33" y="-94" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. Records actor, role, and action</text>
<text xml:space="preserve" text-anchor="start" x="1883.14" y="-77.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">provenance on every governed mutation</text>
</g>
<!-- apiclient&#45;&gt;apigateway -->
<g id="edge3" class="edge">
<title>apiclient&#45;&gt;apigateway</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1783.68,-422.85C1905.02,-418.92 2071.95,-413.5 2195.8,-409.49"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2195.71,-412.12 2203.12,-409.25 2195.54,-406.87 2195.71,-412.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1846.94,-423.24 1846.94,-462.84 1870.94,-462.84 1870.94,-423.24 1846.94,-423.24"/>
<text xml:space="preserve" text-anchor="start" x="1855.05" y="-439.84" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1873.94,-423.24 1873.94,-462.84 2142.94,-462.84 2142.94,-423.24 1873.94,-423.24"/>
<text xml:space="preserve" text-anchor="start" x="1876.94" y="-445.84" font-family="Arial" font-size="14.00" fill="#eff5fd">3. Sends Bearer JWT on every API &amp; SSE</text>
<text xml:space="preserve" text-anchor="start" x="1965.64" y="-429.04" font-family="Arial" font-size="14.00" fill="#eff5fd">request (TB1)</text>
</g>
<!-- fhiringest&#45;&gt;hapifhir -->
<g id="edge5" class="edge">
<title>fhiringest&#45;&gt;hapifhir</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.82,-597.86C340.09,-603.96 360.55,-610.13 380.04,-616 492.66,-649.93 619.33,-688.1 717.99,-717.82"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="717.22,-720.33 725.16,-719.98 718.73,-715.3 717.22,-720.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="390.85,-702.23 390.85,-741.83 414.85,-741.83 414.85,-702.23 390.85,-702.23"/>
<text xml:space="preserve" text-anchor="start" x="398.96" y="-718.83" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="417.85,-702.23 417.85,-741.83 658.05,-741.83 658.05,-702.23 417.85,-702.23"/>
<text xml:space="preserve" text-anchor="start" x="420.85" y="-724.83" font-family="Arial" font-size="14.00" fill="#eff5fd">5. Pulls FHIR resources read&#45;only (no</text>
<text xml:space="preserve" text-anchor="start" x="450.79" y="-708.03" font-family="Arial" font-size="14.00" fill="#eff5fd">Consent check in the demo)</text>
</g>
<!-- fhiringest&#45;&gt;ingestpseudodb -->
<g id="edge6" class="edge">
<title>fhiringest&#45;&gt;ingestpseudodb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.63,-534.07C437.24,-522.26 597.33,-506.18 717.62,-494.1"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="717.82,-496.72 725.02,-493.36 717.3,-491.49 717.82,-496.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-529.39 383.04,-585.79 407.04,-585.79 407.04,-529.39 383.04,-529.39"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-554.39" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-529.39 410.04,-585.79 665.86,-585.79 665.86,-529.39 410.04,-529.39"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-568.79" font-family="Arial" font-size="14.00" fill="#c9c9c9">6. Enforces pseudonymization boundary</text>
<text xml:space="preserve" text-anchor="start" x="446.12" y="-551.99" font-family="Arial" font-size="14.00" fill="#c9c9c9">(hospital identifiers isolated in</text>
<text xml:space="preserve" text-anchor="start" x="481.92" y="-535.19" font-family="Arial" font-size="14.00" fill="#c9c9c9">pseudonym_map)</text>
</g>
<!-- auditledger&#45;&gt;auditchainstore -->
<g id="edge8" class="edge">
<title>auditledger&#45;&gt;auditchainstore</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2525.94,-90C2640.28,-90 2794.27,-90 2911.09,-90"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2911.04,-92.63 2918.54,-90 2911.04,-87.38 2911.04,-92.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2588.98,-93 2588.98,-125.8 2612.98,-125.8 2612.98,-93 2588.98,-93"/>
<text xml:space="preserve" text-anchor="start" x="2597.08" y="-106.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2615.98,-93 2615.98,-125.8 2859.3,-125.8 2859.3,-93 2615.98,-93"/>
<text xml:space="preserve" text-anchor="start" x="2618.98" y="-103.8" font-family="Arial" font-size="14.00" fill="#bbfcd3">8. Persists immutable governance trail</text>
</g>
</g>
</svg>
`;case`flow_ai_verify`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2307pt" height="2001pt"
 viewBox="0.00 0.00 2307.00 2001.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1985.66)">
<!-- researchnurse -->
<g id="node1" class="node">
<title>researchnurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1988.04,-1970.61 1668,-1970.61 1668,-1790.61 1988.04,-1790.61 1988.04,-1970.61"/>
<text xml:space="preserve" text-anchor="start" x="1695.18" y="-1919.61" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Coordinator</text>
<text xml:space="preserve" text-anchor="start" x="1693.8" y="-1896.61" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI proposals in UI&#45;005 (Accept,</text>
<text xml:space="preserve" text-anchor="start" x="1717.98" y="-1878.61" font-family="Arial" font-size="15.00" fill="#cbd5e1">Correct, Reject, Defer), manages</text>
<text xml:space="preserve" text-anchor="start" x="1694.2" y="-1860.61" font-family="Arial" font-size="15.00" fill="#cbd5e1">participant screening/enrolment, triggers</text>
<text xml:space="preserve" text-anchor="start" x="1683.79" y="-1842.61" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes queries, and</text>
<text xml:space="preserve" text-anchor="start" x="1758.4" y="-1824.61" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports verified data.</text>
</g>
<!-- participantscreen -->
<g id="node2" class="node">
<title>participantscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1797.04,-1625.01 1477,-1625.01 1477,-1444 1797.04,-1444 1797.04,-1625.01"/>
<text xml:space="preserve" text-anchor="start" x="1511.97" y="-1574.3" font-family="Arial" font-size="20.00" fill="#f0f9ff">Participants &amp; eCRF Screen</text>
<text xml:space="preserve" text-anchor="start" x="1500.44" y="-1553.3" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/participant/participant_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="1502.38" y="-1531.7" font-family="Arial" font-size="15.00" fill="#b6ecf7">Lists pseudonymised participants (GBM&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1517.39" y="-1513.7" font-family="Arial" font-size="15.00" fill="#b6ecf7">NL&#45;00x), visits, screening/enrolment</text>
<text xml:space="preserve" text-anchor="start" x="1501.55" y="-1495.7" font-family="Arial" font-size="15.00" fill="#b6ecf7">status, source documents, verified eCRF</text>
<text xml:space="preserve" text-anchor="start" x="1526.13" y="-1477.7" font-family="Arial" font-size="15.00" fill="#b6ecf7">values, and monitor SDV actions.</text>
</g>
<!-- aiorchestrator -->
<g id="node3" class="node">
<title>aiorchestrator</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1712.04,-1285.2 1392,-1285.2 1392,-1105.2 1712.04,-1105.2 1712.04,-1285.2"/>
<text xml:space="preserve" text-anchor="start" x="1410.82" y="-1244" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Run Queue &amp; Span Validator</text>
<text xml:space="preserve" text-anchor="start" x="1417.61" y="-1223" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/routes.py, span.py, registry.py,</text>
<text xml:space="preserve" text-anchor="start" x="1422.8" y="-1201.4" font-family="Arial" font-size="15.00" fill="#b6ecf7">Queues extraction runs, serves prompt</text>
<text xml:space="preserve" text-anchor="start" x="1414.89" y="-1183.4" font-family="Arial" font-size="15.00" fill="#b6ecf7">registry (extract_v1..v4) and eval metrics,</text>
<text xml:space="preserve" text-anchor="start" x="1421.53" y="-1165.4" font-family="Arial" font-size="15.00" fill="#b6ecf7">and enforces HTTP 422 evidence&#45;span</text>
<text xml:space="preserve" text-anchor="start" x="1410.69" y="-1147.4" font-family="Arial" font-size="15.00" fill="#b6ecf7">matching against stored source_document</text>
<text xml:space="preserve" text-anchor="start" x="1537.85" y="-1129.4" font-family="Arial" font-size="15.00" fill="#b6ecf7">text.</text>
</g>
<!-- workerloop -->
<g id="node4" class="node">
<title>workerloop</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="852.04,-922.8 532,-922.8 532,-742.8 852.04,-742.8 852.04,-922.8"/>
<text xml:space="preserve" text-anchor="start" x="627" y="-884.6" font-family="Arial" font-size="20.00" fill="#f0f9ff">Worker Polling</text>
<text xml:space="preserve" text-anchor="start" x="613.08" y="-860.6" font-family="Arial" font-size="20.00" fill="#f0f9ff">Loop &amp; API Client</text>
<text xml:space="preserve" text-anchor="start" x="587.6" y="-839.6" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/service.py, client.py,</text>
<text xml:space="preserve" text-anchor="start" x="557.57" y="-818" font-family="Arial" font-size="15.00" fill="#b6ecf7">Polls GET /runs?status=queued, fetches</text>
<text xml:space="preserve" text-anchor="start" x="556.12" y="-800" font-family="Arial" font-size="15.00" fill="#b6ecf7">source documents and eCRF fields, runs</text>
<text xml:space="preserve" text-anchor="start" x="565.29" y="-782" font-family="Arial" font-size="15.00" fill="#b6ecf7">extraction with automatic fallback, and</text>
<text xml:space="preserve" text-anchor="start" x="612.8" y="-764" font-family="Arial" font-size="15.00" fill="#b6ecf7">posts proposal batches.</text>
</g>
<!-- apigateway -->
<g id="node5" class="node">
<title>apigateway</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="750.04,-560.4 430,-560.4 430,-380.4 750.04,-380.4 750.04,-560.4"/>
<text xml:space="preserve" text-anchor="start" x="524.43" y="-522.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">FastAPI App &amp;</text>
<text xml:space="preserve" text-anchor="start" x="508.87" y="-498.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">OpenAPI Contract</text>
<text xml:space="preserve" text-anchor="start" x="488.13" y="-477.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/main.py, schemas.py,</text>
<text xml:space="preserve" text-anchor="start" x="481.23" y="-455.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Entry point wiring routers, CORS</text>
<text xml:space="preserve" text-anchor="start" x="479.14" y="-437.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">middleware, camelCase Pydantic</text>
<text xml:space="preserve" text-anchor="start" x="506.65" y="-419.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">schemas, and committed</text>
<text xml:space="preserve" text-anchor="start" x="486.2" y="-401.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">backend/openapi.json contract.</text>
</g>
<!-- ollamaprovider -->
<g id="node6" class="node">
<title>ollamaprovider</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1180.04,-560.4 860,-560.4 860,-380.4 1180.04,-380.4 1180.04,-560.4"/>
<text xml:space="preserve" text-anchor="start" x="926.1" y="-510.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Ollama LLM Provider</text>
<text xml:space="preserve" text-anchor="start" x="917.77" y="-489.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/providers/ollama.py</text>
<text xml:space="preserve" text-anchor="start" x="892.47" y="-467.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Calls local Ollama qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="884.13" y="-449.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">with structured JSON schema, versioned</text>
<text xml:space="preserve" text-anchor="start" x="887.03" y="-431.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">prompt extract_v4, and confidence caps</text>
<text xml:space="preserve" text-anchor="start" x="908.68" y="-413.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">(0.45 hedged, 0.35 unsupported).</text>
</g>
<!-- ollamaruntime -->
<g id="node7" class="node">
<title>ollamaruntime</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="996.04,-189 676,-189 676,-9 996.04,-9 996.04,-189"/>
<text xml:space="preserve" text-anchor="start" x="715.41" y="-138.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="698.72" y="-117.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">Ollama · localhost:11434 · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="695.52" y="-96.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Local open&#45;weight LLM server running on&#45;</text>
<text xml:space="preserve" text-anchor="start" x="700.55" y="-78.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">machine with JSON&#45;schema constrained</text>
<text xml:space="preserve" text-anchor="start" x="710.95" y="-60.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">output (temperature 0, seed 42). Zero</text>
<text xml:space="preserve" text-anchor="start" x="754.31" y="-42.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">external network egress.</text>
</g>
<!-- rulesprovider -->
<g id="node8" class="node">
<title>rulesprovider</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-560.4 0,-560.4 0,-380.4 320.04,-380.4 320.04,-560.4"/>
<text xml:space="preserve" text-anchor="start" x="33.87" y="-510.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Deterministic Rules Provider</text>
<text xml:space="preserve" text-anchor="start" x="62.82" y="-489.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/providers/rules.py</text>
<text xml:space="preserve" text-anchor="start" x="30.79" y="-467.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Offline regex and terminology extractor</text>
<text xml:space="preserve" text-anchor="start" x="43.51" y="-449.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">(&lt;10 ms/doc) used as deterministic</text>
<text xml:space="preserve" text-anchor="start" x="23.7" y="-431.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">baseline and automatic fallback if Ollama</text>
<text xml:space="preserve" text-anchor="start" x="67.89" y="-413.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">is unreachable or times out.</text>
</g>
<!-- yammicoperationaldb -->
<g id="node9" class="node">
<title>yammicoperationaldb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1744.04,-906.44C1744.04,-915.47 1672.32,-922.8 1584.02,-922.8 1495.72,-922.8 1424,-915.47 1424,-906.44 1424,-906.44 1424,-759.16 1424,-759.16 1424,-750.13 1495.72,-742.8 1584.02,-742.8 1672.32,-742.8 1744.04,-750.13 1744.04,-759.16 1744.04,-759.16 1744.04,-906.44 1744.04,-906.44"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1744.04,-906.44C1744.04,-897.41 1672.32,-890.07 1584.02,-890.07 1495.72,-890.07 1424,-897.41 1424,-906.44"/>
<text xml:space="preserve" text-anchor="start" x="1461.19" y="-872.6" font-family="Arial" font-size="20.00" fill="#f8fafc">Operational &amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="1448.53" y="-851.6" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql · study, site, app_user, participant,</text>
<text xml:space="preserve" text-anchor="start" x="1443.54" y="-830" font-family="Arial" font-size="15.00" fill="#cbd5e1">Stores study metadata, participants, visits,</text>
<text xml:space="preserve" text-anchor="start" x="1476.88" y="-812" font-family="Arial" font-size="15.00" fill="#cbd5e1">source documents, AI extraction</text>
<text xml:space="preserve" text-anchor="start" x="1457.71" y="-794" font-family="Arial" font-size="15.00" fill="#cbd5e1">runs/proposals, human review history,</text>
<text xml:space="preserve" text-anchor="start" x="1452.28" y="-776" font-family="Arial" font-size="15.00" fill="#cbd5e1">verified eCRF values, and data queries.</text>
</g>
<!-- studyreviewrouter -->
<g id="node10" class="node">
<title>studyreviewrouter</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1809.04,-560.4 1489,-560.4 1489,-380.4 1809.04,-380.4 1809.04,-560.4"/>
<text xml:space="preserve" text-anchor="start" x="1512.85" y="-519.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Study, Review &amp; Query Router</text>
<text xml:space="preserve" text-anchor="start" x="1583.25" y="-498.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="1541.03" y="-476.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Handles /studies/{id}/dashboard,</text>
<text xml:space="preserve" text-anchor="start" x="1587.75" y="-458.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">/participants, /ecrf,</text>
<text xml:space="preserve" text-anchor="start" x="1563.97" y="-440.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">/extractions/{eid}/decision</text>
<text xml:space="preserve" text-anchor="start" x="1518.99" y="-422.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">(Accept/Correct/Reject/Defer), monitor&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1554.8" y="-404.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">only /sdv, /queries, and SSE</text>
</g>
<!-- reviewworkspace -->
<g id="node11" class="node">
<title>reviewworkspace</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2151.04,-198 1831,-198 1831,0 2151.04,0 2151.04,-198"/>
<text xml:space="preserve" text-anchor="start" x="1853.76" y="-147.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Review Workspace (UI&#45;005)</text>
<text xml:space="preserve" text-anchor="start" x="1867.46" y="-126.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/review/review_screen.dart,</text>
<text xml:space="preserve" text-anchor="start" x="1851.39" y="-105.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Three&#45;column HITL review screen: source</text>
<text xml:space="preserve" text-anchor="start" x="1872.19" y="-87.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">document with highlighted evidence</text>
<text xml:space="preserve" text-anchor="start" x="1909.73" y="-69.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">spans, AI proposals with</text>
<text xml:space="preserve" text-anchor="start" x="1853.42" y="-51.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">confidence/abstention badges, and target</text>
<text xml:space="preserve" text-anchor="start" x="1871.4" y="-33.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">eCRF field actions (Accept, Correct,</text>
</g>
<!-- auditledger -->
<g id="node12" class="node">
<title>auditledger</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1426.04,-189 1106,-189 1106,-9 1426.04,-9 1426.04,-189"/>
<text xml:space="preserve" text-anchor="start" x="1142.61" y="-138.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Ledger</text>
<text xml:space="preserve" text-anchor="start" x="1204.22" y="-117.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="1135.11" y="-96.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Appends canonical JSON events under</text>
<text xml:space="preserve" text-anchor="start" x="1142.21" y="-78.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock with SHA&#45;256</text>
<text xml:space="preserve" text-anchor="start" x="1128.23" y="-60.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">chaining (prev_hash &#45;&gt; hash) and verifies</text>
<text xml:space="preserve" text-anchor="start" x="1136.38" y="-42.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">full chain integrity via GET /audit/verify.</text>
</g>
<!-- researchnurse&#45;&gt;participantscreen -->
<g id="edge1" class="edge">
<title>researchnurse&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1736.02,-1790.92C1720.07,-1772.16 1704.87,-1751.64 1693.17,-1730.61 1676.78,-1701.16 1664.8,-1666.5 1656.22,-1634.62"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1658.86,-1634.35 1654.43,-1627.75 1653.78,-1635.67 1658.86,-1634.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1696.17,-1688.01 1696.17,-1727.61 1720.17,-1727.61 1720.17,-1688.01 1696.17,-1688.01"/>
<text xml:space="preserve" text-anchor="start" x="1704.27" y="-1704.61" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1723.17,-1688.01 1723.17,-1727.61 1905.02,-1727.61 1905.02,-1688.01 1723.17,-1688.01"/>
<text xml:space="preserve" text-anchor="start" x="1726.17" y="-1710.61" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Queues extraction (POST</text>
<text xml:space="preserve" text-anchor="start" x="1735.11" y="-1693.81" font-family="Arial" font-size="14.00" fill="#c9c9c9">/participants/{pid}/extract)</text>
</g>
<!-- researchnurse&#45;&gt;reviewworkspace -->
<g id="edge10" class="edge">
<title>researchnurse&#45;&gt;reviewworkspace</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1896.67,-1790.81C1941.22,-1724.3 1991.02,-1629.04 1991.02,-1535.5 1991.02,-1535.5 1991.02,-1535.5 1991.02,-469.4 1991.02,-381.5 1991.02,-281.85 1991.02,-208.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1993.65,-208.52 1991.02,-201.02 1988.4,-208.52 1993.65,-208.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1994.02,-994.2 1994.02,-1033.8 2018.02,-1033.8 2018.02,-994.2 1994.02,-994.2"/>
<text xml:space="preserve" text-anchor="start" x="2002.13" y="-1010.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2021.02,-994.2 2021.02,-1033.8 2273.72,-1033.8 2273.72,-994.2 2021.02,-994.2"/>
<text xml:space="preserve" text-anchor="start" x="2024.02" y="-1016.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">10. Inspects highlighted span &amp; submits</text>
<text xml:space="preserve" text-anchor="start" x="2048.56" y="-1000" font-family="Arial" font-size="14.00" fill="#c9c9c9">Accept / Correct / Reject / Defer</text>
</g>
<!-- participantscreen&#45;&gt;aiorchestrator -->
<g id="edge2" class="edge">
<title>participantscreen&#45;&gt;aiorchestrator</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1614.58,-1444.44C1603,-1398.52 1588.86,-1342.39 1576.95,-1295.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1579.56,-1294.74 1575.18,-1288.11 1574.47,-1296.03 1579.56,-1294.74"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1600.07,-1348.2 1600.07,-1381 1624.07,-1381 1624.07,-1348.2 1600.07,-1348.2"/>
<text xml:space="preserve" text-anchor="start" x="1608.18" y="-1361.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1627.07,-1348.2 1627.07,-1381 1840.87,-1381 1840.87,-1348.2 1627.07,-1348.2"/>
<text xml:space="preserve" text-anchor="start" x="1630.07" y="-1359" font-family="Arial" font-size="14.00" fill="#c9c9c9">2. Creates queued extraction_run</text>
</g>
<!-- aiorchestrator&#45;&gt;workerloop -->
<g id="edge7" class="edge">
<title>aiorchestrator&#45;&gt;workerloop</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1382.44,-1123.14C1228.41,-1058.58 1002.85,-964.06 851.9,-900.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1381.3,-1125.5 1389.23,-1125.98 1383.33,-1120.66 1381.3,-1125.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1176.51,-994.2 1176.51,-1033.8 1200.51,-1033.8 1200.51,-994.2 1176.51,-994.2"/>
<text xml:space="preserve" text-anchor="start" x="1184.62" y="-1010.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1203.51,-994.2 1203.51,-1033.8 1393.93,-1033.8 1393.93,-994.2 1203.51,-994.2"/>
<text xml:space="preserve" text-anchor="start" x="1206.51" y="-1016.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. POST /runs/{id}/extractions</text>
<text xml:space="preserve" text-anchor="start" x="1207.08" y="-1000" font-family="Arial" font-size="14.00" fill="#c9c9c9">(proposals + evidence spans)</text>
</g>
<!-- aiorchestrator&#45;&gt;yammicoperationaldb -->
<g id="edge8" class="edge">
<title>aiorchestrator&#45;&gt;yammicoperationaldb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1532.02,-1105.36C1526.29,-1067.43 1523.25,-1022.78 1530.24,-982.8 1533.11,-966.38 1537.64,-949.39 1542.88,-933.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1545.23,-934.26 1545.09,-926.32 1540.24,-932.62 1545.23,-934.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1533.24,-985.8 1533.24,-1042.2 1557.24,-1042.2 1557.24,-985.8 1533.24,-985.8"/>
<text xml:space="preserve" text-anchor="start" x="1541.35" y="-1010.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1560.24,-985.8 1560.24,-1042.2 1851.02,-1042.2 1851.02,-985.8 1560.24,-985.8"/>
<text xml:space="preserve" text-anchor="start" x="1611.85" y="-1025.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">8. Verifies exact quote span in</text>
<text xml:space="preserve" text-anchor="start" x="1563.24" y="-1008.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">source_document (HTTP 422 on mismatch) &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1654.27" y="-991.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">stores proposals</text>
</g>
<!-- workerloop&#45;&gt;apigateway -->
<g id="edge3" class="edge">
<title>workerloop&#45;&gt;apigateway</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M605.96,-743.11C592.55,-724.5 580.69,-704.03 573.26,-682.8 560.82,-647.23 561,-606.31 565.71,-570"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="566.73,-562.8 569.02,-570.7 567.04,-564.17 566.17,-570.3 565.68,-570.23 565.18,-570.16 566.05,-564.03 562.34,-569.75 566.73,-562.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="576.26,-631.8 576.26,-671.4 600.26,-671.4 600.26,-631.8 576.26,-631.8"/>
<text xml:space="preserve" text-anchor="start" x="584.37" y="-648.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#ffe0c2">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="603.26,-631.8 603.26,-671.4 875.02,-671.4 875.02,-631.8 603.26,-631.8"/>
<text xml:space="preserve" text-anchor="start" x="606.26" y="-654.4" font-family="Arial" font-size="14.00" fill="#ffe0c2">3. Polls GET /runs?status=queued &amp; reads</text>
<text xml:space="preserve" text-anchor="start" x="623.61" y="-637.6" font-family="Arial" font-size="14.00" fill="#ffe0c2">source document (service JWT, TB4)</text>
</g>
<!-- workerloop&#45;&gt;ollamaprovider -->
<g id="edge4" class="edge">
<title>workerloop&#45;&gt;ollamaprovider</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M834.84,-742.93C858.48,-724.71 881.58,-704.43 901.02,-682.8 930.99,-649.45 956.62,-607.28 976.32,-569.39"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="978.48,-570.93 979.57,-563.06 973.81,-568.53 978.48,-570.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="947.7,-631.8 947.7,-671.4 971.7,-671.4 971.7,-631.8 947.7,-631.8"/>
<text xml:space="preserve" text-anchor="start" x="955.81" y="-648.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="974.7,-631.8 974.7,-671.4 1211.8,-671.4 1211.8,-631.8 974.7,-631.8"/>
<text xml:space="preserve" text-anchor="start" x="977.7" y="-654.4" font-family="Arial" font-size="14.00" fill="#eff5fd">4. Runs structured extraction (prompt</text>
<text xml:space="preserve" text-anchor="start" x="978.86" y="-637.6" font-family="Arial" font-size="14.00" fill="#eff5fd">extract_v4, temp 0, confidence caps)</text>
</g>
<!-- workerloop&#45;&gt;rulesprovider -->
<g id="edge6" class="edge">
<title>workerloop&#45;&gt;rulesprovider</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M532.43,-797.31C454.6,-774.53 363.25,-738.35 294.72,-682.8 257.4,-652.55 227.22,-609.07 204.96,-569.4"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="207.27,-568.17 201.36,-562.86 202.67,-570.7 207.27,-568.17"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="297.72,-631.8 297.72,-671.4 321.72,-671.4 321.72,-631.8 297.72,-631.8"/>
<text xml:space="preserve" text-anchor="start" x="305.83" y="-648.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="324.72,-631.8 324.72,-671.4 533.02,-671.4 533.02,-631.8 324.72,-631.8"/>
<text xml:space="preserve" text-anchor="start" x="327.72" y="-654.4" font-family="Arial" font-size="14.00" fill="#eff5fd">6. Automatic fallback if Ollama is</text>
<text xml:space="preserve" text-anchor="start" x="333.16" y="-637.6" font-family="Arial" font-size="14.00" fill="#eff5fd">unavailable or times out (240s)</text>
</g>
<!-- ollamaprovider&#45;&gt;ollamaruntime -->
<g id="edge5" class="edge">
<title>ollamaprovider&#45;&gt;ollamaruntime</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M897.65,-380.81C880.13,-362.77 864.37,-342.48 853.44,-320.4 835.14,-283.46 829.13,-238.72 828.31,-199.23"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="830.94,-199.28 828.24,-191.81 825.69,-199.33 830.94,-199.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="856.44,-269.4 856.44,-309 880.44,-309 880.44,-269.4 856.44,-269.4"/>
<text xml:space="preserve" text-anchor="start" x="864.54" y="-286" font-family="Arial" font-weight="bold" font-size="14.00" fill="#ffe0c2">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="883.44,-269.4 883.44,-309 1126.02,-309 1126.02,-269.4 883.44,-269.4"/>
<text xml:space="preserve" text-anchor="start" x="886.44" y="-292" font-family="Arial" font-size="14.00" fill="#ffe0c2">5. Local inference qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="951.03" y="-275.2" font-family="Arial" font-size="14.00" fill="#ffe0c2">(localhost:11434)</text>
</g>
<!-- yammicoperationaldb&#45;&gt;studyreviewrouter -->
<g id="edge12" class="edge">
<title>yammicoperationaldb&#45;&gt;studyreviewrouter</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1602.02,-731.99C1611.73,-678.14 1623.62,-612.23 1633.01,-560.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1599.46,-731.42 1600.71,-739.27 1604.62,-732.36 1599.46,-731.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1623.41,-623.4 1623.41,-679.8 1654.98,-679.8 1654.98,-623.4 1623.41,-623.4"/>
<text xml:space="preserve" text-anchor="start" x="1631.41" y="-648.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">11</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1657.98,-623.4 1657.98,-679.8 1897.43,-679.8 1897.43,-623.4 1657.98,-623.4"/>
<text xml:space="preserve" text-anchor="start" x="1660.98" y="-662.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">12. Writes review_decision &amp; updates</text>
<text xml:space="preserve" text-anchor="start" x="1688.21" y="-646" font-family="Arial" font-size="14.00" fill="#c9c9c9">verified ecrf_value in one DB</text>
<text xml:space="preserve" text-anchor="start" x="1743.47" y="-629.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">transaction</text>
</g>
<!-- studyreviewrouter&#45;&gt;reviewworkspace -->
<g id="edge9" class="edge">
<title>studyreviewrouter&#45;&gt;reviewworkspace</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1631.89,-380.56C1628.86,-340.14 1632.48,-293.52 1655.82,-258 1693.7,-200.33 1758.67,-163.26 1821.39,-139.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1822.04,-142.19 1828.18,-137.14 1820.24,-137.26 1822.04,-142.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1658.82,-269.4 1658.82,-309 1682.82,-309 1682.82,-269.4 1658.82,-269.4"/>
<text xml:space="preserve" text-anchor="start" x="1666.93" y="-286" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1685.82,-269.4 1685.82,-309 1905.02,-309 1905.02,-269.4 1685.82,-269.4"/>
<text xml:space="preserve" text-anchor="start" x="1688.82" y="-292" font-family="Arial" font-size="14.00" fill="#c9c9c9">9. Streams run progress over SSE</text>
<text xml:space="preserve" text-anchor="start" x="1738.23" y="-275.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">(/runs/{rid}/events)</text>
</g>
<!-- studyreviewrouter&#45;&gt;reviewworkspace -->
<g id="edge11" class="edge">
<title>studyreviewrouter&#45;&gt;reviewworkspace</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1818.07,-410.66C1861.55,-388.38 1904.6,-358.82 1935.02,-320.4 1962.47,-285.73 1976.62,-239.21 1983.85,-197.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1817.02,-408.25 1811.49,-413.95 1819.37,-412.94 1817.02,-408.25"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1970.15,-272.8 1970.15,-305.6 2001.72,-305.6 2001.72,-272.8 1970.15,-272.8"/>
<text xml:space="preserve" text-anchor="start" x="1978.15" y="-286" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">10</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2004.72,-272.8 2004.72,-305.6 2234.84,-305.6 2234.84,-272.8 2004.72,-272.8"/>
<text xml:space="preserve" text-anchor="start" x="2007.72" y="-283.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">11. POST /extractions/{eid}/decision</text>
</g>
<!-- studyreviewrouter&#45;&gt;auditledger -->
<g id="edge13" class="edge">
<title>studyreviewrouter&#45;&gt;auditledger</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M1489.31,-433.87C1424.58,-411.63 1354.66,-376.19 1309.86,-320.4 1282.67,-286.54 1270.84,-240.45 1266.15,-199.18"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="1268.77,-199.01 1265.4,-191.81 1263.54,-199.53 1268.77,-199.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1312.86,-261 1312.86,-317.4 1344.44,-317.4 1344.44,-261 1312.86,-261"/>
<text xml:space="preserve" text-anchor="start" x="1320.86" y="-286" font-family="Arial" font-weight="bold" font-size="14.00" fill="#fcd9d2">12</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1347.44,-261 1347.44,-317.4 1604.02,-317.4 1604.02,-261 1347.44,-261"/>
<text xml:space="preserve" text-anchor="start" x="1382.92" y="-300.4" font-family="Arial" font-size="14.00" fill="#fcd9d2">13. Logs extraction.decision +</text>
<text xml:space="preserve" text-anchor="start" x="1350.44" y="-283.6" font-family="Arial" font-size="14.00" fill="#fcd9d2">ecrf.value_set/cleared (source=human +</text>
<text xml:space="preserve" text-anchor="start" x="1422.04" y="-266.8" font-family="Arial" font-size="14.00" fill="#fcd9d2">AI model/prompt)</text>
</g>
</g>
</svg>
`;case`flow_export`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3932pt" height="1084pt"
 viewBox="0.00 0.00 3932.00 1084.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1069.05)">
<!-- principalinvestigator -->
<g id="node1" class="node">
<title>principalinvestigator</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-618 0,-618 0,-438 320.04,-438 320.04,-618"/>
<text xml:space="preserve" text-anchor="start" x="48.31" y="-558" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="37.88" y="-535" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study KPIs and enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="28.28" y="-517" font-family="Arial" font-size="15.00" fill="#cbd5e1">reviews AI proposals, opens and closes</text>
<text xml:space="preserve" text-anchor="start" x="54.54" y="-499" font-family="Arial" font-size="15.00" fill="#cbd5e1">data queries, inspects audit trail</text>
<text xml:space="preserve" text-anchor="start" x="22.03" y="-481" font-family="Arial" font-size="15.00" fill="#cbd5e1">verification, and exports verified datasets.</text>
</g>
<!-- exportscreen -->
<g id="node2" class="node">
<title>exportscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1065.19,-618.5 745.15,-618.5 745.15,-437.5 1065.19,-437.5 1065.19,-618.5"/>
<text xml:space="preserve" text-anchor="start" x="841.81" y="-567.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Export Screen</text>
<text xml:space="preserve" text-anchor="start" x="784.85" y="-546.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/export/export_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="761.78" y="-525.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Downloads verified&#45;only CDISC ODM 1.3.2</text>
<text xml:space="preserve" text-anchor="start" x="768.85" y="-507.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">XML per study and FHIR R4 Bundles per</text>
<text xml:space="preserve" text-anchor="start" x="770.51" y="-489.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">participant, or pushes verified bundles to</text>
<text xml:space="preserve" text-anchor="start" x="866" y="-471.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">HAPI FHIR.</text>
</g>
<!-- apiclient -->
<g id="node3" class="node">
<title>apiclient</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1755.11,-618 1435.07,-618 1435.07,-438 1755.11,-438 1755.11,-618"/>
<text xml:space="preserve" text-anchor="start" x="1518.39" y="-558.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">API &amp; SSE Client</text>
<text xml:space="preserve" text-anchor="start" x="1541.97" y="-537.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/api/api.dart</text>
<text xml:space="preserve" text-anchor="start" x="1485.9" y="-516.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Typed REST client (Bearer JWT,</text>
<text xml:space="preserve" text-anchor="start" x="1456.28" y="-498.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">camelCase JSON) and EventSource SSE</text>
<text xml:space="preserve" text-anchor="start" x="1468.79" y="-480.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">subscriber for extraction run progress.</text>
</g>
<!-- exportengine -->
<g id="node4" class="node">
<title>exportengine</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2428.72,-618 2108.68,-618 2108.68,-438 2428.72,-438 2428.72,-618"/>
<text xml:space="preserve" text-anchor="start" x="2144.22" y="-576.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">ODM &amp; FHIR Export Engine</text>
<text xml:space="preserve" text-anchor="start" x="2156.33" y="-555.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/export/routes.py, odm.py,</text>
<text xml:space="preserve" text-anchor="start" x="2132.4" y="-534.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Exports verified eCRF values only (never</text>
<text xml:space="preserve" text-anchor="start" x="2129.88" y="-516.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">unverified AI proposals) as XSD&#45;validated</text>
<text xml:space="preserve" text-anchor="start" x="2143.67" y="-498.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">CDISC ODM 1.3.2 XML and FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="2128.21" y="-480.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">QuestionnaireResponse/Observation/Prov</text>
<text xml:space="preserve" text-anchor="start" x="2212.83" y="-462.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">enance Bundles.</text>
</g>
<!-- yammicoperationaldb -->
<g id="node5" class="node">
<title>yammicoperationaldb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3187.86,-1037.64C3187.86,-1046.67 3116.13,-1054 3027.84,-1054 2939.54,-1054 2867.82,-1046.67 2867.82,-1037.64 2867.82,-1037.64 2867.82,-890.36 2867.82,-890.36 2867.82,-881.33 2939.54,-874 3027.84,-874 3116.13,-874 3187.86,-881.33 3187.86,-890.36 3187.86,-890.36 3187.86,-1037.64 3187.86,-1037.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3187.86,-1037.64C3187.86,-1028.61 3116.13,-1021.27 3027.84,-1021.27 2939.54,-1021.27 2867.82,-1028.61 2867.82,-1037.64"/>
<text xml:space="preserve" text-anchor="start" x="2905.01" y="-1003.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Operational &amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="2892.34" y="-982.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql · study, site, app_user, participant,</text>
<text xml:space="preserve" text-anchor="start" x="2887.36" y="-961.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Stores study metadata, participants, visits,</text>
<text xml:space="preserve" text-anchor="start" x="2920.7" y="-943.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">source documents, AI extraction</text>
<text xml:space="preserve" text-anchor="start" x="2901.53" y="-925.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">runs/proposals, human review history,</text>
<text xml:space="preserve" text-anchor="start" x="2896.1" y="-907.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">verified eCRF values, and data queries.</text>
</g>
<!-- externaledc -->
<g id="node6" class="node">
<title>externaledc</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3187.86,-764 2867.82,-764 2867.82,-584 3187.86,-584 3187.86,-764"/>
<text xml:space="preserve" text-anchor="start" x="2921.68" y="-713" font-family="Arial" font-size="20.00" fill="#f0f9ff">Sponsor / External EDC</text>
<text xml:space="preserve" text-anchor="start" x="2906.13" y="-690" font-family="Arial" font-size="15.00" fill="#b6ecf7">External clinical trial EDC or sponsor</text>
<text xml:space="preserve" text-anchor="start" x="2899.03" y="-672" font-family="Arial" font-size="15.00" fill="#b6ecf7">repository (e.g. REDCap, OpenClinica,</text>
<text xml:space="preserve" text-anchor="start" x="2905.28" y="-654" font-family="Arial" font-size="15.00" fill="#b6ecf7">Castor, LogiqSuite) receiving verified</text>
<text xml:space="preserve" text-anchor="start" x="2902.8" y="-636" font-family="Arial" font-size="15.00" fill="#b6ecf7">CDISC ODM 1.3.2 XML and FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="2998.65" y="-618" font-family="Arial" font-size="15.00" fill="#b6ecf7">Bundles.</text>
</g>
<!-- hapifhir -->
<g id="node7" class="node">
<title>hapifhir</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M3187.86,-457.29C3187.86,-466.52 3116.13,-474.02 3027.84,-474.02 2939.54,-474.02 2867.82,-466.52 2867.82,-457.29 2867.82,-457.29 2867.82,-306.71 2867.82,-306.71 2867.82,-297.48 2939.54,-289.98 3027.84,-289.98 3116.13,-289.98 3187.86,-297.48 3187.86,-306.71 3187.86,-306.71 3187.86,-457.29 3187.86,-457.29"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M3187.86,-457.29C3187.86,-448.05 3116.13,-440.56 3027.84,-440.56 2939.54,-440.56 2867.82,-448.05 2867.82,-457.29"/>
<text xml:space="preserve" text-anchor="start" x="2941.71" y="-430.8" font-family="Arial" font-size="20.00" fill="#f8fafc">HAPI FHIR JPA R4</text>
<text xml:space="preserve" text-anchor="start" x="2894.87" y="-409.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2904.04" y="-388.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">Local FHIR R4 server seeded by fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2893.19" y="-370.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">seed/load.py to simulate a hospital FHIR</text>
<text xml:space="preserve" text-anchor="start" x="2926.93" y="-352.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">endpoint and receive exported</text>
<text xml:space="preserve" text-anchor="start" x="2887.35" y="-334.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">QuestionnaireResponse/Observation/Prov</text>
<text xml:space="preserve" text-anchor="start" x="2972.79" y="-316.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">enance bundles.</text>
</g>
<!-- auditledger -->
<g id="node8" class="node">
<title>auditledger</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3187.86,-180 2867.82,-180 2867.82,0 3187.86,0 3187.86,-180"/>
<text xml:space="preserve" text-anchor="start" x="2904.43" y="-129.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Ledger</text>
<text xml:space="preserve" text-anchor="start" x="2966.04" y="-108.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="2896.93" y="-87.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Appends canonical JSON events under</text>
<text xml:space="preserve" text-anchor="start" x="2904.03" y="-69.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock with SHA&#45;256</text>
<text xml:space="preserve" text-anchor="start" x="2890.05" y="-51.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">chaining (prev_hash &#45;&gt; hash) and verifies</text>
<text xml:space="preserve" text-anchor="start" x="2898.2" y="-33.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">full chain integrity via GET /audit/verify.</text>
</g>
<!-- auditchainstore -->
<g id="node9" class="node">
<title>auditchainstore</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3901.97,-163.64C3901.97,-172.67 3830.24,-180 3741.95,-180 3653.65,-180 3581.93,-172.67 3581.93,-163.64 3581.93,-163.64 3581.93,-16.36 3581.93,-16.36 3581.93,-7.33 3653.65,0 3741.95,0 3830.24,0 3901.97,-7.33 3901.97,-16.36 3901.97,-16.36 3901.97,-163.64 3901.97,-163.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3901.97,-163.64C3901.97,-154.61 3830.24,-147.27 3741.95,-147.27 3653.65,-147.27 3581.93,-154.61 3581.93,-163.64"/>
<text xml:space="preserve" text-anchor="start" x="3629.1" y="-129.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Append&#45;Only Audit Chain</text>
<text xml:space="preserve" text-anchor="start" x="3604.26" y="-108.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</text>
<text xml:space="preserve" text-anchor="start" x="3603.1" y="-87.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Hash&#45;chained audit_event table protected</text>
<text xml:space="preserve" text-anchor="start" x="3599.8" y="-69.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">by PostgreSQL triggers blocking UPDATE,</text>
<text xml:space="preserve" text-anchor="start" x="3594.39" y="-51.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">DELETE, and TRUNCATE, with optional off&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3666.9" y="-33.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">DB head&#45;hash anchor.</text>
</g>
<!-- principalinvestigator&#45;&gt;exportscreen -->
<g id="edge1" class="edge">
<title>principalinvestigator&#45;&gt;exportscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.99,-528C442.12,-528 610.45,-528 735.05,-528"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="734.93,-530.63 742.43,-528 734.93,-525.38 734.93,-530.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-531 383.04,-570.6 407.04,-570.6 407.04,-531 383.04,-531"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-547.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-531 410.04,-570.6 682.15,-570.6 682.15,-531 410.04,-531"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-553.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Requests study ODM XML or participant</text>
<text xml:space="preserve" text-anchor="start" x="497.47" y="-536.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">FHIR R4 export</text>
</g>
<!-- exportscreen&#45;&gt;apiclient -->
<g id="edge2" class="edge">
<title>exportscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1064.86,-528C1172.69,-528 1315.16,-528 1425.11,-528"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1424.78,-530.63 1432.28,-528 1424.78,-525.38 1424.78,-530.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1128.19,-531 1128.19,-570.6 1152.19,-570.6 1152.19,-531 1128.19,-531"/>
<text xml:space="preserve" text-anchor="start" x="1136.3" y="-547.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1155.19,-531 1155.19,-570.6 1372.07,-570.6 1372.07,-531 1155.19,-531"/>
<text xml:space="preserve" text-anchor="start" x="1158.19" y="-553.6" font-family="Arial" font-size="14.00" fill="#eff5fd">2. GET /studies/{id}/export/odm or</text>
<text xml:space="preserve" text-anchor="start" x="1176.86" y="-536.8" font-family="Arial" font-size="14.00" fill="#eff5fd">/participants/{pid}/export/fhir</text>
</g>
<!-- apiclient&#45;&gt;exportengine -->
<g id="edge3" class="edge">
<title>apiclient&#45;&gt;exportengine</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1754.83,-528C1858.24,-528 1993.03,-528 2098.47,-528"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2098.38,-530.63 2105.88,-528 2098.38,-525.38 2098.38,-530.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1818.11,-531 1818.11,-563.8 1842.11,-563.8 1842.11,-531 1818.11,-531"/>
<text xml:space="preserve" text-anchor="start" x="1826.22" y="-544.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1845.11,-531 1845.11,-563.8 2045.68,-563.8 2045.68,-531 1845.11,-531"/>
<text xml:space="preserve" text-anchor="start" x="1848.11" y="-541.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">3. Authenticated export request</text>
</g>
<!-- exportengine&#45;&gt;yammicoperationaldb -->
<g id="edge4" class="edge">
<title>exportengine&#45;&gt;yammicoperationaldb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2372.56,-617.96C2408.1,-646.9 2449,-677.94 2488.72,-703 2606.69,-777.43 2749.02,-845.61 2857.67,-893.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2856.39,-895.92 2864.31,-896.54 2858.51,-891.11 2856.39,-895.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2505.34,-871.84 2505.34,-911.44 2529.34,-911.44 2529.34,-871.84 2505.34,-871.84"/>
<text xml:space="preserve" text-anchor="start" x="2513.45" y="-888.44" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2532.34,-871.84 2532.34,-911.44 2791.2,-911.44 2791.2,-871.84 2532.34,-871.84"/>
<text xml:space="preserve" text-anchor="start" x="2542.71" y="-894.44" font-family="Arial" font-size="14.00" fill="#c9c9c9">4. Reads verified ecrf_value, ecrf_field</text>
<text xml:space="preserve" text-anchor="start" x="2535.34" y="-877.64" font-family="Arial" font-size="14.00" fill="#c9c9c9">(CDISC OIDs) &amp; review provenance only</text>
</g>
<!-- exportengine&#45;&gt;externaledc -->
<g id="edge5" class="edge">
<title>exportengine&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2428.42,-558.61C2554.13,-582.85 2729.33,-616.63 2857.68,-641.38"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2857.17,-643.96 2865.03,-642.8 2858.16,-638.8 2857.17,-643.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2491.72,-633.86 2491.72,-673.46 2515.72,-673.46 2515.72,-633.86 2491.72,-633.86"/>
<text xml:space="preserve" text-anchor="start" x="2499.83" y="-650.46" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2518.72,-633.86 2518.72,-673.46 2804.82,-673.46 2804.82,-633.86 2518.72,-633.86"/>
<text xml:space="preserve" text-anchor="start" x="2521.72" y="-656.46" font-family="Arial" font-size="14.00" fill="#bbfcd3">5. Streams XSD&#45;validated CDISC ODM 1.3.2</text>
<text xml:space="preserve" text-anchor="start" x="2568.41" y="-639.66" font-family="Arial" font-size="14.00" fill="#bbfcd3">XML &amp; FHIR R4 Bundle (TB6)</text>
</g>
<!-- exportengine&#45;&gt;hapifhir -->
<g id="edge6" class="edge">
<title>exportengine&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2428.7,-493.81C2448.89,-489.62 2469.28,-485.46 2488.72,-481.6 2611.73,-457.19 2750.94,-431.47 2856.95,-412.29"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2857.22,-414.91 2864.13,-410.99 2856.28,-409.74 2857.22,-414.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2508.42,-484.6 2508.42,-541 2532.42,-541 2532.42,-484.6 2508.42,-484.6"/>
<text xml:space="preserve" text-anchor="start" x="2516.53" y="-509.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2535.42,-484.6 2535.42,-541 2788.12,-541 2788.12,-484.6 2535.42,-484.6"/>
<text xml:space="preserve" text-anchor="start" x="2546.41" y="-524" font-family="Arial" font-size="14.00" fill="#bbfcd3">6. Optional POST /export/fhir/push &#45;&gt;</text>
<text xml:space="preserve" text-anchor="start" x="2538.42" y="-507.2" font-family="Arial" font-size="14.00" fill="#bbfcd3">QuestionnaireResponse, Observation &amp;</text>
<text xml:space="preserve" text-anchor="start" x="2624.41" y="-490.4" font-family="Arial" font-size="14.00" fill="#bbfcd3">Provenance</text>
</g>
<!-- exportengine&#45;&gt;auditledger -->
<g id="edge7" class="edge">
<title>exportengine&#45;&gt;auditledger</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M2371.37,-438.08C2407.16,-408.61 2448.51,-376.91 2488.72,-351.4 2606.85,-276.45 2749.65,-208 2858.45,-159.97"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2859.3,-162.46 2865.1,-157.04 2857.18,-157.66 2859.3,-162.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2515.82,-354.4 2515.82,-394 2539.82,-394 2539.82,-354.4 2515.82,-354.4"/>
<text xml:space="preserve" text-anchor="start" x="2523.93" y="-371" font-family="Arial" font-weight="bold" font-size="14.00" fill="#fcd9d2">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2542.82,-354.4 2542.82,-394 2780.72,-394 2780.72,-354.4 2542.82,-354.4"/>
<text xml:space="preserve" text-anchor="start" x="2545.82" y="-377" font-family="Arial" font-size="14.00" fill="#fcd9d2">7. Logs export.odm / export.fhir event</text>
<text xml:space="preserve" text-anchor="start" x="2590.97" y="-360.2" font-family="Arial" font-size="14.00" fill="#fcd9d2">with actor &amp; timestamp</text>
</g>
<!-- auditledger&#45;&gt;auditchainstore -->
<g id="edge8" class="edge">
<title>auditledger&#45;&gt;auditchainstore</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M3187.76,-90C3301.46,-90 3454.33,-90 3570.55,-90"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3570.44,-92.63 3577.94,-90 3570.44,-87.38 3570.44,-92.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3250.86,-93 3250.86,-125.8 3274.86,-125.8 3274.86,-93 3250.86,-93"/>
<text xml:space="preserve" text-anchor="start" x="3258.97" y="-106.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3277.86,-93 3277.86,-125.8 3518.93,-125.8 3518.93,-93 3277.86,-93"/>
<text xml:space="preserve" text-anchor="start" x="3280.86" y="-103.8" font-family="Arial" font-size="14.00" fill="#bbfcd3">8. Appends hash&#45;chained audit_event</text>
</g>
</g>
</svg>
`;case`flow_audit`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2498pt" height="795pt"
 viewBox="0.00 0.00 2498.00 795.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 780.05)">
<!-- studyreviewrouter -->
<g id="node1" class="node">
<title>studyreviewrouter</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-347 0,-347 0,-167 320.04,-167 320.04,-347"/>
<text xml:space="preserve" text-anchor="start" x="23.85" y="-305.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Study, Review &amp; Query Router</text>
<text xml:space="preserve" text-anchor="start" x="94.25" y="-284.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="52.03" y="-263.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Handles /studies/{id}/dashboard,</text>
<text xml:space="preserve" text-anchor="start" x="98.75" y="-245.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/participants, /ecrf,</text>
<text xml:space="preserve" text-anchor="start" x="74.97" y="-227.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/extractions/{eid}/decision</text>
<text xml:space="preserve" text-anchor="start" x="29.99" y="-209.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">(Accept/Correct/Reject/Defer), monitor&#45;</text>
<text xml:space="preserve" text-anchor="start" x="65.8" y="-191.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">only /sdv, /queries, and SSE</text>
</g>
<!-- auditledger -->
<g id="node2" class="node">
<title>auditledger</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1034.85,-347 714.81,-347 714.81,-167 1034.85,-167 1034.85,-347"/>
<text xml:space="preserve" text-anchor="start" x="751.42" y="-296.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Ledger</text>
<text xml:space="preserve" text-anchor="start" x="813.03" y="-275.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="743.92" y="-254.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Appends canonical JSON events under</text>
<text xml:space="preserve" text-anchor="start" x="751.02" y="-236.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock with SHA&#45;256</text>
<text xml:space="preserve" text-anchor="start" x="737.04" y="-218.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">chaining (prev_hash &#45;&gt; hash) and verifies</text>
<text xml:space="preserve" text-anchor="start" x="745.2" y="-200.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">full chain integrity via GET /audit/verify.</text>
</g>
<!-- auditchainstore -->
<g id="node3" class="node">
<title>auditchainstore</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1784.68,-317.64C1784.68,-326.67 1712.95,-334 1624.66,-334 1536.36,-334 1464.64,-326.67 1464.64,-317.64 1464.64,-317.64 1464.64,-170.36 1464.64,-170.36 1464.64,-161.33 1536.36,-154 1624.66,-154 1712.95,-154 1784.68,-161.33 1784.68,-170.36 1784.68,-170.36 1784.68,-317.64 1784.68,-317.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1784.68,-317.64C1784.68,-308.61 1712.95,-301.27 1624.66,-301.27 1536.36,-301.27 1464.64,-308.61 1464.64,-317.64"/>
<text xml:space="preserve" text-anchor="start" x="1511.81" y="-283.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Append&#45;Only Audit Chain</text>
<text xml:space="preserve" text-anchor="start" x="1486.98" y="-262.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</text>
<text xml:space="preserve" text-anchor="start" x="1485.81" y="-241.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Hash&#45;chained audit_event table protected</text>
<text xml:space="preserve" text-anchor="start" x="1482.52" y="-223.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">by PostgreSQL triggers blocking UPDATE,</text>
<text xml:space="preserve" text-anchor="start" x="1477.1" y="-205.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">DELETE, and TRUNCATE, with optional off&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1549.61" y="-187.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">DB head&#45;hash anchor.</text>
</g>
<!-- clinicalmonitor -->
<g id="node4" class="node">
<title>clinicalmonitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1034.85,-765 714.81,-765 714.81,-585 1034.85,-585 1034.85,-765"/>
<text xml:space="preserve" text-anchor="start" x="775.93" y="-705" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Monitor (CRA)</text>
<text xml:space="preserve" text-anchor="start" x="740.62" y="-682" font-family="Arial" font-size="15.00" fill="#cbd5e1">Performs source data verification (SDV),</text>
<text xml:space="preserve" text-anchor="start" x="756.41" y="-664" font-family="Arial" font-size="15.00" fill="#cbd5e1">opens and closes data queries, and</text>
<text xml:space="preserve" text-anchor="start" x="753.09" y="-646" font-family="Arial" font-size="15.00" fill="#cbd5e1">inspects the hash&#45;chained audit trail.</text>
<text xml:space="preserve" text-anchor="start" x="763.95" y="-628" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only for AI proposal review.</text>
</g>
<!-- auditscreen -->
<g id="node5" class="node">
<title>auditscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1784.68,-624 1464.64,-624 1464.64,-444 1784.68,-444 1784.68,-624"/>
<text xml:space="preserve" text-anchor="start" x="1545.18" y="-564.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Audit Trail Screen</text>
<text xml:space="preserve" text-anchor="start" x="1512.28" y="-543.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/audit/audit_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="1521.26" y="-522.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Paginated audit log viewer with</text>
<text xml:space="preserve" text-anchor="start" x="1487.91" y="-504.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">actor/source/model provenance and one&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1489.18" y="-486.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">click SHA&#45;256 chain integrity verification.</text>
</g>
<!-- apiclient -->
<g id="node6" class="node">
<title>apiclient</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2467.57,-180 2147.53,-180 2147.53,0 2467.57,0 2467.57,-180"/>
<text xml:space="preserve" text-anchor="start" x="2230.85" y="-120.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">API &amp; SSE Client</text>
<text xml:space="preserve" text-anchor="start" x="2254.43" y="-99.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/api/api.dart</text>
<text xml:space="preserve" text-anchor="start" x="2198.36" y="-78.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Typed REST client (Bearer JWT,</text>
<text xml:space="preserve" text-anchor="start" x="2168.74" y="-60.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">camelCase JSON) and EventSource SSE</text>
<text xml:space="preserve" text-anchor="start" x="2181.25" y="-42.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">subscriber for extraction run progress.</text>
</g>
<!-- studyreviewrouter&#45;&gt;auditledger -->
<g id="edge1" class="edge">
<title>studyreviewrouter&#45;&gt;auditledger</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M319.66,-257C433.95,-257 587.94,-257 704.58,-257"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="704.51,-259.63 712.01,-257 704.51,-254.38 704.51,-259.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-260 383.04,-316.4 407.04,-316.4 407.04,-260 383.04,-260"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-285" font-family="Arial" font-weight="bold" font-size="14.00" fill="#fcd9d2">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-260 410.04,-316.4 651.81,-316.4 651.81,-260 410.04,-260"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-299.4" font-family="Arial" font-size="14.00" fill="#fcd9d2">1. Emits mutation payload (actor, role,</text>
<text xml:space="preserve" text-anchor="start" x="422.76" y="-282.6" font-family="Arial" font-size="14.00" fill="#fcd9d2">action, before/after, source, model,</text>
<text xml:space="preserve" text-anchor="start" x="483.07" y="-265.8" font-family="Arial" font-size="14.00" fill="#fcd9d2">promptVersion)</text>
</g>
<!-- auditledger&#45;&gt;auditchainstore -->
<g id="edge2" class="edge">
<title>auditledger&#45;&gt;auditchainstore</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1034.43,-254.24C1157.34,-252.11 1327.35,-249.15 1453.18,-246.96"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1453.2,-249.59 1460.65,-246.83 1453.11,-244.34 1453.2,-249.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1109.51,-256.16 1109.51,-312.56 1133.51,-312.56 1133.51,-256.16 1109.51,-256.16"/>
<text xml:space="preserve" text-anchor="start" x="1117.61" y="-281.16" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1136.51,-256.16 1136.51,-312.56 1389.98,-312.56 1389.98,-256.16 1136.51,-256.16"/>
<text xml:space="preserve" text-anchor="start" x="1153.52" y="-295.56" font-family="Arial" font-size="14.00" fill="#bbfcd3">2. Acquires pg_advisory_xact_lock,</text>
<text xml:space="preserve" text-anchor="start" x="1139.51" y="-278.76" font-family="Arial" font-size="14.00" fill="#bbfcd3">hashes prev_hash + canonical JSON &#45;&gt;</text>
<text xml:space="preserve" text-anchor="start" x="1199.43" y="-261.96" font-family="Arial" font-size="14.00" fill="#bbfcd3">INSERT audit_event</text>
</g>
<!-- auditledger&#45;&gt;auditchainstore -->
<g id="edge6" class="edge">
<title>auditledger&#45;&gt;auditchainstore</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1034.56,-190.42C1054.57,-184.25 1074.98,-178.98 1094.85,-175.4 1230.35,-150.98 1268.54,-154.58 1404.64,-175.4 1420.7,-177.86 1437.21,-181.27 1453.6,-185.28"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1452.94,-187.82 1460.86,-187.11 1454.23,-182.73 1452.94,-187.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1097.85,-178.4 1097.85,-218 1121.85,-218 1121.85,-178.4 1097.85,-178.4"/>
<text xml:space="preserve" text-anchor="start" x="1105.96" y="-195" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1124.85,-178.4 1124.85,-218 1401.64,-218 1401.64,-178.4 1124.85,-178.4"/>
<text xml:space="preserve" text-anchor="start" x="1127.85" y="-201" font-family="Arial" font-size="14.00" fill="#bbfcd3">6. Recomputes SHA&#45;256 links from genesis</text>
<text xml:space="preserve" text-anchor="start" x="1190.09" y="-184.2" font-family="Arial" font-size="14.00" fill="#bbfcd3">(64 zeros) to headHash</text>
</g>
<!-- auditledger&#45;&gt;auditscreen -->
<g id="edge7" class="edge">
<title>auditledger&#45;&gt;auditscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1034.73,-319.99C1054.94,-327.82 1075.36,-335.65 1094.85,-343 1214.87,-388.23 1351,-437.35 1455.08,-474.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1453.93,-476.83 1461.88,-476.87 1455.7,-471.88 1453.93,-476.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1128.57,-456.13 1128.57,-495.73 1152.57,-495.73 1152.57,-456.13 1128.57,-456.13"/>
<text xml:space="preserve" text-anchor="start" x="1136.68" y="-472.73" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1155.57,-456.13 1155.57,-495.73 1370.92,-495.73 1370.92,-456.13 1155.57,-456.13"/>
<text xml:space="preserve" text-anchor="start" x="1158.57" y="-478.73" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. Returns {ok, count, brokenSeq,</text>
<text xml:space="preserve" text-anchor="start" x="1228.99" y="-461.93" font-family="Arial" font-size="14.00" fill="#c9c9c9">headHash}</text>
</g>
<!-- auditledger&#45;&gt;apiclient -->
<g id="edge5" class="edge">
<title>auditledger&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1025.79,-162.13C1048.36,-150.41 1071.81,-139.56 1094.85,-131 1452.24,1.73 1910.47,-32.83 2147.94,-64.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1024.6,-159.79 1019.19,-165.61 1027.05,-164.43 1024.6,-159.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1525.28,-51.16 1525.28,-83.96 1549.28,-83.96 1549.28,-51.16 1525.28,-51.16"/>
<text xml:space="preserve" text-anchor="start" x="1533.39" y="-64.36" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1552.28,-51.16 1552.28,-83.96 1724.03,-83.96 1724.03,-51.16 1552.28,-51.16"/>
<text xml:space="preserve" text-anchor="start" x="1555.28" y="-61.96" font-family="Arial" font-size="14.00" fill="#c9c9c9">5. Requests full chain walk</text>
</g>
<!-- clinicalmonitor&#45;&gt;auditscreen -->
<g id="edge3" class="edge">
<title>clinicalmonitor&#45;&gt;auditscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1034.43,-645.1C1157.78,-621.84 1328.56,-589.64 1454.51,-565.89"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1454.79,-568.51 1461.67,-564.54 1453.82,-563.35 1454.79,-568.51"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1125.88,-636.34 1125.88,-675.94 1149.88,-675.94 1149.88,-636.34 1125.88,-636.34"/>
<text xml:space="preserve" text-anchor="start" x="1133.98" y="-652.94" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1152.88,-636.34 1152.88,-675.94 1373.61,-675.94 1373.61,-636.34 1152.88,-636.34"/>
<text xml:space="preserve" text-anchor="start" x="1155.88" y="-658.94" font-family="Arial" font-size="14.00" fill="#c9c9c9">3. Opens Audit Trail &amp; clicks Verify</text>
<text xml:space="preserve" text-anchor="start" x="1244.95" y="-642.14" font-family="Arial" font-size="14.00" fill="#c9c9c9">Chain</text>
</g>
<!-- auditscreen&#45;&gt;apiclient -->
<g id="edge4" class="edge">
<title>auditscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1763.45,-444.15C1878.6,-369.06 2042.39,-262.26 2159.94,-185.6"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2161.29,-187.86 2166.14,-181.56 2158.42,-183.46 2161.29,-187.86"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1847.68,-393.39 1847.68,-426.19 1871.68,-426.19 1871.68,-393.39 1847.68,-393.39"/>
<text xml:space="preserve" text-anchor="start" x="1855.78" y="-406.59" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1874.68,-393.39 1874.68,-426.19 2084.53,-426.19 2084.53,-393.39 1874.68,-393.39"/>
<text xml:space="preserve" text-anchor="start" x="1877.68" y="-404.19" font-family="Arial" font-size="14.00" fill="#eff5fd">4. GET /audit &amp; GET /audit/verify</text>
</g>
</g>
</svg>
`;case`ontology_overview`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4782pt" height="3361pt"
 viewBox="0.00 0.00 4782.00 3361.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3346.3)">
<g id="clust1" class="cluster">
<title>cluster_ontology</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-3323.25 4744,-3323.25 4744,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-3310.35" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">YAMICC CLINICAL RESEARCH DOMAIN ONTOLOGY</text>
</g>
<!-- site -->
<g id="node1" class="node">
<title>site</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="3172.02,-3262.05 2851.98,-3262.05 2851.98,-3082.05 3172.02,-3082.05 3172.02,-3262.05"/>
<text xml:space="preserve" text-anchor="start" x="2994.77" y="-3193.05" font-family="Arial" font-size="20.00" fill="#eef2ff">Site</text>
<text xml:space="preserve" text-anchor="start" x="2875.68" y="-3170.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Participating clinical institution or hospital</text>
<text xml:space="preserve" text-anchor="start" x="2883.21" y="-3152.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">node (e.g. Erasmus MC, UMC Utrecht,</text>
<text xml:space="preserve" text-anchor="start" x="2949.91" y="-3134.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Amsterdam UMC).</text>
</g>
<!-- study -->
<g id="node2" class="node">
<title>study</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="2729.02,-3262.05 2408.98,-3262.05 2408.98,-3082.05 2729.02,-3082.05 2729.02,-3262.05"/>
<text xml:space="preserve" text-anchor="start" x="2543.43" y="-3202.05" font-family="Arial" font-size="20.00" fill="#eef2ff">Study</text>
<text xml:space="preserve" text-anchor="start" x="2429.36" y="-3179.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Clinical research protocol or registry study</text>
<text xml:space="preserve" text-anchor="start" x="2457.29" y="-3161.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">with versioned ODM&#45;shaped form</text>
<text xml:space="preserve" text-anchor="start" x="2457.27" y="-3143.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">definitions, milestones, and target</text>
<text xml:space="preserve" text-anchor="start" x="2533.57" y="-3125.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">enrolment.</text>
</g>
<!-- auditevent -->
<g id="node3" class="node">
<title>auditevent</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="409.02,-3262.05 88.98,-3262.05 88.98,-3082.05 409.02,-3082.05 409.02,-3262.05"/>
<text xml:space="preserve" text-anchor="start" x="200.64" y="-3202.05" font-family="Arial" font-size="20.00" fill="#fbd3cb">AuditEvent</text>
<text xml:space="preserve" text-anchor="start" x="125.17" y="-3179.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">Append&#45;only, SHA&#45;256 hash&#45;chained</text>
<text xml:space="preserve" text-anchor="start" x="119.76" y="-3161.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">operational record of every creation, AI</text>
<text xml:space="preserve" text-anchor="start" x="107.67" y="-3143.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">proposal, human decision, SDV, sync, and</text>
<text xml:space="preserve" text-anchor="start" x="226.07" y="-3125.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">export.</text>
</g>
<!-- evidencespan -->
<g id="node4" class="node">
<title>evidencespan</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1628.02,-582.02 1307.98,-582.02 1307.98,-402.02 1628.02,-402.02 1628.02,-582.02"/>
<text xml:space="preserve" text-anchor="start" x="1403.51" y="-522.02" font-family="Arial" font-size="20.00" fill="#ffe0c2">EvidenceSpan</text>
<text xml:space="preserve" text-anchor="start" x="1343.35" y="-499.02" font-family="Arial" font-size="15.00" fill="#f9b27c">Exact character offset [start, end] and</text>
<text xml:space="preserve" text-anchor="start" x="1365.86" y="-481.02" font-family="Arial" font-size="15.00" fill="#f9b27c">verbatim quote verified against</text>
<text xml:space="preserve" text-anchor="start" x="1351.29" y="-463.02" font-family="Arial" font-size="15.00" fill="#f9b27c">SourceDocument text (HTTP 422 if</text>
<text xml:space="preserve" text-anchor="start" x="1422.99" y="-445.02" font-family="Arial" font-size="15.00" fill="#f9b27c">mismatched).</text>
</g>
<!-- sdv -->
<g id="node5" class="node">
<title>sdv</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="1869.02,-3262.05 1548.98,-3262.05 1548.98,-3082.05 1869.02,-3082.05 1869.02,-3262.05"/>
<text xml:space="preserve" text-anchor="start" x="1576.72" y="-3193.05" font-family="Arial" font-size="20.00" fill="#fbd3cb">SourceDataVerification (SDV)</text>
<text xml:space="preserve" text-anchor="start" x="1578.52" y="-3170.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">Monitor&#45;only verification attesting that a</text>
<text xml:space="preserve" text-anchor="start" x="1584.79" y="-3152.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">verified Observation matches primary</text>
<text xml:space="preserve" text-anchor="start" x="1605.19" y="-3134.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">hospital source documentation.</text>
</g>
<!-- dataquery -->
<g id="node6" class="node">
<title>dataquery</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="2299.02,-3262.05 1978.98,-3262.05 1978.98,-3082.05 2299.02,-3082.05 2299.02,-3262.05"/>
<text xml:space="preserve" text-anchor="start" x="2090.65" y="-3193.05" font-family="Arial" font-size="20.00" fill="#fbd3cb">DataQuery</text>
<text xml:space="preserve" text-anchor="start" x="2002.68" y="-3170.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">Open or closed discrepancy query raised</text>
<text xml:space="preserve" text-anchor="start" x="2011.03" y="-3152.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">by PI or Monitor on a participant eCRF</text>
<text xml:space="preserve" text-anchor="start" x="2123.16" y="-3134.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">field.</text>
</g>
<!-- provenance -->
<g id="node7" class="node">
<title>provenance</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="1133.02,-3262.05 812.98,-3262.05 812.98,-3082.05 1133.02,-3082.05 1133.02,-3262.05"/>
<text xml:space="preserve" text-anchor="start" x="919.63" y="-3202.05" font-family="Arial" font-size="20.00" fill="#fbd3cb">Provenance</text>
<text xml:space="preserve" text-anchor="start" x="855.01" y="-3179.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">Mandatory lineage record capturing</text>
<text xml:space="preserve" text-anchor="start" x="856.28" y="-3161.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">source document, AI model/prompt</text>
<text xml:space="preserve" text-anchor="start" x="830" y="-3143.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">version, evidence span, and human verifier</text>
<text xml:space="preserve" text-anchor="start" x="895.04" y="-3125.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">for every derived value.</text>
</g>
<!-- mappingspec -->
<g id="node8" class="node">
<title>mappingspec</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="4704.02,-3262.05 4383.98,-3262.05 4383.98,-3082.05 4704.02,-3082.05 4704.02,-3262.05"/>
<text xml:space="preserve" text-anchor="start" x="4482.85" y="-3211.05" font-family="Arial" font-size="20.00" fill="#fbd3cb">MappingSpec</text>
<text xml:space="preserve" text-anchor="start" x="4433.12" y="-3188.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">Semver&#45;versioned transformation</text>
<text xml:space="preserve" text-anchor="start" x="4411.02" y="-3170.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">specification (T1–T7) with pinned code&#45;</text>
<text xml:space="preserve" text-anchor="start" x="4408.95" y="-3152.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">system versions and explicit information&#45;</text>
<text xml:space="preserve" text-anchor="start" x="4436.04" y="-3134.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">loss class (LOSSLESS, LOSSY&#45;</text>
<text xml:space="preserve" text-anchor="start" x="4441.49" y="-3116.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">DOCUMENTED, UNMAPPED,</text>
</g>
<!-- patient -->
<g id="node9" class="node">
<title>patient</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="3407.02,-2920.05 3086.98,-2920.05 3086.98,-2740.05 3407.02,-2740.05 3407.02,-2920.05"/>
<text xml:space="preserve" text-anchor="start" x="3215.87" y="-2851.05" font-family="Arial" font-size="20.00" fill="#eef2ff">Patient</text>
<text xml:space="preserve" text-anchor="start" x="3111.51" y="-2828.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Pseudonymised individual receiving care</text>
<text xml:space="preserve" text-anchor="start" x="3109.88" y="-2810.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">(e.g. GBM&#45;NL&#45;00x). Direct identifiers stay</text>
<text xml:space="preserve" text-anchor="start" x="3131.1" y="-2792.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">inside the hospital node (Zone Z1).</text>
</g>
<!-- verificationdecision -->
<g id="node10" class="node">
<title>verificationdecision</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="710.02,-2920.05 389.98,-2920.05 389.98,-2740.05 710.02,-2740.05 710.02,-2920.05"/>
<text xml:space="preserve" text-anchor="start" x="462.18" y="-2860.05" font-family="Arial" font-size="20.00" fill="#ffe0c2">VerificationDecision</text>
<text xml:space="preserve" text-anchor="start" x="421.62" y="-2837.05" font-family="Arial" font-size="15.00" fill="#f9b27c">Human review action (Accept, Correct,</text>
<text xml:space="preserve" text-anchor="start" x="418.7" y="-2819.05" font-family="Arial" font-size="15.00" fill="#f9b27c">Reject, Defer) by Nurse or PI that gates</text>
<text xml:space="preserve" text-anchor="start" x="412.84" y="-2801.05" font-family="Arial" font-size="15.00" fill="#f9b27c">promotion of an AiProposal into a verified</text>
<text xml:space="preserve" text-anchor="start" x="507.48" y="-2783.05" font-family="Arial" font-size="15.00" fill="#f9b27c">Observation.</text>
</g>
<!-- consent -->
<g id="node11" class="node">
<title>consent</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="2410.02,-2595.05 2089.98,-2595.05 2089.98,-2415.05 2410.02,-2415.05 2410.02,-2595.05"/>
<text xml:space="preserve" text-anchor="start" x="2212.75" y="-2535.05" font-family="Arial" font-size="20.00" fill="#fbd3cb">Consent</text>
<text xml:space="preserve" text-anchor="start" x="2109.1" y="-2512.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">Granular, revocable participant permission</text>
<text xml:space="preserve" text-anchor="start" x="2125.74" y="-2494.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">governing data sharing, purpose, and</text>
<text xml:space="preserve" text-anchor="start" x="2122.02" y="-2476.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">institutional access (enforced by policy</text>
<text xml:space="preserve" text-anchor="start" x="2222.9" y="-2458.05" font-family="Arial" font-size="15.00" fill="#f5b2a3">engine).</text>
</g>
<!-- condition -->
<g id="node12" class="node">
<title>condition</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="3207.02,-1928.05 2886.98,-1928.05 2886.98,-1748.05 3207.02,-1748.05 3207.02,-1928.05"/>
<text xml:space="preserve" text-anchor="start" x="3004.75" y="-1859.05" font-family="Arial" font-size="20.00" fill="#eef2ff">Condition</text>
<text xml:space="preserve" text-anchor="start" x="2907.74" y="-1836.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Oncology diagnosis, histology, grade, and</text>
<text xml:space="preserve" text-anchor="start" x="2908.21" y="-1818.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">stage (mCODE PrimaryCancerCondition /</text>
<text xml:space="preserve" text-anchor="start" x="2963.25" y="-1800.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">ICD&#45;O&#45;3 / SNOMED CT).</text>
</g>
<!-- medicationadmin -->
<g id="node13" class="node">
<title>medicationadmin</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="4182.02,-2595.05 3861.98,-2595.05 3861.98,-2415.05 4182.02,-2415.05 4182.02,-2595.05"/>
<text xml:space="preserve" text-anchor="start" x="3910.28" y="-2535.05" font-family="Arial" font-size="20.00" fill="#eef2ff">MedicationAdministration</text>
<text xml:space="preserve" text-anchor="start" x="3898.19" y="-2512.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Recorded clinical treatment exposure</text>
<text xml:space="preserve" text-anchor="start" x="3911.1" y="-2494.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">(chemotherapy, targeted therapy,</text>
<text xml:space="preserve" text-anchor="start" x="3901.52" y="-2476.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">dose/cycle) rather than self&#45;reported</text>
<text xml:space="preserve" text-anchor="start" x="3983.65" y="-2458.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">medication.</text>
</g>
<!-- procedure -->
<g id="node14" class="node">
<title>procedure</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="3811.02,-2270.05 3490.98,-2270.05 3490.98,-2090.05 3811.02,-2090.05 3811.02,-2270.05"/>
<text xml:space="preserve" text-anchor="start" x="3604.86" y="-2201.05" font-family="Arial" font-size="20.00" fill="#eef2ff">Procedure</text>
<text xml:space="preserve" text-anchor="start" x="3530.11" y="-2178.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Clinical intervention such as surgical</text>
<text xml:space="preserve" text-anchor="start" x="3519.27" y="-2160.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">resection or biopsy linked to study visits</text>
<text xml:space="preserve" text-anchor="start" x="3598.47" y="-2142.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">and specimens.</text>
</g>
<!-- observation -->
<g id="node15" class="node">
<title>observation</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="1795.02,-2595.05 1474.98,-2595.05 1474.98,-2415.05 1795.02,-2415.05 1795.02,-2595.05"/>
<text xml:space="preserve" text-anchor="start" x="1541.07" y="-2547.05" font-family="Arial" font-size="20.00" fill="#eef2ff">Observation (Verified</text>
<text xml:space="preserve" text-anchor="start" x="1577.2" y="-2523.05" font-family="Arial" font-size="20.00" fill="#eef2ff">eCRF Value)</text>
<text xml:space="preserve" text-anchor="start" x="1504.11" y="-2500.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Human&#45;verified clinical data point (labs,</text>
<text xml:space="preserve" text-anchor="start" x="1497.45" y="-2482.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">MGMT methylation, KPS, dates) linked to</text>
<text xml:space="preserve" text-anchor="start" x="1534.52" y="-2464.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">source document, coding, and</text>
<text xml:space="preserve" text-anchor="start" x="1593.72" y="-2446.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">provenance.</text>
</g>
<!-- enrolment -->
<g id="node16" class="node">
<title>enrolment</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="2711.02,-2270.05 2390.98,-2270.05 2390.98,-2090.05 2711.02,-2090.05 2711.02,-2270.05"/>
<text xml:space="preserve" text-anchor="start" x="2419.83" y="-2201.05" font-family="Arial" font-size="20.00" fill="#eef2ff">Enrolment (ResearchSubject)</text>
<text xml:space="preserve" text-anchor="start" x="2413.42" y="-2178.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Association linking a Patient to a Study at</text>
<text xml:space="preserve" text-anchor="start" x="2427.19" y="-2160.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">a Site, tracking screening, enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="2418.02" y="-2142.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">active treatment, and follow&#45;up lifecycle.</text>
</g>
<!-- specimen -->
<g id="node17" class="node">
<title>specimen</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="3749.02,-1928.05 3428.98,-1928.05 3428.98,-1748.05 3749.02,-1748.05 3749.02,-1928.05"/>
<text xml:space="preserve" text-anchor="start" x="3544.53" y="-1859.05" font-family="Arial" font-size="20.00" fill="#eef2ff">Specimen</text>
<text xml:space="preserve" text-anchor="start" x="3450.6" y="-1836.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Biological sample (tumour tissue, biobank</text>
<text xml:space="preserve" text-anchor="start" x="3456.43" y="-1818.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">material) linked to pathology documents</text>
<text xml:space="preserve" text-anchor="start" x="3494.37" y="-1800.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">and biomarker observations.</text>
</g>
<!-- terminologystandard -->
<g id="node18" class="node">
<title>terminologystandard</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M2378.02,-1569.68C2378.02,-1578.71 2306.3,-1586.05 2218,-1586.05 2129.7,-1586.05 2057.98,-1578.71 2057.98,-1569.68 2057.98,-1569.68 2057.98,-1422.41 2057.98,-1422.41 2057.98,-1413.38 2129.7,-1406.05 2218,-1406.05 2306.3,-1406.05 2378.02,-1413.38 2378.02,-1422.41 2378.02,-1422.41 2378.02,-1569.68 2378.02,-1569.68"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M2378.02,-1569.68C2378.02,-1560.66 2306.3,-1553.32 2218,-1553.32 2129.7,-1553.32 2057.98,-1560.66 2057.98,-1569.68"/>
<text xml:space="preserve" text-anchor="start" x="2121.86" y="-1526.05" font-family="Arial" font-size="20.00" fill="#f8fafc">Terminology Systems</text>
<text xml:space="preserve" text-anchor="start" x="2089.6" y="-1503.05" font-family="Arial" font-size="15.00" fill="#c2f0c2">Pinned clinical vocabularies served via</text>
<text xml:space="preserve" text-anchor="start" x="2085.46" y="-1485.05" font-family="Arial" font-size="15.00" fill="#c2f0c2">FHIR terminology operations: SNOMED</text>
<text xml:space="preserve" text-anchor="start" x="2099.66" y="-1467.05" font-family="Arial" font-size="15.00" fill="#c2f0c2">CT, LOINC, ICD&#45;10, ICD&#45;O&#45;3, NCIt,</text>
<text xml:space="preserve" text-anchor="start" x="2121.75" y="-1449.05" font-family="Arial" font-size="15.00" fill="#c2f0c2">RxNorm/ATC, HGNC/HGVS.</text>
</g>
<!-- visit -->
<g id="node19" class="node">
<title>visit</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="2777.02,-1928.05 2456.98,-1928.05 2456.98,-1748.05 2777.02,-1748.05 2777.02,-1928.05"/>
<text xml:space="preserve" text-anchor="start" x="2598.11" y="-1859.05" font-family="Arial" font-size="20.00" fill="#eef2ff">Visit</text>
<text xml:space="preserve" text-anchor="start" x="2483.58" y="-1836.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Scheduled or unscheduled clinical study</text>
<text xml:space="preserve" text-anchor="start" x="2495.67" y="-1818.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">encounter (e.g. Screening, Baseline,</text>
<text xml:space="preserve" text-anchor="start" x="2500.7" y="-1800.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Follow&#45;up) anchoring form capture.</text>
</g>
<!-- sourcedocument -->
<g id="node20" class="node">
<title>sourcedocument</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="2950.02,-1586.05 2629.98,-1586.05 2629.98,-1406.05 2950.02,-1406.05 2950.02,-1586.05"/>
<text xml:space="preserve" text-anchor="start" x="2712.74" y="-1517.05" font-family="Arial" font-size="20.00" fill="#eef2ff">SourceDocument</text>
<text xml:space="preserve" text-anchor="start" x="2670.37" y="-1494.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">Clinical free&#45;text or structured report</text>
<text xml:space="preserve" text-anchor="start" x="2656.19" y="-1476.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">(pathology, radiology/MRI, surgery note)</text>
<text xml:space="preserve" text-anchor="start" x="2674.1" y="-1458.05" font-family="Arial" font-size="15.00" fill="#c7d2fe">stored with SHA&#45;256 content hash.</text>
</g>
<!-- extractionrun -->
<g id="node21" class="node">
<title>extractionrun</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="815.02,-1255.04 494.98,-1255.04 494.98,-1075.04 815.02,-1075.04 815.02,-1255.04"/>
<text xml:space="preserve" text-anchor="start" x="592.19" y="-1195.04" font-family="Arial" font-size="20.00" fill="#ffe0c2">ExtractionRun</text>
<text xml:space="preserve" text-anchor="start" x="536.6" y="-1172.04" font-family="Arial" font-size="15.00" fill="#f9b27c">Tracked execution of an AI provider</text>
<text xml:space="preserve" text-anchor="start" x="532.45" y="-1154.04" font-family="Arial" font-size="15.00" fill="#f9b27c">(ollama or rules) over a participant or</text>
<text xml:space="preserve" text-anchor="start" x="519.5" y="-1136.04" font-family="Arial" font-size="15.00" fill="#f9b27c">document with pinned model and prompt</text>
<text xml:space="preserve" text-anchor="start" x="596.22" y="-1118.04" font-family="Arial" font-size="15.00" fill="#f9b27c">SHA&#45;256 version.</text>
</g>
<!-- fhirr4standard -->
<g id="node22" class="node">
<title>fhirr4standard</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M3330.02,-1243.59C3330.02,-1253.22 3258.3,-1261.05 3170,-1261.05 3081.7,-1261.05 3009.98,-1253.22 3009.98,-1243.59 3009.98,-1243.59 3009.98,-1086.48 3009.98,-1086.48 3009.98,-1076.85 3081.7,-1069.02 3170,-1069.02 3258.3,-1069.02 3330.02,-1076.85 3330.02,-1086.48 3330.02,-1086.48 3330.02,-1243.59 3330.02,-1243.59"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M3330.02,-1243.59C3330.02,-1233.96 3258.3,-1226.13 3170,-1226.13 3081.7,-1226.13 3009.98,-1233.96 3009.98,-1243.59"/>
<text xml:space="preserve" text-anchor="start" x="3098.04" y="-1216.04" font-family="Arial" font-size="20.00" fill="#f8fafc">HL7 FHIR R4 (+</text>
<text xml:space="preserve" text-anchor="start" x="3081.11" y="-1192.04" font-family="Arial" font-size="20.00" fill="#f8fafc">mCODE / Nictiz zib)</text>
<text xml:space="preserve" text-anchor="start" x="3030.77" y="-1169.04" font-family="Arial" font-size="15.00" fill="#c2f0c2">D9 Canonical Operational Model (DR&#45;01):</text>
<text xml:space="preserve" text-anchor="start" x="3027.84" y="-1151.04" font-family="Arial" font-size="15.00" fill="#c2f0c2">ResearchStudy, ResearchSubject, Patient,</text>
<text xml:space="preserve" text-anchor="start" x="3040.76" y="-1133.04" font-family="Arial" font-size="15.00" fill="#c2f0c2">Questionnaire/Response, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="3048.27" y="-1115.04" font-family="Arial" font-size="15.00" fill="#c2f0c2">Condition, MedicationAdministration,</text>
<text xml:space="preserve" text-anchor="start" x="3095.79" y="-1097.04" font-family="Arial" font-size="15.00" fill="#c2f0c2">Procedure, Specimen,</text>
</g>
<!-- aiproposal -->
<g id="node23" class="node">
<title>aiproposal</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="738.02,-907.02 417.98,-907.02 417.98,-727.02 738.02,-727.02 738.02,-907.02"/>
<text xml:space="preserve" text-anchor="start" x="475.74" y="-847.02" font-family="Arial" font-size="20.00" fill="#ffe0c2">AiProposal (Extraction)</text>
<text xml:space="preserve" text-anchor="start" x="445.41" y="-824.02" font-family="Arial" font-size="15.00" fill="#f9b27c">Untrusted candidate value or abstention</text>
<text xml:space="preserve" text-anchor="start" x="451.26" y="-806.02" font-family="Arial" font-size="15.00" fill="#f9b27c">produced by AI with confidence score,</text>
<text xml:space="preserve" text-anchor="start" x="447.09" y="-788.02" font-family="Arial" font-size="15.00" fill="#f9b27c">proposed terminology code, and review</text>
<text xml:space="preserve" text-anchor="start" x="469.61" y="-770.02" font-family="Arial" font-size="15.00" fill="#f9b27c">state. Never exported unverified.</text>
</g>
<!-- omopcdmstandard -->
<g id="node24" class="node">
<title>omopcdmstandard</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M4018.02,-890.66C4018.02,-899.69 3946.3,-907.02 3858,-907.02 3769.7,-907.02 3697.98,-899.69 3697.98,-890.66 3697.98,-890.66 3697.98,-743.39 3697.98,-743.39 3697.98,-734.36 3769.7,-727.02 3858,-727.02 3946.3,-727.02 4018.02,-734.36 4018.02,-743.39 4018.02,-743.39 4018.02,-890.66 4018.02,-890.66"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M4018.02,-890.66C4018.02,-881.63 3946.3,-874.3 3858,-874.3 3769.7,-874.3 3697.98,-881.63 3697.98,-890.66"/>
<text xml:space="preserve" text-anchor="start" x="3724.36" y="-856.02" font-family="Arial" font-size="20.00" fill="#f8fafc">OMOP CDM (+ Oncology Ext)</text>
<text xml:space="preserve" text-anchor="start" x="3717.51" y="-833.02" font-family="Arial" font-size="15.00" fill="#c2f0c2">D9 Derived Observational/Federated View</text>
<text xml:space="preserve" text-anchor="start" x="3714.65" y="-815.02" font-family="Arial" font-size="15.00" fill="#c2f0c2">(T3/T6): PERSON, VISIT_OCCURRENCE,</text>
<text xml:space="preserve" text-anchor="start" x="3755.91" y="-797.02" font-family="Arial" font-size="15.00" fill="#c2f0c2">CONDITION_OCCURRENCE,</text>
<text xml:space="preserve" text-anchor="start" x="3739.23" y="-779.02" font-family="Arial" font-size="15.00" fill="#c2f0c2">MEASUREMENT, OBSERVATION,</text>
<text xml:space="preserve" text-anchor="start" x="3787.98" y="-761.02" font-family="Arial" font-size="15.00" fill="#c2f0c2">DRUG_EXPOSURE,</text>
</g>
<!-- ecrffield -->
<g id="node25" class="node">
<title>ecrffield</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="1142.02,-582.02 821.98,-582.02 821.98,-402.02 1142.02,-402.02 1142.02,-582.02"/>
<text xml:space="preserve" text-anchor="start" x="942.55" y="-513.02" font-family="Arial" font-size="20.00" fill="#eef2ff">EcrfField</text>
<text xml:space="preserve" text-anchor="start" x="850.67" y="-490.02" font-family="Arial" font-size="15.00" fill="#c7d2fe">Versioned study data element definition</text>
<text xml:space="preserve" text-anchor="start" x="847.76" y="-472.02" font-family="Arial" font-size="15.00" fill="#c7d2fe">carrying value type, terminology binding,</text>
<text xml:space="preserve" text-anchor="start" x="837.38" y="-454.02" font-family="Arial" font-size="15.00" fill="#c7d2fe">and CDISC ODM/CDASH/SDTM metadata.</text>
</g>
<!-- cdiscstandard -->
<g id="node26" class="node">
<title>cdiscstandard</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M3330.02,-222.57C3330.02,-232.2 3258.3,-240.02 3170,-240.02 3081.7,-240.02 3009.98,-232.2 3009.98,-222.57 3009.98,-222.57 3009.98,-65.46 3009.98,-65.46 3009.98,-55.82 3081.7,-48 3170,-48 3258.3,-48 3330.02,-55.82 3330.02,-65.46 3330.02,-65.46 3330.02,-222.57 3330.02,-222.57"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M3330.02,-222.57C3330.02,-212.93 3258.3,-205.11 3170,-205.11 3081.7,-205.11 3009.98,-212.93 3009.98,-222.57"/>
<text xml:space="preserve" text-anchor="start" x="3066.11" y="-195.01" font-family="Arial" font-size="20.00" fill="#f8fafc">CDISC (ODM / CDASH</text>
<text xml:space="preserve" text-anchor="start" x="3096.67" y="-171.01" font-family="Arial" font-size="20.00" fill="#f8fafc">/ SDTM / ADaM)</text>
<text xml:space="preserve" text-anchor="start" x="3045.8" y="-148.01" font-family="Arial" font-size="15.00" fill="#c2f0c2">D9 Study Definition (ODM/CDASH) &amp;</text>
<text xml:space="preserve" text-anchor="start" x="3050.36" y="-130.01" font-family="Arial" font-size="15.00" fill="#c2f0c2">Derived Regulatory Tabulation View</text>
<text xml:space="preserve" text-anchor="start" x="3032.89" y="-112.01" font-family="Arial" font-size="15.00" fill="#c2f0c2">(T5/T7: SDTM domains DM, AE, MH, LB,</text>
<text xml:space="preserve" text-anchor="start" x="3029.13" y="-94.01" font-family="Arial" font-size="15.00" fill="#c2f0c2">VS, DS, EX, TU/TR/RS; ADaM deferred to</text>
<text xml:space="preserve" text-anchor="start" x="3121.22" y="-76.01" font-family="Arial" font-size="15.00" fill="#c2f0c2">post&#45;Phase 1).</text>
</g>
<!-- site&#45;&gt;patient -->
<g id="edge1" class="edge">
<title>site&#45;&gt;patient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M3073.44,-3082.16C3106.02,-3035.02 3146.12,-2977 3179.57,-2928.61"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="3181.69,-2930.16 3183.79,-2922.5 3177.37,-2927.17 3181.69,-2930.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3143.57,-2980.05 3143.57,-3022.05 3293.57,-3022.05 3293.57,-2980.05 3143.57,-2980.05"/>
<text xml:space="preserve" text-anchor="start" x="3143.57" y="-3008.05" font-family="Arial" font-size="14.00" fill="#eff5fd">hosts pseudonymised</text>
<text xml:space="preserve" text-anchor="start" x="3143.57" y="-2991.25" font-family="Arial" font-size="14.00" fill="#eff5fd">identity (Zone Z1 key)</text>
</g>
<!-- site&#45;&gt;enrolment -->
<g id="edge2" class="edge">
<title>site&#45;&gt;enrolment</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M2984.4,-3082.51C2950.76,-2978.26 2889.95,-2800.85 2822,-2655.05 2759.26,-2520.42 2671.79,-2373.01 2613.38,-2278.91"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2615.6,-2277.52 2609.41,-2272.54 2611.15,-2280.3 2615.6,-2277.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2831.48,-2655.05 2831.48,-2680.05 2933.48,-2680.05 2933.48,-2655.05 2831.48,-2655.05"/>
<text xml:space="preserve" text-anchor="start" x="2831.48" y="-2666.05" font-family="Arial" font-size="14.00" fill="#eff5fd">participates in</text>
</g>
<!-- study&#45;&gt;enrolment -->
<g id="edge3" class="edge">
<title>study&#45;&gt;enrolment</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M2558.33,-3082.14C2547.07,-2979.4 2531.31,-2805.2 2534,-2655.05 2536.32,-2525.37 2542.22,-2375.83 2546.42,-2279.96"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2549.03,-2280.33 2546.74,-2272.72 2543.79,-2280.09 2549.03,-2280.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2534,-2655.05 2534,-2680.05 2599,-2680.05 2599,-2655.05 2534,-2655.05"/>
<text xml:space="preserve" text-anchor="start" x="2534" y="-2666.05" font-family="Arial" font-size="14.00" fill="#eff5fd">includes</text>
</g>
<!-- study&#45;&gt;ecrffield -->
<g id="edge4" class="edge">
<title>study&#45;&gt;ecrffield</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M2496.17,-3082.35C2422.1,-2993.46 2302.77,-2853.85 2192,-2740.05 2125.75,-2671.98 2103.93,-2660.39 2035,-2595.05 1951.74,-2516.12 1933.33,-2493.89 1850,-2415.05 1805.47,-2372.92 1038,-1729.34 1038,-1668.05 1038,-1668.05 1038,-1668.05 1038,-816.02 1038,-739.99 1022.75,-655.34 1008.16,-591.78"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1010.77,-591.42 1006.52,-584.72 1005.66,-592.62 1010.77,-591.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1287.53,-1825.55 1287.53,-1850.55 1482.53,-1850.55 1482.53,-1825.55 1287.53,-1825.55"/>
<text xml:space="preserve" text-anchor="start" x="1287.53" y="-1836.55" font-family="Arial" font-size="14.00" fill="#eff5fd">defines versioned form items</text>
</g>
<!-- auditevent&#45;&gt;verificationdecision -->
<g id="edge5" class="edge">
<title>auditevent&#45;&gt;verificationdecision</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M289.26,-3082.07C306.98,-3048.14 329.76,-3010.37 356,-2980.05 372.31,-2961.19 391.35,-2943.15 410.99,-2926.54"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="412.44,-2928.75 416.52,-2921.94 409.08,-2924.72 412.44,-2928.75"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="356,-2988.55 356,-3013.55 538,-3013.55 538,-2988.55 356,-2988.55"/>
<text xml:space="preserve" text-anchor="start" x="356" y="-2999.55" font-family="Arial" font-size="14.00" fill="#fcd9d2">hash&#45;chains every decision</text>
</g>
<!-- auditevent&#45;&gt;consent -->
<g id="edge6" class="edge">
<title>auditevent&#45;&gt;consent</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M408.72,-3148.39C580.41,-3121.86 840.15,-3074.78 925,-3022.05 1061.42,-2937.27 1014.06,-2823.98 1151,-2740.05 1286.26,-2657.15 1694.9,-2628.39 1850,-2595.05 1925.56,-2578.81 2009.03,-2560.32 2080.08,-2544.42"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2080.33,-2547.06 2087.07,-2542.86 2079.18,-2541.93 2080.33,-2547.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1151,-2809.05 1151,-2851.05 1293,-2851.05 1293,-2809.05 1151,-2809.05"/>
<text xml:space="preserve" text-anchor="start" x="1151" y="-2837.05" font-family="Arial" font-size="14.00" fill="#fcd9d2">hash&#45;chains consent</text>
<text xml:space="preserve" text-anchor="start" x="1151" y="-2820.25" font-family="Arial" font-size="14.00" fill="#fcd9d2">&amp; access events</text>
</g>
<!-- auditevent&#45;&gt;fhirr4standard -->
<g id="edge7" class="edge">
<title>auditevent&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M241.75,-3082.31C230.23,-2877.95 231.96,-2370.22 500,-2090.05 563.86,-2023.3 643.91,-2104.2 699,-2030.05 710.13,-2015.06 710.6,-2002.68 699,-1988.05 626.4,-1896.47 515.6,-2019.63 443,-1928.05 393.3,-1865.36 409.22,-1820.56 443,-1748.05 542.78,-1533.88 636.21,-1506.65 850,-1406.05 1231.78,-1226.4 2529.43,-1180.19 2998.8,-1169.21"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2998.59,-1171.84 3006.02,-1169.04 2998.47,-1166.59 2998.59,-1171.84"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="500,-2167.55 500,-2192.55 667,-2192.55 667,-2167.55 500,-2167.55"/>
<text xml:space="preserve" text-anchor="start" x="500" y="-2178.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">AuditEvent (export view)</text>
</g>
<!-- auditevent&#45;&gt;aiproposal -->
<g id="edge8" class="edge">
<title>auditevent&#45;&gt;aiproposal</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M224.38,-3082.44C219.45,-3062.67 214.67,-3041.73 211,-3022.05 99.88,-2426.25 49,-2274.12 49,-1668.05 49,-1668.05 49,-1668.05 49,-1164.04 49,-1068.85 63.06,-1031.59 133,-967.02 208.23,-897.58 316.83,-860.41 407.91,-840.56"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="408.33,-843.16 415.12,-839.03 407.23,-838.02 408.33,-843.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="57.3,-1996.55 57.3,-2021.55 260.3,-2021.55 260.3,-1996.55 57.3,-1996.55"/>
<text xml:space="preserve" text-anchor="start" x="57.3" y="-2007.55" font-family="Arial" font-size="14.00" fill="#fcd9d2">hash&#45;chains every AI proposal</text>
</g>
<!-- evidencespan&#45;&gt;sourcedocument -->
<g id="edge9" class="edge">
<title>evidencespan&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M1585.06,-581.75C1833,-769.68 2409.26,-1206.46 2664.48,-1399.91"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="2662.71,-1401.86 2670.27,-1404.3 2665.88,-1397.67 2662.71,-1401.86"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2144.25,-975.52 2144.25,-1000.52 2316.25,-1000.52 2316.25,-975.52 2144.25,-975.52"/>
<text xml:space="preserve" text-anchor="start" x="2144.25" y="-986.52" font-family="Arial" font-size="14.00" fill="#cbd0fd">quotes exact offsets from</text>
</g>
<!-- sdv&#45;&gt;observation -->
<g id="edge10" class="edge">
<title>sdv&#45;&gt;observation</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M1699.1,-3082.05C1685.31,-2958.17 1660.42,-2734.47 1646.05,-2605.33"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="1648.68,-2605.22 1645.24,-2598.05 1643.46,-2605.8 1648.68,-2605.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1680.56,-2817.55 1680.56,-2842.55 1884.56,-2842.55 1884.56,-2817.55 1680.56,-2817.55"/>
<text xml:space="preserve" text-anchor="start" x="1680.56" y="-2828.55" font-family="Arial" font-size="14.00" fill="#fcd9d2">verifies against primary source</text>
</g>
<!-- dataquery&#45;&gt;observation -->
<g id="edge11" class="edge">
<title>dataquery&#45;&gt;observation</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M2104.2,-3082.16C2065.73,-2990.62 1997.7,-2846.67 1912,-2740.05 1870.9,-2688.92 1817.37,-2640.65 1768.33,-2601.37"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="1770.06,-2599.4 1762.56,-2596.78 1766.8,-2603.5 1770.06,-2599.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2024.32,-2817.55 2024.32,-2842.55 2165.32,-2842.55 2165.32,-2817.55 2024.32,-2817.55"/>
<text xml:space="preserve" text-anchor="start" x="2024.32" y="-2828.55" font-family="Arial" font-size="14.00" fill="#fcd9d2">flags discrepancy on</text>
</g>
<!-- provenance&#45;&gt;verificationdecision -->
<g id="edge12" class="edge">
<title>provenance&#45;&gt;verificationdecision</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M862.41,-3082.16C802.91,-3034.33 729.49,-2975.32 668.77,-2926.52"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="670.52,-2924.56 663.03,-2921.9 667.23,-2928.65 670.52,-2924.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="786.83,-2988.55 786.83,-3013.55 948.83,-3013.55 948.83,-2988.55 786.83,-2988.55"/>
<text xml:space="preserve" text-anchor="start" x="786.83" y="-2999.55" font-family="Arial" font-size="14.00" fill="#cbd0fd">captures human verifier</text>
</g>
<!-- provenance&#45;&gt;observation -->
<g id="edge13" class="edge">
<title>provenance&#45;&gt;observation</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M1131.14,-3082.17C1158.89,-3063.79 1186.65,-3043.45 1211,-3022.05 1356.55,-2894.09 1492.79,-2713.26 1569.82,-2603.14"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="1571.86,-2604.81 1573.99,-2597.16 1567.55,-2601.81 1571.86,-2604.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1468.2,-2817.55 1468.2,-2842.55 1592.2,-2842.55 1592.2,-2817.55 1468.2,-2817.55"/>
<text xml:space="preserve" text-anchor="start" x="1468.2" y="-2828.55" font-family="Arial" font-size="14.00" fill="#cbd0fd">records lineage of</text>
</g>
<!-- provenance&#45;&gt;fhirr4standard -->
<g id="edge14" class="edge">
<title>provenance&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1070.81,-3082.17C1112.26,-3037.99 1156,-2981.04 1178,-2920.05 1217.97,-2809.26 1172.14,-2772.57 1180,-2655.05 1182.49,-2617.78 1322.05,-1346.91 1349,-1321.05 1466.58,-1208.2 2568.35,-1176.64 2998.83,-1168.58"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2998.71,-1171.21 3006.16,-1168.45 2998.61,-1165.96 2998.71,-1171.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1242.53,-2167.55 1242.53,-2192.55 1409.53,-2192.55 1409.53,-2167.55 1242.53,-2167.55"/>
<text xml:space="preserve" text-anchor="start" x="1242.53" y="-2178.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">Provenance (mandatory)</text>
</g>
<!-- provenance&#45;&gt;aiproposal -->
<g id="edge15" class="edge">
<title>provenance&#45;&gt;aiproposal</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M813.2,-3110.6C626.66,-3039.69 342.46,-2930.41 335,-2920.05 92.75,-2583.37 374.79,-2393.42 287,-1988.05 254.65,-1838.66 161,-1820.9 161,-1668.05 161,-1668.05 161,-1668.05 161,-1164.04 161,-1028.36 293.34,-935.74 408.92,-880.72"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="409.85,-883.18 415.53,-877.62 407.62,-878.43 409.85,-883.18"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="294.24,-1996.55 294.24,-2021.55 516.24,-2021.55 516.24,-1996.55 294.24,-1996.55"/>
<text xml:space="preserve" text-anchor="start" x="294.24" y="-2007.55" font-family="Arial" font-size="14.00" fill="#cbd0fd">captures model &amp; prompt version</text>
</g>
<!-- mappingspec&#45;&gt;fhirr4standard -->
<g id="edge16" class="edge">
<title>mappingspec&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M4516.71,-3082.36C4468.98,-2922.11 4372.17,-2572.8 4338,-2270.05 4329.03,-2190.55 4323.04,-2168.64 4338,-2090.05 4352.48,-2014 4387.52,-2004.1 4402,-1928.05 4416.96,-1849.46 4426.9,-1824.07 4402,-1748.05 4324.55,-1511.61 4267.69,-1421.34 4040,-1321.05 3811.54,-1220.41 3522.02,-1185.08 3341.36,-1172.7"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="3341.65,-1170.08 3333.99,-1172.2 3341.3,-1175.32 3341.65,-1170.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4338,-2167.55 4338,-2192.55 4563,-2192.55 4563,-2167.55 4338,-2167.55"/>
<text xml:space="preserve" text-anchor="start" x="4338" y="-2178.55" font-family="Arial" font-size="14.00" fill="#fcd9d2">versions T1 profile &amp; IG mappings</text>
</g>
<!-- mappingspec&#45;&gt;omopcdmstandard -->
<g id="edge17" class="edge">
<title>mappingspec&#45;&gt;omopcdmstandard</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M4563.05,-3082.39C4576.08,-3014.04 4591,-2917.01 4591,-2831.05 4591,-2831.05 4591,-2831.05 4591,-2341.55 4591,-2229.75 4632.24,-2191.84 4586,-2090.05 4569.6,-2053.96 4540.99,-2063.68 4520,-2030.05 4450.89,-1919.32 4477.96,-1872.31 4438,-1748.05 4423.28,-1702.28 4419.8,-1690.7 4402,-1646.05 4358.75,-1537.56 4353.96,-1506.86 4295,-1406.05 4187.92,-1222.97 4034.93,-1028.91 3941.27,-915.85"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="3943.37,-914.28 3936.56,-910.18 3939.33,-917.63 3943.37,-914.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4520,-1988.05 4520,-2030.05 4675,-2030.05 4675,-1988.05 4520,-1988.05"/>
<text xml:space="preserve" text-anchor="start" x="4520" y="-2016.05" font-family="Arial" font-size="14.00" fill="#fcd9d2">versions T3/T6 ETL &amp;</text>
<text xml:space="preserve" text-anchor="start" x="4520" y="-1999.25" font-family="Arial" font-size="14.00" fill="#fcd9d2">detects concept&#45;0 loss</text>
</g>
<!-- mappingspec&#45;&gt;cdiscstandard -->
<g id="edge18" class="edge">
<title>mappingspec&#45;&gt;cdiscstandard</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M4611.66,-3082.13C4654.94,-3016.41 4703,-2922.77 4703,-2831.05 4703,-2831.05 4703,-2831.05 4703,-2008.05 4703,-1770.46 4546,-1734.64 4546,-1497.05 4546,-1497.05 4546,-1497.05 4546,-491.02 4546,-245.29 3710.19,-172.42 3341.38,-152.22"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="3341.53,-149.6 3333.9,-151.82 3341.25,-154.85 3341.53,-149.6"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4588.71,-1646.05 4588.71,-1688.05 4746.71,-1688.05 4746.71,-1646.05 4588.71,-1646.05"/>
<text xml:space="preserve" text-anchor="start" x="4588.71" y="-1674.05" font-family="Arial" font-size="14.00" fill="#fcd9d2">versions T5/T7</text>
<text xml:space="preserve" text-anchor="start" x="4588.71" y="-1657.25" font-family="Arial" font-size="14.00" fill="#fcd9d2">ODM/SDTM derivations</text>
</g>
<!-- patient&#45;&gt;consent -->
<g id="edge19" class="edge">
<title>patient&#45;&gt;consent</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M3087.11,-2792.01C2974.05,-2764.5 2819.46,-2724.22 2686,-2680.05 2596.78,-2650.52 2499.48,-2612.28 2419.47,-2579.18"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2420.53,-2576.78 2412.6,-2576.33 2418.52,-2581.63 2420.53,-2576.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2686,-2655.05 2686,-2680.05 2799,-2680.05 2799,-2655.05 2686,-2655.05"/>
<text xml:space="preserve" text-anchor="start" x="2686" y="-2666.05" font-family="Arial" font-size="14.00" fill="#fcd9d2">grants / revokes</text>
</g>
<!-- patient&#45;&gt;condition -->
<g id="edge20" class="edge">
<title>patient&#45;&gt;condition</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M3229.08,-2740.32C3191.77,-2555.68 3106.04,-2131.28 3067.01,-1938.08"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="3069.61,-1937.73 3065.56,-1930.9 3064.47,-1938.77 3069.61,-1937.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3149.31,-2330.05 3149.31,-2355.05 3257.31,-2355.05 3257.31,-2330.05 3149.31,-2330.05"/>
<text xml:space="preserve" text-anchor="start" x="3149.31" y="-2341.05" font-family="Arial" font-size="14.00" fill="#eff5fd">diagnosed with</text>
</g>
<!-- patient&#45;&gt;medicationadmin -->
<g id="edge21" class="edge">
<title>patient&#45;&gt;medicationadmin</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M3407,-2799.49C3515.44,-2775.84 3660.09,-2737.09 3779,-2680.05 3823.22,-2658.84 3867.92,-2629.57 3906.71,-2601.08"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="3908,-2603.39 3912.46,-2596.82 3904.87,-2599.17 3908,-2603.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3822.05,-2655.05 3822.05,-2680.05 3887.05,-2680.05 3887.05,-2655.05 3822.05,-2655.05"/>
<text xml:space="preserve" text-anchor="start" x="3822.05" y="-2666.05" font-family="Arial" font-size="14.00" fill="#eff5fd">receives</text>
</g>
<!-- patient&#45;&gt;procedure -->
<g id="edge22" class="edge">
<title>patient&#45;&gt;procedure</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M3302.33,-2740.31C3377.62,-2619.55 3511.88,-2404.19 3590.01,-2278.88"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="3592.19,-2280.34 3593.93,-2272.59 3587.73,-2277.56 3592.19,-2280.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3502.3,-2492.55 3502.3,-2517.55 3581.3,-2517.55 3581.3,-2492.55 3502.3,-2492.55"/>
<text xml:space="preserve" text-anchor="start" x="3502.3" y="-2503.55" font-family="Arial" font-size="14.00" fill="#eff5fd">undergoes</text>
</g>
<!-- patient&#45;&gt;enrolment -->
<g id="edge23" class="edge">
<title>patient&#45;&gt;enrolment</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M3177.26,-2740.49C3091.86,-2635.32 2939.54,-2458.07 2786,-2330.05 2763.25,-2311.08 2737.91,-2292.65 2712.54,-2275.59"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2714.15,-2273.51 2706.46,-2271.53 2711.24,-2277.88 2714.15,-2273.51"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3048.45,-2492.55 3048.45,-2517.55 3134.45,-2517.55 3134.45,-2492.55 3048.45,-2492.55"/>
<text xml:space="preserve" text-anchor="start" x="3048.45" y="-2503.55" font-family="Arial" font-size="14.00" fill="#eff5fd">enrolled via</text>
</g>
<!-- patient&#45;&gt;sourcedocument -->
<g id="edge24" class="edge">
<title>patient&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M3260.23,-2740.2C3292.34,-2512.04 3364.54,-1911.94 3262,-1748.05 3195.05,-1641.04 3066.02,-1576.89 2959.76,-1540.26"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2960.69,-1537.8 2952.75,-1537.88 2959.01,-1542.77 2960.69,-1537.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3314.96,-2167.55 3314.96,-2192.55 3407.96,-2192.55 3407.96,-2167.55 3314.96,-2167.55"/>
<text xml:space="preserve" text-anchor="start" x="3314.96" y="-2178.55" font-family="Arial" font-size="14.00" fill="#eff5fd">described by</text>
</g>
<!-- patient&#45;&gt;fhirr4standard -->
<g id="edge25" class="edge">
<title>patient&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M3406.74,-2744.78C3561.48,-2652.39 3784.36,-2487.83 3866,-2270.05 3963.44,-2010.12 3976.08,-1910.92 3893,-1646.05 3854.11,-1522.06 3821.78,-1493.87 3726,-1406.05 3617.09,-1306.18 3460.17,-1243.63 3340.8,-1207.52"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3341.66,-1205.03 3333.72,-1205.4 3340.15,-1210.06 3341.66,-1205.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3944.9,-1996.55 3944.9,-2021.55 4114.9,-2021.55 4114.9,-1996.55 3944.9,-1996.55"/>
<text xml:space="preserve" text-anchor="start" x="3944.9" y="-2007.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">Patient (pseudonymised)</text>
</g>
<!-- verificationdecision&#45;&gt;observation -->
<g id="edge26" class="edge">
<title>verificationdecision&#45;&gt;observation</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M709.82,-2768.45C737.43,-2758.58 765.95,-2748.75 793,-2740.05 1023.66,-2665.89 1294.2,-2593.19 1465.1,-2548.99"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1465.66,-2551.56 1472.26,-2547.14 1464.34,-2546.48 1465.66,-2551.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1068.99,-2655.05 1068.99,-2680.05 1244.99,-2680.05 1244.99,-2655.05 1068.99,-2655.05"/>
<text xml:space="preserve" text-anchor="start" x="1068.99" y="-2666.05" font-family="Arial" font-size="14.00" fill="#bbfcd3">promotes verified value to</text>
</g>
<!-- verificationdecision&#45;&gt;aiproposal -->
<g id="edge27" class="edge">
<title>verificationdecision&#45;&gt;aiproposal</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M575.71,-2740.11C606.78,-2630.33 659.24,-2437.6 694,-2270.05 719.69,-2146.22 803.48,-2092.37 732,-1988.05 690.25,-1927.11 624.7,-1984.45 577,-1928.05 381.57,-1696.98 470.6,-1562.13 440,-1261.05 431.37,-1176.14 418.77,-1151.69 440,-1069.02 453.86,-1015.06 482.01,-960.26 509.3,-915.69"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="511.43,-917.24 513.15,-909.49 506.96,-914.48 511.43,-917.24"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="577,-1825.55 577,-1850.55 789,-1850.55 789,-1825.55 577,-1825.55"/>
<text xml:space="preserve" text-anchor="start" x="577" y="-1836.55" font-family="Arial" font-size="14.00" fill="#fcd9d2">Accept / Correct / Reject / Defer</text>
</g>
<!-- consent&#45;&gt;enrolment -->
<g id="edge28" class="edge">
<title>consent&#45;&gt;enrolment</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M2274.45,-2415.16C2285.42,-2385.94 2300.61,-2354.67 2321,-2330.05 2338.64,-2308.75 2360.12,-2289.45 2382.79,-2272.33"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2384.28,-2274.49 2388.76,-2267.92 2381.16,-2270.26 2384.28,-2274.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2321,-2330.05 2321,-2355.05 2500,-2355.05 2500,-2330.05 2321,-2330.05"/>
<text xml:space="preserve" text-anchor="start" x="2321" y="-2341.05" font-family="Arial" font-size="14.00" fill="#fcd9d2">scopes permitted data use</text>
</g>
<!-- consent&#45;&gt;fhirr4standard -->
<g id="edge29" class="edge">
<title>consent&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2255.78,-2415.05C2262.4,-2286.19 2267.15,-2055.66 2222,-1988.05 2187.78,-1936.8 2136.5,-1975.35 2097,-1928.05 1945.9,-1747.11 1854.05,-1588.76 2003,-1406.05 2126.72,-1254.29 2705.68,-1195.73 2998.89,-1175.52"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2998.88,-1178.15 3006.18,-1175.02 2998.52,-1172.91 2998.88,-1178.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2097,-1825.55 2097,-1850.55 2161,-1850.55 2161,-1825.55 2097,-1825.55"/>
<text xml:space="preserve" text-anchor="start" x="2097" y="-1836.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">Consent</text>
</g>
<!-- condition&#45;&gt;terminologystandard -->
<g id="edge30" class="edge">
<title>condition&#45;&gt;terminologystandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2887,-1767.23C2868.62,-1760.28 2850.02,-1753.72 2832,-1748.05 2713.91,-1710.9 2675.72,-1732.03 2560,-1688.05 2521.06,-1673.25 2441.05,-1628.86 2368.21,-1586.61"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2369.79,-1584.49 2361.99,-1582.99 2367.15,-1589.02 2369.79,-1584.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2560,-1646.05 2560,-1688.05 2708,-1688.05 2708,-1646.05 2560,-1646.05"/>
<text xml:space="preserve" text-anchor="start" x="2560" y="-1674.05" font-family="Arial" font-size="14.00" fill="#bbfcd3">coded with ICD&#45;O&#45;3 /</text>
<text xml:space="preserve" text-anchor="start" x="2560" y="-1657.25" font-family="Arial" font-size="14.00" fill="#bbfcd3">SNOMED CT / ICD&#45;10</text>
</g>
<!-- condition&#45;&gt;fhirr4standard -->
<g id="edge31" class="edge">
<title>condition&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M3067.52,-1748.3C3089.66,-1650.27 3124.84,-1487.54 3148,-1346.05 3151.89,-1322.26 3155.43,-1296.6 3158.47,-1272.31"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3161.05,-1272.77 3159.37,-1265 3155.84,-1272.13 3161.05,-1272.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3136.43,-1475.05 3136.43,-1517.05 3306.43,-1517.05 3306.43,-1475.05 3136.43,-1475.05"/>
<text xml:space="preserve" text-anchor="start" x="3136.43" y="-1503.05" font-family="Arial" font-size="14.00" fill="#bbfcd3">Condition (mCODE</text>
<text xml:space="preserve" text-anchor="start" x="3136.43" y="-1486.25" font-family="Arial" font-size="14.00" fill="#bbfcd3">PrimaryCancerCondition)</text>
</g>
<!-- medicationadmin&#45;&gt;fhirr4standard -->
<g id="edge32" class="edge">
<title>medicationadmin&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M4030.97,-2415.43C4042.35,-2328.91 4067,-2195.28 4118,-2090.05 4132.89,-2059.32 4154.7,-2062.27 4166,-2030.05 4187.03,-1970.1 4287.66,-1592.14 4000,-1321.05 3907.04,-1233.45 3556.01,-1193.28 3341.35,-1176.56"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3341.61,-1173.95 3333.93,-1175.99 3341.21,-1179.18 3341.61,-1173.95"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4200.14,-1825.55 4200.14,-1850.55 4375.14,-1850.55 4375.14,-1825.55 4200.14,-1825.55"/>
<text xml:space="preserve" text-anchor="start" x="4200.14" y="-1836.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">MedicationAdministration</text>
</g>
<!-- procedure&#45;&gt;specimen -->
<g id="edge33" class="edge">
<title>procedure&#45;&gt;specimen</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M3634.79,-2090.16C3626.28,-2043.5 3615.83,-1986.2 3607.07,-1938.12"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="3609.69,-1937.89 3605.76,-1930.98 3604.53,-1938.83 3609.69,-1937.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3623.71,-1996.55 3623.71,-2021.55 3684.71,-2021.55 3684.71,-1996.55 3623.71,-1996.55"/>
<text xml:space="preserve" text-anchor="start" x="3623.71" y="-2007.55" font-family="Arial" font-size="14.00" fill="#eff5fd">collects</text>
</g>
<!-- procedure&#45;&gt;fhirr4standard -->
<g id="edge34" class="edge">
<title>procedure&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M3721.65,-2090.28C3753.51,-2044.62 3787.62,-1986.39 3804,-1928.05 3825.62,-1851.03 3822.11,-1825.97 3804,-1748.05 3765.67,-1583.09 3754.6,-1526.93 3636,-1406.05 3554.04,-1322.52 3436.84,-1262.34 3340.48,-1223.14"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3341.67,-1220.79 3333.73,-1220.42 3339.71,-1225.66 3341.67,-1220.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3789.29,-1654.55 3789.29,-1679.55 3866.29,-1679.55 3866.29,-1654.55 3789.29,-1654.55"/>
<text xml:space="preserve" text-anchor="start" x="3789.29" y="-1665.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">Procedure</text>
</g>
<!-- observation&#45;&gt;terminologystandard -->
<g id="edge35" class="edge">
<title>observation&#45;&gt;terminologystandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1642.84,-2415.31C1657.78,-2300.33 1700.73,-2101.22 1823,-1988.05 1895.81,-1920.66 1966.91,-1997.24 2038,-1928.05 2131.99,-1836.57 2070.49,-1765.35 2125,-1646.05 2132.65,-1629.32 2141.85,-1612.2 2151.46,-1595.8"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2153.7,-1597.16 2155.28,-1589.37 2149.19,-1594.48 2153.7,-1597.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1823,-1988.05 1823,-2030.05 1992,-2030.05 1992,-1988.05 1823,-1988.05"/>
<text xml:space="preserve" text-anchor="start" x="1823" y="-2016.05" font-family="Arial" font-size="14.00" fill="#bbfcd3">coded with SNOMED CT</text>
<text xml:space="preserve" text-anchor="start" x="1823" y="-1999.25" font-family="Arial" font-size="14.00" fill="#bbfcd3">/ LOINC / ICD&#45;O&#45;3 / NCIt</text>
</g>
<!-- observation&#45;&gt;sourcedocument -->
<g id="edge36" class="edge">
<title>observation&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M1724.25,-2415.09C1866.79,-2273.25 2154.92,-1987.44 2402,-1748.05 2429.77,-1721.14 2445.73,-1721.57 2465,-1688.05 2474.56,-1671.41 2462.91,-1660.95 2475,-1646.05 2512.29,-1600.06 2567.11,-1567.45 2620.61,-1544.72"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="2621.51,-1547.19 2627.43,-1541.9 2619.5,-1542.34 2621.51,-1547.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2149.34,-1996.55 2149.34,-2021.55 2241.34,-2021.55 2241.34,-1996.55 2149.34,-1996.55"/>
<text xml:space="preserve" text-anchor="start" x="2149.34" y="-2007.55" font-family="Arial" font-size="14.00" fill="#cbd0fd">derivedFrom</text>
</g>
<!-- observation&#45;&gt;fhirr4standard -->
<g id="edge37" class="edge">
<title>observation&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1627.32,-2415.23C1622.3,-2330.57 1620.56,-2200.06 1645,-2090.05 1715.38,-1773.18 1686.9,-1650.02 1901,-1406.05 2043.1,-1244.13 2686.9,-1190.06 2999.14,-1173.16"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2998.82,-1175.81 3006.17,-1172.78 2998.54,-1170.56 2998.82,-1175.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1711.52,-1817.05 1711.52,-1859.05 1873.52,-1859.05 1873.52,-1817.05 1711.52,-1817.05"/>
<text xml:space="preserve" text-anchor="start" x="1711.52" y="-1845.05" font-family="Arial" font-size="14.00" fill="#bbfcd3">Observation +</text>
<text xml:space="preserve" text-anchor="start" x="1711.52" y="-1828.25" font-family="Arial" font-size="14.00" fill="#bbfcd3">QuestionnaireResponse</text>
</g>
<!-- observation&#45;&gt;ecrffield -->
<g id="edge38" class="edge">
<title>observation&#45;&gt;ecrffield</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1599.11,-2415.21C1557.08,-2321.77 1478.96,-2176.53 1369,-2090.05 1195.99,-1953.97 1028.67,-2107.35 901,-1928.05 823.96,-1819.86 931.08,-899.17 969.33,-592.18"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="971.91,-592.73 970.23,-584.96 966.7,-592.08 971.91,-592.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="886.61,-1483.55 886.61,-1508.55 972.61,-1508.55 972.61,-1483.55 886.61,-1483.55"/>
<text xml:space="preserve" text-anchor="start" x="886.61" y="-1494.55" font-family="Arial" font-size="14.00" fill="#eff5fd">instantiates</text>
</g>
<!-- enrolment&#45;&gt;visit -->
<g id="edge39" class="edge">
<title>enrolment&#45;&gt;visit</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M2568.25,-2090.16C2577.31,-2043.5 2588.44,-1986.2 2597.77,-1938.12"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2600.3,-1938.84 2599.15,-1930.98 2595.15,-1937.84 2600.3,-1938.84"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2587.95,-1996.55 2587.95,-2021.55 2663.95,-2021.55 2663.95,-1996.55 2587.95,-1996.55"/>
<text xml:space="preserve" text-anchor="start" x="2587.95" y="-2007.55" font-family="Arial" font-size="14.00" fill="#eff5fd">schedules</text>
</g>
<!-- enrolment&#45;&gt;fhirr4standard -->
<g id="edge40" class="edge">
<title>enrolment&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2428.32,-2090.15C2293.56,-1981.58 2110.17,-1794.11 2222,-1646.05 2280.76,-1568.25 2351.98,-1640.29 2433,-1586.05 2517.67,-1529.36 2493.46,-1467.16 2575,-1406.05 2702.59,-1310.43 2873.53,-1246.7 2999.44,-1209.09"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2999.84,-1211.71 3006.29,-1207.07 2998.35,-1206.68 2999.84,-1211.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2222,-1654.55 2222,-1679.55 2450,-1679.55 2450,-1654.55 2222,-1654.55"/>
<text xml:space="preserve" text-anchor="start" x="2222" y="-1665.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">ResearchSubject + ResearchStudy</text>
</g>
<!-- specimen&#45;&gt;sourcedocument -->
<g id="edge41" class="edge">
<title>specimen&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M3485.22,-1748.11C3437.62,-1711.49 3378.79,-1671.72 3320,-1646.05 3200.58,-1593.89 3158.29,-1621.88 3033,-1586.05 3009.07,-1579.2 2984.12,-1571.15 2959.71,-1562.74"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="2960.82,-1560.35 2952.88,-1560.37 2959.1,-1565.31 2960.82,-1560.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3391.8,-1654.55 3391.8,-1679.55 3539.8,-1679.55 3539.8,-1654.55 3391.8,-1654.55"/>
<text xml:space="preserve" text-anchor="start" x="3391.8" y="-1665.55" font-family="Arial" font-size="14.00" fill="#cbd0fd">reported in pathology</text>
</g>
<!-- specimen&#45;&gt;fhirr4standard -->
<g id="edge42" class="edge">
<title>specimen&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M3589.3,-1748.3C3586.73,-1715.13 3580.54,-1677.83 3567,-1646.05 3503.12,-1496.15 3376.91,-1356.42 3283.88,-1266.82"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3285.81,-1265.04 3278.58,-1261.75 3282.18,-1268.83 3285.81,-1265.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3534.12,-1483.55 3534.12,-1508.55 3609.12,-1508.55 3609.12,-1483.55 3534.12,-1483.55"/>
<text xml:space="preserve" text-anchor="start" x="3534.12" y="-1494.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">Specimen</text>
</g>
<!-- visit&#45;&gt;sourcedocument -->
<g id="edge43" class="edge">
<title>visit&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M2696.32,-1748.31C2710.63,-1729.33 2724.36,-1708.73 2735,-1688.05 2749.74,-1659.39 2761.05,-1626.22 2769.46,-1595.65"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2771.91,-1596.67 2771.31,-1588.75 2766.83,-1595.31 2771.91,-1596.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2752.46,-1654.55 2752.46,-1679.55 2819.46,-1679.55 2819.46,-1654.55 2752.46,-1654.55"/>
<text xml:space="preserve" text-anchor="start" x="2752.46" y="-1665.55" font-family="Arial" font-size="14.00" fill="#eff5fd">captures</text>
</g>
<!-- sourcedocument&#45;&gt;extractionrun -->
<g id="edge44" class="edge">
<title>sourcedocument&#45;&gt;extractionrun</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M2630,-1448.49C2568.87,-1432.46 2498.19,-1416.05 2433,-1406.05 1995.1,-1338.85 1876.5,-1409.23 1438,-1346.05 1224,-1315.21 982.09,-1255.72 824.52,-1213.58"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="825.59,-1211.15 817.66,-1211.74 824.23,-1216.22 825.59,-1211.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1438,-1321.05 1438,-1346.05 1534,-1346.05 1534,-1321.05 1438,-1321.05"/>
<text xml:space="preserve" text-anchor="start" x="1438" y="-1332.05" font-family="Arial" font-size="14.00" fill="#ffe0c2">processed by</text>
</g>
<!-- sourcedocument&#45;&gt;fhirr4standard -->
<g id="edge45" class="edge">
<title>sourcedocument&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2892.58,-1406.23C2942.34,-1363.15 3002.34,-1311.2 3053.78,-1266.66"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3055.39,-1268.74 3059.35,-1261.84 3051.96,-1264.77 3055.39,-1268.74"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2980,-1321.05 2980,-1346.05 3121,-1346.05 3121,-1321.05 2980,-1321.05"/>
<text xml:space="preserve" text-anchor="start" x="2980" y="-1332.05" font-family="Arial" font-size="14.00" fill="#bbfcd3">DocumentReference</text>
</g>
<!-- extractionrun&#45;&gt;aiproposal -->
<g id="edge46" class="edge">
<title>extractionrun&#45;&gt;aiproposal</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M635.27,-1075.38C624.45,-1026.75 611.01,-966.36 599.87,-916.3"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="598.27,-909.13 603.2,-915.72 599.05,-910.3 600.39,-916.34 599.9,-916.45 599.42,-916.56 598.07,-910.52 596.61,-917.18 598.27,-909.13"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="618.81,-975.52 618.81,-1000.52 689.81,-1000.52 689.81,-975.52 618.81,-975.52"/>
<text xml:space="preserve" text-anchor="start" x="618.81" y="-986.52" font-family="Arial" font-size="14.00" fill="#ffe0c2">produces</text>
</g>
<!-- fhirr4standard&#45;&gt;omopcdmstandard -->
<g id="edge47" class="edge">
<title>fhirr4standard&#45;&gt;omopcdmstandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M3330.87,-1083.13C3438.16,-1029.17 3578.98,-958.35 3688.08,-903.48"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3688.98,-905.96 3694.5,-900.25 3686.63,-901.27 3688.98,-905.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3555.19,-967.02 3555.19,-1009.02 3771.19,-1009.02 3771.19,-967.02 3555.19,-967.02"/>
<text xml:space="preserve" text-anchor="start" x="3555.19" y="-995.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">T3/T6 derived ETL (loss tracked;</text>
<text xml:space="preserve" text-anchor="start" x="3555.19" y="-978.22" font-family="Arial" font-size="14.00" fill="#bbfcd3">never operational input)</text>
</g>
<!-- fhirr4standard&#45;&gt;cdiscstandard -->
<g id="edge48" class="edge">
<title>fhirr4standard&#45;&gt;cdiscstandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M3170,-1068.17C3170,-877.24 3170,-450.77 3170,-251.47"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3172.63,-251.52 3170,-244.02 3167.38,-251.52 3172.63,-251.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3170,-642.02 3170,-667.02 3398,-667.02 3398,-642.02 3170,-642.02"/>
<text xml:space="preserve" text-anchor="start" x="3170" y="-653.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">T5/T7 derived SDTM / ODM export</text>
</g>
<!-- aiproposal&#45;&gt;evidencespan -->
<g id="edge49" class="edge">
<title>aiproposal&#45;&gt;evidencespan</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M737.88,-758C896.09,-700.58 1137.36,-613.02 1298.75,-554.45"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="1299.3,-557.04 1305.45,-552.02 1297.51,-552.11 1299.3,-557.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1049.69,-642.02 1049.69,-667.02 1136.69,-667.02 1136.69,-642.02 1049.69,-642.02"/>
<text xml:space="preserve" text-anchor="start" x="1049.69" y="-653.02" font-family="Arial" font-size="14.00" fill="#cbd0fd">grounded in</text>
</g>
<!-- aiproposal&#45;&gt;ecrffield -->
<g id="edge50" class="edge">
<title>aiproposal&#45;&gt;ecrffield</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M689.2,-727.12C743.07,-684.05 807.83,-632.27 862.73,-588.38"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="864.18,-590.59 868.39,-583.85 860.9,-586.49 864.18,-590.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="792.11,-642.02 792.11,-667.02 848.11,-667.02 848.11,-642.02 792.11,-642.02"/>
<text xml:space="preserve" text-anchor="start" x="792.11" y="-653.02" font-family="Arial" font-size="14.00" fill="#eff5fd">targets</text>
</g>
<!-- ecrffield&#45;&gt;cdiscstandard -->
<g id="edge51" class="edge">
<title>ecrffield&#45;&gt;cdiscstandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1141.84,-433.14C1178.04,-421.54 1216.56,-410.38 1253,-402.02 1887.94,-256.5 2661.38,-183.95 2998.82,-157.33"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2998.88,-159.96 3006.15,-156.76 2998.47,-154.73 2998.88,-159.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1774.12,-300.02 1774.12,-342.02 1929.12,-342.02 1929.12,-300.02 1774.12,-300.02"/>
<text xml:space="preserve" text-anchor="start" x="1774.12" y="-328.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">ODM ItemDef / CDASH</text>
<text xml:space="preserve" text-anchor="start" x="1774.12" y="-311.22" font-family="Arial" font-size="14.00" fill="#bbfcd3">/ Questionnaire.item</text>
</g>
</g>
</svg>
`;case`ontology_standards`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3416pt" height="3992pt"
 viewBox="0.00 0.00 3416.00 3992.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3977.05)">
<!-- patient -->
<g id="node1" class="node">
<title>patient</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="320.04,-1277 0,-1277 0,-1097 320.04,-1097 320.04,-1277"/>
<text xml:space="preserve" text-anchor="start" x="128.89" y="-1208" font-family="Arial" font-size="20.00" fill="#eef2ff">Patient</text>
<text xml:space="preserve" text-anchor="start" x="24.53" y="-1185" font-family="Arial" font-size="15.00" fill="#c7d2fe">Pseudonymised individual receiving care</text>
<text xml:space="preserve" text-anchor="start" x="22.9" y="-1167" font-family="Arial" font-size="15.00" fill="#c7d2fe">(e.g. GBM&#45;NL&#45;00x). Direct identifiers stay</text>
<text xml:space="preserve" text-anchor="start" x="44.12" y="-1149" font-family="Arial" font-size="15.00" fill="#c7d2fe">inside the hospital node (Zone Z1).</text>
</g>
<!-- condition -->
<g id="node2" class="node">
<title>condition</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="1435.12,-2824 1115.08,-2824 1115.08,-2644 1435.12,-2644 1435.12,-2824"/>
<text xml:space="preserve" text-anchor="start" x="1232.85" y="-2755" font-family="Arial" font-size="20.00" fill="#eef2ff">Condition</text>
<text xml:space="preserve" text-anchor="start" x="1135.84" y="-2732" font-family="Arial" font-size="15.00" fill="#c7d2fe">Oncology diagnosis, histology, grade, and</text>
<text xml:space="preserve" text-anchor="start" x="1136.31" y="-2714" font-family="Arial" font-size="15.00" fill="#c7d2fe">stage (mCODE PrimaryCancerCondition /</text>
<text xml:space="preserve" text-anchor="start" x="1191.35" y="-2696" font-family="Arial" font-size="15.00" fill="#c7d2fe">ICD&#45;O&#45;3 / SNOMED CT).</text>
</g>
<!-- medicationadmin -->
<g id="node3" class="node">
<title>medicationadmin</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="902.08,-1935 582.04,-1935 582.04,-1755 902.08,-1755 902.08,-1935"/>
<text xml:space="preserve" text-anchor="start" x="630.34" y="-1875" font-family="Arial" font-size="20.00" fill="#eef2ff">MedicationAdministration</text>
<text xml:space="preserve" text-anchor="start" x="618.25" y="-1852" font-family="Arial" font-size="15.00" fill="#c7d2fe">Recorded clinical treatment exposure</text>
<text xml:space="preserve" text-anchor="start" x="631.16" y="-1834" font-family="Arial" font-size="15.00" fill="#c7d2fe">(chemotherapy, targeted therapy,</text>
<text xml:space="preserve" text-anchor="start" x="621.58" y="-1816" font-family="Arial" font-size="15.00" fill="#c7d2fe">dose/cycle) rather than self&#45;reported</text>
<text xml:space="preserve" text-anchor="start" x="703.71" y="-1798" font-family="Arial" font-size="15.00" fill="#c7d2fe">medication.</text>
</g>
<!-- procedure -->
<g id="node4" class="node">
<title>procedure</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="902.08,-1533 582.04,-1533 582.04,-1353 902.08,-1353 902.08,-1533"/>
<text xml:space="preserve" text-anchor="start" x="695.92" y="-1464" font-family="Arial" font-size="20.00" fill="#eef2ff">Procedure</text>
<text xml:space="preserve" text-anchor="start" x="621.17" y="-1441" font-family="Arial" font-size="15.00" fill="#c7d2fe">Clinical intervention such as surgical</text>
<text xml:space="preserve" text-anchor="start" x="610.33" y="-1423" font-family="Arial" font-size="15.00" fill="#c7d2fe">resection or biopsy linked to study visits</text>
<text xml:space="preserve" text-anchor="start" x="689.53" y="-1405" font-family="Arial" font-size="15.00" fill="#c7d2fe">and specimens.</text>
</g>
<!-- consent -->
<g id="node5" class="node">
<title>consent</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="902.08,-458 582.04,-458 582.04,-278 902.08,-278 902.08,-458"/>
<text xml:space="preserve" text-anchor="start" x="704.81" y="-398" font-family="Arial" font-size="20.00" fill="#fbd3cb">Consent</text>
<text xml:space="preserve" text-anchor="start" x="601.16" y="-375" font-family="Arial" font-size="15.00" fill="#f5b2a3">Granular, revocable participant permission</text>
<text xml:space="preserve" text-anchor="start" x="617.8" y="-357" font-family="Arial" font-size="15.00" fill="#f5b2a3">governing data sharing, purpose, and</text>
<text xml:space="preserve" text-anchor="start" x="614.08" y="-339" font-family="Arial" font-size="15.00" fill="#f5b2a3">institutional access (enforced by policy</text>
<text xml:space="preserve" text-anchor="start" x="714.96" y="-321" font-family="Arial" font-size="15.00" fill="#f5b2a3">engine).</text>
</g>
<!-- enrolment -->
<g id="node6" class="node">
<title>enrolment</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="2050.16,-777 1730.12,-777 1730.12,-597 2050.16,-597 2050.16,-777"/>
<text xml:space="preserve" text-anchor="start" x="1758.97" y="-708" font-family="Arial" font-size="20.00" fill="#eef2ff">Enrolment (ResearchSubject)</text>
<text xml:space="preserve" text-anchor="start" x="1752.56" y="-685" font-family="Arial" font-size="15.00" fill="#c7d2fe">Association linking a Patient to a Study at</text>
<text xml:space="preserve" text-anchor="start" x="1766.33" y="-667" font-family="Arial" font-size="15.00" fill="#c7d2fe">a Site, tracking screening, enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="1757.16" y="-649" font-family="Arial" font-size="15.00" fill="#c7d2fe">active treatment, and follow&#45;up lifecycle.</text>
</g>
<!-- sourcedocument -->
<g id="node7" class="node">
<title>sourcedocument</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="2050.16,-1511 1730.12,-1511 1730.12,-1331 2050.16,-1331 2050.16,-1511"/>
<text xml:space="preserve" text-anchor="start" x="1812.88" y="-1442" font-family="Arial" font-size="20.00" fill="#eef2ff">SourceDocument</text>
<text xml:space="preserve" text-anchor="start" x="1770.51" y="-1419" font-family="Arial" font-size="15.00" fill="#c7d2fe">Clinical free&#45;text or structured report</text>
<text xml:space="preserve" text-anchor="start" x="1756.33" y="-1401" font-family="Arial" font-size="15.00" fill="#c7d2fe">(pathology, radiology/MRI, surgery note)</text>
<text xml:space="preserve" text-anchor="start" x="1774.24" y="-1383" font-family="Arial" font-size="15.00" fill="#c7d2fe">stored with SHA&#45;256 content hash.</text>
</g>
<!-- fhirr4standard -->
<g id="node8" class="node">
<title>fhirr4standard</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M2718.2,-1905.56C2718.2,-1915.19 2646.48,-1923.01 2558.18,-1923.01 2469.88,-1923.01 2398.16,-1915.19 2398.16,-1905.56 2398.16,-1905.56 2398.16,-1748.44 2398.16,-1748.44 2398.16,-1738.81 2469.88,-1730.99 2558.18,-1730.99 2646.48,-1730.99 2718.2,-1738.81 2718.2,-1748.44 2718.2,-1748.44 2718.2,-1905.56 2718.2,-1905.56"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M2718.2,-1905.56C2718.2,-1895.92 2646.48,-1888.1 2558.18,-1888.1 2469.88,-1888.1 2398.16,-1895.92 2398.16,-1905.56"/>
<text xml:space="preserve" text-anchor="start" x="2486.22" y="-1878" font-family="Arial" font-size="20.00" fill="#f8fafc">HL7 FHIR R4 (+</text>
<text xml:space="preserve" text-anchor="start" x="2469.29" y="-1854" font-family="Arial" font-size="20.00" fill="#f8fafc">mCODE / Nictiz zib)</text>
<text xml:space="preserve" text-anchor="start" x="2418.95" y="-1831" font-family="Arial" font-size="15.00" fill="#c2f0c2">D9 Canonical Operational Model (DR&#45;01):</text>
<text xml:space="preserve" text-anchor="start" x="2416.02" y="-1813" font-family="Arial" font-size="15.00" fill="#c2f0c2">ResearchStudy, ResearchSubject, Patient,</text>
<text xml:space="preserve" text-anchor="start" x="2428.94" y="-1795" font-family="Arial" font-size="15.00" fill="#c2f0c2">Questionnaire/Response, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="2436.45" y="-1777" font-family="Arial" font-size="15.00" fill="#c2f0c2">Condition, MedicationAdministration,</text>
<text xml:space="preserve" text-anchor="start" x="2483.97" y="-1759" font-family="Arial" font-size="15.00" fill="#c2f0c2">Procedure, Specimen,</text>
</g>
<!-- provenance -->
<g id="node9" class="node">
<title>provenance</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="320.04,-2929 0,-2929 0,-2749 320.04,-2749 320.04,-2929"/>
<text xml:space="preserve" text-anchor="start" x="106.65" y="-2869" font-family="Arial" font-size="20.00" fill="#fbd3cb">Provenance</text>
<text xml:space="preserve" text-anchor="start" x="42.03" y="-2846" font-family="Arial" font-size="15.00" fill="#f5b2a3">Mandatory lineage record capturing</text>
<text xml:space="preserve" text-anchor="start" x="43.3" y="-2828" font-family="Arial" font-size="15.00" fill="#f5b2a3">source document, AI model/prompt</text>
<text xml:space="preserve" text-anchor="start" x="17.02" y="-2810" font-family="Arial" font-size="15.00" fill="#f5b2a3">version, evidence span, and human verifier</text>
<text xml:space="preserve" text-anchor="start" x="82.06" y="-2792" font-family="Arial" font-size="15.00" fill="#f5b2a3">for every derived value.</text>
</g>
<!-- observation -->
<g id="node10" class="node">
<title>observation</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="1435.12,-2527 1115.08,-2527 1115.08,-2347 1435.12,-2347 1435.12,-2527"/>
<text xml:space="preserve" text-anchor="start" x="1181.17" y="-2479" font-family="Arial" font-size="20.00" fill="#eef2ff">Observation (Verified</text>
<text xml:space="preserve" text-anchor="start" x="1217.3" y="-2455" font-family="Arial" font-size="20.00" fill="#eef2ff">eCRF Value)</text>
<text xml:space="preserve" text-anchor="start" x="1144.21" y="-2432" font-family="Arial" font-size="15.00" fill="#c7d2fe">Human&#45;verified clinical data point (labs,</text>
<text xml:space="preserve" text-anchor="start" x="1137.55" y="-2414" font-family="Arial" font-size="15.00" fill="#c7d2fe">MGMT methylation, KPS, dates) linked to</text>
<text xml:space="preserve" text-anchor="start" x="1174.62" y="-2396" font-family="Arial" font-size="15.00" fill="#c7d2fe">source document, coding, and</text>
<text xml:space="preserve" text-anchor="start" x="1233.82" y="-2378" font-family="Arial" font-size="15.00" fill="#c7d2fe">provenance.</text>
</g>
<!-- auditevent -->
<g id="node11" class="node">
<title>auditevent</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="320.04,-307 0,-307 0,-127 320.04,-127 320.04,-307"/>
<text xml:space="preserve" text-anchor="start" x="111.66" y="-247" font-family="Arial" font-size="20.00" fill="#fbd3cb">AuditEvent</text>
<text xml:space="preserve" text-anchor="start" x="36.19" y="-224" font-family="Arial" font-size="15.00" fill="#f5b2a3">Append&#45;only, SHA&#45;256 hash&#45;chained</text>
<text xml:space="preserve" text-anchor="start" x="30.78" y="-206" font-family="Arial" font-size="15.00" fill="#f5b2a3">operational record of every creation, AI</text>
<text xml:space="preserve" text-anchor="start" x="18.69" y="-188" font-family="Arial" font-size="15.00" fill="#f5b2a3">proposal, human decision, SDV, sync, and</text>
<text xml:space="preserve" text-anchor="start" x="137.09" y="-170" font-family="Arial" font-size="15.00" fill="#f5b2a3">export.</text>
</g>
<!-- mappingspec -->
<g id="node12" class="node">
<title>mappingspec</title>
<polygon fill="#ac4d39" stroke="#853a2d" stroke-width="0" points="320.04,-3788 0,-3788 0,-3608 320.04,-3608 320.04,-3788"/>
<text xml:space="preserve" text-anchor="start" x="98.87" y="-3737" font-family="Arial" font-size="20.00" fill="#fbd3cb">MappingSpec</text>
<text xml:space="preserve" text-anchor="start" x="49.14" y="-3714" font-family="Arial" font-size="15.00" fill="#f5b2a3">Semver&#45;versioned transformation</text>
<text xml:space="preserve" text-anchor="start" x="27.04" y="-3696" font-family="Arial" font-size="15.00" fill="#f5b2a3">specification (T1–T7) with pinned code&#45;</text>
<text xml:space="preserve" text-anchor="start" x="24.97" y="-3678" font-family="Arial" font-size="15.00" fill="#f5b2a3">system versions and explicit information&#45;</text>
<text xml:space="preserve" text-anchor="start" x="52.06" y="-3660" font-family="Arial" font-size="15.00" fill="#f5b2a3">loss class (LOSSLESS, LOSSY&#45;</text>
<text xml:space="preserve" text-anchor="start" x="57.51" y="-3642" font-family="Arial" font-size="15.00" fill="#f5b2a3">DOCUMENTED, UNMAPPED,</text>
</g>
<!-- omopcdmstandard -->
<g id="node13" class="node">
<title>omopcdmstandard</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M3386.24,-3401.64C3386.24,-3410.67 3314.52,-3418 3226.22,-3418 3137.92,-3418 3066.2,-3410.67 3066.2,-3401.64 3066.2,-3401.64 3066.2,-3254.36 3066.2,-3254.36 3066.2,-3245.33 3137.92,-3238 3226.22,-3238 3314.52,-3238 3386.24,-3245.33 3386.24,-3254.36 3386.24,-3254.36 3386.24,-3401.64 3386.24,-3401.64"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M3386.24,-3401.64C3386.24,-3392.61 3314.52,-3385.27 3226.22,-3385.27 3137.92,-3385.27 3066.2,-3392.61 3066.2,-3401.64"/>
<text xml:space="preserve" text-anchor="start" x="3092.58" y="-3367" font-family="Arial" font-size="20.00" fill="#f8fafc">OMOP CDM (+ Oncology Ext)</text>
<text xml:space="preserve" text-anchor="start" x="3085.73" y="-3344" font-family="Arial" font-size="15.00" fill="#c2f0c2">D9 Derived Observational/Federated View</text>
<text xml:space="preserve" text-anchor="start" x="3082.87" y="-3326" font-family="Arial" font-size="15.00" fill="#c2f0c2">(T3/T6): PERSON, VISIT_OCCURRENCE,</text>
<text xml:space="preserve" text-anchor="start" x="3124.13" y="-3308" font-family="Arial" font-size="15.00" fill="#c2f0c2">CONDITION_OCCURRENCE,</text>
<text xml:space="preserve" text-anchor="start" x="3107.45" y="-3290" font-family="Arial" font-size="15.00" fill="#c2f0c2">MEASUREMENT, OBSERVATION,</text>
<text xml:space="preserve" text-anchor="start" x="3156.2" y="-3272" font-family="Arial" font-size="15.00" fill="#c2f0c2">DRUG_EXPOSURE,</text>
</g>
<!-- cdiscstandard -->
<g id="node14" class="node">
<title>cdiscstandard</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M3386.24,-2518.56C3386.24,-2528.19 3314.52,-2536.01 3226.22,-2536.01 3137.92,-2536.01 3066.2,-2528.19 3066.2,-2518.56 3066.2,-2518.56 3066.2,-2361.44 3066.2,-2361.44 3066.2,-2351.81 3137.92,-2343.99 3226.22,-2343.99 3314.52,-2343.99 3386.24,-2351.81 3386.24,-2361.44 3386.24,-2361.44 3386.24,-2518.56 3386.24,-2518.56"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M3386.24,-2518.56C3386.24,-2508.92 3314.52,-2501.1 3226.22,-2501.1 3137.92,-2501.1 3066.2,-2508.92 3066.2,-2518.56"/>
<text xml:space="preserve" text-anchor="start" x="3122.33" y="-2491" font-family="Arial" font-size="20.00" fill="#f8fafc">CDISC (ODM / CDASH</text>
<text xml:space="preserve" text-anchor="start" x="3152.89" y="-2467" font-family="Arial" font-size="20.00" fill="#f8fafc">/ SDTM / ADaM)</text>
<text xml:space="preserve" text-anchor="start" x="3102.02" y="-2444" font-family="Arial" font-size="15.00" fill="#c2f0c2">D9 Study Definition (ODM/CDASH) &amp;</text>
<text xml:space="preserve" text-anchor="start" x="3106.58" y="-2426" font-family="Arial" font-size="15.00" fill="#c2f0c2">Derived Regulatory Tabulation View</text>
<text xml:space="preserve" text-anchor="start" x="3089.11" y="-2408" font-family="Arial" font-size="15.00" fill="#c2f0c2">(T5/T7: SDTM domains DM, AE, MH, LB,</text>
<text xml:space="preserve" text-anchor="start" x="3085.35" y="-2390" font-family="Arial" font-size="15.00" fill="#c2f0c2">VS, DS, EX, TU/TR/RS; ADaM deferred to</text>
<text xml:space="preserve" text-anchor="start" x="3177.44" y="-2372" font-family="Arial" font-size="15.00" fill="#c2f0c2">post&#45;Phase 1).</text>
</g>
<!-- terminologystandard -->
<g id="node15" class="node">
<title>terminologystandard</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M2050.16,-2803.64C2050.16,-2812.67 1978.44,-2820 1890.14,-2820 1801.84,-2820 1730.12,-2812.67 1730.12,-2803.64 1730.12,-2803.64 1730.12,-2656.36 1730.12,-2656.36 1730.12,-2647.33 1801.84,-2640 1890.14,-2640 1978.44,-2640 2050.16,-2647.33 2050.16,-2656.36 2050.16,-2656.36 2050.16,-2803.64 2050.16,-2803.64"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M2050.16,-2803.64C2050.16,-2794.61 1978.44,-2787.27 1890.14,-2787.27 1801.84,-2787.27 1730.12,-2794.61 1730.12,-2803.64"/>
<text xml:space="preserve" text-anchor="start" x="1794" y="-2760" font-family="Arial" font-size="20.00" fill="#f8fafc">Terminology Systems</text>
<text xml:space="preserve" text-anchor="start" x="1761.74" y="-2737" font-family="Arial" font-size="15.00" fill="#c2f0c2">Pinned clinical vocabularies served via</text>
<text xml:space="preserve" text-anchor="start" x="1757.6" y="-2719" font-family="Arial" font-size="15.00" fill="#c2f0c2">FHIR terminology operations: SNOMED</text>
<text xml:space="preserve" text-anchor="start" x="1771.8" y="-2701" font-family="Arial" font-size="15.00" fill="#c2f0c2">CT, LOINC, ICD&#45;10, ICD&#45;O&#45;3, NCIt,</text>
<text xml:space="preserve" text-anchor="start" x="1793.89" y="-2683" font-family="Arial" font-size="15.00" fill="#c2f0c2">RxNorm/ATC, HGNC/HGVS.</text>
</g>
<!-- specimen -->
<g id="node16" class="node">
<title>specimen</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="1435.12,-1755 1115.08,-1755 1115.08,-1575 1435.12,-1575 1435.12,-1755"/>
<text xml:space="preserve" text-anchor="start" x="1230.63" y="-1686" font-family="Arial" font-size="20.00" fill="#eef2ff">Specimen</text>
<text xml:space="preserve" text-anchor="start" x="1136.7" y="-1663" font-family="Arial" font-size="15.00" fill="#c7d2fe">Biological sample (tumour tissue, biobank</text>
<text xml:space="preserve" text-anchor="start" x="1142.53" y="-1645" font-family="Arial" font-size="15.00" fill="#c7d2fe">material) linked to pathology documents</text>
<text xml:space="preserve" text-anchor="start" x="1180.47" y="-1627" font-family="Arial" font-size="15.00" fill="#c7d2fe">and biomarker observations.</text>
</g>
<!-- ecrffield -->
<g id="node17" class="node">
<title>ecrffield</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="2050.16,-2530 1730.12,-2530 1730.12,-2350 2050.16,-2350 2050.16,-2530"/>
<text xml:space="preserve" text-anchor="start" x="1850.69" y="-2461" font-family="Arial" font-size="20.00" fill="#eef2ff">EcrfField</text>
<text xml:space="preserve" text-anchor="start" x="1758.81" y="-2438" font-family="Arial" font-size="15.00" fill="#c7d2fe">Versioned study data element definition</text>
<text xml:space="preserve" text-anchor="start" x="1755.9" y="-2420" font-family="Arial" font-size="15.00" fill="#c7d2fe">carrying value type, terminology binding,</text>
<text xml:space="preserve" text-anchor="start" x="1745.52" y="-2402" font-family="Arial" font-size="15.00" fill="#c7d2fe">and CDISC ODM/CDASH/SDTM metadata.</text>
</g>
<!-- patient&#45;&gt;condition -->
<g id="edge1" class="edge">
<title>patient&#45;&gt;condition</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M201.18,-1276.97C243.51,-1370.34 313.17,-1520.05 380.04,-1646 463.18,-1802.6 477.3,-1846.95 582.04,-1990 791.2,-2275.67 868.48,-2327.95 1115.08,-2582 1132.69,-2600.14 1151.83,-2619.07 1170.53,-2637.16"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1168.55,-2638.9 1175.77,-2642.22 1172.19,-2635.12 1168.55,-2638.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="688.06,-2362.47 688.06,-2387.47 796.06,-2387.47 796.06,-2362.47 688.06,-2362.47"/>
<text xml:space="preserve" text-anchor="start" x="688.06" y="-2373.47" font-family="Arial" font-size="14.00" fill="#eff5fd">diagnosed with</text>
</g>
<!-- patient&#45;&gt;medicationadmin -->
<g id="edge2" class="edge">
<title>patient&#45;&gt;medicationadmin</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M240.15,-1276.77C348.63,-1399.83 542.81,-1620.1 654.87,-1747.22"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="652.87,-1748.92 659.79,-1752.81 656.8,-1745.45 652.87,-1748.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="418.54,-1594.29 418.54,-1619.29 483.54,-1619.29 483.54,-1594.29 418.54,-1594.29"/>
<text xml:space="preserve" text-anchor="start" x="418.54" y="-1605.29" font-family="Arial" font-size="14.00" fill="#eff5fd">receives</text>
</g>
<!-- patient&#45;&gt;procedure -->
<g id="edge3" class="edge">
<title>patient&#45;&gt;procedure</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.9,-1257.12C398.46,-1291.79 493.28,-1333.64 573.05,-1368.85"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="571.51,-1371.04 579.43,-1371.66 573.63,-1366.24 571.51,-1371.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="411.54,-1345.46 411.54,-1370.46 490.54,-1370.46 490.54,-1345.46 411.54,-1345.46"/>
<text xml:space="preserve" text-anchor="start" x="411.54" y="-1356.46" font-family="Arial" font-size="14.00" fill="#eff5fd">undergoes</text>
</g>
<!-- patient&#45;&gt;consent -->
<g id="edge4" class="edge">
<title>patient&#45;&gt;consent</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M173.9,-1097.08C196.15,-969.68 252.31,-735.04 380.04,-581 431.27,-519.21 505.38,-471.13 573.13,-436.41"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="574.01,-438.91 579.52,-433.18 571.64,-434.22 574.01,-438.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="394.54,-581 394.54,-606 507.54,-606 507.54,-581 394.54,-581"/>
<text xml:space="preserve" text-anchor="start" x="394.54" y="-592" font-family="Arial" font-size="14.00" fill="#fcd9d2">grants / revokes</text>
</g>
<!-- patient&#45;&gt;enrolment -->
<g id="edge5" class="edge">
<title>patient&#45;&gt;enrolment</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M200.48,-1097.08C236.54,-1026.31 296.92,-931.63 380.04,-882 808.05,-626.45 1425.02,-641.69 1719.83,-667.36"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1719.46,-669.96 1727.16,-668.01 1719.93,-664.73 1719.46,-669.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="965.58,-684.59 965.58,-709.59 1051.58,-709.59 1051.58,-684.59 965.58,-684.59"/>
<text xml:space="preserve" text-anchor="start" x="965.58" y="-695.59" font-family="Arial" font-size="14.00" fill="#eff5fd">enrolled via</text>
</g>
<!-- patient&#45;&gt;sourcedocument -->
<g id="edge6" class="edge">
<title>patient&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.73,-1208.49C645.21,-1252.56 1385.72,-1352.83 1719.93,-1398.09"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1719.4,-1400.66 1727.18,-1399.07 1720.1,-1395.46 1719.4,-1400.66"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="962.08,-1306.7 962.08,-1331.7 1055.08,-1331.7 1055.08,-1306.7 962.08,-1306.7"/>
<text xml:space="preserve" text-anchor="start" x="962.08" y="-1317.7" font-family="Arial" font-size="14.00" fill="#eff5fd">described by</text>
</g>
<!-- patient&#45;&gt;fhirr4standard -->
<g id="edge7" class="edge">
<title>patient&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M319.77,-1136.58C710.9,-1023.08 1732.97,-793.04 2338.16,-1271 2477.28,-1380.87 2528.26,-1591.78 2546.78,-1719.9"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2544.15,-1720.06 2547.8,-1727.12 2549.35,-1719.33 2544.15,-1720.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1190.1,-988.32 1190.1,-1013.32 1360.1,-1013.32 1360.1,-988.32 1190.1,-988.32"/>
<text xml:space="preserve" text-anchor="start" x="1190.1" y="-999.32" font-family="Arial" font-size="14.00" fill="#bbfcd3">Patient (pseudonymised)</text>
</g>
<!-- condition&#45;&gt;fhirr4standard -->
<g id="edge16" class="edge">
<title>condition&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1434.81,-2823.69C1600.5,-2904.19 1861.96,-2993.02 2050.16,-2875 2222.94,-2766.65 2438.38,-2177.89 2521.86,-1933.45"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2524.23,-1934.65 2524.16,-1926.71 2519.26,-1932.96 2524.23,-1934.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1805.14,-2932.13 1805.14,-2974.13 1975.14,-2974.13 1975.14,-2932.13 1805.14,-2932.13"/>
<text xml:space="preserve" text-anchor="start" x="1805.14" y="-2960.13" font-family="Arial" font-size="14.00" fill="#bbfcd3">Condition (mCODE</text>
<text xml:space="preserve" text-anchor="start" x="1805.14" y="-2943.33" font-family="Arial" font-size="14.00" fill="#bbfcd3">PrimaryCancerCondition)</text>
</g>
<!-- condition&#45;&gt;terminologystandard -->
<g id="edge15" class="edge">
<title>condition&#45;&gt;terminologystandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1434.77,-2732.96C1521.88,-2732.4 1629.93,-2731.69 1718.81,-2731.11"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1718.76,-2733.74 1726.24,-2731.06 1718.73,-2728.49 1718.76,-2733.74"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1508.62,-2732.48 1508.62,-2774.48 1656.62,-2774.48 1656.62,-2732.48 1508.62,-2732.48"/>
<text xml:space="preserve" text-anchor="start" x="1508.62" y="-2760.48" font-family="Arial" font-size="14.00" fill="#bbfcd3">coded with ICD&#45;O&#45;3 /</text>
<text xml:space="preserve" text-anchor="start" x="1508.62" y="-2743.68" font-family="Arial" font-size="14.00" fill="#bbfcd3">SNOMED CT / ICD&#45;10</text>
</g>
<!-- medicationadmin&#45;&gt;fhirr4standard -->
<g id="edge17" class="edge">
<title>medicationadmin&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M901.97,-1847.62C1156.85,-1851.67 1672.83,-1859.28 2110.16,-1862 2211.49,-1862.63 2237.14,-1870.02 2338.16,-1862 2354.05,-1860.74 2370.54,-1858.97 2387,-1856.89"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2387.14,-1859.52 2394.24,-1855.95 2386.47,-1854.31 2387.14,-1859.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1495.12,-1857.99 1495.12,-1882.99 1670.12,-1882.99 1670.12,-1857.99 1495.12,-1857.99"/>
<text xml:space="preserve" text-anchor="start" x="1495.12" y="-1868.99" font-family="Arial" font-size="14.00" fill="#bbfcd3">MedicationAdministration</text>
</g>
<!-- procedure&#45;&gt;fhirr4standard -->
<g id="edge19" class="edge">
<title>procedure&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M901.88,-1405.89C1201.56,-1338.62 1839.3,-1209.42 2050.16,-1276 2199.25,-1323.07 2230.47,-1364.65 2338.16,-1478 2406.91,-1550.36 2465.78,-1647.52 2505.12,-1720.95"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2502.8,-1722.18 2508.64,-1727.57 2507.43,-1719.71 2502.8,-1722.18"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1544.12,-1292.58 1544.12,-1317.58 1621.12,-1317.58 1621.12,-1292.58 1544.12,-1292.58"/>
<text xml:space="preserve" text-anchor="start" x="1544.12" y="-1303.58" font-family="Arial" font-size="14.00" fill="#bbfcd3">Procedure</text>
</g>
<!-- procedure&#45;&gt;specimen -->
<g id="edge18" class="edge">
<title>procedure&#45;&gt;specimen</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M902.03,-1509.46C966.25,-1536.3 1040.44,-1567.32 1105.59,-1594.56"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1104.41,-1596.91 1112.34,-1597.38 1106.44,-1592.06 1104.41,-1596.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="978.08,-1567.29 978.08,-1592.29 1039.08,-1592.29 1039.08,-1567.29 978.08,-1567.29"/>
<text xml:space="preserve" text-anchor="start" x="978.08" y="-1578.29" font-family="Arial" font-size="14.00" fill="#eff5fd">collects</text>
</g>
<!-- consent&#45;&gt;enrolment -->
<g id="edge24" class="edge">
<title>consent&#45;&gt;enrolment</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M901.92,-403.53C1087.67,-446.28 1403.66,-522.77 1670.12,-606 1686.69,-611.18 1703.85,-616.89 1720.93,-622.81"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="1719.6,-625.13 1727.54,-625.12 1721.33,-620.17 1719.6,-625.13"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1185.6,-536.45 1185.6,-561.45 1364.6,-561.45 1364.6,-536.45 1185.6,-536.45"/>
<text xml:space="preserve" text-anchor="start" x="1185.6" y="-547.45" font-family="Arial" font-size="14.00" fill="#fcd9d2">scopes permitted data use</text>
</g>
<!-- consent&#45;&gt;fhirr4standard -->
<g id="edge25" class="edge">
<title>consent&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M902.05,-340.8C1235.1,-294.15 2002.87,-242.87 2338.16,-689 2460.51,-851.8 2526.32,-1468.78 2548.5,-1719.8"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2545.86,-1719.77 2549.13,-1727.01 2551.09,-1719.31 2545.86,-1719.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1550.62,-335.26 1550.62,-360.26 1614.62,-360.26 1614.62,-335.26 1550.62,-335.26"/>
<text xml:space="preserve" text-anchor="start" x="1550.62" y="-346.26" font-family="Arial" font-size="14.00" fill="#bbfcd3">Consent</text>
</g>
<!-- enrolment&#45;&gt;fhirr4standard -->
<g id="edge29" class="edge">
<title>enrolment&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2050.02,-700.58C2146.62,-717.21 2265.04,-753.98 2338.16,-835 2455.55,-965.08 2522.66,-1490.83 2546.82,-1719.69"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2544.19,-1719.83 2547.58,-1727.02 2549.41,-1719.29 2544.19,-1719.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2110.16,-835 2110.16,-860 2338.16,-860 2338.16,-835 2110.16,-835"/>
<text xml:space="preserve" text-anchor="start" x="2110.16" y="-846" font-family="Arial" font-size="14.00" fill="#bbfcd3">ResearchSubject + ResearchStudy</text>
</g>
<!-- sourcedocument&#45;&gt;fhirr4standard -->
<g id="edge30" class="edge">
<title>sourcedocument&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2049.99,-1478.06C2138.49,-1513.39 2248.56,-1563.38 2338.16,-1623 2381.15,-1651.61 2423.77,-1688.75 2459.82,-1723.48"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2457.56,-1724.94 2464.77,-1728.28 2461.22,-1721.18 2457.56,-1724.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2153.66,-1623 2153.66,-1648 2294.66,-1648 2294.66,-1623 2153.66,-1623"/>
<text xml:space="preserve" text-anchor="start" x="2153.66" y="-1634" font-family="Arial" font-size="14.00" fill="#bbfcd3">DocumentReference</text>
</g>
<!-- fhirr4standard&#45;&gt;omopcdmstandard -->
<g id="edge31" class="edge">
<title>fhirr4standard&#45;&gt;omopcdmstandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2602.11,-1923.75C2721.88,-2193.67 3058.85,-2953.06 3180.61,-3227.48"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3178.19,-3228.47 3183.63,-3234.26 3182.98,-3226.34 3178.19,-3228.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2784.2,-2799.65 2784.2,-2841.65 3000.2,-2841.65 3000.2,-2799.65 2784.2,-2799.65"/>
<text xml:space="preserve" text-anchor="start" x="2784.2" y="-2827.65" font-family="Arial" font-size="14.00" fill="#bbfcd3">T3/T6 derived ETL (loss tracked;</text>
<text xml:space="preserve" text-anchor="start" x="2784.2" y="-2810.85" font-family="Arial" font-size="14.00" fill="#bbfcd3">never operational input)</text>
</g>
<!-- fhirr4standard&#45;&gt;cdiscstandard -->
<g id="edge32" class="edge">
<title>fhirr4standard&#45;&gt;cdiscstandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2718.94,-1894.19C2810.54,-1938.29 2923.4,-2002.66 3006.2,-2083 3080.42,-2155.01 3139.77,-2257.19 3177.87,-2333.8"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3175.4,-2334.73 3181.07,-2340.29 3180.11,-2332.4 3175.4,-2334.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2778.2,-2083 2778.2,-2108 3006.2,-2108 3006.2,-2083 2778.2,-2083"/>
<text xml:space="preserve" text-anchor="start" x="2778.2" y="-2094" font-family="Arial" font-size="14.00" fill="#bbfcd3">T5/T7 derived SDTM / ODM export</text>
</g>
<!-- provenance&#45;&gt;fhirr4standard -->
<g id="edge9" class="edge">
<title>provenance&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M319.95,-2901.41C655.44,-3022.95 1454.09,-3257.97 2050.16,-3001 2221.37,-2927.19 2251.6,-2861.13 2338.16,-2696 2397.86,-2582.12 2367.98,-2537.98 2398.16,-2413 2438.83,-2244.61 2492.81,-2050.93 2526.26,-1933.82"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2528.76,-1934.62 2528.3,-1926.69 2523.71,-1933.18 2528.76,-1934.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1191.6,-3116.43 1191.6,-3141.43 1358.6,-3141.43 1358.6,-3116.43 1191.6,-3116.43"/>
<text xml:space="preserve" text-anchor="start" x="1191.6" y="-3127.43" font-family="Arial" font-size="14.00" fill="#bbfcd3">Provenance (mandatory)</text>
</g>
<!-- provenance&#45;&gt;observation -->
<g id="edge8" class="edge">
<title>provenance&#45;&gt;observation</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M319.91,-2781.62C528.29,-2706.36 892.36,-2574.87 1105.47,-2497.9"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="1106.18,-2500.44 1112.34,-2495.42 1104.39,-2495.5 1106.18,-2500.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="680.06,-2684.52 680.06,-2709.52 804.06,-2709.52 804.06,-2684.52 680.06,-2684.52"/>
<text xml:space="preserve" text-anchor="start" x="680.06" y="-2695.52" font-family="Arial" font-size="14.00" fill="#cbd0fd">records lineage of</text>
</g>
<!-- observation&#45;&gt;sourcedocument -->
<g id="edge22" class="edge">
<title>observation&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M1319.3,-2347.16C1358.18,-2272.52 1420.56,-2166.55 1495.12,-2090 1560.4,-2022.98 1619.69,-2051.81 1670.12,-1973 1762.04,-1829.35 1655.92,-1747.55 1730.12,-1594 1743.12,-1567.1 1761.69,-1541.44 1781.58,-1518.51"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="1783.36,-1520.46 1786.37,-1513.1 1779.43,-1516.98 1783.36,-1520.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1536.62,-2090 1536.62,-2115 1628.62,-2115 1628.62,-2090 1536.62,-2090"/>
<text xml:space="preserve" text-anchor="start" x="1536.62" y="-2101" font-family="Arial" font-size="14.00" fill="#cbd0fd">derivedFrom</text>
</g>
<!-- observation&#45;&gt;fhirr4standard -->
<g id="edge23" class="edge">
<title>observation&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1435.03,-2372.53C1730.02,-2252.83 2332.99,-2008.06 2338.16,-2005 2375.05,-1983.17 2412.31,-1955.47 2445.37,-1928.46"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2446.78,-1930.7 2450.9,-1923.91 2443.44,-1926.65 2446.78,-1930.7"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1809.14,-2251.1 1809.14,-2293.1 1971.14,-2293.1 1971.14,-2251.1 1809.14,-2251.1"/>
<text xml:space="preserve" text-anchor="start" x="1809.14" y="-2279.1" font-family="Arial" font-size="14.00" fill="#bbfcd3">Observation +</text>
<text xml:space="preserve" text-anchor="start" x="1809.14" y="-2262.3" font-family="Arial" font-size="14.00" fill="#bbfcd3">QuestionnaireResponse</text>
</g>
<!-- observation&#45;&gt;terminologystandard -->
<g id="edge21" class="edge">
<title>observation&#45;&gt;terminologystandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1434.77,-2512.84C1522.23,-2554.64 1630.81,-2606.53 1719.89,-2649.11"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1718.64,-2651.42 1726.54,-2652.29 1720.91,-2646.68 1718.64,-2651.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1498.12,-2618.36 1498.12,-2660.36 1667.12,-2660.36 1667.12,-2618.36 1498.12,-2618.36"/>
<text xml:space="preserve" text-anchor="start" x="1498.12" y="-2646.36" font-family="Arial" font-size="14.00" fill="#bbfcd3">coded with SNOMED CT</text>
<text xml:space="preserve" text-anchor="start" x="1498.12" y="-2629.56" font-family="Arial" font-size="14.00" fill="#bbfcd3">/ LOINC / ICD&#45;O&#45;3 / NCIt</text>
</g>
<!-- observation&#45;&gt;ecrffield -->
<g id="edge20" class="edge">
<title>observation&#45;&gt;ecrffield</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1434.84,-2424.84C1455.12,-2423.67 1475.6,-2422.67 1495.12,-2422 1572.85,-2419.34 1592.41,-2418.81 1670.12,-2422 1686.22,-2422.66 1702.97,-2423.59 1719.71,-2424.69"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1719.45,-2427.3 1727.11,-2425.19 1719.81,-2422.06 1719.45,-2427.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1539.62,-2422 1539.62,-2447 1625.62,-2447 1625.62,-2422 1539.62,-2422"/>
<text xml:space="preserve" text-anchor="start" x="1539.62" y="-2433" font-family="Arial" font-size="14.00" fill="#eff5fd">instantiates</text>
</g>
<!-- auditevent&#45;&gt;consent -->
<g id="edge10" class="edge">
<title>auditevent&#45;&gt;consent</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M319.9,-258.36C398.14,-278.73 492.51,-303.3 572.07,-324.01"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="571.35,-326.53 579.27,-325.88 572.67,-321.45 571.35,-326.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="380.04,-310.47 380.04,-352.47 522.04,-352.47 522.04,-310.47 380.04,-310.47"/>
<text xml:space="preserve" text-anchor="start" x="380.04" y="-338.47" font-family="Arial" font-size="14.00" fill="#fcd9d2">hash&#45;chains consent</text>
<text xml:space="preserve" text-anchor="start" x="380.04" y="-321.67" font-family="Arial" font-size="14.00" fill="#fcd9d2">&amp; access events</text>
</g>
<!-- auditevent&#45;&gt;fhirr4standard -->
<g id="edge11" class="edge">
<title>auditevent&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M311.32,-127.01C425.19,-67.36 587.71,0 741.06,0 741.06,0 741.06,0 1891.14,0 2178.46,0 2210.19,-209.75 2338.16,-467 2448.31,-688.42 2523.43,-1439.72 2548.23,-1720.22"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2545.59,-1720.15 2548.86,-1727.39 2550.82,-1719.69 2545.59,-1720.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1191.6,0 1191.6,-25 1358.6,-25 1358.6,0 1191.6,0"/>
<text xml:space="preserve" text-anchor="start" x="1191.6" y="-11" font-family="Arial" font-size="14.00" fill="#bbfcd3">AuditEvent (export view)</text>
</g>
<!-- mappingspec&#45;&gt;fhirr4standard -->
<g id="edge12" class="edge">
<title>mappingspec&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M307.19,-3608.02C421.1,-3546.49 585.52,-3476 741.06,-3476 741.06,-3476 741.06,-3476 1891.14,-3476 2414.57,-3476 2298.41,-2926.84 2398.16,-2413 2431.1,-2243.32 2487.08,-2050.59 2523.07,-1933.96"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2525.56,-1934.79 2525.27,-1926.85 2520.55,-1933.23 2525.56,-1934.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1162.6,-3476 1162.6,-3501 1387.6,-3501 1387.6,-3476 1162.6,-3476"/>
<text xml:space="preserve" text-anchor="start" x="1162.6" y="-3487" font-family="Arial" font-size="14.00" fill="#fcd9d2">versions T1 profile &amp; IG mappings</text>
</g>
<!-- mappingspec&#45;&gt;omopcdmstandard -->
<g id="edge13" class="edge">
<title>mappingspec&#45;&gt;omopcdmstandard</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M307.19,-3787.98C421.1,-3849.51 585.52,-3920 741.06,-3920 741.06,-3920 741.06,-3920 2559.18,-3920 2767.24,-3920 2848.55,-3916.77 3006.2,-3781 3113.5,-3688.59 3172.73,-3531.58 3201.74,-3428.83"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="3204.26,-3429.6 3203.73,-3421.67 3199.2,-3428.19 3204.26,-3429.6"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1505.12,-3920 1505.12,-3962 1660.12,-3962 1660.12,-3920 1505.12,-3920"/>
<text xml:space="preserve" text-anchor="start" x="1505.12" y="-3948" font-family="Arial" font-size="14.00" fill="#fcd9d2">versions T3/T6 ETL &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1505.12" y="-3931.2" font-family="Arial" font-size="14.00" fill="#fcd9d2">detects concept&#45;0 loss</text>
</g>
<!-- mappingspec&#45;&gt;cdiscstandard -->
<g id="edge14" class="edge">
<title>mappingspec&#45;&gt;cdiscstandard</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M319.81,-3698C436.38,-3698 598.57,-3698 741.06,-3698 741.06,-3698 741.06,-3698 2559.18,-3698 2818.85,-3698 3101.04,-2850.22 3193.77,-2546.58"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="3196.17,-2547.72 3195.85,-2539.78 3191.15,-2546.19 3196.17,-2547.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1503.62,-3698 1503.62,-3740 1661.62,-3740 1661.62,-3698 1503.62,-3698"/>
<text xml:space="preserve" text-anchor="start" x="1503.62" y="-3726" font-family="Arial" font-size="14.00" fill="#fcd9d2">versions T5/T7</text>
<text xml:space="preserve" text-anchor="start" x="1503.62" y="-3709.2" font-family="Arial" font-size="14.00" fill="#fcd9d2">ODM/SDTM derivations</text>
</g>
<!-- specimen&#45;&gt;sourcedocument -->
<g id="edge26" class="edge">
<title>specimen&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="1,5" d="M1434.77,-1601.85C1522.48,-1566.94 1631.44,-1523.57 1720.66,-1488.06"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="1721.53,-1490.54 1727.52,-1485.33 1719.59,-1485.66 1721.53,-1490.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1508.62,-1572.03 1508.62,-1597.03 1656.62,-1597.03 1656.62,-1572.03 1508.62,-1572.03"/>
<text xml:space="preserve" text-anchor="start" x="1508.62" y="-1583.03" font-family="Arial" font-size="14.00" fill="#cbd0fd">reported in pathology</text>
</g>
<!-- specimen&#45;&gt;fhirr4standard -->
<g id="edge27" class="edge">
<title>specimen&#45;&gt;fhirr4standard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1435.11,-1685.11C1677.68,-1715.78 2138.11,-1774.01 2387.11,-1805.49"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2386.57,-1808.07 2394.34,-1806.41 2387.23,-1802.86 2386.57,-1808.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1852.64,-1762.1 1852.64,-1787.1 1927.64,-1787.1 1927.64,-1762.1 1852.64,-1762.1"/>
<text xml:space="preserve" text-anchor="start" x="1852.64" y="-1773.1" font-family="Arial" font-size="14.00" fill="#bbfcd3">Specimen</text>
</g>
<!-- ecrffield&#45;&gt;cdiscstandard -->
<g id="edge28" class="edge">
<title>ecrffield&#45;&gt;cdiscstandard</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2050.08,-2440C2303.02,-2440 2795.09,-2440 3054.97,-2440"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3054.73,-2442.63 3062.23,-2440 3054.73,-2437.38 3054.73,-2442.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2480.68,-2440 2480.68,-2482 2635.68,-2482 2635.68,-2440 2480.68,-2440"/>
<text xml:space="preserve" text-anchor="start" x="2480.68" y="-2468" font-family="Arial" font-size="14.00" fill="#bbfcd3">ODM ItemDef / CDASH</text>
<text xml:space="preserve" text-anchor="start" x="2480.68" y="-2451.2" font-family="Arial" font-size="14.00" fill="#bbfcd3">/ Questionnaire.item</text>
</g>
</g>
</svg>
`;case`c4_l1_context`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2070pt" height="928pt"
 viewBox="0.00 0.00 2070.00 928.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 913.05)">
<!-- researchnurse -->
<g id="node1" class="node">
<title>researchnurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-898 0,-898 0,-718 320.04,-718 320.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="27.18" y="-847" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Coordinator</text>
<text xml:space="preserve" text-anchor="start" x="25.8" y="-824" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI proposals in UI&#45;005 (Accept,</text>
<text xml:space="preserve" text-anchor="start" x="49.98" y="-806" font-family="Arial" font-size="15.00" fill="#cbd5e1">Correct, Reject, Defer), manages</text>
<text xml:space="preserve" text-anchor="start" x="26.2" y="-788" font-family="Arial" font-size="15.00" fill="#cbd5e1">participant screening/enrolment, triggers</text>
<text xml:space="preserve" text-anchor="start" x="15.79" y="-770" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes queries, and</text>
<text xml:space="preserve" text-anchor="start" x="90.4" y="-752" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports verified data.</text>
</g>
<!-- yamicc -->
<g id="node2" class="node">
<title>yamicc</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-539 860,-539 860,-359 1180.04,-359 1180.04,-539"/>
<text xml:space="preserve" text-anchor="start" x="952.23" y="-500" font-family="Arial" font-size="20.00" fill="#eff6ff">Yamicc Clinical</text>
<text xml:space="preserve" text-anchor="start" x="937.21" y="-476" font-family="Arial" font-size="20.00" fill="#eff6ff">Research Platform</text>
<text xml:space="preserve" text-anchor="start" x="885.78" y="-453" font-family="Arial" font-size="15.00" fill="#bfdbfe">AI&#45;native clinical oncology research data</text>
<text xml:space="preserve" text-anchor="start" x="886.65" y="-435" font-family="Arial" font-size="15.00" fill="#bfdbfe">platform (Demo v3). Combines FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="896.2" y="-417" font-family="Arial" font-size="15.00" fill="#bfdbfe">ingestion, pseudonymization, source&#45;</text>
<text xml:space="preserve" text-anchor="start" x="904.12" y="-399" font-family="Arial" font-size="15.00" fill="#bfdbfe">grounded AI extraction with human</text>
<text xml:space="preserve" text-anchor="start" x="900.39" y="-381" font-family="Arial" font-size="15.00" fill="#bfdbfe">verification (UI&#45;005), tamper&#45;evident</text>
</g>
<!-- principalinvestigator -->
<g id="node3" class="node">
<title>principalinvestigator</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-898 430,-898 430,-718 750.04,-718 750.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="478.31" y="-838" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="467.88" y="-815" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study KPIs and enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="458.28" y="-797" font-family="Arial" font-size="15.00" fill="#cbd5e1">reviews AI proposals, opens and closes</text>
<text xml:space="preserve" text-anchor="start" x="484.54" y="-779" font-family="Arial" font-size="15.00" fill="#cbd5e1">data queries, inspects audit trail</text>
<text xml:space="preserve" text-anchor="start" x="452.03" y="-761" font-family="Arial" font-size="15.00" fill="#cbd5e1">verification, and exports verified datasets.</text>
</g>
<!-- clinicalmonitor -->
<g id="node4" class="node">
<title>clinicalmonitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-898 860,-898 860,-718 1180.04,-718 1180.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="921.11" y="-838" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Monitor (CRA)</text>
<text xml:space="preserve" text-anchor="start" x="885.81" y="-815" font-family="Arial" font-size="15.00" fill="#cbd5e1">Performs source data verification (SDV),</text>
<text xml:space="preserve" text-anchor="start" x="901.6" y="-797" font-family="Arial" font-size="15.00" fill="#cbd5e1">opens and closes data queries, and</text>
<text xml:space="preserve" text-anchor="start" x="898.28" y="-779" font-family="Arial" font-size="15.00" fill="#cbd5e1">inspects the hash&#45;chained audit trail.</text>
<text xml:space="preserve" text-anchor="start" x="909.13" y="-761" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only for AI proposal review.</text>
</g>
<!-- studyadmin -->
<g id="node5" class="node">
<title>studyadmin</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-898 1290,-898 1290,-718 1610.04,-718 1610.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="1347.76" y="-838" font-family="Arial" font-size="20.00" fill="#f8fafc">Study / Platform Admin</text>
<text xml:space="preserve" text-anchor="start" x="1322.87" y="-815" font-family="Arial" font-size="15.00" fill="#cbd5e1">Operates the local/hybrid stack, seeds</text>
<text xml:space="preserve" text-anchor="start" x="1312.05" y="-797" font-family="Arial" font-size="15.00" fill="#cbd5e1">synthetic study definitions, monitors FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1326.63" y="-779" font-family="Arial" font-size="15.00" fill="#cbd5e1">integration runs, and verifies platform</text>
<text xml:space="preserve" text-anchor="start" x="1427.5" y="-761" font-family="Arial" font-size="15.00" fill="#cbd5e1">health.</text>
</g>
<!-- hospitalehr -->
<g id="node6" class="node">
<title>hospitalehr</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2040.04,-898 1720,-898 1720,-718 2040.04,-718 2040.04,-898"/>
<text xml:space="preserve" text-anchor="start" x="1810.55" y="-859" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1806.67" y="-835" font-family="Arial" font-size="20.00" fill="#f0f9ff">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="1757.06" y="-812" font-family="Arial" font-size="15.00" fill="#b6ecf7">Hospital clinical source systems (e.g.</text>
<text xml:space="preserve" text-anchor="start" x="1738.29" y="-794" font-family="Arial" font-size="15.00" fill="#b6ecf7">ChipSoft HiX, Epic, lab, pathology, PACS).</text>
<text xml:space="preserve" text-anchor="start" x="1734.13" y="-776" font-family="Arial" font-size="15.00" fill="#b6ecf7">Read&#45;only source of FHIR R4, HL7v2, CSV,</text>
<text xml:space="preserve" text-anchor="start" x="1754.55" y="-758" font-family="Arial" font-size="15.00" fill="#b6ecf7">and clinical documents; Yamicc never</text>
<text xml:space="preserve" text-anchor="start" x="1801.66" y="-740" font-family="Arial" font-size="15.00" fill="#b6ecf7">writes back to the EHR.</text>
</g>
<!-- ollamaruntime -->
<g id="node7" class="node">
<title>ollamaruntime</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="750.04,-180 430,-180 430,0 750.04,0 750.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="469.41" y="-129.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="452.72" y="-108.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">Ollama · localhost:11434 · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="449.52" y="-87.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Local open&#45;weight LLM server running on&#45;</text>
<text xml:space="preserve" text-anchor="start" x="454.55" y="-69.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">machine with JSON&#45;schema constrained</text>
<text xml:space="preserve" text-anchor="start" x="464.95" y="-51.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">output (temperature 0, seed 42). Zero</text>
<text xml:space="preserve" text-anchor="start" x="508.31" y="-33.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">external network egress.</text>
</g>
<!-- externaledc -->
<g id="node8" class="node">
<title>externaledc</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1180.04,-180 860,-180 860,0 1180.04,0 1180.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="913.86" y="-129" font-family="Arial" font-size="20.00" fill="#f0f9ff">Sponsor / External EDC</text>
<text xml:space="preserve" text-anchor="start" x="898.31" y="-106" font-family="Arial" font-size="15.00" fill="#b6ecf7">External clinical trial EDC or sponsor</text>
<text xml:space="preserve" text-anchor="start" x="891.22" y="-88" font-family="Arial" font-size="15.00" fill="#b6ecf7">repository (e.g. REDCap, OpenClinica,</text>
<text xml:space="preserve" text-anchor="start" x="897.46" y="-70" font-family="Arial" font-size="15.00" fill="#b6ecf7">Castor, LogiqSuite) receiving verified</text>
<text xml:space="preserve" text-anchor="start" x="894.98" y="-52" font-family="Arial" font-size="15.00" fill="#b6ecf7">CDISC ODM 1.3.2 XML and FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="990.83" y="-34" font-family="Arial" font-size="15.00" fill="#b6ecf7">Bundles.</text>
</g>
<!-- terminologysources -->
<g id="node9" class="node">
<title>terminologysources</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1610.04,-180 1290,-180 1290,0 1610.04,0 1610.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1343.85" y="-120" font-family="Arial" font-size="20.00" fill="#f0f9ff">Standard Terminologies</text>
<text xml:space="preserve" text-anchor="start" x="1326.22" y="-97" font-family="Arial" font-size="15.00" fill="#b6ecf7">Clinical coding systems referenced in</text>
<text xml:space="preserve" text-anchor="start" x="1310.39" y="-79" font-family="Arial" font-size="15.00" fill="#b6ecf7">eCRF fields and mappings: SNOMED CT,</text>
<text xml:space="preserve" text-anchor="start" x="1345.84" y="-61" font-family="Arial" font-size="15.00" fill="#b6ecf7">LOINC, ICD&#45;10, ICD&#45;O&#45;3, NCIt,</text>
<text xml:space="preserve" text-anchor="start" x="1353.77" y="-43" font-family="Arial" font-size="15.00" fill="#b6ecf7">RxNorm/ATC, HGNC/HGVS.</text>
</g>
<!-- researchnurse&#45;&gt;yamicc -->
<g id="edge1" class="edge">
<title>researchnurse&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.73,-720.04C395.58,-680.49 488.23,-634.66 574.02,-599 663.57,-561.77 766.05,-527.01 850.18,-500.44"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="850.83,-502.99 857.2,-498.23 849.25,-497.98 850.83,-502.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="574.02,-599 574.02,-658 730.02,-658 730.02,-599 574.02,-599"/>
<text xml:space="preserve" text-anchor="start" x="574.02" y="-644" font-family="Arial" font-size="14.00" fill="#eff5fd">Reviews AI proposals,</text>
<text xml:space="preserve" text-anchor="start" x="574.02" y="-627.2" font-family="Arial" font-size="14.00" fill="#eff5fd">manages participants,</text>
<text xml:space="preserve" text-anchor="start" x="574.02" y="-610.4" font-family="Arial" font-size="14.00" fill="#eff5fd">triggers sync &amp; exports</text>
</g>
<!-- yamicc&#45;&gt;ollamaruntime -->
<g id="edge6" class="edge">
<title>yamicc&#45;&gt;ollamaruntime</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M870.97,-359.2C842.9,-340.45 814.41,-319.97 789.02,-299 748.28,-265.37 707.26,-224.05 673.13,-187.12"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="675.46,-185.77 668.45,-182.03 671.59,-189.32 675.46,-185.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="789.02,-248.5 789.02,-290.5 993.02,-290.5 993.02,-248.5 789.02,-248.5"/>
<text xml:space="preserve" text-anchor="start" x="789.02" y="-276.5" font-family="Arial" font-size="14.00" fill="#ffe0c2">Requests local structured</text>
<text xml:space="preserve" text-anchor="start" x="789.02" y="-259.7" font-family="Arial" font-size="14.00" fill="#ffe0c2">extraction (no external egress)</text>
</g>
<!-- yamicc&#45;&gt;externaledc -->
<g id="edge7" class="edge">
<title>yamicc&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1020.02,-359.29C1020.02,-307.99 1020.02,-243.31 1020.02,-190.31"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1022.65,-190.4 1020.02,-182.9 1017.4,-190.4 1022.65,-190.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1020.02,-248.5 1020.02,-290.5 1209.02,-290.5 1209.02,-248.5 1020.02,-248.5"/>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-276.5" font-family="Arial" font-size="14.00" fill="#bbfcd3">Exports verified CDISC ODM</text>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-259.7" font-family="Arial" font-size="14.00" fill="#bbfcd3">XML &amp; FHIR R4 Bundles</text>
</g>
<!-- yamicc&#45;&gt;terminologysources -->
<g id="edge8" class="edge">
<title>yamicc&#45;&gt;terminologysources</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M1156.23,-359.19C1183.28,-340.13 1211.02,-319.53 1236.02,-299 1277.87,-264.63 1321.23,-223.65 1357.88,-187.19"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1359.52,-189.25 1362.98,-182.1 1355.81,-185.54 1359.52,-189.25"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1297.64,-240 1297.64,-299 1474.64,-299 1474.64,-240 1297.64,-240"/>
<text xml:space="preserve" text-anchor="start" x="1297.64" y="-285" font-family="Arial" font-size="14.00" fill="#cbd5e1">Validates and maps coded</text>
<text xml:space="preserve" text-anchor="start" x="1297.64" y="-268.2" font-family="Arial" font-size="14.00" fill="#cbd5e1">clinical values (SNOMED,</text>
<text xml:space="preserve" text-anchor="start" x="1297.64" y="-251.4" font-family="Arial" font-size="14.00" fill="#cbd5e1">LOINC, ICD&#45;O&#45;3, NCIt)</text>
</g>
<!-- principalinvestigator&#45;&gt;yamicc -->
<g id="edge2" class="edge">
<title>principalinvestigator&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M685.47,-718.08C726.75,-680.5 776.05,-636.79 822.02,-599 843.72,-581.16 867.24,-562.73 890.22,-545.16"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="891.55,-547.46 895.92,-540.82 888.37,-543.28 891.55,-547.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="822.02,-599 822.02,-658 993.02,-658 993.02,-599 822.02,-599"/>
<text xml:space="preserve" text-anchor="start" x="822.02" y="-644" font-family="Arial" font-size="14.00" fill="#eff5fd">Oversees study KPIs,</text>
<text xml:space="preserve" text-anchor="start" x="822.02" y="-627.2" font-family="Arial" font-size="14.00" fill="#eff5fd">reviews proposals, opens</text>
<text xml:space="preserve" text-anchor="start" x="822.02" y="-610.4" font-family="Arial" font-size="14.00" fill="#eff5fd">queries, exports data</text>
</g>
<!-- clinicalmonitor&#45;&gt;yamicc -->
<g id="edge3" class="edge">
<title>clinicalmonitor&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1020.02,-718.29C1020.02,-666.99 1020.02,-602.31 1020.02,-549.31"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1022.65,-549.4 1020.02,-541.9 1017.4,-549.4 1022.65,-549.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1020.02,-599 1020.02,-658 1184.02,-658 1184.02,-599 1020.02,-599"/>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-644" font-family="Arial" font-size="14.00" fill="#eff5fd">Performs SDV, manages</text>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-627.2" font-family="Arial" font-size="14.00" fill="#eff5fd">queries, verifies audit</text>
<text xml:space="preserve" text-anchor="start" x="1020.02" y="-610.4" font-family="Arial" font-size="14.00" fill="#eff5fd">chain (read&#45;only review)</text>
</g>
<!-- studyadmin&#45;&gt;yamicc -->
<g id="edge4" class="edge">
<title>studyadmin&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1350.46,-718.25C1307.94,-680.9 1257.5,-637.31 1211.02,-599 1189.63,-581.37 1166.6,-562.94 1144.18,-545.3"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1145.85,-543.27 1138.33,-540.7 1142.61,-547.4 1145.85,-543.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1277.6,-607.5 1277.6,-649.5 1481.6,-649.5 1481.6,-607.5 1277.6,-607.5"/>
<text xml:space="preserve" text-anchor="start" x="1277.6" y="-635.5" font-family="Arial" font-size="14.00" fill="#eff5fd">Operates stack, seeds studies,</text>
<text xml:space="preserve" text-anchor="start" x="1277.6" y="-618.7" font-family="Arial" font-size="14.00" fill="#eff5fd">monitors FHIR integrations</text>
</g>
<!-- hospitalehr&#45;&gt;yamicc -->
<g id="edge5" class="edge">
<title>hospitalehr&#45;&gt;yamicc</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M1738.32,-718.07C1670.64,-678.09 1587.46,-632.48 1509.02,-599 1405.94,-555.01 1285.57,-518.16 1190.05,-492.11"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1190.85,-489.61 1182.92,-490.18 1189.47,-494.68 1190.85,-489.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1624.8,-599 1624.8,-658 1790.8,-658 1790.8,-599 1624.8,-599"/>
<text xml:space="preserve" text-anchor="start" x="1624.8" y="-644" font-family="Arial" font-size="14.00" fill="#cbd5e1">Provides clinical records</text>
<text xml:space="preserve" text-anchor="start" x="1624.8" y="-627.2" font-family="Arial" font-size="14.00" fill="#cbd5e1">&amp; documents (FHIR R4 /</text>
<text xml:space="preserve" text-anchor="start" x="1624.8" y="-610.4" font-family="Arial" font-size="14.00" fill="#cbd5e1">HL7v2 / CSV, read&#45;only)</text>
</g>
</g>
</svg>
`;case`c4_l2_containers`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2257pt" height="1691pt"
 viewBox="0.00 0.00 2257.00 1691.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1676.28)">
<g id="clust1" class="cluster">
<title>cluster_yamicc</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="605.02,-8 605.02,-1371.23 1435.02,-1371.23 1435.02,-8 605.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="613.02" y="-1358.33" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">YAMICC CLINICAL RESEARCH PLATFORM</text>
</g>
<!-- flutterapp -->
<g id="node1" class="node">
<title>flutterapp</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="965.04,-1310.03 645,-1310.03 645,-1112.03 965.04,-1112.03 965.04,-1310.03"/>
<text xml:space="preserve" text-anchor="start" x="732.77" y="-1259.83" font-family="Arial" font-size="20.00" fill="#f0f9ff">Flutter Web App</text>
<text xml:space="preserve" text-anchor="start" x="720.12" y="-1238.83" font-family="Arial" font-size="13.00" fill="#b6ecf7">Flutter / Dart · :8080 (app/lib)</text>
<text xml:space="preserve" text-anchor="start" x="672.88" y="-1217.23" font-family="Arial" font-size="15.00" fill="#b6ecf7">Role&#45;aware clinical research workspace</text>
<text xml:space="preserve" text-anchor="start" x="703.29" y="-1199.23" font-family="Arial" font-size="15.00" fill="#b6ecf7">(Synthetic banner, Dashboard,</text>
<text xml:space="preserve" text-anchor="start" x="679.97" y="-1181.23" font-family="Arial" font-size="15.00" fill="#b6ecf7">Participants, AI Review UI&#45;005, Audit,</text>
<text xml:space="preserve" text-anchor="start" x="678.72" y="-1163.23" font-family="Arial" font-size="15.00" fill="#b6ecf7">Integrations, AI Quality, Export). Talks</text>
<text xml:space="preserve" text-anchor="start" x="700.38" y="-1145.23" font-family="Arial" font-size="15.00" fill="#b6ecf7">exclusively to the Backend API.</text>
</g>
<!-- aiworker -->
<g id="node2" class="node">
<title>aiworker</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1395.04,-1297.04 1075,-1297.04 1075,-1125.03 1395.04,-1125.03 1395.04,-1297.04"/>
<text xml:space="preserve" text-anchor="start" x="1143.33" y="-1259.83" font-family="Arial" font-size="20.00" fill="#ffe0c2">AI Extraction Worker</text>
<text xml:space="preserve" text-anchor="start" x="1134.58" y="-1238.83" font-family="Arial" font-size="13.00" fill="#f9b27c">Python process · python &#45;m app.ai</text>
<text xml:space="preserve" text-anchor="start" x="1108.7" y="-1217.23" font-family="Arial" font-size="15.00" fill="#f9b27c">Isolated worker process authenticated</text>
<text xml:space="preserve" text-anchor="start" x="1102.97" y="-1199.23" font-family="Arial" font-size="15.00" fill="#f9b27c">with role &quot;service&quot;. Holds zero database</text>
<text xml:space="preserve" text-anchor="start" x="1104.95" y="-1181.23" font-family="Arial" font-size="15.00" fill="#f9b27c">credentials; polls queued runs, extracts</text>
<text xml:space="preserve" text-anchor="start" x="1116.2" y="-1163.23" font-family="Arial" font-size="15.00" fill="#f9b27c">proposals with evidence spans, and</text>
<text xml:space="preserve" text-anchor="start" x="1144.57" y="-1145.23" font-family="Arial" font-size="15.00" fill="#f9b27c">posts them back via REST.</text>
</g>
<!-- backendapi -->
<g id="node3" class="node">
<title>backendapi</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1345.04,-933.03 1025,-933.03 1025,-753.03 1345.04,-753.03 1345.04,-933.03"/>
<text xml:space="preserve" text-anchor="start" x="1088.86" y="-891.83" font-family="Arial" font-size="20.00" fill="#eff6ff">FastAPI Backend API</text>
<text xml:space="preserve" text-anchor="start" x="1043.03" y="-870.83" font-family="Arial" font-size="13.00" fill="#bfdbfe">Python / FastAPI / uvicorn · :8000 (backend/app)</text>
<text xml:space="preserve" text-anchor="start" x="1049.54" y="-849.23" font-family="Arial" font-size="15.00" fill="#bfdbfe">System&#45;of&#45;record application API owning</text>
<text xml:space="preserve" text-anchor="start" x="1048.3" y="-831.23" font-family="Arial" font-size="15.00" fill="#bfdbfe">authentication, server&#45;side RBAC, review</text>
<text xml:space="preserve" text-anchor="start" x="1079.54" y="-813.23" font-family="Arial" font-size="15.00" fill="#bfdbfe">state transitions, evidence&#45;span</text>
<text xml:space="preserve" text-anchor="start" x="1044.95" y="-795.23" font-family="Arial" font-size="15.00" fill="#bfdbfe">validation, FHIR ingest/pseudonymization,</text>
<text xml:space="preserve" text-anchor="start" x="1045.35" y="-777.23" font-family="Arial" font-size="15.00" fill="#bfdbfe">verified&#45;only export, and the hash&#45;chained</text>
</g>
<!-- hapifhir -->
<g id="node4" class="node">
<title>hapifhir</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M965.04,-557.3C965.04,-566.53 893.32,-574.03 805.02,-574.03 716.72,-574.03 645,-566.53 645,-557.3 645,-557.3 645,-406.73 645,-406.73 645,-397.5 716.72,-390 805.02,-390 893.32,-390 965.04,-397.5 965.04,-406.73 965.04,-406.73 965.04,-557.3 965.04,-557.3"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M965.04,-557.3C965.04,-548.07 893.32,-540.57 805.02,-540.57 716.72,-540.57 645,-548.07 645,-557.3"/>
<text xml:space="preserve" text-anchor="start" x="718.89" y="-530.82" font-family="Arial" font-size="20.00" fill="#f8fafc">HAPI FHIR JPA R4</text>
<text xml:space="preserve" text-anchor="start" x="672.05" y="-509.82" font-family="Arial" font-size="13.00" fill="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker&#45;</text>
<text xml:space="preserve" text-anchor="start" x="681.22" y="-488.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">Local FHIR R4 server seeded by fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="670.37" y="-470.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">seed/load.py to simulate a hospital FHIR</text>
<text xml:space="preserve" text-anchor="start" x="704.11" y="-452.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">endpoint and receive exported</text>
<text xml:space="preserve" text-anchor="start" x="664.53" y="-434.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">QuestionnaireResponse/Observation/Prov</text>
<text xml:space="preserve" text-anchor="start" x="749.97" y="-416.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">enance bundles.</text>
</g>
<!-- postgresdb -->
<g id="node5" class="node">
<title>postgresdb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1155.04,-211.64C1155.04,-220.67 1083.32,-228 995.02,-228 906.72,-228 835,-220.67 835,-211.64 835,-211.64 835,-64.36 835,-64.36 835,-55.33 906.72,-48 995.02,-48 1083.32,-48 1155.04,-55.33 1155.04,-64.36 1155.04,-64.36 1155.04,-211.64 1155.04,-211.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1155.04,-211.64C1155.04,-202.61 1083.32,-195.27 995.02,-195.27 906.72,-195.27 835,-202.61 835,-211.64"/>
<text xml:space="preserve" text-anchor="start" x="926.65" y="-177.8" font-family="Arial" font-size="20.00" fill="#f8fafc">PostgreSQL 16</text>
<text xml:space="preserve" text-anchor="start" x="884.81" y="-156.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">postgres:16 · 127.0.0.1:5433 (docker&#45;</text>
<text xml:space="preserve" text-anchor="start" x="865.37" y="-135.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Relational system of record hosting the</text>
<text xml:space="preserve" text-anchor="start" x="855.78" y="-117.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">yammic operational/audit database (least&#45;</text>
<text xml:space="preserve" text-anchor="start" x="862.03" y="-99.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">privilege yammic_app role) and the hapi</text>
<text xml:space="preserve" text-anchor="start" x="912.07" y="-81.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">database for HAPI FHIR.</text>
</g>
<!-- researchnurse -->
<g id="node6" class="node">
<title>researchnurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1661.23 0,-1661.23 0,-1481.23 320.04,-1481.23 320.04,-1661.23"/>
<text xml:space="preserve" text-anchor="start" x="27.18" y="-1610.23" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Coordinator</text>
<text xml:space="preserve" text-anchor="start" x="25.8" y="-1587.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI proposals in UI&#45;005 (Accept,</text>
<text xml:space="preserve" text-anchor="start" x="49.98" y="-1569.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">Correct, Reject, Defer), manages</text>
<text xml:space="preserve" text-anchor="start" x="26.2" y="-1551.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">participant screening/enrolment, triggers</text>
<text xml:space="preserve" text-anchor="start" x="15.79" y="-1533.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes queries, and</text>
<text xml:space="preserve" text-anchor="start" x="90.4" y="-1515.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports verified data.</text>
</g>
<!-- principalinvestigator -->
<g id="node7" class="node">
<title>principalinvestigator</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-1661.23 430,-1661.23 430,-1481.23 750.04,-1481.23 750.04,-1661.23"/>
<text xml:space="preserve" text-anchor="start" x="478.31" y="-1601.23" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="467.88" y="-1578.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study KPIs and enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="458.28" y="-1560.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">reviews AI proposals, opens and closes</text>
<text xml:space="preserve" text-anchor="start" x="484.54" y="-1542.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">data queries, inspects audit trail</text>
<text xml:space="preserve" text-anchor="start" x="452.03" y="-1524.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">verification, and exports verified datasets.</text>
</g>
<!-- clinicalmonitor -->
<g id="node8" class="node">
<title>clinicalmonitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-1661.23 860,-1661.23 860,-1481.23 1180.04,-1481.23 1180.04,-1661.23"/>
<text xml:space="preserve" text-anchor="start" x="921.11" y="-1601.23" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Monitor (CRA)</text>
<text xml:space="preserve" text-anchor="start" x="885.81" y="-1578.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">Performs source data verification (SDV),</text>
<text xml:space="preserve" text-anchor="start" x="901.6" y="-1560.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">opens and closes data queries, and</text>
<text xml:space="preserve" text-anchor="start" x="898.28" y="-1542.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">inspects the hash&#45;chained audit trail.</text>
<text xml:space="preserve" text-anchor="start" x="909.13" y="-1524.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only for AI proposal review.</text>
</g>
<!-- studyadmin -->
<g id="node9" class="node">
<title>studyadmin</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-1661.23 1290,-1661.23 1290,-1481.23 1610.04,-1481.23 1610.04,-1661.23"/>
<text xml:space="preserve" text-anchor="start" x="1347.76" y="-1601.23" font-family="Arial" font-size="20.00" fill="#f8fafc">Study / Platform Admin</text>
<text xml:space="preserve" text-anchor="start" x="1322.87" y="-1578.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">Operates the local/hybrid stack, seeds</text>
<text xml:space="preserve" text-anchor="start" x="1312.05" y="-1560.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">synthetic study definitions, monitors FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1326.63" y="-1542.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">integration runs, and verifies platform</text>
<text xml:space="preserve" text-anchor="start" x="1427.5" y="-1524.23" font-family="Arial" font-size="15.00" fill="#cbd5e1">health.</text>
</g>
<!-- hospitalehr -->
<g id="node10" class="node">
<title>hospitalehr</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="565.04,-933.03 245,-933.03 245,-753.03 565.04,-753.03 565.04,-933.03"/>
<text xml:space="preserve" text-anchor="start" x="335.55" y="-894.03" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="331.67" y="-870.03" font-family="Arial" font-size="20.00" fill="#f0f9ff">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="282.06" y="-847.03" font-family="Arial" font-size="15.00" fill="#b6ecf7">Hospital clinical source systems (e.g.</text>
<text xml:space="preserve" text-anchor="start" x="263.29" y="-829.03" font-family="Arial" font-size="15.00" fill="#b6ecf7">ChipSoft HiX, Epic, lab, pathology, PACS).</text>
<text xml:space="preserve" text-anchor="start" x="259.13" y="-811.03" font-family="Arial" font-size="15.00" fill="#b6ecf7">Read&#45;only source of FHIR R4, HL7v2, CSV,</text>
<text xml:space="preserve" text-anchor="start" x="279.55" y="-793.03" font-family="Arial" font-size="15.00" fill="#b6ecf7">and clinical documents; Yamicc never</text>
<text xml:space="preserve" text-anchor="start" x="326.66" y="-775.03" font-family="Arial" font-size="15.00" fill="#b6ecf7">writes back to the EHR.</text>
</g>
<!-- ollamaruntime -->
<g id="node11" class="node">
<title>ollamaruntime</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1795.04,-933.03 1475,-933.03 1475,-753.03 1795.04,-753.03 1795.04,-933.03"/>
<text xml:space="preserve" text-anchor="start" x="1514.41" y="-882.83" font-family="Arial" font-size="20.00" fill="#f0f9ff">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="1497.72" y="-861.83" font-family="Arial" font-size="13.00" fill="#b6ecf7">Ollama · localhost:11434 · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="1494.52" y="-840.23" font-family="Arial" font-size="15.00" fill="#b6ecf7">Local open&#45;weight LLM server running on&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1499.55" y="-822.23" font-family="Arial" font-size="15.00" fill="#b6ecf7">machine with JSON&#45;schema constrained</text>
<text xml:space="preserve" text-anchor="start" x="1509.95" y="-804.23" font-family="Arial" font-size="15.00" fill="#b6ecf7">output (temperature 0, seed 42). Zero</text>
<text xml:space="preserve" text-anchor="start" x="1553.31" y="-786.23" font-family="Arial" font-size="15.00" fill="#b6ecf7">external network egress.</text>
</g>
<!-- externaledc -->
<g id="node12" class="node">
<title>externaledc</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1797.04,-572.02 1477,-572.02 1477,-392.02 1797.04,-392.02 1797.04,-572.02"/>
<text xml:space="preserve" text-anchor="start" x="1530.86" y="-521.02" font-family="Arial" font-size="20.00" fill="#f0f9ff">Sponsor / External EDC</text>
<text xml:space="preserve" text-anchor="start" x="1515.31" y="-498.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">External clinical trial EDC or sponsor</text>
<text xml:space="preserve" text-anchor="start" x="1508.22" y="-480.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">repository (e.g. REDCap, OpenClinica,</text>
<text xml:space="preserve" text-anchor="start" x="1514.46" y="-462.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">Castor, LogiqSuite) receiving verified</text>
<text xml:space="preserve" text-anchor="start" x="1511.98" y="-444.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">CDISC ODM 1.3.2 XML and FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="1607.83" y="-426.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">Bundles.</text>
</g>
<!-- terminologysources -->
<g id="node13" class="node">
<title>terminologysources</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2227.04,-572.02 1907,-572.02 1907,-392.02 2227.04,-392.02 2227.04,-572.02"/>
<text xml:space="preserve" text-anchor="start" x="1960.85" y="-512.02" font-family="Arial" font-size="20.00" fill="#f0f9ff">Standard Terminologies</text>
<text xml:space="preserve" text-anchor="start" x="1943.22" y="-489.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">Clinical coding systems referenced in</text>
<text xml:space="preserve" text-anchor="start" x="1927.39" y="-471.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">eCRF fields and mappings: SNOMED CT,</text>
<text xml:space="preserve" text-anchor="start" x="1962.84" y="-453.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">LOINC, ICD&#45;10, ICD&#45;O&#45;3, NCIt,</text>
<text xml:space="preserve" text-anchor="start" x="1970.77" y="-435.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">RxNorm/ATC, HGNC/HGVS.</text>
</g>
<!-- flutterapp&#45;&gt;backendapi -->
<g id="edge6" class="edge">
<title>flutterapp&#45;&gt;backendapi</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M893.16,-1112.26C928.59,-1074.16 970.37,-1030.68 1010.02,-993.03 1028.67,-975.32 1049.02,-957.09 1069.03,-939.71"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1070.73,-941.72 1074.68,-934.82 1067.29,-937.74 1070.73,-941.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1010.02,-1001.53 1010.02,-1043.53 1179.02,-1043.53 1179.02,-1001.53 1010.02,-1001.53"/>
<text xml:space="preserve" text-anchor="start" x="1010.02" y="-1029.53" font-family="Arial" font-size="14.00" fill="#eff5fd">REST + SSE (Bearer JWT,</text>
<text xml:space="preserve" text-anchor="start" x="1010.02" y="-1012.73" font-family="Arial" font-size="14.00" fill="#eff5fd">camelCase JSON, TB1)</text>
</g>
<!-- aiworker&#45;&gt;backendapi -->
<g id="edge7" class="edge">
<title>aiworker&#45;&gt;backendapi</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M1223.42,-1125.14C1215.98,-1070.65 1206.28,-999.67 1198.49,-942.67"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1197.49,-935.34 1201.85,-942.31 1198.17,-936.57 1199,-942.7 1198.51,-942.77 1198.01,-942.84 1197.18,-936.71 1195.16,-943.22 1197.49,-935.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1213.01,-993.03 1213.01,-1052.03 1408.01,-1052.03 1408.01,-993.03 1213.01,-993.03"/>
<text xml:space="preserve" text-anchor="start" x="1213.01" y="-1038.03" font-family="Arial" font-size="14.00" fill="#ffe0c2">Polls queued runs, reads</text>
<text xml:space="preserve" text-anchor="start" x="1213.01" y="-1021.23" font-family="Arial" font-size="14.00" fill="#ffe0c2">docs, posts span&#45;checked</text>
<text xml:space="preserve" text-anchor="start" x="1213.01" y="-1004.43" font-family="Arial" font-size="14.00" fill="#ffe0c2">proposals (service JWT, TB4)</text>
</g>
<!-- aiworker&#45;&gt;ollamaruntime -->
<g id="edge8" class="edge">
<title>aiworker&#45;&gt;ollamaruntime</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M1348.05,-1125.11C1377.05,-1102.15 1407.74,-1076.78 1435.02,-1052.03 1473.38,-1017.23 1513.38,-976.61 1547.44,-940.55"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1549.31,-942.39 1552.54,-935.13 1545.49,-938.79 1549.31,-942.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1492.29,-1001.53 1492.29,-1043.53 1719.29,-1043.53 1719.29,-1001.53 1492.29,-1001.53"/>
<text xml:space="preserve" text-anchor="start" x="1492.29" y="-1029.53" font-family="Arial" font-size="14.00" fill="#ffe0c2">POST /api/chat (qwen2.5:7b&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1492.29" y="-1012.73" font-family="Arial" font-size="14.00" fill="#ffe0c2">instruct, JSON schema, local only)</text>
</g>
<!-- backendapi&#45;&gt;hapifhir -->
<g id="edge9" class="edge">
<title>backendapi&#45;&gt;hapifhir</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1044.57,-753.12C1019.05,-734.53 993.44,-714.13 971.02,-693.03 936.09,-660.16 902.35,-619.67 874.51,-583.03"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="876.73,-581.62 870.12,-577.21 872.54,-584.78 876.73,-581.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="971.02,-634.03 971.02,-693.03 1157.02,-693.03 1157.02,-634.03 971.02,-634.03"/>
<text xml:space="preserve" text-anchor="start" x="971.02" y="-679.03" font-family="Arial" font-size="14.00" fill="#eff5fd">Pulls clinical FHIR</text>
<text xml:space="preserve" text-anchor="start" x="971.02" y="-662.23" font-family="Arial" font-size="14.00" fill="#eff5fd">resources &amp; pushes verified</text>
<text xml:space="preserve" text-anchor="start" x="971.02" y="-645.43" font-family="Arial" font-size="14.00" fill="#eff5fd">export bundles (FHIR R4)</text>
</g>
<!-- backendapi&#45;&gt;postgresdb -->
<g id="edge12" class="edge">
<title>backendapi&#45;&gt;postgresdb</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1189.31,-753.17C1191.31,-639.89 1183.05,-440.49 1113.02,-288 1104.99,-270.51 1094.49,-253.25 1083.06,-237.03"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1085.3,-235.65 1078.79,-231.1 1081.05,-238.72 1085.3,-235.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1182.37,-452.52 1182.37,-511.52 1364.37,-511.52 1364.37,-452.52 1182.37,-452.52"/>
<text xml:space="preserve" text-anchor="start" x="1182.37" y="-497.52" font-family="Arial" font-size="14.00" fill="#bbfcd3">Reads/writes operational,</text>
<text xml:space="preserve" text-anchor="start" x="1182.37" y="-480.72" font-family="Arial" font-size="14.00" fill="#bbfcd3">ingest &amp; append&#45;only audit</text>
<text xml:space="preserve" text-anchor="start" x="1182.37" y="-463.92" font-family="Arial" font-size="14.00" fill="#bbfcd3">tables (psycopg, TB5)</text>
</g>
<!-- backendapi&#45;&gt;externaledc -->
<g id="edge10" class="edge">
<title>backendapi&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1297.04,-753.06C1363.87,-699.98 1448.71,-632.59 1516.91,-578.41"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1518.54,-580.48 1522.78,-573.76 1515.27,-576.37 1518.54,-580.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1438.08,-642.53 1438.08,-684.53 1667.08,-684.53 1667.08,-642.53 1438.08,-642.53"/>
<text xml:space="preserve" text-anchor="start" x="1438.08" y="-670.53" font-family="Arial" font-size="14.00" fill="#bbfcd3">Streams verified CDISC ODM 1.3.2</text>
<text xml:space="preserve" text-anchor="start" x="1438.08" y="-653.73" font-family="Arial" font-size="14.00" fill="#bbfcd3">XML &amp; FHIR R4 Bundles (TB6)</text>
</g>
<!-- backendapi&#45;&gt;terminologysources -->
<g id="edge11" class="edge">
<title>backendapi&#45;&gt;terminologysources</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M1344.81,-777.94C1369.78,-768.97 1395.45,-760.33 1420.02,-753.03 1539.52,-717.53 1577.53,-737.44 1694.02,-693.03 1773.27,-662.82 1855.99,-617.81 1923.34,-577.19"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1924.67,-579.45 1929.73,-573.32 1921.95,-574.97 1924.67,-579.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1822.09,-642.53 1822.09,-684.53 1955.09,-684.53 1955.09,-642.53 1822.09,-642.53"/>
<text xml:space="preserve" text-anchor="start" x="1822.09" y="-670.53" font-family="Arial" font-size="14.00" fill="#cbd5e1">Maps and validates</text>
<text xml:space="preserve" text-anchor="start" x="1822.09" y="-653.73" font-family="Arial" font-size="14.00" fill="#cbd5e1">field terminologies</text>
</g>
<!-- hapifhir&#45;&gt;postgresdb -->
<g id="edge13" class="edge">
<title>hapifhir&#45;&gt;postgresdb</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M855.94,-389.36C881.91,-342.61 913.53,-285.69 940.05,-237.95"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="942.3,-239.31 943.64,-231.48 937.71,-236.76 942.3,-239.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="911.4,-288 911.4,-330 1086.4,-330 1086.4,-288 911.4,-288"/>
<text xml:space="preserve" text-anchor="start" x="911.4" y="-316" font-family="Arial" font-size="14.00" fill="#bbfcd3">Persists FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="911.4" y="-299.2" font-family="Arial" font-size="14.00" fill="#bbfcd3">resources (JDBC, db hapi)</text>
</g>
<!-- researchnurse&#45;&gt;flutterapp -->
<g id="edge1" class="edge">
<title>researchnurse&#45;&gt;flutterapp</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M282.31,-1481.4C331.17,-1447.59 388.67,-1409.86 443.02,-1379.23 504.26,-1344.72 573.87,-1311.28 635.57,-1283.5"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="636.48,-1285.97 642.25,-1280.5 634.33,-1281.18 636.48,-1285.97"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="443.02,-1387.73 443.02,-1412.73 638.02,-1412.73 638.02,-1387.73 443.02,-1387.73"/>
<text xml:space="preserve" text-anchor="start" x="443.02" y="-1398.73" font-family="Arial" font-size="14.00" fill="#eff5fd">Uses web workspace (:8080)</text>
</g>
<!-- principalinvestigator&#45;&gt;flutterapp -->
<g id="edge2" class="edge">
<title>principalinvestigator&#45;&gt;flutterapp</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M632.44,-1481.38C648.86,-1448.73 668.4,-1411.79 688.02,-1379.23 700.1,-1359.19 713.74,-1338.35 727.32,-1318.47"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="729.34,-1320.17 731.42,-1312.51 725.01,-1317.2 729.34,-1320.17"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="688.02,-1387.73 688.02,-1412.73 883.02,-1412.73 883.02,-1387.73 688.02,-1387.73"/>
<text xml:space="preserve" text-anchor="start" x="688.02" y="-1398.73" font-family="Arial" font-size="14.00" fill="#eff5fd">Uses web workspace (:8080)</text>
</g>
<!-- clinicalmonitor&#45;&gt;flutterapp -->
<g id="edge3" class="edge">
<title>clinicalmonitor&#45;&gt;flutterapp</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M967.05,-1481.26C947.86,-1449.09 926,-1412.5 906.02,-1379.23 894.23,-1359.6 881.64,-1338.7 869.49,-1318.56"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="871.81,-1317.33 865.69,-1312.27 867.31,-1320.04 871.81,-1317.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="931.08,-1379.23 931.08,-1421.23 1103.08,-1421.23 1103.08,-1379.23 931.08,-1379.23"/>
<text xml:space="preserve" text-anchor="start" x="931.08" y="-1407.23" font-family="Arial" font-size="14.00" fill="#eff5fd">Uses web workspace</text>
<text xml:space="preserve" text-anchor="start" x="931.08" y="-1390.43" font-family="Arial" font-size="14.00" fill="#eff5fd">(:8080, read&#45;only review)</text>
</g>
<!-- studyadmin&#45;&gt;flutterapp -->
<g id="edge4" class="edge">
<title>studyadmin&#45;&gt;flutterapp</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1331.43,-1481.34C1273.7,-1442.95 1201.44,-1401.75 1130.02,-1379.23 1083.27,-1364.5 1065.98,-1388.27 1020.02,-1371.23 985.29,-1358.36 951.33,-1338.05 921.04,-1316.2"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="922.63,-1314.11 915.03,-1311.79 919.52,-1318.35 922.63,-1314.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1223.96,-1387.73 1223.96,-1412.73 1446.96,-1412.73 1446.96,-1387.73 1223.96,-1387.73"/>
<text xml:space="preserve" text-anchor="start" x="1223.96" y="-1398.73" font-family="Arial" font-size="14.00" fill="#eff5fd">Monitors integrations &amp; AI quality</text>
</g>
<!-- hospitalehr&#45;&gt;hapifhir -->
<g id="edge5" class="edge">
<title>hospitalehr&#45;&gt;hapifhir</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M504.15,-753.06C562.62,-700.58 636.66,-634.13 696.66,-580.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="698.2,-582.42 702.03,-575.46 694.69,-578.51 698.2,-582.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="628.97,-642.53 628.97,-684.53 859.97,-684.53 859.97,-642.53 628.97,-642.53"/>
<text xml:space="preserve" text-anchor="start" x="628.97" y="-670.53" font-family="Arial" font-size="14.00" fill="#cbd5e1">Simulates hospital FHIR R4 source</text>
<text xml:space="preserve" text-anchor="start" x="628.97" y="-653.73" font-family="Arial" font-size="14.00" fill="#cbd5e1">feed (fhir&#45;seed/load.py, TB3)</text>
</g>
</g>
</svg>
`;case`c4_l3_backend`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3640pt" height="2417pt"
 viewBox="0.00 0.00 3640.00 2417.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2402.06)">
<g id="clust1" class="cluster">
<title>cluster_backendapi</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="625.04,-514.02 625.04,-2167.02 2944.2,-2167.02 2944.2,-514.02 625.04,-514.02"/>
<text xml:space="preserve" text-anchor="start" x="633.04" y="-2154.12" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">FASTAPI BACKEND API</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_postgresdb</title>
<polygon fill="#3e4651" stroke="#2d333d" points="3202.2,-244.02 3202.2,-1395.02 3602.24,-1395.02 3602.24,-244.02 3202.2,-244.02"/>
<text xml:space="preserve" text-anchor="start" x="3210.2" y="-1382.12" font-family="Arial" font-weight="bold" font-size="11.00" fill="#cbd5e1" fill-opacity="0.701961">POSTGRESQL 16</text>
</g>
<!-- apigateway -->
<g id="node1" class="node">
<title>apigateway</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="985.08,-1286.02 665.04,-1286.02 665.04,-1106.02 985.08,-1106.02 985.08,-1286.02"/>
<text xml:space="preserve" text-anchor="start" x="759.47" y="-1247.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">FastAPI App &amp;</text>
<text xml:space="preserve" text-anchor="start" x="743.91" y="-1223.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">OpenAPI Contract</text>
<text xml:space="preserve" text-anchor="start" x="723.17" y="-1202.82" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/main.py, schemas.py,</text>
<text xml:space="preserve" text-anchor="start" x="716.27" y="-1181.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Entry point wiring routers, CORS</text>
<text xml:space="preserve" text-anchor="start" x="714.18" y="-1163.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">middleware, camelCase Pydantic</text>
<text xml:space="preserve" text-anchor="start" x="741.69" y="-1145.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">schemas, and committed</text>
<text xml:space="preserve" text-anchor="start" x="721.24" y="-1127.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">backend/openapi.json contract.</text>
</g>
<!-- authsecurity -->
<g id="node2" class="node">
<title>authsecurity</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1603.12,-734.02 1283.08,-734.02 1283.08,-554.02 1603.12,-554.02 1603.12,-734.02"/>
<text xml:space="preserve" text-anchor="start" x="1343.62" y="-674.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">Auth &amp; RBAC Security</text>
<text xml:space="preserve" text-anchor="start" x="1373" y="-653.82" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/security.py</text>
<text xml:space="preserve" text-anchor="start" x="1306.79" y="-632.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">PBKDF2 password hashing, HS256 JWT</text>
<text xml:space="preserve" text-anchor="start" x="1304.71" y="-614.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">(8h), and server&#45;side role enforcement for</text>
<text xml:space="preserve" text-anchor="start" x="1308.45" y="-596.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">nurse, pi, monitor, and service accounts.</text>
</g>
<!-- studyreviewrouter -->
<g id="node3" class="node">
<title>studyreviewrouter</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1603.12,-1858.02 1283.08,-1858.02 1283.08,-1678.02 1603.12,-1678.02 1603.12,-1858.02"/>
<text xml:space="preserve" text-anchor="start" x="1306.93" y="-1816.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">Study, Review &amp; Query Router</text>
<text xml:space="preserve" text-anchor="start" x="1377.33" y="-1795.82" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="1335.11" y="-1774.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Handles /studies/{id}/dashboard,</text>
<text xml:space="preserve" text-anchor="start" x="1381.83" y="-1756.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">/participants, /ecrf,</text>
<text xml:space="preserve" text-anchor="start" x="1358.05" y="-1738.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">/extractions/{eid}/decision</text>
<text xml:space="preserve" text-anchor="start" x="1313.07" y="-1720.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">(Accept/Correct/Reject/Defer), monitor&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1348.88" y="-1702.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">only /sdv, /queries, and SSE</text>
</g>
<!-- fhiringest -->
<g id="node4" class="node">
<title>fhiringest</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1603.12,-1286.02 1283.08,-1286.02 1283.08,-1106.02 1603.12,-1106.02 1603.12,-1286.02"/>
<text xml:space="preserve" text-anchor="start" x="1308.6" y="-1244.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Ingest &amp; Pseudonymizer</text>
<text xml:space="preserve" text-anchor="start" x="1309.42" y="-1223.82" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/routes.py, sync.py, fhir.py,</text>
<text xml:space="preserve" text-anchor="start" x="1318.87" y="-1202.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Pulls Patient, Condition, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="1338.04" y="-1184.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Procedure, MedicationRequest,</text>
<text xml:space="preserve" text-anchor="start" x="1370.56" y="-1166.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationStatement,</text>
<text xml:space="preserve" text-anchor="start" x="1316.79" y="-1148.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationAdministration, Medication,</text>
<text xml:space="preserve" text-anchor="start" x="1312.62" y="-1130.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">DocumentReference, DiagnosticReport</text>
</g>
<!-- exportengine -->
<g id="node5" class="node">
<title>exportengine</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2233.16,-734.02 1913.12,-734.02 1913.12,-554.02 2233.16,-554.02 2233.16,-734.02"/>
<text xml:space="preserve" text-anchor="start" x="1948.66" y="-692.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">ODM &amp; FHIR Export Engine</text>
<text xml:space="preserve" text-anchor="start" x="1960.77" y="-671.82" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/export/routes.py, odm.py,</text>
<text xml:space="preserve" text-anchor="start" x="1936.84" y="-650.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Exports verified eCRF values only (never</text>
<text xml:space="preserve" text-anchor="start" x="1934.32" y="-632.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">unverified AI proposals) as XSD&#45;validated</text>
<text xml:space="preserve" text-anchor="start" x="1948.1" y="-614.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">CDISC ODM 1.3.2 XML and FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="1932.65" y="-596.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">QuestionnaireResponse/Observation/Prov</text>
<text xml:space="preserve" text-anchor="start" x="2017.26" y="-578.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">enance Bundles.</text>
</g>
<!-- aiorchestrator -->
<g id="node6" class="node">
<title>aiorchestrator</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2233.16,-1548.02 1913.12,-1548.02 1913.12,-1368.02 2233.16,-1368.02 2233.16,-1548.02"/>
<text xml:space="preserve" text-anchor="start" x="1931.94" y="-1506.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Run Queue &amp; Span Validator</text>
<text xml:space="preserve" text-anchor="start" x="1938.73" y="-1485.82" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/routes.py, span.py, registry.py,</text>
<text xml:space="preserve" text-anchor="start" x="1943.92" y="-1464.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Queues extraction runs, serves prompt</text>
<text xml:space="preserve" text-anchor="start" x="1936.01" y="-1446.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">registry (extract_v1..v4) and eval metrics,</text>
<text xml:space="preserve" text-anchor="start" x="1942.65" y="-1428.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">and enforces HTTP 422 evidence&#45;span</text>
<text xml:space="preserve" text-anchor="start" x="1931.81" y="-1410.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">matching against stored source_document</text>
<text xml:space="preserve" text-anchor="start" x="2058.97" y="-1392.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">text.</text>
</g>
<!-- auditledger -->
<g id="node7" class="node">
<title>auditledger</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2904.2,-1334.02 2584.16,-1334.02 2584.16,-1154.02 2904.2,-1154.02 2904.2,-1334.02"/>
<text xml:space="preserve" text-anchor="start" x="2620.77" y="-1283.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Ledger</text>
<text xml:space="preserve" text-anchor="start" x="2682.38" y="-1262.82" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="2613.27" y="-1241.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Appends canonical JSON events under</text>
<text xml:space="preserve" text-anchor="start" x="2620.37" y="-1223.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock with SHA&#45;256</text>
<text xml:space="preserve" text-anchor="start" x="2606.39" y="-1205.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">chaining (prev_hash &#45;&gt; hash) and verifies</text>
<text xml:space="preserve" text-anchor="start" x="2614.54" y="-1187.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">full chain integrity via GET /audit/verify.</text>
</g>
<!-- dbaccess -->
<g id="node8" class="node">
<title>dbaccess</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2904.2,-1044.02 2584.16,-1044.02 2584.16,-864.02 2904.2,-864.02 2904.2,-1044.02"/>
<text xml:space="preserve" text-anchor="start" x="2620.22" y="-993.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">Database &amp; Migration Layer</text>
<text xml:space="preserve" text-anchor="start" x="2632.88" y="-972.82" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/db.py, seed.py, devpg.py</text>
<text xml:space="preserve" text-anchor="start" x="2607.84" y="-951.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">psycopg3 connection management using</text>
<text xml:space="preserve" text-anchor="start" x="2619.54" y="-933.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">least&#45;privilege yammic_app role, SQL</text>
<text xml:space="preserve" text-anchor="start" x="2619.54" y="-915.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">migrations (001..003), synthetic study</text>
<text xml:space="preserve" text-anchor="start" x="2605.76" y="-897.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">seeder, and embedded Postgres fallback.</text>
</g>
<!-- auditchainstore -->
<g id="node9" class="node">
<title>auditchainstore</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3562.24,-1317.65C3562.24,-1326.68 3490.52,-1334.02 3402.22,-1334.02 3313.92,-1334.02 3242.2,-1326.68 3242.2,-1317.65 3242.2,-1317.65 3242.2,-1170.38 3242.2,-1170.38 3242.2,-1161.35 3313.92,-1154.02 3402.22,-1154.02 3490.52,-1154.02 3562.24,-1161.35 3562.24,-1170.38 3562.24,-1170.38 3562.24,-1317.65 3562.24,-1317.65"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3562.24,-1317.65C3562.24,-1308.62 3490.52,-1301.29 3402.22,-1301.29 3313.92,-1301.29 3242.2,-1308.62 3242.2,-1317.65"/>
<text xml:space="preserve" text-anchor="start" x="3289.37" y="-1283.82" font-family="Arial" font-size="20.00" fill="#f8fafc">Append&#45;Only Audit Chain</text>
<text xml:space="preserve" text-anchor="start" x="3264.54" y="-1262.82" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql, 003_audit_grants.sql · audit_event</text>
<text xml:space="preserve" text-anchor="start" x="3263.37" y="-1241.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">Hash&#45;chained audit_event table protected</text>
<text xml:space="preserve" text-anchor="start" x="3260.08" y="-1223.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">by PostgreSQL triggers blocking UPDATE,</text>
<text xml:space="preserve" text-anchor="start" x="3254.67" y="-1205.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">DELETE, and TRUNCATE, with optional off&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3327.17" y="-1187.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">DB head&#45;hash anchor.</text>
</g>
<!-- yammicoperationaldb -->
<g id="node10" class="node">
<title>yammicoperationaldb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3562.24,-1027.65C3562.24,-1036.68 3490.52,-1044.02 3402.22,-1044.02 3313.92,-1044.02 3242.2,-1036.68 3242.2,-1027.65 3242.2,-1027.65 3242.2,-880.38 3242.2,-880.38 3242.2,-871.35 3313.92,-864.02 3402.22,-864.02 3490.52,-864.02 3562.24,-871.35 3562.24,-880.38 3562.24,-880.38 3562.24,-1027.65 3562.24,-1027.65"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3562.24,-1027.65C3562.24,-1018.62 3490.52,-1011.29 3402.22,-1011.29 3313.92,-1011.29 3242.2,-1018.62 3242.2,-1027.65"/>
<text xml:space="preserve" text-anchor="start" x="3279.39" y="-993.82" font-family="Arial" font-size="20.00" fill="#f8fafc">Operational &amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="3266.73" y="-972.82" font-family="Arial" font-size="13.00" fill="#cbd5e1">001_init.sql · study, site, app_user, participant,</text>
<text xml:space="preserve" text-anchor="start" x="3261.74" y="-951.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">Stores study metadata, participants, visits,</text>
<text xml:space="preserve" text-anchor="start" x="3295.08" y="-933.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">source documents, AI extraction</text>
<text xml:space="preserve" text-anchor="start" x="3275.91" y="-915.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">runs/proposals, human review history,</text>
<text xml:space="preserve" text-anchor="start" x="3270.48" y="-897.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">verified eCRF values, and data queries.</text>
</g>
<!-- ingestpseudodb -->
<g id="node11" class="node">
<title>ingestpseudodb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3562.24,-737.65C3562.24,-746.68 3490.52,-754.02 3402.22,-754.02 3313.92,-754.02 3242.2,-746.68 3242.2,-737.65 3242.2,-737.65 3242.2,-590.38 3242.2,-590.38 3242.2,-581.35 3313.92,-574.02 3402.22,-574.02 3490.52,-574.02 3562.24,-581.35 3562.24,-590.38 3562.24,-590.38 3562.24,-737.65 3562.24,-737.65"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3562.24,-737.65C3562.24,-728.62 3490.52,-721.29 3402.22,-721.29 3313.92,-721.29 3242.2,-728.62 3242.2,-737.65"/>
<text xml:space="preserve" text-anchor="start" x="3277.15" y="-694.82" font-family="Arial" font-size="20.00" fill="#f8fafc">Ingest &amp; Pseudonym Tables</text>
<text xml:space="preserve" text-anchor="start" x="3258.78" y="-673.82" font-family="Arial" font-size="13.00" fill="#cbd5e1">002_ingest.sql · fhir_sync_run, pseudonym_map,</text>
<text xml:space="preserve" text-anchor="start" x="3267.18" y="-652.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">Tracks FHIR synchronization runs, local&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3263.39" y="-634.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">to&#45;pseudonym ID mappings, and ingested</text>
<text xml:space="preserve" text-anchor="start" x="3340.13" y="-616.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR clinical facts.</text>
</g>
<!-- hapibackingdb -->
<g id="node12" class="node">
<title>hapibackingdb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3562.24,-447.65C3562.24,-456.68 3490.52,-464.02 3402.22,-464.02 3313.92,-464.02 3242.2,-456.68 3242.2,-447.65 3242.2,-447.65 3242.2,-300.38 3242.2,-300.38 3242.2,-291.35 3313.92,-284.02 3402.22,-284.02 3490.52,-284.02 3562.24,-291.35 3562.24,-300.38 3562.24,-300.38 3562.24,-447.65 3562.24,-447.65"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3562.24,-447.65C3562.24,-438.62 3490.52,-431.29 3402.22,-431.29 3313.92,-431.29 3242.2,-438.62 3242.2,-447.65"/>
<text xml:space="preserve" text-anchor="start" x="3297.75" y="-395.82" font-family="Arial" font-size="20.00" fill="#f8fafc">HAPI FHIR Backing DB</text>
<text xml:space="preserve" text-anchor="start" x="3288.48" y="-374.82" font-family="Arial" font-size="13.00" fill="#cbd5e1">PostgreSQL database &quot;hapi&quot; (role hapi)</text>
<text xml:space="preserve" text-anchor="start" x="3259.64" y="-353.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">Dedicated database schema backing HAPI</text>
<text xml:space="preserve" text-anchor="start" x="3296.77" y="-335.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR JPA R4 resource storage.</text>
</g>
<!-- flutterapp -->
<g id="node13" class="node">
<title>flutterapp</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-1442.02 0,-1442.02 0,-1244.02 320.04,-1244.02 320.04,-1442.02"/>
<text xml:space="preserve" text-anchor="start" x="87.77" y="-1391.82" font-family="Arial" font-size="20.00" fill="#f0f9ff">Flutter Web App</text>
<text xml:space="preserve" text-anchor="start" x="75.12" y="-1370.82" font-family="Arial" font-size="13.00" fill="#b6ecf7">Flutter / Dart · :8080 (app/lib)</text>
<text xml:space="preserve" text-anchor="start" x="27.88" y="-1349.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Role&#45;aware clinical research workspace</text>
<text xml:space="preserve" text-anchor="start" x="58.29" y="-1331.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">(Synthetic banner, Dashboard,</text>
<text xml:space="preserve" text-anchor="start" x="34.97" y="-1313.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Participants, AI Review UI&#45;005, Audit,</text>
<text xml:space="preserve" text-anchor="start" x="33.72" y="-1295.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">Integrations, AI Quality, Export). Talks</text>
<text xml:space="preserve" text-anchor="start" x="55.38" y="-1277.22" font-family="Arial" font-size="15.00" fill="#b6ecf7">exclusively to the Backend API.</text>
</g>
<!-- aiworker -->
<g id="node14" class="node">
<title>aiworker</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="320.04,-1134.02 0,-1134.02 0,-962.01 320.04,-962.01 320.04,-1134.02"/>
<text xml:space="preserve" text-anchor="start" x="68.33" y="-1096.82" font-family="Arial" font-size="20.00" fill="#ffe0c2">AI Extraction Worker</text>
<text xml:space="preserve" text-anchor="start" x="59.58" y="-1075.82" font-family="Arial" font-size="13.00" fill="#f9b27c">Python process · python &#45;m app.ai</text>
<text xml:space="preserve" text-anchor="start" x="33.7" y="-1054.22" font-family="Arial" font-size="15.00" fill="#f9b27c">Isolated worker process authenticated</text>
<text xml:space="preserve" text-anchor="start" x="27.97" y="-1036.22" font-family="Arial" font-size="15.00" fill="#f9b27c">with role &quot;service&quot;. Holds zero database</text>
<text xml:space="preserve" text-anchor="start" x="29.95" y="-1018.22" font-family="Arial" font-size="15.00" fill="#f9b27c">credentials; polls queued runs, extracts</text>
<text xml:space="preserve" text-anchor="start" x="41.2" y="-1000.22" font-family="Arial" font-size="15.00" fill="#f9b27c">proposals with evidence spans, and</text>
<text xml:space="preserve" text-anchor="start" x="69.57" y="-982.22" font-family="Arial" font-size="15.00" fill="#f9b27c">posts them back via REST.</text>
</g>
<!-- hapifhir -->
<g id="node15" class="node">
<title>hapifhir</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M2904.2,-167.3C2904.2,-176.53 2832.48,-184.03 2744.18,-184.03 2655.88,-184.03 2584.16,-176.53 2584.16,-167.3 2584.16,-167.3 2584.16,-16.73 2584.16,-16.73 2584.16,-7.5 2655.88,0 2744.18,0 2832.48,0 2904.2,-7.5 2904.2,-16.73 2904.2,-16.73 2904.2,-167.3 2904.2,-167.3"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M2904.2,-167.3C2904.2,-158.07 2832.48,-150.57 2744.18,-150.57 2655.88,-150.57 2584.16,-158.07 2584.16,-167.3"/>
<text xml:space="preserve" text-anchor="start" x="2658.05" y="-140.82" font-family="Arial" font-size="20.00" fill="#f8fafc">HAPI FHIR JPA R4</text>
<text xml:space="preserve" text-anchor="start" x="2611.21" y="-119.82" font-family="Arial" font-size="13.00" fill="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2620.38" y="-98.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">Local FHIR R4 server seeded by fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2609.53" y="-80.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">seed/load.py to simulate a hospital FHIR</text>
<text xml:space="preserve" text-anchor="start" x="2643.27" y="-62.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">endpoint and receive exported</text>
<text xml:space="preserve" text-anchor="start" x="2603.69" y="-44.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">QuestionnaireResponse/Observation/Prov</text>
<text xml:space="preserve" text-anchor="start" x="2689.13" y="-26.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">enance bundles.</text>
</g>
<!-- externaledc -->
<g id="node16" class="node">
<title>externaledc</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2904.2,-474.02 2584.16,-474.02 2584.16,-294.02 2904.2,-294.02 2904.2,-474.02"/>
<text xml:space="preserve" text-anchor="start" x="2638.02" y="-423.02" font-family="Arial" font-size="20.00" fill="#f0f9ff">Sponsor / External EDC</text>
<text xml:space="preserve" text-anchor="start" x="2622.47" y="-400.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">External clinical trial EDC or sponsor</text>
<text xml:space="preserve" text-anchor="start" x="2615.38" y="-382.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">repository (e.g. REDCap, OpenClinica,</text>
<text xml:space="preserve" text-anchor="start" x="2621.62" y="-364.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">Castor, LogiqSuite) receiving verified</text>
<text xml:space="preserve" text-anchor="start" x="2619.14" y="-346.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">CDISC ODM 1.3.2 XML and FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="2714.99" y="-328.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">Bundles.</text>
</g>
<!-- terminologysources -->
<g id="node17" class="node">
<title>terminologysources</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2904.2,-2387.02 2584.16,-2387.02 2584.16,-2207.02 2904.2,-2207.02 2904.2,-2387.02"/>
<text xml:space="preserve" text-anchor="start" x="2638.01" y="-2327.02" font-family="Arial" font-size="20.00" fill="#f0f9ff">Standard Terminologies</text>
<text xml:space="preserve" text-anchor="start" x="2620.38" y="-2304.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">Clinical coding systems referenced in</text>
<text xml:space="preserve" text-anchor="start" x="2604.55" y="-2286.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">eCRF fields and mappings: SNOMED CT,</text>
<text xml:space="preserve" text-anchor="start" x="2640" y="-2268.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">LOINC, ICD&#45;10, ICD&#45;O&#45;3, NCIt,</text>
<text xml:space="preserve" text-anchor="start" x="2647.93" y="-2250.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">RxNorm/ATC, HGNC/HGVS.</text>
</g>
<!-- apigateway&#45;&gt;authsecurity -->
<g id="edge3" class="edge">
<title>apigateway&#45;&gt;authsecurity</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M875.36,-1106.12C915.05,-1039.34 975.55,-948.95 1045.08,-884.02 1112.53,-821.02 1199.15,-766.33 1274.26,-725.14"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1275.37,-727.52 1280.7,-721.63 1272.86,-722.91 1275.37,-727.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1068.58,-884.02 1068.58,-926.02 1199.58,-926.02 1199.58,-884.02 1068.58,-884.02"/>
<text xml:space="preserve" text-anchor="start" x="1068.58" y="-912.02" font-family="Arial" font-size="14.00" fill="#eff5fd">Authenticates JWT</text>
<text xml:space="preserve" text-anchor="start" x="1068.58" y="-895.22" font-family="Arial" font-size="14.00" fill="#eff5fd">&amp; enforces RBAC</text>
</g>
<!-- apigateway&#45;&gt;studyreviewrouter -->
<g id="edge4" class="edge">
<title>apigateway&#45;&gt;studyreviewrouter</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M869.44,-1286.02C908.01,-1359.25 969.87,-1461.92 1045.08,-1534.02 1111.55,-1597.72 1198.48,-1651.44 1274.05,-1691.27"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1272.66,-1693.51 1280.52,-1694.66 1275.09,-1688.85 1272.66,-1693.51"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1046.08,-1659.75 1046.08,-1701.75 1222.08,-1701.75 1222.08,-1659.75 1046.08,-1659.75"/>
<text xml:space="preserve" text-anchor="start" x="1046.08" y="-1687.75" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes core study, review,</text>
<text xml:space="preserve" text-anchor="start" x="1046.08" y="-1670.95" font-family="Arial" font-size="14.00" fill="#eff5fd">SDV &amp; query endpoints</text>
</g>
<!-- apigateway&#45;&gt;fhiringest -->
<g id="edge5" class="edge">
<title>apigateway&#45;&gt;fhiringest</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M984.71,-1196.02C1073.01,-1196.02 1182.93,-1196.02 1272.88,-1196.02"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1272.66,-1198.64 1280.16,-1196.02 1272.66,-1193.39 1272.66,-1198.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1045.08,-1196.02 1045.08,-1221.02 1223.08,-1221.02 1223.08,-1196.02 1045.08,-1196.02"/>
<text xml:space="preserve" text-anchor="start" x="1045.08" y="-1207.02" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /integrations/fhir/*</text>
</g>
<!-- apigateway&#45;&gt;exportengine -->
<g id="edge6" class="edge">
<title>apigateway&#45;&gt;exportengine</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M984.83,-1125.68C1220.88,-1021.12 1662.41,-825.52 1903.85,-718.57"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1904.86,-720.99 1910.65,-715.55 1902.73,-716.19 1904.86,-720.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1334.6,-992.84 1334.6,-1034.84 1551.6,-1034.84 1551.6,-992.84 1334.6,-992.84"/>
<text xml:space="preserve" text-anchor="start" x="1334.6" y="-1020.84" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /studies/{id}/export/odm</text>
<text xml:space="preserve" text-anchor="start" x="1334.6" y="-1004.04" font-family="Arial" font-size="14.00" fill="#eff5fd">&amp; /participants/{id}/export/fhir*</text>
</g>
<!-- apigateway&#45;&gt;aiorchestrator -->
<g id="edge7" class="edge">
<title>apigateway&#45;&gt;aiorchestrator</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M984.98,-1254.7C1151.37,-1312.96 1421.57,-1398.68 1663.12,-1435.02 1741.38,-1446.79 1828.87,-1452.67 1902.79,-1455.56"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1902.52,-1458.18 1910.11,-1455.84 1902.71,-1452.93 1902.52,-1458.18"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1358.6,-1424.33 1358.6,-1466.33 1527.6,-1466.33 1527.6,-1424.33 1358.6,-1424.33"/>
<text xml:space="preserve" text-anchor="start" x="1358.6" y="-1452.33" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /ai/* and</text>
<text xml:space="preserve" text-anchor="start" x="1358.6" y="-1435.53" font-family="Arial" font-size="14.00" fill="#eff5fd">/participants/{id}/extract</text>
</g>
<!-- studyreviewrouter&#45;&gt;aiorchestrator -->
<g id="edge8" class="edge">
<title>studyreviewrouter&#45;&gt;aiorchestrator</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1602.99,-1689.59C1694.95,-1644.2 1810.62,-1587.1 1904.1,-1540.96"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1905.09,-1543.4 1910.65,-1537.73 1902.76,-1538.69 1905.09,-1543.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1663.12,-1658.9 1663.12,-1700.9 1853.12,-1700.9 1853.12,-1658.9 1663.12,-1658.9"/>
<text xml:space="preserve" text-anchor="start" x="1663.12" y="-1686.9" font-family="Arial" font-size="14.00" fill="#eff5fd">Validates evidence spans on</text>
<text xml:space="preserve" text-anchor="start" x="1663.12" y="-1670.1" font-family="Arial" font-size="14.00" fill="#eff5fd">POST /runs/{id}/extractions</text>
</g>
<!-- studyreviewrouter&#45;&gt;auditledger -->
<g id="edge9" class="edge">
<title>studyreviewrouter&#45;&gt;auditledger</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M1602.66,-1830.45C1833.83,-1909.97 2264.1,-2012.81 2524.16,-1796.02 2661.27,-1681.72 2713.1,-1469.55 2732.29,-1344.16"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2734.88,-1344.59 2733.39,-1336.79 2729.69,-1343.82 2734.88,-1344.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1989.14,-1925.76 1989.14,-1984.76 2157.14,-1984.76 2157.14,-1925.76 1989.14,-1925.76"/>
<text xml:space="preserve" text-anchor="start" x="1989.14" y="-1970.76" font-family="Arial" font-size="14.00" fill="#fcd9d2">Logs extraction.decision,</text>
<text xml:space="preserve" text-anchor="start" x="1989.14" y="-1953.96" font-family="Arial" font-size="14.00" fill="#fcd9d2">ecrf.value_set/cleared,</text>
<text xml:space="preserve" text-anchor="start" x="1989.14" y="-1937.16" font-family="Arial" font-size="14.00" fill="#fcd9d2">SDV &amp; query events</text>
</g>
<!-- studyreviewrouter&#45;&gt;dbaccess -->
<g id="edge10" class="edge">
<title>studyreviewrouter&#45;&gt;dbaccess</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1602.89,-1783.5C1843.54,-1797.17 2296.62,-1782.61 2524.16,-1514.02 2644.62,-1371.82 2496.86,-1263.67 2584.16,-1099.02 2593.18,-1082.01 2605.01,-1065.98 2618.15,-1051.21"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2619.94,-1053.14 2623.08,-1045.84 2616.08,-1049.59 2619.94,-1053.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1977.64,-1776.55 1977.64,-1835.55 2168.64,-1835.55 2168.64,-1776.55 1977.64,-1776.55"/>
<text xml:space="preserve" text-anchor="start" x="1977.64" y="-1821.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">Reads/writes study,</text>
<text xml:space="preserve" text-anchor="start" x="1977.64" y="-1804.75" font-family="Arial" font-size="14.00" fill="#bbfcd3">participant, ecrf_value,</text>
<text xml:space="preserve" text-anchor="start" x="1977.64" y="-1787.95" font-family="Arial" font-size="14.00" fill="#bbfcd3">review_decision, data_query</text>
</g>
<!-- fhiringest&#45;&gt;aiorchestrator -->
<g id="edge11" class="edge">
<title>fhiringest&#45;&gt;aiorchestrator</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M1602.99,-1262.3C1694.86,-1300.63 1810.39,-1348.82 1903.82,-1387.8"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1902.64,-1390.15 1910.57,-1390.61 1904.66,-1385.3 1902.64,-1390.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1672.12,-1365.79 1672.12,-1407.79 1844.12,-1407.79 1844.12,-1365.79 1672.12,-1365.79"/>
<text xml:space="preserve" text-anchor="start" x="1672.12" y="-1393.79" font-family="Arial" font-size="14.00" fill="#ffe0c2">Queues extraction run for</text>
<text xml:space="preserve" text-anchor="start" x="1672.12" y="-1376.99" font-family="Arial" font-size="14.00" fill="#ffe0c2">newly arrived documents</text>
</g>
<!-- fhiringest&#45;&gt;auditledger -->
<g id="edge13" class="edge">
<title>fhiringest&#45;&gt;auditledger</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M1603.07,-1201.89C1849.45,-1210.99 2321.39,-1228.43 2573.9,-1237.76"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2573.66,-1240.38 2581.25,-1238.03 2573.85,-1235.13 2573.66,-1240.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1968.14,-1224.79 1968.14,-1249.79 2178.14,-1249.79 2178.14,-1224.79 1968.14,-1224.79"/>
<text xml:space="preserve" text-anchor="start" x="1968.14" y="-1235.79" font-family="Arial" font-size="14.00" fill="#fcd9d2">Logs fhir.sync and ingest events</text>
</g>
<!-- fhiringest&#45;&gt;dbaccess -->
<g id="edge14" class="edge">
<title>fhiringest&#45;&gt;dbaccess</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1603.07,-1166.4C1849.57,-1120.48 2321.85,-1032.5 2574.28,-985.48"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2574.41,-988.13 2581.3,-984.17 2573.44,-982.97 2574.41,-988.13"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1984.14,-1106.94 1984.14,-1165.94 2162.14,-1165.94 2162.14,-1106.94 1984.14,-1106.94"/>
<text xml:space="preserve" text-anchor="start" x="1984.14" y="-1151.94" font-family="Arial" font-size="14.00" fill="#bbfcd3">Persists pseudonym_map,</text>
<text xml:space="preserve" text-anchor="start" x="1984.14" y="-1135.14" font-family="Arial" font-size="14.00" fill="#bbfcd3">fhir_sync_run, fhir_fact,</text>
<text xml:space="preserve" text-anchor="start" x="1984.14" y="-1118.34" font-family="Arial" font-size="14.00" fill="#bbfcd3">source_document</text>
</g>
<!-- fhiringest&#45;&gt;hapifhir -->
<g id="edge12" class="edge">
<title>fhiringest&#45;&gt;hapifhir</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1562.66,-1106.24C1577.27,-1092.35 1591.22,-1077.46 1603.12,-1062.02 1799.65,-806.86 1700.73,-649.13 1913.12,-407.02 2045.65,-255.95 2105.33,-233.46 2293.16,-162.02 2382.11,-128.18 2486.89,-110.69 2572.96,-101.65"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2573.15,-104.27 2580.35,-100.9 2572.62,-99.05 2573.15,-104.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1984.14,-407.02 1984.14,-499.02 2162.14,-499.02 2162.14,-407.02 1984.14,-407.02"/>
<text xml:space="preserve" text-anchor="start" x="1984.14" y="-485.02" font-family="Arial" font-size="14.00" fill="#eff5fd">GET Patient, Condition,</text>
<text xml:space="preserve" text-anchor="start" x="1984.14" y="-468.22" font-family="Arial" font-size="14.00" fill="#eff5fd">Observation, Procedure,</text>
<text xml:space="preserve" text-anchor="start" x="1984.14" y="-451.42" font-family="Arial" font-size="14.00" fill="#eff5fd">MedicationRequest,</text>
<text xml:space="preserve" text-anchor="start" x="1984.14" y="-434.62" font-family="Arial" font-size="14.00" fill="#eff5fd">MedicationStatement,</text>
<text xml:space="preserve" text-anchor="start" x="1984.14" y="-417.82" font-family="Arial" font-size="14.00" fill="#eff5fd">MedicationAdministration,</text>
</g>
<!-- exportengine&#45;&gt;auditledger -->
<g id="edge17" class="edge">
<title>exportengine&#45;&gt;auditledger</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M2174.3,-733.84C2298.14,-844.91 2508.11,-1033.2 2635.37,-1147.34"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2633.29,-1148.99 2640.63,-1152.05 2636.8,-1145.08 2633.29,-1148.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2336.66,-1032.82 2336.66,-1074.82 2480.66,-1074.82 2480.66,-1032.82 2336.66,-1032.82"/>
<text xml:space="preserve" text-anchor="start" x="2336.66" y="-1060.82" font-family="Arial" font-size="14.00" fill="#fcd9d2">Logs export.odm and</text>
<text xml:space="preserve" text-anchor="start" x="2336.66" y="-1044.02" font-family="Arial" font-size="14.00" fill="#fcd9d2">export.fhir events</text>
</g>
<!-- exportengine&#45;&gt;dbaccess -->
<g id="edge18" class="edge">
<title>exportengine&#45;&gt;dbaccess</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M2232.95,-639.26C2323.13,-642.88 2435.36,-658.41 2524.16,-706.02 2588.79,-740.67 2643.43,-802.44 2681.97,-855.66"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2679.76,-857.08 2686.26,-861.66 2684.03,-854.03 2679.76,-857.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2324.16,-706.02 2324.16,-748.02 2493.16,-748.02 2493.16,-706.02 2324.16,-706.02"/>
<text xml:space="preserve" text-anchor="start" x="2324.16" y="-734.02" font-family="Arial" font-size="14.00" fill="#cbd5e1">Reads verified ecrf_value</text>
<text xml:space="preserve" text-anchor="start" x="2324.16" y="-717.22" font-family="Arial" font-size="14.00" fill="#cbd5e1">&amp; study metadata only</text>
</g>
<!-- exportengine&#45;&gt;hapifhir -->
<g id="edge16" class="edge">
<title>exportengine&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2122.13,-554.06C2161.34,-486.88 2221.82,-396.15 2293.16,-333.02 2375.61,-260.05 2484.01,-201.15 2573.76,-159.84"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2574.73,-162.29 2580.47,-156.78 2572.55,-157.51 2574.73,-162.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2308.16,-333.02 2308.16,-392.02 2509.16,-392.02 2509.16,-333.02 2308.16,-333.02"/>
<text xml:space="preserve" text-anchor="start" x="2308.16" y="-378.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">POST verified FHIR R4 Bundle</text>
<text xml:space="preserve" text-anchor="start" x="2308.16" y="-361.22" font-family="Arial" font-size="14.00" fill="#bbfcd3">(QuestionnaireResponse +</text>
<text xml:space="preserve" text-anchor="start" x="2308.16" y="-344.42" font-family="Arial" font-size="14.00" fill="#bbfcd3">Provenance)</text>
</g>
<!-- exportengine&#45;&gt;externaledc -->
<g id="edge15" class="edge">
<title>exportengine&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2184.54,-554.15C2217.88,-530.47 2255.63,-506.87 2293.16,-490.02 2381.91,-450.16 2487.49,-424.29 2574.08,-408.09"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2574.39,-410.7 2581.29,-406.76 2573.44,-405.53 2574.39,-410.7"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2323.66,-490.02 2323.66,-549.02 2493.66,-549.02 2493.66,-490.02 2323.66,-490.02"/>
<text xml:space="preserve" text-anchor="start" x="2323.66" y="-535.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">Generates XSD&#45;validated</text>
<text xml:space="preserve" text-anchor="start" x="2323.66" y="-518.22" font-family="Arial" font-size="14.00" fill="#bbfcd3">CDISC ODM 1.3.2 XML &amp;</text>
<text xml:space="preserve" text-anchor="start" x="2323.66" y="-501.42" font-family="Arial" font-size="14.00" fill="#bbfcd3">FHIR R4 Bundles</text>
</g>
<!-- aiorchestrator&#45;&gt;auditledger -->
<g id="edge19" class="edge">
<title>aiorchestrator&#45;&gt;auditledger</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M2232.92,-1452.05C2321.15,-1444.51 2431.49,-1427.95 2524.16,-1392.02 2557.99,-1378.9 2591.82,-1359.76 2622.41,-1339.58"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="2623.66,-1341.9 2628.44,-1335.55 2620.74,-1337.54 2623.66,-1341.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2293.16,-1445.39 2293.16,-1487.39 2524.16,-1487.39 2524.16,-1445.39 2293.16,-1445.39"/>
<text xml:space="preserve" text-anchor="start" x="2293.16" y="-1473.39" font-family="Arial" font-size="14.00" fill="#fcd9d2">Logs extraction.proposed</text>
<text xml:space="preserve" text-anchor="start" x="2293.16" y="-1456.59" font-family="Arial" font-size="14.00" fill="#fcd9d2">(source=ai, model, promptVersion)</text>
</g>
<!-- aiorchestrator&#45;&gt;dbaccess -->
<g id="edge20" class="edge">
<title>aiorchestrator&#45;&gt;dbaccess</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2193.37,-1368.2C2312.17,-1278.71 2493.96,-1141.76 2615.61,-1050.12"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2617.07,-1052.3 2621.48,-1045.69 2613.91,-1048.11 2617.07,-1052.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2303.16,-1280.61 2303.16,-1322.61 2514.16,-1322.61 2514.16,-1280.61 2303.16,-1280.61"/>
<text xml:space="preserve" text-anchor="start" x="2303.16" y="-1308.61" font-family="Arial" font-size="14.00" fill="#bbfcd3">Queues extraction_run &amp; stores</text>
<text xml:space="preserve" text-anchor="start" x="2303.16" y="-1291.81" font-family="Arial" font-size="14.00" fill="#bbfcd3">validated extraction proposals</text>
</g>
<!-- aiorchestrator&#45;&gt;terminologysources -->
<g id="edge21" class="edge">
<title>aiorchestrator&#45;&gt;terminologysources</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M2162.45,-1547.73C2186.42,-1573.74 2211.67,-1602.77 2233.16,-1631.02 2411.7,-1865.68 2377.47,-1983.72 2584.16,-2194.02 2586.21,-2196.11 2588.32,-2198.17 2590.46,-2200.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2588.4,-2201.89 2595.7,-2205.04 2591.96,-2198.03 2588.4,-2201.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2344.16,-2121.93 2344.16,-2163.93 2473.16,-2163.93 2473.16,-2121.93 2344.16,-2121.93"/>
<text xml:space="preserve" text-anchor="start" x="2344.16" y="-2149.93" font-family="Arial" font-size="14.00" fill="#cbd5e1">Resolves clinical</text>
<text xml:space="preserve" text-anchor="start" x="2344.16" y="-2133.13" font-family="Arial" font-size="14.00" fill="#cbd5e1">terminology codes</text>
</g>
<!-- auditledger&#45;&gt;auditchainstore -->
<g id="edge23" class="edge">
<title>auditledger&#45;&gt;auditchainstore</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2903.99,-1244.02C3002.89,-1244.02 3130.04,-1244.02 3231.01,-1244.02"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3230.79,-1246.64 3238.29,-1244.02 3230.79,-1241.39 3230.79,-1246.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2964.2,-1244.02 2964.2,-1286.02 3182.2,-1286.02 3182.2,-1244.02 2964.2,-1244.02"/>
<text xml:space="preserve" text-anchor="start" x="2964.2" y="-1272.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">Appends SHA&#45;256 hash&#45;chained</text>
<text xml:space="preserve" text-anchor="start" x="2964.2" y="-1255.22" font-family="Arial" font-size="14.00" fill="#bbfcd3">audit_event under advisory lock</text>
</g>
<!-- dbaccess&#45;&gt;yammicoperationaldb -->
<g id="edge24" class="edge">
<title>dbaccess&#45;&gt;yammicoperationaldb</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2903.99,-954.02C3002.89,-954.02 3130.04,-954.02 3231.01,-954.02"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3230.79,-956.64 3238.29,-954.02 3230.79,-951.39 3230.79,-956.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2965.7,-954.02 2965.7,-979.02 3180.7,-979.02 3180.7,-954.02 2965.7,-954.02"/>
<text xml:space="preserve" text-anchor="start" x="2965.7" y="-965.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">SQL via psycopg3 (yammic_app)</text>
</g>
<!-- dbaccess&#45;&gt;ingestpseudodb -->
<g id="edge25" class="edge">
<title>dbaccess&#45;&gt;ingestpseudodb</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2903.99,-883.82C3003.18,-839.97 3130.81,-783.55 3231.92,-738.85"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3232.75,-741.36 3238.55,-735.93 3230.63,-736.56 3232.75,-741.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2965.7,-851.94 2965.7,-876.94 3180.7,-876.94 3180.7,-851.94 2965.7,-851.94"/>
<text xml:space="preserve" text-anchor="start" x="2965.7" y="-862.94" font-family="Arial" font-size="14.00" fill="#bbfcd3">SQL via psycopg3 (yammic_app)</text>
</g>
<!-- flutterapp&#45;&gt;apigateway -->
<g id="edge1" class="edge">
<title>flutterapp&#45;&gt;apigateway</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.83,-1307.81C420.96,-1285.39 551.83,-1256.37 654.9,-1233.52"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="655.4,-1236.1 662.15,-1231.91 654.26,-1230.97 655.4,-1236.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="388.04,-1291.27 388.04,-1316.27 597.04,-1316.27 597.04,-1291.27 388.04,-1291.27"/>
<text xml:space="preserve" text-anchor="start" x="388.04" y="-1302.27" font-family="Arial" font-size="14.00" fill="#eff5fd">HTTP REST + SSE (Bearer JWT)</text>
</g>
<!-- aiworker&#45;&gt;apigateway -->
<g id="edge2" class="edge">
<title>aiworker&#45;&gt;apigateway</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M319.83,-1083.47C421.17,-1106.08 552.36,-1135.37 655.53,-1158.4"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="662.73,-1160 654.67,-1161.66 661.34,-1160.21 655.3,-1158.86 655.41,-1158.37 655.52,-1157.88 661.56,-1159.23 656.14,-1155.08 662.73,-1160"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="380.04,-1143.92 380.04,-1185.92 605.04,-1185.92 605.04,-1143.92 380.04,-1143.92"/>
<text xml:space="preserve" text-anchor="start" x="380.04" y="-1171.92" font-family="Arial" font-size="14.00" fill="#ffe0c2">Polls /runs, fetches /documents &amp;</text>
<text xml:space="preserve" text-anchor="start" x="380.04" y="-1155.12" font-family="Arial" font-size="14.00" fill="#ffe0c2">/ecrf, posts /runs/{id}/extractions</text>
</g>
<!-- hapifhir&#45;&gt;hapibackingdb -->
<g id="edge22" class="edge">
<title>hapifhir&#45;&gt;hapibackingdb</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2904.83,-160.64C3003.85,-203.2 3130.95,-257.84 3231.76,-301.17"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3230.72,-303.58 3238.65,-304.13 3232.79,-298.76 3230.72,-303.58"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2979.2,-274.75 2979.2,-299.75 3167.2,-299.75 3167.2,-274.75 2979.2,-274.75"/>
<text xml:space="preserve" text-anchor="start" x="2979.2" y="-285.75" font-family="Arial" font-size="14.00" fill="#bbfcd3">Hibernate JPA / JDBC (hapi)</text>
</g>
</g>
</svg>
`;case`c4_l3_app`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2707pt" height="2398pt"
 viewBox="0.00 0.00 2707.00 2398.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2383.05)">
<g id="clust1" class="cluster">
<title>cluster_flutterapp</title>
<polygon fill="#0d4b6c" stroke="#0b3c57" points="401.04,-8 401.04,-2360 2028.16,-2360 2028.16,-8 401.04,-8"/>
<text xml:space="preserve" text-anchor="start" x="409.04" y="-2347.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#b6ecf7" fill-opacity="0.701961">FLUTTER WEB APP</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_backendapi</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2285.16,-1064 2285.16,-1329 2669.2,-1329 2669.2,-1064 2285.16,-1064"/>
<text xml:space="preserve" text-anchor="start" x="2293.16" y="-1316.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">FASTAPI BACKEND API</text>
</g>
<!-- appshell -->
<g id="node1" class="node">
<title>appshell</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="761.08,-1276 441.04,-1276 441.04,-1096 761.08,-1096 761.08,-1276"/>
<text xml:space="preserve" text-anchor="start" x="478.78" y="-1225.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">App Shell &amp; Design System</text>
<text xml:space="preserve" text-anchor="start" x="469.9" y="-1204.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/shell/shell.dart, theme/tokens.dart, ui/*</text>
<text xml:space="preserve" text-anchor="start" x="491.42" y="-1183.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Persistent synthetic&#45;data banner,</text>
<text xml:space="preserve" text-anchor="start" x="460.98" y="-1165.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">responsive sidebar, role/connection status</text>
<text xml:space="preserve" text-anchor="start" x="469.73" y="-1147.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pills, offline snapshot banner, and read&#45;</text>
<text xml:space="preserve" text-anchor="start" x="532.69" y="-1129.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">only monitor banner.</text>
</g>
<!-- sessionauth -->
<g id="node2" class="node">
<title>sessionauth</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1345.12,-228 1025.08,-228 1025.08,-48 1345.12,-48 1345.12,-228"/>
<text xml:space="preserve" text-anchor="start" x="1112.83" y="-168.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Session &amp; Login</text>
<text xml:space="preserve" text-anchor="start" x="1112.83" y="-147.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/data/session.dart,</text>
<text xml:space="preserve" text-anchor="start" x="1057.55" y="-126.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Manages JWT session state, user role</text>
<text xml:space="preserve" text-anchor="start" x="1054.2" y="-108.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">(nurse/pi/monitor), and read&#45;only offline</text>
<text xml:space="preserve" text-anchor="start" x="1125.06" y="-90.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">snapshot fallback.</text>
</g>
<!-- dashboardscreen -->
<g id="node3" class="node">
<title>dashboardscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1345.12,-536 1025.08,-536 1025.08,-338 1345.12,-338 1345.12,-536"/>
<text xml:space="preserve" text-anchor="start" x="1101.72" y="-485.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Dashboard Screen</text>
<text xml:space="preserve" text-anchor="start" x="1047.06" y="-464.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/dashboard/dashboard_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="1064.22" y="-443.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Displays SQL&#45;computed study KPIs:</text>
<text xml:space="preserve" text-anchor="start" x="1046.71" y="-425.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">enrolment vs target, eCRF completeness,</text>
<text xml:space="preserve" text-anchor="start" x="1066.69" y="-407.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">AI acceptance rate, needs&#45;attention</text>
<text xml:space="preserve" text-anchor="start" x="1051.69" y="-389.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">count, open queries, SDV progress, and</text>
<text xml:space="preserve" text-anchor="start" x="1146.32" y="-371.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">audit count.</text>
</g>
<!-- participantscreen -->
<g id="node4" class="node">
<title>participantscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1345.12,-827.5 1025.08,-827.5 1025.08,-646.5 1345.12,-646.5 1345.12,-827.5"/>
<text xml:space="preserve" text-anchor="start" x="1060.05" y="-776.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Participants &amp; eCRF Screen</text>
<text xml:space="preserve" text-anchor="start" x="1048.52" y="-755.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/participant/participant_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="1050.46" y="-734.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Lists pseudonymised participants (GBM&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1065.47" y="-716.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">NL&#45;00x), visits, screening/enrolment</text>
<text xml:space="preserve" text-anchor="start" x="1049.63" y="-698.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">status, source documents, verified eCRF</text>
<text xml:space="preserve" text-anchor="start" x="1074.21" y="-680.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">values, and monitor SDV actions.</text>
</g>
<!-- reviewworkspace -->
<g id="node5" class="node">
<title>reviewworkspace</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1345.12,-1136 1025.08,-1136 1025.08,-938 1345.12,-938 1345.12,-1136"/>
<text xml:space="preserve" text-anchor="start" x="1047.84" y="-1085.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Review Workspace (UI&#45;005)</text>
<text xml:space="preserve" text-anchor="start" x="1061.54" y="-1064.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/review/review_screen.dart,</text>
<text xml:space="preserve" text-anchor="start" x="1045.47" y="-1043.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Three&#45;column HITL review screen: source</text>
<text xml:space="preserve" text-anchor="start" x="1066.27" y="-1025.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">document with highlighted evidence</text>
<text xml:space="preserve" text-anchor="start" x="1103.81" y="-1007.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">spans, AI proposals with</text>
<text xml:space="preserve" text-anchor="start" x="1047.5" y="-989.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">confidence/abstention badges, and target</text>
<text xml:space="preserve" text-anchor="start" x="1065.48" y="-971.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">eCRF field actions (Accept, Correct,</text>
</g>
<!-- auditscreen -->
<g id="node6" class="node">
<title>auditscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1345.12,-1426 1025.08,-1426 1025.08,-1246 1345.12,-1246 1345.12,-1426"/>
<text xml:space="preserve" text-anchor="start" x="1105.62" y="-1366.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Audit Trail Screen</text>
<text xml:space="preserve" text-anchor="start" x="1072.72" y="-1345.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/audit/audit_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="1081.7" y="-1324.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Paginated audit log viewer with</text>
<text xml:space="preserve" text-anchor="start" x="1048.35" y="-1306.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">actor/source/model provenance and one&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1049.63" y="-1288.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">click SHA&#45;256 chain integrity verification.</text>
</g>
<!-- integrationsscreen -->
<g id="node7" class="node">
<title>integrationsscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1345.12,-1716 1025.08,-1716 1025.08,-1536 1345.12,-1536 1345.12,-1716"/>
<text xml:space="preserve" text-anchor="start" x="1098.38" y="-1656.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Integrations Screen</text>
<text xml:space="preserve" text-anchor="start" x="1046.71" y="-1635.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/integrations/integrations_screen</text>
<text xml:space="preserve" text-anchor="start" x="1055.05" y="-1614.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Displays HAPI FHIR connection status,</text>
<text xml:space="preserve" text-anchor="start" x="1044.22" y="-1596.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">sync run history, and triggers live FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="1130.9" y="-1578.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">synchronization.</text>
</g>
<!-- aiqualityscreen -->
<g id="node8" class="node">
<title>aiqualityscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1345.12,-2007.5 1025.08,-2007.5 1025.08,-1826.5 1345.12,-1826.5 1345.12,-2007.5"/>
<text xml:space="preserve" text-anchor="start" x="1107.29" y="-1956.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Quality Screen</text>
<text xml:space="preserve" text-anchor="start" x="1045.98" y="-1935.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/ai_quality/ai_quality_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="1049.22" y="-1914.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Shows active AI providers (ollama/rules),</text>
<text xml:space="preserve" text-anchor="start" x="1057.14" y="-1896.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">prompt registry versions with SHA&#45;256</text>
<text xml:space="preserve" text-anchor="start" x="1055.03" y="-1878.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">tags, evaluation metrics, and extraction</text>
<text xml:space="preserve" text-anchor="start" x="1127.14" y="-1860.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">run queue status.</text>
</g>
<!-- exportscreen -->
<g id="node9" class="node">
<title>exportscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1345.12,-2298.5 1025.08,-2298.5 1025.08,-2117.5 1345.12,-2117.5 1345.12,-2298.5"/>
<text xml:space="preserve" text-anchor="start" x="1121.74" y="-2247.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Export Screen</text>
<text xml:space="preserve" text-anchor="start" x="1064.78" y="-2226.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/export/export_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="1041.71" y="-2205.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Downloads verified&#45;only CDISC ODM 1.3.2</text>
<text xml:space="preserve" text-anchor="start" x="1048.79" y="-2187.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">XML per study and FHIR R4 Bundles per</text>
<text xml:space="preserve" text-anchor="start" x="1050.44" y="-2169.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">participant, or pushes verified bundles to</text>
<text xml:space="preserve" text-anchor="start" x="1145.93" y="-2151.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">HAPI FHIR.</text>
</g>
<!-- apiclient -->
<g id="node10" class="node">
<title>apiclient</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1988.16,-1276 1668.12,-1276 1668.12,-1096 1988.16,-1096 1988.16,-1276"/>
<text xml:space="preserve" text-anchor="start" x="1751.44" y="-1216.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">API &amp; SSE Client</text>
<text xml:space="preserve" text-anchor="start" x="1775.02" y="-1195.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/api/api.dart</text>
<text xml:space="preserve" text-anchor="start" x="1718.95" y="-1174.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Typed REST client (Bearer JWT,</text>
<text xml:space="preserve" text-anchor="start" x="1689.33" y="-1156.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">camelCase JSON) and EventSource SSE</text>
<text xml:space="preserve" text-anchor="start" x="1701.84" y="-1138.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">subscriber for extraction run progress.</text>
</g>
<!-- apigateway -->
<g id="node11" class="node">
<title>apigateway</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2637.2,-1276 2317.16,-1276 2317.16,-1096 2637.2,-1096 2637.2,-1276"/>
<text xml:space="preserve" text-anchor="start" x="2411.59" y="-1237.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FastAPI App &amp;</text>
<text xml:space="preserve" text-anchor="start" x="2396.03" y="-1213.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">OpenAPI Contract</text>
<text xml:space="preserve" text-anchor="start" x="2375.29" y="-1192.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/main.py, schemas.py,</text>
<text xml:space="preserve" text-anchor="start" x="2368.39" y="-1171.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Entry point wiring routers, CORS</text>
<text xml:space="preserve" text-anchor="start" x="2366.3" y="-1153.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">middleware, camelCase Pydantic</text>
<text xml:space="preserve" text-anchor="start" x="2393.81" y="-1135.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">schemas, and committed</text>
<text xml:space="preserve" text-anchor="start" x="2373.36" y="-1117.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">backend/openapi.json contract.</text>
</g>
<!-- researchnurse -->
<g id="node12" class="node">
<title>researchnurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1711 0,-1711 0,-1531 320.04,-1531 320.04,-1711"/>
<text xml:space="preserve" text-anchor="start" x="27.18" y="-1660" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Coordinator</text>
<text xml:space="preserve" text-anchor="start" x="25.8" y="-1637" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI proposals in UI&#45;005 (Accept,</text>
<text xml:space="preserve" text-anchor="start" x="49.98" y="-1619" font-family="Arial" font-size="15.00" fill="#cbd5e1">Correct, Reject, Defer), manages</text>
<text xml:space="preserve" text-anchor="start" x="26.2" y="-1601" font-family="Arial" font-size="15.00" fill="#cbd5e1">participant screening/enrolment, triggers</text>
<text xml:space="preserve" text-anchor="start" x="15.79" y="-1583" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes queries, and</text>
<text xml:space="preserve" text-anchor="start" x="90.4" y="-1565" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports verified data.</text>
</g>
<!-- principalinvestigator -->
<g id="node13" class="node">
<title>principalinvestigator</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1421 0,-1421 0,-1241 320.04,-1241 320.04,-1421"/>
<text xml:space="preserve" text-anchor="start" x="48.31" y="-1361" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="37.88" y="-1338" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study KPIs and enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="28.28" y="-1320" font-family="Arial" font-size="15.00" fill="#cbd5e1">reviews AI proposals, opens and closes</text>
<text xml:space="preserve" text-anchor="start" x="54.54" y="-1302" font-family="Arial" font-size="15.00" fill="#cbd5e1">data queries, inspects audit trail</text>
<text xml:space="preserve" text-anchor="start" x="22.03" y="-1284" font-family="Arial" font-size="15.00" fill="#cbd5e1">verification, and exports verified datasets.</text>
</g>
<!-- clinicalmonitor -->
<g id="node14" class="node">
<title>clinicalmonitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1131 0,-1131 0,-951 320.04,-951 320.04,-1131"/>
<text xml:space="preserve" text-anchor="start" x="61.11" y="-1071" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Monitor (CRA)</text>
<text xml:space="preserve" text-anchor="start" x="25.81" y="-1048" font-family="Arial" font-size="15.00" fill="#cbd5e1">Performs source data verification (SDV),</text>
<text xml:space="preserve" text-anchor="start" x="41.6" y="-1030" font-family="Arial" font-size="15.00" fill="#cbd5e1">opens and closes data queries, and</text>
<text xml:space="preserve" text-anchor="start" x="38.28" y="-1012" font-family="Arial" font-size="15.00" fill="#cbd5e1">inspects the hash&#45;chained audit trail.</text>
<text xml:space="preserve" text-anchor="start" x="49.13" y="-994" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only for AI proposal review.</text>
</g>
<!-- studyadmin -->
<g id="node15" class="node">
<title>studyadmin</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-841 0,-841 0,-661 320.04,-661 320.04,-841"/>
<text xml:space="preserve" text-anchor="start" x="57.76" y="-781" font-family="Arial" font-size="20.00" fill="#f8fafc">Study / Platform Admin</text>
<text xml:space="preserve" text-anchor="start" x="32.87" y="-758" font-family="Arial" font-size="15.00" fill="#cbd5e1">Operates the local/hybrid stack, seeds</text>
<text xml:space="preserve" text-anchor="start" x="22.05" y="-740" font-family="Arial" font-size="15.00" fill="#cbd5e1">synthetic study definitions, monitors FHIR</text>
<text xml:space="preserve" text-anchor="start" x="36.63" y="-722" font-family="Arial" font-size="15.00" fill="#cbd5e1">integration runs, and verifies platform</text>
<text xml:space="preserve" text-anchor="start" x="137.5" y="-704" font-family="Arial" font-size="15.00" fill="#cbd5e1">health.</text>
</g>
<!-- appshell&#45;&gt;sessionauth -->
<g id="edge5" class="edge">
<title>appshell&#45;&gt;sessionauth</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M628.66,-1096.12C665.05,-978.35 735.65,-766.83 821.08,-597 895.87,-448.33 917.38,-409.88 1025.08,-283 1038.92,-266.7 1054.52,-250.44 1070.4,-235.01"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1071.94,-237.18 1075.53,-230.09 1068.3,-233.39 1071.94,-237.18"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="821.08,-597 821.08,-639 965.08,-639 965.08,-597 821.08,-597"/>
<text xml:space="preserve" text-anchor="start" x="821.08" y="-625" font-family="Arial" font-size="14.00" fill="#eff5fd">Reads role, auth</text>
<text xml:space="preserve" text-anchor="start" x="821.08" y="-608.2" font-family="Arial" font-size="14.00" fill="#eff5fd">state, and offline flag</text>
</g>
<!-- appshell&#45;&gt;dashboardscreen -->
<g id="edge6" class="edge">
<title>appshell&#45;&gt;dashboardscreen</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M656.97,-1096.24C732.7,-975.62 876.74,-757.18 1025.08,-591 1039.28,-575.09 1054.8,-558.84 1070.4,-543.14"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1071.98,-545.27 1075.43,-538.11 1068.27,-541.56 1071.98,-545.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="860.58,-842.24 860.58,-867.24 925.58,-867.24 925.58,-842.24 860.58,-842.24"/>
<text xml:space="preserve" text-anchor="start" x="860.58" y="-853.24" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /</text>
</g>
<!-- appshell&#45;&gt;participantscreen -->
<g id="edge7" class="edge">
<title>appshell&#45;&gt;participantscreen</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M718.45,-1096.22C816.96,-1020.22 957.84,-911.54 1058.81,-833.65"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1060.19,-835.9 1064.52,-829.24 1056.98,-831.75 1060.19,-835.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="823.08,-1014.92 823.08,-1039.92 963.08,-1039.92 963.08,-1014.92 823.08,-1014.92"/>
<text xml:space="preserve" text-anchor="start" x="823.08" y="-1025.92" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /participants</text>
</g>
<!-- appshell&#45;&gt;reviewworkspace -->
<g id="edge8" class="edge">
<title>appshell&#45;&gt;reviewworkspace</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M760.72,-1145.38C839.73,-1125.16 935.27,-1100.7 1015.58,-1080.14"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1015.75,-1082.81 1022.37,-1078.4 1014.45,-1077.72 1015.75,-1082.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="840.08,-1129.23 840.08,-1154.23 946.08,-1154.23 946.08,-1129.23 840.08,-1129.23"/>
<text xml:space="preserve" text-anchor="start" x="840.08" y="-1140.23" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /review</text>
</g>
<!-- appshell&#45;&gt;auditscreen -->
<g id="edge9" class="edge">
<title>appshell&#45;&gt;auditscreen</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M760.72,-1226.89C839.73,-1247.25 935.27,-1271.87 1015.58,-1292.57"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1014.45,-1294.99 1022.37,-1294.32 1015.76,-1289.91 1014.45,-1294.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="844.58,-1278.85 844.58,-1303.85 941.58,-1303.85 941.58,-1278.85 844.58,-1278.85"/>
<text xml:space="preserve" text-anchor="start" x="844.58" y="-1289.85" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /audit</text>
</g>
<!-- appshell&#45;&gt;integrationsscreen -->
<g id="edge10" class="edge">
<title>appshell&#45;&gt;integrationsscreen</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M720.9,-1275.84C818.72,-1349.79 957.08,-1454.38 1057.08,-1529.98"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1055.44,-1532.03 1063.01,-1534.46 1058.61,-1527.84 1055.44,-1532.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="823.08,-1458.35 823.08,-1483.35 963.08,-1483.35 963.08,-1458.35 823.08,-1458.35"/>
<text xml:space="preserve" text-anchor="start" x="823.08" y="-1469.35" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /integrations</text>
</g>
<!-- appshell&#45;&gt;aiqualityscreen -->
<g id="edge11" class="edge">
<title>appshell&#45;&gt;aiqualityscreen</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M657.45,-1275.99C733.02,-1395.36 876.15,-1609.77 1025.08,-1771 1040.08,-1787.23 1056.6,-1803.74 1073.15,-1819.52"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1071.31,-1821.39 1078.56,-1824.64 1074.92,-1817.58 1071.31,-1821.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="831.08,-1697.35 831.08,-1722.35 955.08,-1722.35 955.08,-1697.35 831.08,-1697.35"/>
<text xml:space="preserve" text-anchor="start" x="831.08" y="-1708.35" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /ai&#45;quality</text>
</g>
<!-- appshell&#45;&gt;exportscreen -->
<g id="edge12" class="edge">
<title>appshell&#45;&gt;exportscreen</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M628.57,-1275.98C681.77,-1445 814.77,-1815.24 1025.08,-2063 1038.81,-2079.18 1054.28,-2095.32 1070.04,-2110.64"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1067.88,-2112.21 1075.11,-2115.51 1071.52,-2108.42 1067.88,-2112.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="840.08,-1980.04 840.08,-2005.04 946.08,-2005.04 946.08,-1980.04 840.08,-1980.04"/>
<text xml:space="preserve" text-anchor="start" x="840.08" y="-1991.04" font-family="Arial" font-size="14.00" fill="#eff5fd">Routes /export</text>
</g>
<!-- sessionauth&#45;&gt;apiclient -->
<g id="edge13" class="edge">
<title>sessionauth&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1300.14,-227.82C1394.79,-307.88 1526.65,-432.99 1608.12,-568 1709.76,-736.43 1773.98,-959.1 1804.99,-1086.01"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1802.4,-1086.49 1806.72,-1093.17 1807.51,-1085.26 1802.4,-1086.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1416.12,-568 1416.12,-593 1597.12,-593 1597.12,-568 1416.12,-568"/>
<text xml:space="preserve" text-anchor="start" x="1416.12" y="-579" font-family="Arial" font-size="14.00" fill="#eff5fd">POST /auth/login, GET /me</text>
</g>
<!-- dashboardscreen&#45;&gt;apiclient -->
<g id="edge14" class="edge">
<title>dashboardscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1313.98,-535.7C1402.85,-608.15 1520.57,-712.19 1608.12,-819 1676.71,-902.68 1738.22,-1010.11 1778.47,-1087.08"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1776.08,-1088.18 1781.87,-1093.62 1780.74,-1085.76 1776.08,-1088.18"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1411.12,-819 1411.12,-844 1602.12,-844 1602.12,-819 1411.12,-819"/>
<text xml:space="preserve" text-anchor="start" x="1411.12" y="-830" font-family="Arial" font-size="14.00" fill="#eff5fd">GET /studies/{id}/dashboard</text>
</g>
<!-- participantscreen&#45;&gt;apiclient -->
<g id="edge15" class="edge">
<title>participantscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1344.12,-827.37C1424.99,-875.53 1523.87,-937.43 1608.12,-999 1646.02,-1026.7 1685.59,-1059.24 1720.49,-1089.34"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1718.65,-1091.22 1726.04,-1094.14 1722.09,-1087.25 1718.65,-1091.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1425.62,-999 1425.62,-1041 1587.62,-1041 1587.62,-999 1425.62,-999"/>
<text xml:space="preserve" text-anchor="start" x="1425.62" y="-1027" font-family="Arial" font-size="14.00" fill="#eff5fd">GET /participants, /ecrf,</text>
<text xml:space="preserve" text-anchor="start" x="1425.62" y="-1010.2" font-family="Arial" font-size="14.00" fill="#eff5fd">POST /sdv, /extract</text>
</g>
<!-- reviewworkspace&#45;&gt;apiclient -->
<g id="edge16" class="edge">
<title>reviewworkspace&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1345.06,-1057.01C1424.73,-1068.74 1522.28,-1085.68 1608.12,-1108 1624.53,-1112.27 1641.45,-1117.23 1658.27,-1122.56"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1657.34,-1125.01 1665.28,-1124.8 1658.94,-1120.01 1657.34,-1125.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1409.62,-1108 1409.62,-1167 1603.62,-1167 1603.62,-1108 1409.62,-1108"/>
<text xml:space="preserve" text-anchor="start" x="1409.62" y="-1153" font-family="Arial" font-size="14.00" fill="#eff5fd">GET /extractions,</text>
<text xml:space="preserve" text-anchor="start" x="1409.62" y="-1136.2" font-family="Arial" font-size="14.00" fill="#eff5fd">/documents, POST /decision,</text>
<text xml:space="preserve" text-anchor="start" x="1409.62" y="-1119.4" font-family="Arial" font-size="14.00" fill="#eff5fd">SSE /runs/{id}/events</text>
</g>
<!-- auditscreen&#45;&gt;apiclient -->
<g id="edge17" class="edge">
<title>auditscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1344.97,-1298.83C1440.14,-1276.56 1561.06,-1248.26 1658,-1225.58"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1658.55,-1228.15 1665.25,-1223.88 1657.35,-1223.03 1658.55,-1228.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1410.12,-1283.2 1410.12,-1308.2 1603.12,-1308.2 1603.12,-1283.2 1410.12,-1283.2"/>
<text xml:space="preserve" text-anchor="start" x="1410.12" y="-1294.2" font-family="Arial" font-size="14.00" fill="#eff5fd">GET /audit, GET /audit/verify</text>
</g>
<!-- integrationsscreen&#45;&gt;apiclient -->
<g id="edge18" class="edge">
<title>integrationsscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1316.98,-1536.16C1424.85,-1462.12 1577.47,-1357.37 1687.64,-1281.75"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1688.97,-1284.02 1693.66,-1277.62 1686,-1279.7 1688.97,-1284.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1425.12,-1471.12 1425.12,-1513.12 1588.12,-1513.12 1588.12,-1471.12 1425.12,-1471.12"/>
<text xml:space="preserve" text-anchor="start" x="1425.12" y="-1499.12" font-family="Arial" font-size="14.00" fill="#eff5fd">GET /integrations, POST</text>
<text xml:space="preserve" text-anchor="start" x="1425.12" y="-1482.32" font-family="Arial" font-size="14.00" fill="#eff5fd">/integrations/fhir/sync</text>
</g>
<!-- aiqualityscreen&#45;&gt;apiclient -->
<g id="edge19" class="edge">
<title>aiqualityscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1304.62,-1826.65C1394.2,-1754.87 1516.9,-1648.77 1608.12,-1540 1674.84,-1460.45 1735.65,-1358.7 1776.17,-1284.72"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1778.28,-1286.34 1779.56,-1278.5 1773.67,-1283.83 1778.28,-1286.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1432.12,-1736.65 1432.12,-1778.65 1581.12,-1778.65 1581.12,-1736.65 1432.12,-1736.65"/>
<text xml:space="preserve" text-anchor="start" x="1432.12" y="-1764.65" font-family="Arial" font-size="14.00" fill="#eff5fd">GET /ai/providers,</text>
<text xml:space="preserve" text-anchor="start" x="1432.12" y="-1747.85" font-family="Arial" font-size="14.00" fill="#eff5fd">/prompts, /eval, /runs</text>
</g>
<!-- exportscreen&#45;&gt;apiclient -->
<g id="edge20" class="edge">
<title>exportscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1309.34,-2117.71C1402.96,-2043.37 1528.75,-1930.3 1608.12,-1806 1714.59,-1639.25 1777.28,-1414.13 1806.67,-1286.09"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1809.21,-1286.75 1808.32,-1278.85 1804.1,-1285.58 1809.21,-1286.75"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1405.12,-2031.71 1405.12,-2073.71 1608.12,-2073.71 1608.12,-2031.71 1405.12,-2031.71"/>
<text xml:space="preserve" text-anchor="start" x="1405.12" y="-2059.71" font-family="Arial" font-size="14.00" fill="#eff5fd">GET /export/odm, /export/fhir,</text>
<text xml:space="preserve" text-anchor="start" x="1405.12" y="-2042.91" font-family="Arial" font-size="14.00" fill="#eff5fd">POST /export/fhir/push</text>
</g>
<!-- apiclient&#45;&gt;apigateway -->
<g id="edge21" class="edge">
<title>apiclient&#45;&gt;apigateway</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1987.84,-1186C2084.59,-1186 2208.19,-1186 2306.83,-1186"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2306.68,-1188.63 2314.18,-1186 2306.68,-1183.38 2306.68,-1188.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2048.16,-1186 2048.16,-1211 2257.16,-1211 2257.16,-1186 2048.16,-1186"/>
<text xml:space="preserve" text-anchor="start" x="2048.16" y="-1197" font-family="Arial" font-size="14.00" fill="#eff5fd">HTTP REST + SSE (Bearer JWT)</text>
</g>
<!-- researchnurse&#45;&gt;appshell -->
<g id="edge1" class="edge">
<title>researchnurse&#45;&gt;appshell</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M261.59,-1531.07C281.19,-1513.05 301.42,-1494.1 320.04,-1476 344.19,-1452.53 369.15,-1427.65 393.76,-1402.7"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="395.52,-1404.65 398.92,-1397.47 391.78,-1400.97 395.52,-1404.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="137.27,-1439.06 137.27,-1464.06 332.27,-1464.06 332.27,-1439.06 137.27,-1439.06"/>
<text xml:space="preserve" text-anchor="start" x="137.27" y="-1450.06" font-family="Arial" font-size="14.00" fill="#eff5fd">Uses web workspace (:8080)</text>
</g>
<!-- principalinvestigator&#45;&gt;appshell -->
<g id="edge2" class="edge">
<title>principalinvestigator&#45;&gt;appshell</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.83,-1278.55C343.01,-1270.9 367.16,-1262.92 391.14,-1255"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="391.87,-1257.52 398.17,-1252.68 390.22,-1252.54 391.87,-1257.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="360.22,-1265.21 360.22,-1290.21 555.22,-1290.21 555.22,-1265.21 360.22,-1265.21"/>
<text xml:space="preserve" text-anchor="start" x="360.22" y="-1276.21" font-family="Arial" font-size="14.00" fill="#eff5fd">Uses web workspace (:8080)</text>
</g>
<!-- clinicalmonitor&#45;&gt;appshell -->
<g id="edge3" class="edge">
<title>clinicalmonitor&#45;&gt;appshell</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.83,-1093.45C343.01,-1101.1 367.16,-1109.08 391.14,-1117"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="390.22,-1119.46 398.17,-1119.32 391.87,-1114.48 390.22,-1119.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="360.22,-1064.79 360.22,-1106.79 532.22,-1106.79 532.22,-1064.79 360.22,-1064.79"/>
<text xml:space="preserve" text-anchor="start" x="360.22" y="-1092.79" font-family="Arial" font-size="14.00" fill="#eff5fd">Uses web workspace</text>
<text xml:space="preserve" text-anchor="start" x="360.22" y="-1075.99" font-family="Arial" font-size="14.00" fill="#eff5fd">(:8080, read&#45;only review)</text>
</g>
<!-- studyadmin&#45;&gt;appshell -->
<g id="edge4" class="edge">
<title>studyadmin&#45;&gt;appshell</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M261.59,-840.93C281.19,-858.95 301.42,-877.9 320.04,-896 344.19,-919.47 369.15,-944.35 393.76,-969.3"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="391.78,-971.03 398.92,-974.53 395.52,-967.35 391.78,-971.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="109.27,-882.94 109.27,-907.94 332.27,-907.94 332.27,-882.94 109.27,-882.94"/>
<text xml:space="preserve" text-anchor="start" x="109.27" y="-893.94" font-family="Arial" font-size="14.00" fill="#eff5fd">Monitors integrations &amp; AI quality</text>
</g>
</g>
</svg>
`;case`deployment_demo`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1474pt" height="1646pt"
 viewBox="0.00 0.00 1474.00 1646.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1631.27)">
<g id="clust1" class="cluster">
<title>cluster_tb4aizone</title>
<polygon fill="#573027" stroke="#43241f" points="8,-814.42 8,-1608.22 492,-1608.22 492,-814.42 8,-814.42"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1595.32" font-family="Arial" font-weight="bold" font-size="11.00" fill="#f5b2a3" fill-opacity="0.701961">TB4 · UNTRUSTED AI EXECUTION BOUNDARY (ROLE:</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_aiworkerhost</title>
<polygon fill="#0d4b6c" stroke="#0b3c57" points="58,-1279.81 58,-1537.02 442,-1537.02 442,-1279.81 58,-1279.81"/>
<text xml:space="preserve" text-anchor="start" x="66" y="-1524.12" font-family="Arial" font-weight="bold" font-size="11.00" fill="#b6ecf7" fill-opacity="0.701961">AI EXTRACTION WORKER (PYTHON &#45;M APP.AI)</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_ollamahost</title>
<polygon fill="#0d4b6c" stroke="#0b3c57" points="58,-864.42 58,-1129.62 442,-1129.62 442,-864.42 58,-864.42"/>
<text xml:space="preserve" text-anchor="start" x="66" y="-1116.72" font-family="Arial" font-weight="bold" font-size="11.00" fill="#b6ecf7" fill-opacity="0.701961">OLLAMA RUNTIME (LOCALHOST:11434)</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_tb1browserzone</title>
<polygon fill="#603329" stroke="#4b2720" points="510,-1266.82 510,-1550.02 894,-1550.02 894,-1266.82 510,-1266.82"/>
<text xml:space="preserve" text-anchor="start" x="518" y="-1537.12" font-family="Arial" font-weight="bold" font-size="11.00" fill="#f5b2a3" fill-opacity="0.701961">TB1 · USER &amp; BROWSER BOUNDARY (JWT HS256 / REF:</text>
</g>
<g id="clust5" class="cluster">
<title>cluster_tb3tb6external</title>
<polygon fill="#573027" stroke="#43241f" points="952,-368 952,-1200.82 1436,-1200.82 1436,-368 952,-368"/>
<text xml:space="preserve" text-anchor="start" x="960" y="-1187.92" font-family="Arial" font-weight="bold" font-size="11.00" fill="#f5b2a3" fill-opacity="0.701961">TB3 / TB6 · EXTERNAL CLINICAL &amp; SPONSOR BOUNDARIES</text>
</g>
<g id="clust6" class="cluster">
<title>cluster_hospitalsite</title>
<polygon fill="#3e4651" stroke="#2d333d" points="1002,-864.42 1002,-1129.62 1386,-1129.62 1386,-864.42 1002,-864.42"/>
<text xml:space="preserve" text-anchor="start" x="1010" y="-1116.72" font-family="Arial" font-weight="bold" font-size="11.00" fill="#cbd5e1" fill-opacity="0.701961">HOSPITAL CLINICAL SITE (TB3 READ&#45;ONLY SOURCE)</text>
</g>
<g id="clust7" class="cluster">
<title>cluster_sponsoredc</title>
<polygon fill="#3e4651" stroke="#2d333d" points="1002,-418 1002,-683.2 1386,-683.2 1386,-418 1002,-418"/>
<text xml:space="preserve" text-anchor="start" x="1010" y="-670.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#cbd5e1" fill-opacity="0.701961">SPONSOR / EXTERNAL EDC (TB6 EXPORT TARGET)</text>
</g>
<g id="clust8" class="cluster">
<title>cluster_tb5appzone</title>
<polygon fill="#603329" stroke="#4b2720" points="510,-864.42 510,-1129.62 894,-1129.62 894,-864.42 510,-864.42"/>
<text xml:space="preserve" text-anchor="start" x="518" y="-1116.72" font-family="Arial" font-weight="bold" font-size="11.00" fill="#f5b2a3" fill-opacity="0.701961">ZONE Z3 · OPERATIONAL APPLICATION BOUNDARY (HOST</text>
</g>
<g id="clust9" class="cluster">
<title>cluster_composenet</title>
<polygon fill="#232598" stroke="#292481" points="460,-8 460,-756.42 944,-756.42 944,-8 460,-8"/>
<text xml:space="preserve" text-anchor="start" x="468" y="-743.52" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">DOCKER COMPOSE NETWORK: YAMMIC&#45;DEMO (TB5 ·</text>
</g>
<g id="clust10" class="cluster">
<title>cluster_hapicontainer</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="510,-415.98 510,-685.22 894,-685.22 894,-415.98 510,-415.98"/>
<text xml:space="preserve" text-anchor="start" x="518" y="-672.32" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">YAMMIC&#45;HAPI (HAPIPROJECT/HAPI R4 · 127.0.0.1:8090)</text>
</g>
<g id="clust11" class="cluster">
<title>cluster_postgrescontainer</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="510,-58 510,-323.2 894,-323.2 894,-58 510,-58"/>
<text xml:space="preserve" text-anchor="start" x="518" y="-310.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">YAMMIC&#45;POSTGRES (POSTGRES:16 · 127.0.0.1:5433)</text>
</g>
<!-- aiworker -->
<g id="node1" class="node">
<title>aiworker</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="410.02,-1483.82 89.98,-1483.82 89.98,-1311.81 410.02,-1311.81 410.02,-1483.82"/>
<text xml:space="preserve" text-anchor="start" x="158.31" y="-1446.62" font-family="Arial" font-size="20.00" fill="#ffe0c2">AI Extraction Worker</text>
<text xml:space="preserve" text-anchor="start" x="149.56" y="-1425.62" font-family="Arial" font-size="13.00" fill="#f9b27c">Python process · python &#45;m app.ai</text>
<text xml:space="preserve" text-anchor="start" x="123.68" y="-1404.02" font-family="Arial" font-size="15.00" fill="#f9b27c">Isolated worker process authenticated</text>
<text xml:space="preserve" text-anchor="start" x="117.95" y="-1386.02" font-family="Arial" font-size="15.00" fill="#f9b27c">with role &quot;service&quot;. Holds zero database</text>
<text xml:space="preserve" text-anchor="start" x="119.93" y="-1368.02" font-family="Arial" font-size="15.00" fill="#f9b27c">credentials; polls queued runs, extracts</text>
<text xml:space="preserve" text-anchor="start" x="131.18" y="-1350.02" font-family="Arial" font-size="15.00" fill="#f9b27c">proposals with evidence spans, and</text>
<text xml:space="preserve" text-anchor="start" x="159.55" y="-1332.02" font-family="Arial" font-size="15.00" fill="#f9b27c">posts them back via REST.</text>
</g>
<!-- flutterapp -->
<g id="node2" class="node">
<title>flutterapp</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="862.02,-1496.82 541.98,-1496.82 541.98,-1298.82 862.02,-1298.82 862.02,-1496.82"/>
<text xml:space="preserve" text-anchor="start" x="629.75" y="-1446.62" font-family="Arial" font-size="20.00" fill="#f0f9ff">Flutter Web App</text>
<text xml:space="preserve" text-anchor="start" x="617.1" y="-1425.62" font-family="Arial" font-size="13.00" fill="#b6ecf7">Flutter / Dart · :8080 (app/lib)</text>
<text xml:space="preserve" text-anchor="start" x="569.86" y="-1404.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">Role&#45;aware clinical research workspace</text>
<text xml:space="preserve" text-anchor="start" x="600.27" y="-1386.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">(Synthetic banner, Dashboard,</text>
<text xml:space="preserve" text-anchor="start" x="576.95" y="-1368.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">Participants, AI Review UI&#45;005, Audit,</text>
<text xml:space="preserve" text-anchor="start" x="575.7" y="-1350.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">Integrations, AI Quality, Export). Talks</text>
<text xml:space="preserve" text-anchor="start" x="597.36" y="-1332.02" font-family="Arial" font-size="15.00" fill="#b6ecf7">exclusively to the Backend API.</text>
</g>
<!-- hospitalehr -->
<g id="node3" class="node">
<title>hospitalehr</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1354.02,-1076.42 1033.98,-1076.42 1033.98,-896.42 1354.02,-896.42 1354.02,-1076.42"/>
<text xml:space="preserve" text-anchor="start" x="1124.53" y="-1037.42" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1120.65" y="-1013.42" font-family="Arial" font-size="20.00" fill="#f0f9ff">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="1071.04" y="-990.42" font-family="Arial" font-size="15.00" fill="#b6ecf7">Hospital clinical source systems (e.g.</text>
<text xml:space="preserve" text-anchor="start" x="1052.27" y="-972.42" font-family="Arial" font-size="15.00" fill="#b6ecf7">ChipSoft HiX, Epic, lab, pathology, PACS).</text>
<text xml:space="preserve" text-anchor="start" x="1048.11" y="-954.42" font-family="Arial" font-size="15.00" fill="#b6ecf7">Read&#45;only source of FHIR R4, HL7v2, CSV,</text>
<text xml:space="preserve" text-anchor="start" x="1068.53" y="-936.42" font-family="Arial" font-size="15.00" fill="#b6ecf7">and clinical documents; Yamicc never</text>
<text xml:space="preserve" text-anchor="start" x="1115.64" y="-918.42" font-family="Arial" font-size="15.00" fill="#b6ecf7">writes back to the EHR.</text>
</g>
<!-- ollamaruntime -->
<g id="node4" class="node">
<title>ollamaruntime</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="410.02,-1076.42 89.98,-1076.42 89.98,-896.42 410.02,-896.42 410.02,-1076.42"/>
<text xml:space="preserve" text-anchor="start" x="129.39" y="-1026.22" font-family="Arial" font-size="20.00" fill="#f0f9ff">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="112.7" y="-1005.22" font-family="Arial" font-size="13.00" fill="#b6ecf7">Ollama · localhost:11434 · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="109.5" y="-983.62" font-family="Arial" font-size="15.00" fill="#b6ecf7">Local open&#45;weight LLM server running on&#45;</text>
<text xml:space="preserve" text-anchor="start" x="114.53" y="-965.62" font-family="Arial" font-size="15.00" fill="#b6ecf7">machine with JSON&#45;schema constrained</text>
<text xml:space="preserve" text-anchor="start" x="124.93" y="-947.62" font-family="Arial" font-size="15.00" fill="#b6ecf7">output (temperature 0, seed 42). Zero</text>
<text xml:space="preserve" text-anchor="start" x="168.29" y="-929.62" font-family="Arial" font-size="15.00" fill="#b6ecf7">external network egress.</text>
</g>
<!-- backendapi -->
<g id="node5" class="node">
<title>backendapi</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="862.02,-1076.42 541.98,-1076.42 541.98,-896.42 862.02,-896.42 862.02,-1076.42"/>
<text xml:space="preserve" text-anchor="start" x="605.84" y="-1035.22" font-family="Arial" font-size="20.00" fill="#eff6ff">FastAPI Backend API</text>
<text xml:space="preserve" text-anchor="start" x="560.01" y="-1014.22" font-family="Arial" font-size="13.00" fill="#bfdbfe">Python / FastAPI / uvicorn · :8000 (backend/app)</text>
<text xml:space="preserve" text-anchor="start" x="566.52" y="-992.62" font-family="Arial" font-size="15.00" fill="#bfdbfe">System&#45;of&#45;record application API owning</text>
<text xml:space="preserve" text-anchor="start" x="565.28" y="-974.62" font-family="Arial" font-size="15.00" fill="#bfdbfe">authentication, server&#45;side RBAC, review</text>
<text xml:space="preserve" text-anchor="start" x="596.52" y="-956.62" font-family="Arial" font-size="15.00" fill="#bfdbfe">state transitions, evidence&#45;span</text>
<text xml:space="preserve" text-anchor="start" x="561.93" y="-938.62" font-family="Arial" font-size="15.00" fill="#bfdbfe">validation, FHIR ingest/pseudonymization,</text>
<text xml:space="preserve" text-anchor="start" x="562.33" y="-920.62" font-family="Arial" font-size="15.00" fill="#bfdbfe">verified&#45;only export, and the hash&#45;chained</text>
</g>
<!-- hapifhir -->
<g id="node6" class="node">
<title>hapifhir</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M862.02,-615.29C862.02,-624.52 790.3,-632.02 702,-632.02 613.7,-632.02 541.98,-624.52 541.98,-615.29 541.98,-615.29 541.98,-464.71 541.98,-464.71 541.98,-455.48 613.7,-447.98 702,-447.98 790.3,-447.98 862.02,-455.48 862.02,-464.71 862.02,-464.71 862.02,-615.29 862.02,-615.29"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M862.02,-615.29C862.02,-606.05 790.3,-598.56 702,-598.56 613.7,-598.56 541.98,-606.05 541.98,-615.29"/>
<text xml:space="preserve" text-anchor="start" x="615.87" y="-588.8" font-family="Arial" font-size="20.00" fill="#f8fafc">HAPI FHIR JPA R4</text>
<text xml:space="preserve" text-anchor="start" x="569.03" y="-567.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">hapiproject/hapi · 127.0.0.1:8090/fhir (docker&#45;</text>
<text xml:space="preserve" text-anchor="start" x="578.2" y="-546.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">Local FHIR R4 server seeded by fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="567.35" y="-528.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">seed/load.py to simulate a hospital FHIR</text>
<text xml:space="preserve" text-anchor="start" x="601.09" y="-510.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">endpoint and receive exported</text>
<text xml:space="preserve" text-anchor="start" x="561.51" y="-492.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">QuestionnaireResponse/Observation/Prov</text>
<text xml:space="preserve" text-anchor="start" x="646.95" y="-474.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">enance bundles.</text>
</g>
<!-- externaledc -->
<g id="node7" class="node">
<title>externaledc</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1354.02,-630 1033.98,-630 1033.98,-450 1354.02,-450 1354.02,-630"/>
<text xml:space="preserve" text-anchor="start" x="1087.84" y="-579" font-family="Arial" font-size="20.00" fill="#f0f9ff">Sponsor / External EDC</text>
<text xml:space="preserve" text-anchor="start" x="1072.29" y="-556" font-family="Arial" font-size="15.00" fill="#b6ecf7">External clinical trial EDC or sponsor</text>
<text xml:space="preserve" text-anchor="start" x="1065.2" y="-538" font-family="Arial" font-size="15.00" fill="#b6ecf7">repository (e.g. REDCap, OpenClinica,</text>
<text xml:space="preserve" text-anchor="start" x="1071.44" y="-520" font-family="Arial" font-size="15.00" fill="#b6ecf7">Castor, LogiqSuite) receiving verified</text>
<text xml:space="preserve" text-anchor="start" x="1068.96" y="-502" font-family="Arial" font-size="15.00" fill="#b6ecf7">CDISC ODM 1.3.2 XML and FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="1164.81" y="-484" font-family="Arial" font-size="15.00" fill="#b6ecf7">Bundles.</text>
</g>
<!-- postgresdb -->
<g id="node8" class="node">
<title>postgresdb</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M862.02,-253.64C862.02,-262.67 790.3,-270 702,-270 613.7,-270 541.98,-262.67 541.98,-253.64 541.98,-253.64 541.98,-106.36 541.98,-106.36 541.98,-97.33 613.7,-90 702,-90 790.3,-90 862.02,-97.33 862.02,-106.36 862.02,-106.36 862.02,-253.64 862.02,-253.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M862.02,-253.64C862.02,-244.61 790.3,-237.27 702,-237.27 613.7,-237.27 541.98,-244.61 541.98,-253.64"/>
<text xml:space="preserve" text-anchor="start" x="633.63" y="-219.8" font-family="Arial" font-size="20.00" fill="#f8fafc">PostgreSQL 16</text>
<text xml:space="preserve" text-anchor="start" x="591.79" y="-198.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">postgres:16 · 127.0.0.1:5433 (docker&#45;</text>
<text xml:space="preserve" text-anchor="start" x="572.35" y="-177.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Relational system of record hosting the</text>
<text xml:space="preserve" text-anchor="start" x="562.76" y="-159.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">yammic operational/audit database (least&#45;</text>
<text xml:space="preserve" text-anchor="start" x="569.01" y="-141.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">privilege yammic_app role) and the hapi</text>
<text xml:space="preserve" text-anchor="start" x="619.05" y="-123.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">database for HAPI FHIR.</text>
</g>
<!-- aiworker&#45;&gt;ollamaruntime -->
<g id="edge1" class="edge">
<title>aiworker&#45;&gt;ollamaruntime</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M250,-1311.99C250,-1246.49 250,-1155.72 250,-1086.82"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="252.63,-1086.91 250,-1079.41 247.38,-1086.91 252.63,-1086.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="250,-1208.82 250,-1233.82 283,-1233.82 283,-1208.82 250,-1208.82"/>
<text xml:space="preserve" text-anchor="start" x="250" y="-1219.82" font-family="Arial" font-size="14.00" fill="#ffe0c2">[...]</text>
</g>
<!-- aiworker&#45;&gt;backendapi -->
<g id="edge7" class="edge">
<title>aiworker&#45;&gt;backendapi</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M348.48,-1311.9C387.79,-1277.68 433.29,-1237.66 474,-1200.82 516.18,-1162.64 562.09,-1119.91 601.58,-1082.77"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="606.59,-1078.05 603.44,-1085.65 605.98,-1079.32 601.47,-1083.56 601.13,-1083.19 600.79,-1082.83 605.29,-1078.59 598.82,-1080.73 606.59,-1078.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="462.11,-1208.82 462.11,-1233.82 495.11,-1233.82 495.11,-1208.82 462.11,-1208.82"/>
<text xml:space="preserve" text-anchor="start" x="462.11" y="-1219.82" font-family="Arial" font-size="14.00" fill="#ffe0c2">[...]</text>
</g>
<!-- flutterapp&#45;&gt;backendapi -->
<g id="edge3" class="edge">
<title>flutterapp&#45;&gt;backendapi</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M702,-1299.01C702,-1234.8 702,-1151.08 702,-1086.59"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="704.63,-1086.94 702,-1079.44 699.38,-1086.94 704.63,-1086.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="702,-1208.82 702,-1233.82 735,-1233.82 735,-1208.82 702,-1208.82"/>
<text xml:space="preserve" text-anchor="start" x="702" y="-1219.82" font-family="Arial" font-size="14.00" fill="#eff5fd">[...]</text>
</g>
<!-- hospitalehr&#45;&gt;hapifhir -->
<g id="edge8" class="edge">
<title>hospitalehr&#45;&gt;hapifhir</title>
<path fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="1,5" d="M1095.62,-896.55C1013,-821.92 895.14,-715.46 809.94,-638.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="811.89,-636.73 804.57,-633.65 808.37,-640.62 811.89,-636.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="992.07,-764.42 992.07,-806.42 1223.07,-806.42 1223.07,-764.42 992.07,-764.42"/>
<text xml:space="preserve" text-anchor="start" x="992.07" y="-792.42" font-family="Arial" font-size="14.00" fill="#cbd5e1">Simulates hospital FHIR R4 source</text>
<text xml:space="preserve" text-anchor="start" x="992.07" y="-775.62" font-family="Arial" font-size="14.00" fill="#cbd5e1">feed (fhir&#45;seed/load.py, TB3)</text>
</g>
<!-- backendapi&#45;&gt;hapifhir -->
<g id="edge5" class="edge">
<title>backendapi&#45;&gt;hapifhir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" d="M702,-896.55C702,-823.34 702,-719.48 702,-642.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="704.63,-643.29 702,-635.79 699.38,-643.29 704.63,-643.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="702,-772.92 702,-797.92 735,-797.92 735,-772.92 702,-772.92"/>
<text xml:space="preserve" text-anchor="start" x="702" y="-783.92" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- backendapi&#45;&gt;externaledc -->
<g id="edge6" class="edge">
<title>backendapi&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M753.83,-896.47C785.55,-849.96 830.34,-796.22 884,-764.42 900.35,-754.73 908.75,-764.38 926,-756.42 989.4,-727.14 1050.83,-679.63 1098.84,-636.67"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1100.37,-638.82 1104.18,-631.85 1096.86,-634.92 1100.37,-638.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="884,-772.92 884,-797.92 917,-797.92 917,-772.92 884,-772.92"/>
<text xml:space="preserve" text-anchor="start" x="884" y="-783.92" font-family="Arial" font-size="14.00" fill="#bbfcd3">[...]</text>
</g>
<!-- backendapi&#45;&gt;postgresdb -->
<g id="edge4" class="edge">
<title>backendapi&#45;&gt;postgresdb</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M561.62,-896.62C515.58,-859.46 469.88,-811.9 445,-756.42 374.38,-598.89 366.68,-521.84 445,-368 465.02,-328.68 497.6,-295.69 532.94,-268.89"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="534.11,-271.3 538.57,-264.72 530.98,-267.08 534.11,-271.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="445,-527.5 445,-552.5 478,-552.5 478,-527.5 445,-527.5"/>
<text xml:space="preserve" text-anchor="start" x="445" y="-538.5" font-family="Arial" font-size="14.00" fill="#bbfcd3">[...]</text>
</g>
<!-- hapifhir&#45;&gt;postgresdb -->
<g id="edge2" class="edge">
<title>hapifhir&#45;&gt;postgresdb</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M702,-447.27C702,-396.48 702,-333.28 702,-281.2"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="704.63,-281.47 702,-273.97 699.38,-281.47 704.63,-281.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="702,-335 702,-360 735,-360 735,-335 702,-335"/>
<text xml:space="preserve" text-anchor="start" x="702" y="-346" font-family="Arial" font-size="14.00" fill="#bbfcd3">[...]</text>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};