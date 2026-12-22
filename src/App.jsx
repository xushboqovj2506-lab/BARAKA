import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import Dialog from './components/Dialog.jsx';
import LazyMap from './components/LazyMap.jsx';
import { PriceAge, QuickPrice } from './components/PriceTools.jsx';
import { compareDistance, comparePrices, formatDistance, haversine, isInStock, matchesSearch } from './lib/catalog.js';
import { isValidCoordinate, isValidPhone, sanitizeText, toE164, validateAuth, validateBooking, validateHelpRequest, validateListing, validateReport, validateReview } from './lib/validation.js';
import { getUserScope, readScopedStorage, writeScopedStorage } from './lib/userScope.js';
import { isSupabaseConfigured, supabase, turnstileSiteKey } from './lib/supabase.js';
import TurnstileWidget from './components/TurnstileWidget.jsx';
import { LANGUAGES, localizeDom, readLanguage, translateText } from './i18n.js';
import { signUpWithPhone, signInWithPhone, requestLoginCode, updateListingStatus, verifyPhoneOtp, signOutFromSupabase, loadCurrentProfile, ensureProviderBusiness, fetchPublicListings, fetchProviderListings, fetchPublicReviews, saveProviderListing, deleteProviderListing, createBookingForListing, createReviewForListing, createHelpRequestForUser, createReportForUser, sendUserNotification, fetchUserBookings, updateBookingStatus as updateSupabaseBookingStatus, fetchUserNotifications, fetchFavoritesForUser, saveFavoriteForUser, markNotificationsRead, updateListingModeration, updateReviewModeration, uploadListingImage, fetchAdminListings, fetchAdminReviews, fetchAdminReports, updateReportStatus, fetchAdminBusinesses, updateBusinessModeration, fetchAdminHelpRequests, updateHelpRequestStatus } from './lib/supabaseData.js';
import {
  Search, MapPin, Fuel, Wrench, Droplets, SlidersHorizontal, Navigation, Languages,
  Clock3, Phone, ArrowUpRight, Menu, X, UserPlus, LogIn, ShieldCheck,
  Plus, LocateFixed, LayoutDashboard, Store, LogOut, Trash2, Users,
  CircleDollarSign, ClipboardList, Heart, Bell, CalendarClock, ShoppingBag,
  Package, BadgeCheck, Star, Check,
  CircleX, Pencil, Gauge, Tags, Activity, AlertTriangle,
  Send, Percent, Wallet, LifeBuoy
} from 'lucide-react';

const MapPicker = lazy(() => import('./components/MapPicker.jsx'));

const STATUS_LABELS = {
  available:'Mavjud', limited:'Kam qoldi', out:'Mavjud emas',
  approved:'Tasdiqlangan', rejected:'Rad etildi', suspended:'To‘xtatilgan',
  reviewed:'Ko‘rib chiqildi', dismissed:'Yopilgan'
};

const STORAGE = {
  accounts: 'baraka.demo.accounts.v2',
  session: 'baraka.demo.session.v2',
  providerListings: 'baraka.provider.listings.v2',
  legacyPlaces: 'baraka.userPlaces.v1',
  favorites: 'baraka.favorites.v1',
  notifications: 'baraka.notifications.v1',
  bookings: 'baraka.bookings.v1',
  reviews: 'baraka.reviews.v1',
  helpRequests: 'baraka.helpRequests.v1',
  reports: 'baraka.reports.v1',
  providerInbox: 'baraka.provider.inbox.v1'
};

const demoPlaces = [
  { id:1, name:'Surxon Petrol', type:'AYOQSH', category:'fuel', address:'Termiz shahri, M-39 yo‘li', lat:37.2242, lng:67.2783, price:10800, priceUnit:'so‘m/litr', fuel:'AI-92', availability:'limited', hours:'24/7', phone:'+998 90 000 00 01', detail:'Yoqilg‘i quyish shoxobchasi. Narxlar namunaviy ma’lumot sifatida kiritilgan.', isDemo:true, queueMinutes:8, updatedAt:'2026-12-20T10:00:00.000Z' },
  { id:2, name:'Termiz Avto Servis', type:'Avtoservis', category:'service', address:'Termiz shahri, Alisher Navoiy ko‘chasi', lat:37.2268, lng:67.2700, hours:'09:00–19:00', phone:'+998 90 000 00 02', detail:'Yengil avtomobillar uchun texnik ko‘rik va ta’mirlash.', isDemo:true, queueMinutes:20 },
  { id:3, name:'Baraka Avtoyuvish', type:'Avtoyuvish', category:'wash', address:'Termiz shahri, markaziy hudud', lat:37.2185, lng:67.2650, hours:'08:00–22:00', phone:'+998 90 000 00 03', detail:'Kompleks avtomobil yuvish xizmati.', isDemo:true, queueMinutes:10 },
  { id:4, name:'Oltin Yo‘l AYOQSH', type:'AYOQSH', category:'fuel', address:'Termiz shahri, Do‘stlik ko‘chasi', lat:37.2310, lng:67.2910, price:11000, priceUnit:'so‘m/litr', fuel:'AI-95', availability:'available', hours:'24/7', phone:'+998 90 000 00 04', detail:'Yoqilg‘i quyish shoxobchasi. Narxlar namunaviy ma’lumot sifatida kiritilgan.', isDemo:true, queueMinutes:5, updatedAt:'2026-12-20T10:00:00.000Z' },
  { id:5, name:'Termiz Avto Do‘kon (demo)', type:'Ehtiyot qismlar do‘koni', category:'parts', address:'Termiz shahri, namunaviy manzil', lat:37.2221, lng:67.2821, price:85000, priceUnit:'so‘m/dona', productBrand:'Universal', productCompatibility:'Turli avtomobillar', stockStatus:'available', hours:'09:00–20:00', phone:'+998 90 000 00 05', detail:'Namuna mahsulot: avtomobil moy filtri. Bu haqiqiy do‘kon yoki real narx emas, interfeysni ko‘rsatish uchun demo yozuv.', isDemo:true, isProduct:true, productGroup:'Filtrlar', updatedAt:'2026-12-20T10:00:00.000Z' }
];

const categoryLabels = { fuel:'AYOQSH', service:'Avtoservis', wash:'Avtoyuvish', parts:'Avto ehtiyot qismlar', help:'Yo‘l yordami' };
const productGroups = ['Moylar va texnik suyuqliklar','Filtrlar','Akkumulyatorlar','Shinalar va disklar','Tormoz tizimi','Dvigatel qismlari','Elektr jihozlari','Aksessuarlar','Boshqa ehtiyot qismlar'];
const fuelTypes = ['AI-80','AI-92','AI-95','AI-98','Dizel','Metan','Propan'];
// These go into option values too: translating the page must not change what is sent.
const helpTypes = ['Evakuator','Shina ta’miri / g‘ildirak almashtirish','Akkumulyator / tok berish','Mobil usta','Yoqilg‘i yetkazish','Boshqa yordam'];
const reportReasons = ['Narx noto‘g‘ri','Manzil yoki telefon noto‘g‘ri','Xizmat / mahsulot mavjud emas','Firibgarlik yoki shubhali e’lon','Boshqa muammo'];

function readStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch { return fallback; }
}
function normalizePhone(value='') { return String(value).replace(/\D/g, ''); }
function readPersonalStorage(key,user,fallback=[]) {
  if(typeof window==='undefined') return fallback;
  return readScopedStorage(window.localStorage,key,user,fallback);
}
function savePersonalStorage(key,userOrScope,value) {
  if(typeof window==='undefined') return false;
  return writeScopedStorage(window.localStorage,key,userOrScope,value);
}
// Some browsers print Uzbek numbers as 10,800, which reads as a decimal. Russian grouping gives 10 800.
function formatPrice(value, locale='uz-UZ') { return Number(value).toLocaleString(locale.startsWith('uz')?'ru-RU':locale); }
function averageRating(reviews, id) {
  const matching = reviews.filter(item =>
    String(item.listingId)===String(id) &&
    item.status==='approved' &&
    Number.isFinite(Number(item.rating)) &&
    Number(item.rating)>=1 &&
    Number(item.rating)<=5
  );
  return matching.length
    ? matching.reduce((sum,item)=>sum+Number(item.rating),0)/matching.length
    : 0;
}
function Stars({ value=0, count=0 }) {
  return <span className="rating-inline"><Star size={14} fill={value?'currentColor':'none'}/><b>{value?value.toFixed(1):'Yangi'}</b>{count>0&&<small>({count})</small>}</span>;
}

function App() {
  const [language,setLanguage] = useState(readLanguage);
  useEffect(() => {
    try { localStorage.setItem('baraka.language',language); } catch { /* storage may be disabled */ }
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ps' ? 'rtl' : 'ltr';
    const pageTitles = {
      uz:'BARAKA — Termiz avto xizmatlari',
      ru:'BARAKA — Автоуслуги Термеза',
      en:'BARAKA — Termiz Auto Services',
      kk:'BARAKA — Термез автоқызметтері',
      tg:'BARAKA — Хизматрасонии автомобилии Термез',
      tk:'BARAKA — Termiz awtohyzmatlary',
      ky:'BARAKA — Термез автокызматтары',
      ps:'BARAKA — د ترمذ موټري خدمتونه'
    };
    document.title = pageTitles[language] || pageTitles.uz;
    const root = document.getElementById('root');
    const apply = () => localizeDom(root,language);
    apply();
    if (!root || typeof MutationObserver === 'undefined') return undefined;
    const observer = new MutationObserver(apply);
    observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});
    return () => observer.disconnect();
  },[language]);
  const localeTag = ({uz:'uz-UZ',ru:'ru-RU',en:'en-US',kk:'kk-KZ',tg:'tg-TJ',tk:'tk-TM',ky:'ky-KG',ps:'ps-AF'})[language] || 'uz-UZ';
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('all');
  const [sort,setSort] = useState('name');
  const [fuelFilter,setFuelFilter] = useState('all');
  const [onlyAvailable,setOnlyAvailable] = useState(false);
  const [selected,setSelected] = useState(null);
  const [menuOpen,setMenuOpen] = useState(false);
  const [favoritesOnly,setFavoritesOnly] = useState(false);
  const [userLocation,setUserLocation] = useState(null);
  const [accounts,setAccounts] = useState(() => readStorage(STORAGE.accounts, []));
  const [sessionUser,setSessionUser] = useState(() => isSupabaseConfigured ? null : readStorage(STORAGE.session, null));
  const [userDataScope,setUserDataScope] = useState(() => getUserScope(isSupabaseConfigured ? null : readStorage(STORAGE.session,null)));
  const [providerListings,setProviderListings] = useState(() => isSupabaseConfigured ? [] : readStorage(STORAGE.providerListings, []));
  const [legacyPlaces] = useState(() => readStorage(STORAGE.legacyPlaces, []));
  const [favorites,setFavorites] = useState(() => readPersonalStorage(STORAGE.favorites, isSupabaseConfigured ? null : readStorage(STORAGE.session,null), []));
  const [notifications,setNotifications] = useState(() => readPersonalStorage(STORAGE.notifications, isSupabaseConfigured ? null : readStorage(STORAGE.session,null), []));
  const [bookings,setBookings] = useState(() => readPersonalStorage(STORAGE.bookings, isSupabaseConfigured ? null : readStorage(STORAGE.session,null), []));
  const [providerInbox,setProviderInbox] = useState(() => readPersonalStorage(STORAGE.providerInbox, isSupabaseConfigured ? null : readStorage(STORAGE.session,null), []));
  const [reviews,setReviews] = useState(() => readPersonalStorage(STORAGE.reviews, isSupabaseConfigured ? null : readStorage(STORAGE.session,null), []));
  const [helpRequests,setHelpRequests] = useState(() => readPersonalStorage(STORAGE.helpRequests, isSupabaseConfigured ? null : readStorage(STORAGE.session,null), []));
  const [reports,setReports] = useState(() => readPersonalStorage(STORAGE.reports, isSupabaseConfigured ? null : readStorage(STORAGE.session,null), []));
  const [adminBusinesses,setAdminBusinesses] = useState([]);
  const [adminListings,setAdminListings] = useState([]);
  const [adminReviews,setAdminReviews] = useState([]);
  const [adminReports,setAdminReports] = useState([]);
  const [adminHelpRequests,setAdminHelpRequests] = useState([]);
  const [authOpen,setAuthOpen] = useState(false);
  const [authMode,setAuthMode] = useState('register');
  const [registrationRole,setRegistrationRole] = useState('consumer');
  const [authMessage,setAuthMessage] = useState('');
  const [pendingOtpPhone,setPendingOtpPhone] = useState('');
  const [captchaToken,setCaptchaToken] = useState('');
  const [captchaResetKey,setCaptchaResetKey] = useState(0);
  const [authBusy,setAuthBusy] = useState(false);
  const [appNotice,setAppNotice] = useState('');
  const [providerPanelOpen,setProviderPanelOpen] = useState(false);
  const [serviceFormOpen,setServiceFormOpen] = useState(false);
  const [serviceCoords,setServiceCoords] = useState(null);
  const [serviceMessage,setServiceMessage] = useState('');
  const [editingListing,setEditingListing] = useState(null);
  const [bookingOpen,setBookingOpen] = useState(false);
  const [customerPanelOpen,setCustomerPanelOpen] = useState(false);
  const [notificationOpen,setNotificationOpen] = useState(false);
  const [helpOpen,setHelpOpen] = useState(false);
  const [helpLocation,setHelpLocation] = useState(null);
  const [bookingMessage,setBookingMessage] = useState('');
  const [reportOpen,setReportOpen] = useState(false);
  const [adminOpen,setAdminOpen] = useState(false);
  const [reviewRating,setReviewRating] = useState('5');
  const [reviewMessage,setReviewMessage] = useState('');
  const [promoCode,setPromoCode] = useState('');
  const [promoResult,setPromoResult] = useState('');

  // Messages leave by themselves, so they never keep a button covered.
  useEffect(()=>{
    if(!appNotice)return undefined;
    const timer=setTimeout(()=>setAppNotice(''),7000);
    return()=>clearTimeout(timer);
  },[appNotice]);
  const persist = (key,value) => {
    try { window.localStorage.setItem(key,JSON.stringify(value)); } catch {}
  };
  useEffect(()=>{if(!isSupabaseConfigured)persist(STORAGE.accounts,accounts);},[accounts]);
  useEffect(()=>{if(!isSupabaseConfigured)persist(STORAGE.session,sessionUser);},[sessionUser]);
  useEffect(()=>{if(!isSupabaseConfigured)persist(STORAGE.providerListings,providerListings);},[providerListings]);
  const activeDataScope=getUserScope(sessionUser);
  useEffect(()=>{
    if(userDataScope!==activeDataScope || isSupabaseConfigured) return;
    savePersonalStorage(STORAGE.favorites,userDataScope,favorites);
    savePersonalStorage(STORAGE.notifications,userDataScope,notifications);
    savePersonalStorage(STORAGE.bookings,userDataScope,bookings);
    savePersonalStorage(STORAGE.providerInbox,userDataScope,providerInbox);
    savePersonalStorage(STORAGE.helpRequests,userDataScope,helpRequests);
    savePersonalStorage(STORAGE.reports,userDataScope,reports);
    savePersonalStorage(STORAGE.reviews,userDataScope,reviews);
  },[favorites,notifications,bookings,providerInbox,helpRequests,reports,reviews,userDataScope,activeDataScope]);
  useEffect(()=>{
    const nextScope=getUserScope(sessionUser);
    if(nextScope===userDataScope) return;
    setFavorites(readPersonalStorage(STORAGE.favorites,sessionUser,[]));
    setNotifications(readPersonalStorage(STORAGE.notifications,sessionUser,[]));
    setBookings(readPersonalStorage(STORAGE.bookings,sessionUser,[]));
    setProviderInbox(readPersonalStorage(STORAGE.providerInbox,sessionUser,[]));
    setHelpRequests(readPersonalStorage(STORAGE.helpRequests,sessionUser,[]));
    setReports(readPersonalStorage(STORAGE.reports,sessionUser,[]));
    setReviews(readPersonalStorage(STORAGE.reviews,sessionUser,[]));
    setUserDataScope(nextScope);
  },[sessionUser?.id,userDataScope]);

  const allPlaces = useMemo(()=>[
    // Sample entries must never sit next to real businesses.
    ...(isSupabaseConfigured?[]:[...demoPlaces,...legacyPlaces]),
    ...providerListings.filter(item=>!isSupabaseConfigured || item.reviewStatus==='approved' || item.verified)
  ],[legacyPlaces,providerListings]);
  const filtered = useMemo(()=>allPlaces
    .filter(p=>category==='all'||p.category===category)
    .filter(p=>category!=='fuel'||fuelFilter==='all'||p.fuel===fuelFilter)
    .filter(p=>!onlyAvailable||!['fuel','parts'].includes(category)||isInStock(p))
    .filter(p=>!favoritesOnly||favorites.includes(String(p.id)))
    .filter(p=>matchesSearch(p,query))
    .sort((a,b)=>{
      if(sort==='price') return comparePrices(a,b);
      if(sort==='nearest'&&userLocation) return compareDistance(userLocation,a,b);
      if(sort==='rating') return averageRating(reviews,b.id)-averageRating(reviews,a.id);
      return a.name.localeCompare(b.name);
    }),[allPlaces,query,category,fuelFilter,onlyAvailable,favoritesOnly,favorites,sort,userLocation,reviews]);
  const myListings = useMemo(()=>sessionUser?.role==='provider'
    ? providerListings.filter(item=>item.ownerId===sessionUser.id || normalizePhone(item.ownerPhone)===normalizePhone(sessionUser.phone))
    : [],[providerListings,sessionUser]);
  const myBookings = useMemo(()=>sessionUser?.role==='provider'
    ? providerInbox.filter(item=>myListings.some(listing=>String(listing.id)===String(item.listingId)))
    : [],[providerInbox,myListings]);
  const myReviews = useMemo(()=>sessionUser?.role==='provider'
    ? reviews.filter(item=>myListings.some(listing=>String(listing.id)===String(item.listingId)))
    : [],[reviews,myListings]);
  const loyaltyPoints = sessionUser
    ? bookings.filter(item=>normalizePhone(item.customerPhone)===normalizePhone(sessionUser.phone)&&item.status==='completed').length*10
    : 0;
  const categories = [
    {id:'all',label:'Barchasi',icon:SlidersHorizontal},
    {id:'fuel',label:'AYOQSH',icon:Fuel},
    {id:'service',label:'Avtoservis',icon:Wrench},
    {id:'wash',label:'Avtoyuvish',icon:Droplets},
    {id:'parts',label:'Avto do‘konlar',icon:ShoppingBag}
  ];

  const addNotification = (title,message) => {
    const show=notice=>setNotifications(current=>current.some(item=>String(item.id)===String(notice.id))
      ? current
      : [notice,...current].slice(0,60));
    const local={id:'notice-'+Date.now(),title,message,createdAt:new Date().toISOString(),read:false};
    if(!isSupabaseConfigured||!sessionUser?.id){show(local);return;}
    // Show the stored row, so its realtime copy is recognised as the same notification.
    sendUserNotification({userId:sessionUser.id,title,message})
      .then(row=>show({id:row.id,title:row.title,message:row.body,createdAt:row.created_at,read:false}))
      .catch(()=>show(local));
  };
  const completeSupabaseProfile = async authUser => {
    const baseProfile=await loadCurrentProfile(authUser);
    const profile=await ensureProviderBusiness(authUser,baseProfile);
    setSessionUser(profile);
    setAuthOpen(false);
    setAuthMode('login');
    setAuthMessage('');
    setPendingOtpPhone('');
    setAppNotice(profile.role==='provider'?'Hisobingiz tasdiqlandi. Biznes ma’lumotlari tekshiruv holatida.':'BARAKA hisobingizga muvaffaqiyatli kirdingiz.');
    if(profile.role==='provider')setProviderPanelOpen(true);
    return profile;
  };
  useEffect(()=>{
    if(!isSupabaseConfigured||!supabase) return;
    let alive=true;
    supabase.auth.getSession().then(async({data,error})=>{
      if(!alive) return;
      if(error){setAppNotice('Supabase sessiyasini tekshirib bo‘lmadi.');return;}
      if(data.session?.user){
        try{const profile=await loadCurrentProfile(data.session.user);const completed=await ensureProviderBusiness(data.session.user,profile);if(alive)setSessionUser(completed);}
        catch(problem){if(alive)setAppNotice('Profil ma’lumotlarini yuklashda xato: '+problem.message);}
      }
    });
    const {data:{subscription}}=supabase.auth.onAuthStateChange((event)=>{
      if(event==='SIGNED_OUT'&&alive)setSessionUser(null);
    });
    return()=>{alive=false;subscription.unsubscribe();};
  },[]);
  useEffect(()=>{
    if(!isSupabaseConfigured) return;
    let cancelled=false;
    const loadCatalog=async()=>{
      try{
        const publicItems=await fetchPublicListings();
        const ownItems=sessionUser?.role==='provider'?await fetchProviderListings(sessionUser.id):[];
        if(cancelled)return;
        const byId=new Map();
        [...publicItems,...ownItems].forEach(item=>byId.set(String(item.id),item));
        setProviderListings([...byId.values()]);
      }catch(error){if(!cancelled)setAppNotice('Katalog bazadan yuklanmadi: '+error.message);}
    };
    loadCatalog();
    return()=>{cancelled=true;};
  },[sessionUser?.id,sessionUser?.role]);
  useEffect(()=>{
    if(!isSupabaseConfigured||!sessionUser?.id) return;
    let cancelled=false;
    const loadPrivateData=async()=>{
      try{
        const [favoriteIds,bookingRows,notificationRows]=await Promise.all([
          fetchFavoritesForUser(sessionUser.id),
          fetchUserBookings(sessionUser.id,sessionUser.role),
          fetchUserNotifications(sessionUser.id)
        ]);
        if(cancelled)return;
        const localDemoFavorites=readPersonalStorage(STORAGE.favorites,sessionUser,[]).filter(id=>!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(id)));
        setFavorites([...new Set([...favoriteIds,...localDemoFavorites])]);
        const mappedBookings=(bookingRows||[]).map(row=>({
          id:row.id,listingId:row.listing_id,listingName:row.listings?.name||'BARAKA xizmati',
          customerId:row.customer_id,customerName:row.customer_name||'',customerPhone:row.customer_phone||'',
          providerId:row.provider_id,requestedTime:row.scheduled_at,note:row.note,status:row.status,createdAt:row.created_at
        }));
        if(sessionUser.role==='provider')setProviderInbox(mappedBookings);else setBookings(mappedBookings);
        setNotifications((notificationRows||[]).map(row=>({id:row.id,title:row.title,message:row.body,createdAt:row.created_at,read:Boolean(row.read_at)})));
      }catch(error){if(!cancelled)setAppNotice('Shaxsiy ma’lumotlar yuklanmadi: '+error.message);}
    };
    loadPrivateData();
    return()=>{cancelled=true;};
  },[sessionUser?.id,sessionUser?.role]);
  useEffect(()=>{
    if(!isSupabaseConfigured||!supabase||!sessionUser?.id)return;
    const channel=supabase
      .channel('baraka-notifications-'+sessionUser.id)
      .on('postgres_changes',{
        event:'INSERT',
        schema:'public',
        table:'notifications',
        filter:'user_id=eq.'+sessionUser.id
      },payload=>{
        const row=payload.new;
        if(!row?.id)return;
        setNotifications(current=>{
          if(current.some(item=>String(item.id)===String(row.id)))return current;
          return [{
            id:row.id,
            title:row.title,
            message:row.body,
            createdAt:row.created_at,
            read:Boolean(row.read_at)
          },...current].slice(0,60);
        });
      })
      .on('postgres_changes',{
        event:'UPDATE',
        schema:'public',
        table:'notifications',
        filter:'user_id=eq.'+sessionUser.id
      },payload=>{
        const row=payload.new;
        setNotifications(current=>current.map(item=>String(item.id)===String(row.id)?{...item,read:Boolean(row.read_at)}:item));
      })
      .subscribe();
    return()=>{supabase.removeChannel(channel);};
  },[sessionUser?.id]);

  useEffect(()=>{
    if(!isSupabaseConfigured||!providerListings.length)return;
    let cancelled=false;
    const ids=providerListings.filter(item=>item.verified||item.reviewStatus==='approved').map(item=>item.id);
    if(!ids.length){setReviews([]);return;}
    fetchPublicReviews(ids,sessionUser?.id).then(rows=>{
      if(cancelled)return;
      setReviews((rows||[]).map(row=>({id:row.id,listingId:row.listing_id,customerId:row.customer_id,customerName:'BARAKA foydalanuvchisi',rating:row.rating,message:row.message,status:row.moderation_status||'approved',createdAt:row.created_at})));
    }).catch(error=>{if(!cancelled)setAppNotice('Sharhlarni yuklashda xato: '+error.message);});
    return()=>{cancelled=true;};
  },[providerListings,sessionUser?.id]);
  const openAuth = (mode='register',role='consumer') => {
    setAuthMode(mode); setRegistrationRole(role); setAuthMessage(''); setPendingOtpPhone(''); setCaptchaToken(''); setCaptchaResetKey(current=>current+1); setAuthOpen(true); setMenuOpen(false);
  };
  const openProviderPanel = () => { setProviderPanelOpen(true); setMenuOpen(false); };
  const signOut = async () => {
    if(isSupabaseConfigured){
      try{await signOutFromSupabase();}
      catch(error){setAppNotice('Hisobdan chiqishda xato: '+error.message);return;}
    }
    setSessionUser(null); setProviderPanelOpen(false); setAppNotice('BARAKA hisobidan chiqdingiz.');
  };
  const handleAuthSubmit = async event => {
    event.preventDefault();
    if(authBusy)return;
    setAuthBusy(true);
    setAuthMessage('');
    try{
      const form=new FormData(event.currentTarget);
      if(isSupabaseConfigured && turnstileSiteKey && authMode!=='verify' && !captchaToken){
        setAuthMessage('Davom etishdan oldin xavfsizlik tekshiruvini bajaring.');
        return;
      }

      if(authMode==='verify'){
        const token=String(form.get('otp')||'').trim();
        if(!/^\d{6,8}$/.test(token)){
          setAuthMessage('SMS orqali kelgan 6–8 xonali tasdiqlash kodini kiriting.');
          return;
        }
        if(!isSupabaseConfigured){
          setAuthMessage('SMS tasdiqlash faqat Supabase ulanganida ishlaydi.');
          return;
        }
        const result=await verifyPhoneOtp({phone:pendingOtpPhone,token});
        if(!result.user)throw new Error('Telefon tasdiqlandi, lekin foydalanuvchi sessiyasi olinmadi.');
        await completeSupabaseProfile(result.user);
        return;
      }

      const phone=String(form.get('phone')||'').trim();
      const phoneKey=normalizePhone(phone);
      // Demo profiles live only in this browser, so no password is asked for.
      const password=isSupabaseConfigured?String(form.get('password')||''):'demo-profile';
      const passwordConfirm=isSupabaseConfigured?String(form.get('passwordConfirm')||''):password;

      if(authMode==='register'){
        const fullName=String(form.get('fullName')||'').trim();
        const role=String(form.get('role')||'consumer');
        const businessName=String(form.get('businessName')||'').trim();
        const businessAddress=String(form.get('businessAddress')||'').trim();
        const businessKind=String(form.get('businessKind')||'service');
        const validation=validateAuth({fullName,phone,password,passwordConfirm,role,businessName,businessAddress});
        if(!validation.valid){setAuthMessage(validation.message);return;}

        if(isSupabaseConfigured){
          const data=await signUpWithPhone({
            phone:validation.value.phone,
            password,
            captchaToken,
            metadata:{
              full_name:validation.value.fullName,
              role,
              business_name:validation.value.businessName,
              business_address:validation.value.businessAddress,
              business_kind:businessKind
            }
          });
          if(!data.user)throw new Error('Supabase foydalanuvchi profilini qaytarmadi.');
          setPendingOtpPhone(validation.value.phone);
          if(data.session){
            await completeSupabaseProfile(data.user);
          }else{
            setAuthMode('verify');
            setAuthMessage(validation.value.phone+' raqamiga SMS tasdiqlash kodi yuborildi.');
          }
          return;
        }

        if(accounts.some(item=>normalizePhone(item.phone)===phoneKey)){
          setAuthMessage('Bu telefon bilan demo profil mavjud. Kirish bo‘limidan foydalaning.');
          return;
        }
        const profile={
          id:'demo-user-'+Date.now(),
          fullName:validation.value.fullName,
          phone:validation.value.phone,
          role,
          ...(role==='provider'?{businessName:validation.value.businessName,businessAddress:validation.value.businessAddress,businessKind}:{}),
          createdAt:new Date().toISOString()
        };
        setAccounts(current=>[...current,profile]);
        setSessionUser(profile);
        setAuthOpen(false);
        setAppNotice(role==='provider'?'Biznes demo profili yaratildi. Kabinet ochildi.':'Iste’molchi demo profili yaratildi.');
        if(role==='provider')setProviderPanelOpen(true);
        return;
      }

      if(!isValidPhone(phone)){
        setAuthMessage('Telefon raqamini to‘g‘ri kiriting.');
        return;
      }
      if(isSupabaseConfigured&&event.nativeEvent.submitter?.value==='otp'){
        await requestLoginCode({phone:toE164(phone),captchaToken});
        setPendingOtpPhone(toE164(phone));
        setAuthMode('verify');
        return;
      }
      if(password.length<8){
        setAuthMessage('Parol kamida 8 ta belgidan iborat bo‘lishi kerak.');
        return;
      }
      if(isSupabaseConfigured){
        const data=await signInWithPhone({phone:toE164(phone),password,captchaToken});
        if(!data.user)throw new Error('Kirish tasdiqlanmadi.');
        await completeSupabaseProfile(data.user);
        return;
      }
      const profile=accounts.find(item=>normalizePhone(item.phone)===phoneKey);
      if(!profile){
        setAuthMessage('Bu raqam bilan ushbu brauzerda demo profil topilmadi. Avval ro‘yxatdan o‘ting.');
        return;
      }
      setSessionUser(profile);
      setAuthOpen(false);
      setAppNotice('Demo profilga kirdingiz.');
      if(profile.role==='provider')setProviderPanelOpen(true);
    }catch(error){
      setAuthMessage(error?.message||'Autentifikatsiya vaqtida noma’lum xato yuz berdi.');
    }finally{
      if(isSupabaseConfigured && turnstileSiteKey && authMode!=='verify'){
        setCaptchaToken('');
        setCaptchaResetKey(current=>current+1);
      }
      setAuthBusy(false);
    }
  };

  const requestLocation = (purpose='user') => {
    if(!navigator.geolocation){setAppNotice('Brauzeringiz geolokatsiyani qo‘llamaydi.');return;}
    navigator.geolocation.getCurrentPosition(
      position=>{
        const point={lat:position.coords.latitude,lng:position.coords.longitude};
        if(purpose==='help')setHelpLocation(point);
        else if(purpose==='service')setServiceCoords(point);
        else { setUserLocation(point); setSort('nearest'); }
        setAppNotice(
          purpose==='help'?'Yordam so‘rovi uchun joylashuv tanlandi.':
          purpose==='service'?'Xizmat manzili koordinatalari belgilandi.':
          'Joylashuvingiz olindi. Eng yaqin nuqtalar saralanadi.'
        );
      },
      ()=>setAppNotice('Joylashuv olinmadi. Brauzerda ruxsat bering yoki xaritadan tanlang.'),
      {enableHighAccuracy:true,timeout:10000,maximumAge:60000}
    );
  };
  const startAddService = (item=null) => {
    if(sessionUser?.role!=='provider'){setAppNotice('Yangi xizmat yoki mahsulot qo‘shish uchun biznes sifatida ro‘yxatdan o‘ting.');openAuth('register','provider');return;}
    setEditingListing(item);
    setServiceCoords(item?{lat:Number(item.lat),lng:Number(item.lng)}:null);
    setServiceMessage('');
    setServiceFormOpen(true);
  };
  const handleServiceSubmit = async event => {
    event.preventDefault();
    setServiceMessage('');
    if(sessionUser?.role!=='provider'){setServiceMessage('Bu amal faqat biznes kabinetidan bajariladi.');return;}
    if(!serviceCoords){setServiceMessage('Xaritani bosib filial yoki do‘kon joylashuvini belgilang.');return;}
    const form=new FormData(event.currentTarget);
    const categoryValue=String(form.get('category')||'service');
    const serviceName=sanitizeText(form.get('serviceName'),90);
    const address=sanitizeText(form.get('address'),150);
    const phone=String(form.get('phone')||sessionUser.phone).trim();
    const hours=sanitizeText(form.get('hours'),35);
    const detail=sanitizeText(form.get('detail'),350);
    const price=Number(form.get('price'));
    const priceUnit=String(form.get('priceUnit')||'so‘m/xizmat');
    const branchName=sanitizeText(form.get('branchName')||'Asosiy filial',80);
    const promo=sanitizeText(form.get('promotion'),140);
    const promoCodeValue=sanitizeText(form.get('promoCode'),30).toUpperCase();
    const imageUrl=String(form.get('imageUrl')||'').trim();
    const imageFile=form.get('imageFile');
    const queueMinutes=Number(form.get('queueMinutes')||0);
    if(!Number.isInteger(queueMinutes)||queueMinutes<0||queueMinutes>600){setServiceMessage('Navbat vaqti 0–600 daqiqa oralig‘ida bo‘lishi kerak.');return;}

    const listing={
      ...(editingListing||{}),
      id:editingListing?.id||'provider-'+Date.now(),
      name:serviceName,type:categoryLabels[categoryValue],category:categoryValue,
      providerName:sessionUser.businessName,businessAddress:sessionUser.businessAddress,
      branchName,address,phone,hours,price,priceUnit,lat:serviceCoords.lat,lng:serviceCoords.lng,
      detail:detail||serviceName+' — '+sessionUser.businessName,
      imageUrl,
      ownerPhone:sessionUser.phone,ownerId:sessionUser.id,isProviderAdded:true,
      reviewStatus:'pending',verified:false,
      updatedAt:new Date().toISOString(),priceUpdatedAt:new Date().toISOString(),
      promotion:promo,promoCode:promoCodeValue,queueMinutes,
      ...(categoryValue==='fuel'?{
        fuel:String(form.get('fuelType')||'AI-92'),
        availability:String(form.get('availability')||'available')
      }:{}),
      ...(categoryValue==='parts'?{
        isProduct:true,
        productGroup:sanitizeText(form.get('productGroup')||'Boshqa ehtiyot qismlar',80),
        productBrand:sanitizeText(form.get('productBrand'),80),
        productCompatibility:sanitizeText(form.get('productCompatibility'),120),
        stockStatus:String(form.get('stockStatus')||'available'),
        productCode:sanitizeText(form.get('productCode'),60)
      }:{})
    };
    const validation=validateListing(listing);
    if(!validation.valid){setServiceMessage(validation.message);return;}
    if(imageFile instanceof File && imageFile.size>0 && !isSupabaseConfigured){
      setServiceMessage('Kompyuter yoki telefondan rasm yuklash uchun Supabase Storage sozlanishi kerak. Demo rejimida HTTPS rasm havolasidan foydalaning.');
      return;
    }

    try{
      if(imageFile instanceof File && imageFile.size>0){
        listing.imageUrl=await uploadListingImage(imageFile,sessionUser.id);
      }
      const savedListing=isSupabaseConfigured
        ? await saveProviderListing(sessionUser,listing)
        : listing;
      setProviderListings(current=>editingListing
        ? current.map(item=>String(item.id)===String(editingListing.id)?savedListing:item)
        : [savedListing,...current]);
      if(editingListing&&favorites.includes(String(savedListing.id))){
        addNotification('Sevimli nuqtangiz yangilandi',savedListing.name+' ma’lumotlari yangilandi.');
      }
      setServiceFormOpen(false);
      setEditingListing(null);
      setProviderPanelOpen(true);
      setCategory('all');
      setQuery('');
      setSort('name');
      setSelected(null);
      setAppNotice(isSupabaseConfigured
        ? savedListing.reviewStatus==='approved'
          ? 'O‘zgarish saqlandi va katalogda ko‘rinmoqda.'
          : 'Ma’lumot bazaga yuborildi va moderator tasdig‘ini kutmoqda.'
        : categoryValue==='parts'
          ? 'Mahsulot demo katalogga qo‘shildi. Hozircha faqat shu brauzerda ko‘rinadi.'
          : 'Yozuv demo katalogga saqlandi. Hozircha faqat shu brauzerda ko‘rinadi.');
    }catch(error){
      setServiceMessage('Saqlash amalga oshmadi: '+error.message);
    }
  };

  const quickUpdateListing = async (listing,{price,status,queueMinutes}) => {
    if(!Number.isFinite(price)||price<=0){setAppNotice('Narx musbat va haqiqiy son bo‘lishi kerak.');return;}
    if(!Number.isInteger(queueMinutes)||queueMinutes<0||queueMinutes>600){setAppNotice('Navbat vaqti 0–600 daqiqa oralig‘ida bo‘lishi kerak.');return;}
    try{
      const saved=isSupabaseConfigured
        ? await updateListingStatus(listing,{price,status,queueMinutes})
        : {priceUpdatedAt:new Date().toISOString()};
      const stock=listing.category==='fuel'?{availability:status}:listing.category==='parts'?{stockStatus:status}:{};
      const refresh=item=>item&&String(item.id)===String(listing.id)?{...item,price,queueMinutes,...stock,...saved}:item;
      setProviderListings(current=>current.map(refresh));
      setSelected(refresh);
      setAppNotice('Narx va mavjudlik yangilandi.');
    }catch(error){
      setAppNotice('Saqlash amalga oshmadi: '+error.message);
    }
  };

  const deleteListing = async listingId => {
    if(!window.confirm(translateText('Yozuv butunlay o‘chirilsinmi? Buni qaytarib bo‘lmaydi.',language)))return;
    try{
      if(isSupabaseConfigured)await deleteProviderListing(listingId);
      setProviderListings(current=>current.filter(item=>String(item.id)!==String(listingId)));
      if(selected&&String(selected.id)===String(listingId))setSelected(null);
      setAppNotice(isSupabaseConfigured?'Yozuv bazadan o‘chirildi.':'Yozuv demo katalogdan o‘chirildi.');
    }catch(error){
      setAppNotice('Yozuvni o‘chirishda xato: '+error.message);
    }
  };

  const toggleFavorite = async item => {
    const id=String(item.id);
    const exists=favorites.includes(id);
    const next=exists?favorites.filter(value=>value!==id):[...favorites,id];
    setFavorites(next);
    const isRemoteListing=item.isProviderAdded && !item.isDemo && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
    if(isSupabaseConfigured&&sessionUser?.id&&isRemoteListing){
      try{await saveFavoriteForUser(sessionUser.id,item.id,!exists);}
      catch(error){setFavorites(favorites);setAppNotice('Sevimlilar ro‘yxatini saqlashda xato: '+error.message);}
    }else if(isSupabaseConfigured&&sessionUser?.id){
      const localFavorites=next.filter(favoriteId=>!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(favoriteId)));
      savePersonalStorage(STORAGE.favorites,sessionUser,localFavorites);
    }
  };

  const requestBooking = async event => {
    event.preventDefault();
    // Sign-in opens above the form, so nothing the person typed is lost.
    if(!sessionUser){openAuth('register');setAppNotice('Band qilish uchun BARAKA hisobiga kiring.');return;}
    if(!selected)return;
    const form=new FormData(event.currentTarget);
    const requestedTime=String(form.get('requestedTime')||'');
    const bookingValidation=validateBooking(requestedTime);
    if(!bookingValidation.valid){setBookingMessage(bookingValidation.message);return;}
    setBookingMessage('');
    const note=sanitizeText(form.get('note'),500);
    const booking={
      id:'booking-'+Date.now(),
      listingId:selected.id,
      listingName:selected.name,
      providerName:selected.providerName||selected.name,
      providerPhone:selected.phone,
      customerId:sessionUser.id,
      customerName:sessionUser.fullName,
      customerPhone:sessionUser.phone,
      providerId:selected.ownerId||null,
      requestedTime:bookingValidation.value,
      note,status:'new',createdAt:new Date().toISOString()
    };
    try{
      if(isSupabaseConfigured){
        if(selected.isDemo||!selected.ownerId)throw new Error('Demo yozuvga onlayn band qilish mavjud emas. Tasdiqlangan biznes e’lonini tanlang.');
        if(selected.ownerId===sessionUser.id)throw new Error('O‘z biznesingizga band qilish so‘rovi yubora olmaysiz.');
        const saved=await createBookingForListing({listing:selected,user:sessionUser,scheduledAt:bookingValidation.value,note});
        booking.id=saved.id;
      }else if(selected.ownerId){
        const owner={id:selected.ownerId};
        const inbox=readPersonalStorage(STORAGE.providerInbox,owner,[]);
        savePersonalStorage(STORAGE.providerInbox,owner,[booking,...inbox]);
        const providerNotices=readPersonalStorage(STORAGE.notifications,owner,[]);
        savePersonalStorage(STORAGE.notifications,owner,[{
          id:'notice-'+Date.now(),title:'Yangi band qilish so‘rovi',
          message:selected.name+' uchun yangi mijoz so‘rovi keldi.',
          createdAt:new Date().toISOString(),read:false
        },...providerNotices].slice(0,60));
      }
      setBookings(current=>[booking,...current]);
      setBookingOpen(false);
      addNotification('Band qilish so‘rovi yaratildi',selected.name+' uchun so‘rov '+(isSupabaseConfigured?'biznesga yuborildi.':'ushbu brauzerda saqlandi.'));
      setAppNotice(isSupabaseConfigured?'Band qilish so‘rovi biznesga yuborildi.':'Band qilish so‘rovi demo tarzda saqlandi; biznes kabinetining alohida buyurtma qutisida ko‘rinadi.');
    }catch(error){
      setBookingMessage('So‘rovni yuborib bo‘lmadi: '+error.message);
    }
  };

  const submitReview = async event => {
    event.preventDefault();
    if(!selected)return;
    if(!sessionUser){openAuth('register');setAppNotice('Baholash uchun BARAKA hisobiga kiring.');return;}
    if(isSupabaseConfigured&&selected.isDemo){setAppNotice('Demo e’lonlarga haqiqiy sharh qoldirib bo‘lmaydi. Tasdiqlangan biznes e’lonini tanlang.');return;}
    if(selected.ownerId&&selected.ownerId===sessionUser.id){setAppNotice('O‘z e’loningizni baholay olmaysiz.');return;}
    if(isSupabaseConfigured&&['service','wash'].includes(selected.category)&&!bookings.some(item=>String(item.listingId)===String(selected.id)&&item.status==='completed')){
      setAppNotice('Baholash uchun avval shu xizmatda buyurtmangiz bajarilgan bo‘lishi kerak.');return;
    }
    if(reviews.some(item=>String(item.listingId)===String(selected.id)&&item.customerId===sessionUser.id)){
      setAppNotice('Bu hisob bilan ushbu nuqtani avval baholagansiz.');return;
    }
    const form=new FormData(event.currentTarget);
    const message=sanitizeText(form.get('reviewMessage'),1000);
    const reviewValidation=validateReview(reviewRating,message);
    if(!reviewValidation.valid){setAppNotice(reviewValidation.message);return;}
    const review={
      id:'review-'+Date.now(),listingId:selected.id,listingName:selected.name,
      customerId:sessionUser.id,customerName:sessionUser.fullName,
      rating:reviewValidation.value.rating,message:reviewValidation.value.message,
      createdAt:new Date().toISOString(),status:'pending'
    };
    try{
      if(isSupabaseConfigured&&!selected.isDemo){
        const saved=await createReviewForListing({listing:selected,user:sessionUser,rating:reviewValidation.value.rating,message:reviewValidation.value.message});
        review.id=saved.id;
      }
      setReviews(current=>[review,...current]);
      setReviewMessage('');
      addNotification('Baholashingiz qabul qilindi','Fikr moderatsiya tekshiruvini kutmoqda.');
      setAppNotice('Fikringiz qabul qilindi. Ommaga chiqishidan oldin moderatsiya qilinadi.');
    }catch(error){
      setAppNotice('Baholashni saqlashda xato: '+error.message);
    }
  };

  const submitHelpRequest = async event => {
    event.preventDefault();
    if(!sessionUser){openAuth('register');setAppNotice('Yo‘l-yordam so‘rovi uchun BARAKA hisobiga kiring.');return;}
    const form=new FormData(event.currentTarget);
    const type=String(form.get('helpType')||'Evakuator');
    const phone=String(form.get('helpPhone')||sessionUser.phone||'').trim();
    const address=sanitizeText(form.get('helpAddress'),180);
    const note=sanitizeText(form.get('helpNote'),500);
    const validation=validateHelpRequest({type,phone,address,lat:helpLocation?.lat,lng:helpLocation?.lng,note});
    if(!validation.valid){setAppNotice(validation.message);return;}
    const request={
      id:'help-'+Date.now(),customerId:sessionUser.id,type:validation.value.type,
      phone:validation.value.phone,address:validation.value.address,note:validation.value.note,
      location:helpLocation,createdAt:new Date().toISOString(),status:'new'
    };
    try{
      if(isSupabaseConfigured){
        const saved=await createHelpRequestForUser({user:sessionUser,...validation.value,location:helpLocation});
        request.id=saved.id;
      }
      setHelpRequests(current=>[request,...current]);
      setHelpOpen(false);
      addNotification('Yo‘l-yordam so‘rovi qayd etildi',isSupabaseConfigured?'So‘rov serverga yuborildi.':'So‘rov shaxsiy demo profilingizda saqlandi.');
      setAppNotice(isSupabaseConfigured?'Yo‘l-yordam so‘rovi qabul qilindi. Moderator siz bilan bog‘lanadi.':'Yo‘l-yordam so‘rovi shaxsiy demo profilingizda saqlandi; dispetcherga yuborilmadi.');
    }catch(error){
      setAppNotice('Yo‘l-yordam so‘rovini yuborishda xato: '+error.message);
    }
  };

  const submitReport = async event => {
    event.preventDefault();
    if(!sessionUser){openAuth('register');setAppNotice('Shikoyat yuborish uchun BARAKA hisobiga kiring.');return;}
    const form=new FormData(event.currentTarget);
    const reason=String(form.get('reportReason')||'').trim();
    const note=sanitizeText(form.get('reportNote'),500);
    if(!selected)return;
    const validation=validateReport(reason,note);
    if(!validation.valid){setAppNotice(validation.message);return;}
    const report={
      id:'report-'+Date.now(),listingId:selected.id,listingName:selected.name,
      reporterId:sessionUser.id,reporter:sessionUser.fullName,
      reason:validation.value.reason,note:validation.value.note,
      createdAt:new Date().toISOString(),status:'new'
    };
    try{
      if(isSupabaseConfigured){
        const saved=await createReportForUser({user:sessionUser,listing:selected,reason:report.reason,note:report.note});
        report.id=saved.id;
      }
      setReports(current=>[report,...current]);
      setReportOpen(false);
      addNotification('Shikoyat qabul qilindi','Shikoyat moderatsiya ro‘yxatiga yuborildi.');
      setAppNotice(isSupabaseConfigured?'Shikoyat serverga yuborildi.':'Shikoyat shaxsiy demo profilingizda saqlandi.');
    }catch(error){
      setAppNotice('Shikoyatni yuborishda xato: '+error.message);
    }
  };

  const applyPromo = event => {
    event.preventDefault();
    const code=promoCode.trim().toUpperCase();
    const match=allPlaces.find(item=>item.promoCode&&item.promoCode.toUpperCase()===code);
    setPromoResult(match?'Kod topildi: '+match.name+' — '+(match.promotion||'Aksiya shartlarini biznes bilan aniqlashtiring.'):'Bu promo-kod topilmadi.');
  };
  const moderateListing = async (id,approved) => {
    try{
      if(isSupabaseConfigured){
        await updateListingModeration(id,approved);
        setAdminListings(current=>current.map(item=>String(item.id)===String(id)?{...item,reviewStatus:approved?'approved':'rejected',verified:approved}:item));
        const refreshed=await fetchPublicListings();
        setProviderListings(refreshed);
      }else{
        setProviderListings(current=>current.map(item=>String(item.id)===String(id)?{...item,reviewStatus:approved?'approved':'rejected',verified:approved}:item));
      }
      addNotification('Moderatsiya yangilandi',approved?'E’lon tasdiqlandi.':'E’lon rad etildi.');
    }catch(error){setAppNotice('Moderatsiya bajarilmadi: '+error.message);}
  };
  const moderateReview = async (id,approved) => {
    try{
      if(isSupabaseConfigured)await updateReviewModeration(id,approved);
      const status=approved?'approved':'rejected';
      setAdminReviews(current=>current.map(item=>item.id===id?{...item,status}:item));
      setReviews(current=>{
        const exists=current.some(item=>item.id===id);
        return exists?current.map(item=>item.id===id?{...item,status}:item):approved?[...current,{...adminReviews.find(item=>item.id===id),status}].filter(Boolean):current;
      });
    }catch(error){setAppNotice('Sharh moderatsiyasi bajarilmadi: '+error.message);}
  };
  const moderateBusiness = async (id,approved) => {
    try{
      if(isSupabaseConfigured){
        await updateBusinessModeration(id,approved);
        setAdminBusinesses(current=>current.map(item=>item.id===id?{...item,status:approved?'approved':'rejected'}:item));
        const refreshed=await fetchPublicListings();
        setProviderListings(refreshed);
      }else{
        setAdminBusinesses(current=>current.map(item=>item.id===id?{...item,status:approved?'approved':'rejected'}:item));
      }
      setAppNotice(approved?'Biznes tasdiqlandi. Uning tasdiqlangan e’lonlari katalogda ko‘rinadi.':'Biznes arizasi rad etildi.');
    }catch(error){setAppNotice('Biznes holatini o‘zgartirishda xato: '+error.message);}
  };
  const updateBookingStatus = async (id,status) => {
    const allowedTransitions={
      new:['confirmed','cancelled'],
      confirmed:['completed','cancelled'],
      completed:[],
      cancelled:[]
    };
    const booking=sessionUser?.role==='provider'
      ? providerInbox.find(item=>String(item.id)===String(id))
      : bookings.find(item=>String(item.id)===String(id));
    if(!booking){setAppNotice('Buyurtma topilmadi.');return;}
    if(sessionUser?.role==='provider'&&!allowedTransitions[booking.status]?.includes(status)){
      setAppNotice('Buyurtma holatini bu tartibda o‘zgartirib bo‘lmaydi.');
      return;
    }
    if(sessionUser?.role!=='provider'&&(status!=='cancelled'||!['new','confirmed'].includes(booking.status))){
      setAppNotice('Mijoz faqat yangi yoki tasdiqlangan buyurtmani bekor qilishi mumkin.');
      return;
    }
    try{
      if(isSupabaseConfigured)await updateSupabaseBookingStatus(id,status);
      if(sessionUser?.role==='provider'){
        setProviderInbox(current=>current.map(item=>String(item.id)===String(id)?{...item,status}:item));
        if(!isSupabaseConfigured&&booking?.customerId){
          const customer={id:booking.customerId};
          const customerBookings=readPersonalStorage(STORAGE.bookings,customer,[]);
          savePersonalStorage(STORAGE.bookings,customer,customerBookings.map(item=>String(item.id)===String(id)?{...item,status}:item));
          const statusText={new:'Yangi',confirmed:'Tasdiqlandi',completed:'Bajarildi',cancelled:'Bekor qilindi'}[status];
          const notification={id:'notice-'+Date.now(),title:'Buyurtma holati yangilandi',message:(booking.listingName||'BARAKA xizmati')+': '+statusText,createdAt:new Date().toISOString(),read:false};
          const customerNotifications=readPersonalStorage(STORAGE.notifications,customer,[]);
          savePersonalStorage(STORAGE.notifications,customer,[notification,...customerNotifications].slice(0,60));
        }
      }else{
        if(status!=='cancelled'){setAppNotice('Mijoz faqat buyurtmani bekor qilishi mumkin.');return;}
        setBookings(current=>current.map(item=>String(item.id)===String(id)?{...item,status}:item));
        if(!isSupabaseConfigured&&booking?.providerId){
          const provider={id:booking.providerId};
          const providerBookings=readPersonalStorage(STORAGE.providerInbox,provider,[]);
          savePersonalStorage(STORAGE.providerInbox,provider,providerBookings.map(item=>String(item.id)===String(id)?{...item,status}:item));
          const providerNotifications=readPersonalStorage(STORAGE.notifications,provider,[]);
          savePersonalStorage(STORAGE.notifications,provider,[{
            id:'notice-'+Date.now(),title:'Mijoz buyurtmani bekor qildi',
            message:(booking.listingName||'BARAKA xizmati')+' bo‘yicha so‘rov bekor qilindi.',
            createdAt:new Date().toISOString(),read:false
          },...providerNotifications].slice(0,60));
        }
      }
      setAppNotice('Buyurtma holati yangilandi.');
    }catch(error){setAppNotice('Buyurtma holatini yangilashda xato: '+error.message);}
  };

  useEffect(()=>{
    if(!isSupabaseConfigured||!adminOpen||sessionUser?.role!=='admin')return;
    let cancelled=false;
    const loadModerationQueue=async()=>{
      try{
        const [listingRows,reviewRows,reportRows,businessRows,helpRows]=await Promise.all([fetchAdminListings(),fetchAdminReviews(),fetchAdminReports(),fetchAdminBusinesses(),fetchAdminHelpRequests()]);
        if(cancelled)return;
        setAdminListings((listingRows||[]).map(row=>({
          id:row.id,name:row.name,type:row.type,category:row.category,address:row.address,
          phone:row.phone,hours:row.hours,price:row.price,priceUnit:row.price_unit,
          lat:row.lat,lng:row.lng,detail:row.details,ownerId:row.businesses?.owner_id,
          providerName:row.businesses?.name,reviewStatus:row.review_status,verified:row.verified,isProviderAdded:true
        })));
        setAdminReviews((reviewRows||[]).map(row=>({id:row.id,listingId:row.listing_id,listingName:row.listings?.name||'BARAKA e’loni',customerId:row.customer_id,customerName:'BARAKA foydalanuvchisi',rating:row.rating,message:row.message,status:row.moderation_status,createdAt:row.created_at})));
        setAdminReports((reportRows||[]).map(row=>({id:row.id,listingId:row.listing_id,listingName:row.listings?.name||'E’lon',reason:row.reason,note:row.details,reporter:'Foydalanuvchi',status:row.status,createdAt:row.created_at})));
        setAdminBusinesses(businessRows||[]);
        setAdminHelpRequests((helpRows||[]).map(row=>({id:row.id,customerId:row.customer_id,phone:row.phone,type:row.help_type,address:row.address,note:row.note,location:row.lat!=null&&row.lng!=null?{lat:row.lat,lng:row.lng}:null,status:row.status,createdAt:row.created_at})));
      }catch(error){if(!cancelled)setAppNotice('Moderator navbatini yuklashda xato: '+error.message);}
    };
    loadModerationQueue();
    return()=>{cancelled=true;};
  },[adminOpen,sessionUser?.id,sessionUser?.role]);

  const mapCenterPoint=selected&&isValidCoordinate(selected.lat,selected.lng)?selected:userLocation;
  const moderationListings=isSupabaseConfigured?adminListings:providerListings;
  const moderationReviews=isSupabaseConfigured?adminReviews:reviews;
  const moderationReports=isSupabaseConfigured?adminReports:reports;
  const moderationHelpRequests=isSupabaseConfigured?adminHelpRequests:helpRequests;
  const unreadCount=notifications.filter(item=>!item.read).length;
  const pendingListings=moderationListings.filter(item=>item.reviewStatus==='pending'||item.reviewStatus==='unverified');
  const pendingBusinesses=adminBusinesses.filter(item=>item.status==='pending');
  const pendingReviews=moderationReviews.filter(item=>item.status==='pending');
  const renderCategoryIcon = item => item.category==='fuel'?<Fuel/>:item.category==='wash'?<Droplets/>:item.category==='parts'?<ShoppingBag/>:<Wrench/>;
  const statusLabel = value => STATUS_LABELS[value]||'Tekshiruvda';
  const goToCatalog = (nextCategory,nextSort) => {
    setCategory(nextCategory);
    if(nextSort)setSort(nextSort);
    document.getElementById('services')?.scrollIntoView({behavior:'smooth'});
  };

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" aria-label="BARAKA bosh sahifa"><span className="brand-mark">B</span><span>BARAKA<small>TERMIZ AVTO XIZMATLARI</small></span></a>
      <nav aria-label="Asosiy navigatsiya"><a href="#services">Katalog</a><a href="#map">Xarita</a><a href="#offers">Aksiyalar</a><a href="#about">Loyiha haqida</a></nav>
      <label className="language-picker" title="Tilni tanlang"><Languages size={16}/><select aria-label="Tilni tanlang" value={language} onChange={event=>setLanguage(event.target.value)}>{LANGUAGES.map(item=><option key={item.code} value={item.code}>{item.label}</option>)}</select></label>
      <div className="header-actions">
        <button className="icon-action" type="button" onClick={()=>setNotificationOpen(true)} aria-label="Bildirishnomalar"><Bell size={17}/>{unreadCount>0&&<i>{unreadCount}</i>}</button>
        {sessionUser?<>
          {sessionUser.role==='provider'&&<button className="login-btn" type="button" onClick={openProviderPanel}><LayoutDashboard size={16}/> Kabinet</button>}
          {sessionUser.role==='consumer'&&<button className="login-btn" type="button" onClick={()=>setCustomerPanelOpen(true)}><ClipboardList size={16}/> Buyurtmalarim ({bookings.length})</button>}
          <span className="user-chip"><span className="user-dot"/>{sessionUser.fullName}</span>
          <button className="login-btn signout-btn" type="button" onClick={signOut}><LogOut size={15}/> Chiqish</button>
        </>:<>
          <button className="login-btn" type="button" onClick={()=>openAuth('login')}><LogIn size={16}/> Kirish</button>
          <button className="header-cta" type="button" onClick={()=>openAuth('register')}><UserPlus size={16}/> Ro‘yxatdan o‘tish</button>
        </>}
      </div>
      <button className="mobile-menu" type="button" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menyuni ochish">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    {menuOpen&&<div className="mobile-nav">
      <button type="button" onClick={()=>{setNotificationOpen(true);setMenuOpen(false);}}><Bell size={16}/> <span>Bildirishnomalar</span>{unreadCount>0?' ('+unreadCount+')':''}</button>
      <a href="#services" onClick={()=>setMenuOpen(false)}>Katalog</a><a href="#map" onClick={()=>setMenuOpen(false)}>Xarita</a><a href="#offers" onClick={()=>setMenuOpen(false)}>Aksiyalar</a><a href="#about" onClick={()=>setMenuOpen(false)}>Loyiha haqida</a>
      {sessionUser?.role==='provider'&&<button type="button" onClick={openProviderPanel}><LayoutDashboard size={16}/> Biznes kabineti</button>}
      {sessionUser?.role==='consumer'&&<button type="button" onClick={()=>{setCustomerPanelOpen(true);setMenuOpen(false);}}><ClipboardList size={16}/> Buyurtmalarim ({bookings.length})</button>}
      {sessionUser?<button type="button" onClick={signOut}><LogOut size={16}/> Chiqish</button>:<><button type="button" onClick={()=>openAuth('login')}><LogIn size={16}/> Kirish</button><button className="mobile-register" type="button" onClick={()=>openAuth('register')}><UserPlus size={16}/> Ro‘yxatdan o‘tish</button></>}
    </div>}

    <main>
      <section className="hero hero-3d">
        <div className="hero-copy">
          <div className="eyebrow"><span/> TERMIZ AVTO XIZMATLARI</div>
          <h1>Yoqilg‘i bormi?<br/><em>Narxi qancha?</em></h1>
          <p>Termizdagi AYOQSH narxlari va yoqilg‘i mavjudligini bir joyda solishtiring. Servis, avtoyuvish va ehtiyot qismlar ham shu yerda.</p>
          <div className="hero-buttons"><button className="primary-btn" type="button" onClick={()=>goToCatalog('fuel','price')}><Fuel size={17}/> Yoqilg‘i narxlari</button><button className="secondary-btn" type="button" onClick={()=>{setHelpLocation(null);setHelpOpen(true);}}><LifeBuoy size={16}/> Yo‘lda yordam kerakmi?</button></div>
        </div>
        <div className="hero-art hero-3d-art" aria-hidden="true">
          <div className="hero-scene-grid"/>
          <div className="hero-scene-glow"/>
          <div className="hero-scene-kicker"><span className="scene-live-dot"/> BARAKA / DIGITAL GARAGE <small>3D EXPERIENCE</small></div>
          <div className="hero-orbit hero-orbit-one"/>
          <div className="hero-orbit hero-orbit-two"/>
          <div className="vehicle-stage">
            <div className="vehicle-floor"/>
            <div className="vehicle-platform"/>
            <svg className="baraka-car" viewBox="0 0 620 300" role="img" aria-label="Ko‘k metallik futuristik avtomobil">
              <defs>
                <linearGradient id="barakaCarPaint" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8f7ff"/><stop offset=".18" stopColor="#4db6ff"/><stop offset=".46" stopColor="#1554c7"/><stop offset=".72" stopColor="#0b1f58"/><stop offset="1" stopColor="#75dcff"/></linearGradient>
                <linearGradient id="barakaGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8eaff" stopOpacity=".9"/><stop offset=".48" stopColor="#142e66" stopOpacity=".94"/><stop offset="1" stopColor="#07142e"/></linearGradient>
                <linearGradient id="barakaChrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0fdff"/><stop offset=".38" stopColor="#7b9eb8"/><stop offset=".7" stopColor="#1e426d"/><stop offset="1" stopColor="#c1f3ff"/></linearGradient>
                <linearGradient id="barakaLight" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6eeaff"/><stop offset=".5" stopColor="#ffffff"/><stop offset="1" stopColor="#4ea6ff"/></linearGradient>
                <filter id="barakaCarGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              </defs>
              <ellipse cx="310" cy="245" rx="224" ry="25" fill="#07152e" opacity=".8"/>
              <path d="M87 191 C117 169 163 157 211 151 L260 104 C280 83 310 73 348 75 L430 83 C454 86 473 100 488 117 L526 157 C551 165 570 179 574 198 L559 218 L72 218 L67 204 Z" fill="url(#barakaCarPaint)" stroke="#9deaff" strokeWidth="2.4"/>
              <path d="M226 148 L275 105 C290 91 314 86 346 88 L419 95 C437 97 452 110 466 127 L483 151 Z" fill="url(#barakaGlass)" stroke="#8cdcff" strokeWidth="2"/>
              <path d="M355 91 L356 148 L483 151 L466 127 C452 110 437 97 419 95 Z" fill="#07162e" opacity=".45"/>
              <path d="M260 105 L235 148 L348 148 L348 88 C310 86 280 90 260 105Z" fill="#071a36" opacity=".72"/>
              <path d="M70 203 L102 192 L142 197 L154 211 L91 215Z" fill="#06152d"/>
              <path d="M521 166 L558 178 Q570 186 570 198 L550 201 L523 190Z" fill="#06142e"/>
              <path d="M76 192 L115 181 L142 185" fill="none" stroke="url(#barakaLight)" strokeWidth="5" strokeLinecap="round" filter="url(#barakaCarGlow)"/>
              <path d="M514 170 L548 182" fill="none" stroke="#8deaff" strokeWidth="5" strokeLinecap="round" filter="url(#barakaCarGlow)"/>
              <path d="M108 217 L541 217" stroke="url(#barakaChrome)" strokeWidth="4" strokeLinecap="round"/>
              <path d="M173 166 L205 166 M378 166 L468 166" stroke="#b9edff" strokeOpacity=".72" strokeWidth="2"/>
              <path d="M246 152 L227 190 M356 151 L356 195" stroke="#7cdcff" strokeOpacity=".35" strokeWidth="2"/>
              <path d="M100 188 L75 198 L81 205 L112 205Z" fill="#e6fbff" filter="url(#barakaCarGlow)"/>
              <path d="M531 178 L560 189 L556 198 L529 194Z" fill="#ff587c" filter="url(#barakaCarGlow)"/>
              <g><circle cx="185" cy="213" r="43" fill="#050a14" stroke="#536f91" strokeWidth="5"/><circle cx="185" cy="213" r="28" fill="url(#barakaChrome)" stroke="#a4e9ff" strokeWidth="2"/><circle cx="185" cy="213" r="11" fill="#091a35"/><path d="M185 187 L185 239 M159 213 L211 213 M167 195 L203 231 M203 195 L167 231" stroke="#c9f6ff" strokeWidth="4" strokeLinecap="round"/><circle cx="465" cy="213" r="43" fill="#050a14" stroke="#536f91" strokeWidth="5"/><circle cx="465" cy="213" r="28" fill="url(#barakaChrome)" stroke="#a4e9ff" strokeWidth="2"/><circle cx="465" cy="213" r="11" fill="#091a35"/><path d="M465 187 L465 239 M439 213 L491 213 M447 195 L483 231 M483 195 L447 231" stroke="#c9f6ff" strokeWidth="4" strokeLinecap="round"/></g>
              <path d="M108 224 Q305 252 542 224" fill="none" stroke="#28a8ff" strokeWidth="3" opacity=".7" filter="url(#barakaCarGlow)"/>
              <path d="M155 139 Q305 48 467 120" fill="none" stroke="#c8f7ff" strokeWidth="2" opacity=".48"/>
            </svg>
            <div className="car-floor-light"/>
          </div>
          <div className="scene-card scene-card-fuel"><span className="scene-card-icon"><Fuel size={19}/></span><div><small>YOQILG‘I</small><b>AI-92 / AI-95</b><em>Qulay qidiruv</em></div><i/></div>
          <div className="scene-card scene-card-service"><span className="scene-card-icon"><Wrench size={19}/></span><div><small>XIZMATLAR</small><b>Avtoservis</b><em>Yaqin nuqtalar</em></div><i/></div>
          <div className="scene-card scene-card-map"><span className="scene-card-icon"><MapPin size={18}/></span><div><small>MANZIL</small><b>Termiz</b></div></div>
          <div className="scene-bottom-label"><span/> DIGITAL ROAD NETWORK <b>01 — 05</b></div>
        </div>
      </section>

      <section className="quick-services">
        <button type="button" onClick={()=>goToCatalog('fuel','price')}><Fuel/><span>Yoqilg‘i</span></button>
        <button onClick={()=>{setCategory('service');document.getElementById('services')?.scrollIntoView({behavior:'smooth'});}}><Wrench/><span>Servis</span></button>
        <button onClick={()=>{setCategory('wash');document.getElementById('services')?.scrollIntoView({behavior:'smooth'});}}><Droplets/><span>Avtoyuvish</span></button>
        <button onClick={()=>{setCategory('parts');document.getElementById('services')?.scrollIntoView({behavior:'smooth'});}}><ShoppingBag/><span>Ehtiyot qismlar</span></button>
        <button onClick={()=>{setHelpLocation(null);setHelpOpen(true);}}><LifeBuoy/><span>Yo‘l yordami</span></button>
      </section>

      <section id="services" className="services-section">
        <div className="section-heading"><div><div className="eyebrow">BARAKA KATALOGI</div><h2>Kerakli joy yoki mahsulotni toping</h2></div>
          <div className="section-actions"><span className="result-count">{filtered.length} ta natija</span>
            {sessionUser?.role==='provider'?<button className="add-place-btn" type="button" onClick={()=>startAddService()}><Plus size={17}/> Xizmat / mahsulot qo‘shish</button>:<button className="add-place-btn" type="button" onClick={()=>openAuth('register','provider')}><Store size={16}/> Biznesingizni qo‘shing</button>}
          </div>
        </div>
        {!isSupabaseConfigured&&<div className="demo-banner" role="note"><AlertTriangle size={16}/><span>Demo rejim: joylar, narxlar va telefon raqamlari namunaviy, haqiqiy emas.</span></div>}
        <div className="search-row"><div className="search-box"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Xizmat, mahsulot, do‘kon yoki manzil..." maxLength={100} aria-label="Xizmat, mahsulot yoki manzil qidiring"/></div>
          <label className="sort-box"><SlidersHorizontal size={17}/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Saralash"><option value="name">Nomi bo‘yicha</option><option value="price">Narxi: arzondan</option><option value="rating">Reyting bo‘yicha</option><option value="nearest" disabled={!userLocation}>Eng yaqini</option></select></label>
        </div>
        <div className="catalog-toolbar"><div className="category-tabs">{categories.map(c=><button key={c.id} type="button" aria-pressed={category===c.id} className={category===c.id?'active':''} onClick={()=>setCategory(c.id)}><c.icon size={16}/>{c.label}</button>)}</div>
          <button className={'favorites-filter '+(favoritesOnly?'active':'')} onClick={()=>setFavoritesOnly(!favoritesOnly)}><Heart size={15} fill={favoritesOnly?'currentColor':'none'}/> Sevimlilar</button>
          <button className="nearby-btn" type="button" onClick={()=>requestLocation('user')}><LocateFixed size={15}/> Yaqinimdagilar</button>
        </div>
        {category==='fuel'&&<div className="fuel-filters" role="group" aria-label="Yoqilg‘i turi">
          {['all',...fuelTypes].map(type=><button key={type} type="button" aria-pressed={fuelFilter===type} className={fuelFilter===type?'active':''} onClick={()=>setFuelFilter(type)}>{type==='all'?'Barcha turlar':type}</button>)}
        </div>}
        {['fuel','parts'].includes(category)&&<label className="check-filter"><input type="checkbox" checked={onlyAvailable} onChange={event=>setOnlyAvailable(event.target.checked)}/><span>Faqat mavjudlarini ko‘rsatish</span></label>}
        <div className="content-grid">
          <div className="place-list">
            {filtered.map((p,index)=>{
              const rating=averageRating(reviews,p.id);
              const reviewCount=reviews.filter(item=>String(item.listingId)===String(p.id)&&item.status==='approved'&&Number.isFinite(Number(item.rating))&&Number(item.rating)>=1&&Number(item.rating)<=5).length;
              return <article style={{'--item-index':index}} className={'place-card '+(selected?.id===p.id?'chosen':'')} key={p.id} onClick={()=>setSelected(p)}>
                <div className={'place-icon '+p.category}>{p.imageUrl?<img className="listing-photo" src={p.imageUrl} alt={p.name}/>:renderCategoryIcon(p)}</div>
                <div className="place-info">
                  <div className="place-title"><h3>{p.name}</h3><span>{p.type}</span>{p.verified&&<span className="verified-badge"><BadgeCheck size={12}/> Tasdiqlangan</span>}{p.isProviderAdded&&!p.verified&&<span className="submitted-badge">Tekshiruvda</span>}</div>
                  {p.providerName&&<p className="provider-label"><Store size={13}/>{p.providerName}{p.branchName?' · '+p.branchName:''}</p>}
                  <p><MapPin size={14}/>{p.address}</p>
                  <div className="place-meta"><span><Clock3 size={13}/>{p.hours}</span>{p.price!=null&&<b>{formatPrice(p.price,localeTag)} {p.priceUnit||'so‘m'}</b>}</div>
                  <div className="card-extra"><Stars value={rating} count={reviewCount}/>{p.category==='fuel'&&<span className={'availability '+(p.availability||'unknown')}>{statusLabel(p.availability||'unknown')}</span>}{p.category==='parts'&&<span className={'availability '+(p.stockStatus||'unknown')}>{statusLabel(p.stockStatus||'unknown')}</span>}{p.category==='fuel'&&p.fuel&&<span className="fuel-type">{p.fuel}</span>}{userLocation&&isValidCoordinate(p.lat,p.lng)&&<span className="distance"><MapPin size={12}/>{formatDistance(haversine(userLocation,p))}</span>}{['fuel','parts'].includes(p.category)&&<PriceAge value={p.priceUpdatedAt||p.updatedAt} localeTag={localeTag}/>}{p.promotion&&<span className="promo-mini"><Percent size={12}/>{p.promotion}</span>}</div>
                </div>
                <button className={'favorite-btn '+(favorites.includes(String(p.id))?'active':'')} aria-label="Sevimlilarga qo‘shish" onClick={e=>{e.stopPropagation();toggleFavorite(p);}}><Heart size={17} fill={favorites.includes(String(p.id))?'currentColor':'none'}/></button>
                <button className="arrow-btn" aria-label={translateText('Tafsilotlar',language)+': '+p.name} onClick={e=>{e.stopPropagation();setSelected(p);}}><ArrowUpRight size={17}/></button>
              </article>;
            })}
            {filtered.length===0&&<div className="empty-state">Mos natija topilmadi. Filtrni o‘zgartiring yoki boshqa so‘z bilan qidiring.</div>}
          </div>
          <div id="map" className="map-panel">
            <div className="map-heading"><div><b>Termiz xaritasi</b><span>Nuqtani bosib, tafsilotlarini ko‘ring</span></div><Navigation size={18}/></div>
            <LazyMap places={filtered} center={mapCenterPoint} userLocation={userLocation} onSelect={setSelected}/>
            {selected&&<div className="map-selection"><b>{selected.name}</b><span>{selected.address}</span><button onClick={()=>setSelected(null)}>Yopish</button></div>}
          </div>
        </div>
      </section>

      <section className="feature-strip">
        <div><Gauge/><b>Narxlarni solishtirish</b><span>Yoqilg‘i va mahsulot narxlarini taqqoslang.</span></div>
        <div><CalendarClock/><b>Oldindan band qilish</b><span>Servisga tashrif bo‘yicha so‘rov yuboring.</span></div>
        <div><BadgeCheck/><b>Tekshiruv tizimi</b><span>Biznes va mijoz fikrlarini moderatsiya qilish.</span></div>
        <div><Activity/><b>Jonli holat</b><span>Yoqilg‘i va mahsulot mavjudligini yangilash.</span></div>
      </section>

      <section id="offers" className="offers-section">
        <div className="offers-copy"><div className="eyebrow">BARAKA BONUS</div><h2>Aksiyalar va sodiqlik imkoniyatlari</h2><p>Bizneslar promo-kod va chegirmalarni joylaydi. Xaridorlar band qilish so‘rovlari orqali demo bonus ballar to‘playdi.</p>
          <div className="loyalty-points"><Wallet size={19}/><div><b>{loyaltyPoints} ball</b><span>Demo hisobingizdagi bonuslar</span></div></div>
        </div>
        <form className="promo-check-form" onSubmit={applyPromo}><label>Promo-kodni tekshiring</label><div><input value={promoCode} onChange={e=>setPromoCode(e.target.value)} placeholder="Masalan, BARAKA10"/><button type="submit"><Tags size={16}/> Tekshirish</button></div>{promoResult&&<p>{promoResult}</p>}<small>Promo-kodlar bizneslar tomonidan kiritiladi. Chegirma shartini do‘kon bilan tasdiqlang.</small></form>
      </section>

      <section className="road-help-section">
        <div className="road-help-icon"><LifeBuoy size={28}/></div><div><div className="eyebrow">YO‘LDA QOLIB KETDINGIZMI?</div><h2>Yo‘l-transport yordamini toping</h2><p>Evakuator, shina ta’miri, akkumulyator va mobil usta xizmatlariga so‘rov tayyorlash.</p></div><button className="primary-btn" onClick={()=>{setHelpLocation(null);setHelpOpen(true);}}>Yordam so‘rash <ArrowUpRight size={16}/></button>
      </section>

      <section className="role-explainer">
        <div className="role-card"><Users size={22}/><div><b>Xizmat iste’molchisi</b><p>Qidiradi, narxlarni solishtiradi, sevimlilarga qo‘shadi, band qiladi va baholaydi.</p></div></div>
        <div className="role-card"><Store size={22}/><div><b>Xizmat taqdim etuvchi</b><p>Filiallar, ish vaqti, narx, mavjudlik va xizmatlarini biznes kabinetidan boshqaradi.</p></div></div>
        <div className="role-card"><ShoppingBag size={22}/><div><b>Avto ehtiyot qismlar do‘koni</b><p>Mahsulot, brend, mos avtomobil, zaxira va narxlarni katalogga joylaydi.</p></div></div>
      </section>

      <section id="about" className="about-strip"><div><div className="eyebrow">BARAKA HAQIDA</div><h2>Haydovchi va avtomobil biznesi<br/>uchun bitta platforma.</h2></div><p>BARAKA — Termiz haydovchilariga yoqilg‘i, servis, yuvish, ehtiyot qismlar va favqulodda yo‘l yordamini topish, bizneslarga esa o‘z xizmatlari va mahsulotlarini namoyish etish imkonini beruvchi raqamli platforma.</p></section>
    </main>

    <footer><a className="brand" href="#"><span className="brand-mark">B</span><span>BARAKA<small>TERMIZ AVTO XIZMATLARI</small></span></a><span>© 2026 BARAKA</span>{sessionUser?.role==='admin'&&<button className="footer-auth" type="button" onClick={()=>setAdminOpen(true)}>Moderator paneli <ShieldCheck size={14}/></button>}{!isSupabaseConfigured&&<span className="footer-note">Demo yozuvlar real narx yoki tasdiqlangan biznes deb qabul qilinmasin.</span>}</footer>

    {appNotice&&<div className="app-notice" role="status"><ShieldCheck size={16}/><span>{appNotice}</span><button type="button" onClick={()=>setAppNotice('')} aria-label="Xabarni yopish"><X size={16}/></button></div>}

    {selected&&<Dialog className="detail-drawer" label={selected.name} modal={false} onClose={()=>{setSelected(null);setReviewMessage('');}}>
      <button className="drawer-close" onClick={()=>{setSelected(null);setReviewMessage('');}} aria-label="Yopish"><X/></button>
      <div className="eyebrow">{selected.category==='parts'?'MAHSULOT / DO‘KON MA’LUMOTI':'XIZMAT MA’LUMOTI'}</div>
      <h2>{selected.name}</h2>
      {selected.imageUrl&&<img className="detail-image" src={selected.imageUrl} alt={selected.name}/>}
      {selected.providerName&&<p><Store size={15}/>{selected.providerName}{selected.branchName?' · '+selected.branchName:''}</p>}
      <p><MapPin size={15}/>{selected.address}</p><p><Clock3 size={15}/>{selected.hours}</p>
      {selected.price!=null&&<p><CircleDollarSign size={15}/>{formatPrice(selected.price,localeTag)} <span>{selected.priceUnit||'so‘m'}</span></p>}
      {['fuel','parts'].includes(selected.category)&&<PriceAge value={selected.priceUpdatedAt||selected.updatedAt} localeTag={localeTag}/>}
      {selected.category==='fuel'&&<p><Fuel size={15}/>{selected.fuel||'Yoqilg‘i turi ko‘rsatilmagan'} · <b>{statusLabel(selected.availability||'unknown')}</b></p>}
      {selected.category==='parts'&&<><p><Package size={15}/>{selected.productGroup||'Ehtiyot qism'} · {selected.productBrand||'Brend ko‘rsatilmagan'}</p><p><Check size={15}/>Mosligi: {selected.productCompatibility||'Aniqlashtiriladi'} · {statusLabel(selected.stockStatus||'unknown')}</p></>}
      {selected.queueMinutes>0&&<p><Clock3 size={15}/>Taxminiy navbat: {selected.queueMinutes} daqiqa</p>}
      <Stars value={averageRating(reviews,selected.id)} count={reviews.filter(item=>String(item.listingId)===String(selected.id)&&item.status==='approved'&&Number.isFinite(Number(item.rating))&&Number(item.rating)>=1&&Number(item.rating)<=5).length}/>
      {selected.promotion&&<div className="drawer-promo"><Percent size={15}/><b>{selected.promotion}</b>{selected.promoCode&&<span>Promo-kod: {selected.promoCode}</span>}</div>}
      <p>{selected.detail}</p>
      {(selected.isProviderAdded||selected.isDemo||selected.isUserAdded)&&<p className="pending-note">{selected.isDemo?'Demo ma’lumot: narx, telefon, mavjudlik va joylashuv tasdiqlanmagan.':selected.verified?'Ma’lumot moderator tomonidan tasdiqlangan.':'Biznes kiritgan ma’lumot, hali tasdiqlanmagan.'}</p>}
      <div className="drawer-actions"><button className="secondary-btn" onClick={()=>toggleFavorite(selected)}><Heart size={15} fill={favorites.includes(String(selected.id))?'currentColor':'none'}/>{favorites.includes(String(selected.id))?'Sevimlidan olish':'Sevimliga saqlash'}</button>{['service','wash'].includes(selected.category)&&<button className="primary-btn" type="button" onClick={()=>{setBookingMessage('');setBookingOpen(true);}}><CalendarClock size={15}/> Band qilish</button>}</div>
      <button className="report-inline" onClick={()=>setReportOpen(true)}><AlertTriangle size={14}/> Noto‘g‘ri ma’lumot haqida shikoyat</button>
      {!selected.isDemo&&isValidCoordinate(selected.lat,selected.lng)&&<a className="secondary-btn call-btn" href={'https://www.google.com/maps/dir/?api=1&destination='+selected.lat+','+selected.lng} target="_blank" rel="noreferrer"><Navigation size={16}/> Yo‘l ko‘rsatish</a>}
      {selected.phone&&!selected.isDemo&&<a href={'tel:'+selected.phone} className="primary-btn call-btn"><Phone size={16}/> {selected.phone}</a>}
      <form className="review-form" onSubmit={submitReview}><b>Fikr va baho qoldiring</b><label>Reyting<select value={reviewRating} onChange={e=>setReviewRating(e.target.value)}><option value="5">5 — A’lo</option><option value="4">4 — Yaxshi</option><option value="3">3 — O‘rtacha</option><option value="2">2 — Yomon</option><option value="1">1 — Juda yomon</option></select></label><textarea name="reviewMessage" rows="2" value={reviewMessage} onChange={e=>setReviewMessage(e.target.value)} maxLength={1000} placeholder="Tajriba va fikringiz..."/><button type="submit" className="auth-submit"><Star size={15}/> Baholashni yuborish</button></form>
      <div className="recent-reviews"><b>So‘nggi fikrlar</b>{reviews.filter(item=>String(item.listingId)===String(selected.id)&&item.status==='approved').slice(0,3).map(item=><div key={item.id}><Stars value={item.rating}/><span>{item.message||'Izoh qoldirilmagan'}</span><small>{item.customerName}</small></div>)}{!reviews.some(item=>String(item.listingId)===String(selected.id)&&item.status==='approved')&&<small>Hozircha tasdiqlangan fikr yo‘q.</small>}</div>
    </Dialog>}

    {authOpen&&<Dialog overlay="auth-overlay" className="auth-modal" label="Kirish yoki ro‘yxatdan o‘tish" onClose={()=>setAuthOpen(false)}>
      <button className="auth-close" type="button" onClick={()=>setAuthOpen(false)} aria-label="Oynani yopish"><X size={19}/></button><div className="auth-brand"><span className="brand-mark">B</span><span>BARAKA<small>FOYDALANUVCHI KABINETI</small></span></div>
      {authMode!=='verify'&&<div className="auth-tabs"><button type="button" className={authMode==='register'?'active':''} onClick={()=>{setAuthMode('register');setAuthMessage('');setCaptchaToken('');setCaptchaResetKey(current=>current+1);}}><UserPlus size={15}/> Ro‘yxatdan o‘tish</button><button type="button" className={authMode==='login'?'active':''} onClick={()=>{setAuthMode('login');setAuthMessage('');setCaptchaToken('');setCaptchaResetKey(current=>current+1);}}><LogIn size={15}/> Kirish</button></div>}
      <div className="auth-heading"><div className="eyebrow">{authMode==='verify'?'SMS TASDIQLASH':authMode==='register'?'FOYDALANUVCHI TURINI TANLANG':'XUSH KELIBSIZ'}</div><h2 id="auth-title">{authMode==='verify'?'Telefon raqamini tasdiqlang':authMode==='register'?'BARAKA’ga qo‘shiling':isSupabaseConfigured?'BARAKA hisobingizga kiring':'Demo profilingizga kiring'}</h2><p>{authMode==='verify'?pendingOtpPhone+' raqamiga yuborilgan SMS kodini kiriting.':authMode==='register'?'Iste’molchi yoki biznes sifatida ro‘yxatdan o‘ting.':isSupabaseConfigured?'Telefon raqamingiz va parolingiz bilan kiring.':'Ushbu brauzerda oldin yaratilgan demo profilingizni tanlang.'}</p></div>
      <form className="auth-form" onSubmit={handleAuthSubmit}>
        {authMode==='verify'?<>
          <label>SMS tasdiqlash kodi<input name="otp" type="text" inputMode="numeric" pattern="[0-9]{6,8}" minLength={6} maxLength={8} placeholder="123456" autoComplete="one-time-code" required/></label>
          <button className="auth-submit" type="submit" disabled={authBusy}>{authBusy?'Tekshirilmoqda...':'Telefonni tasdiqlash'} <ArrowUpRight size={17}/></button>
          <button className="cancel-add-btn" type="button" onClick={()=>{setAuthMode('register');setAuthMessage('');setPendingOtpPhone('');setCaptchaToken('');setCaptchaResetKey(current=>current+1);}}>Ro‘yxatdan o‘tishga qaytish</button>
        </>:<>
          {authMode==='register'&&<><label>Foydalanuvchi turi<select name="role" className="role-select" value={registrationRole} onChange={event=>setRegistrationRole(event.target.value)}><option value="consumer">Xizmat iste’molchisi</option><option value="provider">Biznes / xizmat taqdim etuvchi</option></select></label><label>Ism va familiya<input name="fullName" type="text" placeholder="Masalan, Ali Valiyev" autoComplete="name" minLength={3} maxLength={80} required/></label>
            {registrationRole==='provider'&&<><label>Biznes yoki do‘kon nomi<input name="businessName" type="text" placeholder="Masalan, Termiz Avto Ehtiyot Qismlari" minLength={2} maxLength={100} required/></label><label>Asosiy manzil<input name="businessAddress" type="text" placeholder="Termiz shahri, ko‘cha, mo‘ljal" minLength={5} maxLength={150} required/></label><label>Biznes yo‘nalishi<select name="businessKind"><option value="service">Avtoservis</option><option value="wash">Avtoyuvish</option><option value="fuel">AYOQSH</option><option value="parts">Ehtiyot qismlar / aksessuarlar do‘koni</option></select></label></>}
          </>}
          <label>Telefon raqami<input name="phone" type="tel" placeholder="+998 90 123 45 67" autoComplete="tel" pattern="[\+0-9 \(\)\-]{9,20}" required/></label>{isSupabaseConfigured&&<label>Parol<input name="password" type="password" placeholder="Kamida 8 ta belgi" autoComplete={authMode==='register'?'new-password':'current-password'} minLength={8} maxLength={72} required/></label>}
          {isSupabaseConfigured&&authMode==='register'&&<label>Parolni takrorlang<input name="passwordConfirm" type="password" placeholder="Parolni qayta kiriting" autoComplete="new-password" minLength={8} maxLength={72} required/></label>}
          {isSupabaseConfigured&&turnstileSiteKey&&<div className="turnstile-frame"><TurnstileWidget key={captchaResetKey} siteKey={turnstileSiteKey} onToken={setCaptchaToken}/></div>}
          <button className="auth-submit" type="submit" disabled={authBusy}>{authBusy?'Tekshirilmoqda...':authMode==='register'?(isSupabaseConfigured?'SMS kod yuborish':'Demo profil yaratish'):(isSupabaseConfigured?'Kirish':'Demo profilga kirish')} <ArrowUpRight size={17}/></button>
          {isSupabaseConfigured&&authMode==='login'&&<button className="cancel-add-btn" type="submit" name="method" value="otp" formNoValidate disabled={authBusy}>Parolni unutdingizmi? SMS kod bilan kiring</button>}
        </>}
      </form>
      {authMessage&&<div className="auth-message" role="status">{authMessage}</div>}
      <div className="auth-notice"><ShieldCheck size={16}/><span>{isSupabaseConfigured?'Telefon raqamingiz SMS kodi bilan tasdiqlanadi.':'Demo rejimi: parol kerak emas. Hisob va yozuvlar faqat ushbu brauzerda saqlanadi.'}</span></div>
      {authMode!=='verify'&&<p className="auth-switch">{authMode==='register'?'Profilingiz bormi?':'Yangi foydalanuvchimisiz?'} <button type="button" onClick={()=>{setAuthMode(authMode==='register'?'login':'register');setAuthMessage('');setCaptchaToken('');setCaptchaResetKey(current=>current+1);}}>{authMode==='register'?'Kirish':'Ro‘yxatdan o‘tish'}</button></p>}
    </Dialog>}

    {providerPanelOpen&&sessionUser?.role==='provider'&&<Dialog overlay="provider-overlay" className="provider-modal" label="Biznes kabineti" onClose={()=>setProviderPanelOpen(false)}>
      <button className="auth-close" type="button" onClick={()=>setProviderPanelOpen(false)} aria-label="Kabinetni yopish"><X size={19}/></button><div className="provider-kicker"><LayoutDashboard size={16}/> BIZNES KABINETI</div><h2 id="provider-title">{sessionUser.businessName}</h2><p className="provider-subtitle">{sessionUser.fullName} · {sessionUser.phone}</p>
      <div className="provider-stats"><div><b>{myListings.length}</b><span>Xizmat / mahsulot</span></div><div><b>{myBookings.length}</b><span>Band qilish so‘rovi</span></div><div><b>{myReviews.length}</b><span>Mijoz fikri</span></div></div>
      <div className="provider-section-head"><div><b>Mening filiallarim va katalogim</b><span>Har bir manzilni alohida filial, mahsulot yoki xizmat sifatida kiriting.</span></div><button className="add-place-btn" type="button" onClick={()=>startAddService()}><Plus size={16}/> Yangi yozuv</button></div>
      <div className="provider-list">{myListings.length===0?<div className="provider-empty"><ClipboardList size={28}/><b>Hali yozuv qo‘shilmagan</b><span>Birinchi filial, xizmat yoki mahsulotingizni qo‘shing.</span></div>:myListings.map(item=><div className="provider-listing" key={item.id}><div className={'place-icon '+item.category}>{renderCategoryIcon(item)}</div><div className="provider-listing-info"><b>{item.name}</b><span>{item.type} · {item.branchName||'Filial'} · {item.address}</span><strong>{formatPrice(item.price,localeTag)} {item.priceUnit}</strong><small>{statusLabel(item.reviewStatus)}</small></div><button type="button" className="edit-listing-btn" onClick={()=>startAddService(item)} title="Tahrirlash"><Pencil size={15}/></button><button type="button" className="delete-listing-btn" onClick={()=>deleteListing(item.id)} title="O‘chirish"><Trash2 size={16}/></button><QuickPrice key={item.priceUpdatedAt||item.id} item={item} onSave={quickUpdateListing}/></div>)}</div>
      <div className="provider-section-head booking-head"><div><b>Kelgan band qilish so‘rovlari</b><span>{isSupabaseConfigured?'So‘rovni tasdiqlang yoki bekor qiling, mijozga xabar boradi.':'Demo so‘rovlar faqat ushbu brauzerda saqlanadi.'}</span></div></div>
      <div className="provider-list">{myBookings.length===0?<div className="provider-empty compact">Hozircha so‘rov yo‘q.</div>:myBookings.map(item=><div className="booking-row" key={item.id}><div><b>{item.listingName}</b><span>{item.customerName} · {item.customerPhone}</span><small>{item.requestedTime?new Date(item.requestedTime).toLocaleString(localeTag):'Vaqt belgilanmagan'}{item.note?' · '+item.note:''}</small></div><select aria-label="Buyurtma holati" value={item.status} onChange={e=>updateBookingStatus(item.id,e.target.value)}><option value={item.status}>{({new:'Yangi',confirmed:'Tasdiqlandi',completed:'Bajarildi',cancelled:'Bekor qilindi'})[item.status]||item.status}</option>{item.status==='new'&&<><option value="confirmed">Tasdiqlash</option><option value="cancelled">Bekor qilish</option></>}{item.status==='confirmed'&&<><option value="completed">Bajarildi</option><option value="cancelled">Bekor qilish</option></>}</select></div>)}</div>
      {!isSupabaseConfigured&&<div className="provider-notice"><ShieldCheck size={16}/><span>Bu demo kabinet: yozuvlar faqat shu brauzerda saqlanadi va mijozlarga ko‘rinmaydi.</span></div>}
      <div className="provider-footer-actions"><button className="cancel-add-btn" type="button" onClick={()=>setProviderPanelOpen(false)}>Kabinetni yopish</button><button className="login-btn signout-btn" type="button" onClick={signOut}><LogOut size={15}/> Chiqish</button></div>
    </Dialog>}

    {serviceFormOpen&&sessionUser?.role==='provider'&&<Dialog overlay="add-place-overlay" className="add-place-modal extended-form-modal" label="Xizmat yoki mahsulot" onClose={()=>{setServiceFormOpen(false);setEditingListing(null);}}>
      <button className="auth-close" type="button" onClick={()=>{setServiceFormOpen(false);setEditingListing(null);}} aria-label="Oynani yopish"><X size={19}/></button><div className="eyebrow">BIZNES KABINETI</div><h2 id="service-form-title">{editingListing?'Yozuvni tahrirlash':'Yangi xizmat yoki mahsulot'}</h2><p className="add-place-intro">{sessionUser.businessName} katalogiga filial, xizmat, yoqilg‘i yoki mahsulot kiriting.</p>
      <form className="add-place-form" onSubmit={handleServiceSubmit}>
        <label>Yo‘nalish<select name="category" defaultValue={editingListing?.category||sessionUser.businessKind||'service'}><option value="fuel">AYOQSH / yoqilg‘i</option><option value="service">Avtoservis</option><option value="wash">Avtoyuvish</option><option value="parts">Avto ehtiyot qismlar do‘koni / mahsulot</option></select></label>
        <label>{editingListing?.category==='parts'?'Mahsulot nomi':'Xizmat / shoxobcha / mahsulot nomi'}<input name="serviceName" type="text" defaultValue={editingListing?.name||''} placeholder="Masalan, 5W-30 motor moyi yoki moy almashtirish" maxLength="90" required/></label>
        <div className="add-place-fields"><label>Narxi<input name="price" type="number" min="1" step="1" defaultValue={editingListing?.price||''} placeholder="Masalan, 150000" required/></label><label>Narx birligi<select name="priceUnit" defaultValue={editingListing?.priceUnit||'so‘m/xizmat'}><option value="so‘m/xizmat">so‘m / xizmat</option><option value="so‘m/litr">so‘m / litr</option><option value="so‘m/dona">so‘m / dona</option><option value="so‘m/komplekt">so‘m / komplekt</option><option value="so‘m">so‘m</option></select></label></div>
        <div className="add-place-fields"><label>Filial nomi<input name="branchName" type="text" defaultValue={editingListing?.branchName||'Asosiy filial'} placeholder="Masalan, Markaziy filial"/></label><label>Ish vaqti<input name="hours" type="text" defaultValue={editingListing?.hours||''} placeholder="08:00–22:00 yoki 24/7" maxLength="35" required/></label></div>
        <label>Manzil<input name="address" type="text" defaultValue={editingListing?.address||sessionUser.businessAddress} placeholder="Ko‘cha, mo‘ljal, Termiz" maxLength="150" required/></label>
        <label>Aloqa telefoni<input name="phone" type="tel" defaultValue={editingListing?.phone||sessionUser.phone} placeholder="+998 90 123 45 67" pattern="[\+0-9 \(\)\-]{9,20}" required/></label>
        <div className="conditional-fields">
          <div className="conditional-title"><Fuel size={15}/> Yoqilg‘i holati (AYOQSH uchun)</div>
          <div className="add-place-fields"><label>Yoqilg‘i turi<select name="fuelType" defaultValue={editingListing?.fuel||'AI-92'}>{fuelTypes.map(type=><option key={type} value={type}>{type}</option>)}</select></label><label>Mavjudlik<select name="availability" defaultValue={editingListing?.availability||'available'}><option value="available">Mavjud</option><option value="limited">Kam qoldi</option><option value="out">Mavjud emas</option></select></label></div>
        </div>
        <div className="conditional-fields">
          <div className="conditional-title"><Package size={15}/> Mahsulot tafsilotlari (ehtiyot qismlar do‘koni uchun)</div>
          <label>Mahsulot guruhi<select name="productGroup" defaultValue={editingListing?.productGroup||productGroups[0]}>{productGroups.map(group=><option key={group} value={group}>{group}</option>)}</select></label>
          <div className="add-place-fields"><label>Brend<input name="productBrand" type="text" defaultValue={editingListing?.productBrand||''} placeholder="Masalan, Bosch, Mobil, ZIC"/></label><label>Artikul / SKU<input name="productCode" type="text" defaultValue={editingListing?.productCode||''} placeholder="Mahsulot kodi"/></label></div>
          <label>Qaysi avtomobillarga mos<input name="productCompatibility" type="text" defaultValue={editingListing?.productCompatibility||''} placeholder="Masalan, Cobalt, Gentra, Damas yoki universal"/></label>
          <label>Ombordagi holati<select name="stockStatus" defaultValue={editingListing?.stockStatus||'available'}><option value="available">Mavjud</option><option value="limited">Kam qoldi</option><option value="out">Tugagan</option></select></label>
        </div>
        <div className="add-place-fields"><label>Taxminiy navbat (daq.)<input name="queueMinutes" type="number" min="0" max="600" defaultValue={editingListing?.queueMinutes||0}/></label><label>Promo-kod<input name="promoCode" type="text" defaultValue={editingListing?.promoCode||''} placeholder="Masalan, BARAKA10"/></label></div>
        <label>Mahsulot / xizmat fotosurati (ixtiyoriy)<input name="imageUrl" type="url" defaultValue={editingListing?.imageUrl||''} placeholder="https://... rasm havolasi"/></label>
        <label>Yoki qurilmadan rasm yuklang (JPG, PNG, WEBP; 5 MB gacha)<input name="imageFile" type="file" accept="image/jpeg,image/png,image/webp"/></label>
        <label>Aksiya / chegirma tavsifi<input name="promotion" type="text" defaultValue={editingListing?.promotion||''} placeholder="Masalan, 10% chegirma yoki bepul diagnostika"/></label>
        <Suspense fallback={<div className="map-placeholder">Xarita yuklanmoqda...</div>}><MapPicker coords={serviceCoords} onPick={setServiceCoords} onLocate={()=>requestLocation('service')}/></Suspense>
        <label>Qo‘shimcha ma’lumot<textarea name="detail" rows="2" defaultValue={editingListing?.detail||''} maxLength="350" placeholder="Mahsulot tavsifi, shartlar yoki xizmat tafsilotlari..."/></label>
        {serviceMessage&&<div className="add-form-error" role="alert">{serviceMessage}</div>}
        <div className="add-place-notice"><ShieldCheck size={16}/><span>{isSupabaseConfigured?'Yangi yozuv moderator tasdig‘idan keyin katalogda chiqadi. Keyin faqat narx, mavjudlik yoki navbatni yangilasangiz, qayta tasdiq kerak emas.':'Yozuv faqat shu brauzerdagi demo katalogda saqlanadi.'}</span></div>
        <div className="add-place-actions"><button type="button" className="cancel-add-btn" onClick={()=>{setServiceFormOpen(false);setEditingListing(null);}}>Bekor qilish</button><button type="submit" className="auth-submit"><Plus size={17}/> Saqlash</button></div>
      </form>
    </Dialog>}

    {customerPanelOpen&&sessionUser?.role==='consumer'&&<Dialog overlay="simple-overlay" className="simple-modal notification-modal" label="Buyurtmalarim" onClose={()=>setCustomerPanelOpen(false)}><button className="auth-close" type="button" aria-label="Yopish" onClick={()=>setCustomerPanelOpen(false)}><X size={19}/></button><div className="eyebrow">MIJOZ KABINETI</div><h2>Buyurtmalarim</h2><p>Servis va boshqa xizmatlar bo‘yicha yuborgan so‘rovlaringiz va holatlari.</p><div className="notification-list">{bookings.length===0?<div className="provider-empty compact"><ClipboardList size={24}/><b>Hali buyurtma yo‘q</b><span>Katalogdan xizmat tanlab, oldindan band qilishingiz mumkin.</span></div>:bookings.map(item=><div className="customer-booking-item" key={item.id}><div className="customer-booking-head"><b>{item.listingName}</b><span className={'booking-status status-'+item.status}>{({new:'Yangi',confirmed:'Tasdiqlandi',completed:'Bajarildi',cancelled:'Bekor qilindi'})[item.status]||item.status}</span></div><p><CalendarClock size={13}/>{item.requestedTime?new Date(item.requestedTime).toLocaleString(localeTag):'Vaqt belgilanmagan'}</p>{item.providerName&&<p><Store size={13}/>{item.providerName}</p>}{item.providerPhone&&<p><Phone size={13}/><a href={'tel:'+item.providerPhone}>{item.providerPhone}</a></p>}{item.note&&<small>{item.note}</small>}{['new','confirmed'].includes(item.status)&&<button className="cancel-add-btn" type="button" onClick={()=>updateBookingStatus(item.id,'cancelled')}>Buyurtmani bekor qilish</button>}</div>)}</div><button className="cancel-add-btn" onClick={()=>setCustomerPanelOpen(false)}>Yopish</button></Dialog>}

    {bookingOpen&&selected&&<Dialog overlay="simple-overlay" className="simple-modal" label="Oldindan band qilish" onClose={()=>setBookingOpen(false)}><button className="auth-close" type="button" aria-label="Yopish" onClick={()=>setBookingOpen(false)}><X size={19}/></button><div className="eyebrow">OLDINDAN BAND QILISH</div><h2>{selected.name}</h2><p>{isSupabaseConfigured?'Qulay vaqtni tanlang. Biznes so‘rovni tasdiqlagach, sizga xabar keladi.':'Qulay vaqtni kiriting. Demo so‘rov hozircha faqat ushbu brauzerda saqlanadi.'}</p><form className="simple-form" onSubmit={requestBooking}><label>Istalgan sana va vaqt<input name="requestedTime" type="datetime-local" min={new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)} max={new Date(Date.now()+180*24*60*60*1000-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)} required/></label><label>Izoh<textarea name="note" rows="3" placeholder="Avtomobil modeli yoki kerakli xizmat..."/></label>{bookingMessage&&<div className="auth-message" role="alert">{bookingMessage}</div>}<button className="auth-submit" type="submit"><CalendarClock size={16}/> So‘rov yaratish</button></form></Dialog>}

    {reportOpen&&selected&&<Dialog overlay="simple-overlay" className="simple-modal" label="Shikoyat yuborish" onClose={()=>setReportOpen(false)}><button className="auth-close" type="button" aria-label="Yopish" onClick={()=>setReportOpen(false)}><X size={19}/></button><div className="eyebrow">MODERATSIYA</div><h2>Shikoyat yuborish</h2><p>{selected.name} bo‘yicha noto‘g‘ri narx, manzil, mavjudlik yoki boshqa muammoni ko‘rsating.</p><form className="simple-form" onSubmit={submitReport}><label>Shikoyat sababi<select name="reportReason">{reportReasons.map(reason=><option key={reason} value={reason}>{reason}</option>)}</select></label><label>Izoh<textarea name="reportNote" rows="3" placeholder="Muammoni qisqacha tushuntiring..."/></label><button className="auth-submit" type="submit"><Send size={16}/> Shikoyatni yuborish</button></form></Dialog>}

    {helpOpen&&<Dialog overlay="simple-overlay" className="simple-modal" label="Yo‘l yordami" onClose={()=>setHelpOpen(false)}><button className="auth-close" type="button" aria-label="Yopish" onClick={()=>setHelpOpen(false)}><X size={19}/></button><div className="eyebrow">YO‘L YORDAMI</div><h2>Qanday yordam kerak?</h2><p>{isSupabaseConfigured?'So‘rovni to‘ldiring. Moderator uni ko‘rib, siz bilan bog‘lanadi. Bu tezkor xizmat emas.':'So‘rovni to‘ldiring. Hozircha u demo qurilmada qayd etiladi, dispetcherga yuborilmaydi.'}</p><div className="emergency-note" role="note"><AlertTriangle size={18}/><span>Jarohat yoki xavf bo‘lsa, darhol qo‘ng‘iroq qiling:</span><a href="tel:103">103</a><a href="tel:102">102</a></div><form className="simple-form" onSubmit={submitHelpRequest}><label>Yordam turi<select name="helpType">{helpTypes.map(type=><option key={type} value={type}>{type}</option>)}</select></label><label>Telefon raqami<input name="helpPhone" type="tel" defaultValue={sessionUser?.phone||''} placeholder="+998 90 123 45 67" required/></label><label>Manzil yoki mo‘ljal<input name="helpAddress" type="text" placeholder="Yo‘l, ko‘cha yoki mo‘ljal"/></label><button type="button" className="nearby-btn location-help-btn" onClick={()=>requestLocation('help')}><LocateFixed size={15}/> {helpLocation?'Joylashuv biriktirildi':'Joylashuvni biriktirish'}</button><label>Izoh<textarea name="helpNote" rows="2" placeholder="Avtomobil modeli va muammo..."/></label><button className="auth-submit" type="submit"><Send size={16}/> {isSupabaseConfigured?'So‘rov yuborish':'Demo so‘rovni qayd etish'}</button></form></Dialog>}

    {notificationOpen&&<Dialog overlay="simple-overlay" className="simple-modal notification-modal" label="Bildirishnomalar" onClose={()=>setNotificationOpen(false)}><button className="auth-close" type="button" aria-label="Yopish" onClick={()=>setNotificationOpen(false)}><X size={19}/></button><div className="eyebrow">BILDIRISHNOMALAR</div><h2>Yangiliklar va kuzatuvlar</h2><div className="notification-list">{notifications.length===0?<div className="provider-empty compact">Hozircha bildirishnoma yo‘q.</div>:notifications.map(item=><div className={'notification-item '+(item.read?'read':'')} key={item.id}><span><Bell size={15}/></span><div><b>{item.title}</b><p>{item.message}</p><small>{new Date(item.createdAt).toLocaleString(localeTag)}</small></div></div>)}</div><button className="cancel-add-btn" onClick={async()=>{if(isSupabaseConfigured&&sessionUser?.id){try{await markNotificationsRead(sessionUser.id);}catch(error){setAppNotice('Bildirishnomalarni yangilashda xato: '+error.message);}}setNotifications(current=>current.map(item=>({...item,read:true})));setNotificationOpen(false);}}>Barchasini o‘qilgan deb belgilash</button></Dialog>}

    {adminOpen&&sessionUser?.role==='admin'&&<Dialog overlay="provider-overlay" className="provider-modal admin-modal" label="Moderator paneli" onClose={()=>setAdminOpen(false)}><button className="auth-close" type="button" aria-label="Yopish" onClick={()=>setAdminOpen(false)}><X size={19}/></button><div className="provider-kicker"><ShieldCheck size={16}/> MODERATOR PANELI</div><h2 id="admin-title">Platforma nazorati</h2><p className="provider-subtitle">{isSupabaseConfigured?'Supabase administrator huquqi va RLS bilan himoyalangan.':'Demo panel: moderator yozuvlari faqat shu brauzerda saqlanadi.'}</p><div className="provider-stats"><div><b>{pendingBusinesses.length}</b><span>Biznes tasdig‘i</span></div><div><b>{pendingListings.length}</b><span>Yangi e’lon</span></div><div><b>{pendingReviews.length}</b><span>Tekshirilmagan fikr</span></div></div>
      <div className="provider-section-head"><div><b>Biznes egalarini tasdiqlash</b><span>Faqat tasdiqlangan bizneslarning e’lonlari ommaviy katalogda ko‘rinadi.</span></div></div><div className="provider-list">{adminBusinesses.length===0?<div className="provider-empty compact">Kutilayotgan biznes arizasi yo‘q.</div>:adminBusinesses.map(item=><div className="moderation-row" key={item.id}><div><b>{item.name}</b><span>{item.address} · {item.phone}</span><small>{statusLabel(item.status)}</small></div><div><button className="moderate-approve" disabled={item.status==='approved'} onClick={()=>moderateBusiness(item.id,true)}><Check size={14}/> Tasdiqlash</button><button className="moderate-reject" disabled={item.status==='rejected'} onClick={()=>moderateBusiness(item.id,false)}><CircleX size={14}/> Rad etish</button></div></div>)}</div>
      <div className="provider-section-head"><div><b>Biznes va mahsulotlar moderatsiyasi</b><span>Yozuvni tasdiqlang yoki rad eting.</span></div></div><div className="provider-list">{moderationListings.length===0?<div className="provider-empty compact">Yangi yozuvlar yo‘q.</div>:moderationListings.map(item=><div className="moderation-row" key={item.id}><div><b>{item.name}</b><span>{item.type} · {item.providerName} · {item.address}</span><small>{statusLabel(item.reviewStatus)}</small></div><div><button className="moderate-approve" onClick={()=>moderateListing(item.id,true)}><Check size={14}/> Tasdiqlash</button><button className="moderate-reject" onClick={()=>moderateListing(item.id,false)}><CircleX size={14}/> Rad etish</button></div></div>)}</div>
      <div className="provider-section-head booking-head"><div><b>Mijoz fikrlari</b><span>Tasdiqlangan fikrlar reytingda hisoblanadi.</span></div></div><div className="provider-list">{moderationReviews.length===0?<div className="provider-empty compact">Fikrlar yo‘q.</div>:moderationReviews.map(item=><div className="moderation-row" key={item.id}><div><b>{item.listingName} · {item.rating}/5</b><span>{item.customerName}: {item.message||'Izohsiz'}</span><small>{statusLabel(item.status)}</small></div><div><button className="moderate-approve" onClick={()=>moderateReview(item.id,true)}><Check size={14}/> Tasdiqlash</button><button className="moderate-reject" onClick={()=>moderateReview(item.id,false)}><CircleX size={14}/> Rad etish</button></div></div>)}</div>
      <div className="provider-section-head booking-head"><div><b>Yo‘l-yordam murojaatlari</b><span>So‘rovlar holatini moderator panelidan boshqaring.</span></div></div><div className="provider-list">{moderationHelpRequests.length===0?<div className="provider-empty compact">Murojaat yo‘q.</div>:moderationHelpRequests.map(item=><div className="booking-row" key={item.id}><div><b>{item.type}</b><span>{item.phone} · {item.address||'GPS joylashuv biriktirilgan'}</span><small>{item.note}</small></div><select aria-label="So‘rov holati" value={item.status||'new'} onChange={async e=>{const status=e.target.value;try{if(isSupabaseConfigured)await updateHelpRequestStatus(item.id,status);if(isSupabaseConfigured)setAdminHelpRequests(current=>current.map(row=>row.id===item.id?{...row,status}:row));else setHelpRequests(current=>current.map(row=>row.id===item.id?{...row,status}:row));}catch(error){setAppNotice('Yo‘l-yordam holatini o‘zgartirishda xato: '+error.message);}}}><option value="new">Yangi</option><option value="accepted">Qabul qilindi</option><option value="on_the_way">Yo‘lda</option><option value="completed">Bajarildi</option><option value="cancelled">Bekor qilindi</option></select></div>)}</div><div className="provider-section-head booking-head"><div><b>Foydalanuvchi shikoyatlari</b><span>Shubhali yoki xato ma’lumotlarni ko‘rib chiqing.</span></div></div><div className="provider-list">{moderationReports.length===0?<div className="provider-empty compact">Shikoyatlar yo‘q.</div>:moderationReports.map(item=><div className="moderation-row" key={item.id}><div><b>{item.listingName} · {item.reason}</b><span>{item.note||"Qo‘shimcha izoh yo‘q"} · {item.reporter}</span><small>{statusLabel(item.status)}</small></div><div><button className="moderate-approve" onClick={async()=>{try{if(isSupabaseConfigured)await updateReportStatus(item.id,'reviewed');if(isSupabaseConfigured)setAdminReports(current=>current.map(report=>report.id===item.id?{...report,status:'reviewed'}:report));else setReports(current=>current.map(report=>report.id===item.id?{...report,status:'reviewed'}:report));}catch(error){setAppNotice('Shikoyatni ko‘rib chiqishda xato: '+error.message);}}}><Check size={14}/> Ko‘rib chiqildi</button><button className="moderate-reject" onClick={async()=>{try{if(isSupabaseConfigured)await updateReportStatus(item.id,'dismissed');if(isSupabaseConfigured)setAdminReports(current=>current.filter(report=>report.id!==item.id));else setReports(current=>current.filter(report=>report.id!==item.id));}catch(error){setAppNotice('Shikoyatni yopishda xato: '+error.message);}}}><Trash2 size={14}/> Yopish</button></div></div>)}</div></Dialog>}
  </div>;
}
export default App;
