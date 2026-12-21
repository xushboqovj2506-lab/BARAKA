import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import {
  Search, MapPin, Fuel, Wrench, Droplets, SlidersHorizontal, Navigation,
  Clock3, Phone, ArrowUpRight, Menu, X, UserPlus, LogIn, ShieldCheck,
  Plus, LocateFixed
} from 'lucide-react';

const STORAGE_KEY = 'baraka.userPlaces.v1';

const places = [
  { id:1, name:'Surxon Petrol', type:'AYOQSH', category:'fuel', address:'Termiz shahri, M-39 yo‘li', lat:37.2242, lng:67.2783, price:10800, fuel:'AI-92', hours:'24/7', phone:'+998 90 000 00 01', detail:'Yoqilg‘i quyish shoxobchasi. Narxlar namunaviy ma’lumot sifatida kiritilgan.' },
  { id:2, name:'Termiz Avto Servis', type:'Avtoservis', category:'service', address:'Termiz shahri, Alisher Navoiy ko‘chasi', lat:37.2268, lng:67.2700, hours:'09:00–19:00', phone:'+998 90 000 00 02', detail:'Yengil avtomobillar uchun texnik ko‘rik va ta’mirlash.' },
  { id:3, name:'Baraka Avtoyuvish', type:'Avtoyuvish', category:'wash', address:'Termiz shahri, markaziy hudud', lat:37.2185, lng:67.2650, hours:'08:00–22:00', phone:'+998 90 000 00 03', detail:'Kompleks avtomobil yuvish xizmati.' },
  { id:4, name:'Oltin Yo‘l AYOQSH', type:'AYOQSH', category:'fuel', address:'Termiz shahri, Do‘stlik ko‘chasi', lat:37.2310, lng:67.2910, price:11000, fuel:'AI-95', hours:'24/7', phone:'+998 90 000 00 04', detail:'Yoqilg‘i quyish shoxobchasi. Narxlar namunaviy ma’lumot sifatida kiritilgan.' }
];

const icon = L.divIcon({ className:'map-pin', html:'<span></span>', iconSize:[22,22], iconAnchor:[11,11] });

function MapClickPicker({ onPick }) {
  useMapEvents({
    click(event) {
      onPick({ lat:event.latlng.lat, lng:event.latlng.lng });
    }
  });
  return null;
}

function readSavedPlaces() {
  if (typeof window === 'undefined') return [];
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed.filter(p =>
      p && p.id && p.name && p.category && Number.isFinite(Number(p.lat)) && Number.isFinite(Number(p.lng))
    ) : [];
  } catch {
    return [];
  }
}

function App() {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('all');
  const [sort,setSort] = useState('name');
  const [selected,setSelected] = useState(null);
  const [menuOpen,setMenuOpen] = useState(false);
  const [authOpen,setAuthOpen] = useState(false);
  const [authMode,setAuthMode] = useState('register');
  const [authMessage,setAuthMessage] = useState('');
  const [savedPlaces,setSavedPlaces] = useState(readSavedPlaces);
  const [addOpen,setAddOpen] = useState(false);
  const [newPlaceCategory,setNewPlaceCategory] = useState('fuel');
  const [newPlaceCoords,setNewPlaceCoords] = useState(null);
  const [addMessage,setAddMessage] = useState('');
  const [addSuccess,setAddSuccess] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPlaces));
    } catch {
      setAddMessage('Brauzer xotirasiga saqlab bo‘lmadi. Brauzer sozlamalarini tekshiring.');
    }
  }, [savedPlaces]);

  const allPlaces = useMemo(() => [...places, ...savedPlaces], [savedPlaces]);
  const filtered = useMemo(
    () => allPlaces
      .filter(p => (category==='all'||p.category===category) && (p.name+' '+p.type+' '+p.address).toLowerCase().includes(query.toLowerCase()))
      .sort((a,b)=>sort==='price'?(a.price??Infinity)-(b.price??Infinity):a.name.localeCompare(b.name)),
    [allPlaces,query,category,sort]
  );

  const categories = [
    {id:'all',label:'Barchasi',icon:SlidersHorizontal},
    {id:'fuel',label:'AYOQSH',icon:Fuel},
    {id:'service',label:'Avtoservis',icon:Wrench},
    {id:'wash',label:'Avtoyuvish',icon:Droplets}
  ];

  const openAuth = (mode='register') => {
    setAuthMode(mode);
    setAuthMessage('');
    setAuthOpen(true);
    setMenuOpen(false);
  };

  const handleAuthSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get('password') || '');
    const passwordConfirm = String(form.get('passwordConfirm') || '');

    if (authMode === 'register' && password !== passwordConfirm) {
      setAuthMessage('Parollar bir-biriga mos kelmadi. Iltimos, qayta tekshiring.');
      return;
    }

    setAuthMessage(
      'Bu hozircha demo interfeys. Ma’lumotlaringiz yuborilmadi va akkaunt yaratilmadi. Haqiqiy ro‘yxatdan o‘tish uchun server, telefon tasdig‘i va xavfsiz autentifikatsiya ulanishi kerak.'
    );
  };

  const openAddPlace = () => {
    setNewPlaceCategory('fuel');
    setNewPlaceCoords(null);
    setAddMessage('');
    setAddSuccess('');
    setAddOpen(true);
    setMenuOpen(false);
  };

  const closeAddPlace = () => {
    setAddOpen(false);
    setAddMessage('');
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setAddMessage('Bu brauzer joylashuvni aniqlashni qo‘llab-quvvatlamaydi. Xaritadan nuqtani tanlang.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      position => {
        setNewPlaceCoords({ lat:position.coords.latitude, lng:position.coords.longitude });
        setAddMessage('');
      },
      () => setAddMessage('Joylashuv olinmadi. Brauzerda geolokatsiyaga ruxsat bering yoki xaritadan nuqtani tanlang.'),
      { enableHighAccuracy:true, timeout:10000, maximumAge:60000 }
    );
  };

  const handleAddPlaceSubmit = (event) => {
    event.preventDefault();
    setAddMessage('');
    if (!newPlaceCoords) {
      setAddMessage('Davom etish uchun xaritani bosib shoxobcha joylashuvini belgilang.');
      return;
    }

    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const address = String(form.get('address') || '').trim();
    const phone = String(form.get('phone') || '').trim();
    const hours = String(form.get('hours') || '').trim();
    const detail = String(form.get('detail') || '').trim();
    const price = Number(form.get('price'));
    const fuel = String(form.get('fuel') || 'AI-92');
    const typeByCategory = { fuel:'AYOQSH', service:'Avtoservis', wash:'Avtoyuvish' };

    if (!name || !address || !phone || !hours) {
      setAddMessage('Iltimos, majburiy maydonlarni to‘ldiring.');
      return;
    }
    if (newPlaceCategory === 'fuel' && (!Number.isFinite(price) || price <= 0)) {
      setAddMessage('AYOQSH uchun yoqilg‘i narxini to‘g‘ri kiriting.');
      return;
    }

    const newPlace = {
      id: 'user-' + Date.now(),
      name,
      type: typeByCategory[newPlaceCategory],
      category: newPlaceCategory,
      address,
      phone,
      hours,
      lat: newPlaceCoords.lat,
      lng: newPlaceCoords.lng,
      detail: detail || 'Foydalanuvchi tomonidan kiritilgan ma’lumot.',
      isUserAdded: true,
      verificationStatus: 'pending',
      ...(newPlaceCategory === 'fuel' ? { price, fuel } : {})
    };

    setSavedPlaces(current => [...current, newPlace]);
    setCategory('all');
    setQuery('');
    setSort('name');
    setSelected(newPlace);
    setAddSuccess(name + ' shoxobchasi ushbu brauzerda saqlandi.');
    closeAddPlace();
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
        <button className="login-btn" type="button" onClick={()=>openAuth('login')}><LogIn size={16}/> Kirish</button>
        <button className="header-cta" type="button" onClick={()=>openAuth('register')}><UserPlus size={16}/> Ro‘yxatdan o‘tish</button>
      </div>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menyuni ochish">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    {menuOpen&&<div className="mobile-nav">
      <a href="#services" onClick={()=>setMenuOpen(false)}>Xizmatlar</a>
      <a href="#map" onClick={()=>setMenuOpen(false)}>Xarita</a>
      <a href="#about" onClick={()=>setMenuOpen(false)}>Loyiha haqida</a>
      <button type="button" onClick={()=>openAuth('login')}><LogIn size={16}/> Kirish</button>
      <button className="mobile-register" type="button" onClick={()=>openAuth('register')}><UserPlus size={16}/> Ro‘yxatdan o‘tish</button>
    </div>}

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span/> TERMIZ UCHUN YANGI QULAYLIK</div>
          <h1>Yo‘lingizda kerakli<br/><em>xizmat — BARAKA.</em></h1>
          <p>Yaqin atrofdagi AYOQSH, avtoservis va avtoyuvish shoxobchalarini bir joydan toping.</p>
          <div className="hero-buttons">
            <a className="primary-btn" href="#services">Xizmatlarni ko‘rish <ArrowUpRight size={17}/></a>
            <button className="secondary-btn" type="button" onClick={()=>openAuth('register')}><UserPlus size={16}/> Hisob yaratish</button>
          </div>
          <div className="hero-stats">
            <div><b>3</b><span>Xizmat turi</span></div>
            <div><b>Termiz</b><span>Asosiy hudud</span></div>
            <div><b>24/7</b><span>Qulay qidiruv</span></div>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-one"/>
          <div className="orbit orbit-two"/>
          <div className="road-card">
            <div className="road-top"><span>BARAKA MAP</span><MapPin size={17}/></div>
            <div className="road-lines"><i/><i/><i/></div>
            <div className="road-pin pin-a"><Fuel size={17}/></div>
            <div className="road-pin pin-b"><Wrench size={17}/></div>
            <div className="road-pin pin-c"><Droplets size={17}/></div>
            <div className="road-label">TERMIZ · UZBEKISTAN</div>
          </div>
          <div className="floating-note"><span className="live-dot"/> Xizmatlarni tez toping</div>
          <div className="glass-chip"><ShieldCheck size={15}/> Qulay va ishonchli qidiruv</div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="section-heading">
          <div><div className="eyebrow">QIDIRUV VA TANLOV</div><h2>Kerakli xizmatni toping</h2></div>
          <div className="section-actions">
            <span className="result-count">{filtered.length} ta natija</span>
            <button className="add-place-btn" type="button" onClick={openAddPlace}><Plus size={17}/> Yangi shoxobcha qo‘shish</button>
          </div>
        </div>
        {addSuccess&&<div className="add-success" role="status">{addSuccess} Boshqa qurilmalarda hali ko‘rinmaydi.</div>}
        <div className="search-row">
          <div className="search-box"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Xizmat yoki manzil qidiring" aria-label="Xizmat yoki manzil qidiring"/></div>
          <label className="sort-box"><SlidersHorizontal size={17}/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Saralash"><option value="name">Nomi bo‘yicha</option><option value="price">Narxi bo‘yicha</option></select></label>
        </div>
        <div className="category-tabs">{categories.map(c=><button key={c.id} className={category===c.id?'active':''} onClick={()=>setCategory(c.id)}><c.icon size={16}/>{c.label}</button>)}</div>

        <div className="content-grid">
          <div className="place-list">
            {filtered.map((p,index)=><article style={{'--item-index':index}} className={'place-card '+(selected?.id===p.id?'chosen':'')} key={p.id} onClick={()=>setSelected(p)}>
              <div className={'place-icon '+p.category}>{p.category==='fuel'?<Fuel/>:p.category==='service'?<Wrench/>:<Droplets/>}</div>
              <div className="place-info">
                <div className="place-title"><h3>{p.name}</h3><span>{p.type}</span>{p.isUserAdded&&<span className="submitted-badge">Siz qo‘shdingiz</span>}</div>
                <p><MapPin size={14}/>{p.address}</p>
                <div className="place-meta"><span><Clock3 size={13}/>{p.hours}</span>{p.price&&<b>{p.price.toLocaleString('uz-UZ')} so‘m / litr</b>}</div>
              </div>
              <button className="arrow-btn" aria-label={p.name+' tafsilotlari'} onClick={e=>{e.stopPropagation();setSelected(p)}}><ArrowUpRight size={17}/></button>
            </article>)}
            {filtered.length===0&&<div className="empty-state">Mos xizmat topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</div>}
          </div>

          <div id="map" className="map-panel">
            <div className="map-heading"><div><b>Termiz xaritasi</b><span>Joylashuvlar namunaviy</span></div><Navigation size={18}/></div>
            <MapContainer center={[37.224,67.278]} zoom={13} scrollWheelZoom={false} zoomControl={true}>
              <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
              {filtered.map(p=><Marker key={p.id} position={[Number(p.lat),Number(p.lng)]} icon={icon} eventHandlers={{click:()=>setSelected(p)}}>
                <Popup><b>{p.name}</b><br/>{p.address}</Popup>
              </Marker>)}
            </MapContainer>
            {selected&&<div className="map-selection"><b>{selected.name}</b><span>{selected.address}</span><button onClick={()=>setSelected(null)}>Yopish</button></div>}
          </div>
        </div>
      </section>

      <section id="about" className="about-strip">
        <div><div className="eyebrow">BARAKA HAQIDA</div><h2>Haydovchilar uchun<br/>bitta qulay manzil.</h2></div>
        <p>BARAKA — Termiz haydovchilariga xizmat ko‘rsatish nuqtalarini topish, ma’lumotlarni solishtirish va yo‘lga qulay reja tuzishda yordam beruvchi raqamli platforma.</p>
      </section>
    </main>

    <footer>
      <a className="brand" href="#"><span className="brand-mark">B</span><span>BARAKA<small>TERMIZ AVTO XIZMATLARI</small></span></a>
      <span>© 2026 BARAKA. Dastlabki demo versiya.</span>
      <button className="footer-auth" type="button" onClick={()=>openAuth('register')}>Ro‘yxatdan o‘tish <ArrowUpRight size={14}/></button>
      <span className="footer-note">Ma’lumotlar hozircha demo uchun.</span>
    </footer>

    {selected&&<div className="detail-drawer">
      <button className="drawer-close" onClick={()=>setSelected(null)} aria-label="Yopish"><X/></button>
      <div className="eyebrow">XIZMAT MA’LUMOTI</div>
      <h2>{selected.name}</h2>
      <p><MapPin size={15}/>{selected.address}</p>
      <p><Clock3 size={15}/>{selected.hours}</p>
      {selected.price&&<p><Fuel size={15}/>{selected.fuel}: {selected.price.toLocaleString('uz-UZ')} so‘m/litr</p>}
      <p>{selected.detail}</p>
      {selected.isUserAdded&&<p className="pending-note">Bu yozuv faqat ushbu brauzerda saqlangan; tasdiqlash va umumiy bazaga chiqarish uchun server kerak.</p>}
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
          <div className="eyebrow">{authMode==='register'?'YANGI FOYDALANUVCHI':'XUSH KELIBSIZ'}</div>
          <h2 id="auth-title">{authMode==='register'?'BARAKA’ga qo‘shiling':'Hisobingizga kiring'}</h2>
          <p>{authMode==='register'?'Xizmatlarni saqlash va shaxsiy profilingizdan foydalanish uchun hisob yarating.':'BARAKA profilingizga kirish ma’lumotlarini kiriting.'}</p>
        </div>
        <form className="auth-form" onSubmit={handleAuthSubmit}>
          {authMode==='register'&&<label>Ism va familiya<input name="fullName" type="text" placeholder="Masalan, Ali Valiyev" autoComplete="name" required/></label>}
          <label>Telefon raqami<input name="phone" type="tel" placeholder="+998 90 123 45 67" autoComplete="tel" pattern="[+0-9 ()-]{9,20}" required/></label>
          <label>Parol<input name="password" type="password" placeholder="Kamida 8 ta belgi" autoComplete={authMode==='register'?'new-password':'current-password'} minLength={8} required/></label>
          {authMode==='register'&&<label>Parolni takrorlang<input name="passwordConfirm" type="password" placeholder="Parolni qayta kiriting" autoComplete="new-password" minLength={8} required/></label>}
          <button className="auth-submit" type="submit">{authMode==='register'?'Ro‘yxatdan o‘tish':'Kirish'} <ArrowUpRight size={17}/></button>
        </form>
        {authMessage&&<div className="auth-message" role="status">{authMessage}</div>}
        <div className="auth-notice"><ShieldCheck size={16}/><span>Demo rejimi: hozircha ma’lumotlar serverga yuborilmaydi. Haqiqiy akkauntlar uchun xavfsiz backend va telefon tasdig‘i ulanishi kerak.</span></div>
        <p className="auth-switch">{authMode==='register'?'Akkauntingiz bormi?':'Yangi foydalanuvchimisiz?'} <button type="button" onClick={()=>{setAuthMode(authMode==='register'?'login':'register');setAuthMessage('');}}>{authMode==='register'?'Kirish':'Ro‘yxatdan o‘tish'}</button></p>
      </section>
    </div>}

    {addOpen&&<div className="add-place-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)closeAddPlace();}}>
      <section className="add-place-modal" role="dialog" aria-modal="true" aria-labelledby="add-place-title">
        <button className="auth-close" type="button" onClick={closeAddPlace} aria-label="Oynani yopish"><X size={19}/></button>
        <div className="eyebrow">YANGI XIZMAT NUQTASI</div>
        <h2 id="add-place-title">Yangi shoxobcha qo‘shish</h2>
        <p className="add-place-intro">Termizdagi AYOQSH, avtoservis yoki avtoyuvish ma’lumotlarini kiriting.</p>
        <form className="add-place-form" onSubmit={handleAddPlaceSubmit}>
          <label>Shoxobcha turi
            <select name="category" value={newPlaceCategory} onChange={e=>setNewPlaceCategory(e.target.value)}>
              <option value="fuel">AYOQSH</option>
              <option value="service">Avtoservis</option>
              <option value="wash">Avtoyuvish</option>
            </select>
          </label>
          <label>Shoxobcha nomi
            <input name="name" type="text" placeholder="Masalan, Termiz Petrol" maxLength={70} required/>
          </label>
          <label>Manzil
            <input name="address" type="text" placeholder="Ko‘cha, mo‘ljal, Termiz" maxLength={140} required/>
          </label>
          <div className="add-place-fields">
            <label>Telefon raqami
              <input name="phone" type="tel" placeholder="+998 90 123 45 67" pattern="[+0-9 ()-]{9,20}" required/>
            </label>
            <label>Ish vaqti
              <input name="hours" type="text" placeholder="08:00–22:00 yoki 24/7" maxLength={35} required/>
            </label>
          </div>
          {newPlaceCategory==='fuel'&&<div className="add-place-fields">
            <label>Yoqilg‘i turi
              <select name="fuel"><option>AI-92</option><option>AI-95</option><option>AI-80</option><option>AI-98</option><option>Dizel</option><option>Metan</option><option>Propan</option></select>
            </label>
            <label>Narxi (so‘m/litr)
              <input name="price" type="number" min="1" step="1" placeholder="Masalan, 10800" required/>
            </label>
          </div>}
          <div className="location-picker-heading">
            <div><b>Shoxobcha joylashuvi</b><span>Xaritani bosib aniq nuqtani belgilang.</span></div>
            <button type="button" className="current-location-btn" onClick={useCurrentLocation}><LocateFixed size={15}/> Hozirgi joylashuv</button>
          </div>
          <div className="location-picker-map">
            <MapContainer center={[37.224,67.278]} zoom={13} scrollWheelZoom={true} zoomControl={true}>
              <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
              <MapClickPicker onPick={setNewPlaceCoords}/>
              {newPlaceCoords&&<Marker position={[newPlaceCoords.lat,newPlaceCoords.lng]} icon={icon}/>}
            </MapContainer>
          </div>
          <div className={'coordinates-status '+(newPlaceCoords?'is-set':'')}>
            {newPlaceCoords
              ? 'Tanlangan koordinatalar: ' + newPlaceCoords.lat.toFixed(5) + ', ' + newPlaceCoords.lng.toFixed(5)
              : 'Joylashuv hali tanlanmagan.'}
          </div>
          <label>Qo‘shimcha ma’lumot (ixtiyoriy)
            <textarea name="detail" rows="2" maxLength="300" placeholder="Xizmatlar, izoh yoki qo‘shimcha ma’lumot..."/>
          </label>
          {addMessage&&<div className="add-form-error" role="alert">{addMessage}</div>}
          <div className="add-place-notice"><ShieldCheck size={16}/><span>Hozircha ma’lumot faqat ushbu brauzerda saqlanadi. Bu umumiy BARAKA bazasiga yuborilmaydi va boshqa foydalanuvchilarga ko‘rinmaydi.</span></div>
          <div className="add-place-actions">
            <button type="button" className="cancel-add-btn" onClick={closeAddPlace}>Bekor qilish</button>
            <button type="submit" className="auth-submit"><Plus size={17}/> Shoxobchani saqlash</button>
          </div>
        </form>
      </section>
    </div>}
  </div>;
}
export default App;
