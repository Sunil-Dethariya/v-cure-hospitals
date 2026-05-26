import {
  Activity,
  BadgeCheck,
  Brain,
  CalendarCheck,
  CircleGauge,
  HeartPulse,
  Hospital,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  Users,
} from "lucide-react";

export const siteConfig = {
  name: "V Cure Hospitals",
  tagline: "Advanced Healthcare With Personal Care",
  description:
    "Premium medical clinic in Ambawadi, Ahmedabad for diabetes care, metabolic health, general medicine, cardiology consultation, gastroenterology, thyroid care and preventive healthcare.",
  url: "https://vcurehospitals.com",
  address:
    "Gate 2, 5th Floor Ashwamegh Elegance III, Ambawadi Cir, Opposite CN Vidyalaya, Beside Grand Mall, Ambawadi, Ahmedabad, Gujarat 380015",
  phones: ["+91 70690 78787", "+91 70691 78787"],
  instagram: "https://www.instagram.com/",
  whatsapp:
    "https://wa.me/917069078787?text=Hello%20V%20Cure%20Hospitals%2C%20I%20would%20like%20to%20book%20an%20appointment.",
  mapEmbed:
    "https://www.google.com/maps?q=Ashwamegh%20Elegance%20III%20Ambawadi%20Ahmedabad&output=embed",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Doctors", href: "/doctors" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const doctors = [
  {
    slug: "dr-parth-patel",
    name: "Dr. Parth Patel",
    qualification: "MD (Family Medicine), FCCS (USA), AFIH MBA",
    extra: "Hospital Admin & AHA Instructor",
    specialization: "Diabetologist & Metabolic Physician",
    experience: "Patient-first diabetes and metabolic care",
    availability: "Available Today",
    image: "/images/dr-parth-patel.png",
    description:
      "Dr. Parth Patel is a trusted diabetologist and metabolic physician focused on patient-first care, accurate diagnosis, and comprehensive healthcare solutions.",
    achievements: [
      "Advanced family medicine and metabolic health practice",
      "Focused diabetes reversal and long-term complication prevention",
      "Emergency and critical care trained with FCCS credentials",
    ],
  },
  {
    slug: "dr-jinen-shah",
    name: "Dr. Jinen Shah",
    qualification: "MBBS, DNB (Medicine), FCCS (USA), MNAMS",
    extra: "Advanced Medicine & Preventive Healthcare",
    specialization: "Diabetologist & Metabolic Physician",
    experience: "Personalized diagnosis and preventive care",
    availability: "Slots This Week",
    image: "/images/dr-jinen-shah.png",
    description:
      "Dr. Jinen Shah provides advanced and personalized healthcare solutions with a strong focus on diagnosis, diabetes management, and preventive healthcare.",
    achievements: [
      "DNB medicine expertise for complex lifestyle disorders",
      "Evidence-led diagnosis and chronic disease management",
      "Preventive care planning for families and working professionals",
    ],
  },
];

export const services = [
  {
    slug: "diabetes-care",
    title: "Diabetes Care",
    icon: Syringe,
    image: "/images/clinic-interior-1.png",
    summary:
      "Comprehensive diabetes diagnosis, medication planning, lifestyle guidance and complication prevention.",
    symptoms: ["Frequent urination", "Unusual fatigue", "Excessive thirst", "Slow wound healing"],
    treatment: [
      "HbA1c and metabolic screening",
      "Personalized medication and insulin guidance",
      "Diet, activity and long-term monitoring plans",
    ],
  },
  {
    slug: "general-medicine",
    title: "General Medicine",
    icon: Stethoscope,
    image: "/images/reception.png",
    summary:
      "Trusted primary care for fever, infections, chronic conditions, family healthcare and second opinions.",
    symptoms: ["Fever", "Body pain", "Weakness", "Recurring infections"],
    treatment: ["Clinical diagnosis", "Lab-guided care", "Follow-up treatment plans"],
  },
  {
    slug: "cardiology",
    title: "Cardiology",
    icon: HeartPulse,
    image: "/images/clinic-interior-2.png",
    summary:
      "Cardiology consultation for risk assessment, blood pressure, chest discomfort and preventive heart care.",
    symptoms: ["Chest discomfort", "Breathlessness", "Palpitations", "High cholesterol"],
    treatment: ["Cardiac risk review", "ECG and lab referrals", "Preventive heart plans"],
  },
  {
    slug: "gastroenterology",
    title: "Gastroenterology",
    icon: Activity,
    image: "/images/hero-hospital.png",
    summary:
      "Digestive health consultation for acidity, abdominal discomfort, liver health and gut-related symptoms.",
    symptoms: ["Acidity", "Bloating", "Abdominal pain", "Nausea"],
    treatment: ["Digestive health assessment", "Diet and medicine guidance", "Specialist referral when needed"],
  },
  {
    slug: "thyroid-care",
    title: "Thyroid Care",
    icon: Brain,
    image: "/images/clinic-interior-1.png",
    summary:
      "Thyroid diagnosis, medicine adjustment and ongoing monitoring for stable hormonal health.",
    symptoms: ["Weight changes", "Hair fall", "Mood changes", "Irregular cycles"],
    treatment: ["Thyroid profile review", "Dose optimization", "Long-term follow-up"],
  },
  {
    slug: "hypertension",
    title: "Hypertension",
    icon: CircleGauge,
    image: "/images/reception.png",
    summary:
      "Blood pressure evaluation, lifestyle planning and risk reduction for heart, kidney and brain health.",
    symptoms: ["High BP readings", "Headache", "Dizziness", "Stress-related spikes"],
    treatment: ["BP tracking", "Medication review", "Lifestyle and salt-control planning"],
  },
  {
    slug: "preventive-healthcare",
    title: "Preventive Healthcare",
    icon: ShieldCheck,
    image: "/images/clinic-interior-2.png",
    summary:
      "Health checkups, risk screening, family medicine and preventive consultation for long-term wellness.",
    symptoms: ["Family history risk", "Lifestyle stress", "Annual checkup needs", "Silent symptoms"],
    treatment: ["Preventive screening", "Doctor-led reports review", "Personal wellness roadmap"],
  },
];

export const whyChoose = [
  { title: "Experienced Doctors", icon: BadgeCheck, text: "Care led by physicians trained in medicine, diabetes and metabolic health." },
  { title: "Personalized Treatment", icon: Users, text: "Every care plan reflects your lifestyle, history, reports and goals." },
  { title: "Advanced Diagnosis", icon: Microscope, text: "Clear clinical evaluation supported by relevant testing and follow-up." },
  { title: "Patient First Care", icon: HeartPulse, text: "Warm communication, careful listening and honest medical guidance." },
  { title: "24/7 Support", icon: CalendarCheck, text: "Easy phone and WhatsApp access for urgent healthcare coordination." },
  { title: "Hygienic Environment", icon: Hospital, text: "Clean, calm and organized spaces designed for safe consultations." },
];

export const testimonials = [
  {
    name: "Rakesh Shah",
    text: "The doctors explained my diabetes reports with patience and gave me a plan I could actually follow. The care felt personal.",
  },
  {
    name: "Nirali Mehta",
    text: "Clean clinic, kind staff and very clear diagnosis. I felt heard throughout the consultation.",
  },
  {
    name: "Amit Patel",
    text: "My blood pressure and sugar levels are finally under control because the follow-ups were practical and consistent.",
  },
];

export const blogs = [
  {
    slug: "diabetes-care-habits",
    title: "Daily Habits That Help Keep Diabetes Under Control",
    category: "Diabetes Care",
    image: "/images/clinic-interior-1.png",
    excerpt:
      "Small daily choices around meals, movement, sleep and monitoring can make diabetes care feel more manageable.",
    readTime: "4 min read",
  },
  {
    slug: "blood-pressure-warning-signs",
    title: "When Should You Take High Blood Pressure Seriously?",
    category: "BP Care",
    image: "/images/reception.png",
    excerpt:
      "Hypertension is often silent, but routine tracking and early consultation can prevent major complications.",
    readTime: "5 min read",
  },
  {
    slug: "preventive-health-checkups",
    title: "Why Preventive Health Checkups Matter For Families",
    category: "Preventive Healthcare",
    image: "/images/clinic-interior-2.png",
    excerpt:
      "A preventive checkup helps identify risks early and gives your family a clearer health roadmap.",
    readTime: "3 min read",
  },
];

export const gallery = [
  "/images/reception.png",
  "/images/clinic-interior-1.png",
  "/images/clinic-interior-2.png",
  "/images/hero-hospital.png",
];

export const adminModules = [
  { title: "Appointments", count: "24", icon: CalendarCheck, text: "Review new bookings, status and doctor allocation." },
  { title: "Blogs", count: "12", icon: Sparkles, text: "Publish awareness articles and SEO health guides." },
  { title: "Testimonials", count: "18", icon: BadgeCheck, text: "Approve patient stories and trust signals." },
  { title: "Doctors", count: "2", icon: Stethoscope, text: "Manage profiles, availability and specialization details." },
  { title: "Services", count: "7", icon: Activity, text: "Update service pages, FAQs and care pathways." },
  { title: "Gallery", count: "36", icon: Hospital, text: "Curate clinic, consultation and care environment images." },
];
