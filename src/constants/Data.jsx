// Gallery Images Data
import gallery1 from "../assets/Images/gallery-1.avif";
import gallery2 from "../assets/Images/gallery-2.jpg";
import gallery3 from "../assets/Images/gallery-3.jpg";
import gallery4 from "../assets/Images/gallery-4.jpg";
import gallery5 from "../assets/Images/gallery-5.jpg";
import gallery6 from "../assets/Images/gallery-6.jpg";

// Review Data
import author from "../assets/Images/google.jpg";

import pain1 from "../assets/Images/icon-need-attention-1.svg";
import pain2 from "../assets/Images/icon-need-attention-2.svg";
import pain3 from "../assets/Images/icon-need-attention-3.svg";
import pain4 from "../assets/Images/icon-need-attention-4.svg";
import pain5 from "../assets/Images/icon-need-attention-5.svg";
import pain6 from "../assets/Images/icon-need-attention-6.svg";
import pain7 from "../assets/Images/icon-need-attention-7.svg";
import pain8 from "../assets/Images/icon-need-attention-8.svg";
import pain9 from "../assets/Images/icon-need-attention-9.svg";

// Blog Images Data
import post1 from "../assets/Images/post1.jpg";
import post2 from "../assets/Images/post4.jpg";
import post3 from "../assets/Images/post6.jpg";
import post4 from "../assets/Images/post5.jpg";
import post5 from "../assets/Images/post3.jpg";

// Hero Icons Data
import IconHero1 from "../assets/Images/icon-1.svg";
import IconHero2 from "../assets/Images/icon-2.svg";
import IconHero3 from "../assets/Images/icon-3.svg";

// Statistics Banner Data
import iconSolutionCounter1 from "../assets/Images/icon-solution-counter-1.svg";
import iconSolutionCounter2 from "../assets/Images/icon-solution-counter-2.svg";
import iconSolutionCounter3 from "../assets/Images/icon-solution-counter-3.svg";
import iconSolutionCounter4 from "../assets/Images/icon-solution-counter-4.svg";

// Services Images Data
import servicicon1 from "../assets/Images/icon-service-1.svg";
import servicicon2 from "../assets/Images/icon-service-2.svg";
import servicicon3 from "../assets/Images/icon-service-3.svg";
import servicicon4 from "../assets/Images/icon-service-4.svg";
import servicicon5 from "../assets/Images/icon-service-5.svg";
import servicicon6 from "../assets/Images/icon-service-6.svg";
import { i } from "framer-motion/client";

export const galleryData = [
  {
    id: 1,
    image: gallery1,
    alt: "Gallery 1",
  },
  {
    id: 2,
    image: gallery2,
    alt: "Gallery 2",
  },
  {
    id: 3,
    image: gallery3,
    alt: "Gallery 3",
  },
  {
    id: 4,
    image: gallery4,
    alt: "Gallery 4",
  },
  {
    id: 5,
    image: gallery5,
    alt: "Gallery 5",
  },
  {
    id: 6,
    image: gallery6,
    alt: "Gallery 6",
  },
];

export const statisticsData = [
  {
    id: 1,
    icon: iconSolutionCounter1,
    targetValue: 7,
    suffix: "+",
    label: "Years of Clinical Experience",
  },
  {
    id: 2,
    icon: iconSolutionCounter2,
    targetValue: 98,
    suffix: "%",
    label: "Patient Satisfaction",
  },
  {
    id: 3,
    icon: iconSolutionCounter3,
    targetValue: 300,
    suffix: "+",
    label: "Patients Supported",
  },
];

// Data for statistics banner
export const statisticsBannerData = [
  {
    id: 1,
    number: "7+",
    label: "Years of Clinical Experience",
    icon: iconSolutionCounter1,
  },
  {
    id: 2,
    number: "300+",
    label: "Patients Supported",
    icon: iconSolutionCounter2,
  },
  {
    id: 3,
    number: "1:1",
    label: "Personalised Care Approach",
    icon: iconSolutionCounter3,
  },
  {
    id: 4,
    number: "Holistic",
    label: "Evidence-Based Treatment",
    icon: iconSolutionCounter4,
  },
];

// Pain Types Data for Need Attention Section
export const painTypesData = [
  {
    id: 1,
    icon: pain1,
    title: "Toothache",
    alt: "Toothache Dental",
    short: "Severe or persistent tooth pain, sensitivity or decay",
  },
  {
    id: 2,
    icon: pain2,
    title: "Gum Disease",
    alt: "Gum Disease Dental",
    short: "Bleeding, swollen or receding gums and periodontal care",
  },
  {
    id: 3,
    icon: pain3,
    title: "Tooth Decay",
    alt: "Tooth Decay Dental",
    short: "Cavities, enamel damage and restorative treatment",
  },
  {
    id: 4,
    icon: pain4,
    title: "Sensitive Teeth",
    alt: "Sensitive Teeth Dental",
    short: "Temperature sensitivity and exposed dentin treatment",
  },
  {
    id: 5,
    icon: pain5,
    title: "Wisdom Tooth Pain",
    alt: "Wisdom Tooth Pain Dental",
    short: "Impacted or erupting wisdom tooth discomfort",
  },
  {
    id: 6,
    icon: pain6,
    title: "Broken or Chipped Tooth",
    alt: "Broken Tooth Dental",
    short: "Fractured teeth requiring repair or restoration",
  },
  {
    id: 7,
    icon: pain7,
    title: "Jaw Pain / TMJ",
    alt: "Jaw Pain Dental",
    short: "Jaw clicking, pain, or TMJ disorder management",
  },
  {
    id: 8,
    icon: pain8,
    title: "Loose or Missing Teeth",
    alt: "Loose Tooth Dental",
    short: "Loose teeth or missing teeth options including implants and bridges",
  },
  {
    id: 9,
    icon: pain9,
    title: "Dental Abscess",
    alt: "Dental Abscess",
    short: "Infection around the tooth causing swelling and severe pain",
  },
];

// Scrolling Info Data
export const scrollingInfoData = [
  {
    id: 1,
    text: "Book Appointment: 077 888 4551",
  },
  {
    id: 2,
    text: "Working Hours: Mon to Sun 9:00 AM To 6:00 PM",
  },
  {
    id: 3,
    text: "Emergency No: 077 888 4551",
  },
  {
    id: 4,
    text: "For Any Additional Inquiries: uniworlddentalcare@gmail.com",
  },
];
// Page Banner Data
export const pageBannerData = {
  home: {
    breadcrumb: {
      home: "Home",
      current: "Home",
    },
    pageTitle: "Welcome to Uniworld Dental Care",
    bannerSubtitle: "Your trusted partner in oral health and beautiful smiles",
    bannerDescription:
      "Experience comprehensive dental care with our expert team dedicated to your comfort, oral health and smile confidence.",
  },
  about: {
    breadcrumb: {
      home: "Home",
      current: "About Us",
    },
    pageTitle: "About Us",
  },
  contact: {
    breadcrumb: {
      home: "Home",
      current: "Contact Us",
    },
    pageTitle: "Contact Us",
  },
  blog: {
    breadcrumb: {
      home: "Home",
      current: "Blog",
    },
    pageTitle: "Blog",
  },
  dentist: {
    breadcrumb: {
      home: "Home",
      current: "Our dentist",
    },
    pageTitle: "Gowthaman",
  },
};

// Review Data
export const reviewData = [
  {
    id: 1,
    reviewText:
      "My GP recommended Priyanka after I sustained a sports injury, and I’m so glad I followed that advice. From the first session, she was professional, attentive, and incredibly knowledgeable. She took time to understand my lifestyle and goals, making the treatment feel truly personalised. She explained everything clearly, gave practical home exercises, and ensured I progressed at a safe pace. My recovery was quicker and smoother than expected, and I feel confident returning to sport. Priyanka has set the bar high - I won’t be going anywhere else.",
    profileImg: author,
    name: "Kamalathasan Kathirchelvan",
    work: "Software Engineer",
  },
  {
    id: 2,
    reviewText:
      "Went in with so much pain from tennis elbow and Priyanka was so knowledgeable and caring. Almost immediately I could feel the relief. So thankful for her and would definitely recommend anyone to her.",
    profileImg: author,
    name: "Sritharan Pavithiran",
    work: "Electrical Engineer",
  },
  {
    id: 3,
    reviewText:
      "I went to Priyanka for my sore knee only to find it was my back that was the problem. After treatment, the pain reduced and it was the best I’ve felt in years. The follow-up exercises were easy to fit into my routine and made such a difference. Priyanka was so caring. The clinic was easy to access, beautiful, welcoming, private, professional, and very clean. Calm and healing atmosphere - I will definitely be going back.",
    profileImg: author,
    name: "Uthayakumar Kishopiriyan",
    work: "Quantity Surveyor",
  },
  {
    id: 4,
    reviewText:
      "I would like to express my sincere gratitude to Priyanka for the exceptional physiotherapy she provided. From the moment I walked in, I felt welcomed and at ease. She listened carefully and tailored the treatment plan to my needs. Her gentle yet effective techniques relieved my pain and improved my mobility. Her warm and compassionate approach made it comfortable to ask questions. Truly a remarkable physiodentist.",
    profileImg: author,
    name: "Shanmukam Mathulan",
    work: "Devops Engineer",
  },
  {
    id: 5,
    reviewText:
      "I recommend MaxFit - Priyanka does a wonderful job. I improved a lot after my shoulder operation. So happy. She is professional, polite, and very understanding. I will be going there again and again.",
    profileImg: author,
    name: "Puspakaran Kuperan",
    work: "Doctor",
  },
  {
    id: 6,
    reviewText:
      "I went to Priyanka with frozen shoulder and then with back pain. She helped me a lot. I highly recommend MaxFit!",
    profileImg: author,
    name: "Sivakumar Sivarajah",
    work: "Engineer",
  },
  {
    id: 7,
    reviewText:
      "Priyanka is extremely friendly and knowledgeable. Highly recommend her and MaxFit Physiotherapy.",
    profileImg: author,
    name: "Balakirishnan Hamshikan",
    work: "Civil Engineer",
  },
  {
    id: 8,
    reviewText:
      "Great experience - very satisfied with the service. Comfortable and nice environment. Thank you!",
    profileImg: author,
    name: "Sivaskaran Kinthusan",
    work: "Data Analyst",
  },
  {
    id: 9,
    reviewText: "Best service and helped me a lot",
    profileImg: author,
    name: "Yogeswaran Easopithan",
    work: "Computer Engineer",
  },
];

export const blogData = [
  {
    id: 1,
    image: post1,
    alt: "Dental checkup and oral health",
    title: "10 Essential Benefits of Regular Dental Checkups",
    readMoreText: "Read More",
    category: "Dental Health",

    para1:
      "Regular dental checkups are essential for preventing tooth decay, gum disease, and other oral health problems. Early detection makes treatment easier, more comfortable, and often more affordable.",

    para2:
      "Professional dental examinations allow dentists to identify cavities, gum inflammation, infection, enamel damage, and oral abnormalities before they become painful or serious.",

    para3:
      "Routine professional cleaning removes plaque and tartar that regular brushing and flossing cannot fully eliminate. This helps maintain healthy gums and fresher breath.",

    para4:
      "Dental visits also help screen for oral cancer and other health concerns. Your dentist can provide personalised advice for brushing, flossing, diet, and lifestyle habits.",

    subtitle: "Why should you visit the dentist regularly?",

    list1: "Early detection of tooth decay and gum disease",
    list2: "Professional removal of plaque and tartar",
    list3: "Prevention of tooth loss and costly treatments",
    list4: "Better breath and a cleaner, healthier smile",
    list5: "Personalised advice for your oral health",

    para5:
      "Regular dental care is especially important for children, older adults, and patients with diabetes or gum disease. Consistent visits support lifelong oral health.",

    para6:
      "A healthy smile contributes to better eating, clear speech, confidence, and overall wellbeing. Preventive dental care is an important investment in your health.",
  },
  {
    id: 2,
    image: post2,
    alt: "Correct brushing and flossing technique",
    title: "How to Brush and Floss Your Teeth Correctly",
    readMoreText: "Read More",
    category: "Oral Hygiene",

    para1:
      "Good oral hygiene depends on proper brushing and flossing techniques. Using the right method helps remove plaque, protect enamel, and prevent gum disease.",

    para2:
      "Brush twice a day with a soft-bristled toothbrush and fluoride toothpaste. Hold the brush at a gentle angle and clean every tooth surface using small circular movements.",

    para3:
      "Floss once a day to remove plaque and food particles between the teeth and below the gumline, where a toothbrush cannot reach.",

    para4:
      "Replace your toothbrush every three to four months or sooner if the bristles become worn. Electric toothbrushes can also help improve brushing consistency.",

    subtitle: "Simple oral hygiene tips",

    list1: "Brush for at least two minutes twice daily",
    list2: "Clean between every tooth with dental floss",
    list3: "Use fluoride toothpaste as recommended",
    list4: "Replace your toothbrush regularly",
    list5: "Avoid rinsing with water immediately after brushing",

    para5:
      "If brushing or flossing causes bleeding or discomfort, do not stop. Persistent bleeding gums may indicate gum disease and should be assessed by a dentist.",

    para6:
      "Consistent oral hygiene, along with regular dental checkups, helps keep your teeth and gums healthy for life.",
  },
  {
    id: 3,
    image: post3,
    alt: "Children visiting a dentist",
    title: "When Should Children First Visit the Dentist?",
    readMoreText: "Read More",
    category: "Children’s Dentistry",

    para1:
      "Children should visit a dentist by their first birthday or within six months of their first tooth appearing. Early visits help establish positive dental habits.",

    para2:
      "A child-friendly dental visit focuses on prevention, education, and a gentle introduction to dental care. It is also an opportunity to identify developmental or oral health concerns early.",

    para3:
      "Baby teeth are important for chewing, speech development, guiding adult teeth, and maintaining space in the jaw. Decay in baby teeth should not be ignored.",

    para4:
      "Parents can reduce tooth decay by limiting sugary snacks and drinks, helping children brush twice daily, and supervising brushing until the child has good coordination.",

    subtitle: "Signs your child may need a dental assessment",

    list1: "Tooth pain or sensitivity",
    list2: "Brown or white spots on teeth",
    list3: "Persistent bad breath",
    list4: "Difficulty chewing or tooth grinding",
    list5: "Changes in tooth colour or swelling",

    para5:
      "Dental visits help children become comfortable in the dental environment while giving parents practical guidance about oral care.",

    para6:
      "Starting dental care early builds confidence, prevents serious decay, and gives your child the best chance of maintaining a healthy smile.",
  },
  {
    id: 4,
    image: post4,
    alt: "Dental emergency for a broken tooth",
    title: "What to Do in a Dental Emergency",
    readMoreText: "Read More",
    category: "Emergency Dentistry",

    para1:
      "Dental emergencies require prompt attention. Common emergencies include severe toothache, broken or knocked-out teeth, facial swelling, infections, and uncontrolled bleeding.",

    para2:
      "For a painful or broken tooth, rinse your mouth gently with warm water and use a cold compress outside the cheek. Avoid placing aspirin directly on the gums or tooth.",

    para3:
      "If a tooth is knocked out, hold it by the crown and gently rinse it if necessary. Try to place it in the socket or keep it in milk while seeking urgent dental care.",

    para4:
      "Facial swelling, fever, difficulty swallowing, or severe pain may indicate a serious infection. Contact a dentist or emergency medical service immediately.",

    subtitle: "When to seek urgent dental care",

    list1: "Persistent or severe toothache",
    list2: "A knocked-out or fractured tooth",
    list3: "Dental abscess or facial swelling",
    list4: "Bleeding that does not stop",
    list5: "A lost filling or dental crown",

    para5:
      "Quick treatment improves the chance of saving a damaged tooth and prevents infection from spreading.",

    para6:
      "Keep our dental emergency contact details easily available and seek prompt professional advice whenever you experience sudden oral pain or injury.",
  },
  {
    id: 5,
    image: post5,
    alt: "Dental implants replacing missing teeth",
    title: "Dental Implants: A Long-Term Tooth Replacement Option",
    readMoreText: "Read More",
    category: "Restorative Dentistry",

    para1:
      "Missing teeth can affect chewing, speech, jaw health, and confidence. Dental implants provide a durable tooth replacement designed to look and feel natural.",

    para2:
      "A dental implant is placed into the jawbone and acts as an artificial tooth root. Once healed, it supports a crown, bridge, or denture.",

    para3:
      "Implants help preserve jawbone, prevent nearby teeth from shifting, and restore biting function. Suitability depends on bone health, gum condition, and general health.",

    para4:
      "The implant process includes assessment, treatment planning, implant placement, healing, and final restoration. It may take several months to complete.",

    subtitle: "Benefits of dental implants",

    list1: "Natural-looking and comfortable results",
    list2: "Improved chewing and speech",
    list3: "Long-lasting tooth replacement",
    list4: "Support for jawbone and facial structure",
    list5: "No need to alter neighbouring healthy teeth",

    para5:
      "Good oral hygiene and regular dental visits are essential for long-term implant success. Smoking and uncontrolled gum disease may reduce outcomes.",

    para6:
      "Your dentist can explain whether implants, bridges, dentures, or another restorative treatment is the most suitable option for your smile.",
  },
];

export const heroFeaturesData = [
  {
    id: 1,
    icon: IconHero1,
    alt: "7+ Years Experience",
    title: "7+ Years Experience",
    description: "Founder-led, evidence-based care tailored to your goals.",
    hasBorder: true,
    marginClass: "ms-0 ms-md-0 p-4",
  },
  {
    id: 2,
    icon: IconHero2,
    alt: "Personalised Treatment Plans",
    title: "Personalised Treatment Plans",
   description: "Professional dental care for healthy teeth and confident smiles.",
    hasBorder: true,
    marginClass: "ms-0 ms-md-4 p-4",
  },
  {
    id: 3,
    icon: IconHero3,
    alt: "Easy Claims & Referrals",
    title: "Easy Claims & Referrals",
    description: "Accepting private health insurance, government schemes",
    hasBorder: false,
    marginClass: "ms-0 ms-md-4 p-4",
  },
];

// Why Us Section Data
export const whyUsLeftData = [
  {
    id: 1,
    icon: IconHero1,
    title: "7+ Years Experience",
    description:
      "Founder-led care with deep clinical expertise across\nmusculoskeletal, women’s health, and elderly care.",
    hasBorder: true,
    delay: 0,
  },
  {
    id: 2,
    icon: IconHero2,
    title: "Evidence-Based Treatment",
    description:
      "We combine hands-on therapy, targeted exercise, and\neducation to deliver safe, proven results.",
    hasBorder: true,
    delay: 0.2,
  },
  {
    id: 3,
    icon: IconHero3,
    title: "Personalised Care Plans",
    description:
      "Your plan is tailored to your pain, goals, and\nlifestyle-focused on the root cause, not quick fixes.",
    hasBorder: false,
    delay: 0.4,
  },
];

export const whyUsRightData = [
  {
    id: 1,
    icon: IconHero1,
    title: "Goal-Oriented Rehabilitation",
    description:
      "Structured rehab to restore strength, mobility, balance, and\nconfidence-at a pace that suits you.",
    hasBorder: true,
    delay: 0,
  },
  {
    id: 2,
    icon: IconHero2,
    title: "Accessible Appointment Options",
    description:
      "We support Medicare CDM, private health, WorkCover,\nCTP, DVA, and self-funded patients.",
    hasBorder: true,
    delay: 0.2,
  },
  {
    id: 3,
    icon: IconHero3,
    title: "Prevention & Long-Term Support",
    description:
      "Posture retraining and injury prevention strategies so\nyou stay active, strong, and pain-free longer.",
    hasBorder: false,
    delay: 0.4,
  },
];

// service data
export const services = [
  {
    img: servicicon1,
    title: "General Dentistry",
    description:
      "Comprehensive dental care focused on maintaining healthy teeth, gums, and overall oral health through regular checkups, cleanings, and preventive treatments.",
  },
  {
    img: servicicon2,
    title: "Cosmetic Dentistry",
    description:
      "Enhance the appearance of your smile with personalized cosmetic treatments designed to improve tooth color, shape, alignment, and overall confidence.",
  },
  {
    img: servicicon3,
    title: "Emergency Dental Care",
    description:
      "Prompt and effective treatment for dental emergencies, including severe toothaches, broken teeth, infections, and unexpected oral injuries.",
  },
  {
    img: servicicon4,
    title: "Teeth Whitening",
    description:
      "Professional whitening treatments that safely remove stains and discoloration, helping you achieve a brighter and more confident smile.",
  },
  {
    img: servicicon5,
    title: "Dental Implants",
    description:
      "A long-lasting tooth replacement solution that restores function, appearance, and confidence with natural-looking dental implants.",
  },
  {
    img: servicicon6,
    title: "Root Canal Treatment",
    description:
      "Advanced treatment designed to remove infection, relieve pain, and preserve your natural tooth while restoring oral health.",
  },
  {
    img: servicicon3,
    title: "Orthodontic Care",
    description:
      "Customized orthodontic solutions that help straighten teeth, improve bite alignment, and create a healthier, more attractive smile.",
  },
  {
    img: servicicon5,
    title: "Pediatric Dentistry",
    description:
      "Gentle and compassionate dental care tailored to children, helping establish healthy oral habits and positive dental experiences from an early age.",
  },
  {
    img: servicicon6,
    title: "Preventive Dental Care",
    description:
      "Routine examinations, professional cleanings, and preventive treatments that help detect problems early and maintain long-term oral health.",
  },
];


// faq data
export const faqData = [
  {
    question: "Do I need a doctor’s referral to see a physiodentist?",
    answer:
      "No referral is needed. You can book directly with us anytime.\n\nReferrals are only required for Workers’ Compensation, CTP claims, and Medicare EPC plans.",
  },
  {
    question: "What should I expect during my first session?",
    answer:
      "Your first appointment includes:\n• A detailed discussion about your pain, health history, and goals\n• Physical assessment of movement, strength, posture, and function\n• Explanation of your condition\n• Hands-on treatment\n• A personalised rehabilitation plan and home exercises\n\nExpect a thorough, supportive, and personalised experience.",
  },
  {
    question: "How long are physiotherapy sessions?",
    answer:
      "• Initial consultation: 40-60 minutes\n• Follow-up sessions: 30-45 minutes\n\nThis allows enough time for assessment, treatment, and education.",
  },
  {
    question: "What should I wear?",
    answer:
      "Comfortable, loose clothing that allows you to move freely.\n\nFor lower-body issues, shorts are ideal.\nFor upper-body issues, a singlet or top that allows shoulder access is helpful.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "This depends on:\n• The type and severity of your condition\n• Your goals\n• Your general health\n• Treatment response\n\nMost clients notice improvement within 2-4 sessions, but your dentist will provide a personalised plan.",
  },
  {
    question: "Does physiotherapy hurt?",
    answer:
      "Treatment is generally comfortable.\n\nSome manual techniques or exercises may cause mild soreness as your body adapts, but it should never feel alarming or severe. We always work within your comfort level.",
  },
  {
    question: "Do you accept private health insurance?",
    answer:
      "Yes. Physiotherapy is claimable under most private health funds with Extras Cover.",
  },
  {
    question: "What conditions do you treat?",
    answer:
      "We commonly treat:\n• Back, neck, shoulder, knee & hip pain\n• Sports injuries\n• Chronic pain\n• Acute injuries\n• Post-surgical rehabilitation\n• Women’s health concerns\n• Pelvic floor dysfunction\n• Balance & mobility issues\n• Arthritis and age-related conditions\n\nIf you’re unsure, contact us-we’re happy to guide you.",
  },
  {
    question: "Do you offer pelvic floor or women’s health physiotherapy?",
    answer:
      "Yes. Priyanka is trained in pelvic floor assessment and treatment and offers support for:\n• Pelvic pain\n• Incontinence\n• Pregnancy & postpartum recovery\n• Diastasis recti\n• Pelvic floor dysfunction",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We appreciate at least 24 hours’ notice for cancellations or rescheduling.\n\nThis helps us offer the appointment to another patient in need.",
  },
  {
    question: "Can physiotherapy help with chronic pain?",
    answer:
      "Absolutely. Physiotherapy combines hands-on treatment, movement retraining, pain education, and gradual strengthening to help manage long-term conditions safely and effectively.",
  },
  {
    question: "Do you treat older adults and mobility concerns?",
    answer:
      "Yes. Priyanka has extensive experience in aged care, falls prevention, balance training, and mobility rehabilitation.",
  },
  {
    question: "What should I bring to my appointment?",
    answer:
      "• Referral (if you have one)\n• Imaging reports (X-ray, MRI, ultrasound)\n• List of medications\n• Private health card (if claiming)\n• Comfortable clothing",
  },
  {
    question: "Is home exercise included in the treatment?",
    answer:
      "Yes! A personalised home exercise program is part of every treatment plan. It accelerates recovery and helps maintain results between sessions.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "You can call us directly, or send an email through our contact page.\n\nWe encourage early booking to secure your preferred time.",
  },
];
