import { requireSupabase } from './supabase.js';

function throwIfError(result) {
  if(result.error) throw result.error;
  return result.data;
}

export async function signUpWithPhone({phone,password,metadata,captchaToken}) {
  const client=requireSupabase();
  return throwIfError(await client.auth.signUp({
    phone,
    password,
    options:{data:metadata,...(captchaToken?{captchaToken}:{})}
  }));
}

export async function signInWithPhone({phone,password,captchaToken}) {
  const client=requireSupabase();
  return throwIfError(await client.auth.signInWithPassword({
    phone,
    password,
    ...(captchaToken?{options:{captchaToken}}:{})
  }));
}

export async function requestLoginCode({phone,captchaToken}) {
  const client=requireSupabase();
  return throwIfError(await client.auth.signInWithOtp({
    phone,
    options:{shouldCreateUser:false,...(captchaToken?{captchaToken}:{})}
  }));
}

export async function verifyPhoneOtp({phone,token}) {
  const client=requireSupabase();
  return throwIfError(await client.auth.verifyOtp({phone,token,type:'sms'}));
}

export async function signOutFromSupabase() {
  const client=requireSupabase();
  return throwIfError(await client.auth.signOut());
}

export async function loadCurrentProfile(authUser) {
  const client=requireSupabase();
  if(!authUser?.id) throw new Error('Autentifikatsiya qilingan foydalanuvchi topilmadi.');
  const profile=throwIfError(await client
    .from('profiles')
    .select('id,full_name,phone,role,created_at')
    .eq('id',authUser.id)
    .single());

  let business=null;
  if(profile.role==='provider') {
    business=throwIfError(await client
      .from('businesses')
      .select('id,name,address,phone,status')
      .eq('owner_id',authUser.id)
      .maybeSingle());
  }

  return {
    id:profile.id,
    fullName:profile.full_name,
    phone:profile.phone||authUser.phone||'',
    role:profile.role,
    ...(business?{
      businessId:business.id,
      businessName:business.name,
      businessAddress:business.address,
      businessStatus:business.status
    }:{})
  };
}

export async function ensureProviderBusiness(authUser,profile) {
  if(profile.role!=='provider') return profile;
  const client=requireSupabase();
  const found=throwIfError(await client
    .from('businesses')
    .select('id,name,address,phone,status')
    .eq('owner_id',authUser.id)
    .maybeSingle());
  if(found) return {...profile,businessId:found.id,businessName:found.name,businessAddress:found.address,businessStatus:found.status};

  const metadata=authUser.user_metadata||{};
  const created=throwIfError(await client
    .from('businesses')
    .insert({
      owner_id:authUser.id,
      name:String(metadata.business_name||profile.fullName||'Yangi biznes').slice(0,100),
      address:String(metadata.business_address||'Termiz').slice(0,180),
      phone:authUser.phone||profile.phone,
      status:'pending'
    })
    .select('id,name,address,phone,status')
    .single());
  return {...profile,businessId:created.id,businessName:created.name,businessAddress:created.address,businessStatus:created.status};
}

export async function fetchPublicListings() {
  const client=requireSupabase();
  const rows=throwIfError(await client
    .from('listings')
    .select('*, businesses!inner(id,owner_id,name,status), branches(name)')
    .eq('review_status','approved')
    .eq('businesses.status','approved')
    .order('updated_at',{ascending:false})
    .limit(500));

  return (rows||[]).map(row=>({
    id:row.id,
    name:row.name,
    type:row.type,
    category:row.category,
    address:row.address,
    phone:row.phone,
    hours:row.hours,
    price:row.price,
    priceUnit:row.price_unit,
    lat:row.lat,
    lng:row.lng,
    detail:row.details,
    imageUrl:row.image_url,
    fuel:row.fuel_type,
    availability:row.availability,
    stockStatus:row.stock_status,
    productGroup:row.product_group,
    productBrand:row.product_brand,
    productCompatibility:row.product_compatibility,
    productCode:row.product_code,
    promotion:row.promotion,
    promoCode:row.promo_code,
    queueMinutes:row.queue_minutes,
    priceUpdatedAt:row.price_updated_at||row.updated_at,
    providerName:row.businesses?.name,
    ownerId:row.businesses?.owner_id,
    businessId:row.business_id,
    branchName:row.branches?.name,
    reviewStatus:row.review_status,
    verified:true,
    isProviderAdded:true
  }));
}

export async function saveProviderListing(profile,listing) {
  const client=requireSupabase();
  if(!profile?.id || !profile?.businessId) throw new Error('Biznes profilingiz topilmadi yoki hali tasdiqlanmagan.');
  const branchLookup=throwIfError(await client
    .from('branches')
    .select('id,name')
    .eq('business_id',profile.businessId)
    .eq('address',listing.address)
    .maybeSingle());
  let branchId=branchLookup?.id;
  if(!branchId) {
    const branch=throwIfError(await client
      .from('branches')
      .insert({
        business_id:profile.businessId,
        name:listing.branchName||'Asosiy filial',
        address:listing.address,
        phone:listing.phone,
        hours:listing.hours,
        lat:listing.lat,
        lng:listing.lng
      })
      .select('id')
      .single());
    branchId=branch.id;
  } else if(listing.branchName && listing.branchName!==branchLookup.name) {
    throwIfError(await client.from('branches').update({name:listing.branchName}).eq('id',branchId));
  }

  const payload={
    business_id:profile.businessId,
    branch_id:branchId,
    created_by:profile.id,
    name:listing.name,
    type:listing.type,
    category:listing.category,
    address:listing.address,
    phone:listing.phone,
    hours:listing.hours,
    price:listing.price,
    price_unit:listing.priceUnit,
    lat:listing.lat,
    lng:listing.lng,
    details:listing.detail,
    image_url:listing.imageUrl||null,
    fuel_type:listing.fuel||null,
    availability:listing.availability||null,
    stock_status:listing.stockStatus||null,
    product_group:listing.productGroup||null,
    product_brand:listing.productBrand||null,
    product_compatibility:listing.productCompatibility||null,
    product_code:listing.productCode||null,
    promotion:listing.promotion||null,
    promo_code:listing.promoCode||null,
    queue_minutes:listing.queueMinutes||0
  };
  const saved=listing.id && !String(listing.id).startsWith('provider-')
    ? throwIfError(await client.from('listings').update(payload).eq('id',listing.id).select('id,review_status,verified,price_updated_at').single())
    : throwIfError(await client.from('listings').insert(payload).select('id,review_status,verified,price_updated_at').single());
  return {...listing,id:saved.id,ownerId:profile.id,businessId:profile.businessId,reviewStatus:saved.review_status,verified:saved.verified,priceUpdatedAt:saved.price_updated_at,isProviderAdded:true};
}

// Price, stock and queue changes keep an approved listing online (migration 202612230003).
export async function updateListingStatus(listing,{price,status,queueMinutes}) {
  const client=requireSupabase();
  const stock=listing.category==='fuel'?{availability:status}:listing.category==='parts'?{stock_status:status}:{};
  const saved=throwIfError(await client.from('listings')
    .update({price,queue_minutes:queueMinutes,price_updated_at:new Date().toISOString(),...stock})
    .eq('id',listing.id)
    .select('review_status,verified,price_updated_at')
    .single());
  return {reviewStatus:saved.review_status,verified:saved.verified,priceUpdatedAt:saved.price_updated_at};
}

export async function deleteProviderListing(id) {
  const client=requireSupabase();
  throwIfError(await client.from('listings').delete().eq('id',id));
}

export async function createBookingForListing({listing,user,scheduledAt,note}) {
  const client=requireSupabase();
  return throwIfError(await client.from('bookings').insert({
    listing_id:listing.id,
    customer_id:user.id,
    provider_id:listing.ownerId,
    customer_name:user.fullName,
    customer_phone:user.phone,
    scheduled_at:scheduledAt,
    note:note||'',
    status:'new'
  }).select('*').single());
}

export async function createReviewForListing({listing,user,rating,message}) {
  const client=requireSupabase();
  return throwIfError(await client.from('reviews').insert({
    listing_id:listing.id,
    customer_id:user.id,
    rating,
    message:message||'',
    moderation_status:'pending'
  }).select('*').single());
}

export async function createHelpRequestForUser({user,phone,type,address,note,location}) {
  const client=requireSupabase();
  return throwIfError(await client.from('help_requests').insert({
    customer_id:user.id,
    phone,
    help_type:type,
    address,
    note,
    lat:location?.lat??null,
    lng:location?.lng??null
  }).select('*').single());
}

export async function createReportForUser({user,listing,reason,note}) {
  const client=requireSupabase();
  return throwIfError(await client.from('reports').insert({
    reporter_id:user?.id,
    listing_id:listing?.isDemo ? null : listing?.id||null,
    reason,
    details:[listing?.name||'',note||''].filter(Boolean).join(' — ')
  }).select('*').single());
}

export async function sendUserNotification({userId,title,message}) {
  const client=requireSupabase();
  if(!userId) return null;
  return throwIfError(await client.from('notifications').insert({
    user_id:userId,
    title,
    body:message
  }).select('*').single());
}

export async function fetchUserBookings(userId,role='consumer') {
  const client=requireSupabase();
  const column=role==='provider'?'provider_id':'customer_id';
  return throwIfError(await client.from('bookings').select('*, listings(name)').eq(column,userId).order('created_at',{ascending:false}).limit(200));
}

export async function updateBookingStatus(id,status) {
  const client=requireSupabase();
  return throwIfError(await client.from('bookings').update({status}).eq('id',id).select('*').single());
}

export async function fetchUserNotifications(userId) {
  const client=requireSupabase();
  return throwIfError(await client.from('notifications').select('*').eq('user_id',userId).order('created_at',{ascending:false}).limit(60));
}

export async function uploadListingImage(file,userId) {
  const client=requireSupabase();
  if(!file || !userId) throw new Error('Rasm yoki foydalanuvchi aniqlanmadi.');
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)) throw new Error('Faqat JPG, PNG yoki WEBP rasm yuklash mumkin.');
  if(file.size>5*1024*1024) throw new Error('Rasm hajmi 5 MB dan oshmasligi kerak.');
  const extension=file.type==='image/png'?'png':file.type==='image/webp'?'webp':'jpg';
  const path=userId+'/'+crypto.randomUUID()+'.'+extension;
  throwIfError(await client.storage.from('listing-images').upload(path,file,{contentType:file.type,upsert:false}));
  const {data}=client.storage.from('listing-images').getPublicUrl(path);
  return data.publicUrl;
}


export async function fetchProviderListings(userId) {
  const client=requireSupabase();
  const rows=throwIfError(await client
    .from('listings')
    .select('*, businesses!inner(id,owner_id,name,status), branches(name)')
    .eq('businesses.owner_id',userId)
    .order('updated_at',{ascending:false})
    .limit(500));
  return (rows||[]).map(row=>({
    id:row.id,name:row.name,type:row.type,category:row.category,address:row.address,
    phone:row.phone,hours:row.hours,price:row.price,priceUnit:row.price_unit,
    lat:row.lat,lng:row.lng,detail:row.details,imageUrl:row.image_url,
    fuel:row.fuel_type,availability:row.availability,stockStatus:row.stock_status,
    productGroup:row.product_group,productBrand:row.product_brand,
    productCompatibility:row.product_compatibility,productCode:row.product_code,
    promotion:row.promotion,promoCode:row.promo_code,queueMinutes:row.queue_minutes,
    priceUpdatedAt:row.price_updated_at||row.updated_at,
    providerName:row.businesses?.name,ownerId:row.businesses?.owner_id,
    businessId:row.business_id,branchName:row.branches?.name,
    reviewStatus:row.review_status,verified:row.verified,isProviderAdded:true
  }));
}

export async function fetchPublicReviews(listingIds=[],userId=null) {
  const client=requireSupabase();
  if(!listingIds.length) return [];
  // The ids travel in the URL, so ask in groups to stay under URL length limits.
  const groups=[];
  for(let start=0;start<listingIds.length;start+=100) groups.push(listingIds.slice(start,start+100));
  const pages=await Promise.all(groups.map(async ids=>{
    const query=client
      .from('reviews')
      .select('id,listing_id,customer_id,rating,message,moderation_status,created_at')
      .in('listing_id',ids);
    const visible=userId
      ? query.or('moderation_status.eq.approved,customer_id.eq.'+userId)
      : query.eq('moderation_status','approved');
    return throwIfError(await visible.order('created_at',{ascending:false}).limit(1000));
  }));
  return pages.flat();
}

export async function fetchFavoritesForUser(userId) {
  const client=requireSupabase();
  const rows=throwIfError(await client.from('favorites').select('listing_id').eq('user_id',userId));
  return (rows||[]).map(row=>String(row.listing_id));
}

export async function saveFavoriteForUser(userId,listingId,enabled) {
  const client=requireSupabase();
  if(enabled) {
    return throwIfError(await client.from('favorites').upsert({user_id:userId,listing_id:listingId},{onConflict:'user_id,listing_id'}));
  }
  return throwIfError(await client.from('favorites').delete().eq('user_id',userId).eq('listing_id',listingId));
}

export async function markNotificationsRead(userId) {
  const client=requireSupabase();
  return throwIfError(await client.from('notifications').update({read_at:new Date().toISOString()}).eq('user_id',userId).is('read_at',null));
}

export async function updateListingModeration(id,approved) {
  const client=requireSupabase();
  return throwIfError(await client.from('listings').update({review_status:approved?'approved':'rejected',verified:approved}).eq('id',id).select('*').single());
}

export async function updateReviewModeration(id,approved) {
  const client=requireSupabase();
  return throwIfError(await client.from('reviews').update({moderation_status:approved?'approved':'rejected'}).eq('id',id).select('*').single());
}


export async function fetchAdminListings() {
  const client=requireSupabase();
  return throwIfError(await client
    .from('listings')
    .select('*, businesses!inner(id,owner_id,name,status), branches(name)')
    .neq('review_status','approved')
    .order('created_at',{ascending: false})
    .limit(500));
}

export async function fetchAdminReviews() {
  const client=requireSupabase();
  return throwIfError(await client
    .from('reviews')
    .select('*, listings(name)')
    .neq('moderation_status','approved')
    .order('created_at',{ascending:false})
    .limit(500));
}

export async function fetchAdminReports() {
  const client=requireSupabase();
  return throwIfError(await client
    .from('reports')
    .select('*, listings(name)')
    .eq('status','new')
    .order('created_at',{ascending:false})
    .limit(500));
}

export async function updateReportStatus(id,status) {
  const client=requireSupabase();
  return throwIfError(await client.from('reports').update({status}).eq('id',id).select('*').single());
}


export async function fetchAdminBusinesses() {
  const client=requireSupabase();
  return throwIfError(await client
    .from('businesses')
    .select('id,owner_id,name,address,phone,status,created_at')
    .neq('status','approved')
    .order('created_at',{ascending:false})
    .limit(300));
}

export async function updateBusinessModeration(id,approved) {
  const client=requireSupabase();
  return throwIfError(await client
    .from('businesses')
    .update({status:approved?'approved':'rejected'})
    .eq('id',id)
    .select('id,status')
    .single());
}


export async function fetchAdminHelpRequests() {
  const client=requireSupabase();
  return throwIfError(await client
    .from('help_requests')
    .select('id,customer_id,phone,help_type,address,note,lat,lng,status,created_at')
    .order('created_at',{ascending:false})
    .limit(500));
}

export async function updateHelpRequestStatus(id,status) {
  const client=requireSupabase();
  return throwIfError(await client
    .from('help_requests')
    .update({status})
    .eq('id',id)
    .select('*')
    .single());
}
