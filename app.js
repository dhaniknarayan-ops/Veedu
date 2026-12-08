(() => {
'use strict';
const F = window.FF;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const store = {get(k, d){try{const v = localStorage.getItem(k); return v ? JSON.parse(v) : d}catch(e){return d}}, set(k, v){try{localStorage.setItem(k, JSON.stringify(v))}catch(e){}}};

/* ---------- words, in English and Malayalam ---------- */
const W = {
en: {skip:'Skip to results', buy:'Buy', rent:'Rent', maplabel:'Map of homes. The list beside it shows the same homes.', wholecity:'Whole city',
  tagline:'', satellite:'Satellite', streets:'Street map', cityline:'{c} · {n} {what}', w_soc:'societies to buy', w_flat:'flats to rent', yoursearch:'Your search', find:'Find', findph:'Society, builder or area',
  bedrooms:'Bedrooms', price:'Price', rentpm:'Rent a month', from:'From', upto:'Up to', minsize:'At least', near:'Near', anywhere:'Anywhere in the city',
  kmlabel:'Distance in km', within:'within {n} km', readyonly:'Ready to move in', furnishing:'Furnishing', any:'Any',
  F:'Fully furnished', S:'Semi furnished', U:'Unfurnished', Fnone:'Furnishing not stated',
  showcheck:"Also show homes to check (a number you need isn't listed)", onlysaved:'Only my shortlist',
  fits:'Fits you', check:'Check', nofit:"Doesn't fit", sortby:'Sort', reset:'Clear',
  s_fit:'Best fit first', s_low:'Lowest price first', s_high:'Highest price first', s_lowr:'Lowest rent first', s_highr:'Highest rent first', s_near:'Nearest first', s_name:'Name A–Z', s_new:'Recently updated',
  csv:'Download these results (CSV)', share:'Copy link to my shortlist', abouth:'About Veedu and its data',
  about:'<p><b>Buy</b> shows apartment societies; <b>Rent</b> shows single flats listed for rent. A home <b>fits you</b> when every number your search needs is listed and passes. <b>Check</b> means nothing fails but a number you need (say, the price of a 3 BHK) isn\'t listed, so ask the builder. Veedu never guesses a number.</p><p>Prices, sizes and rents were copied in {d} from public listing pages, mostly Housing.com. Every home links to its page. Prices change and flats get let, so confirm before you act. Pins mark the area, not the exact building.</p>',
  any_size:'Any size', any_price:'Any', socfit:'societies fit you', flatfit:'flats fit you', tocheck:'{n} to check', inCity:'{n} in {c}',
  hide:'Hide list', show:'Show search and list', more:'Show {n} more', none:'Nothing here.', none_mine:'Save homes with the ☆ button to build a shortlist.', none_try:'Try a wider budget or fewer bedrooms.',
  why_check:'Check: ', why_no:'No: ', back:'← All results', save:'☆ Shortlist', saved:'★ Shortlisted', by:'by',
  por:'Price on request', status:'Status', R:'Ready to move', Ust:'Under construction', notlisted:'Not listed', rate:'Average rate', sizes:'Home sizes', rera:'RERA',
  homes:'Homes here', type:'Type', size:'Size', dash:'“—” means the source page didn\'t print it. Sizes are as listed, usually built-up area.',
  vs:'Against your search', src:'See where these numbers come from ↗', moreabout:'Look further', rentshere:'Flats for rent here ↗', maps:'Google Maps ↗', dir:'Directions ↗',
  dists:'How far', distnote:'Straight line from the area; the road is longer.', deposit:'Deposit', updated:'Updated on site', permonth:'a month',
  photos:'Photos and owner contact on Housing.com ↗', mightlet:'Listed in 2024–25; it may already be let. The searches below find newer flats.', similar:'Find similar',
  k_bed:'Bedrooms', k_budget:'Budget', k_rent:'Rent', k_size:'Size', k_ready:'Ready', k_furn:'Furnishing', k_dist:'Distance',
  t_conf_none:'Home types not listed', t_has:'Has {x}', t_inrange:'Listed price is in range', t_prices:'Listed {x}', t_whole:'Whole project {x}', t_noprice_proj:'Price for these homes not listed (project {x})', t_noprice:'Price not listed',
  t_bigenough:'Big enough', t_sizes:'Listed {x}', t_largest:'Largest home {x}', t_nosize:'Size of these homes not listed', t_ready:'Ready to move', t_uc:'Under construction', t_poss:', possession {x}', t_nostatus:'Status not listed',
  t_from:'{d} km from {p}', t_furnnone:'Furnishing not stated', copied:'Link copied. Anyone who opens it sees your shortlist.', needsave:'Shortlist something first with ☆ on its details.', dl:'Downloaded {n} rows.',
  mapfail:'Part of the map could not load, so some of the background may be blank. Homes, the list and search still work.', nogl:'The map needs WebGL, which this browser has turned off. The list still works.', sharedlist:'Showing a shared shortlist. Untick “Only my shortlist” to see everything.',
  flat:'flat', A:'Apartment', H:'House / floor', D:'Duplex', V:'Villa', rk:'1 RK', bhk:'BHK', sqft:'sq ft', lang:'മലയാളം'},
ml: {skip:'ഫലങ്ങളിലേക്ക് പോകുക', buy:'വാങ്ങാൻ', rent:'വാടകയ്ക്ക്', maplabel:'വീടുകളുടെ മാപ്പ്. അരികിലെ ലിസ്റ്റിലും ഇതേ വീടുകളുണ്ട്.', wholecity:'നഗരം മുഴുവൻ',
  tagline:'', satellite:'ഉപഗ്രഹ ചിത്രം', streets:'തെരുവ് മാപ്പ്', cityline:'{c} · {n} {what}', w_soc:'വിൽപനയ്ക്കുള്ള സൊസൈറ്റികൾ', w_flat:'വാടകയ്ക്കുള്ള ഫ്ലാറ്റുകൾ', yoursearch:'നിങ്ങളുടെ തിരച്ചിൽ', find:'തിരയുക', findph:'സൊസൈറ്റി, ബിൽഡർ അല്ലെങ്കിൽ സ്ഥലം',
  bedrooms:'കിടപ്പുമുറികൾ', price:'വില', rentpm:'മാസ വാടക', from:'മുതൽ', upto:'വരെ', minsize:'കുറഞ്ഞത്', near:'അടുത്ത്', anywhere:'നഗരത്തിൽ എവിടെയും',
  kmlabel:'ദൂരം (കി.മീ.)', within:'{n} കി.മീ.ക്കുള്ളിൽ', readyonly:'ഉടൻ താമസിക്കാവുന്നവ', furnishing:'ഫർണിഷിംഗ്', any:'ഏതും',
  F:'പൂർണമായി ഫർണിഷ് ചെയ്തത്', S:'ഭാഗികമായി ഫർണിഷ് ചെയ്തത്', U:'ഫർണിഷ് ചെയ്യാത്തത്', Fnone:'ഫർണിഷിംഗ് പറഞ്ഞിട്ടില്ല',
  showcheck:'ഉറപ്പാക്കേണ്ടവയും കാണിക്കുക (വേണ്ട ഒരു വിവരം ലഭ്യമല്ല)', onlysaved:'എന്റെ ഷോർട്ട്‌ലിസ്റ്റ് മാത്രം',
  fits:'യോജിക്കും', check:'ഉറപ്പാക്കുക', nofit:'യോജിക്കില്ല', sortby:'ക്രമം', reset:'മായ്ക്കുക',
  s_fit:'ഏറ്റവും യോജിച്ചവ ആദ്യം', s_low:'കുറഞ്ഞ വില ആദ്യം', s_high:'കൂടിയ വില ആദ്യം', s_lowr:'കുറഞ്ഞ വാടക ആദ്യം', s_highr:'കൂടിയ വാടക ആദ്യം', s_near:'ഏറ്റവും അടുത്തവ ആദ്യം', s_name:'പേര് A–Z', s_new:'അടുത്തിടെ പുതുക്കിയവ',
  csv:'ഈ ഫലങ്ങൾ ഡൗൺലോഡ് ചെയ്യുക (CSV)', share:'ഷോർട്ട്‌ലിസ്റ്റിന്റെ ലിങ്ക് പകർത്തുക', abouth:'വീട്-നെയും വിവരങ്ങളെയും കുറിച്ച്',
  about:'<p><b>വാങ്ങാൻ</b> എന്നതിൽ അപ്പാർട്ട്മെന്റ് സൊസൈറ്റികളും <b>വാടകയ്ക്ക്</b> എന്നതിൽ വാടകയ്ക്കുള്ള ഫ്ലാറ്റുകളും കാണാം. തിരച്ചിലിന് വേണ്ട എല്ലാ വിവരങ്ങളും ലഭ്യമായി ശരിയാണെങ്കിൽ ആ വീട് <b>യോജിക്കും</b>. ഒന്നും തെറ്റല്ല, പക്ഷേ ഒരു വിവരം (ഉദാ. 3 BHK-യുടെ വില) ലഭ്യമല്ലെങ്കിൽ <b>ഉറപ്പാക്കുക</b> എന്ന് കാണിക്കും. വീട് ഒരു സംഖ്യയും ഊഹിക്കില്ല.</p><p>വിലയും വിസ്തീർണവും വാടകയും {d}-ൽ പൊതു ലിസ്റ്റിംഗ് പേജുകളിൽ (കൂടുതലും Housing.com) നിന്ന് എടുത്തതാണ്. ഓരോ വീടിനും അതിന്റെ പേജിലേക്ക് ലിങ്കുണ്ട്. വില മാറാം, ഫ്ലാറ്റുകൾ വാടകയ്ക്ക് പോയിരിക്കാം; തീരുമാനിക്കും മുമ്പ് ഉറപ്പാക്കുക. മാപ്പിലെ അടയാളം സ്ഥലത്തെയാണ് കാണിക്കുന്നത്, കൃത്യമായ കെട്ടിടത്തെയല്ല.</p>',
  any_size:'ഏത് വലുപ്പവും', any_price:'ഏതും', socfit:'സൊസൈറ്റികൾ യോജിക്കും', flatfit:'ഫ്ലാറ്റുകൾ യോജിക്കും', tocheck:'{n} എണ്ണം ഉറപ്പാക്കാൻ', inCity:'{c}-ൽ ആകെ {n}',
  hide:'ലിസ്റ്റ് മറയ്ക്കുക', show:'തിരച്ചിലും ലിസ്റ്റും കാണിക്കുക', more:'{n} എണ്ണം കൂടി കാണിക്കുക', none:'ഇവിടെ ഒന്നുമില്ല.', none_mine:'☆ ബട്ടൺ ഉപയോഗിച്ച് വീടുകൾ ഷോർട്ട്‌ലിസ്റ്റ് ചെയ്യൂ.', none_try:'ബജറ്റ് കൂട്ടിയോ കിടപ്പുമുറികൾ കുറച്ചോ നോക്കൂ.',
  why_check:'ഉറപ്പാക്കുക: ', why_no:'ഇല്ല: ', back:'← എല്ലാ ഫലങ്ങളും', save:'☆ ഷോർട്ട്‌ലിസ്റ്റ്', saved:'★ ഷോർട്ട്‌ലിസ്റ്റിൽ', by:'നിർമാതാവ്:',
  por:'വില അന്വേഷിക്കുക', status:'സ്ഥിതി', R:'ഉടൻ താമസിക്കാം', Ust:'നിർമാണത്തിൽ', notlisted:'ലഭ്യമല്ല', rate:'ശരാശരി നിരക്ക്', sizes:'വിസ്തീർണം', rera:'RERA',
  homes:'ഇവിടത്തെ വീടുകൾ', type:'തരം', size:'വിസ്തീർണം', dash:'“—” എന്നാൽ ഉറവിട പേജിൽ ആ വിവരം ഇല്ല. വിസ്തീർണം ലിസ്റ്റിൽ ഉള്ളതുപോലെ (സാധാരണ ബിൽറ്റ്-അപ്പ് ഏരിയ).',
  vs:'നിങ്ങളുടെ തിരച്ചിലുമായി', src:'ഈ വിവരങ്ങളുടെ ഉറവിടം ↗', moreabout:'കൂടുതൽ അറിയാൻ', rentshere:'ഇവിടെ വാടകയ്ക്ക് ↗', maps:'ഗൂഗിൾ മാപ്പ് ↗', dir:'വഴി ↗',
  dists:'ദൂരം', distnote:'സ്ഥലത്തുനിന്നുള്ള നേർരേഖാ ദൂരം; റോഡ് വഴി കൂടുതലാകും.', deposit:'ഡെപ്പോസിറ്റ്', updated:'സൈറ്റിൽ പുതുക്കിയത്', permonth:'മാസം',
  photos:'ഫോട്ടോകളും ഉടമയുടെ നമ്പറും Housing.com-ൽ ↗', mightlet:'2024–25-ൽ ലിസ്റ്റ് ചെയ്തത്; ഇതിനകം വാടകയ്ക്ക് പോയിരിക്കാം. പുതിയവ താഴെയുള്ള തിരച്ചിലുകളിൽ കാണാം.', similar:'സമാനമായവ',
  k_bed:'കിടപ്പുമുറി', k_budget:'ബജറ്റ്', k_rent:'വാടക', k_size:'വിസ്തീർണം', k_ready:'താമസം', k_furn:'ഫർണിഷിംഗ്', k_dist:'ദൂരം',
  t_conf_none:'വീടുകളുടെ തരം ലഭ്യമല്ല', t_has:'ഉള്ളത്: {x}', t_inrange:'ലിസ്റ്റ് ചെയ്ത വില പരിധിയിൽ', t_prices:'ലിസ്റ്റ് ചെയ്തത്: {x}', t_whole:'പ്രോജക്റ്റ് മുഴുവൻ: {x}', t_noprice_proj:'ഈ വീടുകളുടെ വില ലഭ്യമല്ല (പ്രോജക്റ്റ്: {x})', t_noprice:'വില ലഭ്യമല്ല',
  t_bigenough:'ആവശ്യത്തിന് വലുപ്പമുണ്ട്', t_sizes:'ലിസ്റ്റ് ചെയ്തത്: {x}', t_largest:'ഏറ്റവും വലുത്: {x}', t_nosize:'ഈ വീടുകളുടെ വിസ്തീർണം ലഭ്യമല്ല', t_ready:'ഉടൻ താമസിക്കാം', t_uc:'നിർമാണത്തിൽ', t_poss:', കൈമാറ്റം {x}', t_nostatus:'സ്ഥിതി ലഭ്യമല്ല',
  t_from:'{p}-ൽ നിന്ന് {d} കി.മീ.', t_furnnone:'ഫർണിഷിംഗ് പറഞ്ഞിട്ടില്ല', copied:'ലിങ്ക് പകർത്തി. തുറക്കുന്നവർക്ക് നിങ്ങളുടെ ഷോർട്ട്‌ലിസ്റ്റ് കാണാം.', needsave:'ആദ്യം വിവരങ്ങളിലെ ☆ ഉപയോഗിച്ച് എന്തെങ്കിലും ഷോർട്ട്‌ലിസ്റ്റ് ചെയ്യൂ.', dl:'{n} വരികൾ ഡൗൺലോഡ് ചെയ്തു.',
  mapfail:'മാപ്പിന്റെ ഒരു ഭാഗം ലോഡ് ആയില്ല; പശ്ചാത്തലം ശൂന്യമായി കാണാം. വീടുകളും ലിസ്റ്റും തിരച്ചിലും പ്രവർത്തിക്കും.', nogl:'ഈ ബ്രൗസറിൽ മാപ്പ് പ്രവർത്തിക്കില്ല (WebGL ഓഫാണ്). ലിസ്റ്റ് പ്രവർത്തിക്കും.', sharedlist:'പങ്കിട്ട ഷോർട്ട്‌ലിസ്റ്റ് കാണിക്കുന്നു. എല്ലാം കാണാൻ “എന്റെ ഷോർട്ട്‌ലിസ്റ്റ് മാത്രം” ഒഴിവാക്കുക.',
  flat:'ഫ്ലാറ്റ്', A:'അപ്പാർട്ട്മെന്റ്', H:'വീട് / നില', D:'ഡ്യൂപ്ലെക്സ്', V:'വില്ല', rk:'1 RK', bhk:'BHK', sqft:'ച.അടി', lang:'English'}
};
const CITY_ML = {tvm:'തിരുവനന്തപുരം', kochi:'കൊച്ചി', kozhikode:'കോഴിക്കോട്', thrissur:'തൃശ്ശൂർ'};
let lang = store.get('veedu-lang', 'en'), noteKey = null;
const t = (k, v) => {let s = (W[lang] && W[lang][k]) ?? W.en[k] ?? k; if (v) for (const n in v) s = s.split('{' + n + '}').join(v[n]); return s};
const cityName = c => lang === 'ml' ? CITY_ML[c] : F.cities[c].name;

/* ---------- formatting ---------- */
const lakh = v => v == null ? '' : v === 0 ? '₹0' : v >= 100 ? '₹' + (+(v / 100).toFixed(2)) + ' Cr' : '₹' + (+v.toFixed(2)) + ' L';
const lakhRange = r => !r ? '' : r[0] === r[1] ? lakh(r[0]) : lakh(r[0]) + ' – ' + lakh(r[1]);
const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const sqft = (a, b) => a == null ? '' : (a === b || b == null ? a.toLocaleString('en-IN') : a.toLocaleString('en-IN') + '–' + b.toLocaleString('en-IN')) + ' ' + t('sqft');
const bhkName = b => b === 0 ? t('rk') : b + ' ' + t('bhk');
const furnName = f => f ? t(f) : t('Fnone');
const fmtDate = s => {if(!s) return ''; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(lang === 'ml' ? 'ml-IN' : 'en-IN', {day:'numeric', month:'short', year:'numeric'})};
const km = (a, b, c, d) => {const r = x => x * Math.PI / 180; const h = Math.sin(r(c - a) / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(r(d - b) / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h))};
const gsearch = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);

/* ---------- homes ---------- */
const HOMES = {};
for (const c in F.cities) {
  const L = F.cities[c].loc, seen = {};
  const place = loc => {const n = (seen[loc] = (seen[loc] || 0) + 1) - 1, a = n * 2.4, r = n ? 0.0013 * Math.sqrt(n) : 0; return [L[loc][0] + r * Math.sin(a), L[loc][1] + r * Math.cos(a)]};
  HOMES[c] = {
    buy: F.societies[c].map(x => {const [loc, name, dev, units, r, s, st, poss, pps, rera, src] = x; const [lat, lon] = place(loc);
      return {kind:'s', id:c + ':' + slug(name), city:c, loc, name, dev, units:units.map(u => ({b:u[0], s:[u[1], u[2]], p:[u[3], u[4]]})), r, s, st, poss, pps, rera, src, lat, lon}}),
    rent: F.rentals[c].map(x => {const [loc, sub, b, sq, rent, dep, furn, type, proj, upd, path] = x; const [lat, lon] = place(loc);
      return {kind:'r', id:c + ':r' + path.split('-')[0], city:c, loc, sub, b, sq, rent, dep, furn, type, proj, upd, src:'https://housing.com/rent/' + path, lat, lon}})
  };
}
const homeName = x => x.kind === 's' ? x.name : (x.proj || bhkName(x.b) + ' ' + t('flat'));

/* ---------- state ---------- */
const params = new URLSearchParams(location.search);
const LIM = {buy:{max:400, step:5}, rent:{max:80000, step:1000}};
const BLANK = {q:'', bhk:[], pmin:0, pmax:null, size:0, ready:false, furn:'', near:'', km:5, checks:true, mine:false, sort:'fit'};
let st = Object.assign({city:'tvm', mode:'buy'}, BLANK, store.get('veedu-state', {}));
if (F.cities[params.get('city')]) st.city = params.get('city');
if (['buy', 'rent'].includes(params.get('mode'))) st.mode = params.get('mode');
const shortlist = new Set(store.get('veedu-list', []));
if (params.get('list')) params.get('list').split(',').forEach(id => shortlist.add(id));
const save = () => {store.set('veedu-state', st); store.set('veedu-list', [...shortlist])};
const pmaxOf = () => st.pmax == null ? LIM[st.mode].max : st.pmax;
let open = params.get('open') || null, results = [], limit = 60, hovered = null;

/* ---------- does a home fit? ---------- */
const bhkOk = (b, w) => w === 0 ? b === 0 : w === 4 ? b >= 4 : b > 0 && Math.floor(b) === w;
const overlap = (lo, hi, a, b) => a <= hi && b >= lo;
function judgeSociety(x) {
  const out = [], lo = st.pmin, hi = st.pmax == null ? Infinity : st.pmax;
  let units = x.units;
  if (st.bhk.length) {
    const m = x.units.filter(u => st.bhk.some(w => bhkOk(u.b, w)));
    if (!x.units.length) out.push({k:'k_bed', ok:null, t:t('t_conf_none')});
    else out.push({k:'k_bed', ok:m.length > 0, t:t('t_has', {x:(m.length ? m : x.units).map(u => bhkName(u.b)).join(', ')})});
    units = m;
  }
  if (lo > 0 || hi < Infinity) {
    const priced = units.filter(u => u.p[0] != null);
    if (priced.some(u => overlap(lo, hi, u.p[0], u.p[1]))) out.push({k:'k_budget', ok:true, t:t('t_inrange')});
    else if (priced.length && priced.length === units.length) out.push({k:'k_budget', ok:false, t:t('t_prices', {x:priced.map(u => lakhRange(u.p)).join(', ')})});
    else if (x.r && !overlap(lo, hi, x.r[0], x.r[1])) out.push({k:'k_budget', ok:false, t:t('t_whole', {x:lakhRange(x.r)})});
    else out.push({k:'k_budget', ok:null, t:x.r ? t('t_noprice_proj', {x:lakhRange(x.r)}) : t('t_noprice')});
  }
  if (st.size > 0) {
    const sized = units.filter(u => u.s[0] != null);
    if (sized.some(u => (u.s[1] ?? u.s[0]) >= st.size)) out.push({k:'k_size', ok:true, t:t('t_bigenough')});
    else if (sized.length && sized.length === units.length) out.push({k:'k_size', ok:false, t:t('t_sizes', {x:sized.map(u => sqft(u.s[0], u.s[1])).join(', ')})});
    else if (x.s && (x.s[1] ?? x.s[0]) < st.size) out.push({k:'k_size', ok:false, t:t('t_largest', {x:sqft(x.s[1] ?? x.s[0])})});
    else out.push({k:'k_size', ok:null, t:t('t_nosize')});
  }
  if (st.ready) out.push(x.st === 'R' ? {k:'k_ready', ok:true, t:t('t_ready')} : x.st === 'U' ? {k:'k_ready', ok:false, t:t('t_uc') + (x.poss ? t('t_poss', {x:x.poss}) : '')} : {k:'k_ready', ok:null, t:t('t_nostatus')});
  near(x, out); return out;
}
function judgeRental(x) {
  const out = [], lo = st.pmin, hi = st.pmax == null ? Infinity : st.pmax;
  if (st.bhk.length) out.push({k:'k_bed', ok:st.bhk.some(w => bhkOk(x.b, w)), t:bhkName(x.b)});
  if (lo > 0 || hi < Infinity) out.push({k:'k_rent', ok:x.rent >= lo && x.rent <= hi, t:inr(x.rent) + ' ' + t('permonth')});
  if (st.size > 0) out.push({k:'k_size', ok:x.sq >= st.size, t:sqft(x.sq)});
  if (st.furn) out.push(x.furn ? {k:'k_furn', ok:x.furn === st.furn, t:furnName(x.furn)} : {k:'k_furn', ok:null, t:t('t_furnnone')});
  near(x, out); return out;
}
function near(x, out) {if (!st.near) return; const l = F.cities[st.city].landmarks[+st.near]; const d = km(x.lat, x.lon, l[1], l[2]); out.push({k:'k_dist', ok:d <= st.km, t:t('t_from', {d:d.toFixed(1), p:l[0]})})}
const dist = x => {if (!st.near) return 0; const l = F.cities[st.city].landmarks[+st.near]; return km(x.lat, x.lon, l[1], l[2])};
const low = x => x.kind === 'r' ? x.rent : (x.r ? x.r[0] : Infinity);
function compute() {
  const q = st.q.trim().toLowerCase();
  let all = HOMES[st.city][st.mode].filter(x => !q || [x.name, x.dev, x.loc, x.sub, x.proj].join(' ').toLowerCase().includes(q));
  if (st.mine) all = all.filter(x => shortlist.has(x.id));
  for (const x of all) {x.checks = st.mode === 'buy' ? judgeSociety(x) : judgeRental(x); x.v = x.checks.some(c => c.ok === false) ? 0 : x.checks.some(c => c.ok === null) ? 1 : 2; if (!st.checks && x.v === 1) x.v = 0}
  const s = st.sort, hiF = v => v === Infinity ? -1 : v;
  return all.sort((a, b) => s === 'fit' ? (b.v - a.v) || low(a) - low(b) : s === 'low' ? low(a) - low(b) : s === 'high' ? hiF(low(b)) - hiF(low(a))
    : s === 'near' ? dist(a) - dist(b) : s === 'name' ? homeName(a).localeCompare(homeName(b)) : s === 'new' ? (b.upd || '').localeCompare(a.upd || '') : 0);
}

/* ---------- controls ---------- */
function translateStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('[data-t-ph]').forEach(e => e.placeholder = t(e.dataset.tPh));
  document.querySelectorAll('[data-t-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.tAria)));
  $('#lang').textContent = t('lang'); $('#lang').lang = lang === 'en' ? 'ml' : 'en';
  $('#abouttxt').innerHTML = t('about', {d:F.updated});
  $('#grabl').textContent = $('#side').classList.contains('min') ? t('show') : t('hide');
  if (noteKey) $('#mapnote').textContent = t(noteKey);
  applyBase();
}
function buildControls() {
  const rent = st.mode === 'rent';
  $('#cities').innerHTML = Object.keys(F.cities).map(c => `<button type="button" data-c="${c}" aria-current="${c === st.city}">${esc(cityName(c))}<small>${HOMES[c][st.mode].length}</small></button>`).join('');
  $('#cityline').textContent = t('cityline', {c:cityName(st.city), n:HOMES[st.city][st.mode].length, what:t(st.mode === 'buy' ? 'w_soc' : 'w_flat')});
  document.querySelectorAll('#mode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === st.mode));
  document.querySelectorAll('.buy-only').forEach(e => e.hidden = rent);
  document.querySelectorAll('.rent-only').forEach(e => e.hidden = !rent);
  $('#bhk').innerHTML = (rent ? [[0, t('rk')]] : []).concat([[1, '1'], [2, '2'], [3, '3'], [4, '4+']]).map(([v, l]) => `<button type="button" data-b="${v}">${l}</button>`).join('');
  $('#plab').textContent = rent ? t('rentpm') : t('price');
  for (const id of ['#pmin', '#pmax']) {const e = $(id); e.min = 0; e.max = LIM[st.mode].max; e.step = LIM[st.mode].step}
  $('#sort').innerHTML = [['fit', 's_fit'], ['low', rent ? 's_lowr' : 's_low'], ['high', rent ? 's_highr' : 's_high'], ['near', 's_near'], ['name', 's_name']].concat(rent ? [['new', 's_new']] : []).map(([v, k]) => `<option value="${v}">${t(k)}</option>`).join('');
  $('#near').innerHTML = `<option value="">${t('anywhere')}</option>` + F.cities[st.city].landmarks.map((l, i) => `<option value="${i}">${esc(l[0])}</option>`).join('');
  $('#furn').innerHTML = [['', 'any'], ['F', 'F'], ['S', 'S'], ['U', 'U']].map(([v, k]) => `<option value="${v}">${t(k)}</option>`).join('');
}
const money = v => st.mode === 'rent' ? (v >= LIM.rent.max ? '₹80k+' : '₹' + Math.round(v / 1000) + 'k') : (v >= LIM.buy.max ? '₹4 Cr+' : lakh(v) || '₹0');
function syncControls() {
  $('#q').value !== st.q && ($('#q').value = st.q);
  $('#pmin').value = st.pmin; $('#pmax').value = pmaxOf();
  $('#size').value = st.size; $('#ready').checked = st.ready; $('#furn').value = st.furn;
  $('#near').value = st.near; $('#km').value = st.km; $('#km').disabled = !st.near;
  $('#checks').checked = st.checks; $('#mine').checked = st.mine; $('#sort').value = st.sort;
  $('#pval').textContent = (st.pmin > 0 || st.pmax != null) ? money(st.pmin) + ' – ' + money(pmaxOf()) : t('any_price');
  $('#sval').textContent = st.size ? st.size.toLocaleString('en-IN') + '+ ' + t('sqft') : t('any_size');
  $('#kval').textContent = st.near ? t('within', {n:st.km}) : '';
  $('#minen').textContent = shortlist.size ? '(' + shortlist.size + ')' : '';
  document.querySelectorAll('#bhk button').forEach(b => b.setAttribute('aria-pressed', st.bhk.includes(+b.dataset.b)));
  const bits = [st.bhk.length ? st.bhk.map(b => b === 0 ? t('rk') : b === 4 ? '4+' : b).join(', ') + ' ' + t('bhk') : '', (st.pmin > 0 || st.pmax != null) ? $('#pval').textContent : '', st.size ? $('#sval').textContent : '', st.near ? F.cities[st.city].landmarks[+st.near][0] : ''].filter(Boolean);
  $('#sum').textContent = bits.length ? '· ' + bits.join(' · ') : '';
}
$('#cities').addEventListener('click', e => {const b = e.target.closest('button'); if (!b || b.dataset.c === st.city) return; st.city = b.dataset.c; st.near = ''; closeDetail(true); buildControls(); change(); fitCity(true)});
$('#mode').addEventListener('click', e => {const b = e.target.closest('button'); if (!b || b.dataset.m === st.mode) return; st.mode = b.dataset.m; Object.assign(st, {pmin:0, pmax:null, bhk:[], sort:'fit', furn:''}); closeDetail(true); buildControls(); change(); fitCity(true)});
$('#lang').addEventListener('click', () => {lang = lang === 'en' ? 'ml' : 'en'; store.set('veedu-lang', lang); translateStatic(); buildControls(); change(); if (open) showDetail(open, false)});
$('#bhk').addEventListener('click', e => {const b = e.target.closest('button'); if (!b) return; const v = +b.dataset.b; st.bhk = st.bhk.includes(v) ? st.bhk.filter(x => x !== v) : st.bhk.concat(v); change()});
$('#q').addEventListener('input', e => {st.q = e.target.value; change(true)});
$('#pmin').addEventListener('input', e => {st.pmin = +e.target.value; if (st.pmin > pmaxOf()) st.pmax = st.pmin; change()});
$('#pmax').addEventListener('input', e => {const v = +e.target.value; st.pmax = v >= LIM[st.mode].max ? null : v; if (st.pmin > v) st.pmin = v; change()});
$('#size').addEventListener('input', e => {st.size = +e.target.value; change()});
$('#ready').addEventListener('change', e => {st.ready = e.target.checked; change()});
$('#furn').addEventListener('change', e => {st.furn = e.target.value; change()});
$('#near').addEventListener('change', e => {st.near = e.target.value; change(); paintRing()});
$('#km').addEventListener('input', e => {st.km = +e.target.value; change(); paintRing()});
$('#checks').addEventListener('change', e => {st.checks = e.target.checked; change()});
$('#mine').addEventListener('change', e => {st.mine = e.target.checked; change()});
$('#sort').addEventListener('change', e => {st.sort = e.target.value; change()});
$('#reset').addEventListener('click', () => {Object.assign(st, BLANK, {bhk:[]}); change(); paintRing()});

/* ---------- list ---------- */
function countTo(n) {
  const el = $('#n'), from = +el.dataset.v || 0; el.dataset.v = n;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || from === n) {el.textContent = n; return}
  const t0 = performance.now(), d = 450; cancelAnimationFrame(countTo.raf);
  const step = now => {const k = Math.min(1, (now - t0) / d), e = 1 - (1 - k) ** 3; el.textContent = Math.round(from + (n - from) * e); if (k < 1) countTo.raf = requestAnimationFrame(step)};
  countTo.raf = requestAnimationFrame(step);
}
function histogram() {
  const B = 28, max = LIM[st.mode].max, bins = new Array(B).fill(0);
  for (const x of HOMES[st.city][st.mode]) {const v = x.kind === 'r' ? x.rent : x.r ? x.r[0] : null; if (v == null) continue; bins[Math.min(B - 1, Math.floor(v / max * B))]++}
  const top = Math.max(1, ...bins), lo = st.pmin, hi = pmaxOf();
  $('#histo').innerHTML = bins.map((c, i) => {const a = i / B * max, b = (i + 1) / B * max; return `<i class="${b > lo && a <= hi ? 'on' : ''}" style="height:${c ? 12 + c / top * 88 : 4}%"></i>`}).join('');
}
const HOUSE = v => `<i class="h ${['no', 'chk', 'fit'][v]}" aria-hidden="true"></i>`;
const subline = x => x.kind === 'r' ? `${bhkName(x.b)} · ${sqft(x.sq)} · ${esc(x.loc)}${x.sub ? ', ' + esc(x.sub) : ''}`
  : `${x.units.length ? esc(x.units.map(u => String(u.b)).join(', ') + ' ' + t('bhk')) : esc(t('t_conf_none'))} · ${esc(x.loc)}${x.dev ? ' · ' + esc(x.dev) : ''}`;
const priceHtml = x => x.kind === 'r' ? inr(x.rent) + `<small style="font-weight:400;color:var(--mute)">/${esc(t('permonth'))}</small>` : x.r ? esc(lakhRange(x.r)) : `<span style="font-weight:400;color:var(--mute)">${esc(t('por'))}</span>`;
function renderList() {
  const n2 = results.filter(x => x.v === 2).length, n1 = results.filter(x => x.v === 1).length;
  countTo(n2); histogram();
  $('#nsub').textContent = [st.mode === 'buy' ? t('socfit') : t('flatfit'), n1 ? t('tocheck', {n:n1}) : '', t('inCity', {n:results.length, c:cityName(st.city)})].filter(Boolean).join(' · ');
  $('#list').innerHTML = results.slice(0, limit).map(x => {
    const unk = x.checks.find(c => c.ok === null), bad = x.checks.find(c => c.ok === false);
    const why = x.v === 1 && unk ? t('why_check') + unk.t : x.v === 0 && bad ? t('why_no') + bad.t : '';
    return `<li><button type="button" class="item v${x.v}${x.id === open || x.id === hovered ? ' on' : ''}" data-id="${esc(x.id)}" aria-label="${esc(homeName(x) + ', ' + [t('nofit'), t('check'), t('fits')][x.v])}">
      ${HOUSE(x.v)}<b>${shortlist.has(x.id) ? '★ ' : ''}${esc(homeName(x))}</b><span class="p">${priceHtml(x)}</span>
      <span class="s">${subline(x)}</span>${why ? `<span class="why">${esc(why)}</span>` : ''}</button></li>`}).join('')
    + (results.length > limit ? `<li><button type="button" class="btn more" id="more">${esc(t('more', {n:Math.min(60, results.length - limit)}))}</button></li>` : '')
    + (!results.length ? `<li class="fine">${esc(t('none'))} ${esc(st.mine ? t('none_mine') : t('none_try'))}</li>` : '');
}
$('#list').addEventListener('click', e => {if (e.target.id === 'more') {limit += 60; renderList(); return} const b = e.target.closest('.item'); if (b) showDetail(b.dataset.id, true)});
$('#list').addEventListener('mouseover', e => {const b = e.target.closest('.item'); setHover(b ? b.dataset.id : null)});
$('#list').addEventListener('mouseleave', () => setHover(null));

/* ---------- details, inside the panel ---------- */
const find = id => {for (const c in HOMES) for (const m of ['buy', 'rent']) {const x = HOMES[c][m].find(h => h.id === id); if (x) return x} return null};
function portalLinks(x) {
  const area = x.loc + ' ' + F.cities[x.city].short;
  const what = x.kind === 's' ? x.name + ' ' + area : bhkName(x.b) + ' flat for rent ' + area;
  return [['Housing.com', 'site:housing.com'], ['99acres', 'site:99acres.com'], ['MagicBricks', 'site:magicbricks.com'], ['NoBroker', 'site:nobroker.in']].map(([n, s]) => `<a href="${gsearch(what + ' ' + s)}" target="_blank" rel="noopener">${n} ↗</a>`).join('');
}
function showDetail(id, focus) {
  const x = find(id); if (!x) return;
  open = id; const c = F.cities[x.city];
  if (!x.checks) x.checks = [];
  const v = x.v ?? 2;
  const place = (x.kind === 's' ? x.name + ', ' : x.proj ? x.proj + ', ' : '') + x.loc + ', ' + c.name;
  const maps = `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}" target="_blank" rel="noopener">${esc(t('maps'))}</a><a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}" target="_blank" rel="noopener">${esc(t('dir'))}</a>`;
  const checks = x.checks.length ? `<h3>${esc(t('vs'))}</h3><ul class="checks">${x.checks.map(k => `<li><span class="ic ${k.ok === true ? 'ok' : k.ok === false ? 'bad' : 'unk'}" aria-hidden="true">${k.ok === true ? '✓' : k.ok === false ? '✗' : '?'}</span><span><b>${esc(t(k.k))}:</b> ${esc(k.t)}</span></li>`).join('')}</ul>` : '';
  const dists = c.landmarks.map(l => {const d = km(x.lat, x.lon, l[1], l[2]); return `<li><span>${esc(l[0])}</span><span class="bar2"><i style="width:${Math.min(100, d / 25 * 100)}%"></i></span><b>${d.toFixed(1)} km</b></li>`}).join('');
  const badge = `<span class="badge v${v}">${HOUSE(v)} ${esc([t('nofit'), t('check'), t('fits')][v])}</span>`;
  let body;
  if (x.kind === 's') {
    const pmax = Math.max(1, ...x.units.map(u => u.p[1] ?? u.p[0] ?? 0), x.r ? x.r[1] : 0);
    const rows = x.units.length ? x.units.map(u => `<div class="unit"><b>${bhkName(u.b)}</b><span class="sz">${u.s[0] != null ? sqft(u.s[0], u.s[1]) : '— ' + esc(t('size'))}</span><span class="pr">${u.p[0] != null ? esc(lakhRange(u.p)) : '—'}</span>${u.p[0] != null ? `<span class="scale"><i style="left:${u.p[0] / pmax * 100}%;width:${Math.max(2, ((u.p[1] ?? u.p[0]) - u.p[0]) / pmax * 100)}%"></i></span>` : ''}</div>`).join('') : `<p class="fine">${esc(t('t_conf_none'))}</p>`;
    body = `<p class="k">${esc(x.loc)}, ${esc(cityName(x.city))}${x.dev ? ' · ' + esc(t('by')) + ' ' + esc(x.dev) : ''}</p>
      <h2>${esc(x.name)}</h2>${badge}
      <p class="big">${x.r ? esc(lakhRange(x.r)) : esc(t('por'))}</p>
      <dl class="facts"><div><dt>${esc(t('status'))}</dt><dd>${esc(x.st === 'R' ? t('R') : x.st === 'U' ? t('Ust') : t('notlisted'))}${x.poss ? ' · ' + esc(x.poss) : ''}</dd></div>
      <div><dt>${esc(t('rate'))}</dt><dd>${x.pps ? inr(x.pps) + ' / ' + t('sqft') : esc(t('notlisted'))}</dd></div>
      <div><dt>${esc(t('sizes'))}</dt><dd>${x.s ? sqft(x.s[0], x.s[1]) : esc(t('notlisted'))}</dd></div><div><dt>${esc(t('rera'))}</dt><dd>${x.rera ? esc(x.rera) : esc(t('notlisted'))}</dd></div></dl>
      <h3>${esc(t('homes'))}</h3><div class="units">${rows}</div>
      <p class="fine">${esc(t('dash'))}</p>${checks}
      <a class="primary" href="${esc(x.src)}" target="_blank" rel="noopener">${esc(t('src'))}</a>
      <h3>${esc(t('moreabout'))}</h3><div class="links">${maps}${portalLinks(x)}<a href="${gsearch(x.name + ' ' + x.loc + ' ' + c.short + ' flat for rent')}" target="_blank" rel="noopener">${esc(t('rentshere'))}</a></div>`;
  } else {
    body = `<p class="k">${esc([x.proj, x.sub, x.loc].filter(Boolean).join(', '))}, ${esc(cityName(x.city))}</p>
      <h2>${bhkName(x.b)} · ${esc(t(x.type))} · ${esc(x.loc)}</h2>${badge}
      <p class="big">${inr(x.rent)} <small>${esc(t('permonth'))}</small></p>
      <dl class="facts"><div><dt>${esc(t('deposit'))}</dt><dd>${x.dep != null ? inr(x.dep) : esc(t('notlisted'))}</dd></div><div><dt>${esc(t('size'))}</dt><dd>${sqft(x.sq)}</dd></div>
      <div><dt>${esc(t('furnishing'))}</dt><dd>${esc(furnName(x.furn))}</dd></div><div><dt>${esc(t('updated'))}</dt><dd>${x.upd ? esc(fmtDate(x.upd)) : esc(t('notlisted'))}</dd></div></dl>
      ${checks}<a class="primary" href="${esc(x.src)}" target="_blank" rel="noopener">${esc(t('photos'))}</a>
      <p class="fine">${esc(t('mightlet'))}</p><h3>${esc(t('similar'))}</h3><div class="links">${maps}${portalLinks(x)}</div>`;
  }
  const d = $('#detail');
  d.innerHTML = `<div class="top-actions"><button type="button" class="back" id="back">${esc(t('back'))}</button><button type="button" class="btn" id="star" aria-pressed="${shortlist.has(x.id)}">${esc(shortlist.has(x.id) ? t('saved') : t('save'))}</button></div>
    ${body}<h3>${esc(t('dists'))}</h3><p class="fine" style="margin:0">${esc(t('distnote'))}</p><ul class="dist">${dists}</ul>`;
  $('#browse').hidden = true; d.hidden = false;
  const side = $('#side'); if (side.classList.contains('min')) toggleSheet(false);
  $('#sidebody').scrollTop = 0; if (focus !== false) d.focus({preventScroll:true});
  $('#back').addEventListener('click', () => closeDetail());
  $('#star').addEventListener('click', () => {shortlist.has(x.id) ? shortlist.delete(x.id) : shortlist.add(x.id); save(); syncControls(); showDetail(x.id, false)});
  setUrl(); paint();
  if (map && ready) map.easeTo({center:[x.lon, x.lat], zoom:Math.max(map.getZoom(), 13.4), padding:pad(), duration:matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 600});
}
function closeDetail(silent) {
  const id = open; open = null; $('#detail').hidden = true; $('#browse').hidden = false;
  if (silent) return;
  setUrl(); renderList(); paint();
  const b = id && document.querySelector(`.item[data-id="${CSS.escape(id)}"]`); if (b) {b.focus({preventScroll:true}); b.scrollIntoView({block:'nearest'})}
}
document.addEventListener('keydown', e => {if (e.key === 'Escape' && open) closeDetail()});

/* ---------- export, share, url ---------- */
const toast = m => {$('#toast').textContent = m; clearTimeout(toast.h); toast.h = setTimeout(() => $('#toast').textContent = '', 5000)};
$('#csv').addEventListener('click', () => {
  const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"', V = ["doesn't fit", 'check', 'fits'];
  const rows = st.mode === 'buy'
    ? [['society', 'developer', 'area', 'city', 'verdict', 'homes', 'price range (lakh)', 'size range (sq ft)', 'status', 'possession', 'avg rate per sq ft', 'RERA', 'source']].concat(results.map(x => [x.name, x.dev, x.loc, F.cities[x.city].name, V[x.v], x.units.map(u => u.b + ' BHK' + (u.s[0] != null ? ' ' + u.s.filter(n => n != null).join('-') + ' sq ft' : '') + (u.p[0] != null ? ' ' + u.p.join('-') + ' L' : '')).join('; '), x.r ? x.r.join('-') : '', x.s ? x.s.join('-') : '', {R:'ready', U:'under construction'}[x.st] || '', x.poss, x.pps || '', x.rera, x.src]))
    : [['flat', 'area', 'city', 'verdict', 'bhk', 'sq ft', 'rent per month', 'deposit', 'furnishing', 'last updated', 'listing']].concat(results.map(x => [x.proj || '', x.loc, F.cities[x.city].name, V[x.v], x.b === 0 ? '1 RK' : x.b, x.sq, x.rent, x.dep ?? '', {F:'fully', S:'semi', U:'unfurnished'}[x.furn] || '', x.upd, x.src]));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + rows.map(r => r.map(q).join(',')).join('\n')], {type:'text/csv'}));
  a.download = `veedu-${st.city}-${st.mode}.csv`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  toast(t('dl', {n:results.length}));
});
$('#share').addEventListener('click', async () => {
  if (!shortlist.size) {toast(t('needsave')); return}
  const u = new URL(location.href); u.search = ''; u.searchParams.set('city', st.city); u.searchParams.set('list', [...shortlist].join(','));
  try {await navigator.clipboard.writeText(u.href); toast(t('copied'))} catch (e) {toast(u.href)}
});
function setUrl() {const u = new URL(location.href); u.searchParams.set('city', st.city); u.searchParams.set('mode', st.mode); open ? u.searchParams.set('open', open) : u.searchParams.delete('open'); u.searchParams.delete('list'); try {history.replaceState(null, '', u)} catch (e) {}}

/* ---------- phone sheet ---------- */
function toggleSheet(min) {const s = $('#side'); s.classList.toggle('min', min); $('#grab').setAttribute('aria-expanded', !min); $('#grabl').textContent = min ? t('show') : t('hide')}
$('#grab').addEventListener('click', () => toggleSheet(!$('#side').classList.contains('min')));
const setTopHeight = () => document.documentElement.style.setProperty('--toph', ($('.top').offsetHeight + 16) + 'px');
addEventListener('resize', setTopHeight); if (window.ResizeObserver) new ResizeObserver(setTopHeight).observe(document.querySelector('.top'));

/* ---------- map ---------- */
let map = null, ready = false, base = store.get('veedu-base', 'sat'), introDone = false;
const STREETS = 'https://tiles.openfreemap.org/styles/positron';
const SAT = {version:8, name:'vd-sat', glyphs:'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources:{
    sat:{type:'raster', tiles:['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'], tileSize:256, maxzoom:19, attribution:'Imagery © Esri, Maxar, Earthstar Geographics'},
    omt:{type:'vector', url:'https://tiles.openfreemap.org/planet'}},
  layers:[
    {id:'bg', type:'background', paint:{'background-color':'#081113'}},
    {id:'sat', type:'raster', source:'sat', paint:{'raster-brightness-max':.58, 'raster-saturation':-.3, 'raster-contrast':.1}},
    {id:'dusk', type:'background', paint:{'background-color':'#052a30', 'background-opacity':.22}},
    {id:'roads-minor', type:'line', source:'omt', 'source-layer':'transportation', minzoom:12, filter:['in', ['get', 'class'], ['literal', ['secondary', 'tertiary']]], paint:{'line-color':'#ffffff', 'line-opacity':.14, 'line-width':['interpolate', ['linear'], ['zoom'], 12, .5, 16, 2]}},
    {id:'roads-major', type:'line', source:'omt', 'source-layer':'transportation', filter:['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary']]], paint:{'line-color':'#ffcf7a', 'line-opacity':.34, 'line-width':['interpolate', ['linear'], ['zoom'], 9, .6, 15, 2.6]}},
    {id:'places', type:'symbol', source:'omt', 'source-layer':'place', filter:['in', ['get', 'class'], ['literal', ['city', 'town', 'suburb', 'quarter', 'neighbourhood', 'village']]],
      layout:{'text-field':['coalesce', ['get', 'name:en'], ['get', 'name_en'], ['get', 'name:latin'], ['get', 'name']], 'text-font':['Noto Sans Regular'], 'text-size':['interpolate', ['linear'], ['zoom'], 10, 10, 15, 13], 'text-transform':'uppercase', 'text-letter-spacing':.14, 'text-max-width':9},
      paint:{'text-color':'rgba(236,246,244,.7)', 'text-halo-color':'rgba(0,0,0,.55)', 'text-halo-width':1.2}}
  ]};
const narrow = () => matchMedia('(max-width:860px)').matches;
const pad = () => narrow() ? {top:($('.top').offsetHeight || 100) + 30, bottom:($('#side').offsetHeight || 80) + 24, left:30, right:30} : {top:110, bottom:60, left:60, right:470};
function duskStreets() {
  for (const l of map.getStyle().layers) {
    if (l.id.startsWith('vd-')) continue;
    try {
      if (l.type === 'background') map.setPaintProperty(l.id, 'background-color', '#0b1719');
      else if (l.type === 'fill') map.setPaintProperty(l.id, 'fill-color', /water|ocean|sea|lake|river/.test(l.id) ? '#08303a' : /park|wood|grass|forest|landcover|green|farm/.test(l.id) ? '#0e2220' : /building/.test(l.id) ? '#142729' : '#0f1d20');
      else if (l.type === 'line') map.setPaintProperty(l.id, 'line-color', /water|river|stream|canal/.test(l.id) ? '#0d3d48' : /motorway|trunk|primary/.test(l.id) ? '#6b5530' : /rail/.test(l.id) ? '#2a3a3c' : '#22383b');
      else if (l.type === 'symbol') {map.setPaintProperty(l.id, 'text-color', '#8fa7a3'); map.setPaintProperty(l.id, 'text-halo-color', '#0b1719')}
    } catch (e) {}
  }
}
function houseImage(kind) {
  const s = 2, W = 40 * s, H = 40 * s, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.scale(s, s);
  const path = () => {g.beginPath(); g.moveTo(20, 6); g.lineTo(34, 18); g.lineTo(30.5, 18); g.lineTo(30.5, 33); g.lineTo(9.5, 33); g.lineTo(9.5, 18); g.lineTo(6, 18); g.closePath()};
  if (kind === 'fit' || kind === 'sel') {
    g.shadowColor = kind === 'sel' ? 'rgba(255,255,255,.9)' : 'rgba(255,190,80,.95)'; g.shadowBlur = 8; path();
    const gr = g.createLinearGradient(0, 6, 0, 33); gr.addColorStop(0, kind === 'sel' ? '#ffffff' : '#ffe3a6'); gr.addColorStop(1, kind === 'sel' ? '#ffe3a6' : '#f29a2e');
    g.fillStyle = gr; g.fill(); g.shadowBlur = 0; g.lineWidth = 1.6; g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineJoin = 'round'; g.stroke();
    g.fillStyle = '#3b2300'; g.fillRect(17.5, 24, 5, 9); g.fillStyle = 'rgba(59,35,0,.6)'; g.fillRect(12.5, 21, 3.5, 3.5); g.fillRect(24, 21, 3.5, 3.5);
  } else {
    path(); g.fillStyle = 'rgba(6,28,30,.85)'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#55d6c2'; g.lineJoin = 'round'; g.stroke();
    g.fillStyle = '#55d6c2'; g.fillRect(17.5, 25, 5, 8);
  }
  return {width:W, height:H, data:g.getImageData(0, 0, W, H).data};
}
function addLayers() {
  if (map.getSource('vd')) return;
  for (const k of ['fit', 'chk', 'sel']) if (!map.hasImage('vd-' + k)) map.addImage('vd-' + k, houseImage(k), {pixelRatio:2});
  map.addSource('vd', {type:'geojson', data:geo()});
  map.addSource('vd-ring', {type:'geojson', data:ring()});
  map.addLayer({id:'vd-ring', type:'fill', source:'vd-ring', paint:{'fill-color':'#55d6c2', 'fill-opacity':.07}});
  map.addLayer({id:'vd-ring-line', type:'line', source:'vd-ring', paint:{'line-color':'#55d6c2', 'line-width':1.6, 'line-opacity':.8, 'line-dasharray':[2, 2]}});
  map.addLayer({id:'vd-no', type:'circle', source:'vd', filter:['==', ['get', 'v'], 0], paint:{'circle-radius':['interpolate', ['linear'], ['zoom'], 10, 2.5, 15, 5], 'circle-color':'#8a9b98', 'circle-opacity':.55, 'circle-stroke-color':'#0a1416', 'circle-stroke-width':1}});
  map.addLayer({id:'vd-glow', type:'circle', source:'vd', filter:['==', ['get', 'v'], 2], paint:{'circle-color':'#ffb347', 'circle-radius':['interpolate', ['linear'], ['zoom'], 9, 14, 15, 34], 'circle-blur':1, 'circle-opacity':.45, 'circle-translate':[0, -8]}});
  map.addLayer({id:'vd-pulse', type:'circle', source:'vd', filter:['==', ['get', 's'], 1], paint:{'circle-color':'rgba(0,0,0,0)', 'circle-stroke-color':'#ffffff', 'circle-stroke-width':2, 'circle-radius':18, 'circle-stroke-opacity':.8, 'circle-translate':[0, -10]}});
  map.addLayer({id:'vd-homes', type:'symbol', source:'vd', filter:['>', ['get', 'v'], 0],
    layout:{'icon-image':['case', ['==', ['get', 's'], 1], 'vd-sel', ['==', ['get', 'v'], 2], 'vd-fit', 'vd-chk'],
      'icon-size':['interpolate', ['linear'], ['zoom'], 9, ['case', ['==', ['get', 'h'], 1], .95, ['==', ['get', 's'], 1], .95, .62], 15, ['case', ['==', ['get', 'h'], 1], 1.3, ['==', ['get', 's'], 1], 1.3, 1]],
      'icon-allow-overlap':true, 'icon-anchor':'bottom', 'symbol-sort-key':['+', ['get', 'v'], ['*', ['get', 'h'], 5], ['*', ['get', 's'], 10]],
      ...(map.getStyle().glyphs ? {'text-field':['step', ['zoom'], '', 12.8, ['get', 't']], 'text-font':['Noto Sans Bold'], 'text-size':12, 'text-anchor':'top', 'text-offset':[0, .25], 'text-optional':true} : {})},
    paint:map.getStyle().glyphs ? {'text-color':'#ffe2a3', 'text-halo-color':'rgba(5,15,17,.9)', 'text-halo-width':1.6} : {}});
  pulse();
}
function pulse() {
  if (pulse.on || matchMedia('(prefers-reduced-motion:reduce)').matches) return; pulse.on = true;
  const step = now => {
    if (map && map.getLayer('vd-pulse') && open) {const k = (now % 1600) / 1600; map.setPaintProperty('vd-pulse', 'circle-radius', 14 + k * 26); map.setPaintProperty('vd-pulse', 'circle-stroke-opacity', .9 * (1 - k))}
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function geo() {return {type:'FeatureCollection', features:results.map(x => ({type:'Feature', geometry:{type:'Point', coordinates:[x.lon, x.lat]}, properties:{id:x.id, v:x.v, s:x.id === open ? 1 : 0, h:x.id === hovered ? 1 : 0, t:x.kind === 'r' ? '₹' + Math.round(x.rent / 1000) + 'k' : x.r ? lakh(x.r[0]) : ''}}))}}
function ring() {
  if (!st.near) return {type:'FeatureCollection', features:[]};
  const l = F.cities[st.city].landmarks[+st.near], lat = l[1], lon = l[2], pts = [];
  for (let i = 0; i <= 64; i++) {const a = i / 64 * 2 * Math.PI; pts.push([lon + st.km / (111.32 * Math.cos(lat * Math.PI / 180)) * Math.cos(a), lat + st.km / 110.57 * Math.sin(a)])}
  return {type:'FeatureCollection', features:[{type:'Feature', geometry:{type:'Polygon', coordinates:[pts]}, properties:{}}]};
}
function paint() {const s = map && ready && map.getSource('vd'); if (s) s.setData(geo())}
function paintRing() {const s = map && ready && map.getSource('vd-ring'); if (s) s.setData(ring())}
function setHover(id, lngLat) {
  if (id !== hovered) {hovered = id; document.querySelectorAll('.item').forEach(b => b.classList.toggle('on', b.dataset.id === id || b.dataset.id === open)); paint()}
  const hc = $('#hovercard'), x = id && find(id);
  if (!x || !map || narrow()) {hc.hidden = true; return}
  const p = map.project(lngLat || [x.lon, x.lat]), r = map.getContainer().getBoundingClientRect();
  hc.innerHTML = `<b>${esc(homeName(x))}</b><div class="p">${x.kind === 'r' ? inr(x.rent) + ' <small style="font-size:12px;color:var(--mute);font-weight:500">/' + esc(t('permonth')) + '</small>' : esc(x.r ? lakhRange(x.r) : t('por'))}</div><div class="s">${subline(x)}</div>`;
  hc.style.left = (r.left + p.x) + 'px'; hc.style.top = (r.top + p.y) + 'px'; hc.hidden = false;
}
function fitCity(animate) {
  if (!map) return; const pts = HOMES[st.city][st.mode];
  const b = new maplibregl.LngLatBounds(); pts.forEach(x => b.extend([x.lon, x.lat]));
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  map.fitBounds(b, {padding:pad(), maxZoom:13.5, duration:animate && !still ? 2600 : animate === 0 ? 0 : still ? 0 : 900, essential:false});
}
function applyBase() {$('#base').textContent = base === 'sat' ? t('streets') : t('satellite')}
function startMap() {
  if (!window.maplibregl) {note('nogl'); return}
  try {map = new maplibregl.Map({container:'map', style:base === 'sat' ? SAT : STREETS, center:[76.45, 10.1], zoom:6.6, attributionControl:false, dragRotate:false, pitchWithRotate:false, fadeDuration:200})}
  catch (e) {note('nogl'); return}
  map.addControl(new maplibregl.AttributionControl({compact:true}), 'bottom-right');
  if (!narrow()) map.addControl(new maplibregl.NavigationControl({showCompass:false}), 'bottom-right');
  map.touchZoomRotate.disableRotation();
  map.on('style.load', () => {
    if (map.getStyle().name !== 'vd-sat') duskStreets(); addLayers(); ready = true; paint(); paintRing();
    if (!introDone) {introDone = true; const x = open && find(open); if (x) map.jumpTo({center:[x.lon, x.lat], zoom:13.4}); else setTimeout(() => fitCity(true), 300)}
  });
  let warned = false;
  map.on('error', e => {if (warned) return; const u = String((e && e.error && (e.error.url || e.error.message)) || ''); if (/arcgisonline|openfreemap/.test(u) || (e && e.sourceId)) {warned = true; note('mapfail')}});
  for (const layer of ['vd-homes', 'vd-no']) {
    map.on('click', layer, e => {const f = e.features && e.features[0]; if (f) showDetail(f.properties.id, true)});
    map.on('mousemove', layer, e => {map.getCanvas().style.cursor = 'pointer'; const f = e.features && e.features[0]; if (f) setHover(f.properties.id)});
    map.on('mouseleave', layer, () => {map.getCanvas().style.cursor = ''; setHover(null)});
  }
  map.on('move', () => {if (hovered && !$('#hovercard').hidden) setHover(hovered)});
}
const note = k => {noteKey = k; const n = $('#mapnote'); n.hidden = false; n.textContent = t(k)};
$('#fit').addEventListener('click', () => fitCity());
$('#base').addEventListener('click', () => {
  base = base === 'sat' ? 'streets' : 'sat'; store.set('veedu-base', base); applyBase();
  if (map) {ready = false; $('#mapnote').hidden = true; noteKey = null; map.setStyle(base === 'sat' ? SAT : STREETS)}
});

/* ---------- start ---------- */
let timer = 0;
function change(typing) {
  save(); syncControls(); clearTimeout(timer);
  const run = () => {limit = 60; results = compute(); renderList(); paint(); setUrl()};
  typing ? timer = setTimeout(run, 150) : run();
}
setTopHeight(); translateStatic(); buildControls();
if (narrow()) toggleSheet(true);
if (open && find(open)) {const x = find(open); st.city = x.city; st.mode = x.kind === 'r' ? 'rent' : 'buy'; buildControls()}
if (params.get('list')) {st.mine = true; toast(t('sharedlist'))}
change(); startMap();
if (open && find(open)) showDetail(open, false);
})();
