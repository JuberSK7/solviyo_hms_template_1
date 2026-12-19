const A = "https://images.unsplash.com/";
const pics = {
  hospital:
    A + "photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80",
  team: A + "photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=900&q=80",
  doctor:
    A + "photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80",
  female: A + "photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80",
  surgery: A + "photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=900&q=80",
  care: A + "photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
  lab: A + "photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80",
  building:
    A + "photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
  nurse: A + "photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=900&q=80",
};
const services = [
  [
    "Advanced Laparoscopic Surgery",
    "Minimally invasive procedures designed to support faster recovery and smaller incisions.",
    "⚕",
    pics.surgery,
  ],
  [
    "Orthopaedics & Joint Care",
    "Assessment and treatment for bone, joint, ligament and sports-related conditions.",
    "🦴",
    pics.care,
  ],
  [
    "Gynaecology & Women’s Health",
    "Thoughtful care across routine check-ups, pregnancy and women’s wellness.",
    "♡",
    pics.female,
  ],
  [
    "Dermatology & Skin Care",
    "Consultations for common skin, hair and nail concerns.",
    "✦",
    pics.lab,
  ],
  [
    "General & Emergency Care",
    "Accessible assessment and coordinated care for everyday health needs.",
    "✚",
    pics.nurse,
  ],
  [
    "Diagnostics & Imaging",
    "Modern diagnostic support to help clinicians make informed decisions.",
    "⌕",
    pics.hospital,
  ],
];
const doctors = [
  [
    "Dr. Aarav Mehta",
    "Consultant – General & Laparoscopic Surgeon",
    "MBBS, MS (General Surgery)",
    pics.doctor,
  ],
  [
    "Dr. Riya Kulkarni",
    "Consultant – Orthopaedics",
    "MBBS, MS (Orthopaedics)",
    pics.female,
  ],
  [
    "Dr. Sana Deshmukh",
    "Consultant – Obstetrics & Gynaecology",
    "MBBS, DGO, DNB",
    pics.female,
  ],
  [
    "Dr. Kabir Shah",
    "Consultant – Dermatology",
    "MBBS, MD (Dermatology)",
    pics.doctor,
  ],
];
const nav = [
  ["Home", "index.html", "home"],
  ["About", "about.html", "about"],
  ["Services", "services.html", "services"],
  ["Doctors", "doctors.html", "doctors"],
  ["Gallery", "gallery.html", "gallery"],
  ["Updates", "updates.html", "updates"],
  ["FAQ", "faq.html", "faq"],
  ["Contact", "contact.html", "contact"],
];
function header(active) {
  return `<div class="topbar"><div class="container"><span>📍 Pune, Maharashtra</span><span>☎ +91 9545689533 <a href="appointment.html">Book Appointment</a></span></div></div><header class="header"><div class="container navwrap"><a class="brand" href="index.html"><span class="brandmark">✚</span><span>Solviyo<small>MULTISPECIALITY HOSPITAL</small></span></a><button class="menu" aria-label="Open menu" onclick="document.querySelector('.nav').classList.toggle('open')">☰</button><nav class="nav">${nav.map((n) => `<a class="${active === n[2] ? "active" : ""}" href="${n[1]}">${n[0]}</a>`).join("")}</nav><a class="btn" href="appointment.html">Book Appointment ↗</a></div></header>`;
}
function footer() {
  return `<section class="cta"><div class="container"><div><h2>Need a trusted second opinion?</h2><p>Talk to our care team and take the next step with confidence.</p></div><a class="btn navy" href="contact.html">MESSAGE US ↗</a></div></section><footer class="footer"><div class="container"><div class="footergrid"><div><a class="brand" href="index.html" style="color:white"><span class="brandmark">✚</span><span style="color:white">Solviyo<small> MULTISPECIALITY HOSPITAL</small></span></a><p style="margin-top:22px">Compassionate, coordinated healthcare for every stage of life. Our demo hospital brings expert teams and modern facilities together under one roof.</p></div><div><h3>Quick Links</h3><div class="footerlinks">${nav
    .slice(1)
    .map((n) => `<a href="${n[1]}">${n[0]}</a>`)
    .join(
      "",
    )}</div></div><div><h3>Top Services</h3><div class="footerlinks">${services
    .slice(0, 5)
    .map((s) => `<a href="services.html">${s[0]}</a>`)
    .join(
      "",
    )}</div></div><div><h3>Contact Us</h3><div class="footerlinks"><a href="tel:+919545689533">+91 9545689533</a><a href="mailto:hello@Solviyo-demo.in">hello@Solviyo-demo.in</a><a>Dhankawadi, Pune, Maharashtra</a><a href="contact.html">Get directions ↗</a></div></div></div><div class="copyright"><span>© 2026 Solviyo Multispeciality Hospital. Demo website.</span><span>Designed for demonstration by Solviyo</span></div></div></footer><a class="floatwa" href="https://wa.me/919545689533" aria-label="WhatsApp">◔</a>`;
}
function pagehero(title, sub = "Your health, our priority") {
  return `<section class="pagehero"><div class="container"><div class="crumb"><a href="index.html">Home</a>　/　${title}</div><p class="eyebrow" style="margin-top:20px;color:#8de5dc">Solviyo HOSPITAL</p><h1>${title}</h1><p style="color:#d9e9ed">${sub}</p></div></section>`;
}
function serviceCards() {
  return services
    .map(
      (s) =>
        `<article class="card"><img src="${s[3]}" alt="Healthcare service"><div class="card-body"><div class="iconbox">${s[2]}</div><h3>${s[0]}</h3><p>${s[1]}</p><a class="text-link" href="service-detail.html?name=${encodeURIComponent(s[0])}">KNOW MORE ↗</a></div></article>`,
    )
    .join("");
}
function doctorCards() {
  return doctors
    .map(
      (d) =>
        `<article class="card doctor"><img src="${d[3]}" alt="Dummy doctor portrait"><div class="card-body"><div class="role">${d[1]}</div><h3>${d[0]}</h3><p>${d[2]}</p><a class="text-link" href="appointment.html">BOOK CONSULTATION ↗</a></div></article>`,
    )
    .join("");
}
function home() {
  return `<section class="hero"><div class="container"><p class="eyebrow">WELCOME TO Solviyo HOSPITAL</p><h1>Advanced Care.<br>Compassionate Healing.</h1><p>Your health deserves personal attention. Discover coordinated multispeciality care, experienced clinicians and a team that puts people first.</p><div class="hero-actions"><a class="btn" href="appointment.html">Book an Appointment ↗</a><a class="btn outline" href="services.html">Explore Services</a></div><div class="hero-note"><div><b>24/7</b>Emergency support</div><div><b>15+</b>Specialities</div><div><b>1 Roof</b>Coordinated care</div></div></div></section><section class="section"><div class="container split"><div class="photo-frame"><img class="photo" src="${pics.building}" alt="Modern hospital reception"></div><div><p class="eyebrow">ABOUT Solviyo</p><h2>A trusted partner in your healthcare journey</h2><p>Solviyo Multispeciality Hospital is a demonstration healthcare destination built around one simple belief: every patient deserves attentive, respectful and dependable care.</p><p>Our multidisciplinary approach brings consultations, diagnostics and treatment planning together to make the healthcare journey clearer and more comfortable.</p><ul class="checklist"><li>Experienced doctors and care teams</li><li>Modern clinical facilities</li><li>Patient-first approach</li><li>Coordinated treatment and follow-up</li></ul><a class="btn" href="about.html">KNOW MORE ABOUT US</a></div></div></section><section class="stats"><div class="container statgrid"><div><b>15+</b><span>Medical Specialities</span></div><div><b>24/7</b><span>Patient Assistance</span></div><div><b>30+</b><span>Care Professionals</span></div><div><b>1</b><span>Patient-first Mission</span></div></div></section><section class="section soft"><div class="container"><div class="section-head"><p class="eyebrow">OUR SERVICES</p><h2>What We Care For</h2><p>Explore a range of clinical services designed to support your health at every stage.</p></div><div class="cards">${serviceCards()}</div><div style="text-align:center;margin-top:38px"><a class="btn navy" href="services.html">VIEW ALL SERVICES</a></div></div></section><section class="section"><div class="container"><div class="section-head"><p class="eyebrow">MEET OUR EXPERT DOCTORS</p><h2>Your Health, Our Priority</h2><p>Meet our fictional demo specialists representing the breadth of our clinical team.</p></div><div class="cards">${doctorCards()}</div><div style="text-align:center;margin-top:35px"><a class="btn navy" href="doctors.html">VIEW ALL DOCTORS</a></div></div></section><section class="section soft"><div class="container"><div class="section-head"><p class="eyebrow">IMAGE GALLERY</p><h2>Pictures That Speak</h2><p>A glimpse into the spaces and people behind our care.</p></div>${galleryGrid(4)}<div style="text-align:center;margin-top:30px"><a class="btn navy" href="gallery.html">VIEW GALLERY</a></div></div></section><section class="section"><div class="container"><div class="section-head"><p class="eyebrow">LATEST UPDATES</p><h2>Read What’s Latest</h2></div><div class="cards">${blogCards()}</div><div style="text-align:center;margin-top:30px"><a class="btn navy" href="updates.html">ALL UPDATES</a></div></div></section>`;
}
function galleryGrid(count = 12) {
  let imgs = [
    pics.hospital,
    pics.team,
    pics.surgery,
    pics.care,
    pics.lab,
    pics.building,
    pics.nurse,
    pics.female,
    pics.doctor,
    pics.hospital,
    pics.team,
    pics.lab,
  ];
  return `<div class="gallery">${imgs
    .slice(0, count)
    .map(
      (im, i) =>
        `<img src="${im}" alt="Hospital gallery placeholder ${i + 1}" onclick="showLightbox(this.src)">`,
    )
    .join("")}</div>`;
}
const posts = [
  [
    "When Should You Visit an Orthopaedic Specialist?",
    "A practical overview of common bone and joint symptoms and when to seek an assessment.",
    "18 Dec 2026",
    pics.care,
  ],
  [
    "Understanding Hernia: Symptoms and Care Options",
    "Learn about common signs, diagnosis and the treatment conversation with your surgeon.",
    "12 Dec 2026",
    pics.surgery,
  ],
  [
    "Women’s Health: The Importance of Regular Check-ups",
    "Routine consultations can help you stay informed about your health at every stage.",
    "05 Dec 2026",
    pics.female,
  ],
];
function blogCards() {
  return posts
    .map(
      (p) =>
        `<article class="card blog"><img src="${p[3]}" alt="Health article placeholder"><div class="card-body"><div class="date">${p[2]}</div><h3>${p[0]}</h3><p>${p[1]}</p><a class="text-link" href="updates.html">READ MORE ↗</a></div></article>`,
    )
    .join("");
}
function about() {
  return `${pagehero("About Us", "A patient-first approach to multispeciality healthcare")}<section class="section"><div class="container split"><img class="photo" src="${pics.hospital}" alt="Dummy hospital interior"><div><p class="eyebrow">WHO WE ARE</p><h2>Healthcare with expertise and empathy</h2><p>Solviyo Multispeciality Hospital is a fictional hospital identity created for a website demonstration. The concept reflects a modern, welcoming healthcare environment with coordinated services and a compassionate team.</p><p>Our approach is centred on listening carefully, explaining care options clearly and helping patients navigate their next steps.</p><h3>Our Mission</h3><p>To make dependable, accessible and respectful healthcare easier to navigate for every individual and family.</p><h3>Our Vision</h3><p>To be a trusted community healthcare partner known for clinical quality, transparency and human connection.</p></div></div></section><section class="section soft"><div class="container"><div class="section-head"><p class="eyebrow">WHY CHOOSE US</p><h2>Care built around you</h2></div><div class="cards">${[
    [
      "Experienced Team",
      "Multidisciplinary clinicians and attentive support staff.",
      "✚",
    ],
    [
      "Modern Facilities",
      "Thoughtfully designed spaces and diagnostic support.",
      "⌂",
    ],
    [
      "Patient First",
      "Clear communication and personalised care planning.",
      "♡",
    ],
  ]
    .map(
      (x) =>
        `<div class="card"><div class="card-body"><div class="iconbox">${x[2]}</div><h3>${x[0]}</h3><p>${x[1]}</p></div></div>`,
    )
    .join("")}</div></div></section>`;
}
function servicesPage() {
  return `${pagehero("Our Services", "Comprehensive care across multiple medical specialities")}<section class="section"><div class="container"><div class="section-head"><p class="eyebrow">FEATURED SERVICES</p><h2>What We Care For</h2><p>Explore our demo service categories. Consult a qualified medical professional for diagnosis and treatment advice.</p></div><div class="cards">${serviceCards()}</div></div></section>`;
}
function doctorsPage() {
  return `${pagehero("Our Doctors", "Meet the people committed to your care")}<section class="section"><div class="container"><div class="section-head"><p class="eyebrow">OUR SPECIALISTS</p><h2>Meet Our Expert Doctors</h2><p>All names, portraits and qualifications below are fictional placeholders for this demo website.</p></div><div class="cards">${doctorCards()}</div></div></section>`;
}
function galleryPage() {
  return `${pagehero("Image Gallery", "A closer look at our hospital environment")}<section class="section"><div class="container"><div class="section-head"><p class="eyebrow">OUR GALLERY</p><h2>Pictures That Speak</h2><p>Placeholder photography for the hospital, facilities and care environment.</p></div>${galleryGrid(12)}</div></section>`;
}
function updatesPage() {
  return `${pagehero("Latest Updates", "Health information and news from our care team")}<section class="section"><div class="container"><div class="section-head"><p class="eyebrow">UPDATES</p><h2>Read What’s Latest</h2></div><div class="cards">${blogCards()}</div></div></section>`;
}
function faqPage() {
  let q = [
    [
      "How can I book an appointment?",
      "Use the Book Appointment button and submit the enquiry form. Our demo form displays a confirmation message.",
    ],
    [
      "What should I bring for my consultation?",
      "Bring any relevant previous prescriptions, reports, investigation results and a list of current medicines.",
    ],
    [
      "Do I need an appointment before visiting?",
      "Appointments are recommended to help plan your visit. For emergencies, contact local emergency services.",
    ],
    [
      "How can I contact the hospital?",
      "Use the contact form, phone number or email displayed on this demo website.",
    ],
    [
      "Are the doctors and services on this website real?",
      "No. This is a demonstration website. Hospital name, doctors, contact details and service information are fictional placeholders.",
    ],
  ];
  return `${pagehero("Frequently Asked Questions", "Helpful information for planning your visit")}<section class="section"><div class="container" style="max-width:850px"><div class="section-head"><p class="eyebrow">FAQ</p><h2>How Can We Help?</h2></div><div class="faq">${q.map((x) => `<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join("")}</div></div></section>`;
}
function form() {
  return `<form class="formbox" onsubmit="submitDemo(event)"><div class="formgrid"><div class="field"><label>Full Name *</label><input required placeholder="Enter your name"></div><div class="field"><label>Phone Number *</label><input required type="tel" pattern="[0-9+() -]{8,}" placeholder="Enter phone number"></div><div class="field"><label>Email Address</label><input type="email" placeholder="Enter email address"></div><div class="field"><label>Department</label><select><option value="">Select department</option>${services.map((s) => `<option>${s[0]}</option>`).join("")}</select></div><div class="field"><label>Preferred Date</label><input type="date"></div><div class="field"><label>Preferred Time</label><select><option>Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></div><div class="field full"><label>Message</label><textarea placeholder="How can we help you?"></textarea></div><div class="field full"><button class="btn" type="submit">SUBMIT ENQUIRY ↗</button><div id="formMessage" class="notice" style="display:none">Thank you! This is a demo form. No information has been sent to a hospital.</div></div></div></form>`;
}
function contactPage() {
  return `${pagehero("Contact Us", "We are here to help you take the next step")}<section class="section"><div class="container split"><div><p class="eyebrow">GET IN TOUCH</p><h2>Reach our care team</h2><p>Have a question or need help planning a visit? Send us a message using the form.</p><div class="card" style="padding:24px;margin:20px 0"><h3>☎ Phone</h3><p>+91 9545689533</p><h3>✉ Email</h3><p>hello@Solviyo-demo.in</p><h3>⌖ Address</h3><p>Dhankawadi, Pune, Maharashtra, India</p><h3>Opening Hours</h3><p>Monday – Sunday · 24-hour assistance (demo)</p></div></div><div>${form()}</div></div></section><section class="section soft"><div class="container"><div class="section-head"><p class="eyebrow">FIND US</p><h2>Visit Solviyo Hospital</h2><p>Dhankawadi, Pune, Maharashtra</p></div><div style="height:300px;background:#dceeed;border-radius:8px;display:grid;place-items:center;color:var(--navy)">Map placeholder · Pune, Maharashtra</div></div></section>`;
}
function appointmentPage() {
  return `${pagehero("Book an Appointment", "Schedule a consultation with our care team")}<section class="section"><div class="container" style="max-width:800px"><div class="section-head"><p class="eyebrow">APPOINTMENT REQUEST</p><h2>Let’s plan your visit</h2><p>Fill in your details and our demo team will be ready to assist.</p></div>${form()}<p class="notice">Demo only: this form does not transmit, store or process personal or medical information.</p></div></section>`;
}
function detailPage() {
  let name =
    new URLSearchParams(location.search).get("name") || "General Healthcare";
  let s = services.find((x) => x[0] === name) || services[0];
  return `${pagehero(s[0], "Explore our care approach and available consultation options")}<section class="section"><div class="container split"><img class="photo" src="${s[3]}" alt="Service placeholder"><div><p class="eyebrow">OUR SPECIALITIES</p><h2>${s[0]}</h2><p>${s[1]}</p><p>Our demo care pathway focuses on an initial consultation, appropriate assessment and a personalised discussion of next steps with a qualified clinician.</p><h3>Our approach</h3><ul class="checklist"><li>Listen to your concerns and health goals</li><li>Review relevant history and reports</li><li>Discuss suitable evaluation options</li><li>Explain follow-up and care coordination</li></ul><a class="btn" href="appointment.html">BOOK APPOINTMENT</a></div></div></section>`;
}
function submitDemo(e) {
  e.preventDefault();
  let m = document.getElementById("formMessage");
  if (m) m.style.display = "block";
  e.target.reset();
}
function showLightbox(src) {
  let l = document.querySelector(".lightbox");
  l.querySelector("img").src = src;
  l.classList.add("show");
}
function closeLightbox() {
  document.querySelector(".lightbox").classList.remove("show");
}
const pages = {
  home,
  about,
  services: servicesPage,
  doctors: doctorsPage,
  gallery: galleryPage,
  updates: updatesPage,
  faq: faqPage,
  contact: contactPage,
  appointment: appointmentPage,
  detail: detailPage,
};
let key = document.body.dataset.page || "home";
document.getElementById("app").innerHTML =
  header(key) +
  (pages[key] || home)() +
  footer() +
  `<div class="lightbox" onclick="closeLightbox()"><button aria-label="Close">×</button><img alt="Gallery preview"></div>`;
