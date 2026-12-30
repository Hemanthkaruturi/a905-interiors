/* Standardized quotation data for A-905.
   Every line of every vendor PDF is mapped to exactly one item here.
   Run `node check.js` after editing: it proves the lines still add up to each vendor's own total.

   status: full     = the item is priced
           partial  = priced, but covers clearly less than the design shows
           missing  = needed for the design, not in the quote
           included = no separate price, vendor says it is covered
           bundled  = paid for inside another item's line; bundle:true marks the line that covers several items
           unclear  = vendor's document does not say
   lines:  [text from the quote, amount in rupees, billed sq ft; null = no area; 0 = counts in the rate but adds no area] */
window.DATA = {
vendors: {
  dlife:    {name:"DLIFE Interiors", short:"DLIFE", contact:"Dippta Saha", date:"29 Dec 2026", total:1465120, discount:30000, /* special discount on the whole bill, before GST */ gst:0.18, /* added on top; every other vendor includes GST, as the owner confirmed */ file:"10 DLIFE Interiors Revised Quote 29-Dec-2026.pdf", type:"Factory-made, national company", core:"Fibreboard, with some plywood and PVC board"},
  elevated: {name:"Elevated Interio", short:"Elevated", contact:"Sunil Kumar", date:"Dec 2026", total:2029110, /* PDF prints 20,79,110; 50,000 is paid separately by the owner and left out */ file:"02 Sunil Kumar Quote Dec-2026.pdf", type:"Local contractor", core:"710 BWP plywood, veneer finish"},
  william:  {name:"William Designs", short:"William", contact:"No name or number on quote", date:"29 Dec 2026", total:1861600, file:"11 William Interiors Revised Quote 29-Dec-2026.pdf", type:"Local design firm", core:"710 BWP plywood, 16 mm, laminate or veneer finish"},
  greenview:{name:"Greenview Interiors", short:"Greenview", contact:"Sudarshan Reddy", date:"25 and 27 Dec 2026", total:1810580, /* 15,98,580 (27 Dec revision) + 2,12,000 (file 05). Files 03 and 04 are older versions and are not counted. */ file:"Greenview revised quote of 27-Dec-2026, and 05 Misc Works Quote for paint, stone, wiring and lights", type:"Local design firm", core:"710 marine plywood, 19 mm, laminate finish"},
  naisthika:{name:"Naisthika Interiors", short:"Naisthika", contact:"No name or number on quote", date:"27 Dec 2026", total:2084607.87, /* price includes GST as negotiated by the owner, although the quote says it does not */ file:"07 Naisthika Interiors Quote 27-Dec-2026.pdf", type:"Local design firm", core:"Century Sainik ply, block board shutters, laminate finish"},
  infinite: {name:"Infinite Interiors", short:"Infinite", contact:"No contact person on quote", date:"28 Dec 2026", total:1744182, /* price includes GST as negotiated by the owner; the quote does not mention it */ file:"08 Infinite Interiors Quote 28-Dec-2026.pdf", type:"Local design firm", core:"710 BWP plywood, laminate finish"},
  decor:    {name:"Decor Space Interio", short:"Decor Space", contact:"No contact person on quote", date:"28 Dec 2026", total:1661950, /* shows GST as 0%; treated as included, like the other local vendors */ file:"09 Decor Space Interio Quote 28-Dec-2026.pdf", type:"Local design firm", core:"710 BWP Gurjan plywood, laminate finish, acrylic kitchen"},
  oriva:    {name:"Oriva Living", short:"Oriva", contact:"No name or number on quote", date:"30 Dec 2026", /* from the file name; the quote has no date */ total:1849925, /* treated as including GST, like the other local vendors; the quote says "GST, if applicable, will be shown in the final invoice" */ file:"12 Oriva Living Quote 30-Dec-2026.pdf", type:"Local design firm", core:"710 BWP Gurjan plywood, 18 mm, laminate finish"}
},

rooms: [
 {id:"foyer", name:"Entrance", box:[37,96,30,4], imgs:["hall-000"]},
 {id:"living", name:"Living room", box:[41.5,66,25.5,29], imgs:["hall-001","hall-002"]},
 {id:"dining", name:"Dining, wash and pooja", box:[41.5,15.5,25.5,49], imgs:["hall-004","hall-005","hall-003","hall-006"]},
 {id:"kitchen", name:"Kitchen", box:[68,15.5,26,27], imgs:["hall-008","hall-009","hall-007"]},
 {id:"master", name:"Master bedroom", box:[68.5,59,25.5,36], imgs:["master-000","master-001","master-002","master-003"]},
 {id:"guest", name:"Guest bedroom", box:[13.5,69,26,26.5], imgs:["guest-000","guest-001","guest-002"]},
 {id:"office", name:"Home office", box:[13.5,15.5,26,27.5], imgs:["office-000","office-001","office-002","office-003"]},
 {id:"services", name:"Whole flat: ceiling, electrical, paint, stone", imgs:[]}
],

items: [
 /* ---------- Entrance ---------- */
 {id:"door", room:"foyer", name:"Main door framing and wall panelling", design:"Grooved wood cladding around the door, textured wall and name board", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["Main Door Framing, veneer finish, 6 × 9",37800,54],["Main Door Wall Panelling, veneer / texture paint, 6 × 9",27000,54]]},
  william:{s:"full", lines:[["Outdoor main gate, frame, 226 × 167 in",85500,90]], note:"226 × 167 inches is 262 sq ft, but 90 is billed. Get the correct size in writing."},
  greenview:{s:"partial", lines:[["Main door panelling with laminate, 6 × 9",25920,54]], note:"Covers 54 sq ft. Elevated quotes 108 and William 90, so the textured wall is probably left out."},
  naisthika:{s:"full", lines:[["Main door panelling, ply with laminate, louvers or rafters, 12 × 10",120000,120]]},
  infinite:{s:"full", lines:[["Main door panel, laminate or louvers, 12 × 9",102600,108]]},
  decor:{s:"partial", lines:[["Entry wood design, 63 sq ft",66150,63]], note:"Covers 63 sq ft, against 90 to 120 from most others. Ask about the textured wall and name board."},
  oriva:{s:"partial", lines:[["Main door panel, 66.5 sq ft",83125,66.5]], note:"Covers 66.5 sq ft, against 90 to 120 from most others. Ask about the textured wall and name board."}}},
 {id:"shoe", room:"foyer", name:"Shoe rack", design:"Low bench plus tall fluted cabinet with open shelves", v:{
  dlife:{s:"full", lines:[["Cabinet and shutter, A1 laminate on fibreboard, 90 × 100 cm",21155,9.7],["Laminated wall panel, 90 × 40 cm",2532,3.9]], note:"One 3 ft wide cabinet. The design has a bench and a tall unit."},
  elevated:{s:"full", lines:[["Shoe rack, veneer finish, 5 × 3",22500,15]]},
  william:{s:"full", lines:[["Shoerack, box, 60 × 48 in",30000,20]]},
  greenview:{s:"full", lines:[["Shoe cabinet with storage, 5 × 3",19200,15]]},
  naisthika:{s:"full", lines:[["Shoe rack, ply with laminate, louvers or rafters, 7 × 5",56000,35]], note:"35 sq ft is about twice what most others bill."},
  infinite:{s:"full", lines:[["Shoe rack, 3 × 3.6",14580,10.8],["Shoe rack sit-out, 3 × 1.6",6480,4.8]], note:"Has both the bench and the tall unit, as in your design."},
  decor:{s:"full", lines:[["Shoe storage, 18 sq ft",26100,18]]},
  oriva:{s:"full", lines:[["Shoe box, 17.5 sq ft",21875,17.5]]}}},
 /* ---------- Living ---------- */
 {id:"tvbase", room:"living", name:"TV base unit", design:"Floating low console with rounded ends, drawers and glass front", v:{
  dlife:{s:"full", lines:[["Cabinet with aluminium profile and glass shutter, 180 × 32 cm",17792,6.2],["Hafele drop-down fittings, 3 sets",2120,null]]},
  elevated:{s:"full", lines:[["TV base unit, veneer / glass door, 7 × 2",25200,14]]},
  william:{s:"full", lines:[["TV unit, box, 120 × 20 in",25500,17]]},
  greenview:{s:"full", bundle:true, lines:[["TV unit, bottom box and frame type, 11 × 7",83160,77]], note:"One price for the base unit and wall panelling."},
  naisthika:{s:"full", lines:[["TV unit, 10.11 × 2",24264,20.22]]},
  infinite:{s:"full", lines:[["TV below storage, 8 × 2",21600,16]]},
  decor:{s:"full", lines:[["TV unit, 10 sq ft",14500,10]]},
  oriva:{s:"full", bundle:true, lines:[["TV cabinet, 114 sq ft",142500,114]], note:"One price for the base unit and wall panelling, read from the size."}}},
 {id:"tvwall", room:"living", name:"TV wall panelling", design:"Full wall with arch, grooves and two textured art panels", v:{
  dlife:{s:"partial", lines:[["Laminated wall panel, 180 × 40 cm",5064,7.8],["Projected laminated panel, 70 × 90 cm",7681,6.8],["PVC wainscot moulding, 35 running metres",4166,null]], note:"About 15 sq ft of panel plus moulding. Elevated and William quote about 100 sq ft."},
  elevated:{s:"full", lines:[["TV wall panelling, POP punning / highlighter, 11 × 9",59400,99]], note:"POP and paint, not wood panelling. Ask if the textured art panels are included."},
  william:{s:"full", lines:[["TV unit, frame, 106 × 137 in",95000,100]], note:"HDHMR panelling. Ask if the textured art panels are included."},
  greenview:{s:"bundled", note:"In the TV base unit price. 7 ft high, while the design covers the full wall. Ask about the textured art panels."},
  naisthika:{s:"missing", note:"Only the 2 ft high TV unit is quoted, with no wall panelling."},
  infinite:{s:"full", lines:[["TV unit panel, laminate, 12 × 9",102600,108]], note:"Ask if the textured art panels are included."},
  decor:{s:"full", lines:[["TV unit wall panelling, 80 sq ft",92000,80]], note:"Board and finish not stated. Ask if the textured art panels are included."},
  oriva:{s:"bundled", note:"In the TV base unit price. Ask if the textured art panels are included."}}},
 /* ---------- Dining ---------- */
 {id:"wash", room:"dining", name:"Wash basin vanity and mirror", design:"Floating vanity with one drawer and arched mirror", v:{
  dlife:{s:"full", lines:[["Vanity cabinet, PVC board and fibreboard, 90 × 60 cm",20194,5.8],["Frameless mirror on plywood, 60 × 60 cm",5959,3.9]], note:"Granite top is counted under stone work."},
  elevated:{s:"full", lines:[["Vanity unit, veneer finish, 3 × 2",10800,6]], note:"The mirror is priced inside the feature wall line."},
  william:{s:"missing"},
  greenview:{s:"full", lines:[["Vanity unit with LED mirror, 3 × 5",16200,15]]},
  naisthika:{s:"full", lines:[["Vanity unit, 2.5 × 6",24000,15]], note:"Ask if the arched mirror is included."},
  infinite:{s:"missing"},
  decor:{s:"full", lines:[["Vanity, 4 sq ft",5800,4]], note:"No mirror mentioned. Ask if the arched mirror is in the glass work."},
  oriva:{s:"full", bundle:true, lines:[["Handwash unit, 57 sq ft",71250,57]], note:"57 sq ft is the whole wall, so it seems to cover the vanity and the wall behind it. Others bill 4 to 15 sq ft for the vanity."}}},
 {id:"washwall", room:"dining", name:"Wash area arch and wallpaper", design:"Curved archway with palm mural wallpaper behind the basin", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["Vanity arch, POP punning",10000,null],["Vanity wall panelling, wallpaper / mirror",25000,null]]},
  william:{s:"missing"},
  greenview:{s:"full", lines:[["Arch panelling with laminate, 29 × 1 (quote calls it a kitchen arch)",13920,29]], note:"You confirmed the palm wallpaper is included, but the quote does not mention it. Get it in writing. Matched to the 29 ft line because this opening is the wider of the two."},
  naisthika:{s:"partial", lines:[["Vanity wallpaper as per design, 6 × 9",7020,54]], note:"Wallpaper only. The arch is not quoted."},
  infinite:{s:"missing"},
  decor:{s:"partial", lines:[["Vanity wall highlight, lump sum",20000,null]], note:"Does not say if this is the palm wallpaper. Only one arch is quoted, and it is counted under the kitchen."},
  oriva:{s:"full", lines:[["Arch panel, 30 sq ft",37500,30]], note:"Matched to the wash area because Greenview bills 29 sq ft there. The wall behind the basin is in the handwash unit price. Palm wallpaper is not mentioned."}}},
 {id:"crockery", room:"dining", name:"Crockery unit", design:"Base with drawers, wall cabinets, fluted glass arched doors", v:{
  dlife:{s:"full", lines:[["Base cabinet, laminate on fibreboard, 150 × 80 cm",34099,12.9],["Wall panel, 150 × 60 cm",6330,9.7],["Open storage, 150 × 60 cm",14654,9.7]], note:"Upper part is open shelving. The design has closed cabinets and glass doors."},
  elevated:{s:"full", lines:[["Crockery unit, veneer / laminate / glass doors, 6 × 7",67200,42]]},
  william:{s:"full", lines:[["Crockery, box, 98 × 288 in",99000,66]], note:"98 × 288 inches is 196 sq ft, but 66 is billed. It may include the pooja unit. Ask."},
  greenview:{s:"full", lines:[["Crockery unit with storage, 8 × 7",71680,56]], note:"Ask if the fluted glass doors are included."},
  naisthika:{s:"full", lines:[["Crockery base unit, 7.5 × 3",36000,22.5],["Crockery wall unit with profile glass, 7.5 × 3",36000,22.5]], note:"Glass doors are included, as in your design."},
  infinite:{s:"full", lines:[["Crockery, 6 × 5",40500,30],["Crockery drawers, 3 at 4,000",12000,null]], note:"30 sq ft is the smallest area quoted. Check that it covers both base and wall cabinets."},
  decor:{s:"full", lines:[["Crockery unit, 35 sq ft",50750,35]], note:"Ask if the fluted glass doors are included."},
  oriva:{s:"full", lines:[["Crockery unit, 66.5 sq ft",83125,66.5]], note:"Largest area quoted. It may cover part of the pooja unit. Ask."}}},
 {id:"pooja", room:"dining", name:"Pooja unit", design:"Tall arched unit with CNC doors, drawers and back panel", v:{
  dlife:{s:"full", lines:[["Cabinet and shutter, laminate, 90 × 210 cm",44426,20.3],["CNC design work",3789,null],["Soft-close drawers, 2",7460,null]]},
  elevated:{s:"full", lines:[["Pooja base unit, veneer, 3.5 × 2",12600,7],["Pooja wall panelling, veneer / wallpaper, 3.5 × 5",15750,17.5],["Pooja unit with doors, veneer / CNC, 4 × 7",42000,28]]},
  william:{s:"missing", note:"No pooja line. Their crockery size is unclear and may cover it."},
  greenview:{s:"full", lines:[["Pooja mandir, glass design and bottom storage, 3 × 7",26880,21],["Pooja mandir doors, profile, CNC or wood and glass, 3 × 7",24780,21]]},
  naisthika:{s:"full", lines:[["Puja unit, CNC / acrylic god photo, 3.5 × 8",44800,28]], note:"Doors and storage are not described. Ask."},
  infinite:{s:"full", lines:[["Pooja unit, 3 × 7",28350,21],["Pooja inside back panel, glass / CNC, 3 × 5",16500,15],["Pooja doors, metal / glass, 3 × 7",28350,21]]},
  decor:{s:"full", lines:[["Pooja cum storage unit, 28 sq ft",43400,28]], note:"CNC doors and back panel are not described. Ask."},
  oriva:{s:"missing", note:"No pooja line. Their crockery area is large and may cover part of it. Ask."}}},
 /* ---------- Kitchen ---------- */
 {id:"kbase", room:"kitchen", name:"Base cabinets", design:"U-shaped run, gloss cream shutters, black profile handles", v:{
  dlife:{s:"full", lines:[["Base cabinet, PVC board and fibreboard, 642 × 82 cm",196864,56.7],["Hettich Seveso profile handles, 7.77 m",6653,null]], note:"PVC board is waterproof, which suits a sink area."},
  elevated:{s:"full", lines:[["Base unit, laminate, 24 × 3",100800,72]]},
  william:{s:"full", lines:[["Kitchen box, 140 × 32 in",51200,32],["Kitchen box, 110 × 32 in",40000,25],["Kitchen box, 120 × 32 in",38400,24]], note:"Quote only says KIT. Read as three base runs from the sizes. Handleless costs extra; the design is handleless."},
  greenview:{s:"full", bundle:true, lines:[["Modular kitchen with loft, 27 × 7, box type, with 5 Hettich tandem baskets, bottle pull-out, accessories and G profile handles",298620,189]], note:"One price for base, wall cabinets, loft and fittings. Compare the kitchen total, not this row."},
  naisthika:{s:"full", lines:[["Base unit, 23.7 × 3",113760,71.1]], note:"Handle type not stated."},
  infinite:{s:"full", lines:[["Kitchen front bottom, 12.5 × 2.9",48937.5,36.25],["Kitchen right bottom, 8.8 × 2.9",34452,25.52],["Kitchen back bottom, 3 × 2.9",11745,8.7]]},
  decor:{s:"full", lines:[["Kitchen base storage, 90 sq ft",139500,90]], note:"Largest base area quoted; others bill 57 to 81 sq ft. It may include the tall unit. Ask."},
  oriva:{s:"full", lines:[["Kitchen platform, 78 sq ft",97500,78]], note:"Read as the base cabinets."}}},
 {id:"kwall", room:"kitchen", name:"Wall cabinets", design:"Wood-look and fluted glass cabinets above the counter", v:{
  dlife:{s:"full", lines:[["Overhead cabinet and shutter, plywood and fibreboard, 542 × 60 cm",96050,35]]},
  elevated:{s:"full", lines:[["Lower loft, laminate / profile doors, 19 × 2",57000,38]]},
  william:{s:"full", lines:[["Kitchen box, 140 × 25 in",41600,26],["Kitchen box, 24 × 20 in",6400,4]], note:"Read as wall cabinets from the sizes. Glass profile shutters cost extra."},
  greenview:{s:"bundled", lines:[["Black, rose gold or CP profile doors",22040,38]], note:"Cabinets are in the base cabinet price. This is only the profile doors, assumed to be for the kitchen."},
  naisthika:{s:"full", lines:[["Wall units with profile glass shutters, 23.7 × 2",75840,47.4]], note:"All shutters are glass. The design mixes wood look and glass."},
  infinite:{s:"full", lines:[["Kitchen front middle, 12.5 × 2.9",48937.5,36.25],["Kitchen right middle, 5 × 2",13500,10],["Kitchen back middle, 3 × 2",8100,6]], note:"The front run is billed 2.9 ft high and the others 2 ft. At 2 ft it would be about ₹15,000 less."},
  decor:{s:"full", lines:[["Kitchen wall storage, 28 sq ft",43400,28]], note:"Glass profile doors not mentioned."},
  oriva:{s:"partial", lines:[["Kitchen store cabinet wall, 10 sq ft",12500,10]], note:"Only 10 sq ft, against 28 to 52 from the others."}}},
 {id:"kloft", room:"kitchen", name:"Loft", design:"Gloss cream loft up to the ceiling on three sides", v:{
  dlife:{s:"full", lines:[["Loft frame and shutter, plywood and fibreboard, 542 × 60 cm",51970,35]]},
  elevated:{s:"full", lines:[["Loft, laminate, 32 × 2",57600,64]]},
  william:{s:"full", lines:[["Kitchen frame, 140 × 48 in",43700,46],["Kitchen frame, 110 × 48 in",35150,37],["Kitchen frame, 120 × 48 in, at 1,600",64000,40]], note:"Read as loft from the sizes, but 48 inches is about twice a normal loft height. The third line is billed at ₹1,600 while the same work is ₹950 above it, a ₹26,000 difference."},
  greenview:{s:"bundled", note:"In the base cabinet price."},
  naisthika:{s:"full", lines:[["Loft, 30.2 × 3",144960,90.6]], note:"Billed 3 ft high. Elevated and Infinite bill 2 ft. At 2 ft it would be about ₹48,000 less."},
  infinite:{s:"full", lines:[["Kitchen front loft, 12.5 × 2",33750,25],["Kitchen right loft, 8.8 × 2",23760,17.6],["Kitchen back loft, 10.6 × 2",28620,21.2]]},
  decor:{s:"full", lines:[["Kitchen loft storage, 55 sq ft",79750,55]]},
  oriva:{s:"missing", note:"No loft line in the quote."}}},
 {id:"ktall", room:"kitchen", name:"Tall unit and pantry", design:"Pantry plus oven and microwave tower beside the fridge", v:{
  dlife:{s:"full", lines:[["Pantry cabinet, 60 × 210 cm",47118,13.6],["Pantry loft, 60 × 60 cm",5753,3.9],["Open storage, 60 × 130 cm",16188,8.4],["Cabinet, 60 × 70 cm",15706,4.5],["Loft, 60 × 70 cm",6712,4.5]]},
  elevated:{s:"full", lines:[["Tall unit, laminate, 4 × 7",39200,28]]},
  william:{s:"full", lines:[["Kitchen box, 48 × 84 in",44800,28]]},
  greenview:{s:"bundled", note:"You confirmed the pantry cabinet and oven tower are covered. The quote names a pantry unit, but not the oven tower. Get that in writing."},
  naisthika:{s:"full", lines:[["Kitchen storage, 6.5 × 7",72800,45.5]], note:"Read as the pantry and oven tower from the size."},
  infinite:{s:"full", lines:[["Kitchen back tall units, 4 × 7",37800,28]]},
  decor:{s:"missing", note:"No tall unit or pantry line. It may be inside the 90 sq ft of base storage. Ask."},
  oriva:{s:"partial", lines:[["Kitchen pantry unit, 14 sq ft",17500,14]], note:"Pantry only, half the usual 28 sq ft. The oven and microwave tower is not listed."}}},
 {id:"kacc", room:"kitchen", name:"Drawers, pull-outs and baskets", design:"About 8 drawers, wicker baskets, pantry and corner fittings", v:{
  dlife:{s:"partial", lines:[["Cutlery tray with SS basket",5552,null],["Hettich Atira drawer, 1",4181,null],["Hettich Atira plate rack, 1",8197,null]], note:"Only 3 Hettich fittings. The design shows far more drawers."},
  elevated:{s:"full", lines:[["Tandem baskets, wicker baskets, bottle pull-out, magic corners, pantry pull-out",140000,null]], note:"Lump sum. No quantity or brand for each fitting."},
  william:{s:"full", lines:[["Plate holder, 1",2500,null],["Thali holder, 1",2500,null],["Cutlery, 2",6000,null],["Tandem box, 9 at 7,500",67500,null],["Bottle pull-out, 1",12000,null]], note:"Clear quantities. No magic corner, pantry pull-out or wicker baskets."},
  greenview:{s:"bundled", lines:[["Pantry unit, 6 + 6 baskets, Burlin, 1",26000,null],["Magic corner, 2 + 2 baskets, Burlin, 1",18500,null]], note:"Pantry and magic corner are priced here. 5 Hettich tandem baskets and a bottle pull-out are in the base cabinet price. “All comfort accessories” needs a list."},
  naisthika:{s:"full", lines:[["7 tandem baskets, 1 bottle pull-out, 2 wicker baskets, 1 pantry unit",95000,null]], note:"Clear quantities. No magic corner."},
  infinite:{s:"full", lines:[["Wicker baskets, PVC, 2",8000,null],["Tandem hardware, 5 pieces",55000,null]], note:"The 5 pieces are two 8-inch baskets, a cutlery basket, a thali basket and a bottle pull-out. No pantry pull-out or magic corner."},
  decor:{s:"partial", lines:[["Tandem boxes, 7",43000,null]], note:"Tandem boxes only. No bottle pull-out, pantry pull-out, magic corner, wicker baskets or cutlery tray."},
  oriva:{s:"missing", note:"No price or list. The quote only says accessories are “as per approved design and selection”. Ask if they are in the ₹1,250 rate."}}},
 {id:"kcounter", room:"kitchen", name:"Breakfast counter", design:"Fluted wood front with cabinets on the kitchen side", v:{
  dlife:{s:"full", lines:[["32 mm laminated panels, 240 × 55 cm",18769,14.2],["Wall panel, 90 × 75 cm",4747,7.3]], note:"Panels only, no cabinet below."},
  elevated:{s:"full", lines:[["Breakfast counter, veneer, 6 × 3",27000,18]]},
  william:{s:"full", lines:[["Breakfast area, box, 48 × 48 in",24000,16],["Breakfast area, frame, 318 × 36 in",25650,27]], note:"318 × 36 inches is 80 sq ft, but 27 is billed."},
  greenview:{s:"missing"},
  naisthika:{s:"full", lines:[["Breakfast counter, 5 × 3",24000,15]]},
  infinite:{s:"full", lines:[["Breakfast counter, laminate / louvers, 3 × 3",13050,9]], note:"Only 3 ft long. Others quote 5 to 6 ft."},
  decor:{s:"full", lines:[["Breakfast counter, 15 sq ft",23250,15]]},
  oriva:{s:"full", lines:[["Breakfast counter, 15 sq ft",18750,15]]}}},
 {id:"karch", room:"kitchen", name:"Kitchen entrance arch", design:"Dark trim around the curved opening", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["Kitchen entrance arch, PVC beading",5000,null]]},
  william:{s:"missing"},
  greenview:{s:"full", lines:[["Kitchen arch panelling with laminate, 24 × 1",11520,24]], note:"The quote’s second “kitchen arch”, 29 ft, is counted under the wash area."},
  naisthika:{s:"missing"},
  infinite:{s:"full", lines:[["Kitchen entrance arch, laminate, 20 × 1",11000,20]]},
  decor:{s:"full", lines:[["Arch, 21 sq ft",22050,21]], note:"The quote does not say which arch. Matched to the kitchen because others bill 20 to 24 sq ft there and 29 for the wash area."},
  oriva:{s:"missing", note:"Only one arch is quoted, and it is counted under the wash area."}}},
 /* ---------- Master ---------- */
 {id:"mward", room:"master", name:"Wardrobe, loft and display shelves", design:"Three sliding lacquered glass doors, drawers below, lit open shelves", v:{
  dlife:{s:"full", lines:[["Hinged wardrobe, laminate on fibreboard, 360 × 210 cm",214823,81.4],["Loft, 360 × 60 cm",32963,23.3],["Soft-close drawers, 2",7460,null],["Hardwood handles, 6",2859,null]], note:"Hinged laminate doors. The design has sliding glass doors."},
  elevated:{s:"full", lines:[["Wardrobe with sliding doors, veneer / lacquered glass, 10 × 8",165000,75],["Bottom drawers, veneer, 10 × 2",27000,15],["Open box, veneer, 2 × 9",16200,13.5]], note:"Sliding glass doors, as in your design."},
  william:{s:"full", lines:[["Openable wardrobe, 16 mm ply, 134 × 106 in",159000,106]], note:"Openable doors. Sliding and glass shutters cost extra. 134 × 106 inches is 98.6 sq ft, but 106 is billed."},
  greenview:{s:"full", lines:[["Wardrobe with two drawers and bottom drawers, 12 × 9.5",145920,114],["Sliding profile doors, Saint-Gobain lacquered glass, 11 × 8 (88 sq ft)",95040,0]], note:"Sliding glass doors, as in your design. Rate includes the doors."},
  naisthika:{s:"full", lines:[["Wardrobe, laminate shutters, 15.5 × 9",223200,139.5]], note:"Laminate shutters. The design has sliding glass doors. It is also the largest area quoted, so check the 15.5 ft width."},
  infinite:{s:"full", lines:[["Wardrobe, 12 × 9",145800,108],["Glass wardrobe doors, 10 × 7 (70 sq ft)",87500,0],["Bottom drawers, 4 × 1",16000,0]], note:"Glass doors are priced, but the quote does not say they slide. Rate includes doors and drawers."},
  decor:{s:"full", lines:[["MBR wardrobe, 108 sq ft at 950",102600,108],["Aristo glass sliding doors, C profile, 99 sq ft at 950",94050,0]], note:"Sliding glass doors, as in your design. Rate includes the doors. Drawers beyond 2 per 3 ft of wardrobe cost ₹2,500 to ₹3,000 each."},
  oriva:{s:"full", lines:[["Master bedroom wardrobe, 114 sq ft",142500,114]], note:"Same ₹1,250 rate as plain cabinets. The quote says glass shutters come where the design shows them, with the finish to be confirmed. Get sliding lacquered glass in writing."}}},
 {id:"mdress", room:"master", name:"Dressing mirror and passage storage", design:"Tall lit mirror, plus cabinet in the passage by the toilet", v:{
  dlife:{s:"partial", lines:[["Frameless mirror, 50 × 120 cm",9932,6.5]], note:"Mirror only. No passage cabinet."},
  elevated:{s:"full", lines:[["Dressing unit, profile mirror",10000,null],["Dressing area storage, veneer, 3 × 7",31500,21]]},
  william:{s:"missing"},
  greenview:{s:"full", lines:[["Dressing table with LED mirror, 3 × 7",26880,21],["Walk-in closet wardrobe, 3.5 × 9.5",35910,33.3]]},
  naisthika:{s:"partial", lines:[["Storage, 3 × 7",33600,21]], note:"Storage only. No mirror mentioned."},
  infinite:{s:"full", lines:[["Door back console unit, 3 × 7",28350,21]], note:"Read as the passage cabinet. The mirror may be in their glass work. Ask."},
  decor:{s:"partial", lines:[["Mirror unit, 18 sq ft",26100,18]], note:"Read as the master dressing mirror from its place in the quote. No passage cabinet is listed."},
  oriva:{s:"full", lines:[["Master bedroom wardrobe behind door, 21 sq ft",26250,21]], note:"Read as the passage cabinet. Mirrors are included where the design shows them, but not listed."}}},
 {id:"mtv", room:"master", name:"TV unit and wall panelling", design:"Floating console, wood frame and wallpaper", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["TV unit, veneer / profile door, 6 × 2",21600,12],["TV wall panelling, veneer / wallpaper, 10 × 8",24000,80]]},
  william:{s:"missing"},
  greenview:{s:"full", lines:[["TV unit, bottom box and frame type, 6 × 7",45360,42]], note:"Wallpaper not mentioned."},
  naisthika:{s:"full", lines:[["TV unit, ply with laminate, 10 × 8",96000,80]]},
  infinite:{s:"full", lines:[["TV unit arch, 24 × 1",13200,24],["TV below box, 5 × 2",13500,10]], note:"Box and arch only. Wallpaper is not priced."},
  decor:{s:"full", lines:[["MBR TV unit, lump sum",20000,null],["MBR TV unit panelling, 10 sq ft",10500,10]], note:"Only 10 sq ft of panelling, against 80 from Elevated and Naisthika. Wallpaper not mentioned."},
  oriva:{s:"missing", note:"No master TV unit in the quote."}}},
 {id:"mbed", room:"master", name:"King bed", design:"Wood bed with storage; mattress separate", v:{
  dlife:{s:"missing", note:"Removed in the revised quote. It was ₹64,603 before GST in the 13 December quote."},
  elevated:{s:"full", lines:[["Bed, veneer, 6 × 6.6",63360,39.6]]},
  william:{s:"full", lines:[["Bed, lump sum",60000,null]], note:"No size, storage type or headboard mentioned."},
  greenview:{s:"full", lines:[["King bed with storage, hydraulic lift, 6.5 × 7",49140,45.5]]},
  naisthika:{s:"full", bundle:true, lines:[["Bed with storage, 2 side tables and cushioned headboard, lump sum",65000,null]], note:"One price for the bed, side tables and headboard. No size given."},
  infinite:{s:"missing", note:"No bed in the quote."},
  decor:{s:"full", lines:[["Bed with hydraulic lift and storage, 1 of 2 at 65,000",65000,null]], note:"Both beds are the same price and no size is given. Headboard not mentioned."},
  oriva:{s:"full", lines:[["Master bedroom bed, 39 sq ft",48750,39]], note:"Storage type not stated."}}},
 {id:"mbedwall", room:"master", name:"Bed wall panelling", design:"Wood panelling with cushioned headboard", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["Bed wall panelling, veneer / headboard, 12 × 3",28800,36]]},
  william:{s:"full", lines:[["MBR panelling, frame, 42 × 146 in",39900,42]], note:"Ask if the cushioned headboard is included."},
  greenview:{s:"full", lines:[["Head wall panelling with laminate, 13.5 × 2",12960,27]], note:"Laminate panel only. Cushioned headboard not mentioned."},
  naisthika:{s:"missing", note:"The cushioned headboard is in the bed price, but no wall panelling is quoted."},
  infinite:{s:"full", lines:[["Bed back panel, laminate, 13 × 3",33150,39]], note:"Laminate panel. A further “bed back panel/wallpaper” line says the price will be decided after design."},
  decor:{s:"missing", note:"Bed back panelling is quoted only for the guest bedroom."},
  oriva:{s:"full", lines:[["Master bedroom bed panel, 95 sq ft",118750,95]], note:"Covers the full wall. Others bill 27 to 42 sq ft, and your design has panelling only on the lower part. At 42 sq ft it would be about ₹66,000 less."}}},
 {id:"mside", room:"master", name:"Bedside drawers", design:"Drawer units on both sides of the bed", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["Bedside drawers, veneer / laminate, 6 × 2",21600,12]]},
  william:{s:"full", lines:[["Box, 36 × 20 in",9000,6],["Box, 36 × 20 in",9000,6]], note:"Unnamed in the quote. Read as two bedside units from the size."},
  greenview:{s:"full", lines:[["Side table with storage, 6 × 2",15360,12]]},
  naisthika:{s:"bundled", note:"In the bed price."},
  infinite:{s:"full", lines:[["Bedside storage, left and right, 5 × 2",13500,10]]},
  decor:{s:"missing"},
  oriva:{s:"full", lines:[["Master bedroom side tables, 2, 12 sq ft",15000,12]]}}},
 /* ---------- Guest ---------- */
 {id:"gward", room:"guest", name:"Wardrobe and loft", design:"Four doors with woven fabric look, drawers below", v:{
  dlife:{s:"full", lines:[["Hinged wardrobe, laminate on fibreboard, 180 × 210 cm",107412,40.7],["Loft, 180 × 60 cm",16482,11.6],["Soft-close drawers, 2",7460,null],["Hardwood handles, 3",1430,null]]},
  elevated:{s:"full", lines:[["Wardrobe with shutter doors, veneer / laminate, 7 × 8",84000,52.5],["Bottom drawers, veneer, 7 × 2",18900,10.5]]},
  william:{s:"full", lines:[["Openable wardrobe, 16 mm ply, 105 × 106 in",117000,78]], note:"Listed under CBR in their quote."},
  greenview:{s:"full", lines:[["Hinged wardrobe with two drawers and bottom drawers, 9 × 9.5",109440,85.5]]},
  naisthika:{s:"full", lines:[["Wardrobe, 7 × 9",100800,63]]},
  infinite:{s:"full", lines:[["Wardrobe, 9 × 7, at 1,550",97650,63],["Wardrobe loft, 12.3 × 2",23370,24.6]], note:"Charged at ₹1,550, while their other wardrobes are ₹1,350. That is ₹12,600 more. The loft is also 12.3 ft wide over a 9 ft wardrobe."},
  decor:{s:"full", lines:[["GBR wardrobe, 72 sq ft",104400,72]], note:"Loft not mentioned separately."},
  oriva:{s:"full", lines:[["Guest bedroom wardrobe, 95 sq ft",118750,95]], note:"Largest area quoted. Others bill 52 to 88 sq ft."}}},
 {id:"gbed", room:"guest", name:"Queen bed", design:"Wood bed with cushioned headboard; mattress separate", v:{
  dlife:{s:"missing", note:"Removed in the revised quote. It was ₹52,648 before GST in the 13 December quote."},
  elevated:{s:"full", lines:[["Bed, veneer, 5 × 6.6",52800,33]]},
  william:{s:"full", lines:[["Bed, lump sum",60000,null]], note:"Listed under CBR in their quote."},
  greenview:{s:"full", lines:[["King bed with storage, hydraulic lift, 6.5 × 7",49140,45.5]], note:"King size. The others quote queen."},
  naisthika:{s:"full", bundle:true, lines:[["Bed with storage, 2 side tables and cushioned headboard, lump sum",65000,null]], note:"One price for the bed, side tables and headboard. No size given."},
  infinite:{s:"missing", note:"No bed in the quote."},
  decor:{s:"full", lines:[["Bed with hydraulic lift and storage, 1 of 2 at 65,000",65000,null]], note:"Both beds are the same price and no size is given. Headboard not mentioned."},
  oriva:{s:"full", lines:[["Guest bedroom bed, 39 sq ft",48750,39]], note:"Same size as the master bed. Others quote queen."}}},
 {id:"gbedwall", room:"guest", name:"Bed wall panelling, mural and mirror", design:"Blossom mural, wood strip and tall mirror", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["Bed wall panelling, veneer / wallpaper / headboard / mirror, 8 × 7",39200,56]]},
  william:{s:"partial", lines:[["CBR panelling, 48 × 36 in",11400,12]], note:"Only 12 sq ft, against 56 from Elevated."},
  greenview:{s:"partial", lines:[["Head wall panelling with laminate, 13.5 × 2",12960,27],["Dressing table with storage and LED mirror, 2.5 × 7",22400,17.5]], note:"Has the mirror, but no blossom mural or cushioned headboard."},
  naisthika:{s:"missing", note:"The cushioned headboard is in the bed price, but the mural, wood strip and mirror are not quoted."},
  infinite:{s:"missing"},
  decor:{s:"partial", lines:[["GBR bed back panelling, lump sum",15000,null]], note:"No size. The blossom mural, mirror and cushioned headboard are not mentioned."},
  oriva:{s:"missing", note:"No panelling, mural or mirror for the guest room."}}},
 {id:"gside", room:"guest", name:"Bedside drawers", design:"Drawer units on both sides of the bed", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["Bedside drawers, veneer / laminate, 6 × 2",19200,12]]},
  william:{s:"missing"},
  greenview:{s:"partial", lines:[["Side table with storage, 2.5 × 2",6400,5]], note:"One side only. The design has both."},
  naisthika:{s:"bundled", note:"In the bed price."},
  infinite:{s:"missing"},
  decor:{s:"missing"},
  oriva:{s:"missing"}}},
 {id:"gtv", room:"guest", name:"Study or TV ledge", design:"Floating ledge with one drawer", v:{
  dlife:{s:"full", lines:[["32 mm panel, 90 × 55 cm",7038,5.3],["Ebco folding fitting",2769,null],["Open storage, 90 × 60 cm",8793,5.8]], note:"A folding study table, different from the design."},
  elevated:{s:"full", lines:[["Study / TV unit, veneer, 5 × 2",8000,10]]},
  william:{s:"full", lines:[["Box, 16 × 48 in",9000,6]], note:"Unnamed in the quote. Could also be a bedside unit."},
  greenview:{s:"full", lines:[["TV unit, bottom box and frame type, 4 × 3",12960,12]]},
  naisthika:{s:"full", lines:[["Wall unit, 6 × 2",19200,12]], note:"Says 2 units but charges for one. It could become ₹38,400."},
  infinite:{s:"full", lines:[["Door side ledge plank, 5 × 2",8500,10]], note:"A plain ledge. The design has a drawer."},
  decor:{s:"full", lines:[["Study unit, 8 sq ft",11600,8]], note:"Listed after the guest bedroom, so read as its study ledge."},
  oriva:{s:"full", lines:[["Guest bedroom bookshelf, 19 sq ft",23750,19]], note:"Your design has a small floating ledge here, not a bookshelf. Ask what this is."}}},
 /* ---------- Office ---------- */
 {id:"oward", room:"office", name:"Wardrobe and bed-wall storage", design:"L-shaped gloss storage around the fold-down bed", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["Wardrobe with bottom drawers, veneer / laminate, 3 × 9",43200,27],["Bed wall loft, veneer / laminate, 6 × 2",14400,12]]},
  william:{s:"full", lines:[["Openable wardrobe, 18 mm ply, 40 × 102 in",43500,29],["Box, 102 × 106 in",114000,76]], note:"Listed under GBR. The second box is the whole bed wall, so part of the bed may be billed twice."},
  greenview:{s:"full", bundle:true, lines:[["Hinged wardrobe with drawer and loft, including wall-mounted bed, 11 × 9.5",133760,104.5]], note:"One price for the storage and the Murphy bed."},
  naisthika:{s:"full", bundle:true, lines:[["Wardrobe with study table, 10.52 × 9",151488,94.68]], note:"One price for the storage and the work desk."},
  infinite:{s:"full", lines:[["Wardrobe, 11 × 7",103950,77],["Wardrobe loft, 11 × 2",20900,22],["Bottom drawers, 2",4000,null]]},
  decor:{s:"full", bundle:true, lines:[["Home office study cum wardrobe, 60 sq ft",87000,60]], note:"One price for the storage and the work desk."},
  oriva:{s:"full", lines:[["Office room wardrobe, 95 sq ft",118750,95]], note:"If this includes the storage around the fold-down bed, check that the bed area is not billed twice."}}},
 {id:"obed", room:"office", name:"Murphy (fold-down) bed", design:"Queen bed that folds into the storage wall", v:{
  dlife:{s:"missing"},
  elevated:{s:"full", lines:[["Murphy bed, veneer, 5 × 6.5",45500,32.5]], note:"Ask for the brand and warranty of the lift mechanism."},
  william:{s:"full", lines:[["Bed, lump sum",50000,null]], note:"Listed under GBR. Quote does not say fold-down. Confirm."},
  greenview:{s:"bundled", lines:[["Head wall panelling with laminate, 5.5 × 2",5280,11]], note:"The bed is in the wardrobe price. This is only the panel behind it."},
  naisthika:{s:"full", lines:[["Foldable bed with storage, lump sum",85000,null]], note:"Ask for the brand and warranty of the lift mechanism."},
  infinite:{s:"partial", lines:[["Murphy bed hardware",18000,null]], note:"Hardware only. The bed itself is not listed. Ask if it is part of the wardrobe price."},
  decor:{s:"full", lines:[["Murphy bed",68000,null]], note:"Ask for the brand and warranty of the lift mechanism."},
  oriva:{s:"full", lines:[["Office room foldable bed, 39 sq ft",48750,39]], note:"Ask for the brand and warranty of the lift mechanism, and if it is in this price."}}},
 {id:"odesk", room:"office", name:"Work desk", design:"Two-person desk with three-drawer unit", v:{
  dlife:{s:"full", lines:[["32 mm panels, 405 × 55 cm",31673,24],["Drawer cabinet, 180 × 17 cm",8695,3.3],["Soft-close drawers, 4",14920,null]]},
  elevated:{s:"full", lines:[["Working unit, veneer, 8 × 2.5",32000,20]]},
  william:{s:"full", lines:[["Box, 55 × 32 in",18000,12]], note:"Unnamed. The design desk runs most of the wall; this is under 5 ft."},
  greenview:{s:"full", lines:[["Study table with storage, 7 × 3",24780,21]]},
  naisthika:{s:"bundled", note:"In the wardrobe price."},
  infinite:{s:"full", lines:[["Work station, 6 × 3",24300,18]]},
  decor:{s:"bundled", note:"In the wardrobe price."},
  oriva:{s:"full", lines:[["Office room study table, 18 sq ft",22500,18]]}}},
 {id:"oshelf", room:"office", name:"Floating shelves", design:"Two lit shelves above the desk", v:{
  dlife:{s:"missing"},
  elevated:{s:"missing", note:"Not listed. May be part of the working unit. Ask."},
  william:{s:"full", lines:[["Frame, 12 × 55 in",9500,10],["Frame, 12 × 55 in",9500,10]], note:"12 × 55 inches is 4.6 sq ft, but 10 is billed for each."},
  greenview:{s:"missing"},
  naisthika:{s:"full", lines:[["Ledges, 3 × 1, 2 units",3900,6]]},
  infinite:{s:"missing"},
  decor:{s:"missing"},
  oriva:{s:"full", bundle:true, lines:[["Office room wall panel, 60 sq ft",75000,60]], note:"Read as the wall behind the desk. Your design has only wallpaper and two shelves there. Ask if this panel is needed and if it includes the shelves."}}},
 /* ---------- Services ---------- */
 {id:"ceiling", room:"services", name:"False ceiling", design:"Curved cove ceiling in hall; plain in bedrooms", v:{
  dlife:{s:"full", lines:[["Plain false ceiling, Saint-Gobain, 972 sq ft",132138,972]], note:"Plain ceiling only. The hall design has curved coves."},
  elevated:{s:"full", lines:[["False ceiling, Gyproc Saint-Gobain with Ultra channel",150000,null]], note:"Lump sum, no area."},
  william:{s:"full", lines:[["False ceiling, 1,320 sq ft at 70",92400,1320]], note:"Priced here, but term 14 says false ceiling charges are extra. Also no brand."},
  greenview:{s:"full", lines:[["Gypsum false ceiling, Saint-Gobain, Ultra channels, 1,586 sq ft at 55",87230,1586],["Hand moulding in POP, living and dining, 140 running ft",15400,null]], note:"Lowest rate, and the moulding suits your curved ceiling."},
  naisthika:{s:"full", lines:[["False ceiling, Gyproc board and Ultra channels, all rooms and washrooms, 1,410.8 sq ft at 90",126975.87,1410.843]], note:"Includes washrooms. Ask if the curved coves are covered."},
  infinite:{s:"full", lines:[["Full house gypsum false ceiling, 1,480 sq ft at 65",96200,1480],["False ceiling putty work",18000,null]], note:"Ask if the curved coves are covered."},
  decor:{s:"full", lines:[["False ceiling, 1,300 sq ft at 70",91000,1300],["Ceiling putty work, 1,300 sq ft at 25",32500,0]], note:"Rate includes putty. No gypsum brand. Ask if the curved coves are covered."},
  oriva:{s:"full", lines:[["False ceiling, 1,600 sq ft, lump sum",120000,1600]], note:"Largest area quoted. No brand. Ask if the curved coves are covered."}}},
 {id:"wiring", room:"services", name:"Electrical wiring and points", design:"Points for lights, wardrobes, TV and kitchen", v:{
  dlife:{s:"missing", note:"Lights are quoted “without point”, so wiring is extra."},
  elevated:{s:"full", lines:[["Electrical work, wiring and labour",70000,null]]},
  william:{s:"full", lines:[["Electrical wiring for ceiling and wardrobe",75000,null]], note:"Ceiling and wardrobe only. Kitchen and TV points not mentioned."},
  greenview:{s:"full", lines:[["All electrical points, switchboard shifting with wires",42000,null]]},
  naisthika:{s:"full", bundle:true, lines:[["Finolex wiring, ceiling lights and profile lighting, lump sum",120000,null]], note:"One price for wiring and lights."},
  infinite:{s:"partial", lines:[["False ceiling wiring",35000,null]], note:"Ceiling wiring only. Wall chipping, new points, switchboards and switches are charged extra."},
  decor:{s:"full", lines:[["Electrical cabling, lump sum",25000,null],["Electrical work, lump sum",35000,null]], note:"Finolex wire and fan rods. Only 5 chipping points are mentioned. Ask about kitchen and TV points."},
  oriva:{s:"full", lines:[["Electrical works, lump sum",125000,null]], note:"Highest wiring price. It may include the lights, but the quote does not say."}}},
 {id:"lights", room:"services", name:"Lights", design:"Recessed spots, cove strips and profile lights", v:{
  dlife:{s:"partial", lines:[["12 W LED concealed lights, 40",66201,null]], note:"40 recessed lights. No cove strips or profile lights."},
  elevated:{s:"full", lines:[["COB, profile and spot lights",100000,null]], note:"No quantity or brand."},
  william:{s:"full", lines:[["COB, profile and spot lights",60000,null]], note:"No quantity or brand."},
  greenview:{s:"full", lines:[["Havells LED lights, fans, exhaust fans and profile lights",50000,null]], note:"Includes fans, which the others leave out. No quantity."},
  naisthika:{s:"bundled", note:"In the wiring price. No quantity or brand."},
  infinite:{s:"full", lines:[["10 W ceiling lights and 2 W spotlights",45000,null],["False ceiling profile lighting",65000,null]], note:"No quantity. Profile and rope lights are unbranded."},
  decor:{s:"full", lines:[["Lights, 35 at 850",29750,null],["Profile lights, 40 at 650",26000,null]], note:"Clear quantities, no brand. Spot and designer lights are added to the bill after completion."},
  oriva:{s:"unclear", note:"No lights line. They may be in the ₹1,25,000 electrical price. Ask, because no estimate is added here."}}},
 {id:"glass", room:"services", name:"Glass and mirrors", design:"Fluted and lacquered glass doors, and mirrors", v:{
  dlife:{s:"bundled", note:"Priced inside each item."},
  elevated:{s:"bundled", note:"Priced inside each item."},
  william:{s:"unclear", note:"Glass shutters cost extra, with no price given."},
  greenview:{s:"bundled", note:"Priced inside each item."},
  naisthika:{s:"bundled", note:"Priced inside each item."},
  infinite:{s:"full", bundle:true, lines:[["Glass work in total house, lump sum",75000,null]], note:"Does not say what it covers. Wardrobe and pooja glass are already priced separately, so ask for a list."},
  decor:{s:"full", bundle:true, lines:[["Glass work, lump sum",40000,null]], note:"Does not say what it covers. The wardrobe glass doors are already priced separately, so ask for a list."},
  oriva:{s:"bundled", note:"Included where the design shows it. Exact finish still to be confirmed."}}},
 {id:"paint", room:"services", name:"Painting", design:"Walls and ceilings of the full flat", v:{
  dlife:{s:"partial", lines:[["Putty, primer and Asian premium emulsion, 972 sq ft",34826,972]], note:"972 sq ft matches the ceiling area only. Walls look excluded."},
  elevated:{s:"full", lines:[["Painting for entire flat",80000,null]], note:"No brand or number of coats."},
  william:{s:"full", lines:[["Painting",50000,null]], note:"No brand, area or number of coats."},
  greenview:{s:"full", lines:[["Full house painting, Asian Paints premium",50000,null]]},
  naisthika:{s:"full", lines:[["Asian Paints for walls, false ceiling putty and touch-up",120000,null]], note:"Highest painting price. No product name, area or number of coats."},
  infinite:{s:"missing", note:"No painting line. Only the false ceiling putty is priced."},
  decor:{s:"missing", note:"No painting line. Only ceiling putty is priced; the notes mention Asian Paints primer."},
  oriva:{s:"full", lines:[["Painting, Royal, lump sum",75000,null]], note:"Probably Asian Paints Royale, but the brand is not written. No area or number of coats."}}},
 {id:"stone", room:"services", name:"Countertops, granite and wall tiles", design:"Kitchen counter and backsplash, crockery, pooja and vanity tops", v:{
  dlife:{s:"partial", lines:[["Pearl black leather granite, kitchen, 642 × 60 cm",30356,41.5],["Pearl black leather granite, wash basin, 90 × 60 cm",4256,5.8]], note:"No backsplash, crockery or pooja top."},
  elevated:{s:"missing", note:"Listed under “not including works”."},
  william:{s:"missing", note:"Not mentioned anywhere in the quote."},
  greenview:{s:"full", lines:[["Tiles, quartz and granite for kitchen, crockery, pooja and shoe box",70000,null]], note:"No stone name, thickness or area."},
  naisthika:{s:"missing", note:"Not mentioned anywhere in the quote."},
  infinite:{s:"missing", note:"Stone and tile work is excluded."},
  decor:{s:"missing", note:"Not mentioned anywhere in the quote."},
  oriva:{s:"full", lines:[["Tiles and granite, lump sum",93000,null]], note:"No stone name, thickness or area."}}},
 {id:"transport", room:"services", name:"Transport and lifting", design:"Bringing material to the 9th floor", v:{
  dlife:{s:"included", note:"Delivery included. Union unloading charges are extra."},
  elevated:{s:"full", lines:[["Material lifting",15000,null]]},
  william:{s:"full", lines:[["Transport and hamali",15000,null]]},
  greenview:{s:"unclear", note:"Says the price covers “supply and service”. Confirm lifting."},
  naisthika:{s:"missing"},
  infinite:{s:"missing", note:"Transport is charged extra, and a service lift is required."},
  decor:{s:"missing", note:"Not mentioned anywhere in the quote."},
  oriva:{s:"included", note:"Transport is included. Lifting to the 9th floor is not mentioned."}}},
 {id:"floorprot", room:"services", name:"Floor protection", design:"Covering your floor tiles during work", v:{
  dlife:{s:"included", note:"Covering sheets mentioned in Note 10."},
  elevated:{s:"full", lines:[["Floor protector sheets",15000,null]]},
  william:{s:"missing"},
  greenview:{s:"missing"},
  naisthika:{s:"missing"},
  infinite:{s:"missing", note:"Excluded in their terms."},
  decor:{s:"full", lines:[["Floor protection mat",13000,null]]},
  oriva:{s:"missing"}}},
 {id:"clean", room:"services", name:"Final cleaning", design:"Deep clean before you move in", v:{
  dlife:{s:"included", note:"General cleaning only. They advise a separate deep clean."},
  elevated:{s:"full", lines:[["Deep cleaning",15000,null]]},
  william:{s:"full", lines:[["Deep cleaning and dump cleaning",10000,null]]},
  greenview:{s:"missing"},
  naisthika:{s:"missing"},
  infinite:{s:"missing", note:"Deep cleaning is excluded and debris removal is charged extra."},
  decor:{s:"missing", note:"Deep cleaning is charged at actual cost (“bill to bill”)."},
  oriva:{s:"full", lines:[["Deep cleaning, lump sum",15000,null]]}}}
],

/* Quoted, but not part of the woodwork-and-finishing scope being compared. */
extras: [
 {v:"dlife", text:"Curtains with lining, 2 rooms", amt:50204},
 {v:"dlife", text:"Curtain pelmets, 2", amt:3622},
 {v:"dlife", text:"Balcony storage cabinets, 2", amt:16924},
 {v:"greenview", text:"Balcony PVC ceiling", amt:25200},
 {v:"greenview", text:"Kitchen wash utility cabinet", amt:8640},
 {v:"elevated", text:"Bathroom vanities with mirror, 3", amt:36000},
 {v:"infinite", text:"Kitchen utility box", amt:8100},
 {v:"decor", text:"Sofa back wall highlighting", amt:25000},
 {v:"decor", text:"Utility storage", amt:5800},
 {v:"oriva", text:"Balcony PVC ceiling", amt:28800} /* quote only says PVC ceiling */
],

unquoted: ["Curtains and blinds (only DLIFE, for 2 rooms)","Wooden swing in the hall","Chimney, hob, oven, microwave and fridge","Sinks and taps","Pendant lights and chandelier","Sofa, dining table and mattresses","Dark wood panel beside the sofa (Decor Space quotes ₹25,000 for the sofa back wall)","Smart lock on the main door","Wall art and planters","Plumbing and civil work"],

/* rating: good | ask | risk | none */
specs: [
 {group:"Wood and board", rows:[
  {name:"Cabinet body", m:["ply", "carcass", "kbase"], help:"Marine-grade (BWP, IS 710) plywood resists water best among plywoods. Fibreboard is smooth and stable but weaker against standing water.", v:{
   dlife:["ask","Kitchen base: 17 mm PVC board with fibreboard. Kitchen wall and pantry: 17 mm BWP Gurjan ply with fibreboard. All other rooms: 17 mm fibreboard (D-HFB)."],
   elevated:["ask","VANM 710 BWP plywood. Thickness not stated."],
   william:["good","16 mm Avanthi Gold 710 BWP plywood. 18 mm in the room they call GBR."],
   greenview:["good","19 mm Gurjan red-core marine plywood, 710 grade BWP, termite proof"], naisthika:["ask","Century Sainik plywood. Grade (710 or not) and thickness not stated."], infinite:["ask","710 BWP plywood for all woodwork. Brand and thickness not stated."], decor:["ask","Gurjan BWP plywood, ISI 710. Brand and thickness not stated."], oriva:["good","18 mm Gurjan BWP plywood, IS 710. Brand not stated."]}},
  {name:"Shutters (doors)", m:["shutter"], help:"18 mm is the usual shutter thickness. Thinner tall doors are more likely to bend.", v:{
   dlife:["good","18 mm fibreboard (D-HFB)"], elevated:["ask","Core and thickness not stated"], william:["risk","16 mm plywood in most rooms, 18 mm in one"], greenview:["good","19 mm Gurjan plywood. The spec names one board for all work."], naisthika:["ask","Block board. Thickness not stated."], infinite:["ask","710 plywood or block board. Which one, and what thickness, is not stated."], decor:["ask","710 plywood, the only board named. Thickness not stated."], oriva:["good","18 mm Gurjan BWP plywood, IS 710"]}},
  {name:"Back panel", m:["back"], v:{dlife:["good","7.5 mm fibreboard or ply"], elevated:["ask","Not stated"], william:["good","8 mm plywood"], greenview:["ask","Not stated"], naisthika:["ask","Not stated"], infinite:["ask","Not stated"], decor:["ask","Not stated"], oriva:["ask","6 mm plywood. Others use 7.5 to 8 mm."]}},
  {name:"Wall panelling", m:["tvback", "door"], v:{dlife:["good","18 mm laminated fibreboard"], elevated:["ask","Veneer, POP or wallpaper. Base board not stated."], william:["good","Century HDHMR"], greenview:["ask","Laminate finish. Base board not stated separately."], naisthika:["ask","Plywood with laminate, louvers or rafters. Which one is not stated."], infinite:["ask","Laminate or louvers. Base board not stated."], decor:["ask","Not stated"], oriva:["ask","Not stated separately"]}}
 ]},
 {group:"Finish", rows:[
  {name:"Outside finish", m:["outlam"], help:"Veneer is real wood and needs polish. Laminate is cheaper and tougher. They should not be compared at the same rate.", v:{
   dlife:["ask","“A1 series” laminate. Brand, thickness and catalogue not stated."],
   elevated:["ask","Mostly veneer, laminate in kitchen. Several lines say “veneer / laminate” without choosing. Polish type not stated."],
   william:["ask","Now “2 mm, ₹1,500 to ₹3,000, veneer sheets”, listed under laminates. Laminate or veneer, and where, is not clear. It was 1 mm laminate before."], greenview:["good","1 mm Virgo or Croma laminate, ₹1,600 (probably per sheet)"], naisthika:["ask","Laminate: Greenlam, Virgo, Stylam, Koyoo or Advance. Thickness and price not stated."], infinite:["ask","1 mm laminate. Brand and price not stated."], decor:["good","1 mm Virgo laminate, ₹1,500 to ₹2,500 (probably per sheet)"], oriva:["ask","About 1 mm laminate. Brand and price not stated."]}},
  {name:"Inside finish", m:["inlam"], v:{dlife:["ask","Laminated boards. Colour and thickness not stated."], elevated:["ask","Not stated"], william:["good","0.8 mm fabric laminate"], greenview:["good","Virgo liner laminate"], naisthika:["ask","Not stated"], infinite:["good","0.8 mm off-white laminate"], decor:["ask","Not stated"], oriva:["good","0.8 mm laminate"]}},
  {name:"Edge banding", m:["edge"], v:{dlife:["good","Rehau"], elevated:["ask","Not stated"], william:["ask","Not stated"], greenview:["good","2 mm PVC"], naisthika:["ask","PVC. Brand and thickness not stated."], infinite:["ask","All sides banded. Brand and thickness not stated."], decor:["good","1.5 mm PVC, Jyothi Plus"], oriva:["good","PVC, 2 mm on visible edges and 0.8 to 1 mm inside"]}},
  {name:"Master wardrobe doors", m:["sliding"], help:"Your design shows sliding lacquered glass doors.", v:{
   dlife:["risk","Hinged, laminate"], elevated:["good","Sliding, veneer and lacquered glass"], william:["risk","Openable. Sliding and glass are extra."], greenview:["good","Sliding, Saint-Gobain lacquered glass"], naisthika:["risk","Laminate shutters. Sliding and glass are not mentioned."], infinite:["ask","Glass, Saint-Gobain or Modi Guard. Sliding not stated."], decor:["good","Sliding, Aristo glass with C profile"], oriva:["ask","Glass where the design shows it. Sliding not stated, finish to be confirmed."]}},
  {name:"Kitchen shutters", m:["kshutter", "khandle"], help:"Your design shows high-gloss, handleless shutters.", v:{
   dlife:["ask","Laminate with Hettich profile handles. Gloss not confirmed."], elevated:["ask","Laminate. Gloss and handles not stated."], william:["risk","Finish not stated. Handleless is extra."], greenview:["ask","G profile handles included. Gloss finish not confirmed."], naisthika:["ask","Laminate below, profile glass above. Gloss and handles not stated."], infinite:["ask","High gloss with profile or glass doors. Stainless steel handles, while the design is handleless."], decor:["ask","1.5 mm acrylic, ₹4,500 to ₹5,500 (probably per sheet). Fabulous handles, while the design is handleless."], oriva:["ask","Laminate with Hettich handles or profiles. Gloss not confirmed."]}}
 ]},
 {group:"Hardware", rows:[
  {name:"Hinges", m:["hinge"], v:{dlife:["good","Hafele or Hettich, stainless steel, soft-close"], elevated:["good","Ebco or Nimmi, soft-close"], william:["good","Nimmi, soft-close"], greenview:["good","Hettich, soft-close"], naisthika:["good","Nimmi, soft-close"], infinite:["good","Ebco or Nimmi, soft-close"], decor:["good","Hettich, soft-close, 10-year company warranty"], oriva:["good","Hettich, soft-close"]}},
  {name:"Drawer channels", m:["channel"], v:{dlife:["good","Hafele or Hettich, soft-close"], elevated:["good","Ebco or Nimmi, soft-close"], william:["good","Nimmi telescopic, soft-close"], greenview:["ask","Hettich named for hinges and baskets. Channels not listed."], naisthika:["good","Nimmi, soft-close"], infinite:["good","Ebco or Nimmi, soft-close"], decor:["good","Hettich telescopic, soft-close"], oriva:["good","Hettich, soft-close"]}},
  {name:"Kitchen fittings", m:["kbasket", "kpull"], v:{dlife:["risk","Hettich, but only 3 pieces"], elevated:["ask","Widest list, but no brand or count"], william:["good","Nimmi, 9 tandem boxes and 5 other fittings"], greenview:["ask","Hettich, 5 tandem baskets, plus Burlin pantry unit and magic corner. Bottle pull-out brand not stated. Rest is “all comfort accessories”."], naisthika:["good","7 tandem baskets, bottle pull-out, 2 wicker baskets and a pantry unit. Nimmi hardware."], infinite:["ask","Ebco or Nimmi, 4 tandem baskets, a bottle pull-out and 2 wicker baskets"], decor:["risk","7 tandem boxes only. No pull-outs, corner unit or baskets."], oriva:["risk","No list, count or price"]}},
  {name:"Wardrobe drawers", v:{dlife:["ask","2 per wardrobe, others charged"], elevated:["ask","Bottom drawers priced by area, count not stated"], william:["ask","2 per wardrobe, then ₹3,500 each"], greenview:["ask","2 per wardrobe plus bottom drawers. Bottom drawer count not stated."], naisthika:["ask","Not stated"], infinite:["ask","Bottom drawers in master, 2 in the office. None listed for the guest room."], decor:["ask","2 per 3 ft of wardrobe, then ₹2,500 each, or ₹3,000 if big"], oriva:["ask","Not stated"]}}
 ]},
 {group:"Finishing works", rows:[
  {name:"False ceiling material", m:["ceiling"], v:{dlife:["good","Saint-Gobain gypsum"], elevated:["good","Gyproc Saint-Gobain, Ultra channel"], william:["ask","Not stated"], greenview:["good","Saint-Gobain gypsum, Ultra channels"], naisthika:["good","Gyproc board, Ultra channels"], infinite:["good","Gyproc Saint-Gobain 12 mm, Ultra channels 0.6 mm"], decor:["ask","Not stated"], oriva:["ask","Not stated"]}},
  {name:"Paint", m:["paint"], v:{dlife:["risk","Asian premium emulsion, 2 coats. Ceiling area only."], elevated:["ask","Brand and coats not stated"], william:["ask","Brand and coats not stated"], greenview:["good","Asian Paints premium, full house"], naisthika:["ask","Asian Paints on walls. Product and coats not stated."], infinite:["risk","Painting is not quoted"], decor:["risk","Painting is not quoted"], oriva:["ask","“Royal”, probably Asian Paints Royale. Brand and coats not stated."]}},
  {name:"Light brand", m:["light"], v:{dlife:["ask","Crompton, LUM, Luker or Philips"], elevated:["ask","Not stated"], william:["ask","Not stated"], greenview:["good","Havells"], naisthika:["ask","Not stated"], infinite:["ask","Price line says Philips, Crompton or GO; the spec says Wipro or Crompton. Profile lights are unbranded."], decor:["ask","Not stated"], oriva:["ask","Lights are not mentioned"]}},
  {name:"Countertop", m:["stone"], v:{dlife:["good","18 mm pearl black leather granite"], elevated:["risk","Excluded"], william:["risk","Not mentioned"], greenview:["ask","Quartz and granite. Name and thickness not stated."], naisthika:["risk","Not mentioned"], infinite:["risk","Excluded"], decor:["risk","Not mentioned"], oriva:["ask","Tiles and granite. Name and thickness not stated."]}}
 ]},
 {group:"Terms and protection", rows:[
  {name:"Warranty", v:{
   dlife:["good","10 years on woodwork, 5 years on fittings. Water damage not covered."], elevated:["ask","30 years on plywood. Nothing on workmanship."], william:["risk","Not stated"], greenview:["risk","Not stated, except “lifetime” on Hettich baskets"], naisthika:["risk","Not stated"], infinite:["risk","Not stated. Not responsible for physical damage after the work."], decor:["ask","10 years on Hettich hardware. Nothing on plywood or workmanship."], oriva:["risk","Not stated"]}},
  {name:"Time to finish", v:{
   dlife:["ask","“40 working days” in the brochure, with conditions"], elevated:["good","90 working days from start"], william:["risk","Not stated"], greenview:["risk","Not stated"], naisthika:["good","45 days after the design is final"], infinite:["risk","Not stated"], decor:["risk","Not stated"], oriva:["risk","Not stated"]}},
  {name:"GST", help:"A proper GST bill also helps you if you need to claim warranty.", v:{
   dlife:["good","18% extra, clearly stated"], elevated:["ask","Included in the price. Their written terms still say 18% extra on bank payments, so get that corrected."], william:["ask","Included in the price, but not written in the quote."], greenview:["ask","Included in the price, but not written in the quotes."], naisthika:["ask","Included in the price, as you negotiated. The quote still says GST is not included, so get that corrected."], infinite:["ask","Included in the price, but not written in the quote."], decor:["ask","Treated as included. The document has a GST number and is titled “Tax Invoice”, but charges 0% GST. Get “GST included” in writing."], oriva:["ask","Treated as included. The quote says GST, “if applicable”, will be shown in the final invoice, so get “GST included” in writing."]}},
  {name:"Payment stages", help:"The more you hold back until the work is finished, the safer you are.", v:{
   dlife:["risk","10% first, up to 50% before production, almost all the rest before dispatch. Only ₹20,000 is held until the end."],
   elevated:["ask","50% advance, 25%, 20%, then 5% at completion"],
   william:["risk","10% booking, 50% before production, 35% before shipment, 5% at handover"],
   greenview:["risk","5%, 45%, 20%, 20%, 10%, then ₹30,000 at the end. The stages reach 100% before that last ₹30,000."], naisthika:["risk","10% to start design, 40% before work, 45% before hardware and finishes arrive, 5% at handover"], infinite:["risk","10%, 40%, 30%, 15%, then 5%. Glass and handles are fixed only after the last payment."], decor:["risk","Not stated"], oriva:["good","10% at booking, 40% before production, 40% during delivery and installation, 10% after completion and fixing defects"]}},
  {name:"Refund and changes", v:{
   dlife:["risk","No refunds, changes or cancellation after signing"], elevated:["ask","Design changes charged extra"], william:["risk","Any item not in the quote is added to the final bill"], greenview:["ask","Extra work charged. Price moves with design or material changes."], naisthika:["ask","Extra work charged by labour and materials"], infinite:["ask","Design changes and added work charged extra"], decor:["risk","No design changes on site once it is frozen. Lights are added to the bill later."], oriva:["ask","Any addition or change is priced separately"]}},
  {name:"Final measurement", help:"Area-based quotes should be re-measured with you present.", v:{
   dlife:["good","Fixed sizes in the work order"], elevated:["ask","May vary with actual measurements"], william:["risk","Re-measurement after completion is not permitted"], greenview:["risk","Final price may move 5 to 10% after measurement"], naisthika:["risk","Called a tentative quote that will vary after the design is final"], infinite:["good","Measured on site, with joint re-checking and your approval of the revised quote"], decor:["risk","Final quotation comes only after the wood work is done, from measurements taken then"], oriva:["ask","All quantities are provisional until measured at site"]}},
  {name:"Price validity", v:{
   dlife:["risk","Valid only until 31 Dec 2026"], elevated:["ask","Not stated"], william:["ask","Not stated"], greenview:["ask","Not stated"], naisthika:["good","30 days, until 26 Jan 2027"], infinite:["ask","Not stated"], decor:["ask","Not stated"], oriva:["ask","15 days, but the quote has no date"]}}
 ]}
],

/* Material questions. v: what the quote already says, then 1 if it still needs asking, 0 if it is clear. No entry = nothing stated. */
materials: [
 {group:"All cabinets and wardrobes", rows:[
  {id:"ply", label:"Plywood or board brand", q:"Which brand and grade of plywood or board do you use? Is it the same in every room?", v:{dlife:["DLIFE’s own fibreboard (D-HFB); Gurjan ply and PVC board in the kitchen",0],elevated:["VANM 710 BWP plywood",0],william:["Avanthi Gold 710 plywood",0],greenview:["Gurjan red-core marine ply, 710 grade. Brand not stated.",1],naisthika:["Century Sainik. Grade not stated.",1],infinite:["710 BWP plywood. Brand not stated.",1],decor:["Gurjan BWP plywood, ISI 710. Brand not stated.",1],oriva:["Gurjan BWP plywood, IS 710. Brand not stated.",1]}},
  {id:"carcass", label:"Carcass thickness", q:"What is the thickness of the carcass (cabinet body)?", v:{dlife:["17 mm",0],william:["16 mm, 18 mm in one room",0],greenview:["19 mm",0],oriva:["18 mm",0]}},
  {id:"shutter", label:"Shutter thickness", q:"What is the thickness of the shutters (doors), and which board are they made of?", v:{dlife:["18 mm fibreboard",0],william:["16 mm plywood, 18 mm in one room",0],greenview:["19 mm named for all work. Shutters not mentioned separately.",1],naisthika:["Block board. Thickness not stated.",1],infinite:["710 plywood or block board. Thickness not stated.",1],decor:["710 plywood. Thickness not stated.",1],oriva:["18 mm Gurjan plywood",0]}},
  {id:"back", label:"Back panel", q:"What is the material and thickness of the back panel?", v:{dlife:["7.5 mm",0],william:["8 mm plywood",0],oriva:["6 mm plywood",0]}},
  {id:"outlam", label:"Outside finish", q:"What is the outside finish: laminate, veneer, acrylic or PU? Which brand, thickness and price per sheet?", v:{dlife:["“A1 series” laminate. Brand and thickness not stated.",1],elevated:["Mostly veneer, some “veneer / laminate”. Brand and polish not stated.",1],william:["2 mm “veneer sheets” listed under laminates, ₹1,500 to ₹3,000. Which one, and brand, not stated.",1],greenview:["Virgo or Croma laminate, 1 mm, ₹1,600",0],naisthika:["Greenlam, Virgo, Stylam, Koyoo or Advance laminate. Thickness not stated.",1],infinite:["1 mm laminate. Brand not stated.",1],decor:["Virgo laminate, 1 mm, ₹1,500 to ₹2,500",0],oriva:["Laminate, about 1 mm. Brand and price not stated.",1]}},
  {id:"inlam", label:"Inside finish", q:"Which brand and thickness of laminate is used inside the cabinets?", v:{dlife:["Laminated boards. Details not stated.",1],william:["0.8 mm fabric laminate. Brand not stated.",1],greenview:["Virgo liner laminate. Thickness not stated.",1],infinite:["0.8 mm off-white laminate. Brand not stated.",1],oriva:["0.8 mm laminate. Brand not stated.",1]}},
  {id:"edge", label:"Edge banding", q:"Which brand and thickness of edge banding is used, and is it machine pressed?", v:{dlife:["Rehau",0],greenview:["2 mm PVC. Brand not stated.",1],naisthika:["PVC. Brand and thickness not stated.",1],infinite:["All sides banded. Brand and thickness not stated.",1],decor:["Jyothi Plus PVC, 1.5 mm. Machine pressed or not is not stated.",1],oriva:["PVC, 2 mm visible and 0.8 to 1 mm inside. Brand not stated.",1]}},
  {id:"glue", label:"Adhesive", q:"Which adhesive do you use, by brand and grade? Is it waterproof in the kitchen and wash areas?", v:{infinite:["Fevicol. Grade not stated.",1],decor:["Fevicol Hyper. Water resistance not stated.",1]}}
 ]},
 {group:"TV unit and wall panels", rows:[
  {id:"tvback", label:"TV background", q:"What material is used for the wall behind the TV: plywood, HDHMR, MDF, PVC or POP? What thickness and finish?", v:{dlife:["18 mm laminated fibreboard with PVC moulding",0],elevated:["POP punning and highlighter paint. No board mentioned.",1],william:["Century HDHMR. Thickness and finish not stated.",1],greenview:["“Frame type”. Board and finish not stated.",1],naisthika:["No TV wall panelling quoted",1],infinite:["Laminate. Board not stated.",1]}},
  {id:"tvart", label:"TV wall art panels", q:"What are the two textured art panels on the TV wall made of, and are they included?", v:{}},
  {id:"door", label:"Main door panelling", q:"What board and finish is used for the main door panelling? Can it take heat and moisture outside?", v:{elevated:["Veneer and texture paint. Board not stated.",1],william:["HDHMR. Finish not stated.",1],greenview:["Laminate. Board not stated.",1],naisthika:["Plywood with laminate, louvers or rafters. Which one?",1],infinite:["Laminate or louvers. Board not stated.",1],decor:["“Wood design”. Board and finish not stated.",1]}},
  {id:"head", label:"Headboards", q:"What are the bed headboards made of? Which fabric or leatherette, and which foam?", v:{dlife:["Beds and headboards removed from the revised quote",1],elevated:["“Headboard”. Material not stated.",1],naisthika:["Cushioned headboard included. Fabric and foam not stated.",1]}}
 ]},
 {group:"Kitchen", rows:[
  {id:"kbase", label:"Kitchen base and sink area", q:"Which board is used for the kitchen base cabinets, and what protects the sink cabinet from water?", v:{dlife:["17 mm PVC board with fibreboard",0],elevated:["VANM 710 plywood. Sink protection not stated.",1],william:["16 mm 710 plywood. Sink protection not stated.",1],greenview:["19 mm Gurjan 710 plywood. Sink protection not stated.",1],naisthika:["Century Sainik plywood. Sink protection not stated.",1],infinite:["710 BWP plywood. Sink protection not stated.",1],decor:["710 Gurjan plywood. Sink protection not stated.",1],oriva:["18 mm Gurjan 710 plywood. Sink protection not stated.",1]}},
  {id:"kshutter", label:"Kitchen shutter finish", q:"What is the finish of the kitchen shutters: gloss laminate, acrylic or PU? Which brand?", v:{dlife:["A1 series laminate. Gloss not confirmed.",1],elevated:["Laminate. Brand not stated.",1],naisthika:["Laminate, with profile glass on wall units. Gloss not stated.",1],infinite:["High gloss. Material and brand not stated.",1],decor:["Acrylic, 1.5 mm, ₹4,500 to ₹5,500. Brand not stated.",1],oriva:["Laminate. Gloss and brand not stated.",1]}},
  {id:"hinge", label:"Hinges", q:"Which brand and model of hinges do you use? Are they soft-close and stainless steel in the kitchen?", v:{dlife:["Hafele or Hettich, stainless steel, soft-close",0],elevated:["Ebco or Nimmi, soft-close. Which one?",1],william:["Nimmi, soft-close",0],greenview:["Hettich, soft-close",0],naisthika:["Nimmi, soft-close",0],infinite:["Ebco or Nimmi, soft-close. Which one?",1],decor:["Hettich, soft-close",0],oriva:["Hettich, soft-close",0]}},
  {id:"kbasket", label:"Baskets and tandem boxes", q:"Which brand are the baskets and tandem boxes, how many, and what weight can each carry?", v:{dlife:["Hettich, 3 pieces only",1],elevated:["Listed. Brand and count not stated.",1],william:["Nimmi, 9 tandem boxes. Weight not stated.",1],greenview:["Hettich, 5 tandem baskets. Weight not stated.",1],naisthika:["7 tandem baskets, Nimmi hardware. Weight not stated.",1],infinite:["Ebco or Nimmi, 4 tandem baskets. Weight not stated.",1],decor:["7 tandem boxes. Brand and weight not stated.",1]}},
  {id:"kpull", label:"Pull-outs and corner units", q:"Which brand are the bottle pull-out, pantry pull-out, magic corner and wicker baskets? Which of these are included?", v:{elevated:["All listed. Brand not stated.",1],william:["Bottle pull-out only. Brand not stated.",1],greenview:["Burlin pantry (6 + 6 baskets) and magic corner (2 + 2). Bottle pull-out brand not stated.",1],naisthika:["1 bottle pull-out, 2 wicker baskets, 1 pantry unit. Brand not stated.",1],infinite:["1 bottle pull-out and 2 PVC wicker baskets. No pantry pull-out or magic corner.",1],decor:["None quoted",1]}},
  {id:"klift", label:"Lift-up fittings", q:"Do any wall cabinets open upwards? Which brand of lift-up fitting is used?", v:{greenview:["Ebco Pro Lift",0]}},
  {id:"khandle", label:"Handles", q:"Which brand and type of handles or profiles are used in the kitchen and wardrobes?", v:{dlife:["Hettich Seveso profile; hardwood on wardrobes",0],william:["Your choice, no budget stated. Handleless is extra.",1],greenview:["G profile in kitchen; others up to ₹300 each. Brand not stated.",1],infinite:["Stainless steel. Brand not stated.",1],decor:["Fabulous. Type not stated.",1],oriva:["Hettich handles or profiles",0]}},
  {id:"stone", label:"Countertop and backsplash", q:"Which stone is used for the counter and backsplash? Please give the name, brand, thickness and price per sq ft.", v:{dlife:["18 mm pearl black granite, counter only",1],greenview:["Quartz and granite. Name and thickness not stated.",1],infinite:["Excluded",1],oriva:["Granite and tiles. Details not stated.",1]}}
 ]},
 {group:"Wardrobes and beds", rows:[
  {id:"channel", label:"Drawer channels", q:"Which brand and type of drawer channels are used? What weight can they carry?", v:{dlife:["Hafele or Hettich, soft-close",0],elevated:["Ebco or Nimmi, soft-close. Which one?",1],william:["Nimmi telescopic, soft-close",0],naisthika:["Nimmi, soft-close",0],infinite:["Ebco or Nimmi, soft-close. Which one?",1],decor:["Hettich telescopic, soft-close",0],oriva:["Hettich, soft-close",0]}},
  {id:"sliding", label:"Sliding wardrobe system", q:"For the master wardrobe, which brand is the sliding track and profile, and which glass is used?", v:{dlife:["Hinged doors quoted",1],elevated:["Lacquered glass. Track and glass brand not stated.",1],william:["Openable doors quoted. Aristo sliding is extra.",1],greenview:["Burlin profile, Saint-Gobain lacquered glass",0],naisthika:["Laminate shutters quoted. Sliding not mentioned.",1],infinite:["Saint-Gobain or Modi Guard glass. Track not stated.",1],decor:["Aristo glass sliding doors, C profile. Glass type not stated.",1],oriva:["Glass as per design. Sliding track not stated.",1]}},
  {id:"murphy", label:"Murphy bed mechanism", q:"Which brand is the Murphy (fold-down) bed mechanism, what weight can it take, and what is its warranty?", v:{}},
  {id:"bedbox", label:"Bed storage", q:"What board are the beds made of, and is the storage by drawer or hydraulic lift? Which brand of lift?", v:{dlife:["Beds removed from the revised quote",1],elevated:["Veneer finish. Storage type not stated.",1],greenview:["Hydraulic lift. Brand not stated.",1],naisthika:["Bed with storage. Type not stated.",1],infinite:["No beds quoted",1],decor:["Hydraulic lift with storage. Board and lift brand not stated.",1],oriva:["18 mm Gurjan plywood. Storage type not stated.",1]}}
 ]},
 {group:"Ceiling, paint and electrical", rows:[
  {id:"ceiling", label:"False ceiling", q:"Which brand of gypsum board and metal channel is used for the false ceiling?", v:{dlife:["Saint-Gobain gypsum with Gyproc channels",0],elevated:["Gyproc Saint-Gobain with Ultra channel",0],greenview:["Saint-Gobain gypsum with Ultra channels",0],naisthika:["Gyproc board with Ultra channels",0],infinite:["Gyproc Saint-Gobain 12 mm with Ultra channels",0]}},
  {id:"paint", label:"Paint", q:"Which paint brand and exact product name is used for the walls and the ceiling?", v:{dlife:["Asian premium emulsion",0],greenview:["Asian Paints premium. Product name not stated.",1],naisthika:["Asian Paints. Product name not stated.",1],infinite:["Not quoted",1],decor:["Not quoted. Asian Paints primer mentioned.",1],oriva:["“Royal”. Brand not written.",1]}},
  {id:"wire", label:"Wires and switches", q:"Which brand of wires and switches is used, and what wire thickness for the AC and kitchen points?", v:{naisthika:["Finolex wires. Switches not stated.",1],infinite:["Polycab or Finolex wires, for the ceiling only.",1],decor:["Finolex wires. Switches not stated.",1]}},
  {id:"light", label:"Lights", q:"Which brand and wattage are the COB, profile and strip lights, and what is their warranty?", v:{dlife:["12 W; Crompton, LUM, Luker or Philips",1],greenview:["Havells. Wattage not stated.",1],infinite:["Philips, Wipro or Crompton. Profile lights unbranded.",1],decor:["35 lights and 40 profile lights. Brand and wattage not stated.",1]}}
 ]}
],

questions: {
 all: [
  "Please give length, height, depth and sq ft for every item, and tell me if you bill the front area only.",
  "Is the price final after site measurement? If sizes change, will the same rate apply?",
  "Please share photos and a contact for two finished flats that I can visit."
 ],
 dlife: [
  ["Your revised estimate is valid only until 31 December. Will you hold the same price and the ₹30,000 discount after that?", "The 30% factory discount may lapse too.",1],
  ["Painting is 972 sq ft, the same as the ceiling. Does it include all the walls?", "Wall painting looks excluded.",1],
  ["What would the master wardrobe cost with sliding lacquered glass doors?", "They quoted hinged laminate.",1],
  ["What would the wardrobes cost in BWP Gurjan plywood instead of D-HFB?", "Makes it comparable with the other vendors.",1],
  ["Can the ceiling price include the curved cove design and strip lights in the hall?", "Quote says plain ceiling.",2],
  ["Can we hold back at least 10% until handover instead of ₹20,000?", "₹20,000 is about 1% of the bill.",2],
  ["Please show the curtains, pelmets and balcony cabinets as a separate optional quote.", "",2]
 ],
 elevated: [
  ["Several items say “veneer / laminate”. Which one is priced for each item?", "The two differ in cost.",1],
  ["For veneer, what is the veneer price per sq ft and is the polish PU or melamine?", "Polish decides how long veneer lasts.",1],
  ["Please break up the ₹1,40,000 kitchen hardware by item, quantity and brand.", "",1],
  ["We agreed that your price includes GST. Please remove the “additional 18% GST” line from your terms, and confirm I will get a GST bill when I pay by bank.", "If the line stays, they could claim about ₹3.7 lakh more.",1],
  ["What area and rate is the ₹1,50,000 false ceiling based on, and does it include the cove design?", "",2],
  ["How many lights of each type are in the ₹1,00,000?", "",2],
  ["How many coats of paint, and is putty included in the ₹80,000?", "",2],
  ["What warranty do you give on workmanship, hinges, channels and the Murphy bed mechanism?", "Only the plywood warranty is mentioned.",2],
  ["Can the advance be 30% instead of 50%, with 10% held until handover?", "",2]
 ],
 william: [
  ["Three sizes do not match the area billed: breakfast frame 318 × 36, crockery 98 × 288 and main gate 226 × 167. Please correct them and confirm the price will not rise.", "At the written sizes the bill would be about ₹4.1 lakh higher.",1],
  ["Your quote prices the false ceiling at ₹92,400, but term 14 says it is extra. Which is correct?", "",1],
  ["Which room is CBR and which is GBR? The sizes look swapped.", "The comparison assumes GBR is the home office.",1],
  ["Please name every kitchen line: base, wall, tall or loft. Why is the 120 × 48 frame at ₹1,600 when the others are ₹950?", "₹26,000 difference.",1],
  ["Kitchen frames are 48 inches high. Is that the loft? The design loft is about 2 ft.", "The loft may be billed at double height.",1],
  ["What do sliding glass doors for the master wardrobe and a handleless kitchen cost?", "Your terms say both are extra, and the design has both.",1],
  ["Please write in the quote that your price includes GST, and confirm I will get a GST bill.", "",1],
  ["Your revised quote says 2 mm veneer sheets under external laminates. Which items get veneer and which get laminate? Is the veneer polish included?", "It was 1 mm laminate in the 26 December quote.",1],
  ["Can all shutters be 18 mm instead of 16 mm?", "",2],
  ["Does the ₹50,000 bed in GBR include the Murphy fold-down mechanism?", "",2],
  ["What is the warranty, and how many days will the work take?", "Neither is mentioned.",2],
  ["Term 13 does not allow measuring after completion. Please change it to a joint measurement.", "You pay by area, so you should be able to check it.",2],
  ["Term 7 says unlisted items go into the final bill. Please change it to “only after written approval”.", "",2]
 ],
 greenview: [
  ["Are the 27 December quote (₹15,98,580) and the 25 December miscellaneous quote (₹2,12,000) both needed for the full job, with no overlap?", "The comparison adds the two.",1],
  ["Please add to the written quote everything you told me is included: oven tower, palm wallpaper behind the wash basin, breakfast counter, office shelves, full main door panelling, both guest side tables, transport, floor protection and cleaning.", "The 27 December quote does not list these as included.",1],
  ["The quote calls both arches “kitchen arch”. Please correct it: 24 ft for the kitchen and 29 ft for the wash basin area in the living room.", "The sizes are matched from the design, so confirm them.",2],
  ["Please write the brands in the quote: Burlin for the pantry, magic corner and wardrobe sliding system, Ebco for lift-ups, and Hettich for all other fittings.", "Bottle pull-out, handles, drawer channels and wall bed brands are not in the quote.",1],
  ["Please confirm that edge banding is 2 mm, as your quote says.", "",2],
  ["Please write in both quotes that your price includes GST, and confirm I will get a GST bill.", "",1],
  ["Your terms say the price may change by 5 to 10%. Can you measure the site now and give a fixed price?", "10% of ₹15,98,580 is about ₹1.6 lakh.",1],
  ["Please split the kitchen price into base cabinets, wall cabinets, loft, pantry and oven tower, and list every fitting with its quantity.", "It is one line of ₹2,98,620.",1],
  ["Does the main door price include the textured wall, name board and frame, or only 54 sq ft of laminate?", "",1],
  ["Are the other wallpapers and murals in the design included, such as the blossom mural in the guest bedroom?", "None is mentioned in the quote.",1],
  ["What would the same work cost in veneer with PU polish instead of laminate?", "Needed for a fair comparison with Elevated.",1],
  ["How many sq ft of stone are included in the ₹70,000 for each area, including the full backsplash?", "",1],
  ["How many lights, fans and electrical points are included?", "",1],
  ["Can I see the ISI 710 stamp on the plywood sheets before cutting?", "Best board on paper at the lowest rate, so check it on site.",2],
  ["What are the 38 sq ft of profile doors for?", "Assumed to be the kitchen wall cabinets.",2],
  ["Your payment stages add up to 100% before the final ₹30,000. Can we hold 10% until handover?", "",2],
  ["Please put your warranty in writing: lifetime on plywood, 10 years of support for the whole house, and the period for the wall bed mechanism. How many days will the work take?", "The quotes do not mention warranty or time.",2],
  ["Does painting include putty, primer and two coats on all walls and ceilings?", "",2]
 ],
 naisthika: [
  ["We agreed that your price includes GST. Please remove “quote does not include GST” from your terms, and confirm I will get a GST bill.", "If the line stays, they could claim about ₹3.75 lakh more.",1],
  ["Which Century Sainik plywood is it: 710 BWP or MR grade? What is the thickness of the cabinet body and the shutters?", "The grade decides how well it resists water.",1],
  ["What would the master wardrobe cost with three sliding lacquered glass doors? Please also recheck the 15.5 ft width.", "They quoted laminate shutters and the largest area.",1],
  ["Why is the kitchen loft billed 3 ft high?", "At 2 ft it would be about ₹48,000 less.",1],
  ["The guest wall unit says 2 units but is charged for one. Which is correct?", "It could add ₹19,200.",1],
  ["Please split the ₹1,20,000 for wiring and lights, with the number of points and lights.", "",1],
  ["Is the ₹1,20,000 painting price for all walls and ceilings? Which Asian Paints product, and how many coats?", "It is the highest painting price.",1],
  ["You call this a tentative quote. Can you measure the site now and give a fixed price?", "",1],
  ["Does the pooja price include the doors, drawers and CNC back panel?", "",2],
  ["Are the bed sizes king for the master bedroom and queen for the guest bedroom?", "The quote gives no size.",2],
  ["95% is due before the hardware and finishes arrive. Can we pay part of it after installation, and hold 10% until handover?", "",2],
  ["What warranty do you give on workmanship, hardware and the foldable bed mechanism?", "Not mentioned.",2]
 ],
 infinite: [
  ["Please write in the quote that your price includes GST, and confirm I will get a GST bill.", "",1],
  ["Your estimate is based on the floor plan only. Can you quote again from my 3D designs, after measuring the site?", "",1],
  ["What exactly does the ₹75,000 glass work cover?", "Wardrobe and pooja glass are already priced separately.",1],
  ["You quoted only the Murphy bed hardware at ₹18,000. Is the bed itself included in the wardrobe price?", "",1],
  ["Why is the guest wardrobe ₹1,550 per sq ft when the others are ₹1,350, and why is its loft 12.3 ft wide over a 9 ft wardrobe?", "The higher rate adds ₹12,600.",1],
  ["Why is the front run of kitchen wall cabinets 2.9 ft high when the others are 2 ft?", "At 2 ft it would be about ₹15,000 less.",1],
  ["What will the sofa back panel and the bed back wallpaper cost?", "Both say “price will be decided after design”.",1],
  ["Do the glass doors on the master wardrobe slide? Which track is used?", "",1],
  ["What will transport, debris removal and extra electrical points cost?", "All are charged extra in their terms.",1],
  ["Which plywood brand and thickness will you use? Are the shutters plywood or block board?", "",1],
  ["Can the glass and handles be fixed before the last payment, with 10% held until handover?", "Their terms fix them only after final payment.",2],
  ["What warranty do you give, and how many days will the work take?", "Neither is mentioned.",2]
 ],
 decor: [
  ["Your document is a “Tax Invoice” (INV-594) with 0% GST. Please send it as a quotation, write that the price includes GST, and confirm I will get a GST bill.", "Nothing has been ordered yet, so there should be no invoice.",1],
  ["You say the final quotation comes after the wood work is done. Can you measure the site now and fix the price before work starts?", "Otherwise the price can rise when you can no longer switch vendors.",1],
  ["Is the pantry, oven and microwave tall unit part of the 90 sq ft of kitchen base storage?", "No tall unit is listed, and the base area is the largest quoted.",1],
  ["Which arch is the 21 sq ft for: the kitchen entrance or the wash basin area? What will the other one cost?", "Your design has both.",1],
  ["What exactly does the ₹40,000 glass work cover?", "Wardrobe glass doors are already priced separately.",1],
  ["Is the master wardrobe at ₹950 per sq ft a full cabinet with laminate inside and drawers, with only the sliding doors charged extra?", "Their other wardrobes are ₹1,450.",1],
  ["You add spot lights and designer lights after completion. How many more lights does my design need, and at what price?", "",1],
  ["What do the ₹25,000 cabling and ₹35,000 electrical work each include, and what does a point beyond the 5 chipping points cost?", "",1],
  ["Is the vanity wall highlight the palm wallpaper? Does the guest bed panelling include the blossom mural and mirror?", "Both are lump sums with no description.",1],
  ["What are the bed sizes, and are headboards included?", "Both beds are ₹65,000.",2],
  ["What is the thickness and brand of the plywood for the cabinet body and shutters?", "Only Gurjan BWP 710 is stated.",1],
  ["What are the payment stages? Can we hold 10% until handover?", "Not mentioned.",1],
  ["What warranty do you give on plywood, workmanship and the Murphy bed mechanism, and how many days will the work take?", "Only the Hettich hardware warranty is mentioned.",2]
 ],
 oriva: [
  ["Please write in the quote that ₹18,49,925 includes GST, and confirm I will get a GST bill.", "The quote says GST “if applicable” will be shown in the final invoice. 18% would add about ₹3.3 lakh.",1],
  ["Are kitchen tandem boxes, baskets, pull-outs and the pantry fittings included in the ₹1,250 rate? Please list each with its quantity.", "They are mentioned but not listed or priced.",1],
  ["Does the ₹1,25,000 for electrical works include the lights? How many lights and points, and which brands?", "",1],
  ["The kitchen has no loft, and only 10 sq ft of wall cabinets and 14 sq ft of pantry. Please quote the full kitchen design, with the oven and microwave tower.", "",1],
  ["Is the pooja unit part of the 66.5 sq ft crockery unit?", "It is not listed.",1],
  ["Does the master wardrobe price include three sliding lacquered glass doors? Which track and glass?", "It has the same rate as plain cabinets.",1],
  ["Why is the master bed panel 95 sq ft? The design has panelling only on the lower part of the wall.", "Others bill 27 to 42 sq ft.",1],
  ["What is the 60 sq ft office wall panel for ₹75,000? The design shows wallpaper and two shelves there.", "",1],
  ["What is the 19 sq ft guest bookshelf? The design has a small floating ledge.", "",2],
  ["Does the 57 sq ft handwash unit include the mirror and palm wallpaper, and which arch is the 30 sq ft arch panel?", "",1],
  ["All quantities are provisional. Can you measure the site now and give a fixed price?", "",1],
  ["Is the fold-down bed mechanism included in the ₹48,750? Which brand?", "",1],
  ["Please add a date, your name, phone number and address to the quote.", "None is given, and the 15-day validity needs a date.",2],
  ["What warranty do you give on plywood, workmanship and hardware, and how many days will the work take?", "Neither is mentioned.",2]
 ]
}
};
