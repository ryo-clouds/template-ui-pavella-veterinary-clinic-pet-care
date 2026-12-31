/* Pavella sample configuration — edit this one file to rebrand the clinic.
   All names, prices and hours are fictional SAMPLE data. */
window.PAVELLA = {
  clinic: { name: "Pavella", phoneDisplay: "(555) 014-7788", phoneHref: "tel:+15550147788",
    whatsapp: "15550147788", email: "hello@pavella.example", address: "128 Willow Lane (sample address)",
    open: "08:00", close: "19:00", slotStepMin: 30 },
  species: [
    { id: "dog", label: "Dog", icon: "dog" },
    { id: "cat", label: "Cat", icon: "cat" },
    { id: "rabbit", label: "Rabbit", icon: "rabbit" }
  ],
  stages: [
    { id: "young", label: "Puppy / kitten", note: "under 1 year", extraMin: 0 },
    { id: "adult", label: "Adult", note: "1–7 years", extraMin: 0 },
    { id: "senior", label: "Senior", note: "7+ years", extraMin: 15 }
  ],
  /* duration = base minutes; senior adds stages.extraMin. price = sample "from" USD. */
  services: [
    { id: "wellness-exam", name: "Wellness exam", group: "Clinic care", species: ["dog","cat","rabbit"], min: 30, price: 65 },
    { id: "vaccination", name: "Vaccination visit", group: "Clinic care", species: ["dog","cat","rabbit"], min: 30, price: 45 },
    { id: "senior-screen", name: "Senior health screen", group: "Clinic care", species: ["dog","cat"], min: 45, price: 120, stages: ["senior"] },
    { id: "puppy-first", name: "First puppy / kitten visit", group: "Clinic care", species: ["dog","cat"], min: 45, price: 55, stages: ["young"] },
    { id: "dental-check", name: "Dental check & scale consult", group: "Surgery & dental", species: ["dog","cat"], min: 45, price: 85 },
    { id: "spay-neuter-consult", name: "Spay / neuter consult", group: "Surgery & dental", species: ["dog","cat","rabbit"], min: 30, price: 40 },
    { id: "xray-consult", name: "Imaging (X-ray) consult", group: "Surgery & dental", species: ["dog","cat","rabbit"], min: 45, price: 140 },
    { id: "nail-trim", name: "Nail trim & care", group: "Boarding & grooming", species: ["dog","cat","rabbit"], min: 30, price: 25 },
    { id: "groom-bath", name: "Bath & groom", group: "Boarding & grooming", species: ["dog","cat"], min: 90, price: 70 },
    { id: "boarding-tour", name: "Boarding tour & temperament check", group: "Boarding & grooming", species: ["dog","cat","rabbit"], min: 30, price: 0 }
  ],
  vets: [
    { id: "chen", name: "Dr. Maya Chen", role: "Senior & internal medicine", species: ["dog","cat"], stages: ["adult","senior"],
      img: "assets/img/collie-stethoscope.jpg", rating: "4.9", reviews: 212,
      bio: "Sample profile. Fifteen years with senior dogs and cats; leads the clinic's senior screening programme." },
    { id: "okafor", name: "Dr. Daniel Okafor", role: "Surgery & dental", species: ["dog","cat","rabbit"], stages: ["young","adult","senior"],
      img: "assets/img/shepherd-exam.jpg", rating: "4.8", reviews: 167,
      bio: "Sample profile. Dental and soft-tissue surgery lead; calm with nervous first-time patients." },
    { id: "lindqvist", name: "Dr. Sara Lindqvist", role: "Cats & small mammals", species: ["cat","rabbit"], stages: ["young","adult","senior"],
      img: "assets/img/cat-exam.jpg", rating: "5.0", reviews: 198,
      bio: "Sample profile. Cat-only consult room lead and the clinic's rabbit clinician." },
    { id: "patel", name: "Dr. Arjun Patel", role: "Puppy, kitten & preventive care", species: ["dog","cat","rabbit"], stages: ["young","adult"],
      img: "assets/img/pomeranian-check.jpg", rating: "4.9", reviews: 143,
      bio: "Sample profile. Runs first-visit and vaccination clinics for young pets." }
  ],
  boarding: {
    /* sample nightly rate by species + size */
    rates: { dog: { small: 34, medium: 42, large: 52 }, cat: { small: 26, medium: 30, large: 34 }, rabbit: { small: 20, medium: 24, large: 28 } },
    addons: [
      { id: "exit-groom", name: "Exit groom & bath", price: 45, per: "stay" },
      { id: "extra-play", name: "Extra play session", price: 12, per: "day" },
      { id: "meds", name: "Medication administration", price: 8, per: "day" },
      { id: "photo-update", name: "Daily photo update", price: 5, per: "day" }
    ]
  },
  wellness: {
    /* SAMPLE intervals only — not medical advice. A vet confirms the real schedule. */
    vaccineIntervalMonths: { young: 1, adult: 12, senior: 12 },
    plans: [
      { id: "young", name: "Puppy / Kitten", price: 29, blurb: "First-year visits, vaccine series reminders, growth checks." },
      { id: "adult", name: "Adult", price: 24, blurb: "Annual exam, vaccine boosters, dental check included." },
      { id: "senior", name: "Senior", price: 39, blurb: "Twice-yearly screens, bloodwork panel, mobility review." }
    ]
  }
};
