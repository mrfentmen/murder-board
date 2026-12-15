// Synthetic Records fixtures. No network source or real person is used.
window.RECORDS_FIXTURES = {
  "delgado-2019": {
    fixtureOnly: true,
    subject: { name: "Raymond Delgado", aliases: ["Ray"], source_id: "case-identity" },
    sources: [
      {
        id: "case-identity",
        kind: "document",
        doc_id: "doc02",
        quote: "Decedent: Raymond \"Ray\" Delgado, male, 58 years, owner of Delgado\nAuto Body, found in his shop office on the morning of October 14,\n2019."
      },
      {
        id: "namesake-index",
        kind: "fixture",
        title: "Synthetic namesake index fixture F-001",
        text: "Synthetic fictional index fixture F-001: Raymond Delgado. No date of birth, location, or link to the case subject is supplied.",
        quote: "Raymond Delgado."
      }
    ],
    items: [
      {
        id: "case-subject",
        name: "Raymond Delgado",
        title: "Case subject",
        detail: "The case file identifies the victim and gives his age and business role.",
        label: "SOURCED",
        source_id: "case-identity",
        identity_status: "SUBJECT"
      },
      {
        id: "namesake",
        name: "Raymond Delgado",
        title: "Separate namesake fixture",
        detail: "Synthetic index entry. Name overlap only; no date of birth, location, or link to the case subject is supplied.",
        label: "SOURCED",
        source_id: "namesake-index",
        identity_status: "UNVERIFIED"
      }
    ],
    requests: [
      { source_class: "Official death index", label: "UNVERIFIED" },
      { source_class: "Obituary or funeral notice", label: "UNVERIFIED" },
      { source_class: "Newspaper archive", label: "UNVERIFIED" },
      { source_class: "Public court portal", label: "UNVERIFIED" },
      { source_class: "Census schedule", label: "UNVERIFIED" }
    ]
  },
  "screens-2025": {
    fixtureOnly: true,
    subject: { name: "Treyvon Ellis", aliases: ["Lil Trey"], source_id: "case-identity" },
    sources: [
      {
        id: "case-identity",
        kind: "document",
        doc_id: "doc01",
        quote: "The victim, Treyvon Ellis, who performed as Lil Trey, was found\non the sidewalk outside 1140 Nostrand Avenue shortly after\nresidents reported gunfire."
      },
      {
        id: "namesake-index",
        kind: "fixture",
        title: "Synthetic namesake index fixture F-002",
        text: "Synthetic fictional index fixture F-002: Treyvon Ellis. No date of birth, location, or link to the case subject is supplied.",
        quote: "Treyvon Ellis."
      }
    ],
    items: [
      {
        id: "case-subject",
        name: "Treyvon Ellis",
        title: "Case subject",
        detail: "The case file identifies the victim and records the stage name Lil Trey.",
        label: "SOURCED",
        source_id: "case-identity",
        identity_status: "SUBJECT"
      },
      {
        id: "namesake",
        name: "Treyvon Ellis",
        title: "Separate namesake fixture",
        detail: "Synthetic index entry. Name overlap only; no date of birth, location, or link to the case subject is supplied.",
        label: "SOURCED",
        source_id: "namesake-index",
        identity_status: "UNVERIFIED"
      }
    ],
    requests: [
      { source_class: "Official death index", label: "UNVERIFIED" },
      { source_class: "Obituary or funeral notice", label: "UNVERIFIED" },
      { source_class: "Newspaper archive", label: "UNVERIFIED" },
      { source_class: "Public court portal", label: "UNVERIFIED" },
      { source_class: "Census schedule", label: "UNVERIFIED" }
    ]
  }
};
