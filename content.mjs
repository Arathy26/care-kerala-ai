const portal = "https://ehealth.kerala.gov.in/portal/",
  home = "https://ehealth.kerala.gov.in/";
export const docs = [
  [
    "appointment",
    "Book an outpatient appointment",
    "ഒപി അപ്പോയിന്റ്മെന്റ്",
    "Sign in to eHealth Kerala with your existing UHID to start appointment booking.",
    "നിലവിലുള്ള യുഎച്ച്ഐഡി ഉപയോഗിച്ച് ഇഹെൽത്ത് പോർട്ടലിൽ പ്രവേശിച്ച് അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യാം.",
    home,
    "appointment booking outpatient token",
  ],
  [
    "register",
    "Create a permanent UHID",
    "സ്ഥിരം യുഎച്ച്ഐഡി എടുക്കാൻ",
    "The registration page offers UHID creation using Aadhaar. It directs people without an Aadhaar-linked mobile number to hospital reception.",
    "ആധാർ ഉപയോഗിച്ച് യുഎച്ച്ഐഡി എടുക്കാൻ രജിസ്ട്രേഷൻ പേജ് തുറക്കാം. ആധാറുമായി ഫോൺ നമ്പർ ബന്ധിപ്പിച്ചിട്ടില്ലെങ്കിൽ ആശുപത്രി റിസപ്ഷനുമായി ബന്ധപ്പെടാൻ പോർട്ടൽ നിർദേശിക്കുന്നു.",
    portal,
    "register registration create health identifier UHID aadhaar",
  ],
  [
    "password",
    "Reset portal password",
    "പാസ്‌വേഡ് മാറ്റാൻ",
    "The login portal provides password reset using a UHID and mobile verification.",
    "യുഎച്ച്ഐഡിയും മൊബൈൽ സ്ഥിരീകരണവും ഉപയോഗിച്ച് പോർട്ടലിലെ പാസ്‌വേഡ് മാറ്റാം.",
    portal,
    "password reset forgotten login",
  ],
  [
    "disha",
    "Contact the eHealth help desk",
    "ഇഹെൽത്ത് സഹായകേന്ദ്രം",
    "The eHealth site lists DISHA at 1056 for questions and clarifications.",
    "ഇഹെൽത്ത് സംശയങ്ങൾക്ക് ദിശയുടെ 1056 എന്ന നമ്പർ പോർട്ടലിൽ നൽകിയിട്ടുണ്ട്.",
    home,
    "helpline contact disha help telephone",
  ],
  [
    "kasp",
    "Find the KASP hospital counter",
    "കാസ്പ് കൗണ്ടർ",
    "The Kerala State Health Agency FAQ directs beneficiaries to the AB PM-JAY–KASP counter at the hospital to check benefits under the package.",
    "പാക്കേജിലെ ആനുകൂല്യങ്ങൾ പരിശോധിക്കാൻ ആശുപത്രിയിലെ കാസ്പ് കൗണ്ടറിനെ സമീപിക്കാമെന്ന് സംസ്ഥാന ആരോഗ്യ ഏജൻസിയുടെ പതിവുചോദ്യങ്ങളിൽ പറയുന്നു.",
    "https://sha.kerala.gov.in/?page_id=1129",
    "kasp insurance counter benefits package karunya",
  ],
  [
    "records",
    "Read about linked health records",
    "ആരോഗ്യ രേഖകൾ",
    "The Kerala ABDM page describes longitudinal records including lab reports, treatment details and discharge summaries.",
    "ലാബ് റിപ്പോർട്ടുകളും ചികിത്സാ വിവരങ്ങളും ഡിസ്ചാർജ് സംഗ്രഹങ്ങളും ഉൾപ്പെടുന്ന ആരോഗ്യ രേഖകളെക്കുറിച്ച് എബിഡിഎം പേജ് വിശദീകരിക്കുന്നു.",
    "https://www.ehealth.kerala.gov.in/abdm",
    "records report lab discharge history",
  ],
  [
    "directory",
    "Find the Ernakulam district facility directory",
    "എറണാകുളം ജില്ലയിലെ ആശുപത്രികൾ",
    "The district health page lists general hospitals, the district hospital and links to health centre lists.",
    "ജനറൽ ആശുപത്രികൾ, ജില്ലാ ആശുപത്രി, ആരോഗ്യകേന്ദ്രങ്ങളുടെ പട്ടിക എന്നിവ ജില്ലാ ആരോഗ്യ പേജിൽ കാണാം.",
    "https://ernakulam.nic.in/en/health/",
    "directory facilities ernakulam list hospitals",
  ],
];
const kdisc = "https://aichatbot.kdisc.kerala.gov.in/";
docs.push(
  [
    "token",
    "Choose a hospital and OP token",
    "ആശുപത്രിയും ഒപി ടോക്കണും തിരഞ്ഞെടുക്കാം",
    "Choose the district, hospital, department and date. The booking service then shows available tokens.",
    "ജില്ല, ആശുപത്രി, വിഭാഗം, തീയതി എന്നിവ തിരഞ്ഞെടുത്ത ശേഷം ലഭ്യമായ ടോക്കണുകളിൽ ഒന്ന് എടുക്കാം.",
    kdisc,
    "select date department slot token",
  ],
  [
    "card",
    "Download your eHealth ID card",
    "ഇഹെൽത്ത് കാർഡ് ഡൗൺലോഡ് ചെയ്യാൻ",
    "Open the K-DISC eHealth assistant, sign in with your existing ID and use the card download option.",
    "കെ-ഡിസ്‌ക് ഇഹെൽത്ത് അസിസ്റ്റന്റിൽ നിലവിലെ ഐഡി ഉപയോഗിച്ച് പ്രവേശിച്ച് കാർഡ് ഡൗൺലോഡ് ചെയ്യാം.",
    kdisc,
    "download card print",
  ],
  [
    "mobile",
    "Link a mobile number to a UHID",
    "മൊബൈൽ നമ്പർ ബന്ധിപ്പിക്കാൻ",
    "Open the eHealth portal and choose the option to create a UHID or link a mobile number. Follow the identity verification prompts there.",
    "ഇഹെൽത്ത് പോർട്ടലിലെ യുഎച്ച്ഐഡി സൃഷ്ടിക്കൽ അല്ലെങ്കിൽ മൊബൈൽ നമ്പർ ബന്ധിപ്പിക്കൽ എന്ന ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക. പോർട്ടലിൽ തിരിച്ചറിയൽ സ്ഥിരീകരിക്കുക.",
    portal,
    "link mobile phone number",
  ],
  [
    "assistant",
    "Use eHealth in Malayalam",
    "മലയാളത്തിൽ ഇഹെൽത്ത് ഉപയോഗിക്കാൻ",
    "The K-DISC eHealth assistant supports English and Malayalam. Open the assistant and choose Get Started.",
    "കെ-ഡിസ്‌ക് ഇഹെൽത്ത് അസിസ്റ്റന്റിൽ മലയാളവും ഇംഗ്ലീഷും ഉപയോഗിക്കാം. Get Started തിരഞ്ഞെടുത്ത് തുടങ്ങാം.",
    kdisc,
    "chatbot Malayalam assistant",
  ],
);
export const serviceNames = {
  physio: ["Physiotherapy", "ഫിസിയോതെറാപ്പി"],
  rehab: ["Rehabilitation", "പുനരധിവാസം"],
  heart: ["Cardiology", "ഹൃദ്രോഗ വിഭാഗം"],
  eye: ["Eye care", "നേത്രരോഗ വിഭാഗം"],
  dialysis: ["Dialysis", "ഡയാലിസിസ്"],
  kidney: ["Nephrology", "വൃക്കരോഗ വിഭാഗം"],
  lab: ["Laboratory", "ലാബ്"],
  emergency: ["Emergency care", "അത്യാഹിത വിഭാഗം"],
  dental: ["Dentistry", "ദന്തചികിത്സ"],
  scan: ["Radiology", "റേഡിയോളജി"],
  wheel: ["Wheelchair access", "വീൽചെയർ സൗകര്യം"],
};
const district = "https://ernakulam.nic.in/en/health/",
  list =
    "https://ernakulam.nic.in/en/public-utility-category/hospitals/page/2/";
const general = "https://generalhospitalernakulam.in/",
  raj = "https://www.rajagirihospital.com/",
  amrita = "https://www.amritahospitals.org/kochi/",
  trust = "https://www.medicaltrusthospital.com/";
const aster = "https://www.asterhospitals.in/",
  little = "https://lfhospital.org/departments/";
function hospital(id, name, area, source, groups, aliases) {
  const services = {};
  for (const [url, keys] of groups)
    for (const key of keys.split(" ")) services[key] = url;
  return { id, name, area, source, services, aliases };
}
export const hospitals = [
  hospital(
    "gh",
    "General Hospital, Ernakulam",
    "Kochi",
    district,
    [
      [general + "service/dental/", "dental"],
      [general + "departments_new/", "heart eye emergency lab kidney rehab"],
      [general + "service/nephrology/", "dialysis"],
      [general + "service/physical-medicine-rehabilitation/", "physio"],
    ],
    "general hospital ernakulam|എറണാകുളം ജനറൽ ആശുപത്രി|gh ernakulam",
  ),
  hospital(
    "raj",
    "Rajagiri Hospital",
    "Aluva",
    raj + "Departments",
    [
      [raj + "Departments", "heart eye kidney rehab lab scan"],
      [raj + "clinical-services", "emergency"],
      ["https://patientportal.rajagirihospital.com/", "physio dental"],
    ],
    "rajagiri|രാജഗിരി",
  ),
  hospital(
    "amrita",
    "Amrita Hospital",
    "Kochi",
    amrita + "departments",
    [
      [
        amrita +
          "department/speciality-departments/physical-medicine-and-rehabilitation",
        "physio rehab",
      ],
      [amrita + "departments", "heart"],
    ],
    "amrita|amritha|അമൃത|ponekkara",
  ),
  hospital(
    "lf",
    "Little Flower Hospital",
    "Angamaly",
    list,
    [[little, "eye kidney physio scan"]],
    "little flower|ലിറ്റിൽ ഫ്ലവർ|lf hospital",
  ),
  hospital(
    "med",
    "Medical Trust Hospital",
    "Kochi",
    trust + "public/emergency-services",
    [
      [trust + "department-detail/oral-maxillofacial-dental-surgery", "dental"],
      [
        trust + "department-detail/nephrology",
        "dialysis kidney eye heart lab scan",
      ],
      [trust + "public/emergency-services", "emergency"],
      [
        trust +
          "public/news-detail/reviva-physiotherapy-rehabilitation-centre-at-medical-trust-hospital-kochi",
        "physio rehab",
      ],
    ],
    "medical trust|മെഡിക്കൽ ട്രസ്റ്റ്",
  ),
  hospital(
    "aster",
    "Aster Medcity",
    "Kochi",
    aster + "aster-medcity-kochi/nephrology-urology",
    [
      [
        aster +
          "hospitals/aster-medcity-kochi/services/physiotherapy-rehabilitation",
        "physio rehab",
      ],
      [aster + "aster-medcity-kochi/nephrology-urology", "dialysis kidney"],
    ],
    "aster|medcity|ആസ്റ്റർ",
  ),
  hospital(
    "lourdes",
    "Lourdes Hospital",
    "Kochi",
    list,
    [
      ["https://www.lourdeshospital.in/hospital-timings", "physio"],
      ["https://www.lourdeshospital.in/departments/cardiology", "heart"],
    ],
    "lourdes|ലൂർദ്|pachalam",
  ),
  hospital(
    "aluva",
    "District Hospital, Aluva",
    "Aluva",
    district,
    [],
    "district hospital aluva|aluva district hospital|ആലുവ ജില്ലാ ആശുപത്രി",
  ),
  hospital(
    "matta",
    "Women and Children Speciality Hospital",
    "Mattancherry",
    district,
    [],
    "women and children|സ്ത്രീകളുടെയും കുട്ടികളുടെയും",
  ),
  hospital(
    "muv",
    "General Hospital, Muvattupuzha",
    "Muvattupuzha",
    district,
    [],
    "general hospital muvattupuzha|general hospital moovattupuzha",
  ),
  hospital(
    "luke",
    "Luke Memorial Hospital",
    "Perumbavoor",
    list,
    [],
    "luke memorial|ലൂക്ക്",
  ),
];
export const places = {
  Kochi: "kochi|cochin|കൊച്ചി|കൊച്ചിയി|kochiil",
  Aluva: "aluva|aluwa|ആലുവ",
  Angamaly: "angamaly|angamali|അങ്കമാലി|അങ്കമാല",
  Perumbavoor: "perumbavoor|perumbavur|പെരുമ്പാവൂർ|പെരുമ്പാവൂ",
  Muvattupuzha: "muvattupuzha|moovattupuzha|മൂവാറ്റുപുഴ",
  Mattancherry: "mattancherry|mattanchery|മട്ടാഞ്ചേരി",
};
export const training = {
  appointment:
    "book appointment|outpatient appointment|op booking|doctor appointment|ബുക്ക് ചെയ്യാൻ|ഒപി ബുക്കിംഗ്|അപ്പോയിന്റ്മെന്റ്|ഒപി ടിക്കറ്റ്|op book cheyyan|doctor booking|op ticket|appointment edukkan|op token|ടോക്കൺ",
  register:
    "create uhid|new uhid|registration|register ehealth|health id registration|യുഎച്ച്ഐഡി രജിസ്ട്രേഷൻ|പുതിയ യുഎച്ച്ഐഡി|ആധാർ|puthiya uhid|puthiya health id|register cheyyan|aadhaar|uhid undakkan",
  password:
    "reset password|forgot password|password|login forgotten|പാസ്‌വേഡ് മറന്നു|പാസ്വേഡ്|പാസ്‌വേഡ്|പാസ് വേർഡ്|password marannu|password maattan|passward reset",
  disha:
    "disha number|disha|helpline|help desk|call centre|1056|ദിശ|സഹായ നമ്പർ|സഹായകേന്ദ്രം|ഹെൽപ് ലൈൻ|disha vilikkan|sahaya number|ehealth contact",
  kasp: "kasp|karunya|insurance counter|insurance benefits|pmjay|കാരുണ്യ|കാസ്പ്|ഇൻഷുറൻസ്|ഇന്‍ഷുറന്‍സ്|കൗണ്ടർ|karunya counter|kasp anukoolyam",
  records:
    "lab reports|lab result|medical records|health records|discharge summary|രേഖകൾ|ലാബ് റിപ്പോർട്ട്|പരിശോധനാഫലം|ഡിസ്ചാർജ്|lab phalam|lab report evide|lab result kaanan|report download",
  directory:
    "hospital list|district directory|health centres|hospital directory|ആശുപത്രികളുടെ പട്ടിക|ആരോഗ്യ കേന്ദ്രങ്ങൾ|ആശുപത്രി ലിസ്റ്റ്|asupathrikal list|ashupathri pattika",
  token:
    "select date|choose department|available slot|choose token|booking date|തീയതി|വിഭാഗം തിരഞ്ഞെടുക്കുക|ടോക്കൺ തിരഞ്ഞെടുക്കാൻ|date select cheyyan|slot edukkan|department select",
  card: "download health card|download uhid card|print uhid|id card download|കാർഡ് ഡൗൺലോഡ്|കാർഡ് പ്രിന്റ്|കാർഡ് എടുക്കാൻ|card print cheyyan|uhid download",
  mobile:
    "link mobile|change phone number|link phone|mobile number update|മൊബൈൽ നമ്പർ|ഫോൺ നമ്പർ ബന്ധിപ്പിക്കാൻ|നമ്പർ മാറ്റാൻ|mobile link cheyyan|phone number maattan",
  assistant:
    "malayalam chatbot|ehealth assistant|chat in malayalam|മലയാളത്തിൽ ചാറ്റ്|മലയാളം ചാറ്റ്ബോട്ട്|മലയാളത്തിൽ സഹായം|malayalathil chat|malayalam help",
  physio:
    "physio|physical therapy|physiotherapy|fisio|ഫിസിയോ|ഫിസിയൊ|ഫിസിയോതെറാപ്പി|ഫിസിക്കൽ തെറാപ്പി|physiotherapi|fisiyotherapy",
  rehab:
    "rehab|rehabilitation|physical medicine|പുനരധിവാസം|പുനരധിവാസ|റീഹാബ്|punaradhivasam",
  heart:
    "cardiology|cardiologist|heart|cardiac|ഹൃദയ|ഹൃദ്രോഗ|കാർഡിയോളജി|ഹാർട്ട്|hridaya|hrudaya",
  eye: "eye care|eye hospital|eyes|ophthalmology|eye|vision care|നേത്ര|കണ്ണ്|കണ്ണിന്റെ|കണ്ണാശുപത്രി|കണ്ണു|kannu|kanninu|kanninte|nethra",
  kidney: "nephrology|kidney|renal|വൃക്ക|നെഫ്രോളജി|കിഡ്നി|vrikka|kidni",
  dialysis:
    "dialysis|haemodialysis|ഡയാലിസിസ്|ഡയാലിസിസ് കേന്ദ്രം|ഡയാലിസിസ് സൗകര്യം|dayalisis|dialisis",
  emergency:
    "emergency|trauma|casualty|അത്യാഹിത|എമർജൻസി|കാഷ്വാലിറ്റി|അടിയന്തര|athyahitha",
  lab: "lab|laboratory|laboratories|ലാബ്|ലബോറട്ടറി|ലാബുള്ള|lab ulla",
  dental: "dental|dentist|dentistry|പല്ല്|ദന്ത|pallu",
  scan: "radiology|imaging department|റേഡിയോളജി|ഇമേജിംഗ്|radioloji",
  wheel:
    "wheelchair|wheel chair|wheelchair access|വീൽചെയർ|വീൽ ചെയർ|വീൽചെയര്‍|wheelcheir",
};

export const districts = {
  Thiruvananthapuram: "തിരുവനന്തപുരം",
  Kollam: "കൊല്ലം",
  Pathanamthitta: "പത്തനംതിട്ട",
  Alappuzha: "ആലപ്പുഴ",
  Kottayam: "കോട്ടയം",
  Idukki: "ഇടുക്കി",
  Ernakulam: "എറണാകുളം",
  Thrissur: "തൃശ്ശൂർ",
  Palakkad: "പാലക്കാട്",
  Malappuram: "മലപ്പുറം",
  Kozhikode: "കോഴിക്കോട്",
  Wayanad: "വയനാട്",
  Kannur: "കണ്ണൂർ",
  Kasaragod: "കാസർഗോഡ്",
};
const published = [
  ["Thiruvananthapuram", "Peroorkada", 8.5353544, 76.9673732, 9],
  ["Thiruvananthapuram", "Nedumangad", 8.603774, 77.0008022, 9],
  ["Kollam", "Kollam", 8.8880171, 76.5846879, 9],
  ["Pathanamthitta", "Kozhencherry", 9.3356364, 76.7063591, 9],
  ["Alappuzha", "Mavelikara", 9.2559616, 76.5516494, 9],
  ["Alappuzha", "Chengannur", 9.3285603, 76.6165824, 9],
  ["Idukki", "Idukki", 9.8537728, 76.9389028, 9],
  ["Idukki", "Thodupuzha", 9.9001388, 76.7266153, 9],
  ["Ernakulam", "Aluva", 10.1052066, 76.3555833, 9],
  ["Thrissur", "Wadakkanchery", 10.6655614, 76.2525185, 9],
  ["Palakkad", "Palakkad", 10.7680087, 76.6583995, 9],
  ["Malappuram", "Tirur", 10.9118666, 75.9226716, 9],
  ["Malappuram", "Perinthalmanna", 10.9745721, 76.2322311, 9],
  ["Malappuram", "Nilambur", 11.2764809, 76.2223146, 9],
  ["Kozhikode", "Vatakara", 11.59933, 75.59659, 9],
  ["Wayanad", "Mananthavady", 11.8004688, 76.0020462, 9],
  ["Kannur", "Kannur", 11.8606711, 75.3720299, 9],
  ["Kasaragod", "Kanhangad", 12.3147, 75.1051, 9],
  ["Thiruvananthapuram", "Thiruvananthapuram", 8.4998918, 76.9433242, 11],
  ["Thiruvananthapuram", "Neyyattinkara", 8.4065987, 77.0855838, 11],
  ["Pathanamthitta", "Pathanamthitta", 9.2664487, 76.7819347, 11],
  ["Pathanamthitta", "Adoor", 9.1568031, 76.7307354, 11],
  ["Alappuzha", "Alappuzha", 9.49048, 76.3402266, 11],
  ["Kottayam", "Kottayam", 9.5897182, 76.5265482, 11],
  ["Kottayam", "Pala", 9.7114407, 76.680751, 11],
  ["Kottayam", "Changanacherry", 9.4450002, 76.5386222, 11],
  ["Kottayam", "Kanjirappally", 9.5597059, 76.7797893, 11],
  ["Ernakulam", "Ernakulam", 9.9722768, 76.2813966, 11],
  ["Ernakulam", "Muvattupuzha", 9.9793597, 76.5805796, 11],
  ["Thrissur", "Thrissur", 10.5229494, 76.217191, 11],
  ["Thrissur", "Irinjalakuda", 10.3473113, 76.2176183, 11],
  ["Malappuram", "Manjeri", 11.1178, 76.1223, 11],
  ["Kozhikode", "Kozhikode", 11.25751, 75.77319, 11],
  ["Wayanad", "Kalpetta", 11.6334063, 76.0894675, 11],
  ["Kannur", "Thalassery", 11.7482268, 75.4878218, 11],
  ["Kasaragod", "Kasaragod", 12.503013, 74.991813, 11],
];
const labs = [
  ["Thiruvananthapuram", "Thiruvananthapuram", "State"],
  ["Kollam", "Kollam", "District"],
  ["Pathanamthitta", "Kozhencherry", "Regional"],
  ["Alappuzha", "Alappuzha", "District"],
  ["Ernakulam", "Kochi", "Regional"],
  ["Malappuram", "Malappuram", "District"],
  ["Kozhikode", "Kozhikode", "Regional"],
  ["Wayanad", "Sulthan-Bathery", "District"],
  ["Kannur", "Kannur", "Regional"],
  ["Kasaragod", "Kasaragod", "Integrated"],
];
const register =
  "https://dhs.kerala.gov.in/wp-content/uploads/2025/04/List-of-Modern-Medicine-Institutions-2024-25.pdf";
for (const row of hospitals)
  Object.assign(row, { district: "Ernakulam", kind: "hospital" });
for (const [i, [district, area, lat, lon, page]] of published.entries()) {
  const prior = { 8: "aluva", 27: "gh", 28: "muv" }[i];
  const title = i < 18 ? "District Hospital" : "General Hospital";
  const source = register + "#page=" + page;
  const entry = prior
    ? hospitals.find((h) => h.id === prior)
    : hospital(
        "dhs" + i,
        title + ", " + area,
        area,
        source,
        [],
        title.toLowerCase() + " " + area.toLowerCase(),
      );
  Object.assign(entry, {
    district,
    kind: "hospital",
    coords: [lat, lon],
    geoSource: source,
  });
  if (!prior) hospitals.push(entry);
}
for (const [i, [district, area, level]] of labs.entries()) {
  const source = register + "#page=107";
  const h = hospital(
    "lab" + i,
    level + " Public Health Laboratory, " + district,
    area,
    source,
    [[source, "lab"]],
    "public health lab " + district.toLowerCase(),
  );
  hospitals.push({ ...h, district, kind: "lab" });
}
for (const h of hospitals) places[h.area] ??= h.area.toLowerCase();
export const districtNames = Object.entries(districts).map(([district, ml]) => [
  district,
  [district.toLowerCase(), ml],
]);
for (const [district, aliases] of districtNames) {
  aliases.push(
    ...({
      Thiruvananthapuram: ["trivandrum", "tvm"],
      Alappuzha: ["alleppey"],
      Ernakulam: ["ernakulath", "ekm", "എറണാകുള"],
      Thrissur: ["trichur", "തൃശ്ശൂ"],
      Kozhikode: ["calicut", "കോഴിക്കോ"],
      Kasaragod: ["kasargod", "കാസർഗോ"],
      Kannur: ["കണ്ണൂര"],
    }[district] || []),
  );
}
const diagnostics = general + "diagnostic-laboratory-services/";
for (const [key, en, ml, terms] of [
  [
    "thyroid",
    "Thyroid profile",
    "തൈറോയ്ഡ് പ്രൊഫൈൽ",
    "thyroid|thyroid test|തൈറോയ്ഡ്|thyroid profile",
  ],
  [
    "newborn",
    "Newborn screening",
    "നവജാത ശിശു സ്ക്രീനിംഗ്",
    "newborn screening|neonatal screening|നവജാത ശിശു സ്ക്രീനിംഗ്",
  ],
  [
    "histology",
    "Histopathology",
    "ഹിസ്റ്റോപാത്തോളജി",
    "histopathology|histology|ഹിസ്റ്റോപാത്തോളജി",
  ],
  [
    "coronary",
    "Coronary profile",
    "കൊറോണറി പ്രൊഫൈൽ",
    "coronary profile|കൊറോണറി പ്രൊഫൈൽ",
  ],
]) {
  serviceNames[key] = [en, ml];
  training[key] = terms;
  hospitals.find((h) => h.id === "gh").services[key] = diagnostics;
}
