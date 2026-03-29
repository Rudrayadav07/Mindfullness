import {
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  CalendarHeart,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  LaptopMinimal,
  MoonStar,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export const clinic = {
  name: "Mindfulness",
  nativeName: "माइंडफुलनेस",
  role: "Counselor",
  url: "https://mindfulness-counseling.vercel.app",
  rating: "4.9",
  reviews: 28,
  phoneDisplay: "091738 15242",
  phoneHref: "tel:+919173815242",
  whatsappHref:
    "https://wa.me/919173815242?text=Hello%20Mindfulness,%20I%20would%20like%20to%20book%20a%20consultation.",
  address:
    "18-B, Silicon City Main Rd, near Aaradhya Dham mandir, Silicon City, Indore, Madhya Pradesh 452012",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=18-B%2C+Silicon+City+Main+Rd%2C+near+Aaradhya+Dham+mandir%2C+Silicon+City%2C+Indore%2C+Madhya+Pradesh+452012",
  locationLabel: "Serving clients in Indore and beyond",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Book", href: "#consultation" },
];

export const trustStats = [
  { label: "Google rating", value: `${clinic.rating}/5` },
  { label: "Public reviews", value: `${clinic.reviews}+` },
  { label: "Session options", value: "Online & in-person" },
  { label: "Environment", value: "LGBTQ+ friendly" },
];

export const credibilityPoints = [
  "Confidential, compassionate, non-judgmental care",
  "Support for anxiety, stress, relationships, burnout, and life transitions",
  "Warm, structured sessions for first-time and returning therapy clients",
  "Accessible for students, working professionals, couples, and families",
];

export const issues = [
  { title: "Anxiety & panic", icon: HeartPulse, copy: "When your mind feels constantly on alert, heavy, restless, or hard to calm." },
  { title: "Stress & burnout", icon: BriefcaseBusiness, copy: "For professionals, caregivers, and high performers running on emotional exhaustion." },
  { title: "Overthinking", icon: Brain, copy: "When every decision feels loaded and your thoughts keep looping long after the moment has passed." },
  { title: "Low mood", icon: MoonStar, copy: "Support for heaviness, emptiness, loss of motivation, and emotional fatigue." },
  { title: "Relationship strain", icon: HeartHandshake, copy: "For communication breakdowns, repeated conflict, emotional distance, and trust concerns." },
  { title: "Self-esteem", icon: Sparkles, copy: "When self-doubt, guilt, or harsh inner criticism keeps you from feeling steady in yourself." },
  { title: "Student mental health", icon: GraduationCap, copy: "Support with academic stress, pressure, uncertainty, social anxiety, and confidence." },
  { title: "Life transitions & grief", icon: CalendarHeart, copy: "A safe place to process change, loss, identity shifts, and emotionally difficult seasons." },
];

export const services = [
  {
    title: "Individual Therapy",
    copy: "One-to-one counseling for adults navigating anxiety, emotional overwhelm, self-worth, stress, or difficult transitions.",
    outcome: "Gain clarity, grounding, and healthier ways to cope.",
  },
  {
    title: "Couples Counseling",
    copy: "A guided space to rebuild communication, repair recurring tension, and move toward a more connected relationship.",
    outcome: "Understand patterns and create healthier emotional communication.",
  },
  {
    title: "Teen & Student Counseling",
    copy: "Age-sensitive support for academic pressure, emotional reactivity, confidence, identity, and social stress.",
    outcome: "Build resilience, focus, and emotional steadiness.",
  },
  {
    title: "Stress & Anxiety Support",
    copy: "Structured emotional support for racing thoughts, panic, burnout, chronic worry, and nervous system overload.",
    outcome: "Feel calmer, more regulated, and more in control of daily life.",
  },
  {
    title: "Relationship & Family Guidance",
    copy: "Support for conflict, boundaries, family strain, parenting stress, and emotionally demanding dynamics.",
    outcome: "Improve communication and respond with more confidence and care.",
  },
  {
    title: "Career & Emotional Guidance",
    copy: "For people feeling stuck, mentally exhausted, uncertain, or emotionally drained by work and life pressure.",
    outcome: "Move forward with more direction, balance, and self-trust.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Reach out gently",
    copy: "Send a WhatsApp message, call, or complete the consultation form. You do not need the perfect words to begin.",
  },
  {
    step: "02",
    title: "Initial consultation",
    copy: "We talk about what has been feeling difficult, what support you are looking for, and whether this feels like the right fit.",
  },
  {
    step: "03",
    title: "Personalized support plan",
    copy: "Your concerns, pace, and goals shape the approach. Sessions are tailored rather than one-size-fits-all.",
  },
  {
    step: "04",
    title: "Ongoing healing work",
    copy: "Over time, therapy helps build emotional clarity, healthier patterns, stronger regulation, and a steadier sense of self.",
  },
];

export const delayReasons = [
  "Maybe it is not serious enough to ask for help",
  "I should be able to handle this on my own",
  "What if I am judged or misunderstood",
  "I have never done therapy before",
  "I do not know what to say in the first session",
  "I am scared of opening up too much, too soon",
];

export const reassurancePoints = [
  "You do not need to wait for a crisis to deserve support.",
  "Therapy is not about being judged. It is about being understood.",
  "Your pace matters. You will not be pushed before you are ready.",
  "The first session is simply a calm conversation to understand what is going on.",
];

export const benefits = [
  "Emotional clarity and self-understanding",
  "Reduced overwhelm and healthier coping skills",
  "Improved communication in relationships",
  "Better emotional regulation and confidence",
  "A calmer, more grounded inner life",
  "Healthier boundaries and decision-making",
];

export const shouldSeekHelp = [
  "You feel emotionally drained more often than emotionally rested.",
  "Stress, worry, or sadness are affecting sleep, focus, work, or relationships.",
  "You feel stuck in the same patterns and do not know how to break them.",
  "You are carrying a lot internally, but rarely feel truly supported.",
  "You keep telling yourself to cope alone, but it is getting harder.",
];

export const sessionModes = [
  {
    title: "Online Sessions",
    icon: LaptopMinimal,
    copy: "Private, convenient support from wherever you feel most comfortable. Ideal for busy professionals, students, and people outside Indore.",
  },
  {
    title: "In-Person Sessions",
    icon: Users,
    copy: "A grounded, face-to-face experience in a calm counseling setting at the Indore practice.",
  },
];

export const safetyPromises = [
  "Confidentiality is respected and your personal story is handled with care.",
  "Sessions are warm, trauma-aware, and non-judgmental.",
  "This is an affirming space for diverse identities, including LGBTQ+ clients.",
  "You are not expected to have everything figured out before reaching out.",
];

export const testimonials = [
  {
    name: "A.K.",
    title: "Working professional",
    quote:
      "I came in feeling exhausted, anxious, and unable to switch off mentally. The sessions helped me understand my patterns and feel calmer in ways that actually lasted beyond the room.",
  },
  {
    name: "R.S.",
    title: "Student",
    quote:
      "I was nervous about therapy at first, but the space felt gentle and safe from the very first session. I finally felt heard without being judged.",
  },
  {
    name: "N.M.",
    title: "Relationship counseling client",
    quote:
      "The guidance was thoughtful, balanced, and deeply human. It helped us communicate better and understand each other with much less defensiveness.",
  },
];

export const faqs = [
  {
    question: "How do I know if therapy is right for me?",
    answer:
      "If you feel emotionally overwhelmed, stuck, anxious, low, confused, disconnected, or simply tired of coping alone, therapy can help. You do not need to be in crisis to begin.",
  },
  {
    question: "Are sessions confidential?",
    answer:
      "Yes. Confidentiality and emotional safety are core parts of the practice, so you can speak openly in a protected and respectful setting.",
  },
  {
    question: "What happens in the first session?",
    answer:
      "The first session is a calm conversation to understand your concerns, your goals, and what kind of support would feel most useful right now.",
  },
  {
    question: "Do you offer online sessions?",
    answer:
      "Yes. Both online and in-person counseling options are available so you can choose what feels most accessible and comfortable.",
  },
  {
    question: "How long is each session?",
    answer:
      "Most therapy sessions are typically around 50 minutes. This can be customized based on the service format and therapeutic need.",
  },
  {
    question: "How often should I come?",
    answer:
      "Many clients begin weekly, then adjust the rhythm as things become clearer and more manageable. The pace is discussed collaboratively.",
  },
  {
    question: "Do you work with students, couples, and professionals?",
    answer:
      "Yes. The practice supports students, individuals, couples, and working professionals facing stress, emotional challenges, and relationship concerns.",
  },
  {
    question: "How do I book a session?",
    answer:
      "You can call, send a WhatsApp message, or use the appointment request form on this page. A consultation can then be scheduled based on availability.",
  },
  {
    question: "What are the fees?",
    answer:
      "Session fees can be shared directly during inquiry so you receive the most current details for the format you need.",
  },
];

export const resources = [
  {
    title: "How anxiety starts showing up in daily life",
    description: "A gentle guide to the emotional and physical signs people often ignore for too long.",
  },
  {
    title: "Burnout does not always look dramatic",
    description: "How ongoing stress slowly affects energy, motivation, patience, and relationships.",
  },
  {
    title: "When to reach out for therapy",
    description: "Questions that can help you understand whether support may be useful right now.",
  },
];

export const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Who I Help", href: "#issues" },
  { label: "Services", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Book Consultation", href: "#consultation" },
];

export const primaryCta = {
  label: "Book Consultation",
  href: "#consultation",
  icon: ArrowRight,
};

export const safeSpaceIcons = [ShieldCheck, HeartHandshake, Sparkles];
