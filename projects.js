/* ============================================================
   PORTFOLIO CONTENT. This is the only file you need to edit.

   ADD A PROJECT:
     1. Copy one { ... } block in PROJECTS below and paste it at the top.
     2. Fill in the fields. Leave a link as "" and its button stays hidden.
     3. Commit and push. The page rebuilds cards, filters, the case board,
        and the toolkit from this file. Only status "complete" is shown.

   FIELDS
     id         short unique slug, used for #links (letters, digits, hyphens)
     title      full project name
     short      2-4 word label for the case board
     category   case-board column, one of GROUPS (below); a new value adds a column
     keywords   up to 4 focus keywords, shown as chips under the title (clickable filters)
     metrics    optional short figures on featured cards; only figures the write-up supports
     status     "complete" | "in-progress" | "planned"
     featured   true = large card at the top (keep it to 3)
     summary    one or two sentences: what it is and what it proves
     highlights up to 3 short bullet points
     tools      tools / frameworks used (feeds the toolkit section)
     evidence   folder path inside the cyber-defense repo, e.g. "writeups/ann-rendezvous"
     links      repo / demo / docs: full https:// URLs or ""

   PUBLISHING EVIDENCE LINKS
     Evidence links stay hidden until SITE.evidenceLive is true, so nothing
     points at a repo that isn't public yet. Push cyber-defense, then flip it.
   ============================================================ */

window.SITE = {
  name: "Joseph Wynn",
  headline: "Detection Engineering, Threat Hunting and Cyber Risk",
  intro: "I turn threat research and raw telemetry into tested detections, evidence-backed investigations, and risk figures a business can act on.",
  github: "https://github.com/joewynn",
  linkedin: "https://www.linkedin.com/in/joseph-mwangoka",      // e.g. "https://www.linkedin.com/in/your-handle"
  email: "joseph.mwangoka@gmail.com",                    // e.g. "you@example.com"
  cv: "Joseph-Wynn-Mwangoka-CV.pdf",           // PDF in this repo; replace the file to update it, keep the name
  evidenceRepo: "https://github.com/joewynn/cyber-defense",
  evidenceLive: false,          // set to true once cyber-defense is public
  updated: "December 2026"
};

window.PROJECTS = [
  {
    id: "botsv4-cold-room",
    title: "Cold Room, Warm Night: machine learning that flagged an OT attack before it hit the PLC",
    short: "ML on a cold-room PLC attack",
    dataset: "Splunk BOTSv4 (simulated plant network)",
    category: "Threat Hunting & Detection Engineering",
    keywords: ["Threat Hunting", "OT / ICS", "ML Detection", "Risk-Based Alerting"],
    status: "complete",
    featured: true,
    metrics: ["~40 min early warning (replay)", "0 false alerts in incident window", "28 unit tests"],
    summary: "An overnight burst of Modbus writes (FC 15 coils, FC 16 holding registers) changed 100 PLC registers on a simulated brewery and cold-storage network (Splunk BOTSv4), the kind of setpoint tampering that spoiled stock at hundreds of European supermarkets in late 2026. An MLTK density model trained on a separate normal day flagged the attacker-controlled workstation about 40 minutes before the first write, where a 3σ baseline saw nothing and the classic Modbus-write rule could only fire at impact.",
    highlights: [
      "ML learned the shape of normal traffic: caught the precursor where a mean + 3σ baseline on the same features was blind",
      "ML adds risk, a rule confirms: on replay, one page from two signals with zero false alerts, while the OT monitor logged it as informational",
      "Tested against four rival explanations with verdict rules written in advance; deployed as scheduled searches and validated by replaying the incident"
    ],
    tools: ["Splunk", "SPL", "MLTK", "Machine learning", "Zeek", "Sysmon", "MITRE ATT&CK for ICS", "Modbus", "ACH", "Detection unit tests"],
    evidence: "writeups/botsv4-incident-investigation/evidence",
    links: { repo: "https://github.com/joewynn/cyber-defense/tree/main/writeups/botsv4-incident-investigation/evidence", demo: "", docs: "https://github.com/joewynn/cyber-defense/blob/main/writeups/botsv4-incident-investigation/research-post.md" }
  },
  {
    id: "encoded-powershell-es-soar",
    title: "Encoded PowerShell on a privileged workstation: from hypothesis to automated containment",
    short: "Encoded PowerShell to SOAR",
    dataset: "Splunk ES 8.7 hands-on lab (BOTSv3 data)",
    category: "Threat Hunting & Detection Engineering",
    keywords: ["Detection Engineering", "Risk-Based Alerting", "SOAR", "Behavioral Scoring"],
    status: "complete",
    featured: true,
    metrics: ["4 playbooks in 36 s", "VirusTotal 37/69", "~6 min to block (lab)"],
    summary: "A hidden, encoded PowerShell launcher on a privileged user's laptop, worked in Splunk Enterprise Security 8.7 and SOAR from first finding to a blocked payload. I tested it against benign explanations, followed it from a decoded launcher to a network-scanning binary and an account signing in from four countries, then automated the routine steps while keeping the block behind a human decision.",
    highlights: [
      "Found the starting rule only matched one known hash; redesigned it to score behaviour on Sysmon Event ID 1, with a PowerShell 4104 script-block hunt as a drilldown and unit tests (designed)",
      "Risk-based alerting in ES raised a cumulative-risk finding on the host; the response plan reached a blocked payload hash in about 6 minutes (lab)",
      "Automated run: 4 enrichment playbooks in 36 s, VirusTotal 37/69, then my playbook paused for analyst approval"
    ],
    tools: ["Splunk Enterprise Security", "Splunk SOAR", "SPL", "Sysmon", "VirusTotal", "MITRE ATT&CK", "Detection unit tests"],
    evidence: "writeups/splunk-es-detection-to-response",
    links: { repo: "https://github.com/joewynn/cyber-defense/tree/main/writeups/splunk-es-detection-to-response", demo: "", docs: "https://github.com/joewynn/cyber-defense/blob/main/writeups/splunk-es-detection-to-response/README.md" }
  },
  {
    id: "formbook-attack-flow",
    title: "FormBook phishing campaign: ATT&CK attack flow",
    short: "FormBook attack flow",
    dataset: "FortiGuard Labs FormBook reports (2025)",
    category: "Threat Intel & Research",
    keywords: ["Threat Intel", "Attack Flow", "Choke-Point Analysis", "Campaign Analysis"],
    status: "complete",
    featured: true,
    metrics: ["47 actions", "11 tactics", "5 AND choke points"],
    summary: "A real FormBook infostealer campaign modelled as a connected MITRE ATT&CK attack flow, from the phishing email to credential theft and C2, showing order, dependencies and where one control breaks the chain.",
    highlights: [
      "47 actions across 11 tactics, with AND conditions marking choke points",
      "Confidence rating on every mapping, with the reasoning recorded",
      "Audited and corrected in a documented QA pass"
    ],
    tools: ["MITRE ATT&CK", "Attack Flow", "STIX 2.1"],
    evidence: "writeups/formbook-attack-flow",
    links: { repo: "https://github.com/joewynn/cyber-defense/blob/main/writeups/formbook-attack-flow/", demo: "", docs: "https://github.com/joewynn/cyber-defense/blob/main/writeups/formbook-attack-flow/README.md" }
  },
  {
    id: "vendor-risk-agent",
    title: "Vendor Risk Agent",
    short: "Vendor risk agent",
    category: "AI & Risk Engineering",
    keywords: ["LLM Evaluation", "Vulnerability Intel", "FAIR Quantification", "Third-Party Risk"],
    status: "complete",
    featured: false,
    summary: "An agentic third-party risk pipeline that enriches vendor signals against NVD, EPSS, CISA KEV and SEC EDGAR, with a FAIR-aligned engine that estimates expected annual loss.",
    highlights: [
      "7-node LangGraph pipeline with a verifier step",
      "LLM-as-a-judge evaluation against a 20-case golden dataset",
      "Langfuse tracing and OpenTelemetry for every run"
    ],
    tools: ["LangGraph", "FastAPI", "Neo4j", "DuckDB", "FAIR", "CISA KEV", "EPSS", "Python"],
    evidence: "",
    links: { repo: "", demo: "", docs: "" }
  },
  {
    id: "ann-rendezvous",
    title: "Ann's Rendezvous: PCAP investigation",
    short: "Ann's Rendezvous PCAP",
    dataset: "Training PCAP (Davidoff & Ham, Network Forensics)",
    category: "DFIR",
    keywords: ["DFIR", "Network Forensics", "Artifact Carving", "Timeline Reconstruction"],
    status: "complete",
    featured: false,
    summary: "A network-forensics case: attributed a suspect's laptop by MAC, host name and DHCP lease, then rebuilt three emails and a hidden map attachment from a 2,487-frame capture.",
    highlights: [
      "Facts separated from inferences, with confidence stated",
      "UTC timeline correlating headers, capture times and server dates",
      "Indicator tables for addresses, hosts, IPs and files"
    ],
    tools: ["Wireshark", "tshark", "ngrep"],
    evidence: "writeups/ann-rendezvous",
    links: { repo: "https://github.com/joewynn/cyber-defense/blob/main/writeups/ann-rendezvous/", demo: "", docs: "https://github.com/joewynn/cyber-defense/blob/main/writeups/ann-rendezvous/README.md" }
  },
  {
    id: "sentryflow",
    title: "SentryFlow: real-time fraud detection",
    short: "SentryFlow fraud engine",
    dataset: "IEEE-CIS fraud detection dataset",
    category: "AI & Risk Engineering",
    keywords: ["ML Detection", "Adversarial Abuse", "Rule Backtesting", "False-Positive Tuning"],
    status: "complete",
    featured: false,
    summary: "A fraud decision engine combining XGBoost and Isolation Forest on the IEEE-CIS dataset, with rules risk managers can edit and test against history before they go live.",
    highlights: [
      "22.1% recall at 0.36% false-positive rate, AUROC 0.835",
      "Shadow backtests and two-person approval for rule changes",
      "Fast decision path with explanations computed in the background"
    ],
    tools: ["XGBoost", "Isolation Forest", "FastAPI", "Redis", "ZenML", "Python"],
    evidence: "",
    links: { repo: "https://github.com/joewynn/sentryflow-risk-policy-engine", demo: "", docs: "https://joewynn.github.io/sentryflow-risk-policy-engine/" }
  },
  {
    id: "hackme-wlan",
    title: "HackMe, Inc.: wireless LAN investigation",
    short: "HackMe WLAN",
    dataset: "Training 802.11 capture (Davidoff & Ham, Network Forensics)",
    category: "DFIR",
    keywords: ["DFIR", "802.11 Wireless", "Layer-2 Intrusion", "Timeline Reconstruction"],
    status: "complete",
    featured: false,
    summary: "An 802.11 forensics case: traced a sysadmin's dropped connections and admin lockout to a WEP key-recovery attack, then showed a spoofed-MAC station exchanging encrypted traffic with the access point's management interface.",
    highlights: [
      "Attack signature evidenced: fake auth, ARP replay, reason-7 floods",
      "Sorted UTC timeline from an out-of-order capture",
      "Facts separated from opinions, with tests for each hypothesis"
    ],
    tools: ["tcpdump", "tshark", "Wireshark"],
    evidence: "writeups/hack-me-wlan-attack",
    links: { repo: "https://github.com/joewynn/cyber-defense/tree/main/writeups/hack-me-wlan-attack", demo: "", docs: "https://github.com/joewynn/cyber-defense/tree/main/writeups/hack-me-wlan-attack/README.md" }
  }
];

/* Case-board columns, in order. */
window.GROUPS = ["Threat Hunting & Detection Engineering", "Threat Intel & Research", "DFIR", "AI & Risk Engineering"];

/* Cross-cutting keywords offered in the filter bar after the groups. Card keywords are all clickable. */
window.FOCUS = ["OT / ICS", "Risk-Based Alerting", "SOAR", "ML Detection", "LLM Evaluation"];

/* Curated toolkit: [label, project tool names it counts]. A tool shows only when a
   completed project lists it, so new tools (Sigma, Suricata, garak) appear when that work is done. */
window.TOOLKIT = [
  { group: "SIEM & detection", tools: [["Splunk SPL", ["SPL"]], ["Splunk ES (RBA)", ["Splunk Enterprise Security"]], ["Splunk MLTK", ["MLTK"]], ["Detection unit tests"], ["Sigma"], ["CIM / tstats", ["CIM", "tstats"]]] },
  { group: "Telemetry & forensics", tools: [["Sysmon"], ["Zeek"], ["Modbus / OT", ["Modbus"]], ["Wireshark / tshark", ["Wireshark", "tshark"]], ["tcpdump"], ["Suricata"]] },
  { group: "Intel, IR & automation", tools: [["MITRE ATT&CK (+ ICS)", ["MITRE ATT&CK", "MITRE ATT&CK for ICS"]], ["STIX 2.1 / Attack Flow", ["STIX 2.1", "Attack Flow"]], ["Splunk SOAR"], ["ACH (competing hypotheses)", ["ACH"]]] },
  { group: "AI, ML & risk", tools: [["Python"], ["XGBoost / Isolation Forest", ["XGBoost", "Isolation Forest"]], ["LangGraph"], ["FAIR / EPSS / KEV", ["FAIR", "EPSS", "CISA KEV"]], ["garak / OWASP LLM", ["garak", "OWASP LLM Top 10"]]] }
];
