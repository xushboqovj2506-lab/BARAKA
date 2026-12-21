import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import {
  Search, MapPin, Fuel, Wrench, Droplets, SlidersHorizontal, Navigation,
  Clock3, Phone, ArrowUpRight, Menu, X, UserPlus, LogIn, ShieldCheck,
  Plus, LocateFixed, LayoutDashboard, Store, LogOut, Trash2, Users,
  CircleDollarSign, ClipboardList
} from 'lucide-react';

const STORAGE = {
  accounts: 'baraka.demo.accounts.v2',
  session: 'baraka.demo.session.v2',
  providerListings: 'baraka.provider.listings.v2',
  legacyPlaces: 'baraka.userPlaces.v1'
};

const demoPlaces = [
  { id:1, name:'Surxon Petrol', type:'AYOQSH', category:'fuel', address:'Termiz shahri, M-39 yo‘li', lat:37.2242, lng:67.2783, price:10800, priceUnit:'so‘m/litr', fuel:'AI-92', hours:'24/7', phone:'+998 90 000 00 01', detail:'Yoqilg‘i quyish shoxobchasi. Narxlar namunaviy ma’lumot sifatida kiritilgan.', isDemo:true },
  { id:2, name:'Termiz Avto Servis', type:'Avtoservis', category:'service', address:'Termiz shahri, Alisher Navoiy ko‘chasi', lat:37.2268, lng:67.2700, hours:'09:00–19:00', phone:'+998 90 000 00 02', detail:'Yengil avtomobillar uchun texnik ko‘rik va ta’mirlash.', isDemo:true },
  { id:3, name:'Baraka Avtoyuvish', type:'Avtoyuvish', category:'wash', address:'Termiz shahri, markaziy hudud', lat:37.2185, lng:67.2650, hours:'08:00–22:00', phone:'+998 90 000 00 03', detail:'Kompleks avtomobil yuvish xizmati.', isDemo:true },
  { id:4, name:'Oltin Yo‘l AYOQSH', type:'AYOQSH', category:'fuel', address:'Termiz shahri, Do‘stlik ko‘chasi', lat:37.2310, lng:67.2910, price:11000, priceUnit:'so‘m/litr', fuel:'AI-95', hours:'24/7', phone:'+998 90 000 00 04', detail:'Yoqilg‘i quyish shoxobchasi. Narxlar namunaviy ma’lumot sifatida kiritilgan.', isDemo:true }
];

const mapIcon = L.divIcon({ className:'map-pin', html:'<span></span>', iconSize:[22,22], iconAnchor:[11,11] });
const categoryLabels = { fuel:'AYOQSH', service:'Avtoservis', wash:'Avtoyuvish' };

function readStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function normalizePhone(value='') {
  return String(value).replace(/\D/g, '');
}

function MapClickPicker({ onPick }) {
  useMapEvents({
    click(event) {
      onPick({ lat:event.latlng.lat, lng:event.latlng.lng });
    }
  });
  return null;
}

function MapPicker({ coords, onPick, onLocate, locateDisabled=false }) {
  return <div className="location-picker-wrap">
    <div className="location-picker-heading">
      <div><b>Shoxobcha joylashuvi</b><span>Xaritani bosib aniq nuqtani belgilang.</span></div>
      <button type="button" className="current-location-btn" onClick={onLocate} disabled={locateDisabled}><LocateFixed size={15}/> Hozirgi joylashuv</button>
    </div>
    <div className="location-picker-map">
      <MapContainer center={[37.224,67.278]} zoom={13} scrollWheelZoom={true} zoomControl={true}>
        <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
        <MapClickPicker onPick={onPick}/>
        {coords&&<Marker position={[coords.lat,coords.lng]} icon={mapIcon}/>}
      </MapContainer>
    </div>
    <div className={'coordinates-status '+(coords?'is-set':'')}>
      {coords ? 'Tanlangan koordinatalar: '+coords.lat.toFixed(5)+', '+coords.lng.toFixed(5) : 'Joylashuv hali tanlanmagan.'}
    </div>
  </div>;
}

function App() {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('all');
  const [sort,setSort] = useState('name');
  const [selected,setSelected] = useState(null);
  const [menuOpen,setMenuOpen] = useState(false);

  const [accounts,setAccounts] = useState(() => readStorage(STORAGE.accounts, []));
  const [sessionUser,setSessionUser] = useState(() => readStorage(STORAGE.session, null));
  const [providerListings,setProviderListings] = useState(() => readStorage(STORAGE.providerListings, []));
  const [legacyPlaces,setLegacyPlaces] = useState(() => readStorage(STORAGE.legacyPlaces, []));

  const [authOpen,setAuthOpen] = useState(false);
  const [authMode,setAuthMode] = useState('register');
  const [registrationRole,setRegistrationRole] = useState('consumer');
  const [authMessage,setAuthMessage] = useState('');
  const [appNotice,setAppNotice] = useState('');

  const [providerPanelOpen,setProviderPanelOpen] = useState(false);
  const [serviceFormOpen,setServiceFormOpen] = useState(false);
  const [serviceCoords,setServiceCoords] = useState(null);
  const [serviceMessage,setServiceMessage] = useState('');

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE.accounts, JSON.stringify(accounts)); } catch {}
  }, [accounts]);
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE.session, JSON.stringify(sessionUser)); } catch {}
  }, [sessionUser]);
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE.providerListings, JSON.stringify(providerListings)); } catch {}
  }, [providerListings]);
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE.legacyPlaces, JSON.stringify(legacyPlaces)); } catch {}
  }, [legacyPlaces]);

  const allPlaces = useMemo(() => [...demoPlaces, ...legacyPlaces, ...providerListings], [legacyPlaces,providerListings]);
  const filtered = useMemo(
    () => allPlaces
      .filter(p => (category==='all'||p.category===category) && (p.name+' '+p.type+' '+p.address+' '+(p.providerName||'')).toLowerCase().includes(query.toLowerCase()))
      .sort((a,b)=>sort==='price'?(a.price??Infinity)-(b.price??Infinity):a.name.localeCompare(b.name)),
    [allPlaces,query,category,sort]
  );

  const myListings = useMemo(
    () => sessionUser?.role==='provider'
      ? providerListings.filter(item => normalizePhone(item.ownerPhone)===normalizePhone(sessionUser.phone))
      : [],
    [providerListings,sessionUser]
  );

  const categories = [
    {id:'all',label:'Barchasi',icon:SlidersHorizontal},
    {id:'fuel',label:'AYOQSH',icon:Fuel},
    {id:'service',label:'Avtoservis',icon:Wrench},
    {id:'wash',label:'Avtoyuvish',icon:Droplets}
  ];

  const openAuth = (mode='register') => {
    setAuthMode(mode);
    setRegistrationRole('consumer');
    setAuthMessage('');
    setAuthOpen(true);
    setMenuOpen(false);
  };

  const openProviderPanel = () => {
    setProviderPanelOpen(true);
    setMenuOpen(false);
  };

  const signOut = () => {
    setSessionUser(null);
    setProviderPanelOpen(false);
    setAppNotice('Demo profilidan chiqdingiz.');
  };

  const handleAuthSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const phone = String(form.get('phone')||'').trim();
    const phoneKey = normalizePhone(phone);
    const password = String(form.get('password')||'');
    const passwordConfirm = String(form.get('passwordConfirm')||'');

    if (authMode==='register') {
      const fullName = String(form.get('fullName')||'').trim();
      const role = String(form.get('role')||'consumer');
      const businessName = String(form.get('businessName')||'').trim();
      const businessAddress = String(form.get('businessAddress')||'').trim();

      if (password.length < 8) {
        setAuthMessage('Parol kamida 8 ta belgidan iborat bo‘lishi kerak.');
        return;
      }
      if (password !== passwordConfirm) {
        setAuthMessage('Parollar bir-biriga mos kelmadi.');
        return;
      }
      if (role==='provider' && (!businessName || !businessAddress)) {
        setAuthMessage('Xizmat taqdim etuvchi uchun tashkilot nomi va manzili majburiy.');
        return;
      }
      if (accounts.some(item => normalizePhone(item.phone)===phoneKey)) {
        setAuthMessage('Bu telefon raqami bilan demo profil avval yaratilgan. Kirish bo‘limidan foydalaning.');
        return;
      }

      const profile = {
        id:'demo-user-'+Date.now(),
        fullName,
        phone,
        role,
        ...(role==='provider' ? { businessName, businessAddress } : {}),
        createdAt:new Date().toISOString()
      };
      setAccounts(current => [...current, profile]);
      setSessionUser(profile);
      setAuthOpen(false);
      setAppNotice(role==='provider'
        ? 'Xizmat taqdim etuvchi demo profili yaratildi. Shaxsiy kabinetingiz ochildi.'
        : 'Xizmat iste’molchisi demo profili yaratildi.');
      if (role==='provider') setProviderPanelOpen(true);
      return;
    }

    const profile = accounts.find(item => normalizePhone(item.phone)===phoneKey);
    if (!profile) {
      setAuthMessage('Bu raqam bilan ushbu brauzerda demo profil topilmadi. Avval ro‘yxatdan o‘ting.');
      return;
    }
    setSessionUser(profile);
    setAuthOpen(false);
    setAppNotice('Demo profilga kirdingiz. Parol serverda tekshirilmaydi.');
    if (profile.role==='provider') setProviderPanelOpen(true);
  };

  const startAddService = () => {
    if (sessionUser?.role!=='provider') {
      setAppNotice('Yangi xizmat qo‘shish uchun avval xizmat taqdim etuvchi sifatida ro‘yxatdan o‘ting.');
      openAuth('register');
      return;
    }
    setServiceCoords(null);
    setServiceMessage('');
    setServiceFormOpen(true);
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setServiceMessage('Brauzeringiz geolokatsiyani qo‘llamaydi. Xaritadan nuqtani tanlang.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      position => {
        setServiceCoords({lat:position.coords.latitude,lng:position.coords.longitude});
        setServiceMessage('');
      },
      () => setServiceMessage('Joylashuv olinmadi. Brauzerda ruxsat bering yoki xaritadan tanlang.'),
      {enableHighAccuracy:true,timeout:10000,maximumAge:60000}
    );
  };

  const handleServiceSubmit = (event) => {
    event.preventDefault();
    setServiceMessage('');
    if (sessionUser?.role!=='provider') {
      setServiceMessage('Bu amal faqat xizmat taqdim etuvchi kabinetidan bajariladi.');
      return;
    }
    if (!serviceCoords) {
      setServiceMessage('Xaritani bosib xizmat ko‘rsatish joyini belgilang.');
      return;
    }

    const form = new FormData(event.currentTarget);
    const serviceName = String(form.get('serviceName')||'').trim();
    const categoryValue = String(form.get('category')||'service');
    const address = String(form.get('address')||'').trim();
    const phone = String(form.get('phone')||sessionUser.phone).trim();
    const hours = String(form.get('hours')||'').trim();
    const detail = String(form.get('detail')||'').trim();
    const price = Number(form.get('price'));
    const priceUnit = String(form.get('priceUnit')||'so‘m/xizmat');

    if (!serviceName || !address || !phone || !hours || !Number.isFinite(price) || price<=0) {
      setServiceMessage('Barcha majburiy maydonlarni to‘ldiring va narxni to‘g‘ri kiriting.');
      return;
    }

    const listing = {
      id:'provider-'+Date.now(),
      name:serviceName,
      type:categoryLabels[categoryValue],
      category:categoryValue,
      providerName:sessionUser.businessName,
      businessAddress:sessionUser.businessAddress,
      address,
      phone,
      hours,
      price,
      priceUnit,
      lat:serviceCoords.lat,
      lng:serviceCoords.lng,
      detail:detail || serviceName+' xizmati '+sessionUser.businessName+' tomonidan taklif qilinadi.',
      ownerPhone:sessionUser.phone,
      ownerId:sessionUser.id,
      isProviderAdded:true,
      reviewStatus:'unverified'
    };

    setProviderListings(current => [listing,...current]);
    setServiceFormOpen(false);
    setProviderPanelOpen(true);
    setCategory('all');
    setQuery('');
    setSort('name');
    setSelected(listing);
    setAppNotice('Xizmat platforma katalogiga qo‘shildi. Hozircha ushbu brauzerda ko‘rinadi va tasdiqlanmagan.');
  };

  const deleteListing = (listingId) => {
    setProviderListings(current => current.filter(item => item.id!==listingId));
    if (selected?.id===listingId) setSelected(null);
    setAppNotice('Xizmatingiz demo katalogdan o‘chirildi.');
  };

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" aria-label="BARAKA bosh sahifa">
        <span className="brand-mark">B</span>
        <span>BARAKA<small>TERMIZ AVTO XIZMATLARI</small></span>
      </a>
      <nav aria-label="Asosiy navigatsiya">
        <a href="#services">Xizmatlar</a>
        <a href="#map">Xarita</a>
        <a href="#about">Loyiha haqida</a>
      </nav>
      <div className="header-actions">
        {sessionUser ? <>
          {sessionUser.role==='provider'&&<button className="login-btn" type="button" onClick={openProviderPanel}><LayoutDashboard size={16}/> Kabinet</button>}
          <span className="user-chip"><span className="user-dot"/>{sessionUser.fullName}</span>
          <button className="login-btn signout-btn" type="button" onClick={signOut}><LogOut size={15}/> Chiqish</button>
        </> : <>
          <button className="login-btn" type="button" onClick={()=>openAuth('login')}><LogIn size={16}/> Kirish</button>
          <button className="header-cta" type="button" onClick={()=>openAuth('register')}><UserPlus size={16}/> Ro‘yxatdan o‘tish</button>
        </>}
      </div>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menyuni ochish">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    {menuOpen&&<div className="mobile-nav">
      <a href="#services" onClick={()=>setMenuOpen(false)}>Xizmatlar</a>
      <a href="#map" onClick={()=>setMenuOpen(false)}>Xarita</a>
      <a href="#about" onClick={()=>setMenuOpen(false)}>Loyiha haqida</a>
      {sessionUser?.role==='provider'&&<button type="button" onClick={openProviderPanel}><LayoutDashboard size={16}/> Taqdim etuvchi kabineti</button>}
      {sessionUser
        ? <button type="button" onClick={signOut}><LogOut size={16}/> Chiqish</button>
        : <><button type="button" onClick={()=>openAuth('login')}><LogIn size={16}/> Kirish</button><button className="mobile-register" type="button" onClick={()=>openAuth('register')}><UserPlus size={16}/> Ro‘yxatdan o‘tish</button></>}
    </div>}

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span/> TERMIZ UCHUN YANGI QULAYLIK</div>
          <h1>Yo‘lingizda kerakli<br/><em>xizmat — BARAKA.</em></h1>
          <p>Yaqin atrofdagi AYOQSH, avtoservis va avtoyuvish shoxobchalarini bir joydan toping.</p>
          <div className="hero-buttons">
            <a className="primary-btn" href="#services">Xizmatlarni ko‘rish <ArrowUpRight size={17}/></a>
            <button className="secondary-btn" type="button" onClick={()=>sessionUser?.role==='provider'?openProviderPanel():openAuth('register')}>
              {sessionUser?.role==='provider'?<LayoutDashboard size={16}/>:<UserPlus size={16}/>}
              {sessionUser?.role==='provider'?'Kabinetni ochish':'Hisob yaratish'}
            </button>
          </div>
          <div className="hero-stats">
            <div><b>2</b><span>Foydalanuvchi turi</span></div>
            <div><b>Termiz</b><span>Asosiy hudud</span></div>
            <div><b>24/7</b><span>Qulay qidiruv</span></div>
          </div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="road-card">
            <div className="road-top"><span>BARAKA MAP</span><MapPin size={17}/></div>
            <div className="road-lines"><i/><i/><i/></div>
            <div className="road-pin pin-a"><Fuel size={17}/></div>
            <div className="road-pin pin-b"><Wrench size={17}/></div>
            <div className="road-pin pin-c"><Droplets size={17}/></div>
            <div className="road-label">TERMIZ · UZBEKISTAN</div>
          </div>
          <div className="floating-note"><span className="live-dot"/> Xizmatlarni tez toping</div>
          <div className="glass-chip"><ShieldCheck size={15}/> Iste’molchi va taqdim etuvchi uchun</div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="section-heading">
          <div><div className="eyebrow">QIDIRUV VA TANLOV</div><h2>Kerakli xizmatni toping</h2></div>
          <div className="section-actions">
            <span className="result-count">{filtered.length} ta natija</span>
            {sessionUser?.role==='provider'
              ? <button className="add-place-btn" type="button" onClick={startAddService}><Plus size={17}/> Xizmat qo‘shish</button>
              : <button className="add-place-btn" type="button" onClick={()=>openAuth('register')}><Store size={16}/> Xizmat taqdim etuvchimisiz?</button>}
          </div>
        </div>
        {appNotice&&<div className="app-notice" role="status"><ShieldCheck size={15}/><span>{appNotice}</span><button type="button" onClick={()=>setAppNotice('')} aria-label="Xabarni yopish"><X size={14}/></button></div>}
        <div className="search-row">
          <div className="search-box"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Xizmat, shoxobcha yoki manzil qidiring" aria-label="Xizmat yoki manzil qidiring"/></div>
          <label className="sort-box"><SlidersHorizontal size={17}/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Saralash"><option value="name">Nomi bo‘yicha</option><option value="price">Narxi bo‘yicha</option></select></label>
        </div>
        <div className="category-tabs">{categories.map(c=><button key={c.id} className={category===c.id?'active':''} onClick={()=>setCategory(c.id)}><c.icon size={16}/>{c.label}</button>)}</div>
        <div className="content-grid">
          <div className="place-list">
            {filtered.map((p,index)=><article style={{'--item-index':index}} className={'place-card '+(selected?.id===p.id?'chosen':'')} key={p.id} onClick={()=>setSelected(p)}>
              <div className={'place-icon '+p.category}>{p.category==='fuel'?<Fuel/>:p.category==='service'?<Wrench/>:<Droplets/>}</div>
              <div className="place-info">
                <div className="place-title"><h3>{p.name}</h3><span>{p.type}</span>{p.isProviderAdded&&<span className="submitted-badge">Yangi · tekshirilmagan</span>}</div>
                {p.providerName&&<p className="provider-label"><Store size={13}/>{p.providerName}</p>}
                <p><MapPin size={14}/>{p.address}</p>
                <div className="place-meta"><span><Clock3 size={13}/>{p.hours}</span>{p.price!=null&&<b>{Number(p.price).toLocaleString('uz-UZ')} {p.priceUnit||'so‘m'}</b>}</div>
              </div>
              <button className="arrow-btn" aria-label={p.name+' tafsilotlari'} onClick={e=>{e.stopPropagation();setSelected(p)}}><ArrowUpRight size={17}/></button>
            </article>)}
            {filtered.length===0&&<div className="empty-state">Mos xizmat topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</div>}
          </div>
          <div id="map" className="map-panel">
            <div className="map-heading"><div><b>Termiz xaritasi</b><span>Joylashuvlar namunaviy va foydalanuvchi kiritgan nuqtalar</span></div><Navigation size={18}/></div>
            <MapContainer center={[37.224,67.278]} zoom={13} scrollWheelZoom={false} zoomControl={true}>
              <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
              {filtered.map(p=><Marker key={p.id} position={[Number(p.lat),Number(p.lng)]} icon={mapIcon} eventHandlers={{click:()=>setSelected(p)}}>
                <Popup><b>{p.name}</b><br/>{p.address}</Popup>
              </Marker>)}
            </MapContainer>
            {selected&&<div className="map-selection"><b>{selected.name}</b><span>{selected.address}</span><button onClick={()=>setSelected(null)}>Yopish</button></div>}
          </div>
        </div>
      </section>

      <section className="role-explainer">
        <div className="role-card"><Users size={22}/><div><b>Xizmat iste’molchisi</b><p>Kerakli xizmatlarni qidiradi, narx va manzillarni solishtiradi.</p></div></div>
        <div className="role-card"><Store size={22}/><div><b>Xizmat taqdim etuvchi</b><p>Shaxsiy kabinetidan shoxobcha va xizmatlarini qo‘shadi, ma’lumotlarini yangilaydi.</p></div></div>
      </section>

      <section id="about" className="about-strip">
        <div><div className="eyebrow">BARAKA HAQIDA</div><h2>Haydovchilar va xizmatlar<br/>uchun bitta platforma.</h2></div>
        <p>BARAKA — Termiz haydovchilariga xizmat ko‘rsatish nuqtalarini topish va xizmat taqdim etuvchilarga o‘z xizmatlarini namoyish qilish imkonini beruvchi raqamli platforma.</p>
      </section>
    </main>

    <footer>
      <a className="brand" href="#"><span className="brand-mark">B</span><span>BARAKA<small>TERMIZ AVTO XIZMATLARI</small></span></a>
      <span>© 2026 BARAKA. Dastlabki demo versiya.</span>
      {sessionUser?.role==='provider'&&<button className="footer-auth" type="button" onClick={openProviderPanel}>Taqdim etuvchi kabineti <ArrowUpRight size={14}/></button>}
      <span className="footer-note">Ko‘rsatilgan yangi xizmatlar demo va tasdiqlanmagan bo‘lishi mumkin.</span>
    </footer>

    {selected&&<div className="detail-drawer">
      <button className="drawer-close" onClick={()=>setSelected(null)} aria-label="Yopish"><X/></button>
      <div className="eyebrow">XIZMAT MA’LUMOTI</div>
      <h2>{selected.name}</h2>
      {selected.providerName&&<p><Store size={15}/>{selected.providerName}</p>}
      <p><MapPin size={15}/>{selected.address}</p>
      <p><Clock3 size={15}/>{selected.hours}</p>
      {selected.price!=null&&<p><CircleDollarSign size={15}/>{Number(selected.price).toLocaleString('uz-UZ')} {selected.priceUnit||'so‘m'}</p>}
      <p>{selected.detail}</p>
      {(selected.isProviderAdded||selected.isDemo||selected.isUserAdded)&&<p className="pending-note">{selected.isDemo?'Demo ma’lumot: narx, telefon va joylashuv tasdiqlanmagan.':'Foydalanuvchi kiritgan ma’lumot. Hozircha demo katalogida tasdiqlanmagan.'}</p>}
      <a href={'tel:'+selected.phone} className="primary-btn"><Phone size={16}/> {selected.phone}</a>
    </div>}

    {authOpen&&<div className="auth-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setAuthOpen(false);}}>
      <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="auth-close" type="button" onClick={()=>setAuthOpen(false)} aria-label="Oynani yopish"><X size={19}/></button>
        <div className="auth-brand"><span className="brand-mark">B</span><span>BARAKA<small>FOYDALANUVCHI KABINETI</small></span></div>
        <div className="auth-tabs">
          <button type="button" className={authMode==='register'?'active':''} onClick={()=>{setAuthMode('register');setAuthMessage('');}}><UserPlus size={15}/> Ro‘yxatdan o‘tish</button>
          <button type="button" className={authMode==='login'?'active':''} onClick={()=>{setAuthMode('login');setAuthMessage('');}}><LogIn size={15}/> Kirish</button>
        </div>
        <div className="auth-heading">
          <div className="eyebrow">{authMode==='register'?'FOYDALANUVCHI TURINI TANLANG':'XUSH KELIBSIZ'}</div>
          <h2 id="auth-title">{authMode==='register'?'BARAKA’ga qo‘shiling':'Demo profilingizga kiring'}</h2>
          <p>{authMode==='register'?'Iste’molchi yoki xizmat taqdim etuvchi sifatida ro‘yxatdan o‘ting.':'Ushbu brauzerda oldin yaratilgan demo profilingizni tanlang.'}</p>
        </div>
        <form className="auth-form" onSubmit={handleAuthSubmit}>
          {authMode==='register'&&<>
            <label>Foydalanuvchi turi
              <select name="role" className="role-select" value={registrationRole} onChange={event=>setRegistrationRole(event.target.value)}>
                <option value="consumer">Xizmat iste’molchisi</option>
                <option value="provider">Xizmat taqdim etuvchi</option>
              </select>
            </label>
            <label>Ism va familiya<input name="fullName" type="text" placeholder="Masalan, Ali Valiyev" autoComplete="name" required/></label>
            {registrationRole==='provider'&&<>
              <label>Tashkilot yoki shoxobcha nomi<input name="businessName" type="text" placeholder="Masalan, Termiz Avto Servis" required/></label>
              <label>Tashkilotning asosiy manzili<input name="businessAddress" type="text" placeholder="Termiz shahri, ko‘cha, mo‘ljal" required/></label>
            </>}
          </>}
          <label>Telefon raqami<input name="phone" type="tel" placeholder="+998 90 123 45 67" autoComplete="tel" pattern="[+0-9 ()-]{9,20}" required/></label>
          <label>Parol<input name="password" type="password" placeholder="Kamida 8 ta belgi" autoComplete={authMode==='register'?'new-password':'current-password'} minLength={8} required/></label>
          {authMode==='register'&&<label>Parolni takrorlang<input name="passwordConfirm" type="password" placeholder="Parolni qayta kiriting" autoComplete="new-password" minLength={8} required/></label>}
          <button className="auth-submit" type="submit">{authMode==='register'?'Demo profil yaratish':'Demo profilga kirish'} <ArrowUpRight size={17}/></button>
        </form>
        {authMessage&&<div className="auth-message" role="status">{authMessage}</div>}
        <div className="auth-notice"><ShieldCheck size={16}/><span>Demo rejimi: parol serverda tekshirilmaydi va saqlanmaydi. Profil va xizmatlar faqat shu brauzerda saqlanadi. Haqiqiy hisoblar uchun xavfsiz backend va telefon tasdig‘i kerak.</span></div>
        <p className="auth-switch">{authMode==='register'?'Profilingiz bormi?':'Yangi foydalanuvchimisiz?'} <button type="button" onClick={()=>{setAuthMode(authMode==='register'?'login':'register');setAuthMessage('');}}>{authMode==='register'?'Kirish':'Ro‘yxatdan o‘tish'}</button></p>
      </section>
    </div>}

    {providerPanelOpen&&sessionUser?.role==='provider'&&<div className="provider-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setProviderPanelOpen(false);}}>
      <section className="provider-modal" role="dialog" aria-modal="true" aria-labelledby="provider-title">
        <button className="auth-close" type="button" onClick={()=>setProviderPanelOpen(false)} aria-label="Kabinetni yopish"><X size={19}/></button>
        <div className="provider-kicker"><LayoutDashboard size={16}/> XIZMAT TAQDIM ETUVCHI KABINETI</div>
        <h2 id="provider-title">{sessionUser.businessName}</h2>
        <p className="provider-subtitle">{sessionUser.fullName} · {sessionUser.phone}</p>
        <div className="provider-stats">
          <div><b>{myListings.length}</b><span>Qo‘shilgan xizmat</span></div>
          <div><b>{myListings.length}</b><span>Demo katalogdagi yozuv</span></div>
        </div>
        <div className="provider-section-head">
          <div><b>Mening xizmatlarim</b><span>Har bir xizmat alohida ko‘rsatiladi.</span></div>
          <button className="add-place-btn" type="button" onClick={()=>{setServiceCoords(null);setServiceMessage('');setServiceFormOpen(true);}}><Plus size={16}/> Yangi xizmat</button>
        </div>
        <div className="provider-list">
          {myListings.length===0
            ? <div className="provider-empty"><ClipboardList size={28}/><b>Hali xizmat qo‘shilmagan</b><span>Birinchi xizmatingizni qo‘shish uchun “Yangi xizmat” tugmasini bosing.</span></div>
            : myListings.map(item=><div className="provider-listing" key={item.id}>
                <div className={'place-icon '+item.category}>{item.category==='fuel'?<Fuel/>:item.category==='service'?<Wrench/>:<Droplets/>}</div>
                <div className="provider-listing-info"><b>{item.name}</b><span>{item.type} · {item.address}</span><strong>{Number(item.price).toLocaleString('uz-UZ')} {item.priceUnit}</strong><small>Tekshirilmagan demo e’loni</small></div>
                <button type="button" className="delete-listing-btn" onClick={()=>deleteListing(item.id)} title="Xizmatni o‘chirish" aria-label="Xizmatni o‘chirish"><Trash2 size={16}/></button>
              </div>)}
        </div>
        <div className="provider-notice"><ShieldCheck size={16}/><span>Hozircha xizmatlaringiz shu brauzerda saqlanadi. Boshqa foydalanuvchilarga bir vaqtda ko‘rsatish uchun server bazasi va moderatsiya kerak.</span></div>
        <div className="provider-footer-actions"><button className="cancel-add-btn" type="button" onClick={()=>setProviderPanelOpen(false)}>Kabinetni yopish</button><button className="login-btn signout-btn" type="button" onClick={signOut}><LogOut size={15}/> Chiqish</button></div>
      </section>
    </div>}

    {serviceFormOpen&&sessionUser?.role==='provider'&&<div className="add-place-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setServiceFormOpen(false);}}>
      <section className="add-place-modal" role="dialog" aria-modal="true" aria-labelledby="service-form-title">
        <button className="auth-close" type="button" onClick={()=>setServiceFormOpen(false)} aria-label="Oynani yopish"><X size={19}/></button>
        <div className="eyebrow">TAQDIM ETUVCHI KABINETI</div>
        <h2 id="service-form-title">Yangi xizmat qo‘shish</h2>
        <p className="add-place-intro">{sessionUser.businessName} uchun yangi xizmat ma’lumotlarini kiriting.</p>
        <form className="add-place-form" onSubmit={handleServiceSubmit}>
          <label>Xizmat turi
            <select name="category" defaultValue="service"><option value="fuel">AYOQSH / yoqilg‘i</option><option value="service">Avtoservis</option><option value="wash">Avtoyuvish</option></select>
          </label>
          <label>Xizmat nomi
            <input name="serviceName" type="text" placeholder="Masalan, Dvigatel moyini almashtirish" maxLength="90" required/>
          </label>
          <div className="add-place-fields">
            <label>Narxi
              <input name="price" type="number" min="1" step="1" placeholder="Masalan, 150000" required/>
            </label>
            <label>Narx birligi
              <select name="priceUnit"><option value="so‘m/xizmat">so‘m / xizmat</option><option value="so‘m/litr">so‘m / litr</option><option value="so‘m/dona">so‘m / dona</option><option value="so‘m">so‘m</option></select>
            </label>
          </div>
          <label>Xizmat ko‘rsatish manzili
            <input name="address" type="text" defaultValue={sessionUser.businessAddress} placeholder="Ko‘cha, mo‘ljal, Termiz" maxLength="150" required/>
          </label>
          <div className="add-place-fields">
            <label>Aloqa telefoni
              <input name="phone" type="tel" defaultValue={sessionUser.phone} placeholder="+998 90 123 45 67" pattern="[+0-9 ()-]{9,20}" required/>
            </label>
            <label>Ish vaqti
              <input name="hours" type="text" placeholder="08:00–22:00 yoki 24/7" maxLength="35" required/>
            </label>
          </div>
          <MapPicker coords={serviceCoords} onPick={setServiceCoords} onLocate={useCurrentLocation}/>
          <label>Qo‘shimcha ma’lumot
            <textarea name="detail" rows="2" maxLength="350" placeholder="Xizmat tavsifi, shartlar yoki qo‘shimcha ma’lumot..."/>
          </label>
          {serviceMessage&&<div className="add-form-error" role="alert">{serviceMessage}</div>}
          <div className="add-place-notice"><ShieldCheck size={16}/><span>Xizmat demo katalogga qo‘shiladi va shu brauzerdagi umumiy ro‘yxatda chiqadi. Hozircha boshqa qurilmalar bilan sinxronlanmaydi.</span></div>
          <div className="add-place-actions">
            <button type="button" className="cancel-add-btn" onClick={()=>setServiceFormOpen(false)}>Bekor qilish</button>
            <button type="submit" className="auth-submit"><Plus size={17}/> Xizmatni saqlash</button>
          </div>
        </form>
      </section>
    </div>}
  </div>;
}

export default App;
