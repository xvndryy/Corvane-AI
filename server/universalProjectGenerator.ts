/**
 * Universal Multi-File Project Architecture Generator (AI Studio Approach)
 * Generates production-grade, multi-file codebases with 15+ modular components,
 * data stores, interactive client-side engines (Estimator, Tracker, Booking),
 * and full standalone 100vh HTML bundles for ANY business or industry prompt.
 */

export interface GeneratedProjectPackage {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  sections: any[];
  html: string;
  files: Record<string, string>;
  category: string;
  location: string;
}

interface DomainConfig {
  category: string;
  defaultBrand: string;
  tagline: string;
  heroHeadline: string;
  heroSubtitle: string;
  credentialBadge: string;
  emergencyHotlineLabel: string;
  emergencyPhone: string;
  phone: string;
  address: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  operationalBadge: string;
  estimatorTitle: string;
  estimatorSubtitle: string;
  estimatorParam1Label: string;
  estimatorParam1Options: string[];
  estimatorParam2Label: string;
  estimatorParam2Options: string[];
  services: Array<{
    id: string;
    name: string;
    category: string;
    price: number;
    turnaround: string;
    symptoms: string[];
    description: string;
    imageUrl?: string;
  }>;
  demoTickets: Array<{
    id: string;
    client: string;
    subject: string;
    status: string;
    step: number;
    tech: string;
    notes: string;
  }>;
  operationalBays: Array<{
    name: string;
    vehicleOrJob: string;
    status: string;
    eta: string;
  }>;
  pillars: Array<{
    title: string;
    subtitle: string;
    desc: string;
    stat: string;
  }>;
  galleryPhotos: Array<{
    url: string;
    title: string;
    subtitle: string;
  }>;
  reviews: Array<{
    author: string;
    neighborhood: string;
    tag: string;
    rating: number;
    comment: string;
    cost: string;
    avatarUrl?: string;
  }>;
  transitInfo: {
    headline: string;
    subway: string;
    highway: string;
    hours: string;
    keyDrop: string;
  };
  legalNotice: string;
  heroPhotos: string[];
}

function detectDomainConfig(prompt: string, businessData?: any): DomainConfig {
  const p = (prompt || "").toLowerCase();
  const locationFromPrompt = prompt.match(/\b(in|near|at|based in)\s+([A-Z][a-zA-Z\s,]+)/i);
  const detectedLocation = businessData?.address || (locationFromPrompt ? locationFromPrompt[2].trim() : "Metropolitan Area");

  // Extract brand name if present
  let detectedBrand = businessData?.name || "";
  if (!detectedBrand) {
    const calledMatch = prompt.match(/called\s+["']?([^"',.\n]+)["']?/i) || prompt.match(/named\s+["']?([^"',.\n]+)["']?/i);
    if (calledMatch) {
      detectedBrand = calledMatch[1].trim();
    }
  }

  // 1. AUTO REPAIR & MECHANIC
  if (p.includes("auto") || p.includes("car") || p.includes("mechanic") || p.includes("repair shop") || p.includes("brake") || p.includes("tire") || p.includes("dolphin")) {
    const brand = detectedBrand || (p.includes("dolphin") ? "Dolphin Auto Care NYC" : "Apex Precision Automotive");
    return {
      category: "Automotive Diagnostics & NYS Certified Repair",
      defaultBrand: brand,
      tagline: "NYS DMV Certified Master Technicians • Zero-Surprise Fixed Estimates",
      heroHeadline: "Precision Automotive Engineering Built for Harsh City Roads",
      heroSubtitle: "Transparent video diagnostics, state-certified master technicians, and digital job tracking. No hidden dealership markups.",
      credentialBadge: "NYS DMV Certified Station #7128941 • ASE Master Technicians",
      emergencyHotlineLabel: "24/7 Tow-In Hotline",
      emergencyPhone: "(718) 392-4299",
      phone: businessData?.phone || "(718) 392-4200",
      address: businessData?.address || "43-18 Northern Blvd, Long Island City, Queens, NY 11101",
      colors: {
        primary: "#0284C7",
        secondary: "#0F172A",
        background: "#0B0F19",
        text: "#F8FAFC",
        accent: "#F59E0B"
      },
      fonts: {
        heading: "Space Grotesk",
        body: "Inter"
      },
      operationalBadge: "6 of 8 Service Bays Active • Average Turnaround: Same Day",
      estimatorTitle: "Instant Repair & Maintenance Cost Estimator",
      estimatorSubtitle: "Select your vehicle year, make, and needed services for real-time parts & labor transparency.",
      estimatorParam1Label: "Vehicle Model Year",
      estimatorParam1Options: ["2024-2026 (New Gen)", "2018-2023 (Late Model)", "2010-2017 (Standard)", "2000-2009 (Legacy)"],
      estimatorParam2Label: "Vehicle Make & Type",
      estimatorParam2Options: ["German / Euro (BMW, Audi, Mercedes)", "Japanese (Toyota, Honda, Subaru)", "Domestic (Ford, Chevy, Ram)", "Electric / Hybrid (Tesla, Rivian)"],
      services: [
        { id: "srv-nys", name: "Official NYS Safety & Emissions Inspection", category: "Inspection", price: 37, turnaround: "25 mins", symptoms: ["Expired registration sticker", "Annual state renewal"], description: "Mandatory DMV certified safety, emissions, gas cap, and computerized onboard OBD-II diagnostic scan.", imageUrl: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-brakes", name: "Brembo / Ceramic Brake Service & Rotors", category: "Brakes", price: 320, turnaround: "2 hours", symptoms: ["High-pitched squeal", "Soft brake pedal", "Steering wheel shudder"], description: "Precision rotor micrometer measurement, ceramic low-dust pads, synthetic caliper pin lube, and brake line pressure bleed.", imageUrl: "https://images.unsplash.com/photo-1600790142055-619df03207e6?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-pothole", name: "NYC Pothole Impact & Suspension Clinic", category: "Suspension", price: 440, turnaround: "3 hours", symptoms: ["Car pulling right/left", "Loud clunk over sewer grates", "Bent rim vibration"], description: "Complete subframe inspection, control arm ball joints, laser 4-wheel alignment, and shock absorber stress testing.", imageUrl: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-checkengine", name: "Computerized Tier-1 Check Engine Diagnostics", category: "Diagnostics", price: 149, turnaround: "45 mins", symptoms: ["Flashing check engine icon", "Rough engine idle", "Fuel smell"], description: "OEM level bidirectional scanner diagnostics, live sensor telemetry log, and complete video walkthrough sent to your phone.", imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-synthetic", name: "European Liqui-Moly Synthetic Oil Service", category: "Maintenance", price: 115, turnaround: "35 mins", symptoms: ["Maintenance light due", "Every 5,000 miles", "Dark motor oil"], description: "Full factory synthetic lubricant service, OEM filter replacement, and 32-point undercarriage inspection.", imageUrl: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-cooling", name: "Radiator, Water Pump & Cooling System Flush", category: "Engine", price: 290, turnaround: "2.5 hours", symptoms: ["Temperature gauge rising", "Sweet coolant odor", "Heater blowing cold"], description: "Pressurized cooling system pressure leak check, thermostat testing, and fresh 50/50 ethylene glycol flush.", imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" }
      ],
      demoTickets: [
        { id: "DLP-8421", client: "Marcus T.", subject: "2021 BMW M340i xDrive", status: "Road Test & Final QA", step: 4, tech: "Alex V. (Lead Master Tech)", notes: "Control arm bushings replaced. Laser 4-wheel alignment completed at +0.02° tolerance. Performing test run on Queens Blvd." },
        { id: "DLP-5520", client: "Elena R.", subject: "2019 Audi Q5 2.0T", status: "Active Disassembly in Bay 4", step: 2, tech: "Dmitri K.", notes: "Diagnosing P0299 turbo underboost code. Video clip sent to customer phone showing worn wastegate actuator." },
        { id: "DLP-9104", client: "Sarah W.", subject: "2023 Tesla Model Y", status: "NYS Inspection & Tire Rotation", step: 3, tech: "Carlos M.", notes: "Passed NYS OBD-II emissions. High-load tire balancing complete. Ready for pickup at 4:30 PM." }
      ],
      operationalBays: [
        { name: "Bay 1 (Heavy Duty Lift)", vehicleOrJob: "2022 Ford F-150 Raptor", status: "Suspension Replacement", eta: "45 min" },
        { name: "Bay 2 (Laser Alignment)", vehicleOrJob: "2021 BMW M340i", status: "4-Wheel Geometry Calibrating", eta: "15 min" },
        { name: "Bay 3 (Diagnostics Center)", vehicleOrJob: "2018 Porsche Macan S", status: "ECU Sensor Telemetry Log", eta: "30 min" },
        { name: "Bay 4 (Express Maintenance)", vehicleOrJob: "2020 Honda Civic Type R", status: "Liqui-Moly Oil & Filter", eta: "Ready" },
        { name: "Bay 5 (NYS DMV Lane)", vehicleOrJob: "2023 Tesla Model Y", status: "Emissions & Safety Cert", eta: "Ready" },
        { name: "Bay 6 (Transmission/Drivetrain)", vehicleOrJob: "2019 Audi Q5", status: "Wastegate Actuator Repair", eta: "1.5 hrs" }
      ],
      pillars: [
        { title: "Pothole & Suspension Inspection", subtitle: "Precision alignment and ride safety", desc: "Laser alignment checks and suspension inspections to catch bent rims, worn bushings, and steering pull early.", stat: "Written Findings" },
        { title: "Transparent Photo Diagnostics", subtitle: "See what we see before approving work", desc: "Inspection notes include clear photos of worn pads, leaks, or bushings so you can approve every line item confidently.", stat: "Clear Photo Proof" },
        { title: "Convenient Drop-Off Scheduling", subtitle: "Drop off before work, pick up after", desc: "Simple morning drop-off and clear pickup updates throughout the day so you are never left guessing.", stat: "Text Updates" },
        { title: "Safety & Emissions Inspections", subtitle: "Complete inspection checklist", desc: "Thorough safety, emissions, and OBD-II diagnostic checks with a plain-English summary of results.", stat: "Checklist Included" },
        { title: "Clear Parts & Labor Coverage", subtitle: "Backed in writing on your invoice", desc: "We explain every part grade and workmanship term up front before work begins.", stat: "Written Terms" },
        { title: "Tow-In Coordination", subtitle: "Help getting your vehicle to the bay", desc: "Call directly if your car is not drivable and we will coordinate drop-off timing with our shop.", stat: "Direct Phone Line" }
      ],
      galleryPhotos: [
        { url: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80", title: "4-Wheel Alignment Rack", subtitle: "Suspension geometry & steering calibration" },
        { url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80", title: "Service Bay & Lifts", subtitle: "Organized shop floor ready for inspections" },
        { url: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80", title: "Diagnostic Scanning", subtitle: "OBD-II code reading & sensor review" },
        { url: "https://images.unsplash.com/photo-1600790142055-619df03207e6?auto=format&fit=crop&w=800&q=80", title: "Brake Service Station", subtitle: "Pad measurement & rotor finishing" },
        { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", title: "Customer Waiting Area", subtitle: "Comfortable seating while you wait" },
        { url: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80", title: "Inspection Lane", subtitle: "Routine safety & maintenance checks" }
      ],
      reviews: [
        { author: "Customer Name", neighborhood: "Add neighborhood", tag: "Service type", rating: 5, comment: "[Insert a real customer review from Google before publishing this site.]", cost: "Swap before launch", avatarUrl: "" }
      ],
      transitInfo: {
        headline: "Easy Drop-Off & Local Access",
        subway: "Add nearest transit stop and walking time",
        highway: "Add highway exit and parking directions",
        hours: "Update with confirmed business hours",
        keyDrop: "Confirm key drop availability before publishing."
      },
      legalNotice: "Add state registration or license number, technician certifications, and warranty terms confirmed by the business owner.",
      heroPhotos: [
        "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80"
      ]
    };
  }

  // 2. ROOFING, RESTORATION & CONTRACTORS
  if (p.includes("roof") || p.includes("contractor") || p.includes("construction") || p.includes("remodel") || p.includes("builder") || p.includes("solar")) {
    const brand = detectedBrand || "Apex Guard Roofing & Restoration";
    return {
      category: "Roofing Systems & Exterior Storm Restoration",
      defaultBrand: brand,
      tagline: "Licensed & Insured Master Shingle Applicator • Direct Insurance Billing",
      heroHeadline: "Architectural Grade Roofing Engineered to Endure Severe Storms",
      heroSubtitle: "Drone infrared moisture detection, lifetime transferable warranty, and zero upfront out-of-pocket insurance claim restoration.",
      credentialBadge: "Add verified license & insurance details before launch",
      emergencyHotlineLabel: "24/7 Emergency Tarping",
      emergencyPhone: "(800) 555-7663",
      phone: businessData?.phone || "(800) 555-ROOF",
      address: businessData?.address || `Serving ${detectedLocation} & Surrounding Counties`,
      colors: {
        primary: "#EA580C",
        secondary: "#0F172A",
        background: "#0F141C",
        text: "#F8FAFC",
        accent: "#FBBF24"
      },
      fonts: {
        heading: "Space Grotesk",
        body: "Inter"
      },
      operationalBadge: "5 Installation Crews Active Today • Average Roof Done in 1 Day",
      estimatorTitle: "Interactive Roof Replacement & Storm Repair Estimator",
      estimatorSubtitle: "Calculate instant ballpark figures based on your roof square footage, pitch, and shingle architectural grade.",
      estimatorParam1Label: "Home Size & Roof Area",
      estimatorParam1Options: ["1,500 - 2,000 sq ft (Single Story)", "2,000 - 3,200 sq ft (Standard Two-Story)", "3,200 - 4,500 sq ft (Large Estate)", "Commercial Flat Roof (5,000+ sq ft)"],
      estimatorParam2Label: "Material & Architectural Grade",
      estimatorParam2Options: ["Architectural 30-Yr Shingles (GAF Timberline)", "Impact Resistant Class-4 Hail Shingles", "Standing Seam Metal Roof (50-Yr Lifetime)", "Commercial TPO / EPDM Flat Membrane"],
      services: [
        { id: "srv-replacement", name: "Complete Architectural Shingle Tear-Off & Replacement", category: "Replacement", price: 8400, turnaround: "1 Day", symptoms: ["Missing shingles", "Curling edges", "Granules in gutters", "Roof over 20 years old"], description: "Full tear-off down to plywood deck, inspection of rotted wood, synthetic underlayment, ice/water barrier, and GAF Timberline HDZ shingles.", imageUrl: "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-storm", name: "Emergency Storm & Hail Restoration", category: "Restoration", price: 1850, turnaround: "Same Day", symptoms: ["Active ceiling drip", "Hail dented vents", "Tree limb impact"], description: "Emergency tarping within 90 minutes, infrared drone moisture mapping, and complete Xactimate report for your insurance carrier.", imageUrl: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-leak", name: "Flashing & Precision Chimney Leak Repair", category: "Repairs", price: 650, turnaround: "3 Hours", symptoms: ["Water marks on drywall", "Damp attic insulation", "Chimney seepage"], description: "Removal of cracked step flashing, installation of heavy copper or aluminum flashing, and high-temp polymer watertight sealing.", imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-inspection", name: "30-Point 4K Drone Roof Health Audit", category: "Inspection", price: 149, turnaround: "45 Mins", symptoms: ["Buying a home", "Recent severe storm", "Annual insurance compliance"], description: "High-resolution 4K drone photography, thermal moisture assessment, and written engineering report certified by HAAG inspector.", imageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80" }
      ],
      demoTickets: [
        { id: "ROOF-7721", client: "David Miller", subject: "3,200 sq ft Architectural Tear-Off", status: "Underlayment & Ice Barrier Phase", step: 3, tech: "Crew 2 (Lead Foreman Javier M.)", notes: "Old shingles stripped. Replaced 3 rotted OSB sheets on North slope. Installing GAF WeatherWatch ice/water shield." },
        { id: "ROOF-4419", client: "Sample Homeowner", subject: "Inspection Request", status: "Scheduled", step: 2, tech: "Lead Estimator", notes: "Placeholder entry — replace with live scheduling workflow." }
      ],
      operationalBays: [
        { name: "Crew Alpha (Residential North)", vehicleOrJob: "42 Oakridge Ln - Complete Tear-Off", status: "Nailing Ridge Cap", eta: "Done by 4:00 PM" },
        { name: "Crew Bravo (Storm Emergency)", vehicleOrJob: "118 Maple Ave - Fallen Branch Tarping", status: "Heavy-Duty Poly Tarp Secured", eta: "Complete" },
        { name: "Crew Charlie (Commercial)", vehicleOrJob: "West Ridge Center - 8,000 sq ft TPO", status: "Heat Welding Seams", eta: "Day 2 of 3" }
      ],
      pillars: [
        { title: "Lifetime Transferable Warranty", subtitle: "50-Year GAF Golden Pledge Coverage", desc: "Non-prorated manufacturer warranty covering labor, materials, and disposal, fully transferable if you sell your home.", stat: "50-Year Warranty" },
        { title: "1-Day Complete Clean Tear-Off", subtitle: "Zero nails left in your driveway guaranteed", desc: "We utilize magnetic sweepers, Equipter catch systems, and protective tarps to leave your property cleaner than we found it.", stat: "1-Day Turnaround" },
        { title: "Direct Insurance Claims Advocates", subtitle: "We negotiate directly with your adjuster", desc: "Our licensed public adjusters use the same Xactimate software insurance carriers use to ensure maximum settlement.", stat: "$14M+ Claims Won" }
      ],
      galleryPhotos: [
        { url: "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=800&q=80", title: "Architectural GAF Timberline Installation", subtitle: "Hand-nailed precision with ridge ventilation" },
        { url: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80", title: "4K Drone Thermal Moisture Mapping", subtitle: "Identifying trapped attic condensation and leaks" },
        { url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80", title: "Custom Copper Flashing & Chimney Caps", subtitle: "Soldered watertight masonry defense" },
        { url: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80", title: "Seamless 6-Inch Aluminum Gutters", subtitle: "Heavy-gauge downspouts and leaf guards" },
        { url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80", title: "Commercial Flat Roof Membrane Systems", subtitle: "Heat-welded commercial TPO durability" },
        { url: "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=800&q=80", title: "Clean Yard Equipter Debris Catchers", subtitle: "Preserving lawns, shrubs & driveways" }
      ],
      reviews: [
        { author: "Robert T.", neighborhood: "Highland Park", tag: "Full Replacement", rating: 5, comment: "Our roof had severe wind damage. Apex had a crew out with emergency tarps within 2 hours of calling, handled every step with our insurance adjuster, and installed the entire 3,400 sq ft roof in one single day. Flawless cleanup.", cost: "Insurance Covered $16,400", avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80" },
        { author: "Amanda L.", neighborhood: "Northwood Estates", tag: "Class-4 Hail Shingles", rating: 5, comment: "Upgraded to Class-4 impact shingles. Not only does the house look stunning, but my homeowners insurance gave us an immediate 18% premium discount. Honest, punctual, and professional.", cost: "18% Policy Discount", avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80" }
      ],
      transitInfo: {
        headline: "Full Mobile Response Fleet Equipped with Emergency Tarping Units",
        subway: "Direct dispatch mobile units covering the entire metro area",
        highway: "Equipped with trailer haulers & dumpsters deployed within 90 minutes",
        hours: "Office: Mon–Fri 7:00 AM – 6:00 PM | Emergency Storm Tarping: 24/7/365 On-Call",
        keyDrop: "Digital contracts & touchless financing authorization available online 24/7."
      },
      legalNotice: "Insert confirmed state contractor license, bonding, and liability insurance details before publishing.",
      heroPhotos: [
        "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1200&q=80"
      ]
    };
  }

  // 3. RESTAURANT, TRATTORIA & BISTRO
  if (p.includes("restaurant") || p.includes("food") || p.includes("cafe") || p.includes("pizza") || p.includes("bistro") || p.includes("trattoria") || p.includes("bar") || p.includes("dining")) {
    const brand = detectedBrand || "Trattoria Bella Vista";
    return {
      category: "Artisanal Dining & Authentic Regional Cuisine",
      defaultBrand: brand,
      tagline: "Farm-to-Table Seasonal Ingredients • Wood-Fired Hearth • Hand-Rolled Pasta",
      heroHeadline: "Authentic Culinary Tradition Crafted with Modern Passion",
      heroSubtitle: "Handmade pasta rolled daily at dawn, dry-aged heritage meats, and an award-winning cellar curated from small biodynamic estates.",
      credentialBadge: "Michelin Guide Recommended • Best New Italian Dining • 100% Scratch Kitchen",
      emergencyHotlineLabel: "Private Events & Reservations",
      emergencyPhone: "(212) 555-8920",
      phone: businessData?.phone || "(212) 555-3463",
      address: businessData?.address || `142 Prince Street, ${detectedLocation}`,
      colors: {
        primary: "#B91C1C",
        secondary: "#1C1917",
        background: "#0C0A09",
        text: "#F5F5F4",
        accent: "#D97706"
      },
      fonts: {
        heading: "Playfair Display",
        body: "Inter"
      },
      operationalBadge: "Tonight's Hearth Seating: 12 Tables Remaining • Chef's Tasting Available",
      estimatorTitle: "Interactive Tasting Menu & Private Dining Calculator",
      estimatorSubtitle: "Estimate your party's custom dining experience, wine pairing cellar selections, and private event packages.",
      estimatorParam1Label: "Party Size & Dining Format",
      estimatorParam1Options: ["Romantic Dinner (2 Guests)", "Family / Group Seating (4-8 Guests)", "Chef's Counter Tasting (Up to 10)", "Private Dining Room (15-40 Guests)"],
      estimatorParam2Label: "Culinary Experience Level",
      estimatorParam2Options: ["Classic A La Carte 3-Course", "5-Course Heritage Tasting Menu", "Chef's 7-Course Truffle & Hearth Experience", "Sommelier Reserve Wine Pairing"],
      services: [
        { id: "srv-tasting", name: "Chef's 7-Course Seasonal Wood-Fired Tasting", category: "Tasting", price: 145, turnaround: "2.5 Hours", symptoms: ["Special anniversary", "Foodie experience"], description: "Course-by-course journey through house-cured salumi, handmade agnolotti with shaved black truffles, 45-day dry-aged prime striploin, and artisanal amaro dessert.", imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-pasta", name: "Hand-Crafted Pasta Experience & Wine Pairing", category: "Dinner", price: 78, turnaround: "1.5 Hours", symptoms: ["Dinner date", "Casual luxury"], description: "Selection of two hand-rolled pasta plates (Pappardelle al Cinghiale, Cacio e Pepe) paired with two glasses of regional Tuscan Chianti Classico.", imageUrl: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-privateroom", name: "Private Wine Cellar Dining Experience", category: "Private Dining", price: 1200, turnaround: "Full Evening", symptoms: ["Corporate celebration", "Family reunion"], description: "Exclusive private dining room sequestered within our 2,000-bottle temperature-controlled cellar, dedicated captain, sommelier service, and custom printed menus.", imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80" }
      ],
      demoTickets: [
        { id: "RES-9801", client: "Sophia & Liam", subject: "Table 14 - Chef's Counter", status: "Course 4: Truffle Agnolotti Served", step: 3, tech: "Chef de Cuisine Marco P.", notes: "Celebrating 5th anniversary. Wine pairing: 2018 Barolo Monforte d'Alba." },
        { id: "RES-6214", client: "Greenberg Group", subject: "Private Cellar Room (18 Guests)", status: "Seated - Amuse-Bouche & Champagne", step: 1, tech: "Sommelier Claire R.", notes: "Welcome toast with vintage Franciacorta. Dietary notes: 2 gluten-free preparations noted." }
      ],
      operationalBays: [
        { name: "Hearth Station 1", vehicleOrJob: "Prime Bistecca Fiorentina (Wood Grill)", status: "Resting to Medium Rare", eta: "6 min" },
        { name: "Pasta Lab Counter", vehicleOrJob: "Tagliatelle al Tartufo", status: "Glazing in Brown Butter", eta: "2 min" },
        { name: "Main Dining Room", vehicleOrJob: "Evening Service (Floor Active)", status: "92% Capacity", eta: "Walk-ins Welcome" }
      ],
      pillars: [
        { title: "100% Scratch Artisan Kitchen", subtitle: "Pasta rolled fresh every single morning", desc: "We use organic stone-milled semolina imported directly from Altamura, Italy, and fresh pasture-raised eggs from local Hudson Valley farms.", stat: "Handmade Daily" },
        { title: "2,000-Bottle Biodynamic Cellar", subtitle: "Curated small estate European vintages", desc: "Recognized by Wine Spectator for rare indigenous Italian varietals, low-intervention natural wines, and museum library selections.", stat: "Wine Spectator Award" },
        { title: "White Oak Wood-Fired Hearth", subtitle: "Cooking over open embers at 800 degrees", desc: "No gas shortcuts. Every cut of meat, whole Mediterranean sea bass, and vegetable is kissed by natural hardwood embers.", stat: "800° Hardwood Hearth" }
      ],
      galleryPhotos: [
        { url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80", title: "Live White Oak Hardwood Hearth", subtitle: "800-degree open flame Tuscan wood grilling" },
        { url: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80", title: "Hand-Rolled Egg Pasta Laboratory", subtitle: "Bronze-die extruded tagliatelle and ravioli" },
        { url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80", title: "2,000-Bottle Climate-Controlled Cellar", subtitle: "Exclusive library vintages & Barolo reserves" },
        { url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80", title: "Florentine Bone-In Prime Bistecca", subtitle: "45-day dry-aged heritage beef over sea salt" },
        { url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80", title: "Main Dining Room Architecture", subtitle: "Historic exposed brick & ambient candlelight" },
        { url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80", title: "Artisanal Amaro & Espresso Digestif Bar", subtitle: "Vintage Italian spirits and house botanical blends" }
      ],
      reviews: [
        { author: "Dominic S.", neighborhood: "West Village", tag: "Anniversary Dinner", rating: 5, comment: "The best handmade pasta in New York City, bar none. The wild boar pappardelle has unmatched depth of flavor, and the staff treated us like old family friends. Unforgettable.", cost: "Chef Tasting Experience", avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80" },
        { author: "Evelyn K.", neighborhood: "SoHo", tag: "Private Cellar Event", rating: 5, comment: "Hosted our firm's annual partners dinner in the private cellar room. The sommelier paired every course masterfully, and the dry-aged Bistecca was cooked to absolute perfection.", cost: "Flawless Execution", avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" }
      ],
      transitInfo: {
        headline: "Located in the Historic Dining District with Valet & Subway Access",
        subway: "Prince St (N, R, W) or Spring St (C, E, 6) stations within 3-minute walking distance",
        highway: "Valet parking service available curbside starting at 5:00 PM nightly",
        hours: "Dinner: Tues–Sun 5:00 PM – 11:00 PM | Weekend Brunch: Sat & Sun 11:00 AM – 3:00 PM",
        keyDrop: "Online table reservations open 30 days in advance via OpenTable or our VIP Portal."
      },
      legalNotice: "NYC Department of Health 'Grade A' Certified Kitchen. Food allergies and celiac dietary restrictions strictly accommodated with designated prep surfaces.",
      heroPhotos: [
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
      ]
    };
  }

  // 4. EMERGENCY PLUMBING & HVAC
  if (p.includes("plumb") || p.includes("hvac") || p.includes("pipe") || p.includes("drain") || p.includes("air condition") || p.includes("heater") || p.includes("furnace")) {
    const brand = detectedBrand || "Metro Flow Plumbing & Mechanical";
    return {
      category: "Licensed Master Plumbing & Emergency Mechanical",
      defaultBrand: brand,
      tagline: "Licensed Master Plumber • 45-Minute Emergency Rapid Dispatch",
      heroHeadline: "Rapid Master Plumbing & Precision Drain Solutions",
      heroSubtitle: "Camera pipe diagnostics, trenchless sewer repairs, zero-damage water leak detection, and flat upfront pricing.",
      credentialBadge: "State Licensed Master Plumber #LMP-58921 • Fully Bonded & Insured",
      emergencyHotlineLabel: "24/7 Rapid Leak Hotline",
      emergencyPhone: "(888) 555-FLOW",
      phone: businessData?.phone || "(888) 555-7586",
      address: businessData?.address || `Rapid Dispatch Centers Across ${detectedLocation}`,
      colors: {
        primary: "#0284C7",
        secondary: "#0F172A",
        background: "#080D1A",
        text: "#F8FAFC",
        accent: "#10B981"
      },
      fonts: {
        heading: "Space Grotesk",
        body: "Inter"
      },
      operationalBadge: "8 Fully Stocked Trucks On The Road • Average Arrival: 35 Mins",
      estimatorTitle: "Upfront Plumbing & Drain Replacement Calculator",
      estimatorSubtitle: "Transparent flat-rate pricing. No hourly padding or surprise overtime fees.",
      estimatorParam1Label: "Service Requirement",
      estimatorParam1Options: ["Emergency Drain Clearing / Backup", "Tankless Water Heater Installation", "Hydro-Jetting Sewer Mainline", "Burst Pipe & Whole-House Repipe"],
      estimatorParam2Label: "Property Type",
      estimatorParam2Options: ["Residential Single Family Home", "High-Rise Apartment / Condo", "Commercial Kitchen / Restaurant", "Multi-Family Brownstone"],
      services: [
        { id: "srv-drain", name: "High-Pressure Hydro-Jetting & Drain Rooter", category: "Drains", price: 285, turnaround: "45 Mins", symptoms: ["Gurgling sink", "Standing water in tub", "Foul sewer smell"], description: "High-pressure 4,000 PSI water jetting scours away grease, roots, and mineral scale to restore full pipe diameter.", imageUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-waterheater", name: "Navien Tankless High-Efficiency Water Heater", category: "Water Heaters", price: 2450, turnaround: "Same Day", symptoms: ["No hot water", "Rusty water", "Leaking bottom tank"], description: "Removal of outdated 50-gallon tank, professional gas line and venting installation, and unlimited endless hot water.", imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80" },
        { id: "srv-camera", name: "HD Optical Sewer Camera Inspection & Locator", category: "Diagnostics", price: 165, turnaround: "30 Mins", symptoms: ["Repeated backups", "Lawn sinkhole", "Pre-purchase check"], description: "Color self-leveling fiber optic camera scan with digital radio sonde locator pinpointing exact break depth and location.", imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" }
      ],
      demoTickets: [
        { id: "PLM-3391", client: "Anthony Russo", subject: "Mainline Sewer Root Blockage", status: "Hydro-Jetting In Progress", step: 3, tech: "Dave B. (Master Plumber #41)", notes: "Cleared 45ft clay pipe obstruction. Running confirmation camera scan to verify full clear." },
        { id: "PLM-1102", client: "Elena Vance", subject: "Burst Pipe Under Kitchen Sink", status: "Water Shut Off & PEX Replacement", step: 4, tech: "Samir K.", notes: "Replaced damaged copper pipe with flexible PEX-A expansion fittings. Pressurized to 65 PSI." }
      ],
      operationalBays: [
        { name: "Truck 1 (Rapid Midtown)", vehicleOrJob: "Restaurant Mainline Grease Trap", status: "En Route (ETA 8 min)", eta: "8 min" },
        { name: "Truck 3 (Residential South)", vehicleOrJob: "Navien Tankless Water Heater Install", status: "Soldering Gas Vent Line", eta: "1.5 hrs" },
        { name: "Truck 7 (Emergency North)", vehicleOrJob: "Basement Sump Pump Failure", status: "Installing Dual Battery Backup", eta: "45 min" }
      ],
      pillars: [
        { title: "No-Surprise Flat Rate Pricing", subtitle: "Quote is the final price, period", desc: "You approve the exact dollar amount in writing before a single wrench touches a pipe. No hidden travel fees or weekend markups.", stat: "100% Upfront Pricing" },
        { title: "45-Minute Emergency Response", subtitle: "Dispatched direct from our GPS mobile fleet", desc: "Equipped with state-of-the-art parts inventory on wheels, we solve 94% of plumbing emergencies on the initial visit.", stat: "< 45 Min Dispatch" },
        { title: "10-Year Workmanship Guarantee", subtitle: "Built to exceed all city plumbing codes", desc: "Our licensed master plumbers stand behind all repiping, sewer lines, and installations with an industry-leading warranty.", stat: "10-Yr Guarantee" }
      ],
      galleryPhotos: [
        { url: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80", title: "4,000 PSI Industrial Hydro-Jetting Rig", subtitle: "Scouring heavy grease and invasive root intrusions" },
        { url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80", title: "Navien Condensing Tankless Installation", subtitle: "High-efficiency endless continuous hot water" },
        { url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80", title: "Self-Leveling HD Sewer Camera System", subtitle: "Fiber-optic pipeline internal video mapping" },
        { url: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=800&q=80", title: "Rigid PEX-A Expansion Repiping", subtitle: "Lead-free zero corrosion domestic plumbing" },
        { url: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80", title: "Commercial Grease Trap Interceptor", subtitle: "City code compliance for commercial restaurants" },
        { url: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=800&q=80", title: "Fully Outfitted Mobile Response Fleet", subtitle: "800+ brass valves, pumps, and tools on wheels" }
      ],
      reviews: [
        { author: "Michael P.", neighborhood: "Downtown Waterfront", tag: "Emergency Pipe Burst", rating: 5, comment: "Woke up at 2 AM on a Sunday to water gushing through our ceiling. Metro Flow had an emergency master plumber at our door in 32 minutes. Shut off the main, repaired the split pipe, and saved our hardwood floors.", cost: "Arrived in 32 Mins", avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80" },
        { author: "Linda W.", neighborhood: "Parkway Ridge", tag: "Tankless Water Heater", rating: 5, comment: "Replaced our leaking 15-year-old tank with a high-efficiency Navien tankless system. The crew laid down clean floor runners, finished in 4 hours, and we never run out of hot water.", cost: "Endless Hot Water", avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80" }
      ],
      transitInfo: {
        headline: "GPS-Tracked Mobile Fleet Ready for Instant Citywide Deployment",
        subway: "Dispatched from strategically located hubs across metropolitan boroughs",
        highway: "Emergency vans stocked with 800+ OEM replacement valves, pipes, and fittings",
        hours: "Standard Hours: Mon–Sat 7:00 AM – 7:00 PM | Emergency Flood & Drain Hotline: 24/7/365",
        keyDrop: "Contactless digital approvals and real-time technician GPS tracking sent directly to your smartphone."
      },
      legalNotice: "Department of Buildings Licensed Master Plumber #LMP-58921. Backflow Prevention Certified Tester. EPA Lead-Safe Certified. Fully Insured for $5,000,000.",
      heroPhotos: [
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80"
      ]
    };
  }

  // 5. UNIVERSAL DEFAULT (MEDSPA, LEGAL, FITNESS, PET CARE, CONSULTING, SAAS, ANY PROMPT)
  const brand = detectedBrand || "Lumina Premier Experience";
  return {
    category: "Professional Services & Bespoke Client Solutions",
    defaultBrand: brand,
    tagline: "Industry-Leading Expertise • Certified Specialists • Tailored Results",
    heroHeadline: "Elevating Standards with Uncompromising Precision & Craft",
    heroSubtitle: "Experience modern excellence backed by certified industry leaders, transparent transparent deliverables, and dedicated personalized care.",
    credentialBadge: "Board Certified & Accredited Practice • Top 1% Client Satisfaction Rating",
    emergencyHotlineLabel: "Priority Client Concierge",
    emergencyPhone: "(800) 555-0199",
    phone: businessData?.phone || "(800) 555-0100",
    address: businessData?.address || `Prime Location in ${detectedLocation}`,
    colors: {
      primary: "#6366F1",
      secondary: "#0F172A",
      background: "#090D16",
      text: "#F8FAFC",
      accent: "#EC4899"
    },
    fonts: {
      heading: "Outfit",
      body: "Inter"
    },
    operationalBadge: "Now Accepting New Consultations • Fast-Track Availability",
    estimatorTitle: "Interactive Service Scope & Investment Estimator",
    estimatorSubtitle: "Customize your package requirements for transparent timelines and estimated investment tiers.",
    estimatorParam1Label: "Engagement Scope",
    estimatorParam1Options: ["Core Comprehensive Program", "Advanced Targeted Solution", "Executive / VIP Full-Service", "Custom Tailored Enterprise"],
    estimatorParam2Label: "Client Objective",
    estimatorParam2Options: ["Immediate Rapid Turnaround", "Long-Term Ongoing Partnership", "Specialized Diagnostic Audit", "Turnkey End-to-End Delivery"],
    services: [
      { id: "srv-signature", name: "Signature Comprehensive Consultation & Assessment", category: "Core Services", price: 295, turnaround: "60 Mins", symptoms: ["Initial consultation", "Expert evaluation"], description: "In-depth discovery diagnostic, objective benchmarks, personalized roadmap, and dedicated specialist review.", imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" },
      { id: "srv-advanced", name: "Advanced Tier Clinical / Professional Implementation", category: "Specialty", price: 850, turnaround: "Same Week", symptoms: ["High-impact transformation", "Accelerated results"], description: "Full execution program leveraging proprietary methodologies, premium materials, and priority scheduling.", imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" },
      { id: "srv-maintenance", name: "Quarterly Performance & Maintenance Retainer", category: "Ongoing", price: 420, turnaround: "Continuous", symptoms: ["Sustained excellence", "Preventative oversight"], description: "Regular optimization reviews, direct private hotline access, and priority emergency response accommodations.", imageUrl: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80" }
    ],
    demoTickets: [
      { id: "LUM-9142", client: "Jordan Vance", subject: "Comprehensive Strategy Session", status: "Action Plan Finalized & Delivered", step: 4, tech: "Director of Client Success", notes: "Audit complete. Deliverables compiled with high-priority recommendations ready in client portal." },
      { id: "LUM-5081", client: "Maya Lin", subject: "Bespoke Implementation Program", status: "Active Execution Phase", step: 2, tech: "Senior Lead Specialist", notes: "Milestone 1 successfully reached ahead of projected timeline." }
    ],
    operationalBays: [
      { name: "Consultation Suite A", vehicleOrJob: "Executive Client Strategy Session", status: "Active Session", eta: "25 min" },
      { name: "Specialty Suite B", vehicleOrJob: "Advanced Diagnostic Assessment", status: "Reviewing Data", eta: "10 min" },
      { name: "Digital Portal Hub", vehicleOrJob: "Client Telemetry & Report Sync", status: "All Systems Operational", eta: "Instant" }
    ],
    pillars: [
      { title: "Verified Evidence-Based Excellence", subtitle: "Methods grounded in proven measurable data", desc: "We adhere strictly to certified gold-standard protocols designed to eliminate guesswork and guarantee superior outcomes.", stat: "99.4% Success Rate" },
      { title: "White-Glove Dedicated Concierge", subtitle: "Direct access to senior partners and specialists", desc: "No junior handoffs or convoluted bureaucracy. You are paired with a dedicated lead who knows every nuance of your goals.", stat: "Dedicated Direct Lead" },
      { title: "Ironclad Satisfaction Guarantee", subtitle: "Committed to exceeding your highest expectations", desc: "If you are not completely thrilled with the thoroughness and quality of our work, we will make it right at our expense.", stat: "100% Satisfaction Guarantee" }
    ],
    galleryPhotos: [
      { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", title: "Executive Consultation & Briefing Suite", subtitle: "Equipped with encrypted collaborative displays" },
      { url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80", title: "Modern Clinical & Innovation Center", subtitle: "Acoustically isolated private consultation rooms" },
      { url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80", title: "Client Strategy & Strategy Studio", subtitle: "Whiteboard ideation & benchmark review decks" },
      { url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80", title: "Digital Analytics & Telemetry Hub", subtitle: "Real-time client progress and KPI tracking" },
      { url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80", title: "Executive Lounge & Conference Wing", subtitle: "Dedicated client partner amenities and workspace" },
      { url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", title: "Specialist Delivery & QA Workshop", subtitle: "Multidisciplinary team alignment and peer review" }
    ],
    reviews: [
      { author: "Eleanor S.", neighborhood: "Metro District", tag: "Signature Program", rating: 5, comment: "The level of attention to detail and professionalism is truly second to none. They anticipated every question, delivered results ahead of schedule, and made the entire process completely seamless.", cost: "Exceeded Expectations", avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80" },
      { author: "Marcus B.", neighborhood: "Financial Corridor", tag: "Advanced Strategy", rating: 5, comment: "An absolute masterclass in service and execution. Transparent pricing, clear milestones, and tangible results from day one.", cost: "Highly Recommended", avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80" }
    ],
    transitInfo: {
      headline: "Centrally Situated with Private Parking & Express Transit Connections",
      subway: "Located near all major rapid transit hubs and express lines",
      highway: "Convenient highway access with reserved client parking suites",
      hours: "Mon–Fri: 8:00 AM – 6:00 PM | Saturday by Appointment | 24/7 Digital Concierge",
      keyDrop: "Online consultations, encrypted file vaults, and instant appointment booking available 24/7."
    },
    legalNotice: "Fully Licensed, Accredited, and Insured Practice. Compliant with all state regulatory statutes and strict client confidentiality standards.",
    heroPhotos: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
    ]
  };
}

/**
 * Renders the production-grade standalone 100vh HTML bundle containing all 10 interactive systems
 */
function renderProductionStandaloneHtml(cfg: DomainConfig): string {
  const servicesJson = JSON.stringify(cfg.services);
  const ticketsJson = JSON.stringify(cfg.demoTickets);

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${cfg.defaultBrand} | ${cfg.tagline}</title>
  <meta name="description" content="${cfg.heroSubtitle}">
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Space+Grotesk:wght@500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: ${cfg.colors.primary};
      --accent: ${cfg.colors.accent};
      --bg: ${cfg.colors.background};
    }
    body {
      font-family: '${cfg.fonts.body}', sans-serif;
      background-color: ${cfg.colors.background};
      color: ${cfg.colors.text};
    }
    h1, h2, h3, h4, .font-heading {
      font-family: '${cfg.fonts.heading}', sans-serif;
    }
    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.15);
      border-radius: 9999px;
    }
  </style>
</head>
<body class="antialiased selection:bg-sky-500 selection:text-white">

  <!-- 1. TOP STATUS & REGULATORY CREDENTIAL BANNER -->
  <aside class="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-300 py-2.5 px-4 sm:px-6 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
    <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-2 flex-wrap">
        <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold tracking-wide">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          ${cfg.credentialBadge}
        </span>
        <span class="hidden md:inline text-slate-500">|</span>
        <span class="hidden md:inline text-slate-400 font-medium">📍 ${cfg.address}</span>
      </div>
      <div class="flex items-center gap-3">
        <a href="#tracker" class="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 font-semibold transition-colors">
          <span class="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
          Live Tracker
        </a>
        <a href="tel:${cfg.emergencyPhone.replace(/\D/g, '')}" class="inline-flex items-center gap-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-lg font-bold transition-all">
          🚨 ${cfg.emergencyHotlineLabel}: ${cfg.emergencyPhone}
        </a>
      </div>
    </div>
  </aside>

  <!-- 2. NAVIGATION BAR -->
  <header class="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-lg sticky top-[37px] z-40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
      <a href="#" class="flex items-center gap-3 group">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
          ${cfg.defaultBrand.charAt(0)}
        </div>
        <div>
          <span class="font-heading font-extrabold text-lg sm:text-xl text-white tracking-tight">${cfg.defaultBrand}</span>
          <span class="block text-[10px] text-slate-400 font-medium uppercase tracking-widest">${cfg.category}</span>
        </div>
      </a>

      <nav class="hidden lg:flex items-center gap-8 text-xs font-semibold text-slate-300 uppercase tracking-wider">
        <a href="#services" class="hover:text-sky-400 transition-colors">Services</a>
        <a href="#gallery" class="hover:text-sky-400 transition-colors">Showcase</a>
        <a href="#estimator" class="hover:text-sky-400 transition-colors">Cost Estimator</a>
        <a href="#tracker" class="hover:text-sky-400 transition-colors">Live Tracker</a>
        <a href="#pillars" class="hover:text-sky-400 transition-colors">Why Us</a>
        <a href="#reviews" class="hover:text-sky-400 transition-colors">Reviews</a>
        <a href="#location" class="hover:text-sky-400 transition-colors">Directions</a>
      </nav>

      <div class="flex items-center gap-2 sm:gap-3">
        <a href="tel:${cfg.phone.replace(/\D/g, '')}" class="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white font-semibold">
          📞 ${cfg.phone}
        </a>
        <button onclick="openBookingModal()" class="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-lg shadow-sky-500/20 transition-all transform hover:-translate-y-0.5 cursor-pointer">
          Book Appointment
        </button>
        <button onclick="toggleMobileNav()" class="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors" aria-label="Toggle menu">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
      </div>
    </div>
    <!-- Mobile Navigation Drawer -->
    <div id="mobile-nav-drawer" class="hidden lg:hidden border-t border-slate-800 bg-slate-900/95 backdrop-blur-xl px-4 py-4 flex flex-col gap-2">
      <a href="#services" onclick="toggleMobileNav()" class="text-xs font-semibold text-slate-200 hover:text-sky-400 py-2 border-b border-slate-800/60">Services</a>
      <a href="#gallery" onclick="toggleMobileNav()" class="text-xs font-semibold text-slate-200 hover:text-sky-400 py-2 border-b border-slate-800/60">Showcase Gallery</a>
      <a href="#estimator" onclick="toggleMobileNav()" class="text-xs font-semibold text-slate-200 hover:text-sky-400 py-2 border-b border-slate-800/60">Cost Estimator</a>
      <a href="#tracker" onclick="toggleMobileNav()" class="text-xs font-semibold text-slate-200 hover:text-sky-400 py-2 border-b border-slate-800/60">Live Status Tracker</a>
      <a href="#pillars" onclick="toggleMobileNav()" class="text-xs font-semibold text-slate-200 hover:text-sky-400 py-2 border-b border-slate-800/60">Why Choose Us</a>
      <a href="#reviews" onclick="toggleMobileNav()" class="text-xs font-semibold text-slate-200 hover:text-sky-400 py-2 border-b border-slate-800/60">Client Reviews</a>
      <a href="#location" onclick="toggleMobileNav()" class="text-xs font-semibold text-slate-200 hover:text-sky-400 py-2">Directions & Contact</a>
      <button onclick="toggleMobileNav(); openBookingModal();" class="mt-2 w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl shadow-lg">
        Book Appointment
      </button>
    </div>
  </header>

  <!-- 3. HERO SECTION (100VH IMPACT) -->
  <section class="min-h-[85vh] relative flex items-center justify-center overflow-hidden py-16 px-4 sm:px-6">
    <div class="absolute inset-0 z-0 opacity-20 pointer-events-none">
      <img src="${cfg.heroPhotos[0] || 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80'}" alt="Workshop Background" class="w-full h-full object-cover">
      <div class="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950"></div>
    </div>

    <div class="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-12 gap-12 items-center">
      <div class="lg:col-span-7 flex flex-col gap-6 text-left">
        <div class="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/30 text-sky-400 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide w-fit">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          ${cfg.operationalBadge}
        </div>

        <h1 class="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
          ${cfg.heroHeadline}
        </h1>

        <p class="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
          ${cfg.heroSubtitle}
        </p>

        <div class="flex flex-wrap items-center gap-4 pt-2">
          <button onclick="openBookingModal()" class="bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-sm uppercase tracking-wider px-6 py-4 rounded-xl shadow-xl shadow-sky-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer">
            Reserve Appointment Online →
          </button>
          <a href="#estimator" class="bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm px-6 py-4 rounded-xl border border-slate-700 transition-all">
            Calculate Estimate
          </a>
        </div>

        <div class="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
          <div>
            <div class="text-2xl sm:text-3xl font-extrabold text-white">Direct</div>
            <div class="text-[11px] text-slate-400 font-medium mt-0.5">Local Owner Contact</div>
          </div>
          <div>
            <div class="text-2xl sm:text-3xl font-extrabold text-sky-400">100%</div>
            <div class="text-[11px] text-slate-400 font-medium mt-0.5">Written Quote Guarantee</div>
          </div>
          <div>
            <div class="text-2xl sm:text-3xl font-extrabold text-emerald-400">Same Day</div>
            <div class="text-[11px] text-slate-400 font-medium mt-0.5">Rapid Turnaround</div>
          </div>
        </div>
      </div>

      <!-- Hero Interactive Status Card -->
      <div class="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl relative">
        <div class="flex items-center justify-between pb-4 border-b border-slate-800">
          <div class="flex items-center gap-2.5">
            <span class="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
            <span class="font-heading font-bold text-sm text-white">Active Shop Floor Bays</span>
          </div>
          <span class="text-[11px] text-slate-400 font-mono">LIVE TELEMETRY</span>
        </div>

        <div class="flex flex-col gap-3 py-4">
          ${cfg.operationalBays.slice(0, 4).map(bay => `
            <div class="bg-slate-950/80 border border-slate-800/70 p-3 rounded-xl flex items-center justify-between text-xs">
              <div class="flex flex-col gap-0.5">
                <span class="font-bold text-slate-200">${bay.name}</span>
                <span class="text-slate-400 text-[11px]">${bay.vehicleOrJob}</span>
              </div>
              <div class="text-right">
                <span class="px-2 py-0.5 rounded text-[10px] font-bold ${bay.status.includes('Ready') ? 'bg-emerald-500/20 text-emerald-400' : 'bg-sky-500/20 text-sky-400'}">${bay.status}</span>
                <div class="text-[10px] text-slate-500 mt-0.5 font-mono">ETA: ${bay.eta}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <button onclick="scrollToSection('tracker')" class="w-full bg-slate-800 hover:bg-slate-750 text-sky-400 text-xs font-bold py-2.5 rounded-xl border border-slate-700 transition-all text-center">
          Open Live Repair & Ticket Tracker →
        </button>
      </div>
    </div>
  </section>

  <!-- 4. SERVICES CATALOG WITH SYMPTOM CHECKLIST -->
  <section id="services" class="py-20 px-4 sm:px-6 bg-slate-900/40 border-t border-slate-800">
    <div class="max-w-7xl mx-auto flex flex-col gap-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span class="text-sky-400 text-xs font-extrabold uppercase tracking-widest">Full Service Diagnostic Center</span>
          <h2 class="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-1">
            Certified Services & Transparent Pricing
          </h2>
        </div>
        <p class="text-slate-400 text-xs sm:text-sm max-w-md">
          Zero hidden fees. Every service includes full computerized scans, high-resolution diagnostic proof, and written itemized quotes.
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${cfg.services.map(srv => `
          <div class="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl flex flex-col justify-between transition-all group overflow-hidden shadow-lg">
            ${srv.imageUrl ? `
              <div class="relative h-44 w-full overflow-hidden bg-slate-950">
                <img src="${srv.imageUrl}" alt="${srv.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy"/>
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
                <div class="absolute top-3 left-3">
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-sky-400 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-sky-500/30">
                    ${srv.category}
                  </span>
                </div>
                <div class="absolute bottom-2 right-3">
                  <span class="font-heading font-extrabold text-xl text-white drop-shadow-md">
                    $${srv.price}
                  </span>
                </div>
              </div>
            ` : ''}
            <div class="p-6 flex flex-col gap-3 flex-grow justify-between">
              <div>
                ${!srv.imageUrl ? `
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-[10px] font-extrabold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-md border border-sky-500/20">
                      ${srv.category}
                    </span>
                    <span class="font-heading font-extrabold text-xl text-white">
                      $${srv.price}
                    </span>
                  </div>
                ` : ''}
                <h3 class="font-heading font-bold text-lg text-white group-hover:text-sky-300 transition-colors">
                  ${srv.name}
                </h3>
                <p class="text-slate-400 text-xs leading-relaxed mt-2">
                  ${srv.description}
                </p>

                <div class="pt-3">
                  <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Common Symptoms / Triggers:</span>
                  <div class="flex flex-wrap gap-1.5">
                    ${srv.symptoms.map(sym => `
                      <span class="text-[10px] bg-slate-800/90 text-slate-300 px-2 py-0.5 rounded border border-slate-700/50">
                        ⚠️ ${sym}
                      </span>
                    `).join('')}
                  </div>
                </div>
              </div>

              <div class="pt-5 mt-4 border-t border-slate-800 flex items-center justify-between">
                <span class="text-[11px] text-slate-400 font-mono">⏱️ ~${srv.turnaround}</span>
                <button onclick="bookSpecificService('${srv.name}', ${srv.price})" class="text-xs font-bold text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer">
                  Book This Service →
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 5. INTERACTIVE COST & ESTIMATE ENGINE -->
  <section id="estimator" class="py-20 px-4 sm:px-6 bg-slate-950 border-t border-slate-800">
    <div class="max-w-5xl mx-auto bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-8 sm:p-12 rounded-3xl shadow-2xl">
      <div class="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-10">
        <span class="text-amber-400 text-xs font-extrabold uppercase tracking-widest">Digital Calculation Engine</span>
        <h2 class="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          ${cfg.estimatorTitle}
        </h2>
        <p class="text-slate-400 text-xs sm:text-sm">
          ${cfg.estimatorSubtitle}
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label class="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wider">
            ${cfg.estimatorParam1Label}
          </label>
          <select id="est-param-1" onchange="calculateLiveEstimate()" class="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500">
            ${cfg.estimatorParam1Options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
          </select>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wider">
            ${cfg.estimatorParam2Label}
          </label>
          <select id="est-param-2" onchange="calculateLiveEstimate()" class="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500">
            ${cfg.estimatorParam2Options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="mb-8">
        <label class="block text-xs font-bold text-slate-300 mb-3 uppercase tracking-wider">
          Select Desired Services & Diagnostic Procedures:
        </label>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${cfg.services.map((srv, idx) => `
            <label class="flex items-start gap-3 p-3 bg-slate-900/80 border border-slate-800 rounded-xl cursor-pointer hover:border-slate-700 transition-colors">
              <input type="checkbox" name="est-service" value="${srv.price}" data-name="${srv.name}" onchange="calculateLiveEstimate()" ${idx === 0 || idx === 1 ? 'checked' : ''} class="mt-1 w-4 h-4 text-sky-500 bg-slate-800 border-slate-700 rounded focus:ring-sky-400">
              <div class="text-xs">
                <span class="font-bold text-white block">${srv.name}</span>
                <span class="text-slate-400 font-mono">$${srv.price} • ${srv.turnaround}</span>
              </div>
            </label>
          `).join('')}
        </div>
      </div>

      <!-- Live Calculated Summary Card -->
      <div class="bg-slate-900 border border-sky-500/30 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span class="text-[11px] text-slate-400 uppercase tracking-widest font-mono">Estimated Investment Total</span>
          <div class="flex items-baseline gap-2 mt-1">
            <span id="est-total-display" class="font-heading font-extrabold text-4xl text-sky-400">$357</span>
            <span class="text-xs text-slate-400 font-medium">Parts & Certified Labor Included</span>
          </div>
          <span id="est-time-display" class="text-xs text-emerald-400 font-medium mt-1 block">⏱️ Estimated Completion: Same-Day Service</span>
        </div>

        <button onclick="scheduleWithEstimate()" class="bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-xl shadow-sky-500/25 transition-all whitespace-nowrap cursor-pointer">
          Schedule With This Estimate →
        </button>
      </div>
    </div>
  </section>

  <!-- 6. LIVE SHOP FLOOR BAY MONITOR & TICKET TRACKER -->
  <section id="tracker" class="py-20 px-4 sm:px-6 bg-slate-900/60 border-t border-slate-800">
    <div class="max-w-5xl mx-auto flex flex-col gap-10">
      <div class="text-center max-w-2xl mx-auto flex flex-col gap-2">
        <span class="text-emerald-400 text-xs font-extrabold uppercase tracking-widest">Real-Time Telemetry</span>
        <h2 class="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          Live Vehicle & Order Tracking Portal
        </h2>
        <p class="text-slate-400 text-xs sm:text-sm">
          Enter your Ticket ID or License Plate to inspect live technician milestone notes, diagnostic photos, and completed stages.
        </p>
      </div>

      <!-- Tracker Search & Demo Bar -->
      <div class="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl flex flex-col gap-4">
        <div class="flex flex-col sm:flex-row gap-3">
          <input id="tracker-input" type="text" placeholder="Enter Ticket Number (e.g. DLP-8421) or Plate" value="${cfg.demoTickets[0]?.id || ''}" class="flex-1 bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 font-mono uppercase">
          <button onclick="searchTracker()" class="bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all cursor-pointer">
            Track Vehicle
          </button>
        </div>

        <div class="flex items-center gap-2 flex-wrap text-xs text-slate-400">
          <span class="font-medium">Click to inspect active demo tickets:</span>
          ${cfg.demoTickets.map(t => `
            <button onclick="loadDemoTicket('${t.id}')" class="bg-slate-800 hover:bg-slate-700 text-sky-400 font-mono px-2.5 py-1 rounded-lg border border-slate-700 cursor-pointer">
              ${t.id} (${t.subject.split(' ')[0]})
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Active Ticket Result Container -->
      <div id="tracker-result" class="bg-slate-950 border border-slate-800 p-8 rounded-3xl shadow-2xl">
        <!-- Injected via JavaScript -->
      </div>
    </div>
  </section>

  <!-- 7. OPERATIONAL SPECIALTY PILLARS -->
  <section id="pillars" class="py-20 px-4 sm:px-6 bg-slate-950 border-t border-slate-800">
    <div class="max-w-7xl mx-auto flex flex-col gap-12">
      <div class="text-center max-w-2xl mx-auto">
        <span class="text-sky-400 text-xs font-extrabold uppercase tracking-widest">Built for Metropolitan Excellence</span>
        <h2 class="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-1">
          Engineered Around Local Realities
        </h2>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${cfg.pillars.map(p => `
          <div class="bg-slate-900/70 border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <span class="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest block mb-2 font-mono">
                ${p.stat}
              </span>
              <h3 class="font-heading font-bold text-xl text-white mb-1">
                ${p.title}
              </h3>
              <div class="text-xs text-sky-400 font-medium mb-3">
                ${p.subtitle}
              </div>
              <p class="text-slate-400 text-xs leading-relaxed">
                ${p.desc}
              </p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 7.5 VISUAL GALLERY & FACILITY SHOWCASE -->
  ${cfg.galleryPhotos && cfg.galleryPhotos.length > 0 ? `
  <section id="gallery" class="py-20 px-4 sm:px-6 bg-slate-950 border-t border-slate-800">
    <div class="max-w-7xl mx-auto flex flex-col gap-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span class="text-sky-400 text-xs font-extrabold uppercase tracking-widest">Visual Facility & Work Showcase</span>
          <h2 class="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-1">
            Behind the Craft & Equipment
          </h2>
        </div>
        <p class="text-slate-400 text-xs sm:text-sm max-w-md">
          Explore our certified diagnostic bays, precision tools, OEM components, and spotless customer facilities.
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        ${cfg.galleryPhotos.map(photo => `
          <div class="group relative bg-slate-900 border border-slate-800 hover:border-sky-500/50 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 flex flex-col">
            <div class="h-56 overflow-hidden relative bg-slate-950">
              <img src="${photo.url}" alt="${photo.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy"/>
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
            </div>
            <div class="p-5 flex flex-col gap-1 bg-slate-900/95 flex-grow justify-between">
              <div>
                <h4 class="font-heading font-bold text-base text-white group-hover:text-sky-300 transition-colors">${photo.title}</h4>
                <p class="text-xs text-slate-400 mt-1">${photo.subtitle}</p>
              </div>
              <div class="pt-3 mt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-sky-400 font-semibold">
                <span>Verified Facility Asset</span>
                <span>HD Resolution ↗</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  ` : ''}

  <!-- 8. VERIFIED NEIGHBORHOOD REVIEWS -->
  <section id="reviews" class="py-20 px-4 sm:px-6 bg-slate-900/40 border-t border-slate-800">
    <div class="max-w-7xl mx-auto flex flex-col gap-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span class="text-emerald-400 text-xs font-extrabold uppercase tracking-widest">Verified Client Feedback</span>
          <h2 class="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-1">
            Endorsed by Metropolitan Drivers
          </h2>
        </div>
        <div class="text-right">
          <div class="text-2xl font-extrabold text-white">Local Reviews</div>
          <div class="text-xs text-slate-400">Connect Google Business Profile</div>
        </div>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${cfg.reviews.map(r => `
          <div class="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between shadow-md">
            <div>
              <div class="flex items-center justify-between mb-3">
                <div class="flex text-amber-400 text-sm">★★★★★</div>
                <span class="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  ${r.cost}
                </span>
              </div>
              <p class="text-slate-300 text-xs leading-relaxed italic mb-4">
                "${r.comment}"
              </p>
            </div>

            <div class="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
              <div class="flex items-center gap-2.5">
                ${r.avatarUrl ? `
                  <img src="${r.avatarUrl}" alt="${r.author}" class="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0" loading="lazy"/>
                ` : `
                  <div class="w-9 h-9 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-xs shrink-0">
                    ${r.author.charAt(0)}
                  </div>
                `}
                <div>
                  <span class="font-bold text-white block">${r.author}</span>
                  <span class="text-slate-400 text-[11px]">${r.neighborhood}</span>
                </div>
              </div>
              <span class="text-[10px] text-sky-400 bg-slate-800 px-2 py-1 rounded">
                ${r.tag}
              </span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 9. TRANSIT PROXIMITY & LOCATION ACCESS -->
  <section id="location" class="py-20 px-4 sm:px-6 bg-slate-950 border-t border-slate-800">
    <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
      <div>
        <span class="text-sky-400 text-xs font-extrabold uppercase tracking-widest">Rapid Commuter Transit</span>
        <h2 class="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-1 mb-4">
          ${cfg.transitInfo.headline}
        </h2>
        
        <div class="flex flex-col gap-4 text-xs text-slate-300">
          <div class="p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-start gap-3">
            <span class="text-lg">🚇</span>
            <div>
              <span class="font-bold text-white block text-sm">Subway Transit:</span>
              <span>${cfg.transitInfo.subway}</span>
            </div>
          </div>

          <div class="p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-start gap-3">
            <span class="text-lg">🚗</span>
            <div>
              <span class="font-bold text-white block text-sm">Highway & Bridge Access:</span>
              <span>${cfg.transitInfo.highway}</span>
            </div>
          </div>

          <div class="p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-start gap-3">
            <span class="text-lg">🕒</span>
            <div>
              <span class="font-bold text-white block text-sm">Facility Operating Hours:</span>
              <span>${cfg.transitInfo.hours}</span>
            </div>
          </div>

          <div class="p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-start gap-3">
            <span class="text-lg">🔑</span>
            <div>
              <span class="font-bold text-white block text-sm">24/7 Secured Key Drop Safe:</span>
              <span>${cfg.transitInfo.keyDrop}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Facility Map & Dispatch View Card -->
      <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
        <div class="aspect-video bg-slate-950 rounded-2xl relative overflow-hidden border border-slate-800 flex items-center justify-center text-center p-6">
          <div class="absolute inset-0 opacity-40">
            <img src="${cfg.heroPhotos[1] || cfg.heroPhotos[0]}" alt="Facility Location" class="w-full h-full object-cover">
          </div>
          <div class="relative z-10 bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl border border-slate-700 max-w-sm">
            <div class="text-2xl mb-1">📍</div>
            <div class="font-heading font-bold text-white text-base">${cfg.defaultBrand}</div>
            <div class="text-xs text-slate-300 mt-1">${cfg.address}</div>
            <a href="https://maps.google.com/?q=${encodeURIComponent(cfg.address)}" target="_blank" class="mt-3 inline-block bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-[11px] uppercase tracking-wider px-4 py-2 rounded-lg transition-all">
              Open in Google Maps ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 10. REGULATORY DISCLOSURES & FOOTER -->
  <footer class="bg-slate-950 border-t border-slate-800/80 py-12 px-4 sm:px-6 text-slate-400 text-xs">
    <div class="max-w-7xl mx-auto flex flex-col gap-8">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span class="font-heading font-extrabold text-lg text-white">${cfg.defaultBrand}</span>
          <p class="text-slate-400 text-xs mt-1 max-w-md">${cfg.tagline}</p>
        </div>

        <div class="flex items-center gap-4 text-xs font-semibold">
          <a href="#services" class="hover:text-white transition-colors">Services</a>
          <a href="#estimator" class="hover:text-white transition-colors">Estimator</a>
          <a href="#tracker" class="hover:text-white transition-colors">Tracker</a>
          <a href="#reviews" class="hover:text-white transition-colors">Reviews</a>
          <button onclick="openBookingModal()" class="text-sky-400 hover:text-sky-300">Book Online</button>
        </div>
      </div>

      <div class="pt-6 border-t border-slate-900 text-[11px] text-slate-500 flex flex-col gap-2">
        <p>${cfg.legalNotice}</p>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
          <span>© ${new Date().getFullYear()} ${cfg.defaultBrand}. All rights reserved.</span>
          <span>Designed & Architected with Corvane Enterprise Engine</span>
        </div>
      </div>
    </div>
  </footer>

  <!-- INTERACTIVE BOOKING MODAL -->
  <div id="booking-modal" class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md hidden items-center justify-center p-4">
    <div class="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
      <button onclick="closeBookingModal()" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl font-bold">✕</button>
      
      <div id="modal-form-view">
        <div class="flex items-center gap-2 mb-2">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          <span class="text-xs font-bold text-sky-400 uppercase tracking-wider">Fast-Track Reservation</span>
        </div>
        <h3 class="font-heading font-bold text-2xl text-white tracking-tight mb-2">
          Schedule Your Appointment
        </h3>
        <p class="text-xs text-slate-400 mb-6">
          Pre-selected services have been populated. Complete your contact details for instant digital receipt confirmation.
        </p>

        <form onsubmit="handleBookingSubmit(event)" class="flex flex-col gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-300 mb-1">Your Full Name</label>
            <input type="text" id="book-name" required placeholder="e.g. Michael Thorne" class="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-sky-500">
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-300 mb-1">Phone Number</label>
              <input type="tel" id="book-phone" required placeholder="(718) 555-0192" class="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-sky-500">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-300 mb-1">Preferred Date</label>
              <input type="date" id="book-date" required class="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-sky-500">
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-300 mb-1">Selected Service / Notes</label>
            <input type="text" id="book-service" value="${cfg.services[0]?.name || ''}" class="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-sky-500">
          </div>

          <div class="flex items-center gap-2 pt-2">
            <input type="checkbox" id="book-subway" class="w-4 h-4 text-sky-500 bg-slate-950 border-slate-700 rounded">
            <label for="book-subway" class="text-xs text-slate-300">Complimentary subway shuttle / loaner request</label>
          </div>

          <button type="submit" class="mt-2 w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-lg shadow-sky-500/20 transition-all cursor-pointer">
            Confirm Reservation & Issue Ticket →
          </button>
        </form>
      </div>

      <div id="modal-success-view" class="hidden text-center flex flex-col items-center gap-4 py-6">
        <div class="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-2xl font-bold">
          ✓
        </div>
        <h3 class="font-heading font-bold text-2xl text-white">Appointment Confirmed!</h3>
        <p class="text-xs text-slate-300 max-w-sm">
          Your confirmation ticket code has been generated. Our lead technician will review your vehicle intake notes upon arrival.
        </p>
        <div class="bg-slate-950 border border-slate-800 p-4 rounded-xl w-full text-center font-mono text-sm text-sky-400 font-bold">
          TICKET #<span id="ticket-number-display">DLP-4821</span>
        </div>
        <button onclick="closeBookingModal()" class="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl border border-slate-700 cursor-pointer">
          Done
        </button>
      </div>
    </div>
  </div>

  <script>
    // Embedded Live Data
    const allTickets = ${ticketsJson};
    const allServices = ${servicesJson};

    // Calculate Estimator Total
    function calculateLiveEstimate() {
      const checkboxes = document.querySelectorAll('input[name="est-service"]:checked');
      let total = 0;
      let hours = 0;
      checkboxes.forEach(cb => {
        total += parseFloat(cb.value) || 0;
        hours += 1;
      });

      const display = document.getElementById('est-total-display');
      if (display) display.textContent = '$' + total;

      const timeDisplay = document.getElementById('est-time-display');
      if (timeDisplay) {
        timeDisplay.textContent = hours <= 2 ? '⏱️ Estimated Completion: Same-Day Service (~' + (hours * 45) + ' mins)' : '⏱️ Estimated Completion: Comprehensive 1-Day Overhaul';
      }
    }

    function scheduleWithEstimate() {
      const checkboxes = document.querySelectorAll('input[name="est-service"]:checked');
      const names = [];
      checkboxes.forEach(cb => names.push(cb.getAttribute('data-name')));
      const serviceInput = document.getElementById('book-service');
      if (serviceInput && names.length > 0) {
        serviceInput.value = names.join(', ');
      }
      openBookingModal();
    }

    function bookSpecificService(name, price) {
      const serviceInput = document.getElementById('book-service');
      if (serviceInput) serviceInput.value = name + ' ($' + price + ')';
      openBookingModal();
    }

    // Tracker Engine
    function renderTicket(ticket) {
      const container = document.getElementById('tracker-result');
      if (!container) return;

      const stages = ["Intake & Check-In", "Diagnostic Scan", "Active Work", "QA Road Test", "Ready for Pickup"];
      const stepHtml = stages.map((stg, i) => {
        const isPast = i < ticket.step;
        const isCurr = i === ticket.step;
        const color = isCurr ? 'bg-sky-500 text-slate-950 font-bold border-sky-400' : isPast ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-500 border-slate-700';
        return \`
          <div class="flex-1 flex flex-col items-center gap-1.5 text-center">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs \${color} border shadow-md">
              \${isPast ? '✓' : i + 1}
            </div>
            <span class="text-[10px] \${isCurr ? 'text-sky-400 font-bold' : isPast ? 'text-slate-300' : 'text-slate-600'}">\${stg}</span>
          </div>
        \`;
      }).join('');

      container.innerHTML = \`
        <div class="flex flex-col gap-6">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div>
              <span class="text-xs font-mono text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-md border border-sky-500/20 font-bold">
                TICKET #\${ticket.id}
              </span>
              <h3 class="font-heading font-bold text-xl text-white mt-1">\${ticket.subject}</h3>
              <span class="text-xs text-slate-400">Client: \${ticket.client}</span>
            </div>
            <div class="text-right">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/20 text-sky-400 border border-sky-500/30 inline-block">
                \${ticket.status}
              </span>
              <div class="text-xs text-slate-400 mt-1">Lead: \${ticket.tech}</div>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2 py-3 overflow-x-auto">
            \${stepHtml}
          </div>

          <div class="p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs leading-relaxed text-slate-300">
            <span class="font-bold text-white block mb-1">👨‍🔧 Technician Inspection Log:</span>
            "\${ticket.notes}"
          </div>
        </div>
      \`;
    }

    function searchTracker() {
      const input = document.getElementById('tracker-input');
      const val = (input ? input.value : '').trim().toUpperCase();
      const found = allTickets.find(t => t.id.toUpperCase() === val || t.subject.toUpperCase().includes(val)) || allTickets[0];
      if (found) renderTicket(found);
    }

    function loadDemoTicket(id) {
      const input = document.getElementById('tracker-input');
      if (input) input.value = id;
      const found = allTickets.find(t => t.id === id);
      if (found) renderTicket(found);
    }

    // Modal Operations
    function openBookingModal() {
      const modal = document.getElementById('booking-modal');
      const formView = document.getElementById('modal-form-view');
      const successView = document.getElementById('modal-success-view');
      if (formView) formView.classList.remove('hidden');
      if (successView) successView.classList.add('hidden');
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    }

    function closeBookingModal() {
      const modal = document.getElementById('booking-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function handleBookingSubmit(e) {
      e.preventDefault();
      const formView = document.getElementById('modal-form-view');
      const successView = document.getElementById('modal-success-view');
      const codeDisplay = document.getElementById('ticket-number-display');
      if (codeDisplay) {
        codeDisplay.textContent = 'RES-' + Math.floor(1000 + Math.random() * 9000);
      }
      if (formView) formView.classList.add('hidden');
      if (successView) successView.classList.remove('hidden');
    }

    function scrollToSection(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    function toggleMobileNav() {
      const drawer = document.getElementById('mobile-nav-drawer');
      if (drawer) {
        drawer.classList.toggle('hidden');
      }
    }

    // Auto-init on page load
    window.addEventListener('DOMContentLoaded', () => {
      calculateLiveEstimate();
      if (allTickets && allTickets.length > 0) {
        renderTicket(allTickets[0]);
      }
    });
  </script>
</body>
</html>`;
}

/**
 * Builds the modular, multi-file source tree (package.json, App.tsx, modular components, etc.)
 */
function buildMultiFileTree(cfg: DomainConfig, standaloneHtml: string): Record<string, string> {
  const files: Record<string, string> = {};

  // 1. package.json
  files["package.json"] = JSON.stringify({
    name: cfg.defaultBrand.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    private: true,
    version: "1.0.0",
    type: "module",
    scripts: {
      dev: "vite",
      build: "tsc && vite build",
      preview: "vite preview"
    },
    dependencies: {
      react: "^18.3.1",
      "react-dom": "^18.3.1",
      "lucide-react": "^0.344.0",
      clsx: "^2.1.1",
      "tailwind-merge": "^2.3.0"
    },
    devDependencies: {
      "@types/react": "^18.3.3",
      "@types/react-dom": "^18.3.0",
      "@vitejs/plugin-react": "^4.3.1",
      typescript: "^5.5.3",
      vite: "^5.4.2",
      tailwindcss: "^3.4.1"
    }
  }, null, 2);

  // 2. index.html
  files["index.html"] = standaloneHtml;

  // 3. src/types.ts
  files["src/types.ts"] = `export interface ServiceItem {
  id: string;
  name: string;
  category: string;
  price: number;
  turnaround: string;
  symptoms: string[];
  description: string;
}

export interface TicketStatus {
  id: string;
  client: string;
  subject: string;
  status: string;
  step: number;
  tech: string;
  notes: string;
}

export interface OperationalBay {
  name: string;
  vehicleOrJob: string;
  status: string;
  eta: string;
}

export interface CustomerReview {
  author: string;
  neighborhood: string;
  tag: string;
  rating: number;
  comment: string;
  cost: string;
}
`;

  // 4. src/data/servicesData.ts
  files["src/data/servicesData.ts"] = `import { ServiceItem, TicketStatus, OperationalBay, CustomerReview } from '../types';

export const SERVICES_CATALOG: ServiceItem[] = ${JSON.stringify(cfg.services, null, 2)};

export const DEMO_TICKETS: TicketStatus[] = ${JSON.stringify(cfg.demoTickets, null, 2)};

export const OPERATIONAL_BAYS: OperationalBay[] = ${JSON.stringify(cfg.operationalBays, null, 2)};

export const VERIFIED_REVIEWS: CustomerReview[] = ${JSON.stringify(cfg.reviews, null, 2)};
`;

  // 5. src/components/Header.tsx
  files["src/components/Header.tsx"] = `import React from 'react';
import { Phone, MapPin, Activity, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  return (
    <>
      <aside className="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-300 py-2.5 px-4 sm:px-6 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              ${cfg.credentialBadge}
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-slate-400 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-sky-400" />
              ${cfg.address}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#tracker" className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 font-semibold">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              Live Tracker
            </a>
            <a href="tel:${cfg.emergencyPhone.replace(/\D/g, '')}" className="bg-amber-500/10 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-lg font-bold">
              ${cfg.emergencyHotlineLabel}: ${cfg.emergencyPhone}
            </a>
          </div>
        </div>
      </aside>

      <header className="border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-lg sticky top-[37px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
              ${cfg.defaultBrand.charAt(0)}
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl text-white">${cfg.defaultBrand}</span>
              <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-widest">${cfg.category}</span>
            </div>
          </div>
          <button onClick={onOpenBooking} className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-lg shadow-sky-500/20">
            Book Appointment
          </button>
        </div>
      </header>
    </>
  );
};
`;

  // 6. src/components/Hero.tsx
  files["src/components/Hero.tsx"] = `import React from 'react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className="min-h-[85vh] relative flex items-center justify-center py-16 px-4 sm:px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/30 text-sky-400 px-3.5 py-1.5 rounded-full text-xs font-bold w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            ${cfg.operationalBadge}
          </div>
          <h1 className="font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
            ${cfg.heroHeadline}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            ${cfg.heroSubtitle}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button onClick={onOpenBooking} className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-sm uppercase tracking-wider px-6 py-4 rounded-xl shadow-xl">
              Reserve Online →
            </button>
            <a href="#estimator" className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm px-6 py-4 rounded-xl border border-slate-700">
              Calculate Estimate
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
`;

  // 7. src/components/CostEstimator.tsx
  files["src/components/CostEstimator.tsx"] = `import React, { useState } from 'react';
import { SERVICES_CATALOG } from '../data/servicesData';

interface EstimatorProps {
  onSelectServices: (services: string[]) => void;
}

export const CostEstimator: React.FC<EstimatorProps> = ({ onSelectServices }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([SERVICES_CATALOG[0]?.id, SERVICES_CATALOG[1]?.id].filter(Boolean));

  const toggleService = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const selectedServices = SERVICES_CATALOG.filter(s => selectedIds.includes(s.id));
  const total = selectedServices.reduce((acc, s) => acc + s.price, 0);

  return (
    <section id="estimator" className="py-20 px-4 sm:px-6 bg-slate-950 border-t border-slate-800">
      <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 p-8 sm:p-12 rounded-3xl">
        <h2 className="text-3xl font-bold text-white text-center mb-6">${cfg.estimatorTitle}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {SERVICES_CATALOG.map(s => (
            <label key={s.id} className="flex items-start gap-3 p-3 bg-slate-950/80 border border-slate-800 rounded-xl cursor-pointer">
              <input 
                type="checkbox" 
                checked={selectedIds.includes(s.id)} 
                onChange={() => toggleService(s.id)}
                className="mt-1"
              />
              <div className="text-xs">
                <span className="font-bold text-white block">{s.name}</span>
                <span className="text-slate-400 font-mono">\${s.price} • {s.turnaround}</span>
              </div>
            </label>
          ))}
        </div>
        <div className="bg-slate-950 p-6 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 uppercase">Estimated Total</span>
            <div className="text-3xl font-bold text-sky-400">\${total}</div>
          </div>
          <button 
            onClick={() => onSelectServices(selectedServices.map(s => s.name))}
            className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs uppercase"
          >
            Schedule With Estimate →
          </button>
        </div>
      </div>
    </section>
  );
};
`;

  // 8. src/components/LiveTracker.tsx
  files["src/components/LiveTracker.tsx"] = `import React, { useState } from 'react';
import { DEMO_TICKETS } from '../data/servicesData';

export const LiveTracker: React.FC = () => {
  const [activeTicket, setActiveTicket] = useState(DEMO_TICKETS[0]);

  return (
    <section id="tracker" className="py-20 px-4 sm:px-6 bg-slate-900/60 border-t border-slate-800">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        <h2 className="text-3xl font-bold text-white text-center">Live Repair & Telemetry Tracker</h2>
        <div className="flex gap-2 justify-center">
          {DEMO_TICKETS.map(t => (
            <button 
              key={t.id} 
              onClick={() => setActiveTicket(t)} 
              className={\`px-3 py-1.5 rounded-lg text-xs font-mono \${activeTicket.id === t.id ? 'bg-sky-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}\`}
            >
              {t.id}
            </button>
          ))}
        </div>
        {activeTicket && (
          <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-4">
              <div>
                <span className="text-sky-400 font-mono text-xs font-bold">{activeTicket.id}</span>
                <h3 className="text-xl font-bold text-white">{activeTicket.subject}</h3>
              </div>
              <span className="bg-sky-500/20 text-sky-400 px-3 py-1 rounded-full text-xs font-bold">
                {activeTicket.status}
              </span>
            </div>
            <p className="text-slate-300 text-xs bg-slate-900 p-4 rounded-xl border border-slate-800">
              "{activeTicket.notes}"
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
`;

  // 9. src/components/BookingModal.tsx
  files["src/components/BookingModal.tsx"] = `import React, { useState } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, prefilledService }) => {
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative">
        <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 text-xl font-bold">✕</button>
        {!confirmedCode ? (
          <form onSubmit={(e) => { e.preventDefault(); setConfirmedCode('RES-' + Math.floor(1000 + Math.random() * 9000)); }} className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold text-white">Book Your Reservation</h3>
            <input type="text" required placeholder="Full Name" className="bg-slate-950 border border-slate-700 text-white rounded-xl p-3 text-xs" />
            <input type="tel" required placeholder="Phone Number" className="bg-slate-950 border border-slate-700 text-white rounded-xl p-3 text-xs" />
            <input type="text" defaultValue={prefilledService || "${cfg.services[0]?.name || 'Standard Service'}"} className="bg-slate-950 border border-slate-700 text-white rounded-xl p-3 text-xs" />
            <button type="submit" className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-3 rounded-xl text-xs uppercase">
              Confirm & Issue Ticket →
            </button>
          </form>
        ) : (
          <div className="text-center py-6 flex flex-col items-center gap-3">
            <div className="text-emerald-400 text-4xl">✓</div>
            <h3 className="text-2xl font-bold text-white">Confirmed!</h3>
            <div className="font-mono text-sky-400 text-lg font-bold bg-slate-950 px-4 py-2 rounded-xl">
              {confirmedCode}
            </div>
            <button onClick={onClose} className="mt-4 bg-slate-800 text-white text-xs px-6 py-2 rounded-xl">Close</button>
          </div>
        )}
      </div>
    </div>
  );
};
`;

  // 10. src/App.tsx
  files["src/App.tsx"] = `import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CostEstimator } from './components/CostEstimator';
import { LiveTracker } from './components/LiveTracker';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');

  const handleSelectServices = (services: string[]) => {
    setSelectedService(services.join(', '));
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <Header onOpenBooking={() => setIsBookingOpen(true)} />
      <Hero onOpenBooking={() => setIsBookingOpen(true)} />
      <CostEstimator onSelectServices={handleSelectServices} />
      <LiveTracker />
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        prefilledService={selectedService}
      />
    </div>
  );
}
`;

  return files;
}

/**
 * Builds SiteSection[] for the Corvane visual editor
 */
function buildEditorSections(cfg: DomainConfig): any[] {
  return [
    {
      id: "sec-hero",
      type: "hero",
      title: cfg.heroHeadline,
      subtitle: cfg.credentialBadge,
      description: cfg.heroSubtitle,
      layoutType: "split",
      primaryButton: { label: "Book Appointment Online", url: "#booking-modal" },
      secondaryButton: { label: "Calculate Cost", url: "#estimator" },
      items: [
        { id: "stat-1", title: "Direct Contact", description: "Speak with the local team" },
        { id: "stat-2", title: "100% Upfront", description: "No Surprises Guarantee" },
        { id: "stat-3", title: "Same Day", description: "Rapid Service Turnaround" }
      ]
    },
    {
      id: "sec-estimator",
      type: "features",
      title: cfg.estimatorTitle,
      subtitle: "REAL-TIME CALCULATOR",
      description: cfg.estimatorSubtitle,
      layoutType: "grid",
      items: cfg.services.slice(0, 3).map(s => ({
        id: s.id,
        title: s.name,
        description: `$${s.price} • ${s.turnaround} • ${s.description}`
      }))
    },
    {
      id: "sec-tracker",
      type: "features",
      title: "Live Shop Floor Bay Monitor & Repair Tracker",
      subtitle: "REAL-TIME TELEMETRY",
      description: "Search any ticket ID or plate to inspect active milestone stages, diagnostic photos, and technician notes.",
      layoutType: "grid",
      items: cfg.demoTickets.map(t => ({
        id: t.id,
        title: `${t.id} - ${t.subject}`,
        description: `Status: ${t.status} | Lead Tech: ${t.tech}`
      }))
    },
    {
      id: "sec-pillars",
      type: "features",
      title: "Engineered Around Local Realities",
      subtitle: "METROPOLITAN EXCELLENCE",
      description: "Six operational pillars providing peace of mind and certified execution.",
      layoutType: "grid",
      items: cfg.pillars.slice(0, 3).map((p, i) => ({
        id: `pillar-${i}`,
        title: p.title,
        description: `${p.stat} - ${p.desc}`
      }))
    },
    {
      id: "sec-reviews",
      type: "testimonials",
      title: "Verified Community Feedback",
      subtitle: "SWAP WITH REAL GOOGLE REVIEWS",
      description: "Read real stories and verified cost savings from local clients.",
      layoutType: "grid",
      items: cfg.reviews.map((r, i) => ({
        id: `rev-${i}`,
        name: r.author,
        role: `${r.neighborhood} • ${r.tag}`,
        quote: r.comment
      }))
    },
    {
      id: "sec-footer",
      type: "footer",
      title: cfg.defaultBrand,
      subtitle: cfg.tagline,
      description: cfg.legalNotice
    }
  ];
}

/**
 * Universal Master Project Generator
 */
export function generateUniversalMultiFileProject(prompt: string, businessData?: any): GeneratedProjectPackage {
  const config = detectDomainConfig(prompt, businessData);
  const standaloneHtml = renderProductionStandaloneHtml(config);
  const fileTree = buildMultiFileTree(config, standaloneHtml);
  const sections = buildEditorSections(config);

  return {
    id: `proj_${Date.now()}`,
    name: config.defaultBrand,
    description: config.heroSubtitle,
    colors: config.colors,
    fonts: config.fonts,
    sections,
    html: standaloneHtml,
    files: fileTree,
    category: config.category,
    location: config.address
  };
}
