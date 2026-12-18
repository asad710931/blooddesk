export const bloodGroupCompatibility = {
  "O-": {
    canReceiveFrom: ["O-"],
    canGiveTo: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
    isUniversalDonor: true,
    isUniversalRecipient: false
  },
  "O+": {
    canReceiveFrom: ["O-", "O+"],
    canGiveTo: ["O+", "A+", "B+", "AB+"],
    isUniversalDonor: false,
    isUniversalRecipient: false
  },
  "A-": {
    canReceiveFrom: ["O-", "A-"],
    canGiveTo: ["A-", "A+", "AB-", "AB+"],
    isUniversalDonor: false,
    isUniversalRecipient: false
  },
  "A+": {
    canReceiveFrom: ["O-", "O+", "A-", "A+"],
    canGiveTo: ["A+", "AB+"],
    isUniversalDonor: false,
    isUniversalRecipient: false
  },
  "B-": {
    canReceiveFrom: ["O-", "B-"],
    canGiveTo: ["B-", "B+", "AB-", "AB+"],
    isUniversalDonor: false,
    isUniversalRecipient: false
  },
  "B+": {
    canReceiveFrom: ["O-", "O+", "B-", "B+"],
    canGiveTo: ["B+", "AB+"],
    isUniversalDonor: false,
    isUniversalRecipient: false
  },
  "AB-": {
    canReceiveFrom: ["O-", "A-", "B-", "AB-"],
    canGiveTo: ["AB-", "AB+"],
    isUniversalDonor: false,
    isUniversalRecipient: false
  },
  "AB+": {
    canReceiveFrom: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
    canGiveTo: ["AB+"],
    isUniversalDonor: false,
    isUniversalRecipient: true
  }
};

export const bloodDonationCriteria = [
  {
    id: "age",
    en: {
      category: "Age",
      requirement: "Between 18 and 60 years old."
    },
    bn: {
      category: "বয়স",
      requirement: "১৮ থেকে ৬০ বছরের মধ্যে হতে হবে।"
    }
  },
  {
    id: "weight",
    en: {
      category: "Weight",
      requirement: "At least 50 kg (110 lbs)."
    },
    bn: {
      category: "ওজন",
      requirement: "নূন্যতম ৫০ কেজি (১১০ পাউন্ড) হতে হবে।"
    }
  },
  {
    id: "hemoglobin",
    en: {
      category: "Hemoglobin Level",
      requirement: "At least 12.5 g/dL for females and 13.0 g/dL for males."
    },
    bn: {
      category: "হিমোগ্লোবিনের মাত্রা",
      requirement: "নারীদের জন্য নূন্যতম ১২.৫ গ্রাম/ডেসিলিটার এবং পুরুষদের জন্য নূন্যতম ১৩.০ গ্রাম/ডেসিলিটার হতে হবে।"
    }
  },
  {
    id: "general_health",
    en: {
      category: "General Health",
      requirement: "Must feel well and healthy on the day of donation with no active infections (such as a cold, flu, fever, or sore throat)."
    },
    bn: {
      category: "সাধারণ স্বাস্থ্য",
      requirement: "রক্তদানের দিন অবশ্যই সুস্থ ও ভালো বোধ করতে হবে এবং কোনো ধরনের সক্রিয় সংক্রমণ (যেমন- সর্দি, ফ্লু, জ্বর বা গলা ব্যথা) থাকা যাবে না।"
    }
  },
  {
    id: "donation_interval",
    en: {
      category: "Donation Interval",
      requirement: "Whole blood can be safely donated every 3 to 4 months (120 days)."
    },
    bn: {
      category: "রক্তদানের সময়সীমা",
      requirement: "হোল ব্লাড বা সম্পূর্ণ রক্ত প্রতি ৩ থেকে ৪ মাস (১২০ দিন) পরপর নিরাপদে দান করা যায়।"
    }
  }
];

export const deferredDonationCriteria = [
  {
    id: "tattoos_piercings",
    en: {
      category: "Tattoos, piercings, or acupuncture",
      requirement: "Wait 6 months."
    },
    bn: {
      category: "ট্যাটু, ছিদ্র (পিয়ার্সিং) বা আকুপাংচার",
      requirement: "৬ মাস অপেক্ষা করতে হবে।"
    }
  },
  {
    id: "major_surgery",
    en: {
      category: "Major surgery",
      requirement: "Wait 6 months."
    },
    bn: {
      category: "গুরুতর অস্ত্রোপচার (মেজর সার্জারি)",
      requirement: "৬ মাস অপেক্ষা করতে হবে।"
    }
  },
  {
    id: "pregnancy_breastfeeding",
    en: {
      category: "Pregnancy and breastfeeding",
      requirement: "Deferred during pregnancy and until at least 6 months to 1 year after delivery/weaning."
    },
    bn: {
      category: "গর্ভাবস্থা এবং স্তন্যদান",
      requirement: "গর্ভাবস্থায় এবং সন্তান প্রসব বা বুকের দুধ খাওয়ানো বন্ধ করার পর অন্তত ৬ মাস থেকে ১ বছর পর্যন্ত রক্তদান স্থগিত থাকবে।"
    }
  },
  {
    id: "dental_work",
    en: {
      category: "Dental work",
      requirement: "Wait 72 hours after tooth extractions or minor work."
    },
    bn: {
      category: "দাঁতের চিকিৎসা",
      requirement: "দাঁত তোলা বা সামান্য চিকিৎসার পর ৭২ ঘণ্টা অপেক্ষা করতে হবে।"
    }
  },
  {
    id: "antibiotics",
    en: {
      category: "Antibiotics",
      requirement: "Wait 7 days after completing an antibiotic course."
    },
    bn: {
      category: "অ্যান্টিবায়োটিক",
      requirement: "অ্যান্টিবায়োটিকের কোর্স সম্পন্ন করার পর ৭ দিন অপেক্ষা করতে হবে।"
    }
  },
  {
    id: "illness_travel",
    en: {
      category: "Recent illness/travel",
      requirement: "Wait 1 year after recovering from malaria or dengue, or following specific travel guidelines."
    },
    bn: {
      category: "সাম্প্রতিক অসুস্থতা/ভ্রমণ",
      requirement: "ম্যালেরিয়া বা ডেঙ্গু থেকে সেরে ওঠার পর অথবা নির্দিষ্ট ভ্রমণ নির্দেশিকা অনুসরণ করে ১ বছর অপেক্ষা করতে হবে।"
    }
  }
];

export const infoheadingList=[
    {
    id:1,
    en:{
        title:"Who is Eligiable for Donation ?",
        list:bloodDonationCriteria.map((criteria) => criteria.en)
    },
    bn:{
        title:"রক্তদান করার উপযোগী কে ?",
        list:bloodDonationCriteria.map((criteria) => criteria.bn)
    }
   },
    {

   id:2,
    en:{
        title:"Cannot Donate Temporarily",
        list:deferredDonationCriteria.map((criteria) => criteria.en)
    },
    bn:{
        title:"অস্থায়ীভাবে রক্তদান করা যাবে না",
        list:deferredDonationCriteria.map((criteria) => criteria.bn)
    }},{
      id:3,
      en:{
        title:'Blood type compatibility ?'
      },
      bn:{
        title:'রক্তের ধরন সামঞ্জস্য ?'
      }

}]; 

export const langInfo=[
  {id:1,en:{title:'You can donate to ?'},bn:{title:'আপনি দান করতে পারেন ?'}},
  {id:2,en:{title:'You can receive from ?'},bn:{title:'আপনি গ্রহণ করতে পারেন ?'}}

]