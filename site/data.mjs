// Garage Reboot site content. Every page is generated from this file by site/build.mjs.
// Facts about local disposal sites come from the official pages linked in `sources`
// (checked Dec 15 2026). Hours change by season: pages always link the official page.

export const SITE_URL = (process.env.SITE_URL || 'https://garagereboot.vercel.app').replace(/\/$/, '');

export const BIZ = {
  name: 'Garage Reboot',
  phoneDisplay: '(587) 229-0648',
  phoneE164: '+15872290648',
  smsBody: "Hi Garage Reboot, here's a photo of what needs to go. Can I get a quote?",
  facebook: 'https://www.facebook.com/profile.php?id=61589686545956',
  gbp: 'https://g.page/r/CerXP-LQnaV0EAI',
  reviewLink: 'https://g.page/r/CerXP-LQnaV0EAI/review',
  hours: [
    { days: 'Mon to Sat', time: '7 am to 8 pm' },
    { days: 'Sun', time: '9 am to 5 pm' },
  ],
  ga: 'G-CBK1KRMSKM',
};

// Prices come from the previous site (Aldo's published rates).
export const PRICES = {
  haul: [
    { name: 'Mini load', range: '$80 to $120', fill: 0.12, desc: 'A few bags or a handful of items. Up to about 6 to 8 pieces.', crew: '1 crew member' },
    { name: 'Quarter truck', range: '$150 to $200', fill: 0.25, desc: 'A sofa, an appliance, or one corner of the garage.', crew: '2 crew members' },
    { name: 'Half truck', range: '$250 to $350', fill: 0.5, desc: 'A standard garage cleanout. Our most booked size.', crew: '2 crew + final sweep', popular: true },
    { name: 'Full truck', range: '$400 to $600', fill: 1, desc: 'A full garage, basement or estate. Everything goes.', crew: '2 to 3 crew + final sweep' },
  ],
  labour: [
    { name: '2 hours', range: '$120 to $160', desc: 'Load a rental truck or clear one room. You arrange disposal.' },
    { name: '4 hours', range: '$200 to $260', desc: 'Empty a garage or several rooms. Half-day job.' },
    { name: 'Full day', range: '$320 to $400', desc: 'A big job on your timeline. All the muscle and equipment.' },
  ],
  moving: [
    { name: 'Quick move', range: '$200 to $350', desc: 'Studio or 1 to 2 rooms, same city. Truck, blankets and straps.' },
    { name: 'Full home', range: '$400 to $700', desc: '3+ bedrooms, local. Full-size truck and a 2 to 3 person crew.' },
  ],
};

const CITY_LANDFILLS = 'https://www.calgary.ca/waste/drop-off/landfill-locations-and-hours.html';
const CITY_RATES = 'https://www.calgary.ca/waste/drop-off/landfill-rates.html';

// Shared, verified City of Calgary facts (2026 residential rates page, updated Jan 2026).
export const CALGARY_DUMP = {
  sites: [
    { name: 'Spyhill Landfill and Eco Centre', area: 'Northwest', address: '11808 69 Street NW', hours: 'Mon to Sat 7:30 am to 5 pm, closed Sunday (year round)' },
    { name: 'East Calgary Landfill and Eco Centre', area: 'Southeast', address: '3020 68 Street SE', hours: 'Nov to Mar: Mon to Fri 6 am to 5 pm, Sat 7:30 am to 5 pm, closed Sunday' },
    { name: 'Shepard Landfill and Eco Centre', area: 'Far southeast', address: '12111 68 Street SE', hours: 'Mon to Sat 7:30 am to 5 pm, closed Sunday (year round)' },
  ],
  rates: [
    ['Loads under 250 kg (550 lb)', '$25 flat per load'],
    ['Garbage, 250 kg and over', '$113 per tonne in 2026 ($118 from Jan 1 2027)'],
    ['Fridges, freezers, A/C (refrigerant)', '$17 per item plus weight'],
    ['Hard-to-handle loads (bulky, light, awkward)', '$275 surcharge per load'],
    ['Clean drywall or untreated wood', '$90 per tonne'],
    ['Yard waste', '$50 per tonne (free on seasonal drop-off dates)'],
    ['Electronics, tires, household hazardous waste, textiles', 'Free for residents'],
  ],
  sources: [CITY_LANDFILLS, CITY_RATES],
};

const IMG = {
  before: 'garage-before', after: 'garage-after', haul: 'garage-haul', indoor: 'indoor-cleanout', truck: 'truck-load',
};

// ---------------------------------------------------------------------------
// Services (Calgary). Each one targets a real query family from Search Console
// or Business Profile and answers it with real prices and real disposal facts.
// ---------------------------------------------------------------------------
export const SERVICES = [
  {
    slug: 'junk-removal-calgary',
    short: 'Junk removal',
    title: 'Junk Removal Calgary | From $80, Dump Fees Included | Garage Reboot',
    h1: 'Junk removal in Calgary, loaded and gone today',
    desc: 'Calgary junk removal from $80 with dump fees included. Two-person crew does all the lifting, priced by how much of the truck you fill. Text a photo for a quote.',
    img: IMG.truck,
    lead: 'Point at it and it goes. We carry everything out of your garage, basement, yard or condo, load it, and take it to donation, recycling or the landfill. You pay for the space it takes in the truck, with dump fees already in the price.',
    body: [
      ['What we take', null, ['Furniture, mattresses and box springs', 'Fridges, freezers, washers, dryers and stoves', 'Garage and basement clutter, boxes and bins', 'Exercise equipment, BBQs and patio sets', 'Renovation leftovers in reasonable amounts', 'Yard waste, branches and old fencing', 'Electronics and TVs (recycled, not landfilled)']],
      ['How the price works', 'We price by volume, not by the hour. A mini load starts at $80, a quarter truck runs $150 to $200, half a truck is $250 to $350, and a full truck is $400 to $600. The quote covers the crew, the truck, the loading and the disposal fees. Send a photo by text and we will give you a range before we show up, then confirm it on site before we lift anything.'],
      ['Why not just haul it to the dump yourself?', 'You can. The City charges a $25 flat fee for loads under 250 kg and $113 per tonne above that in 2026, plus $17 for each fridge or freezer and a $275 surcharge for bulky, awkward loads. Add a truck or trailer rental, two trips, and a Saturday. For anything bigger than a few bags, most people come out ahead letting a crew do it.'],
    ],
    faqs: [
      ['How fast can you come?', 'Same day when a crew is free, which is often. Call for the fastest answer. Online requests are answered as soon as we are off the truck.'],
      ['Do I have to be home?', 'Not always. If the items are outside or in an open garage, we can do the job and send you photos when it is done. Payment by e-transfer, card or cash.'],
      ['What can you not take?', 'Paint, chemicals, propane tanks and other hazardous waste must go to a City Eco Centre, where residents drop them off for free. We will point you to the closest one.'],
    ],
    related: ['garage-cleanout-calgary', 'furniture-removal-calgary', 'appliance-removal-calgary', 'calgary-dump-guide'],
  },
  {
    slug: 'garage-cleanout-calgary',
    short: 'Garage cleanouts',
    title: 'Garage Cleanout Calgary | Park Inside Again, From $250 | Garage Reboot',
    h1: 'Garage cleanouts in Calgary. Park inside again.',
    desc: 'Full garage cleanouts in Calgary from $250. We sort with you, haul the junk, donate what is good and sweep the floor. Same-day when a crew is free.',
    img: IMG.haul,
    lead: 'This is the job we named the company after. Years of boxes, broken tools, old bikes and mystery bins, cleared in an afternoon. You tell us what stays, we handle the rest and finish with a sweep so you can pull the car back in.',
    body: [
      ['What a cleanout includes', null, ['A walk-through with you to flag what stays', 'Sorting into keep, donate, recycle and dump', 'All lifting, loading and hauling', 'Donation drop-offs for items in good shape', 'Recycling for metal, electronics and cardboard', 'A final sweep of the floor']],
      ['Typical cost', 'Most single and double garages land at a half truck, $250 to $350. A garage that has not been touched in a decade can fill the truck, $400 to $600. If you only need hands and will handle disposal yourself, our labour-only blocks start at $120 for two hours with two people.'],
      ['Selling the house?', 'An empty, swept garage photographs better and shows the real square footage. Realtors book us before listing photos and after a sale closes. Tell us the date and we will plan around it.'],
    ],
    faqs: [
      ['How long does a garage take?', 'A typical double garage is two to four hours with two people. Heavier jobs get a third crew member.'],
      ['Can you help organize what is left?', 'We clear and sweep. If you want shelving rearranged or bins stacked while we are there, ask and we will do it as part of the labour time.'],
      ['Do you take old paint and chemicals?', 'No. Those go to a City Eco Centre for free. We set them aside in one spot so the drop-off takes you five minutes.'],
    ],
    related: ['junk-removal-calgary', 'estate-cleanout-calgary', 'move-out-cleanout-calgary', 'junk-removal-cost-calgary'],
  },
  {
    slug: 'furniture-removal-calgary',
    short: 'Furniture removal',
    title: 'Furniture Removal Calgary | Couches, Sectionals, Dressers | Garage Reboot',
    h1: 'Furniture removal in Calgary, any floor, any stairwell',
    desc: 'Couch, sectional, dresser and office furniture removal in Calgary. Two-person crew, stairs and condos included. Single items from $80. Donated when possible.',
    img: IMG.indoor,
    lead: 'The sectional that came in through the window, the dresser on the third floor, the pull-out couch nobody can lift. We bring two people, blankets and straps, take it out without marking your walls, and donate it when it is still good.',
    body: [
      ['Common pickups', null, ['Couches, sectionals and recliners', 'Mattresses and bed frames', 'Dressers, wardrobes and bookshelves', 'Dining sets and patio furniture', 'Desks, office chairs and filing cabinets', 'Pianos and very heavy pieces (ask first)']],
      ['Pricing', 'One or two pieces usually fit a mini load, $80 to $120. A living room set is about a quarter truck, $150 to $200. Condo jobs with elevators and long hallways are welcome. Tell us the floor and whether there is an elevator when you text.'],
      ['Donate first', 'If the piece is clean and in usable shape we take it to a donation centre before the landfill. Couches with tears, stains or pet damage are rarely accepted by charities, so those get disposed of properly.'],
    ],
    faqs: [
      ['Can you take it apart?', 'Yes. We bring tools to remove legs, split sectionals and take apart bed frames that will not fit through a door.'],
      ['Do you pick up from condos?', 'Yes. Book the elevator if your building requires it and let us know the time window.'],
      ['Is a single couch worth booking?', 'Yes. A single item is a mini load starting at $80, dump fees included.'],
    ],
    related: ['mattress-removal-calgary', 'appliance-removal-calgary', 'moving-help-calgary', 'junk-removal-calgary'],
  },
  {
    slug: 'appliance-removal-calgary',
    short: 'Appliance removal',
    title: 'Appliance Removal Calgary | Fridges, Washers, Hot Tubs | Garage Reboot',
    h1: 'Appliance removal in Calgary, freon and all',
    desc: 'Fridge, freezer, washer, dryer, stove and hot tub removal in Calgary. We handle the refrigerant fee and the stairs. From $80. Same-day when available.',
    img: IMG.truck,
    lead: 'Old fridges and freezers cannot just go in the bin. The City charges a refrigerant removal fee on every one, and they are heavy, awkward and usually in a basement. We carry them up, load them, and take them where they belong.',
    body: [
      ['Appliances we remove', null, ['Fridges, freezers and bar fridges', 'Washers and dryers', 'Stoves, ovens, dishwashers and microwaves', 'Air conditioners and dehumidifiers', 'Water heaters (disconnected)', 'Hot tubs (cut down on site, quoted separately)']],
      ['The freon fee, explained', 'The City of Calgary adds a $17 refrigerant surcharge to every fridge, freezer, air conditioner or water cooler, whether the refrigerant has been removed or not, plus the weight of the item. When we haul it, that fee is part of your quote, not a surprise at the scale.'],
      ['Price', 'A single appliance is usually a mini load, $80 to $120. A washer, dryer and fridge together sit around a quarter truck, $150 to $200. Hot tubs need cutting and are quoted from a photo.'],
    ],
    faqs: [
      ['Do you disconnect appliances?', 'We unplug and move them. Gas lines and hard-wired water connections should be shut off by a licensed trade first.'],
      ['Can you take a fridge with food in it?', 'Please empty it first. Spoiled food is a mess for everyone and some facilities will refuse it.'],
      ['What happens to the metal?', 'Appliances are scrap metal. Working units in good shape can go to reuse, the rest are recycled.'],
    ],
    related: ['junk-removal-calgary', 'calgary-dump-guide', 'furniture-removal-calgary', 'garage-cleanout-calgary'],
  },
  {
    slug: 'mattress-removal-calgary',
    short: 'Mattress removal',
    title: 'Mattress Removal Calgary | Same-Day Pickup From $80 | Garage Reboot',
    h1: 'Mattress removal in Calgary without the wrestling match',
    desc: 'Mattress and box spring removal in Calgary from $80, dump fees included. We carry it down the stairs and out of the building. Same-day when a crew is free.',
    img: IMG.indoor,
    lead: 'A queen mattress does not fit in most cars and nobody wants it on the side of the alley. We take it from the bedroom, carry it out, and handle the drop-off. Add a frame or a box spring for barely anything more.',
    body: [
      ['What we pick up', null, ['Mattresses of any size, including memory foam', 'Box springs and bunkie boards', 'Bed frames and headboards (taken apart on site)', 'Futons and sofa beds', 'Crib and youth mattresses']],
      ['Pricing', 'One mattress set is a mini load, $80 to $120. Several sets from a rental or a move-out fall into the quarter truck range, $150 to $200.'],
      ['Leaving it out for garbage day?', 'Calgary residential carts will not take a mattress. Dumped mattresses in alleys are a bylaw issue. A same-day pickup is the easy way out.'],
    ],
    faqs: [
      ['Can a mattress be donated?', 'Rarely. Most charities will not accept used mattresses for hygiene reasons, so we take them to the proper disposal facility.'],
      ['Do you take bed bug mattresses?', 'Tell us first. It needs to be fully wrapped in plastic before we carry it.'],
    ],
    related: ['furniture-removal-calgary', 'move-out-cleanout-calgary', 'junk-removal-calgary'],
  },
  {
    slug: 'estate-cleanout-calgary',
    short: 'Estate cleanouts',
    title: 'Estate Cleanout Calgary | Respectful Full-House Clear-Outs | Garage Reboot',
    h1: 'Estate cleanouts in Calgary, handled with care',
    desc: 'Respectful estate and full-house cleanouts in Calgary. We sort keepsakes, donate, recycle and clear the rest. Hoarding and heavy cleanouts too. Free quote.',
    img: IMG.indoor,
    lead: 'Clearing a parent\'s home is hard enough without the heavy lifting. We work at your pace, set aside photos, papers and anything that looks personal, donate what can be reused, and leave the house empty and swept for the realtor or the next family.',
    body: [
      ['How an estate cleanout works', null, ['A walk-through, in person or by video, to agree on what stays', 'Papers, photos and valuables set aside for you', 'Furniture and household goods donated where accepted', 'Metal, electronics and cardboard recycled', 'Everything else hauled and disposed of properly', 'Rooms left empty and swept']],
      ['Heavy and hoarding cleanouts', 'Some homes have years of build-up. We have done it before, we do not judge, and we work quietly so neighbours are not watching a show. For homes with biohazards, needles or mould, a specialized remediation company should go first. We can clear the contents after.'],
      ['Cost', 'A full house is priced by truckloads. Most estates are one to three full trucks, $400 to $600 each. We give a written range before starting.'],
    ],
    faqs: [
      ['Can you work with an executor who lives out of town?', 'Yes. We can do a video walk-through, send photos as we go, and take payment by e-transfer.'],
      ['Do you buy items?', 'No. We focus on clearing the space. If you think something has value, have it appraised first and we will work around it.'],
      ['Can you also clear a storage unit for the estate?', 'Yes. See our storage unit cleanout service.'],
    ],
    related: ['storage-unit-cleanout-calgary', 'move-out-cleanout-calgary', 'garage-cleanout-calgary', 'junk-removal-cost-calgary'],
  },
  {
    slug: 'move-out-cleanout-calgary',
    short: 'Move-out cleanouts',
    title: 'Move-Out & Tenant Cleanouts Calgary | Landlords, Foreclosures | Garage Reboot',
    h1: 'Move-out, tenant and foreclosure cleanouts in Calgary',
    desc: 'Leftover junk after a move or a tenant? We clear apartments, rentals and foreclosures in Calgary fast so you can clean, list or rent. From $150.',
    img: IMG.indoor,
    lead: 'The tenant left, the moving truck is gone, and half a basement of stuff is still there. We clear rentals, condos and foreclosed homes quickly so the cleaners, painters and photographers can get in.',
    body: [
      ['Who books this', null, ['Landlords after a tenant leaves', 'Property managers between leases', 'Realtors before listing photos', 'Homeowners on moving day', 'Banks and trustees for foreclosure cleanouts']],
      ['Fast turnaround', 'Tell us the possession date and we will work backwards from it. Same-day is possible when a crew is free. We can work while you are not on site and send photos when done.'],
      ['Price', 'A few leftover pieces are a mini or quarter load, $80 to $200. A full apartment of furniture is usually a half to full truck, $250 to $600.'],
    ],
    faqs: [
      ['Do you also clean?', 'We sweep. For a deep clean, book a cleaner after us so they are not working around junk.'],
      ['Can you invoice a company?', 'Yes. Property managers and realtors get an invoice with photos of the cleared unit.'],
    ],
    related: ['estate-cleanout-calgary', 'furniture-removal-calgary', 'mattress-removal-calgary', 'moving-help-calgary'],
  },
  {
    slug: 'storage-unit-cleanout-calgary',
    short: 'Storage unit cleanouts',
    title: 'Storage Unit Cleanout Calgary | Stop Paying Rent on Junk | Garage Reboot',
    h1: 'Storage unit cleanouts in Calgary',
    desc: 'Clear out a Calgary storage unit in one trip. We sort, donate and haul so you can stop paying monthly rent. Half-unit and full-unit pricing. Free quote.',
    img: IMG.truck,
    lead: 'If you are paying every month to store things you have not opened in years, it is time. We meet you at the facility, sort with you, and haul everything that is not coming home.',
    body: [
      ['How it works', null, ['Send a photo of the open unit for a range', 'Meet us at the facility at a booked time', 'Point out what goes home with you', 'We load the rest and sweep the unit', 'Donations dropped off, the rest disposed of properly']],
      ['Price', 'A 5x10 unit is usually a half truck, $250 to $350. A packed 10x20 can be a full truck or more. If we need two trips, you will know before we start.'],
    ],
    faqs: [
      ['Do I need to be there?', 'Usually yes, since most facilities require the renter on site or a gate code. We keep it quick.'],
      ['Can you move some items to my house?', 'Yes. Our moving service can take the keep pile home in the same visit.'],
    ],
    related: ['estate-cleanout-calgary', 'moving-help-calgary', 'junk-removal-calgary'],
  },
  {
    slug: 'yard-waste-removal-calgary',
    short: 'Yard waste and bin alternative',
    title: 'Yard Waste Removal Calgary | Cheaper Than a Bin Rental | Garage Reboot',
    h1: 'Yard waste and cleanup removal, no bin needed',
    desc: 'Branches, sod, old fencing and yard cleanup hauled away in Calgary. Often cheaper than renting a bin, and we do the loading. From $80.',
    img: IMG.haul,
    lead: 'Renting a bin means it sits on your driveway for a week and you still do all the lifting. We show up, load your branches, sod, broken fence boards and patio junk, and leave the same hour.',
    body: [
      ['What we haul from yards', null, ['Branches and tree trimmings', 'Leaves and garden waste in bags', 'Sod and soil in reasonable amounts', 'Old fencing, decking and lattice', 'Sheds taken apart, playsets and trampolines', 'Patio furniture and broken BBQs']],
      ['Bin rental or a crew?', 'A bin makes sense when a project creates waste over several days. For a one-time cleanup, a crew is usually faster and similar or lower in cost, because loading is included and nothing sits on your driveway or needs a permit on the street.'],
      ['Free options to know about', 'The City accepts yard waste for free on its seasonal spring and fall drop-off dates, and charges $50 per tonne outside those dates. Small amounts of leaves and grass can also go in your green cart.'],
    ],
    faqs: [
      ['Do you remove sod and soil?', 'Yes, in reasonable amounts. Soil is very heavy, so it is quoted by weight from a photo.'],
      ['Do you cut down trees?', 'No. We haul the branches after an arborist cuts them.'],
    ],
    related: ['junk-removal-calgary', 'junk-removal-cost-calgary', 'calgary-dump-guide'],
  },
  {
    slug: 'commercial-junk-removal-calgary',
    short: 'Commercial and office',
    title: 'Commercial Junk Removal Calgary | Offices, Retail, Rentals | Garage Reboot',
    h1: 'Commercial junk removal for Calgary offices and shops',
    desc: 'Office furniture, retail fixtures and business cleanouts across Calgary. After-hours and weekend jobs available. Invoices with photos. Free quote.',
    img: IMG.truck,
    lead: 'Desks, cubicle panels, old shelving and the back room nobody has touched. We clear business spaces on your schedule, including evenings and weekends so it does not interrupt customers.',
    body: [
      ['Business jobs we do', null, ['Office furniture and cubicles', 'Retail fixtures and shelving', 'Restaurant tables and chairs', 'Warehouse and back-room cleanouts', 'Rental and Airbnb turnovers', 'End-of-lease space handovers']],
      ['How we bill', 'Volume-based pricing, the same as residential, with an invoice and before and after photos. Recurring pickups for property managers can be scheduled.'],
    ],
    faqs: [
      ['Can you work after hours?', 'Yes. Evening and weekend slots are available on request.'],
      ['Do you take e-waste from offices?', 'Yes. Computers, monitors and printers go to electronics recycling, not the landfill.'],
    ],
    related: ['junk-removal-calgary', 'move-out-cleanout-calgary', 'moving-help-calgary'],
  },
  {
    slug: 'moving-help-calgary',
    short: 'Moving and labour',
    title: 'Moving Help Calgary | Small Moves & Hourly Labour From $120 | Garage Reboot',
    h1: 'Small moves and moving labour in Calgary',
    desc: 'Two-person moving help in Calgary. Load a rental truck from $120 for 2 hours, or a quick move with our truck from $200. Students, condos and small homes.',
    img: IMG.haul,
    lead: 'Not every move needs a big moving company. For studios, condos, students and loading a U-Haul, two strong people and a truck do the job for a lot less.',
    body: [
      ['Two ways to book', null, ['Labour only: we load or unload your rental truck. 2 hours $120 to $160, 4 hours $200 to $260, full day $320 to $400.', 'Truck and crew: quick moves from $200 to $350 for 1 to 2 rooms, full homes from $400 to $700.', 'Blankets, straps and dollies included either way.']],
      ['Move and clear in one visit', 'Moving out is when the junk shows up. We can haul the things that are not coming with you on the same visit, so you do not pay to move them.'],
    ],
    faqs: [
      ['Do you move pianos or gun safes?', 'Ask first with a photo. Some very heavy items need specialty movers.'],
      ['Do you move outside Calgary?', 'Yes, to and from towns around Calgary. Distance is added to the quote.'],
    ],
    related: ['move-out-cleanout-calgary', 'furniture-removal-calgary', 'storage-unit-cleanout-calgary'],
  },
];

// ---------------------------------------------------------------------------
// Guides: informational pages that match real searches (dump hours and fees,
// bin rental vs junk removal). Pure useful facts, sourced, with a soft CTA.
// ---------------------------------------------------------------------------
export const GUIDES = [
  {
    slug: 'calgary-dump-guide',
    short: 'Calgary dump guide',
    title: 'Calgary Dump Hours, Locations & 2026 Fees (Spyhill, East Calgary, Shepard)',
    h1: 'Calgary dump guide: hours, locations and 2026 fees',
    desc: 'Where the Calgary landfills are, when they are open, and what a load costs in 2026: $25 under 250 kg, $113/tonne above, $17 per fridge. Plus what is free.',
    img: IMG.truck,
  },
  {
    slug: 'junk-removal-cost-calgary',
    short: 'Junk removal cost',
    title: 'Junk Removal Cost in Calgary (2026): Truck Loads vs Bin Rental vs DIY',
    h1: 'What junk removal costs in Calgary, honestly',
    desc: 'Real 2026 numbers for Calgary: our truck-load prices, City landfill fees, and when a bin rental or a DIY dump run makes more sense.',
    img: IMG.haul,
  },
];

// ---------------------------------------------------------------------------
// Towns around Calgary. Kept only where we have real local facts and real
// search demand (Search Console impressions May to Dec 2026). Others redirect
// to /service-areas so we never publish thin look-alike pages.
// ---------------------------------------------------------------------------
export const TOWNS = [
  {
    slug: 'airdrie', name: 'Airdrie', drive: 30, dir: 'north on Highway 2',
    intro: 'Airdrie is a short run up the QEII, so we treat it like any Calgary job: same prices, same-day when a crew is free, no travel fee for standard jobs.',
    disposal: {
      title: 'Where junk goes in Airdrie',
      text: 'The City of Airdrie runs its own Recycle Depot and Transfer Site for residents. They are built for household volumes. Bulky loads, renovation debris and full cleanouts usually end up at a landfill, and the closest City of Calgary site from Airdrie is Spyhill in the northwest.',
      links: [['City of Airdrie waste and recycling', 'https://www.airdrie.ca/index.cfm?serviceID=1497'], ['Calgary landfill hours', CITY_LANDFILLS]],
    },
    jobs: ['Garage cleanouts', 'Move-out cleanouts for rentals', 'Furniture and appliance pickups'],
    neighbours: ['crossfield', 'irricana', 'cochrane'],
  },
  {
    slug: 'cochrane', name: 'Cochrane', drive: 30, dir: 'west on Highway 1A',
    intro: 'Cochrane jobs run the same way as Calgary ones. We come out the 1A, load up, and take it where it belongs.',
    disposal: {
      title: 'Where junk goes in Cochrane',
      text: 'The Town of Cochrane Eco Centre is designed for small volumes. The Town itself says large loads should go to facilities built for them, such as the City of Calgary landfills. The Eco Centre charges $3 per extra bag or $30 per truckload of household waste, $40 for items with Freon, and does not accept construction waste.',
      links: [['Town of Cochrane Eco Centre', 'https://www.cochrane.ca/ecocentre'], ['Calgary landfill hours', CITY_LANDFILLS]],
    },
    jobs: ['Garage and basement cleanouts', 'Acreage and outbuilding cleanups', 'Estate cleanouts'],
    neighbours: ['airdrie', 'crossfield'],
  },
  {
    slug: 'chestermere', name: 'Chestermere', drive: 20, dir: 'east on 17 Avenue / Highway 1A',
    intro: 'Chestermere is right next door. Same prices as Calgary, and same-day is often possible.',
    disposal: {
      title: 'Where junk goes in Chestermere',
      text: 'The City of Chestermere Eco Centre takes recyclables, small appliances, electronics and branches (chipped into free mulch for residents). It no longer accepts tires. For bulky garbage and big cleanouts, the closest City of Calgary landfill is East Calgary at 3020 68 Street SE.',
      links: [['City of Chestermere curbside and Eco Centre', 'https://thecityofchestermere.ca/residentialservices/recycling-garbage/'], ['Calgary landfill hours', CITY_LANDFILLS]],
    },
    jobs: ['Garage cleanouts', 'Lake-house and patio furniture removal', 'Move-out cleanouts'],
    neighbours: ['langdon', 'strathmore'],
  },
  {
    slug: 'okotoks', name: 'Okotoks', drive: 25, dir: 'south on Highway 2',
    intro: 'Okotoks is one of our most common drives. No travel fee for standard jobs, and same-day when a crew is free.',
    disposal: {
      title: 'Where junk goes in Okotoks',
      text: 'The Okotoks Eco Centre at 1118 North Railway Street takes recycling, electronics, hazardous waste, lightbulbs, and grass and leaves. Landfill waste goes to the Foothills Regional Landfill, which the Town notes is operated independently with its own hours and rates.',
      links: [['Town of Okotoks Eco Centre', 'https://www.okotoks.ca/node/6952'], ['Foothills Regional Landfill', 'https://foothillslrrc.com']],
    },
    jobs: ['Garage cleanouts', 'Estate cleanouts', 'Hot tub and appliance removal'],
    neighbours: ['high-river'],
  },
  {
    slug: 'high-river', name: 'High River', drive: 40, dir: 'south on Highway 2',
    intro: 'High River has been part of our service area since day one. Same truck, same crew, same prices.',
    disposal: {
      title: 'Where junk goes in High River',
      text: 'The Town Recycling Centre is at 640 7 Street NW and is open most days of the week. Garbage beyond what fits in your cart goes to the Foothills Regional Landfill and Resource Recovery Centre.',
      links: [['Town of High River garbage and disposal', 'https://highriver.ca/town-services/public-works/garbage-carts-and-disposal-information'], ['Foothills Regional Landfill', 'https://foothillslrrc.com']],
    },
    jobs: ['Garage and shop cleanouts', 'Move-out cleanouts', 'Estate cleanouts'],
    neighbours: ['okotoks'],
  },
  {
    slug: 'strathmore', title: 'Strathmore Junk Removal + Recycle Yard Hours & Dump Info | Garage Reboot', name: 'Strathmore', drive: 45, dir: 'east on the Trans-Canada',
    intro: 'Strathmore searches find us more than anywhere outside Calgary, so here is the local info people are looking for, and how we can help when the load is too big for the recycle yard.',
    disposal: {
      title: 'Strathmore recycle yard: hours and what it takes',
      text: 'The Strathmore recycling facility is at 103 Huxted Way. Since October 2026 it is run with Circular Materials and is open Wednesday to Sunday, 9 am to 5 pm, closed Monday, Tuesday and stat holidays (closing at 3 pm on December 24 and 31). It takes household recycling, e-waste, hazardous waste and yard waste. The Take It or Leave It centre for clean, reusable household items is open on weekends only. For garbage, furniture and bulky loads, Wheatland County runs waste transfer sites in the area.',
      links: [['Town of Strathmore recycling facility', 'https://www.strathmore.ca/living-here/resident-services/recycling-organics-and-composting/recycling-facility/'], ['Wheatland County waste transfer sites', 'https://wheatlandcounty.ca/wastetransfersites/']],
    },
    jobs: ['Estate cleanouts', 'Furniture and mattress removal', 'Garage and shop cleanouts'],
    neighbours: ['langdon', 'chestermere'],
  },
  {
    slug: 'langdon', title: 'Langdon Junk Removal & Reno Debris Pickup | Garage Reboot', name: 'Langdon', drive: 35, dir: 'east on Glenmore Trail / Highway 560',
    intro: 'Langdon is a quick trip east. Same pricing as Calgary for standard jobs.',
    disposal: {
      title: 'Where junk goes in Langdon',
      text: 'Rocky View County runs the Langdon Transfer Site at 505 Railway Ave NE, with winter hours of 9 am to 5 pm and summer hours of 11 am to 7 pm on its open days. It takes household garbage, recycling and appliances (with a Freon fee), but cannot accept large amounts of renovation and construction material. Homeowners have to get that to a proper facility themselves, which is where we come in.',
      links: [['Rocky View County: Langdon Transfer Site', 'https://www.rockyview.ca/langdon-transfer-site']],
    },
    jobs: ['Renovation debris removal', 'Garage cleanouts', 'Appliance removal'],
    neighbours: ['chestermere', 'strathmore'],
  },
  {
    slug: 'crossfield', title: 'Crossfield Junk Removal, Movers & Transfer Station Info | Garage Reboot', name: 'Crossfield', drive: 40, dir: 'north on Highway 2',
    intro: 'Crossfield is just past Airdrie on the QEII. We are up there regularly.',
    disposal: {
      title: 'Crossfield transfer station',
      text: 'The Crossfield transfer station and recycling depot is at 33 Laut Crescent, open to Crossfield and Rocky View County residents. It is operated by Environmental 360 Solutions and opens 10 am to 5 pm on most weekdays plus Saturday in summer, with the open days changing between summer (May to September) and winter. Questions go to (403) 945-1492.',
      links: [['Town of Crossfield garbage and recycling', 'https://www.crossfieldalberta.civikit.com/node/476']],
    },
    jobs: ['Moving help and small moves', 'Garage cleanouts', 'Acreage cleanups'],
    neighbours: ['airdrie', 'carstairs'],
  },
  {
    slug: 'irricana', title: 'Irricana Dump Hours, Junk Removal & Moving Help | Garage Reboot', name: 'Irricana', drive: 45, dir: 'northeast on Highway 9',
    intro: 'People search for the Irricana dump and for movers more than anything else here, so this page covers both.',
    disposal: {
      title: 'Irricana dump (transfer site): hours and rules',
      text: 'Rocky View County runs the Irricana Transfer Site at 263220 Township Road 274. It opens Wednesdays and Saturdays (9 am to 5 pm in winter, and 11 am to 7 pm on summer Wednesdays). Town of Irricana residents pay a $25 non-resident fee on Wednesdays, but not on Saturdays. Household garbage needs one tag-a-bag ticket per bag. Appliances are accepted with a Freon fee, and the County asks you to call ahead for large loads at 403-230-1401.',
      links: [['Rocky View County: Irricana Transfer Site', 'https://www.rockyview.ca/irricana-transfer-site']],
    },
    jobs: ['Moving help, in town and to Calgary', 'Junk removal when the load is too big for tag-a-bag', 'Estate and acreage cleanouts'],
    neighbours: ['acme', 'airdrie'],
  },
  {
    slug: 'carstairs', title: 'Carstairs Junk Removal & Moving Help | Garage Reboot', name: 'Carstairs', drive: 50, dir: 'north on Highway 2',
    intro: 'Carstairs is about 50 minutes up Highway 2. We book jobs there regularly, and pair them with Crossfield and Didsbury runs.',
    disposal: {
      title: 'Where junk goes in Carstairs',
      text: 'The Town collects garbage and recycling at the curb and keeps a compost bin at 229 9 Avenue North from April through October. Bulky waste goes to the Didsbury Landfill and Waste Transfer Site, run by the Mountain View Regional Waste Commission.',
      links: [['Town of Carstairs garbage and recycling', 'https://www.carstairs.ca/p/garbage-recycling']],
    },
    jobs: ['Moving help', 'Garage cleanouts', 'Estate cleanouts'],
    neighbours: ['crossfield'],
  },
  {
    slug: 'acme', title: 'Acme Dump Hours (Transfer Site) & Junk Removal | Garage Reboot', name: 'Acme', drive: 60, dir: 'northeast on Highway 9',
    intro: 'Acme is about an hour out. We book it when we can pair it with Irricana or Beiseker jobs, which keeps the travel cost down.',
    disposal: {
      title: 'Acme dump (transfer site): hours and what it takes',
      text: 'The Acme Transfer Site is open Tuesday, Thursday and Saturday, 9 am to 5 pm, closed stat holidays, with half days on December 24 and 31. It takes bagged garbage, tree branches and bulk oil and filters. It does not take un-bagged items, concrete or building materials, shingles, insulation or chemicals. A metal and rubble bin is only there for two weeks each September. Phone 403-510-7383 during open hours.',
      links: [['Village of Acme transfer site', 'https://acme.ca/transfer-site']],
    },
    jobs: ['Furniture and appliance removal', 'Renovation and shed debris (not accepted at the transfer site)', 'Estate cleanouts'],
    neighbours: ['irricana'],
  },
];

// Old town URLs that had no real local substance: 301 to the hub.
export const RETIRED_TOWNS = ['didsbury', 'olds', 'innisfail', 'red-deer', 'lacombe', 'sylvan-lake', 'ponoka', 'wetaskiwin', 'camrose', 'sundre', 'de-winton', 'nanton', 'vulcan', 'claresholm', 'fort-macleod', 'lethbridge', 'coaldale', 'taber', 'cardston', 'gleichen', 'bassano', 'brooks', 'medicine-hat', 'beiseker', 'three-hills', 'trochu', 'drumheller', 'stettler', 'canmore', 'banff', 'rocky-mountain-house', 'bragg-creek', 'millarville', 'black-diamond', 'turner-valley'];

export const FAR_AREAS = [
  ['North', 'Didsbury, Olds, Innisfail, Red Deer, Sylvan Lake'],
  ['South', 'De Winton, Nanton, Vulcan, Claresholm, Fort Macleod, Lethbridge'],
  ['East', 'Gleichen, Bassano, Brooks'],
  ['Northeast', 'Beiseker, Three Hills, Drumheller'],
  ['West', 'Bragg Creek, Canmore, Black Diamond, Turner Valley'],
];
