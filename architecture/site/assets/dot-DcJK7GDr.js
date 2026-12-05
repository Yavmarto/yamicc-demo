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
    nurse [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Data Manager</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI extraction proposals<BR/>(Accept/Correct/Reject/Defer), triggers<BR/>FHIR sync and AI runs, closes data<BR/>queries.</FONT></TD></TR></TABLE>>,
        likec4_id=nurse,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Yamicc Clinical Data Platform</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Clinical trial data platform (synthetic local<BR/>demo + D8 hybrid reference architecture)<BR/>with human-in-the-loop AI extraction,<BR/>pseudonymised FHIR ingest, hash-<BR/>chained audit trail, and verified-only</FONT></TD></TR></TABLE>>,
        likec4_id=yamicc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    nurse -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="199" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reviews AI proposals, triggers<BR/>sync/runs, closes queries</FONT></TD></TR></TABLE>>,
        likec4_id=hd5mp5,
        minlen=1,
        style=solid];
    pi [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study enrolment, reviews AI<BR/>proposals, opens and closes data queries,<BR/>approves exports.</FONT></TD></TR></TABLE>>,
        likec4_id=pi,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pi -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="174" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">oversees enrolment,<BR/>reviews proposals,<BR/>manages queries, exports</FONT></TD></TR></TABLE>>,
        likec4_id=lrb4nj,
        minlen=1,
        style=solid];
    monitor [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CRA / Clinical Monitor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Read-only on AI review; performs Source<BR/>Data Verification (SDV), opens/closes data<BR/>queries, inspects audit chain.</FONT></TD></TR></TABLE>>,
        likec4_id=monitor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    monitor -> yamicc [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="189" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">performs SDV, opens/closes<BR/>queries, verifies audit chain</FONT></TD></TR></TABLE>>,
        likec4_id="1y12osa",
        minlen=1,
        style=solid];
    patient [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study Patient</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oncology trial subject whose clinical<BR/>records reside in the hospital EHR and<BR/>who provides granular study consent.</FONT></TD></TR></TABLE>>,
        likec4_id=patient,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    hospitalehr [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Source of patient clinical records,<BR/>pathology/radiology reports, lab results,<BR/>and consent. Platform never writes back<BR/>to EHR.</FONT></TD></TR></TABLE>>,
        likec4_id=hospitalEhr,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    patient -> hospitalehr [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="155" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">receives oncology care<BR/>&amp; grants trial consent</FONT></TD></TR></TABLE>>,
        likec4_id="141izyq",
        minlen=1,
        style=dashed];
    sponsor [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Sponsor / Regulatory Authority</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Receives verified CDISC ODM/SDTM<BR/>datasets and FHIR R4 bundles for trial<BR/>oversight and regulatory submission.</FONT></TD></TR></TABLE>>,
        likec4_id=sponsor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    externaledc [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External EDC /<BR/>Regulatory Consumer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Downstream sponsor EDC or regulatory<BR/>review system consuming verified-only<BR/>exports (never unverified AI proposals).</FONT></TD></TR></TABLE>>,
        likec4_id=externalEdc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    sponsor -> externaledc [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="159" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reviews trial datasets &amp;<BR/>regulatory submissions</FONT></TD></TR></TABLE>>,
        likec4_id="1m7gchl",
        minlen=1,
        style=dashed];
    hospitalehr -> yamicc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="217" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">exposes clinical resources (FHIR<BR/>R4 / HL7v2 / CSV in target)</FONT></TD></TR></TABLE>>,
        likec4_id=zdnrel,
        style=solid];
    ollama [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Self-hosted local open-weight LLM for<BR/>JSON-schema constrained eCRF<BR/>extraction. Zero data leaves the machine.</FONT></TD></TR></TABLE>>,
        likec4_id=ollama,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc -> ollama [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id=cbo0s4,
        minlen=1,
        style=dashed];
    yamicc -> externaledc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="1pn4kjt",
        style=dashed];
    terminologysvc [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Terminology Services</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">SNOMED CT · LOINC · ICD-O-3 · NCIt · ATC ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reference clinical vocabularies<BR/>(Snowstorm / HAPI terminology / OHDSI<BR/>Athena) pinned by edition version.</FONT></TD></TR></TABLE>>,
        likec4_id=terminologySvc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    yamicc -> terminologysvc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="146" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">references pinned<BR/>clinical code systems</FONT></TD></TR></TABLE>>,
        likec4_id="1hfaff",
        minlen=1,
        style=solid];
}
`;case`containers`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=containers,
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
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>YAMICC CLINICAL DATA PLATFORM</B></FONT>>,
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
            height=2.514,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Flutter Web / Desktop App</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Flutter / Dart (:8080) · app/lib</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Single-page clinical workbench for Nurse,<BR/>PI, and Monitor roles. Talks only to<BR/>FastAPI REST + SSE API; no direct DB or<BR/>AI access.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        aiworker [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            group=yamicc,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Extraction Worker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">Python Process (python -m app.ai) ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Untrusted separate worker process (role:<BR/>service). Holds zero DB credentials; polls<BR/>queued runs and posts evidence-<BR/>grounded proposals via REST.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.aiWorker",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        backendapi [fixedsize=true,
            group=yamicc,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI Backend API</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Python 3 / FastAPI / Uvicorn (:8000) ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Owns all domain state and rules: JWT<BR/>auth, RBAC, eCRF values, AI span<BR/>validation, FHIR ingest/pseudonymisation,<BR/>ODM/FHIR export, and hash-chained<BR/>audit.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        hapifhir [fixedsize=true,
            group=yamicc,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR R4 Server</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Local FHIR R4 server seeded with<BR/>synthetic oncology patients (fhir-<BR/>seed/load.py) for live ingest sync and FHIR<BR/>Bundle export push.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.hapiFhir",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        auditanchor [color="#525252",
            fillcolor="#737373",
            fixedsize=true,
            fontcolor="#fafafa",
            group=yamicc,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External Audit Head Anchor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">ops/audit-anchor.log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Off-database head-hash anchor log<BR/>enabling detection of tail truncation on<BR/>audit_event.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.auditAnchor",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        postgres [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=yamicc,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">PostgreSQL 16</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">PostgreSQL 16 (:5433) · yammic + hapi DBs</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">System of record for pseudonymised<BR/>clinical study data, AI proposals, review<BR/>decisions, pseudonym map, and append-<BR/>only audit chain.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgres",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
    }
    nurse [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Data Manager</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI extraction proposals<BR/>(Accept/Correct/Reject/Defer), triggers<BR/>FHIR sync and AI runs, closes data<BR/>queries.</FONT></TD></TR></TABLE>>,
        likec4_id=nurse,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    nurse -> flutterapp [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="199" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reviews AI proposals, triggers<BR/>sync/runs, closes queries</FONT></TD></TR></TABLE>>,
        likec4_id=zag6r2,
        minlen=1,
        style=solid];
    pi [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study enrolment, reviews AI<BR/>proposals, opens and closes data queries,<BR/>approves exports.</FONT></TD></TR></TABLE>>,
        likec4_id=pi,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pi -> flutterapp [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="174" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">oversees enrolment,<BR/>reviews proposals,<BR/>manages queries, exports</FONT></TD></TR></TABLE>>,
        likec4_id="192a5qg",
        minlen=1,
        style=solid];
    monitor [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CRA / Clinical Monitor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Read-only on AI review; performs Source<BR/>Data Verification (SDV), opens/closes data<BR/>queries, inspects audit chain.</FONT></TD></TR></TABLE>>,
        likec4_id=monitor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    monitor -> flutterapp [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="189" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">performs SDV, opens/closes<BR/>queries, verifies audit chain</FONT></TD></TR></TABLE>>,
        likec4_id="1ix4ndp",
        minlen=1,
        style=solid];
    hospitalehr [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Source of patient clinical records,<BR/>pathology/radiology reports, lab results,<BR/>and consent. Platform never writes back<BR/>to EHR.</FONT></TD></TR></TABLE>>,
        likec4_id=hospitalEhr,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    hospitalehr -> hapifhir [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="217" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">exposes clinical resources (FHIR<BR/>R4 / HL7v2 / CSV in target)</FONT></TD></TR></TABLE>>,
        likec4_id=yjgbau,
        minlen=1,
        style=solid];
    flutterapp -> backendapi [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id=o8i2rj,
        style=dashed,
        weight=2];
    aiworker -> backendapi [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="195" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">polls queued runs &amp; posts<BR/>proposals (service JWT, TB4)</FONT></TD></TR></TABLE>>,
        likec4_id="1ui1u7c",
        style=solid,
        weight=2];
    ollama [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Self-hosted local open-weight LLM for<BR/>JSON-schema constrained eCRF<BR/>extraction. Zero data leaves the machine.</FONT></TD></TR></TABLE>>,
        likec4_id=ollama,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    aiworker -> ollama [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="196" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">requests JSON-schema<BR/>constrained extraction (local)</FONT></TD></TR></TABLE>>,
        likec4_id=x1vqh0,
        minlen=1,
        style=dashed];
    terminologysvc [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Terminology Services</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">SNOMED CT · LOINC · ICD-O-3 · NCIt · ATC ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reference clinical vocabularies<BR/>(Snowstorm / HAPI terminology / OHDSI<BR/>Athena) pinned by edition version.</FONT></TD></TR></TABLE>>,
        likec4_id=terminologySvc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    aiworker -> terminologysvc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="146" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">references pinned<BR/>clinical code systems</FONT></TD></TR></TABLE>>,
        likec4_id="8x9tq3",
        minlen=1,
        style=solid];
    backendapi -> hapifhir [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="176" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">pulls FHIR R4 resources<BR/>&amp; pushes verified Bundles</FONT></TD></TR></TABLE>>,
        likec4_id="1dbsws3",
        style=solid,
        weight=2];
    backendapi -> auditanchor [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="141" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">writes periodic audit<BR/>chain head hash</FONT></TD></TR></TABLE>>,
        likec4_id="1ek5ide",
        minlen=1,
        style=solid,
        weight=2];
    externaledc [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External EDC /<BR/>Regulatory Consumer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Downstream sponsor EDC or regulatory<BR/>review system consuming verified-only<BR/>exports (never unverified AI proposals).</FONT></TD></TR></TABLE>>,
        likec4_id=externalEdc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    backendapi -> externaledc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="186" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">exports verified-only CDISC<BR/>ODM &amp; FHIR R4 Bundles</FONT></TD></TR></TABLE>>,
        likec4_id="1rb4kwr",
        minlen=1,
        style=dashed];
    backendapi -> postgres [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="168" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reads/writes via psycopg<BR/>(yammic_app role, TB5)</FONT></TD></TR></TABLE>>,
        likec4_id="16ayr2l",
        style=solid,
        weight=2];
    hapifhir -> postgres [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="165" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">stores FHIR JPA entities<BR/>(hapi DB, role hapi)</FONT></TD></TR></TABLE>>,
        likec4_id="4adt2s",
        style=solid,
        weight=2];
}
`;case`components_backend`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=components_backend,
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
            label=<<FONT POINT-SIZE="11" COLOR="#b6ecf7b3"><B>FLUTTER WEB / DESKTOP APP</B></FONT>>,
            likec4_depth=1,
            likec4_id="yamicc.flutterApp",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        apiclient [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HTTP / SSE API Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/api/api.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Typed REST client (live backend or read-<BR/>only offline snapshot fallback).</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.apiClient",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_aiworker {
        graph [color="#2a2490",
            fillcolor="#2225aa",
            label=<<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>AI EXTRACTION WORKER</B></FONT>>,
            likec4_depth=1,
            likec4_id="yamicc.aiWorker",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        workerservice [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Run Queue Poller<BR/>&amp; Orchestrator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/service.py · __main__.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Polls queued runs, dispatches documents<BR/>to active provider with automatic Ollama -<BR/>&gt; rules fallback.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.aiWorker.workerService",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        apibridge [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Service API Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/client.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Authenticates as service role; calls GET<BR/>/runs, GET /documents, PATCH /runs,<BR/>POST /runs/{id}/extractions.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.aiWorker.apiBridge",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        ollamaprovider [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Ollama LLM Provider</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/providers/ollama.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Structured JSON-schema extraction via<BR/>local qwen2.5:7b-instruct (temp 0, seed<BR/>42); caps confidence on<BR/>hedged/unsupported text.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.aiWorker.ollamaProvider",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        rulesprovider [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Deterministic Rules Provider</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/providers/rules.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Offline regex &amp; terminology extractor<BR/>(&lt;10ms/doc) used as deterministic<BR/>baseline and automatic fallback.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.aiWorker.rulesProvider",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        promptregistry [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Versioned Prompt Registry</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/registry.py ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Loads immutable prompt templates and<BR/>computes SHA-256 version tags recorded<BR/>on every run and proposal.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.aiWorker.promptRegistry",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        spanverifier [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Evidence Span Locator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/span.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Locates exact character offsets [start, end]<BR/>in source document text; converts<BR/>unlocated quotes to abstentions.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.aiWorker.spanVerifier",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        terminologymapper [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Clinical Terminology Mapper</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/terminology.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Maps extracted values to SNOMED CT,<BR/>LOINC, ICD-O-3, and NCIt codes.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.aiWorker.terminologyMapper",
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
            margin=40,
            style=filled
        ];
        fastapiapp [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI Application &amp; CORS</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/main.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Mounts core, AI, ingest, and export<BR/>routers; publishes OpenAPI contract<BR/>(backend/openapi.json).</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.fastapiApp",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        coreroutes [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Core Clinical &amp; Review Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for /auth/login, /me,<BR/>/studies/{id}/dashboard, /participants,<BR/>/documents, /extractions/{id}/decision,<BR/>/ecrf/{field}/sdv, /queries, /audit, /runs (+<BR/>SSE /events).</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.coreRoutes",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        airoutes [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Control Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for /ai/providers, /ai/prompts,<BR/>/ai/runs, /ai/eval, and POST<BR/>/participants/{pid}/extract.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.aiRoutes",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        ingestroutes [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Ingest Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for /integrations, POST<BR/>/integrations/fhir/sync, and<BR/>/integrations/fhir/runs.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.ingestRoutes",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        exportroutes [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Export Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/export/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for GET<BR/>/studies/{id}/export/odm, GET<BR/>/participants/{pid}/export/fhir, POST<BR/>/participants/{pid}/export/fhir/push.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.exportRoutes",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        schemas [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pydantic Schemas &amp; Seed</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/schemas.py · seed.py ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">camelCase API DTOs, synthetic cohort<BR/>seeder, and OpenAPI schema generator.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.schemas",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        fhirsync [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Sync &amp; Normaliser</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/fhir.py · sync.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Pulls Patient, Condition, Observation,<BR/>MedicationAdministration,<BR/>DocumentReference from HAPI FHIR R4;<BR/>stores fhir_fact and source_document;<BR/>queues AI runs.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.fhirSync",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        securityauth [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Auth &amp; RBAC Guard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/security.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">HS256 JWT issuance/verification (8h TTL),<BR/>PBKDF2 password hashing, server-side<BR/>role checks (nurse, pi, monitor, service).</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.securityAuth",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        odmexporter [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CDISC ODM 1.3.2 Exporter</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/export/odm.py · xsd/ODM1-3-2.xsd</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Serializes verified eCRF values only into<BR/>XSD-validated CDISC ODM 1.3.2 XML.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.odmExporter",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        fhirexporter [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR R4 Bundle Exporter</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/export/fhir_export.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Builds FHIR R4 QuestionnaireResponse +<BR/>Observation + Provenance Bundle from<BR/>verified eCRF values only.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.fhirExporter",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        pseudonymiser [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HMAC Pseudonymiser</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/pseudo.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Irreversibly hashes hospital MRN with<BR/>PSEUDONYM_KEY into pseudonym_map;<BR/>strips direct identifiers before storage.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.pseudonymiser",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        auditchain [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Service</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Computes SHA-256(prev_hash +<BR/>canonical_json) under<BR/>pg_advisory_xact_lock; verifies full chain<BR/>and writes external head anchor.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.auditChain",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        dblayer [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Database Access &amp; Migrations</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/db.py · devpg.py · migrations/*.sql</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">psycopg connection pool (least-privilege<BR/>yammic_app role), SQL migration runner,<BR/>and embedded Postgres fallback.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.backendApi.dbLayer",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_postgres {
        graph [color="#2d333d",
            fillcolor="#3e4651",
            label=<<FONT POINT-SIZE="11" COLOR="#cbd5e1b3"><B>POSTGRESQL 16</B></FONT>>,
            likec4_depth=1,
            likec4_id="yamicc.postgres",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        auditstore [color="#525252",
            fillcolor="#737373",
            fixedsize=true,
            fontcolor="#fafafa",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Append-Only Audit Chain Table</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">audit_event + immutability triggers</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">SHA-256 hash-chained ledger;<BR/>PostgreSQL BEFORE<BR/>UPDATE/DELETE/TRUNCATE triggers<BR/>enforce immutability.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgres.auditStore",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        clinicaloperationaldb [color="#525252",
            fillcolor="#737373",
            fixedsize=true,
            fontcolor="#fafafa",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational Study<BR/>&amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Pseudonymised cohort, visits, source<BR/>documents, verified eCRF values, SDV<BR/>flags, and data queries.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgres.clinicalOperationalDb",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        aiextractiondb [color="#525252",
            fillcolor="#737373",
            fixedsize=true,
            fontcolor="#fafafa",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Runs &amp; Review Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">extraction_run, extraction, review_decision</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Queued/completed extraction runs,<BR/>proposed/abstained extractions with<BR/>evidence spans, and human decision<BR/>history.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgres.aiExtractionDb",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        ingeststore [color="#525252",
            fillcolor="#737373",
            fixedsize=true,
            fontcolor="#fafafa",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Ingest &amp;<BR/>Pseudonym Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">fhir_sync_run, pseudonym_map, fhir_fact</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Sync run telemetry, keyed MRN HMAC<BR/>map (unreadable via API), and normalized<BR/>FHIR facts.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.postgres.ingestStore",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
    }
    apiclient -> fastapiapp [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="215" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">REST &amp; SSE over localhost:8000</FONT></TD></TR></TABLE>>,
        likec4_id="14q0sbr",
        minlen=1,
        style=solid];
    workerservice -> apibridge [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="190" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">polls runs &amp; posts proposals</FONT></TD></TR></TABLE>>,
        likec4_id="1x3o87a",
        style=dashed,
        weight=3];
    workerservice -> ollamaprovider [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="181" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">invokes live LLM extraction</FONT></TD></TR></TABLE>>,
        likec4_id="12cjrdu",
        style=dashed,
        weight=3];
    workerservice -> rulesprovider [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="162" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">falls back /<BR/>deterministic extraction</FONT></TD></TR></TABLE>>,
        likec4_id=cshail,
        style=dashed];
    apibridge -> coreroutes [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="211" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /runs, GET /documents,<BR/>PATCH /runs, POST /extractions</FONT></TD></TR></TABLE>>,
        likec4_id="4sbzdq",
        style=solid];
    ollamaprovider -> promptregistry [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="143" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">loads pinned prompt<BR/>&amp; SHA-256 tag</FONT></TD></TR></TABLE>>,
        likec4_id="9q06uw",
        minlen=1,
        style=dashed,
        weight=3];
    ollama [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Self-hosted local open-weight LLM for<BR/>JSON-schema constrained eCRF<BR/>extraction. Zero data leaves the machine.</FONT></TD></TR></TABLE>>,
        likec4_id=ollama,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    ollamaprovider -> ollama [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="151" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">POST /api/chat<BR/>(qwen2.5:7b-instruct)</FONT></TD></TR></TABLE>>,
        likec4_id="1jfajnt",
        minlen=1,
        style=dashed];
    ollamaprovider -> spanverifier [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="232" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">verifies quote offsets in source text</FONT></TD></TR></TABLE>>,
        likec4_id=muadv9,
        style=dashed,
        weight=3];
    ollamaprovider -> terminologymapper [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="210" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">assigns proposed clinical codes</FONT></TD></TR></TABLE>>,
        likec4_id="12wbqi1",
        style=dashed,
        weight=3];
    rulesprovider -> spanverifier [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="232" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">verifies quote offsets in source text</FONT></TD></TR></TABLE>>,
        likec4_id="1efv6y",
        style=dashed];
    rulesprovider -> terminologymapper [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="210" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">assigns proposed clinical codes</FONT></TD></TR></TABLE>>,
        likec4_id=vcem8m,
        style=dashed];
    fastapiapp -> coreroutes [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="60" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">mounts</FONT></TD></TR></TABLE>>,
        likec4_id=ca32oy,
        style=dashed,
        weight=3];
    fastapiapp -> airoutes [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="60" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">mounts</FONT></TD></TR></TABLE>>,
        likec4_id="96wegh",
        style=dashed,
        weight=3];
    fastapiapp -> ingestroutes [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="60" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">mounts</FONT></TD></TR></TABLE>>,
        likec4_id=blcpvf,
        style=dashed,
        weight=3];
    fastapiapp -> exportroutes [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="60" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">mounts</FONT></TD></TR></TABLE>>,
        likec4_id="193o1od",
        style=dashed,
        weight=3];
    coreroutes -> schemas [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="201" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">validates camelCase payloads</FONT></TD></TR></TABLE>>,
        likec4_id="1os0fyx",
        minlen=1,
        style=dashed,
        weight=3];
    coreroutes -> securityauth [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="150" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">enforces JWT &amp; RBAC</FONT></TD></TR></TABLE>>,
        likec4_id=hpje5h,
        style=dashed,
        weight=3];
    coreroutes -> auditchain [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="213" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">appends human/AI audit events</FONT></TD></TR></TABLE>>,
        likec4_id="1sr8kwr",
        style=dashed,
        weight=3];
    coreroutes -> dblayer [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="139" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reads/writes clinical<BR/>&amp; review tables</FONT></TD></TR></TABLE>>,
        likec4_id=ml387y,
        style=dashed,
        weight=3];
    airoutes -> securityauth [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="150" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">enforces JWT &amp; RBAC</FONT></TD></TR></TABLE>>,
        likec4_id="61gg7q",
        style=dashed];
    airoutes -> dblayer [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="199" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">queues &amp; lists extraction runs</FONT></TD></TR></TABLE>>,
        likec4_id="1gnnl59",
        style=dashed,
        weight=3];
    ingestroutes -> fhirsync [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="128" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">triggers FHIR sync</FONT></TD></TR></TABLE>>,
        likec4_id="1szj9tc",
        style=dashed,
        weight=2];
    ingestroutes -> securityauth [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="150" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">enforces JWT &amp; RBAC</FONT></TD></TR></TABLE>>,
        likec4_id="1w4e13w",
        style=dashed];
    exportroutes -> securityauth [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="150" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">enforces JWT &amp; RBAC</FONT></TD></TR></TABLE>>,
        likec4_id="1quelwa",
        style=dashed];
    exportroutes -> odmexporter [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="139" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">generates ODM XML</FONT></TD></TR></TABLE>>,
        likec4_id=sexq1d,
        style=dashed,
        weight=3];
    exportroutes -> fhirexporter [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="159" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">generates FHIR Bundle</FONT></TD></TR></TABLE>>,
        likec4_id="1gjjdky",
        style=dashed,
        weight=2];
    exportroutes -> auditchain [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="127" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">logs export events</FONT></TD></TR></TABLE>>,
        likec4_id="1ep9ehw",
        style=dashed,
        weight=3];
    fhirsync -> pseudonymiser [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="198" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">pseudonymises hospital MRN</FONT></TD></TR></TABLE>>,
        likec4_id="1svq1zr",
        minlen=1,
        style=dashed,
        weight=2];
    fhirsync -> auditchain [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="170" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">logs sync &amp; ingest events</FONT></TD></TR></TABLE>>,
        likec4_id=pn2e54,
        style=dashed,
        weight=3];
    hapifhir [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR R4 Server</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Local FHIR R4 server seeded with<BR/>synthetic oncology patients (fhir-<BR/>seed/load.py) for live ingest sync and FHIR<BR/>Bundle export push.</FONT></TD></TR></TABLE>>,
        likec4_id="yamicc.hapiFhir",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    fhirsync -> hapifhir [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="225" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET Patient, Condition,<BR/>Observation, DocumentReference</FONT></TD></TR></TABLE>>,
        likec4_id="190rhpr",
        style=solid];
    fhirsync -> dblayer [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="189" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">stores fhir_fact,<BR/>source_document, sync_run</FONT></TD></TR></TABLE>>,
        likec4_id="1jpv2yl",
        style=dashed,
        weight=3];
    externaledc [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External EDC /<BR/>Regulatory Consumer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Downstream sponsor EDC or regulatory<BR/>review system consuming verified-only<BR/>exports (never unverified AI proposals).</FONT></TD></TR></TABLE>>,
        likec4_id=externalEdc,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    odmexporter -> externaledc [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="219" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">CDISC ODM 1.3.2 XML download</FONT></TD></TR></TABLE>>,
        likec4_id="1ydd28",
        minlen=1,
        style=dashed];
    odmexporter -> dblayer [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="207" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">queries verified ecrf_value only</FONT></TD></TR></TABLE>>,
        likec4_id=u460ii,
        style=dashed,
        weight=3];
    fhirexporter -> hapifhir [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="153" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">POST verified FHIR R4<BR/>Transaction Bundle</FONT></TD></TR></TABLE>>,
        likec4_id="6ahst7",
        style=solid];
    fhirexporter -> dblayer [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="225" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">queries verified ecrf_value &amp; audit</FONT></TD></TR></TABLE>>,
        likec4_id="8vos21",
        style=dashed,
        weight=3];
    auditchain -> dblayer [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="206" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">appends &amp; verifies audit_event</FONT></TD></TR></TABLE>>,
        likec4_id=nq10dr,
        style=dashed,
        weight=3];
    auditanchor [color="#525252",
        fillcolor="#737373",
        fixedsize=true,
        fontcolor="#fafafa",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External Audit Head Anchor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">ops/audit-anchor.log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Off-database head-hash anchor log<BR/>enabling detection of tail truncation on<BR/>audit_event.</FONT></TD></TR></TABLE>>,
        likec4_id="yamicc.auditAnchor",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    auditchain -> auditanchor [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="180" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">appends headHash anchor</FONT></TD></TR></TABLE>>,
        likec4_id="1sszpfw",
        minlen=1,
        style=solid,
        weight=2];
    auditchain -> auditstore [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="149" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">advisory-locked<BR/>INSERT &amp; chain verify</FONT></TD></TR></TABLE>>,
        likec4_id="1bsyt9b",
        style=solid];
    hapifhir -> auditstore [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        lhead=cluster_postgres,
        likec4_id="4adt2s",
        style=solid,
        weight=2,
        xlabel=<<TABLE FIXEDSIZE="TRUE" WIDTH="165" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">stores FHIR JPA entities<BR/>(hapi DB, role hapi)</FONT></TD></TR></TABLE>>];
    dblayer -> clinicaloperationaldb [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="77" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">SQL CRUD</FONT></TD></TR></TABLE>>,
        likec4_id="1olecrd",
        minlen=1,
        style=solid];
    dblayer -> aiextractiondb [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="77" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">SQL CRUD</FONT></TD></TR></TABLE>>,
        likec4_id="1y8t3ur",
        minlen=1,
        style=solid];
    dblayer -> ingeststore [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="77" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">SQL CRUD</FONT></TD></TR></TABLE>>,
        likec4_id="1xod1o5",
        minlen=1,
        style=solid];
}
`;case`components_app`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=components_app,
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
            label=<<FONT POINT-SIZE="11" COLOR="#b6ecf7b3"><B>FLUTTER WEB / DESKTOP APP</B></FONT>>,
            likec4_depth=1,
            likec4_id="yamicc.flutterApp",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        appentry [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">App Entry &amp; Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/main.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Bootstraps session, theme tokens, and<BR/>named routes.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.appEntry",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        appshell [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Navigation Shell</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/shell/shell.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Role-aware navigation rail with pending AI<BR/>review badge and synthetic-data<BR/>disclaimer banner.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.appShell",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        loginscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Login Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/login/login_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Authenticates nurse, pi, or monitor against<BR/>POST /auth/login.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.loginScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        dashboardscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study Dashboard Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/dashboard/dashboard_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Study KPIs: enrolment vs target, eCRF<BR/>completeness, AI acceptance rate, needs<BR/>attention, open queries, SDV, audit count.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.dashboardScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        participantscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Participant &amp; eCRF Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/participant/participant_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Participant list, visits, source documents,<BR/>verified eCRF values, SDV sign-off<BR/>(monitor), and data queries.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.participantScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        reviewscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.514,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Review Workbench (UI-005)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/review/review_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Three-column human-in-the-loop review:<BR/>source document with highlighted<BR/>evidence spans, AI proposals, target eCRF<BR/>field (Accept/Correct/Reject/Defer).</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.reviewScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        auditscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Audit Trail Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/audit/audit_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Paginated tamper-evident audit log viewer<BR/>and one-click SHA-256 chain verification.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.auditScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        integrationsscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Integrations &amp;<BR/>FHIR Sync Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/integrations/integrations_screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Triggers full/incremental HAPI FHIR sync<BR/>runs and displays sync history and counts.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.integrationsScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        aiqualityscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Quality &amp; Eval Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/ai_quality/ai_quality_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Displays AI providers, prompt registry<BR/>versions, run history, and gold-set<BR/>evaluation metrics.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.aiQualityScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        exportscreen [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Export Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/export/export_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Downloads verified-only CDISC ODM 1.3.2<BR/>XML and FHIR R4 Bundles, or pushes<BR/>FHIR Bundle to HAPI.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.exportScreen",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        uikit [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Shared UI Kit &amp; Theme</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/theme/tokens.dart · app/lib/ui/*</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Design tokens, async state helpers, file<BR/>download, formatting, and shared<BR/>widgets.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.uiKit",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        reviewstore [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Review State Store</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">app/lib/features/review/review_store.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Manages extraction proposals, SSE run<BR/>progress, and optimistic review updates.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.reviewStore",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        apiclient [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HTTP / SSE API Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/api/api.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Typed REST client (live backend or read-<BR/>only offline snapshot fallback).</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.apiClient",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        sessionstore [color="#4f46e5",
            fillcolor="#6366f1",
            fixedsize=true,
            fontcolor="#eef2ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Session &amp; Auth Store</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">app/lib/data/session.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Holds Bearer JWT, active user role, and<BR/>pending review count.</FONT></TD></TR></TABLE>>,
            likec4_id="yamicc.flutterApp.sessionStore",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
    }
    nurse [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Data Manager</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI extraction proposals<BR/>(Accept/Correct/Reject/Defer), triggers<BR/>FHIR sync and AI runs, closes data<BR/>queries.</FONT></TD></TR></TABLE>>,
        likec4_id=nurse,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    nurse -> appentry [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        lhead=cluster_flutterapp,
        likec4_id=zag6r2,
        minlen=1,
        style=solid,
        xlabel=<<TABLE FIXEDSIZE="TRUE" WIDTH="199" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reviews AI proposals, triggers<BR/>sync/runs, closes queries</FONT></TD></TR></TABLE>>];
    pi [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study enrolment, reviews AI<BR/>proposals, opens and closes data queries,<BR/>approves exports.</FONT></TD></TR></TABLE>>,
        likec4_id=pi,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pi -> appentry [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        lhead=cluster_flutterapp,
        likec4_id="192a5qg",
        minlen=1,
        style=solid,
        xlabel=<<TABLE FIXEDSIZE="TRUE" WIDTH="174" HEIGHT="59" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">oversees enrolment,<BR/>reviews proposals,<BR/>manages queries, exports</FONT></TD></TR></TABLE>>];
    monitor [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CRA / Clinical Monitor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Read-only on AI review; performs Source<BR/>Data Verification (SDV), opens/closes data<BR/>queries, inspects audit chain.</FONT></TD></TR></TABLE>>,
        likec4_id=monitor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    monitor -> appentry [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        lhead=cluster_flutterapp,
        likec4_id="1ix4ndp",
        minlen=1,
        style=solid,
        xlabel=<<TABLE FIXEDSIZE="TRUE" WIDTH="189" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">performs SDV, opens/closes<BR/>queries, verifies audit chain</FONT></TD></TR></TABLE>>];
    appentry -> appshell [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="222" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">mounts authenticated workspace</FONT></TD></TR></TABLE>>,
        likec4_id=qrfr28,
        style=dashed];
    appentry -> loginscreen [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="197" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">routes unauthenticated users</FONT></TD></TR></TABLE>>,
        likec4_id="12urfqo",
        style=dashed];
    appshell -> dashboardscreen [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="90" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">navigates (/)</FONT></TD></TR></TABLE>>,
        likec4_id=s5c6t9,
        style=dashed];
    appshell -> participantscreen [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="165" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">navigates (/participants)</FONT></TD></TR></TABLE>>,
        likec4_id=u3o84m,
        style=dashed];
    appshell -> reviewscreen [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="132" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">navigates (/review)</FONT></TD></TR></TABLE>>,
        likec4_id="7quqtf",
        style=dashed];
    appshell -> auditscreen [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="122" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">navigates (/audit)</FONT></TD></TR></TABLE>>,
        likec4_id=jv8n04,
        style=dashed];
    appshell -> integrationsscreen [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="165" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">navigates (/integrations)</FONT></TD></TR></TABLE>>,
        likec4_id=uaua5w,
        style=dashed];
    appshell -> aiqualityscreen [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="150" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">navigates (/ai-quality)</FONT></TD></TR></TABLE>>,
        likec4_id="1oloz4s",
        style=dashed];
    appshell -> exportscreen [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">navigates (/export)</FONT></TD></TR></TABLE>>,
        likec4_id="7hujvh",
        style=dashed];
    appshell -> uikit [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="153" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">uses tokens &amp; widgets</FONT></TD></TR></TABLE>>,
        likec4_id=chfkov,
        minlen=1,
        style=dashed];
    loginscreen -> apiclient [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="120" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">POST /auth/login</FONT></TD></TR></TABLE>>,
        likec4_id="1sz9akk",
        style=dashed,
        weight=2];
    loginscreen -> sessionstore [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="123" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">stores JWT &amp; role</FONT></TD></TR></TABLE>>,
        likec4_id=jossh0,
        style=dashed];
    dashboardscreen -> apiclient [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="191" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /studies/{id}/dashboard</FONT></TD></TR></TABLE>>,
        likec4_id="14wjojn",
        style=dashed,
        weight=2];
    participantscreen -> apiclient [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="159" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET/POST participants,<BR/>eCRF, SDV, queries</FONT></TD></TR></TABLE>>,
        likec4_id="8c2j2w",
        style=dashed,
        weight=2];
    reviewscreen -> reviewstore [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="185" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reads/mutates review state</FONT></TD></TR></TABLE>>,
        likec4_id=zhlbx5,
        style=dashed];
    auditscreen -> apiclient [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /audit, /audit/verify</FONT></TD></TR></TABLE>>,
        likec4_id="1otzr62",
        style=dashed,
        weight=2];
    integrationsscreen -> apiclient [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="199" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET/POST /integrations/fhir/*</FONT></TD></TR></TABLE>>,
        likec4_id=vdvhu2,
        style=dashed,
        weight=2];
    aiqualityscreen -> apiclient [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="133" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET /ai/providers,<BR/>prompts, runs, eval</FONT></TD></TR></TABLE>>,
        likec4_id=jbkxk2,
        style=dashed,
        weight=2];
    exportscreen -> apiclient [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">GET/POST /export/odm,<BR/>/export/fhir</FONT></TD></TR></TABLE>>,
        likec4_id=bbhpb7,
        style=dashed,
        weight=2];
    reviewstore -> apiclient [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="124" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">fetches proposals<BR/>&amp; posts decisions</FONT></TD></TR></TABLE>>,
        likec4_id="8jndv2",
        style=dashed,
        weight=2];
    apiclient -> sessionstore [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="124" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">reads Bearer JWT</FONT></TD></TR></TABLE>>,
        likec4_id="1oosboq",
        style=dashed,
        weight=2];
    backendapi [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI Backend API</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Python 3 / FastAPI / Uvicorn (:8000) ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Owns all domain state and rules: JWT<BR/>auth, RBAC, eCRF values, AI span<BR/>validation, FHIR ingest/pseudonymisation,<BR/>ODM/FHIR export, and hash-chained<BR/>audit.</FONT></TD></TR></TABLE>>,
        likec4_id="yamicc.backendApi",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    apiclient -> backendapi [arrowhead=normal,
        color="#3b82f6",
        fontcolor="#eff5fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="215" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">REST &amp; SSE over localhost:8000</FONT></TD></TR></TABLE>>,
        likec4_id="1slix00",
        minlen=1,
        style=solid];
}
`;case`deploy_demo`:return`digraph {
  likec4_viewId = "deploy_demo";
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
    likec4_id = "demoLocal.hostProcesses.workerProc.aiWorker";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Extraction Worker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">Python Process (python -m app.ai) ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Untrusted separate worker process (role:<BR/>service). Holds zero DB credentials; polls<BR/>queued runs and posts evidence-<BR/>grounded proposals via REST.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#6366f1";
    fontcolor = "#eef2ff";
    color = "#4f46e5";
  ];
  "flutterapp" [
    likec4_id = "demoLocal.userBrowser.flutterApp";
    likec4_level = 1;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Flutter Web / Desktop App</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Flutter / Dart (:8080) · app/lib</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Single-page clinical workbench for Nurse,<BR/>PI, and Monitor roles. Talks only to<BR/>FastAPI REST + SSE API; no direct DB or<BR/>AI access.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.514;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "ollama" [
    likec4_id = "demoLocal.hostProcesses.ollamaProc.ollama";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Self-hosted local open-weight LLM for<BR/>JSON-schema constrained eCRF<BR/>extraction. Zero data leaves the machine.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "backendapi" [
    likec4_id = "demoLocal.hostProcesses.apiProc.backendApi";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI Backend API</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Python 3 / FastAPI / Uvicorn (:8000) ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Owns all domain state and rules: JWT<BR/>auth, RBAC, eCRF values, AI span<BR/>validation, FHIR ingest/pseudonymisation,<BR/>ODM/FHIR export, and hash-chained<BR/>audit.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
  ];
  "auditanchor" [
    likec4_id = "demoLocal.hostProcesses.anchorFile.auditAnchor";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External Audit Head Anchor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">ops/audit-anchor.log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Off-database head-hash anchor log<BR/>enabling detection of tail truncation on<BR/>audit_event.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "hapifhir" [
    likec4_id = "demoLocal.dockerNet.hapiContainer.hapiFhir";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR R4 Server</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Local FHIR R4 server seeded with<BR/>synthetic oncology patients (fhir-<BR/>seed/load.py) for live ingest sync and FHIR<BR/>Bundle export push.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
  ];
  "postgres" [
    likec4_id = "demoLocal.dockerNet.pgContainer.postgres";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">PostgreSQL 16</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">PostgreSQL 16 (:5433) · yammic + hapi DBs</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">System of record for pseudonymised<BR/>clinical study data, AI proposals, review<BR/>decisions, pseudonym map, and append-<BR/>only audit chain.</FONT></TD></TR></TABLE>>;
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
  subgraph "cluster_hostprocesses" {
    likec4_id = "demoLocal.hostProcesses";
    likec4_level = 0;
    likec4_depth = 2;
    fillcolor = "#1a468d";
    color = "#1c3979";
    style = "filled";
    margin = 50;
    label = <<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>HOST RUNTIME PROCESSES (MAKEFILE)</B></FONT>>;
    subgraph "cluster_workerproc" {
      likec4_id = "demoLocal.hostProcesses.workerProc";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#2225aa";
      color = "#2a2490";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>UNTRUSTED AI WORKER · TB4 (ROLE: SERVICE, NO DB</B></FONT>>;
      "aiworker";
    }
    subgraph "cluster_ollamaproc" {
      likec4_id = "demoLocal.hostProcesses.ollamaProc";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#2225aa";
      color = "#2a2490";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>LOCAL OLLAMA :11434 (QWEN2.5:7B-INSTRUCT)</B></FONT>>;
      "ollama";
    }
    subgraph "cluster_apiproc" {
      likec4_id = "demoLocal.hostProcesses.apiProc";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#2225aa";
      color = "#2a2490";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>UVICORN :8000 · TB1 / TB4 / TB5</B></FONT>>;
      "backendapi";
    }
    subgraph "cluster_anchorfile" {
      likec4_id = "demoLocal.hostProcesses.anchorFile";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#2225aa";
      color = "#2a2490";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>HOST FILESYSTEM (OPS/AUDIT-ANCHOR.LOG)</B></FONT>>;
      "auditanchor";
    }
  }
  subgraph "cluster_userbrowser" {
    likec4_id = "demoLocal.userBrowser";
    likec4_level = 0;
    likec4_depth = 1;
    fillcolor = "#194b9e";
    color = "#1b3d88";
    style = "filled";
    margin = 32;
    label = <<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>BROWSER / DESKTOP CLIENT · TB1 (JWT HS256)</B></FONT>>;
    "flutterapp";
  }
  subgraph "cluster_dockernet" {
    likec4_id = "demoLocal.dockerNet";
    likec4_level = 0;
    likec4_depth = 2;
    fillcolor = "#0f4460";
    color = "#0d374e";
    style = "filled";
    margin = 50;
    label = <<FONT POINT-SIZE="11" COLOR="#b6ecf7b3"><B>DOCKER COMPOSE NETWORK (YAMMIC-DEMO)</B></FONT>>;
    subgraph "cluster_hapicontainer" {
      likec4_id = "demoLocal.dockerNet.hapiContainer";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#2225aa";
      color = "#2a2490";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>YAMMIC-HAPI · HAPI FHIR R4 (:8090)</B></FONT>>;
      "hapifhir";
    }
    subgraph "cluster_pgcontainer" {
      likec4_id = "demoLocal.dockerNet.pgContainer";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#2225aa";
      color = "#2a2490";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>YAMMIC-POSTGRES · POSTGRES:16 (:5433) · TB5</B></FONT>>;
      "postgres";
    }
  }
  "backendapi" -> "auditanchor" [
    likec4_id = "1eyqwm5";
    style = "solid";
    weight = 3;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#b45309";
    fontcolor = "#FFE0C2";
    arrowhead = "normal";
  ];
  "aiworker" -> "backendapi" [
    likec4_id = "s6nz68";
    style = "solid";
    weight = 3;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    arrowhead = "normal";
  ];
  "aiworker" -> "ollama" [
    likec4_id = "1ck5kus";
    style = "dashed";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#6366f1";
    fontcolor = "#cbd0fd";
    arrowhead = "normal";
  ];
  "hapifhir" -> "postgres" [
    likec4_id = "1jhy7et";
    style = "solid";
    weight = 3;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="165" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">stores FHIR JPA entities<BR/>(hapi DB, role hapi)</FONT></TD></TR></TABLE>>;
    color = "#64748b";
    fontcolor = "#cbd5e1";
    arrowhead = "normal";
  ];
  "flutterapp" -> "backendapi" [
    likec4_id = "10542c1";
    style = "dashed";
    weight = 2;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "backendapi" -> "postgres" [
    likec4_id = "9cd8a3";
    style = "solid";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "backendapi" -> "hapifhir" [
    likec4_id = "1uobmaa";
    style = "solid";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#15803d";
    fontcolor = "#bbfcd3";
    arrowhead = "normal";
  ];
}`;case`deploy_hybrid_target`:return`digraph {
  likec4_viewId = "deploy_hybrid_target";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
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
    likec4_id = "hospitalZone.nodeStack.nodeAi.aiWorker";
    likec4_level = 3;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Extraction Worker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">Python Process (python -m app.ai) ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Untrusted separate worker process (role:<BR/>service). Holds zero DB credentials; polls<BR/>queued runs and posts evidence-<BR/>grounded proposals via REST.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#6366f1";
    fontcolor = "#eef2ff";
    color = "#4f46e5";
  ];
  "hospitalehr" [
    likec4_id = "hospitalZone.hospitalEhrHost.hospitalEhr";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Source of patient clinical records,<BR/>pathology/radiology reports, lab results,<BR/>and consent. Platform never writes back<BR/>to EHR.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "flutterapp" [
    likec4_id = "euCentralZone.centralPortalHost.flutterApp";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Flutter Web / Desktop App</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">Flutter / Dart (:8080) · app/lib</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Single-page clinical workbench for Nurse,<BR/>PI, and Monitor roles. Talks only to<BR/>FastAPI REST + SSE API; no direct DB or<BR/>AI access.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.514;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "ollama" [
    likec4_id = "hospitalZone.nodeStack.nodeLlm.ollama";
    likec4_level = 3;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Self-hosted local open-weight LLM for<BR/>JSON-schema constrained eCRF<BR/>extraction. Zero data leaves the machine.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "hapifhir" [
    likec4_id = "hospitalZone.nodeStack.nodeFhir.hapiFhir";
    likec4_level = 3;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR R4 Server</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Local FHIR R4 server seeded with<BR/>synthetic oncology patients (fhir-<BR/>seed/load.py) for live ingest sync and FHIR<BR/>Bundle export push.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
  ];
  "backendapi" [
    likec4_id = "euCentralZone.centralCore.centralApi.backendApi";
    likec4_level = 3;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FastAPI Backend API</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Python 3 / FastAPI / Uvicorn (:8000) ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Owns all domain state and rules: JWT<BR/>auth, RBAC, eCRF values, AI span<BR/>validation, FHIR ingest/pseudonymisation,<BR/>ODM/FHIR export, and hash-chained<BR/>audit.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
  ];
  "postgres" [
    likec4_id = "euCentralZone.centralCore.centralDb.postgres";
    likec4_level = 3;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">PostgreSQL 16</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">PostgreSQL 16 (:5433) · yammic + hapi DBs</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">System of record for pseudonymised<BR/>clinical study data, AI proposals, review<BR/>decisions, pseudonym map, and append-<BR/>only audit chain.</FONT></TD></TR></TABLE>>;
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
  "auditanchor" [
    likec4_id = "euCentralZone.centralCore.centralAnchor.auditAnchor";
    likec4_level = 3;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External Audit Head Anchor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">ops/audit-anchor.log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Off-database head-hash anchor log<BR/>enabling detection of tail truncation on<BR/>audit_event.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "externaledc" [
    likec4_id = "externalZone.sponsorHost.externalEdc";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External EDC /<BR/>Regulatory Consumer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Downstream sponsor EDC or regulatory<BR/>review system consuming verified-only<BR/>exports (never unverified AI proposals).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "terminologysvc" [
    likec4_id = "externalZone.vocabHost.terminologySvc";
    likec4_level = 2;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Terminology Services</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">SNOMED CT · LOINC · ICD-O-3 · NCIt · ATC ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reference clinical vocabularies<BR/>(Snowstorm / HAPI terminology / OHDSI<BR/>Athena) pinned by edition version.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  subgraph "cluster_hospitalzone" {
    likec4_id = "hospitalZone";
    likec4_level = 0;
    likec4_depth = 3;
    fillcolor = "#353b43";
    color = "#262b32";
    style = "filled";
    margin = 50;
    label = <<FONT POINT-SIZE="11" COLOR="#cbd5e1b3"><B>ZONE Z1 — HOSPITAL DATA NODE (ON-PREM ·</B></FONT>>;
    subgraph "cluster_nodestack" {
      likec4_id = "hospitalZone.nodeStack";
      likec4_level = 1;
      likec4_depth = 2;
      fillcolor = "#0f4460";
      color = "#0d374e";
      style = "filled";
      margin = 50;
      label = <<FONT POINT-SIZE="11" COLOR="#b6ecf7b3"><B>HOSPITAL NODE BUNDLE (DOCKER COMPOSE / HELM)</B></FONT>>;
      subgraph "cluster_nodeai" {
        likec4_id = "hospitalZone.nodeStack.nodeAi";
        likec4_level = 2;
        likec4_depth = 1;
        fillcolor = "#2225aa";
        color = "#2a2490";
        style = "filled";
        margin = 32;
        label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>LOCAL TEXT-LEVEL AI EXTRACTOR · TB4</B></FONT>>;
        "aiworker";
      }
      subgraph "cluster_nodellm" {
        likec4_id = "hospitalZone.nodeStack.nodeLlm";
        likec4_level = 2;
        likec4_depth = 1;
        fillcolor = "#2225aa";
        color = "#2a2490";
        style = "filled";
        margin = 32;
        label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>HOSPITAL-LOCAL OPEN-WEIGHT LLM</B></FONT>>;
        "ollama";
      }
      subgraph "cluster_nodefhir" {
        likec4_id = "hospitalZone.nodeStack.nodeFhir";
        likec4_level = 2;
        likec4_depth = 1;
        fillcolor = "#2225aa";
        color = "#2a2490";
        style = "filled";
        margin = 32;
        label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>LOCAL IDENTIFIABLE FHIR STORE + CONNECTORS (T1)</B></FONT>>;
        "hapifhir";
      }
    }
    subgraph "cluster_hospitalehrhost" {
      likec4_id = "hospitalZone.hospitalEhrHost";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#194b9e";
      color = "#1b3d88";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>HOSPITAL CLINICAL NETWORK · TB3 (READ-ONLY)</B></FONT>>;
      "hospitalehr";
    }
  }
  subgraph "cluster_eucentralzone" {
    likec4_id = "euCentralZone";
    likec4_level = 0;
    likec4_depth = 3;
    fillcolor = "#353b43";
    color = "#262b32";
    style = "filled";
    margin = 50;
    label = <<FONT POINT-SIZE="11" COLOR="#cbd5e1b3"><B>ZONES Z2 &amp; Z3 — CENTRAL COORDINATION LAYER (EU</B></FONT>>;
    subgraph "cluster_centralportalhost" {
      likec4_id = "euCentralZone.centralPortalHost";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#194b9e";
      color = "#1b3d88";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>WEB PORTAL TIER · TB1 (OIDC + MFA)</B></FONT>>;
      "flutterapp";
    }
    subgraph "cluster_centralcore" {
      likec4_id = "euCentralZone.centralCore";
      likec4_level = 1;
      likec4_depth = 2;
      fillcolor = "#0f4460";
      color = "#0d374e";
      style = "filled";
      margin = 50;
      label = <<FONT POINT-SIZE="11" COLOR="#b6ecf7b3"><B>CENTRAL APPLICATION &amp; POLICY TIER · TB2</B></FONT>>;
      subgraph "cluster_centralapi" {
        likec4_id = "euCentralZone.centralCore.centralApi";
        likec4_level = 2;
        likec4_depth = 1;
        fillcolor = "#2225aa";
        color = "#2a2490";
        style = "filled";
        margin = 32;
        label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>APPLICATION API + RBAC / PURPOSE POLICY ENGINE</B></FONT>>;
        "backendapi";
      }
      subgraph "cluster_centraldb" {
        likec4_id = "euCentralZone.centralCore.centralDb";
        likec4_level = 2;
        likec4_depth = 1;
        fillcolor = "#2225aa";
        color = "#2a2490";
        style = "filled";
        margin = 32;
        label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>OPERATIONAL, PSEUDONYMISED &amp; AUDIT POSTGRESQL ·</B></FONT>>;
        "postgres";
      }
      subgraph "cluster_centralanchor" {
        likec4_id = "euCentralZone.centralCore.centralAnchor";
        likec4_level = 2;
        likec4_depth = 1;
        fillcolor = "#2225aa";
        color = "#2a2490";
        style = "filled";
        margin = 32;
        label = <<FONT POINT-SIZE="11" COLOR="#c7d2feb3"><B>OFF-SYSTEM AUDIT HEAD ANCHOR</B></FONT>>;
        "auditanchor";
      }
    }
  }
  subgraph "cluster_externalzone" {
    likec4_id = "externalZone";
    likec4_level = 0;
    likec4_depth = 2;
    fillcolor = "#3a404a";
    color = "#292f37";
    style = "filled";
    margin = 50;
    label = <<FONT POINT-SIZE="11" COLOR="#cbd5e1b3"><B>EXTERNAL CONSUMERS · TB6 (SERVICE BOUNDARY ONLY)</B></FONT>>;
    subgraph "cluster_vocabhost" {
      likec4_id = "externalZone.vocabHost";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#194b9e";
      color = "#1b3d88";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>PINNED CLINICAL TERMINOLOGY SERVICE</B></FONT>>;
      "terminologysvc";
    }
    subgraph "cluster_sponsorhost" {
      likec4_id = "externalZone.sponsorHost";
      likec4_level = 1;
      likec4_depth = 1;
      fillcolor = "#194b9e";
      color = "#1b3d88";
      style = "filled";
      margin = 32;
      label = <<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>SPONSOR EDC / REGULATORY PORTAL</B></FONT>>;
      "externaledc";
    }
  }
  "aiworker" -> "ollama" [
    likec4_id = "66p8o5";
    style = "dashed";
    weight = 5;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#6366f1";
    fontcolor = "#cbd0fd";
    arrowhead = "normal";
  ];
  "hospitalehr" -> "hapifhir" [
    likec4_id = "fevip8";
    style = "solid";
    weight = 4;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="217" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">exposes clinical resources (FHIR<BR/>R4 / HL7v2 / CSV in target)</FONT></TD></TR></TABLE>>;
    color = "#15803d";
    fontcolor = "#bbfcd3";
    arrowhead = "normal";
  ];
  "aiworker" -> "backendapi" [
    likec4_id = "19opo64";
    style = "solid";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    arrowhead = "normal";
  ];
  "hapifhir" -> "postgres" [
    likec4_id = "v5qvb7";
    style = "solid";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="165" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">stores FHIR JPA entities<BR/>(hapi DB, role hapi)</FONT></TD></TR></TABLE>>;
    color = "#64748b";
    fontcolor = "#cbd5e1";
    arrowhead = "normal";
  ];
  "backendapi" -> "postgres" [
    likec4_id = "1jzozqd";
    style = "solid";
    weight = 5;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "backendapi" -> "auditanchor" [
    likec4_id = "13mlfpx";
    style = "solid";
    weight = 5;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#b45309";
    fontcolor = "#FFE0C2";
    arrowhead = "normal";
  ];
  "flutterapp" -> "backendapi" [
    likec4_id = "1k5b8j7";
    style = "dashed";
    weight = 4;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "backendapi" -> "hapifhir" [
    likec4_id = "1itsr3u";
    style = "solid";
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#15803d";
    fontcolor = "#bbfcd3";
    arrowhead = "normal";
  ];
  "backendapi" -> "externaledc" [
    likec4_id = "1dosmz4";
    style = "dashed";
    weight = 2;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>;
    color = "#15803d";
    fontcolor = "#bbfcd3";
    arrowhead = "normal";
  ];
  "aiworker" -> "terminologysvc" [
    likec4_id = "1rszu3r";
    style = "solid";
    weight = 2;
    label = <<TABLE FIXEDSIZE="TRUE" WIDTH="146" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">references pinned<BR/>clinical code systems</FONT></TD></TR></TABLE>>;
    color = "#15803d";
    fontcolor = "#bbfcd3";
    arrowhead = "normal";
  ];
}`;case`journey_ingest`:return`digraph {
  likec4_viewId = "journey_ingest";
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
  "nurse" [
    likec4_id = "nurse";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Data Manager</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI extraction proposals<BR/>(Accept/Correct/Reject/Defer), triggers<BR/>FHIR sync and AI runs, closes data<BR/>queries.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Integrations &amp;<BR/>FHIR Sync Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/integrations/integrations_screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Triggers full/incremental HAPI FHIR sync<BR/>runs and displays sync history and counts.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HTTP / SSE API Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/api/api.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Typed REST client (live backend or read-<BR/>only offline snapshot fallback).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "ingestroutes" [
    likec4_id = "yamicc.backendApi.ingestRoutes";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Ingest Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for /integrations, POST<BR/>/integrations/fhir/sync, and<BR/>/integrations/fhir/runs.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "securityauth" [
    likec4_id = "yamicc.backendApi.securityAuth";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Auth &amp; RBAC Guard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/security.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">HS256 JWT issuance/verification (8h TTL),<BR/>PBKDF2 password hashing, server-side<BR/>role checks (nurse, pi, monitor, service).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "fhirsync" [
    likec4_id = "yamicc.backendApi.fhirSync";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Sync &amp; Normaliser</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/fhir.py · sync.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Pulls Patient, Condition, Observation,<BR/>MedicationAdministration,<BR/>DocumentReference from HAPI FHIR R4;<BR/>stores fhir_fact and source_document;<BR/>queues AI runs.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR R4 Server</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Local FHIR R4 server seeded with<BR/>synthetic oncology patients (fhir-<BR/>seed/load.py) for live ingest sync and FHIR<BR/>Bundle export push.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
  ];
  "pseudonymiser" [
    likec4_id = "yamicc.backendApi.pseudonymiser";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HMAC Pseudonymiser</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/pseudo.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Irreversibly hashes hospital MRN with<BR/>PSEUDONYM_KEY into pseudonym_map;<BR/>strips direct identifiers before storage.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "ingeststore" [
    likec4_id = "yamicc.postgres.ingestStore";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Ingest &amp;<BR/>Pseudonym Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">fhir_sync_run, pseudonym_map, fhir_fact</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Sync run telemetry, keyed MRN HMAC<BR/>map (unreadable via API), and normalized<BR/>FHIR facts.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "clinicaloperationaldb" [
    likec4_id = "yamicc.postgres.clinicalOperationalDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational Study<BR/>&amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Pseudonymised cohort, visits, source<BR/>documents, verified eCRF values, SDV<BR/>flags, and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "auditchain" [
    likec4_id = "yamicc.backendApi.auditChain";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Service</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Computes SHA-256(prev_hash +<BR/>canonical_json) under<BR/>pg_advisory_xact_lock; verifies full chain<BR/>and writes external head anchor.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "aiextractiondb" [
    likec4_id = "yamicc.postgres.aiExtractionDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Runs &amp; Review Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">extraction_run, extraction, review_decision</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Queued/completed extraction runs,<BR/>proposed/abstained extractions with<BR/>evidence spans, and human decision<BR/>history.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "nurse" -> "integrationsscreen" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Clicks Sync now</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "integrationsscreen" -> "apiclient" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. Triggers FHIR sync</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "apiclient" -> "ingestroutes" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. POST /integrations/fhir/sync (Bearer<BR/>JWT)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "ingestroutes" -> "securityauth" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Verifies JWT &amp; role (nurse/pi)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "ingestroutes" -> "fhirsync" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Starts sync run</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "hapifhir" [
    likec4_id = "step-06";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. GET Patient, Condition, Observation,<BR/>DocumentReference</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "pseudonymiser" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Hashes MRN with PSEUDONYM_KEY (strips<BR/>PII)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "ingeststore" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Writes pseudonym_map, fhir_fact,<BR/>fhir_sync_run</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "clinicaloperationaldb" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">9. Upserts pseudonymised participant &amp;<BR/>source_document</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "auditchain" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">10. Appends fhir.sync audit event</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "aiextractiondb" [
    likec4_id = "step-11";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>10</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">11. Queues extraction_run for new<BR/>documents</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`journey_screening_enrolment`:return`digraph {
  likec4_viewId = "journey_screening_enrolment";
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
  "patient" [
    likec4_id = "patient";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study Patient</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oncology trial subject whose clinical<BR/>records reside in the hospital EHR and<BR/>who provides granular study consent.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "hospitalehr" [
    likec4_id = "hospitalEhr";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Source of patient clinical records,<BR/>pathology/radiology reports, lab results,<BR/>and consent. Platform never writes back<BR/>to EHR.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "fhirsync" [
    likec4_id = "yamicc.backendApi.fhirSync";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Sync &amp; Normaliser</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/fhir.py · sync.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Pulls Patient, Condition, Observation,<BR/>MedicationAdministration,<BR/>DocumentReference from HAPI FHIR R4;<BR/>stores fhir_fact and source_document;<BR/>queues AI runs.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR R4 Server</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Local FHIR R4 server seeded with<BR/>synthetic oncology patients (fhir-<BR/>seed/load.py) for live ingest sync and FHIR<BR/>Bundle export push.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
  ];
  "pseudonymiser" [
    likec4_id = "yamicc.backendApi.pseudonymiser";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HMAC Pseudonymiser</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/pseudo.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Irreversibly hashes hospital MRN with<BR/>PSEUDONYM_KEY into pseudonym_map;<BR/>strips direct identifiers before storage.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "clinicaloperationaldb" [
    likec4_id = "yamicc.postgres.clinicalOperationalDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational Study<BR/>&amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Pseudonymised cohort, visits, source<BR/>documents, verified eCRF values, SDV<BR/>flags, and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "pi" [
    likec4_id = "pi";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study enrolment, reviews AI<BR/>proposals, opens and closes data queries,<BR/>approves exports.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study Dashboard Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/dashboard/dashboard_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Study KPIs: enrolment vs target, eCRF<BR/>completeness, AI acceptance rate, needs<BR/>attention, open queries, SDV, audit count.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "coreroutes" [
    likec4_id = "yamicc.backendApi.coreRoutes";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Core Clinical &amp; Review Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for /auth/login, /me,<BR/>/studies/{id}/dashboard, /participants,<BR/>/documents, /extractions/{id}/decision,<BR/>/ecrf/{field}/sdv, /queries, /audit, /runs (+<BR/>SSE /events).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "participantscreen" [
    likec4_id = "yamicc.flutterApp.participantScreen";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Participant &amp; eCRF Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/participant/participant_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Participant list, visits, source documents,<BR/>verified eCRF values, SDV sign-off<BR/>(monitor), and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "patient" -> "hospitalehr" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Diagnosed &amp; screened for oncology<BR/>trial</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "hospitalehr" -> "hapifhir" [
    likec4_id = "step-02";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. Publishes ResearchSubject / Patient /<BR/>Condition</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "hapifhir" [
    likec4_id = "step-03";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Syncs newly arrived patient bundle</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "pseudonymiser" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Assigns study pseudonym (e.g.<BR/>GBM-NL-005)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "clinicaloperationaldb" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Creates participant, site link,<BR/>visits &amp; eCRF template</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "pi" -> "dashboardscreen" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. Reviews enrolment vs target KPIs</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "dashboardscreen" -> "coreroutes" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. GET /studies/{id}/dashboard</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "clinicaloperationaldb" -> "coreroutes" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Aggregates enrolled count &amp;<BR/>completeness</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "pi" -> "participantscreen" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">9. Opens participant profile &amp; visit<BR/>schedule</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "coreroutes" -> "participantscreen" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">10. GET /participants/{pid} &amp; /ecrf</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`journey_consent`:return`digraph {
  likec4_viewId = "journey_consent";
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
  "patient" [
    likec4_id = "patient";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study Patient</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oncology trial subject whose clinical<BR/>records reside in the hospital EHR and<BR/>who provides granular study consent.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "hospitalehr" [
    likec4_id = "hospitalEhr";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hospital EHR &amp;<BR/>Clinical Systems</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Source of patient clinical records,<BR/>pathology/radiology reports, lab results,<BR/>and consent. Platform never writes back<BR/>to EHR.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "fhirsync" [
    likec4_id = "yamicc.backendApi.fhirSync";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Sync &amp; Normaliser</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ingest/fhir.py · sync.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Pulls Patient, Condition, Observation,<BR/>MedicationAdministration,<BR/>DocumentReference from HAPI FHIR R4;<BR/>stores fhir_fact and source_document;<BR/>queues AI runs.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR R4 Server</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Local FHIR R4 server seeded with<BR/>synthetic oncology patients (fhir-<BR/>seed/load.py) for live ingest sync and FHIR<BR/>Bundle export push.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
  ];
  "ingeststore" [
    likec4_id = "yamicc.postgres.ingestStore";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR Ingest &amp;<BR/>Pseudonym Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">fhir_sync_run, pseudonym_map, fhir_fact</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Sync run telemetry, keyed MRN HMAC<BR/>map (unreadable via API), and normalized<BR/>FHIR facts.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "nurse" [
    likec4_id = "nurse";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Data Manager</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI extraction proposals<BR/>(Accept/Correct/Reject/Defer), triggers<BR/>FHIR sync and AI runs, closes data<BR/>queries.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Participant &amp; eCRF Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/participant/participant_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Participant list, visits, source documents,<BR/>verified eCRF values, SDV sign-off<BR/>(monitor), and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "coreroutes" [
    likec4_id = "yamicc.backendApi.coreRoutes";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Core Clinical &amp; Review Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for /auth/login, /me,<BR/>/studies/{id}/dashboard, /participants,<BR/>/documents, /extractions/{id}/decision,<BR/>/ecrf/{field}/sdv, /queries, /audit, /runs (+<BR/>SSE /events).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "securityauth" [
    likec4_id = "yamicc.backendApi.securityAuth";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Auth &amp; RBAC Guard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/security.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">HS256 JWT issuance/verification (8h TTL),<BR/>PBKDF2 password hashing, server-side<BR/>role checks (nurse, pi, monitor, service).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditchain" [
    likec4_id = "yamicc.backendApi.auditChain";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Service</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Computes SHA-256(prev_hash +<BR/>canonical_json) under<BR/>pg_advisory_xact_lock; verifies full chain<BR/>and writes external head anchor.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditstore" [
    likec4_id = "yamicc.postgres.auditStore";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Append-Only Audit Chain Table</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">audit_event + immutability triggers</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">SHA-256 hash-chained ledger;<BR/>PostgreSQL BEFORE<BR/>UPDATE/DELETE/TRUNCATE triggers<BR/>enforce immutability.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "patient" -> "hospitalehr" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Grants granular, revocable trial<BR/>consent</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "hospitalehr" -> "hapifhir" [
    likec4_id = "step-02";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. Records FHIR Consent resource</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "hapifhir" [
    likec4_id = "step-03";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Evaluates consent scope before<BR/>ingest/sharing</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirsync" -> "ingeststore" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Stores only consented pseudonymised<BR/>facts</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "nurse" -> "participantscreen" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Requests participant clinical records</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "participantscreen" -> "coreroutes" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. GET /participants/{pid}/documents<BR/>(Bearer JWT)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "coreroutes" -> "securityauth" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Enforces server-side RBAC &amp;<BR/>purpose/site policy (TB1)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "coreroutes" -> "auditchain" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Records access/consent audit event</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditchain" -> "auditstore" [
    likec4_id = "step-09";
    style = "solid";
    color = "#b45309";
    fontcolor = "#FFE0C2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">9. Appends immutable audit_event</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`journey_ai_verify`:return`digraph {
  likec4_viewId = "journey_ai_verify";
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
  "workerservice" [
    likec4_id = "yamicc.aiWorker.workerService";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Run Queue Poller<BR/>&amp; Orchestrator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/service.py · __main__.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Polls queued runs, dispatches documents<BR/>to active provider with automatic Ollama -<BR/>&gt; rules fallback.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "apibridge" [
    likec4_id = "yamicc.aiWorker.apiBridge";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Service API Client</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/client.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Authenticates as service role; calls GET<BR/>/runs, GET /documents, PATCH /runs,<BR/>POST /runs/{id}/extractions.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "coreroutes" [
    likec4_id = "yamicc.backendApi.coreRoutes";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Core Clinical &amp; Review Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for /auth/login, /me,<BR/>/studies/{id}/dashboard, /participants,<BR/>/documents, /extractions/{id}/decision,<BR/>/ecrf/{field}/sdv, /queries, /audit, /runs (+<BR/>SSE /events).</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Ollama LLM Provider</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/providers/ollama.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Structured JSON-schema extraction via<BR/>local qwen2.5:7b-instruct (temp 0, seed<BR/>42); caps confidence on<BR/>hedged/unsupported text.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "ollama" [
    likec4_id = "ollama";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Local Ollama LLM Runtime</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b-instruct</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Self-hosted local open-weight LLM for<BR/>JSON-schema constrained eCRF<BR/>extraction. Zero data leaves the machine.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "spanverifier" [
    likec4_id = "yamicc.aiWorker.spanVerifier";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Evidence Span Locator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/ai/span.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Locates exact character offsets [start, end]<BR/>in source document text; converts<BR/>unlocated quotes to abstentions.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "aiextractiondb" [
    likec4_id = "yamicc.postgres.aiExtractionDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Runs &amp; Review Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">extraction_run, extraction, review_decision</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Queued/completed extraction runs,<BR/>proposed/abstained extractions with<BR/>evidence spans, and human decision<BR/>history.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "reviewstore" [
    likec4_id = "yamicc.flutterApp.reviewStore";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Review State Store</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">app/lib/features/review/review_store.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Manages extraction proposals, SSE run<BR/>progress, and optimistic review updates.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#6366f1";
    fontcolor = "#eef2ff";
    color = "#4f46e5";
    penwidth = 2;
    shape = "cylinder";
  ];
  "nurse" [
    likec4_id = "nurse";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Research Nurse / Data Manager</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Reviews AI extraction proposals<BR/>(Accept/Correct/Reject/Defer), triggers<BR/>FHIR sync and AI runs, closes data<BR/>queries.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "reviewscreen" [
    likec4_id = "yamicc.flutterApp.reviewScreen";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Review Workbench (UI-005)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/review/review_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Three-column human-in-the-loop review:<BR/>source document with highlighted<BR/>evidence spans, AI proposals, target eCRF<BR/>field (Accept/Correct/Reject/Defer).</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.514;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "clinicaloperationaldb" [
    likec4_id = "yamicc.postgres.clinicalOperationalDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational Study<BR/>&amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Pseudonymised cohort, visits, source<BR/>documents, verified eCRF values, SDV<BR/>flags, and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "auditchain" [
    likec4_id = "yamicc.backendApi.auditChain";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Service</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Computes SHA-256(prev_hash +<BR/>canonical_json) under<BR/>pg_advisory_xact_lock; verifies full chain<BR/>and writes external head anchor.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "monitor" [
    likec4_id = "monitor";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CRA / Clinical Monitor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Read-only on AI review; performs Source<BR/>Data Verification (SDV), opens/closes data<BR/>queries, inspects audit chain.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Participant &amp; eCRF Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/participant/participant_screen.d</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Participant list, visits, source documents,<BR/>verified eCRF values, SDV sign-off<BR/>(monitor), and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "workerservice" -> "coreroutes" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Polls GET /runs?status=queued<BR/>(service JWT, TB4)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "workerservice" -> "coreroutes" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. Fetches source text &amp; eCRF schema</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "ollamaprovider" -> "ollama" [
    likec4_id = "step-03";
    color = "#6366f1";
    fontcolor = "#cbd0fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Extracts structured fields<BR/>(qwen2.5:7b-instruct, temp 0)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "ollamaprovider" -> "spanverifier" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Locates exact [start, end] evidence<BR/>quote</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "apibridge" -> "coreroutes" [
    likec4_id = "step-05";
    style = "solid";
    color = "#3b82f6";
    fontcolor = "#eff5fd";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. POST /runs/{id}/extractions<BR/>(proposals + abstentions)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "coreroutes" -> "aiextractiondb" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. Validates span == stored text (422 if<BR/>mismatch), saves proposals</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "coreroutes" -> "reviewstore" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Streams progress via SSE<BR/>/runs/{id}/events</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "nurse" -> "reviewscreen" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Inspects highlighted span &amp; chooses<BR/>Accept/Correct/Reject/Defer</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "coreroutes" -> "reviewscreen" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">9. POST /extractions/{eid}/decision</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "coreroutes" -> "clinicaloperationaldb" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">10. Writes verified ecrf_value (human<BR/>gate; rejects Accept on abstain)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "coreroutes" -> "auditchain" [
    likec4_id = "step-11";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>10</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">11. Appends extraction.decision +<BR/>ecrf.value_set in one TX</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "monitor" -> "participantscreen" [
    likec4_id = "step-12";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>11</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">12. Performs Source Data Verification<BR/>(SDV)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "coreroutes" -> "participantscreen" [
    likec4_id = "step-13";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>12</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">13. POST<BR/>/participants/{pid}/ecrf/{field}/sdv<BR/>(monitor-only)</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`journey_export`:return`digraph {
  likec4_viewId = "journey_export";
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
  "pi" [
    likec4_id = "pi";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Principal Investigator (PI)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Oversees study enrolment, reviews AI<BR/>proposals, opens and closes data queries,<BR/>approves exports.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Export Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/export/export_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Downloads verified-only CDISC ODM 1.3.2<BR/>XML and FHIR R4 Bundles, or pushes<BR/>FHIR Bundle to HAPI.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "exportroutes" [
    likec4_id = "yamicc.backendApi.exportRoutes";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Export Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/export/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for GET<BR/>/studies/{id}/export/odm, GET<BR/>/participants/{pid}/export/fhir, POST<BR/>/participants/{pid}/export/fhir/push.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "securityauth" [
    likec4_id = "yamicc.backendApi.securityAuth";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Auth &amp; RBAC Guard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/security.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">HS256 JWT issuance/verification (8h TTL),<BR/>PBKDF2 password hashing, server-side<BR/>role checks (nurse, pi, monitor, service).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "odmexporter" [
    likec4_id = "yamicc.backendApi.odmExporter";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CDISC ODM 1.3.2 Exporter</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/export/odm.py · xsd/ODM1-3-2.xsd</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Serializes verified eCRF values only into<BR/>XSD-validated CDISC ODM 1.3.2 XML.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "fhirexporter" [
    likec4_id = "yamicc.backendApi.fhirExporter";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR R4 Bundle Exporter</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/export/fhir_export.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Builds FHIR R4 QuestionnaireResponse +<BR/>Observation + Provenance Bundle from<BR/>verified eCRF values only.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "clinicaloperationaldb" [
    likec4_id = "yamicc.postgres.clinicalOperationalDb";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Operational Study<BR/>&amp; eCRF Tables</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Pseudonymised cohort, visits, source<BR/>documents, verified eCRF values, SDV<BR/>flags, and data queries.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "hapifhir" [
    likec4_id = "yamicc.hapiFhir";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HAPI FHIR R4 Server</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Local FHIR R4 server seeded with<BR/>synthetic oncology patients (fhir-<BR/>seed/load.py) for live ingest sync and FHIR<BR/>Bundle export push.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
  ];
  "auditchain" [
    likec4_id = "yamicc.backendApi.auditChain";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Service</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Computes SHA-256(prev_hash +<BR/>canonical_json) under<BR/>pg_advisory_xact_lock; verifies full chain<BR/>and writes external head anchor.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "externaledc" [
    likec4_id = "externalEdc";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External EDC /<BR/>Regulatory Consumer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Downstream sponsor EDC or regulatory<BR/>review system consuming verified-only<BR/>exports (never unverified AI proposals).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "pi" -> "exportscreen" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Requests CDISC ODM XML or FHIR R4<BR/>Bundle</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportscreen" -> "exportroutes" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. GET /studies/{id}/export/odm or<BR/>/participants/{pid}/export/fhir</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportroutes" -> "securityauth" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Verifies JWT &amp; permissions</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportroutes" -> "odmexporter" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4a. Serializes verified eCRF values to<BR/>ODM 1.3.2 XML</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportroutes" -> "fhirexporter" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4b. Builds FHIR R4 QuestionnaireResponse<BR/>+ Observation + Provenance</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "odmexporter" -> "clinicaloperationaldb" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. Queries verified ecrf_value only<BR/>(excludes AI proposals)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "fhirexporter" -> "hapifhir" [
    likec4_id = "step-07";
    style = "solid";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. Optional POST /export/fhir/push to<BR/>FHIR server</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "exportroutes" -> "auditchain" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Appends export audit event</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "odmexporter" -> "externaledc" [
    likec4_id = "step-09";
    color = "#15803d";
    fontcolor = "#bbfcd3";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Delivers verified dataset to Sponsor<BR/>EDC</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`journey_audit`:return`digraph {
  likec4_viewId = "journey_audit";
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
  "coreroutes" [
    likec4_id = "yamicc.backendApi.coreRoutes";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Core Clinical &amp; Review Router</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/routes.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Endpoints for /auth/login, /me,<BR/>/studies/{id}/dashboard, /participants,<BR/>/documents, /extractions/{id}/decision,<BR/>/ecrf/{field}/sdv, /queries, /audit, /runs (+<BR/>SSE /events).</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditchain" [
    likec4_id = "yamicc.backendApi.auditChain";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hash-Chained Audit Service</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">backend/app/audit.py</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Computes SHA-256(prev_hash +<BR/>canonical_json) under<BR/>pg_advisory_xact_lock; verifies full chain<BR/>and writes external head anchor.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "auditstore" [
    likec4_id = "yamicc.postgres.auditStore";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Append-Only Audit Chain Table</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">audit_event + immutability triggers</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">SHA-256 hash-chained ledger;<BR/>PostgreSQL BEFORE<BR/>UPDATE/DELETE/TRUNCATE triggers<BR/>enforce immutability.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "auditanchor" [
    likec4_id = "yamicc.auditAnchor";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">External Audit Head Anchor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">ops/audit-anchor.log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Off-database head-hash anchor log<BR/>enabling detection of tail truncation on<BR/>audit_event.</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#737373";
    fontcolor = "#fafafa";
    color = "#525252";
    penwidth = 2;
    shape = "cylinder";
  ];
  "monitor" [
    likec4_id = "monitor";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CRA / Clinical Monitor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Read-only on AI review; performs Source<BR/>Data Verification (SDV), opens/closes data<BR/>queries, inspects audit chain.</FONT></TD></TR></TABLE>>;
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Audit Trail Screen</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#B6ECF7">app/lib/features/audit/audit_screen.dart</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">Paginated tamper-evident audit log viewer<BR/>and one-click SHA-256 chain verification.</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "coreroutes" -> "auditchain" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1. Emits domain event (actor, role,<BR/>before, after, model, prompt)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditchain" -> "auditstore" [
    likec4_id = "step-02";
    style = "solid";
    color = "#b45309";
    fontcolor = "#FFE0C2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2. Acquires pg_advisory_xact_lock &amp;<BR/>computes SHA-256(prev_hash + json)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditchain" -> "auditanchor" [
    likec4_id = "step-03";
    style = "solid";
    color = "#b45309";
    fontcolor = "#FFE0C2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3. Records latest headHash off-DB<BR/>(tail-truncation defence)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "monitor" -> "auditscreen" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">4. Opens Audit Trail &amp; clicks Verify<BR/>chain</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "coreroutes" -> "auditscreen" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">5. GET /audit &amp; GET /audit/verify</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "coreroutes" -> "auditchain" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">6. Walks full chain from genesis (64<BR/>zeros) to headHash</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditchain" -> "auditstore" [
    likec4_id = "step-07";
    style = "solid";
    color = "#b45309";
    fontcolor = "#FFE0C2";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">7. Recomputes every SHA-256 link</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "auditchain" -> "auditscreen" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">8. Returns {ok, count, brokenSeq,<BR/>headHash}</FONT></TD></TR></TABLE>>;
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
    patient [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Patient (Identifiable)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Zone Z1 only · FHIR: Patient (local)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Identifiable hospital patient with MRN and<BR/>demographics. Never leaves Hospital Data<BR/>Node (Zone Z1); pseudonymised via HMAC<BR/>before study ingestion.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.patient",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pseudonymisedparticipant [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pseudonymised Participant</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: participant, pseudonym_map · FHIR:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Study-scoped pseudonymised subject<BR/>(e.g. GBM-NL-001) linked to hospital MRN<BR/>only via keyed HMAC in pseudonym_map.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.pseudonymisedParticipant",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    patient -> pseudonymisedparticipant [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="203" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">pseudonymised to (HMAC, T2)</FONT></TD></TR></TABLE>>,
        likec4_id="1hg1ppb",
        minlen=1,
        style=dashed];
    dataquery [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Data Query</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">Table: data_query</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Open/closed data discrepancy ticket<BR/>raised by PI or Monitor against a<BR/>participant eCRF field at a site.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.dataQuery",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    site [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Site</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: site · FHIR: Organization / Location</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Participating hospital or oncology centre<BR/>(e.g. Erasmus MC, UMC Utrecht, NKI-AVL)<BR/>with local PI and site enrolment target.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.site",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    dataquery -> site [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="84" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">assigned to</FONT></TD></TR></TABLE>>,
        likec4_id="3bhrv",
        style=dashed];
    observation [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Observation (Verified<BR/>eCRF Value)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: ecrf_value, fhir_fact · FHIR: Observation /</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Human-verified clinical data point (e.g.<BR/>MGMT promoter methylation, IDH1 status,<BR/>KPS) with code, verifier, and optional SDV<BR/>sign-off.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.observation",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    dataquery -> observation [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="229" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">challenges / tracks discrepancy on</FONT></TD></TR></TABLE>>,
        likec4_id="1i32p82",
        style=dashed];
    extractionrun [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Extraction Run</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">Table: extraction_run</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Tracked execution of an AI provider<BR/>(ollama or rules), pinned model ID, and<BR/>SHA-256 prompt version over participant<BR/>documents.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.extractionRun",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    aiproposal [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Proposal (Extraction)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">Table: extraction · FHIR: Provenance (proposal)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Untrusted candidate field value or<BR/>abstention with confidence score,<BR/>proposed terminology code, and<BR/>provenance. Never exported without<BR/>human verification.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.aiProposal",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    extractionrun -> aiproposal [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="71" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">produces</FONT></TD></TR></TABLE>>,
        likec4_id=rz80rm,
        style=dashed];
    sourcedocument [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Source Document</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: source_document · FHIR:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Immutable clinical document (pathology<BR/>report, MRI report, clinical note) anchored<BR/>by SHA-256 content hash.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.sourceDocument",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    extractionrun -> sourcedocument [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="76" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">processes</FONT></TD></TR></TABLE>>,
        likec4_id=i5nxlg,
        style=dashed];
    sdvsignoff [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">SDV Sign-Off</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">Table: ecrf_value.sdv_by/sdv_at · FHIR:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Monitor-only Source Data Verification<BR/>attestation confirming a verified eCRF<BR/>value against source documentation.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.sdvSignOff",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    sdvsignoff -> observation [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="149" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">verifies against<BR/>source (monitor-only)</FONT></TD></TR></TABLE>>,
        likec4_id="1lbric5",
        minlen=1,
        style=dashed];
    auditevent [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Audit Event</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">Table: audit_event · FHIR: AuditEvent (export)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Append-only, SHA-256 hash-chained<BR/>ledger record capturing actor, role, action,<BR/>before/after state, source (human|ai),<BR/>model, and prompt version.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.auditEvent",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    consent [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Consent</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">D9 FR-027 / FR-063 · FHIR: Consent + Policy</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Granular, revocable patient consent<BR/>governing permissible data sharing,<BR/>research purpose, and institution-scoped<BR/>access.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.consent",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    auditevent -> consent [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="220" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records consent &amp; access checks</FONT></TD></TR></TABLE>>,
        likec4_id=j12udh,
        style=dashed];
    humanverification [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Human Verification<BR/>(Review Decision)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">Table: review_decision · FHIR: Provenance</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Mandatory human gate (Accept, Correct,<BR/>Reject, Defer) by Nurse or PI that<BR/>promotes an AI Proposal into a verified<BR/>Observation.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.humanVerification",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    auditevent -> humanverification [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records human decision</FONT></TD></TR></TABLE>>,
        likec4_id="1mc7odp",
        style=dashed];
    auditevent -> aiproposal [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="136" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records AI proposal<BR/>&amp; model/prompt</FONT></TD></TR></TABLE>>,
        likec4_id=mg9l7z,
        style=dashed];
    auditevent -> observation [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="224" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records eCRF value change &amp; SDV</FONT></TD></TR></TABLE>>,
        likec4_id="13lyqtl",
        style=dashed];
    visit [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Visit</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: visit · FHIR: Encounter · OMOP:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Scheduled or clinical trial visit (baseline,<BR/>surgery, follow-up, progression)<BR/>contextualising observations and forms.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.visit",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pseudonymisedparticipant -> visit [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="60" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">attends</FONT></TD></TR></TABLE>>,
        likec4_id=s4mb3x,
        style=dashed];
    enrolment [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Enrolment</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: participant.enrolled_date/status · FHIR:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Lifecycle binding of a pseudonymised<BR/>participant to a Study and Site (screened,<BR/>enrolled, active, withdrawn, completed).</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.enrolment",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pseudonymisedparticipant -> enrolment [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="108" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">participates via</FONT></TD></TR></TABLE>>,
        likec4_id="1e2fd7o",
        style=dashed];
    pseudonymisedparticipant -> sourcedocument [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="133" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">has clinical records</FONT></TD></TR></TABLE>>,
        likec4_id="1bm59em",
        style=dashed];
    consent -> enrolment [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="224" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">authorises participation &amp; sharing</FONT></TD></TR></TABLE>>,
        likec4_id="1unh9t8",
        style=dashed];
    consent -> observation [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="208" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">filters permitted secondary use</FONT></TD></TR></TABLE>>,
        likec4_id=p0onza,
        style=dashed];
    humanverification -> aiproposal [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="212" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Accept / Correct / Reject / Defer</FONT></TD></TR></TABLE>>,
        likec4_id="3sq07c",
        style=dashed];
    humanverification -> observation [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="176" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">promotes verified value to</FONT></TD></TR></TABLE>>,
        likec4_id=o6xuq6,
        style=dashed];
    visit -> observation [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="104" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">contextualises</FONT></TD></TR></TABLE>>,
        likec4_id="1dz7t95",
        style=dashed];
    study [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: study · FHIR: ResearchStudy · CDISC:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Clinical research protocol with phase,<BR/>status, target enrolment, milestones, and<BR/>ODM-shaped form library.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.study",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    enrolment -> study [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="66" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">enrols in</FONT></TD></TR></TABLE>>,
        likec4_id="8o3n1p",
        style=dashed];
    enrolment -> site [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="86" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">managed at</FONT></TD></TR></TABLE>>,
        likec4_id="155qqnd",
        style=dashed];
    evidencespan [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Evidence Span</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">Table: extraction.span_start/end/evidence ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Exact character-offset quote [start, end]<BR/>verified by API against<BR/>source_document.text (HTTP 422 on<BR/>mismatch).</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.evidenceSpan",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    aiproposal -> evidencespan [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="91" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">grounded by</FONT></TD></TR></TABLE>>,
        likec4_id=ztlo5t,
        style=dashed];
    ecrffield [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">eCRF Field Definition</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: ecrf_field · CDISC: ODM ItemDef · FHIR:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Versioned case-report-form data element<BR/>with label, section, value type, unit,<BR/>required flag, terminology binding, and<BR/>CDISC metadata.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.ecrfField",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    aiproposal -> ecrffield [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="56" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">targets</FONT></TD></TR></TABLE>>,
        likec4_id="1l3b9a",
        style=dashed];
    study -> site [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="95" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">conducted at</FONT></TD></TR></TABLE>>,
        likec4_id="104f2jy",
        style=dashed];
    study -> ecrffield [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="144" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">defines form schema</FONT></TD></TR></TABLE>>,
        likec4_id=iwsn3p,
        style=dashed];
    evidencespan -> sourcedocument [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="141" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">exact offset quote in</FONT></TD></TR></TABLE>>,
        likec4_id="12fg42v",
        style=solid];
    ecrffield -> observation [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="77" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">structures</FONT></TD></TR></TABLE>>,
        likec4_id=mix93s,
        style=dashed];
    observation -> sourcedocument [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="88" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">traceable to</FONT></TD></TR></TABLE>>,
        likec4_id=u5ie8q,
        style=solid];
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
    pseudonymisedparticipant [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pseudonymised Participant</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: participant, pseudonym_map · FHIR:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Study-scoped pseudonymised subject<BR/>(e.g. GBM-NL-001) linked to hospital MRN<BR/>only via keyed HMAC in pseudonym_map.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.pseudonymisedParticipant",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    sourcedocument [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Source Document</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: source_document · FHIR:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Immutable clinical document (pathology<BR/>report, MRI report, clinical note) anchored<BR/>by SHA-256 content hash.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.sourceDocument",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pseudonymisedparticipant -> sourcedocument [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="133" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">has clinical records</FONT></TD></TR></TABLE>>,
        likec4_id="1bm59em",
        style=dashed];
    fhircanonical [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.917,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">FHIR R4 Canonical<BR/>Model (DR-01)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">HL7 FHIR R4 (4.0.1) + mCODE + Nictiz zib</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Canonical operational clinical store (D9<BR/>DR-01): ResearchStudy, ResearchSubject,<BR/>Observation, Condition,<BR/>MedicationAdministration,<BR/>DocumentReference, Provenance,</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.fhirCanonical",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    pseudonymisedparticipant -> fhircanonical [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="178" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Patient + ResearchSubject</FONT></TD></TR></TABLE>>,
        likec4_id="8bmo7n",
        style=dashed];
    study [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Study</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: study · FHIR: ResearchStudy · CDISC:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Clinical research protocol with phase,<BR/>status, target enrolment, milestones, and<BR/>ODM-shaped form library.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.study",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    ecrffield [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">eCRF Field Definition</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: ecrf_field · CDISC: ODM ItemDef · FHIR:</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Versioned case-report-form data element<BR/>with label, section, value type, unit,<BR/>required flag, terminology binding, and<BR/>CDISC metadata.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.ecrfField",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    study -> ecrffield [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="144" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">defines form schema</FONT></TD></TR></TABLE>>,
        likec4_id=iwsn3p,
        style=dashed];
    study -> fhircanonical [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="107" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ResearchStudy</FONT></TD></TR></TABLE>>,
        likec4_id=wgd4l6,
        style=dashed];
    auditevent [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Audit Event</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">Table: audit_event · FHIR: AuditEvent (export)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Append-only, SHA-256 hash-chained<BR/>ledger record capturing actor, role, action,<BR/>before/after state, source (human|ai),<BR/>model, and prompt version.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.auditEvent",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    consent [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Consent</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">D9 FR-027 / FR-063 · FHIR: Consent + Policy</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Granular, revocable patient consent<BR/>governing permissible data sharing,<BR/>research purpose, and institution-scoped<BR/>access.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.consent",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    auditevent -> consent [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="220" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records consent &amp; access checks</FONT></TD></TR></TABLE>>,
        likec4_id=j12udh,
        style=dashed];
    humanverification [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Human Verification<BR/>(Review Decision)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">Table: review_decision · FHIR: Provenance</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Mandatory human gate (Accept, Correct,<BR/>Reject, Defer) by Nurse or PI that<BR/>promotes an AI Proposal into a verified<BR/>Observation.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.humanVerification",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    auditevent -> humanverification [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records human decision</FONT></TD></TR></TABLE>>,
        likec4_id="1mc7odp",
        style=dashed];
    aiproposal [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AI Proposal (Extraction)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">Table: extraction · FHIR: Provenance (proposal)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Untrusted candidate field value or<BR/>abstention with confidence score,<BR/>proposed terminology code, and<BR/>provenance. Never exported without<BR/>human verification.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.aiProposal",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    auditevent -> aiproposal [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="136" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records AI proposal<BR/>&amp; model/prompt</FONT></TD></TR></TABLE>>,
        likec4_id=mg9l7z,
        style=dashed];
    observation [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Observation (Verified<BR/>eCRF Value)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Table: ecrf_value, fhir_fact · FHIR: Observation /</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Human-verified clinical data point (e.g.<BR/>MGMT promoter methylation, IDH1 status,<BR/>KPS) with code, verifier, and optional SDV<BR/>sign-off.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.observation",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    auditevent -> observation [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="224" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">records eCRF value change &amp; SDV</FONT></TD></TR></TABLE>>,
        likec4_id="13lyqtl",
        style=dashed];
    auditevent -> fhircanonical [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="135" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AuditEvent (export)</FONT></TD></TR></TABLE>>,
        likec4_id="58b8ms",
        style=dashed];
    mappingversion [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Mapping Version &amp; Loss Control</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">D9 §5–6 · Semver T1–T7 · LOSSLESS / LOSSY-</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">Version-pinned transformation<BR/>specification stamping every derived row<BR/>with mappingId, mappingVersion,<BR/>sourceResourceId, and reconciliation loss<BR/>metrics.</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.mappingVersion",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    terminologyset [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Clinical Terminologies</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">SNOMED CT · LOINC · ICD-10 · ICD-O-3 · NCIt ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Version-pinned reference code systems<BR/>served via FHIR terminology operations<BR/>($lookup, $validate-code, $translate,<BR/>$expand).</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.terminologySet",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    mappingversion -> terminologyset [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="196" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">pins vocabulary edition dates</FONT></TD></TR></TABLE>>,
        likec4_id="110wiat",
        style=dashed];
    mappingversion -> fhircanonical [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="222" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">pins IG &amp; profile versions (T1/T4)</FONT></TD></TR></TABLE>>,
        likec4_id="1tw2pr7",
        style=dashed];
    cdiscodmsdtm [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CDISC ODM / CDASH / SDTM</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">CDISC ODM 1.3.2 XML · CDASH · SDTM</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Canonical study/form definition (ODM) and<BR/>derived regulatory tabulation datasets<BR/>(SDTM) exported from verified values only<BR/>(T5/T7).</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.cdiscOdmSdtm",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    mappingversion -> cdiscodmsdtm [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="173" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">pins ODM/SDTM mapping<BR/>&amp; manifest (T5/T7)</FONT></TD></TR></TABLE>>,
        likec4_id="5cn3je",
        style=dashed];
    omopcdm [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.556,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">OMOP CDM (Derived Analytics)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">OHDSI OMOP CDM + Oncology Extension (T3/T6)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">Derived observational research view<BR/>(PERSON, VISIT_OCCURRENCE,<BR/>CONDITION_OCCURRENCE,<BR/>MEASUREMENT, DRUG_EXPOSURE);<BR/>never operational input due to</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.omopCdm",
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    mappingversion -> omopcdm [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="150" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">pins OMOP ETL &amp; loss<BR/>reconciliation (T3/T6)</FONT></TD></TR></TABLE>>,
        likec4_id="1xu8ivf",
        style=dashed];
    consent -> observation [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="208" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">filters permitted secondary use</FONT></TD></TR></TABLE>>,
        likec4_id=p0onza,
        style=dashed];
    consent -> fhircanonical [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="64" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Consent</FONT></TD></TR></TABLE>>,
        likec4_id="1thq6or",
        style=dashed];
    humanverification -> aiproposal [arrowhead=normal,
        color="#b45309",
        fontcolor="#FFE0C2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="212" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Accept / Correct / Reject / Defer</FONT></TD></TR></TABLE>>,
        likec4_id="3sq07c",
        style=dashed];
    humanverification -> observation [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="176" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">promotes verified value to</FONT></TD></TR></TABLE>>,
        likec4_id=o6xuq6,
        style=dashed];
    humanverification -> fhircanonical [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="184" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Provenance (verified agent)</FONT></TD></TR></TABLE>>,
        likec4_id="1zesxf",
        style=dashed];
    aiproposal -> ecrffield [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="56" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">targets</FONT></TD></TR></TABLE>>,
        likec4_id="1l3b9a",
        style=dashed];
    evidencespan [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Evidence Span</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">Table: extraction.span_start/end/evidence ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">Exact character-offset quote [start, end]<BR/>verified by API against<BR/>source_document.text (HTTP 422 on<BR/>mismatch).</FONT></TD></TR></TABLE>>,
        likec4_id="ontology.evidenceSpan",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    aiproposal -> evidencespan [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="91" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">grounded by</FONT></TD></TR></TABLE>>,
        likec4_id=ztlo5t,
        style=dashed];
    aiproposal -> terminologyset [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="177" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">proposes candidate codes</FONT></TD></TR></TABLE>>,
        likec4_id="4ysto7",
        style=dashed];
    aiproposal -> fhircanonical [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="202" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Provenance +<BR/>DocumentReference span ext.</FONT></TD></TR></TABLE>>,
        likec4_id=u5b9o1,
        style=dashed];
    ecrffield -> observation [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="77" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">structures</FONT></TD></TR></TABLE>>,
        likec4_id=mix93s,
        style=dashed];
    ecrffield -> terminologyset [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="166" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">binds allowed value sets</FONT></TD></TR></TABLE>>,
        likec4_id="1q86lwj",
        style=dashed];
    ecrffield -> cdiscodmsdtm [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="212" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ODM ItemDef + CDASH variable</FONT></TD></TR></TABLE>>,
        likec4_id=o2opd8,
        style=dashed];
    evidencespan -> sourcedocument [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="141" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">exact offset quote in</FONT></TD></TR></TABLE>>,
        likec4_id="12fg42v",
        style=solid];
    observation -> sourcedocument [arrowhead=normal,
        color="#6366f1",
        fontcolor="#cbd0fd",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="88" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">traceable to</FONT></TD></TR></TABLE>>,
        likec4_id=u5ie8q,
        style=solid];
    observation -> terminologyset [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="189" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">coded with pinned concepts</FONT></TD></TR></TABLE>>,
        likec4_id="51tmc1",
        style=dashed];
    observation -> fhircanonical [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="175" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Observation / Condition /<BR/>MedicationAdministration</FONT></TD></TR></TABLE>>,
        likec4_id="3hczx3",
        style=dashed];
    observation -> cdiscodmsdtm [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="173" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ODM ClinicalData / SDTM<BR/>domain (T5, verified only)</FONT></TD></TR></TABLE>>,
        likec4_id="1uqtn32",
        style=dashed];
    sourcedocument -> fhircanonical [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="141" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">DocumentReference</FONT></TD></TR></TABLE>>,
        likec4_id="29dn9j",
        style=dashed];
    fhircanonical -> cdiscodmsdtm [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="167" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">T5 Trial tabulation (FHIR<BR/>+ ODM def -&gt; SDTM)</FONT></TD></TR></TABLE>>,
        likec4_id=ncklb7,
        style=dashed];
    fhircanonical -> omopcdm [arrowhead=normal,
        color="#15803d",
        fontcolor="#bbfcd3",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="173" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">T3/T6 Derived ETL (lossy;<BR/>never operational input)</FONT></TD></TR></TABLE>>,
        likec4_id="8wygde",
        style=dashed];
}
`;default:throw Error(`Unknown viewId: `+e)}},t=e=>{switch(e){case`index`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2077pt" height="1236pt"
 viewBox="0.00 0.00 2077.00 1236.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1221.05)">
<!-- nurse -->
<g id="node1" class="node">
<title>nurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2047.04,-1206 1727,-1206 1727,-1026 2047.04,-1026 2047.04,-1206"/>
<text xml:space="preserve" text-anchor="start" x="1743.06" y="-1146" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Data Manager</text>
<text xml:space="preserve" text-anchor="start" x="1780.31" y="-1123" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI extraction proposals</text>
<text xml:space="preserve" text-anchor="start" x="1759.48" y="-1105" font-family="Arial" font-size="15.00" fill="#cbd5e1">(Accept/Correct/Reject/Defer), triggers</text>
<text xml:space="preserve" text-anchor="start" x="1769.47" y="-1087" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes data</text>
<text xml:space="preserve" text-anchor="start" x="1860.34" y="-1069" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries.</text>
</g>
<!-- yamicc -->
<g id="node2" class="node">
<title>yamicc</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1166.04,-522 846,-522 846,-342 1166.04,-342 1166.04,-522"/>
<text xml:space="preserve" text-anchor="start" x="874.32" y="-471" font-family="Arial" font-size="20.00" fill="#eff6ff">Yamicc Clinical Data Platform</text>
<text xml:space="preserve" text-anchor="start" x="870.13" y="-448" font-family="Arial" font-size="15.00" fill="#bfdbfe">Clinical trial data platform (synthetic local</text>
<text xml:space="preserve" text-anchor="start" x="869.08" y="-430" font-family="Arial" font-size="15.00" fill="#bfdbfe">demo + D8 hybrid reference architecture)</text>
<text xml:space="preserve" text-anchor="start" x="883.88" y="-412" font-family="Arial" font-size="15.00" fill="#bfdbfe">with human&#45;in&#45;the&#45;loop AI extraction,</text>
<text xml:space="preserve" text-anchor="start" x="888.88" y="-394" font-family="Arial" font-size="15.00" fill="#bfdbfe">pseudonymised FHIR ingest, hash&#45;</text>
<text xml:space="preserve" text-anchor="start" x="888.03" y="-376" font-family="Arial" font-size="15.00" fill="#bfdbfe">chained audit trail, and verified&#45;only</text>
</g>
<!-- pi -->
<g id="node3" class="node">
<title>pi</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-1206 430,-1206 430,-1026 750.04,-1026 750.04,-1206"/>
<text xml:space="preserve" text-anchor="start" x="478.31" y="-1137" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="463.72" y="-1114" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study enrolment, reviews AI</text>
<text xml:space="preserve" text-anchor="start" x="449.51" y="-1096" font-family="Arial" font-size="15.00" fill="#cbd5e1">proposals, opens and closes data queries,</text>
<text xml:space="preserve" text-anchor="start" x="530.4" y="-1078" font-family="Arial" font-size="15.00" fill="#cbd5e1">approves exports.</text>
</g>
<!-- monitor -->
<g id="node4" class="node">
<title>monitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-1206 860,-1206 860,-1026 1180.04,-1026 1180.04,-1206"/>
<text xml:space="preserve" text-anchor="start" x="922.22" y="-1137" font-family="Arial" font-size="20.00" fill="#f8fafc">CRA / Clinical Monitor</text>
<text xml:space="preserve" text-anchor="start" x="882.88" y="-1114" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only on AI review; performs Source</text>
<text xml:space="preserve" text-anchor="start" x="877.87" y="-1096" font-family="Arial" font-size="15.00" fill="#cbd5e1">Data Verification (SDV), opens/closes data</text>
<text xml:space="preserve" text-anchor="start" x="923.3" y="-1078" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries, inspects audit chain.</text>
</g>
<!-- patient -->
<g id="node5" class="node">
<title>patient</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1617.04,-1206 1297,-1206 1297,-1026 1617.04,-1026 1617.04,-1206"/>
<text xml:space="preserve" text-anchor="start" x="1397.54" y="-1137" font-family="Arial" font-size="20.00" fill="#f8fafc">Study Patient</text>
<text xml:space="preserve" text-anchor="start" x="1336.97" y="-1114" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oncology trial subject whose clinical</text>
<text xml:space="preserve" text-anchor="start" x="1328.62" y="-1096" font-family="Arial" font-size="15.00" fill="#cbd5e1">records reside in the hospital EHR and</text>
<text xml:space="preserve" text-anchor="start" x="1332.78" y="-1078" font-family="Arial" font-size="15.00" fill="#cbd5e1">who provides granular study consent.</text>
</g>
<!-- hospitalehr -->
<g id="node6" class="node">
<title>hospitalehr</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1625.04,-864 1305,-864 1305,-684 1625.04,-684 1625.04,-864"/>
<text xml:space="preserve" text-anchor="start" x="1395.55" y="-825.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1391.67" y="-801.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="1336.06" y="-780.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</text>
<text xml:space="preserve" text-anchor="start" x="1354.55" y="-759.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Source of patient clinical records,</text>
<text xml:space="preserve" text-anchor="start" x="1334.11" y="-741.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">pathology/radiology reports, lab results,</text>
<text xml:space="preserve" text-anchor="start" x="1331.62" y="-723.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">and consent. Platform never writes back</text>
<text xml:space="preserve" text-anchor="start" x="1438.76" y="-705.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">to EHR.</text>
</g>
<!-- sponsor -->
<g id="node7" class="node">
<title>sponsor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1206 0,-1206 0,-1026 320.04,-1026 320.04,-1206"/>
<text xml:space="preserve" text-anchor="start" x="23.84" y="-1137" font-family="Arial" font-size="20.00" fill="#f8fafc">Sponsor / Regulatory Authority</text>
<text xml:space="preserve" text-anchor="start" x="34.58" y="-1114" font-family="Arial" font-size="15.00" fill="#cbd5e1">Receives verified CDISC ODM/SDTM</text>
<text xml:space="preserve" text-anchor="start" x="32.46" y="-1096" font-family="Arial" font-size="15.00" fill="#cbd5e1">datasets and FHIR R4 bundles for trial</text>
<text xml:space="preserve" text-anchor="start" x="37.87" y="-1078" font-family="Arial" font-size="15.00" fill="#cbd5e1">oversight and regulatory submission.</text>
</g>
<!-- externaledc -->
<g id="node8" class="node">
<title>externaledc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="528.04,-180 208,-180 208,0 528.04,0 528.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="301.89" y="-132.8" font-family="Arial" font-size="20.00" fill="#f8fafc">External EDC /</text>
<text xml:space="preserve" text-anchor="start" x="270.75" y="-108.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Regulatory Consumer</text>
<text xml:space="preserve" text-anchor="start" x="246.65" y="-87.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</text>
<text xml:space="preserve" text-anchor="start" x="235.05" y="-66.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Downstream sponsor EDC or regulatory</text>
<text xml:space="preserve" text-anchor="start" x="239.64" y="-48.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">review system consuming verified&#45;only</text>
<text xml:space="preserve" text-anchor="start" x="237.13" y="-30.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports (never unverified AI proposals).</text>
</g>
<!-- ollama -->
<g id="node9" class="node">
<title>ollama</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1492.04,-180 1172,-180 1172,0 1492.04,0 1492.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1211.41" y="-120.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="1190.41" y="-99.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="1206.12" y="-78.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Self&#45;hosted local open&#45;weight LLM for</text>
<text xml:space="preserve" text-anchor="start" x="1220.73" y="-60.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">JSON&#45;schema constrained eCRF</text>
<text xml:space="preserve" text-anchor="start" x="1194.45" y="-42.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">extraction. Zero data leaves the machine.</text>
</g>
<!-- terminologysvc -->
<g id="node10" class="node">
<title>terminologysvc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1062.04,-180 742,-180 742,0 1062.04,0 1062.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="805.88" y="-120.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Terminology Services</text>
<text xml:space="preserve" text-anchor="start" x="758.65" y="-99.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">SNOMED CT · LOINC · ICD&#45;O&#45;3 · NCIt · ATC ·</text>
<text xml:space="preserve" text-anchor="start" x="798.63" y="-78.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reference clinical vocabularies</text>
<text xml:space="preserve" text-anchor="start" x="767.4" y="-60.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">(Snowstorm / HAPI terminology / OHDSI</text>
<text xml:space="preserve" text-anchor="start" x="788.61" y="-42.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Athena) pinned by edition version.</text>
</g>
<!-- nurse&#45;&gt;yamicc -->
<g id="edge1" class="edge">
<title>nurse&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1861.43,-1026C1830.8,-932.04 1771.82,-783.96 1680.02,-684 1548.82,-541.14 1328.67,-479.24 1175.84,-452.64"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1176.69,-450.12 1168.85,-451.45 1175.8,-455.3 1176.69,-450.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1794.48,-753 1794.48,-795 1993.48,-795 1993.48,-753 1794.48,-753"/>
<text xml:space="preserve" text-anchor="start" x="1794.48" y="-781" font-family="Arial" font-size="14.00" fill="#eff5fd">reviews AI proposals, triggers</text>
<text xml:space="preserve" text-anchor="start" x="1794.48" y="-764.2" font-family="Arial" font-size="14.00" fill="#eff5fd">sync/runs, closes queries</text>
</g>
<!-- yamicc&#45;&gt;externaledc -->
<g id="edge8" class="edge">
<title>yamicc&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M846.26,-345.86C752.04,-295.65 632.9,-232.16 537.1,-181.1"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="538.43,-178.84 530.57,-177.63 535.96,-183.47 538.43,-178.84"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="725.22,-248.5 725.22,-273.5 758.22,-273.5 758.22,-248.5 725.22,-248.5"/>
<text xml:space="preserve" text-anchor="start" x="725.22" y="-259.5" font-family="Arial" font-size="14.00" fill="#bbfcd3">[...]</text>
</g>
<!-- yamicc&#45;&gt;ollama -->
<g id="edge7" class="edge">
<title>yamicc&#45;&gt;ollama</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="5,2" d="M1091.25,-342.11C1136.83,-294.58 1193,-235.99 1239.62,-187.36"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="1241.33,-189.37 1244.63,-182.14 1237.54,-185.74 1241.33,-189.37"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1188.54,-248.5 1188.54,-273.5 1221.54,-273.5 1221.54,-248.5 1188.54,-248.5"/>
<text xml:space="preserve" text-anchor="start" x="1188.54" y="-259.5" font-family="Arial" font-size="14.00" fill="#cbd0fd">[...]</text>
</g>
<!-- yamicc&#45;&gt;terminologysvc -->
<g id="edge9" class="edge">
<title>yamicc&#45;&gt;terminologysvc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M978.83,-342.11C964.53,-295.36 946.96,-237.91 932.23,-189.77"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="934.82,-189.26 930.12,-182.85 929.8,-190.79 934.82,-189.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="960.25,-240 960.25,-282 1106.25,-282 1106.25,-240 960.25,-240"/>
<text xml:space="preserve" text-anchor="start" x="960.25" y="-268" font-family="Arial" font-size="14.00" fill="#bbfcd3">references pinned</text>
<text xml:space="preserve" text-anchor="start" x="960.25" y="-251.2" font-family="Arial" font-size="14.00" fill="#bbfcd3">clinical code systems</text>
</g>
<!-- pi&#45;&gt;yamicc -->
<g id="edge2" class="edge">
<title>pi&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M629.34,-1026.03C670.11,-936.93 737.88,-797.17 810.02,-684 843.94,-630.78 886.58,-575.12 923.42,-529.77"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="925.37,-531.54 928.07,-524.07 921.3,-528.22 925.37,-531.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="810.02,-744.5 810.02,-803.5 984.02,-803.5 984.02,-744.5 810.02,-744.5"/>
<text xml:space="preserve" text-anchor="start" x="810.02" y="-789.5" font-family="Arial" font-size="14.00" fill="#eff5fd">oversees enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="810.02" y="-772.7" font-family="Arial" font-size="14.00" fill="#eff5fd">reviews proposals,</text>
<text xml:space="preserve" text-anchor="start" x="810.02" y="-755.9" font-family="Arial" font-size="14.00" fill="#eff5fd">manages queries, exports</text>
</g>
<!-- monitor&#45;&gt;yamicc -->
<g id="edge3" class="edge">
<title>monitor&#45;&gt;yamicc</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1018.2,-1026.19C1015.58,-898.74 1010.78,-664.74 1008.05,-531.91"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1010.68,-532.21 1007.9,-524.77 1005.43,-532.32 1010.68,-532.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1014.87,-753 1014.87,-795 1203.87,-795 1203.87,-753 1014.87,-753"/>
<text xml:space="preserve" text-anchor="start" x="1014.87" y="-781" font-family="Arial" font-size="14.00" fill="#eff5fd">performs SDV, opens/closes</text>
<text xml:space="preserve" text-anchor="start" x="1014.87" y="-764.2" font-family="Arial" font-size="14.00" fill="#eff5fd">queries, verifies audit chain</text>
</g>
<!-- patient&#45;&gt;hospitalehr -->
<g id="edge4" class="edge">
<title>patient&#45;&gt;hospitalehr</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1459.11,-1026.11C1460.21,-979.55 1461.55,-922.39 1462.68,-874.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1465.3,-874.54 1462.86,-866.98 1460.05,-874.42 1465.3,-874.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1461.5,-924 1461.5,-966 1616.5,-966 1616.5,-924 1461.5,-924"/>
<text xml:space="preserve" text-anchor="start" x="1461.5" y="-952" font-family="Arial" font-size="14.00" fill="#c9c9c9">receives oncology care</text>
<text xml:space="preserve" text-anchor="start" x="1461.5" y="-935.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">&amp; grants trial consent</text>
</g>
<!-- hospitalehr&#45;&gt;yamicc -->
<g id="edge6" class="edge">
<title>hospitalehr&#45;&gt;yamicc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1345.02,-684.11C1280.32,-636.19 1200.46,-577.03 1134.5,-528.17"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1136.13,-526.11 1128.55,-523.76 1133.01,-530.33 1136.13,-526.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1263,-582 1263,-624 1480,-624 1480,-582 1263,-582"/>
<text xml:space="preserve" text-anchor="start" x="1263" y="-610" font-family="Arial" font-size="14.00" fill="#bbfcd3">exposes clinical resources (FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1263" y="-593.2" font-family="Arial" font-size="14.00" fill="#bbfcd3">R4 / HL7v2 / CSV in target)</text>
</g>
<!-- sponsor&#45;&gt;externaledc -->
<g id="edge5" class="edge">
<title>sponsor&#45;&gt;externaledc</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M178.02,-1026.36C216.68,-836.06 307.39,-389.5 347.88,-190.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="350.42,-190.81 349.34,-182.94 345.28,-189.77 350.42,-190.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="266.42,-582 266.42,-624 425.42,-624 425.42,-582 266.42,-582"/>
<text xml:space="preserve" text-anchor="start" x="266.42" y="-610" font-family="Arial" font-size="14.00" fill="#c9c9c9">reviews trial datasets &amp;</text>
<text xml:space="preserve" text-anchor="start" x="266.42" y="-593.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">regulatory submissions</text>
</g>
</g>
</svg>
`;case`containers`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2935pt" height="1593pt"
 viewBox="0.00 0.00 2935.00 1593.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1578.05)">
<g id="clust1" class="cluster">
<title>cluster_yamicc</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="599.04,-510 599.04,-1343 2897.2,-1343 2897.2,-510 599.04,-510"/>
<text xml:space="preserve" text-anchor="start" x="607.04" y="-1330.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">YAMICC CLINICAL DATA PLATFORM</text>
</g>
<!-- flutterapp -->
<g id="node1" class="node">
<title>flutterapp</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="959.08,-731.5 639.04,-731.5 639.04,-550.5 959.08,-550.5 959.08,-731.5"/>
<text xml:space="preserve" text-anchor="start" x="681.79" y="-680.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Flutter Web / Desktop App</text>
<text xml:space="preserve" text-anchor="start" x="714.16" y="-659.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">Flutter / Dart (:8080) · app/lib</text>
<text xml:space="preserve" text-anchor="start" x="661.08" y="-638.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Single&#45;page clinical workbench for Nurse,</text>
<text xml:space="preserve" text-anchor="start" x="683.59" y="-620.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">PI, and Monitor roles. Talks only to</text>
<text xml:space="preserve" text-anchor="start" x="658.38" y="-602.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">FastAPI REST + SSE API; no direct DB or</text>
<text xml:space="preserve" text-anchor="start" x="764.46" y="-584.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">AI access.</text>
</g>
<!-- aiworker -->
<g id="node2" class="node">
<title>aiworker</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="959.08,-1022 639.04,-1022 639.04,-842 959.08,-842 959.08,-1022"/>
<text xml:space="preserve" text-anchor="start" x="707.37" y="-971.8" font-family="Arial" font-size="20.00" fill="#eef2ff">AI Extraction Worker</text>
<text xml:space="preserve" text-anchor="start" x="693.57" y="-950.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">Python Process (python &#45;m app.ai) ·</text>
<text xml:space="preserve" text-anchor="start" x="663.17" y="-929.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">Untrusted separate worker process (role:</text>
<text xml:space="preserve" text-anchor="start" x="662.34" y="-911.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">service). Holds zero DB credentials; polls</text>
<text xml:space="preserve" text-anchor="start" x="688.15" y="-893.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">queued runs and posts evidence&#45;</text>
<text xml:space="preserve" text-anchor="start" x="696.92" y="-875.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">grounded proposals via REST.</text>
</g>
<!-- backendapi -->
<g id="node3" class="node">
<title>backendapi</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1595.12,-992 1275.08,-992 1275.08,-812 1595.12,-812 1595.12,-992"/>
<text xml:space="preserve" text-anchor="start" x="1338.94" y="-950.8" font-family="Arial" font-size="20.00" fill="#eff6ff">FastAPI Backend API</text>
<text xml:space="preserve" text-anchor="start" x="1325.64" y="-929.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Python 3 / FastAPI / Uvicorn (:8000) ·</text>
<text xml:space="preserve" text-anchor="start" x="1308.8" y="-908.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Owns all domain state and rules: JWT</text>
<text xml:space="preserve" text-anchor="start" x="1318.38" y="-890.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">auth, RBAC, eCRF values, AI span</text>
<text xml:space="preserve" text-anchor="start" x="1295.03" y="-872.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">validation, FHIR ingest/pseudonymisation,</text>
<text xml:space="preserve" text-anchor="start" x="1311.3" y="-854.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">ODM/FHIR export, and hash&#45;chained</text>
<text xml:space="preserve" text-anchor="start" x="1416.75" y="-836.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">audit.</text>
</g>
<!-- hapifhir -->
<g id="node4" class="node">
<title>hapifhir</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2252.16,-1282 1932.12,-1282 1932.12,-1102 2252.16,-1102 2252.16,-1282"/>
<text xml:space="preserve" text-anchor="start" x="1994.9" y="-1231.8" font-family="Arial" font-size="20.00" fill="#eff6ff">HAPI FHIR R4 Server</text>
<text xml:space="preserve" text-anchor="start" x="1985.94" y="-1210.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</text>
<text xml:space="preserve" text-anchor="start" x="1977.93" y="-1189.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Local FHIR R4 server seeded with</text>
<text xml:space="preserve" text-anchor="start" x="1984.59" y="-1171.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">synthetic oncology patients (fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1949.16" y="-1153.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">seed/load.py) for live ingest sync and FHIR</text>
<text xml:space="preserve" text-anchor="start" x="2025.43" y="-1135.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Bundle export push.</text>
</g>
<!-- auditanchor -->
<g id="node5" class="node">
<title>auditanchor</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M2252.16,-975.64C2252.16,-984.67 2180.44,-992 2092.14,-992 2003.84,-992 1932.12,-984.67 1932.12,-975.64 1932.12,-975.64 1932.12,-828.36 1932.12,-828.36 1932.12,-819.33 2003.84,-812 2092.14,-812 2180.44,-812 2252.16,-819.33 2252.16,-828.36 2252.16,-828.36 2252.16,-975.64 2252.16,-975.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M2252.16,-975.64C2252.16,-966.61 2180.44,-959.27 2092.14,-959.27 2003.84,-959.27 1932.12,-966.61 1932.12,-975.64"/>
<text xml:space="preserve" text-anchor="start" x="1968.74" y="-932.8" font-family="Arial" font-size="20.00" fill="#fafafa">External Audit Head Anchor</text>
<text xml:space="preserve" text-anchor="start" x="2033.24" y="-911.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">ops/audit&#45;anchor.log</text>
<text xml:space="preserve" text-anchor="start" x="1974.14" y="-890.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Off&#45;database head&#45;hash anchor log</text>
<text xml:space="preserve" text-anchor="start" x="1965.8" y="-872.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">enabling detection of tail truncation on</text>
<text xml:space="preserve" text-anchor="start" x="2051.27" y="-854.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">audit_event.</text>
</g>
<!-- postgres -->
<g id="node6" class="node">
<title>postgres</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M2857.2,-791.64C2857.2,-800.67 2785.48,-808 2697.18,-808 2608.88,-808 2537.16,-800.67 2537.16,-791.64 2537.16,-791.64 2537.16,-644.36 2537.16,-644.36 2537.16,-635.33 2608.88,-628 2697.18,-628 2785.48,-628 2857.2,-635.33 2857.2,-644.36 2857.2,-644.36 2857.2,-791.64 2857.2,-791.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M2857.2,-791.64C2857.2,-782.61 2785.48,-775.27 2697.18,-775.27 2608.88,-775.27 2537.16,-782.61 2537.16,-791.64"/>
<text xml:space="preserve" text-anchor="start" x="2628.81" y="-757.8" font-family="Arial" font-size="20.00" fill="#f8fafc">PostgreSQL 16</text>
<text xml:space="preserve" text-anchor="start" x="2566.94" y="-736.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">PostgreSQL 16 (:5433) · yammic + hapi DBs</text>
<text xml:space="preserve" text-anchor="start" x="2575.04" y="-715.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">System of record for pseudonymised</text>
<text xml:space="preserve" text-anchor="start" x="2566.29" y="-697.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">clinical study data, AI proposals, review</text>
<text xml:space="preserve" text-anchor="start" x="2560.01" y="-679.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">decisions, pseudonym map, and append&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2642.98" y="-661.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">only audit chain.</text>
</g>
<!-- nurse -->
<g id="node7" class="node">
<title>nurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1021 0,-1021 0,-841 320.04,-841 320.04,-1021"/>
<text xml:space="preserve" text-anchor="start" x="16.06" y="-961" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Data Manager</text>
<text xml:space="preserve" text-anchor="start" x="53.31" y="-938" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI extraction proposals</text>
<text xml:space="preserve" text-anchor="start" x="32.48" y="-920" font-family="Arial" font-size="15.00" fill="#cbd5e1">(Accept/Correct/Reject/Defer), triggers</text>
<text xml:space="preserve" text-anchor="start" x="42.47" y="-902" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes data</text>
<text xml:space="preserve" text-anchor="start" x="133.34" y="-884" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries.</text>
</g>
<!-- pi -->
<g id="node8" class="node">
<title>pi</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-731 0,-731 0,-551 320.04,-551 320.04,-731"/>
<text xml:space="preserve" text-anchor="start" x="48.31" y="-662" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="33.72" y="-639" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study enrolment, reviews AI</text>
<text xml:space="preserve" text-anchor="start" x="19.51" y="-621" font-family="Arial" font-size="15.00" fill="#cbd5e1">proposals, opens and closes data queries,</text>
<text xml:space="preserve" text-anchor="start" x="100.4" y="-603" font-family="Arial" font-size="15.00" fill="#cbd5e1">approves exports.</text>
</g>
<!-- monitor -->
<g id="node9" class="node">
<title>monitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-441 0,-441 0,-261 320.04,-261 320.04,-441"/>
<text xml:space="preserve" text-anchor="start" x="62.22" y="-372" font-family="Arial" font-size="20.00" fill="#f8fafc">CRA / Clinical Monitor</text>
<text xml:space="preserve" text-anchor="start" x="22.88" y="-349" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only on AI review; performs Source</text>
<text xml:space="preserve" text-anchor="start" x="17.87" y="-331" font-family="Arial" font-size="15.00" fill="#cbd5e1">Data Verification (SDV), opens/closes data</text>
<text xml:space="preserve" text-anchor="start" x="63.3" y="-313" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries, inspects audit chain.</text>
</g>
<!-- hospitalehr -->
<g id="node10" class="node">
<title>hospitalehr</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1595.12,-1563 1275.08,-1563 1275.08,-1383 1595.12,-1383 1595.12,-1563"/>
<text xml:space="preserve" text-anchor="start" x="1365.63" y="-1524.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1361.75" y="-1500.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="1306.14" y="-1479.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</text>
<text xml:space="preserve" text-anchor="start" x="1324.63" y="-1458.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Source of patient clinical records,</text>
<text xml:space="preserve" text-anchor="start" x="1304.19" y="-1440.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">pathology/radiology reports, lab results,</text>
<text xml:space="preserve" text-anchor="start" x="1301.7" y="-1422.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">and consent. Platform never writes back</text>
<text xml:space="preserve" text-anchor="start" x="1408.84" y="-1404.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">to EHR.</text>
</g>
<!-- ollama -->
<g id="node11" class="node">
<title>ollama</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1595.12,-470 1275.08,-470 1275.08,-290 1595.12,-290 1595.12,-470"/>
<text xml:space="preserve" text-anchor="start" x="1314.49" y="-410.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="1293.49" y="-389.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="1309.2" y="-368.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Self&#45;hosted local open&#45;weight LLM for</text>
<text xml:space="preserve" text-anchor="start" x="1323.81" y="-350.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">JSON&#45;schema constrained eCRF</text>
<text xml:space="preserve" text-anchor="start" x="1297.53" y="-332.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">extraction. Zero data leaves the machine.</text>
</g>
<!-- terminologysvc -->
<g id="node12" class="node">
<title>terminologysvc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1595.12,-180 1275.08,-180 1275.08,0 1595.12,0 1595.12,-180"/>
<text xml:space="preserve" text-anchor="start" x="1338.96" y="-120.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Terminology Services</text>
<text xml:space="preserve" text-anchor="start" x="1291.73" y="-99.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">SNOMED CT · LOINC · ICD&#45;O&#45;3 · NCIt · ATC ·</text>
<text xml:space="preserve" text-anchor="start" x="1331.71" y="-78.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reference clinical vocabularies</text>
<text xml:space="preserve" text-anchor="start" x="1300.48" y="-60.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">(Snowstorm / HAPI terminology / OHDSI</text>
<text xml:space="preserve" text-anchor="start" x="1321.69" y="-42.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Athena) pinned by edition version.</text>
</g>
<!-- externaledc -->
<g id="node13" class="node">
<title>externaledc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2252.16,-440 1932.12,-440 1932.12,-260 2252.16,-260 2252.16,-440"/>
<text xml:space="preserve" text-anchor="start" x="2026.01" y="-392.8" font-family="Arial" font-size="20.00" fill="#f8fafc">External EDC /</text>
<text xml:space="preserve" text-anchor="start" x="1994.87" y="-368.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Regulatory Consumer</text>
<text xml:space="preserve" text-anchor="start" x="1970.77" y="-347.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</text>
<text xml:space="preserve" text-anchor="start" x="1959.17" y="-326.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Downstream sponsor EDC or regulatory</text>
<text xml:space="preserve" text-anchor="start" x="1963.76" y="-308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">review system consuming verified&#45;only</text>
<text xml:space="preserve" text-anchor="start" x="1961.25" y="-290.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports (never unverified AI proposals).</text>
</g>
<!-- flutterapp&#45;&gt;backendapi -->
<g id="edge5" class="edge">
<title>flutterapp&#45;&gt;backendapi</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M958.83,-706.36C1052.27,-744.82 1170.39,-793.45 1265.49,-832.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1264.48,-835.01 1272.41,-835.44 1266.47,-830.16 1264.48,-835.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1100.58,-810.13 1100.58,-835.13 1133.58,-835.13 1133.58,-810.13 1100.58,-810.13"/>
<text xml:space="preserve" text-anchor="start" x="1100.58" y="-821.13" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- aiworker&#45;&gt;backendapi -->
<g id="edge6" class="edge">
<title>aiworker&#45;&gt;backendapi</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M958.83,-924.49C1052.08,-920.08 1169.91,-914.5 1264.92,-910"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="1264.82,-912.64 1272.19,-909.66 1264.57,-907.39 1264.82,-912.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1019.58,-921.44 1019.58,-963.44 1214.58,-963.44 1214.58,-921.44 1019.58,-921.44"/>
<text xml:space="preserve" text-anchor="start" x="1019.58" y="-949.44" font-family="Arial" font-size="14.00" fill="#eff5fd">polls queued runs &amp; posts</text>
<text xml:space="preserve" text-anchor="start" x="1019.58" y="-932.64" font-family="Arial" font-size="14.00" fill="#eff5fd">proposals (service JWT, TB4)</text>
</g>
<!-- aiworker&#45;&gt;ollama -->
<g id="edge7" class="edge">
<title>aiworker&#45;&gt;ollama</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="5,2" d="M909.64,-842.36C927.38,-825.07 944.64,-806.29 959.08,-787 995.53,-738.31 979.68,-710.34 1019.08,-664 1109.34,-557.84 1159.69,-561.11 1275.08,-483 1278.68,-480.56 1282.33,-478.1 1286.02,-475.63"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="1287.4,-477.87 1292.18,-471.51 1284.48,-473.5 1287.4,-477.87"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1019.08,-664 1019.08,-706 1215.08,-706 1215.08,-664 1019.08,-664"/>
<text xml:space="preserve" text-anchor="start" x="1019.08" y="-692" font-family="Arial" font-size="14.00" fill="#cbd0fd">requests JSON&#45;schema</text>
<text xml:space="preserve" text-anchor="start" x="1019.08" y="-675.2" font-family="Arial" font-size="14.00" fill="#cbd0fd">constrained extraction (local)</text>
</g>
<!-- aiworker&#45;&gt;terminologysvc -->
<g id="edge8" class="edge">
<title>aiworker&#45;&gt;terminologysvc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M917.51,-842.09C933.51,-825.32 948.15,-806.79 959.08,-787 1032,-654.98 944.8,-584.26 1019.08,-453 1081.2,-343.23 1189.31,-250.29 1279.62,-185.94"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1280.95,-188.22 1285.56,-181.75 1277.92,-183.93 1280.95,-188.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1044.08,-453 1044.08,-495 1190.08,-495 1190.08,-453 1044.08,-453"/>
<text xml:space="preserve" text-anchor="start" x="1044.08" y="-481" font-family="Arial" font-size="14.00" fill="#bbfcd3">references pinned</text>
<text xml:space="preserve" text-anchor="start" x="1044.08" y="-464.2" font-family="Arial" font-size="14.00" fill="#bbfcd3">clinical code systems</text>
</g>
<!-- backendapi&#45;&gt;hapifhir -->
<g id="edge9" class="edge">
<title>backendapi&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1595.08,-972.39C1694.32,-1016.32 1821.93,-1072.82 1922.87,-1117.5"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1921.56,-1119.79 1929.48,-1120.43 1923.68,-1114.99 1921.56,-1119.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1675.62,-1089.92 1675.62,-1131.92 1851.62,-1131.92 1851.62,-1089.92 1675.62,-1089.92"/>
<text xml:space="preserve" text-anchor="start" x="1675.62" y="-1117.92" font-family="Arial" font-size="14.00" fill="#bbfcd3">pulls FHIR R4 resources</text>
<text xml:space="preserve" text-anchor="start" x="1675.62" y="-1101.12" font-family="Arial" font-size="14.00" fill="#bbfcd3">&amp; pushes verified Bundles</text>
</g>
<!-- backendapi&#45;&gt;auditanchor -->
<g id="edge10" class="edge">
<title>backendapi&#45;&gt;auditanchor</title>
<path fill="none" stroke="#b45309" stroke-width="2" d="M1595.08,-902C1693.75,-902 1820.46,-902 1921.12,-902"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1920.87,-904.63 1928.37,-902 1920.87,-899.38 1920.87,-904.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1693.12,-902 1693.12,-944 1834.12,-944 1834.12,-902 1693.12,-902"/>
<text xml:space="preserve" text-anchor="start" x="1693.12" y="-930" font-family="Arial" font-size="14.00" fill="#ffe0c2">writes periodic audit</text>
<text xml:space="preserve" text-anchor="start" x="1693.12" y="-913.2" font-family="Arial" font-size="14.00" fill="#ffe0c2">chain head hash</text>
</g>
<!-- backendapi&#45;&gt;postgres -->
<g id="edge12" class="edge">
<title>backendapi&#45;&gt;postgres</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1594.97,-825.31C1690.29,-783.6 1815.32,-736.28 1932.12,-715 2133.72,-678.26 2370.24,-686.95 2526.13,-699.63"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2525.57,-702.21 2533.26,-700.22 2526,-696.98 2525.57,-702.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2008.14,-715 2008.14,-757 2176.14,-757 2176.14,-715 2008.14,-715"/>
<text xml:space="preserve" text-anchor="start" x="2008.14" y="-743" font-family="Arial" font-size="14.00" fill="#cbd5e1">reads/writes via psycopg</text>
<text xml:space="preserve" text-anchor="start" x="2008.14" y="-726.2" font-family="Arial" font-size="14.00" fill="#cbd5e1">(yammic_app role, TB5)</text>
</g>
<!-- backendapi&#45;&gt;externaledc -->
<g id="edge11" class="edge">
<title>backendapi&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1484.03,-812.33C1523.32,-745.02 1583.92,-653.84 1655.12,-590 1733.8,-519.46 1836.81,-461.54 1922.95,-420.29"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1923.91,-422.74 1929.56,-417.14 1921.66,-417.99 1923.91,-422.74"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1670.62,-590 1670.62,-632 1856.62,-632 1856.62,-590 1670.62,-590"/>
<text xml:space="preserve" text-anchor="start" x="1670.62" y="-618" font-family="Arial" font-size="14.00" fill="#bbfcd3">exports verified&#45;only CDISC</text>
<text xml:space="preserve" text-anchor="start" x="1670.62" y="-601.2" font-family="Arial" font-size="14.00" fill="#bbfcd3">ODM &amp; FHIR R4 Bundles</text>
</g>
<!-- hapifhir&#45;&gt;postgres -->
<g id="edge13" class="edge">
<title>hapifhir&#45;&gt;postgres</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2207.63,-1102.01C2312.92,-1019.25 2468.49,-896.97 2575.65,-812.74"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2577.27,-814.81 2581.54,-808.11 2574.02,-810.68 2577.27,-814.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2312.16,-1011.39 2312.16,-1053.39 2477.16,-1053.39 2477.16,-1011.39 2312.16,-1011.39"/>
<text xml:space="preserve" text-anchor="start" x="2312.16" y="-1039.39" font-family="Arial" font-size="14.00" fill="#cbd5e1">stores FHIR JPA entities</text>
<text xml:space="preserve" text-anchor="start" x="2312.16" y="-1022.59" font-family="Arial" font-size="14.00" fill="#cbd5e1">(hapi DB, role hapi)</text>
</g>
<!-- nurse&#45;&gt;flutterapp -->
<g id="edge1" class="edge">
<title>nurse&#45;&gt;flutterapp</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.72,-858.76C414.05,-815.81 533.62,-761.38 629.62,-717.68"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="630.63,-720.1 636.37,-714.61 628.46,-715.32 630.63,-720.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="380.04,-828.92 380.04,-870.92 579.04,-870.92 579.04,-828.92 380.04,-828.92"/>
<text xml:space="preserve" text-anchor="start" x="380.04" y="-856.92" font-family="Arial" font-size="14.00" fill="#eff5fd">reviews AI proposals, triggers</text>
<text xml:space="preserve" text-anchor="start" x="380.04" y="-840.12" font-family="Arial" font-size="14.00" fill="#eff5fd">sync/runs, closes queries</text>
</g>
<!-- pi&#45;&gt;flutterapp -->
<g id="edge2" class="edge">
<title>pi&#45;&gt;flutterapp</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.72,-641C413.76,-641 532.9,-641 628.74,-641"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="628.6,-643.63 636.1,-641 628.6,-638.38 628.6,-643.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="392.54,-641 392.54,-700 566.54,-700 566.54,-641 392.54,-641"/>
<text xml:space="preserve" text-anchor="start" x="392.54" y="-686" font-family="Arial" font-size="14.00" fill="#eff5fd">oversees enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="392.54" y="-669.2" font-family="Arial" font-size="14.00" fill="#eff5fd">reviews proposals,</text>
<text xml:space="preserve" text-anchor="start" x="392.54" y="-652.4" font-family="Arial" font-size="14.00" fill="#eff5fd">manages queries, exports</text>
</g>
<!-- monitor&#45;&gt;flutterapp -->
<g id="edge3" class="edge">
<title>monitor&#45;&gt;flutterapp</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.72,-423.24C414.05,-466.19 533.62,-520.62 629.62,-564.32"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="628.46,-566.68 636.37,-567.39 630.63,-561.9 628.46,-566.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="385.04,-538.92 385.04,-580.92 574.04,-580.92 574.04,-538.92 385.04,-538.92"/>
<text xml:space="preserve" text-anchor="start" x="385.04" y="-566.92" font-family="Arial" font-size="14.00" fill="#eff5fd">performs SDV, opens/closes</text>
<text xml:space="preserve" text-anchor="start" x="385.04" y="-550.12" font-family="Arial" font-size="14.00" fill="#eff5fd">queries, verifies audit chain</text>
</g>
<!-- hospitalehr&#45;&gt;hapifhir -->
<g id="edge4" class="edge">
<title>hospitalehr&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1595.08,-1404.8C1694.32,-1362.23 1821.93,-1307.49 1922.87,-1264.18"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1923.61,-1266.73 1929.46,-1261.36 1921.54,-1261.9 1923.61,-1266.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1655.12,-1374.09 1655.12,-1416.09 1872.12,-1416.09 1872.12,-1374.09 1655.12,-1374.09"/>
<text xml:space="preserve" text-anchor="start" x="1655.12" y="-1402.09" font-family="Arial" font-size="14.00" fill="#bbfcd3">exposes clinical resources (FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1655.12" y="-1385.29" font-family="Arial" font-size="14.00" fill="#bbfcd3">R4 / HL7v2 / CSV in target)</text>
</g>
</g>
</svg>
`;case`components_backend`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4230pt" height="4159pt"
 viewBox="0.00 0.00 4230.00 4159.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 4144.05)">
<g id="clust1" class="cluster">
<title>cluster_flutterapp</title>
<polygon fill="#0d4b6c" stroke="#0b3c57" points="8,-2093 8,-2358 392.04,-2358 392.04,-2093 8,-2093"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-2345.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#b6ecf7" fill-opacity="0.701961">FLUTTER WEB / DESKTOP APP</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_aiworker</title>
<polygon fill="#2225aa" stroke="#2a2490" points="655.04,-250 655.04,-1111 2357.16,-1111 2357.16,-250 655.04,-250"/>
<text xml:space="preserve" text-anchor="start" x="663.04" y="-1098.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">AI EXTRACTION WORKER</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_backendapi</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="655.04,-1119 655.04,-3619 3675.24,-3619 3675.24,-1119 655.04,-1119"/>
<text xml:space="preserve" text-anchor="start" x="663.04" y="-3606.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">FASTAPI BACKEND API</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_postgres</title>
<polygon fill="#3e4651" stroke="#2d333d" points="3792.24,-1791 3792.24,-2942 4192.28,-2942 4192.28,-1791 3792.24,-1791"/>
<text xml:space="preserve" text-anchor="start" x="3800.24" y="-2929.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#cbd5e1" fill-opacity="0.701961">POSTGRESQL 16</text>
</g>
<!-- apiclient -->
<g id="node1" class="node">
<title>apiclient</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="360.04,-2305 40,-2305 40,-2125 360.04,-2125 360.04,-2305"/>
<text xml:space="preserve" text-anchor="start" x="98.33" y="-2236.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">HTTP / SSE API Client</text>
<text xml:space="preserve" text-anchor="start" x="146.9" y="-2215.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/api/api.dart</text>
<text xml:space="preserve" text-anchor="start" x="62.88" y="-2194.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Typed REST client (live backend or read&#45;</text>
<text xml:space="preserve" text-anchor="start" x="99.55" y="-2176.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">only offline snapshot fallback).</text>
</g>
<!-- workerservice -->
<g id="node2" class="node">
<title>workerservice</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1015.08,-760 695.04,-760 695.04,-580 1015.08,-580 1015.08,-760"/>
<text xml:space="preserve" text-anchor="start" x="775.57" y="-712.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Run Queue Poller</text>
<text xml:space="preserve" text-anchor="start" x="790.04" y="-688.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">&amp; Orchestrator</text>
<text xml:space="preserve" text-anchor="start" x="735.46" y="-667.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/service.py · __main__.py</text>
<text xml:space="preserve" text-anchor="start" x="716.23" y="-646.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Polls queued runs, dispatches documents</text>
<text xml:space="preserve" text-anchor="start" x="717.51" y="-628.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">to active provider with automatic Ollama &#45;</text>
<text xml:space="preserve" text-anchor="start" x="802.74" y="-610.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">&gt; rules fallback.</text>
</g>
<!-- apibridge -->
<g id="node3" class="node">
<title>apibridge</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1645.12,-1050 1325.08,-1050 1325.08,-870 1645.12,-870 1645.12,-1050"/>
<text xml:space="preserve" text-anchor="start" x="1404.51" y="-990.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Service API Client</text>
<text xml:space="preserve" text-anchor="start" x="1415.36" y="-969.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/client.py</text>
<text xml:space="preserve" text-anchor="start" x="1352.55" y="-948.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Authenticates as service role; calls GET</text>
<text xml:space="preserve" text-anchor="start" x="1357.56" y="-930.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/runs, GET /documents, PATCH /runs,</text>
<text xml:space="preserve" text-anchor="start" x="1392.56" y="-912.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">POST /runs/{id}/extractions.</text>
</g>
<!-- ollamaprovider -->
<g id="node4" class="node">
<title>ollamaprovider</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1645.12,-470 1325.08,-470 1325.08,-290 1645.12,-290 1645.12,-470"/>
<text xml:space="preserve" text-anchor="start" x="1391.18" y="-419.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Ollama LLM Provider</text>
<text xml:space="preserve" text-anchor="start" x="1382.85" y="-398.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/providers/ollama.py</text>
<text xml:space="preserve" text-anchor="start" x="1353.38" y="-377.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Structured JSON&#45;schema extraction via</text>
<text xml:space="preserve" text-anchor="start" x="1354.2" y="-359.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">local qwen2.5:7b&#45;instruct (temp 0, seed</text>
<text xml:space="preserve" text-anchor="start" x="1405.46" y="-341.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">42); caps confidence on</text>
<text xml:space="preserve" text-anchor="start" x="1400.03" y="-323.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">hedged/unsupported text.</text>
</g>
<!-- rulesprovider -->
<g id="node5" class="node">
<title>rulesprovider</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1645.12,-760 1325.08,-760 1325.08,-580 1645.12,-580 1645.12,-760"/>
<text xml:space="preserve" text-anchor="start" x="1358.95" y="-700.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Deterministic Rules Provider</text>
<text xml:space="preserve" text-anchor="start" x="1387.9" y="-679.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/providers/rules.py</text>
<text xml:space="preserve" text-anchor="start" x="1363.38" y="-658.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Offline regex &amp; terminology extractor</text>
<text xml:space="preserve" text-anchor="start" x="1370.68" y="-640.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">(&lt;10ms/doc) used as deterministic</text>
<text xml:space="preserve" text-anchor="start" x="1378.37" y="-622.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">baseline and automatic fallback.</text>
</g>
<!-- promptregistry -->
<g id="node6" class="node">
<title>promptregistry</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2317.16,-470 1997.12,-470 1997.12,-290 2317.16,-290 2317.16,-470"/>
<text xml:space="preserve" text-anchor="start" x="2037.65" y="-410.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Versioned Prompt Registry</text>
<text xml:space="preserve" text-anchor="start" x="2075.85" y="-389.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/registry.py ·</text>
<text xml:space="preserve" text-anchor="start" x="2025.4" y="-368.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Loads immutable prompt templates and</text>
<text xml:space="preserve" text-anchor="start" x="2017.9" y="-350.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">computes SHA&#45;256 version tags recorded</text>
<text xml:space="preserve" text-anchor="start" x="2067.92" y="-332.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">on every run and proposal.</text>
</g>
<!-- spanverifier -->
<g id="node7" class="node">
<title>spanverifier</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2317.16,-1050 1997.12,-1050 1997.12,-870 2317.16,-870 2317.16,-1050"/>
<text xml:space="preserve" text-anchor="start" x="2053.74" y="-990.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Evidence Span Locator</text>
<text xml:space="preserve" text-anchor="start" x="2088.48" y="-969.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/span.py</text>
<text xml:space="preserve" text-anchor="start" x="2015.82" y="-948.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Locates exact character offsets [start, end]</text>
<text xml:space="preserve" text-anchor="start" x="2045" y="-930.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">in source document text; converts</text>
<text xml:space="preserve" text-anchor="start" x="2049.14" y="-912.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">unlocated quotes to abstentions.</text>
</g>
<!-- terminologymapper -->
<g id="node8" class="node">
<title>terminologymapper</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2317.16,-760 1997.12,-760 1997.12,-580 2317.16,-580 2317.16,-760"/>
<text xml:space="preserve" text-anchor="start" x="2030.43" y="-691.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Clinical Terminology Mapper</text>
<text xml:space="preserve" text-anchor="start" x="2068.97" y="-670.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/terminology.py</text>
<text xml:space="preserve" text-anchor="start" x="2024.6" y="-649.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Maps extracted values to SNOMED CT,</text>
<text xml:space="preserve" text-anchor="start" x="2044.19" y="-631.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">LOINC, ICD&#45;O&#45;3, and NCIt codes.</text>
</g>
<!-- fastapiapp -->
<g id="node9" class="node">
<title>fastapiapp</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1015.08,-2305 695.04,-2305 695.04,-2125 1015.08,-2125 1015.08,-2305"/>
<text xml:space="preserve" text-anchor="start" x="726.68" y="-2245.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FastAPI Application &amp; CORS</text>
<text xml:space="preserve" text-anchor="start" x="793.27" y="-2224.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/main.py</text>
<text xml:space="preserve" text-anchor="start" x="738.75" y="-2203.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Mounts core, AI, ingest, and export</text>
<text xml:space="preserve" text-anchor="start" x="734.58" y="-2185.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">routers; publishes OpenAPI contract</text>
<text xml:space="preserve" text-anchor="start" x="775.01" y="-2167.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">(backend/openapi.json).</text>
</g>
<!-- coreroutes -->
<g id="node10" class="node">
<title>coreroutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2317.16,-1877 1997.12,-1877 1997.12,-1697 2317.16,-1697 2317.16,-1877"/>
<text xml:space="preserve" text-anchor="start" x="2022.65" y="-1835.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Core Clinical &amp; Review Router</text>
<text xml:space="preserve" text-anchor="start" x="2091.37" y="-1814.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="2057.5" y="-1793.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for /auth/login, /me,</text>
<text xml:space="preserve" text-anchor="start" x="2034.14" y="-1775.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/studies/{id}/dashboard, /participants,</text>
<text xml:space="preserve" text-anchor="start" x="2031.24" y="-1757.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/documents, /extractions/{id}/decision,</text>
<text xml:space="preserve" text-anchor="start" x="2024.78" y="-1739.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/ecrf/{field}/sdv, /queries, /audit, /runs (+</text>
<text xml:space="preserve" text-anchor="start" x="2111.29" y="-1721.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">SSE /events).</text>
</g>
<!-- airoutes -->
<g id="node11" class="node">
<title>airoutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2317.16,-2167 1997.12,-2167 1997.12,-1987 2317.16,-1987 2317.16,-2167"/>
<text xml:space="preserve" text-anchor="start" x="2079.88" y="-2107.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Control Router</text>
<text xml:space="preserve" text-anchor="start" x="2084.51" y="-2086.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="2026.66" y="-2065.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for /ai/providers, /ai/prompts,</text>
<text xml:space="preserve" text-anchor="start" x="2065.43" y="-2047.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/ai/runs, /ai/eval, and POST</text>
<text xml:space="preserve" text-anchor="start" x="2072.93" y="-2029.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/participants/{pid}/extract.</text>
</g>
<!-- ingestroutes -->
<g id="node12" class="node">
<title>ingestroutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1645.12,-2450 1325.08,-2450 1325.08,-2270 1645.12,-2270 1645.12,-2450"/>
<text xml:space="preserve" text-anchor="start" x="1398.96" y="-2390.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Ingest Router</text>
<text xml:space="preserve" text-anchor="start" x="1400.18" y="-2369.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="1373.38" y="-2348.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for /integrations, POST</text>
<text xml:space="preserve" text-anchor="start" x="1397.55" y="-2330.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/integrations/fhir/sync, and</text>
<text xml:space="preserve" text-anchor="start" x="1412.98" y="-2312.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/integrations/fhir/runs.</text>
</g>
<!-- exportroutes -->
<g id="node13" class="node">
<title>exportroutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2317.16,-3342 1997.12,-3342 1997.12,-3162 2317.16,-3162 2317.16,-3342"/>
<text xml:space="preserve" text-anchor="start" x="2095.45" y="-3291.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Export Router</text>
<text xml:space="preserve" text-anchor="start" x="2071.5" y="-3270.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/export/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="2095.44" y="-3249.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for GET</text>
<text xml:space="preserve" text-anchor="start" x="2059.17" y="-3231.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/studies/{id}/export/odm, GET</text>
<text xml:space="preserve" text-anchor="start" x="2039.58" y="-3213.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/participants/{pid}/export/fhir, POST</text>
<text xml:space="preserve" text-anchor="start" x="2043.74" y="-3195.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/participants/{pid}/export/fhir/push.</text>
</g>
<!-- schemas -->
<g id="node14" class="node">
<title>schemas</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2970.2,-1339 2650.16,-1339 2650.16,-1159 2970.2,-1159 2970.2,-1339"/>
<text xml:space="preserve" text-anchor="start" x="2691.78" y="-1270.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Pydantic Schemas &amp; Seed</text>
<text xml:space="preserve" text-anchor="start" x="2701.06" y="-1249.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/schemas.py · seed.py ·</text>
<text xml:space="preserve" text-anchor="start" x="2680.13" y="-1228.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">camelCase API DTOs, synthetic cohort</text>
<text xml:space="preserve" text-anchor="start" x="2673.43" y="-1210.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">seeder, and OpenAPI schema generator.</text>
</g>
<!-- fhirsync -->
<g id="node15" class="node">
<title>fhirsync</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2317.16,-2736 1997.12,-2736 1997.12,-2556 2317.16,-2556 2317.16,-2736"/>
<text xml:space="preserve" text-anchor="start" x="2048.23" y="-2694.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Sync &amp; Normaliser</text>
<text xml:space="preserve" text-anchor="start" x="2052" y="-2673.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/fhir.py · sync.py</text>
<text xml:space="preserve" text-anchor="start" x="2032.91" y="-2652.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Pulls Patient, Condition, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="2071.27" y="-2634.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationAdministration,</text>
<text xml:space="preserve" text-anchor="start" x="2018.35" y="-2616.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">DocumentReference from HAPI FHIR R4;</text>
<text xml:space="preserve" text-anchor="start" x="2029.57" y="-2598.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">stores fhir_fact and source_document;</text>
<text xml:space="preserve" text-anchor="start" x="2104.61" y="-2580.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">queues AI runs.</text>
</g>
<!-- securityauth -->
<g id="node16" class="node">
<title>securityauth</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2970.2,-2136 2650.16,-2136 2650.16,-1956 2970.2,-1956 2970.2,-2136"/>
<text xml:space="preserve" text-anchor="start" x="2719.03" y="-2076.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Auth &amp; RBAC Guard</text>
<text xml:space="preserve" text-anchor="start" x="2740.08" y="-2055.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/security.py</text>
<text xml:space="preserve" text-anchor="start" x="2667.21" y="-2034.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">HS256 JWT issuance/verification (8h TTL),</text>
<text xml:space="preserve" text-anchor="start" x="2677.21" y="-2016.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">PBKDF2 password hashing, server&#45;side</text>
<text xml:space="preserve" text-anchor="start" x="2677.22" y="-1998.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">role checks (nurse, pi, monitor, service).</text>
</g>
<!-- odmexporter -->
<g id="node17" class="node">
<title>odmexporter</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2970.2,-3558 2650.16,-3558 2650.16,-3378 2970.2,-3378 2970.2,-3558"/>
<text xml:space="preserve" text-anchor="start" x="2687.37" y="-3489.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">CDISC ODM 1.3.2 Exporter</text>
<text xml:space="preserve" text-anchor="start" x="2668.56" y="-3468.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/export/odm.py · xsd/ODM1&#45;3&#45;2.xsd</text>
<text xml:space="preserve" text-anchor="start" x="2675.96" y="-3447.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Serializes verified eCRF values only into</text>
<text xml:space="preserve" text-anchor="start" x="2678.89" y="-3429.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">XSD&#45;validated CDISC ODM 1.3.2 XML.</text>
</g>
<!-- fhirexporter -->
<g id="node18" class="node">
<title>fhirexporter</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2970.2,-2978 2650.16,-2978 2650.16,-2798 2970.2,-2798 2970.2,-2978"/>
<text xml:space="preserve" text-anchor="start" x="2696.8" y="-2918.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR R4 Bundle Exporter</text>
<text xml:space="preserve" text-anchor="start" x="2711.9" y="-2897.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/export/fhir_export.py</text>
<text xml:space="preserve" text-anchor="start" x="2669.49" y="-2876.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Builds FHIR R4 QuestionnaireResponse +</text>
<text xml:space="preserve" text-anchor="start" x="2678.65" y="-2858.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Observation + Provenance Bundle from</text>
<text xml:space="preserve" text-anchor="start" x="2722.64" y="-2840.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">verified eCRF values only.</text>
</g>
<!-- pseudonymiser -->
<g id="node19" class="node">
<title>pseudonymiser</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2970.2,-2426 2650.16,-2426 2650.16,-2246 2970.2,-2246 2970.2,-2426"/>
<text xml:space="preserve" text-anchor="start" x="2709.04" y="-2366.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">HMAC Pseudonymiser</text>
<text xml:space="preserve" text-anchor="start" x="2722" y="-2345.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/pseudo.py</text>
<text xml:space="preserve" text-anchor="start" x="2684.72" y="-2324.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Irreversibly hashes hospital MRN with</text>
<text xml:space="preserve" text-anchor="start" x="2666.78" y="-2306.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">PSEUDONYM_KEY into pseudonym_map;</text>
<text xml:space="preserve" text-anchor="start" x="2685.12" y="-2288.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">strips direct identifiers before storage.</text>
</g>
<!-- auditchain -->
<g id="node20" class="node">
<title>auditchain</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2970.2,-3268 2650.16,-3268 2650.16,-3088 2970.2,-3088 2970.2,-3268"/>
<text xml:space="preserve" text-anchor="start" x="2684.56" y="-3217.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Service</text>
<text xml:space="preserve" text-anchor="start" x="2748.38" y="-3196.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="2699.5" y="-3175.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Computes SHA&#45;256(prev_hash +</text>
<text xml:space="preserve" text-anchor="start" x="2736.8" y="-3157.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">canonical_json) under</text>
<text xml:space="preserve" text-anchor="start" x="2674.7" y="-3139.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock; verifies full chain</text>
<text xml:space="preserve" text-anchor="start" x="2701.36" y="-3121.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">and writes external head anchor.</text>
</g>
<!-- dblayer -->
<g id="node21" class="node">
<title>dblayer</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3635.24,-2736 3315.2,-2736 3315.2,-2556 3635.24,-2556 3635.24,-2736"/>
<text xml:space="preserve" text-anchor="start" x="3339.05" y="-2676.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Database Access &amp; Migrations</text>
<text xml:space="preserve" text-anchor="start" x="3335.03" y="-2655.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/db.py · devpg.py · migrations/*.sql</text>
<text xml:space="preserve" text-anchor="start" x="3341.81" y="-2634.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">psycopg connection pool (least&#45;privilege</text>
<text xml:space="preserve" text-anchor="start" x="3337.66" y="-2616.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">yammic_app role), SQL migration runner,</text>
<text xml:space="preserve" text-anchor="start" x="3363.9" y="-2598.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">and embedded Postgres fallback.</text>
</g>
<!-- auditstore -->
<g id="node22" class="node">
<title>auditstore</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M4152.28,-2284.64C4152.28,-2293.67 4080.56,-2301 3992.26,-2301 3903.96,-2301 3832.24,-2293.67 3832.24,-2284.64 3832.24,-2284.64 3832.24,-2137.36 3832.24,-2137.36 3832.24,-2128.33 3903.96,-2121 3992.26,-2121 4080.56,-2121 4152.28,-2128.33 4152.28,-2137.36 4152.28,-2137.36 4152.28,-2284.64 4152.28,-2284.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M4152.28,-2284.64C4152.28,-2275.61 4080.56,-2268.27 3992.26,-2268.27 3903.96,-2268.27 3832.24,-2275.61 3832.24,-2284.64"/>
<text xml:space="preserve" text-anchor="start" x="3851.62" y="-2250.8" font-family="Arial" font-size="20.00" fill="#fafafa">Append&#45;Only Audit Chain Table</text>
<text xml:space="preserve" text-anchor="start" x="3893.45" y="-2229.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">audit_event + immutability triggers</text>
<text xml:space="preserve" text-anchor="start" x="3889.7" y="-2208.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">SHA&#45;256 hash&#45;chained ledger;</text>
<text xml:space="preserve" text-anchor="start" x="3918.48" y="-2190.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">PostgreSQL BEFORE</text>
<text xml:space="preserve" text-anchor="start" x="3860.57" y="-2172.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">UPDATE/DELETE/TRUNCATE triggers</text>
<text xml:space="preserve" text-anchor="start" x="3923.49" y="-2154.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">enforce immutability.</text>
</g>
<!-- clinicaloperationaldb -->
<g id="node23" class="node">
<title>clinicaloperationaldb</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M4152.28,-2574.64C4152.28,-2583.67 4080.56,-2591 3992.26,-2591 3903.96,-2591 3832.24,-2583.67 3832.24,-2574.64 3832.24,-2574.64 3832.24,-2427.36 3832.24,-2427.36 3832.24,-2418.33 3903.96,-2411 3992.26,-2411 4080.56,-2411 4152.28,-2418.33 4152.28,-2427.36 4152.28,-2427.36 4152.28,-2574.64 4152.28,-2574.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M4152.28,-2574.64C4152.28,-2565.61 4080.56,-2558.27 3992.26,-2558.27 3903.96,-2558.27 3832.24,-2565.61 3832.24,-2574.64"/>
<text xml:space="preserve" text-anchor="start" x="3912.21" y="-2543.8" font-family="Arial" font-size="20.00" fill="#fafafa">Operational Study</text>
<text xml:space="preserve" text-anchor="start" x="3923.91" y="-2519.8" font-family="Arial" font-size="20.00" fill="#fafafa">&amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="3852.08" y="-2498.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</text>
<text xml:space="preserve" text-anchor="start" x="3868.46" y="-2477.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Pseudonymised cohort, visits, source</text>
<text xml:space="preserve" text-anchor="start" x="3862.21" y="-2459.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">documents, verified eCRF values, SDV</text>
<text xml:space="preserve" text-anchor="start" x="3914.29" y="-2441.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">flags, and data queries.</text>
</g>
<!-- aiextractiondb -->
<g id="node24" class="node">
<title>aiextractiondb</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M4152.28,-1994.64C4152.28,-2003.67 4080.56,-2011 3992.26,-2011 3903.96,-2011 3832.24,-2003.67 3832.24,-1994.64 3832.24,-1994.64 3832.24,-1847.36 3832.24,-1847.36 3832.24,-1838.33 3903.96,-1831 3992.26,-1831 4080.56,-1831 4152.28,-1838.33 4152.28,-1847.36 4152.28,-1847.36 4152.28,-1994.64 4152.28,-1994.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M4152.28,-1994.64C4152.28,-1985.61 4080.56,-1978.27 3992.26,-1978.27 3903.96,-1978.27 3832.24,-1985.61 3832.24,-1994.64"/>
<text xml:space="preserve" text-anchor="start" x="3878.88" y="-1960.8" font-family="Arial" font-size="20.00" fill="#fafafa">AI Runs &amp; Review Tables</text>
<text xml:space="preserve" text-anchor="start" x="3869.42" y="-1939.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">extraction_run, extraction, review_decision</text>
<text xml:space="preserve" text-anchor="start" x="3875.53" y="-1918.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Queued/completed extraction runs,</text>
<text xml:space="preserve" text-anchor="start" x="3872.6" y="-1900.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">proposed/abstained extractions with</text>
<text xml:space="preserve" text-anchor="start" x="3868.84" y="-1882.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">evidence spans, and human decision</text>
<text xml:space="preserve" text-anchor="start" x="3968.09" y="-1864.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">history.</text>
</g>
<!-- ingeststore -->
<g id="node25" class="node">
<title>ingeststore</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M4152.28,-2864.64C4152.28,-2873.67 4080.56,-2881 3992.26,-2881 3903.96,-2881 3832.24,-2873.67 3832.24,-2864.64 3832.24,-2864.64 3832.24,-2717.36 3832.24,-2717.36 3832.24,-2708.33 3903.96,-2701 3992.26,-2701 4080.56,-2701 4152.28,-2708.33 4152.28,-2717.36 4152.28,-2717.36 4152.28,-2864.64 4152.28,-2864.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M4152.28,-2864.64C4152.28,-2855.61 4080.56,-2848.27 3992.26,-2848.27 3903.96,-2848.27 3832.24,-2855.61 3832.24,-2864.64"/>
<text xml:space="preserve" text-anchor="start" x="3929.46" y="-2833.8" font-family="Arial" font-size="20.00" fill="#fafafa">FHIR Ingest &amp;</text>
<text xml:space="preserve" text-anchor="start" x="3906.66" y="-2809.8" font-family="Arial" font-size="20.00" fill="#fafafa">Pseudonym Tables</text>
<text xml:space="preserve" text-anchor="start" x="3873.03" y="-2788.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">fhir_sync_run, pseudonym_map, fhir_fact</text>
<text xml:space="preserve" text-anchor="start" x="3862.23" y="-2767.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Sync run telemetry, keyed MRN HMAC</text>
<text xml:space="preserve" text-anchor="start" x="3851.77" y="-2749.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">map (unreadable via API), and normalized</text>
<text xml:space="preserve" text-anchor="start" x="3954.76" y="-2731.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">FHIR facts.</text>
</g>
<!-- ollama -->
<g id="node26" class="node">
<title>ollama</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2317.16,-180 1997.12,-180 1997.12,0 2317.16,0 2317.16,-180"/>
<text xml:space="preserve" text-anchor="start" x="2036.53" y="-120.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="2015.53" y="-99.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="2031.24" y="-78.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Self&#45;hosted local open&#45;weight LLM for</text>
<text xml:space="preserve" text-anchor="start" x="2045.85" y="-60.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">JSON&#45;schema constrained eCRF</text>
<text xml:space="preserve" text-anchor="start" x="2019.57" y="-42.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">extraction. Zero data leaves the machine.</text>
</g>
<!-- hapifhir -->
<g id="node27" class="node">
<title>hapifhir</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3635.24,-1079 3315.2,-1079 3315.2,-899 3635.24,-899 3635.24,-1079"/>
<text xml:space="preserve" text-anchor="start" x="3377.98" y="-1028.8" font-family="Arial" font-size="20.00" fill="#eff6ff">HAPI FHIR R4 Server</text>
<text xml:space="preserve" text-anchor="start" x="3369.02" y="-1007.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</text>
<text xml:space="preserve" text-anchor="start" x="3361.01" y="-986.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Local FHIR R4 server seeded with</text>
<text xml:space="preserve" text-anchor="start" x="3367.67" y="-968.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">synthetic oncology patients (fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3332.24" y="-950.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">seed/load.py) for live ingest sync and FHIR</text>
<text xml:space="preserve" text-anchor="start" x="3408.51" y="-932.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Bundle export push.</text>
</g>
<!-- externaledc -->
<g id="node28" class="node">
<title>externaledc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3635.24,-4129 3315.2,-4129 3315.2,-3949 3635.24,-3949 3635.24,-4129"/>
<text xml:space="preserve" text-anchor="start" x="3409.09" y="-4081.8" font-family="Arial" font-size="20.00" fill="#f8fafc">External EDC /</text>
<text xml:space="preserve" text-anchor="start" x="3377.95" y="-4057.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Regulatory Consumer</text>
<text xml:space="preserve" text-anchor="start" x="3353.85" y="-4036.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</text>
<text xml:space="preserve" text-anchor="start" x="3342.25" y="-4015.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Downstream sponsor EDC or regulatory</text>
<text xml:space="preserve" text-anchor="start" x="3346.84" y="-3997.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">review system consuming verified&#45;only</text>
<text xml:space="preserve" text-anchor="start" x="3344.33" y="-3979.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports (never unverified AI proposals).</text>
</g>
<!-- auditanchor -->
<g id="node29" class="node">
<title>auditanchor</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M3635.24,-3822.64C3635.24,-3831.67 3563.52,-3839 3475.22,-3839 3386.92,-3839 3315.2,-3831.67 3315.2,-3822.64 3315.2,-3822.64 3315.2,-3675.36 3315.2,-3675.36 3315.2,-3666.33 3386.92,-3659 3475.22,-3659 3563.52,-3659 3635.24,-3666.33 3635.24,-3675.36 3635.24,-3675.36 3635.24,-3822.64 3635.24,-3822.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M3635.24,-3822.64C3635.24,-3813.61 3563.52,-3806.27 3475.22,-3806.27 3386.92,-3806.27 3315.2,-3813.61 3315.2,-3822.64"/>
<text xml:space="preserve" text-anchor="start" x="3351.82" y="-3779.8" font-family="Arial" font-size="20.00" fill="#fafafa">External Audit Head Anchor</text>
<text xml:space="preserve" text-anchor="start" x="3416.32" y="-3758.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">ops/audit&#45;anchor.log</text>
<text xml:space="preserve" text-anchor="start" x="3357.22" y="-3737.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Off&#45;database head&#45;hash anchor log</text>
<text xml:space="preserve" text-anchor="start" x="3348.88" y="-3719.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">enabling detection of tail truncation on</text>
<text xml:space="preserve" text-anchor="start" x="3434.35" y="-3701.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">audit_event.</text>
</g>
<!-- apiclient&#45;&gt;fastapiapp -->
<g id="edge1" class="edge">
<title>apiclient&#45;&gt;fastapiapp</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M359.94,-2215C458.4,-2215 584.75,-2215 685.04,-2215"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="684.75,-2217.63 692.25,-2215 684.75,-2212.38 684.75,-2217.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="420.04,-2215 420.04,-2240 635.04,-2240 635.04,-2215 420.04,-2215"/>
<text xml:space="preserve" text-anchor="start" x="420.04" y="-2226" font-family="Arial" font-size="14.00" fill="#eff5fd">REST &amp; SSE over localhost:8000</text>
</g>
<!-- workerservice&#45;&gt;apibridge -->
<g id="edge2" class="edge">
<title>workerservice&#45;&gt;apibridge</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1014.95,-743.37C1106.82,-785.79 1222.35,-839.14 1315.78,-882.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1314.67,-884.65 1322.57,-885.42 1316.87,-879.89 1314.67,-884.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1075.08,-857.92 1075.08,-882.92 1265.08,-882.92 1265.08,-857.92 1075.08,-857.92"/>
<text xml:space="preserve" text-anchor="start" x="1075.08" y="-868.92" font-family="Arial" font-size="14.00" fill="#c9c9c9">polls runs &amp; posts proposals</text>
</g>
<!-- workerservice&#45;&gt;ollamaprovider -->
<g id="edge3" class="edge">
<title>workerservice&#45;&gt;ollamaprovider</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1014.95,-596.63C1106.82,-554.21 1222.35,-500.86 1315.78,-457.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1316.87,-460.11 1322.57,-454.58 1314.67,-455.35 1316.87,-460.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1079.58,-567.92 1079.58,-592.92 1260.58,-592.92 1260.58,-567.92 1079.58,-567.92"/>
<text xml:space="preserve" text-anchor="start" x="1079.58" y="-578.92" font-family="Arial" font-size="14.00" fill="#c9c9c9">invokes live LLM extraction</text>
</g>
<!-- workerservice&#45;&gt;rulesprovider -->
<g id="edge4" class="edge">
<title>workerservice&#45;&gt;rulesprovider</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1014.95,-670C1106.54,-670 1221.65,-670 1314.93,-670"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1314.8,-672.63 1322.3,-670 1314.8,-667.38 1314.8,-672.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1089.08,-670 1089.08,-712 1251.08,-712 1251.08,-670 1089.08,-670"/>
<text xml:space="preserve" text-anchor="start" x="1089.08" y="-698" font-family="Arial" font-size="14.00" fill="#c9c9c9">falls back /</text>
<text xml:space="preserve" text-anchor="start" x="1089.08" y="-681.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">deterministic extraction</text>
</g>
<!-- apibridge&#45;&gt;coreroutes -->
<g id="edge5" class="edge">
<title>apibridge&#45;&gt;coreroutes</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M1601.22,-1049.79C1616.52,-1063.36 1631.58,-1077.64 1645.12,-1092 1828.78,-1286.79 2005.11,-1548.42 2094.81,-1688.56"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="2092.45,-1689.75 2098.69,-1694.65 2096.87,-1686.92 2092.45,-1689.75"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1715.62,-1439.05 1715.62,-1481.05 1926.62,-1481.05 1926.62,-1439.05 1715.62,-1439.05"/>
<text xml:space="preserve" text-anchor="start" x="1715.62" y="-1467.05" font-family="Arial" font-size="14.00" fill="#eff5fd">GET /runs, GET /documents,</text>
<text xml:space="preserve" text-anchor="start" x="1715.62" y="-1450.25" font-family="Arial" font-size="14.00" fill="#eff5fd">PATCH /runs, POST /extractions</text>
</g>
<!-- ollamaprovider&#45;&gt;promptregistry -->
<g id="edge6" class="edge">
<title>ollamaprovider&#45;&gt;promptregistry</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1644.9,-378.38C1665.17,-378.22 1685.63,-378.09 1705.12,-378 1808.23,-377.53 1834.01,-377.53 1937.12,-378 1953.26,-378.07 1970.07,-378.18 1986.88,-378.3"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1986.79,-380.92 1994.31,-378.36 1986.83,-375.68 1986.79,-380.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1749.62,-378 1749.62,-420 1892.62,-420 1892.62,-378 1749.62,-378"/>
<text xml:space="preserve" text-anchor="start" x="1749.62" y="-406" font-family="Arial" font-size="14.00" fill="#c9c9c9">loads pinned prompt</text>
<text xml:space="preserve" text-anchor="start" x="1749.62" y="-389.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">&amp; SHA&#45;256 tag</text>
</g>
<!-- ollamaprovider&#45;&gt;spanverifier -->
<g id="edge8" class="edge">
<title>ollamaprovider&#45;&gt;spanverifier</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1585.33,-469.67C1605.23,-487.88 1625.92,-506.97 1645.12,-525 1672.16,-550.39 1674.22,-562.49 1705.12,-583 1798.53,-644.99 1857.04,-603.54 1937.12,-682 1983.44,-727.38 1959.04,-762.51 1997.12,-815 2009.19,-831.63 2023.41,-847.81 2038.3,-862.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2036.36,-864.73 2043.52,-868.18 2040.07,-861.02 2036.36,-864.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1705.12,-682 1705.12,-707 1937.12,-707 1937.12,-682 1705.12,-682"/>
<text xml:space="preserve" text-anchor="start" x="1705.12" y="-693" font-family="Arial" font-size="14.00" fill="#c9c9c9">verifies quote offsets in source text</text>
</g>
<!-- ollamaprovider&#45;&gt;terminologymapper -->
<g id="edge9" class="edge">
<title>ollamaprovider&#45;&gt;terminologymapper</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1644.98,-429.11C1732.71,-458.18 1842.7,-497.91 1937.12,-542 1958.42,-551.95 1980.36,-563.31 2001.74,-575.07"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2000.39,-577.32 2008.22,-578.66 2002.94,-572.73 2000.39,-577.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1716.12,-542 1716.12,-567 1926.12,-567 1926.12,-542 1716.12,-542"/>
<text xml:space="preserve" text-anchor="start" x="1716.12" y="-553" font-family="Arial" font-size="14.00" fill="#c9c9c9">assigns proposed clinical codes</text>
</g>
<!-- ollamaprovider&#45;&gt;ollama -->
<g id="edge7" class="edge">
<title>ollamaprovider&#45;&gt;ollama</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="5,2" d="M1644.89,-311.27C1748.2,-266.56 1882.75,-208.32 1987.89,-162.82"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="1988.71,-165.33 1994.55,-159.94 1986.63,-160.51 1988.71,-165.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1745.62,-277.92 1745.62,-319.92 1896.62,-319.92 1896.62,-277.92 1745.62,-277.92"/>
<text xml:space="preserve" text-anchor="start" x="1745.62" y="-305.92" font-family="Arial" font-size="14.00" fill="#cbd0fd">POST /api/chat</text>
<text xml:space="preserve" text-anchor="start" x="1745.62" y="-289.12" font-family="Arial" font-size="14.00" fill="#cbd0fd">(qwen2.5:7b&#45;instruct)</text>
</g>
<!-- rulesprovider&#45;&gt;spanverifier -->
<g id="edge10" class="edge">
<title>rulesprovider&#45;&gt;spanverifier</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1645.1,-755.3C1665.15,-765.3 1685.5,-775.1 1705.12,-784 1797.06,-825.72 1902.02,-867.04 1987.54,-899.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1986.56,-901.58 1994.51,-901.75 1988.4,-896.67 1986.56,-901.58"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1705.12,-879.89 1705.12,-904.89 1937.12,-904.89 1937.12,-879.89 1705.12,-879.89"/>
<text xml:space="preserve" text-anchor="start" x="1705.12" y="-890.89" font-family="Arial" font-size="14.00" fill="#c9c9c9">verifies quote offsets in source text</text>
</g>
<!-- rulesprovider&#45;&gt;terminologymapper -->
<g id="edge11" class="edge">
<title>rulesprovider&#45;&gt;terminologymapper</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1644.99,-713.1C1665.1,-717.18 1685.5,-720.66 1705.12,-723 1807.51,-735.21 1834.73,-735.21 1937.12,-723 1953.52,-721.04 1970.47,-718.29 1987.33,-715.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1987.43,-717.72 1994.28,-713.69 1986.41,-712.57 1987.43,-717.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1716.12,-732.16 1716.12,-757.16 1926.12,-757.16 1926.12,-732.16 1716.12,-732.16"/>
<text xml:space="preserve" text-anchor="start" x="1716.12" y="-743.16" font-family="Arial" font-size="14.00" fill="#c9c9c9">assigns proposed clinical codes</text>
</g>
<!-- fastapiapp&#45;&gt;coreroutes -->
<g id="edge12" class="edge">
<title>fastapiapp&#45;&gt;coreroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1014.82,-2162.73C1261.6,-2081.49 1735.05,-1925.63 1987.64,-1842.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1988.1,-1845.09 1994.4,-1840.25 1986.45,-1840.1 1988.1,-1845.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1455.1,-2057.47 1455.1,-2082.47 1515.1,-2082.47 1515.1,-2057.47 1455.1,-2057.47"/>
<text xml:space="preserve" text-anchor="start" x="1455.1" y="-2068.47" font-family="Arial" font-size="14.00" fill="#c9c9c9">mounts</text>
</g>
<!-- fastapiapp&#45;&gt;airoutes -->
<g id="edge13" class="edge">
<title>fastapiapp&#45;&gt;airoutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1014.82,-2198.15C1261.36,-2171.98 1734.11,-2121.8 1986.89,-2094.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1987.08,-2097.58 1994.26,-2094.18 1986.53,-2092.36 1987.08,-2097.58"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1455.1,-2164.21 1455.1,-2189.21 1515.1,-2189.21 1515.1,-2164.21 1455.1,-2164.21"/>
<text xml:space="preserve" text-anchor="start" x="1455.1" y="-2175.21" font-family="Arial" font-size="14.00" fill="#c9c9c9">mounts</text>
</g>
<!-- fastapiapp&#45;&gt;ingestroutes -->
<g id="edge14" class="edge">
<title>fastapiapp&#45;&gt;ingestroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1014.95,-2251.68C1106.63,-2272.85 1221.88,-2299.46 1315.21,-2321.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1314.48,-2323.53 1322.37,-2322.66 1315.66,-2318.42 1314.48,-2323.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1140.08,-2308.96 1140.08,-2333.96 1200.08,-2333.96 1200.08,-2308.96 1140.08,-2308.96"/>
<text xml:space="preserve" text-anchor="start" x="1140.08" y="-2319.96" font-family="Arial" font-size="14.00" fill="#c9c9c9">mounts</text>
</g>
<!-- fastapiapp&#45;&gt;exportroutes -->
<g id="edge15" class="edge">
<title>fastapiapp&#45;&gt;exportroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M968.88,-2304.99C1212.39,-2499.22 1785.41,-2956.29 2035.67,-3155.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2033.84,-3157.8 2041.34,-3160.43 2037.11,-3153.7 2033.84,-3157.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1455.1,-2836.59 1455.1,-2861.59 1515.1,-2861.59 1515.1,-2836.59 1455.1,-2836.59"/>
<text xml:space="preserve" text-anchor="start" x="1455.1" y="-2847.59" font-family="Arial" font-size="14.00" fill="#c9c9c9">mounts</text>
</g>
<!-- coreroutes&#45;&gt;schemas -->
<g id="edge16" class="edge">
<title>coreroutes&#45;&gt;schemas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2215.14,-1697.3C2255.56,-1638.3 2313.72,-1561.94 2377.16,-1506 2456.26,-1436.25 2556.95,-1375.08 2641.22,-1329.93"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2642.31,-1332.33 2647.7,-1326.49 2639.84,-1327.7 2642.31,-1332.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2383.16,-1506 2383.16,-1531 2584.16,-1531 2584.16,-1506 2383.16,-1506"/>
<text xml:space="preserve" text-anchor="start" x="2383.16" y="-1517" font-family="Arial" font-size="14.00" fill="#c9c9c9">validates camelCase payloads</text>
</g>
<!-- coreroutes&#45;&gt;securityauth -->
<g id="edge17" class="edge">
<title>coreroutes&#45;&gt;securityauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2316.99,-1850.19C2415.08,-1889.22 2540.82,-1939.24 2640.66,-1978.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2639.49,-1981.32 2647.42,-1981.65 2641.43,-1976.44 2639.49,-1981.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2408.66,-1954.83 2408.66,-1979.83 2558.66,-1979.83 2558.66,-1954.83 2408.66,-1954.83"/>
<text xml:space="preserve" text-anchor="start" x="2408.66" y="-1965.83" font-family="Arial" font-size="14.00" fill="#c9c9c9">enforces JWT &amp; RBAC</text>
</g>
<!-- coreroutes&#45;&gt;auditchain -->
<g id="edge18" class="edge">
<title>coreroutes&#45;&gt;auditchain</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2313.72,-1876.79C2331.01,-1892.99 2346.28,-1911.4 2357.16,-1932 2391.26,-1996.58 2343.34,-2524.27 2377.16,-2589 2431.75,-2693.47 2526.59,-2647.75 2590.16,-2747 2660.21,-2856.37 2585.72,-2920.23 2650.16,-3033 2659.79,-3049.85 2672.06,-3065.83 2685.5,-3080.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2683.51,-3082.33 2690.56,-3086.01 2687.35,-3078.74 2683.51,-3082.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2377.16,-2747 2377.16,-2772 2590.16,-2772 2590.16,-2747 2377.16,-2747"/>
<text xml:space="preserve" text-anchor="start" x="2377.16" y="-2758" font-family="Arial" font-size="14.00" fill="#c9c9c9">appends human/AI audit events</text>
</g>
<!-- coreroutes&#45;&gt;dblayer -->
<g id="edge19" class="edge">
<title>coreroutes&#45;&gt;dblayer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2317.15,-1743.57C2562.59,-1687.37 3029,-1625.89 3255.2,-1895 3415.85,-2086.13 3458.72,-2390.04 3470.12,-2546.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3467.47,-2545.94 3470.61,-2553.23 3472.71,-2545.57 3467.47,-2545.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2740.68,-1721.79 2740.68,-1763.79 2879.68,-1763.79 2879.68,-1721.79 2740.68,-1721.79"/>
<text xml:space="preserve" text-anchor="start" x="2740.68" y="-1749.79" font-family="Arial" font-size="14.00" fill="#c9c9c9">reads/writes clinical</text>
<text xml:space="preserve" text-anchor="start" x="2740.68" y="-1732.99" font-family="Arial" font-size="14.00" fill="#c9c9c9">&amp; review tables</text>
</g>
<!-- airoutes&#45;&gt;securityauth -->
<g id="edge20" class="edge">
<title>airoutes&#45;&gt;securityauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2316.99,-2069.44C2414.78,-2064.78 2540.06,-2058.81 2639.75,-2054.07"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2639.85,-2056.69 2647.21,-2053.71 2639.6,-2051.45 2639.85,-2056.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2408.66,-2066.09 2408.66,-2091.09 2558.66,-2091.09 2558.66,-2066.09 2408.66,-2066.09"/>
<text xml:space="preserve" text-anchor="start" x="2408.66" y="-2077.09" font-family="Arial" font-size="14.00" fill="#c9c9c9">enforces JWT &amp; RBAC</text>
</g>
<!-- airoutes&#45;&gt;dblayer -->
<g id="edge21" class="edge">
<title>airoutes&#45;&gt;dblayer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2307.32,-1987.03C2326.17,-1970.63 2343.57,-1952.23 2357.16,-1932 2377.84,-1901.22 2347.97,-1873.86 2377.16,-1851 2443.34,-1799.18 2879.22,-1822.88 2970.2,-1876 3230.92,-2028.22 3381.35,-2375.23 3442.27,-2546.55"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3439.74,-2547.27 3444.71,-2553.47 3444.69,-2545.52 3439.74,-2547.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2710.68,-1876 2710.68,-1901 2909.68,-1901 2909.68,-1876 2710.68,-1876"/>
<text xml:space="preserve" text-anchor="start" x="2710.68" y="-1887" font-family="Arial" font-size="14.00" fill="#c9c9c9">queues &amp; lists extraction runs</text>
</g>
<!-- ingestroutes&#45;&gt;fhirsync -->
<g id="edge22" class="edge">
<title>ingestroutes&#45;&gt;fhirsync</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1644.89,-2427.78C1748.2,-2471.87 1882.75,-2529.31 1987.89,-2574.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1986.62,-2576.5 1994.55,-2577.03 1988.68,-2571.67 1986.62,-2576.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1757.12,-2545.33 1757.12,-2570.33 1885.12,-2570.33 1885.12,-2545.33 1757.12,-2545.33"/>
<text xml:space="preserve" text-anchor="start" x="1757.12" y="-2556.33" font-family="Arial" font-size="14.00" fill="#c9c9c9">triggers FHIR sync</text>
</g>
<!-- ingestroutes&#45;&gt;securityauth -->
<g id="edge23" class="edge">
<title>ingestroutes&#45;&gt;securityauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1644.8,-2345.18C1821.05,-2326.35 2112.92,-2288.08 2357.16,-2222 2453.24,-2196.01 2556.96,-2156.5 2640.78,-2121.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2641.68,-2123.96 2647.59,-2118.64 2639.65,-2119.12 2641.68,-2123.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2082.14,-2296.95 2082.14,-2321.95 2232.14,-2321.95 2232.14,-2296.95 2082.14,-2296.95"/>
<text xml:space="preserve" text-anchor="start" x="2082.14" y="-2307.95" font-family="Arial" font-size="14.00" fill="#c9c9c9">enforces JWT &amp; RBAC</text>
</g>
<!-- exportroutes&#45;&gt;securityauth -->
<g id="edge24" class="edge">
<title>exportroutes&#45;&gt;securityauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2231.74,-3162.12C2271.49,-3117.52 2323.36,-3065.16 2377.16,-3027 2462.31,-2966.6 2530.49,-3013.66 2590.16,-2928 2684.09,-2793.17 2577.75,-2338.5 2650.16,-2191 2658.5,-2174.01 2669.77,-2158.06 2682.48,-2143.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2684.17,-2145.46 2687.23,-2138.12 2680.27,-2141.95 2684.17,-2145.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2408.66,-3027 2408.66,-3052 2558.66,-3052 2558.66,-3027 2408.66,-3027"/>
<text xml:space="preserve" text-anchor="start" x="2408.66" y="-3038" font-family="Arial" font-size="14.00" fill="#c9c9c9">enforces JWT &amp; RBAC</text>
</g>
<!-- exportroutes&#45;&gt;odmexporter -->
<g id="edge25" class="edge">
<title>exportroutes&#45;&gt;odmexporter</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2316.99,-3304.7C2414.98,-3337.21 2540.57,-3378.88 2640.36,-3411.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2639.42,-3414.44 2647.36,-3414.31 2641.07,-3409.46 2639.42,-3414.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2414.16,-3391.97 2414.16,-3416.97 2553.16,-3416.97 2553.16,-3391.97 2414.16,-3391.97"/>
<text xml:space="preserve" text-anchor="start" x="2414.16" y="-3402.97" font-family="Arial" font-size="14.00" fill="#c9c9c9">generates ODM XML</text>
</g>
<!-- exportroutes&#45;&gt;fhirexporter -->
<g id="edge26" class="edge">
<title>exportroutes&#45;&gt;fhirexporter</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2317.13,-3189.8C2419.4,-3148.73 2541.89,-3097.28 2590.16,-3068 2629.58,-3044.09 2669.47,-3013.58 2704.21,-2984.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2705.65,-2986.72 2709.69,-2979.88 2702.26,-2982.71 2705.65,-2986.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2404.16,-3161.05 2404.16,-3186.05 2563.16,-3186.05 2563.16,-3161.05 2404.16,-3161.05"/>
<text xml:space="preserve" text-anchor="start" x="2404.16" y="-3172.05" font-family="Arial" font-size="14.00" fill="#c9c9c9">generates FHIR Bundle</text>
</g>
<!-- exportroutes&#45;&gt;auditchain -->
<g id="edge27" class="edge">
<title>exportroutes&#45;&gt;auditchain</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2317.04,-3237.14C2398.74,-3229.17 2499.86,-3218.78 2590.16,-3208 2606.26,-3206.08 2623,-3203.97 2639.74,-3201.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2640.06,-3204.41 2647.16,-3200.83 2639.38,-3199.2 2640.06,-3204.41"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2420.16,-3231.12 2420.16,-3256.12 2547.16,-3256.12 2547.16,-3231.12 2420.16,-3231.12"/>
<text xml:space="preserve" text-anchor="start" x="2420.16" y="-3242.12" font-family="Arial" font-size="14.00" fill="#c9c9c9">logs export events</text>
</g>
<!-- fhirsync&#45;&gt;pseudonymiser -->
<g id="edge28" class="edge">
<title>fhirsync&#45;&gt;pseudonymiser</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2316.99,-2570.36C2415.18,-2523.61 2541.08,-2463.66 2640.96,-2416.1"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2641.86,-2418.58 2647.5,-2412.98 2639.6,-2413.84 2641.86,-2418.58"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2384.66,-2536.88 2384.66,-2561.88 2582.66,-2561.88 2582.66,-2536.88 2384.66,-2536.88"/>
<text xml:space="preserve" text-anchor="start" x="2384.66" y="-2547.88" font-family="Arial" font-size="14.00" fill="#c9c9c9">pseudonymises hospital MRN</text>
</g>
<!-- fhirsync&#45;&gt;auditchain -->
<g id="edge29" class="edge">
<title>fhirsync&#45;&gt;auditchain</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2290.39,-2735.96C2318.58,-2753.94 2348.51,-2772.16 2377.16,-2788 2468.51,-2838.52 2518.03,-2811.54 2590.16,-2887 2638.63,-2937.71 2609.93,-2975.53 2650.16,-3033 2661.85,-3049.7 2675.78,-3065.87 2690.47,-3080.98"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2688.46,-3082.68 2695.6,-3086.16 2692.19,-3078.98 2688.46,-3082.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2398.66,-2887 2398.66,-2912 2568.66,-2912 2568.66,-2887 2398.66,-2887"/>
<text xml:space="preserve" text-anchor="start" x="2398.66" y="-2898" font-family="Arial" font-size="14.00" fill="#c9c9c9">logs sync &amp; ingest events</text>
</g>
<!-- fhirsync&#45;&gt;dblayer -->
<g id="edge31" class="edge">
<title>fhirsync&#45;&gt;dblayer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2316.89,-2646C2566.56,-2646 3048.85,-2646 3304.9,-2646"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3304.89,-2648.63 3312.39,-2646 3304.89,-2643.38 3304.89,-2648.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2715.68,-2646 2715.68,-2688 2904.68,-2688 2904.68,-2646 2715.68,-2646"/>
<text xml:space="preserve" text-anchor="start" x="2715.68" y="-2674" font-family="Arial" font-size="14.00" fill="#c9c9c9">stores fhir_fact,</text>
<text xml:space="preserve" text-anchor="start" x="2715.68" y="-2657.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">source_document, sync_run</text>
</g>
<!-- fhirsync&#45;&gt;hapifhir -->
<g id="edge30" class="edge">
<title>fhirsync&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2238.22,-2556.27C2282.37,-2500.77 2333.02,-2425.67 2357.16,-2349 2390.91,-2241.83 2333.42,-1441.49 2377.16,-1338 2444.33,-1179.07 2494.03,-1135.43 2650.16,-1062 2859.68,-963.46 3132.1,-960.08 3305.11,-971.08"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3304.91,-973.7 3312.57,-971.58 3305.26,-968.46 3304.91,-973.7"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2697.68,-1062 2697.68,-1104 2922.68,-1104 2922.68,-1062 2697.68,-1062"/>
<text xml:space="preserve" text-anchor="start" x="2697.68" y="-1090" font-family="Arial" font-size="14.00" fill="#bbfcd3">GET Patient, Condition,</text>
<text xml:space="preserve" text-anchor="start" x="2697.68" y="-1073.2" font-family="Arial" font-size="14.00" fill="#bbfcd3">Observation, DocumentReference</text>
</g>
<!-- odmexporter&#45;&gt;dblayer -->
<g id="edge33" class="edge">
<title>odmexporter&#45;&gt;dblayer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2914.3,-3378.16C2933.38,-3360.38 2952.77,-3341.48 2970.2,-3323 3148.79,-3133.6 3322.24,-2881.04 3411.68,-2744.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3413.63,-2746 3415.53,-2738.29 3409.23,-2743.13 3413.63,-2746"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3039.2,-3255.25 3039.2,-3280.25 3246.2,-3280.25 3246.2,-3255.25 3039.2,-3255.25"/>
<text xml:space="preserve" text-anchor="start" x="3039.2" y="-3266.25" font-family="Arial" font-size="14.00" fill="#c9c9c9">queries verified ecrf_value only</text>
</g>
<!-- odmexporter&#45;&gt;externaledc -->
<g id="edge32" class="edge">
<title>odmexporter&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2854.29,-3557.8C2892.6,-3630.38 2954.23,-3731.56 3030.2,-3801 3110.32,-3874.23 3217.11,-3932.4 3305.89,-3972.89"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3304.57,-3975.18 3312.48,-3975.88 3306.73,-3970.39 3304.57,-3975.18"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3033.2,-3944.18 3033.2,-3969.18 3252.2,-3969.18 3252.2,-3944.18 3033.2,-3944.18"/>
<text xml:space="preserve" text-anchor="start" x="3033.2" y="-3955.18" font-family="Arial" font-size="14.00" fill="#bbfcd3">CDISC ODM 1.3.2 XML download</text>
</g>
<!-- fhirexporter&#45;&gt;dblayer -->
<g id="edge35" class="edge">
<title>fhirexporter&#45;&gt;dblayer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2969.92,-2803.33C2989.96,-2793.89 3010.39,-2784.87 3030.2,-2777 3119.12,-2741.69 3221.35,-2710.9 3305.28,-2688.05"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3305.95,-2690.59 3312.5,-2686.09 3304.58,-2685.52 3305.95,-2690.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3030.2,-2777 3030.2,-2802 3255.2,-2802 3255.2,-2777 3030.2,-2777"/>
<text xml:space="preserve" text-anchor="start" x="3030.2" y="-2788" font-family="Arial" font-size="14.00" fill="#c9c9c9">queries verified ecrf_value &amp; audit</text>
</g>
<!-- fhirexporter&#45;&gt;hapifhir -->
<g id="edge34" class="edge">
<title>fhirexporter&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2910.45,-2798.08C2933.03,-2773.16 2954.86,-2744.73 2970.2,-2715 3308.37,-2059.66 2897.14,-1699.5 3315.2,-1092 3316.49,-1090.13 3317.82,-1088.28 3319.2,-1086.46"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3320.93,-1088.49 3323.6,-1081.01 3316.85,-1085.2 3320.93,-1088.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3066.2,-2563.11 3066.2,-2605.11 3219.2,-2605.11 3219.2,-2563.11 3066.2,-2563.11"/>
<text xml:space="preserve" text-anchor="start" x="3066.2" y="-2591.11" font-family="Arial" font-size="14.00" fill="#bbfcd3">POST verified FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="3066.2" y="-2574.31" font-family="Arial" font-size="14.00" fill="#bbfcd3">Transaction Bundle</text>
</g>
<!-- auditchain&#45;&gt;dblayer -->
<g id="edge36" class="edge">
<title>auditchain&#45;&gt;dblayer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2919.55,-3088.15C2937.52,-3070.81 2955.17,-3052.08 2970.2,-3033 3004.42,-2989.56 2989.4,-2961.33 3030.2,-2924 3110.8,-2850.25 3162.05,-2882.09 3255.2,-2825 3294.13,-2801.14 3333.66,-2771.01 3368.24,-2742.3"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3369.6,-2744.58 3373.67,-2737.75 3366.23,-2740.55 3369.6,-2744.58"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3039.7,-2924 3039.7,-2949 3245.7,-2949 3245.7,-2924 3039.7,-2924"/>
<text xml:space="preserve" text-anchor="start" x="3039.7" y="-2935" font-family="Arial" font-size="14.00" fill="#c9c9c9">appends &amp; verifies audit_event</text>
</g>
<!-- auditchain&#45;&gt;auditstore -->
<g id="edge38" class="edge">
<title>auditchain&#45;&gt;auditstore</title>
<path fill="none" stroke="#b45309" stroke-width="2" d="M2969.78,-3168.18C3198.06,-3144.24 3609.66,-3061.93 3772.24,-2779 3819.13,-2697.41 3747.6,-2438.85 3792.24,-2356 3803.06,-2335.91 3818.02,-2317.9 3834.93,-2301.97"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="3836.27,-2304.29 3840.05,-2297.3 3832.73,-2300.41 3836.27,-2304.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3400.72,-3097.37 3400.72,-3139.37 3549.72,-3139.37 3549.72,-3097.37 3400.72,-3097.37"/>
<text xml:space="preserve" text-anchor="start" x="3400.72" y="-3125.37" font-family="Arial" font-size="14.00" fill="#ffe0c2">advisory&#45;locked</text>
<text xml:space="preserve" text-anchor="start" x="3400.72" y="-3108.57" font-family="Arial" font-size="14.00" fill="#ffe0c2">INSERT &amp; chain verify</text>
</g>
<!-- auditchain&#45;&gt;auditanchor -->
<g id="edge37" class="edge">
<title>auditchain&#45;&gt;auditanchor</title>
<path fill="none" stroke="#b45309" stroke-width="2" d="M2910.19,-3267.91C2930.1,-3286.1 2950.85,-3305.12 2970.2,-3323 3124.47,-3465.54 3149.73,-3516.62 3315.2,-3646 3319.93,-3649.7 3324.8,-3653.39 3329.75,-3657.07"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="3328.12,-3659.13 3335.73,-3661.44 3331.22,-3654.89 3328.12,-3659.13"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3052.7,-3595.8 3052.7,-3620.8 3232.7,-3620.8 3232.7,-3595.8 3052.7,-3595.8"/>
<text xml:space="preserve" text-anchor="start" x="3052.7" y="-3606.8" font-family="Arial" font-size="14.00" fill="#ffe0c2">appends headHash anchor</text>
</g>
<!-- dblayer&#45;&gt;clinicaloperationaldb -->
<g id="edge40" class="edge">
<title>dblayer&#45;&gt;clinicaloperationaldb</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3634.95,-2601.31C3694.03,-2584.68 3761.28,-2565.75 3821.32,-2548.84"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3821.86,-2551.42 3828.36,-2546.86 3820.43,-2546.37 3821.86,-2551.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3695.24,-2582.18 3695.24,-2607.18 3772.24,-2607.18 3772.24,-2582.18 3695.24,-2582.18"/>
<text xml:space="preserve" text-anchor="start" x="3695.24" y="-2593.18" font-family="Arial" font-size="14.00" fill="#cbd5e1">SQL CRUD</text>
</g>
<!-- dblayer&#45;&gt;aiextractiondb -->
<g id="edge41" class="edge">
<title>dblayer&#45;&gt;aiextractiondb</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3510.42,-2556.19C3559.55,-2435.28 3659.06,-2217.84 3792.24,-2066 3808.66,-2047.27 3827.92,-2029.56 3847.87,-2013.37"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3849.26,-2015.62 3853.48,-2008.89 3845.98,-2011.52 3849.26,-2015.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3695.24,-2180.54 3695.24,-2205.54 3772.24,-2205.54 3772.24,-2180.54 3695.24,-2180.54"/>
<text xml:space="preserve" text-anchor="start" x="3695.24" y="-2191.54" font-family="Arial" font-size="14.00" fill="#cbd5e1">SQL CRUD</text>
</g>
<!-- dblayer&#45;&gt;ingeststore -->
<g id="edge42" class="edge">
<title>dblayer&#45;&gt;ingeststore</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3634.95,-2690.69C3694.03,-2707.32 3761.28,-2726.25 3821.32,-2743.16"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3820.43,-2745.63 3828.36,-2745.14 3821.86,-2740.58 3820.43,-2745.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3695.24,-2727.18 3695.24,-2752.18 3772.24,-2752.18 3772.24,-2727.18 3695.24,-2727.18"/>
<text xml:space="preserve" text-anchor="start" x="3695.24" y="-2738.18" font-family="Arial" font-size="14.00" fill="#cbd5e1">SQL CRUD</text>
</g>
<!-- hapifhir&#45;&gt;auditstore -->
<g id="edge39" class="edge">
<title>hapifhir&#45;&gt;auditstore</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3634.85,-1051.4C3650.38,-1062.89 3664.38,-1076.34 3675.24,-1092 3921.72,-1447.38 3577.33,-1686.02 3787.02,-2056.94"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3784.71,-2058.19 3790.73,-2063.38 3789.26,-2055.57 3784.71,-2058.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3580.69,-1522.68 3580.69,-1564.68 3745.69,-1564.68 3745.69,-1522.68 3580.69,-1522.68"/>
<text xml:space="preserve" text-anchor="start" x="3580.69" y="-1550.68" font-family="Arial" font-size="14.00" fill="#cbd5e1">stores FHIR JPA entities</text>
<text xml:space="preserve" text-anchor="start" x="3580.69" y="-1533.88" font-family="Arial" font-size="14.00" fill="#cbd5e1">(hapi DB, role hapi)</text>
</g>
</g>
</svg>
`;case`components_app`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4057pt" height="2569pt"
 viewBox="0.00 0.00 4057.00 2569.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2554.05)">
<g id="clust1" class="cluster">
<title>cluster_flutterapp</title>
<polygon fill="#0d4b6c" stroke="#0b3c57" points="401.04,-220 401.04,-2531 4019.28,-2531 4019.28,-220 401.04,-220"/>
<text xml:space="preserve" text-anchor="start" x="409.04" y="-2518.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#b6ecf7" fill-opacity="0.701961">FLUTTER WEB / DESKTOP APP</text>
</g>
<!-- appentry -->
<g id="node1" class="node">
<title>appentry</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="761.08,-2238 441.04,-2238 441.04,-2058 761.08,-2058 761.08,-2238"/>
<text xml:space="preserve" text-anchor="start" x="514.91" y="-2169.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">App Entry &amp; Router</text>
<text xml:space="preserve" text-anchor="start" x="553.01" y="-2148.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/main.dart</text>
<text xml:space="preserve" text-anchor="start" x="471.82" y="-2127.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Bootstraps session, theme tokens, and</text>
<text xml:space="preserve" text-anchor="start" x="553.12" y="-2109.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">named routes.</text>
</g>
<!-- appshell -->
<g id="node2" class="node">
<title>appshell</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1423.12,-1565 1103.08,-1565 1103.08,-1385 1423.12,-1385 1423.12,-1565"/>
<text xml:space="preserve" text-anchor="start" x="1190.83" y="-1505.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Navigation Shell</text>
<text xml:space="preserve" text-anchor="start" x="1200.59" y="-1484.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/shell/shell.dart</text>
<text xml:space="preserve" text-anchor="start" x="1123.02" y="-1463.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Role&#45;aware navigation rail with pending AI</text>
<text xml:space="preserve" text-anchor="start" x="1155.12" y="-1445.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">review badge and synthetic&#45;data</text>
<text xml:space="preserve" text-anchor="start" x="1201.82" y="-1427.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">disclaimer banner.</text>
</g>
<!-- loginscreen -->
<g id="node3" class="node">
<title>loginscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2685.2,-2470 2365.16,-2470 2365.16,-2290 2685.2,-2290 2685.2,-2470"/>
<text xml:space="preserve" text-anchor="start" x="2466.25" y="-2401.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Login Screen</text>
<text xml:space="preserve" text-anchor="start" x="2413.52" y="-2380.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/login/login_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="2384.69" y="-2359.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Authenticates nurse, pi, or monitor against</text>
<text xml:space="preserve" text-anchor="start" x="2465.98" y="-2341.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">POST /auth/login.</text>
</g>
<!-- dashboardscreen -->
<g id="node4" class="node">
<title>dashboardscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2685.2,-440 2365.16,-440 2365.16,-260 2685.2,-260 2685.2,-440"/>
<text xml:space="preserve" text-anchor="start" x="2413.45" y="-380.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Study Dashboard Screen</text>
<text xml:space="preserve" text-anchor="start" x="2387.14" y="-359.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/dashboard/dashboard_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="2395.96" y="-338.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Study KPIs: enrolment vs target, eCRF</text>
<text xml:space="preserve" text-anchor="start" x="2387.6" y="-320.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">completeness, AI acceptance rate, needs</text>
<text xml:space="preserve" text-anchor="start" x="2386.34" y="-302.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">attention, open queries, SDV, audit count.</text>
</g>
<!-- participantscreen -->
<g id="node5" class="node">
<title>participantscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2685.2,-730 2365.16,-730 2365.16,-550 2685.2,-550 2685.2,-730"/>
<text xml:space="preserve" text-anchor="start" x="2405.13" y="-670.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Participant &amp; eCRF Screen</text>
<text xml:space="preserve" text-anchor="start" x="2388.6" y="-649.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/participant/participant_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="2390.13" y="-628.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Participant list, visits, source documents,</text>
<text xml:space="preserve" text-anchor="start" x="2409.3" y="-610.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">verified eCRF values, SDV sign&#45;off</text>
<text xml:space="preserve" text-anchor="start" x="2433.05" y="-592.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">(monitor), and data queries.</text>
</g>
<!-- reviewscreen -->
<g id="node6" class="node">
<title>reviewscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2060.16,-1009.5 1740.12,-1009.5 1740.12,-828.5 2060.16,-828.5 2060.16,-1009.5"/>
<text xml:space="preserve" text-anchor="start" x="1762.32" y="-958.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Review Workbench (UI&#45;005)</text>
<text xml:space="preserve" text-anchor="start" x="1778.39" y="-937.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/review/review_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="1765.08" y="-916.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Three&#45;column human&#45;in&#45;the&#45;loop review:</text>
<text xml:space="preserve" text-anchor="start" x="1788.82" y="-898.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">source document with highlighted</text>
<text xml:space="preserve" text-anchor="start" x="1757.15" y="-880.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">evidence spans, AI proposals, target eCRF</text>
<text xml:space="preserve" text-anchor="start" x="1783.85" y="-862.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">field (Accept/Correct/Reject/Defer).</text>
</g>
<!-- auditscreen -->
<g id="node7" class="node">
<title>auditscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2685.2,-1310 2365.16,-1310 2365.16,-1130 2685.2,-1130 2685.2,-1310"/>
<text xml:space="preserve" text-anchor="start" x="2445.7" y="-1241.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Audit Trail Screen</text>
<text xml:space="preserve" text-anchor="start" x="2412.8" y="-1220.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/audit/audit_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="2385.1" y="-1199.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Paginated tamper&#45;evident audit log viewer</text>
<text xml:space="preserve" text-anchor="start" x="2388.44" y="-1181.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">and one&#45;click SHA&#45;256 chain verification.</text>
</g>
<!-- integrationsscreen -->
<g id="node8" class="node">
<title>integrationsscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2685.2,-1600 2365.16,-1600 2365.16,-1420 2685.2,-1420 2685.2,-1600"/>
<text xml:space="preserve" text-anchor="start" x="2463.48" y="-1543.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Integrations &amp;</text>
<text xml:space="preserve" text-anchor="start" x="2442.38" y="-1519.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Sync Screen</text>
<text xml:space="preserve" text-anchor="start" x="2386.79" y="-1498.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/integrations/integrations_screen</text>
<text xml:space="preserve" text-anchor="start" x="2388.48" y="-1477.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Triggers full/incremental HAPI FHIR sync</text>
<text xml:space="preserve" text-anchor="start" x="2384.27" y="-1459.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">runs and displays sync history and counts.</text>
</g>
<!-- aiqualityscreen -->
<g id="node9" class="node">
<title>aiqualityscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2685.2,-1890 2365.16,-1890 2365.16,-1710 2685.2,-1710 2685.2,-1890"/>
<text xml:space="preserve" text-anchor="start" x="2415.69" y="-1830.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Quality &amp; Eval Screen</text>
<text xml:space="preserve" text-anchor="start" x="2386.06" y="-1809.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/ai_quality/ai_quality_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="2400.56" y="-1788.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Displays AI providers, prompt registry</text>
<text xml:space="preserve" text-anchor="start" x="2412.63" y="-1770.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">versions, run history, and gold&#45;set</text>
<text xml:space="preserve" text-anchor="start" x="2462.65" y="-1752.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">evaluation metrics.</text>
</g>
<!-- exportscreen -->
<g id="node10" class="node">
<title>exportscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2685.2,-2180 2365.16,-2180 2365.16,-2000 2685.2,-2000 2685.2,-2180"/>
<text xml:space="preserve" text-anchor="start" x="2461.82" y="-2120.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Export Screen</text>
<text xml:space="preserve" text-anchor="start" x="2404.86" y="-2099.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/export/export_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="2381.79" y="-2078.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Downloads verified&#45;only CDISC ODM 1.3.2</text>
<text xml:space="preserve" text-anchor="start" x="2397.62" y="-2060.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">XML and FHIR R4 Bundles, or pushes</text>
<text xml:space="preserve" text-anchor="start" x="2452.23" y="-2042.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">FHIR Bundle to HAPI.</text>
</g>
<!-- uikit -->
<g id="node11" class="node">
<title>uikit</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2060.16,-2280 1740.12,-2280 1740.12,-2100 2060.16,-2100 2060.16,-2280"/>
<text xml:space="preserve" text-anchor="start" x="1797.32" y="-2220.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Shared UI Kit &amp; Theme</text>
<text xml:space="preserve" text-anchor="start" x="1789.57" y="-2199.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/theme/tokens.dart · app/lib/ui/*</text>
<text xml:space="preserve" text-anchor="start" x="1770.07" y="-2178.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Design tokens, async state helpers, file</text>
<text xml:space="preserve" text-anchor="start" x="1788.82" y="-2160.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">download, formatting, and shared</text>
<text xml:space="preserve" text-anchor="start" x="1872.63" y="-2142.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">widgets.</text>
</g>
<!-- reviewstore -->
<g id="node12" class="node">
<title>reviewstore</title>
<path fill="#6366f1" stroke="#4f46e5" stroke-width="2" d="M2685.2,-1003.64C2685.2,-1012.67 2613.48,-1020 2525.18,-1020 2436.88,-1020 2365.16,-1012.67 2365.16,-1003.64 2365.16,-1003.64 2365.16,-856.36 2365.16,-856.36 2365.16,-847.33 2436.88,-840 2525.18,-840 2613.48,-840 2685.2,-847.33 2685.2,-856.36 2685.2,-856.36 2685.2,-1003.64 2685.2,-1003.64"/>
<path fill="none" stroke="#4f46e5" stroke-width="2" d="M2685.2,-1003.64C2685.2,-994.61 2613.48,-987.27 2525.18,-987.27 2436.88,-987.27 2365.16,-994.61 2365.16,-1003.64"/>
<text xml:space="preserve" text-anchor="start" x="2439.58" y="-951.8" font-family="Arial" font-size="20.00" fill="#eef2ff">Review State Store</text>
<text xml:space="preserve" text-anchor="start" x="2408.48" y="-930.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">app/lib/features/review/review_store.dart</text>
<text xml:space="preserve" text-anchor="start" x="2393.03" y="-909.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">Manages extraction proposals, SSE run</text>
<text xml:space="preserve" text-anchor="start" x="2391.37" y="-891.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">progress, and optimistic review updates.</text>
</g>
<!-- apiclient -->
<g id="node13" class="node">
<title>apiclient</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3324.24,-1445 3004.2,-1445 3004.2,-1265 3324.24,-1265 3324.24,-1445"/>
<text xml:space="preserve" text-anchor="start" x="3062.53" y="-1376.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">HTTP / SSE API Client</text>
<text xml:space="preserve" text-anchor="start" x="3111.1" y="-1355.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/api/api.dart</text>
<text xml:space="preserve" text-anchor="start" x="3027.08" y="-1334.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Typed REST client (live backend or read&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3063.75" y="-1316.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">only offline snapshot fallback).</text>
</g>
<!-- sessionstore -->
<g id="node14" class="node">
<title>sessionstore</title>
<path fill="#6366f1" stroke="#4f46e5" stroke-width="2" d="M3979.28,-1428.64C3979.28,-1437.67 3907.56,-1445 3819.26,-1445 3730.96,-1445 3659.24,-1437.67 3659.24,-1428.64 3659.24,-1428.64 3659.24,-1281.36 3659.24,-1281.36 3659.24,-1272.33 3730.96,-1265 3819.26,-1265 3907.56,-1265 3979.28,-1272.33 3979.28,-1281.36 3979.28,-1281.36 3979.28,-1428.64 3979.28,-1428.64"/>
<path fill="none" stroke="#4f46e5" stroke-width="2" d="M3979.28,-1428.64C3979.28,-1419.61 3907.56,-1412.27 3819.26,-1412.27 3730.96,-1412.27 3659.24,-1419.61 3659.24,-1428.64"/>
<text xml:space="preserve" text-anchor="start" x="3724.21" y="-1376.8" font-family="Arial" font-size="20.00" fill="#eef2ff">Session &amp; Auth Store</text>
<text xml:space="preserve" text-anchor="start" x="3748.8" y="-1355.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">app/lib/data/session.dart</text>
<text xml:space="preserve" text-anchor="start" x="3686.29" y="-1334.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">Holds Bearer JWT, active user role, and</text>
<text xml:space="preserve" text-anchor="start" x="3746.3" y="-1316.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">pending review count.</text>
</g>
<!-- nurse -->
<g id="node15" class="node">
<title>nurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-2528 0,-2528 0,-2348 320.04,-2348 320.04,-2528"/>
<text xml:space="preserve" text-anchor="start" x="16.06" y="-2468" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Data Manager</text>
<text xml:space="preserve" text-anchor="start" x="53.31" y="-2445" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI extraction proposals</text>
<text xml:space="preserve" text-anchor="start" x="32.48" y="-2427" font-family="Arial" font-size="15.00" fill="#cbd5e1">(Accept/Correct/Reject/Defer), triggers</text>
<text xml:space="preserve" text-anchor="start" x="42.47" y="-2409" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes data</text>
<text xml:space="preserve" text-anchor="start" x="133.34" y="-2391" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries.</text>
</g>
<!-- pi -->
<g id="node16" class="node">
<title>pi</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-2238 0,-2238 0,-2058 320.04,-2058 320.04,-2238"/>
<text xml:space="preserve" text-anchor="start" x="48.31" y="-2169" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="33.72" y="-2146" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study enrolment, reviews AI</text>
<text xml:space="preserve" text-anchor="start" x="19.51" y="-2128" font-family="Arial" font-size="15.00" fill="#cbd5e1">proposals, opens and closes data queries,</text>
<text xml:space="preserve" text-anchor="start" x="100.4" y="-2110" font-family="Arial" font-size="15.00" fill="#cbd5e1">approves exports.</text>
</g>
<!-- monitor -->
<g id="node17" class="node">
<title>monitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1948 0,-1948 0,-1768 320.04,-1768 320.04,-1948"/>
<text xml:space="preserve" text-anchor="start" x="62.22" y="-1879" font-family="Arial" font-size="20.00" fill="#f8fafc">CRA / Clinical Monitor</text>
<text xml:space="preserve" text-anchor="start" x="22.88" y="-1856" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only on AI review; performs Source</text>
<text xml:space="preserve" text-anchor="start" x="17.87" y="-1838" font-family="Arial" font-size="15.00" fill="#cbd5e1">Data Verification (SDV), opens/closes data</text>
<text xml:space="preserve" text-anchor="start" x="63.3" y="-1820" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries, inspects audit chain.</text>
</g>
<!-- backendapi -->
<g id="node18" class="node">
<title>backendapi</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3979.28,-180 3659.24,-180 3659.24,0 3979.28,0 3979.28,-180"/>
<text xml:space="preserve" text-anchor="start" x="3723.1" y="-138.8" font-family="Arial" font-size="20.00" fill="#eff6ff">FastAPI Backend API</text>
<text xml:space="preserve" text-anchor="start" x="3709.8" y="-117.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Python 3 / FastAPI / Uvicorn (:8000) ·</text>
<text xml:space="preserve" text-anchor="start" x="3692.96" y="-96.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Owns all domain state and rules: JWT</text>
<text xml:space="preserve" text-anchor="start" x="3702.54" y="-78.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">auth, RBAC, eCRF values, AI span</text>
<text xml:space="preserve" text-anchor="start" x="3679.19" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">validation, FHIR ingest/pseudonymisation,</text>
<text xml:space="preserve" text-anchor="start" x="3695.46" y="-42.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">ODM/FHIR export, and hash&#45;chained</text>
<text xml:space="preserve" text-anchor="start" x="3800.91" y="-24.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">audit.</text>
</g>
<!-- appentry&#45;&gt;appshell -->
<g id="edge4" class="edge">
<title>appentry&#45;&gt;appshell</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M690.05,-2058.28C813.97,-1931.93 1039.02,-1702.46 1166.79,-1572.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1168.43,-1574.26 1171.81,-1567.07 1164.68,-1570.58 1168.43,-1574.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="821.08,-1911.1 821.08,-1936.1 1043.08,-1936.1 1043.08,-1911.1 821.08,-1911.1"/>
<text xml:space="preserve" text-anchor="start" x="821.08" y="-1922.1" font-family="Arial" font-size="14.00" fill="#c9c9c9">mounts authenticated workspace</text>
</g>
<!-- appentry&#45;&gt;loginscreen -->
<g id="edge5" class="edge">
<title>appentry&#45;&gt;loginscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M761.06,-2179.58C980.4,-2221.89 1388.61,-2296.14 1740.12,-2335 1951.3,-2358.34 2195.9,-2369.94 2354.98,-2375.44"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2354.73,-2378.06 2362.31,-2375.7 2354.91,-2372.82 2354.73,-2378.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1483.12,-2326.75 1483.12,-2351.75 1680.12,-2351.75 1680.12,-2326.75 1483.12,-2326.75"/>
<text xml:space="preserve" text-anchor="start" x="1483.12" y="-2337.75" font-family="Arial" font-size="14.00" fill="#c9c9c9">routes unauthenticated users</text>
</g>
<!-- appshell&#45;&gt;dashboardscreen -->
<g id="edge6" class="edge">
<title>appshell&#45;&gt;dashboardscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1271.35,-1385.28C1287.18,-1240.06 1336.14,-950.56 1483.12,-760 1695.15,-485.11 2118.51,-394.21 2354.81,-364.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2355.09,-366.99 2362.21,-363.46 2354.45,-361.78 2355.09,-366.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1855.14,-541.44 1855.14,-566.44 1945.14,-566.44 1945.14,-541.44 1855.14,-541.44"/>
<text xml:space="preserve" text-anchor="start" x="1855.14" y="-552.44" font-family="Arial" font-size="14.00" fill="#c9c9c9">navigates (/)</text>
</g>
<!-- appshell&#45;&gt;participantscreen -->
<g id="edge7" class="edge">
<title>appshell&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1290.12,-1385.07C1343.2,-1220.86 1481.43,-877.47 1740.12,-748 1935.1,-650.42 2189.6,-632.31 2354.93,-632.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2354.65,-635.27 2362.16,-632.68 2354.68,-630.02 2354.65,-635.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1817.64,-748 1817.64,-773 1982.64,-773 1982.64,-748 1817.64,-748"/>
<text xml:space="preserve" text-anchor="start" x="1817.64" y="-759" font-family="Arial" font-size="14.00" fill="#c9c9c9">navigates (/participants)</text>
</g>
<!-- appshell&#45;&gt;reviewscreen -->
<g id="edge8" class="edge">
<title>appshell&#45;&gt;reviewscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1317.16,-1385.15C1357.37,-1322.01 1416.87,-1238.23 1483.12,-1177 1556.96,-1108.75 1651.41,-1048.48 1731.65,-1003.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1732.45,-1005.95 1737.72,-1000 1729.89,-1001.36 1732.45,-1005.95"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1515.62,-1177 1515.62,-1202 1647.62,-1202 1647.62,-1177 1515.62,-1177"/>
<text xml:space="preserve" text-anchor="start" x="1515.62" y="-1188" font-family="Arial" font-size="14.00" fill="#c9c9c9">navigates (/review)</text>
</g>
<!-- appshell&#45;&gt;auditscreen -->
<g id="edge9" class="edge">
<title>appshell&#45;&gt;auditscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1423.05,-1442.83C1661.73,-1394.53 2110.72,-1303.67 2355.16,-1254.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2355.41,-1256.83 2362.24,-1252.77 2354.37,-1251.69 2355.41,-1256.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1839.14,-1377.01 1839.14,-1402.01 1961.14,-1402.01 1961.14,-1377.01 1839.14,-1377.01"/>
<text xml:space="preserve" text-anchor="start" x="1839.14" y="-1388.01" font-family="Arial" font-size="14.00" fill="#c9c9c9">navigates (/audit)</text>
</g>
<!-- appshell&#45;&gt;integrationsscreen -->
<g id="edge10" class="edge">
<title>appshell&#45;&gt;integrationsscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1423.05,-1479.42C1661.61,-1486.04 2110.28,-1498.5 2354.8,-1505.3"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2354.61,-1507.92 2362.18,-1505.5 2354.76,-1502.67 2354.61,-1507.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1817.64,-1496.55 1817.64,-1521.55 1982.64,-1521.55 1982.64,-1496.55 1817.64,-1496.55"/>
<text xml:space="preserve" text-anchor="start" x="1817.64" y="-1507.55" font-family="Arial" font-size="14.00" fill="#c9c9c9">navigates (/integrations)</text>
</g>
<!-- appshell&#45;&gt;aiqualityscreen -->
<g id="edge11" class="edge">
<title>appshell&#45;&gt;aiqualityscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1423.05,-1516C1661.73,-1577.56 2110.72,-1693.36 2355.16,-1756.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2354.36,-1758.91 2362.28,-1758.24 2355.67,-1753.83 2354.36,-1758.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1825.14,-1675.11 1825.14,-1700.11 1975.14,-1700.11 1975.14,-1675.11 1825.14,-1675.11"/>
<text xml:space="preserve" text-anchor="start" x="1825.14" y="-1686.11" font-family="Arial" font-size="14.00" fill="#c9c9c9">navigates (/ai&#45;quality)</text>
</g>
<!-- appshell&#45;&gt;exportscreen -->
<g id="edge12" class="edge">
<title>appshell&#45;&gt;exportscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1423.03,-1561.86C1515.04,-1611.45 1633.41,-1674.1 1740.12,-1727 1950.29,-1831.19 2196.27,-1943.55 2355.89,-2015.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2354.64,-2017.53 2362.56,-2018.21 2356.79,-2012.74 2354.64,-2017.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1834.64,-1875.13 1834.64,-1900.13 1965.64,-1900.13 1965.64,-1875.13 1834.64,-1875.13"/>
<text xml:space="preserve" text-anchor="start" x="1834.64" y="-1886.13" font-family="Arial" font-size="14.00" fill="#c9c9c9">navigates (/export)</text>
</g>
<!-- appshell&#45;&gt;uikit -->
<g id="edge13" class="edge">
<title>appshell&#45;&gt;uikit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1281.38,-1564.59C1307.3,-1677.37 1366.23,-1871.06 1483.12,-1993 1550.15,-2062.92 1646.96,-2110.79 1730.32,-2141.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1729.37,-2144.26 1737.32,-2144.38 1731.18,-2139.34 1729.37,-2144.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1505.12,-2121.44 1505.12,-2146.44 1658.12,-2146.44 1658.12,-2121.44 1505.12,-2121.44"/>
<text xml:space="preserve" text-anchor="start" x="1505.12" y="-2132.44" font-family="Arial" font-size="14.00" fill="#c9c9c9">uses tokens &amp; widgets</text>
</g>
<!-- loginscreen&#45;&gt;apiclient -->
<g id="edge14" class="edge">
<title>loginscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2647.41,-2290.33C2740.31,-2215.93 2865.52,-2102.47 2944.2,-1978 3050.43,-1809.93 3113.25,-1583.65 3142.72,-1455.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3145.27,-1455.8 3144.37,-1447.91 3140.15,-1454.64 3145.27,-1455.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2784.7,-2203.51 2784.7,-2228.51 2904.7,-2228.51 2904.7,-2203.51 2784.7,-2203.51"/>
<text xml:space="preserve" text-anchor="start" x="2784.7" y="-2214.51" font-family="Arial" font-size="14.00" fill="#c9c9c9">POST /auth/login</text>
</g>
<!-- loginscreen&#45;&gt;sessionstore -->
<g id="edge15" class="edge">
<title>loginscreen&#45;&gt;sessionstore</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2685.19,-2352.9C2766.76,-2334.18 2865.28,-2303.79 2944.2,-2256 3302.68,-2038.93 3615.78,-1639.6 3749.42,-1454.29"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3751.43,-1455.98 3753.68,-1448.36 3747.17,-1452.91 3751.43,-1455.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3102.72,-2215.64 3102.72,-2240.64 3225.72,-2240.64 3225.72,-2215.64 3102.72,-2215.64"/>
<text xml:space="preserve" text-anchor="start" x="3102.72" y="-2226.64" font-family="Arial" font-size="14.00" fill="#c9c9c9">stores JWT &amp; role</text>
</g>
<!-- dashboardscreen&#45;&gt;apiclient -->
<g id="edge16" class="edge">
<title>dashboardscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2644.66,-439.65C2737.58,-515.44 2864.15,-631.64 2944.2,-758 3045.48,-917.88 3109.33,-1131.35 3140.47,-1254.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3137.92,-1255.56 3142.28,-1262.21 3143.01,-1254.29 3137.92,-1255.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2749.2,-758 2749.2,-783 2940.2,-783 2940.2,-758 2749.2,-758"/>
<text xml:space="preserve" text-anchor="start" x="2749.2" y="-769" font-family="Arial" font-size="14.00" fill="#c9c9c9">GET /studies/{id}/dashboard</text>
</g>
<!-- participantscreen&#45;&gt;apiclient -->
<g id="edge17" class="edge">
<title>participantscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2650.51,-729.78C2738.82,-797.32 2856.75,-895.52 2944.2,-998 3012.35,-1077.86 3073.29,-1181.19 3113.48,-1256.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3111.01,-1257.06 3116.86,-1262.45 3115.64,-1254.59 3111.01,-1257.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2765.2,-998 2765.2,-1040 2924.2,-1040 2924.2,-998 2765.2,-998"/>
<text xml:space="preserve" text-anchor="start" x="2765.2" y="-1026" font-family="Arial" font-size="14.00" fill="#c9c9c9">GET/POST participants,</text>
<text xml:space="preserve" text-anchor="start" x="2765.2" y="-1009.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">eCRF, SDV, queries</text>
</g>
<!-- reviewscreen&#45;&gt;reviewstore -->
<g id="edge18" class="edge">
<title>reviewscreen&#45;&gt;reviewstore</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2059.97,-921.8C2149.8,-923.39 2262.12,-925.37 2353.78,-926.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2353.71,-929.62 2361.26,-927.12 2353.81,-924.37 2353.71,-929.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2120.16,-926.13 2120.16,-951.13 2305.16,-951.13 2305.16,-926.13 2120.16,-926.13"/>
<text xml:space="preserve" text-anchor="start" x="2120.16" y="-937.13" font-family="Arial" font-size="14.00" fill="#c9c9c9">reads/mutates review state</text>
</g>
<!-- auditscreen&#45;&gt;apiclient -->
<g id="edge19" class="edge">
<title>auditscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2684.87,-1248.8C2763.13,-1263.5 2858.83,-1282.22 2944.2,-1301 2960.51,-1304.59 2977.46,-1308.48 2994.38,-1312.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2993.49,-1314.96 3001.39,-1314.13 2994.7,-1309.85 2993.49,-1314.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2763.2,-1301 2763.2,-1326 2926.2,-1326 2926.2,-1301 2763.2,-1301"/>
<text xml:space="preserve" text-anchor="start" x="2763.2" y="-1312" font-family="Arial" font-size="14.00" fill="#c9c9c9">GET /audit, /audit/verify</text>
</g>
<!-- integrationsscreen&#45;&gt;apiclient -->
<g id="edge20" class="edge">
<title>integrationsscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2684.88,-1471.39C2779.02,-1448.48 2898.3,-1419.46 2994.2,-1396.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2994.68,-1398.71 3001.34,-1394.39 2993.44,-1393.61 2994.68,-1398.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2745.2,-1455.44 2745.2,-1480.44 2944.2,-1480.44 2944.2,-1455.44 2745.2,-1455.44"/>
<text xml:space="preserve" text-anchor="start" x="2745.2" y="-1466.44" font-family="Arial" font-size="14.00" fill="#c9c9c9">GET/POST /integrations/fhir/*</text>
</g>
<!-- aiqualityscreen&#45;&gt;apiclient -->
<g id="edge21" class="edge">
<title>aiqualityscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2654.71,-1710.22C2762.48,-1634.93 2915.98,-1527.71 3026.1,-1450.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3027.49,-1453.02 3032.13,-1446.57 3024.48,-1448.71 3027.49,-1453.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2778.2,-1643.36 2778.2,-1685.36 2911.2,-1685.36 2911.2,-1643.36 2778.2,-1643.36"/>
<text xml:space="preserve" text-anchor="start" x="2778.2" y="-1671.36" font-family="Arial" font-size="14.00" fill="#c9c9c9">GET /ai/providers,</text>
<text xml:space="preserve" text-anchor="start" x="2778.2" y="-1654.56" font-family="Arial" font-size="14.00" fill="#c9c9c9">prompts, runs, eval</text>
</g>
<!-- exportscreen&#45;&gt;apiclient -->
<g id="edge22" class="edge">
<title>exportscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2642.22,-2000.37C2731.08,-1928.29 2853.41,-1821.34 2944.2,-1712 3011.15,-1631.36 3072.15,-1528.35 3112.66,-1453.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3114.81,-1455.28 3116.06,-1447.44 3110.19,-1452.79 3114.81,-1455.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2763.2,-1908.94 2763.2,-1950.94 2926.2,-1950.94 2926.2,-1908.94 2763.2,-1908.94"/>
<text xml:space="preserve" text-anchor="start" x="2763.2" y="-1936.94" font-family="Arial" font-size="14.00" fill="#c9c9c9">GET/POST /export/odm,</text>
<text xml:space="preserve" text-anchor="start" x="2763.2" y="-1920.14" font-family="Arial" font-size="14.00" fill="#c9c9c9">/export/fhir</text>
</g>
<!-- reviewstore&#45;&gt;apiclient -->
<g id="edge23" class="edge">
<title>reviewstore&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2668.28,-1015.17C2750.02,-1065.12 2854.06,-1130.35 2944.2,-1192 2975,-1213.06 3007.56,-1236.58 3037.9,-1259.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3035.96,-1260.89 3043.54,-1263.25 3039.09,-1256.67 3035.96,-1260.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2782.7,-1192 2782.7,-1234 2906.7,-1234 2906.7,-1192 2782.7,-1192"/>
<text xml:space="preserve" text-anchor="start" x="2782.7" y="-1220" font-family="Arial" font-size="14.00" fill="#c9c9c9">fetches proposals</text>
<text xml:space="preserve" text-anchor="start" x="2782.7" y="-1203.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">&amp; posts decisions</text>
</g>
<!-- apiclient&#45;&gt;sessionstore -->
<g id="edge24" class="edge">
<title>apiclient&#45;&gt;sessionstore</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3324.14,-1355C3422.13,-1355 3547.76,-1355 3647.82,-1355"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3647.82,-1357.63 3655.32,-1355 3647.82,-1352.38 3647.82,-1357.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3429.74,-1355 3429.74,-1380 3553.74,-1380 3553.74,-1355 3429.74,-1355"/>
<text xml:space="preserve" text-anchor="start" x="3429.74" y="-1366" font-family="Arial" font-size="14.00" fill="#c9c9c9">reads Bearer JWT</text>
</g>
<!-- apiclient&#45;&gt;backendapi -->
<g id="edge25" class="edge">
<title>apiclient&#45;&gt;backendapi</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M3184.3,-1265.01C3232.33,-1056.22 3375.19,-530.91 3659.24,-193 3660.91,-191.02 3662.62,-189.06 3664.38,-187.13"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="3666.01,-189.22 3669.28,-181.98 3662.2,-185.6 3666.01,-189.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3384.24,-633.43 3384.24,-658.43 3599.24,-658.43 3599.24,-633.43 3384.24,-633.43"/>
<text xml:space="preserve" text-anchor="start" x="3384.24" y="-644.43" font-family="Arial" font-size="14.00" fill="#eff5fd">REST &amp; SSE over localhost:8000</text>
</g>
<!-- nurse&#45;&gt;appentry -->
<g id="edge1" class="edge">
<title>nurse&#45;&gt;appentry</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M297.23,-2348.03C327.42,-2328.09 360.07,-2306.52 392.39,-2285.17"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="393.7,-2287.45 398.52,-2281.13 390.81,-2283.07 393.7,-2287.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="150.26,-2271.66 150.26,-2313.66 349.26,-2313.66 349.26,-2271.66 150.26,-2271.66"/>
<text xml:space="preserve" text-anchor="start" x="150.26" y="-2299.66" font-family="Arial" font-size="14.00" fill="#eff5fd">reviews AI proposals, triggers</text>
<text xml:space="preserve" text-anchor="start" x="150.26" y="-2282.86" font-family="Arial" font-size="14.00" fill="#eff5fd">sync/runs, closes queries</text>
</g>
<!-- pi&#45;&gt;appentry -->
<g id="edge2" class="edge">
<title>pi&#45;&gt;appentry</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.83,-2148C342.9,-2148 366.94,-2148 390.82,-2148"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="390.52,-2150.63 398.02,-2148 390.52,-2145.38 390.52,-2150.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="360.6,-2089 360.6,-2148 534.6,-2148 534.6,-2089 360.6,-2089"/>
<text xml:space="preserve" text-anchor="start" x="360.6" y="-2134" font-family="Arial" font-size="14.00" fill="#eff5fd">oversees enrolment,</text>
<text xml:space="preserve" text-anchor="start" x="360.6" y="-2117.2" font-family="Arial" font-size="14.00" fill="#eff5fd">reviews proposals,</text>
<text xml:space="preserve" text-anchor="start" x="360.6" y="-2100.4" font-family="Arial" font-size="14.00" fill="#eff5fd">manages queries, exports</text>
</g>
<!-- monitor&#45;&gt;appentry -->
<g id="edge3" class="edge">
<title>monitor&#45;&gt;appentry</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M297.23,-1947.97C327.42,-1967.91 360.07,-1989.48 392.39,-2010.83"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="390.81,-2012.93 398.52,-2014.87 393.7,-2008.55 390.81,-2012.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="349.26,-1940.34 349.26,-1982.34 538.26,-1982.34 538.26,-1940.34 349.26,-1940.34"/>
<text xml:space="preserve" text-anchor="start" x="349.26" y="-1968.34" font-family="Arial" font-size="14.00" fill="#eff5fd">performs SDV, opens/closes</text>
<text xml:space="preserve" text-anchor="start" x="349.26" y="-1951.54" font-family="Arial" font-size="14.00" fill="#eff5fd">queries, verifies audit chain</text>
</g>
</g>
</svg>
`;case`deploy_demo`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1558pt" height="1547pt"
 viewBox="0.00 0.00 1558.00 1547.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1532.35)">
<g id="clust1" class="cluster">
<title>cluster_hostprocesses</title>
<polygon fill="#1a468d" stroke="#1c3979" points="8,-385 8,-1509.3 942,-1509.3 942,-385 8,-385"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1496.4" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">HOST RUNTIME PROCESSES (MAKEFILE)</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_workerproc</title>
<polygon fill="#2225aa" stroke="#2a2490" points="508,-1172.9 508,-1438.1 892,-1438.1 892,-1172.9 508,-1172.9"/>
<text xml:space="preserve" text-anchor="start" x="516" y="-1425.2" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">UNTRUSTED AI WORKER · TB4 (ROLE: SERVICE, NO DB</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_ollamaproc</title>
<polygon fill="#2225aa" stroke="#2a2490" points="58,-837.4 58,-1102.6 442,-1102.6 442,-837.4 58,-837.4"/>
<text xml:space="preserve" text-anchor="start" x="66" y="-1089.7" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">LOCAL OLLAMA :11434 (QWEN2.5:7B&#45;INSTRUCT)</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_apiproc</title>
<polygon fill="#2225aa" stroke="#2a2490" points="508,-837.4 508,-1102.6 892,-1102.6 892,-837.4 508,-837.4"/>
<text xml:space="preserve" text-anchor="start" x="516" y="-1089.7" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">UVICORN :8000 · TB1 / TB4 / TB5</text>
</g>
<g id="clust5" class="cluster">
<title>cluster_anchorfile</title>
<polygon fill="#2225aa" stroke="#2a2490" points="508,-435 508,-700.2 892,-700.2 892,-435 508,-435"/>
<text xml:space="preserve" text-anchor="start" x="516" y="-687.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">HOST FILESYSTEM (OPS/AUDIT&#45;ANCHOR.LOG)</text>
</g>
<g id="clust6" class="cluster">
<title>cluster_userbrowser</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="960,-1172.4 960,-1438.61 1344,-1438.61 1344,-1172.4 960,-1172.4"/>
<text xml:space="preserve" text-anchor="start" x="968" y="-1425.71" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">BROWSER / DESKTOP CLIENT · TB1 (JWT HS256)</text>
</g>
<g id="clust7" class="cluster">
<title>cluster_dockernet</title>
<polygon fill="#0f4460" stroke="#0d374e" points="950,-8 950,-771.4 1434,-771.4 1434,-8 950,-8"/>
<text xml:space="preserve" text-anchor="start" x="958" y="-758.5" font-family="Arial" font-weight="bold" font-size="11.00" fill="#b6ecf7" fill-opacity="0.701961">DOCKER COMPOSE NETWORK (YAMMIC&#45;DEMO)</text>
</g>
<g id="clust8" class="cluster">
<title>cluster_hapicontainer</title>
<polygon fill="#2225aa" stroke="#2a2490" points="1000,-435 1000,-700.2 1384,-700.2 1384,-435 1000,-435"/>
<text xml:space="preserve" text-anchor="start" x="1008" y="-687.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">YAMMIC&#45;HAPI · HAPI FHIR R4 (:8090)</text>
</g>
<g id="clust9" class="cluster">
<title>cluster_pgcontainer</title>
<polygon fill="#2225aa" stroke="#2a2490" points="1000,-58 1000,-323.2 1384,-323.2 1384,-58 1000,-58"/>
<text xml:space="preserve" text-anchor="start" x="1008" y="-310.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">YAMMIC&#45;POSTGRES · POSTGRES:16 (:5433) · TB5</text>
</g>
<!-- aiworker -->
<g id="node1" class="node">
<title>aiworker</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="860.02,-1384.9 539.98,-1384.9 539.98,-1204.9 860.02,-1204.9 860.02,-1384.9"/>
<text xml:space="preserve" text-anchor="start" x="608.31" y="-1334.7" font-family="Arial" font-size="20.00" fill="#eef2ff">AI Extraction Worker</text>
<text xml:space="preserve" text-anchor="start" x="594.51" y="-1313.7" font-family="Arial" font-size="13.00" fill="#c7d2fe">Python Process (python &#45;m app.ai) ·</text>
<text xml:space="preserve" text-anchor="start" x="564.11" y="-1292.1" font-family="Arial" font-size="15.00" fill="#c7d2fe">Untrusted separate worker process (role:</text>
<text xml:space="preserve" text-anchor="start" x="563.28" y="-1274.1" font-family="Arial" font-size="15.00" fill="#c7d2fe">service). Holds zero DB credentials; polls</text>
<text xml:space="preserve" text-anchor="start" x="589.09" y="-1256.1" font-family="Arial" font-size="15.00" fill="#c7d2fe">queued runs and posts evidence&#45;</text>
<text xml:space="preserve" text-anchor="start" x="597.86" y="-1238.1" font-family="Arial" font-size="15.00" fill="#c7d2fe">grounded proposals via REST.</text>
</g>
<!-- flutterapp -->
<g id="node2" class="node">
<title>flutterapp</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1312.02,-1385.41 991.98,-1385.41 991.98,-1204.4 1312.02,-1204.4 1312.02,-1385.41"/>
<text xml:space="preserve" text-anchor="start" x="1034.73" y="-1334.7" font-family="Arial" font-size="20.00" fill="#f0f9ff">Flutter Web / Desktop App</text>
<text xml:space="preserve" text-anchor="start" x="1067.1" y="-1313.7" font-family="Arial" font-size="13.00" fill="#b6ecf7">Flutter / Dart (:8080) · app/lib</text>
<text xml:space="preserve" text-anchor="start" x="1014.02" y="-1292.1" font-family="Arial" font-size="15.00" fill="#b6ecf7">Single&#45;page clinical workbench for Nurse,</text>
<text xml:space="preserve" text-anchor="start" x="1036.53" y="-1274.1" font-family="Arial" font-size="15.00" fill="#b6ecf7">PI, and Monitor roles. Talks only to</text>
<text xml:space="preserve" text-anchor="start" x="1011.32" y="-1256.1" font-family="Arial" font-size="15.00" fill="#b6ecf7">FastAPI REST + SSE API; no direct DB or</text>
<text xml:space="preserve" text-anchor="start" x="1117.4" y="-1238.1" font-family="Arial" font-size="15.00" fill="#b6ecf7">AI access.</text>
</g>
<!-- ollama -->
<g id="node3" class="node">
<title>ollama</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="410.02,-1049.4 89.98,-1049.4 89.98,-869.4 410.02,-869.4 410.02,-1049.4"/>
<text xml:space="preserve" text-anchor="start" x="129.39" y="-990.2" font-family="Arial" font-size="20.00" fill="#f8fafc">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="108.39" y="-969.2" font-family="Arial" font-size="13.00" fill="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="124.1" y="-947.6" font-family="Arial" font-size="15.00" fill="#cbd5e1">Self&#45;hosted local open&#45;weight LLM for</text>
<text xml:space="preserve" text-anchor="start" x="138.71" y="-929.6" font-family="Arial" font-size="15.00" fill="#cbd5e1">JSON&#45;schema constrained eCRF</text>
<text xml:space="preserve" text-anchor="start" x="112.43" y="-911.6" font-family="Arial" font-size="15.00" fill="#cbd5e1">extraction. Zero data leaves the machine.</text>
</g>
<!-- backendapi -->
<g id="node4" class="node">
<title>backendapi</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="860.02,-1049.4 539.98,-1049.4 539.98,-869.4 860.02,-869.4 860.02,-1049.4"/>
<text xml:space="preserve" text-anchor="start" x="603.84" y="-1008.2" font-family="Arial" font-size="20.00" fill="#eff6ff">FastAPI Backend API</text>
<text xml:space="preserve" text-anchor="start" x="590.54" y="-987.2" font-family="Arial" font-size="13.00" fill="#bfdbfe">Python 3 / FastAPI / Uvicorn (:8000) ·</text>
<text xml:space="preserve" text-anchor="start" x="573.7" y="-965.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Owns all domain state and rules: JWT</text>
<text xml:space="preserve" text-anchor="start" x="583.28" y="-947.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">auth, RBAC, eCRF values, AI span</text>
<text xml:space="preserve" text-anchor="start" x="559.93" y="-929.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">validation, FHIR ingest/pseudonymisation,</text>
<text xml:space="preserve" text-anchor="start" x="576.2" y="-911.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">ODM/FHIR export, and hash&#45;chained</text>
<text xml:space="preserve" text-anchor="start" x="681.65" y="-893.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">audit.</text>
</g>
<!-- auditanchor -->
<g id="node5" class="node">
<title>auditanchor</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M860.02,-630.64C860.02,-639.67 788.3,-647 700,-647 611.7,-647 539.98,-639.67 539.98,-630.64 539.98,-630.64 539.98,-483.36 539.98,-483.36 539.98,-474.33 611.7,-467 700,-467 788.3,-467 860.02,-474.33 860.02,-483.36 860.02,-483.36 860.02,-630.64 860.02,-630.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M860.02,-630.64C860.02,-621.61 788.3,-614.27 700,-614.27 611.7,-614.27 539.98,-621.61 539.98,-630.64"/>
<text xml:space="preserve" text-anchor="start" x="576.6" y="-587.8" font-family="Arial" font-size="20.00" fill="#fafafa">External Audit Head Anchor</text>
<text xml:space="preserve" text-anchor="start" x="641.1" y="-566.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">ops/audit&#45;anchor.log</text>
<text xml:space="preserve" text-anchor="start" x="582" y="-545.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Off&#45;database head&#45;hash anchor log</text>
<text xml:space="preserve" text-anchor="start" x="573.66" y="-527.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">enabling detection of tail truncation on</text>
<text xml:space="preserve" text-anchor="start" x="659.13" y="-509.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">audit_event.</text>
</g>
<!-- hapifhir -->
<g id="node6" class="node">
<title>hapifhir</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1352.02,-647 1031.98,-647 1031.98,-467 1352.02,-467 1352.02,-647"/>
<text xml:space="preserve" text-anchor="start" x="1094.76" y="-596.8" font-family="Arial" font-size="20.00" fill="#eff6ff">HAPI FHIR R4 Server</text>
<text xml:space="preserve" text-anchor="start" x="1085.8" y="-575.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</text>
<text xml:space="preserve" text-anchor="start" x="1077.79" y="-554.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Local FHIR R4 server seeded with</text>
<text xml:space="preserve" text-anchor="start" x="1084.45" y="-536.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">synthetic oncology patients (fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1049.02" y="-518.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">seed/load.py) for live ingest sync and FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1125.29" y="-500.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Bundle export push.</text>
</g>
<!-- postgres -->
<g id="node7" class="node">
<title>postgres</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1352.02,-253.64C1352.02,-262.67 1280.3,-270 1192,-270 1103.7,-270 1031.98,-262.67 1031.98,-253.64 1031.98,-253.64 1031.98,-106.36 1031.98,-106.36 1031.98,-97.33 1103.7,-90 1192,-90 1280.3,-90 1352.02,-97.33 1352.02,-106.36 1352.02,-106.36 1352.02,-253.64 1352.02,-253.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1352.02,-253.64C1352.02,-244.61 1280.3,-237.27 1192,-237.27 1103.7,-237.27 1031.98,-244.61 1031.98,-253.64"/>
<text xml:space="preserve" text-anchor="start" x="1123.63" y="-219.8" font-family="Arial" font-size="20.00" fill="#f8fafc">PostgreSQL 16</text>
<text xml:space="preserve" text-anchor="start" x="1061.76" y="-198.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">PostgreSQL 16 (:5433) · yammic + hapi DBs</text>
<text xml:space="preserve" text-anchor="start" x="1069.86" y="-177.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">System of record for pseudonymised</text>
<text xml:space="preserve" text-anchor="start" x="1061.11" y="-159.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">clinical study data, AI proposals, review</text>
<text xml:space="preserve" text-anchor="start" x="1054.83" y="-141.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">decisions, pseudonym map, and append&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1137.8" y="-123.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">only audit chain.</text>
</g>
<!-- aiworker&#45;&gt;ollama -->
<g id="edge3" class="edge">
<title>aiworker&#45;&gt;ollama</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="5,2" d="M580,-1204.97C517.83,-1158.89 441.87,-1102.6 378.51,-1055.64"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="380.08,-1053.54 372.49,-1051.18 376.95,-1057.75 380.08,-1053.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="488.49,-1114.4 488.49,-1139.4 521.49,-1139.4 521.49,-1114.4 488.49,-1114.4"/>
<text xml:space="preserve" text-anchor="start" x="488.49" y="-1125.4" font-family="Arial" font-size="14.00" fill="#cbd0fd">[...]</text>
</g>
<!-- aiworker&#45;&gt;backendapi -->
<g id="edge2" class="edge">
<title>aiworker&#45;&gt;backendapi</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M700,-1204.97C700,-1160.21 700,-1105.81 700,-1059.69"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="702.63,-1059.9 700,-1052.4 697.38,-1059.9 702.63,-1059.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="700,-1114.4 700,-1139.4 733,-1139.4 733,-1114.4 700,-1114.4"/>
<text xml:space="preserve" text-anchor="start" x="700" y="-1125.4" font-family="Arial" font-size="14.00" fill="#eff5fd">[...]</text>
</g>
<!-- flutterapp&#45;&gt;backendapi -->
<g id="edge5" class="edge">
<title>flutterapp&#45;&gt;backendapi</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1030.87,-1204.53C968.3,-1158.37 891.96,-1102.03 828.37,-1055.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="830.32,-1053.29 822.72,-1050.95 827.2,-1057.51 830.32,-1053.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="939.55,-1114.4 939.55,-1139.4 972.55,-1139.4 972.55,-1114.4 939.55,-1114.4"/>
<text xml:space="preserve" text-anchor="start" x="939.55" y="-1125.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- backendapi&#45;&gt;auditanchor -->
<g id="edge1" class="edge">
<title>backendapi&#45;&gt;auditanchor</title>
<path fill="none" stroke="#b45309" stroke-width="2" d="M700,-869.54C700,-806.99 700,-723.19 700,-658.25"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="702.63,-658.52 700,-651.02 697.38,-658.53 702.63,-658.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="700,-779.4 700,-804.4 733,-804.4 733,-779.4 700,-779.4"/>
<text xml:space="preserve" text-anchor="start" x="700" y="-790.4" font-family="Arial" font-size="14.00" fill="#ffe0c2">[...]</text>
</g>
<!-- backendapi&#45;&gt;hapifhir -->
<g id="edge7" class="edge">
<title>backendapi&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M809.19,-869.54C888.04,-805.37 994.38,-718.83 1074.97,-653.24"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1076.18,-655.64 1080.34,-648.87 1072.87,-651.57 1076.18,-655.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="916.54,-779.4 916.54,-804.4 949.54,-804.4 949.54,-779.4 916.54,-779.4"/>
<text xml:space="preserve" text-anchor="start" x="916.54" y="-790.4" font-family="Arial" font-size="14.00" fill="#bbfcd3">[...]</text>
</g>
<!-- backendapi&#45;&gt;postgres -->
<g id="edge6" class="edge">
<title>backendapi&#45;&gt;postgres</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" d="M859.69,-939.34C1049.34,-913.04 1348.56,-858.72 1416,-771.4 1534.79,-617.61 1514.37,-483.48 1389,-335 1370.59,-313.19 1348.64,-292.43 1326.18,-273.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1328.01,-271.72 1320.56,-268.96 1324.67,-275.76 1328.01,-271.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1494.91,-544.5 1494.91,-569.5 1527.91,-569.5 1527.91,-544.5 1494.91,-544.5"/>
<text xml:space="preserve" text-anchor="start" x="1494.91" y="-555.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- hapifhir&#45;&gt;postgres -->
<g id="edge4" class="edge">
<title>hapifhir&#45;&gt;postgres</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1192,-467.13C1192,-411.25 1192,-339.03 1192,-281.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1194.63,-281.38 1192,-273.88 1189.38,-281.38 1194.63,-281.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1192,-335 1192,-377 1357,-377 1357,-335 1192,-335"/>
<text xml:space="preserve" text-anchor="start" x="1192" y="-363" font-family="Arial" font-size="14.00" fill="#cbd5e1">stores FHIR JPA entities</text>
<text xml:space="preserve" text-anchor="start" x="1192" y="-346.2" font-family="Arial" font-size="14.00" fill="#cbd5e1">(hapi DB, role hapi)</text>
</g>
</g>
</svg>
`;case`deploy_hybrid_target`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2608pt" height="2030pt"
 viewBox="0.00 0.00 2608.00 2030.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2015.05)">
<g id="clust1" class="cluster">
<title>cluster_hospitalzone</title>
<polygon fill="#353b43" stroke="#262b32" points="8,-776 8,-1598 1880.12,-1598 1880.12,-776 8,-776"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1585.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#cbd5e1" fill-opacity="0.701961">ZONE Z1 — HOSPITAL DATA NODE (ON&#45;PREM ·</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_nodestack</title>
<polygon fill="#0f4460" stroke="#0d374e" points="58,-826 58,-1212 1830.12,-1212 1830.12,-826 58,-826"/>
<text xml:space="preserve" text-anchor="start" x="66" y="-1199.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#b6ecf7" fill-opacity="0.701961">HOSPITAL NODE BUNDLE (DOCKER COMPOSE / HELM)</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_nodeai</title>
<polygon fill="#2225aa" stroke="#2a2490" points="108,-876 108,-1141 492.04,-1141 492.04,-876 108,-876"/>
<text xml:space="preserve" text-anchor="start" x="116" y="-1128.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">LOCAL TEXT&#45;LEVEL AI EXTRACTOR · TB4</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_nodellm</title>
<polygon fill="#2225aa" stroke="#2a2490" points="729.04,-876 729.04,-1141 1113.08,-1141 1113.08,-876 729.04,-876"/>
<text xml:space="preserve" text-anchor="start" x="737.04" y="-1128.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">HOSPITAL&#45;LOCAL OPEN&#45;WEIGHT LLM</text>
</g>
<g id="clust5" class="cluster">
<title>cluster_nodefhir</title>
<polygon fill="#2225aa" stroke="#2a2490" points="1396.08,-876 1396.08,-1141 1780.12,-1141 1780.12,-876 1396.08,-876"/>
<text xml:space="preserve" text-anchor="start" x="1404.08" y="-1128.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">LOCAL IDENTIFIABLE FHIR STORE + CONNECTORS (T1)</text>
</g>
<g id="clust6" class="cluster">
<title>cluster_hospitalehrhost</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="729.04,-1262 729.04,-1527 1113.08,-1527 1113.08,-1262 729.04,-1262"/>
<text xml:space="preserve" text-anchor="start" x="737.04" y="-1514.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">HOSPITAL CLINICAL NETWORK · TB3 (READ&#45;ONLY)</text>
</g>
<g id="clust7" class="cluster">
<title>cluster_eucentralzone</title>
<polygon fill="#353b43" stroke="#262b32" points="58,-8 58,-768 2570.16,-768 2570.16,-8 58,-8"/>
<text xml:space="preserve" text-anchor="start" x="66" y="-755.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#cbd5e1" fill-opacity="0.701961">ZONES Z2 &amp; Z3 — CENTRAL COORDINATION LAYER (EU</text>
</g>
<g id="clust8" class="cluster">
<title>cluster_centralportalhost</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="108,-258 108,-525 492.04,-525 492.04,-258 108,-258"/>
<text xml:space="preserve" text-anchor="start" x="116" y="-512.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">WEB PORTAL TIER · TB1 (OIDC + MFA)</text>
</g>
<g id="clust9" class="cluster">
<title>cluster_centralcore</title>
<polygon fill="#0f4460" stroke="#0d374e" points="679.04,-58 679.04,-697 2520.16,-697 2520.16,-58 679.04,-58"/>
<text xml:space="preserve" text-anchor="start" x="687.04" y="-684.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#b6ecf7" fill-opacity="0.701961">CENTRAL APPLICATION &amp; POLICY TIER · TB2</text>
</g>
<g id="clust10" class="cluster">
<title>cluster_centralapi</title>
<polygon fill="#2225aa" stroke="#2a2490" points="729.04,-259 729.04,-524 1113.08,-524 1113.08,-259 729.04,-259"/>
<text xml:space="preserve" text-anchor="start" x="737.04" y="-511.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">APPLICATION API + RBAC / PURPOSE POLICY ENGINE</text>
</g>
<g id="clust11" class="cluster">
<title>cluster_centraldb</title>
<polygon fill="#2225aa" stroke="#2a2490" points="2086.12,-116 2086.12,-381 2470.16,-381 2470.16,-116 2086.12,-116"/>
<text xml:space="preserve" text-anchor="start" x="2094.12" y="-368.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">OPERATIONAL, PSEUDONYMISED &amp; AUDIT POSTGRESQL ·</text>
</g>
<g id="clust12" class="cluster">
<title>cluster_centralanchor</title>
<polygon fill="#2225aa" stroke="#2a2490" points="1396.08,-361 1396.08,-626 1780.12,-626 1780.12,-361 1396.08,-361"/>
<text xml:space="preserve" text-anchor="start" x="1404.08" y="-613.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c7d2fe" fill-opacity="0.701961">OFF&#45;SYSTEM AUDIT HEAD ANCHOR</text>
</g>
<g id="clust13" class="cluster">
<title>cluster_externalzone</title>
<polygon fill="#3a404a" stroke="#292f37" points="679.04,-1606 679.04,-1992 1830.12,-1992 1830.12,-1606 679.04,-1606"/>
<text xml:space="preserve" text-anchor="start" x="687.04" y="-1979.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#cbd5e1" fill-opacity="0.701961">EXTERNAL CONSUMERS · TB6 (SERVICE BOUNDARY ONLY)</text>
</g>
<g id="clust14" class="cluster">
<title>cluster_vocabhost</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="729.04,-1656 729.04,-1921 1113.08,-1921 1113.08,-1656 729.04,-1656"/>
<text xml:space="preserve" text-anchor="start" x="737.04" y="-1908.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PINNED CLINICAL TERMINOLOGY SERVICE</text>
</g>
<g id="clust15" class="cluster">
<title>cluster_sponsorhost</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1396.08,-1656 1396.08,-1921 1780.12,-1921 1780.12,-1656 1396.08,-1656"/>
<text xml:space="preserve" text-anchor="start" x="1404.08" y="-1908.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">SPONSOR EDC / REGULATORY PORTAL</text>
</g>
<!-- aiworker -->
<g id="node1" class="node">
<title>aiworker</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="460.04,-1088 140,-1088 140,-908 460.04,-908 460.04,-1088"/>
<text xml:space="preserve" text-anchor="start" x="208.33" y="-1037.8" font-family="Arial" font-size="20.00" fill="#eef2ff">AI Extraction Worker</text>
<text xml:space="preserve" text-anchor="start" x="194.53" y="-1016.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">Python Process (python &#45;m app.ai) ·</text>
<text xml:space="preserve" text-anchor="start" x="164.13" y="-995.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">Untrusted separate worker process (role:</text>
<text xml:space="preserve" text-anchor="start" x="163.3" y="-977.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">service). Holds zero DB credentials; polls</text>
<text xml:space="preserve" text-anchor="start" x="189.11" y="-959.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">queued runs and posts evidence&#45;</text>
<text xml:space="preserve" text-anchor="start" x="197.88" y="-941.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">grounded proposals via REST.</text>
</g>
<!-- hospitalehr -->
<g id="node2" class="node">
<title>hospitalehr</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1081.08,-1474 761.04,-1474 761.04,-1294 1081.08,-1294 1081.08,-1474"/>
<text xml:space="preserve" text-anchor="start" x="851.59" y="-1435.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="847.71" y="-1411.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="792.1" y="-1390.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</text>
<text xml:space="preserve" text-anchor="start" x="810.59" y="-1369.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Source of patient clinical records,</text>
<text xml:space="preserve" text-anchor="start" x="790.15" y="-1351.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">pathology/radiology reports, lab results,</text>
<text xml:space="preserve" text-anchor="start" x="787.66" y="-1333.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">and consent. Platform never writes back</text>
<text xml:space="preserve" text-anchor="start" x="894.8" y="-1315.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">to EHR.</text>
</g>
<!-- flutterapp -->
<g id="node3" class="node">
<title>flutterapp</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="460.04,-471.5 140,-471.5 140,-290.5 460.04,-290.5 460.04,-471.5"/>
<text xml:space="preserve" text-anchor="start" x="182.75" y="-420.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Flutter Web / Desktop App</text>
<text xml:space="preserve" text-anchor="start" x="215.12" y="-399.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">Flutter / Dart (:8080) · app/lib</text>
<text xml:space="preserve" text-anchor="start" x="162.04" y="-378.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Single&#45;page clinical workbench for Nurse,</text>
<text xml:space="preserve" text-anchor="start" x="184.55" y="-360.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">PI, and Monitor roles. Talks only to</text>
<text xml:space="preserve" text-anchor="start" x="159.34" y="-342.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">FastAPI REST + SSE API; no direct DB or</text>
<text xml:space="preserve" text-anchor="start" x="265.42" y="-324.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">AI access.</text>
</g>
<!-- ollama -->
<g id="node4" class="node">
<title>ollama</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1081.08,-1088 761.04,-1088 761.04,-908 1081.08,-908 1081.08,-1088"/>
<text xml:space="preserve" text-anchor="start" x="800.45" y="-1028.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="779.45" y="-1007.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="795.16" y="-986.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Self&#45;hosted local open&#45;weight LLM for</text>
<text xml:space="preserve" text-anchor="start" x="809.77" y="-968.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">JSON&#45;schema constrained eCRF</text>
<text xml:space="preserve" text-anchor="start" x="783.49" y="-950.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">extraction. Zero data leaves the machine.</text>
</g>
<!-- hapifhir -->
<g id="node5" class="node">
<title>hapifhir</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1748.12,-1088 1428.08,-1088 1428.08,-908 1748.12,-908 1748.12,-1088"/>
<text xml:space="preserve" text-anchor="start" x="1490.86" y="-1037.8" font-family="Arial" font-size="20.00" fill="#eff6ff">HAPI FHIR R4 Server</text>
<text xml:space="preserve" text-anchor="start" x="1481.9" y="-1016.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</text>
<text xml:space="preserve" text-anchor="start" x="1473.89" y="-995.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Local FHIR R4 server seeded with</text>
<text xml:space="preserve" text-anchor="start" x="1480.55" y="-977.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">synthetic oncology patients (fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1445.12" y="-959.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">seed/load.py) for live ingest sync and FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1521.39" y="-941.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Bundle export push.</text>
</g>
<!-- backendapi -->
<g id="node6" class="node">
<title>backendapi</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1081.08,-471 761.04,-471 761.04,-291 1081.08,-291 1081.08,-471"/>
<text xml:space="preserve" text-anchor="start" x="824.9" y="-429.8" font-family="Arial" font-size="20.00" fill="#eff6ff">FastAPI Backend API</text>
<text xml:space="preserve" text-anchor="start" x="811.6" y="-408.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Python 3 / FastAPI / Uvicorn (:8000) ·</text>
<text xml:space="preserve" text-anchor="start" x="794.76" y="-387.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Owns all domain state and rules: JWT</text>
<text xml:space="preserve" text-anchor="start" x="804.34" y="-369.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">auth, RBAC, eCRF values, AI span</text>
<text xml:space="preserve" text-anchor="start" x="780.99" y="-351.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">validation, FHIR ingest/pseudonymisation,</text>
<text xml:space="preserve" text-anchor="start" x="797.26" y="-333.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">ODM/FHIR export, and hash&#45;chained</text>
<text xml:space="preserve" text-anchor="start" x="902.71" y="-315.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">audit.</text>
</g>
<!-- postgres -->
<g id="node7" class="node">
<title>postgres</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M2438.16,-311.64C2438.16,-320.67 2366.44,-328 2278.14,-328 2189.84,-328 2118.12,-320.67 2118.12,-311.64 2118.12,-311.64 2118.12,-164.36 2118.12,-164.36 2118.12,-155.33 2189.84,-148 2278.14,-148 2366.44,-148 2438.16,-155.33 2438.16,-164.36 2438.16,-164.36 2438.16,-311.64 2438.16,-311.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M2438.16,-311.64C2438.16,-302.61 2366.44,-295.27 2278.14,-295.27 2189.84,-295.27 2118.12,-302.61 2118.12,-311.64"/>
<text xml:space="preserve" text-anchor="start" x="2209.77" y="-277.8" font-family="Arial" font-size="20.00" fill="#f8fafc">PostgreSQL 16</text>
<text xml:space="preserve" text-anchor="start" x="2147.9" y="-256.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">PostgreSQL 16 (:5433) · yammic + hapi DBs</text>
<text xml:space="preserve" text-anchor="start" x="2156" y="-235.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">System of record for pseudonymised</text>
<text xml:space="preserve" text-anchor="start" x="2147.25" y="-217.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">clinical study data, AI proposals, review</text>
<text xml:space="preserve" text-anchor="start" x="2140.97" y="-199.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">decisions, pseudonym map, and append&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2223.94" y="-181.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">only audit chain.</text>
</g>
<!-- auditanchor -->
<g id="node8" class="node">
<title>auditanchor</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M1748.12,-556.64C1748.12,-565.67 1676.4,-573 1588.1,-573 1499.8,-573 1428.08,-565.67 1428.08,-556.64 1428.08,-556.64 1428.08,-409.36 1428.08,-409.36 1428.08,-400.33 1499.8,-393 1588.1,-393 1676.4,-393 1748.12,-400.33 1748.12,-409.36 1748.12,-409.36 1748.12,-556.64 1748.12,-556.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M1748.12,-556.64C1748.12,-547.61 1676.4,-540.27 1588.1,-540.27 1499.8,-540.27 1428.08,-547.61 1428.08,-556.64"/>
<text xml:space="preserve" text-anchor="start" x="1464.7" y="-513.8" font-family="Arial" font-size="20.00" fill="#fafafa">External Audit Head Anchor</text>
<text xml:space="preserve" text-anchor="start" x="1529.2" y="-492.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">ops/audit&#45;anchor.log</text>
<text xml:space="preserve" text-anchor="start" x="1470.1" y="-471.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Off&#45;database head&#45;hash anchor log</text>
<text xml:space="preserve" text-anchor="start" x="1461.76" y="-453.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">enabling detection of tail truncation on</text>
<text xml:space="preserve" text-anchor="start" x="1547.23" y="-435.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">audit_event.</text>
</g>
<!-- externaledc -->
<g id="node9" class="node">
<title>externaledc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1748.12,-1868 1428.08,-1868 1428.08,-1688 1748.12,-1688 1748.12,-1868"/>
<text xml:space="preserve" text-anchor="start" x="1521.97" y="-1820.8" font-family="Arial" font-size="20.00" fill="#f8fafc">External EDC /</text>
<text xml:space="preserve" text-anchor="start" x="1490.83" y="-1796.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Regulatory Consumer</text>
<text xml:space="preserve" text-anchor="start" x="1466.73" y="-1775.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</text>
<text xml:space="preserve" text-anchor="start" x="1455.13" y="-1754.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Downstream sponsor EDC or regulatory</text>
<text xml:space="preserve" text-anchor="start" x="1459.72" y="-1736.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">review system consuming verified&#45;only</text>
<text xml:space="preserve" text-anchor="start" x="1457.21" y="-1718.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports (never unverified AI proposals).</text>
</g>
<!-- terminologysvc -->
<g id="node10" class="node">
<title>terminologysvc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1081.08,-1868 761.04,-1868 761.04,-1688 1081.08,-1688 1081.08,-1868"/>
<text xml:space="preserve" text-anchor="start" x="824.92" y="-1808.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Terminology Services</text>
<text xml:space="preserve" text-anchor="start" x="777.69" y="-1787.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">SNOMED CT · LOINC · ICD&#45;O&#45;3 · NCIt · ATC ·</text>
<text xml:space="preserve" text-anchor="start" x="817.67" y="-1766.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reference clinical vocabularies</text>
<text xml:space="preserve" text-anchor="start" x="786.44" y="-1748.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">(Snowstorm / HAPI terminology / OHDSI</text>
<text xml:space="preserve" text-anchor="start" x="807.65" y="-1730.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Athena) pinned by edition version.</text>
</g>
<!-- aiworker&#45;&gt;ollama -->
<g id="edge1" class="edge">
<title>aiworker&#45;&gt;ollama</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="5,2" d="M460.04,-998C549.12,-998 660.18,-998 750.86,-998"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="750.72,-1000.63 758.22,-998 750.72,-995.38 750.72,-1000.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="581.54,-998 581.54,-1023 614.54,-1023 614.54,-998 581.54,-998"/>
<text xml:space="preserve" text-anchor="start" x="581.54" y="-1009" font-family="Arial" font-size="14.00" fill="#cbd0fd">[...]</text>
</g>
<!-- aiworker&#45;&gt;backendapi -->
<g id="edge3" class="edge">
<title>aiworker&#45;&gt;backendapi</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M391.03,-908.28C505.99,-793.7 704.18,-596.17 822.61,-478.13"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="824.33,-480.12 827.79,-472.96 820.63,-476.4 824.33,-480.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="581.54,-771.9 581.54,-796.9 614.54,-796.9 614.54,-771.9 581.54,-771.9"/>
<text xml:space="preserve" text-anchor="start" x="581.54" y="-782.9" font-family="Arial" font-size="14.00" fill="#eff5fd">[...]</text>
</g>
<!-- aiworker&#45;&gt;terminologysvc -->
<g id="edge10" class="edge">
<title>aiworker&#45;&gt;terminologysvc</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M352.26,-1087.72C419.86,-1202.57 545.93,-1405.11 679.04,-1559 716.13,-1601.88 761.15,-1644.78 802.19,-1681.09"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="800.44,-1683.05 807.8,-1686.03 803.91,-1679.1 800.44,-1683.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="525.04,-1545.23 525.04,-1587.23 671.04,-1587.23 671.04,-1545.23 525.04,-1545.23"/>
<text xml:space="preserve" text-anchor="start" x="525.04" y="-1573.23" font-family="Arial" font-size="14.00" fill="#bbfcd3">references pinned</text>
<text xml:space="preserve" text-anchor="start" x="525.04" y="-1556.43" font-family="Arial" font-size="14.00" fill="#bbfcd3">clinical code systems</text>
</g>
<!-- hospitalehr&#45;&gt;hapifhir -->
<g id="edge2" class="edge">
<title>hospitalehr&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1079.19,-1294.01C1163.48,-1245.6 1269.08,-1184.76 1363.08,-1130 1383.47,-1118.12 1404.88,-1105.59 1426.04,-1093.16"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1427.34,-1095.44 1432.47,-1089.38 1424.68,-1090.92 1427.34,-1095.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1146.08,-1255.42 1146.08,-1297.42 1363.08,-1297.42 1363.08,-1255.42 1146.08,-1255.42"/>
<text xml:space="preserve" text-anchor="start" x="1146.08" y="-1283.42" font-family="Arial" font-size="14.00" fill="#bbfcd3">exposes clinical resources (FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1146.08" y="-1266.62" font-family="Arial" font-size="14.00" fill="#bbfcd3">R4 / HL7v2 / CSV in target)</text>
</g>
<!-- flutterapp&#45;&gt;backendapi -->
<g id="edge7" class="edge">
<title>flutterapp&#45;&gt;backendapi</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M460.04,-381C549.12,-381 660.18,-381 750.86,-381"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="750.72,-383.63 758.22,-381 750.72,-378.38 750.72,-383.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="581.54,-381 581.54,-406 614.54,-406 614.54,-381 581.54,-381"/>
<text xml:space="preserve" text-anchor="start" x="581.54" y="-392" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- hapifhir&#45;&gt;postgres -->
<g id="edge4" class="edge">
<title>hapifhir&#45;&gt;postgres</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1670.39,-908.21C1800.3,-764.71 2053.74,-484.77 2188.28,-336.16"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2189.87,-338.31 2192.96,-330.99 2185.98,-334.78 2189.87,-338.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1888.12,-663.5 1888.12,-705.5 2053.12,-705.5 2053.12,-663.5 1888.12,-663.5"/>
<text xml:space="preserve" text-anchor="start" x="1888.12" y="-691.5" font-family="Arial" font-size="14.00" fill="#cbd5e1">stores FHIR JPA entities</text>
<text xml:space="preserve" text-anchor="start" x="1888.12" y="-674.7" font-family="Arial" font-size="14.00" fill="#cbd5e1">(hapi DB, role hapi)</text>
</g>
<!-- backendapi&#45;&gt;hapifhir -->
<g id="edge8" class="edge">
<title>backendapi&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1080.98,-395.22C1175.43,-411.9 1290.57,-448.01 1363.08,-526 1404.26,-570.29 1373.74,-601.81 1396.08,-658 1429.95,-743.2 1481.44,-833.4 1522.43,-899.47"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1520.09,-900.68 1526.28,-905.65 1524.55,-897.9 1520.09,-900.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1238.08,-526 1238.08,-551 1271.08,-551 1271.08,-526 1238.08,-526"/>
<text xml:space="preserve" text-anchor="start" x="1238.08" y="-537" font-family="Arial" font-size="14.00" fill="#bbfcd3">[...]</text>
</g>
<!-- backendapi&#45;&gt;postgres -->
<g id="edge5" class="edge">
<title>backendapi&#45;&gt;postgres</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" d="M1080.81,-331.25C1102.58,-325.72 1124.77,-320.75 1146.08,-317 1483.39,-257.71 1884.65,-242.52 2107.13,-238.87"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2107.1,-241.5 2114.56,-238.76 2107.02,-236.25 2107.1,-241.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1571.6,-280.86 1571.6,-305.86 1604.6,-305.86 1604.6,-280.86 1571.6,-280.86"/>
<text xml:space="preserve" text-anchor="start" x="1571.6" y="-291.86" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- backendapi&#45;&gt;auditanchor -->
<g id="edge6" class="edge">
<title>backendapi&#45;&gt;auditanchor</title>
<path fill="none" stroke="#b45309" stroke-width="2" d="M1080.86,-354.93C1165.75,-346.14 1271.38,-343.5 1363.08,-366 1388.49,-372.24 1414.22,-381.92 1438.74,-393.1"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1437.42,-395.38 1445.33,-396.17 1439.64,-390.62 1437.42,-395.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1238.08,-366 1238.08,-391 1271.08,-391 1271.08,-366 1238.08,-366"/>
<text xml:space="preserve" text-anchor="start" x="1238.08" y="-377" font-family="Arial" font-size="14.00" fill="#ffe0c2">[...]</text>
</g>
<!-- backendapi&#45;&gt;externaledc -->
<g id="edge9" class="edge">
<title>backendapi&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M990.21,-470.88C1084.63,-598.82 1255.71,-843.47 1363.08,-1073 1369.7,-1087.15 1495.72,-1487.23 1555.78,-1678.28"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1553.19,-1678.79 1557.94,-1685.16 1558.2,-1677.22 1553.19,-1678.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1238.08,-1073 1238.08,-1098 1271.08,-1098 1271.08,-1073 1238.08,-1073"/>
<text xml:space="preserve" text-anchor="start" x="1238.08" y="-1084" font-family="Arial" font-size="14.00" fill="#bbfcd3">[...]</text>
</g>
</g>
</svg>
`;case`journey_ingest`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3737pt" height="1660pt"
 viewBox="0.00 0.00 3737.00 1660.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1645.05)">
<!-- nurse -->
<g id="node1" class="node">
<title>nurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1050 0,-1050 0,-870 320.04,-870 320.04,-1050"/>
<text xml:space="preserve" text-anchor="start" x="16.06" y="-990" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Data Manager</text>
<text xml:space="preserve" text-anchor="start" x="53.31" y="-967" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI extraction proposals</text>
<text xml:space="preserve" text-anchor="start" x="32.48" y="-949" font-family="Arial" font-size="15.00" fill="#cbd5e1">(Accept/Correct/Reject/Defer), triggers</text>
<text xml:space="preserve" text-anchor="start" x="42.47" y="-931" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes data</text>
<text xml:space="preserve" text-anchor="start" x="133.34" y="-913" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries.</text>
</g>
<!-- integrationsscreen -->
<g id="node2" class="node">
<title>integrationsscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="916.56,-1050 596.52,-1050 596.52,-870 916.56,-870 916.56,-1050"/>
<text xml:space="preserve" text-anchor="start" x="694.84" y="-993.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Integrations &amp;</text>
<text xml:space="preserve" text-anchor="start" x="673.74" y="-969.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Sync Screen</text>
<text xml:space="preserve" text-anchor="start" x="618.15" y="-948.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/integrations/integrations_screen</text>
<text xml:space="preserve" text-anchor="start" x="619.84" y="-927.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Triggers full/incremental HAPI FHIR sync</text>
<text xml:space="preserve" text-anchor="start" x="615.64" y="-909.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">runs and displays sync history and counts.</text>
</g>
<!-- apiclient -->
<g id="node3" class="node">
<title>apiclient</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1531.74,-1050 1211.7,-1050 1211.7,-870 1531.74,-870 1531.74,-1050"/>
<text xml:space="preserve" text-anchor="start" x="1270.03" y="-981.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">HTTP / SSE API Client</text>
<text xml:space="preserve" text-anchor="start" x="1318.6" y="-960.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/api/api.dart</text>
<text xml:space="preserve" text-anchor="start" x="1234.58" y="-939.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Typed REST client (live backend or read&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1271.25" y="-921.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">only offline snapshot fallback).</text>
</g>
<!-- ingestroutes -->
<g id="node4" class="node">
<title>ingestroutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2251.21,-1050 1931.17,-1050 1931.17,-870 2251.21,-870 2251.21,-1050"/>
<text xml:space="preserve" text-anchor="start" x="2005.04" y="-990.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Ingest Router</text>
<text xml:space="preserve" text-anchor="start" x="2006.27" y="-969.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="1979.46" y="-948.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for /integrations, POST</text>
<text xml:space="preserve" text-anchor="start" x="2003.64" y="-930.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/integrations/fhir/sync, and</text>
<text xml:space="preserve" text-anchor="start" x="2019.07" y="-912.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/integrations/fhir/runs.</text>
</g>
<!-- securityauth -->
<g id="node5" class="node">
<title>securityauth</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2928.63,-1195 2608.59,-1195 2608.59,-1015 2928.63,-1015 2928.63,-1195"/>
<text xml:space="preserve" text-anchor="start" x="2677.46" y="-1135.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Auth &amp; RBAC Guard</text>
<text xml:space="preserve" text-anchor="start" x="2698.52" y="-1114.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/security.py</text>
<text xml:space="preserve" text-anchor="start" x="2625.65" y="-1093.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">HS256 JWT issuance/verification (8h TTL),</text>
<text xml:space="preserve" text-anchor="start" x="2635.64" y="-1075.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">PBKDF2 password hashing, server&#45;side</text>
<text xml:space="preserve" text-anchor="start" x="2635.65" y="-1057.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">role checks (nurse, pi, monitor, service).</text>
</g>
<!-- fhirsync -->
<g id="node6" class="node">
<title>fhirsync</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2928.63,-905 2608.59,-905 2608.59,-725 2928.63,-725 2928.63,-905"/>
<text xml:space="preserve" text-anchor="start" x="2659.71" y="-863.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Sync &amp; Normaliser</text>
<text xml:space="preserve" text-anchor="start" x="2663.47" y="-842.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/fhir.py · sync.py</text>
<text xml:space="preserve" text-anchor="start" x="2644.38" y="-821.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Pulls Patient, Condition, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="2682.74" y="-803.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationAdministration,</text>
<text xml:space="preserve" text-anchor="start" x="2629.82" y="-785.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">DocumentReference from HAPI FHIR R4;</text>
<text xml:space="preserve" text-anchor="start" x="2641.04" y="-767.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">stores fhir_fact and source_document;</text>
<text xml:space="preserve" text-anchor="start" x="2716.08" y="-749.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">queues AI runs.</text>
</g>
<!-- hapifhir -->
<g id="node7" class="node">
<title>hapifhir</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3707.19,-1630 3387.15,-1630 3387.15,-1450 3707.19,-1450 3707.19,-1630"/>
<text xml:space="preserve" text-anchor="start" x="3449.93" y="-1579.8" font-family="Arial" font-size="20.00" fill="#eff6ff">HAPI FHIR R4 Server</text>
<text xml:space="preserve" text-anchor="start" x="3440.97" y="-1558.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</text>
<text xml:space="preserve" text-anchor="start" x="3432.96" y="-1537.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Local FHIR R4 server seeded with</text>
<text xml:space="preserve" text-anchor="start" x="3439.62" y="-1519.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">synthetic oncology patients (fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3404.19" y="-1501.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">seed/load.py) for live ingest sync and FHIR</text>
<text xml:space="preserve" text-anchor="start" x="3480.46" y="-1483.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Bundle export push.</text>
</g>
<!-- pseudonymiser -->
<g id="node8" class="node">
<title>pseudonymiser</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3707.19,-1340 3387.15,-1340 3387.15,-1160 3707.19,-1160 3707.19,-1340"/>
<text xml:space="preserve" text-anchor="start" x="3446.03" y="-1280.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">HMAC Pseudonymiser</text>
<text xml:space="preserve" text-anchor="start" x="3458.99" y="-1259.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/pseudo.py</text>
<text xml:space="preserve" text-anchor="start" x="3421.71" y="-1238.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Irreversibly hashes hospital MRN with</text>
<text xml:space="preserve" text-anchor="start" x="3403.77" y="-1220.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">PSEUDONYM_KEY into pseudonym_map;</text>
<text xml:space="preserve" text-anchor="start" x="3422.11" y="-1202.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">strips direct identifiers before storage.</text>
</g>
<!-- ingeststore -->
<g id="node9" class="node">
<title>ingeststore</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M3707.19,-1033.64C3707.19,-1042.67 3635.47,-1050 3547.17,-1050 3458.87,-1050 3387.15,-1042.67 3387.15,-1033.64 3387.15,-1033.64 3387.15,-886.36 3387.15,-886.36 3387.15,-877.33 3458.87,-870 3547.17,-870 3635.47,-870 3707.19,-877.33 3707.19,-886.36 3707.19,-886.36 3707.19,-1033.64 3707.19,-1033.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M3707.19,-1033.64C3707.19,-1024.61 3635.47,-1017.27 3547.17,-1017.27 3458.87,-1017.27 3387.15,-1024.61 3387.15,-1033.64"/>
<text xml:space="preserve" text-anchor="start" x="3484.37" y="-1002.8" font-family="Arial" font-size="20.00" fill="#fafafa">FHIR Ingest &amp;</text>
<text xml:space="preserve" text-anchor="start" x="3461.57" y="-978.8" font-family="Arial" font-size="20.00" fill="#fafafa">Pseudonym Tables</text>
<text xml:space="preserve" text-anchor="start" x="3427.94" y="-957.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">fhir_sync_run, pseudonym_map, fhir_fact</text>
<text xml:space="preserve" text-anchor="start" x="3417.14" y="-936.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Sync run telemetry, keyed MRN HMAC</text>
<text xml:space="preserve" text-anchor="start" x="3406.68" y="-918.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">map (unreadable via API), and normalized</text>
<text xml:space="preserve" text-anchor="start" x="3509.67" y="-900.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">FHIR facts.</text>
</g>
<!-- clinicaloperationaldb -->
<g id="node10" class="node">
<title>clinicaloperationaldb</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M3707.19,-743.64C3707.19,-752.67 3635.47,-760 3547.17,-760 3458.87,-760 3387.15,-752.67 3387.15,-743.64 3387.15,-743.64 3387.15,-596.36 3387.15,-596.36 3387.15,-587.33 3458.87,-580 3547.17,-580 3635.47,-580 3707.19,-587.33 3707.19,-596.36 3707.19,-596.36 3707.19,-743.64 3707.19,-743.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M3707.19,-743.64C3707.19,-734.61 3635.47,-727.27 3547.17,-727.27 3458.87,-727.27 3387.15,-734.61 3387.15,-743.64"/>
<text xml:space="preserve" text-anchor="start" x="3467.12" y="-712.8" font-family="Arial" font-size="20.00" fill="#fafafa">Operational Study</text>
<text xml:space="preserve" text-anchor="start" x="3478.81" y="-688.8" font-family="Arial" font-size="20.00" fill="#fafafa">&amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="3406.99" y="-667.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</text>
<text xml:space="preserve" text-anchor="start" x="3423.36" y="-646.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Pseudonymised cohort, visits, source</text>
<text xml:space="preserve" text-anchor="start" x="3417.12" y="-628.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">documents, verified eCRF values, SDV</text>
<text xml:space="preserve" text-anchor="start" x="3469.2" y="-610.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">flags, and data queries.</text>
</g>
<!-- auditchain -->
<g id="node11" class="node">
<title>auditchain</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3707.19,-470 3387.15,-470 3387.15,-290 3707.19,-290 3707.19,-470"/>
<text xml:space="preserve" text-anchor="start" x="3421.55" y="-419.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Service</text>
<text xml:space="preserve" text-anchor="start" x="3485.37" y="-398.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="3436.49" y="-377.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Computes SHA&#45;256(prev_hash +</text>
<text xml:space="preserve" text-anchor="start" x="3473.79" y="-359.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">canonical_json) under</text>
<text xml:space="preserve" text-anchor="start" x="3411.69" y="-341.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock; verifies full chain</text>
<text xml:space="preserve" text-anchor="start" x="3438.35" y="-323.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">and writes external head anchor.</text>
</g>
<!-- aiextractiondb -->
<g id="node12" class="node">
<title>aiextractiondb</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M3707.19,-163.64C3707.19,-172.67 3635.47,-180 3547.17,-180 3458.87,-180 3387.15,-172.67 3387.15,-163.64 3387.15,-163.64 3387.15,-16.36 3387.15,-16.36 3387.15,-7.33 3458.87,0 3547.17,0 3635.47,0 3707.19,-7.33 3707.19,-16.36 3707.19,-16.36 3707.19,-163.64 3707.19,-163.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M3707.19,-163.64C3707.19,-154.61 3635.47,-147.27 3547.17,-147.27 3458.87,-147.27 3387.15,-154.61 3387.15,-163.64"/>
<text xml:space="preserve" text-anchor="start" x="3433.79" y="-129.8" font-family="Arial" font-size="20.00" fill="#fafafa">AI Runs &amp; Review Tables</text>
<text xml:space="preserve" text-anchor="start" x="3424.33" y="-108.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">extraction_run, extraction, review_decision</text>
<text xml:space="preserve" text-anchor="start" x="3430.44" y="-87.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Queued/completed extraction runs,</text>
<text xml:space="preserve" text-anchor="start" x="3427.51" y="-69.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">proposed/abstained extractions with</text>
<text xml:space="preserve" text-anchor="start" x="3423.75" y="-51.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">evidence spans, and human decision</text>
<text xml:space="preserve" text-anchor="start" x="3523" y="-33.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">history.</text>
</g>
<!-- nurse&#45;&gt;integrationsscreen -->
<g id="edge1" class="edge">
<title>nurse&#45;&gt;integrationsscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.95,-960C402.17,-960 502.56,-960 586.23,-960"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="586.09,-962.63 593.59,-960 586.09,-957.38 586.09,-962.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-963 383.04,-995.8 407.04,-995.8 407.04,-963 383.04,-963"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-976.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-963 410.04,-995.8 533.52,-995.8 533.52,-963 410.04,-963"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-973.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Clicks Sync now</text>
</g>
<!-- integrationsscreen&#45;&gt;apiclient -->
<g id="edge2" class="edge">
<title>integrationsscreen&#45;&gt;apiclient</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M916.25,-960C1003.71,-960 1112.3,-960 1201.39,-960"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1201.35,-962.63 1208.85,-960 1201.35,-957.38 1201.35,-962.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="979.56,-963 979.56,-995.8 1003.56,-995.8 1003.56,-963 979.56,-963"/>
<text xml:space="preserve" text-anchor="start" x="987.67" y="-976.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1006.56,-963 1006.56,-995.8 1148.7,-995.8 1148.7,-963 1006.56,-963"/>
<text xml:space="preserve" text-anchor="start" x="1009.56" y="-973.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">2. Triggers FHIR sync</text>
</g>
<!-- apiclient&#45;&gt;ingestroutes -->
<g id="edge3" class="edge">
<title>apiclient&#45;&gt;ingestroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1531.5,-960C1647.01,-960 1803.15,-960 1921,-960"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1920.68,-962.63 1928.18,-960 1920.68,-957.38 1920.68,-962.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1594.74,-963 1594.74,-1002.6 1618.74,-1002.6 1618.74,-963 1594.74,-963"/>
<text xml:space="preserve" text-anchor="start" x="1602.85" y="-979.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1621.74,-963 1621.74,-1002.6 1868.17,-1002.6 1868.17,-963 1621.74,-963"/>
<text xml:space="preserve" text-anchor="start" x="1624.74" y="-985.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">3. POST /integrations/fhir/sync (Bearer</text>
<text xml:space="preserve" text-anchor="start" x="1728.24" y="-968.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">JWT)</text>
</g>
<!-- ingestroutes&#45;&gt;securityauth -->
<g id="edge4" class="edge">
<title>ingestroutes&#45;&gt;securityauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2250.97,-994.09C2355.43,-1016.51 2491.99,-1045.83 2598.48,-1068.69"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2597.85,-1071.24 2605.73,-1070.25 2598.95,-1066.11 2597.85,-1071.24"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2314.21,-1056.96 2314.21,-1089.76 2338.21,-1089.76 2338.21,-1056.96 2314.21,-1056.96"/>
<text xml:space="preserve" text-anchor="start" x="2322.31" y="-1070.16" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2341.21,-1056.96 2341.21,-1089.76 2545.59,-1089.76 2545.59,-1056.96 2341.21,-1056.96"/>
<text xml:space="preserve" text-anchor="start" x="2344.21" y="-1067.76" font-family="Arial" font-size="14.00" fill="#c9c9c9">4. Verifies JWT &amp; role (nurse/pi)</text>
</g>
<!-- ingestroutes&#45;&gt;fhirsync -->
<g id="edge5" class="edge">
<title>ingestroutes&#45;&gt;fhirsync</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2250.97,-925.91C2355.43,-903.49 2491.99,-874.17 2598.48,-851.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2598.95,-853.89 2605.73,-849.75 2597.85,-848.76 2598.95,-853.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2358.93,-911.96 2358.93,-944.76 2382.93,-944.76 2382.93,-911.96 2358.93,-911.96"/>
<text xml:space="preserve" text-anchor="start" x="2367.04" y="-925.16" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2385.93,-911.96 2385.93,-944.76 2500.87,-944.76 2500.87,-911.96 2385.93,-911.96"/>
<text xml:space="preserve" text-anchor="start" x="2388.93" y="-922.76" font-family="Arial" font-size="14.00" fill="#c9c9c9">5. Starts sync run</text>
</g>
<!-- fhirsync&#45;&gt;hapifhir -->
<g id="edge6" class="edge">
<title>fhirsync&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2885.95,-904.91C2902.19,-921.73 2917.2,-940.28 2928.63,-960 2990.08,-1065.97 2915.41,-1130.8 2988.63,-1229 3084.93,-1358.14 3251.58,-1440.89 3377.68,-1488.29"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3376.66,-1490.72 3384.61,-1490.87 3378.49,-1485.8 3376.66,-1490.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3018.44,-1466.74 3018.44,-1506.34 3042.44,-1506.34 3042.44,-1466.74 3018.44,-1466.74"/>
<text xml:space="preserve" text-anchor="start" x="3026.55" y="-1483.34" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3045.44,-1466.74 3045.44,-1506.34 3297.34,-1506.34 3297.34,-1466.74 3045.44,-1466.74"/>
<text xml:space="preserve" text-anchor="start" x="3048.44" y="-1489.34" font-family="Arial" font-size="14.00" fill="#bbfcd3">6. GET Patient, Condition, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="3107.19" y="-1472.54" font-family="Arial" font-size="14.00" fill="#bbfcd3">DocumentReference</text>
</g>
<!-- fhirsync&#45;&gt;pseudonymiser -->
<g id="edge7" class="edge">
<title>fhirsync&#45;&gt;pseudonymiser</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2871.7,-904.86C2907.35,-933.96 2948.51,-965.11 2988.63,-990 3113.1,-1067.21 3264.22,-1136.32 3377.71,-1183.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3376.47,-1186.16 3384.4,-1186.63 3378.49,-1181.32 3376.47,-1186.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2991.63,-1159.38 2991.63,-1198.98 3015.63,-1198.98 3015.63,-1159.38 2991.63,-1159.38"/>
<text xml:space="preserve" text-anchor="start" x="2999.74" y="-1175.98" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3018.63,-1159.38 3018.63,-1198.98 3324.15,-1198.98 3324.15,-1159.38 3018.63,-1159.38"/>
<text xml:space="preserve" text-anchor="start" x="3021.63" y="-1181.98" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. Hashes MRN with PSEUDONYM_KEY (strips</text>
<text xml:space="preserve" text-anchor="start" x="3160.5" y="-1165.18" font-family="Arial" font-size="14.00" fill="#c9c9c9">PII)</text>
</g>
<!-- fhirsync&#45;&gt;ingeststore -->
<g id="edge8" class="edge">
<title>fhirsync&#45;&gt;ingeststore</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2928.17,-844.61C3058.41,-868.92 3242.5,-903.3 3375.85,-928.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3375.34,-930.77 3383.19,-929.57 3376.3,-925.61 3375.34,-930.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3027.4,-920.15 3027.4,-959.75 3051.4,-959.75 3051.4,-920.15 3027.4,-920.15"/>
<text xml:space="preserve" text-anchor="start" x="3035.51" y="-936.75" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3054.4,-920.15 3054.4,-959.75 3288.38,-959.75 3288.38,-920.15 3054.4,-920.15"/>
<text xml:space="preserve" text-anchor="start" x="3057.4" y="-942.75" font-family="Arial" font-size="14.00" fill="#c9c9c9">8. Writes pseudonym_map, fhir_fact,</text>
<text xml:space="preserve" text-anchor="start" x="3129.37" y="-925.95" font-family="Arial" font-size="14.00" fill="#c9c9c9">fhir_sync_run</text>
</g>
<!-- fhirsync&#45;&gt;clinicaloperationaldb -->
<g id="edge9" class="edge">
<title>fhirsync&#45;&gt;clinicaloperationaldb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2928.17,-785.39C3058.41,-761.08 3242.5,-726.7 3375.85,-701.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3376.3,-704.39 3383.19,-700.43 3375.34,-699.23 3376.3,-704.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3017.66,-775.15 3017.66,-814.75 3041.66,-814.75 3041.66,-775.15 3017.66,-775.15"/>
<text xml:space="preserve" text-anchor="start" x="3025.77" y="-791.75" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3044.66,-775.15 3044.66,-814.75 3298.12,-814.75 3298.12,-775.15 3044.66,-775.15"/>
<text xml:space="preserve" text-anchor="start" x="3047.66" y="-797.75" font-family="Arial" font-size="14.00" fill="#c9c9c9">9. Upserts pseudonymised participant &amp;</text>
<text xml:space="preserve" text-anchor="start" x="3115.75" y="-780.95" font-family="Arial" font-size="14.00" fill="#c9c9c9">source_document</text>
</g>
<!-- fhirsync&#45;&gt;auditchain -->
<g id="edge10" class="edge">
<title>fhirsync&#45;&gt;auditchain</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2877.86,-725.01C2912.22,-698.4 2951.07,-670.25 2988.63,-647.2 3113.88,-570.35 3264.62,-499.28 3377.76,-449.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3378.61,-452.28 3384.44,-446.88 3376.51,-447.47 3378.61,-452.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3037.88,-650.2 3037.88,-683 3061.88,-683 3061.88,-650.2 3037.88,-650.2"/>
<text xml:space="preserve" text-anchor="start" x="3045.99" y="-663.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3064.88,-650.2 3064.88,-683 3277.9,-683 3277.9,-650.2 3064.88,-650.2"/>
<text xml:space="preserve" text-anchor="start" x="3067.88" y="-661" font-family="Arial" font-size="14.00" fill="#c9c9c9">10. Appends fhir.sync audit event</text>
</g>
<!-- fhirsync&#45;&gt;aiextractiondb -->
<g id="edge11" class="edge">
<title>fhirsync&#45;&gt;aiextractiondb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2800.56,-725.18C2835.08,-635.49 2898.21,-498 2988.63,-405.4 3098.43,-292.96 3256.91,-208.55 3376.86,-155.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3377.57,-158.03 3383.38,-152.61 3375.46,-153.23 3377.57,-158.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3030.21,-408.4 3030.21,-448 3061.78,-448 3061.78,-408.4 3030.21,-408.4"/>
<text xml:space="preserve" text-anchor="start" x="3038.21" y="-425" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">10</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3064.78,-408.4 3064.78,-448 3285.57,-448 3285.57,-408.4 3064.78,-408.4"/>
<text xml:space="preserve" text-anchor="start" x="3067.78" y="-431" font-family="Arial" font-size="14.00" fill="#c9c9c9">11. Queues extraction_run for new</text>
<text xml:space="preserve" text-anchor="start" x="3140.94" y="-414.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">documents</text>
</g>
</g>
</svg>
`;case`journey_screening_enrolment`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3170pt" height="1352pt"
 viewBox="0.00 0.00 3170.00 1352.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1337.26)">
<!-- patient -->
<g id="node1" class="node">
<title>patient</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1322.21 0,-1322.21 0,-1142.21 320.04,-1142.21 320.04,-1322.21"/>
<text xml:space="preserve" text-anchor="start" x="100.54" y="-1253.21" font-family="Arial" font-size="20.00" fill="#f8fafc">Study Patient</text>
<text xml:space="preserve" text-anchor="start" x="39.97" y="-1230.21" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oncology trial subject whose clinical</text>
<text xml:space="preserve" text-anchor="start" x="31.62" y="-1212.21" font-family="Arial" font-size="15.00" fill="#cbd5e1">records reside in the hospital EHR and</text>
<text xml:space="preserve" text-anchor="start" x="35.78" y="-1194.21" font-family="Arial" font-size="15.00" fill="#cbd5e1">who provides granular study consent.</text>
</g>
<!-- hospitalehr -->
<g id="node2" class="node">
<title>hospitalehr</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1036.45,-1322.21 716.41,-1322.21 716.41,-1142.21 1036.45,-1142.21 1036.45,-1322.21"/>
<text xml:space="preserve" text-anchor="start" x="806.96" y="-1284.01" font-family="Arial" font-size="20.00" fill="#f8fafc">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="803.08" y="-1260.01" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="747.47" y="-1239.01" font-family="Arial" font-size="13.00" fill="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</text>
<text xml:space="preserve" text-anchor="start" x="765.96" y="-1217.41" font-family="Arial" font-size="15.00" fill="#cbd5e1">Source of patient clinical records,</text>
<text xml:space="preserve" text-anchor="start" x="745.53" y="-1199.41" font-family="Arial" font-size="15.00" fill="#cbd5e1">pathology/radiology reports, lab results,</text>
<text xml:space="preserve" text-anchor="start" x="743.04" y="-1181.41" font-family="Arial" font-size="15.00" fill="#cbd5e1">and consent. Platform never writes back</text>
<text xml:space="preserve" text-anchor="start" x="850.17" y="-1163.41" font-family="Arial" font-size="15.00" fill="#cbd5e1">to EHR.</text>
</g>
<!-- fhirsync -->
<g id="node3" class="node">
<title>fhirsync</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1036.45,-1007.21 716.41,-1007.21 716.41,-827.21 1036.45,-827.21 1036.45,-1007.21"/>
<text xml:space="preserve" text-anchor="start" x="767.52" y="-966.01" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Sync &amp; Normaliser</text>
<text xml:space="preserve" text-anchor="start" x="771.29" y="-945.01" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/fhir.py · sync.py</text>
<text xml:space="preserve" text-anchor="start" x="752.2" y="-923.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">Pulls Patient, Condition, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="790.56" y="-905.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationAdministration,</text>
<text xml:space="preserve" text-anchor="start" x="737.64" y="-887.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">DocumentReference from HAPI FHIR R4;</text>
<text xml:space="preserve" text-anchor="start" x="748.86" y="-869.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">stores fhir_fact and source_document;</text>
<text xml:space="preserve" text-anchor="start" x="823.9" y="-851.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">queues AI runs.</text>
</g>
<!-- hapifhir -->
<g id="node4" class="node">
<title>hapifhir</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1765.3,-1310.21 1445.26,-1310.21 1445.26,-1130.21 1765.3,-1130.21 1765.3,-1310.21"/>
<text xml:space="preserve" text-anchor="start" x="1508.04" y="-1260.01" font-family="Arial" font-size="20.00" fill="#eff6ff">HAPI FHIR R4 Server</text>
<text xml:space="preserve" text-anchor="start" x="1499.08" y="-1239.01" font-family="Arial" font-size="13.00" fill="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</text>
<text xml:space="preserve" text-anchor="start" x="1491.06" y="-1217.41" font-family="Arial" font-size="15.00" fill="#bfdbfe">Local FHIR R4 server seeded with</text>
<text xml:space="preserve" text-anchor="start" x="1497.72" y="-1199.41" font-family="Arial" font-size="15.00" fill="#bfdbfe">synthetic oncology patients (fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1462.29" y="-1181.41" font-family="Arial" font-size="15.00" fill="#bfdbfe">seed/load.py) for live ingest sync and FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1538.56" y="-1163.41" font-family="Arial" font-size="15.00" fill="#bfdbfe">Bundle export push.</text>
</g>
<!-- pseudonymiser -->
<g id="node5" class="node">
<title>pseudonymiser</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1765.3,-1007.21 1445.26,-1007.21 1445.26,-827.21 1765.3,-827.21 1765.3,-1007.21"/>
<text xml:space="preserve" text-anchor="start" x="1504.13" y="-948.01" font-family="Arial" font-size="20.00" fill="#f0f9ff">HMAC Pseudonymiser</text>
<text xml:space="preserve" text-anchor="start" x="1517.1" y="-927.01" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/pseudo.py</text>
<text xml:space="preserve" text-anchor="start" x="1479.82" y="-905.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">Irreversibly hashes hospital MRN with</text>
<text xml:space="preserve" text-anchor="start" x="1461.88" y="-887.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">PSEUDONYM_KEY into pseudonym_map;</text>
<text xml:space="preserve" text-anchor="start" x="1480.22" y="-869.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">strips direct identifiers before storage.</text>
</g>
<!-- clinicaloperationaldb -->
<g id="node6" class="node">
<title>clinicaloperationaldb</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M1765.3,-700.85C1765.3,-709.87 1693.57,-717.21 1605.28,-717.21 1516.98,-717.21 1445.26,-709.87 1445.26,-700.85 1445.26,-700.85 1445.26,-553.57 1445.26,-553.57 1445.26,-544.54 1516.98,-537.21 1605.28,-537.21 1693.57,-537.21 1765.3,-544.54 1765.3,-553.57 1765.3,-553.57 1765.3,-700.85 1765.3,-700.85"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M1765.3,-700.85C1765.3,-691.82 1693.57,-684.48 1605.28,-684.48 1516.98,-684.48 1445.26,-691.82 1445.26,-700.85"/>
<text xml:space="preserve" text-anchor="start" x="1525.23" y="-670.01" font-family="Arial" font-size="20.00" fill="#fafafa">Operational Study</text>
<text xml:space="preserve" text-anchor="start" x="1536.92" y="-646.01" font-family="Arial" font-size="20.00" fill="#fafafa">&amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="1465.1" y="-625.01" font-family="Arial" font-size="13.00" fill="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</text>
<text xml:space="preserve" text-anchor="start" x="1481.47" y="-603.41" font-family="Arial" font-size="15.00" fill="#d4d4d4">Pseudonymised cohort, visits, source</text>
<text xml:space="preserve" text-anchor="start" x="1475.22" y="-585.41" font-family="Arial" font-size="15.00" fill="#d4d4d4">documents, verified eCRF values, SDV</text>
<text xml:space="preserve" text-anchor="start" x="1527.31" y="-567.41" font-family="Arial" font-size="15.00" fill="#d4d4d4">flags, and data queries.</text>
</g>
<!-- pi -->
<g id="node7" class="node">
<title>pi</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1036.45,-372.21 716.41,-372.21 716.41,-192.21 1036.45,-192.21 1036.45,-372.21"/>
<text xml:space="preserve" text-anchor="start" x="764.72" y="-303.21" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="750.13" y="-280.21" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study enrolment, reviews AI</text>
<text xml:space="preserve" text-anchor="start" x="735.92" y="-262.21" font-family="Arial" font-size="15.00" fill="#cbd5e1">proposals, opens and closes data queries,</text>
<text xml:space="preserve" text-anchor="start" x="816.82" y="-244.21" font-family="Arial" font-size="15.00" fill="#cbd5e1">approves exports.</text>
</g>
<!-- dashboardscreen -->
<g id="node8" class="node">
<title>dashboardscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1765.3,-205.21 1445.26,-205.21 1445.26,-25.21 1765.3,-25.21 1765.3,-205.21"/>
<text xml:space="preserve" text-anchor="start" x="1493.54" y="-146.01" font-family="Arial" font-size="20.00" fill="#f0f9ff">Study Dashboard Screen</text>
<text xml:space="preserve" text-anchor="start" x="1467.23" y="-125.01" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/dashboard/dashboard_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="1476.06" y="-103.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">Study KPIs: enrolment vs target, eCRF</text>
<text xml:space="preserve" text-anchor="start" x="1467.69" y="-85.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">completeness, AI acceptance rate, needs</text>
<text xml:space="preserve" text-anchor="start" x="1466.44" y="-67.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">attention, open queries, SDV, audit count.</text>
</g>
<!-- coreroutes -->
<g id="node9" class="node">
<title>coreroutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2452.88,-205.21 2132.84,-205.21 2132.84,-25.21 2452.88,-25.21 2452.88,-205.21"/>
<text xml:space="preserve" text-anchor="start" x="2158.37" y="-164.01" font-family="Arial" font-size="20.00" fill="#f0f9ff">Core Clinical &amp; Review Router</text>
<text xml:space="preserve" text-anchor="start" x="2227.09" y="-143.01" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="2193.22" y="-121.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for /auth/login, /me,</text>
<text xml:space="preserve" text-anchor="start" x="2169.87" y="-103.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">/studies/{id}/dashboard, /participants,</text>
<text xml:space="preserve" text-anchor="start" x="2166.96" y="-85.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">/documents, /extractions/{id}/decision,</text>
<text xml:space="preserve" text-anchor="start" x="2160.5" y="-67.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">/ecrf/{field}/sdv, /queries, /audit, /runs (+</text>
<text xml:space="preserve" text-anchor="start" x="2247.01" y="-49.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">SSE /events).</text>
</g>
<!-- participantscreen -->
<g id="node10" class="node">
<title>participantscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3139.69,-333.21 2819.65,-333.21 2819.65,-153.21 3139.69,-153.21 3139.69,-333.21"/>
<text xml:space="preserve" text-anchor="start" x="2859.62" y="-274.01" font-family="Arial" font-size="20.00" fill="#f0f9ff">Participant &amp; eCRF Screen</text>
<text xml:space="preserve" text-anchor="start" x="2843.09" y="-253.01" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/participant/participant_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="2844.62" y="-231.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">Participant list, visits, source documents,</text>
<text xml:space="preserve" text-anchor="start" x="2863.8" y="-213.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">verified eCRF values, SDV sign&#45;off</text>
<text xml:space="preserve" text-anchor="start" x="2887.54" y="-195.41" font-family="Arial" font-size="15.00" fill="#b6ecf7">(monitor), and data queries.</text>
</g>
<!-- patient&#45;&gt;hospitalehr -->
<g id="edge1" class="edge">
<title>patient&#45;&gt;hospitalehr</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M320.01,-1232.21C434.66,-1232.21 589.16,-1232.21 706.11,-1232.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="706.07,-1234.83 713.57,-1232.21 706.07,-1229.58 706.07,-1234.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-1235.21 383.04,-1274.81 407.04,-1274.81 407.04,-1235.21 383.04,-1235.21"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-1251.81" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-1235.21 410.04,-1274.81 653.41,-1274.81 653.41,-1235.21 410.04,-1235.21"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-1257.81" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Diagnosed &amp; screened for oncology</text>
<text xml:space="preserve" text-anchor="start" x="520.45" y="-1241.01" font-family="Arial" font-size="14.00" fill="#c9c9c9">trial</text>
</g>
<!-- hospitalehr&#45;&gt;hapifhir -->
<g id="edge2" class="edge">
<title>hospitalehr&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1036.04,-1229.59C1153.95,-1227.64 1314.56,-1224.99 1434.95,-1223"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1434.89,-1225.63 1442.35,-1222.88 1434.81,-1220.38 1434.89,-1225.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1099.45,-1231.33 1099.45,-1270.93 1123.45,-1270.93 1123.45,-1231.33 1099.45,-1231.33"/>
<text xml:space="preserve" text-anchor="start" x="1107.56" y="-1247.93" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1126.45,-1231.33 1126.45,-1270.93 1382.26,-1270.93 1382.26,-1231.33 1126.45,-1231.33"/>
<text xml:space="preserve" text-anchor="start" x="1129.45" y="-1253.93" font-family="Arial" font-size="14.00" fill="#bbfcd3">2. Publishes ResearchSubject / Patient /</text>
<text xml:space="preserve" text-anchor="start" x="1224.78" y="-1237.13" font-family="Arial" font-size="14.00" fill="#bbfcd3">Condition</text>
</g>
<!-- fhirsync&#45;&gt;hapifhir -->
<g id="edge3" class="edge">
<title>fhirsync&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1036.04,-983.33C1154.19,-1032.58 1315.21,-1099.71 1435.68,-1149.93"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1434.65,-1152.34 1442.58,-1152.8 1436.67,-1147.5 1434.65,-1152.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1108.4,-1125.2 1108.4,-1158 1132.4,-1158 1132.4,-1125.2 1108.4,-1125.2"/>
<text xml:space="preserve" text-anchor="start" x="1116.51" y="-1138.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1135.4,-1125.2 1135.4,-1158 1373.31,-1158 1373.31,-1125.2 1135.4,-1125.2"/>
<text xml:space="preserve" text-anchor="start" x="1138.4" y="-1136" font-family="Arial" font-size="14.00" fill="#bbfcd3">3. Syncs newly arrived patient bundle</text>
</g>
<!-- fhirsync&#45;&gt;pseudonymiser -->
<g id="edge4" class="edge">
<title>fhirsync&#45;&gt;pseudonymiser</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1036.4,-899.68C1056.59,-898 1076.99,-896.57 1096.45,-895.61 1224.65,-889.3 1257.05,-889.3 1385.26,-895.61 1401.37,-896.4 1418.14,-897.52 1434.89,-898.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1434.61,-901.45 1442.3,-899.44 1435.03,-896.22 1434.61,-901.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1119.3,-898.61 1119.3,-938.21 1143.3,-938.21 1143.3,-898.61 1119.3,-898.61"/>
<text xml:space="preserve" text-anchor="start" x="1127.41" y="-915.21" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1146.3,-898.61 1146.3,-938.21 1362.41,-938.21 1362.41,-898.61 1146.3,-898.61"/>
<text xml:space="preserve" text-anchor="start" x="1149.3" y="-921.21" font-family="Arial" font-size="14.00" fill="#c9c9c9">4. Assigns study pseudonym (e.g.</text>
<text xml:space="preserve" text-anchor="start" x="1210.79" y="-904.41" font-family="Arial" font-size="14.00" fill="#c9c9c9">GBM&#45;NL&#45;005)</text>
</g>
<!-- fhirsync&#45;&gt;clinicaloperationaldb -->
<g id="edge5" class="edge">
<title>fhirsync&#45;&gt;clinicaloperationaldb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1036.32,-844.28C1056.48,-835.44 1076.89,-826.69 1096.45,-818.61 1208.12,-772.48 1335.33,-724.54 1434.5,-688.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1435.33,-690.67 1441.47,-685.63 1433.52,-685.74 1435.33,-690.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1128.64,-821.61 1128.64,-861.21 1152.64,-861.21 1152.64,-821.61 1128.64,-821.61"/>
<text xml:space="preserve" text-anchor="start" x="1136.75" y="-838.21" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1155.64,-821.61 1155.64,-861.21 1353.06,-861.21 1353.06,-821.61 1155.64,-821.61"/>
<text xml:space="preserve" text-anchor="start" x="1158.64" y="-844.21" font-family="Arial" font-size="14.00" fill="#c9c9c9">5. Creates participant, site link,</text>
<text xml:space="preserve" text-anchor="start" x="1183.17" y="-827.41" font-family="Arial" font-size="14.00" fill="#c9c9c9">visits &amp; eCRF template</text>
</g>
<!-- clinicaloperationaldb&#45;&gt;coreroutes -->
<g id="edge8" class="edge">
<title>clinicaloperationaldb&#45;&gt;coreroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1654.2,-527.05C1687.98,-454.11 1732.8,-352.37 1765.3,-260.21 1798.65,-165.6 1745.49,-103.39 1825.3,-42.61 1912.2,23.57 2035.04,1.19 2132.86,-35.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1651.98,-525.6 1651.2,-533.5 1656.74,-527.81 1651.98,-525.6"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1836.45,-45.61 1836.45,-85.21 1860.45,-85.21 1860.45,-45.61 1836.45,-45.61"/>
<text xml:space="preserve" text-anchor="start" x="1844.56" y="-62.21" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1863.45,-45.61 1863.45,-85.21 2061.69,-85.21 2061.69,-45.61 1863.45,-45.61"/>
<text xml:space="preserve" text-anchor="start" x="1866.45" y="-68.21" font-family="Arial" font-size="14.00" fill="#c9c9c9">8. Aggregates enrolled count &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1919.38" y="-51.41" font-family="Arial" font-size="14.00" fill="#c9c9c9">completeness</text>
</g>
<!-- pi&#45;&gt;dashboardscreen -->
<g id="edge6" class="edge">
<title>pi&#45;&gt;dashboardscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1036.04,-245.77C1154.07,-218.65 1314.89,-181.7 1435.32,-154.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1435.71,-156.63 1442.43,-152.4 1434.53,-151.52 1435.71,-156.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1111.53,-231.19 1111.53,-263.99 1135.53,-263.99 1135.53,-231.19 1111.53,-231.19"/>
<text xml:space="preserve" text-anchor="start" x="1119.64" y="-244.39" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1138.53,-231.19 1138.53,-263.99 1370.18,-263.99 1370.18,-231.19 1138.53,-231.19"/>
<text xml:space="preserve" text-anchor="start" x="1141.53" y="-241.99" font-family="Arial" font-size="14.00" fill="#c9c9c9">6. Reviews enrolment vs target KPIs</text>
</g>
<!-- pi&#45;&gt;participantscreen -->
<g id="edge9" class="edge">
<title>pi&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1036.19,-291.93C1056.47,-292.87 1076.94,-293.67 1096.45,-294.21 1224.76,-297.72 1256.9,-295.47 1385.26,-294.21 1996.19,-288.21 2149.96,-306.52 2759.65,-267.21 2775.77,-266.17 2792.54,-264.82 2809.29,-263.29"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2809.48,-265.91 2816.7,-262.6 2808.99,-260.68 2809.48,-265.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1828.3,-296.44 1828.3,-336.04 1852.3,-336.04 1852.3,-296.44 1828.3,-296.44"/>
<text xml:space="preserve" text-anchor="start" x="1836.4" y="-313.04" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1855.3,-296.44 1855.3,-336.04 2069.84,-336.04 2069.84,-296.44 1855.3,-296.44"/>
<text xml:space="preserve" text-anchor="start" x="1858.3" y="-319.04" font-family="Arial" font-size="14.00" fill="#c9c9c9">9. Opens participant profile &amp; visit</text>
<text xml:space="preserve" text-anchor="start" x="1934.55" y="-302.24" font-family="Arial" font-size="14.00" fill="#c9c9c9">schedule</text>
</g>
<!-- dashboardscreen&#45;&gt;coreroutes -->
<g id="edge7" class="edge">
<title>dashboardscreen&#45;&gt;coreroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1765.29,-115.21C1872.39,-115.21 2013.48,-115.21 2122.66,-115.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2122.59,-117.83 2130.09,-115.21 2122.59,-112.58 2122.59,-117.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1837.23,-118.21 1837.23,-151.01 1861.23,-151.01 1861.23,-118.21 1837.23,-118.21"/>
<text xml:space="preserve" text-anchor="start" x="1845.34" y="-131.41" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1864.23,-118.21 1864.23,-151.01 2060.91,-151.01 2060.91,-118.21 1864.23,-118.21"/>
<text xml:space="preserve" text-anchor="start" x="1867.23" y="-129.01" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. GET /studies/{id}/dashboard</text>
</g>
<!-- coreroutes&#45;&gt;participantscreen -->
<g id="edge10" class="edge">
<title>coreroutes&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2462.81,-146.79C2571.86,-167.17 2712.81,-193.52 2819.81,-213.52"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2463.52,-144.25 2455.67,-145.45 2462.56,-149.41 2463.52,-144.25"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2515.88,-204.81 2515.88,-237.61 2539.88,-237.61 2539.88,-204.81 2515.88,-204.81"/>
<text xml:space="preserve" text-anchor="start" x="2523.99" y="-218.01" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2542.88,-204.81 2542.88,-237.61 2756.65,-237.61 2756.65,-204.81 2542.88,-204.81"/>
<text xml:space="preserve" text-anchor="start" x="2545.88" y="-215.61" font-family="Arial" font-size="14.00" fill="#c9c9c9">10. GET /participants/{pid} &amp; /ecrf</text>
</g>
</g>
</svg>
`;case`journey_consent`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3218pt" height="941pt"
 viewBox="0.00 0.00 3218.00 941.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 926.05)">
<!-- patient -->
<g id="node1" class="node">
<title>patient</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-502 0,-502 0,-322 320.04,-322 320.04,-502"/>
<text xml:space="preserve" text-anchor="start" x="100.54" y="-433" font-family="Arial" font-size="20.00" fill="#f8fafc">Study Patient</text>
<text xml:space="preserve" text-anchor="start" x="39.97" y="-410" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oncology trial subject whose clinical</text>
<text xml:space="preserve" text-anchor="start" x="31.62" y="-392" font-family="Arial" font-size="15.00" fill="#cbd5e1">records reside in the hospital EHR and</text>
<text xml:space="preserve" text-anchor="start" x="35.78" y="-374" font-family="Arial" font-size="15.00" fill="#cbd5e1">who provides granular study consent.</text>
</g>
<!-- hospitalehr -->
<g id="node2" class="node">
<title>hospitalehr</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1038.75,-502 718.71,-502 718.71,-322 1038.75,-322 1038.75,-502"/>
<text xml:space="preserve" text-anchor="start" x="809.26" y="-463.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Hospital EHR &amp;</text>
<text xml:space="preserve" text-anchor="start" x="805.38" y="-439.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Systems</text>
<text xml:space="preserve" text-anchor="start" x="749.77" y="-418.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV</text>
<text xml:space="preserve" text-anchor="start" x="768.26" y="-397.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Source of patient clinical records,</text>
<text xml:space="preserve" text-anchor="start" x="747.82" y="-379.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">pathology/radiology reports, lab results,</text>
<text xml:space="preserve" text-anchor="start" x="745.33" y="-361.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">and consent. Platform never writes back</text>
<text xml:space="preserve" text-anchor="start" x="852.47" y="-343.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">to EHR.</text>
</g>
<!-- fhirsync -->
<g id="node3" class="node">
<title>fhirsync</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1038.75,-196 718.71,-196 718.71,-16 1038.75,-16 1038.75,-196"/>
<text xml:space="preserve" text-anchor="start" x="769.82" y="-154.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR Sync &amp; Normaliser</text>
<text xml:space="preserve" text-anchor="start" x="773.59" y="-133.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ingest/fhir.py · sync.py</text>
<text xml:space="preserve" text-anchor="start" x="754.49" y="-112.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Pulls Patient, Condition, Observation,</text>
<text xml:space="preserve" text-anchor="start" x="792.86" y="-94.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">MedicationAdministration,</text>
<text xml:space="preserve" text-anchor="start" x="739.93" y="-76.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">DocumentReference from HAPI FHIR R4;</text>
<text xml:space="preserve" text-anchor="start" x="751.16" y="-58.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">stores fhir_fact and source_document;</text>
<text xml:space="preserve" text-anchor="start" x="826.2" y="-40.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">queues AI runs.</text>
</g>
<!-- hapifhir -->
<g id="node4" class="node">
<title>hapifhir</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1773.83,-494 1453.79,-494 1453.79,-314 1773.83,-314 1773.83,-494"/>
<text xml:space="preserve" text-anchor="start" x="1516.57" y="-443.8" font-family="Arial" font-size="20.00" fill="#eff6ff">HAPI FHIR R4 Server</text>
<text xml:space="preserve" text-anchor="start" x="1507.62" y="-422.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</text>
<text xml:space="preserve" text-anchor="start" x="1499.6" y="-401.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Local FHIR R4 server seeded with</text>
<text xml:space="preserve" text-anchor="start" x="1506.26" y="-383.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">synthetic oncology patients (fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1470.83" y="-365.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">seed/load.py) for live ingest sync and FHIR</text>
<text xml:space="preserve" text-anchor="start" x="1547.1" y="-347.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Bundle export push.</text>
</g>
<!-- ingeststore -->
<g id="node5" class="node">
<title>ingeststore</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M1773.83,-163.64C1773.83,-172.67 1702.11,-180 1613.81,-180 1525.52,-180 1453.79,-172.67 1453.79,-163.64 1453.79,-163.64 1453.79,-16.36 1453.79,-16.36 1453.79,-7.33 1525.52,0 1613.81,0 1702.11,0 1773.83,-7.33 1773.83,-16.36 1773.83,-16.36 1773.83,-163.64 1773.83,-163.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M1773.83,-163.64C1773.83,-154.61 1702.11,-147.27 1613.81,-147.27 1525.52,-147.27 1453.79,-154.61 1453.79,-163.64"/>
<text xml:space="preserve" text-anchor="start" x="1551.02" y="-132.8" font-family="Arial" font-size="20.00" fill="#fafafa">FHIR Ingest &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1528.21" y="-108.8" font-family="Arial" font-size="20.00" fill="#fafafa">Pseudonym Tables</text>
<text xml:space="preserve" text-anchor="start" x="1494.59" y="-87.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">fhir_sync_run, pseudonym_map, fhir_fact</text>
<text xml:space="preserve" text-anchor="start" x="1483.78" y="-66.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Sync run telemetry, keyed MRN HMAC</text>
<text xml:space="preserve" text-anchor="start" x="1473.32" y="-48.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">map (unreadable via API), and normalized</text>
<text xml:space="preserve" text-anchor="start" x="1576.31" y="-30.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">FHIR facts.</text>
</g>
<!-- nurse -->
<g id="node6" class="node">
<title>nurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-800 0,-800 0,-620 320.04,-620 320.04,-800"/>
<text xml:space="preserve" text-anchor="start" x="16.06" y="-740" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Data Manager</text>
<text xml:space="preserve" text-anchor="start" x="53.31" y="-717" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI extraction proposals</text>
<text xml:space="preserve" text-anchor="start" x="32.48" y="-699" font-family="Arial" font-size="15.00" fill="#cbd5e1">(Accept/Correct/Reject/Defer), triggers</text>
<text xml:space="preserve" text-anchor="start" x="42.47" y="-681" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes data</text>
<text xml:space="preserve" text-anchor="start" x="133.34" y="-663" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries.</text>
</g>
<!-- participantscreen -->
<g id="node7" class="node">
<title>participantscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1038.75,-800 718.71,-800 718.71,-620 1038.75,-620 1038.75,-800"/>
<text xml:space="preserve" text-anchor="start" x="758.68" y="-740.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Participant &amp; eCRF Screen</text>
<text xml:space="preserve" text-anchor="start" x="742.15" y="-719.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/participant/participant_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="743.68" y="-698.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Participant list, visits, source documents,</text>
<text xml:space="preserve" text-anchor="start" x="762.85" y="-680.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">verified eCRF values, SDV sign&#45;off</text>
<text xml:space="preserve" text-anchor="start" x="786.6" y="-662.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">(monitor), and data queries.</text>
</g>
<!-- coreroutes -->
<g id="node8" class="node">
<title>coreroutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1773.83,-800 1453.79,-800 1453.79,-620 1773.83,-620 1773.83,-800"/>
<text xml:space="preserve" text-anchor="start" x="1479.32" y="-758.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Core Clinical &amp; Review Router</text>
<text xml:space="preserve" text-anchor="start" x="1548.05" y="-737.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="1514.17" y="-716.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for /auth/login, /me,</text>
<text xml:space="preserve" text-anchor="start" x="1490.82" y="-698.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/studies/{id}/dashboard, /participants,</text>
<text xml:space="preserve" text-anchor="start" x="1487.91" y="-680.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/documents, /extractions/{id}/decision,</text>
<text xml:space="preserve" text-anchor="start" x="1481.46" y="-662.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/ecrf/{field}/sdv, /queries, /audit, /runs (+</text>
<text xml:space="preserve" text-anchor="start" x="1567.96" y="-644.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">SSE /events).</text>
</g>
<!-- securityauth -->
<g id="node9" class="node">
<title>securityauth</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2493.34,-911 2173.3,-911 2173.3,-731 2493.34,-731 2493.34,-911"/>
<text xml:space="preserve" text-anchor="start" x="2242.17" y="-851.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Auth &amp; RBAC Guard</text>
<text xml:space="preserve" text-anchor="start" x="2263.23" y="-830.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/security.py</text>
<text xml:space="preserve" text-anchor="start" x="2190.36" y="-809.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">HS256 JWT issuance/verification (8h TTL),</text>
<text xml:space="preserve" text-anchor="start" x="2200.35" y="-791.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">PBKDF2 password hashing, server&#45;side</text>
<text xml:space="preserve" text-anchor="start" x="2200.36" y="-773.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">role checks (nurse, pi, monitor, service).</text>
</g>
<!-- auditchain -->
<g id="node10" class="node">
<title>auditchain</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2493.34,-621 2173.3,-621 2173.3,-441 2493.34,-441 2493.34,-621"/>
<text xml:space="preserve" text-anchor="start" x="2207.7" y="-570.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Service</text>
<text xml:space="preserve" text-anchor="start" x="2271.53" y="-549.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="2222.64" y="-528.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Computes SHA&#45;256(prev_hash +</text>
<text xml:space="preserve" text-anchor="start" x="2259.94" y="-510.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">canonical_json) under</text>
<text xml:space="preserve" text-anchor="start" x="2197.84" y="-492.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock; verifies full chain</text>
<text xml:space="preserve" text-anchor="start" x="2224.51" y="-474.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">and writes external head anchor.</text>
</g>
<!-- auditstore -->
<g id="node11" class="node">
<title>auditstore</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M3187.97,-604.64C3187.97,-613.67 3116.24,-621 3027.95,-621 2939.65,-621 2867.93,-613.67 2867.93,-604.64 2867.93,-604.64 2867.93,-457.36 2867.93,-457.36 2867.93,-448.33 2939.65,-441 3027.95,-441 3116.24,-441 3187.97,-448.33 3187.97,-457.36 3187.97,-457.36 3187.97,-604.64 3187.97,-604.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M3187.97,-604.64C3187.97,-595.61 3116.24,-588.27 3027.95,-588.27 2939.65,-588.27 2867.93,-595.61 2867.93,-604.64"/>
<text xml:space="preserve" text-anchor="start" x="2887.31" y="-570.8" font-family="Arial" font-size="20.00" fill="#fafafa">Append&#45;Only Audit Chain Table</text>
<text xml:space="preserve" text-anchor="start" x="2929.14" y="-549.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">audit_event + immutability triggers</text>
<text xml:space="preserve" text-anchor="start" x="2925.38" y="-528.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">SHA&#45;256 hash&#45;chained ledger;</text>
<text xml:space="preserve" text-anchor="start" x="2954.17" y="-510.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">PostgreSQL BEFORE</text>
<text xml:space="preserve" text-anchor="start" x="2896.26" y="-492.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">UPDATE/DELETE/TRUNCATE triggers</text>
<text xml:space="preserve" text-anchor="start" x="2959.17" y="-474.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">enforce immutability.</text>
</g>
<!-- patient&#45;&gt;hospitalehr -->
<g id="edge1" class="edge">
<title>patient&#45;&gt;hospitalehr</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.64,-412C435.02,-412 591,-412 708.72,-412"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="708.39,-414.63 715.89,-412 708.39,-409.38 708.39,-414.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="398.99,-415 398.99,-454.6 422.99,-454.6 422.99,-415 398.99,-415"/>
<text xml:space="preserve" text-anchor="start" x="407.1" y="-431.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="425.99,-415 425.99,-454.6 639.76,-454.6 639.76,-415 425.99,-415"/>
<text xml:space="preserve" text-anchor="start" x="428.99" y="-437.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Grants granular, revocable trial</text>
<text xml:space="preserve" text-anchor="start" x="508.36" y="-420.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">consent</text>
</g>
<!-- hospitalehr&#45;&gt;hapifhir -->
<g id="edge2" class="edge">
<title>hospitalehr&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1038.35,-410.27C1157.92,-408.96 1321.6,-407.18 1443.67,-405.85"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1443.36,-408.47 1450.84,-405.77 1443.31,-403.22 1443.36,-408.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1120.45,-412.41 1120.45,-445.21 1144.45,-445.21 1144.45,-412.41 1120.45,-412.41"/>
<text xml:space="preserve" text-anchor="start" x="1128.56" y="-425.61" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1147.45,-412.41 1147.45,-445.21 1372.09,-445.21 1372.09,-412.41 1147.45,-412.41"/>
<text xml:space="preserve" text-anchor="start" x="1150.45" y="-423.21" font-family="Arial" font-size="14.00" fill="#bbfcd3">2. Records FHIR Consent resource</text>
</g>
<!-- fhirsync&#45;&gt;hapifhir -->
<g id="edge3" class="edge">
<title>fhirsync&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M1038.35,-170.48C1158.16,-219.18 1322.26,-285.89 1444.4,-335.54"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="1443.12,-337.85 1451.06,-338.25 1445.1,-332.99 1443.12,-337.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1122.37,-310.61 1122.37,-350.21 1146.37,-350.21 1146.37,-310.61 1122.37,-310.61"/>
<text xml:space="preserve" text-anchor="start" x="1130.48" y="-327.21" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1149.37,-310.61 1149.37,-350.21 1370.17,-350.21 1370.17,-310.61 1149.37,-310.61"/>
<text xml:space="preserve" text-anchor="start" x="1152.37" y="-333.21" font-family="Arial" font-size="14.00" fill="#bbfcd3">3. Evaluates consent scope before</text>
<text xml:space="preserve" text-anchor="start" x="1216.19" y="-316.41" font-family="Arial" font-size="14.00" fill="#bbfcd3">ingest/sharing</text>
</g>
<!-- fhirsync&#45;&gt;ingeststore -->
<g id="edge4" class="edge">
<title>fhirsync&#45;&gt;ingeststore</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1038.72,-75.45C1058.86,-72.54 1079.24,-70.06 1098.75,-68.4 1229.41,-57.27 1262.82,-61.96 1393.79,-68.4 1409.68,-69.18 1426.18,-70.28 1442.69,-71.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1442.26,-74.17 1449.94,-72.15 1442.68,-68.94 1442.26,-74.17"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1101.75,-71.4 1101.75,-111 1125.75,-111 1125.75,-71.4 1101.75,-71.4"/>
<text xml:space="preserve" text-anchor="start" x="1109.85" y="-88" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1128.75,-71.4 1128.75,-111 1390.79,-111 1390.79,-71.4 1128.75,-71.4"/>
<text xml:space="preserve" text-anchor="start" x="1131.75" y="-94" font-family="Arial" font-size="14.00" fill="#c9c9c9">4. Stores only consented pseudonymised</text>
<text xml:space="preserve" text-anchor="start" x="1244.99" y="-77.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">facts</text>
</g>
<!-- nurse&#45;&gt;participantscreen -->
<g id="edge5" class="edge">
<title>nurse&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.64,-710C435.02,-710 591,-710 708.72,-710"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="708.39,-712.63 715.89,-710 708.39,-707.38 708.39,-712.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-713 383.04,-745.8 407.04,-745.8 407.04,-713 383.04,-713"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-726.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-713 410.04,-745.8 655.71,-745.8 655.71,-713 410.04,-713"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-723.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">5. Requests participant clinical records</text>
</g>
<!-- participantscreen&#45;&gt;coreroutes -->
<g id="edge6" class="edge">
<title>participantscreen&#45;&gt;coreroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1038.35,-710C1157.92,-710 1321.6,-710 1443.67,-710"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1443.34,-712.63 1450.84,-710 1443.34,-707.38 1443.34,-712.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1115.77,-713 1115.77,-752.6 1139.77,-752.6 1139.77,-713 1115.77,-713"/>
<text xml:space="preserve" text-anchor="start" x="1123.87" y="-729.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1142.77,-713 1142.77,-752.6 1376.78,-752.6 1376.78,-713 1142.77,-713"/>
<text xml:space="preserve" text-anchor="start" x="1145.77" y="-735.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">6. GET /participants/{pid}/documents</text>
<text xml:space="preserve" text-anchor="start" x="1217.77" y="-718.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">(Bearer JWT)</text>
</g>
<!-- coreroutes&#45;&gt;securityauth -->
<g id="edge7" class="edge">
<title>coreroutes&#45;&gt;securityauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1773.61,-734.57C1889.12,-752.44 2045.27,-776.59 2163.13,-794.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2162.53,-797.39 2170.34,-795.94 2163.33,-792.2 2162.53,-797.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1857.09,-788.1 1857.09,-827.7 1881.09,-827.7 1881.09,-788.1 1857.09,-788.1"/>
<text xml:space="preserve" text-anchor="start" x="1865.2" y="-804.7" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1884.09,-788.1 1884.09,-827.7 2090.05,-827.7 2090.05,-788.1 1884.09,-788.1"/>
<text xml:space="preserve" text-anchor="start" x="1887.09" y="-810.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. Enforces server&#45;side RBAC &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1909.65" y="-793.9" font-family="Arial" font-size="14.00" fill="#c9c9c9">purpose/site policy (TB1)</text>
</g>
<!-- coreroutes&#45;&gt;auditchain -->
<g id="edge8" class="edge">
<title>coreroutes&#45;&gt;auditchain</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1773.61,-670.39C1889.12,-641.57 2045.27,-602.61 2163.13,-573.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2163.76,-575.76 2170.4,-571.4 2162.49,-570.66 2163.76,-575.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1836.83,-655.1 1836.83,-687.9 1860.83,-687.9 1860.83,-655.1 1836.83,-655.1"/>
<text xml:space="preserve" text-anchor="start" x="1844.94" y="-668.3" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1863.83,-655.1 1863.83,-687.9 2110.3,-687.9 2110.3,-655.1 1863.83,-655.1"/>
<text xml:space="preserve" text-anchor="start" x="1866.83" y="-665.9" font-family="Arial" font-size="14.00" fill="#c9c9c9">8. Records access/consent audit event</text>
</g>
<!-- auditchain&#45;&gt;auditstore -->
<g id="edge9" class="edge">
<title>auditchain&#45;&gt;auditstore</title>
<path fill="none" stroke="#b45309" stroke-width="2" d="M2493.22,-531C2601.86,-531 2745.71,-531 2856.69,-531"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="2856.46,-533.63 2863.96,-531 2856.46,-528.38 2856.46,-533.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2556.34,-534 2556.34,-566.8 2580.34,-566.8 2580.34,-534 2556.34,-534"/>
<text xml:space="preserve" text-anchor="start" x="2564.45" y="-547.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#ffe0c2">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2583.34,-534 2583.34,-566.8 2804.93,-566.8 2804.93,-534 2583.34,-534"/>
<text xml:space="preserve" text-anchor="start" x="2586.34" y="-544.8" font-family="Arial" font-size="14.00" fill="#ffe0c2">9. Appends immutable audit_event</text>
</g>
</g>
</svg>
`;case`journey_ai_verify`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1795pt" height="1751pt"
 viewBox="0.00 0.00 1795.00 1751.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1735.45)">
<!-- workerservice -->
<g id="node1" class="node">
<title>workerservice</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-1155.4 0,-1155.4 0,-975.4 320.04,-975.4 320.04,-1155.4"/>
<text xml:space="preserve" text-anchor="start" x="80.53" y="-1108.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Run Queue Poller</text>
<text xml:space="preserve" text-anchor="start" x="95" y="-1084.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">&amp; Orchestrator</text>
<text xml:space="preserve" text-anchor="start" x="40.42" y="-1063.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/service.py · __main__.py</text>
<text xml:space="preserve" text-anchor="start" x="21.19" y="-1041.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Polls queued runs, dispatches documents</text>
<text xml:space="preserve" text-anchor="start" x="22.47" y="-1023.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">to active provider with automatic Ollama &#45;</text>
<text xml:space="preserve" text-anchor="start" x="107.7" y="-1005.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">&gt; rules fallback.</text>
</g>
<!-- apibridge -->
<g id="node2" class="node">
<title>apibridge</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-853.4 0,-853.4 0,-673.4 320.04,-673.4 320.04,-853.4"/>
<text xml:space="preserve" text-anchor="start" x="79.43" y="-794.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Service API Client</text>
<text xml:space="preserve" text-anchor="start" x="90.28" y="-773.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/client.py</text>
<text xml:space="preserve" text-anchor="start" x="27.47" y="-751.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Authenticates as service role; calls GET</text>
<text xml:space="preserve" text-anchor="start" x="32.48" y="-733.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">/runs, GET /documents, PATCH /runs,</text>
<text xml:space="preserve" text-anchor="start" x="67.48" y="-715.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">POST /runs/{id}/extractions.</text>
</g>
<!-- coreroutes -->
<g id="node3" class="node">
<title>coreroutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1043.4,-1014.4 723.36,-1014.4 723.36,-834.4 1043.4,-834.4 1043.4,-1014.4"/>
<text xml:space="preserve" text-anchor="start" x="748.88" y="-973.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Core Clinical &amp; Review Router</text>
<text xml:space="preserve" text-anchor="start" x="817.61" y="-952.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="783.73" y="-930.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for /auth/login, /me,</text>
<text xml:space="preserve" text-anchor="start" x="760.38" y="-912.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">/studies/{id}/dashboard, /participants,</text>
<text xml:space="preserve" text-anchor="start" x="757.47" y="-894.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">/documents, /extractions/{id}/decision,</text>
<text xml:space="preserve" text-anchor="start" x="751.02" y="-876.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">/ecrf/{field}/sdv, /queries, /audit, /runs (+</text>
<text xml:space="preserve" text-anchor="start" x="837.52" y="-858.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">SSE /events).</text>
</g>
<!-- ollamaprovider -->
<g id="node4" class="node">
<title>ollamaprovider</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-1532.4 0,-1532.4 0,-1352.4 320.04,-1352.4 320.04,-1532.4"/>
<text xml:space="preserve" text-anchor="start" x="66.1" y="-1482.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Ollama LLM Provider</text>
<text xml:space="preserve" text-anchor="start" x="57.77" y="-1461.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/providers/ollama.py</text>
<text xml:space="preserve" text-anchor="start" x="28.3" y="-1439.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Structured JSON&#45;schema extraction via</text>
<text xml:space="preserve" text-anchor="start" x="29.12" y="-1421.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">local qwen2.5:7b&#45;instruct (temp 0, seed</text>
<text xml:space="preserve" text-anchor="start" x="80.38" y="-1403.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">42); caps confidence on</text>
<text xml:space="preserve" text-anchor="start" x="74.95" y="-1385.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">hedged/unsupported text.</text>
</g>
<!-- ollama -->
<g id="node5" class="node">
<title>ollama</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1043.4,-1720.4 723.36,-1720.4 723.36,-1540.4 1043.4,-1540.4 1043.4,-1720.4"/>
<text xml:space="preserve" text-anchor="start" x="762.77" y="-1661.2" font-family="Arial" font-size="20.00" fill="#f8fafc">Local Ollama LLM Runtime</text>
<text xml:space="preserve" text-anchor="start" x="741.76" y="-1640.2" font-family="Arial" font-size="13.00" fill="#cbd5e1">Ollama HTTP API (:11434) · qwen2.5:7b&#45;instruct</text>
<text xml:space="preserve" text-anchor="start" x="757.47" y="-1618.6" font-family="Arial" font-size="15.00" fill="#cbd5e1">Self&#45;hosted local open&#45;weight LLM for</text>
<text xml:space="preserve" text-anchor="start" x="772.09" y="-1600.6" font-family="Arial" font-size="15.00" fill="#cbd5e1">JSON&#45;schema constrained eCRF</text>
<text xml:space="preserve" text-anchor="start" x="745.8" y="-1582.6" font-family="Arial" font-size="15.00" fill="#cbd5e1">extraction. Zero data leaves the machine.</text>
</g>
<!-- spanverifier -->
<g id="node6" class="node">
<title>spanverifier</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1043.4,-1430.4 723.36,-1430.4 723.36,-1250.4 1043.4,-1250.4 1043.4,-1430.4"/>
<text xml:space="preserve" text-anchor="start" x="779.97" y="-1371.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Evidence Span Locator</text>
<text xml:space="preserve" text-anchor="start" x="814.71" y="-1350.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/ai/span.py</text>
<text xml:space="preserve" text-anchor="start" x="742.06" y="-1328.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Locates exact character offsets [start, end]</text>
<text xml:space="preserve" text-anchor="start" x="771.24" y="-1310.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">in source document text; converts</text>
<text xml:space="preserve" text-anchor="start" x="775.38" y="-1292.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">unlocated quotes to abstentions.</text>
</g>
<!-- aiextractiondb -->
<g id="node7" class="node">
<title>aiextractiondb</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M1765.26,-1647.04C1765.26,-1656.07 1693.54,-1663.4 1605.24,-1663.4 1516.95,-1663.4 1445.22,-1656.07 1445.22,-1647.04 1445.22,-1647.04 1445.22,-1499.77 1445.22,-1499.77 1445.22,-1490.74 1516.95,-1483.4 1605.24,-1483.4 1693.54,-1483.4 1765.26,-1490.74 1765.26,-1499.77 1765.26,-1499.77 1765.26,-1647.04 1765.26,-1647.04"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M1765.26,-1647.04C1765.26,-1638.01 1693.54,-1630.68 1605.24,-1630.68 1516.95,-1630.68 1445.22,-1638.01 1445.22,-1647.04"/>
<text xml:space="preserve" text-anchor="start" x="1491.86" y="-1613.2" font-family="Arial" font-size="20.00" fill="#fafafa">AI Runs &amp; Review Tables</text>
<text xml:space="preserve" text-anchor="start" x="1482.4" y="-1592.2" font-family="Arial" font-size="13.00" fill="#d4d4d4">extraction_run, extraction, review_decision</text>
<text xml:space="preserve" text-anchor="start" x="1488.51" y="-1570.6" font-family="Arial" font-size="15.00" fill="#d4d4d4">Queued/completed extraction runs,</text>
<text xml:space="preserve" text-anchor="start" x="1485.59" y="-1552.6" font-family="Arial" font-size="15.00" fill="#d4d4d4">proposed/abstained extractions with</text>
<text xml:space="preserve" text-anchor="start" x="1481.83" y="-1534.6" font-family="Arial" font-size="15.00" fill="#d4d4d4">evidence spans, and human decision</text>
<text xml:space="preserve" text-anchor="start" x="1581.07" y="-1516.6" font-family="Arial" font-size="15.00" fill="#d4d4d4">history.</text>
</g>
<!-- reviewstore -->
<g id="node8" class="node">
<title>reviewstore</title>
<path fill="#6366f1" stroke="#4f46e5" stroke-width="2" d="M1765.26,-1357.04C1765.26,-1366.07 1693.54,-1373.4 1605.24,-1373.4 1516.95,-1373.4 1445.22,-1366.07 1445.22,-1357.04 1445.22,-1357.04 1445.22,-1209.77 1445.22,-1209.77 1445.22,-1200.74 1516.95,-1193.4 1605.24,-1193.4 1693.54,-1193.4 1765.26,-1200.74 1765.26,-1209.77 1765.26,-1209.77 1765.26,-1357.04 1765.26,-1357.04"/>
<path fill="none" stroke="#4f46e5" stroke-width="2" d="M1765.26,-1357.04C1765.26,-1348.01 1693.54,-1340.68 1605.24,-1340.68 1516.95,-1340.68 1445.22,-1348.01 1445.22,-1357.04"/>
<text xml:space="preserve" text-anchor="start" x="1519.65" y="-1305.2" font-family="Arial" font-size="20.00" fill="#eef2ff">Review State Store</text>
<text xml:space="preserve" text-anchor="start" x="1488.55" y="-1284.2" font-family="Arial" font-size="13.00" fill="#c7d2fe">app/lib/features/review/review_store.dart</text>
<text xml:space="preserve" text-anchor="start" x="1473.09" y="-1262.6" font-family="Arial" font-size="15.00" fill="#c7d2fe">Manages extraction proposals, SSE run</text>
<text xml:space="preserve" text-anchor="start" x="1471.43" y="-1244.6" font-family="Arial" font-size="15.00" fill="#c7d2fe">progress, and optimistic review updates.</text>
</g>
<!-- nurse -->
<g id="node9" class="node">
<title>nurse</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1043.4,-656.4 723.36,-656.4 723.36,-476.4 1043.4,-476.4 1043.4,-656.4"/>
<text xml:space="preserve" text-anchor="start" x="739.42" y="-596.4" font-family="Arial" font-size="20.00" fill="#f8fafc">Research Nurse / Data Manager</text>
<text xml:space="preserve" text-anchor="start" x="776.66" y="-573.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">Reviews AI extraction proposals</text>
<text xml:space="preserve" text-anchor="start" x="755.84" y="-555.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">(Accept/Correct/Reject/Defer), triggers</text>
<text xml:space="preserve" text-anchor="start" x="765.83" y="-537.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">FHIR sync and AI runs, closes data</text>
<text xml:space="preserve" text-anchor="start" x="856.69" y="-519.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries.</text>
</g>
<!-- reviewscreen -->
<g id="node10" class="node">
<title>reviewscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1765.26,-502.91 1445.22,-502.91 1445.22,-321.9 1765.26,-321.9 1765.26,-502.91"/>
<text xml:space="preserve" text-anchor="start" x="1467.42" y="-452.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">AI Review Workbench (UI&#45;005)</text>
<text xml:space="preserve" text-anchor="start" x="1483.49" y="-431.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/review/review_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="1470.18" y="-409.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Three&#45;column human&#45;in&#45;the&#45;loop review:</text>
<text xml:space="preserve" text-anchor="start" x="1493.93" y="-391.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">source document with highlighted</text>
<text xml:space="preserve" text-anchor="start" x="1462.25" y="-373.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">evidence spans, AI proposals, target eCRF</text>
<text xml:space="preserve" text-anchor="start" x="1488.96" y="-355.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">field (Accept/Correct/Reject/Defer).</text>
</g>
<!-- clinicaloperationaldb -->
<g id="node11" class="node">
<title>clinicaloperationaldb</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M1765.26,-1067.04C1765.26,-1076.07 1693.54,-1083.4 1605.24,-1083.4 1516.95,-1083.4 1445.22,-1076.07 1445.22,-1067.04 1445.22,-1067.04 1445.22,-919.77 1445.22,-919.77 1445.22,-910.74 1516.95,-903.4 1605.24,-903.4 1693.54,-903.4 1765.26,-910.74 1765.26,-919.77 1765.26,-919.77 1765.26,-1067.04 1765.26,-1067.04"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M1765.26,-1067.04C1765.26,-1058.01 1693.54,-1050.68 1605.24,-1050.68 1516.95,-1050.68 1445.22,-1058.01 1445.22,-1067.04"/>
<text xml:space="preserve" text-anchor="start" x="1525.19" y="-1036.2" font-family="Arial" font-size="20.00" fill="#fafafa">Operational Study</text>
<text xml:space="preserve" text-anchor="start" x="1536.89" y="-1012.2" font-family="Arial" font-size="20.00" fill="#fafafa">&amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="1465.06" y="-991.2" font-family="Arial" font-size="13.00" fill="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</text>
<text xml:space="preserve" text-anchor="start" x="1481.44" y="-969.6" font-family="Arial" font-size="15.00" fill="#d4d4d4">Pseudonymised cohort, visits, source</text>
<text xml:space="preserve" text-anchor="start" x="1475.19" y="-951.6" font-family="Arial" font-size="15.00" fill="#d4d4d4">documents, verified eCRF values, SDV</text>
<text xml:space="preserve" text-anchor="start" x="1527.27" y="-933.6" font-family="Arial" font-size="15.00" fill="#d4d4d4">flags, and data queries.</text>
</g>
<!-- auditchain -->
<g id="node12" class="node">
<title>auditchain</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1765.26,-793.4 1445.22,-793.4 1445.22,-613.4 1765.26,-613.4 1765.26,-793.4"/>
<text xml:space="preserve" text-anchor="start" x="1479.62" y="-743.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Service</text>
<text xml:space="preserve" text-anchor="start" x="1543.44" y="-722.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="1494.56" y="-700.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Computes SHA&#45;256(prev_hash +</text>
<text xml:space="preserve" text-anchor="start" x="1531.86" y="-682.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">canonical_json) under</text>
<text xml:space="preserve" text-anchor="start" x="1469.76" y="-664.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock; verifies full chain</text>
<text xml:space="preserve" text-anchor="start" x="1496.43" y="-646.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">and writes external head anchor.</text>
</g>
<!-- monitor -->
<g id="node13" class="node">
<title>monitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1043.4,-341.4 723.36,-341.4 723.36,-161.4 1043.4,-161.4 1043.4,-341.4"/>
<text xml:space="preserve" text-anchor="start" x="785.57" y="-272.4" font-family="Arial" font-size="20.00" fill="#f8fafc">CRA / Clinical Monitor</text>
<text xml:space="preserve" text-anchor="start" x="746.23" y="-249.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only on AI review; performs Source</text>
<text xml:space="preserve" text-anchor="start" x="741.22" y="-231.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">Data Verification (SDV), opens/closes data</text>
<text xml:space="preserve" text-anchor="start" x="786.65" y="-213.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries, inspects audit chain.</text>
</g>
<!-- participantscreen -->
<g id="node14" class="node">
<title>participantscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1765.26,-188.4 1445.22,-188.4 1445.22,-8.4 1765.26,-8.4 1765.26,-188.4"/>
<text xml:space="preserve" text-anchor="start" x="1485.19" y="-129.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">Participant &amp; eCRF Screen</text>
<text xml:space="preserve" text-anchor="start" x="1468.66" y="-108.2" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/participant/participant_screen.d</text>
<text xml:space="preserve" text-anchor="start" x="1470.19" y="-86.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">Participant list, visits, source documents,</text>
<text xml:space="preserve" text-anchor="start" x="1489.37" y="-68.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">verified eCRF values, SDV sign&#45;off</text>
<text xml:space="preserve" text-anchor="start" x="1513.11" y="-50.6" font-family="Arial" font-size="15.00" fill="#b6ecf7">(monitor), and data queries.</text>
</g>
<!-- workerservice&#45;&gt;coreroutes -->
<g id="edge1" class="edge">
<title>workerservice&#45;&gt;coreroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.77,-1034.37C436.26,-1011.61 594.21,-980.73 713.1,-957.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="713.56,-960.08 720.42,-956.06 712.56,-954.92 713.56,-960.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="398.39,-1022.8 398.39,-1062.4 422.39,-1062.4 422.39,-1022.8 398.39,-1022.8"/>
<text xml:space="preserve" text-anchor="start" x="406.49" y="-1039.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="425.39,-1022.8 425.39,-1062.4 645.01,-1062.4 645.01,-1022.8 425.39,-1022.8"/>
<text xml:space="preserve" text-anchor="start" x="428.39" y="-1045.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Polls GET /runs?status=queued</text>
<text xml:space="preserve" text-anchor="start" x="475.31" y="-1028.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">(service JWT, TB4)</text>
</g>
<!-- workerservice&#45;&gt;coreroutes -->
<g id="edge2" class="edge">
<title>workerservice&#45;&gt;coreroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M255.95,-975.41C291.99,-947.04 335.21,-919.29 380.04,-904.6 487.09,-869.53 613.88,-874.85 713.3,-888.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="712.65,-891.32 720.45,-889.79 713.4,-886.12 712.65,-891.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-907.6 383.04,-940.4 407.04,-940.4 407.04,-907.6 383.04,-907.6"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-920.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-907.6 410.04,-940.4 660.36,-940.4 660.36,-907.6 410.04,-907.6"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-918.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">2. Fetches source text &amp; eCRF schema</text>
</g>
<!-- apibridge&#45;&gt;coreroutes -->
<g id="edge5" class="edge">
<title>apibridge&#45;&gt;coreroutes</title>
<path fill="none" stroke="#3b82f6" stroke-width="2" d="M319.95,-760.29C420.35,-762.33 551.72,-772.46 663.36,-805.8 684.38,-812.08 705.66,-820.53 726.29,-830.04"/>
<polygon fill="#3b82f6" stroke="#3b82f6" stroke-width="2" points="725.08,-832.37 732.98,-833.19 727.31,-827.62 725.08,-832.37"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="412.99,-808.8 412.99,-848.4 436.99,-848.4 436.99,-808.8 412.99,-808.8"/>
<text xml:space="preserve" text-anchor="start" x="421.1" y="-825.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#eff5fd">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="439.99,-808.8 439.99,-848.4 630.41,-848.4 630.41,-808.8 439.99,-808.8"/>
<text xml:space="preserve" text-anchor="start" x="442.99" y="-831.4" font-family="Arial" font-size="14.00" fill="#eff5fd">5. POST /runs/{id}/extractions</text>
<text xml:space="preserve" text-anchor="start" x="456.4" y="-814.6" font-family="Arial" font-size="14.00" fill="#eff5fd">(proposals + abstentions)</text>
</g>
<!-- coreroutes&#45;&gt;aiextractiondb -->
<g id="edge6" class="edge">
<title>coreroutes&#45;&gt;aiextractiondb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M931.67,-1014.31C971.23,-1083.9 1032.5,-1179.83 1103.4,-1249.4 1201.34,-1345.53 1332.08,-1428.95 1435.43,-1487.07"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1433.92,-1489.23 1441.75,-1490.6 1436.49,-1484.65 1433.92,-1489.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1107.96,-1454.57 1107.96,-1494.17 1131.96,-1494.17 1131.96,-1454.57 1107.96,-1454.57"/>
<text xml:space="preserve" text-anchor="start" x="1116.07" y="-1471.17" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1134.96,-1454.57 1134.96,-1494.17 1380.66,-1494.17 1380.66,-1454.57 1134.96,-1454.57"/>
<text xml:space="preserve" text-anchor="start" x="1137.96" y="-1477.17" font-family="Arial" font-size="14.00" fill="#c9c9c9">6. Validates span == stored text (422 if</text>
<text xml:space="preserve" text-anchor="start" x="1171.06" y="-1460.37" font-family="Arial" font-size="14.00" fill="#c9c9c9">mismatch), saves proposals</text>
</g>
<!-- coreroutes&#45;&gt;reviewstore -->
<g id="edge7" class="edge">
<title>coreroutes&#45;&gt;reviewstore</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1043.27,-1011.96C1063.43,-1022.71 1083.84,-1033.41 1103.4,-1043.4 1212.88,-1099.34 1337.56,-1159.09 1435.13,-1204.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1433.84,-1207.28 1441.75,-1208.1 1436.08,-1202.53 1433.84,-1207.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1137.94,-1179.39 1137.94,-1218.99 1161.94,-1218.99 1161.94,-1179.39 1137.94,-1179.39"/>
<text xml:space="preserve" text-anchor="start" x="1146.05" y="-1195.99" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1164.94,-1179.39 1164.94,-1218.99 1350.68,-1218.99 1350.68,-1179.39 1164.94,-1179.39"/>
<text xml:space="preserve" text-anchor="start" x="1167.94" y="-1201.99" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. Streams progress via SSE</text>
<text xml:space="preserve" text-anchor="start" x="1207.61" y="-1185.19" font-family="Arial" font-size="14.00" fill="#c9c9c9">/runs/{id}/events</text>
</g>
<!-- coreroutes&#45;&gt;reviewscreen -->
<g id="edge9" class="edge">
<title>coreroutes&#45;&gt;reviewscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M972.12,-826.37C998.69,-792.08 1025.53,-751.97 1043.4,-711.4 1100.8,-581.05 993.66,-487.4 1103.4,-396.6 1196.82,-319.31 1336.97,-330.86 1445.28,-357.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="970.17,-824.59 967.6,-832.12 974.3,-827.84 970.17,-824.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1119.64,-399.6 1119.64,-432.4 1143.64,-432.4 1143.64,-399.6 1119.64,-399.6"/>
<text xml:space="preserve" text-anchor="start" x="1127.75" y="-412.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1146.64,-399.6 1146.64,-432.4 1368.98,-432.4 1368.98,-399.6 1146.64,-399.6"/>
<text xml:space="preserve" text-anchor="start" x="1149.64" y="-410.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">9. POST /extractions/{eid}/decision</text>
</g>
<!-- coreroutes&#45;&gt;clinicaloperationaldb -->
<g id="edge10" class="edge">
<title>coreroutes&#45;&gt;clinicaloperationaldb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1043.25,-939.63C1159.01,-950.73 1315.64,-965.74 1433.98,-977.08"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1433.5,-979.68 1441.21,-977.78 1434,-974.45 1433.5,-979.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1111.87,-974.09 1111.87,-1013.69 1135.87,-1013.69 1135.87,-974.09 1111.87,-974.09"/>
<text xml:space="preserve" text-anchor="start" x="1119.98" y="-990.69" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1138.87,-974.09 1138.87,-1013.69 1376.75,-1013.69 1376.75,-974.09 1138.87,-974.09"/>
<text xml:space="preserve" text-anchor="start" x="1141.87" y="-996.69" font-family="Arial" font-size="14.00" fill="#c9c9c9">10. Writes verified ecrf_value (human</text>
<text xml:space="preserve" text-anchor="start" x="1159.75" y="-979.89" font-family="Arial" font-size="14.00" fill="#c9c9c9">gate; rejects Accept on abstain)</text>
</g>
<!-- coreroutes&#45;&gt;auditchain -->
<g id="edge11" class="edge">
<title>coreroutes&#45;&gt;auditchain</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1043.25,-875.63C1159.53,-839.93 1317.05,-791.57 1435.57,-755.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1436.18,-757.75 1442.58,-753.04 1434.64,-752.73 1436.18,-757.75"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1118.76,-855.92 1118.76,-895.52 1150.33,-895.52 1150.33,-855.92 1118.76,-855.92"/>
<text xml:space="preserve" text-anchor="start" x="1126.76" y="-872.52" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">10</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1153.33,-855.92 1153.33,-895.52 1369.86,-895.52 1369.86,-855.92 1153.33,-855.92"/>
<text xml:space="preserve" text-anchor="start" x="1156.33" y="-878.52" font-family="Arial" font-size="14.00" fill="#c9c9c9">11. Appends extraction.decision +</text>
<text xml:space="preserve" text-anchor="start" x="1186.11" y="-861.72" font-family="Arial" font-size="14.00" fill="#c9c9c9">ecrf.value_set in one TX</text>
</g>
<!-- coreroutes&#45;&gt;participantscreen -->
<g id="edge13" class="edge">
<title>coreroutes&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M975.02,-826.58C1001.55,-792.52 1027.63,-752.49 1043.4,-711.4 1095.64,-575.27 995.68,-156.28 1103.4,-58 1193.86,24.53 1335.71,4.4 1445.38,-30.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="973.1,-824.77 970.51,-832.28 977.22,-828.02 973.1,-824.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1124.41,-61 1124.41,-117.4 1155.98,-117.4 1155.98,-61 1124.41,-61"/>
<text xml:space="preserve" text-anchor="start" x="1132.41" y="-86" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">12</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1158.98,-61 1158.98,-117.4 1364.21,-117.4 1364.21,-61 1158.98,-61"/>
<text xml:space="preserve" text-anchor="start" x="1230.86" y="-100.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">13. POST</text>
<text xml:space="preserve" text-anchor="start" x="1161.98" y="-83.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">/participants/{pid}/ecrf/{field}/sdv</text>
<text xml:space="preserve" text-anchor="start" x="1218.42" y="-66.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">(monitor&#45;only)</text>
</g>
<!-- ollamaprovider&#45;&gt;ollama -->
<g id="edge3" class="edge">
<title>ollamaprovider&#45;&gt;ollama</title>
<path fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="5,2" d="M319.77,-1483.78C436.38,-1514.17 594.53,-1555.39 713.46,-1586.38"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="712.54,-1588.86 720.46,-1588.21 713.87,-1583.77 712.54,-1588.86"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="414.16,-1572.6 414.16,-1612.2 438.16,-1612.2 438.16,-1572.6 414.16,-1572.6"/>
<text xml:space="preserve" text-anchor="start" x="422.26" y="-1589.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#cbd0fd">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="441.16,-1572.6 441.16,-1612.2 629.24,-1612.2 629.24,-1572.6 441.16,-1572.6"/>
<text xml:space="preserve" text-anchor="start" x="450.78" y="-1595.2" font-family="Arial" font-size="14.00" fill="#cbd0fd">3. Extracts structured fields</text>
<text xml:space="preserve" text-anchor="start" x="444.16" y="-1578.4" font-family="Arial" font-size="14.00" fill="#cbd0fd">(qwen2.5:7b&#45;instruct, temp 0)</text>
</g>
<!-- ollamaprovider&#45;&gt;spanverifier -->
<g id="edge4" class="edge">
<title>ollamaprovider&#45;&gt;spanverifier</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.77,-1419.96C436.26,-1403.49 594.21,-1381.15 713.1,-1364.34"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="713.33,-1366.96 720.39,-1363.31 712.6,-1361.76 713.33,-1366.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="389.24,-1412.41 389.24,-1452.01 413.24,-1452.01 413.24,-1412.41 389.24,-1412.41"/>
<text xml:space="preserve" text-anchor="start" x="397.35" y="-1429.01" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="416.24,-1412.41 416.24,-1452.01 654.16,-1452.01 654.16,-1412.41 416.24,-1412.41"/>
<text xml:space="preserve" text-anchor="start" x="419.24" y="-1435.01" font-family="Arial" font-size="14.00" fill="#c9c9c9">4. Locates exact [start, end] evidence</text>
<text xml:space="preserve" text-anchor="start" x="517.68" y="-1418.21" font-family="Arial" font-size="14.00" fill="#c9c9c9">quote</text>
</g>
<!-- nurse&#45;&gt;reviewscreen -->
<g id="edge8" class="edge">
<title>nurse&#45;&gt;reviewscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1043.25,-532.42C1159.42,-507.57 1316.73,-473.91 1435.21,-448.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1435.72,-451.14 1442.51,-447 1434.63,-446.01 1435.72,-451.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1106.4,-519.59 1106.4,-559.19 1130.4,-559.19 1130.4,-519.59 1106.4,-519.59"/>
<text xml:space="preserve" text-anchor="start" x="1114.5" y="-536.19" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1133.4,-519.59 1133.4,-559.19 1382.22,-559.19 1382.22,-519.59 1133.4,-519.59"/>
<text xml:space="preserve" text-anchor="start" x="1136.4" y="-542.19" font-family="Arial" font-size="14.00" fill="#c9c9c9">8. Inspects highlighted span &amp; chooses</text>
<text xml:space="preserve" text-anchor="start" x="1170.67" y="-525.39" font-family="Arial" font-size="14.00" fill="#c9c9c9">Accept/Correct/Reject/Defer</text>
</g>
<!-- monitor&#45;&gt;participantscreen -->
<g id="edge12" class="edge">
<title>monitor&#45;&gt;participantscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1043.25,-217.64C1159.42,-192.95 1316.73,-159.51 1435.21,-134.33"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1435.72,-136.91 1442.51,-132.78 1434.63,-131.77 1435.72,-136.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1106.53,-204.92 1106.53,-244.52 1138.1,-244.52 1138.1,-204.92 1106.53,-204.92"/>
<text xml:space="preserve" text-anchor="start" x="1114.53" y="-221.52" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">11</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1141.1,-204.92 1141.1,-244.52 1382.09,-244.52 1382.09,-204.92 1141.1,-204.92"/>
<text xml:space="preserve" text-anchor="start" x="1144.1" y="-227.52" font-family="Arial" font-size="14.00" fill="#c9c9c9">12. Performs Source Data Verification</text>
<text xml:space="preserve" text-anchor="start" x="1242.54" y="-210.72" font-family="Arial" font-size="14.00" fill="#c9c9c9">(SDV)</text>
</g>
</g>
</svg>
`;case`journey_export`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3254pt" height="1080pt"
 viewBox="0.00 0.00 3254.00 1080.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1065.05)">
<!-- pi -->
<g id="node1" class="node">
<title>pi</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-647 0,-647 0,-467 320.04,-467 320.04,-647"/>
<text xml:space="preserve" text-anchor="start" x="48.31" y="-578" font-family="Arial" font-size="20.00" fill="#f8fafc">Principal Investigator (PI)</text>
<text xml:space="preserve" text-anchor="start" x="33.72" y="-555" font-family="Arial" font-size="15.00" fill="#cbd5e1">Oversees study enrolment, reviews AI</text>
<text xml:space="preserve" text-anchor="start" x="19.51" y="-537" font-family="Arial" font-size="15.00" fill="#cbd5e1">proposals, opens and closes data queries,</text>
<text xml:space="preserve" text-anchor="start" x="100.4" y="-519" font-family="Arial" font-size="15.00" fill="#cbd5e1">approves exports.</text>
</g>
<!-- exportscreen -->
<g id="node2" class="node">
<title>exportscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1065.14,-647 745.1,-647 745.1,-467 1065.14,-467 1065.14,-647"/>
<text xml:space="preserve" text-anchor="start" x="841.76" y="-587.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Export Screen</text>
<text xml:space="preserve" text-anchor="start" x="784.8" y="-566.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/export/export_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="761.74" y="-545.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Downloads verified&#45;only CDISC ODM 1.3.2</text>
<text xml:space="preserve" text-anchor="start" x="777.56" y="-527.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">XML and FHIR R4 Bundles, or pushes</text>
<text xml:space="preserve" text-anchor="start" x="832.18" y="-509.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">FHIR Bundle to HAPI.</text>
</g>
<!-- exportroutes -->
<g id="node3" class="node">
<title>exportroutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1755.06,-647 1435.02,-647 1435.02,-467 1755.06,-467 1755.06,-647"/>
<text xml:space="preserve" text-anchor="start" x="1533.35" y="-596.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Export Router</text>
<text xml:space="preserve" text-anchor="start" x="1509.4" y="-575.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/export/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="1533.35" y="-554.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for GET</text>
<text xml:space="preserve" text-anchor="start" x="1497.08" y="-536.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/studies/{id}/export/odm, GET</text>
<text xml:space="preserve" text-anchor="start" x="1477.49" y="-518.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/participants/{pid}/export/fhir, POST</text>
<text xml:space="preserve" text-anchor="start" x="1481.64" y="-500.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/participants/{pid}/export/fhir/push.</text>
</g>
<!-- securityauth -->
<g id="node4" class="node">
<title>securityauth</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2508.02,-1050 2187.98,-1050 2187.98,-870 2508.02,-870 2508.02,-1050"/>
<text xml:space="preserve" text-anchor="start" x="2256.85" y="-990.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Auth &amp; RBAC Guard</text>
<text xml:space="preserve" text-anchor="start" x="2277.9" y="-969.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/security.py</text>
<text xml:space="preserve" text-anchor="start" x="2205.03" y="-948.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">HS256 JWT issuance/verification (8h TTL),</text>
<text xml:space="preserve" text-anchor="start" x="2215.02" y="-930.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">PBKDF2 password hashing, server&#45;side</text>
<text xml:space="preserve" text-anchor="start" x="2215.04" y="-912.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">role checks (nurse, pi, monitor, service).</text>
</g>
<!-- odmexporter -->
<g id="node5" class="node">
<title>odmexporter</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2508.02,-760 2187.98,-760 2187.98,-580 2508.02,-580 2508.02,-760"/>
<text xml:space="preserve" text-anchor="start" x="2225.19" y="-691.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">CDISC ODM 1.3.2 Exporter</text>
<text xml:space="preserve" text-anchor="start" x="2206.38" y="-670.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/export/odm.py · xsd/ODM1&#45;3&#45;2.xsd</text>
<text xml:space="preserve" text-anchor="start" x="2213.78" y="-649.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Serializes verified eCRF values only into</text>
<text xml:space="preserve" text-anchor="start" x="2216.71" y="-631.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">XSD&#45;validated CDISC ODM 1.3.2 XML.</text>
</g>
<!-- fhirexporter -->
<g id="node6" class="node">
<title>fhirexporter</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2508.02,-470 2187.98,-470 2187.98,-290 2508.02,-290 2508.02,-470"/>
<text xml:space="preserve" text-anchor="start" x="2234.62" y="-410.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">FHIR R4 Bundle Exporter</text>
<text xml:space="preserve" text-anchor="start" x="2249.72" y="-389.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/export/fhir_export.py</text>
<text xml:space="preserve" text-anchor="start" x="2207.3" y="-368.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Builds FHIR R4 QuestionnaireResponse +</text>
<text xml:space="preserve" text-anchor="start" x="2216.47" y="-350.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Observation + Provenance Bundle from</text>
<text xml:space="preserve" text-anchor="start" x="2260.46" y="-332.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">verified eCRF values only.</text>
</g>
<!-- clinicaloperationaldb -->
<g id="node7" class="node">
<title>clinicaloperationaldb</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M3223.62,-1033.64C3223.62,-1042.67 3151.9,-1050 3063.6,-1050 2975.31,-1050 2903.58,-1042.67 2903.58,-1033.64 2903.58,-1033.64 2903.58,-886.36 2903.58,-886.36 2903.58,-877.33 2975.31,-870 3063.6,-870 3151.9,-870 3223.62,-877.33 3223.62,-886.36 3223.62,-886.36 3223.62,-1033.64 3223.62,-1033.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M3223.62,-1033.64C3223.62,-1024.61 3151.9,-1017.27 3063.6,-1017.27 2975.31,-1017.27 2903.58,-1024.61 2903.58,-1033.64"/>
<text xml:space="preserve" text-anchor="start" x="2983.55" y="-1002.8" font-family="Arial" font-size="20.00" fill="#fafafa">Operational Study</text>
<text xml:space="preserve" text-anchor="start" x="2995.25" y="-978.8" font-family="Arial" font-size="20.00" fill="#fafafa">&amp; eCRF Tables</text>
<text xml:space="preserve" text-anchor="start" x="2923.43" y="-957.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">study, site, app_user, participant, visit, ecrf_field,</text>
<text xml:space="preserve" text-anchor="start" x="2939.8" y="-936.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Pseudonymised cohort, visits, source</text>
<text xml:space="preserve" text-anchor="start" x="2933.55" y="-918.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">documents, verified eCRF values, SDV</text>
<text xml:space="preserve" text-anchor="start" x="2985.63" y="-900.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">flags, and data queries.</text>
</g>
<!-- hapifhir -->
<g id="node8" class="node">
<title>hapifhir</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3223.62,-470 2903.58,-470 2903.58,-290 3223.62,-290 3223.62,-470"/>
<text xml:space="preserve" text-anchor="start" x="2966.36" y="-419.8" font-family="Arial" font-size="20.00" fill="#eff6ff">HAPI FHIR R4 Server</text>
<text xml:space="preserve" text-anchor="start" x="2957.41" y="-398.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">HAPI FHIR JPA R4 (:8090) · Docker</text>
<text xml:space="preserve" text-anchor="start" x="2949.39" y="-377.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Local FHIR R4 server seeded with</text>
<text xml:space="preserve" text-anchor="start" x="2956.05" y="-359.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">synthetic oncology patients (fhir&#45;</text>
<text xml:space="preserve" text-anchor="start" x="2920.62" y="-341.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">seed/load.py) for live ingest sync and FHIR</text>
<text xml:space="preserve" text-anchor="start" x="2996.89" y="-323.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Bundle export push.</text>
</g>
<!-- auditchain -->
<g id="node9" class="node">
<title>auditchain</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2508.02,-180 2187.98,-180 2187.98,0 2508.02,0 2508.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="2222.38" y="-129.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Service</text>
<text xml:space="preserve" text-anchor="start" x="2286.2" y="-108.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="2237.32" y="-87.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Computes SHA&#45;256(prev_hash +</text>
<text xml:space="preserve" text-anchor="start" x="2274.62" y="-69.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">canonical_json) under</text>
<text xml:space="preserve" text-anchor="start" x="2212.52" y="-51.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock; verifies full chain</text>
<text xml:space="preserve" text-anchor="start" x="2239.18" y="-33.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">and writes external head anchor.</text>
</g>
<!-- externaledc -->
<g id="node10" class="node">
<title>externaledc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3223.62,-760 2903.58,-760 2903.58,-580 3223.62,-580 3223.62,-760"/>
<text xml:space="preserve" text-anchor="start" x="2997.47" y="-712.8" font-family="Arial" font-size="20.00" fill="#f8fafc">External EDC /</text>
<text xml:space="preserve" text-anchor="start" x="2966.34" y="-688.8" font-family="Arial" font-size="20.00" fill="#f8fafc">Regulatory Consumer</text>
<text xml:space="preserve" text-anchor="start" x="2942.23" y="-667.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">CDISC ODM 1.3.2 XML / FHIR R4 Bundle</text>
<text xml:space="preserve" text-anchor="start" x="2930.64" y="-646.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Downstream sponsor EDC or regulatory</text>
<text xml:space="preserve" text-anchor="start" x="2935.22" y="-628.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">review system consuming verified&#45;only</text>
<text xml:space="preserve" text-anchor="start" x="2932.71" y="-610.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">exports (never unverified AI proposals).</text>
</g>
<!-- pi&#45;&gt;exportscreen -->
<g id="edge1" class="edge">
<title>pi&#45;&gt;exportscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.98,-557C442.11,-557 610.42,-557 735.01,-557"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="734.89,-559.63 742.39,-557 734.89,-554.38 734.89,-559.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-560 383.04,-599.6 407.04,-599.6 407.04,-560 383.04,-560"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-576.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-560 410.04,-599.6 682.1,-599.6 682.1,-560 410.04,-560"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-582.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Requests CDISC ODM XML or FHIR R4</text>
<text xml:space="preserve" text-anchor="start" x="524.27" y="-565.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">Bundle</text>
</g>
<!-- exportscreen&#45;&gt;exportroutes -->
<g id="edge2" class="edge">
<title>exportscreen&#45;&gt;exportroutes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1064.81,-557C1172.64,-557 1315.11,-557 1425.06,-557"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1424.74,-559.63 1432.24,-557 1424.74,-554.38 1424.74,-559.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1128.14,-560 1128.14,-599.6 1152.14,-599.6 1152.14,-560 1128.14,-560"/>
<text xml:space="preserve" text-anchor="start" x="1136.25" y="-576.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1155.14,-560 1155.14,-599.6 1372.02,-599.6 1372.02,-560 1155.14,-560"/>
<text xml:space="preserve" text-anchor="start" x="1158.14" y="-582.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">2. GET /studies/{id}/export/odm or</text>
<text xml:space="preserve" text-anchor="start" x="1176.81" y="-565.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">/participants/{pid}/export/fhir</text>
</g>
<!-- exportroutes&#45;&gt;securityauth -->
<g id="edge3" class="edge">
<title>exportroutes&#45;&gt;securityauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1717.94,-646.89C1748.96,-668.28 1782.7,-690.31 1815.06,-709 1932.87,-777.05 2072.13,-842.25 2178.6,-889.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2177.46,-891.5 2185.38,-892.11 2179.57,-886.69 2177.46,-891.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1861.67,-869.14 1861.67,-901.94 1885.67,-901.94 1885.67,-869.14 1861.67,-869.14"/>
<text xml:space="preserve" text-anchor="start" x="1869.77" y="-882.34" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1888.67,-869.14 1888.67,-901.94 2081.38,-901.94 2081.38,-869.14 1888.67,-869.14"/>
<text xml:space="preserve" text-anchor="start" x="1891.67" y="-879.94" font-family="Arial" font-size="14.00" fill="#c9c9c9">3. Verifies JWT &amp; permissions</text>
</g>
<!-- exportroutes&#45;&gt;odmexporter -->
<g id="edge4" class="edge">
<title>exportroutes&#45;&gt;odmexporter</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1754.84,-580.9C1879,-599.58 2051.2,-625.49 2177.91,-644.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2177.3,-647.12 2185.11,-645.64 2178.08,-641.93 2177.3,-647.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1838.3,-639.61 1838.3,-679.21 1862.3,-679.21 1862.3,-639.61 1838.3,-639.61"/>
<text xml:space="preserve" text-anchor="start" x="1846.41" y="-656.21" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1865.3,-639.61 1865.3,-679.21 2104.74,-679.21 2104.74,-639.61 1865.3,-639.61"/>
<text xml:space="preserve" text-anchor="start" x="1868.3" y="-662.21" font-family="Arial" font-size="14.00" fill="#c9c9c9">4a. Serializes verified eCRF values to</text>
<text xml:space="preserve" text-anchor="start" x="1934.84" y="-645.41" font-family="Arial" font-size="14.00" fill="#c9c9c9">ODM 1.3.2 XML</text>
</g>
<!-- exportroutes&#45;&gt;fhirexporter -->
<g id="edge5" class="edge">
<title>exportroutes&#45;&gt;fhirexporter</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1754.84,-519.57C1879,-490.31 2051.2,-449.72 2177.91,-419.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2178.46,-422.42 2185.15,-418.15 2177.25,-417.31 2178.46,-422.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1818.06,-507.7 1818.06,-547.3 1842.06,-547.3 1842.06,-507.7 1818.06,-507.7"/>
<text xml:space="preserve" text-anchor="start" x="1826.17" y="-524.3" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1845.06,-507.7 1845.06,-547.3 2124.98,-547.3 2124.98,-507.7 1845.06,-507.7"/>
<text xml:space="preserve" text-anchor="start" x="1848.06" y="-530.3" font-family="Arial" font-size="14.00" fill="#c9c9c9">4b. Builds FHIR R4 QuestionnaireResponse</text>
<text xml:space="preserve" text-anchor="start" x="1895.91" y="-513.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">+ Observation + Provenance</text>
</g>
<!-- exportroutes&#45;&gt;auditchain -->
<g id="edge8" class="edge">
<title>exportroutes&#45;&gt;auditchain</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1689.34,-467.03C1726.8,-433.28 1771.4,-395.93 1815.06,-366.2 1930.5,-287.6 2071.11,-215.5 2178.76,-164.69"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2179.68,-167.15 2185.35,-161.59 2177.44,-162.4 2179.68,-167.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1862.01,-369.2 1862.01,-402 1886.01,-402 1886.01,-369.2 1862.01,-369.2"/>
<text xml:space="preserve" text-anchor="start" x="1870.12" y="-382.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1889.01,-369.2 1889.01,-402 2081.03,-402 2081.03,-369.2 1889.01,-369.2"/>
<text xml:space="preserve" text-anchor="start" x="1892.01" y="-380" font-family="Arial" font-size="14.00" fill="#c9c9c9">7. Appends export audit event</text>
</g>
<!-- odmexporter&#45;&gt;clinicaloperationaldb -->
<g id="edge6" class="edge">
<title>odmexporter&#45;&gt;clinicaloperationaldb</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2507.81,-734.54C2622.28,-781.06 2776.51,-843.74 2893.31,-891.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2891.97,-893.49 2899.91,-893.88 2893.95,-888.63 2891.97,-893.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2583.47,-869.2 2583.47,-908.8 2607.47,-908.8 2607.47,-869.2 2583.47,-869.2"/>
<text xml:space="preserve" text-anchor="start" x="2591.58" y="-885.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2610.47,-869.2 2610.47,-908.8 2828.13,-908.8 2828.13,-869.2 2610.47,-869.2"/>
<text xml:space="preserve" text-anchor="start" x="2613.47" y="-891.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">5. Queries verified ecrf_value only</text>
<text xml:space="preserve" text-anchor="start" x="2646.16" y="-875" font-family="Arial" font-size="14.00" fill="#c9c9c9">(excludes AI proposals)</text>
</g>
<!-- odmexporter&#45;&gt;externaledc -->
<g id="edge9" class="edge">
<title>odmexporter&#45;&gt;externaledc</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2507.81,-670C2622.23,-670 2776.39,-670 2893.17,-670"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2893.11,-672.63 2900.61,-670 2893.11,-667.38 2893.11,-672.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2571.02,-673 2571.02,-712.6 2595.02,-712.6 2595.02,-673 2571.02,-673"/>
<text xml:space="preserve" text-anchor="start" x="2579.13" y="-689.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2598.02,-673 2598.02,-712.6 2840.58,-712.6 2840.58,-673 2598.02,-673"/>
<text xml:space="preserve" text-anchor="start" x="2601.02" y="-695.6" font-family="Arial" font-size="14.00" fill="#bbfcd3">8. Delivers verified dataset to Sponsor</text>
<text xml:space="preserve" text-anchor="start" x="2704.52" y="-678.8" font-family="Arial" font-size="14.00" fill="#bbfcd3">EDC</text>
</g>
<!-- fhirexporter&#45;&gt;hapifhir -->
<g id="edge7" class="edge">
<title>fhirexporter&#45;&gt;hapifhir</title>
<path fill="none" stroke="#15803d" stroke-width="2" d="M2507.81,-380C2622.23,-380 2776.39,-380 2893.17,-380"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="2893.11,-382.63 2900.61,-380 2893.11,-377.38 2893.11,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2574.52,-383 2574.52,-422.6 2598.52,-422.6 2598.52,-383 2574.52,-383"/>
<text xml:space="preserve" text-anchor="start" x="2582.63" y="-399.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#bbfcd3">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2601.52,-383 2601.52,-422.6 2837.08,-422.6 2837.08,-383 2601.52,-383"/>
<text xml:space="preserve" text-anchor="start" x="2604.52" y="-405.6" font-family="Arial" font-size="14.00" fill="#bbfcd3">6. Optional POST /export/fhir/push to</text>
<text xml:space="preserve" text-anchor="start" x="2681.58" y="-388.8" font-family="Arial" font-size="14.00" fill="#bbfcd3">FHIR server</text>
</g>
</g>
</svg>
`;case`journey_audit`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1767pt" height="896pt"
 viewBox="0.00 0.00 1767.00 896.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 881.05)">
<!-- coreroutes -->
<g id="node1" class="node">
<title>coreroutes</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-548 0,-548 0,-368 320.04,-368 320.04,-548"/>
<text xml:space="preserve" text-anchor="start" x="25.53" y="-506.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Core Clinical &amp; Review Router</text>
<text xml:space="preserve" text-anchor="start" x="94.25" y="-485.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/routes.py</text>
<text xml:space="preserve" text-anchor="start" x="60.38" y="-464.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Endpoints for /auth/login, /me,</text>
<text xml:space="preserve" text-anchor="start" x="37.02" y="-446.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/studies/{id}/dashboard, /participants,</text>
<text xml:space="preserve" text-anchor="start" x="34.12" y="-428.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/documents, /extractions/{id}/decision,</text>
<text xml:space="preserve" text-anchor="start" x="27.66" y="-410.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">/ecrf/{field}/sdv, /queries, /audit, /runs (+</text>
<text xml:space="preserve" text-anchor="start" x="114.17" y="-392.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">SSE /events).</text>
</g>
<!-- auditchain -->
<g id="node2" class="node">
<title>auditchain</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1020.06,-709 700.02,-709 700.02,-529 1020.06,-529 1020.06,-709"/>
<text xml:space="preserve" text-anchor="start" x="734.42" y="-658.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Hash&#45;Chained Audit Service</text>
<text xml:space="preserve" text-anchor="start" x="798.24" y="-637.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">backend/app/audit.py</text>
<text xml:space="preserve" text-anchor="start" x="749.35" y="-616.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Computes SHA&#45;256(prev_hash +</text>
<text xml:space="preserve" text-anchor="start" x="786.66" y="-598.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">canonical_json) under</text>
<text xml:space="preserve" text-anchor="start" x="724.56" y="-580.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">pg_advisory_xact_lock; verifies full chain</text>
<text xml:space="preserve" text-anchor="start" x="751.22" y="-562.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">and writes external head anchor.</text>
</g>
<!-- auditstore -->
<g id="node3" class="node">
<title>auditstore</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M1736.83,-849.64C1736.83,-858.67 1665.11,-866 1576.81,-866 1488.52,-866 1416.79,-858.67 1416.79,-849.64 1416.79,-849.64 1416.79,-702.36 1416.79,-702.36 1416.79,-693.33 1488.52,-686 1576.81,-686 1665.11,-686 1736.83,-693.33 1736.83,-702.36 1736.83,-702.36 1736.83,-849.64 1736.83,-849.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M1736.83,-849.64C1736.83,-840.61 1665.11,-833.27 1576.81,-833.27 1488.52,-833.27 1416.79,-840.61 1416.79,-849.64"/>
<text xml:space="preserve" text-anchor="start" x="1436.17" y="-815.8" font-family="Arial" font-size="20.00" fill="#fafafa">Append&#45;Only Audit Chain Table</text>
<text xml:space="preserve" text-anchor="start" x="1478" y="-794.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">audit_event + immutability triggers</text>
<text xml:space="preserve" text-anchor="start" x="1474.25" y="-773.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">SHA&#45;256 hash&#45;chained ledger;</text>
<text xml:space="preserve" text-anchor="start" x="1503.04" y="-755.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">PostgreSQL BEFORE</text>
<text xml:space="preserve" text-anchor="start" x="1445.12" y="-737.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">UPDATE/DELETE/TRUNCATE triggers</text>
<text xml:space="preserve" text-anchor="start" x="1508.04" y="-719.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">enforce immutability.</text>
</g>
<!-- auditanchor -->
<g id="node4" class="node">
<title>auditanchor</title>
<path fill="#737373" stroke="#525252" stroke-width="2" d="M1736.83,-547.64C1736.83,-556.67 1665.11,-564 1576.81,-564 1488.52,-564 1416.79,-556.67 1416.79,-547.64 1416.79,-547.64 1416.79,-400.36 1416.79,-400.36 1416.79,-391.33 1488.52,-384 1576.81,-384 1665.11,-384 1736.83,-391.33 1736.83,-400.36 1736.83,-400.36 1736.83,-547.64 1736.83,-547.64"/>
<path fill="none" stroke="#525252" stroke-width="2" d="M1736.83,-547.64C1736.83,-538.61 1665.11,-531.27 1576.81,-531.27 1488.52,-531.27 1416.79,-538.61 1416.79,-547.64"/>
<text xml:space="preserve" text-anchor="start" x="1453.41" y="-504.8" font-family="Arial" font-size="20.00" fill="#fafafa">External Audit Head Anchor</text>
<text xml:space="preserve" text-anchor="start" x="1517.91" y="-483.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">ops/audit&#45;anchor.log</text>
<text xml:space="preserve" text-anchor="start" x="1458.82" y="-462.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Off&#45;database head&#45;hash anchor log</text>
<text xml:space="preserve" text-anchor="start" x="1450.47" y="-444.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">enabling detection of tail truncation on</text>
<text xml:space="preserve" text-anchor="start" x="1535.95" y="-426.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">audit_event.</text>
</g>
<!-- monitor -->
<g id="node5" class="node">
<title>monitor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1020.06,-419 700.02,-419 700.02,-239 1020.06,-239 1020.06,-419"/>
<text xml:space="preserve" text-anchor="start" x="762.24" y="-350" font-family="Arial" font-size="20.00" fill="#f8fafc">CRA / Clinical Monitor</text>
<text xml:space="preserve" text-anchor="start" x="722.9" y="-327" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read&#45;only on AI review; performs Source</text>
<text xml:space="preserve" text-anchor="start" x="717.89" y="-309" font-family="Arial" font-size="15.00" fill="#cbd5e1">Data Verification (SDV), opens/closes data</text>
<text xml:space="preserve" text-anchor="start" x="763.31" y="-291" font-family="Arial" font-size="15.00" fill="#cbd5e1">queries, inspects audit chain.</text>
</g>
<!-- auditscreen -->
<g id="node6" class="node">
<title>auditscreen</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1736.83,-180 1416.79,-180 1416.79,0 1736.83,0 1736.83,-180"/>
<text xml:space="preserve" text-anchor="start" x="1497.33" y="-111.8" font-family="Arial" font-size="20.00" fill="#f0f9ff">Audit Trail Screen</text>
<text xml:space="preserve" text-anchor="start" x="1464.43" y="-90.8" font-family="Arial" font-size="13.00" fill="#b6ecf7">app/lib/features/audit/audit_screen.dart</text>
<text xml:space="preserve" text-anchor="start" x="1436.73" y="-69.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">Paginated tamper&#45;evident audit log viewer</text>
<text xml:space="preserve" text-anchor="start" x="1440.08" y="-51.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">and one&#45;click SHA&#45;256 chain verification.</text>
</g>
<!-- coreroutes&#45;&gt;auditchain -->
<g id="edge1" class="edge">
<title>coreroutes&#45;&gt;auditchain</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.85,-494.63C430.36,-520.12 577.51,-554.06 690.16,-580.05"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="689.42,-582.57 697.31,-581.7 690.6,-577.45 689.42,-582.57"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="386.93,-569.92 386.93,-609.52 410.93,-609.52 410.93,-569.92 386.93,-569.92"/>
<text xml:space="preserve" text-anchor="start" x="395.04" y="-586.52" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="413.93,-569.92 413.93,-609.52 633.13,-609.52 633.13,-569.92 413.93,-569.92"/>
<text xml:space="preserve" text-anchor="start" x="416.93" y="-592.52" font-family="Arial" font-size="14.00" fill="#c9c9c9">1. Emits domain event (actor, role,</text>
<text xml:space="preserve" text-anchor="start" x="434.82" y="-575.72" font-family="Arial" font-size="14.00" fill="#c9c9c9">before, after, model, prompt)</text>
</g>
<!-- coreroutes&#45;&gt;auditchain -->
<g id="edge6" class="edge">
<title>coreroutes&#45;&gt;auditchain</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.83,-421.43C415.36,-406.62 537.84,-400.55 640.02,-437.4 666.54,-446.96 712.95,-484.1 756.25,-522.33"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="754.39,-524.19 761.74,-527.21 757.88,-520.26 754.39,-524.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-440.4 383.04,-480 407.04,-480 407.04,-440.4 383.04,-440.4"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-457" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-440.4 410.04,-480 637.02,-480 637.02,-440.4 410.04,-440.4"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-463" font-family="Arial" font-size="14.00" fill="#c9c9c9">6. Walks full chain from genesis (64</text>
<text xml:space="preserve" text-anchor="start" x="462.44" y="-446.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">zeros) to headHash</text>
</g>
<!-- coreroutes&#45;&gt;auditscreen -->
<g id="edge5" class="edge">
<title>coreroutes&#45;&gt;auditscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M286.84,-362.21C391.36,-288.46 547.17,-191.54 700.02,-145.2 942.04,-71.82 1238.43,-70.39 1416.93,-78.46"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="285.53,-359.92 280.93,-366.4 288.57,-364.2 285.53,-359.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="741.61,-148.2 741.61,-181 765.61,-181 765.61,-148.2 741.61,-148.2"/>
<text xml:space="preserve" text-anchor="start" x="749.72" y="-161.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="768.61,-148.2 768.61,-181 978.47,-181 978.47,-148.2 768.61,-148.2"/>
<text xml:space="preserve" text-anchor="start" x="771.61" y="-159" font-family="Arial" font-size="14.00" fill="#c9c9c9">5. GET /audit &amp; GET /audit/verify</text>
</g>
<!-- auditchain&#45;&gt;auditstore -->
<g id="edge2" class="edge">
<title>auditchain&#45;&gt;auditstore</title>
<path fill="none" stroke="#b45309" stroke-width="2" d="M1019.91,-660.6C1040.12,-665.6 1060.55,-670.52 1080.06,-675 1188.06,-699.79 1310.02,-724.68 1405.94,-743.54"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1405.19,-746.07 1413.05,-744.94 1406.2,-740.92 1405.19,-746.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1083.06,-735.29 1083.06,-774.89 1107.06,-774.89 1107.06,-735.29 1083.06,-735.29"/>
<text xml:space="preserve" text-anchor="start" x="1091.17" y="-751.89" font-family="Arial" font-weight="bold" font-size="14.00" fill="#ffe0c2">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1110.06,-735.29 1110.06,-774.89 1353.79,-774.89 1353.79,-735.29 1110.06,-735.29"/>
<text xml:space="preserve" text-anchor="start" x="1117.53" y="-757.89" font-family="Arial" font-size="14.00" fill="#ffe0c2">2. Acquires pg_advisory_xact_lock &amp;</text>
<text xml:space="preserve" text-anchor="start" x="1113.06" y="-741.09" font-family="Arial" font-size="14.00" fill="#ffe0c2">computes SHA&#45;256(prev_hash + json)</text>
</g>
<!-- auditchain&#45;&gt;auditstore -->
<g id="edge7" class="edge">
<title>auditchain&#45;&gt;auditstore</title>
<path fill="none" stroke="#b45309" stroke-width="2" d="M1019.83,-588.97C1119.22,-576.65 1248.51,-572.66 1356.79,-609.2 1400.26,-623.87 1441.93,-650.99 1477.03,-679.16"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1475.06,-680.94 1482.53,-683.65 1478.38,-676.88 1475.06,-680.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1092.99,-612.2 1092.99,-645 1116.99,-645 1116.99,-612.2 1092.99,-612.2"/>
<text xml:space="preserve" text-anchor="start" x="1101.09" y="-625.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#ffe0c2">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1119.99,-612.2 1119.99,-645 1343.86,-645 1343.86,-612.2 1119.99,-612.2"/>
<text xml:space="preserve" text-anchor="start" x="1122.99" y="-623" font-family="Arial" font-size="14.00" fill="#ffe0c2">7. Recomputes every SHA&#45;256 link</text>
</g>
<!-- auditchain&#45;&gt;auditanchor -->
<g id="edge3" class="edge">
<title>auditchain&#45;&gt;auditanchor</title>
<path fill="none" stroke="#b45309" stroke-width="2" d="M951.46,-529.11C988.22,-498.6 1033.09,-468.23 1080.06,-452.4 1184.33,-417.25 1307.97,-422.55 1405.69,-436.69"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1405.16,-439.27 1412.97,-437.78 1405.94,-434.07 1405.16,-439.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1093.76,-455.4 1093.76,-495 1117.76,-495 1117.76,-455.4 1093.76,-455.4"/>
<text xml:space="preserve" text-anchor="start" x="1101.87" y="-472" font-family="Arial" font-weight="bold" font-size="14.00" fill="#ffe0c2">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1120.76,-455.4 1120.76,-495 1343.09,-495 1343.09,-455.4 1120.76,-455.4"/>
<text xml:space="preserve" text-anchor="start" x="1123.76" y="-478" font-family="Arial" font-size="14.00" fill="#ffe0c2">3. Records latest headHash off&#45;DB</text>
<text xml:space="preserve" text-anchor="start" x="1158.39" y="-461.2" font-family="Arial" font-size="14.00" fill="#ffe0c2">(tail&#45;truncation defence)</text>
</g>
<!-- auditchain&#45;&gt;auditscreen -->
<g id="edge8" class="edge">
<title>auditchain&#45;&gt;auditscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M978.81,-529.26C994.77,-512.47 1009.31,-493.89 1020.06,-474 1100,-326.04 953.21,-210.82 1080.06,-100.4 1167.65,-24.15 1300.59,-25.37 1406.76,-43.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1406.12,-46.14 1413.97,-44.88 1407.04,-40.98 1406.12,-46.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1097.25,-103.4 1097.25,-143 1121.25,-143 1121.25,-103.4 1097.25,-103.4"/>
<text xml:space="preserve" text-anchor="start" x="1105.36" y="-120" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1124.25,-103.4 1124.25,-143 1339.6,-143 1339.6,-103.4 1124.25,-103.4"/>
<text xml:space="preserve" text-anchor="start" x="1127.25" y="-126" font-family="Arial" font-size="14.00" fill="#c9c9c9">8. Returns {ok, count, brokenSeq,</text>
<text xml:space="preserve" text-anchor="start" x="1197.67" y="-109.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">headHash}</text>
</g>
<!-- monitor&#45;&gt;auditscreen -->
<g id="edge4" class="edge">
<title>monitor&#45;&gt;auditscreen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1020.04,-281.51C1117.67,-251.72 1245,-211.74 1356.79,-173 1373.24,-167.3 1390.32,-161.18 1407.35,-154.95"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1407.83,-157.57 1413.96,-152.52 1406.02,-152.64 1407.83,-157.57"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1094.56,-263.58 1094.56,-303.18 1118.56,-303.18 1118.56,-263.58 1094.56,-263.58"/>
<text xml:space="preserve" text-anchor="start" x="1102.66" y="-280.18" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1121.56,-263.58 1121.56,-303.18 1342.29,-303.18 1342.29,-263.58 1121.56,-263.58"/>
<text xml:space="preserve" text-anchor="start" x="1124.56" y="-286.18" font-family="Arial" font-size="14.00" fill="#c9c9c9">4. Opens Audit Trail &amp; clicks Verify</text>
<text xml:space="preserve" text-anchor="start" x="1215.19" y="-269.38" font-family="Arial" font-size="14.00" fill="#c9c9c9">chain</text>
</g>
</g>
</svg>
`;case`ontology_overview`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3977pt" height="2194pt"
 viewBox="0.00 0.00 3977.00 2194.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2179.05)">
<!-- patient -->
<g id="node1" class="node">
<title>patient</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="843.04,-2164 523,-2164 523,-1984 843.04,-1984 843.04,-2164"/>
<text xml:space="preserve" text-anchor="start" x="594.08" y="-2113.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Patient (Identifiable)</text>
<text xml:space="preserve" text-anchor="start" x="579.34" y="-2092.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Zone Z1 only · FHIR: Patient (local)</text>
<text xml:space="preserve" text-anchor="start" x="545.02" y="-2071.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Identifiable hospital patient with MRN and</text>
<text xml:space="preserve" text-anchor="start" x="540.87" y="-2053.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">demographics. Never leaves Hospital Data</text>
<text xml:space="preserve" text-anchor="start" x="537.54" y="-2035.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Node (Zone Z1); pseudonymised via HMAC</text>
<text xml:space="preserve" text-anchor="start" x="607.55" y="-2017.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">before study ingestion.</text>
</g>
<!-- pseudonymisedparticipant -->
<g id="node2" class="node">
<title>pseudonymisedparticipant</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="843.04,-1839 523,-1839 523,-1659 843.04,-1659 843.04,-1839"/>
<text xml:space="preserve" text-anchor="start" x="561.84" y="-1779.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Pseudonymised Participant</text>
<text xml:space="preserve" text-anchor="start" x="555.49" y="-1758.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: participant, pseudonym_map · FHIR:</text>
<text xml:space="preserve" text-anchor="start" x="556.7" y="-1737.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Study&#45;scoped pseudonymised subject</text>
<text xml:space="preserve" text-anchor="start" x="542.13" y="-1719.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">(e.g. GBM&#45;NL&#45;001) linked to hospital MRN</text>
<text xml:space="preserve" text-anchor="start" x="541.7" y="-1701.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">only via keyed HMAC in pseudonym_map.</text>
</g>
<!-- dataquery -->
<g id="node3" class="node">
<title>dataquery</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="320.04,-2164 0,-2164 0,-1984 320.04,-1984 320.04,-2164"/>
<text xml:space="preserve" text-anchor="start" x="108.89" y="-2104.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Data Query</text>
<text xml:space="preserve" text-anchor="start" x="107.62" y="-2083.8" font-family="Arial" font-size="13.00" fill="#f9b27c">Table: data_query</text>
<text xml:space="preserve" text-anchor="start" x="39.54" y="-2062.2" font-family="Arial" font-size="15.00" fill="#f9b27c">Open/closed data discrepancy ticket</text>
<text xml:space="preserve" text-anchor="start" x="52.05" y="-2044.2" font-family="Arial" font-size="15.00" fill="#f9b27c">raised by PI or Monitor against a</text>
<text xml:space="preserve" text-anchor="start" x="57.47" y="-2026.2" font-family="Arial" font-size="15.00" fill="#f9b27c">participant eCRF field at a site.</text>
</g>
<!-- site -->
<g id="node4" class="node">
<title>site</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1771.04,-830 1451,-830 1451,-650 1771.04,-650 1771.04,-830"/>
<text xml:space="preserve" text-anchor="start" x="1593.79" y="-770.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Site</text>
<text xml:space="preserve" text-anchor="start" x="1488.19" y="-749.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: site · FHIR: Organization / Location</text>
<text xml:space="preserve" text-anchor="start" x="1478.03" y="-728.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Participating hospital or oncology centre</text>
<text xml:space="preserve" text-anchor="start" x="1467.25" y="-710.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">(e.g. Erasmus MC, UMC Utrecht, NKI&#45;AVL)</text>
<text xml:space="preserve" text-anchor="start" x="1483.87" y="-692.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">with local PI and site enrolment target.</text>
</g>
<!-- observation -->
<g id="node5" class="node">
<title>observation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2300.04,-505 1980,-505 1980,-325 2300.04,-325 2300.04,-505"/>
<text xml:space="preserve" text-anchor="start" x="2046.09" y="-466.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Observation (Verified</text>
<text xml:space="preserve" text-anchor="start" x="2082.22" y="-442.8" font-family="Arial" font-size="20.00" fill="#eff6ff">eCRF Value)</text>
<text xml:space="preserve" text-anchor="start" x="1998.77" y="-421.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: ecrf_value, fhir_fact · FHIR: Observation /</text>
<text xml:space="preserve" text-anchor="start" x="2012.46" y="-400.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Human&#45;verified clinical data point (e.g.</text>
<text xml:space="preserve" text-anchor="start" x="1999.15" y="-382.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">MGMT promoter methylation, IDH1 status,</text>
<text xml:space="preserve" text-anchor="start" x="1999.53" y="-364.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">KPS) with code, verifier, and optional SDV</text>
<text xml:space="preserve" text-anchor="start" x="2113.34" y="-346.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">sign&#45;off.</text>
</g>
<!-- extractionrun -->
<g id="node6" class="node">
<title>extractionrun</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="3502.04,-2164 3182,-2164 3182,-1984 3502.04,-1984 3502.04,-2164"/>
<text xml:space="preserve" text-anchor="start" x="3276.43" y="-2113.8" font-family="Arial" font-size="20.00" fill="#eef2ff">Extraction Run</text>
<text xml:space="preserve" text-anchor="start" x="3280.96" y="-2092.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">Table: extraction_run</text>
<text xml:space="preserve" text-anchor="start" x="3223.62" y="-2071.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">Tracked execution of an AI provider</text>
<text xml:space="preserve" text-anchor="start" x="3212.37" y="-2053.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">(ollama or rules), pinned model ID, and</text>
<text xml:space="preserve" text-anchor="start" x="3206.54" y="-2035.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">SHA&#45;256 prompt version over participant</text>
<text xml:space="preserve" text-anchor="start" x="3303.25" y="-2017.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">documents.</text>
</g>
<!-- aiproposal -->
<g id="node7" class="node">
<title>aiproposal</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="3325.04,-1155 3005,-1155 3005,-975 3325.04,-975 3325.04,-1155"/>
<text xml:space="preserve" text-anchor="start" x="3059.42" y="-1113.8" font-family="Arial" font-size="20.00" fill="#eef2ff">AI Proposal (Extraction)</text>
<text xml:space="preserve" text-anchor="start" x="3025.21" y="-1092.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">Table: extraction · FHIR: Provenance (proposal)</text>
<text xml:space="preserve" text-anchor="start" x="3053.29" y="-1071.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">Untrusted candidate field value or</text>
<text xml:space="preserve" text-anchor="start" x="3054.12" y="-1053.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">abstention with confidence score,</text>
<text xml:space="preserve" text-anchor="start" x="3057.87" y="-1035.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">proposed terminology code, and</text>
<text xml:space="preserve" text-anchor="start" x="3044.53" y="-1017.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">provenance. Never exported without</text>
<text xml:space="preserve" text-anchor="start" x="3102.07" y="-999.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">human verification.</text>
</g>
<!-- sourcedocument -->
<g id="node8" class="node">
<title>sourcedocument</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2930.04,-180 2610,-180 2610,0 2930.04,0 2930.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="2689.98" y="-120.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Source Document</text>
<text xml:space="preserve" text-anchor="start" x="2674.28" y="-99.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: source_document · FHIR:</text>
<text xml:space="preserve" text-anchor="start" x="2638.29" y="-78.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Immutable clinical document (pathology</text>
<text xml:space="preserve" text-anchor="start" x="2631.63" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">report, MRI report, clinical note) anchored</text>
<text xml:space="preserve" text-anchor="start" x="2682.47" y="-42.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">by SHA&#45;256 content hash.</text>
</g>
<!-- sdvsignoff -->
<g id="node9" class="node">
<title>sdvsignoff</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="3947.04,-2164 3627,-2164 3627,-1984 3947.04,-1984 3947.04,-2164"/>
<text xml:space="preserve" text-anchor="start" x="3727" y="-2104.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">SDV Sign&#45;Off</text>
<text xml:space="preserve" text-anchor="start" x="3669.61" y="-2083.8" font-family="Arial" font-size="13.00" fill="#f9b27c">Table: ecrf_value.sdv_by/sdv_at · FHIR:</text>
<text xml:space="preserve" text-anchor="start" x="3662.8" y="-2062.2" font-family="Arial" font-size="15.00" fill="#f9b27c">Monitor&#45;only Source Data Verification</text>
<text xml:space="preserve" text-anchor="start" x="3661.55" y="-2044.2" font-family="Arial" font-size="15.00" fill="#f9b27c">attestation confirming a verified eCRF</text>
<text xml:space="preserve" text-anchor="start" x="3664.86" y="-2026.2" font-family="Arial" font-size="15.00" fill="#f9b27c">value against source documentation.</text>
</g>
<!-- auditevent -->
<g id="node10" class="node">
<title>auditevent</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2542.04,-2164 2222,-2164 2222,-1984 2542.04,-1984 2542.04,-2164"/>
<text xml:space="preserve" text-anchor="start" x="2330.88" y="-2113.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Audit Event</text>
<text xml:space="preserve" text-anchor="start" x="2246.9" y="-2092.8" font-family="Arial" font-size="13.00" fill="#f9b27c">Table: audit_event · FHIR: AuditEvent (export)</text>
<text xml:space="preserve" text-anchor="start" x="2258.19" y="-2071.2" font-family="Arial" font-size="15.00" fill="#f9b27c">Append&#45;only, SHA&#45;256 hash&#45;chained</text>
<text xml:space="preserve" text-anchor="start" x="2243.2" y="-2053.2" font-family="Arial" font-size="15.00" fill="#f9b27c">ledger record capturing actor, role, action,</text>
<text xml:space="preserve" text-anchor="start" x="2258.76" y="-2035.2" font-family="Arial" font-size="15.00" fill="#f9b27c">before/after state, source (human|ai),</text>
<text xml:space="preserve" text-anchor="start" x="2291.14" y="-2017.2" font-family="Arial" font-size="15.00" fill="#f9b27c">model, and prompt version.</text>
</g>
<!-- consent -->
<g id="node11" class="node">
<title>consent</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2824.04,-1839 2504,-1839 2504,-1659 2824.04,-1659 2824.04,-1839"/>
<text xml:space="preserve" text-anchor="start" x="2626.77" y="-1788.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Consent</text>
<text xml:space="preserve" text-anchor="start" x="2530.18" y="-1767.8" font-family="Arial" font-size="13.00" fill="#f9b27c">D9 FR&#45;027 / FR&#45;063 · FHIR: Consent + Policy</text>
<text xml:space="preserve" text-anchor="start" x="2545.2" y="-1746.2" font-family="Arial" font-size="15.00" fill="#f9b27c">Granular, revocable patient consent</text>
<text xml:space="preserve" text-anchor="start" x="2545.62" y="-1728.2" font-family="Arial" font-size="15.00" fill="#f9b27c">governing permissible data sharing,</text>
<text xml:space="preserve" text-anchor="start" x="2528.52" y="-1710.2" font-family="Arial" font-size="15.00" fill="#f9b27c">research purpose, and institution&#45;scoped</text>
<text xml:space="preserve" text-anchor="start" x="2638.59" y="-1692.2" font-family="Arial" font-size="15.00" fill="#f9b27c">access.</text>
</g>
<!-- humanverification -->
<g id="node12" class="node">
<title>humanverification</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2403.04,-1497 2083,-1497 2083,-1317 2403.04,-1317 2403.04,-1497"/>
<text xml:space="preserve" text-anchor="start" x="2158.54" y="-1458.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Human Verification</text>
<text xml:space="preserve" text-anchor="start" x="2162.44" y="-1434.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">(Review Decision)</text>
<text xml:space="preserve" text-anchor="start" x="2116.21" y="-1413.8" font-family="Arial" font-size="13.00" fill="#f9b27c">Table: review_decision · FHIR: Provenance</text>
<text xml:space="preserve" text-anchor="start" x="2107.54" y="-1392.2" font-family="Arial" font-size="15.00" fill="#f9b27c">Mandatory human gate (Accept, Correct,</text>
<text xml:space="preserve" text-anchor="start" x="2132.15" y="-1374.2" font-family="Arial" font-size="15.00" fill="#f9b27c">Reject, Defer) by Nurse or PI that</text>
<text xml:space="preserve" text-anchor="start" x="2113.78" y="-1356.2" font-family="Arial" font-size="15.00" fill="#f9b27c">promotes an AI Proposal into a verified</text>
<text xml:space="preserve" text-anchor="start" x="2200.5" y="-1338.2" font-family="Arial" font-size="15.00" fill="#f9b27c">Observation.</text>
</g>
<!-- visit -->
<g id="node13" class="node">
<title>visit</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="843.04,-1497 523,-1497 523,-1317 843.04,-1317 843.04,-1497"/>
<text xml:space="preserve" text-anchor="start" x="664.13" y="-1437.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Visit</text>
<text xml:space="preserve" text-anchor="start" x="567.43" y="-1416.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: visit · FHIR: Encounter · OMOP:</text>
<text xml:space="preserve" text-anchor="start" x="550.46" y="-1395.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scheduled or clinical trial visit (baseline,</text>
<text xml:space="preserve" text-anchor="start" x="577.98" y="-1377.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">surgery, follow&#45;up, progression)</text>
<text xml:space="preserve" text-anchor="start" x="551.28" y="-1359.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">contextualising observations and forms.</text>
</g>
<!-- enrolment -->
<g id="node14" class="node">
<title>enrolment</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1904.04,-1497 1584,-1497 1584,-1317 1904.04,-1317 1904.04,-1497"/>
<text xml:space="preserve" text-anchor="start" x="1698.44" y="-1437.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Enrolment</text>
<text xml:space="preserve" text-anchor="start" x="1609.62" y="-1416.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: participant.enrolled_date/status · FHIR:</text>
<text xml:space="preserve" text-anchor="start" x="1619.36" y="-1395.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Lifecycle binding of a pseudonymised</text>
<text xml:space="preserve" text-anchor="start" x="1606.44" y="-1377.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">participant to a Study and Site (screened,</text>
<text xml:space="preserve" text-anchor="start" x="1612.29" y="-1359.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">enrolled, active, withdrawn, completed).</text>
</g>
<!-- study -->
<g id="node15" class="node">
<title>study</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2077.04,-1155 1757,-1155 1757,-975 2077.04,-975 2077.04,-1155"/>
<text xml:space="preserve" text-anchor="start" x="1891.45" y="-1095.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Study</text>
<text xml:space="preserve" text-anchor="start" x="1781.92" y="-1074.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: study · FHIR: ResearchStudy · CDISC:</text>
<text xml:space="preserve" text-anchor="start" x="1792.79" y="-1053.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Clinical research protocol with phase,</text>
<text xml:space="preserve" text-anchor="start" x="1781.53" y="-1035.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">status, target enrolment, milestones, and</text>
<text xml:space="preserve" text-anchor="start" x="1830.75" y="-1017.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">ODM&#45;shaped form library.</text>
</g>
<!-- evidencespan -->
<g id="node16" class="node">
<title>evidencespan</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="3215.04,-830 2895,-830 2895,-650 3215.04,-650 3215.04,-830"/>
<text xml:space="preserve" text-anchor="start" x="2987.75" y="-779.8" font-family="Arial" font-size="20.00" fill="#eef2ff">Evidence Span</text>
<text xml:space="preserve" text-anchor="start" x="2928.92" y="-758.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">Table: extraction.span_start/end/evidence ·</text>
<text xml:space="preserve" text-anchor="start" x="2923.7" y="-737.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">Exact character&#45;offset quote [start, end]</text>
<text xml:space="preserve" text-anchor="start" x="2980.4" y="-719.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">verified by API against</text>
<text xml:space="preserve" text-anchor="start" x="2932.04" y="-701.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">source_document.text (HTTP 422 on</text>
<text xml:space="preserve" text-anchor="start" x="3018.35" y="-683.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">mismatch).</text>
</g>
<!-- ecrffield -->
<g id="node17" class="node">
<title>ecrffield</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2521.04,-830 2201,-830 2201,-650 2521.04,-650 2521.04,-830"/>
<text xml:space="preserve" text-anchor="start" x="2265.99" y="-779.8" font-family="Arial" font-size="20.00" fill="#eff6ff">eCRF Field Definition</text>
<text xml:space="preserve" text-anchor="start" x="2219.79" y="-758.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: ecrf_field · CDISC: ODM ItemDef · FHIR:</text>
<text xml:space="preserve" text-anchor="start" x="2224.29" y="-737.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Versioned case&#45;report&#45;form data element</text>
<text xml:space="preserve" text-anchor="start" x="2245.12" y="-719.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">with label, section, value type, unit,</text>
<text xml:space="preserve" text-anchor="start" x="2233.44" y="-701.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">required flag, terminology binding, and</text>
<text xml:space="preserve" text-anchor="start" x="2302.25" y="-683.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">CDISC metadata.</text>
</g>
<!-- patient&#45;&gt;pseudonymisedparticipant -->
<g id="edge1" class="edge">
<title>patient&#45;&gt;pseudonymisedparticipant</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M683.02,-1984.31C683.02,-1942.47 683.02,-1892.39 683.02,-1849.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="685.65,-1849.3 683.02,-1841.8 680.4,-1849.3 685.65,-1849.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="683.02,-1899 683.02,-1924 886.02,-1924 886.02,-1899 683.02,-1899"/>
<text xml:space="preserve" text-anchor="start" x="683.02" y="-1910" font-family="Arial" font-size="14.00" fill="#c9c9c9">pseudonymised to (HMAC, T2)</text>
</g>
<!-- pseudonymisedparticipant&#45;&gt;sourcedocument -->
<g id="edge13" class="edge">
<title>pseudonymisedparticipant&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M523.84,-1659.24C441.09,-1600.33 357.02,-1514.31 357.02,-1408 357.02,-1408 357.02,-1408 357.02,-414 357.02,-187.41 2050.19,-113.79 2599.9,-95.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2599.86,-98.49 2607.27,-95.62 2599.69,-93.24 2599.86,-98.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="357.02,-890 357.02,-915 490.02,-915 490.02,-890 357.02,-890"/>
<text xml:space="preserve" text-anchor="start" x="357.02" y="-901" font-family="Arial" font-size="14.00" fill="#c9c9c9">has clinical records</text>
</g>
<!-- pseudonymisedparticipant&#45;&gt;visit -->
<g id="edge11" class="edge">
<title>pseudonymisedparticipant&#45;&gt;visit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M683.02,-1659.11C683.02,-1612.55 683.02,-1555.39 683.02,-1507.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="685.65,-1507.49 683.02,-1499.99 680.4,-1507.49 685.65,-1507.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="683.02,-1565.5 683.02,-1590.5 743.02,-1590.5 743.02,-1565.5 683.02,-1565.5"/>
<text xml:space="preserve" text-anchor="start" x="683.02" y="-1576.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">attends</text>
</g>
<!-- pseudonymisedparticipant&#45;&gt;enrolment -->
<g id="edge12" class="edge">
<title>pseudonymisedparticipant&#45;&gt;enrolment</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M843.01,-1696.73C1039.94,-1633.62 1372.93,-1526.92 1574.25,-1462.4"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1574.81,-1464.98 1581.15,-1460.19 1573.2,-1459.98 1574.81,-1464.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1277.04,-1565.5 1277.04,-1590.5 1385.04,-1590.5 1385.04,-1565.5 1277.04,-1565.5"/>
<text xml:space="preserve" text-anchor="start" x="1277.04" y="-1576.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">participates via</text>
</g>
<!-- dataquery&#45;&gt;site -->
<g id="edge2" class="edge">
<title>dataquery&#45;&gt;site</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.94,-2021.95C367.26,-2008.16 419.41,-1994.24 468.02,-1984 565.66,-1963.43 836.21,-1987.7 913.02,-1924 1168.55,-1712.08 975.39,-1498.56 1148.02,-1215 1239.55,-1064.65 1387.07,-924.69 1490.96,-836.42"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1492.64,-838.43 1496.67,-831.58 1489.25,-834.42 1492.64,-838.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1099.26,-1394.5 1099.26,-1419.5 1183.26,-1419.5 1183.26,-1394.5 1099.26,-1394.5"/>
<text xml:space="preserve" text-anchor="start" x="1099.26" y="-1405.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">assigned to</text>
</g>
<!-- dataquery&#45;&gt;observation -->
<g id="edge3" class="edge">
<title>dataquery&#45;&gt;observation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M119.9,-1984.12C94.73,-1920.32 67.02,-1831.55 67.02,-1750 67.02,-1750 67.02,-1750 67.02,-739 67.02,-546.92 1474.4,-452.09 1969.91,-424.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1970,-427.27 1977.35,-424.24 1969.71,-422.03 1970,-427.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="67.02,-1223.5 67.02,-1248.5 296.02,-1248.5 296.02,-1223.5 67.02,-1223.5"/>
<text xml:space="preserve" text-anchor="start" x="67.02" y="-1234.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">challenges / tracks discrepancy on</text>
</g>
<!-- observation&#45;&gt;sourcedocument -->
<g id="edge27" class="edge">
<title>observation&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#6366f1" stroke-width="2" d="M2299.81,-332.08C2391.8,-284.91 2507.33,-225.68 2600.86,-177.73"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="2601.96,-180.12 2607.43,-174.36 2599.56,-175.44 2601.96,-180.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2473.91,-240 2473.91,-265 2561.91,-265 2561.91,-240 2473.91,-240"/>
<text xml:space="preserve" text-anchor="start" x="2473.91" y="-251" font-family="Arial" font-size="14.00" fill="#cbd0fd">traceable to</text>
</g>
<!-- extractionrun&#45;&gt;aiproposal -->
<g id="edge4" class="edge">
<title>extractionrun&#45;&gt;aiproposal</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3326.39,-1984.08C3293.42,-1796.5 3216.95,-1361.47 3182.46,-1165.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3185.05,-1164.82 3181.17,-1157.88 3179.88,-1165.73 3185.05,-1164.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3257.6,-1565.5 3257.6,-1590.5 3328.6,-1590.5 3328.6,-1565.5 3257.6,-1565.5"/>
<text xml:space="preserve" text-anchor="start" x="3257.6" y="-1576.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">produces</text>
</g>
<!-- extractionrun&#45;&gt;sourcedocument -->
<g id="edge5" class="edge">
<title>extractionrun&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3435.5,-1984.32C3488.78,-1924.03 3545.02,-1839.25 3545.02,-1750 3545.02,-1750 3545.02,-1750 3545.02,-414 3545.02,-283.83 3167.83,-178.08 2939.73,-126.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2940.51,-123.52 2932.61,-124.42 2939.35,-128.64 2940.51,-123.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3545.02,-1052.5 3545.02,-1077.5 3621.02,-1077.5 3621.02,-1052.5 3545.02,-1052.5"/>
<text xml:space="preserve" text-anchor="start" x="3545.02" y="-1063.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">processes</text>
</g>
<!-- aiproposal&#45;&gt;evidencespan -->
<g id="edge21" class="edge">
<title>aiproposal&#45;&gt;evidencespan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3134.82,-975.31C3120.51,-933.3 3103.37,-882.96 3088.65,-839.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3091.13,-838.89 3086.23,-832.64 3086.16,-840.58 3091.13,-838.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3113.32,-890 3113.32,-915 3204.32,-915 3204.32,-890 3113.32,-890"/>
<text xml:space="preserve" text-anchor="start" x="3113.32" y="-901" font-family="Arial" font-size="14.00" fill="#c9c9c9">grounded by</text>
</g>
<!-- aiproposal&#45;&gt;ecrffield -->
<g id="edge22" class="edge">
<title>aiproposal&#45;&gt;ecrffield</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3005.21,-999.8C2867.89,-944.63 2670.46,-865.31 2530.43,-809.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2531.61,-806.71 2523.68,-806.35 2529.66,-811.58 2531.61,-806.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2787.13,-890 2787.13,-915 2843.13,-915 2843.13,-890 2787.13,-890"/>
<text xml:space="preserve" text-anchor="start" x="2787.13" y="-901" font-family="Arial" font-size="14.00" fill="#c9c9c9">targets</text>
</g>
<!-- sdvsignoff&#45;&gt;observation -->
<g id="edge6" class="edge">
<title>sdvsignoff&#45;&gt;observation</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M3787.02,-1984.23C3787.02,-1919.34 3787.02,-1829.21 3787.02,-1750 3787.02,-1750 3787.02,-1750 3787.02,-739 3787.02,-664.32 2730.65,-502.09 2309.94,-440.44"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="2310.61,-437.89 2302.81,-439.4 2309.85,-443.08 2310.61,-437.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3787.02,-1215 3787.02,-1257 3936.02,-1257 3936.02,-1215 3787.02,-1215"/>
<text xml:space="preserve" text-anchor="start" x="3787.02" y="-1243" font-family="Arial" font-size="14.00" fill="#ffe0c2">verifies against</text>
<text xml:space="preserve" text-anchor="start" x="3787.02" y="-1226.2" font-family="Arial" font-size="14.00" fill="#ffe0c2">source (monitor&#45;only)</text>
</g>
<!-- auditevent&#45;&gt;observation -->
<g id="edge10" class="edge">
<title>auditevent&#45;&gt;observation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2222.03,-2012.4C1969.51,-1905.68 1495.77,-1656.86 1385.02,-1257 1359.62,-1165.29 1061.73,-1096.39 1396.02,-650 1465.28,-557.52 1772.83,-484.35 1970.19,-445.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1970.54,-448.45 1977.41,-444.44 1969.55,-443.29 1970.54,-448.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1385.02,-1223.5 1385.02,-1248.5 1609.02,-1248.5 1609.02,-1223.5 1385.02,-1223.5"/>
<text xml:space="preserve" text-anchor="start" x="1385.02" y="-1234.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">records eCRF value change &amp; SDV</text>
</g>
<!-- auditevent&#45;&gt;aiproposal -->
<g id="edge9" class="edge">
<title>auditevent&#45;&gt;aiproposal</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2541.79,-2041.52C2655.21,-2010.3 2800.72,-1950.37 2879.02,-1839 3030.12,-1624.09 3111.59,-1319.86 3145.59,-1164.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3148.09,-1165.82 3147.11,-1157.93 3142.96,-1164.7 3148.09,-1165.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3024.18,-1557 3024.18,-1599 3160.18,-1599 3160.18,-1557 3024.18,-1557"/>
<text xml:space="preserve" text-anchor="start" x="3024.18" y="-1585" font-family="Arial" font-size="14.00" fill="#c9c9c9">records AI proposal</text>
<text xml:space="preserve" text-anchor="start" x="3024.18" y="-1568.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">&amp; model/prompt</text>
</g>
<!-- auditevent&#45;&gt;consent -->
<g id="edge7" class="edge">
<title>auditevent&#45;&gt;consent</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2459.45,-1984.31C2496.75,-1941.59 2541.56,-1890.27 2579.72,-1846.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2581.57,-1848.43 2584.53,-1841.05 2577.62,-1844.97 2581.57,-1848.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2531.48,-1899 2531.48,-1924 2751.48,-1924 2751.48,-1899 2531.48,-1899"/>
<text xml:space="preserve" text-anchor="start" x="2531.48" y="-1910" font-family="Arial" font-size="14.00" fill="#c9c9c9">records consent &amp; access checks</text>
</g>
<!-- auditevent&#45;&gt;humanverification -->
<g id="edge8" class="edge">
<title>auditevent&#45;&gt;humanverification</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2338.47,-1984.22C2319.3,-1941.33 2298.37,-1888.53 2286.02,-1839 2258.19,-1727.41 2248.27,-1595.32 2244.79,-1507.05"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2247.42,-1507.2 2244.52,-1499.8 2242.17,-1507.39 2247.42,-1507.2"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2286.02,-1736.5 2286.02,-1761.5 2449.02,-1761.5 2449.02,-1736.5 2286.02,-1736.5"/>
<text xml:space="preserve" text-anchor="start" x="2286.02" y="-1747.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">records human decision</text>
</g>
<!-- consent&#45;&gt;observation -->
<g id="edge15" class="edge">
<title>consent&#45;&gt;observation</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M2673.31,-1659.34C2679.69,-1590.8 2687.02,-1493.49 2687.02,-1408 2687.02,-1408 2687.02,-1408 2687.02,-739 2687.02,-561.3 2470.33,-479.33 2309.72,-442.99"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="2310.55,-440.48 2302.66,-441.42 2309.41,-445.61 2310.55,-440.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2687.02,-1052.5 2687.02,-1077.5 2895.02,-1077.5 2895.02,-1052.5 2687.02,-1052.5"/>
<text xml:space="preserve" text-anchor="start" x="2687.02" y="-1063.5" font-family="Arial" font-size="14.00" fill="#ffe0c2">filters permitted secondary use</text>
</g>
<!-- consent&#45;&gt;enrolment -->
<g id="edge14" class="edge">
<title>consent&#45;&gt;enrolment</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M2504.03,-1688.87C2338.81,-1627.81 2082,-1532.91 1913.4,-1470.6"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1914.47,-1468.19 1906.52,-1468.06 1912.65,-1473.12 1914.47,-1468.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2259.1,-1565.5 2259.1,-1590.5 2483.1,-1590.5 2483.1,-1565.5 2259.1,-1565.5"/>
<text xml:space="preserve" text-anchor="start" x="2259.1" y="-1576.5" font-family="Arial" font-size="14.00" fill="#ffe0c2">authorises participation &amp; sharing</text>
</g>
<!-- humanverification&#45;&gt;observation -->
<g id="edge17" class="edge">
<title>humanverification&#45;&gt;observation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2223.75,-1317.25C2200.28,-1204.59 2161.84,-1003.96 2146.02,-830 2136.26,-722.62 2135.88,-598.95 2137.23,-514.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2139.85,-515.21 2137.36,-507.66 2134.6,-515.12 2139.85,-515.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2154.45,-890 2154.45,-915 2330.45,-915 2330.45,-890 2154.45,-890"/>
<text xml:space="preserve" text-anchor="start" x="2154.45" y="-901" font-family="Arial" font-size="14.00" fill="#c9c9c9">promotes verified value to</text>
</g>
<!-- humanverification&#45;&gt;aiproposal -->
<g id="edge16" class="edge">
<title>humanverification&#45;&gt;aiproposal</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M2402.91,-1338.61C2495.9,-1300.4 2615.77,-1252.82 2724.02,-1215 2810.83,-1184.67 2834.81,-1184.16 2922.02,-1155 2945.81,-1147.05 2970.79,-1138.33 2995.29,-1129.56"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="2996.01,-1132.09 3002.18,-1127.08 2994.23,-1127.15 2996.01,-1132.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2724.02,-1223.5 2724.02,-1248.5 2936.02,-1248.5 2936.02,-1223.5 2724.02,-1223.5"/>
<text xml:space="preserve" text-anchor="start" x="2724.02" y="-1234.5" font-family="Arial" font-size="14.00" fill="#ffe0c2">Accept / Correct / Reject / Defer</text>
</g>
<!-- visit&#45;&gt;observation -->
<g id="edge18" class="edge">
<title>visit&#45;&gt;observation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M703.79,-1317.17C731.57,-1209.91 787.82,-1026.88 876.02,-890 986.84,-718.02 1019.68,-657.78 1202.02,-565 1333.16,-498.27 1737.34,-452.17 1970.12,-430.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1970.15,-432.99 1977.38,-429.68 1969.66,-427.77 1970.15,-432.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="876.02,-890 876.02,-915 980.02,-915 980.02,-890 876.02,-890"/>
<text xml:space="preserve" text-anchor="start" x="876.02" y="-901" font-family="Arial" font-size="14.00" fill="#c9c9c9">contextualises</text>
</g>
<!-- enrolment&#45;&gt;site -->
<g id="edge20" class="edge">
<title>enrolment&#45;&gt;site</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1685.93,-1317C1659.08,-1270.7 1630.08,-1211.99 1616.02,-1155 1590.08,-1049.82 1592.95,-924.99 1599.7,-840.11"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1602.31,-840.41 1600.31,-832.71 1597.07,-839.97 1602.31,-840.41"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1616.02,-1052.5 1616.02,-1077.5 1702.02,-1077.5 1702.02,-1052.5 1616.02,-1052.5"/>
<text xml:space="preserve" text-anchor="start" x="1616.02" y="-1063.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">managed at</text>
</g>
<!-- enrolment&#45;&gt;study -->
<g id="edge19" class="edge">
<title>enrolment&#45;&gt;study</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1789.25,-1317.11C1813.14,-1270.16 1842.51,-1212.43 1867.07,-1164.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1869.32,-1165.53 1870.38,-1157.66 1864.64,-1163.15 1869.32,-1165.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1840.88,-1223.5 1840.88,-1248.5 1906.88,-1248.5 1906.88,-1223.5 1840.88,-1223.5"/>
<text xml:space="preserve" text-anchor="start" x="1840.88" y="-1234.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">enrols in</text>
</g>
<!-- study&#45;&gt;site -->
<g id="edge23" class="edge">
<title>study&#45;&gt;site</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1790.95,-975.13C1768.18,-956.51 1745.5,-936.08 1726.02,-915 1704.71,-891.95 1684.64,-864.55 1667.42,-838.4"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1669.63,-836.98 1663.34,-832.12 1665.23,-839.84 1669.63,-836.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1726.02,-890 1726.02,-915 1821.02,-915 1821.02,-890 1726.02,-890"/>
<text xml:space="preserve" text-anchor="start" x="1726.02" y="-901" font-family="Arial" font-size="14.00" fill="#c9c9c9">conducted at</text>
</g>
<!-- study&#45;&gt;ecrffield -->
<g id="edge24" class="edge">
<title>study&#45;&gt;ecrffield</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1911.44,-975.25C1913.89,-945.37 1921.76,-913.64 1941.02,-890 2001.94,-815.19 2103.16,-777.91 2190.97,-759.35"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2191.27,-761.96 2198.09,-757.89 2190.22,-756.82 2191.27,-761.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1941.02,-890 1941.02,-915 2085.02,-915 2085.02,-890 1941.02,-890"/>
<text xml:space="preserve" text-anchor="start" x="1941.02" y="-901" font-family="Arial" font-size="14.00" fill="#c9c9c9">defines form schema</text>
</g>
<!-- evidencespan&#45;&gt;sourcedocument -->
<g id="edge25" class="edge">
<title>evidencespan&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#6366f1" stroke-width="2" d="M3015.99,-650.26C2962.98,-529.74 2868.54,-315 2813.38,-189.59"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="2815.79,-188.55 2810.37,-182.74 2810.99,-190.66 2815.79,-188.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2950.12,-402.5 2950.12,-427.5 3091.12,-427.5 3091.12,-402.5 2950.12,-402.5"/>
<text xml:space="preserve" text-anchor="start" x="2950.12" y="-413.5" font-family="Arial" font-size="14.00" fill="#cbd0fd">exact offset quote in</text>
</g>
<!-- ecrffield&#45;&gt;observation -->
<g id="edge26" class="edge">
<title>ecrffield&#45;&gt;observation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2300.34,-650.31C2271.29,-607.85 2236.43,-556.9 2206.64,-513.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2208.87,-511.98 2202.47,-507.27 2204.54,-514.94 2208.87,-511.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2257.15,-565 2257.15,-590 2334.15,-590 2334.15,-565 2257.15,-565"/>
<text xml:space="preserve" text-anchor="start" x="2257.15" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">structures</text>
</g>
</g>
</svg>
`;case`ontology_standards`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4752pt" height="3956pt"
 viewBox="0.00 0.00 4752.00 3956.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3941.06)">
<!-- pseudonymisedparticipant -->
<g id="node1" class="node">
<title>pseudonymisedparticipant</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-3474.02 0,-3474.02 0,-3294.02 320.04,-3294.02 320.04,-3474.02"/>
<text xml:space="preserve" text-anchor="start" x="38.84" y="-3414.82" font-family="Arial" font-size="20.00" fill="#eff6ff">Pseudonymised Participant</text>
<text xml:space="preserve" text-anchor="start" x="32.49" y="-3393.82" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: participant, pseudonym_map · FHIR:</text>
<text xml:space="preserve" text-anchor="start" x="33.7" y="-3372.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">Study&#45;scoped pseudonymised subject</text>
<text xml:space="preserve" text-anchor="start" x="19.13" y="-3354.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">(e.g. GBM&#45;NL&#45;001) linked to hospital MRN</text>
<text xml:space="preserve" text-anchor="start" x="18.7" y="-3336.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">only via keyed HMAC in pseudonym_map.</text>
</g>
<!-- sourcedocument -->
<g id="node2" class="node">
<title>sourcedocument</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3496.24,-2621.02 3176.2,-2621.02 3176.2,-2441.02 3496.24,-2441.02 3496.24,-2621.02"/>
<text xml:space="preserve" text-anchor="start" x="3256.18" y="-2561.82" font-family="Arial" font-size="20.00" fill="#eff6ff">Source Document</text>
<text xml:space="preserve" text-anchor="start" x="3240.48" y="-2540.82" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: source_document · FHIR:</text>
<text xml:space="preserve" text-anchor="start" x="3204.49" y="-2519.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">Immutable clinical document (pathology</text>
<text xml:space="preserve" text-anchor="start" x="3197.83" y="-2501.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">report, MRI report, clinical note) anchored</text>
<text xml:space="preserve" text-anchor="start" x="3248.67" y="-2483.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">by SHA&#45;256 content hash.</text>
</g>
<!-- fhircanonical -->
<g id="node3" class="node">
<title>fhircanonical</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M4109.28,-2285.93C4109.28,-2296.47 4037.56,-2305.03 3949.26,-2305.03 3860.96,-2305.03 3789.24,-2296.47 3789.24,-2285.93 3789.24,-2285.93 3789.24,-2114.1 3789.24,-2114.1 3789.24,-2103.56 3860.96,-2095 3949.26,-2095 4037.56,-2095 4109.28,-2103.56 4109.28,-2114.1 4109.28,-2114.1 4109.28,-2285.93 4109.28,-2285.93"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M4109.28,-2285.93C4109.28,-2275.4 4037.56,-2266.84 3949.26,-2266.84 3860.96,-2266.84 3789.24,-2275.4 3789.24,-2285.93"/>
<text xml:space="preserve" text-anchor="start" x="3863.12" y="-2260.82" font-family="Arial" font-size="20.00" fill="#f8fafc">FHIR R4 Canonical</text>
<text xml:space="preserve" text-anchor="start" x="3883.69" y="-2236.82" font-family="Arial" font-size="20.00" fill="#f8fafc">Model (DR&#45;01)</text>
<text xml:space="preserve" text-anchor="start" x="3824.65" y="-2215.82" font-family="Arial" font-size="13.00" fill="#c2f0c2">HL7 FHIR R4 (4.0.1) + mCODE + Nictiz zib</text>
<text xml:space="preserve" text-anchor="start" x="3819.19" y="-2194.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">Canonical operational clinical store (D9</text>
<text xml:space="preserve" text-anchor="start" x="3806.28" y="-2176.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">DR&#45;01): ResearchStudy, ResearchSubject,</text>
<text xml:space="preserve" text-anchor="start" x="3870.88" y="-2158.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">Observation, Condition,</text>
<text xml:space="preserve" text-anchor="start" x="3863.39" y="-2140.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">MedicationAdministration,</text>
<text xml:space="preserve" text-anchor="start" x="3834.2" y="-2122.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">DocumentReference, Provenance,</text>
</g>
<!-- study -->
<g id="node4" class="node">
<title>study</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-3841.02 0,-3841.02 0,-3661.02 320.04,-3661.02 320.04,-3841.02"/>
<text xml:space="preserve" text-anchor="start" x="134.45" y="-3781.82" font-family="Arial" font-size="20.00" fill="#eff6ff">Study</text>
<text xml:space="preserve" text-anchor="start" x="24.92" y="-3760.82" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: study · FHIR: ResearchStudy · CDISC:</text>
<text xml:space="preserve" text-anchor="start" x="35.79" y="-3739.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">Clinical research protocol with phase,</text>
<text xml:space="preserve" text-anchor="start" x="24.53" y="-3721.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">status, target enrolment, milestones, and</text>
<text xml:space="preserve" text-anchor="start" x="73.75" y="-3703.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">ODM&#45;shaped form library.</text>
</g>
<!-- ecrffield -->
<g id="node5" class="node">
<title>ecrffield</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2219.16,-2557.02 1899.12,-2557.02 1899.12,-2377.02 2219.16,-2377.02 2219.16,-2557.02"/>
<text xml:space="preserve" text-anchor="start" x="1964.11" y="-2506.82" font-family="Arial" font-size="20.00" fill="#eff6ff">eCRF Field Definition</text>
<text xml:space="preserve" text-anchor="start" x="1917.91" y="-2485.82" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: ecrf_field · CDISC: ODM ItemDef · FHIR:</text>
<text xml:space="preserve" text-anchor="start" x="1922.41" y="-2464.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">Versioned case&#45;report&#45;form data element</text>
<text xml:space="preserve" text-anchor="start" x="1943.24" y="-2446.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">with label, section, value type, unit,</text>
<text xml:space="preserve" text-anchor="start" x="1931.56" y="-2428.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">required flag, terminology binding, and</text>
<text xml:space="preserve" text-anchor="start" x="2000.37" y="-2410.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">CDISC metadata.</text>
</g>
<!-- auditevent -->
<g id="node6" class="node">
<title>auditevent</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="320.04,-2298.02 0,-2298.02 0,-2118.02 320.04,-2118.02 320.04,-2298.02"/>
<text xml:space="preserve" text-anchor="start" x="108.88" y="-2247.82" font-family="Arial" font-size="20.00" fill="#ffe0c2">Audit Event</text>
<text xml:space="preserve" text-anchor="start" x="24.9" y="-2226.82" font-family="Arial" font-size="13.00" fill="#f9b27c">Table: audit_event · FHIR: AuditEvent (export)</text>
<text xml:space="preserve" text-anchor="start" x="36.19" y="-2205.22" font-family="Arial" font-size="15.00" fill="#f9b27c">Append&#45;only, SHA&#45;256 hash&#45;chained</text>
<text xml:space="preserve" text-anchor="start" x="21.2" y="-2187.22" font-family="Arial" font-size="15.00" fill="#f9b27c">ledger record capturing actor, role, action,</text>
<text xml:space="preserve" text-anchor="start" x="36.76" y="-2169.22" font-family="Arial" font-size="15.00" fill="#f9b27c">before/after state, source (human|ai),</text>
<text xml:space="preserve" text-anchor="start" x="69.14" y="-2151.22" font-family="Arial" font-size="15.00" fill="#f9b27c">model, and prompt version.</text>
</g>
<!-- consent -->
<g id="node7" class="node">
<title>consent</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2219.16,-2847.02 1899.12,-2847.02 1899.12,-2667.02 2219.16,-2667.02 2219.16,-2847.02"/>
<text xml:space="preserve" text-anchor="start" x="2021.89" y="-2796.82" font-family="Arial" font-size="20.00" fill="#ffe0c2">Consent</text>
<text xml:space="preserve" text-anchor="start" x="1925.3" y="-2775.82" font-family="Arial" font-size="13.00" fill="#f9b27c">D9 FR&#45;027 / FR&#45;063 · FHIR: Consent + Policy</text>
<text xml:space="preserve" text-anchor="start" x="1940.32" y="-2754.22" font-family="Arial" font-size="15.00" fill="#f9b27c">Granular, revocable patient consent</text>
<text xml:space="preserve" text-anchor="start" x="1940.74" y="-2736.22" font-family="Arial" font-size="15.00" fill="#f9b27c">governing permissible data sharing,</text>
<text xml:space="preserve" text-anchor="start" x="1923.64" y="-2718.22" font-family="Arial" font-size="15.00" fill="#f9b27c">research purpose, and institution&#45;scoped</text>
<text xml:space="preserve" text-anchor="start" x="2033.71" y="-2700.22" font-family="Arial" font-size="15.00" fill="#f9b27c">access.</text>
</g>
<!-- humanverification -->
<g id="node8" class="node">
<title>humanverification</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="923.08,-2042.02 603.04,-2042.02 603.04,-1862.02 923.08,-1862.02 923.08,-2042.02"/>
<text xml:space="preserve" text-anchor="start" x="678.58" y="-2003.82" font-family="Arial" font-size="20.00" fill="#ffe0c2">Human Verification</text>
<text xml:space="preserve" text-anchor="start" x="682.48" y="-1979.82" font-family="Arial" font-size="20.00" fill="#ffe0c2">(Review Decision)</text>
<text xml:space="preserve" text-anchor="start" x="636.25" y="-1958.82" font-family="Arial" font-size="13.00" fill="#f9b27c">Table: review_decision · FHIR: Provenance</text>
<text xml:space="preserve" text-anchor="start" x="627.58" y="-1937.22" font-family="Arial" font-size="15.00" fill="#f9b27c">Mandatory human gate (Accept, Correct,</text>
<text xml:space="preserve" text-anchor="start" x="652.19" y="-1919.22" font-family="Arial" font-size="15.00" fill="#f9b27c">Reject, Defer) by Nurse or PI that</text>
<text xml:space="preserve" text-anchor="start" x="633.82" y="-1901.22" font-family="Arial" font-size="15.00" fill="#f9b27c">promotes an AI Proposal into a verified</text>
<text xml:space="preserve" text-anchor="start" x="720.54" y="-1883.22" font-family="Arial" font-size="15.00" fill="#f9b27c">Observation.</text>
</g>
<!-- aiproposal -->
<g id="node9" class="node">
<title>aiproposal</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="1583.12,-1800.02 1263.08,-1800.02 1263.08,-1620.02 1583.12,-1620.02 1583.12,-1800.02"/>
<text xml:space="preserve" text-anchor="start" x="1317.5" y="-1758.82" font-family="Arial" font-size="20.00" fill="#eef2ff">AI Proposal (Extraction)</text>
<text xml:space="preserve" text-anchor="start" x="1283.29" y="-1737.82" font-family="Arial" font-size="13.00" fill="#c7d2fe">Table: extraction · FHIR: Provenance (proposal)</text>
<text xml:space="preserve" text-anchor="start" x="1311.37" y="-1716.22" font-family="Arial" font-size="15.00" fill="#c7d2fe">Untrusted candidate field value or</text>
<text xml:space="preserve" text-anchor="start" x="1312.2" y="-1698.22" font-family="Arial" font-size="15.00" fill="#c7d2fe">abstention with confidence score,</text>
<text xml:space="preserve" text-anchor="start" x="1315.95" y="-1680.22" font-family="Arial" font-size="15.00" fill="#c7d2fe">proposed terminology code, and</text>
<text xml:space="preserve" text-anchor="start" x="1302.61" y="-1662.22" font-family="Arial" font-size="15.00" fill="#c7d2fe">provenance. Never exported without</text>
<text xml:space="preserve" text-anchor="start" x="1360.15" y="-1644.22" font-family="Arial" font-size="15.00" fill="#c7d2fe">human verification.</text>
</g>
<!-- observation -->
<g id="node10" class="node">
<title>observation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2867.2,-2791.02 2547.16,-2791.02 2547.16,-2611.02 2867.2,-2611.02 2867.2,-2791.02"/>
<text xml:space="preserve" text-anchor="start" x="2613.25" y="-2752.82" font-family="Arial" font-size="20.00" fill="#eff6ff">Observation (Verified</text>
<text xml:space="preserve" text-anchor="start" x="2649.38" y="-2728.82" font-family="Arial" font-size="20.00" fill="#eff6ff">eCRF Value)</text>
<text xml:space="preserve" text-anchor="start" x="2565.93" y="-2707.82" font-family="Arial" font-size="13.00" fill="#bfdbfe">Table: ecrf_value, fhir_fact · FHIR: Observation /</text>
<text xml:space="preserve" text-anchor="start" x="2579.62" y="-2686.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">Human&#45;verified clinical data point (e.g.</text>
<text xml:space="preserve" text-anchor="start" x="2566.31" y="-2668.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">MGMT promoter methylation, IDH1 status,</text>
<text xml:space="preserve" text-anchor="start" x="2566.69" y="-2650.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">KPS) with code, verifier, and optional SDV</text>
<text xml:space="preserve" text-anchor="start" x="2680.5" y="-2632.22" font-family="Arial" font-size="15.00" fill="#bfdbfe">sign&#45;off.</text>
</g>
<!-- mappingversion -->
<g id="node11" class="node">
<title>mappingversion</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="320.04,-508.02 0,-508.02 0,-328.02 320.04,-328.02 320.04,-508.02"/>
<text xml:space="preserve" text-anchor="start" x="16.61" y="-466.82" font-family="Arial" font-size="20.00" fill="#ffe0c2">Mapping Version &amp; Loss Control</text>
<text xml:space="preserve" text-anchor="start" x="11.19" y="-445.82" font-family="Arial" font-size="13.00" fill="#f9b27c">D9 §5–6 · Semver T1–T7 · LOSSLESS / LOSSY&#45;</text>
<text xml:space="preserve" text-anchor="start" x="59.55" y="-424.22" font-family="Arial" font-size="15.00" fill="#f9b27c">Version&#45;pinned transformation</text>
<text xml:space="preserve" text-anchor="start" x="24.96" y="-406.22" font-family="Arial" font-size="15.00" fill="#f9b27c">specification stamping every derived row</text>
<text xml:space="preserve" text-anchor="start" x="49.12" y="-388.22" font-family="Arial" font-size="15.00" fill="#f9b27c">with mappingId, mappingVersion,</text>
<text xml:space="preserve" text-anchor="start" x="21.2" y="-370.22" font-family="Arial" font-size="15.00" fill="#f9b27c">sourceResourceId, and reconciliation loss</text>
<text xml:space="preserve" text-anchor="start" x="133.77" y="-352.22" font-family="Arial" font-size="15.00" fill="#f9b27c">metrics.</text>
</g>
<!-- terminologyset -->
<g id="node12" class="node">
<title>terminologyset</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3496.24,-1682.65C3496.24,-1691.68 3424.52,-1699.02 3336.22,-1699.02 3247.92,-1699.02 3176.2,-1691.68 3176.2,-1682.65 3176.2,-1682.65 3176.2,-1535.38 3176.2,-1535.38 3176.2,-1526.35 3247.92,-1519.02 3336.22,-1519.02 3424.52,-1519.02 3496.24,-1526.35 3496.24,-1535.38 3496.24,-1535.38 3496.24,-1682.65 3496.24,-1682.65"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3496.24,-1682.65C3496.24,-1673.62 3424.52,-1666.29 3336.22,-1666.29 3247.92,-1666.29 3176.2,-1673.62 3176.2,-1682.65"/>
<text xml:space="preserve" text-anchor="start" x="3238.41" y="-1648.82" font-family="Arial" font-size="20.00" fill="#f8fafc">Clinical Terminologies</text>
<text xml:space="preserve" text-anchor="start" x="3185.26" y="-1627.82" font-family="Arial" font-size="13.00" fill="#cbd5e1">SNOMED CT · LOINC · ICD&#45;10 · ICD&#45;O&#45;3 · NCIt ·</text>
<text xml:space="preserve" text-anchor="start" x="3204.07" y="-1606.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">Version&#45;pinned reference code systems</text>
<text xml:space="preserve" text-anchor="start" x="3204.5" y="-1588.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">served via FHIR terminology operations</text>
<text xml:space="preserve" text-anchor="start" x="3215.31" y="-1570.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">($lookup, $validate&#45;code, $translate,</text>
<text xml:space="preserve" text-anchor="start" x="3302.86" y="-1552.22" font-family="Arial" font-size="15.00" fill="#cbd5e1">$expand).</text>
</g>
<!-- cdiscodmsdtm -->
<g id="node13" class="node">
<title>cdiscodmsdtm</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M4722.32,-2984.65C4722.32,-2993.68 4650.6,-3001.02 4562.3,-3001.02 4474,-3001.02 4402.28,-2993.68 4402.28,-2984.65 4402.28,-2984.65 4402.28,-2837.38 4402.28,-2837.38 4402.28,-2828.35 4474,-2821.02 4562.3,-2821.02 4650.6,-2821.02 4722.32,-2828.35 4722.32,-2837.38 4722.32,-2837.38 4722.32,-2984.65 4722.32,-2984.65"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M4722.32,-2984.65C4722.32,-2975.62 4650.6,-2968.29 4562.3,-2968.29 4474,-2968.29 4402.28,-2975.62 4402.28,-2984.65"/>
<text xml:space="preserve" text-anchor="start" x="4425.07" y="-2950.82" font-family="Arial" font-size="20.00" fill="#f8fafc">CDISC ODM / CDASH / SDTM</text>
<text xml:space="preserve" text-anchor="start" x="4438.06" y="-2929.82" font-family="Arial" font-size="13.00" fill="#c2f0c2">CDISC ODM 1.3.2 XML · CDASH · SDTM</text>
<text xml:space="preserve" text-anchor="start" x="4420.57" y="-2908.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">Canonical study/form definition (ODM) and</text>
<text xml:space="preserve" text-anchor="start" x="4437.22" y="-2890.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">derived regulatory tabulation datasets</text>
<text xml:space="preserve" text-anchor="start" x="4421.84" y="-2872.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">(SDTM) exported from verified values only</text>
<text xml:space="preserve" text-anchor="start" x="4535.63" y="-2854.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">(T5/T7).</text>
</g>
<!-- omopcdm -->
<g id="node14" class="node">
<title>omopcdm</title>
<path fill="#428a4f" stroke="#2d5d39" stroke-width="2" d="M4722.32,-167.3C4722.32,-176.53 4650.6,-184.03 4562.3,-184.03 4474,-184.03 4402.28,-176.53 4402.28,-167.3 4402.28,-167.3 4402.28,-16.73 4402.28,-16.73 4402.28,-7.5 4474,0 4562.3,0 4650.6,0 4722.32,-7.5 4722.32,-16.73 4722.32,-16.73 4722.32,-167.3 4722.32,-167.3"/>
<path fill="none" stroke="#2d5d39" stroke-width="2" d="M4722.32,-167.3C4722.32,-158.07 4650.6,-150.57 4562.3,-150.57 4474,-150.57 4402.28,-158.07 4402.28,-167.3"/>
<text xml:space="preserve" text-anchor="start" x="4419.5" y="-140.82" font-family="Arial" font-size="20.00" fill="#f8fafc">OMOP CDM (Derived Analytics)</text>
<text xml:space="preserve" text-anchor="start" x="4415.11" y="-119.82" font-family="Arial" font-size="13.00" fill="#c2f0c2">OHDSI OMOP CDM + Oncology Extension (T3/T6)</text>
<text xml:space="preserve" text-anchor="start" x="4441.41" y="-98.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">Derived observational research view</text>
<text xml:space="preserve" text-anchor="start" x="4445.2" y="-80.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">(PERSON, VISIT_OCCURRENCE,</text>
<text xml:space="preserve" text-anchor="start" x="4460.21" y="-62.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">CONDITION_OCCURRENCE,</text>
<text xml:space="preserve" text-anchor="start" x="4427.28" y="-44.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">MEASUREMENT, DRUG_EXPOSURE);</text>
<text xml:space="preserve" text-anchor="start" x="4463.06" y="-26.22" font-family="Arial" font-size="15.00" fill="#c2f0c2">never operational input due to</text>
</g>
<!-- evidencespan -->
<g id="node15" class="node">
<title>evidencespan</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="2219.16,-1800.02 1899.12,-1800.02 1899.12,-1620.02 2219.16,-1620.02 2219.16,-1800.02"/>
<text xml:space="preserve" text-anchor="start" x="1991.87" y="-1749.82" font-family="Arial" font-size="20.00" fill="#eef2ff">Evidence Span</text>
<text xml:space="preserve" text-anchor="start" x="1933.04" y="-1728.82" font-family="Arial" font-size="13.00" fill="#c7d2fe">Table: extraction.span_start/end/evidence ·</text>
<text xml:space="preserve" text-anchor="start" x="1927.82" y="-1707.22" font-family="Arial" font-size="15.00" fill="#c7d2fe">Exact character&#45;offset quote [start, end]</text>
<text xml:space="preserve" text-anchor="start" x="1984.52" y="-1689.22" font-family="Arial" font-size="15.00" fill="#c7d2fe">verified by API against</text>
<text xml:space="preserve" text-anchor="start" x="1936.16" y="-1671.22" font-family="Arial" font-size="15.00" fill="#c7d2fe">source_document.text (HTTP 422 on</text>
<text xml:space="preserve" text-anchor="start" x="2022.47" y="-1653.22" font-family="Arial" font-size="15.00" fill="#c7d2fe">mismatch).</text>
</g>
<!-- pseudonymisedparticipant&#45;&gt;sourcedocument -->
<g id="edge1" class="edge">
<title>pseudonymisedparticipant&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M320.04,-3322.23C439.69,-3281.26 608.73,-3235.02 762.06,-3235.02 762.06,-3235.02 762.06,-3235.02 1742.12,-3235.02 2271.2,-3235.02 2388.95,-3072.3 2867.2,-2846.02 2984.61,-2790.46 3008.55,-2765.7 3116.2,-2693.02 3121.5,-2689.43 3161.49,-2659.91 3205.88,-2627.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3207.32,-2629.23 3211.78,-2622.65 3204.19,-2625.01 3207.32,-2629.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1674.62,-3235.02 1674.62,-3260.02 1807.62,-3260.02 1807.62,-3235.02 1674.62,-3235.02"/>
<text xml:space="preserve" text-anchor="start" x="1674.62" y="-3246.02" font-family="Arial" font-size="14.00" fill="#c9c9c9">has clinical records</text>
</g>
<!-- pseudonymisedparticipant&#45;&gt;fhircanonical -->
<g id="edge2" class="edge">
<title>pseudonymisedparticipant&#45;&gt;fhircanonical</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M319.82,-3409.05C645.09,-3458.07 1411,-3562.02 2058.14,-3562.02 2058.14,-3562.02 2058.14,-3562.02 3337.22,-3562.02 3519.96,-3562.02 3608.78,-3575.43 3729.24,-3438.02 3875.21,-3271.52 3927.37,-2591.31 3942.74,-2316.26"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3945.35,-2316.5 3943.15,-2308.87 3940.11,-2316.21 3945.35,-2316.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1970.14,-3562.02 1970.14,-3587.02 2148.14,-3587.02 2148.14,-3562.02 1970.14,-3562.02"/>
<text xml:space="preserve" text-anchor="start" x="1970.14" y="-3573.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">Patient + ResearchSubject</text>
</g>
<!-- sourcedocument&#45;&gt;fhircanonical -->
<g id="edge31" class="edge">
<title>sourcedocument&#45;&gt;fhircanonical</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M3496.17,-2444.91C3583.09,-2397.83 3690.75,-2339.51 3779.21,-2291.59"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3780.24,-2294.02 3785.59,-2288.13 3777.74,-2289.4 3780.24,-2294.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3572.24,-2404.9 3572.24,-2429.9 3713.24,-2429.9 3713.24,-2404.9 3572.24,-2404.9"/>
<text xml:space="preserve" text-anchor="start" x="3572.24" y="-2415.9" font-family="Arial" font-size="14.00" fill="#bbfcd3">DocumentReference</text>
</g>
<!-- fhircanonical&#45;&gt;cdiscodmsdtm -->
<g id="edge32" class="edge">
<title>fhircanonical&#45;&gt;cdiscodmsdtm</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M4040.75,-2305.31C4158.26,-2442.04 4361.84,-2678.92 4476.49,-2812.33"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="4474.38,-2813.91 4481.26,-2817.88 4478.36,-2810.48 4474.38,-2813.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4172.28,-2640.11 4172.28,-2682.11 4339.28,-2682.11 4339.28,-2640.11 4172.28,-2640.11"/>
<text xml:space="preserve" text-anchor="start" x="4172.28" y="-2668.11" font-family="Arial" font-size="14.00" fill="#bbfcd3">T5 Trial tabulation (FHIR</text>
<text xml:space="preserve" text-anchor="start" x="4172.28" y="-2651.31" font-family="Arial" font-size="14.00" fill="#bbfcd3">+ ODM def &#45;&gt; SDTM)</text>
</g>
<!-- fhircanonical&#45;&gt;omopcdm -->
<g id="edge33" class="edge">
<title>fhircanonical&#45;&gt;omopcdm</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M3980.98,-2094.04C4085.73,-1732.66 4428.12,-551.48 4531.48,-194.87"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="4533.99,-195.66 4533.56,-187.73 4528.95,-194.2 4533.99,-195.66"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4169.28,-1396.82 4169.28,-1438.82 4342.28,-1438.82 4342.28,-1396.82 4169.28,-1396.82"/>
<text xml:space="preserve" text-anchor="start" x="4169.28" y="-1424.82" font-family="Arial" font-size="14.00" fill="#bbfcd3">T3/T6 Derived ETL (lossy;</text>
<text xml:space="preserve" text-anchor="start" x="4169.28" y="-1408.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">never operational input)</text>
</g>
<!-- study&#45;&gt;fhircanonical -->
<g id="edge4" class="edge">
<title>study&#45;&gt;fhircanonical</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M319.79,-3821.3C339.83,-3828.67 360.25,-3835.48 380.04,-3841.02 545.55,-3887.33 590.19,-3901.02 762.06,-3901.02 762.06,-3901.02 762.06,-3901.02 3337.22,-3901.02 3562.97,-3901.02 3617.14,-3773.97 3729.24,-3578.02 3852.61,-3362.36 3918.9,-2607.54 3940.37,-2316.08"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3942.96,-2316.6 3940.89,-2308.93 3937.72,-2316.22 3942.96,-2316.6"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2005.64,-3901.02 2005.64,-3926.02 2112.64,-3926.02 2112.64,-3901.02 2005.64,-3901.02"/>
<text xml:space="preserve" text-anchor="start" x="2005.64" y="-3912.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">ResearchStudy</text>
</g>
<!-- study&#45;&gt;ecrffield -->
<g id="edge3" class="edge">
<title>study&#45;&gt;ecrffield</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.79,-3761.1C659.13,-3772.98 1455.32,-3747.48 1839.12,-3287.02 1935.54,-3171.34 1832.26,-2746.95 1899.12,-2612.02 1907.53,-2595.05 1918.83,-2579.13 1931.56,-2564.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1933.25,-2566.53 1936.32,-2559.2 1929.35,-2563.02 1933.25,-2566.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1021.08,-3713.84 1021.08,-3738.84 1165.08,-3738.84 1165.08,-3713.84 1021.08,-3713.84"/>
<text xml:space="preserve" text-anchor="start" x="1021.08" y="-3724.84" font-family="Arial" font-size="14.00" fill="#c9c9c9">defines form schema</text>
</g>
<!-- ecrffield&#45;&gt;observation -->
<g id="edge23" class="edge">
<title>ecrffield&#45;&gt;observation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2219.01,-2524.56C2315.73,-2559.59 2439.19,-2604.31 2537.62,-2639.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2536.58,-2642.38 2544.52,-2642.46 2538.36,-2637.44 2536.58,-2642.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2344.66,-2618.65 2344.66,-2643.65 2421.66,-2643.65 2421.66,-2618.65 2344.66,-2618.65"/>
<text xml:space="preserve" text-anchor="start" x="2344.66" y="-2629.65" font-family="Arial" font-size="14.00" fill="#c9c9c9">structures</text>
</g>
<!-- ecrffield&#45;&gt;terminologyset -->
<g id="edge24" class="edge">
<title>ecrffield&#45;&gt;terminologyset</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2169.82,-2377.18C2266.92,-2298.96 2413.56,-2184.01 2547.16,-2092.02 2759.73,-1945.65 3016.26,-1792.55 3177.6,-1698.95"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3178.86,-1701.26 3184.03,-1695.22 3176.23,-1696.71 3178.86,-1701.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2624.18,-2092.02 2624.18,-2117.02 2790.18,-2117.02 2790.18,-2092.02 2624.18,-2092.02"/>
<text xml:space="preserve" text-anchor="start" x="2624.18" y="-2103.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">binds allowed value sets</text>
</g>
<!-- ecrffield&#45;&gt;cdiscodmsdtm -->
<g id="edge25" class="edge">
<title>ecrffield&#45;&gt;cdiscodmsdtm</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2173.45,-2556.81C2190.36,-2573.83 2206.38,-2592.47 2219.16,-2612.02 2264.62,-2681.53 2217.08,-2733.82 2279.16,-2789.02 2370.17,-2869.93 2426.27,-2831.33 2547.16,-2846.02 3226.22,-2928.53 4042.91,-2922.92 4390.88,-2915.66"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="4390.82,-2918.29 4398.27,-2915.51 4390.71,-2913.04 4390.82,-2918.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3230.22,-2911.55 3230.22,-2936.55 3442.22,-2936.55 3442.22,-2911.55 3230.22,-2911.55"/>
<text xml:space="preserve" text-anchor="start" x="3230.22" y="-2922.55" font-family="Arial" font-size="14.00" fill="#bbfcd3">ODM ItemDef + CDASH variable</text>
</g>
<!-- auditevent&#45;&gt;fhircanonical -->
<g id="edge9" class="edge">
<title>auditevent&#45;&gt;fhircanonical</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M319.82,-2203.02C617.74,-2193.5 1280.8,-2171.59 1839.12,-2148.02 2322.85,-2127.59 2443.29,-2110.68 2927.2,-2095.02 3037.82,-2091.43 3065.52,-2091.9 3176.2,-2091.02 3422.09,-2089.04 3490.1,-2049.75 3729.24,-2107.02 3745.53,-2110.92 3762.15,-2115.91 3778.59,-2121.56"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3777.45,-2123.94 3785.39,-2123.96 3779.19,-2118.99 3777.45,-2123.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1991.64,-2145.34 1991.64,-2170.34 2126.64,-2170.34 2126.64,-2145.34 1991.64,-2145.34"/>
<text xml:space="preserve" text-anchor="start" x="1991.64" y="-2156.34" font-family="Arial" font-size="14.00" fill="#bbfcd3">AuditEvent (export)</text>
</g>
<!-- auditevent&#45;&gt;consent -->
<g id="edge5" class="edge">
<title>auditevent&#45;&gt;consent</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.81,-2270.14C339.99,-2277.45 360.43,-2284.59 380.04,-2291.02 925.8,-2469.79 1585.48,-2639.81 1889.6,-2715.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1888.53,-2718.09 1896.44,-2717.36 1889.8,-2713 1888.53,-2718.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="983.08,-2531.56 983.08,-2556.56 1203.08,-2556.56 1203.08,-2531.56 983.08,-2531.56"/>
<text xml:space="preserve" text-anchor="start" x="983.08" y="-2542.56" font-family="Arial" font-size="14.00" fill="#c9c9c9">records consent &amp; access checks</text>
</g>
<!-- auditevent&#45;&gt;humanverification -->
<g id="edge6" class="edge">
<title>auditevent&#45;&gt;humanverification</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M319.94,-2127.61C340.05,-2118.04 360.44,-2108.63 380.04,-2100.02 449.09,-2069.69 526.48,-2039.09 593.45,-2013.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="594.34,-2016.12 600.43,-2011.01 592.48,-2011.21 594.34,-2016.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="380.04,-2100.02 380.04,-2125.02 543.04,-2125.02 543.04,-2100.02 380.04,-2100.02"/>
<text xml:space="preserve" text-anchor="start" x="380.04" y="-2111.02" font-family="Arial" font-size="14.00" fill="#c9c9c9">records human decision</text>
</g>
<!-- auditevent&#45;&gt;aiproposal -->
<g id="edge7" class="edge">
<title>auditevent&#45;&gt;aiproposal</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M219.57,-2118.44C294.33,-2012.74 434.41,-1841.7 603.04,-1765.02 811.55,-1670.2 1081.07,-1672.76 1252.82,-1687.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1252.5,-1690.4 1260.21,-1688.46 1252.97,-1685.18 1252.5,-1690.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="695.06,-1765.02 695.06,-1807.02 831.06,-1807.02 831.06,-1765.02 695.06,-1765.02"/>
<text xml:space="preserve" text-anchor="start" x="695.06" y="-1793.02" font-family="Arial" font-size="14.00" fill="#c9c9c9">records AI proposal</text>
<text xml:space="preserve" text-anchor="start" x="695.06" y="-1776.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">&amp; model/prompt</text>
</g>
<!-- auditevent&#45;&gt;observation -->
<g id="edge8" class="edge">
<title>auditevent&#45;&gt;observation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M182.21,-2297.63C237.73,-2507.46 408.22,-3013.02 762.06,-3013.02 762.06,-3013.02 762.06,-3013.02 1742.12,-3013.02 2032.76,-3013.02 2349.78,-2883.07 2538.09,-2790.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2539.23,-2793.27 2544.8,-2787.61 2536.91,-2788.56 2539.23,-2793.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1311.1,-3013.02 1311.1,-3038.02 1535.1,-3038.02 1535.1,-3013.02 1311.1,-3013.02"/>
<text xml:space="preserve" text-anchor="start" x="1311.1" y="-3024.02" font-family="Arial" font-size="14.00" fill="#c9c9c9">records eCRF value change &amp; SDV</text>
</g>
<!-- consent&#45;&gt;fhircanonical -->
<g id="edge15" class="edge">
<title>consent&#45;&gt;fhircanonical</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2165.93,-2667.27C2184.46,-2649.7 2202.97,-2630.86 2219.16,-2612.02 2250.49,-2575.55 2248.47,-2559.02 2279.16,-2522.02 2385.49,-2393.8 2398.39,-2334.95 2547.16,-2260.02 2949.75,-2057.22 3502.88,-2116.38 3778.22,-2164.66"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3777.47,-2167.19 3785.32,-2165.92 3778.39,-2162.02 3777.47,-2167.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2989.7,-2141.33 2989.7,-2166.33 3053.7,-2166.33 3053.7,-2141.33 2989.7,-2141.33"/>
<text xml:space="preserve" text-anchor="start" x="2989.7" y="-2152.33" font-family="Arial" font-size="14.00" fill="#bbfcd3">Consent</text>
</g>
<!-- consent&#45;&gt;observation -->
<g id="edge14" class="edge">
<title>consent&#45;&gt;observation</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M2219.01,-2743.25C2315.53,-2734.88 2438.69,-2724.2 2537.02,-2715.68"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="2537.11,-2718.31 2544.35,-2715.04 2536.65,-2713.08 2537.11,-2718.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2279.16,-2737.3 2279.16,-2762.3 2487.16,-2762.3 2487.16,-2737.3 2279.16,-2737.3"/>
<text xml:space="preserve" text-anchor="start" x="2279.16" y="-2748.3" font-family="Arial" font-size="14.00" fill="#ffe0c2">filters permitted secondary use</text>
</g>
<!-- humanverification&#45;&gt;fhircanonical -->
<g id="edge18" class="edge">
<title>humanverification&#45;&gt;fhircanonical</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M892.29,-1862.18C903.06,-1853.07 913.48,-1843.62 923.08,-1834.02 1342.62,-1414.34 1146.71,-778.02 1740.12,-778.02 1740.12,-778.02 1740.12,-778.02 3337.22,-778.02 3620.77,-778.02 3852.1,-1744.52 3924.59,-2083.91"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3921.98,-2084.26 3926.11,-2091.05 3927.11,-2083.16 3921.98,-2084.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2291.16,-778.02 2291.16,-803.02 2475.16,-803.02 2475.16,-778.02 2291.16,-778.02"/>
<text xml:space="preserve" text-anchor="start" x="2291.16" y="-789.02" font-family="Arial" font-size="14.00" fill="#bbfcd3">Provenance (verified agent)</text>
</g>
<!-- humanverification&#45;&gt;aiproposal -->
<g id="edge16" class="edge">
<title>humanverification&#45;&gt;aiproposal</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M922.93,-1893.59C1022.88,-1856.83 1151.71,-1809.45 1253.46,-1772.03"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="1254.25,-1774.54 1260.38,-1769.49 1252.44,-1769.61 1254.25,-1774.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="987.08,-1866.83 987.08,-1891.83 1199.08,-1891.83 1199.08,-1866.83 987.08,-1866.83"/>
<text xml:space="preserve" text-anchor="start" x="987.08" y="-1877.83" font-family="Arial" font-size="14.00" fill="#ffe0c2">Accept / Correct / Reject / Defer</text>
</g>
<!-- humanverification&#45;&gt;observation -->
<g id="edge17" class="edge">
<title>humanverification&#45;&gt;observation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M923.04,-1945.63C1203.16,-1935.64 1762.44,-1921.8 1839.12,-1967.02 1885.42,-1994.32 1863.74,-2031.55 1899.12,-2072.02 1926.19,-2102.99 2454.9,-2496.5 2487.16,-2522.02 2520.68,-2548.53 2556.72,-2577.7 2589.69,-2604.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2587.75,-2606.46 2595.22,-2609.18 2591.07,-2602.4 2587.75,-2606.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1653.12,-1967.02 1653.12,-1992.02 1829.12,-1992.02 1829.12,-1967.02 1653.12,-1967.02"/>
<text xml:space="preserve" text-anchor="start" x="1653.12" y="-1978.02" font-family="Arial" font-size="14.00" fill="#c9c9c9">promotes verified value to</text>
</g>
<!-- aiproposal&#45;&gt;fhircanonical -->
<g id="edge22" class="edge">
<title>aiproposal&#45;&gt;fhircanonical</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1525.08,-1620.15C1560.25,-1593.28 1601.4,-1566.38 1643.12,-1549.02 1749.44,-1504.76 1784.68,-1521.82 1899.12,-1509.02 2604.83,-1430.08 2876.5,-1117.35 3496.24,-1464.02 3734.38,-1597.23 3862.36,-1912.93 3916.46,-2084.38"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3913.89,-2084.94 3918.63,-2091.31 3918.9,-2083.37 3913.89,-2084.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2606.18,-1368.11 2606.18,-1410.11 2808.18,-1410.11 2808.18,-1368.11 2606.18,-1368.11"/>
<text xml:space="preserve" text-anchor="start" x="2606.18" y="-1396.11" font-family="Arial" font-size="14.00" fill="#bbfcd3">Provenance +</text>
<text xml:space="preserve" text-anchor="start" x="2606.18" y="-1379.31" font-family="Arial" font-size="14.00" fill="#bbfcd3">DocumentReference span ext.</text>
</g>
<!-- aiproposal&#45;&gt;ecrffield -->
<g id="edge19" class="edge">
<title>aiproposal&#45;&gt;ecrffield</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1486.49,-1799.81C1529.12,-1859.9 1587.71,-1940.11 1643.12,-2008.02 1748.5,-2137.14 1878.57,-2278.33 1964.71,-2369.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1962.73,-2371.27 1969.79,-2374.92 1966.54,-2367.66 1962.73,-2371.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1713.12,-2225.79 1713.12,-2250.79 1769.12,-2250.79 1769.12,-2225.79 1713.12,-2225.79"/>
<text xml:space="preserve" text-anchor="start" x="1713.12" y="-2236.79" font-family="Arial" font-size="14.00" fill="#c9c9c9">targets</text>
</g>
<!-- aiproposal&#45;&gt;terminologyset -->
<g id="edge21" class="edge">
<title>aiproposal&#45;&gt;terminologyset</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M1582.97,-1648.6C1673.99,-1616.71 1791.24,-1581.11 1899.12,-1565.02 2352.48,-1497.36 2894.95,-1549.51 3165,-1584.32"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3164.5,-1586.9 3172.28,-1585.27 3165.18,-1581.7 3164.5,-1586.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2294.66,-1533.4 2294.66,-1558.4 2471.66,-1558.4 2471.66,-1533.4 2294.66,-1533.4"/>
<text xml:space="preserve" text-anchor="start" x="2294.66" y="-1544.4" font-family="Arial" font-size="14.00" fill="#bbfcd3">proposes candidate codes</text>
</g>
<!-- aiproposal&#45;&gt;evidencespan -->
<g id="edge20" class="edge">
<title>aiproposal&#45;&gt;evidencespan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1582.87,-1710.02C1676.12,-1710.02 1793.95,-1710.02 1888.96,-1710.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1888.72,-1712.64 1896.22,-1710.02 1888.72,-1707.39 1888.72,-1712.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1695.62,-1710.02 1695.62,-1735.02 1786.62,-1735.02 1786.62,-1710.02 1695.62,-1710.02"/>
<text xml:space="preserve" text-anchor="start" x="1695.62" y="-1721.02" font-family="Arial" font-size="14.00" fill="#c9c9c9">grounded by</text>
</g>
<!-- observation&#45;&gt;sourcedocument -->
<g id="edge27" class="edge">
<title>observation&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#6366f1" stroke-width="2" d="M2866.81,-2658.01C2958.27,-2633.21 3073.2,-2602.05 3166.33,-2576.8"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="3166.95,-2579.36 3173.5,-2574.86 3165.58,-2574.29 3166.95,-2579.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2977.7,-2641.18 2977.7,-2666.18 3065.7,-2666.18 3065.7,-2641.18 2977.7,-2641.18"/>
<text xml:space="preserve" text-anchor="start" x="2977.7" y="-2652.18" font-family="Arial" font-size="14.00" fill="#cbd0fd">traceable to</text>
</g>
<!-- observation&#45;&gt;fhircanonical -->
<g id="edge29" class="edge">
<title>observation&#45;&gt;fhircanonical</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2867.04,-2728.37C3031.44,-2749.42 3292.27,-2762.15 3496.24,-2676.02 3667.16,-2603.84 3803.5,-2430.96 3880.11,-2314.65"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3882.19,-2316.27 3884.09,-2308.56 3877.79,-2313.4 3882.19,-2316.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3248.72,-2741.53 3248.72,-2783.53 3423.72,-2783.53 3423.72,-2741.53 3248.72,-2741.53"/>
<text xml:space="preserve" text-anchor="start" x="3248.72" y="-2769.53" font-family="Arial" font-size="14.00" fill="#bbfcd3">Observation / Condition /</text>
<text xml:space="preserve" text-anchor="start" x="3248.72" y="-2752.73" font-family="Arial" font-size="14.00" fill="#bbfcd3">MedicationAdministration</text>
</g>
<!-- observation&#45;&gt;terminologyset -->
<g id="edge28" class="edge">
<title>observation&#45;&gt;terminologyset</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2810.86,-2611.17C2902.22,-2526.36 3033.76,-2391.55 3116.2,-2251.02 3219.93,-2074.18 3283.87,-1840.96 3314.16,-1709.82"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="3316.67,-1710.63 3315.78,-1702.73 3311.55,-1709.46 3316.67,-1710.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2927.2,-2487 2927.2,-2512 3116.2,-2512 3116.2,-2487 2927.2,-2487"/>
<text xml:space="preserve" text-anchor="start" x="2927.2" y="-2498" font-family="Arial" font-size="14.00" fill="#bbfcd3">coded with pinned concepts</text>
</g>
<!-- observation&#45;&gt;cdiscodmsdtm -->
<g id="edge30" class="edge">
<title>observation&#45;&gt;cdiscodmsdtm</title>
<path fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5,2" d="M2760.66,-2790.98C2835.62,-2909.71 2985.62,-3113.86 3176.2,-3201.02 3647.51,-3416.56 3881.21,-3437.67 4342.28,-3201.02 4420.84,-3160.69 4478.97,-3077.77 4515.52,-3010.89"/>
<polygon fill="#15803d" stroke="#15803d" stroke-width="2" points="4517.64,-3012.5 4518.88,-3004.65 4513.02,-3010.01 4517.64,-3012.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3556.24,-3368.98 3556.24,-3410.98 3729.24,-3410.98 3729.24,-3368.98 3556.24,-3368.98"/>
<text xml:space="preserve" text-anchor="start" x="3556.24" y="-3396.98" font-family="Arial" font-size="14.00" fill="#bbfcd3">ODM ClinicalData / SDTM</text>
<text xml:space="preserve" text-anchor="start" x="3556.24" y="-3380.18" font-family="Arial" font-size="14.00" fill="#bbfcd3">domain (T5, verified only)</text>
</g>
<!-- mappingversion&#45;&gt;fhircanonical -->
<g id="edge11" class="edge">
<title>mappingversion&#45;&gt;fhircanonical</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M319.78,-475.04C439.66,-513.03 609.09,-556.02 762.06,-556.02 762.06,-556.02 762.06,-556.02 3337.22,-556.02 3424.82,-556.02 3700.96,-898.58 3729.24,-957.02 3914.41,-1339.71 3944.71,-1856.29 3948.52,-2084.01"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="3945.9,-2083.81 3948.64,-2091.27 3951.14,-2083.73 3945.9,-2083.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1948.14,-556.02 1948.14,-581.02 2170.14,-581.02 2170.14,-556.02 1948.14,-556.02"/>
<text xml:space="preserve" text-anchor="start" x="1948.14" y="-567.02" font-family="Arial" font-size="14.00" fill="#ffe0c2">pins IG &amp; profile versions (T1/T4)</text>
</g>
<!-- mappingversion&#45;&gt;terminologyset -->
<g id="edge10" class="edge">
<title>mappingversion&#45;&gt;terminologyset</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M230.05,-507.92C269.4,-553.41 322.3,-605.86 380.04,-639.02 1370.06,-1207.52 1830.42,-803.08 2867.2,-1281.02 2999.06,-1341.8 3133.09,-1440.27 3223.74,-1513.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3221.99,-1515.44 3229.47,-1518.12 3225.3,-1511.36 3221.99,-1515.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1643.12,-1012.29 1643.12,-1037.29 1839.12,-1037.29 1839.12,-1012.29 1643.12,-1012.29"/>
<text xml:space="preserve" text-anchor="start" x="1643.12" y="-1023.29" font-family="Arial" font-size="14.00" fill="#c9c9c9">pins vocabulary edition dates</text>
</g>
<!-- mappingversion&#45;&gt;cdiscodmsdtm -->
<g id="edge12" class="edge">
<title>mappingversion&#45;&gt;cdiscodmsdtm</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M319.78,-360.99C439.66,-323 609.09,-280.02 762.06,-280.02 762.06,-280.02 762.06,-280.02 3950.26,-280.02 4479.61,-280.02 4550.53,-2326.37 4559.9,-2809.63"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="4557.27,-2809.59 4560.04,-2817.04 4562.52,-2809.49 4557.27,-2809.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2296.66,-280.02 2296.66,-322.02 2469.66,-322.02 2469.66,-280.02 2296.66,-280.02"/>
<text xml:space="preserve" text-anchor="start" x="2296.66" y="-308.02" font-family="Arial" font-size="14.00" fill="#ffe0c2">pins ODM/SDTM mapping</text>
<text xml:space="preserve" text-anchor="start" x="2296.66" y="-291.22" font-family="Arial" font-size="14.00" fill="#ffe0c2">&amp; manifest (T5/T7)</text>
</g>
<!-- mappingversion&#45;&gt;omopcdm -->
<g id="edge13" class="edge">
<title>mappingversion&#45;&gt;omopcdm</title>
<path fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,2" d="M230.4,-328.11C332.55,-206.88 535.92,-6.02 762.06,-6.02 762.06,-6.02 762.06,-6.02 3950.26,-6.02 4100.31,-6.02 4269.08,-31.76 4391.16,-55.08"/>
<polygon fill="#b45309" stroke="#b45309" stroke-width="2" points="4390.52,-57.62 4398.38,-56.46 4391.51,-52.47 4390.52,-57.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2308.16,-6.02 2308.16,-48.02 2458.16,-48.02 2458.16,-6.02 2308.16,-6.02"/>
<text xml:space="preserve" text-anchor="start" x="2308.16" y="-34.02" font-family="Arial" font-size="14.00" fill="#ffe0c2">pins OMOP ETL &amp; loss</text>
<text xml:space="preserve" text-anchor="start" x="2308.16" y="-17.22" font-family="Arial" font-size="14.00" fill="#ffe0c2">reconciliation (T3/T6)</text>
</g>
<!-- evidencespan&#45;&gt;sourcedocument -->
<g id="edge26" class="edge">
<title>evidencespan&#45;&gt;sourcedocument</title>
<path fill="none" stroke="#6366f1" stroke-width="2" d="M2144.94,-1799.77C2290.89,-1949.11 2605.06,-2248.69 2927.2,-2416.02 3001.58,-2454.65 3090.53,-2481.67 3166.37,-2499.76"/>
<polygon fill="#6366f1" stroke="#6366f1" stroke-width="2" points="3165.66,-2502.29 3173.56,-2501.45 3166.86,-2497.18 3165.66,-2502.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2636.68,-2375.67 2636.68,-2400.67 2777.68,-2400.67 2777.68,-2375.67 2636.68,-2375.67"/>
<text xml:space="preserve" text-anchor="start" x="2636.68" y="-2386.67" font-family="Arial" font-size="14.00" fill="#cbd0fd">exact offset quote in</text>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};