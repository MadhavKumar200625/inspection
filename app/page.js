"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Anchor,
  ChevronDown,
  Globe,
  Search,
  ShieldAlert,
  Ship,
} from "lucide-react";

export default function Page() {

  const calculateMouRegionScore = (mouRegion) => {
  const mouScores = {
    "Paris MOU": {
      score: 4,
      label: "Highest PSC targeting exposure",
      risk: "high",
    },

    "Tokyo MOU": {
      score: 3,
      label: "High PSC targeting exposure",
      risk: "medium-high",
    },

    USCG: {
      score: 2,
      label: "Moderate PSC targeting exposure",
      risk: "medium",
    },

    "Indian Ocean MOU": {
      score: 2,
      label: "Moderate PSC targeting exposure",
      risk: "medium",
    },

    Other: {
      score: 1,
      label: "Lower PSC targeting exposure",
      risk: "low",
    },
  };



  const selected =
    mouScores[mouRegion] || mouScores["Other"];

  return {
    category: "MOU Region",

    value: mouRegion || "Not Selected",

    score: selected.score,

    maxScore: 4,

    risk: selected.risk,

    remarks: selected.label,
  };
};


const calculateFlagStateScore = (flagState) => {
  const flagScores = {
    white: {
      score: 2,
      label: "White listed flag state with lower detention exposure",
      risk: "low",
    },

    grey: {
      score: 4,
      label: "Grey listed flag state with moderate PSC concern",
      risk: "medium",
    },

    black: {
      score: 6,
      label: "Black listed flag state with high detention exposure",
      risk: "high",
    },
  };

  const selected =
    flagScores[flagState] || {
      score: 0,
      label: "No flag state selected",
      risk: "unknown",
    };

  return {
    category: "Flag State",

    value: flagState || "Not Selected",

    score: selected.score,

    maxScore: 6,

    risk: selected.risk,

    remarks: selected.label,
  };
};

const calculateShipAgeScore = (shipAge) => {
  const age = Number(shipAge);

  // INVALID / EMPTY
  if (!age && age !== 0) {
    return {
      category: "Ship Age",
      value: "Not Selected",
      score: 0,
      maxScore: 5,
      risk: "unknown",
      remarks: "Ship age not provided",
    };
  }

  let score = 0;
  let risk = "low";
  let remarks = "";

  // 0–5 YEARS
  if (age >= 0 && age <= 5) {
    score = 1;
    risk = "low";
    remarks =
      "Modern vessel with lower PSC targeting probability";
  }

  // 5–10 YEARS
  else if (age > 5 && age <= 10) {
    score = 2.5;
    risk = "medium-low";
    remarks =
      "Moderate vessel age with normal PSC exposure";
  }

  // 10–15 YEARS
  else if (age > 10 && age <= 15) {
    score = 4;
    risk = "medium";
    remarks =
      "Older vessel with increased PSC scrutiny";
  }

  // >15 YEARS
  else if (age > 15) {
    score = 5;
    risk = "high";
    remarks =
      "Aged vessel with elevated PSC targeting probability";

    // EXTRA POINTS AFTER 16
    if (age > 16) {
      const extraPoints = age - 16;

      score += extraPoints;

      remarks += ` (+${extraPoints} extended age penalty)`;
    }
  }

  return {
    category: "Ship Age",

    value: `${age} Years`,

    score,

    maxScore: 5,

    risk,

    remarks,
  };
};

const calculateInspectionCountryScore = (
  inspectionCountry
) => {
  const highRiskCountries = [
    "Italy",
    "Germany",
    "Belgium",
    "Australia",
    "France",
  ];

  const mediumHighCountries = [
    "China",
    "USA",
    "Canada",
    "Singapore",
  ];

  const mediumCountries = [
    "India",
    "Japan",
    "Korea",
    "South Africa",
    "United Arab Emirates",
    "Saudi Arabia",
    "Qatar",
    "Oman",
    "Kuwait",
    "Bahrain",
  ];

  const mediumLowCountries = [
    "Brazil",
    "Argentina",
    "Russia",
  ];

  let score = 1;
  let risk = "low";
  let remarks =
    "Lower PSC targeting intensity inspection regime";

  // HIGH
  if (
    highRiskCountries.includes(inspectionCountry)
  ) {
    score = 5;

    risk = "high";

    remarks =
      "Very strict PSC inspection regime with aggressive detention history";
  }

  // MEDIUM HIGH
  else if (
    mediumHighCountries.includes(
      inspectionCountry
    )
  ) {
    score = 4;

    risk = "medium-high";

    remarks =
      "High PSC targeting and enforcement intensity";
  }

  // MEDIUM
  else if (
    mediumCountries.includes(inspectionCountry)
  ) {
    score = 3;

    risk = "medium";

    remarks =
      "Moderate PSC targeting exposure and inspection activity";
  }

  // MEDIUM LOW
  else if (
    mediumLowCountries.includes(
      inspectionCountry
    )
  ) {
    score = 2;

    risk = "medium-low";

    remarks =
      "Moderate-low PSC detention and inspection intensity";
  }

  return {
    category: "Country of Inspection",

    value:
      inspectionCountry || "Not Selected",

    score,

    maxScore: 5,

    risk,

    remarks,
  };
};

const calculateDryDockScore = (dryDockStatus) => {
  const dryDockScores = {
    upcoming: {
      score: 1,
      risk: "low",
      remarks:
        "Upcoming dry dock scheduled within acceptable maintenance cycle",
    },

    lt6m: {
      score: 5,
      risk: "high",
      remarks:
        "Recent dry dock completion — vessels frequently targeted for verification inspections",
    },

    "6to12m": {
      score: 4,
      risk: "medium-high",
      remarks:
        "Dry dock completed within last 6–12 months",
    },

    "1to2.5y": {
      score: 3,
      risk: "medium",
      remarks:
        "Mid-cycle dry dock status with standard PSC exposure",
    },

    "2.5to4.5y": {
      score: 2,
      risk: "medium-low",
      remarks:
        "Later maintenance cycle but still within acceptable operational range",
    },

    overdue: {
      score: 6,
      risk: "critical",
      remarks:
        "Overdue dry dock / extended special survey creates major PSC targeting concern",
    },
  };

  const selected =
    dryDockScores[dryDockStatus] || {
      score: 0,
      risk: "unknown",
      remarks: "Dry dock status not selected",
    };

  return {
    category: "Dry Dock Status",

    value: dryDockStatus || "Not Selected",

    score: selected.score,

    maxScore: 6,

    risk: selected.risk,

    remarks: selected.remarks,
  };
};

const calculateISMPerformanceScore = (
  detentionRate
) => {
  const rate = Number(detentionRate);

  // INVALID
  if (
    detentionRate === "" ||
    detentionRate === null ||
    isNaN(rate)
  ) {
    return {
      category: "ISM Company Performance",

      value: "Not Provided",

      score: 0,

      maxScore: 10,

      risk: "unknown",

      remarks:
        "ISM company detention rate not provided",
    };
  }

  let score = 0;
  let risk = "low";
  let remarks = "";

  // <1%
  if (rate < 1) {
    score = 1;

    risk = "low";

    remarks =
      "Excellent ISM company performance with very low detention exposure";
  }

  // 1–2%
  else if (rate >= 1 && rate <= 2) {
    score = 2;

    risk = "medium-low";

    remarks =
      "Good ISM company detention performance";
  }

  // 2.1–5%
  else if (rate > 2 && rate <= 5) {
    score = 5;

    risk = "medium";

    remarks =
      "Average ISM company performance with moderate PSC concern";
  }

  // 5.1–9%
  else if (rate > 5 && rate <= 9) {
    score = 8;

    risk = "high";

    remarks =
      "Poor ISM performance with elevated PSC targeting exposure";
  }

  // 9.1–10%
  else if (rate > 9 && rate <= 10) {
    score = 10;

    risk = "very-high";

    remarks =
      "Very poor ISM performance approaching critical detention profile";
  }

  // >10%
  else if (rate > 10) {
    const extraPoints = Math.floor(rate - 10);

    score = 10 + extraPoints;

    risk = "critical";

    remarks =
      `Critical ISM company detention rate (${rate}%) ` +
      `with +${extraPoints} escalation penalty`;
  }

  return {
    category: "ISM Company Performance",

    value: `${rate}% Detention Rate`,

    score,

    maxScore: 10,

    risk,

    remarks,
  };
};


  const [form, setForm] = useState({
  mouRegion: "",
  flagState: "",
  shipAge: "",
  inspectionRegime: "",

  dryDockStatus: "",
  ismPerformance: "",

  crewNationality: [], // IMPORTANT
});
  const crewDropdownRef = useRef(null);

const [openCrewDropdown, setOpenCrewDropdown] =
  useState(false);

const [crewSearch, setCrewSearch] = useState("");


// OUTSIDE CLICK CLOSE
useEffect(() => {
  const handleOutside = (event) => {
    if (
      crewDropdownRef.current &&
      !crewDropdownRef.current.contains(event.target)
    ) {
      setOpenCrewDropdown(false);
    }
  };

  document.addEventListener(
    "mousedown",
    handleOutside
  );

  return () => {
    document.removeEventListener(
      "mousedown",
      handleOutside
    );
  };
}, []);

  const [openCountryDropdown, setOpenCountryDropdown] =
    useState(false);

  const [countrySearch, setCountrySearch] = useState("");

  const dropdownRef = useRef(null);

  // CLOSE DROPDOWN OUTSIDE CLICK
  useEffect(() => {
    const handleOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpenCountryDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutside
      );
    };
  }, []);

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // MOU REGIONS
  const mouRegions = [
    "Paris MOU",
    "Tokyo MOU",
    "USCG",
    "Indian Ocean MOU",
    "Black Sea MOU",
    "Mediterranean MOU",
    "Riyadh MOU",
    "Abuja MOU",
    "Caribbean MOU",
    "Viña del Mar MOU",
    "Other",
  ];

  // COUNTRIES
const inspectionRegimes = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Cape Verde",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Congo",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czech Republic",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "East Timor",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Eswatini",
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Honduras",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Ivory Coast",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Korea",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "North Korea",
  "North Macedonia",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "USA",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Vatican City",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe",
];

  // FILTERED COUNTRIES
  const filteredCountries = useMemo(() => {
    return inspectionRegimes.filter((country) =>
      country
        .toLowerCase()
        .includes(countrySearch.toLowerCase())
    );
  }, [countrySearch]);

  return (
    <div className="min-h-screen bg-[#07111f] text-white">
      {/* BACKGROUND */}
      <div className="fixed inset-0">
        <div className="absolute left-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="absolute bottom-[-140px] right-[-100px] h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl overflow-visible px-4 py-10 md:px-8">
        {/* HEADER */}
        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
            <ShieldAlert className="h-4 w-4" />
            PSC Risk Calculator
          </div>

          <h1 className="text-3xl font-black leading-tight md:text-5xl">
            Flag & Vessel Particulars
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            Initial vessel profiling information used for
            inspection targeting and PSC detention risk
            assessment.
          </p>
        </div>

        {/* MAIN CARD */}
        <div className="relative z-10 mt-8 rounded-[34px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl">
          {/* TOP */}
          <div className="border-b border-white/10 bg-white/[0.03] px-6 py-6 md:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15">
                <Ship className="h-7 w-7 text-cyan-300" />
              </div>

              <div>
                <h2 className="text-xl font-bold md:text-2xl">
                  Vessel Identification
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Core vessel particulars and inspection
                  targeting inputs
                </p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="relative grid gap-6 p-6 md:grid-cols-2 md:gap-8 md:p-8">
            {/* MOU REGION */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                <Globe className="h-4 w-4 text-cyan-300" />
                MOU Region
              </label>

              <select
                value={form.mouRegion}
                onChange={(e) =>
                  handleChange("mouRegion", e.target.value)
                }
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
              >
                <option value="">— select —</option>

                {mouRegions.map((region) => (
                  <option
                    key={region}
                    value={region}
                    className="bg-[#0b1727]"
                  >
                    {region}
                  </option>
                ))}
              </select>

              <p className="text-xs text-gray-500">
                Select applicable PSC memorandum region
              </p>
            </div>

            {/* FLAG STATE */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                <Anchor className="h-4 w-4 text-cyan-300" />
                Flag State (Paris / Tokyo List)
              </label>

              <select
                value={form.flagState}
                onChange={(e) =>
                  handleChange("flagState", e.target.value)
                }
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
              >
                <option value="">— select —</option>

                <option value="white">
                  White List (Low Risk)
                </option>

                <option value="grey">
                  Grey List (Medium Risk)
                </option>

                <option value="black">
                  Black List (High Risk)
                </option>
              </select>

              <p className="text-xs text-gray-500">
                Based on Paris & Tokyo MOU flag
                performance
              </p>
            </div>

            {/* SHIP AGE */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                <Ship className="h-4 w-4 text-cyan-300" />
                Ship Age (Years)
              </label>

              <input
                type="number"
                placeholder="e.g. 14"
                value={form.shipAge}
                onChange={(e) =>
                  handleChange("shipAge", e.target.value)
                }
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
              />

              <p
                className={`text-xs ${
                  Number(form.shipAge) > 20
                    ? "text-red-300"
                    : "text-gray-500"
                }`}
              >
                {Number(form.shipAge) > 20
                  ? "⚠ Vessel age above 20 years adds significant PSC targeting risk"
                  : "Older vessels generally attract higher PSC scrutiny"}
              </p>
            </div>

            {/* CUSTOM SEARCHABLE DROPDOWN */}
            <div
              className="space-y-2"
              ref={dropdownRef}
            >
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                <ShieldAlert className="h-4 w-4 text-cyan-300" />
                Port / Inspection Regime
              </label>

              {/* SELECT BUTTON */}
              <button
                type="button"
                onClick={() =>
                  setOpenCountryDropdown(
                    !openCountryDropdown
                  )
                }
                className="flex h-14 w-full items-center justify-between rounded-2xl border border-white/10 bg-[#0b1727] px-4 transition-all duration-300 hover:border-cyan-400/40"
              >
                <span
                  className={`text-sm ${
                    form.inspectionRegime
                      ? "text-white"
                      : "text-gray-500"
                  }`}
                >
                  {form.inspectionRegime ||
                    "Search country..."}
                </span>

                <ChevronDown
                  className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${
                    openCountryDropdown
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              {/* DROPDOWN */}
              {openCountryDropdown && (
                <div className="absolute left-0 top-[calc(100%+12px)] z-[9999] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0d1625] shadow-[0_25px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
                  {/* SEARCH */}
                  <div className="border-b border-white/10 p-3">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4">
                      <Search className="h-4 w-4 text-gray-400" />

                      <input
                        autoFocus
                        type="text"
                        placeholder="Search country..."
                        value={countrySearch}
                        onChange={(e) =>
                          setCountrySearch(
                            e.target.value
                          )
                        }
                        className="h-12 w-full bg-transparent text-sm text-white placeholder:text-gray-500 outline-none"
                      />
                    </div>
                  </div>

                  {/* OPTIONS */}
                  <div className="max-h-[320px] overflow-y-auto p-2">
                    {filteredCountries.length > 0 ? (
                      filteredCountries.map((country) => (
                        <button
                          key={country}
                          onClick={() => {
                            handleChange(
                              "inspectionRegime",
                              country
                            );

                            setOpenCountryDropdown(
                              false
                            );

                            setCountrySearch("");
                          }}
                          className={`flex w-full items-center rounded-2xl px-4 py-3 text-left text-sm transition-all duration-200 ${
                            form.inspectionRegime ===
                            country
                              ? "bg-cyan-500/20 text-cyan-300"
                              : "hover:bg-white/5"
                          }`}
                        >
                          {country}
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-6 text-center text-sm text-gray-500">
                        No country found
                      </div>
                    )}
                  </div>
                </div>
              )}

              <p className="text-xs text-gray-500">
                Inspection country / targeting regime
              </p>
            </div>
          </div>
        </div>

      
        {/* ========================================================= */}
{/* DRY DOCK & SMS / ISM SECTION */}
{/* ========================================================= */}

<div className="relative z-10 mt-8 rounded-[34px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl">
  {/* TOP */}
  <div className="border-b border-white/10 bg-white/[0.03] px-6 py-6 md:px-8">
    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15">
        <ShieldAlert className="h-7 w-7 text-cyan-300" />
      </div>

      <div>
        <h2 className="text-xl font-bold md:text-2xl">
          Dry Dock & SMS / ISM
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Vessel maintenance cycle, ISM company performance,
          and crew nationality profiling
        </p>
      </div>
    </div>
  </div>

  {/* CONTENT */}
  <div className="relative grid gap-6 p-6 md:grid-cols-2 md:gap-8 md:p-8">
    {/* DRY DOCK STATUS */}
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
        <Ship className="h-4 w-4 text-cyan-300" />
        Dry Dock Status
      </label>

      <select
        value={form.dryDockStatus}
        onChange={(e) =>
          handleChange("dryDockStatus", e.target.value)
        }
        className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
      >
        <option value="">— select —</option>

        <option value="lt6m">
          Completed &lt;6 months ago
        </option>

        <option value="6to12m">
          Completed 6–12 months ago
        </option>

        <option value="1to2.5y">
          Completed 1–2.5 years ago
        </option>
        <option value="2.5to4.5y">
  Completed 2.5–4.5 years ago
</option>

        <option value="due3m">
          Due within next 3 months
        </option>

        <option value="overdue">
          Overdue / special survey extended
        </option>
      </select>

      <p className="text-xs text-gray-500">
        Dry dock timing heavily impacts PSC targeting
      </p>
    </div>

    {/* ISM PERFORMANCE */}
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
        <ShieldAlert className="h-4 w-4 text-cyan-300" />
        ISM Company Performance
      </label>

      <input
  type="number"
  step="0.1"
  placeholder="e.g. 3.5"
  value={form.ismDetentionRate || ""}
  onChange={(e) =>
    handleChange(
      "ismDetentionRate",
      e.target.value
    )
  }
  className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
/>

      <p className="text-xs text-gray-500">
        Company detention history significantly impacts
        vessel targeting score
      </p>
    </div>

    {/* CREW NATIONALITY */}
    <div className="space-y-2 md:col-span-2">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
        <Globe className="h-4 w-4 text-cyan-300" />
        Crew Nationality Profile
      </label>

      <div className="relative z-[100]" ref={dropdownRef}>
        {/* BUTTON */}
        <button
          type="button"
          onClick={() =>
            setOpenCrewDropdown(!openCrewDropdown)
          }
          className="flex min-h-[56px] w-full flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#0b1727] px-4 py-3 text-left transition-all duration-300 hover:border-cyan-400/40"
        >
          {form.crewNationality.length > 0 ? (
            form.crewNationality.map((country) => (
              <span
                key={country}
                className="rounded-xl bg-cyan-500/15 px-3 py-1 text-xs text-cyan-300"
              >
                {country}
              </span>
            ))
          ) : (
            <span className="text-sm text-gray-500">
              Select crew nationalities...
            </span>
          )}

          <div className="ml-auto">
            <ChevronDown
              className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${
                openCrewDropdown ? "rotate-180" : ""
              }`}
            />
          </div>
        </button>

        {/* DROPDOWN */}
        {openCrewDropdown && (
          <div className="absolute left-0 top-[calc(100%+12px)] z-[9999] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0d1625] shadow-[0_25px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
            {/* SEARCH */}
            <div className="border-b border-white/10 p-3">
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4">
                <Search className="h-4 w-4 text-gray-400" />

                <input
                  type="text"
                  placeholder="Search nationality..."
                  value={crewSearch}
                  onChange={(e) =>
                    setCrewSearch(e.target.value)
                  }
                  className="h-12 w-full bg-transparent text-sm text-white placeholder:text-gray-500 outline-none"
                />
              </div>
            </div>

            {/* OPTIONS */}
            <div className="max-h-[320px] overflow-y-auto p-2">
              {inspectionRegimes
                .filter((country) =>
                  country
                    .toLowerCase()
                    .includes(
                      crewSearch.toLowerCase()
                    )
                )
                .map((country) => {
                  const selected =
                    form.crewNationality.includes(
                      country
                    );

                  return (
                    <button
                      key={country}
                      type="button"
                      onClick={() => {
                        if (selected) {
                          handleChange(
                            "crewNationality",
                            form.crewNationality.filter(
                              (c) => c !== country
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
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm transition-all duration-200 ${
                        selected
                          ? "bg-cyan-500/20 text-cyan-300"
                          : "hover:bg-white/5"
                      }`}
                    >
                      <span>{country}</span>

                      {selected && (
                        <div className="h-2 w-2 rounded-full bg-cyan-300" />
                      )}
                    </button>
                  );
                })}
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-500">
        Multiple nationalities can be selected for mixed
        crews
      </p>
    </div>
  </div>
</div>

{/* ========================================================= */}
{/* INSPECTION & DETENTION HISTORY */}
{/* ========================================================= */}

<div className="mt-8 overflow-visible rounded-[34px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl">
  {/* TOP */}
  <div className="border-b border-white/10 bg-white/[0.03] px-6 py-6 md:px-8">
    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15">
        <ShieldAlert className="h-7 w-7 text-cyan-300" />
      </div>

      <div>
        <h2 className="text-xl font-bold md:text-2xl">
          Inspection & Detention History
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Historical PSC inspection patterns, detention
          history, and operational deficiency profiling
        </p>
      </div>
    </div>
  </div>

  {/* CONTENT */}
  <div className="relative z-10 grid gap-6 p-6 md:grid-cols-2 md:p-8">
    {/* TOTAL INSPECTIONS */}
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-300">
        Total Inspections — Last 3 Years
      </label>

      <input
        type="number"
        placeholder="e.g. 8"
        value={form.totalInspections || ""}
        onChange={(e) =>
          handleChange(
            "totalInspections",
            e.target.value
          )
        }
        className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
      />

      <p className="text-xs text-gray-500">
        High frequency inspections can indicate recurring
        operational concerns
      </p>
    </div>

    {/* SAME MOU */}
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-300">
        Inspections — Same MOU, Last 10 Months
      </label>

      <input
        type="number"
        placeholder="e.g. 2"
        value={form.sameMouInspections || ""}
        onChange={(e) =>
          handleChange(
            "sameMouInspections",
            e.target.value
          )
        }
        className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
      />

      <p
        className={`text-xs ${
          Number(form.sameMouInspections) === 0
            ? "text-red-300"
            : "text-gray-500"
        }`}
      >
        {Number(form.sameMouInspections) === 0
          ? "⚠ No recent inspection — triggers priority PSC targeting"
          : "Recent inspection history available"}
      </p>
    </div>

    {/* DETENTIONS */}
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-300">
        Detentions — Last 3 Years
      </label>

      <input
        type="number"
        placeholder="e.g. 1"
        value={form.detentions || ""}
        onChange={(e) =>
          handleChange(
            "detentions",
            e.target.value
          )
        }
        className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
      />

      <p className="text-xs text-gray-500">
        Previous detentions strongly increase inspection
        probability
      </p>
    </div>

    {/* DEFICIENCIES */}
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-300">
        Total Deficiencies — Last 3 Years
      </label>

      <input
        type="number"
        placeholder="e.g. 18"
        value={form.totalDeficiencies || ""}
        onChange={(e) =>
          handleChange(
            "totalDeficiencies",
            e.target.value
          )
        }
        className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
      />

      <p className="text-xs text-gray-500">
        Deficiency count reflects long-term operational
        performance
      </p>
    </div>

    {/* PRIMARY DETENTION REASON */}
    <div className="space-y-2 md:col-span-2">
      <label className="text-sm font-medium text-gray-300">
        Primary Detention Reason
      </label>

      <select
        value={form.detentionReason || ""}
        onChange={(e) =>
          handleChange(
            "detentionReason",
            e.target.value
          )
        }
        className="h-14 w-full rounded-2xl border border-white/10 bg-[#0b1727] px-4 text-white outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
      >
        <option value="">
          — select detention reason —
        </option>

        <option value="none">
          No detention on record
        </option>

        <option value="mlc">
          MLC / Living & Working Conditions
        </option>

        <option value="stcw">
          STCW / Crew Certification
        </option>

        <option value="navigation">
          Navigational Safety Equipment
        </option>

        <option value="marpol">
          Pollution Prevention (MARPOL)
        </option>

        <option value="fire">
          Fire Safety / LSA
        </option>

        <option value="ism">
          ISM / SMS Breakdown
        </option>

        <option value="structural">
          Structural / Watertight Integrity
        </option>
      </select>

      <p className="text-xs text-gray-500">
        Major deficiency categories significantly influence
        PSC targeting profiles
      </p>
    </div>
  </div>
</div>

{/* ========================================================= */}
{/* CALCULATE BUTTON */}
{/* ========================================================= */}

<div className="mt-12 flex w-full justify-center px-2 pb-10">
  <button
    type="button"
    className="group relative flex w-full max-w-[420px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 px-8 py-4 text-base font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-[1.01] hover:shadow-cyan-500/30 md:px-12 md:py-5 md:text-lg"
  >
    <span className="relative z-10 flex items-center gap-3">
      <ShieldAlert className="h-5 w-5" />
      Calculate Risk
    </span>

    <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
  </button>
</div>
      </div>


{/* vessel name and imo number */}
      
    </div>
  );
}

function MiniStat({ title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
      <p className="text-xs uppercase tracking-wide text-gray-500">
        {title}
      </p>

      <p className="mt-1 text-sm font-semibold text-white">
        {value}
      </p>
    </div>
  );
}