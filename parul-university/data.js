// Ground-truth Parul University dataset mapped 1:1 to paruluniversity.ac.in-images/

const IMG = "paruluniversity.ac.in-images/";

const PU_DATA = {
  faculties: [
    "All Faculties",
    "Engineering & Technology",
    "IT & Computer Science",
    "Management Studies",
    "Commerce",
    "Medicine",
    "Pharmacy",
    "Ayurved",
    "Homeopathy",
    "Nursing",
    "Physiotherapy",
    "Applied Sciences",
    "Agriculture",
    "Architecture & Planning",
    "Design",
    "Law",
    "Hotel Management & Catering",
    "Liberal Arts",
    "Fine Arts",
    "Performing Arts",
    "Social Work",
    "Library & Information Science"
  ],

  programs: [
    { id: "btech-cse", title: "B.Tech", subtitle: "Computer Science & Engineering (AI, Cloud, Cyber Security)", faculty: "Engineering & Technology", level: "BACHELOR'S", demand: true, duration: "4 Years", eligibility: "10+2 PCM (45%+)", fee: "₹1,49,000", mode: "Full Time" },
    { id: "bba-hons", title: "BBA (Hons.)", subtitle: "Finance, Marketing, Business Analytics & Entrepreneurship", faculty: "Management Studies", level: "BACHELOR'S", demand: true, duration: "3 / 4 Years", eligibility: "10+2 Any Stream", fee: "₹1,15,000", mode: "Full Time" },
    { id: "btech-lateral", title: "B.Tech – Lateral Entry", subtitle: "Direct 2nd Year Admission in Civil, Mechanical, CSE & ECE", faculty: "Engineering & Technology", level: "BACHELOR'S", demand: false, duration: "3 Years", eligibility: "Diploma in Engg.", fee: "₹1,35,000", mode: "Full Time" },
    { id: "de-diploma", title: "D.E (Diploma Engg.)", subtitle: "Civil, Computer, Electrical, Mechanical & Automobile", faculty: "Engineering & Technology", level: "DIPLOMA", demand: true, duration: "3 Years", eligibility: "10th Pass (SSC)", fee: "₹83,000", mode: "Full Time" },
    { id: "mba-pro", title: "MBA", subtitle: "Dual Specializations in Strategy, FinTech, HR & Operations", faculty: "Management Studies", level: "MASTER'S", demand: true, duration: "2 Years", eligibility: "Graduation (50%+)", fee: "₹2,50,000", mode: "Full Time" },
    { id: "bsc-hons", title: "B.Sc. (Hons.)", subtitle: "Biotechnology, Microbiology, Forensic Science & Chemistry", faculty: "Applied Sciences", level: "BACHELOR'S", demand: false, duration: "3 / 4 Years", eligibility: "10+2 Science", fee: "₹95,000", mode: "Full Time" },
    { id: "bca-ai", title: "BCA (Hons.)", subtitle: "Full-Stack Development, Data Science & Cloud Computing", faculty: "IT & Computer Science", level: "BACHELOR'S", demand: true, duration: "3 / 4 Years", eligibility: "10+2 Any Stream", fee: "₹1,05,000", mode: "Full Time" },
    { id: "bpharm", title: "B.Pharm", subtitle: "Pharmaceutical Sciences, Formulation & Regulatory Affairs", faculty: "Pharmacy", level: "BACHELOR'S", demand: true, duration: "4 Years", eligibility: "10+2 PCB/PCM", fee: "₹1,62,000", mode: "Full Time" },
    { id: "bdes", title: "B.Des", subtitle: "UI/UX, Product Design, Fashion & Visual Communication", faculty: "Design", level: "BACHELOR'S", demand: true, duration: "4 Years", eligibility: "10+2 Any Stream", fee: "₹1,95,000", mode: "Full Time" },
    { id: "bballb", title: "B.A. LL.B. (Hons.)", subtitle: "Integrated Constitutional, Corporate & Cyber Law", faculty: "Law", level: "BACHELOR'S", demand: false, duration: "5 Years", eligibility: "10+2 (45%+)", fee: "₹1,40,000", mode: "Full Time" },
    { id: "mbbs", title: "MBBS", subtitle: "Clinical Medicine with 750-Bed Multi-Specialty Hospital", faculty: "Medicine", level: "BACHELOR'S", demand: true, duration: "5.5 Years", eligibility: "NEET + 10+2 PCB", fee: "₹2,50,000*", mode: "Full Time" },
    { id: "barch", title: "B.Arch", subtitle: "Sustainable Architecture, Urban Planning & Parametric Design", faculty: "Architecture & Planning", level: "BACHELOR'S", demand: false, duration: "5 Years", eligibility: "10+2 PCM + NATA", fee: "₹1,55,000", mode: "Full Time" },
    { id: "bcom-hons", title: "B.Com (Hons.)", subtitle: "Accounting, Taxation, ACCA Integrated & FinTech", faculty: "Commerce", level: "BACHELOR'S", demand: false, duration: "3 / 4 Years", eligibility: "10+2 Commerce/Any", fee: "₹78,000", mode: "Full Time" },
    { id: "emba", title: "E-MBA (Executive)", subtitle: "Weekend & Hybrid Leadership Program for Working Professionals", faculty: "Management Studies", level: "MASTER'S", demand: true, duration: "2 Years", eligibility: "Grad + Work Exp.", fee: "₹1,80,000", mode: "Hybrid" },
    { id: "msc-agri", title: "B.Sc. (Hons.) Agriculture", subtitle: "Precision Farming, Soil Science & Agri-Business", faculty: "Agriculture", level: "BACHELOR'S", demand: false, duration: "4 Years", eligibility: "10+2 PCB/PCM", fee: "₹1,10,000", mode: "Full Time" }
  ],

  // Hero Slide 2 right-side tall showcase carousel (exact live cards)
  heroShowcase: [
    { img: `${IMG}P.V.-Sindhu-HERO-SECTION.jpg.jpeg`, label: "P.V. Sindhu · 10th Convocation" },
    { img: `${IMG}Placement-card-LP01-1.png`, label: "TCS · 252 Students Placed" },
    { img: `${IMG}Prof.-Anne-LHuillier_-Nobel-Laureate-Portrait.webp`, label: "Prof. Anne L'Huillier · Nobel Laureate" },
    { img: `${IMG}Placement-card-LP02-2.png`, label: "Capgemini · 157 Students Placed" },
    { img: `${IMG}Manoj-Bajpayee-HERO-SECTION.jpg.jpeg`, label: "Manoj Bajpayee · Campus Dialogue" },
    { img: `${IMG}Placement-card-LP07-1.png`, label: "Reliance · 108 Students Placed" },
    { img: `${IMG}Esko-Aho_-Finlands-Former-Prime-Minister.webp`, label: "Esko Aho · Former PM of Finland" },
    { img: `${IMG}Palki-Sharma-HERO-SECTION.jpg.jpeg`, label: "Palki Sharma · Media Conclave" },
    { img: `${IMG}Placement-card-LP03-1.png`, label: "Cognizant · 86 Students Placed" },
    { img: `${IMG}Dr.-Katalin-Kariko-Nobel-Portrait.webp`, label: "Dr. Katalin Karikó · Nobel Laureate" },
    { img: `${IMG}Placement-card-LP05-1.png`, label: "LTIMindtree · 79 Students Placed" },
    { img: `${IMG}Best-Private-University-in-Western-India.png`, label: "Best Private University · Western India" }
  ],

  // Section 2: Laurel-framed vertical accreditation marquee cards
  accreditations: [
    { img: `${IMG}naac.png`, title: "NAAC Grade A++ Accreditation", sub: "CGPA 3.55 / 4.0 in First Cycle", year: "2023–2028", goldLaurel: true },
    { img: `${IMG}quality.png`, title: "UGC Category-1 University", sub: "Graded Autonomy · Platinum Rated", year: "UGC Approved" },
    { img: `${IMG}nirf.png`, title: "NIRF Innovation Top 50", sub: "Among India's Leading Innovators", year: "NIRF 2026" },
    { img: `${IMG}nirf.png`, title: "NIRF Pharmacy Rank 41", sub: "Top 50 Pharmacy Institutions in India", year: "Rank #41" },
    { img: `${IMG}nirf.png`, title: "NIRF University 101–150 Band", sub: "All-India University Category", year: "101–150 Band" },
    { img: `${IMG}download.png`, title: "MoE 4-Star Innovation Cell", sub: "Institution's Innovation Council", year: "4★ Rating" },
    { img: `${IMG}Gemini_Generated_Image_qkqxsvqkqxsvqkqx-scaled.png`, title: "QS Sustainability Rankings", sub: "Global Environmental & Social Impact", year: "QS 2026" },
    { img: `${IMG}Notification-Badge.svg`, title: "THE World University Rankings", sub: "Global 1601–1800 Band Recognition", year: "THE 2026" },
    { img: `${IMG}nabh.png`, title: "NABH Accredited Hospital", sub: "750-Bed Multi-Specialty Teaching Hospital", year: "NABH Certified" },
    { img: `${IMG}nabl.png`, title: "NABL Accredited Testing Labs", sub: "ISO-Standard Research & Clinical Labs", year: "NABL Certified" },
    { img: `${IMG}green.png`, title: "Green & Sustainable Campus", sub: "Clean Energy & Zero-Waste Initiatives", year: "Eco Campus" },
    { img: `${IMG}zimche.png`, title: "ZIMCHE Global Recognition", sub: "Accredited for International Scholars", year: "Global Council" },
    { img: `${IMG}unesco.png`, title: "International Cultural Network", sub: "Global Academic Collaborations", year: "Global Partner" },
    { img: `${IMG}ranking-badge.svg`, title: "Mentor Institute Recognition", sub: "Guiding Regional Higher-Ed Quality", year: "Mentor Status" }
  ],

  // Section 5: All 10 exact Why Parul University showcase slides & photos
  reasons: [
    {
      num: 1,
      tag: "ACCREDITATION & TRUST",
      title: "Highest-grade accreditation, granted in record time.",
      desc: "Accredited with NAAC A++ (CGPA 3.55) in its very first cycle and awarded UGC Category-1 Graded Autonomy—placing our academic standards among India's top-tier universities.",
      metric: "NAAC A++ · CGPA 3.55",
      image: `${IMG}TRT-475-2.jpg`
    },
    {
      num: 2,
      tag: "PRACTITIONER FACULTY",
      title: "Faculty who teach what they have actually practised.",
      desc: "40% of mentorship comes from industry practitioners, paired with 35% full-time PhDs and 25% visiting global scholars bringing real-world casework straight into classrooms.",
      metric: "3,500+ Faculty & Mentors",
      image: `${IMG}X98A7651-1.jpg`
    },
    {
      num: 3,
      tag: "STARTUP INCUBATION",
      title: "An on-campus innovation engine — PIERC.",
      desc: "From maker labs to ₹20 Cr+ seed funding, Parul Innovation & Entrepreneurship Research Centre has incubated 340+ student ventures generating 1,600+ jobs nationwide.",
      metric: "340+ Startups Incubated",
      image: `${IMG}IMG_1953-1.jpg`
    },
    {
      num: 4,
      tag: "VERIFIED OUTCOMES",
      title: "Placements that are verifiable, not aspirational.",
      desc: "3,500+ recruiting companies hire across engineering, management, pharmacy, design, and healthcare—reaching a milestone ₹60 LPA highest package.",
      metric: "₹60 LPA Highest Package",
      image: `${IMG}placement_day-13.jpg`
    },
    {
      num: 5,
      tag: "PERSONALISED SUPPORT",
      title: "Dedicated admission counseling just a call away.",
      desc: "1-on-1 guidance for program selection, scholarship eligibility, fee breakdown, and campus visits—helping every applicant choose with clarity.",
      metric: "24-Hr Callback Guarantee",
      image: `${IMG}X98A6471-Edit-1.jpg`
    },
    {
      num: 6,
      tag: "INTEGRATED CAMPUS",
      title: "A 250 Acre single-campus city.",
      desc: "With 44 hostels, 400+ specialised labs, sports arenas, food courts, and a 750-bed teaching hospital, everything students need is within walking distance.",
      metric: "250 Acres · 44 Hostels",
      image: `${IMG}HC4A0652-1.jpg`
    },
    {
      num: 7,
      tag: "GLOBAL DIVERSITY",
      title: "A campus the world calls home.",
      desc: "Over 5,500+ international students from 75+ countries live and study together, backed by 210+ global MoU partner universities.",
      metric: "75+ Countries on Campus",
      image: `${IMG}DSC01448-1.jpg`
    },
    {
      num: 8,
      tag: "SCHOLARLY IMPACT",
      title: "Research output that compounds.",
      desc: "11,000+ peer-reviewed papers, 630+ patents filed, and ₹25 Cr+ active grants tackling AI healthcare, clean materials, and defence systems.",
      metric: "11,000+ Papers · 630+ Patents",
      image: `${IMG}DSC05528-1.jpg`
    },
    {
      num: 9,
      tag: "STUDY ABROAD",
      title: "A launchpad for global exposures and study abroad.",
      desc: "40+ semester-exchange and dual-degree pathways across Europe, North America, and Asia give undergraduates global classroom immersion.",
      metric: "40+ Exchange Programs",
      image: `${IMG}DSC07853.webp`
    },
    {
      num: 10,
      tag: "HOLISTIC CARE",
      title: "360° student support through specialized campus cells.",
      desc: "Dedicated cells for UPSC/civil services prep, mental wellness, women empowerment, Armed Forces motivation, and career readiness.",
      metric: "15+ Student Support Cells",
      image: `${IMG}student-welfare-1-1.png`
    }
  ],

  // Section 6: All 6 full-bleed photo cards for How You Learn at PU
  learnCards: [
    {
      tag: "HANDS-ON",
      title: "400+ specialised laboratories.",
      desc: "From Lakshya 2047 & Apple Innovation Labs to formulation cleanrooms and robotics bays, theory meets hardware daily.",
      chips: ["Apple Lab", "Robotics", "Cleanrooms"],
      image: `${IMG}Lakshya-lab-pu-1.png`
    },
    {
      tag: "FIELD LEARNING",
      title: "Academic tours & immersions.",
      desc: "National industrial visits, IIT immersion workshops, and field expeditions built directly into semester credits.",
      chips: ["IIT Visits", "Plant Tours", "Field Camps"],
      image: `${IMG}DSC00549.webp`
    },
    {
      tag: "NEP-ALIGNED",
      title: "Multiple exit & entry options.",
      desc: "Flexible NEP-2020 honours, research tracks, minor interdisciplinary electives, and credit-bank mobility.",
      chips: ["Honours Track", "Minors", "ABC Credits"],
      image: `${IMG}DSC00615.webp`
    },
    {
      tag: "CAMPUS ECOSYSTEM",
      title: "World-class campus amenities & living.",
      desc: "44 residential hostels, 750-bed teaching hospital, sports complexes, and vibrant multi-cuisine dining plazas.",
      chips: ["44 Hostels", "750-Bed Hospital", "Sports Arena"],
      image: `${IMG}DSC01185.webp`
    },
    {
      tag: "GLOBAL OUTCOMES",
      title: "Industry placements & global exposure.",
      desc: "Pre-placement bootcamps, mock interviews, and direct hiring pipelines with 3,500+ global recruiters.",
      chips: ["TCS", "Microsoft", "Sun Pharma", "L&T"],
      image: `${IMG}placement_day-21.jpg`
    },
    {
      tag: "INDUSTRY-EMBEDDED",
      title: "Live projects from 500+ partner companies.",
      desc: "Co-designed industry syllabi where students solve real product, clinical, and enterprise briefs.",
      chips: ["Medical Suites", "Design Studios", "FinTech"],
      image: `${IMG}DSC1574_optimized_250.jpg`
    }
  ],

  // Section 7: All 18 real faculty cards across 3 panels (6 cards per panel)
  mentorPanels: {
    industry: [
      { name: "Dr. Gordhan Jethava", role: "Professor, Computer Science & Engg.", qual: "Ph.D. · 18+ Yrs", tag: "AI & Networks", image: `${IMG}Dr.-Gordhan-Jethava-e1791437852332.webp` },
      { name: "Dr. Rital R. Gajjar", role: "Professor, Applied Sciences", qual: "Ph.D. · 15+ Yrs", tag: "Research Lead", image: `${IMG}Dr.-Rital-R.-Gajjar-e1791437877535.webp` },
      { name: "Mrs. Anuradha Prakash Gharge", role: "Associate Prof., Design & Tech", qual: "M.Tech · 14+ Yrs", tag: "Industry Track", image: `${IMG}Mrs.-Anuradha-Prakash-Gharge-e1791437899172.webp` },
      { name: "Dr. Vimal Shukla", role: "Dean, Research & Academics", qual: "Ph.D. · 20+ Yrs", tag: "Patents & R&D", image: `${IMG}image-1-1.webp` },
      { name: "Dr. Neha Sharma", role: "Professor, Management Studies", qual: "Ph.D. · 14+ Yrs", tag: "Corporate Strategy", image: `${IMG}image-1-2-scaled.webp` },
      { name: "Dr. Pankaj Kumar", role: "Associate Professor, Computing", qual: "Ph.D. · 13+ Yrs", tag: "Cloud Systems", image: `${IMG}pankaj-scaled.webp` }
    ],
    phd: [
      { name: "Dr. Sanjay Agal", role: "Principal & Professor, Engineering", qual: "Ph.D. · 21+ Yrs", tag: "Computer Engg.", image: `${IMG}Sanjay.jpg` },
      { name: "Dr. Ramji Gupta", role: "Professor, Pharmacy & Sciences", qual: "Ph.D. · 19+ Yrs", tag: "Formulation", image: `${IMG}RamjiGupta.jpg` },
      { name: "Dr. Mehulkumar M. Gor", role: "Associate Professor, Mechanical", qual: "Ph.D. · 16+ Yrs", tag: "Robotics & CAD", image: `${IMG}Gor.webp` },
      { name: "Dr. Anupam Jyoti", role: "Professor, Biotechnology", qual: "Ph.D. · 17+ Yrs", tag: "Life Sciences", image: `${IMG}Dr.-Anupam-Jyoti.jpg` },
      { name: "Dr. Anu Radha Pathania", role: "Associate Professor, Biosciences", qual: "Ph.D. · 14+ Yrs", tag: "Molecular Bio", image: `${IMG}Dr-Anu-Radha-Pathania.jpg` },
      { name: "Dr. Amrita Singh", role: "Assistant Professor, Health Sci.", qual: "Ph.D. · 11+ Yrs", tag: "Clinical Research", image: `${IMG}amrita.webp` }
    ],
    visiting: [
      { name: "Mr. P. A. Shah", role: "Professor of Practice, Banking", qual: "Industry · 24+ Yrs", tag: "FinTech & Risk", image: `${IMG}P-A-Shah.jpg` },
      { name: "Mr. Ravi Soni", role: "Industry Practitioner, Enterprise IT", qual: "Ex-VP · 16+ Yrs", tag: "Product Arch.", image: `${IMG}Ravi-soni.jpg` },
      { name: "Wg Cdr Dr. Chandrakant Chellani", role: "Visiting Mentor, Aerospace & Mgmt", qual: "Ph.D. · 25+ Yrs", tag: "Defence Leadership", image: `${IMG}Chandrakant.jpg` },
      { name: "Dr. Heena Sunil Bulchandani", role: "Visiting Scholar, Clinical Studies", qual: "Ph.D. · 13+ Yrs", tag: "Healthcare", image: `${IMG}Image_6fyyy16fyyy16fyy-scaled.webp` },
      { name: "Prof. Animesh Maity", role: "Visiting Faculty, Design & Media", qual: "M.Des · 15+ Yrs", tag: "Visual Systems", image: `${IMG}Image_asrx0dasrx0dasrx-scaled.webp` },
      { name: "Prof. Juliette Ravel", role: "International Visiting Professor", qual: "Global Fellow", tag: "European Exchange", image: `${IMG}Image_a0ajc6a0ajc6a0aj-scaled.webp` }
    ]
  },

  // Section 9: Exact 29 recruiter logo files across Row 1 (LTR) & Row 2 (RTL)
  recruitersRow1: [
    { name: "HDFC Life", src: `${IMG}hdfc.svg` },
    { name: "TCS", src: `${IMG}tcs.svg` },
    { name: "Partner Brand", src: `${IMG}Frame-181.svg` },
    { name: "Partner Brand", src: `${IMG}Frame-182.svg` },
    { name: "Partner Brand", src: `${IMG}Frame-183.svg` },
    { name: "Partner Brand", src: `${IMG}Frame-184-1.svg` },
    { name: "Recruiter", src: `${IMG}image-148.svg` },
    { name: "Recruiter", src: `${IMG}image-108.svg` },
    { name: "Recruiter", src: `${IMG}image-107.svg` },
    { name: "Recruiter", src: `${IMG}image-53.svg` },
    { name: "Recruiter", src: `${IMG}image-109.svg` },
    { name: "Recruiter", src: `${IMG}Frame-188.svg` },
    { name: "Synchrony", src: `${IMG}Synchrony_Financial_logo.svg` },
    { name: "BP", src: `${IMG}BP_Helios_logo.svg.png` },
    { name: "Microsoft", src: `${IMG}gemini-svg-3.svg` },
    { name: "Deloitte", src: `${IMG}Logo_of_Deloitte.svg` }
  ],

  recruitersRow2: [
    { name: "Havells", src: `${IMG}Havells-Logo.wine_.svg` },
    { name: "H&M", src: `${IMG}hm.svg` },
    { name: "ONLY", src: `${IMG}only.svg` },
    { name: "Recruiter", src: `${IMG}image-34.svg` },
    { name: "Recruiter", src: `${IMG}image-38.svg` },
    { name: "Recruiter", src: `${IMG}image-38-1.svg` },
    { name: "Recruiter", src: `${IMG}image-100.svg` },
    { name: "Recruiter", src: `${IMG}image-102.svg` },
    { name: "Ola", src: `${IMG}ola-cabs-logo.svg` },
    { name: "Goldman Sachs", src: `${IMG}Goldman_Sachs.svg` },
    { name: "Capgemini", src: `${IMG}Capgemini_201x_logo.svg` },
    { name: "Larsen & Toubro", src: `${IMG}Larsen-Toubro-Logo.svg` },
    { name: "Recruiter", src: `${IMG}gemini-svg-2.svg` }
  ],

  // Section 10: Exact 4 placement highlight student cards & company logos
  placements: [
    {
      pkg: "₹60 LPA",
      name: "Suraj Jagtap",
      company: "Microsoft",
      image: `${IMG}DSC07336-scaled.webp`,
      companyLogo: `${IMG}gemini-svg-3.svg`
    },
    {
      pkg: "₹45.98 LPA",
      name: "Manav Patel",
      company: "Mirror Lake Inn, USA",
      image: `${IMG}1713332266978-e1787646441333.jpg`,
      companyLogo: `${IMG}Mirror-Lake-Inn-1.webp`
    },
    {
      pkg: "₹45 LPA",
      name: "Pranshu Kumar",
      company: "Multi National Company",
      image: `${IMG}DSC07932.webp`,
      companyLogo: ""
    },
    {
      pkg: "₹27 LPA",
      name: "Bhargav Kikani",
      company: "Juspay",
      image: `${IMG}GIRIJA-TIWARI.webp`,
      companyLogo: `${IMG}juspaylogo.svg`
    }
  ],

  // Section 11: Exact 7 Founders in residence with portraits
  founders: [
    { venture: "Eternia", founder: "Priyanshi Rathore", desc: "Sustainable clean-materials & eco-packaging venture incubated at PIERC.", image: `${IMG}Priyanshi-Rathore.webp` },
    { venture: "Algorion AI", founder: "Kabir Khatri & Parth Vaghela", desc: "Enterprise AI workflow automation & intelligent agent tooling.", image: `${IMG}parth-kabir-Khatri.webp` },
    { venture: "RadianT Play", founder: "Vivek R. Tiwari", desc: "Interactive gamified learning systems for next-gen classrooms.", image: `${IMG}Vivek-R.-Tiwari.webp` },
    { venture: "Cligent Aerospace", founder: "Harsh Joshi & Vivek Dhut", desc: "Autonomous UAV platforms & Indigenous propulsion research.", image: `${IMG}Harsh-Joshi-Vivek-Dhut.webp` },
    { venture: "CortiQuant", founder: "Mrunal Kulkarni", desc: "AI-assisted biomedical signal analytics & early diagnostics.", image: `${IMG}Mrunal-Kulkarni.webp` },
    { venture: "Cielon", founder: "Divyani Agrawal", desc: "Connected smart-living hardware & energy-aware IoT devices.", image: `${IMG}Divyani-Agrawal.jpeg` },
    { venture: "Destinofy AI", founder: "Ved Sanghani", desc: "Personalised AI itinerary engine for modern experiential travel.", image: `${IMG}Vivek-R.-Tiwari-1.webp` }
  ],

  // Section 13: Research carousel slides
  researchSlides: [
    {
      badge: "★ ICMR Intermediate Grant",
      title: "AI-Powered Wearable Patch Project with C-DAC Mohali",
      summary: "Awarded a ₹3.065 crore ICMR Intermediate Grant for building continuous, non-invasive cardiac and metabolic monitoring wearables powered by edge AI.",
      stat: "₹3.065 Cr ICMR Grant",
      image: `${IMG}ICMR-Intermediate-Grant-1.jpg`
    },
    {
      badge: "★ Research Excellence Awards",
      title: "545+ Patent Filings & ₹50 Cr Cumulative Research Grants",
      summary: "Recognizing interdisciplinary faculty and PhD scholars driving high-impact publications across engineering, pharmacy, and medical sciences.",
      stat: "545+ Patent Filings",
      image: `${IMG}DSC00473-1.jpg`
    },
    {
      badge: "★ Defence Innovation",
      title: "KarmYodha Dual-Patent Defence & Naval Innovations",
      summary: "Student-faculty engineering teams developed dual-patented tactical support systems showcased with Indian defence forces.",
      stat: "Dual National Patents",
      image: `${IMG}defence-innovation-pu.webp`
    },
    {
      badge: "★ Granted Patent #583580",
      title: "Homoeopathic Medicated Sanitizer — Government Granted Patent",
      summary: "Joint interdisciplinary breakthrough by Parul Institute of Homoeopathy and Pharmacy creating a skin-gentle antimicrobial formulation.",
      stat: "Patent No. 583580",
      image: `${IMG}Patent.jpg`
    },
    {
      badge: "★ Student Patent #598789",
      title: "How Muskan Memon Turned E-Waste Copper into a Granted Patent",
      summary: "From undergraduate dissertation lab work to a joint Indian patent with IIT Palakkad synthesizing cleaner MOF materials.",
      stat: "Patent No. 598789",
      image: `${IMG}A4-Inside.jpg`
    }
  ],

  // Section 14a: 3D Curved Theatre Arc campus gallery photos
  lifeArcPhotos: [
    { img: `${IMG}DSC00638-scaled.jpg`, cap: "Campus Plazas" },
    { img: `${IMG}DSC09561-1-scaled.png`, cap: "Smart Classrooms" },
    { img: `${IMG}DSC00179-1.jpg`, cap: "Collaborative Spaces" },
    { img: `${IMG}HC4A0652-1.jpg`, cap: "250-Acre Green City" },
    { img: `${IMG}DSC07853.webp`, cap: "Global Student Life" },
    { img: `${IMG}Aquatic-Therapy-Workshop-With-Dr.-Binal-Dave.jpg`, cap: "Clinical Workshops" },
    { img: `${IMG}DSC09435_1_optimized_250.jpg`, cap: "Cultural Evenings" }
  ],

  // Section 14b: Exact 5 flagship event slides & photos
  events: [
    {
      title: "Projections’2026",
      month: "FEBRUARY",
      subtitle: "Gujarat’s Largest Technical Festival",
      desc: "Over 20,000+ participants competing across 22 stages, robotics arenas, coding marathons, and star concert nights.",
      stat: "20,000+ Participants · 22 Stages",
      image: `${IMG}SOHN4294-2-scaled.webp`
    },
    {
      title: "Vadodara Fashion Week’2026",
      month: "MARCH",
      subtitle: "Signature Student Couture Runway",
      desc: "Design students unveil original collections, show choreography, and sustainable textiles in front of top fashion labels.",
      stat: "80+ Student Designers · Live Runway",
      image: `${IMG}DSC05013_-scaled-e1793248234260.webp`
    },
    {
      title: "Samvidhan Pe Charcha’2026",
      month: "NOVEMBER",
      subtitle: "Constitutional & Public Policy Conclave",
      desc: "Supreme Court & High Court jurists, parliamentarians, and law students engaging in national constitutional dialogue.",
      stat: "1,500+ Delegates · PU Talks",
      image: `${IMG}samvidhan-pe-charcha-home.webp`
    },
    {
      title: "IIMUN Leadership Conclave’2026",
      month: "SEPTEMBER",
      subtitle: "Youth Diplomacy & Global Affairs",
      desc: "Simulating international committees to sharpen policy debate, negotiation, and cross-cultural leadership.",
      stat: "30+ Committees · Global Youth",
      image: `${IMG}DZA03663-scaled-1.jpg`
    },
    {
      title: "Vadodara Startup Festival’2026",
      month: "APRIL",
      subtitle: "India's Largest Campus Startup Carnival",
      desc: "Live investor pitches, 340+ startup booths, founder keynotes, and on-the-spot seed grant commitments.",
      stat: "340+ Startups · 60+ Investors",
      image: `${IMG}Start-up-Fest.jpg`
    }
  ],

  // Section 18: Dark split-card Voices / Testimonials with full-height portraits
  voices: [
    {
      headline: "From Apple Innovation Lab to building <span>production software</span> before graduation.",
      quote: "The hands-on coding culture, hackathons, and constant faculty mentorship helped me bridge classroom concepts with real product engineering.",
      name: "Palak Chhajed",
      program: "B.Tech Computer Science & Engineering",
      rating: 5,
      image: `${IMG}image14.jpg`
    },
    {
      headline: "Every semester handed me a <span>live stage</span> and a real media portfolio.",
      quote: "From anchoring national conclaves to producing campus broadcasts and field stories, PU turned my curiosity into professional confidence.",
      name: "Pravin Mourya",
      program: "B.A. Journalism & Mass Communication",
      rating: 5,
      image: `${IMG}image6.jpeg`
    },
    {
      headline: "PIERC backed our very first prototype when it was <span>just an idea</span>.",
      quote: "Having maker labs, business mentors, and seed support right inside campus allowed me to launch Eternia while still completing my degree.",
      name: "Priyanshi Rathore",
      program: "Student Founder · PIERC Incubatee",
      rating: 5,
      image: `${IMG}Priyanshi-Rathore.webp`
    },
    {
      headline: "Leading AWS & cloud communities taught me <span>how teams scale</span>.",
      quote: "Between technical clubs, industry-embedded tracks, and peer builders, you never learn in isolation at Parul University.",
      name: "Krushal Patel",
      program: "B.Tech · AWS Student Builder Lead",
      rating: 5,
      image: `${IMG}image8.jpeg`
    }
  ],

  // Section 20: Exact 7 Insight Guide blog articles & real campus thumbnails
  blogs: [
    {
      cat: "ENGINEERING",
      title: "Diploma in Civil Engineering After 10th: Course Details, Scope & Career Opportunities",
      excerpt: "Explore syllabus, practical surveying labs, eligibility, and direct lateral-entry B.Tech pathways after 10th.",
      image: `${IMG}P1412911-1-768x512.jpg`
    },
    {
      cat: "DESIGN & FASHION",
      title: "Vadodara Fashion Week 5.0: Where Student Creativity Commands the Runway",
      excerpt: "Behind the scenes of Parul Institute of Design's flagship couture showcase and industry jury critiques.",
      image: `${IMG}DSC02798-1-768x512.jpg`
    },
    {
      cat: "CORE ENGINEERING",
      title: "B.Tech Petroleum Engineering: Subjects, Simulation Labs & Global Energy Careers",
      excerpt: "How upstream reservoir labs and industry internships prepare graduates for modern energy enterprises.",
      image: `${IMG}DSC8731-Edit-1-768x512.jpg`
    },
    {
      cat: "APPLIED SCIENCES",
      title: "What Is Applied Science? Specialisations, Research Labs & Future Scope",
      excerpt: "A complete student guide to Biotechnology, Forensic Science, Microbiology, and industrial R&D roles.",
      image: `${IMG}DSC08606-Edit-1-768x512.jpg`
    },
    {
      cat: "HEALTHCARE",
      title: "What Are the Different Types of Nursing Courses After 12th in India?",
      excerpt: "Compare ANM, GNM, and B.Sc. Nursing clinical rotations inside a 750-bed NABH-accredited teaching hospital.",
      image: `${IMG}DSC09507-1-768x512.jpg`
    },
    {
      cat: "IT & COMPUTING",
      title: "BCA Course Subjects List: Semester-Wise Syllabus, AI Electives & Career Tracks",
      excerpt: "Everything future developers need to know about programming labs, cloud tracks, and software placements.",
      image: `${IMG}DSC00853-1-768x512.jpg`
    },
    {
      cat: "MANAGEMENT",
      title: "Types of MBA Programmes: Dual Specialisation, Executive & Industry-Embedded",
      excerpt: "Choose the right management track across Finance, Business Analytics, Marketing, HR, and Operations.",
      image: `${IMG}DSC09831-Edit-1-768x512.jpg`
    }
  ],

  megaMenus: {
    "About Us": {
      featureTitle: "India's youngest NAAC A++ university",
      featureSub: "One university, many disciplines",
      featureCta: "University Overview",
      col1Title: "The University",
      col1: ["University Overview", "Leadership & Governance", "Campus Infrastructure"],
      col2Title: "Credibility",
      col2: ["Awards, Rankings & Recognition", "Social Responsive Cell", "NIRF & IQAC"],
      bottom: ["ALUMNI SUCCESS · Suraj Jagtap placed at Microsoft", "MASS RECRUITMENT · 108+ selected at Reliance", "GET EXPERT ADVICE · Connect with a counselor"]
    },
    "Academics": {
      featureTitle: "Centre of excellence",
      featureSub: "Apple Innovation Lab & Lakshya 2047",
      featureCta: "Explore the Lab",
      col1Title: "Framework",
      col1: ["Academic Overview", "Teaching Practices & Pedagogy", "Academic Cells", "Examinations & Transcripts", "Practical Learning Tours"],
      col2Title: "Resources & People",
      col2: ["PU Libraries", "Professors of Practice", "Faculty Directory", "Apple Innovation Lab", "Lakshya 2047"],
      bottom: ["LAKSHYA 2047", "INDUSTRY LEARNING", "GLOBAL CERTIFICATIONS"]
    },
    "Faculties": {
      isFourCol: true,
      columns: [
        { title: "Health & Life Sciences", items: ["Medicine", "Ayurved", "Nursing", "Pharmacy", "Homeopathy", "Physiotherapy", "Applied Sciences", "Agriculture"] },
        { title: "Engineering, IT & Design", items: ["Engineering & Technology", "IT & Computer Science", "Architecture & Planning", "Design"] },
        { title: "Management, Commerce & Law", items: ["Management Studies", "Commerce", "Law", "Hotel Management & Catering"] },
        { title: "Arts, Humanities & Social Sciences", items: ["Liberal Arts", "Fine Arts", "Performing Arts", "Social Work", "Library & Information Science"] }
      ]
    },
    "Admissions": {
      featureTitle: "Admissions open 2027",
      featureSub: "290+ NEP-aligned programs",
      featureCta: "Start your application",
      col1Title: "Our Programs",
      col1: ["Diploma", "Bachelor's", "Master's", "Doctoral & Post-Doctoral", "PU Online"],
      col2Title: "Apply & Support",
      col2: ["How to Apply", "Scholarships at PU", "Fees Structure", "Work-Integrated", "Dual Degree"],
      bottom: ["APPLY NOW", "UDAAN SCHOLARSHIP", "ADMISSION GUIDE"]
    },
    "Placements": {
      featureTitle: "3,500+ recruiters",
      featureSub: "From classroom to career",
      featureCta: "Meet our recruiters",
      col1Title: "Career Services",
      col1: ["Training & Placement Cell", "Placement Events", "Placement Team", "Placement Policy"],
      col2Title: "Outcomes & Recruiters",
      col2: ["Our Recruiters", "Placement Stories", "Careers at PU"],
      bottom: ["PLACEMENT STORIES", "2,200+ RECRUITERS", "CAREER PREPARATION"]
    },
    "Research & Innovation": {
      featureTitle: "62 Cr+ grants · 630+ patents",
      featureSub: "Where research meets enterprise",
      featureCta: "Explore PIERC",
      col1Title: "Centres & Cells",
      col1: ["Research & Development Cell", "Innovation & Entrepreneurship (PIERC)", "Research Collaborations", "Consultancy Centre"],
      col2Title: "Output & Engagement",
      col2: ["Research Journal (PJHR)", "PU Talks & Conferences"],
      bottom: ["RESEARCH AT PU", "INNOVATION", "RESEARCH COMMUNITY"]
    },
    "International": {
      featureTitle: "Students from 75+ countries",
      featureSub: "Diverse. Global. Connected.",
      featureCta: "Visit CIRR",
      col1Title: "Mobility & Relations",
      col1: ["About CIRR", "Student Outbound Programs", "Student Inbound Programs", "Staff Mobility"],
      col2Title: "Study in India",
      col2: ["International Admissions", "Explore All Programs", "International Fees"],
      bottom: ["GLOBAL COMMUNITY", "GLOBAL PARTNERSHIPS", "INTERNATIONAL EXPERIENCE"]
    },
    "Life at PU": {
      featureTitle: "Campus living",
      featureSub: "More than a degree",
      featureCta: "Explore campus life",
      col1Title: "On Campus",
      col1: ["Life at PU", "Campus Life", "Hostels & Residences", "Sports at PU", "Art & Culture at PU"],
      col2Title: "Community & Voice",
      col2: ["Student Welfare & Counselling", "Blogs", "Success Story"],
      bottom: ["ON CAMPUS", "STUDENT LIFE", "PU MOMENTS"]
    }
  }
};
