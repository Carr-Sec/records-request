/*
 * Records Request: builds a public records request for police and city surveillance technology.
 * Works in the browser and Node. MIT License, Carr-Sec.
 * This is a starting point, not legal advice. Each state's rules differ.
 */
(function (root) {
  "use strict";

  // Main public records law in each state, by its usual name.
  const LAWS = {
    AL: "Alabama Open Records Act", AK: "Alaska Public Records Act", AZ: "Arizona Public Records Law", AR: "Arkansas Freedom of Information Act",
    CA: "California Public Records Act", CO: "Colorado Open Records Act and the Colorado Criminal Justice Records Act", CT: "Connecticut Freedom of Information Act",
    DE: "Delaware Freedom of Information Act", DC: "District of Columbia Freedom of Information Act", FL: "Florida Public Records Act (Chapter 119, Florida Statutes)",
    GA: "Georgia Open Records Act", HI: "Hawaii Uniform Information Practices Act", ID: "Idaho Public Records Act", IL: "Illinois Freedom of Information Act",
    IN: "Indiana Access to Public Records Act", IA: "Iowa Open Records Law (Chapter 22, Iowa Code)", KS: "Kansas Open Records Act", KY: "Kentucky Open Records Act",
    LA: "Louisiana Public Records Law", ME: "Maine Freedom of Access Act", MD: "Maryland Public Information Act", MA: "Massachusetts Public Records Law",
    MI: "Michigan Freedom of Information Act", MN: "Minnesota Government Data Practices Act", MS: "Mississippi Public Records Act", MO: "Missouri Sunshine Law",
    MT: "Montana Constitution's right to know and the Montana Public Records Act", NE: "Nebraska Public Records Statutes", NV: "Nevada Public Records Act",
    NH: "New Hampshire Right-to-Know Law (RSA 91-A)", NJ: "New Jersey Open Public Records Act", NM: "New Mexico Inspection of Public Records Act",
    NY: "New York Freedom of Information Law", NC: "North Carolina Public Records Law", ND: "North Dakota Open Records Law", OH: "Ohio Public Records Act",
    OK: "Oklahoma Open Records Act", OR: "Oregon Public Records Law", PA: "Pennsylvania Right-to-Know Law", RI: "Rhode Island Access to Public Records Act",
    SC: "South Carolina Freedom of Information Act", SD: "South Dakota public records law (SDCL Chapter 1-27)", TN: "Tennessee Public Records Act",
    TX: "Texas Public Information Act", UT: "Utah Government Records Access and Management Act (GRAMA)", VT: "Vermont Public Records Act",
    VA: "Virginia Freedom of Information Act", WA: "Washington Public Records Act", WV: "West Virginia Freedom of Information Act",
    WI: "Wisconsin Public Records Law", WY: "Wyoming Public Records Act",
  };
  const STATES = {
    AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "District of Columbia",
    FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine",
    MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada",
    NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon",
    PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia",
    WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  };

  // What to ask for, per technology. Kept specific so the agency can't call it "too broad".
  const TOPICS = {
    alpr: {
      label: "License plate readers (Flock, Motorola Vigilant, Axon, Rekor)", short: "automated license plate readers (ALPR)",
      vendors: "Flock Safety, Motorola Solutions / Vigilant Solutions, Axon, Rekor, Genetec",
      items: [
        "Contracts, purchase orders, invoices, quotes and renewals for automated license plate reader (ALPR) cameras, software or data access, including any free trial or pilot agreements.",
        "The number of ALPR cameras in use and their locations (an intersection or block-level list is enough).",
        "Policies, general orders or standard operating procedures that govern ALPR use, including how long plate data is kept.",
        "A list of the outside agencies, organizations and private entities (including federal agencies and other states) that the department shares ALPR data with or allows to search its data, and any data-sharing agreements.",
        "Audit logs or reports of searches run on the ALPR system, showing the date, the reason entered and the user or agency for each search, or summary counts if a full log is unavailable.",
        "Records showing the number of plates scanned and the number of \"hits\" or alerts generated, by month.",
        "Any hot list policies, and records of who can add plates to a hot list.",
        "Training materials provided to staff on the ALPR system.",
      ],
    },
    face: {
      label: "Facial recognition", short: "facial recognition technology",
      vendors: "Clearview AI, Rank One Computing, DataWorks Plus, Idemia, Amazon Rekognition",
      items: [
        "Contracts, purchase orders, invoices, trial or pilot agreements and account records for any facial recognition software or service, including free trial accounts used by individual officers.",
        "Policies, general orders or procedures governing facial recognition use.",
        "Records showing how many facial recognition searches were run, by month, and the photo databases searched (for example driver's license or booking photos).",
        "Audit logs of facial recognition searches showing the date, user and stated reason for each search.",
        "Any accuracy testing, bias testing or vendor performance reports in the department's possession.",
        "Training materials on facial recognition use.",
      ],
    },
    drones: {
      label: "Drones (including \"drone as first responder\")", short: "unmanned aircraft systems (drones)",
      vendors: "Skydio, BRINC, DJI, Flock Safety (Aerodome), Axon",
      items: [
        "Contracts, purchase orders, invoices, grants and grant applications for drones (unmanned aircraft systems), drone software, and any \"drone as first responder\" program.",
        "Policies or procedures for drone use, including rules for recording, data retention and flights over private property.",
        "Flight logs showing the date, time, purpose and general location of each flight.",
        "Federal Aviation Administration waivers, certificates of authorization or Part 107 waivers held by the agency.",
        "Records of how long drone video is kept and who it is shared with.",
      ],
    },
    gunshot: {
      label: "Gunshot sensors (ShotSpotter / SoundThinking)", short: "acoustic gunshot detection",
      vendors: "SoundThinking (ShotSpotter), Flock Safety (Raven), EAGL",
      items: [
        "Contracts, purchase orders, invoices and renewals for acoustic gunshot detection systems.",
        "The coverage area of the system (a map or list of neighborhoods is enough).",
        "Monthly counts of alerts, and the number of alerts where officers found evidence of gunfire, made an arrest or recovered a weapon.",
        "Policies on how audio is recorded, kept and accessed.",
        "Any evaluations, audits or performance reports of the system.",
      ],
    },
    rtcc: {
      label: "Real-time crime center and camera networks (Fusus, Ring, private cameras)", short: "real-time crime center and camera integration",
      vendors: "Axon / Fusus, Genetec, Motorola Solutions, Ring (Neighbors), Flock Safety",
      items: [
        "Contracts, purchase orders and invoices for a real-time crime center or video integration platform.",
        "Records of the number of public and private cameras connected to or registered with the department, and any camera registry program.",
        "Agreements, terms or partnerships with businesses, homeowners' associations, schools or apps (such as Ring Neighbors) that share live or recorded video with the department.",
        "Policies on access to live video, recording, retention and sharing.",
        "Audit logs or reports of who accessed live or stored video feeds.",
      ],
    },
    phone: {
      label: "Phone, location and social media surveillance", short: "phone, location data and social media monitoring tools",
      vendors: "Cellebrite, GrayKey (Magnet Forensics), Fog Data Science, Babel Street, Dataminr, ShadowDragon",
      items: [
        "Contracts, purchase orders, invoices and licenses for phone extraction tools, cell-site simulators, location data products or social media monitoring software.",
        "Policies governing use of these tools, including whether a warrant is required.",
        "Records showing how many times each tool was used, by year.",
        "Non-disclosure agreements with vendors or federal agencies about these tools.",
      ],
    },
  };

  function fmtDate(d) {
    try { return new Date(d + "T12:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }); } catch (e) { return d; }
  }

  /** Build the letter. o = {name, email, mail, agency, place, state, topics:[keys], vendors, from, to, feeWaiver, extra} */
  function build(o) {
    const topics = (o.topics || []).filter((k) => TOPICS[k]);
    const law = LAWS[o.state] || "your state's public records law";
    const lawPhrase = LAWS[o.state] ? "the " + LAWS[o.state] : "[YOUR STATE]'s public records law";
    const agency = (o.agency || "").trim() || "[AGENCY NAME]";
    const place = (o.place || "").trim();
    const shortList = topics.map((k) => TOPICS[k].short);
    const subjectTopic = shortList.length === 1 ? shortList[0] : shortList.length ? "surveillance technology" : "[TOPIC]";
    const subject = `Public records request: ${subjectTopic}${place ? " (" + place + ")" : ""}`;
    const theAgency = /^the\s/i.test(agency) || agency.startsWith("[") ? agency : "the " + agency;
    const range = o.from && o.to ? `from ${fmtDate(o.from)} to ${fmtDate(o.to)}` : o.from ? `from ${fmtDate(o.from)} to the date this request is processed` : "from January 1, 2020 to the date this request is processed";

    const L = [];
    L.push(`To the Records Custodian / Public Information Officer,\n${agency}${place ? "\n" + place + (o.state ? ", " + (STATES[o.state] || o.state) : "") : ""}`);
    L.push(`Under ${lawPhrase}, I request copies of the following records about ${shortList.length ? listJoin(shortList) : "[TOPIC]"} held by ${theAgency}, covering the period ${range}:`);
    let n = 0;
    topics.forEach((k) => {
      const t = TOPICS[k];
      if (topics.length > 1) L.push(t.label.replace(/\s*\(.*\)$/, "").toUpperCase());
      L.push(t.items.map((x) => `${++n}. ${x}`).join("\n"));
    });
    const vendors = (o.vendors || "").trim();
    if (vendors) L.push(`${++n}. Communications (emails, letters, and text messages on official accounts) between ${theAgency.replace(/^the /, "")} staff and the following companies, limited to the date range above: ${vendors}.`);
    if ((o.extra || "").trim()) L.push(`${++n}. ${o.extra.trim()}`);
    L.push("I am not asking for records that would identify crime victims or that are part of an open criminal investigation. Where part of a record is exempt, please release the rest with only that part removed, and tell me which exemption you are relying on for each withholding.");
    L.push("I prefer electronic copies (PDF, spreadsheets in their original format, or email) so that no printing or copying costs are needed. If you expect fees to go over $25, please send me an estimate before doing the work. If it would help, I'm happy to narrow this request or receive records in batches as they become available.");
    if (o.feeWaiver) L.push("I also request a waiver or reduction of any fees. These records concern how public money is spent on technology that collects information about residents, and releasing them is in the public interest. I am not requesting them for commercial use.");
    L.push("Please confirm that you received this request and let me know if you need anything from me to process it.");
    const sig = ["Thank you,", (o.name || "").trim() || "[YOUR NAME]"];
    if ((o.email || "").trim()) sig.push(o.email.trim());
    if ((o.mail || "").trim()) sig.push(o.mail.trim());
    L.push(sig.join("\n"));
    return { subject, body: L.join("\n\n"), law };
  }
  function listJoin(a) { return a.length <= 1 ? a.join("") : a.length === 2 ? a.join(" and ") : a.slice(0, -1).join(", ") + ", and " + a[a.length - 1]; }

  const api = { build, LAWS, STATES, TOPICS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.RecordsRequest = api;
})(typeof self !== "undefined" ? self : this);
