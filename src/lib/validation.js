const ALLOWED_ROLES = new Set(['consumer','provider']);
const ALLOWED_CATEGORIES = new Set(['fuel','service','wash','parts']);
const ALLOWED_STATUSES = new Set(['available','limited','out']);

export function normalizePhone(value='') {
  return String(value).replace(/\D/g,'');
}

export function toE164(value='') {
  const digits=normalizePhone(value);
  if(digits.startsWith('998') && digits.length===12) return '+'+digits;
  if(digits.length===9) return '+998'+digits;
  return digits ? '+'+digits : '';
}

export function sanitizeText(value='',maxLength=500) {
  return String(value)
    .replace(/[\u0000-\u001f\u007f]/g,' ')
    .replace(/\s+/g,' ')
    .trim()
    .slice(0,maxLength);
}

export function isValidPhone(value='') {
  const digits=normalizePhone(value);
  return digits.length>=9 && digits.length<=15 && /[1-9]/.test(digits);
}

export function isValidCoordinate(lat,lng) {
  if(lat===null||lat===undefined||lng===null||lng===undefined||String(lat).trim()===''||String(lng).trim()==='') return false;
  const latitude=Number(lat);
  const longitude=Number(lng);
  return Number.isFinite(latitude) && Number.isFinite(longitude) &&
    latitude>=-90 && latitude<=90 && longitude>=-180 && longitude<=180;
}

export function validateAuth(input={}) {
  const fullName=sanitizeText(input.fullName,80);
  const phone=String(input.phone||'').trim();
  const password=String(input.password||'');
  const passwordConfirm=String(input.passwordConfirm||'');
  const role=String(input.role||'consumer');
  if(fullName.length<3) return {valid:false,message:'Ism va familiya kamida 3 ta belgidan iborat bo‘lsin.'};
  if(!isValidPhone(phone)) return {valid:false,message:'Telefon raqamini xalqaro kod bilan to‘g‘ri kiriting.'};
  if(password.length<8 || password.length>72) return {valid:false,message:'Parol 8–72 ta belgi orasida bo‘lishi kerak.'};
  if(password!==passwordConfirm) return {valid:false,message:'Parollar bir-biriga mos kelmadi.'};
  if(!ALLOWED_ROLES.has(role)) return {valid:false,message:'Foydalanuvchi turi noto‘g‘ri tanlangan.'};
  if(role==='provider') {
    if(sanitizeText(input.businessName,100).length<2) return {valid:false,message:'Biznes yoki do‘kon nomini kiriting.'};
    if(sanitizeText(input.businessAddress,150).length<5) return {valid:false,message:'Biznes manzilini to‘liqroq kiriting.'};
  }
  return {valid:true,message:'',value:{fullName,phone:toE164(phone),role,businessName:sanitizeText(input.businessName,100),businessAddress:sanitizeText(input.businessAddress,150)}};
}

export function validateListing(input={}) {
  const category=String(input.category||'');
  const name=sanitizeText(input.name,90);
  const address=sanitizeText(input.address,150);
  const phone=String(input.phone||'').trim();
  const hours=sanitizeText(input.hours,35);
  const price=Number(input.price);
  const priceUnit=String(input.priceUnit||'');
  if(!ALLOWED_CATEGORIES.has(category)) return {valid:false,message:'Xizmat yoki mahsulot yo‘nalishini to‘g‘ri tanlang.'};
  if(name.length<2) return {valid:false,message:'Xizmat yoki mahsulot nomi kamida 2 ta belgidan iborat bo‘lsin.'};
  if(address.length<5) return {valid:false,message:'Manzilni aniqroq kiriting.'};
  if(!isValidPhone(phone)) return {valid:false,message:'Aloqa telefon raqami noto‘g‘ri.'};
  if(!hours) return {valid:false,message:'Ish vaqtini kiriting.'};
  if(!Number.isFinite(price) || price<=0 || price>1_000_000_000_000) return {valid:false,message:'Narx musbat va haqiqiy son bo‘lishi kerak.'};
  if(!['so‘m/xizmat','so‘m/litr','so‘m/dona','so‘m/komplekt','so‘m'].includes(priceUnit)) return {valid:false,message:'Narx birligini to‘g‘ri tanlang.'};
  if(!isValidCoordinate(input.lat,input.lng)) return {valid:false,message:'Xizmat yoki do‘kon xaritadagi haqiqiy koordinatada bo‘lishi kerak.'};
  if(input.imageUrl) {
    try {
      const url=new URL(String(input.imageUrl));
      if(!['https:'].includes(url.protocol)) return {valid:false,message:'Rasm havolasi xavfsiz HTTPS bo‘lishi kerak.'};
    } catch { return {valid:false,message:'Rasm havolasi noto‘g‘ri formatda.'}; }
  }
  if(category==='fuel') {
    const allowedFuelTypes=new Set(['AI-80','AI-92','AI-95','AI-98','Dizel','Metan','Propan']);
    if(!allowedFuelTypes.has(String(input.fuel||'AI-92'))) return {valid:false,message:'Yoqilg‘i turini ro‘yxatdan tanlang.'};
    if(!ALLOWED_STATUSES.has(String(input.availability||'available'))) return {valid:false,message:'Yoqilg‘i mavjudligi noto‘g‘ri.'};
  }
  if(category==='parts' && input.stockStatus && !ALLOWED_STATUSES.has(String(input.stockStatus))) return {valid:false,message:'Mahsulot zaxira holati noto‘g‘ri.'};
  return {valid:true,message:'',value:{category,name,address,phone:toE164(phone),hours,price,priceUnit,imageUrl:String(input.imageUrl||'').trim()}};
}

export function validateBooking(value,now=Date.now()) {
  const date=new Date(value);
  if(!value || Number.isNaN(date.getTime())) return {valid:false,message:'Band qilish uchun sana va vaqtni tanlang.'};
  if(date.getTime()<=now) return {valid:false,message:'Band qilish vaqti kelajakda bo‘lishi kerak.'};
  if(date.getTime()>now+180*24*60*60*1000) return {valid:false,message:'Band qilishni 6 oydan uzoqqa belgilab bo‘lmaydi.'};
  return {valid:true,message:'',value:date.toISOString()};
}

export function validateReview(rating,message='') {
  const score=Number(rating);
  const rawMessage=String(message??'');
  if(!Number.isInteger(score) || score<1 || score>5) return {valid:false,message:'Reyting 1 dan 5 gacha bo‘lishi kerak.'};
  if(rawMessage.length>1000) return {valid:false,message:'Izoh 1000 belgidan oshmasligi kerak.'};
  return {valid:true,message:'',value:{rating:score,message:sanitizeText(rawMessage,1000)}};
}

export function validateHelpRequest(input={}) {
  const phone=String(input.phone||'').trim();
  const type=sanitizeText(input.type,80);
  const address=sanitizeText(input.address,180);
  const note=sanitizeText(input.note,500);
  if(type.length<3) return {valid:false,message:'Yordam turini tanlang.'};
  if(!isValidPhone(phone)) return {valid:false,message:'Bog‘lanish uchun to‘g‘ri telefon raqamini kiriting.'};
  const hasAnyCoordinate=input.lat!==null&&input.lat!==undefined || input.lng!==null&&input.lng!==undefined;
  if(hasAnyCoordinate && !isValidCoordinate(input.lat,input.lng)) return {valid:false,message:'GPS uchun kenglik va uzunlik koordinatalarining ikkalasi ham to‘g‘ri bo‘lishi kerak.'};
  if(address.length<4 && !isValidCoordinate(input.lat,input.lng)) return {valid:false,message:'Manzilni kiriting yoki GPS joylashuvini biriktiring.'};
  return {valid:true,message:'',value:{phone:toE164(phone),type,address,note}};
}

export function validateReport(reason,note='') {
  const rawReason=String(reason??'');
  const rawNote=String(note??'');
  const cleanReason=sanitizeText(rawReason,100);
  const cleanNote=sanitizeText(rawNote,500);
  if(cleanReason.length<3) return {valid:false,message:'Shikoyat sababini tanlang.'};
  if(rawReason.length>100) return {valid:false,message:'Shikoyat sababi 100 belgidan oshmasligi kerak.'};
  if(rawNote.length>500) return {valid:false,message:'Izoh 500 belgidan oshmasligi kerak.'};
  return {valid:true,message:'',value:{reason:cleanReason,note:cleanNote}};
}

const CYRILLIC_TO_LATIN={
  а:'a',б:'b',в:'v',г:'g',ғ:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',қ:'q',л:'l',м:'m',
  н:'n',о:'o',ў:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ҳ:'h',ц:'s',ч:'ch',ш:'sh',щ:'sh',
  ъ:'',ы:'i',ь:'',э:'e',ю:'yu',я:'ya'
};

// Folds the ways people write the same word: yo‘l, yo'l, yol and йўл all become "yol".
export function normalizeSearchQuery(value='',maxLength=100) {
  return sanitizeText(value,maxLength)
    .toLowerCase()
    .replace(/[\u0400-\u04ff]/g,letter=>CYRILLIC_TO_LATIN[letter]??letter)
    .replace(/['`´‘’ʻʼ]/g,'');
}
