(() => {
  "use strict";

  const translations = {
    en: {
      switch_label: "View:",
      switch_old: "Classic page",
      nav_about: "About",
      nav_services: "Services",
      nav_clients: "Clients",
      nav_fleet: "Fleet",
      nav_why: "Why Us",
      nav_contact: "Contact",
      nav_call: "Call",
      hero_eyebrow: "Bengaluru · Corporate EV transport",
      hero_headline: "Reliable corporate employee transport across Bangalore",
      hero_support:
        "PR Travels runs daily office and campus commuting with a 30-vehicle all-electric fleet — plus flight-timed airport transfers, outstation journeys, and local EV hire. Available 24/7 for teams that need punctual, dependable mobility.",
      hero_cta: "Request a corporate quote",
      hero_orbit_hint: "Browse the fleet",
      hero_scroll: "Scroll",
      offer_tag: "Deepavali Special",
      offer_pct: "20% OFF",
      offer_line: "Seasonal offer · corporate EV",
      offer_code_label: "Use code",
      offer_code: "DEEP20",
      about_eyebrow: "About us",
      about_title: "Corporate mobility partner for Bengaluru",
      about_p1:
        "PR Travels is a Bengaluru-based travel logistics partner. Our expertise is corporate employee transportation — moving teams to offices and campuses on time, every day, with an all-electric fleet of 30 vehicles and dedicated support from booking to drop-off.",
      about_p2:
        "Vehicles are maintained on a regular schedule and chauffeurs are briefed for campus and shift routes. Alongside corporate commuting, we provide airport transfers, outstation journeys, and local EV rentals — available 24/7 so workforce travel stays on schedule.",
      about_base: "Based in Nandini Layout, Bengaluru — supporting corporate and personal travel across the city.",
      services_eyebrow: "Services",
      services_title: "Tailored corporate transportation solutions",
      services_lead:
        "Corporate employee transport is our primary service — with airport, outstation, and local EV travel that can scale with your workforce.",
      service_corporate_tag: "Primary service",
      service_corporate_title: "Corporate employee transportation",
      service_corporate_body:
        "Customisable routes and shift-ready schedules for daily office and campus commuting across Bengaluru — punctual pickups on an all-electric fleet built for corporate operations.",
      service_airport_title: "Airport transfers",
      service_airport_body:
        "Flight-synced pickups and drop-offs with clear coordination from gate timing to drop point — ideal for executives and visiting teams.",
      service_outstation_title: "Outstation journeys",
      service_outstation_body:
        "Chauffeur-driven long-distance travel planned around your itinerary, with EV comfort for full-day business routes.",
      service_local_title: "Local EV rentals",
      service_local_body:
        "Flexible city hire for meetings, client visits, and same-day Bengaluru travel when you need a dependable EV on demand.",
      service_more: "Learn more",
      clients_eyebrow: "Corporate routes",
      clients_title: "Serving Bengaluru enterprise campuses",
      clients_lead:
        "We provide employee transportation for major corporate sites in Bengaluru. Company names below indicate campuses and corridors we serve or have served.",
      clients_site: "Bengaluru",
      clients_note: "Campus employee transport",
      clients_disclaimer:
        "Logos identify organisations connected to routes we operate or have operated. They do not imply exclusive partnership or endorsement.",
      fleet_eyebrow: "Our fleet",
      fleet_title: "All-electric fleet for corporate routes",
      fleet_lead:
        "A 30-vehicle EV fleet for employee transport, airport transfers, outstation journeys, and local hire — quiet, regularly maintained, and selected for Bengaluru commuting comfort.",
      fleet_counter_label: "EV Fleet",
      fleet_counter_sub: "100% electric · maintained for daily ops",
      fleet_mode_saturn: "Saturn Ring",
      fleet_mode_turntable: "Turntable",
      fleet_mode_helix: "Helix Lift",
      fleet_mode_coverflow: "Coverflow",
      fleet_drag_hint: "Use arrows or drag · choose a view above",
      fleet_pod_xpress: "Group and airport EV — spacious cabin for team and terminal runs.",
      fleet_pod_byd: "Seven-seat EV for longer corporate days and visitor movement.",
      fleet_pod_nexon: "Compact city EV for campus shuttles and tight schedules.",
      fleet_pod_windsor: "Everyday Bengaluru EV for local hire and short corporate hops.",
      fleet_cta: "Discuss fleet for your campus",
      why_eyebrow: "Why Us",
      why_title: "Reliable corporate transport, built for your schedule",
      why_lead:
        "Talk to us about employee routes, airport movements, or outstation travel — we plan operations around campus timing, not the other way around.",
      why_24_title: "Available 24/7",
      why_24_body: "Round-the-clock coordination so early shifts, late drops, and flight timings stay covered.",
      why_fleet_title: "30-vehicle EV fleet",
      why_fleet_body:
        "All-electric Xpress-T, eMax 7, Nexon, and Windsor options for corporate routes, airport, outstation, and local hire — with lower cabin noise and cleaner site arrivals.",
      why_corporate_title: "Corporate-ready operations",
      why_corporate_body:
        "Employee transportation aligned to Bengaluru campus schedules for teams that cannot afford missed pickups.",
      why_schedule_title: "Safety-minded operations",
      why_schedule_body:
        "Regular vehicle maintenance, route briefings for chauffeurs, and trip planning that prioritises punctuality and passenger safety.",
      contact_eyebrow: "Contact",
      contact_title: "Discuss your corporate transport needs",
      contact_lead:
        "Call, WhatsApp, or send a note with your company and route requirements — we respond with practical next steps.",
      contact_location: "Location",
      contact_phone: "Phone",
      contact_email: "Email",
      contact_follow: "Follow us",
      form_name_label: "Your name",
      form_company_label: "Company",
      form_email_label: "Work email",
      form_message_label: "Route or requirement",
      form_name_ph: "Your name*",
      form_company_ph: "Company name",
      form_email_ph: "Work email*",
      form_message_ph: "Tell us about routes, headcount, or timing*",
      form_hint: "*Required fields",
      form_privacy: "We use your details only to respond to this enquiry.",
      form_submit: "Request a callback",
      form_sending: "Sending…",
      form_success: "Thanks — we received your message and will respond shortly.",
      form_error: "Could not send right now. Please call or WhatsApp us instead.",
      footer_copy: "© {year} PR Travels. All rights reserved.",
      menu_open: "Open menu",
      menu_close: "Close menu",
    },
    kn: {
      switch_label: "ನೋಡಿ:",
      switch_old: "ಕ್ಲಾಸಿಕ್ ಪುಟ",
      nav_about: "ನಮ್ಮ ಬಗ್ಗೆ",
      nav_services: "ಸೇವೆಗಳು",
      nav_clients: "ಕ್ಲೈಂಟ್‌ಗಳು",
      nav_fleet: "ವಾಹನಗಳು",
      nav_why: "ಏಕೆ ನಾವು",
      nav_contact: "ಸಂಪರ್ಕ",
      nav_call: "ಕರೆ ಮಾಡಿ",
      hero_eyebrow: "ಬೆಂಗಳೂರು · ಕಾರ್ಪೊರೇಟ್ EV ಸಾರಿಗೆ",
      hero_headline: "ಬೆಂಗಳೂರಿನಾದ್ಯಂತ ನಂಬಲರ್ಹ ಕಾರ್ಪೊರೇಟ್ ಉದ್ಯೋಗಿ ಸಾರಿಗೆ",
      hero_support:
        "ಪಿಆರ್ ಟ್ರಾವೆಲ್ಸ್ 30 ವಿದ್ಯುತ್ ವಾಹನಗಳ EV ಫ್ಲೀಟ್‌ನೊಂದಿಗೆ ದೈನಂದಿನ ಕಚೇರಿ ಮತ್ತು ಕ್ಯಾಂಪಸ್ ಸಂಚಾರ ನಿರ್ವಹಿಸುತ್ತದೆ — ಜೊತೆಗೆ ವಿಮಾನ-ಸಮಯಕ್ಕೆ ಹೊಂದಿದ ವರ್ಗಾವಣೆ, ಹೊರನಗರ ಪ್ರಯಾಣ ಮತ್ತು ಸ್ಥಳೀಯ EV ಬಾಡಿಗೆ. ಸಮಯಪಾಲನೆ ಬೇಕಾದ ತಂಡಗಳಿಗೆ 24/7 ಲಭ್ಯ.",
      hero_cta: "ಕಾರ್ಪೊರೇಟ್ ಕೋಟ್ ಕೇಳಿ",
      hero_orbit_hint: "ಫ್ಲೀಟ್ ನೋಡಿ",
      hero_scroll: "ಸ್ಕ್ರಾಲ್",
      offer_tag: "ದೀಪಾವಳಿ ವಿಶೇಷ",
      offer_pct: "20% ರಿಯಾಯಿತಿ",
      offer_line: "ಋತುಮಾನ ಆಫರ್ · ಕಾರ್ಪೊರೇಟ್ EV",
      offer_code_label: "ಕೋಡ್",
      offer_code: "DEEP20",
      about_eyebrow: "ನಮ್ಮ ಬಗ್ಗೆ",
      about_title: "ಬೆಂಗಳೂರಿಗಾಗಿ ಕಾರ್ಪೊರೇಟ್ ಮೊಬಿಲಿಟಿ ಪಾಲುದಾರ",
      about_p1:
        "ಪಿಆರ್ ಟ್ರಾವೆಲ್ಸ್ ಬೆಂಗಳೂರು ಆಧಾರಿತ ಪ್ರಯಾಣ ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಪಾಲುದಾರ. ನಮ್ಮ ಪರಿಣತಿ ಕಾರ್ಪೊರೇಟ್ ಉದ್ಯೋಗಿ ಸಾರಿಗೆ — ತಂಡಗಳನ್ನು ಕಚೇರಿ ಮತ್ತು ಕ್ಯಾಂಪಸ್‌ಗಳಿಗೆ ಪ್ರತಿದಿನ ಸಮಯಕ್ಕೆ ಸಾಗಿಸುವುದು, 30 ವಿದ್ಯುತ್ ವಾಹನಗಳ EV ಫ್ಲೀಟ್ ಮತ್ತು ಬುಕಿಂಗ್‌ನಿಂದ ಡ್ರಾಪ್‌ವರೆಗೆ ಮೀಸಲು ಬೆಂಬಲ.",
      about_p2:
        "ವಾಹನಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಚಾಲಕರಿಗೆ ಕ್ಯಾಂಪಸ್/ಶಿಫ್ಟ್ ಮಾರ್ಗಗಳ ಬಗ್ಗೆ ಸೂಚನೆ ನೀಡಲಾಗುತ್ತದೆ. ಕಾರ್ಪೊರೇಟ್ ಸಂಚಾರದ ಜೊತೆಗೆ ವಿಮಾನ ನಿಲ್ದಾಣ ವರ್ಗಾವಣೆ, ಹೊರನಗರ ಪ್ರಯಾಣ ಮತ್ತು ಸ್ಥಳೀಯ EV ಬಾಡಿಗೆ — 24/7 ಲಭ್ಯ.",
      about_base: "ನಂದಿನಿ ಲೇಔಟ್, ಬೆಂಗಳೂರು — ನಗರಾದ್ಯಂತ ಕಾರ್ಪೊರೇಟ್ ಮತ್ತು ವೈಯಕ್ತಿಕ ಪ್ರಯಾಣಕ್ಕೆ ಬೆಂಬಲ.",
      services_eyebrow: "ಸೇವೆಗಳು",
      services_title: "ಹೊಂದಿಸಿದ ಕಾರ್ಪೊರೇಟ್ ಸಾರಿಗೆ ಪರಿಹಾರಗಳು",
      services_lead:
        "ಕಾರ್ಪೊರೇಟ್ ಉದ್ಯೋಗಿ ಸಾರಿಗೆ ನಮ್ಮ ಮುಖ್ಯ ಸೇವೆ — ನಿಮ್ಮ ಕಾರ್ಯಪಡೆಯೊಂದಿಗೆ ವಿಸ್ತರಿಸಬಹುದಾದ ವಿಮಾನ ನಿಲ್ದಾಣ, ಹೊರನಗರ ಮತ್ತು ಸ್ಥಳೀಯ EV ಪ್ರಯಾಣ.",
      service_corporate_tag: "ಮುಖ್ಯ ಸೇವೆ",
      service_corporate_title: "ಕಾರ್ಪೊರೇಟ್ ಉದ್ಯೋಗಿ ಸಾರಿಗೆ",
      service_corporate_body:
        "ಬೆಂಗಳೂರಿನಾದ್ಯಂತ ದೈನಂದಿನ ಕಚೇರಿ ಮತ್ತು ಕ್ಯಾಂಪಸ್ ಸಂಚಾರಕ್ಕೆ ಹೊಂದಿಸಬಹುದಾದ ಮಾರ್ಗಗಳು ಮತ್ತು ಶಿಫ್ಟ್-ಸಿದ್ಧ ವೇಳಾಪಟ್ಟಿ — ಸಮಯಕ್ಕೆ ಪಿಕಪ್, ಸಂಪೂರ್ಣ ವಿದ್ಯುತ್ ಫ್ಲೀಟ್.",
      service_airport_title: "ವಿಮಾನ ನಿಲ್ದಾಣ ವರ್ಗಾವಣೆ",
      service_airport_body:
        "ವಿಮಾನ ವೇಳೆಗೆ ಹೊಂದಿದ ಪಿಕಪ್/ಡ್ರಾಪ್ ಮತ್ತು ಸ್ಪಷ್ಟ ಸಮನ್ವಯ — ಎಕ್ಸಿಕ್ಯೂಟಿವ್ ಮತ್ತು ಅತಿಥಿ ತಂಡಗಳಿಗೆ ಸೂಕ್ತ.",
      service_outstation_title: "ಹೊರನಗರ ಪ್ರಯಾಣ",
      service_outstation_body:
        "ನಿಮ್ಮ ಪ್ರಯಾಣ ಯೋಜನೆಗೆ ಅನುಗುಣವಾದ ಚಾಫರ್-ಡ್ರಿವನ್ ದೂರದ ಪ್ರಯಾಣ — ಪೂರ್ಣ ದಿನದ ವ್ಯಾಪಾರ ಮಾರ್ಗಗಳಿಗೆ EV ಸೌಕರ್ಯ.",
      service_local_title: "ಸ್ಥಳೀಯ EV ಬಾಡಿಗೆ",
      service_local_body:
        "ಸಭೆಗಳು, ಕ್ಲೈಂಟ್ ಭೇಟಿ ಮತ್ತು ಅದೇ ದಿನದ ಬೆಂಗಳೂರು ಪ್ರಯಾಣಕ್ಕೆ ನಮ್ಯ ನಗರ EV ಬಾಡಿಗೆ.",
      service_more: "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",
      clients_eyebrow: "ಕಾರ್ಪೊರೇಟ್ ಮಾರ್ಗಗಳು",
      clients_title: "ಬೆಂಗಳೂರು ಎಂಟರ್‌ಪ್ರೈಸ್ ಕ್ಯಾಂಪಸ್‌ಗಳಿಗೆ ಸೇವೆ",
      clients_lead:
        "ಬೆಂಗಳೂರಿನ ಪ್ರಮುಖ ಕಾರ್ಪೊರೇಟ್ ಸೈಟ್‌ಗಳಿಗೆ ನಾವು ಉದ್ಯೋಗಿ ಸಾರಿಗೆ ಒದಗಿಸುತ್ತೇವೆ. ಕೆಳಗಿನ ಹೆಸರುಗಳು ನಾವು ನಿರ್ವಹಿಸುವ ಅಥವಾ ನಿರ್ವಹಿಸಿದ ಕ್ಯಾಂಪಸ್/ಕಾರಿಡಾರ್‌ಗಳನ್ನು ಸೂಚಿಸುತ್ತವೆ.",
      clients_site: "ಬೆಂಗಳೂರು",
      clients_note: "ಕ್ಯಾಂಪಸ್ ಉದ್ಯೋಗಿ ಸಾರಿಗೆ",
      clients_disclaimer:
        "ಲೋಗೋಗಳು ನಾವು ನಡೆಸುವ ಅಥವಾ ನಡೆಸಿದ ಮಾರ್ಗಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಸಂಸ್ಥೆಗಳನ್ನು ಗುರುತಿಸುತ್ತವೆ. ಅವು ವಿಶೇಷ ಪಾಲುದಾರಿಕೆ ಅಥವಾ ಅನುಮೋದನೆಯನ್ನು ಸೂಚಿಸುವುದಿಲ್ಲ.",
      fleet_eyebrow: "ನಮ್ಮ ಫ್ಲೀಟ್",
      fleet_title: "ಕಾರ್ಪೊರೇಟ್ ಮಾರ್ಗಗಳಿಗೆ ಸಂಪೂರ್ಣ ವಿದ್ಯುತ್ ಫ್ಲೀಟ್",
      fleet_lead:
        "ಉದ್ಯೋಗಿ ಸಾರಿಗೆ, ವಿಮಾನ ನಿಲ್ದಾಣ, ಹೊರನಗರ ಮತ್ತು ಸ್ಥಳೀಯ ಬಾಡಿಗೆಗೆ 30 ವಾಹನಗಳ EV ಫ್ಲೀಟ್ — ನಿಶಬ್ದ, ನಿಯಮಿತ ನಿರ್ವಹಣೆ, ಬೆಂಗಳೂರು ಸಂಚಾರಕ್ಕೆ ಆಯ್ಕೆ.",
      fleet_counter_label: "EV ಫ್ಲೀಟ್",
      fleet_counter_sub: "100% ವಿದ್ಯುತ್ · ದೈನಂದಿನ ಕಾರ್ಯಾಚರಣೆಗೆ ನಿರ್ವಹಿತ",
      fleet_mode_saturn: "ಸ್ಯಾಟರ್ನ್ ರಿಂಗ್",
      fleet_mode_turntable: "ಟರ್ನ್‌ಟೇಬಲ್",
      fleet_mode_helix: "ಹೆಲಿಕ್ಸ್ ಲಿಫ್ಟ್",
      fleet_mode_coverflow: "ಕವರ್‌ಫ್ಲೋ",
      fleet_drag_hint: "ಬಾಣಗಳು ಅಥವಾ ಎಳೆಯಿರಿ · ಮೇಲೆ ವೀಕ್ಷಣೆ ಆಯ್ಕೆ ಮಾಡಿ",
      fleet_pod_xpress: "ಗುಂಪು ಮತ್ತು ಏರ್‌ಪೋರ್ಟ್ EV — ತಂಡ ಮತ್ತು ಟರ್ಮಿನಲ್ ರನ್‌ಗಳಿಗೆ ವಿಶಾಲ ಕ್ಯಾಬಿನ್.",
      fleet_pod_byd: "ದೀರ್ಘ ಕಾರ್ಪೊರೇಟ್ ದಿನಗಳಿಗೆ ಏಳು ಆಸನಗಳ EV.",
      fleet_pod_nexon: "ಕ್ಯಾಂಪಸ್ ಶಟಲ್ ಮತ್ತು ತೀಕ್ಷ್ಣ ವೇಳಾಪಟ್ಟಿಗೆ ಕಾಂಪ್ಯಾಕ್ಟ್ ನಗರ EV.",
      fleet_pod_windsor: "ಸ್ಥಳೀಯ ಬಾಡಿಗೆ ಮತ್ತು ಸಣ್ಣ ಕಾರ್ಪೊರೇಟ್ ಹಾಪ್‌ಗಳಿಗೆ ದೈನಂದಿನ EV.",
      fleet_cta: "ನಿಮ್ಮ ಕ್ಯಾಂಪಸ್ ಫ್ಲೀಟ್ ಚರ್ಚಿಸಿ",
      why_eyebrow: "ಏಕೆ ನಾವು",
      why_title: "ನಿಮ್ಮ ವೇಳಾಪಟ್ಟಿಗೆ ನಿರ್ಮಿತ ನಂಬಲರ್ಹ ಕಾರ್ಪೊರೇಟ್ ಸಾರಿಗೆ",
      why_lead:
        "ಉದ್ಯೋಗಿ ಮಾರ್ಗಗಳು, ವಿಮಾನ ನಿಲ್ದಾಣ ಅಥವಾ ಹೊರನಗರ ಪ್ರಯಾಣದ ಬಗ್ಗೆ ಮಾತನಾಡಿ — ನಾವು ಕ್ಯಾಂಪಸ್ ಸಮಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಕಾರ್ಯಾಚರಣೆ ಯೋಜಿಸುತ್ತೇವೆ.",
      why_24_title: "24/7 ಲಭ್ಯ",
      why_24_body: "ಬೆಳಿಗ್ಗೆಯ ಶಿಫ್ಟ್, ರಾತ್ರಿ ಡ್ರಾಪ್ ಮತ್ತು ವಿಮಾನ ವೇಳೆಗಳನ್ನು ಒಳಗೊಳ್ಳುವ ದಿನರಾತ್ರಿ ಸಮನ್ವಯ.",
      why_fleet_title: "30 ವಾಹನಗಳ EV ಫ್ಲೀಟ್",
      why_fleet_body:
        "ಕಾರ್ಪೊರೇಟ್ ಮಾರ್ಗ, ವಿಮಾನ ನಿಲ್ದಾಣ, ಹೊರನಗರ ಮತ್ತು ಸ್ಥಳೀಯ ಬಾಡಿಗೆಗೆ Xpress-T, eMax 7, Nexon ಮತ್ತು Windsor — ಕಡಿಮೆ ಶಬ್ದ, ಸ್ವಚ್ಛ ಆಗಮನ.",
      why_corporate_title: "ಕಾರ್ಪೊರೇಟ್-ಸಿದ್ಧ ಕಾರ್ಯಾಚರಣೆ",
      why_corporate_body:
        "ತಪ್ಪಿದ ಪಿಕಪ್ ಸಹಿಸದ ತಂಡಗಳಿಗೆ ಬೆಂಗಳೂರು ಕ್ಯಾಂಪಸ್ ವೇಳಾಪಟ್ಟಿಗೆ ಹೊಂದಿದ ಉದ್ಯೋಗಿ ಸಾರಿಗೆ.",
      why_schedule_title: "ಸುರಕ್ಷತೆ-ಕೇಂದ್ರಿತ ಕಾರ್ಯಾಚರಣೆ",
      why_schedule_body:
        "ನಿಯಮಿತ ವಾಹನ ನಿರ್ವಹಣೆ, ಚಾಲಕರಿಗೆ ಮಾರ್ಗ ಸೂಚನೆ, ಮತ್ತು ಸಮಯಪಾಲನೆ ಹಾಗೂ ಪ್ರಯಾಣಿಕ ಸುರಕ್ಷತೆಗೆ ಆದ್ಯತೆ.",
      contact_eyebrow: "ಸಂಪರ್ಕ",
      contact_title: "ನಿಮ್ಮ ಕಾರ್ಪೊರೇಟ್ ಸಾರಿಗೆ ಅಗತ್ಯ ಚರ್ಚಿಸಿ",
      contact_lead:
        "ಕರೆ, WhatsApp ಅಥವಾ ಕಂಪನಿ ಮತ್ತು ಮಾರ್ಗದ ವಿವರಗಳೊಂದಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ — ಪ್ರಾಯೋಗಿಕ ಮುಂದಿನ ಹಂತಗಳೊಂದಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತೇವೆ.",
      contact_location: "ಸ್ಥಳ",
      contact_phone: "ಫೋನ್",
      contact_email: "ಇಮೇಲ್",
      contact_follow: "ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ",
      form_name_label: "ನಿಮ್ಮ ಹೆಸರು",
      form_company_label: "ಕಂಪನಿ",
      form_email_label: "ಕೆಲಸದ ಇಮೇಲ್",
      form_message_label: "ಮಾರ್ಗ ಅಥವಾ ಅಗತ್ಯ",
      form_name_ph: "ನಿಮ್ಮ ಹೆಸರು*",
      form_company_ph: "ಕಂಪನಿ ಹೆಸರು",
      form_email_ph: "ಕೆಲಸದ ಇಮೇಲ್*",
      form_message_ph: "ಮಾರ್ಗಗಳು, ಹೆಡ್‌ಕೌಂಟ್ ಅಥವಾ ಸಮಯದ ಬಗ್ಗೆ ತಿಳಿಸಿ*",
      form_hint: "*ಅಗತ್ಯವಿರುವ ಕ್ಷೇತ್ರಗಳು",
      form_privacy: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಈ ವಿಚಾರಣೆಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಲು ಮಾತ್ರ ಬಳಸುತ್ತೇವೆ.",
      form_submit: "ಕಾಲ್‌ಬ್ಯಾಕ್ ಕೇಳಿ",
      form_sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",
      form_success: "ಧನ್ಯವಾದಗಳು — ಸಂದೇಶ ಸಿಕ್ಕಿದೆ, ಶೀಘ್ರದಲ್ಲೇ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತೇವೆ.",
      form_error: "ಈಗ ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಿ ಅಥವಾ WhatsApp ಮಾಡಿ.",
      footer_copy: "© {year} ಪಿಆರ್ ಟ್ರಾವೆಲ್ಸ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
      menu_open: "ಮೆನು ತೆರೆಯಿರಿ",
      menu_close: "ಮೆನು ಮುಚ್ಚಿರಿ",
    },
  };

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  const navLinks = document.querySelectorAll(".nav a[href^='#']");
  const sections = document.querySelectorAll("section[id]");
  const serviceItems = document.querySelectorAll(".service-item");
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const langButtons = document.querySelectorAll(".lang-switch [data-lang]");
  const year = new Date().getFullYear();
  let currentLang = "en";

  const t = (key) => translations[currentLang][key] || translations.en[key] || key;

  const applyLanguage = (lang) => {
    currentLang = translations[lang] ? lang : "en";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && translations[currentLang][key] != null) {
        el.textContent = translations[currentLang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && translations[currentLang][key] != null) {
        el.setAttribute("placeholder", translations[currentLang][key]);
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && translations[currentLang][key] != null) {
        el.innerHTML = translations[currentLang][key].replace("{year}", String(year));
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (toggle) {
      toggle.setAttribute("aria-label", t(nav && nav.classList.contains("is-open") ? "menu_close" : "menu_open"));
    }

    try {
      localStorage.setItem("prt-lang", currentLang);
    } catch (error) {
      /* ignore */
    }
  };

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  let savedLang = "en";
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang === "kn") {
      window.location.replace("kn/");
      return;
    }
    if (queryLang && translations[queryLang]) {
      savedLang = queryLang;
    } else {
      savedLang = localStorage.getItem("prt-lang") || "en";
    }
  } catch (error) {
    savedLang = "en";
  }
  applyLanguage(savedLang);

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", t(open ? "menu_close" : "menu_open"));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", t("menu_open"));
      });
    });
  }

  if (sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  if (serviceItems.length && "IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-inview");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    serviceItems.forEach((item) => reveal.observe(item));
  } else {
    serviceItems.forEach((item) => item.classList.add("is-inview"));
  }

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!formStatus) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      formStatus.className = "form-status";
      formStatus.textContent = t("form_sending");
      formStatus.classList.add("is-visible");

      try {
        const response = await fetch("mail.php", {
          method: "POST",
          body: new FormData(form),
        });

        if (!response.ok) throw new Error("Request failed");

        formStatus.textContent = t("form_success");
        formStatus.classList.add("is-success");
        form.reset();
      } catch (error) {
        formStatus.textContent = t("form_error");
        formStatus.classList.add("is-error");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        window.setTimeout(() => {
          formStatus.className = "form-status";
          formStatus.textContent = "";
        }, 6000);
      }
    });
  }

  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduceMotion = reduceMotionQuery.matches;
  const compactQuery = window.matchMedia("(max-width: 760px)");

  /* Happy Deepavali corner greeting — mirrors classic Ugadi float */
  const deepavaliGreet = document.querySelector("[data-deepavali-greet]");
  if (deepavaliGreet) {
    const revealGreet = () => deepavaliGreet.classList.add("is-animate");
    if (reduceMotion) {
      deepavaliGreet.classList.add("is-animate");
    } else if (document.readyState === "complete") {
      setTimeout(revealGreet, 520);
    } else {
      window.addEventListener("load", () => setTimeout(revealGreet, 520));
    }
  }

  /* Mobile safety: never leave riseIn targets stuck at opacity 0 */
  window.setTimeout(() => {
    document.querySelectorAll(".hero-orbit, .hero__content, .fleet-counter, .service-item").forEach((el) => {
      if (parseFloat(getComputedStyle(el).opacity) < 0.05) {
        el.classList.add("is-inview");
        el.style.opacity = "1";
        el.style.transform = "none";
      }
    });
  }, 1800);

  /* 3D glass offer prism */
  const offerBanner = document.querySelector("[data-offer-banner]");
  if (offerBanner) {
    const stage = offerBanner.querySelector("[data-offer-tilt]");
    const showBanner = () => offerBanner.classList.add("is-visible");
    if (document.readyState === "complete") {
      setTimeout(showBanner, 380);
    } else {
      window.addEventListener("load", () => setTimeout(showBanner, 380));
    }

    const closeBtn = offerBanner.querySelector("[data-offer-close]");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        offerBanner.classList.add("is-hidden");
      });
    }

    if (stage && !reduceMotion) {
      const setTilt = (rx, ry) => {
        stage.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(0)`;
      };

      offerBanner.addEventListener("pointermove", (event) => {
        const rect = offerBanner.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        offerBanner.classList.add("is-tilting");
        setTilt(8 - py * 12, -12 + px * 16);
      });

      offerBanner.addEventListener("pointerleave", () => {
        offerBanner.classList.remove("is-tilting");
        stage.style.transform = "";
      });
    }
  }

  /* Deepavali crackers / fireworks over hero — denser blast field */
  const crackersCanvas = document.querySelector("[data-hero-crackers]");
  const heroSection = document.querySelector(".hero");
  if (crackersCanvas && heroSection && !reduceMotion) {
    const ctx = crackersCanvas.getContext("2d");
    const rockets = [];
    const sparks = [];
    const colors = [
      "#ffd36a",
      "#ff9f1c",
      "#ff4d6d",
      "#7bf1a8",
      "#4cc9f0",
      "#f72585",
      "#ffffff",
      "#ff6b35",
      "#f9c74f",
      "#90e0ef",
    ];
    let width = 0;
    let height = 0;
    let lastBurst = 0;

    const resize = () => {
      const rect = heroSection.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, compactQuery.matches ? 1.5 : 2);
      crackersCanvas.width = width * dpr;
      crackersCanvas.height = height * dpr;
      crackersCanvas.style.width = `${width}px`;
      crackersCanvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const burst = (x, y, intensity = 1) => {
      const count = Math.floor((28 + Math.random() * 26) * intensity);
      const palette = [
        colors[Math.floor(Math.random() * colors.length)],
        colors[Math.floor(Math.random() * colors.length)],
      ];
      for (let i = 0; i < count; i += 1) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.25;
        const speed = (1.4 + Math.random() * 3.6) * intensity;
        sparks.push({
          x,
          y,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          life: 1,
          decay: 0.012 + Math.random() * 0.018,
          size: 1 + Math.random() * 2.2,
          color: palette[i % 2],
        });
      }
      /* Secondary cracker pop — less frequent */
      if (Math.random() > 0.6) {
        const ox = x + (Math.random() - 0.5) * 36;
        const oy = y + (Math.random() - 0.5) * 28;
        const mini = 10 + Math.floor(Math.random() * 10);
        const c2 = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < mini; i += 1) {
          const ang = Math.random() * Math.PI * 2;
          const speed = 0.9 + Math.random() * 2.4;
          sparks.push({
            x: ox,
            y: oy,
            vx: Math.cos(ang) * speed,
            vy: Math.sin(ang) * speed,
            life: 1,
            decay: 0.02 + Math.random() * 0.022,
            size: 0.8 + Math.random() * 1.4,
            color: c2,
          });
        }
      }
    };

    const launch = () => {
      rockets.push({
        x: width * (0.08 + Math.random() * 0.84),
        y: height + 8,
        vy: -(5.2 + Math.random() * 3.4),
        vx: (Math.random() - 0.5) * 1.4,
        targetY: height * (0.14 + Math.random() * 0.4),
        color: colors[Math.floor(Math.random() * colors.length)],
        trail: [],
      });
    };

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(heroSection);

    const tick = (time) => {
      if (!visible) {
        requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (time - lastBurst > 380 + Math.random() * 420) {
        const volleys = 2 + Math.floor(Math.random() * 2);
        for (let v = 0; v < volleys; v += 1) launch();
        lastBurst = time;
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.048;
        ctx.beginPath();
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.85;
        for (let t = 1; t < r.trail.length; t += 1) {
          ctx.moveTo(r.trail[t - 1].x, r.trail[t - 1].y);
          ctx.lineTo(r.trail[t].x, r.trail[t].y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        if (r.vy >= -0.55 || r.y <= r.targetY) {
          burst(r.x, r.y, 0.7 + Math.random() * 0.35);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.042;
        s.vx *= 0.986;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(s.life, 0);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", () => window.setTimeout(resize, 250));
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", resize);
    }
    for (let i = 0; i < (compactQuery.matches ? 2 : 3); i += 1) launch();
    requestAnimationFrame(tick);
  }

  /* Hero 3D glass orbit — smooth spin / drag (unique CSS 3D, Subhiksha-inspired) */
  const orbitRoot = document.querySelector("[data-hero-orbit]");

  if (orbitRoot) {
    const stage = orbitRoot.querySelector("[data-orbit-stage]");
    const track = orbitRoot.querySelector("[data-orbit-track]");
    const cards = [...orbitRoot.querySelectorAll("[data-orbit-card]")];
    const labelEl = orbitRoot.querySelector("[data-orbit-label]");
    const subEl = orbitRoot.querySelector("[data-orbit-sub]");
    const dotsWrap = orbitRoot.querySelector("[data-orbit-dots]");
    const prevBtn = orbitRoot.querySelector("[data-orbit-prev]");
    const nextBtn = orbitRoot.querySelector("[data-orbit-next]");
    const total = cards.length;
    const step = 360 / total;
    const orbitRadius = () => (compactQuery.matches ? 150 : 210);

    let angle = 0;
    let target = 0;
    let auto = !reduceMotion;
    let dragging = false;
    let lastX = 0;
    let velocity = 0;
    let pauseTimer = null;
    let active = 0;
    let pointerId = null;

    const placeCards = () => {
      const radius = orbitRadius();
      cards.forEach((card, i) => {
        card.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
      });
    };
    placeCards();
    if (typeof compactQuery.addEventListener === "function") {
      compactQuery.addEventListener("change", placeCards);
    } else if (typeof compactQuery.addListener === "function") {
      compactQuery.addListener(placeCards);
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = cards
        .map((_, i) => `<button type="button" aria-label="Show vehicle ${i + 1}"></button>`)
        .join("");
      [...dotsWrap.children].forEach((dot, i) => {
        dot.addEventListener("click", () => {
          target = -i * step;
          bumpPause();
        });
      });
    }

    const syncActive = (forceIdx) => {
      const idx =
        typeof forceIdx === "number"
          ? ((forceIdx % total) + total) % total
          : (((Math.round(-angle / step) % total) + total) % total);
      active = idx;
      cards.forEach((card, i) => card.classList.toggle("is-active", i === active));
      if (dotsWrap) {
        [...dotsWrap.children].forEach((dot, i) => dot.classList.toggle("is-active", i === active));
      }
      const card = cards[active];
      if (card && labelEl && subEl) {
        labelEl.textContent = card.dataset.label || "";
        subEl.textContent =
          currentLang === "kn" ? card.dataset.subKn || "" : card.dataset.subEn || "";
      }
    };

    const bumpPause = (ms = 2800) => {
      auto = false;
      window.clearTimeout(pauseTimer);
      if (!reduceMotion) {
        pauseTimer = window.setTimeout(() => {
          auto = true;
        }, ms);
      }
      syncActive();
    };

    const tick = () => {
      reduceMotion = reduceMotionQuery.matches;
      if (auto && !dragging && !reduceMotion) {
        target -= compactQuery.matches ? 0.22 : 0.14;
      }
      if (!dragging) {
        target += velocity;
        velocity *= 0.94;
        if (Math.abs(velocity) < 0.01) velocity = 0;
      }
      angle += (target - angle) * 0.12;
      if (track) {
        track.style.transform = `rotateY(${angle}deg)`;
      }
      const nextIdx = (((Math.round(-angle / step) % total) + total) % total);
      if (nextIdx !== active) syncActive(nextIdx);
      requestAnimationFrame(tick);
    };

    const onDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      pointerId = event.pointerId;
      lastX = event.clientX;
      velocity = 0;
      stage?.classList.add("is-dragging");
      auto = false;
      window.clearTimeout(pauseTimer);
      try {
        stage?.setPointerCapture(event.pointerId);
      } catch (error) {
        /* ignore */
      }
      event.preventDefault();
    };

    const onMove = (event) => {
      if (!dragging) return;
      if (pointerId != null && event.pointerId !== pointerId) return;
      const dx = event.clientX - lastX;
      lastX = event.clientX;
      target += dx * (compactQuery.matches ? 0.48 : 0.35);
      velocity = dx * 0.12;
    };

    const onUp = (event) => {
      if (!dragging) return;
      if (event && pointerId != null && event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = null;
      stage?.classList.remove("is-dragging");
      const snap = Math.round(-target / step);
      target = -snap * step;
      bumpPause();
    };

    stage?.addEventListener("pointerdown", onDown, { passive: false });
    stage?.addEventListener("pointermove", onMove);
    stage?.addEventListener("pointerup", onUp);
    stage?.addEventListener("pointercancel", onUp);

    prevBtn?.addEventListener("click", () => {
      target += step;
      bumpPause();
    });
    nextBtn?.addEventListener("click", () => {
      target -= step;
      bumpPause();
    });

    // keep subtitle language in sync when lang changes
    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => window.setTimeout(syncActive, 0));
    });

    syncActive();
    requestAnimationFrame(tick);
  }

  /* Fleet theater — 4 selectable 3D modes */
  const fleetTheater = document.querySelector("[data-fleet-theater]");
  const fleetCounter = document.querySelector("[data-fleet-counter]");

  if (fleetCounter) {
    if ("IntersectionObserver" in window) {
      const counterObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-inview");
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.35 }
      );
      counterObs.observe(fleetCounter);
    } else {
      fleetCounter.classList.add("is-inview");
    }
  }

  if (fleetTheater) {
    const viewport = fleetTheater.querySelector("[data-fleet-viewport]");
    const cards = [...fleetTheater.querySelectorAll("[data-fleet-card]")];
    const labelEl = fleetTheater.querySelector("[data-fleet-label]");
    const subEl = fleetTheater.querySelector("[data-fleet-sub]");
    const prevBtn = fleetTheater.querySelector("[data-fleet-prev]");
    const nextBtn = fleetTheater.querySelector("[data-fleet-next]");
    const total = cards.length;
    const step = (Math.PI * 2) / total;

    let mode = fleetTheater.getAttribute("data-mode") || "helix";
    let angle = 0;
    let target = 0;
    let velocity = 0;
    let auto = !reduceMotion;
    let dragging = false;
    let lastX = 0;
    let pauseTimer = null;
    let active = 0;
    let lastTs = 0;
    let fleetPointerId = null;

    const wrapOffset = (value, count) => {
      let o = ((value % count) + count) % count;
      if (o > count / 2) o -= count;
      return o;
    };

    const autoSpeed = () => {
      const boost = compactQuery.matches ? 1.45 : 1;
      if (mode === "coverflow") return 0.016 * boost;
      if (mode === "helix") return 0.015 * boost;
      if (mode === "saturn") return 0.014 * boost;
      return 0.011 * boost;
    };

    const layout = (i, a) => {
      const t = a + i * step;
      const compact = compactQuery.matches;

      if (mode === "saturn") {
        /* Cards ride the gold ring track, facing camera (not edge-on) */
        const rx = compact ? 145 : 210;
        const rz = compact ? 85 : 125;
        const x = Math.sin(t) * rx;
        const z = Math.cos(t) * rz;
        /* Keep cards seated on the flattened ring plane */
        const y = 36 - Math.cos(t) * 22;
        const depth = (z + rz) / (rz * 2);
        const scale = 0.68 + depth * 0.42;
        const yaw = -Math.sin(t) * 26;
        return {
          transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${yaw}deg)`,
          opacity: 0.38 + depth * 0.62,
          scale,
          zIndex: Math.round(20 + z),
        };
      }

      if (mode === "turntable") {
        const front = Math.cos(t);
        const x = Math.sin(t) * (compact ? 110 : 160);
        const z = front * (compact ? 90 : 130);
        const y = 40 - front * 50;
        const scale = 0.62 + ((front + 1) / 2) * 0.5;
        return {
          transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${-Math.sin(t) * 35}deg)`,
          opacity: 0.4 + ((front + 1) / 2) * 0.6,
          scale,
          zIndex: Math.round(10 + z),
        };
      }

      if (mode === "helix") {
        const radius = compact ? 100 : 150;
        const x = Math.sin(t) * radius;
        const z = Math.cos(t) * radius;
        const y = Math.sin(t * 0.5 + i * 0.35) * (compact ? 70 : 95);
        const depth = (z + radius) / (radius * 2);
        const scale = 0.68 + depth * 0.4;
        const yaw = -Math.sin(t) * 28;
        return {
          transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${yaw}deg)`,
          opacity: 0.42 + depth * 0.58,
          scale,
          zIndex: Math.round(20 + z),
        };
      }

      /* coverflow — wrapped so the strip loops forever */
      const centered = -a / step;
      const offset = wrapOffset(i - centered, total);
      const spacing = compact ? 86 : 120;
      const x = offset * spacing;
      const abs = Math.abs(offset);
      const z = -abs * (compact ? 78 : 108);
      const rot = offset * 42;
      const scale = Math.max(0.72, 1 - abs * 0.12);
      return {
        transform: `translate(-50%, -50%) translate3d(${x}px, ${abs * 6}px, ${z}px) rotateY(${rot}deg)`,
        opacity: Math.max(0.4, 1 - abs * 0.18),
        scale,
        zIndex: Math.round(40 - abs * 10),
      };
    };

    const syncHud = () => {
      const idx = (((Math.round(-angle / step) % total) + total) % total);
      active = idx;
      cards.forEach((card, i) => card.classList.toggle("is-active", i === active));
      const card = cards[active];
      if (card && labelEl && subEl) {
        labelEl.textContent = card.dataset.label || "";
        subEl.textContent =
          currentLang === "kn" ? card.dataset.subKn || "" : card.dataset.subEn || "";
      }
    };

    const bumpPause = (ms = 2600) => {
      auto = false;
      window.clearTimeout(pauseTimer);
      if (!reduceMotion) {
        pauseTimer = window.setTimeout(() => {
          auto = true;
        }, ms);
      }
      syncHud();
    };

    const render = () => {
      const spinDeg = `${(-angle * 180) / Math.PI}deg`;
      if (viewport) {
        viewport.style.setProperty("--fleet-spin", spinDeg);
      }
      cards.forEach((card, i) => {
        const pose = layout(i, angle);
        card.style.transform = `${pose.transform} scale(${pose.scale})`;
        card.style.opacity = String(pose.opacity);
        card.style.zIndex = String(pose.zIndex);
      });
    };

    const tick = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(2.5, (ts - lastTs) / 16.67);
      lastTs = ts;
      reduceMotion = reduceMotionQuery.matches;

      if (auto && !dragging && !reduceMotion) {
        target -= autoSpeed() * dt;
      }
      if (!dragging) {
        target += velocity * dt;
        velocity *= Math.pow(0.92, dt);
        if (Math.abs(velocity) < 0.0004) velocity = 0;
      }

      /* Frame-rate independent easing — smoother helix / coverflow follow */
      const ease = 1 - Math.pow(0.86, dt);
      angle += (target - angle) * ease;
      render();

      const nextIdx = (((Math.round(-angle / step) % total) + total) % total);
      if (nextIdx !== active) syncHud();
      requestAnimationFrame(tick);
    };

    const setMode = (next) => {
      mode = next || mode;
      fleetTheater.setAttribute("data-mode", mode);
      document.querySelectorAll("[data-fleet-mode]").forEach((btn) => {
        const on = btn.getAttribute("data-fleet-mode") === mode;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-selected", String(on));
      });
      /* Keep motion continuous when switching modes */
      const snapped = -active * step;
      target = snapped;
      angle = snapped;
      velocity = 0;
      try {
        localStorage.setItem("prt-fleet-mode-v2", mode);
      } catch (error) {
        /* ignore */
      }
      /* Shorter pause so coverflow / helix resume quickly */
      bumpPause(mode === "coverflow" || mode === "helix" ? 900 : 1600);
      render();
    };

    document.querySelectorAll("[data-fleet-mode]").forEach((btn) => {
      btn.addEventListener("click", () => setMode(btn.getAttribute("data-fleet-mode")));
    });

    const onDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      fleetPointerId = event.pointerId;
      lastX = event.clientX;
      velocity = 0;
      auto = false;
      window.clearTimeout(pauseTimer);
      viewport?.classList.add("is-dragging");
      try {
        viewport?.setPointerCapture(event.pointerId);
      } catch (error) {
        /* ignore */
      }
      event.preventDefault();
    };
    const onMove = (event) => {
      if (!dragging) return;
      if (fleetPointerId != null && event.pointerId !== fleetPointerId) return;
      const dx = event.clientX - lastX;
      lastX = event.clientX;
      const sens = compactQuery.matches ? 0.016 : 0.01;
      target += dx * sens;
      velocity = dx * (compactQuery.matches ? 0.0045 : 0.003);
    };
    const onUp = (event) => {
      if (!dragging) return;
      if (event && fleetPointerId != null && event.pointerId !== fleetPointerId) return;
      dragging = false;
      fleetPointerId = null;
      viewport?.classList.remove("is-dragging");
      const snap = Math.round(-target / step);
      target = -snap * step;
      bumpPause();
    };

    viewport?.addEventListener("pointerdown", onDown, { passive: false });
    viewport?.addEventListener("pointermove", onMove);
    viewport?.addEventListener("pointerup", onUp);
    viewport?.addEventListener("pointercancel", onUp);

    prevBtn?.addEventListener("click", () => {
      target += step;
      bumpPause();
    });
    nextBtn?.addEventListener("click", () => {
      target -= step;
      bumpPause();
    });

    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        target = -i * step;
        bumpPause();
      });
    });

    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => window.setTimeout(syncHud, 0));
    });

    try {
      const saved = localStorage.getItem("prt-fleet-mode-v2");
      if (saved && ["saturn", "turntable", "helix", "coverflow"].includes(saved)) {
        mode = saved;
      } else {
        mode = "helix";
      }
    } catch (error) {
      mode = "helix";
    }

    setMode(mode);
    requestAnimationFrame(tick);
  }
})();
