export const SITE = {
  name: 'KSB Trucking Inc',
  short: 'KSB Trucking',
  mc: '1696241',
  dot: '4341250',
  street: '',
  city: 'Brampton',
  region: 'ON',
  postal: '',
  email: 'info@ksbtrucking.com',
  safer:
    'https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=4341250',
  people: [
    { name: 'Kevin (Kulvir) Brar', role: 'Main office line', phone: '647-529-2927', tel: '+16475292927' },
    { name: 'Kim Toor', role: 'Dispatch & operations', phone: '647-540-3699', tel: '+16475403699' },
  ],
}

export const SERVICES: { n: string; t: string; d: string; img: string; stage?: string; href?: string; cta?: string }[] = [
  {
    n: '01',
    t: 'Dry van',
    d: 'A 53-foot dry van, full truckload or partial, pickup to delivery. Single pick or multi-stop.',
    img: 'real-dryvan',
    stage: 'real-dryvan-tall',
  },
  {
    n: '02',
    t: 'Reefer',
    d: 'Refrigerated, temperature-controlled freight in 53-foot reefers, across the border and back. Send your set point with the load details.',
    img: 'night',
  },
  {
    n: '03',
    t: 'Cross-border',
    d: 'All over Canada into the United States and back, crossing at Detroit, Port Huron, Buffalo and Lacolle. Dispatch files the eManifest and keeps your customs broker in the loop on PAPS.',
    img: 'bridge',
  },
  {
    n: '04',
    t: 'Partial loads',
    d: 'Space on a trailer already heading your way. Ask what fits on the lanes we run each week.',
    img: 'interior',
  },
  {
    n: '05',
    t: 'Updates & paperwork',
    d: 'Check calls at pickup, at the border and on delivery. Signed proof of delivery and a clean invoice follow every load.',
    img: 'dispatch',
  },
  {
    n: '06',
    t: 'Aggregate hauling',
    d: 'Live bottom and end dump work for gravel, sand, stone, asphalt millings and soil, for Ontario job sites, contractors and pits and quarries.',
    img: 'real-sidedump',
    href: '#aggregate',
    cta: 'Aggregate hauling',
  },
]

export const AGGREGATE = [
  {
    t: 'Live bottom',
    d: 'Live bottom trailers unload from a moving floor, so material comes out clean and controlled with the trailer level. Suited to asphalt, sand, gravel and topsoil.',
  },
  {
    t: 'End dump',
    d: 'End dump trailers for aggregate, fill and construction material, tipped where you need it on site.',
  },
  {
    t: 'Where we work',
    d: 'Ontario job sites, contractors, and pits and quarries. Send the material, pickup, drop and dates, and dispatch comes back with a rate.',
  },
]

export const MATERIALS = ['Gravel', 'Sand', 'Stone', 'Asphalt millings', 'Soil and topsoil', 'Fill']

export const REGIONS = [
  { r: 'Midwest', s: ['Ohio', 'Michigan', 'Indiana', 'Illinois', 'Wisconsin', 'Minnesota', 'Missouri'] },
  { r: 'Northeast', s: ['New York', 'Pennsylvania', 'New Jersey', 'Connecticut', 'Maryland'] },
  { r: 'South', s: ['Kentucky', 'Oklahoma', 'Texas'] },
]

export const LANE_CITIES = [
  'Columbus', 'Pittsburgh', 'Harrisburg', 'Newark', 'Hartford', 'Syracuse', 'Hagerstown',
  'Chicago', 'Milwaukee', 'Minneapolis', 'Grand Rapids', 'Indianapolis', 'Louisville',
  'St. Louis', 'Oklahoma City', 'Dallas',
]

export const PRINCIPLES = [
  {
    t: 'One desk, one number',
    d: 'You talk to the people moving your freight. Dispatch picks up the phone and knows where the truck is.',
  },
  {
    t: 'Updates before you ask',
    d: 'We call in at pickup, at the border and at delivery, and we tell you early if anything changes.',
  },
  {
    t: 'Careful with the load',
    d: 'Sealed doors, secured pallets and a driver who checks the freight before signing for it.',
  },
  {
    t: 'Paperwork done right',
    d: 'Rate confirmations, customs filings, proof of delivery and invoices, sent promptly and kept in order.',
  },
]

export const ROAD = [
  { img: 'real-night-dryvan', t: 'Year-round, day and night', d: 'Our dry vans keep moving through Canadian winters and night pickups.' },
  { img: 'farm', t: 'Into the Midwest', d: 'Ohio, Indiana, Illinois and beyond.' },
  { img: 'cab', t: 'Early starts', d: 'Planned around receiving hours and border wait times.' },
  { img: 'city', t: 'Into the Northeast', d: 'New York, New Jersey, Pennsylvania, Connecticut.' },
  { img: 'aerial', t: 'Long haul south', d: 'Kentucky, Texas and Oklahoma.' },
]
