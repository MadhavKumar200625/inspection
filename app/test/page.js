"use client";

import { useMemo, useRef, useState } from "react";
import {
  ShieldAlert,
  Ship,
  Globe,
  Upload,
  ChevronDown,
  Search,
  FileText,
  Gauge,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

export default function Page() {
    
  const fileRef = useRef(null);

  

  const [crewSearch, setCrewSearch] =
    useState("");

  const [crewDropdown, setCrewDropdown] =
    useState(false);

  const [form, setForm] = useState({
    // 1
    deficiencies: "",

    // 2
    shipAge: "",

    // 3
    ismDetentionRate: "",

    // 4
    flagState: "",

    // 5
    classificationSociety: "",

    // 6
    mouRegion: "",

    // 7
    inspectionCountry: "",

    // 8
    totalInspections: "",

    // 9
    sameMouInspections: "",
    sameMouDeficiencies: "",

    // 10
    crewNationality: [],

    // 11
    dryDockStatus: "",

    // 12
    detentions: "",
    parisBan: false,

    // 13
    deficiencyType: "",
    ismDeficiencyRatio: "",

    // 14
    auditStatus: "",

    // 15
    paintCondition: "",
    steelCondition: "",

    // 16
    crewBehaviour: "",

    // 17
    pscReports: [],
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // =====================================================
  // DATA
  // =====================================================

  const mouRegions = [
    "Paris MOU",
    "Tokyo MOU",
    "USCG",
    "Indian Ocean MOU",
    "Other",
  ];

  const flagStates = [
    {
      label: "Green List",
      value: "green",
    },
    {
      label: "Grey List",
      value: "grey",
    },
    {
      label: "Black List",
      value: "black",
    },
  ];

  const classSocieties = [
    "ABS",
    "DNV",
    "LR",
    "NKK",
    "RINA",
    "CCS",
    "BV",
    "KR",
    "PHRS",
    "CRS",
    "DBS",
    "INSB",
    "IRS",
    "HNBS",
    "PSR",
  ];

  const countries = [
    "Italy",
    "Germany",
    "Belgium",
    "Australia",
    "France",
    "China",
    "USA",
    "Canada",
    "Singapore",
    "India",
    "Japan",
    "Korea",
    "South Africa",
    "Gulf",
    "Brazil",
    "Argentina",
    "Russia",
    "Ukraine",
    "Philippines",
    "Bangladesh",
    "Indonesia",
    "Myanmar",
    "UK",
    "Europe",
    "Other",
  ];

  // =====================================================
  // 1. DEFICIENCIES
  // =====================================================

  const deficiencyScore = useMemo(() => {
    const d = Number(form.deficiencies);

    let score = 0;

    if (d > 24) {
      score = 12;

      if (d > 25) {
        score += d - 25;
      }
    }

    return score;
  }, [form.deficiencies]);

  // =====================================================
  // 2. SHIP AGE
  // =====================================================

  const shipAgeScore = useMemo(() => {
    const age = Number(form.shipAge);

    let score = 0;

    if (age <= 5) score = 1;
    else if (age <= 10) score = 2.5;
    else if (age <= 15) score = 4;
    else score = 5;

    if (age > 16) {
      score += age - 16;
    }

    return score;
  }, [form.shipAge]);

  // =====================================================
  // 3. ISM
  // =====================================================

  const ismScore = useMemo(() => {
    const rate = Number(
      form.ismDetentionRate
    );

    if (rate < 1) return 1;
    if (rate <= 2) return 2;
    if (rate <= 5) return 5;
    if (rate <= 9) return 8;
    if (rate <= 10) return 10;

    return (
      10 + Math.floor(rate - 10)
    );
  }, [form.ismDetentionRate]);

  // =====================================================
  // 4. FLAG
  // =====================================================

  const flagScore = useMemo(() => {
    const map = {
      green: 2,
      grey: 4,
      black: 6,
    };

    return (
      map[form.flagState] || 0
    );
  }, [form.flagState]);

  // =====================================================
  // 5. CLASS
  // =====================================================

  const classScore = useMemo(() => {
    const map = {
      ABS: 1,
      DNV: 1.5,
      LR: 2,

      NKK: 2.5,
      RINA: 2.5,
      CCS: 2.5,
      BV: 2.5,
      KR: 2.5,

      PHRS: 4,
      CRS: 4,
      DBS: 4,
      INSB: 4,
      IRS: 4,

      HNBS: 5,
      PSR: 5,
    };

    return (
      map[
        form.classificationSociety
      ] || 0
    );
  }, [form.classificationSociety]);

  // =====================================================
  // 6. MOU
  // =====================================================

  const mouScore = useMemo(() => {
    const map = {
      "Paris MOU": 4,
      "Tokyo MOU": 3,
      USCG: 2,
      "Indian Ocean MOU": 2,
      Other: 1,
    };

    return (
      map[form.mouRegion] || 0
    );
  }, [form.mouRegion]);

  // =====================================================
  // 7. COUNTRY
  // =====================================================

  const countryScore = useMemo(() => {
    const c =
      form.inspectionCountry;

    if (
      [
        "Italy",
        "Germany",
        "Belgium",
        "Australia",
        "France",
      ].includes(c)
    )
      return 5;

    if (
      [
        "China",
        "USA",
        "Canada",
        "Singapore",
      ].includes(c)
    )
      return 4;

    if (
      [
        "India",
        "Japan",
        "Korea",
        "South Africa",
        "Gulf",
      ].includes(c)
    )
      return 3;

    if (
      [
        "Brazil",
        "Argentina",
        "Russia",
      ].includes(c)
    )
      return 2;

    return 1;
  }, [form.inspectionCountry]);

  // =====================================================
  // 8. INSPECTIONS
  // =====================================================

  const inspectionScore =
    useMemo(() => {
      const i = Number(
        form.totalInspections
      );

      if (i >= 1 && i <= 3)
        return 1;

      if (i >= 4 && i <= 6)
        return 3;

      if (i > 7) return 7;

      return 0;
    }, [form.totalInspections]);

  // =====================================================
  // 9. SAME MOU
  // =====================================================

  const sameMouScore =
    useMemo(() => {
      const inspections = Number(
        form.sameMouInspections
      );

      const deficiencies = Number(
        form.sameMouDeficiencies
      );

      if (inspections === 0)
        return 3;

      if (inspections === 1) {
        if (deficiencies === 0)
          return 1;

        if (
          deficiencies >= 1 &&
          deficiencies <= 3
        )
          return 2;

        if (
          deficiencies >= 3 &&
          deficiencies <= 5
        )
          return 3;

        if (deficiencies > 5)
          return 5;
      }

      if (inspections >= 2) {
        if (deficiencies === 0)
          return 0;

        if (
          deficiencies >= 1 &&
          deficiencies <= 2
        )
          return 1;

        if (deficiencies >= 3)
          return 5;
      }

      return 0;
    }, [
      form.sameMouInspections,
      form.sameMouDeficiencies,
    ]);

  // =====================================================
  // 10. CREW
  // =====================================================

  const crewScore = useMemo(() => {
    const crew =
      form.crewNationality;

    if (!crew.length) return 0;

    const scores = crew.map(
      (country) => {
        if (
          [
            "Europe",
            "USA",
            "UK",
            "Australia",
          ].includes(country)
        )
          return 1;

        if (
          [
            "India",
            "Brazil",
            "South Africa",
            "Korea",
            "Ukraine",
            "Russia",
          ].includes(country)
        )
          return 2;

        if (
          [
            "China",
            "Philippines",
            "Bangladesh",
            "Indonesia",
            "Myanmar",
          ].includes(country)
        )
          return 3;

        return 4;
      }
    );

    const total =
      scores.reduce(
        (a, b) => a + b,
        0
      ) / scores.length;

    return Number(
      total.toFixed(1)
    );
  }, [form.crewNationality]);

  // =====================================================
  // 11. DRY DOCK
  // =====================================================

  const dryDockScore =
    useMemo(() => {
      const map = {
        upcoming: 1,
        lt6m: 5,
        "6to12m": 4,
        "1to2.5y": 3,
        "2.5to4.5y": 2,
        overdue: 6,
      };

      return (
        map[
          form.dryDockStatus
        ] || 0
      );
    }, [form.dryDockStatus]);

  // =====================================================
  // 12. DETENTION
  // =====================================================

  const detentionScore =
    useMemo(() => {
      const d = Number(
        form.detentions
      );

      let score = 0;

      if (d === 1) score = 5;
      else if (d === 2)
        score = 10;
      else if (d >= 3) {
        score = 15;

        score += (d - 3) * 5;

        if (form.parisBan) {
          score += 10;
        }
      }

      return score;
    }, [
      form.detentions,
      form.parisBan,
    ]);

  // =====================================================
  // 13. DEF TYPE
  // =====================================================

  const deficiencyTypeScore =
    useMemo(() => {
      const ratio = Number(
        form.ismDeficiencyRatio
      );

      if (ratio > 0.8) return 8;
      if (ratio > 0.6) return 6;
      if (ratio > 0.4) return 4;

      const map = {
        "LSA/FFE/ISM/MARPOL": 2,
        "STCW/Load Line": 1.7,
        "Navigation Equipment/MLC":
          1.5,
        Other: 1,
      };

      return (
        map[
          form.deficiencyType
        ] || 0
      );
    }, [
      form.ismDeficiencyRatio,
      form.deficiencyType,
    ]);

  // =====================================================
  // 14. AUDIT
  // =====================================================

  const auditScore = useMemo(() => {
    const map = {
      shore: 0,
      crew: 1,
      open: 2,
    };

    return (
      map[form.auditStatus] || 0
    );
  }, [form.auditStatus]);

  // =====================================================
  // 15. CONDITION
  // =====================================================

  const conditionScore =
    useMemo(() => {
      let score = 0;

      if (
        form.paintCondition ===
        "missing"
      ) {
        score += 2;
      }

      if (
        form.steelCondition ===
        "average"
      ) {
        score += 2;
      }

      if (
        form.steelCondition ===
        "poor"
      ) {
        score += 4;
      }

      return score;
    }, [
      form.paintCondition,
      form.steelCondition,
    ]);

  // =====================================================
  // 16. CREW BEHAVIOUR
  // =====================================================

  const crewBehaviourScore =
    useMemo(() => {
      const map = {
        polite: 0,
        average: 1,
        stubborn: 2,
      };

      return (
        map[
          form.crewBehaviour
        ] || 0
      );
    }, [form.crewBehaviour]);

  // =====================================================
  // TOTAL
  // =====================================================

  const totalScore = useMemo(() => {
    return (
      deficiencyScore +
      shipAgeScore +
      ismScore +
      flagScore +
      classScore +
      mouScore +
      countryScore +
      inspectionScore +
      sameMouScore +
      crewScore +
      dryDockScore +
      detentionScore +
      deficiencyTypeScore +
      auditScore +
      conditionScore +
      crewBehaviourScore
    );
  }, [
    deficiencyScore,
    shipAgeScore,
    ismScore,
    flagScore,
    classScore,
    mouScore,
    countryScore,
    inspectionScore,
    sameMouScore,
    crewScore,
    dryDockScore,
    detentionScore,
    deficiencyTypeScore,
    auditScore,
    conditionScore,
    crewBehaviourScore,
  ]);

  // =====================================================
  // RISK LEVEL
  // =====================================================

  const risk = useMemo(() => {
    if (totalScore <= 20)
      return {
        level: "Low",
        color:
          "text-green-300",
        bg: "bg-green-500/20",
        remarks:
          "No action needed",
      };

    if (totalScore <= 40)
      return {
        level: "Standard",
        color:
          "text-yellow-300",
        bg: "bg-yellow-500/20",
        remarks:
          "Pre-port checklist review",
      };

    if (totalScore <= 50)
      return {
        level: "Elevated",
        color:
          "text-orange-300",
        bg: "bg-orange-500/20",
        remarks:
          "Internal pre-PSC audit",
      };

    if (totalScore <= 78)
      return {
        level: "High",
        color:
          "text-red-300",
        bg: "bg-red-500/20",
        remarks:
          "DPA escalation & class contact",
      };

    return {
      level: "Critical",
      color:
        "text-red-200",
      bg: "bg-red-600/30",
      remarks:
        "Consider delay & notify P&I Club",
    };
  }, [totalScore]);

  // =====================================================
  // RESULTS
  // =====================================================

  const results = [
    {
      label: "Deficiencies",
      value: deficiencyScore,
    },
    {
      label: "Ship Age",
      value: shipAgeScore,
    },
    {
      label: "ISM",
      value: ismScore,
    },
    {
      label: "Flag State",
      value: flagScore,
    },
    {
      label:
        "Classification Society",
      value: classScore,
    },
    {
      label: "MOU Region",
      value: mouScore,
    },
    {
      label:
        "Inspection Country",
      value: countryScore,
    },
    {
      label: "Inspections",
      value: inspectionScore,
    },
    {
      label: "Same MOU",
      value: sameMouScore,
    },
    {
      label: "Crew Nationality",
      value: crewScore,
    },
    {
      label: "Dry Dock",
      value: dryDockScore,
    },
    {
      label: "Detentions",
      value: detentionScore,
    },
    {
      label:
        "Deficiency Type",
      value:
        deficiencyTypeScore,
    },
    {
      label: "Audit Status",
      value: auditScore,
    },
    {
      label:
        "General Condition",
      value: conditionScore,
    },
    {
      label:
        "Crew Behaviour",
      value:
        crewBehaviourScore,
    },
  ];

  const [
  inspectionDropdown,
  setInspectionDropdown,
] = useState(false);

const [
  inspectionSearch,
  setInspectionSearch,
] = useState("");

  return (
  <div className="min-h-screen bg-[#07111f] text-white">
    {/* BG */}
    <div className="fixed inset-0 overflow-hidden">
      <div className="absolute left-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="absolute bottom-[-120px] right-[-120px] h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-3xl" />
    </div>

    <div className="relative z-10 mx-auto max-w-7xl px-4 py-10">
      {/* HEADER */}
      <div className="mb-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
          <ShieldAlert className="h-4 w-4" />
          PSC Risk Calculator
        </div>

        <h1 className="text-4xl font-black md:text-6xl">
          PSC Risk Assessment
        </h1>

        <p className="mt-4 max-w-3xl text-gray-400">
          Comprehensive PSC targeting and detention risk
          assessment engine.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        {/* LEFT */}
        <div className="space-y-8">
          {/* ================================================= */}
          {/* 1 + 2 + 3 + 4 */}
          {/* ================================================= */}

          <Section title="Vessel Core Profile">
            <Grid>
              <Input
                label="Deficiencies (Last 3 Years)"
                type="number"
                value={form.deficiencies}
                onChange={(v) =>
                  handleChange(
                    "deficiencies",
                    v
                  )
                }
              />

              <Input
                label="Ship Age"
                type="number"
                value={form.shipAge}
                onChange={(v) =>
                  handleChange(
                    "shipAge",
                    v
                  )
                }
              />

              <Input
                label="ISM Company Performance %"
                type="number"
                value={
                  form.ismDetentionRate
                }
                onChange={(v) =>
                  handleChange(
                    "ismDetentionRate",
                    v
                  )
                }
              />

              <div className="space-y-2">
                <label className="text-sm text-gray-400">
                  Flag State
                </label>

                <select
                  value={form.flagState}
                  onChange={(e) =>
                    handleChange(
                      "flagState",
                      e.target.value
                    )
                  }
                  className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4"
                >
                  <option value="">
                    Select
                  </option>

                  {flagStates.map(
                    (flag) => (
                      <option
                        key={flag.value}
                        value={
                          flag.value
                        }
                      >
                        {flag.label}
                      </option>
                    )
                  )}
                </select>
              </div>
            </Grid>
          </Section>

          {/* ================================================= */}
          {/* 5 + 6 + 7 */}
          {/* ================================================= */}

          <Section
  title="Inspection Regime"
  className="relative z-[300]"
>
            <Grid>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">
                  Classification Society / RO
                </label>

                <select
                  value={
                    form.classificationSociety
                  }
                  onChange={(e) =>
                    handleChange(
                      "classificationSociety",
                      e.target.value
                    )
                  }
                  className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4"
                >
                  <option value="">
                    Select
                  </option>

                  {classSocieties.map(
                    (item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400">
                  MOU Region
                </label>

                <select
                  value={
                    form.mouRegion
                  }
                  onChange={(e) =>
                    handleChange(
                      "mouRegion",
                      e.target.value
                    )
                  }
                  className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4"
                >
                  <option value="">
                    Select
                  </option>

                  {mouRegions.map(
                    (item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="space-y-2 md:col-span-2">
  <label className="text-sm text-gray-400">
    Country of Inspection
  </label>

  <div className="relative z-[220]">
    {/* BUTTON */}
    <button
      type="button"
      onClick={() =>
        setInspectionDropdown(
          !inspectionDropdown
        )
      }
      className="flex h-14 w-full items-center justify-between rounded-2xl border border-white/10 bg-[#0b1727] px-4"
    >
      <span
        className={
          form.inspectionCountry
            ? "text-white"
            : "text-gray-500"
        }
      >
        {form.inspectionCountry ||
          "Select country"}
      </span>

      <ChevronDown className="h-5 w-5 text-gray-400" />
    </button>

    {/* DROPDOWN */}
    {inspectionDropdown && (
      <div className="absolute left-0 top-full z-[9999] mt-3 w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0d1625] shadow-2xl">
        {/* SEARCH */}
        <div className="border-b border-white/10 p-3">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4">
            <Search className="h-4 w-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search country..."
              value={inspectionSearch}
              onChange={(e) =>
                setInspectionSearch(
                  e.target.value
                )
              }
              className="h-12 w-full bg-transparent outline-none"
            />
          </div>
        </div>

        {/* OPTIONS */}
        <div className="max-h-[320px] overflow-y-auto p-2">
          {countries
            .filter((country) =>
              country
                .toLowerCase()
                .includes(
                  inspectionSearch.toLowerCase()
                )
            )
            .map((country) => (
              <button
                key={country}
                type="button"
                onClick={() => {
                  handleChange(
                    "inspectionCountry",
                    country
                  );

                  setInspectionDropdown(
                    false
                  );

                  setInspectionSearch(
                    ""
                  );
                }}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm transition-all duration-200 ${
                  form.inspectionCountry ===
                  country
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "hover:bg-white/5"
                }`}
              >
                <span>{country}</span>

                {form.inspectionCountry ===
                  country && (
                  <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                )}
              </button>
            ))}
        </div>
      </div>
    )}
  </div>
</div>
            </Grid>
          </Section>

          {/* ================================================= */}
          {/* 8 + 9 */}
          {/* ================================================= */}

          <Section title="Inspection History">
            <Grid>
              <Input
                label="Total Inspections (3 Years)"
                type="number"
                value={
                  form.totalInspections
                }
                onChange={(v) =>
                  handleChange(
                    "totalInspections",
                    v
                  )
                }
              />

              <Input
                label="Same MOU Inspections(12 months <)"
                type="number"
                value={
                  form.sameMouInspections
                }
                onChange={(v) =>
                  handleChange(
                    "sameMouInspections",
                    v
                  )
                }
              />

              <Input
                label="Same MOU Deficiencies"
                type="number"
                value={
                  form.sameMouDeficiencies
                }
                onChange={(v) =>
                  handleChange(
                    "sameMouDeficiencies",
                    v
                  )
                }
              />

              <Input
                label="Detentions"
                type="number"
                value={
                  form.detentions
                }
                onChange={(v) =>
                  handleChange(
                    "detentions",
                    v
                  )
                }
              />
            </Grid>

            <div className="mt-6 flex items-center gap-3">
              <input
                type="checkbox"
                checked={
                  form.parisBan
                }
                onChange={(e) =>
                  handleChange(
                    "parisBan",
                    e.target.checked
                  )
                }
              />

              <span className="text-sm text-gray-300">
                3+ Ban in Paris MOU
              </span>
            </div>
          </Section>

          {/* ================================================= */}
          {/* 10 */}
          {/* ================================================= */}

          <Section
  title="Crew Nationality"
  className="relative z-[200]"
>
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setCrewDropdown(
                    !crewDropdown
                  )
                }
                className="flex min-h-[56px] w-full flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#0b1727] px-4 py-3"
              >
                {form.crewNationality
                  .length > 0 ? (
                  form.crewNationality.map(
                    (country) => (
                      <span
                        key={
                          country
                        }
                        className="rounded-xl bg-cyan-500/20 px-3 py-1 text-xs"
                      >
                        {country}
                      </span>
                    )
                  )
                ) : (
                  <span className="text-gray-500">
                    Select
                    nationality
                  </span>
                )}

                <ChevronDown className="ml-auto h-5 w-5 text-gray-400" />
              </button>

              {crewDropdown && (
                <div className="absolute z-50 mt-3 w-full rounded-3xl border border-white/10 bg-[#0d1625]">
                  <div className="border-b border-white/10 p-3">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4">
                      <Search className="h-4 w-4 text-gray-400" />

                      <input
                        type="text"
                        placeholder="Search..."
                        value={
                          crewSearch
                        }
                        onChange={(
                          e
                        ) =>
                          setCrewSearch(
                            e.target
                              .value
                          )
                        }
                        className="h-12 w-full bg-transparent outline-none"
                      />
                    </div>
                  </div>

                  <div className="max-h-[300px] overflow-y-auto p-2">
                    {countries
                      .filter(
                        (
                          country
                        ) =>
                          country
                            .toLowerCase()
                            .includes(
                              crewSearch.toLowerCase()
                            )
                      )
                      .map(
                        (
                          country
                        ) => {
                          const selected =
                            form.crewNationality.includes(
                              country
                            );

                          return (
                            <button
                              key={
                                country
                              }
                              type="button"
                              onClick={() => {
                                if (
                                  selected
                                ) {
                                  handleChange(
                                    "crewNationality",
                                    form.crewNationality.filter(
                                      (
                                        c
                                      ) =>
                                        c !==
                                        country
                                    )
                                  );
                                } else {
                                  handleChange(
                                    "crewNationality",
                                    [
                                      ...form.crewNationality,
                                      country,
                                    ]
                                  );
                                }
                              }}
                              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm ${
                                selected
                                  ? "bg-cyan-500/20"
                                  : "hover:bg-white/5"
                              }`}
                            >
                              {country}

                              {selected && (
                                <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                              )}
                            </button>
                          );
                        }
                      )}
                  </div>
                </div>
              )}
            </div>
          </Section>

          {/* ================================================= */}
          {/* 11 */}
          {/* ================================================= */}

          <Section title="Dry Dock Status">
            <select
              value={
                form.dryDockStatus
              }
              onChange={(e) =>
                handleChange(
                  "dryDockStatus",
                  e.target.value
                )
              }
              className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4"
            >
              <option value="">
                Select
              </option>

              <option value="upcoming">
                Upcoming
              </option>

              <option value="lt6m">
                DD &lt; 6M
              </option>

              <option value="6to12m">
                6M - 12M
              </option>

              <option value="1to2.5y">
                1Y - 2.5Y
              </option>

              <option value="2.5to4.5y">
                2.5Y - 4.5Y
              </option>

              <option value="overdue">
                Overdue
              </option>
            </select>
          </Section>

          {/* ================================================= */}
          {/* 13 */}
          {/* ================================================= */}

          <Section title="Deficiency Type">
            <Grid>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">
                  Type
                </label>

                <select
                  value={
                    form.deficiencyType
                  }
                  onChange={(e) =>
                    handleChange(
                      "deficiencyType",
                      e.target.value
                    )
                  }
                  className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4"
                >
                  <option value="">
                    Select
                  </option>

                  <option value="LSA/FFE/ISM/MARPOL">
                    LSA / FFE /
                    ISM / MARPOL
                  </option>

                  <option value="STCW/Load Line">
                    STCW / Load
                    Line
                  </option>

                  <option value="Navigation Equipment/MLC">
                    Navigation /
                    MLC
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <Input
                label="ISM Deficiency Ratio"
                type="number"
                value={
                  form.ismDeficiencyRatio
                }
                onChange={(v) =>
                  handleChange(
                    "ismDeficiencyRatio",
                    v
                  )
                }
              />
            </Grid>
          </Section>

          {/* ================================================= */}
          {/* 14 + 15 + 16 */}
          {/* ================================================= */}

          <Section title="Condition & Behaviour">
            <Grid>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">
                  Audit Findings
                </label>

                <select
                  value={
                    form.auditStatus
                  }
                  onChange={(e) =>
                    handleChange(
                      "auditStatus",
                      e.target.value
                    )
                  }
                  className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4"
                >
                  <option value="">
                    Select
                  </option>

                  <option value="shore">
                    Closed by Shore
                  </option>

                  <option value="crew">
                    Closed by Crew
                  </option>

                  <option value="open">
                    Open Findings
                  </option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400">
                  Paint / Markings
                </label>

                <select
                  value={
                    form.paintCondition
                  }
                  onChange={(e) =>
                    handleChange(
                      "paintCondition",
                      e.target.value
                    )
                  }
                  className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4"
                >
                  <option value="">
                    Select
                  </option>

                  <option value="new">
                    All New
                  </option>

                  <option value="missing">
                    Missing
                    Markings
                  </option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400">
                  Steel Condition
                </label>

                <select
                  value={
                    form.steelCondition
                  }
                  onChange={(e) =>
                    handleChange(
                      "steelCondition",
                      e.target.value
                    )
                  }
                  className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4"
                >
                  <option value="">
                    Select
                  </option>

                  <option value="good">
                    Good
                  </option>

                  <option value="average">
                    Average
                  </option>

                  <option value="poor">
                    Poor
                  </option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400">
                  Crew Behaviour
                </label>

                <select
                  value={
                    form.crewBehaviour
                  }
                  onChange={(e) =>
                    handleChange(
                      "crewBehaviour",
                      e.target.value
                    )
                  }
                  className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4"
                >
                  <option value="">
                    Select
                  </option>

                  <option value="polite">
                    Polite
                  </option>

                  <option value="average">
                    Average
                  </option>

                  <option value="stubborn">
                    Stubborn
                  </option>
                </select>
              </div>
            </Grid>
          </Section>

          {/* ================================================= */}
          {/* 17 */}
          {/* ================================================= */}

          <Section title="PSC Reports Upload">
            <div
              onClick={() =>
                fileRef.current.click()
              }
              className="cursor-pointer rounded-3xl border border-dashed border-cyan-500/30 bg-cyan-500/5 p-10 text-center"
            >
              <Upload className="mx-auto h-10 w-10 text-cyan-300" />

              <h3 className="mt-4 text-xl font-bold">
                Upload PSC Reports
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Last 3 years
              </p>

              <input
                hidden
                multiple
                type="file"
                ref={fileRef}
                onChange={(e) =>
                  handleChange(
                    "pscReports",
                    Array.from(
                      e.target.files
                    )
                  )
                }
              />
            </div>

            {form.pscReports
              .length > 0 && (
              <div className="mt-5 space-y-3">
                {form.pscReports.map(
                  (
                    file,
                    index
                  ) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <FileText className="h-5 w-5 text-cyan-300" />

                      <span className="text-sm">
                        {file.name}
                      </span>
                    </div>
                  )
                )}
              </div>
            )}
          </Section>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <Gauge className="h-6 w-6 text-cyan-300" />

              <h2 className="text-2xl font-bold">
                Live Risk
              </h2>
            </div>

            <div className="mt-8 text-center">
              <div className="text-7xl font-black text-cyan-300">
                {totalScore.toFixed(
                  1
                )}
              </div>

              <div
                className={`mx-auto mt-5 inline-flex rounded-full px-5 py-2 text-sm font-semibold ${risk.bg} ${risk.color}`}
              >
                {risk.level}
              </div>

              <p className="mt-5 text-sm text-gray-400">
                {risk.remarks}
              </p>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
            <div className="mb-6 flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-cyan-300" />

              <h3 className="text-xl font-bold">
                Score Breakdown
              </h3>
            </div>

            <div className="space-y-3">
              {results.map(
                (item) => (
                  <div
                    key={
                      item.label
                    }
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
                  >
                    <span className="text-sm text-gray-300">
                      {item.label}
                    </span>

                    <span className="font-bold text-cyan-300">
                      {item.value}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          <button className="flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-lg font-bold shadow-2xl shadow-cyan-500/20 transition-all duration-300 hover:scale-[1.01]">
            <AlertTriangle className="h-5 w-5" />
            Calculate Final PSC Risk
          </button>
        </div>
      </div>
    </div>
  </div>
);
}

// =====================================================
// COMPONENTS
// =====================================================

function Section({
  title,
  children,
  className = "",
}) {
  return (
    <div
      className={`relative overflow-visible rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl ${className}`}
    >
      <h2 className="mb-6 text-2xl font-bold">
        {title}
      </h2>

      {children}
    </div>
  );
}

function Grid({ children }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {children}
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-400">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) =>
          onChange(
            e.target.value
          )
        }
        className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white outline-none transition-all duration-300 focus:border-cyan-400"
      />
    </div>
  );
}