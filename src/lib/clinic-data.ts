export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.anckphysio.com";

export const clinic = {
  name: "ANCK Physio Clinic and Rehab",
  doctor: "Dr. Akshatha Nagarajappa (PT)",
  experience: "3+ Years Experience",
  established: "17 June 2026",
  primaryPhone: {
    label: "Primary Number",
    display: "+91 97319 51255",
    href: "tel:+919731951255",
    whatsapp: "919731951255"
  },
  secondaryPhone: {
    label: "Secondary Number",
    display: "+91 81529 51255",
    href: "tel:+918152951255"
  },
  email: {
    display: "hello@anckphysio.com",
    href: "mailto:hello@anckphysio.com"
  },
  timings: {
    morning: "9:00 AM – 1:00 PM",
    evening: "6:00 PM – 9:30 PM"
  },
  addressLines: [
    "#95 Andrahalli,",
    "Near Government School,",
    "Bangalore North,",
    "Vishwaneedam Post,",
    "Bangalore – 560091"
  ]
};

export const fullAddress = clinic.addressLines.join(" ");
export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;
export const whatsappUrl = `https://wa.me/${clinic.primaryPhone.whatsapp}?text=${encodeURIComponent(
  `Hello ${clinic.name}, I would like physiotherapy guidance.`
)}`;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Doctor", href: "#about" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

export const images = {
  hero:
    "https://images.pexels.com/photos/6111616/pexels-photo-6111616.jpeg?auto=compress&cs=tinysrgb&w=1600",
  doctor: "/profile.png"
};

export const specialOffers = [
  {
    title: "FREE Consultation",
    description: "Book your appointment and receive a complimentary physiotherapy consultation.",
    badge: "Limited Time",
    details: [
      "Available for new patient appointment bookings",
      "Discuss your pain, movement concern and next step before starting care",
      "Book your appointment today to claim this benefit"
    ]
  },
  {
    title: "1 FREE Session On All Packages",
    description: "Enroll in any rehabilitation package and receive one additional session at no extra cost.",
    badge: "Most Popular",
    details: [
      "Applies when you enroll in any physiotherapy package",
      "Your bonus session is added after package confirmation",
      "Limited-time introductory benefit for package patients"
    ]
  }
];

export const trustIndicators = [
  "We Start With What Hurts",
  "A Clear Plan You Can Follow",
  "Home Visits When Travel Is Hard",
  "Care That Fits Daily Life"
];

export const recoveryOutcomes = [
  {
    title: "Walk With Less Discomfort",
    description: "Care for knee pain, arthritis, stiffness and movement limits that affect walking or stairs."
  },
  {
    title: "Return To Sport Safely",
    description: "Sports injury rehabilitation for sprains, muscle strains and return-to-training concerns."
  },
  {
    title: "Recover After Surgery Step By Step",
    description: "Post-surgical rehabilitation after knee, hip, shoulder or spine procedures."
  },
  {
    title: "Stay Steady And Independent",
    description: "Balance, strength and mobility work for older adults who want to keep moving safely."
  },
  {
    title: "Ease Desk-Job Strain",
    description: "Help for neck pain, back strain and posture habits that build up through the day."
  },
  {
    title: "Move With Better Control",
    description: "Exercises and guidance for balance, coordination and smoother day-to-day movement."
  }
];

export const heroTrust = [
  "Pain Relief First",
  "Clear Recovery Plan",
  "Home Visit Available",
  "One-on-One Care"
];

export const services = [
  {
    title: "Relief For Back, Neck And Joint Pain",
    image:
      "https://images.pexels.com/photos/4506109/pexels-photo-4506109.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description:
      "For pain that affects sitting, walking, sleeping or work. We look at how you move, what triggers the pain and what needs to change.",
    conditions: ["Back Pain", "Neck Pain", "Knee Pain", "Shoulder Pain", "Sciatica", "Arthritis"]
  },
  {
    title: "Return To Sport And Exercise Safely",
    image:
      "https://images.pexels.com/photos/6111608/pexels-photo-6111608.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description:
      "For active patients recovering from sprains, muscle tears or overuse pain. The aim is to return without rushing the body.",
    conditions: ["Sprains", "Muscle Tears", "Tennis Elbow", "Return to Sport Training"]
  },
  {
    title: "Rebuild Movement After Surgery",
    image:
      "https://images.pexels.com/photos/6111619/pexels-photo-6111619.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description:
      "For patients after knee, hip, shoulder or spine surgery. We help rebuild movement, strength and daily activity tolerance step by step.",
    conditions: [
      "Spine Surgery Recovery",
      "Knee Surgery Recovery",
      "Hip Surgery Recovery",
      "Shoulder Surgery Recovery"
    ]
  },
  {
    title: "Reduce Desk-Job Pain And Posture Strain",
    image:
      "https://images.pexels.com/photos/4506111/pexels-photo-4506111.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description:
      "For neck stiffness, back strain and screen-time discomfort. Care includes movement checks, posture habits and exercises that fit workdays.",
    conditions: ["Desk Job Pain", "Text Neck Syndrome", "Posture Correction", "Scoliosis Correction"]
  },
  {
    title: "Stay Active And Steady With Age",
    image:
      "https://images.pexels.com/photos/7551677/pexels-photo-7551677.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description:
      "For older adults who want to walk better, reduce stiffness, improve balance and lower the risk of falls.",
    conditions: ["Mobility Training", "Osteoporosis", "Joint Stiffness", "Fall Prevention"]
  },
  {
    title: "Hands-On Care For Stiff Joints",
    image:
      "https://images.pexels.com/photos/6111616/pexels-photo-6111616.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description:
      "Manual therapy may help reduce stiffness, ease guarded movement and prepare the body for guided exercise.",
    conditions: ["Manual Therapy", "Joint Stiffness", "Muscle Tightness", "Movement Restriction"]
  },
  {
    title: "Recover After Bone Or Joint Injuries",
    image:
      "https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description:
      "For fractures, ligament injuries, joint replacement recovery and frozen shoulder. Care focuses on safer movement and gradual strength.",
    conditions: [
      "Post Fracture Recovery",
      "Joint Replacement Recovery",
      "Ligament Injuries",
      "Frozen Shoulder"
    ]
  },
  {
    title: "Support A Child’s Movement And Posture",
    image:
      "https://images.pexels.com/photos/8460371/pexels-photo-8460371.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description:
      "For children who need help with posture, flat feet, clubfoot care or movement milestones. Sessions are gentle and practical for families.",
    conditions: ["Developmental Delays", "Posture Correction", "Flat Feet", "Clubfoot"]
  }
];

export const treatmentModalities = [
  {
    title: "Pain-Relief Techniques",
    items: ["Selected therapy methods may be used to ease pain, calm irritated tissues and make exercise more comfortable."]
  },
  {
    title: "Hands-On Movement Work",
    items: ["Manual therapy may help stiff joints and tight muscles move more freely before exercise work begins."]
  },
  {
    title: "Guided Exercise Practice",
    items: ["Exercises are taught clearly, progressed slowly and adjusted to what your body can manage that day."]
  },
  {
    title: "Physiotherapy At Home",
    items: ["Home physiotherapy is available when travel is difficult after surgery, during elderly care or during early recovery."]
  }
];

export const whyChooseUs = [
  "Time To Understand Your Pain Story",
  "Clear Exercises You Can Repeat At Home",
  "One-To-One Attention During Each Visit",
  "Home Visits For Patients Who Cannot Travel",
  "Simple Explanations Without Medical Confusion",
  "Progress Reviewed As Your Movement Changes",
  "Care That Looks Beyond Short-Term Relief"
];

export const recoveryStories = [
  {
    title: "Knee Pain Recovery",
    image:
      "https://images.pexels.com/photos/7551677/pexels-photo-7551677.jpeg?auto=compress&cs=tinysrgb&w=900",
    timeline: ["Find what makes walking or stairs painful", "Build strength around the knee and hip", "Practice movement needed for daily routines"],
    result: "The aim is to make walking, stairs and standing feel more manageable."
  },
  {
    title: "Frozen Shoulder Recovery",
    image:
      "https://images.pexels.com/photos/6111616/pexels-photo-6111616.jpeg?auto=compress&cs=tinysrgb&w=900",
    timeline: ["Check which shoulder movements are limited", "Work on stiffness without forcing pain", "Build confidence with reaching and dressing tasks"],
    result: "The aim is to help the shoulder move better during everyday work."
  },
  {
    title: "Post Surgery Rehabilitation",
    image:
      "https://images.pexels.com/photos/6111619/pexels-photo-6111619.jpeg?auto=compress&cs=tinysrgb&w=900",
    timeline: ["Understand the surgeon's precautions", "Restore safe movement and basic strength", "Return to household, work and walking routines"],
    result: "The aim is steady recovery without skipping important steps."
  }
];

export const testimonials = [
  {
    initials: "KP",
    category: "Knee Pain",
    result: "Walking and stairs started feeling easier.",
    review:
      "I came in because stairs had become difficult. The sessions were clear, and the home exercises were easy to follow without feeling overwhelming."
  },
  {
    initials: "RS",
    category: "Frozen Shoulder",
    result: "Reaching overhead became less stressful.",
    review:
      "My shoulder was stiff for months and I was nervous about moving it. The treatment was gentle, and I understood what to practise between visits."
  },
  {
    initials: "MA",
    category: "Post Surgery Rehabilitation",
    result: "Recovery felt more organised after surgery.",
    review:
      "After knee surgery I was not sure how much movement was safe. The guidance helped me progress slowly and avoid guessing."
  },
  {
    initials: "NV",
    category: "Posture Correction",
    result: "Workday neck strain reduced.",
    review:
      "Long hours at the laptop were causing neck pain. Small changes to my work posture and exercises made the day easier."
  },
  {
    initials: "SG",
    category: "Home Physiotherapy",
    result: "Home sessions made care easier to continue.",
    review:
      "Travelling to the clinic was difficult for my mother. Home visits helped us continue physiotherapy without disturbing her routine too much."
  },
  {
    initials: "AR",
    category: "Sports Injury Rehabilitation",
    result: "Returned to activity with more control.",
    review:
      "I wanted to get back to training but was worried about re-injury. The exercises helped me rebuild strength before increasing activity."
  }
];

export const areasServed = [
  "Andrahalli",
  "Vishwaneedam",
  "Herohalli",
  "Sunkadakatte",
  "Peenya",
  "Nagarbhavi",
  "Magadi Road"
];

export const contactTrustAreas = ["Andrahalli", "Vishwaneedam", "Herohalli", "Sunkadakatte"];

export const faqs = [
  {
    question: "Can physiotherapy help me avoid surgery?",
    answer:
      "In some cases, physiotherapy can reduce pain, improve strength and make daily movement easier. It cannot replace medical advice when surgery has been recommended, but it can help many patients understand whether movement, exercise and pain management can improve their function first."
  },
  {
    question: "How long does recovery usually take?",
    answer:
      "Recovery depends on the condition, how long symptoms have been present, your strength, daily routine and how regularly you practise the exercises. After an assessment, Dr. Akshatha Nagarajappa (PT) can explain what progress may look like and how often visits may be useful."
  },
  {
    question: "Can physiotherapy help with long-term pain?",
    answer:
      "Yes. For long-term back pain, neck pain, knee pain or shoulder pain, physiotherapy often focuses on finding triggers, improving movement habits and building strength gradually. The goal is better pain management, not quick promises."
  },
  {
    question: "Will my exercises be explained clearly?",
    answer:
      "Yes. Exercises are demonstrated and explained in simple language, including how often to do them and what warning signs to watch for. The plan is adjusted based on pain, mobility and daily activity needs."
  },
  {
    question: "Do you offer physiotherapy at home?",
    answer:
      "Yes. Home physiotherapy is available for patients who find it difficult to travel, including elderly patients, people recovering after surgery and patients who need rehabilitation at home in or around Andrahalli."
  },
  {
    question: "How soon should I start physiotherapy after an injury?",
    answer:
      "It is usually better to get assessed early when pain, swelling, stiffness or movement difficulty starts. Early guidance can help you avoid overloading the injured area and understand what movement is safe."
  },
  {
    question: "Best physiotherapist near Andrahalli?",
    answer:
      "Patients looking for a physiotherapy clinic in Andrahalli can visit ANCK Physio Clinic and Rehab for pain management, sports injury rehabilitation, post-surgical rehabilitation, posture concerns and home physiotherapy guidance."
  },
  {
    question: "How much does physiotherapy cost in Bangalore?",
    answer:
      "Physiotherapy cost in Bangalore can vary based on the condition, session type, number of visits and whether home physiotherapy is needed. Please call or message the clinic so the team can guide you based on your situation."
  },
  {
    question: "What conditions do physiotherapists treat?",
    answer:
      "Physiotherapists help with pain, stiffness, sports injuries, posture problems, balance issues, post-surgical rehabilitation, pediatric movement concerns and age-related mobility limitations. The first step is understanding what daily activities are being affected."
  }
];

export const localSeoContent = `ANCK Physio Clinic and Rehab is a physiotherapy clinic in Andrahalli for people dealing with pain, stiffness, injury recovery or difficulty with daily movement. Dr. Akshatha Nagarajappa (PT) works with patients who need pain management, sports injury rehabilitation, post-surgical rehabilitation, posture correction, pediatric physiotherapy, elderly mobility care and home physiotherapy. Patients from Andrahalli, Vishwaneedam, Herohalli, Sunkadakatte, Peenya, Nagarbhavi and Magadi Road can visit the clinic for assessment, exercise guidance and practical recovery advice. If you are looking for a physiotherapist in Bangalore who explains the problem clearly and helps you understand what to do at home, the clinic offers calm, focused physiotherapy care without confusing medical language. Home visits are also available when travel is difficult after surgery, during elderly care or while recovering at home.`;
