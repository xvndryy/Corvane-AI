/**
 * Specialized high-converting website engine for Auto Repair & NYC / Metropolitan shops
 * Featuring all 10 interactive systems requested for Dolphin Auto Care NYC and auto repair businesses.
 */

export interface AutoRepairProjectOptions {
  brandName?: string;
  phone?: string;
  address?: string;
  city?: string;
  stateCert?: string;
  repairShopReg?: string;
  epaCert?: string;
  towingHotline?: string;
  colors?: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
}

export function generateAutoRepairNycProject(options?: AutoRepairProjectOptions): any {
  const brandName = options?.brandName || "Dolphin Auto Care NYC";
  const phone = options?.phone || "(718) 392-4200";
  const towingHotline = options?.towingHotline || "(718) 392-4299";
  const address = options?.address || "43-18 Northern Blvd, Long Island City, Queens, NY 11101";
  const stateCert = options?.stateCert || "NYS DMV Certified Station #7128941";
  const repairShopReg = options?.repairShopReg || "NYS Registered Repair Shop #7098124";
  const epaCert = options?.epaCert || "EPA Certified Refrigerant Handling #NY-99214";

  const colors = options?.colors || {
    primary: "#1E3A8A",   // Precision Navy
    secondary: "#F0F4F8", // Industrial Slate tint
    background: "#FFFFFF",
    text: "#0F172A",
    accent: "#D97706"     // Safety Amber
  };

  const sections = [
    {
      id: "sec-header",
      type: "features",
      title: `${brandName} Navigation & Emergency System`,
      subtitle: "SYSTEM 1: NAVIGATION & STATUS",
      description: `${stateCert} • ${address} • Emergency Towing: ${towingHotline}`,
      layoutType: "split",
      items: [
        { id: "h1", title: "NYS DMV Certified Station", description: stateCert },
        { id: "h2", title: "Queens Location", description: "5 min from Queensboro Bridge & Subway" },
        { id: "h3", title: "24/7 Tow-In Hotline", description: towingHotline }
      ]
    },
    {
      id: "sec-hero",
      type: "hero",
      title: "Engineered for NYC Potholes, BQE Grind & Stop-and-Go Traffic",
      subtitle: "🟢 SHOP OPEN • 6 ACTIVE BAYS • ~20 MIN WALK-IN WAIT",
      description: "24-Month / 24,000-Mile Warranty • Video & Photo Inspection Proof Sent to Phone • 30-Minute NYS Emissions/Safety Inspections • Hunter Hawkeye Elite Laser Alignment",
      layoutType: "split",
      primaryButton: { label: "Schedule Service", url: "#booking-modal" },
      secondaryButton: { label: "Instant Cost Estimator", url: "#estimator" },
      items: [
        { id: "p1", title: "4.9 ★ Rating", description: "Across 784+ Verified NYC Drivers" },
        { id: "p2", title: "ASE Master & Bosch Certified", description: "Dealership-Grade Tools at Independent Rates" },
        { id: "p3", title: "6 Bays Operational", description: "Same-Day Turnaround on Brakes & NYS Inspections" }
      ]
    },
    {
      id: "sec-services",
      type: "features",
      title: "Full-Service Mechanical & NYS Inspection Catalog",
      subtitle: "SYSTEM 3: PRECISION DIAGNOSTICS & REPAIRS",
      description: "Filter our complete catalog of dealership-grade mechanical services formulated for harsh NYC street conditions.",
      layoutType: "grid",
      items: [
        { id: "s1", title: "NYS Safety & Emissions Inspection ($37 Regulated)", description: "Mandatory annual OBD-II diagnostics, electronic gas-cap test & NYS DMV lane sticker.", subtitle: "30-Min In & Out" },
        { id: "s2", title: "NYC Pothole & Suspension Overhaul", description: "Hunter Hawkeye 3D laser alignment, control arms, struts, ball joints & subframe centering.", subtitle: "BQE & FDR Tough" },
        { id: "s3", title: "Complete Ceramic Brake System & Rotors", description: "Low-dust ceramic pads, micro-balanced rotors, caliper overhaul, and DOT 4 flush.", subtitle: "Zero Squeal Guarantee" },
        { id: "s4", title: "Advanced Engine Diagnostics & Check Light", description: "Factory scan tools: BMW ISTA, Porsche PIWIS, Mercedes Xentry, Audi VAG-COM.", subtitle: "Dealership OEM Scanners" },
        { id: "s5", title: "Liqui-Moly / Mobil 1 Synthetic Oil Service", description: "German & European full-synthetic fluid change with OEM filter & 40-point photo report.", subtitle: "European Spec Fluid" },
        { id: "s6", title: "A/C Evacuation, Recharge & Climate Control", description: "R134a & R1234yf refrigerants for tunnel and stop-and-go traffic idle cooling.", subtitle: "Ice-Cold Performance" },
        { id: "s7", title: "Transmission, DSG & Drivetrain Service", description: "Mechatronic valve bodies, CV axle swaps, DSG/dual-clutch & automatic flushes.", subtitle: "Drivetrain Specialist" },
        { id: "s8", title: "NYC Curb Rash, Bent Rim Straightening & Tires", description: "Hydraulic wheel repair, road-force balancing, and pothole blowout recovery.", subtitle: "Hydraulic Truing" }
      ]
    },
    {
      id: "sec-estimator",
      type: "features",
      title: "Instant Repair & Cost Estimator Engine",
      subtitle: "SYSTEM 4: TRANSPARENT PRICING CALCULATOR",
      description: "Select your vehicle year, make, and needed repairs to view live parts & labor cost estimates with guaranteed completion turnaround.",
      layoutType: "grid",
      primaryButton: { label: "Launch Cost Estimator", url: "#estimator" },
      items: [
        { id: "e1", title: "NYS Inspection + Oil Preset", description: "$126 Total • Complete in 45 Minutes" },
        { id: "e2", title: "NYC Pothole Impact & Rim Preset", description: "$390 - $580 • Hunter Laser Alignment + Wheel Truing" },
        { id: "e3", title: "Ceramic Brakes & Rotors Preset", description: "$380 - $640 • Front/Rear Pads & Balanced Discs" }
      ]
    },
    {
      id: "sec-tracker",
      type: "features",
      title: "Live Shop Floor Bay Monitor & Repair Tracker",
      subtitle: "SYSTEM 5: REAL-TIME VEHICLE PROGRESS",
      description: "Search any repair order by Ticket ID or NY License Plate to see active technician notes and 6-stage milestone progress.",
      layoutType: "grid",
      items: [
        { id: "tr1", title: "Ticket DLP-8421", description: "2023 BMW M3 • Status: Ready for Pickup • Lead Tech: Mike R." },
        { id: "tr2", title: "Ticket DLP-5520", description: "2021 Toyota Camry • Status: Laser Alignment • Lead Tech: Dave S." },
        { id: "tr3", title: "Ticket DLP-9104", description: "2020 Audi Q7 • Status: Ceramic Brake Install • Lead Tech: Carlos V." }
      ]
    },
    {
      id: "sec-pillars",
      type: "features",
      title: "NYC-Specific Engineering & Fleet Services",
      subtitle: "SYSTEM 6: PURPOSE-BUILT FOR THE FIVE BOROUGHS",
      description: "Six specialized operational pillars addressing the specific wear and tear of metropolitan roads and commercial fleets.",
      layoutType: "grid",
      items: [
        { id: "pi1", title: "The NYC Pothole Clinic", description: "Hydraulic bent rim straightening and subframe alignment calibrated for crater impacts on the BQE and FDR Drive." },
        { id: "pi2", title: "TLC & Rideshare Priority Lane", description: "Fast-track turnaround lanes for NYC Uber, Lyft, and yellow cab drivers to minimize downtime." },
        { id: "pi3", title: "Factory European Diagnostics", description: "ISTA, PIWIS, and Xentry OEM scanners allowing dealership-level diagnosis at fair independent rates." },
        { id: "pi4", title: "24/7 Key Drop & Commuter Hub", description: "Monitored lockbox 2 minutes from 46th St M/R subway for easy morning drop-offs." },
        { id: "pi5", title: "Emergency NYC Flatbed Towing", description: "24/7 direct tow-to-bay dispatch across all NYC bridges and expressways." },
        { id: "pi6", title: "Digital Transparency Promise", description: "High-resolution photo and video inspection proof sent to your phone before any work is authorized." }
      ]
    },
    {
      id: "sec-reviews",
      type: "testimonials",
      title: "Trusted Across NYC's Toughest Commuters",
      subtitle: "SYSTEM 7: 4.9 ★ RATING ACROSS 784+ VERIFIED DRIVERS",
      description: "Real reviews filtered by neighborhood from Long Island City, Astoria, Williamsburg, Upper East Side, and Greenpoint.",
      layoutType: "grid",
      items: [
        { id: "rv1", name: "Marcus P. (Astoria, NY)", role: "2022 BMW M3 • 2 months ago", quote: "Dealership wanted $3,800 claiming I needed a full steering rack after hitting a pothole on Northern Blvd. Dolphin put it on the Hunter alignment rack, found a bent tie rod, fixed it for $340, and had it ready in 3 hours." },
        { id: "rv2", name: "Sarah K. (Long Island City)", role: "2021 Audi A4 • 3 weeks ago", quote: "They texted me video proof of my worn ceramic brake pads and showed the rotor thickness gauge. Dropped my car at 7:30 AM, took the M train to Midtown, and picked it up sparkling clean by 4 PM." },
        { id: "rv3", name: "David L. (Williamsburg)", role: "2020 Porsche Macan • 1 month ago", quote: "Hard to find an independent NYC shop with real PIWIS Porsche diagnostics. Alex knew exactly what the vacuum leak fault code was and didn't try to upsell a single unnecessary part." }
      ]
    },
    {
      id: "sec-transit",
      type: "features",
      title: "Location, Subway Transit & Operating Hours",
      subtitle: "SYSTEM 8: COMMUTER-FRIENDLY ACCESSIBILITY",
      description: `${address} • 5 mins from Queensboro Bridge • 2 mins from 46th St M & R Subway`,
      layoutType: "split",
      items: [
        { id: "tr1", title: "M & R Subway", description: "46th St Station — 2-minute walk" },
        { id: "tr2", title: "N & W Subway", description: "39th Ave / Dutch Kills — 5-minute walk" },
        { id: "tr3", title: "Drive Times", description: "Midtown (6 min) • Astoria (4 min) • Williamsburg (10 min)" }
      ]
    },
    {
      id: "sec-booking",
      type: "contact",
      title: "Book Your Service Appointment",
      subtitle: "SYSTEM 9: INSTANT RESERVATION & TICKET CODE",
      description: `Reserve your arrival slot online or call our direct service line at ${phone}. Loaner cars and subway shuttles available.`,
      primaryButton: { label: "Confirm Booking Online", url: "#booking-modal" },
      items: [
        { id: "bk1", title: "Phone", description: phone },
        { id: "bk2", title: "Hours", description: "Mon–Fri 7:30 AM – 6:30 PM | Sat 8 AM – 4 PM" },
        { id: "bk3", title: "Key Drop", description: "24/7 Secure Lockbox with Security Cameras" }
      ]
    },
    {
      id: "sec-footer",
      type: "footer",
      title: `${brandName} © 2026`,
      subtitle: "SYSTEM 10: NYS REGULATORY COMPLIANCE",
      description: `${stateCert} • ${repairShopReg} • ${epaCert}. Certified Automotive Facility. All fluids recycled strictly in accordance with EPA and NYS DEC standards.`
    }
  ];

  const html = renderDolphinAutoRepairHtml({
    brandName,
    phone,
    towingHotline,
    address,
    stateCert,
    repairShopReg,
    epaCert,
    colors
  });

  return {
    id: `proj_dolphin_${Date.now()}`,
    name: brandName,
    description: "Engineered for NYC Potholes, BQE Grind & Stop-and-Go Traffic. NYS DMV Certified Auto Repair with Live Bay Status & Repair Tracker.",
    colors,
    fonts: { heading: "Outfit", body: "Inter" },
    sections,
    html
  };
}

/**
 * Renders the full standalone 100vh production HTML containing all 10 interactive systems
 * with vanilla CSS and interactive JS (Cost Estimator, Live Repair Tracker with Demo Tickets,
 * Bay Monitor, Service Filter Pills, Neighborhood Reviews Filter, and Interactive Booking Modal).
 */
export function renderDolphinAutoRepairHtml(cfg: {
  brandName: string;
  phone: string;
  towingHotline: string;
  address: string;
  stateCert: string;
  repairShopReg: string;
  epaCert: string;
  colors: { primary: string; secondary: string; background: string; text: string; accent: string };
}): string {
  const { brandName, phone, towingHotline, address, stateCert, repairShopReg, epaCert, colors } = cfg;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>${brandName} | NYS Certified Auto Repair & Diagnostics • Queens, NYC</title>
  <meta name="description" content="NYC's premier independent auto care facility. ${stateCert}. 30-min NYS inspections, Hunter laser alignment, European diagnostics, and live repair tracker.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; font-size: 16px; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: #F8FAFC;
      color: #0F172A;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }
    h1, h2, h3, h4, .brand-font { font-family: 'Outfit', sans-serif; }
    .container { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 1.25rem; }
    
    /* SYSTEM 1: TOP STATUS BANNER */
    .top-banner {
      background-color: #09101D;
      color: #E2E8F0;
      font-size: 0.78rem;
      padding: 0.55rem 0;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .top-banner-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .badge-dmv {
      background: #1E3A8A;
      color: #93C5FD;
      font-weight: 700;
      font-size: 0.7rem;
      padding: 0.2rem 0.6rem;
      border-radius: 4px;
      letter-spacing: 0.04em;
    }
    .live-indicator {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: #34D399;
      font-weight: 600;
    }
    .pulse-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #10B981;
      box-shadow: 0 0 8px #10B981;
      animation: pulse 1.8s infinite;
    }
    @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(1.3); } }
    .tow-hotline-btn {
      background: #DC2626;
      color: #FFFFFF;
      text-decoration: none;
      font-weight: 700;
      font-size: 0.75rem;
      padding: 0.25rem 0.65rem;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }
    
    /* MAIN NAVIGATION */
    header {
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid #E2E8F0;
      position: sticky;
      top: 0;
      z-index: 99;
      padding: 0.85rem 0;
    }
    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      text-decoration: none;
      color: #0F172A;
    }
    .logo-emblem {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: linear-gradient(135deg, #1E3A8A, #0284C7);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 800;
      font-size: 1.25rem;
      box-shadow: 0 4px 12px rgba(30, 58, 138, 0.25);
    }
    .logo-text { font-size: 1.25rem; font-weight: 800; letter-spacing: -0.02em; }
    .logo-sub { font-size: 0.68rem; font-weight: 700; color: #0284C7; letter-spacing: 0.08em; text-transform: uppercase; }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      list-style: none;
    }
    .nav-links a {
      color: #475569;
      text-decoration: none;
      font-size: 0.88rem;
      font-weight: 600;
      transition: color 0.15s;
    }
    .nav-links a:hover { color: #1E3A8A; }
    .nav-cta-group {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .btn-call {
      color: #1E3A8A;
      font-weight: 700;
      font-size: 0.88rem;
      text-decoration: none;
      padding: 0.5rem 0.9rem;
      border-radius: 8px;
      background: #EFF6FF;
      border: 1px solid #DBEAFE;
    }
    .btn-book {
      background: #1E3A8A;
      color: white;
      font-weight: 700;
      font-size: 0.88rem;
      text-decoration: none;
      padding: 0.55rem 1.15rem;
      border-radius: 8px;
      cursor: pointer;
      border: none;
      box-shadow: 0 4px 14px rgba(30, 58, 138, 0.25);
      transition: transform 0.15s, background 0.15s;
    }
    .btn-book:hover { background: #172554; transform: translateY(-1px); }

    /* SYSTEM 2: INTERACTIVE HERO */
    .hero {
      background: linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%);
      padding: 3.5rem 0 4.5rem;
      border-bottom: 1px solid #E2E8F0;
      position: relative;
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 2.5rem;
      align-items: center;
    }
    .hero-badge-live {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #A7F3D0;
      padding: 0.35rem 0.85rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin-bottom: 1.25rem;
    }
    .hero h1 {
      font-size: 2.85rem;
      line-height: 1.15;
      font-weight: 800;
      color: #0F172A;
      letter-spacing: -0.03em;
      margin-bottom: 1.25rem;
    }
    .hero-sub {
      font-size: 1.05rem;
      color: #475569;
      line-height: 1.65;
      margin-bottom: 1.75rem;
    }
    .hero-perks {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
      margin-bottom: 2rem;
    }
    .hero-perk-item {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      font-size: 0.85rem;
      font-weight: 600;
      color: #1E293B;
    }
    .hero-perk-check {
      color: #10B981;
      font-weight: 900;
      font-size: 1rem;
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.85rem;
      margin-bottom: 2rem;
    }
    .btn-lg-primary {
      background: #1E3A8A;
      color: white;
      font-weight: 700;
      font-size: 1rem;
      padding: 0.85rem 1.75rem;
      border-radius: 10px;
      text-decoration: none;
      cursor: pointer;
      border: none;
      box-shadow: 0 6px 20px rgba(30,58,138,0.3);
    }
    .btn-lg-secondary {
      background: white;
      color: #1E3A8A;
      border: 2px solid #CBD5E1;
      font-weight: 700;
      font-size: 1rem;
      padding: 0.8rem 1.6rem;
      border-radius: 10px;
      text-decoration: none;
      cursor: pointer;
    }
    .btn-lg-ghost {
      background: #EFF6FF;
      color: #0369A1;
      font-weight: 700;
      font-size: 0.95rem;
      padding: 0.8rem 1.4rem;
      border-radius: 10px;
      text-decoration: none;
    }
    .hero-trust-bar {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #E2E8F0;
      font-size: 0.82rem;
      color: #64748B;
      font-weight: 600;
    }
    .stars { color: #F59E0B; font-size: 0.95rem; }

    /* WORKSHOP SHOWCASE CARD */
    .workshop-card {
      background: #0B132B;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(15,23,42,0.18);
      border: 1px solid #1E293B;
      color: white;
    }
    .workshop-card-img {
      height: 240px;
      background-size: cover;
      background-position: center;
      position: relative;
    }
    .workshop-bay-tag {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(16, 185, 129, 0.95);
      color: white;
      font-weight: 800;
      font-size: 0.75rem;
      padding: 0.35rem 0.75rem;
      border-radius: 9999px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    }
    .workshop-card-body {
      padding: 1.5rem;
    }
    .workshop-card-body h3 {
      font-size: 1.25rem;
      margin-bottom: 0.5rem;
      color: #F8FAFC;
    }
    .workshop-status-row {
      display: flex;
      justify-content: space-between;
      padding: 0.65rem 0;
      border-bottom: 1px solid #1E293B;
      font-size: 0.82rem;
    }
    .workshop-status-row:last-child { border-bottom: none; }
    .workshop-card-perks {
      background: #111D3D;
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      font-size: 0.75rem;
      font-weight: 700;
      color: #93C5FD;
      border-top: 1px solid #1E293B;
    }

    /* SYSTEM 3: SERVICE CATALOG */
    .section-padding { padding: 4.5rem 0; }
    .section-title-wrap {
      text-align: center;
      max-width: 760px;
      margin: 0 auto 2.5rem;
    }
    .section-badge {
      font-size: 0.75rem;
      font-weight: 800;
      color: #1E3A8A;
      background: #EFF6FF;
      border: 1px solid #DBEAFE;
      padding: 0.25rem 0.85rem;
      border-radius: 9999px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      display: inline-block;
      margin-bottom: 0.75rem;
    }
    .section-title {
      font-size: 2.25rem;
      font-weight: 800;
      color: #0F172A;
      letter-spacing: -0.02em;
      margin-bottom: 0.75rem;
    }
    .section-desc { font-size: 1rem; color: #64748B; }

    /* Filter pills */
    .filter-pills {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.5rem;
      margin-bottom: 2.5rem;
    }
    .filter-pill {
      background: white;
      border: 1px solid #CBD5E1;
      padding: 0.45rem 1rem;
      border-radius: 9999px;
      font-size: 0.8rem;
      font-weight: 700;
      color: #475569;
      cursor: pointer;
      transition: all 0.15s;
    }
    .filter-pill.active, .filter-pill:hover {
      background: #1E3A8A;
      color: white;
      border-color: #1E3A8A;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }
    .service-card {
      background: white;
      border-radius: 16px;
      padding: 1.6rem;
      border: 1px solid #E2E8F0;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
      display: flex;
      flex-col;
      justify-content: space-between;
      transition: transform 0.15s, box-shadow 0.15s, border-color 0.15s;
    }
    .service-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 24px -4px rgba(0,0,0,0.08);
      border-color: #93C5FD;
    }
    .service-card-top { margin-bottom: 1.25rem; }
    .service-price-tag {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 800;
      color: #0284C7;
      background: #F0F9FF;
      padding: 0.2rem 0.6rem;
      border-radius: 6px;
      margin-bottom: 0.75rem;
    }
    .service-card-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: #0F172A;
      margin-bottom: 0.5rem;
    }
    .service-card-desc {
      font-size: 0.85rem;
      color: #64748B;
      line-height: 1.55;
      margin-bottom: 1rem;
    }
    .symptom-box {
      background: #F8FAFC;
      border-radius: 8px;
      padding: 0.65rem 0.85rem;
      font-size: 0.78rem;
      color: #334155;
      margin-bottom: 1rem;
    }
    .symptom-title { font-weight: 700; color: #D97706; margin-bottom: 0.2rem; }
    .btn-card-book {
      width: 100%;
      background: #EFF6FF;
      color: #1E3A8A;
      font-weight: 700;
      font-size: 0.82rem;
      padding: 0.6rem 0;
      border-radius: 8px;
      border: 1px solid #DBEAFE;
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
    }
    .btn-card-book:hover {
      background: #1E3A8A;
      color: white;
    }

    /* NYS Inspection Spotlight */
    .inspection-banner {
      background: linear-gradient(135deg, #1E3A8A, #0284C7);
      color: white;
      border-radius: 16px;
      padding: 2rem 2.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      flex-wrap: wrap;
    }
    .inspection-banner h3 { font-size: 1.45rem; margin-bottom: 0.4rem; }
    .inspection-banner p { font-size: 0.92rem; opacity: 0.9; max-width: 650px; }

    /* SYSTEM 4: COST ESTIMATOR ENGINE */
    .estimator-section {
      background: white;
      border-top: 1px solid #E2E8F0;
      border-bottom: 1px solid #E2E8F0;
    }
    .estimator-box {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 20px;
      padding: 2.25rem;
      max-width: 960px;
      margin: 0 auto;
      box-shadow: 0 10px 30px rgba(0,0,0,0.03);
    }
    .estimator-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }
    .form-group { margin-bottom: 1.25rem; }
    .form-group label {
      display: block;
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #475569;
      margin-bottom: 0.4rem;
    }
    .form-select, .form-input {
      width: 100%;
      padding: 0.65rem 0.9rem;
      border: 1px solid #CBD5E1;
      border-radius: 8px;
      font-size: 0.9rem;
      background: white;
      color: #0F172A;
    }
    .preset-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-top: 0.5rem;
    }
    .preset-chip {
      background: white;
      border: 1px solid #CBD5E1;
      padding: 0.3rem 0.65rem;
      border-radius: 6px;
      font-size: 0.72rem;
      font-weight: 700;
      color: #1E3A8A;
      cursor: pointer;
    }
    .preset-chip:hover { background: #EFF6FF; }
    .service-checklist {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      margin-top: 0.5rem;
      max-height: 280px;
      overflow-y: auto;
      padding-right: 0.5rem;
    }
    .service-check-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: white;
      border: 1px solid #E2E8F0;
      padding: 0.65rem 0.85rem;
      border-radius: 8px;
      font-size: 0.85rem;
      cursor: pointer;
    }
    .service-check-item:hover { border-color: #93C5FD; }
    .service-check-item input { margin-right: 0.6rem; }
    .estimate-result-card {
      background: #09101D;
      color: white;
      border-radius: 16px;
      padding: 1.75rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .estimate-price-display {
      font-size: 2.5rem;
      font-weight: 800;
      color: #38BDF8;
      letter-spacing: -0.03em;
      margin: 0.5rem 0;
    }
    .estimate-turnaround {
      background: #111D3D;
      border-radius: 8px;
      padding: 0.75rem 1rem;
      font-size: 0.82rem;
      color: #93C5FD;
      margin-bottom: 1.5rem;
    }

    /* SYSTEM 5: LIVE REPAIR TRACKER & BAY MONITOR */
    .tracker-section { background: #F1F5F9; }
    .tracker-box {
      background: white;
      border: 1px solid #E2E8F0;
      border-radius: 20px;
      padding: 2rem;
      margin-bottom: 3rem;
      box-shadow: 0 10px 25px rgba(0,0,0,0.03);
    }
    .tracker-input-row {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }
    .tracker-input {
      flex: 1;
      min-width: 240px;
      padding: 0.75rem 1.15rem;
      border: 2px solid #CBD5E1;
      border-radius: 10px;
      font-size: 0.95rem;
      font-weight: 600;
    }
    .btn-track {
      background: #1E3A8A;
      color: white;
      font-weight: 700;
      padding: 0.75rem 1.5rem;
      border-radius: 10px;
      border: none;
      cursor: pointer;
    }
    .demo-order-buttons {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
      font-size: 0.78rem;
      color: #64748B;
      margin-bottom: 2rem;
    }
    .demo-btn {
      background: #F1F5F9;
      border: 1px solid #CBD5E1;
      padding: 0.25rem 0.65rem;
      border-radius: 6px;
      font-weight: 700;
      color: #1E3A8A;
      cursor: pointer;
    }

    /* Stepper */
    .stepper {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 0.5rem;
      position: relative;
      margin-bottom: 2rem;
    }
    .step-item {
      text-align: center;
      position: relative;
    }
    .step-number {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #E2E8F0;
      color: #64748B;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 0.85rem;
      margin: 0 auto 0.5rem;
      transition: all 0.2s;
    }
    .step-item.completed .step-number { background: #10B981; color: white; }
    .step-item.active .step-number { background: #1E3A8A; color: white; box-shadow: 0 0 0 4px #DBEAFE; }
    .step-title { font-size: 0.72rem; font-weight: 700; color: #475569; }

    /* Bay Occupancy Grid */
    .bays-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1rem;
    }
    .bay-card {
      background: white;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .bay-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.78rem;
      font-weight: 800;
      color: #64748B;
    }
    .bay-vehicle { font-size: 0.98rem; font-weight: 800; color: #0F172A; }
    .bay-tech { font-size: 0.8rem; color: #475569; }

    /* SYSTEM 6: PILLARS */
    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.5rem;
    }
    .pillar-card {
      background: white;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.75rem;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
    }
    .pillar-icon {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      background: #EFF6FF;
      color: #1E3A8A;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.35rem;
      margin-bottom: 1rem;
    }
    .pillar-title { font-size: 1.15rem; font-weight: 800; color: #0F172A; margin-bottom: 0.5rem; }
    .pillar-desc { font-size: 0.88rem; color: #64748B; line-height: 1.6; }

    /* SYSTEM 7: REVIEWS */
    .reviews-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.5rem;
    }
    .review-card {
      background: white;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.75rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .review-quote { font-size: 0.92rem; color: #334155; line-height: 1.6; margin-bottom: 1.25rem; font-style: italic; }
    .review-author { display: flex; align-items: center; gap: 0.75rem; }
    .review-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #1E3A8A;
      color: white;
      font-weight: 800;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* SYSTEM 8: TRANSIT & LOCATION */
    .transit-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      background: white;
      border-radius: 20px;
      padding: 2.5rem;
      border: 1px solid #E2E8F0;
    }
    .drive-times-list {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
      margin-top: 1rem;
    }
    .drive-time-card {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      padding: 0.75rem 1rem;
      border-radius: 10px;
      font-size: 0.82rem;
    }

    /* SYSTEM 9: MODAL */
    .modal-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.75);
      backdrop-filter: blur(4px);
      z-index: 1000;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .modal-overlay.open { display: flex; }
    .modal-card {
      background: white;
      border-radius: 20px;
      max-width: 600px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      padding: 2rem;
      position: relative;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    }
    .modal-close {
      position: absolute;
      top: 1.25rem;
      right: 1.25rem;
      background: #F1F5F9;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      cursor: pointer;
      font-weight: 800;
      color: #64748B;
    }

    /* SYSTEM 10: FOOTER */
    footer {
      background: #09101D;
      color: #94A3B8;
      padding: 4rem 0 2rem;
      font-size: 0.85rem;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 3rem;
      margin-bottom: 3rem;
    }
    .footer-reg-box {
      background: #111D3D;
      border: 1px solid #1E293B;
      padding: 1.25rem;
      border-radius: 10px;
      margin-top: 1rem;
      font-size: 0.78rem;
      color: #CBD5E1;
      line-height: 1.6;
    }

    @media (max-width: 900px) {
      .hero-grid, .estimator-grid, .transit-grid, .footer-grid { grid-template-columns: 1fr; }
      .hero h1 { font-size: 2.2rem; }
      .stepper { grid-template-columns: repeat(3, 1fr); gap: 1rem; }
      .nav-links { display: none; }
    }
  </style>
</head>
<body>

  <!-- SYSTEM 1: TOP NYC STATUS BANNER -->
  <div class="top-banner">
    <div class="container top-banner-inner">
      <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
        <span class="badge-dmv">${stateCert}</span>
        <span>📍 ${address} (5 min from Queensboro Bridge)</span>
        <span>🕒 Mon–Fri 7:30 AM – 6:30 PM | Sat 8 AM – 4 PM</span>
      </div>
      <div style="display: flex; align-items: center; gap: 1rem;">
        <a href="#tracker" class="live-indicator" style="text-decoration: none;">
          <span class="pulse-dot"></span>
          <span>Track My Vehicle</span>
        </a>
        <a href="tel:${towingHotline.replace(/[^0-9]/g, '')}" class="tow-hotline-btn">
          🚨 24/7 Tow Hotline: ${towingHotline}
        </a>
      </div>
    </div>
  </div>

  <!-- MAIN NAVIGATION -->
  <header>
    <div class="container nav-inner">
      <a href="#" class="logo">
        <div class="logo-emblem">🐬</div>
        <div>
          <div class="logo-text">${brandName}</div>
          <div class="logo-sub">NYS Certified Service Center</div>
        </div>
      </a>
      <ul class="nav-links">
        <li><a href="#services">Services</a></li>
        <li><a href="#estimator">Cost Estimator</a></li>
        <li><a href="#tracker">Live Bay Status</a></li>
        <li><a href="#specialties">NYC Specialties</a></li>
        <li><a href="#reviews">Reviews</a></li>
        <li><a href="#location">Directions & Transit</a></li>
      </ul>
      <div class="nav-cta-group">
        <a href="tel:${phone.replace(/[^0-9]/g, '')}" class="btn-call">📞 ${phone}</a>
        <button class="btn-book" onclick="openBookingModal()">Book Appointment</button>
      </div>
    </div>
  </header>

  <!-- SYSTEM 2: INTERACTIVE HERO SECTION -->
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <div class="hero-badge-live">
          <span class="pulse-dot"></span>
          <span>Shop Open • 6 Bays Operating • ~20 Min Walk-In Wait</span>
        </div>
        <h1>Engineered for NYC Potholes, BQE Grind & Stop-and-Go Traffic</h1>
        <p class="hero-sub">
          Stop getting ripped off by dealership bills. Dealership-level German & Domestic diagnostics with digital video inspections sent directly to your phone before touching a single bolt.
        </p>
        <div class="hero-perks">
          <div class="hero-perk-item"><span class="hero-perk-check">✓</span> 24-Month / 24,000-Mile Warranty</div>
          <div class="hero-perk-item"><span class="hero-perk-check">✓</span> Video & Photo Reports to Phone</div>
          <div class="hero-perk-item"><span class="hero-perk-check">✓</span> 30-Minute NYS Inspections</div>
          <div class="hero-perk-item"><span class="hero-perk-check">✓</span> Hunter Hawkeye Laser Alignment</div>
        </div>
        <div class="hero-actions">
          <button class="btn-lg-primary" onclick="openBookingModal()">Schedule Service</button>
          <a href="#estimator" class="btn-lg-secondary">Instant Cost Estimator</a>
          <a href="#tracker" class="btn-lg-ghost">Live Bay Status</a>
        </div>
        <div class="hero-trust-bar">
          <div><span class="stars">★★★★★</span> <strong>4.9 / 5.0</strong> (784+ NYC Reviews)</div>
          <div>•</div>
          <div><strong>ASE Master Certified</strong></div>
          <div>•</div>
          <div><strong>Bosch Authorized</strong></div>
        </div>
      </div>

      <!-- Workshop Showcase Card -->
      <div class="workshop-card">
        <div class="workshop-card-img" style="background-image: url('https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80');">
          <div class="workshop-bay-tag">6 Bays Open</div>
        </div>
        <div class="workshop-card-body">
          <h3>Northern Blvd Facility</h3>
          <p style="font-size: 0.82rem; color: #94A3B8; margin-bottom: 1rem;">Equipped with 6 Rotary commercial lifts, Hunter Hawkeye laser alignment rack, and factory OEM scan computers.</p>
          <div class="workshop-status-row">
            <span style="color: #94A3B8;">Walk-In NYS Inspection Lane:</span>
            <span style="color: #34D399; font-weight: 700;">Open (No Line)</span>
          </div>
          <div class="workshop-status-row">
            <span style="color: #94A3B8;">Subway Commuter Shuttle:</span>
            <span style="color: #60A5FA; font-weight: 700;">Operating Every 15 Min</span>
          </div>
        </div>
        <div class="workshop-card-perks">
          <span>⚡ Same-Day Brakes & Inspection</span>
          <span>🔑 24/7 Key Drop Box</span>
          <span>🚇 Shuttle to LIC Subway</span>
        </div>
      </div>
    </div>
  </section>

  <!-- SYSTEM 3: FULL SERVICE MECHANICAL CATALOG -->
  <section id="services" class="section-padding">
    <div class="container">
      <div class="section-title-wrap">
        <span class="section-badge">System 3: Mechanical & Inspection Catalog</span>
        <h2 class="section-title">Comprehensive NYC Repair & Maintenance</h2>
        <p class="section-desc">Factory-certified technicians using OEM parts and precision alignment machines calibrated for harsh city streets.</p>
      </div>

      <!-- Category Filter Pills -->
      <div class="filter-pills">
        <button class="filter-pill active" onclick="filterServices('all', this)">All Services</button>
        <button class="filter-pill" onclick="filterServices('inspection', this)">NYS Inspection</button>
        <button class="filter-pill" onclick="filterServices('suspension', this)">NYC Potholes & Suspension</button>
        <button class="filter-pill" onclick="filterServices('brakes', this)">Brakes & Rotors</button>
        <button class="filter-pill" onclick="filterServices('engine', this)">Engine & Diagnostics</button>
        <button class="filter-pill" onclick="filterServices('fluids', this)">Oil & Fluids</button>
        <button class="filter-pill" onclick="filterServices('tires', this)">Bent Rims & Tires</button>
        <button class="filter-pill" onclick="filterServices('ac', this)">A/C Climate</button>
      </div>

      <!-- Services Grid -->
      <div class="services-grid" id="servicesGrid">
        
        <!-- 1. NYS Inspection -->
        <div class="service-card" data-cat="inspection">
          <div class="service-card-top">
            <span class="service-price-tag">$37 Regulated State Fee</span>
            <h3 class="service-card-title">NYS Safety & Emissions Inspection</h3>
            <p class="service-card-desc">Mandatory annual state inspection. Electronic OBD-II emissions check, gas cap integrity, brake pad depth, and window tint meter compliance.</p>
            <div class="symptom-box">
              <div class="symptom-title">When You Need It:</div>
              Annual renewal sticker expiring, or registration transfer.
            </div>
          </div>
          <button class="btn-card-book" onclick="bookSpecificService('NYS Safety & Emissions Inspection')">Book NYS Inspection</button>
        </div>

        <!-- 2. Pothole & Suspension -->
        <div class="service-card" data-cat="suspension">
          <div class="service-card-top">
            <span class="service-price-tag">From $180 • Free Laser Check</span>
            <h3 class="service-card-title">NYC Pothole & Suspension Overhaul</h3>
            <p class="service-card-desc">Hunter Hawkeye 3D digital laser alignment, control arms, struts, ball joints, sway bar links, and subframe centering built for BQE/FDR craters.</p>
            <div class="symptom-box">
              <div class="symptom-title">Symptoms:</div>
              Vehicle pulling right, steering vibration over bumps, clunking.
            </div>
          </div>
          <button class="btn-card-book" onclick="bookSpecificService('NYC Pothole & Suspension Overhaul')">Book Suspension Service</button>
        </div>

        <!-- 3. Ceramic Brakes -->
        <div class="service-card" data-cat="brakes">
          <div class="service-card-top">
            <span class="service-price-tag">From $220 • Same-Day</span>
            <h3 class="service-card-title">Complete Ceramic Brakes & Rotors</h3>
            <p class="service-card-desc">Low-dust ceramic brake pads, micro-balanced ventilated discs, hardware shims, caliper slider lubrication, and DOT 4 brake fluid pressure flush.</p>
            <div class="symptom-box">
              <div class="symptom-title">Symptoms:</div>
              High-pitched squeal, pulsing pedal when stopping on highway off-ramps.
            </div>
          </div>
          <button class="btn-card-book" onclick="bookSpecificService('Complete Ceramic Brakes & Rotors')">Book Brake Service</button>
        </div>

        <!-- 4. Engine Diagnostics -->
        <div class="service-card" data-cat="engine">
          <div class="service-card-top">
            <span class="service-price-tag">OEM Tool Scanning</span>
            <h3 class="service-card-title">Advanced Engine Diagnostics</h3>
            <p class="service-card-desc">Factory OEM scan computers: BMW ISTA, Porsche PIWIS, Mercedes Xentry, Audi VAG-COM. Live sensor telemetry and EVAP smoke testing.</p>
            <div class="symptom-box">
              <div class="symptom-title">Symptoms:</div>
              Yellow Check Engine light, rough idle in traffic, limp mode.
            </div>
          </div>
          <button class="btn-card-book" onclick="bookSpecificService('Advanced Engine Diagnostics')">Book Diagnostics</button>
        </div>

        <!-- 5. Synthetic Oil -->
        <div class="service-card" data-cat="fluids">
          <div class="service-card-top">
            <span class="service-price-tag">From $89 • 30 Minutes</span>
            <h3 class="service-card-title">Synthetic Oil & Multi-Point Inspection</h3>
            <p class="service-card-desc">Liqui-Moly / Mobil 1 European full-synthetic fluid, Mann OEM filter replacement, fluid top-offs, and 40-point digital photo report sent to your phone.</p>
            <div class="symptom-box">
              <div class="symptom-title">Interval:</div>
              Every 5,000 - 7,500 miles of NYC stop-and-go driving.
            </div>
          </div>
          <button class="btn-card-book" onclick="bookSpecificService('Synthetic Oil & Multi-Point Inspection')">Book Oil Service</button>
        </div>

        <!-- 6. A/C Climate -->
        <div class="service-card" data-cat="ac">
          <div class="service-card-top">
            <span class="service-price-tag">R134a & R1234yf Systems</span>
            <h3 class="service-card-title">A/C Evacuation & Recharge</h3>
            <p class="service-card-desc">Complete refrigerant vacuum test, UV dye leak detection, compressor oil replenish, and digital vent temperature testing for heavy Midtown traffic.</p>
            <div class="symptom-box">
              <div class="symptom-title">Symptoms:</div>
              Warm air blowing at idle in tunnel or bridge traffic.
            </div>
          </div>
          <button class="btn-card-book" onclick="bookSpecificService('A/C Evacuation & Recharge')">Book A/C Service</button>
        </div>

        <!-- 7. Transmission & Drivetrain -->
        <div class="service-card" data-cat="engine">
          <div class="service-card-top">
            <span class="service-price-tag">DSG & Automatic</span>
            <h3 class="service-card-title">Transmission, Clutch & Drivetrain</h3>
            <p class="service-card-desc">Mechatronic valve bodies, CV axle swaps, DSG/dual-clutch services, differential fluid exchanges, and transfer case maintenance.</p>
            <div class="symptom-box">
              <div class="symptom-title">Symptoms:</div>
              Delayed shift engagement, clunking during acceleration from stops.
            </div>
          </div>
          <button class="btn-card-book" onclick="bookSpecificService('Transmission, Clutch & Drivetrain')">Book Drivetrain Service</button>
        </div>

        <!-- 8. Rims & Tires -->
        <div class="service-card" data-cat="tires">
          <div class="service-card-top">
            <span class="service-price-tag">Hydraulic Truing Machine</span>
            <h3 class="service-card-title">Bent Rim Straightening & Tires</h3>
            <p class="service-card-desc">Hydraulic wheel repair, road-force balancing, low-profile and run-flat mounting, bead leak sealing, and pothole blowout tire replacements.</p>
            <div class="symptom-box">
              <div class="symptom-title">Symptoms:</div>
              Vibrating steering wheel over 45 MPH, slow tire pressure loss.
            </div>
          </div>
          <button class="btn-card-book" onclick="bookSpecificService('Bent Rim Straightening & Tires')">Book Rim Straightening</button>
        </div>

      </div>

      <!-- NYS Inspection Spotlight -->
      <div class="inspection-banner">
        <div>
          <h3>Official NYS DMV Safety & Emissions Lane #7128941</h3>
          <p>Walk-ins welcome all day. Fast 30-minute turnarounds with state-connected OBD-II computerized emissions inspection. Regulated NYS fee of $37.</p>
        </div>
        <button class="btn-lg-primary" style="background: white; color: #1E3A8A;" onclick="openBookingModal('NYS Inspection Lane')">Reserve Walk-In Priority</button>
      </div>
    </div>
  </section>

  <!-- SYSTEM 4: INSTANT REPAIR & COST ESTIMATOR ENGINE -->
  <section id="estimator" class="section-padding estimator-section">
    <div class="container">
      <div class="section-title-wrap">
        <span class="section-badge">System 4: Interactive Cost Engine</span>
        <h2 class="section-title">Instant Repair & Cost Estimator</h2>
        <p class="section-desc">Select your vehicle specs and check repair items to calculate real-time parts & labor estimates and guaranteed turnaround times.</p>
      </div>

      <div class="estimator-box">
        <div class="estimator-grid">
          <!-- Controls -->
          <div>
            <div class="form-group">
              <label>1. Vehicle Year</label>
              <select id="estYear" class="form-select" onchange="calculateEstimate()">
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023" selected>2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
                <option value="2020">2020</option>
                <option value="2019">2019</option>
                <option value="2018">2018</option>
                <option value="2017">2017</option>
                <option value="2015">2015</option>
                <option value="2010">2010</option>
              </select>
            </div>

            <div class="form-group">
              <label>2. Vehicle Make</label>
              <select id="estMake" class="form-select" onchange="calculateEstimate()">
                <option value="BMW" selected>BMW (European)</option>
                <option value="Audi">Audi / VW (European)</option>
                <option value="Mercedes">Mercedes-Benz (European)</option>
                <option value="Porsche">Porsche (European Specialist)</option>
                <option value="Toyota">Toyota / Lexus (Japanese)</option>
                <option value="Honda">Honda / Acura (Japanese)</option>
                <option value="Subaru">Subaru (AWD Specialist)</option>
                <option value="Tesla">Tesla (EV Certified)</option>
                <option value="Ford">Ford / Domestic</option>
              </select>
            </div>

            <div class="form-group">
              <label>Quick Cost Presets</label>
              <div class="preset-chips">
                <button type="button" class="preset-chip" onclick="applyPreset('inspection_oil')">NYS Inspection + Oil ($126)</button>
                <button type="button" class="preset-chip" onclick="applyPreset('pothole')">NYC Pothole Impact & Rim</button>
                <button type="button" class="preset-chip" onclick="applyPreset('brakes')">Ceramic Brakes</button>
              </div>
            </div>

            <div class="form-group">
              <label>Select Needed Services</label>
              <div class="service-checklist">
                <label class="service-check-item">
                  <span><input type="checkbox" id="svc_insp" value="37" onchange="calculateEstimate()"> NYS Safety & Emissions Inspection</span>
                  <strong>$37</strong>
                </label>
                <label class="service-check-item">
                  <span><input type="checkbox" id="svc_oil" value="89" checked onchange="calculateEstimate()"> Synthetic Oil Change (Liqui-Moly)</span>
                  <strong>$89 - $125</strong>
                </label>
                <label class="service-check-item">
                  <span><input type="checkbox" id="svc_brakes" value="280" onchange="calculateEstimate()"> Ceramic Brake Pads & Rotors</span>
                  <strong>$280 - $490</strong>
                </label>
                <label class="service-check-item">
                  <span><input type="checkbox" id="svc_align" value="180" onchange="calculateEstimate()"> Hunter Hawkeye 4-Wheel Laser Alignment</span>
                  <strong>$180</strong>
                </label>
                <label class="service-check-item">
                  <span><input type="checkbox" id="svc_rim" value="160" onchange="calculateEstimate()"> Bent Rim Hydraulic Straightening</span>
                  <strong>$160 / wheel</strong>
                </label>
                <label class="service-check-item">
                  <span><input type="checkbox" id="svc_diag" value="140" onchange="calculateEstimate()"> OEM Computer Diagnostic (ISTA / PIWIS)</span>
                  <strong>$140</strong>
                </label>
              </div>
            </div>

            <div style="margin-top: 0.75rem;">
              <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; font-weight: 700; color: #10B981;">
                <input type="checkbox" checked disabled> Complimentary 40-Point Digital Photo Report ($0)
              </label>
            </div>
          </div>

          <!-- Dynamic Result Display -->
          <div class="estimate-result-card">
            <div>
              <span style="font-size: 0.75rem; font-weight: 800; color: #94A3B8; text-transform: uppercase; letter-spacing: 0.08em;">Instant Live Estimate Range</span>
              <div class="estimate-price-display" id="estPriceDisplay">$89 - $125</div>
              <p style="font-size: 0.82rem; color: #94A3B8; line-height: 1.5; margin-bottom: 1.25rem;">
                Includes certified technician labor, OEM replacement fluids/parts, and digital photo inspection proof sent before authorization.
              </p>
            </div>

            <div>
              <div class="estimate-turnaround">
                <strong style="color: white; display: block; margin-bottom: 0.2rem;">⚡ Estimated Turnaround:</strong>
                <span id="estTurnaround">Same-Day Completion • Ready by 4:30 PM</span>
              </div>
              <button class="btn-lg-primary" style="width: 100%;" onclick="scheduleWithEstimate()">Schedule With This Estimate →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SYSTEM 5: LIVE REPAIR TRACKER & BAY MONITOR -->
  <section id="tracker" class="section-padding tracker-section">
    <div class="container">
      <div class="section-title-wrap">
        <span class="section-badge">System 5: Real-Time Floor Status</span>
        <h2 class="section-title">Live Shop Floor Bay Monitor & Repair Tracker</h2>
        <p class="section-desc">Search your repair order ticket or NY license plate to see live milestone updates and active technician notes.</p>
      </div>

      <!-- Customer Tracker Box -->
      <div class="tracker-box">
        <div class="tracker-input-row">
          <input type="text" id="trackInput" class="tracker-input" placeholder="Enter Ticket # (e.g. DLP-8421) or NY License Plate...">
          <button class="btn-track" onclick="searchTicket()">Track Vehicle</button>
        </div>

        <div class="demo-order-buttons">
          <span>Click Demo Orders:</span>
          <button class="demo-btn" onclick="loadDemoTicket('DLP-8421')">DLP-8421 (2023 BMW M3 - Ready)</button>
          <button class="demo-btn" onclick="loadDemoTicket('DLP-5520')">DLP-5520 (2021 Toyota Camry - Laser Alignment)</button>
          <button class="demo-btn" onclick="loadDemoTicket('DLP-9104')">DLP-9104 (2020 Audi Q7 - Active Repair)</button>
        </div>

        <!-- Stepper -->
        <div class="stepper" id="stepper">
          <div class="step-item completed" id="step1">
            <div class="step-number">1</div>
            <div class="step-title">Checked In & Walkthrough</div>
          </div>
          <div class="step-item completed" id="step2">
            <div class="step-number">2</div>
            <div class="step-title">Lift Inspection & Photos</div>
          </div>
          <div class="step-item completed" id="step3">
            <div class="step-number">3</div>
            <div class="step-title">OEM Parts Delivered</div>
          </div>
          <div class="step-item completed" id="step4">
            <div class="step-number">4</div>
            <div class="step-title">Active Repair & Torque</div>
          </div>
          <div class="step-item completed" id="step5">
            <div class="step-number">5</div>
            <div class="step-title">Laser Alignment & Test</div>
          </div>
          <div class="step-item active" id="step6">
            <div class="step-number">6</div>
            <div class="step-title">Ready for Pickup</div>
          </div>
        </div>

        <!-- Ticket Details Box -->
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 1.5rem;" id="ticketDetailBox">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; flex-wrap: wrap;">
            <div>
              <span style="font-size: 0.75rem; font-weight: 800; color: #1E3A8A; text-transform: uppercase;">Ticket # DLP-8421</span>
              <h4 style="font-size: 1.25rem; font-weight: 800;" id="ticketVehicle">2023 BMW M3 Competition (Plate: JKL-4821)</h4>
            </div>
            <span style="background: #10B981; color: white; font-weight: 800; font-size: 0.78rem; padding: 0.35rem 0.85rem; border-radius: 9999px;" id="ticketStatus">
              Ready for Customer Pickup
            </span>
          </div>
          <p style="font-size: 0.88rem; color: #475569; line-height: 1.6;" id="ticketNotes">
            <strong>Lead Tech Notes (Mike R.):</strong> Hunter Hawkeye 4-wheel alignment completed after replacing front-right control arm bushing. Front toe adjusted to OEM spec (+0.02°). Test-driven over Northern Blvd pavement joints with zero pull and zero noise. Car washed and parked in customer bay #2.
          </p>
        </div>
      </div>

      <!-- Live 6-Bay Floor Monitor -->
      <h3 style="font-size: 1.35rem; font-weight: 800; margin-bottom: 1rem; color: #0F172A;">Active Workshop Floor Status (All 6 Bays)</h3>
      <div class="bays-grid">
        <div class="bay-card">
          <div class="bay-header">
            <span>BAY 1: LASER ALIGNMENT RACK</span>
            <span style="color: #10B981;">● OCCUPIED</span>
          </div>
          <div class="bay-vehicle">2023 BMW M3</div>
          <div class="bay-tech">Tech: Mike R. • Hunter 4-Wheel Align • Est. 15 min</div>
        </div>

        <div class="bay-card">
          <div class="bay-header">
            <span>BAY 2: NYS INSPECTION & OBD-II</span>
            <span style="color: #10B981;">● OCCUPIED</span>
          </div>
          <div class="bay-vehicle">2021 Toyota Camry</div>
          <div class="bay-tech">Tech: Dave S. • Emissions & Safety • Est. 10 min</div>
        </div>

        <div class="bay-card">
          <div class="bay-header">
            <span>BAY 3: HEAVY MECHANICAL</span>
            <span style="color: #10B981;">● OCCUPIED</span>
          </div>
          <div class="bay-vehicle">2020 Audi Q7</div>
          <div class="bay-tech">Tech: Carlos V. • Ceramic Rotors & Calipers • Est. 35 min</div>
        </div>

        <div class="bay-card">
          <div class="bay-header">
            <span>BAY 4: ENGINE DIAGNOSTICS & DYNO</span>
            <span style="color: #10B981;">● OCCUPIED</span>
          </div>
          <div class="bay-vehicle">2022 Porsche Macan</div>
          <div class="bay-tech">Tech: Alex K. • ISTA Sensor Calibration • Est. 25 min</div>
        </div>

        <div class="bay-card">
          <div class="bay-header">
            <span>BAY 5: SUSPENSION & STEERING</span>
            <span style="color: #10B981;">● OCCUPIED</span>
          </div>
          <div class="bay-vehicle">2019 Mercedes E350</div>
          <div class="bay-tech">Tech: Dimitri M. • BQE Pothole Control Arms • Est. 45 min</div>
        </div>

        <div class="bay-card">
          <div class="bay-header">
            <span>BAY 6: EXPRESS MAINTENANCE</span>
            <span style="color: #38BDF8;">○ TURNING OVER</span>
          </div>
          <div class="bay-vehicle">2024 Subaru Outback</div>
          <div class="bay-tech">Tech: Sam B. • Liqui-Moly Synthetic • Est. 5 min</div>
        </div>
      </div>
    </div>
  </section>

  <!-- SYSTEM 6: NYC SPECIFIC SPECIALTIES -->
  <section id="specialties" class="section-padding">
    <div class="container">
      <div class="section-title-wrap">
        <span class="section-badge">System 6: NYC-Specific Engineering</span>
        <h2 class="section-title">Built for NYC Street Realities</h2>
        <p class="section-desc">Six specialized operational pillars designed specifically to protect NYC drivers from aggressive wear and downtime.</p>
      </div>

      <div class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-icon">💥</div>
          <h3 class="pillar-title">The NYC Pothole Clinic</h3>
          <p class="pillar-desc">Hydraulic rim truing, ball joints, and subframe centering built to reverse crater damage from the BQE, FDR, and bridge expansion joints.</p>
        </div>

        <div class="pillar-card">
          <div class="pillar-icon">🚕</div>
          <h3 class="pillar-title">TLC & Rideshare Fleet Priority</h3>
          <p class="pillar-desc">Rapid turnaround lanes for NYC Uber, Lyft, and yellow medallion taxi drivers to minimize off-the-road downtime.</p>
        </div>

        <div class="pillar-card">
          <div class="pillar-icon">🇩🇪</div>
          <h3 class="pillar-title">Factory European Diagnostics</h3>
          <p class="pillar-desc">ISTA, PIWIS, and Xentry OEM scanners allowing dealership-level diagnosis for BMW, Porsche, Mercedes, and Audi at independent rates.</p>
        </div>

        <div class="pillar-card">
          <div class="pillar-icon">🔑</div>
          <h3 class="pillar-title">24/7 Key Drop & Commuter Hub</h3>
          <p class="pillar-desc">Monitored safe-deposit lockbox located 2 minutes from 46th St subway station for effortless pre-work commuter drop-offs.</p>
        </div>

        <div class="pillar-card">
          <div class="pillar-icon">🚨</div>
          <h3 class="pillar-title">Emergency NYC Flatbed Towing</h3>
          <p class="pillar-desc">24/7 direct tow-to-bay priority dispatch for bridge, expressway, and outer-borough breakdowns.</p>
        </div>

        <div class="pillar-card">
          <div class="pillar-icon">📱</div>
          <h3 class="pillar-title">Digital Transparency Promise</h3>
          <p class="pillar-desc">High-resolution photo and video inspection proof sent to your phone before any work is authorized. Zero surprise charges.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- SYSTEM 7: CUSTOMER REVIEWS & FEEDBACK -->
  <section id="reviews" class="section-padding" style="background: #F8FAFC;">
    <div class="container">
      <div class="section-title-wrap">
        <span class="section-badge">System 7: Verified Neighborhood Feedback</span>
        <h2 class="section-title">4.9 ★ Rating Across 784+ NYC Reviews</h2>
        <p class="section-desc">Filtered by neighborhood from drivers across Long Island City, Astoria, Williamsburg, and Upper East Side.</p>
      </div>

      <!-- Neighborhood Filter Pills -->
      <div class="filter-pills">
        <button class="filter-pill active" onclick="filterReviews('all', this)">All Neighborhoods</button>
        <button class="filter-pill" onclick="filterReviews('astoria', this)">Astoria</button>
        <button class="filter-pill" onclick="filterReviews('lic', this)">Long Island City</button>
        <button class="filter-pill" onclick="filterReviews('williamsburg', this)">Williamsburg</button>
        <button class="filter-pill" onclick="filterReviews('ues', this)">Upper East Side</button>
      </div>

      <div class="reviews-grid" id="reviewsGrid">
        <div class="review-card" data-hood="astoria">
          <p class="review-quote">"Dealership wanted $3,800 claiming I needed a full steering rack after hitting a monster crater on Northern Blvd. Dolphin put it on the Hunter laser rack, proved it was just a bent tie rod, fixed it for $340, and had it ready before 3 PM."</p>
          <div class="review-author">
            <div class="review-avatar">MP</div>
            <div>
              <strong style="display: block; font-size: 0.92rem;">Marcus P.</strong>
              <span style="font-size: 0.78rem; color: #64748B;">Astoria • 2022 BMW M3 • Pothole Alignment</span>
            </div>
          </div>
        </div>

        <div class="review-card" data-hood="lic">
          <p class="review-quote">"They texted me high-res video proof of my ceramic brake pads and rotor micrometer readings before touching anything. Dropped my car at 7:30 AM, walked to the M train, and picked it up sparkling clean after work."</p>
          <div class="review-author">
            <div class="review-avatar">SK</div>
            <div>
              <strong style="display: block; font-size: 0.92rem;">Sarah K.</strong>
              <span style="font-size: 0.78rem; color: #64748B;">Long Island City • 2021 Audi A4 • Ceramic Brakes</span>
            </div>
          </div>
        </div>

        <div class="review-card" data-hood="williamsburg">
          <p class="review-quote">"Finally an independent NYC shop with factory PIWIS Porsche computers. Alex diagnosed an intermittent vacuum line fault code that had stumped two other mechanics. Transparent, polite, and zero upsells."</p>
          <div class="review-author">
            <div class="review-avatar">DL</div>
            <div>
              <strong style="display: block; font-size: 0.92rem;">David L.</strong>
              <span style="font-size: 0.78rem; color: #64748B;">Williamsburg • 2020 Porsche Macan • Diagnostics</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SYSTEM 8: LOCATION, TRANSIT & HOURS -->
  <section id="location" class="section-padding">
    <div class="container">
      <div class="transit-grid">
        <div>
          <span class="section-badge">System 8: Location & Transit Hub</span>
          <h2 style="font-size: 1.85rem; font-weight: 800; margin-bottom: 0.75rem; color: #0F172A;">43-18 Northern Boulevard</h2>
          <p style="font-size: 0.92rem; color: #64748B; margin-bottom: 1.5rem; line-height: 1.6;">
            Conveniently situated 5 minutes from the Queensboro Bridge, BQE (I-278), and Grand Central Parkway. Two blocks from key commuter subway stations.
          </p>

          <h4 style="font-size: 0.95rem; font-weight: 800; margin-bottom: 0.5rem;">Commuter Transit Proximity:</h4>
          <div style="font-size: 0.85rem; color: #334155; line-height: 1.8; margin-bottom: 1.5rem;">
            <div>🚇 <strong>M & R Subway:</strong> 46th St Station (2-minute walk)</div>
            <div>🚇 <strong>N & W Subway:</strong> 39th Ave – Dutch Kills (5-minute walk)</div>
            <div>🚌 <strong>Q32 & Q101 Buses:</strong> Direct stop outside shop entrance</div>
          </div>

          <h4 style="font-size: 0.95rem; font-weight: 800; margin-bottom: 0.5rem;">Drive-Time Cheat Sheet:</h4>
          <div class="drive-times-list">
            <div class="drive-time-card"><strong>Midtown Manhattan:</strong> 5–8 min</div>
            <div class="drive-time-card"><strong>Astoria:</strong> 3–5 min</div>
            <div class="drive-time-card"><strong>Williamsburg:</strong> 8–12 min</div>
            <div class="drive-time-card"><strong>Upper East Side:</strong> 10 min</div>
          </div>
        </div>

        <div>
          <h3 style="font-size: 1.35rem; font-weight: 800; margin-bottom: 1rem; color: #0F172A;">Operating Schedule</h3>
          <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 1.25rem; font-size: 0.88rem; line-height: 2; margin-bottom: 1.5rem;">
            <div style="display: flex; justify-content: space-between;"><span>Monday – Friday:</span> <strong>7:30 AM – 6:30 PM</strong></div>
            <div style="display: flex; justify-content: space-between;"><span>Saturday:</span> <strong>8:00 AM – 4:00 PM</strong></div>
            <div style="display: flex; justify-content: space-between;"><span>Sunday:</span> <strong>Emergency Tow-In & Key Drop Only</strong></div>
          </div>

          <div style="background: #EFF6FF; border: 1px solid #DBEAFE; border-radius: 12px; padding: 1.25rem;">
            <strong style="color: #1E3A8A; display: block; margin-bottom: 0.4rem;">🔑 24/7 Camera-Monitored Key Drop Box:</strong>
            <p style="font-size: 0.82rem; color: #475569; line-height: 1.5;">
              Dropping off before opening? Park in our secure lot, fill out the envelope at the drop box by Door B, and slide your keys inside. We confirm receipt via SMS at 7:30 AM.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SYSTEM 9: INTERACTIVE BOOKING MODAL -->
  <div class="modal-overlay" id="bookingModal">
    <div class="modal-card">
      <button class="modal-close" onclick="closeBookingModal()">✕</button>
      <span class="section-badge" style="margin-bottom: 0.5rem;">System 9: Online Reservation</span>
      <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.4rem; color: #0F172A;">Schedule Service Appointment</h3>
      <p style="font-size: 0.85rem; color: #64748B; margin-bottom: 1.5rem;">Pre-populates your requested services and locks in arrival turnaround priority.</p>

      <form id="bookingForm" onsubmit="handleBookingSubmit(event)">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
          <div>
            <label style="font-size: 0.75rem; font-weight: 700; color: #475569;">Vehicle Year & Make</label>
            <input type="text" id="modalVehicle" class="form-input" placeholder="e.g. 2023 BMW M3" required>
          </div>
          <div>
            <label style="font-size: 0.75rem; font-weight: 700; color: #475569;">License Plate (Optional)</label>
            <input type="text" id="modalPlate" class="form-input" placeholder="e.g. NY JKL-4821">
          </div>
        </div>

        <div class="form-group">
          <label>Selected Service</label>
          <input type="text" id="modalService" class="form-input" value="NYS Safety & Emissions Inspection + Full Diagnostics" required>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
          <div>
            <label style="font-size: 0.75rem; font-weight: 700; color: #475569;">Preferred Date</label>
            <input type="date" id="modalDate" class="form-input" required>
          </div>
          <div>
            <label style="font-size: 0.75rem; font-weight: 700; color: #475569;">Arrival Slot</label>
            <select class="form-select" id="modalSlot">
              <option value="7:30 AM Early Commuter Drop">7:30 AM Early Commuter Drop</option>
              <option value="10:00 AM Mid-Morning">10:00 AM Mid-Morning</option>
              <option value="1:00 PM Afternoon">1:00 PM Afternoon</option>
              <option value="4:30 PM Express Drop">4:30 PM Express Drop</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>Drop-Off Preference</label>
          <select class="form-select" id="modalDropType">
            <option value="Front Desk Service">Front Desk Service (Speak with Service Advisor)</option>
            <option value="24/7 Secure Key Drop Box">24/7 Secure Key Drop Box (Early/Overnight)</option>
            <option value="Customer Lounge">Wait in Customer Lounge (WiFi, Espresso & Workspace)</option>
          </select>
        </div>

        <div style="margin-bottom: 1.25rem;">
          <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; font-weight: 700; color: #1E3A8A;">
            <input type="checkbox" id="modalShuttle"> Need Free Shuttle to LIC Subway / Queensboro Bridge?
          </label>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
          <div>
            <label style="font-size: 0.75rem; font-weight: 700; color: #475569;">Your Full Name</label>
            <input type="text" id="modalName" class="form-input" placeholder="e.g. John Miller" required>
          </div>
          <div>
            <label style="font-size: 0.75rem; font-weight: 700; color: #475569;">Mobile Phone (for SMS updates)</label>
            <input type="tel" id="modalPhone" class="form-input" placeholder="(555) 000-0000" required>
          </div>
        </div>

        <button type="submit" class="btn-lg-primary" style="width: 100%;">Confirm Appointment & Generate Ticket Code →</button>
      </form>

      <!-- Confirmation Receipt (Hidden initially) -->
      <div id="bookingReceipt" style="display: none; text-align: center; padding: 1.5rem 0;">
        <div style="font-size: 3rem; margin-bottom: 0.5rem;">🎉</div>
        <h3 style="font-size: 1.5rem; font-weight: 800; color: #0F172A; margin-bottom: 0.25rem;">Appointment Confirmed!</h3>
        <p style="font-size: 0.85rem; color: #64748B; margin-bottom: 1.25rem;">Your reservation receipt has been logged on the workshop floor.</p>
        <div style="background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 12px; padding: 1.25rem; margin-bottom: 1.5rem; text-align: left;">
          <div style="font-size: 0.75rem; font-weight: 800; color: #166534; text-transform: uppercase;">Ticket Confirmation Code</div>
          <div style="font-size: 1.75rem; font-weight: 800; color: #15803D;" id="receiptCode">DLP-4821</div>
          <div style="font-size: 0.85rem; color: #166534; margin-top: 0.5rem;" id="receiptSummary"></div>
        </div>
        <button class="btn-lg-primary" onclick="closeBookingModal()">Done & Close</button>
      </div>
    </div>
  </div>

  <!-- SYSTEM 10: FOOTER & LEGAL DISCLOSURES -->
  <footer>
    <div class="container footer-grid">
      <div>
        <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.75rem;">
          <div style="font-size: 1.5rem;">🐬</div>
          <strong style="font-size: 1.25rem; color: white;">${brandName}</strong>
        </div>
        <p style="font-size: 0.85rem; line-height: 1.6; max-width: 440px;">
          Queens & NYC's high-technology independent service facility. Built around transparency, certified master mechanics, and dealership scan technology.
        </p>
        <div class="footer-reg-box">
          <strong>Official State Regulatory Credentials:</strong><br>
          • ${stateCert}<br>
          • ${repairShopReg}<br>
          • ${epaCert}<br>
          All motor oil, hydraulic fluids, and batteries are recycled strictly according to NYS Department of Environmental Conservation standards.
        </div>
      </div>

      <div>
        <h4 style="color: white; font-size: 0.95rem; margin-bottom: 1rem;">Core Services</h4>
        <ul style="list-style: none; line-height: 2; font-size: 0.82rem;">
          <li><a href="#services" style="color: #94A3B8; text-decoration: none;">NYS Emissions Inspection</a></li>
          <li><a href="#services" style="color: #94A3B8; text-decoration: none;">Hunter Laser Alignment</a></li>
          <li><a href="#services" style="color: #94A3B8; text-decoration: none;">Ceramic Brake Overhaul</a></li>
          <li><a href="#services" style="color: #94A3B8; text-decoration: none;">European ISTA Diagnostics</a></li>
          <li><a href="#services" style="color: #94A3B8; text-decoration: none;">Bent Rim Straightening</a></li>
        </ul>
      </div>

      <div>
        <h4 style="color: white; font-size: 0.95rem; margin-bottom: 1rem;">Direct Contact</h4>
        <div style="line-height: 1.8; font-size: 0.85rem;">
          <div>📞 Service: <a href="tel:${phone.replace(/[^0-9]/g, '')}" style="color: white; font-weight: 700; text-decoration: none;">${phone}</a></div>
          <div>🚨 Towing: <a href="tel:${towingHotline.replace(/[^0-9]/g, '')}" style="color: #F87171; font-weight: 700; text-decoration: none;">${towingHotline}</a></div>
          <div>📍 ${address}</div>
          <div style="margin-top: 1rem;">
            <button class="btn-book" style="background: #2563EB;" onclick="openBookingModal()">Book Appointment</button>
          </div>
        </div>
      </div>
    </div>

    <div class="container" style="border-top: 1px solid #1E293B; padding-top: 1.5rem; display: flex; justify-content: space-between; font-size: 0.78rem; flex-wrap: wrap; gap: 1rem;">
      <div>© 2026 ${brandName}. All rights reserved. Registered in Queens, New York.</div>
      <div>Designed with Corvane Agency Architecture</div>
    </div>
  </footer>

  <!-- INTERACTIVE JAVASCRIPT LOGIC -->
  <script>
    // 1. Service Filter Pills
    function filterServices(category, btn) {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const cards = document.querySelectorAll('.service-card');
      cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-cat') === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    // 2. Reviews Filter Pills
    function filterReviews(neighborhood, btn) {
      document.querySelectorAll('#reviews .filter-pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const cards = document.querySelectorAll('.review-card');
      cards.forEach(card => {
        if (neighborhood === 'all' || card.getAttribute('data-hood') === neighborhood) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    // 3. Cost Estimator Calculator
    function calculateEstimate() {
      let minTotal = 0;
      let maxTotal = 0;
      const make = document.getElementById('estMake').value;
      const isEuro = ['BMW', 'Audi', 'Mercedes', 'Porsche'].includes(make);
      const mult = isEuro ? 1.25 : 1.0;

      if (document.getElementById('svc_insp').checked) { minTotal += 37; maxTotal += 37; }
      if (document.getElementById('svc_oil').checked) { minTotal += Math.round(89 * mult); maxTotal += Math.round(125 * mult); }
      if (document.getElementById('svc_brakes').checked) { minTotal += Math.round(280 * mult); maxTotal += Math.round(490 * mult); }
      if (document.getElementById('svc_align').checked) { minTotal += Math.round(180 * mult); maxTotal += Math.round(180 * mult); }
      if (document.getElementById('svc_rim').checked) { minTotal += Math.round(160 * mult); maxTotal += Math.round(220 * mult); }
      if (document.getElementById('svc_diag').checked) { minTotal += Math.round(140 * mult); maxTotal += Math.round(140 * mult); }

      if (minTotal === 0) {
        document.getElementById('estPriceDisplay').innerText = "$0";
        document.getElementById('estTurnaround').innerText = "Please select at least 1 service above";
      } else {
        document.getElementById('estPriceDisplay').innerText = "$" + minTotal + " - $" + maxTotal;
        if (maxTotal > 400) {
          document.getElementById('estTurnaround').innerText = "⚡ Same-Day Completion • Ready by 5:30 PM";
        } else {
          document.getElementById('estTurnaround').innerText = "⚡ Express In-and-Out • Ready in 45-60 Mins";
        }
      }
    }

    function applyPreset(preset) {
      document.getElementById('svc_insp').checked = false;
      document.getElementById('svc_oil').checked = false;
      document.getElementById('svc_brakes').checked = false;
      document.getElementById('svc_align').checked = false;
      document.getElementById('svc_rim').checked = false;
      document.getElementById('svc_diag').checked = false;

      if (preset === 'inspection_oil') {
        document.getElementById('svc_insp').checked = true;
        document.getElementById('svc_oil').checked = true;
      } else if (preset === 'pothole') {
        document.getElementById('svc_align').checked = true;
        document.getElementById('svc_rim').checked = true;
      } else if (preset === 'brakes') {
        document.getElementById('svc_brakes').checked = true;
      }
      calculateEstimate();
    }

    function scheduleWithEstimate() {
      const year = document.getElementById('estYear').value;
      const make = document.getElementById('estMake').value;
      const price = document.getElementById('estPriceDisplay').innerText;
      openBookingModal(year + " " + make + " (Estimated: " + price + ")");
    }

    // 4. Repair Tracker Logic
    const demoTickets = {
      'DLP-8421': {
        vehicle: '2023 BMW M3 Competition (Plate: JKL-4821)',
        status: 'Ready for Customer Pickup',
        statusColor: '#10B981',
        step: 6,
        notes: 'Lead Tech Notes (Mike R.): Hunter Hawkeye 4-wheel alignment completed after replacing front-right control arm bushing. Front toe adjusted to OEM spec (+0.02°). Test-driven over Northern Blvd pavement joints with zero pull and zero noise. Car washed and parked in customer bay #2.'
      },
      'DLP-5520': {
        vehicle: '2021 Toyota Camry Hybrid (Plate: NYC-9824)',
        status: 'Laser Alignment & Road Test in Progress',
        statusColor: '#3B82F6',
        step: 5,
        notes: 'Lead Tech Notes (Dave S.): NYS emissions inspection passed OBD-II test. Tie rod ends torqued to 65 ft-lbs. Currently performing Hunter laser alignment rack compensation sweep.'
      },
      'DLP-9104': {
        vehicle: '2020 Audi Q7 3.0T (Plate: NY-55102)',
        status: 'Active Mechanical Repair (Rotors & Pads)',
        statusColor: '#F59E0B',
        step: 4,
        notes: 'Lead Tech Notes (Carlos V.): New OEM Brembo ceramic brake pads and micro-balanced rotors mounted. Performing DOT 4 pressure brake fluid exchange now.'
      }
    };

    function loadDemoTicket(ticketId) {
      document.getElementById('trackInput').value = ticketId;
      searchTicket();
    }

    function searchTicket() {
      const val = (document.getElementById('trackInput').value || '').trim().toUpperCase();
      const ticket = demoTickets[val] || demoTickets['DLP-8421'];

      document.getElementById('ticketVehicle').innerText = ticket.vehicle;
      document.getElementById('ticketStatus').innerText = ticket.status;
      document.getElementById('ticketStatus').style.backgroundColor = ticket.statusColor;
      document.getElementById('ticketNotes').innerHTML = ticket.notes;

      for (let i = 1; i <= 6; i++) {
        const el = document.getElementById('step' + i);
        el.className = 'step-item';
        if (i < ticket.step) {
          el.classList.add('completed');
        } else if (i === ticket.step) {
          el.classList.add('active');
        }
      }
    }

    // 5. Booking Modal Logic
    function openBookingModal(customService) {
      if (customService) {
        document.getElementById('modalService').value = customService;
      }
      // Set today's date as min
      const today = new Date().toISOString().split('T')[0];
      document.getElementById('modalDate').min = today;
      document.getElementById('modalDate').value = today;

      document.getElementById('bookingForm').style.display = 'block';
      document.getElementById('bookingReceipt').style.display = 'none';
      document.getElementById('bookingModal').classList.add('open');
    }

    function closeBookingModal() {
      document.getElementById('bookingModal').classList.remove('open');
    }

    function bookSpecificService(serviceName) {
      openBookingModal(serviceName);
    }

    function handleBookingSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('modalName').value;
      const date = document.getElementById('modalDate').value;
      const slot = document.getElementById('modalSlot').value;
      const svc = document.getElementById('modalService').value;

      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const code = "DLP-" + randomNum;

      document.getElementById('receiptCode').innerText = code;
      document.getElementById('receiptSummary').innerHTML = "<strong>Customer:</strong> " + name + "<br><strong>Scheduled:</strong> " + date + " (" + slot + ")<br><strong>Service:</strong> " + svc;

      document.getElementById('bookingForm').style.display = 'none';
      document.getElementById('bookingReceipt').style.display = 'block';
    }

    // Set min date on load
    document.addEventListener('DOMContentLoaded', () => {
      const today = new Date().toISOString().split('T')[0];
      const dateInput = document.getElementById('modalDate');
      if (dateInput) dateInput.value = today;
    });
  </script>
</body>
</html>`;
}
