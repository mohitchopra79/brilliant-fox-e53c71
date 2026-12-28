/* Enquiry drawer for travelpals.us: a "Request itinerary & price" tab that stays with the visitor as they scroll,
   and a form that slides in when they ask for it. Loaded by the ad landing page (private-india-tours.html) and
   the private itinerary pages, including the Golden Triangle, Wildlife and Pure Awakening pages.

   Open it from anywhere on a page that loads this file:
     <a href="#" data-enquire="Quintessential India">Request itinerary and price</a>     (journey pre-selected)
     window.tpEnquire.open({ journey: 'North to Kerala', brief: 'Notes to send with the enquiry' });

   The form posts to FormSubmit, like contact.html, and lands on thank-you.html. */
(function () {
  if (window.tpEnquire) return;

  var TO = 'mohit@travelpals.in', CC = 'amit@travelpals.in';
  var PAGE = location.pathname.split('/').pop() || 'index.html';
  /* On an itinerary page the form opens with that journey already chosen. */
  var PAGE_JOURNEY = {
    'private-quintessential.html': 'Quintessential India',
    'private-north-kerala.html': 'North to Kerala',
    'private-three-kingdoms.html': 'Three Kingdoms (India, Nepal and Bhutan)',
    'exotic-luxury.html': 'Exotic Luxury',
    'private-exotic-luxury.html': 'Exotic Luxury',
    'golden-triangle.html': 'Golden Triangle: Delhi, Agra, Jaipur',
    'wildlife.html': 'Wildlife and tiger safaris',
    'pure-awakening.html': 'Wellness at Ananda in the Himalayas'
  };
  /* Group tour pages: fixed dates and a published price, so the form asks a question about the tour, with no budget field. */
  var GROUP = {
    'tour-feb-2027.html': 'Spirit of Rajasthan, February 2027',
    'tour-feb-2027-stitching.html': 'Stitching Tracks, February 2027',
    'tour-incredible-india-2027.html': 'Incredible India, 2027–28'
  };
  /* The Costa Rica retreat: one fixed date and a published price, so the form asks for a room preference in place of dates and budget. */
  var RETREAT = { 'renewal-retreat.html': 'The Renewal Retreat, Costa Rica, 16–25 July 2027' };
  var IS_RETREAT = !!RETREAT[PAGE];
  for (var r in RETREAT) GROUP[r] = RETREAT[r];
  var IS_GROUP = !!GROUP[PAGE];
  for (var g in GROUP) PAGE_JOURNEY[g] = GROUP[g];
  /* Budget bands offered in the form. Exotic Luxury starts at US$6,990 per person, so its pages offer no band below that. */
  var BUDGETS = ['US$2,000 – 4,000', 'US$4,000 – 7,000', 'US$7,000 – 12,000', 'US$12,000 or more', 'Not sure yet'];
  var LONG = ['US$4,000 – 7,000', 'US$7,000 – 12,000', 'US$12,000 or more', 'Not sure yet'];
  var PAGE_BUDGETS = {
    'exotic-luxury.html': ['US$6,500 – 8,000', 'US$8,000 – 10,000', 'US$10,000 and above'],
    'private-exotic-luxury.html': ['US$6,500 – 8,000', 'US$8,000 – 10,000', 'US$10,000 and above'],
    /* Golden Triangle: Deluxe from about US$1,100 in summer, Luxury up to about US$4,700 in season. */
    'golden-triangle.html': ['US$1,000 – 2,000', 'US$2,000 – 3,500', 'US$3,500 – 5,000', 'US$5,000 and above'],
    /* Journeys longer than seven days: nothing below US$4,000. */
    'private-quintessential.html': LONG, 'private-north-kerala.html': LONG, 'private-three-kingdoms.html': LONG, 'wildlife.html': LONG
  };
  var JOURNEYS = ['Help me decide', 'Golden Triangle: Delhi, Agra, Jaipur', 'Royal Rajasthan', 'Kerala and the South',
    'Wildlife and tiger safaris', 'Himalayan North', 'Wellness at Ananda in the Himalayas', 'Quintessential India', 'North to Kerala',
    'Three Kingdoms (India, Nepal and Bhutan)', 'Exotic Luxury'];
  /* Names used by the journey planner, matched to the list above. */
  var ALIAS = { 'Three Kingdoms': 'Three Kingdoms (India, Nepal and Bhutan)', 'The Golden Triangle': 'Golden Triangle: Delhi, Agra, Jaipur',
    'The Great Indian Safari': 'Wildlife and tiger safaris', 'Pure Awakening': 'Wellness at Ananda in the Himalayas' };

  var CSS =
    '.tpe-tab{position:fixed;right:0;top:50%;z-index:900;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;' +
    'background:#B8924A;color:#14213D;border:0;cursor:pointer;padding:22px 13px;font:600 12.5px/1 "Source Sans 3","Segoe UI",Helvetica,Arial,sans-serif;' +
    'letter-spacing:.2em;text-transform:uppercase;box-shadow:0 14px 36px -12px rgba(10,16,32,.55);transition:background .2s,padding .2s}' +
    '.tpe-tab:hover,.tpe-tab:focus-visible{background:#D8C28A;padding-left:17px;outline:none}' +
    '.tpe-open .tpe-tab{display:none}' +
    '.tpe-back{position:fixed;inset:0;z-index:950;background:rgba(10,16,32,.55);opacity:0;pointer-events:none;transition:opacity .3s}' +
    '.tpe-open .tpe-back{opacity:1;pointer-events:auto}' +
    '.tpe-drawer{position:fixed;top:0;right:0;bottom:0;z-index:960;width:min(480px,100vw);background:#FBF8F0;color:#14213D;' +
    'border-left:3px solid #B8924A;box-shadow:-30px 0 80px -30px rgba(0,0,0,.6);transform:translateX(105%);transition:transform .35s ease;' +
    'overflow:hidden;display:flex;flex-direction:column;padding:34px 34px 0;visibility:hidden}' +
    '.tpe-open .tpe-drawer{transform:none;visibility:visible}' +
    'html.tpe-open,html.tpe-open body{overflow:hidden}' +
    '.tpe-drawer-scroll{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-bottom:12px}' +
    '.tpe-drawer-foot{flex:none;padding:12px 0 28px;background:#FBF8F0;border-top:1px solid rgba(184,146,74,.28)}' +
    '.tpe-x{position:absolute;top:10px;right:10px;background:none;border:0;font-size:30px;line-height:1;color:#2D3654;cursor:pointer;padding:0;min-width:44px;min-height:44px}' +
    '.tpe-x:hover{color:#9E532B}' +
    '.tpe-drawer h2{font-size:25px;line-height:1.2;margin:0 34px 6px 0;color:#14213D}' +
    '.tpe-sub{font-family:"Libre Baskerville",Baskerville,Georgia,serif;font-style:italic;color:#2D3654;font-size:15.5px;margin:0 0 20px}' +
    '.tpe-for{display:none;margin:0 0 18px;padding:12px 16px;background:#EFE9DB;border-left:2px solid #B8924A;font-size:15px;color:#2D3654}' +
    '.tpe-for b{color:#14213D;font-weight:600}' +
    '.tpe-drawer .field{margin-bottom:14px}' +
    '.tpe-two{display:grid;grid-template-columns:1fr 1fr;gap:14px}' +
    '.tpe-drawer button.btn{width:100%;cursor:pointer;margin-top:6px;white-space:normal;line-height:1.35}' +
    '.tpe-more{display:flex;align-items:center;width:100%;margin:2px 0 12px;padding:10px 0;min-height:44px;background:none;border:0;border-bottom:1px solid rgba(184,146,74,.45);' +
    'font:600 12.5px/1.3 "Source Sans 3","Segoe UI",Helvetica,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#7A5A20;cursor:pointer;text-align:left}' +
    '.tpe-more:hover,.tpe-more:focus-visible{color:#9E532B;outline:none}' +
    '.tpe-optional[hidden]{display:none}' +
    '.tpe-fine{font-size:13.5px;color:#2D3654;text-align:center;margin:14px 0 0}' +
    '@media (max-width:760px){' +
    '.tpe-tab{top:auto;bottom:0;left:0;right:0;transform:none;writing-mode:horizontal-tb;padding:17px 12px;text-align:center;font-size:13px;box-shadow:0 -10px 30px -12px rgba(10,16,32,.5)}' +
    '.tpe-tab:hover,.tpe-tab:focus-visible{padding-left:12px}' +
    'body.tpe-has-tab{padding-bottom:52px}' +
    '.tpe-drawer{padding:18px 20px 0;border-left:0;border-top:3px solid #B8924A}' +
    '.tpe-drawer-foot{padding:10px 0 18px}' +
    '.tpe-drawer h2{font-size:22px;margin-bottom:4px}' +
    '.tpe-sub{font-size:14.5px;margin-bottom:14px}' +
    '.tpe-drawer .field{margin-bottom:11px}' +
    '.tpe-drawer button.btn{min-height:48px}' +
    '}' +
    '@media (max-width:420px){.tpe-two{grid-template-columns:1fr}}' +
    /* Prompts placed between the sections of a page, each opening the form. */
    '.tpe-ask{box-sizing:border-box;background:#FBF8F0;border-top:1px solid rgba(184,146,74,.55);border-bottom:1px solid rgba(184,146,74,.55);padding:26px 24px;' +
    'display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px 30px;text-align:center}' +
    '.tpe-ask.tpe-dark{background:#14213D;border-color:rgba(203,176,121,.5)}' +
    '.tpe-ask p{margin:0;max-width:none;font-family:"Libre Baskerville",Baskerville,Georgia,serif;font-style:italic;font-size:19px;line-height:1.4;color:#14213D;text-wrap:balance}' +
    '.tpe-ask.tpe-dark p{color:#F4F0E6}' +
    '.tpe-ask button{cursor:pointer;white-space:nowrap;border-radius:999px;padding:12px 26px;border:1px solid #B8924A;background:linear-gradient(180deg,#E9CF8C 0%,#C29A45 100%);color:#14213D;' +
    'font:600 12.5px/1 "Source Sans 3","Segoe UI",Helvetica,Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;transition:filter .2s,transform .2s}' +
    '.tpe-ask button:hover,.tpe-ask button:focus-visible{filter:brightness(1.08);transform:translateY(-1px);outline:none}' +
    /* A question written for one part of the page, as a link that opens the form with that question already in it. */
    '.tpe-link{display:inline-flex;align-items:center;min-height:44px;margin-top:18px;font-family:"Libre Baskerville",Baskerville,Georgia,serif;font-style:italic;font-size:16.5px;line-height:1.4;color:#8A6418;' +
    'text-decoration:none;border-bottom:1px solid rgba(184,146,74,.7);padding-bottom:3px;cursor:pointer;transition:color .2s,border-color .2s,letter-spacing .2s}' +
    '.tpe-link:hover,.tpe-link:focus-visible{color:#9E532B;border-color:#9E532B;outline:none}' +
    '.tpe-link.tpe-gold{color:#E3C77E;border-color:rgba(227,199,126,.6)}.tpe-link.tpe-gold:hover,.tpe-link.tpe-gold:focus-visible{color:#FFF1C4;border-color:#FFF1C4}' +
    '.tpe-link-row{text-align:center;margin:34px 0 0}' +
    '.tpe-cal{position:fixed;inset:0;z-index:980;display:none;align-items:center;justify-content:center;background:rgba(10,16,32,.72);padding:22px 26px}' +
    '.tpe-cal-open .tpe-cal{display:flex}.tpe-cal-open,.tpe-cal-open body{overflow:hidden}' +
    '.tpe-open .tp-cc{display:none}' +
    '.tpe-cal-box{position:relative;width:min(1480px,100%);height:min(960px,100%);background:#fff;border:1px solid #B8924A;border-radius:6px;box-shadow:0 40px 100px -30px rgba(0,0,0,.8)}' +
    '.tpe-cal-box iframe{display:block;width:100%;height:100%;border:0;border-radius:6px}' +
    '.tpe-cal-x{position:absolute;top:-17px;right:-17px;z-index:2;width:42px;height:42px;border-radius:50%;border:1px solid #B8924A;background:#14213D;color:#F4F0E6;font-size:26px;line-height:1;cursor:pointer;' +
    'display:flex;align-items:center;justify-content:center;padding:0 0 3px;box-shadow:0 8px 22px -6px rgba(0,0,0,.6)}' +
    '.tpe-cal-x:hover,.tpe-cal-x:focus-visible{background:#B8924A;color:#14213D;outline:none}' +
    '.tpe-pick{display:none;position:absolute;inset:0;overflow-y:auto;border-radius:6px;background:radial-gradient(120% 80% at 50% 0%,#22335C 0%,#14213D 55%,#0E1830 100%);color:#F4F0E6;padding:54px 56px 60px;-webkit-overflow-scrolling:touch}' +
    '.tpe-cal.is-pick .tpe-pick{display:block}.tpe-cal.is-pick iframe{visibility:hidden}' +
    '.tpe-pick-head{text-align:center;max-width:720px;margin:0 auto 38px}' +
    '.tpe-pick-k{font-family:var(--caps,inherit);font-size:11.5px;letter-spacing:.34em;text-transform:uppercase;color:#D8C28A}' +
    '.tpe-pick-head h2{font-family:var(--display,Georgia,serif);font-weight:400;font-size:clamp(30px,3.4vw,46px);line-height:1.12;color:#F4F0E6;margin:14px 0 0}' +
    '.tpe-pick-head h2 em{font-family:var(--serif,Georgia,serif);font-style:italic;background:linear-gradient(180deg,#FFF8D6 0%,#E3B94C 45%,#B98A2E 62%,#F1D37A 90%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#E3B94C}' +
    '.tpe-pick-rule{width:64px;height:1px;margin:20px auto 18px;background:linear-gradient(90deg,transparent,#D8C28A,transparent)}' +
    '.tpe-pick-head p{font-family:var(--serif,Georgia,serif);font-style:italic;font-size:17.5px;line-height:1.6;color:rgba(244,240,230,.82);margin:0 auto;max-width:54ch}' +
    '.tpe-pick-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;max-width:1240px;margin:0 auto}' +
    '.tpe-pick-card{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:22px;width:100%;text-align:left;padding:22px 24px;background:rgba(244,240,230,.035);border:1px solid rgba(216,194,138,.34);border-radius:3px;color:inherit;cursor:pointer;font:inherit;transition:background .25s,border-color .25s,transform .25s}' +
    '.tpe-pick-card:hover,.tpe-pick-card:focus-visible{background:rgba(216,194,138,.11);border-color:#E3B94C;transform:translateY(-2px);outline:none}' +
    '.tpe-pick-no{font-family:var(--display,Georgia,serif);font-size:15px;color:#D8C28A;letter-spacing:.06em}' +
    '.tpe-pick-city{display:block;font-family:var(--display,Georgia,serif);font-size:25px;line-height:1.15;color:#F4F0E6}' +
    '.tpe-pick-when{display:block;margin-top:7px;font-family:var(--caps,inherit);font-size:11.5px;letter-spacing:.24em;text-transform:uppercase;color:#E3C77E;font-weight:600}' +
    '.tpe-pick-venue{display:block;margin-top:5px;font-family:var(--serif,Georgia,serif);font-style:italic;font-size:15.5px;color:rgba(244,240,230,.72)}' +
    '.tpe-pick-go{display:block;margin-top:11px;font-family:var(--caps,inherit);font-size:10.5px;letter-spacing:.26em;text-transform:uppercase;color:#D8C28A}' +
    '.tpe-pick-card:hover .tpe-pick-go,.tpe-pick-card:focus-visible .tpe-pick-go{color:#FFF1BE}' +
    '.tpe-pick-booth{position:relative;min-width:104px;text-align:center;padding:11px 14px 13px;border:1px solid #D8C28A}' +
    '.tpe-pick-booth::before{content:"";position:absolute;inset:4px;border:1px dashed rgba(216,194,138,.4)}' +
    '.tpe-pick-booth span{display:block;font-family:var(--caps,inherit);font-size:10px;letter-spacing:.32em;text-transform:uppercase;color:#D8C28A}' +
    '.tpe-pick-booth b{display:block;margin-top:3px;font-family:var(--display,Georgia,serif);font-weight:400;font-size:27px;line-height:1;color:#F4F0E6}' +
    '.tpe-pick-foot{text-align:center;margin:30px auto 0;font-family:var(--serif,Georgia,serif);font-style:italic;font-size:15.5px;color:rgba(244,240,230,.7)}' +
    '.tpe-map{max-width:min(1060px,calc((100vh - 340px)*1.6));margin:0 auto}.tpe-map svg{display:block;width:100%;height:auto;overflow:visible}' +
    '.tpe-map .land{fill:rgba(216,194,138,.085);stroke:#D8C28A;stroke-width:1.2;stroke-linejoin:round}.tpe-map .bord{fill:none;stroke:rgba(216,194,138,.26);stroke-width:.7}' +
    '.tpe-pin{cursor:pointer;outline:none}.tpe-pin .hit{fill:transparent}.tpe-pin .halo{fill:rgba(227,185,76,.2);transition:r .25s,fill .25s}.tpe-pin .dot{fill:#E3B94C;stroke:#FFF1BE;stroke-width:1.2}' +
    '.tpe-pin .lab{font-family:var(--display,Georgia,serif);font-size:19px;fill:#F4F0E6;paint-order:stroke;stroke:#14213D;stroke-width:5px;stroke-linejoin:round;transition:fill .25s}' +
    '.tpe-map{position:relative}.tpe-tip{display:none;position:absolute;z-index:3;width:max-content;max-width:min(400px,100%);padding:18px 22px 20px;background:linear-gradient(160deg,#FBF8F0,#F1EADB);color:#14213D;border:1px solid #B8924A;border-radius:4px;box-shadow:0 26px 60px -18px rgba(0,0,0,.75),inset 0 0 0 4px #FBF8F0,inset 0 0 0 5px rgba(184,146,74,.45);text-align:left}' +
    '.tpe-tip.on{display:block}.tpe-tip-c{font-family:var(--display,Georgia,serif);font-size:24px;line-height:1.15}.tpe-tip-w{margin-top:6px;font-family:var(--caps,sans-serif);font-size:11px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#8A6A2A}' +
    '.tpe-tip-row{display:flex;align-items:center;gap:20px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(184,146,74,.5)}.tpe-tip-t{min-width:0}' +
    '.tpe-tip-v{font-family:var(--serif,Georgia,serif);font-style:italic;font-size:17.5px;line-height:1.4}.tpe-tip-h{margin-top:7px;font-family:var(--caps,sans-serif);font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#4A5674}' +
    '.tpe-tip-b{flex:none;text-align:center;padding:9px 16px 11px;border:1px solid #B8924A;outline:1px dashed rgba(184,146,74,.6);outline-offset:-5px}.tpe-tip-b span{display:block;font-family:var(--caps,sans-serif);font-size:10px;letter-spacing:.32em;text-transform:uppercase;color:#8A6A2A}' +
    '.tpe-tip-b b{display:block;margin-top:2px;font-family:var(--display,Georgia,serif);font-weight:400;font-size:40px;line-height:1;color:#14213D}' +
    '.tpe-tip-go{display:block;width:100%;margin-top:16px;padding:13px 10px;border:0;border-radius:2px;background:linear-gradient(180deg,#E9CF8A,#B8924A);color:#14213D;font-family:var(--caps,sans-serif);font-size:11.5px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;cursor:pointer;text-align:center}' +
    '.tpe-tip-go:hover,.tpe-tip-go:focus-visible{background:linear-gradient(180deg,#F3DFA6,#C9A256);outline:none}' +
    '.tpe-pin .sub{font-family:var(--caps,sans-serif);font-weight:600;letter-spacing:.16em;text-transform:uppercase;fill:#E3C77E;paint-order:stroke;stroke:#14213D;stroke-width:4px;stroke-linejoin:round}.tpe-pin:hover .lab,.tpe-pin:focus-visible .lab{fill:#F1D37A;text-decoration:underline}.tpe-pin.is-on .lab{fill:#F1D37A}.tpe-pin:hover .halo,.tpe-pin:focus-visible .halo,.tpe-pin.is-on .halo{r:17px;fill:rgba(227,185,76,.38)}' +
    '.tpe-pick.is-map{padding-top:36px;padding-bottom:26px}.tpe-pick.is-map .tpe-pick-head{margin-bottom:10px}.tpe-pick.is-map .tpe-pick-head h2{margin-top:10px}.tpe-pick.is-map .tpe-pick-rule{margin:14px auto 12px}.tpe-pick.is-map .tpe-pick-foot{display:none}' +
    '@media (max-width:760px){.tpe-map{max-width:none}.tpe-pin .lab{stroke-width:9px}.tpe-pin .sub{letter-spacing:.02em;text-transform:none;font-weight:500;stroke-width:7px}.tpe-pin .dot{r:11px;stroke-width:2.5px}.tpe-pin .halo{r:19px}.tpe-pin:hover .halo{r:24px}.tpe-pick.is-map{padding:70px 10px 36px}.tpe-pick.is-map .tpe-pick-head{padding:0 10px;margin-bottom:26px}}' +
    '.tpe-cal-back{display:none;position:absolute;top:-17px;left:22px;z-index:2;height:36px;padding:0 18px;border-radius:18px;border:1px solid #B8924A;background:#14213D;color:#F4F0E6;font-family:var(--caps,inherit);font-size:10.5px;letter-spacing:.24em;text-transform:uppercase;cursor:pointer;box-shadow:0 8px 22px -6px rgba(0,0,0,.6)}' +
    '.tpe-cal-back:hover,.tpe-cal-back:focus-visible{background:#B8924A;color:#14213D;outline:none}' +
    '.tpe-cal.has-back .tpe-cal-back{display:block}' +
    '@media (max-width:900px){.tpe-pick-grid{grid-template-columns:1fr}.tpe-pick{padding:46px 26px 44px}}' +
    '@media (max-width:760px){.tpe-pick{border-radius:0;padding:64px 16px 36px}.tpe-cal-back{top:12px;left:12px}.tpe-pick-card{gap:14px;padding:18px 16px}.tpe-pick-city{font-size:21px}.tpe-pick-booth{min-width:82px;padding:9px 8px 11px}.tpe-pick-booth b{font-size:22px}.tpe-pick-no{display:none}.tpe-pick-card{grid-template-columns:minmax(0,1fr) auto}}' +
    '@media (max-width:760px){.tpe-cal{padding:0}.tpe-cal-box{width:100%;height:100%;border:0;border-radius:0}.tpe-cal-box iframe{border-radius:0}.tpe-cal-x{top:10px;right:10px}}' +
    '.tpe-ask.tpe-in{grid-column:1/-1;margin:34px 0;padding:20px 22px;background:rgba(184,146,74,.09)}.tpe-ask.tpe-in.tpe-dark{background:rgba(203,176,121,.1)}' +
    '@media (max-width:760px){.tpe-ask{padding:22px 20px}.tpe-ask p{font-size:17px}}';

  /* For a page that does not load styles.css (its own design), the form brings its field and button styling with it. */
  var FALLBACK =
    '.tpe-drawer,.tpe-drawer *{box-sizing:border-box}' +
    '.tpe-drawer{font-family:"Source Sans 3","Segoe UI",Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5}' +
    '.tpe-drawer h2{font-family:"Libre Baskerville",Baskerville,Georgia,serif;font-weight:400;letter-spacing:0;text-transform:none}' +
    '.tpe-drawer p{max-width:none}' +
    '.tpe-drawer .field label{display:block;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:#7E3F1F;margin-bottom:8px;font-weight:500}' +
    '.tpe-drawer .field input,.tpe-drawer .field select,.tpe-drawer .field textarea{width:100%;padding:11px 14px;font:inherit;font-size:16px;color:#14213D;' +
    'border:1px solid rgba(20,33,61,.2);background:#FFFDF8;border-radius:3px}' +
    '.tpe-drawer .field input:focus,.tpe-drawer .field select:focus,.tpe-drawer .field textarea:focus{outline:none;border-color:#9E532B}' +
    '.tpe-drawer button.btn{display:block;padding:16px 24px;background:#14213D;color:#FBF8F0;border:1px solid #14213D;border-radius:999px;' +
    'font:600 15px/1.35 "Source Sans 3","Segoe UI",Helvetica,Arial,sans-serif;letter-spacing:.02em;text-transform:none}' +
    '.tpe-drawer button.btn:hover{background:#9E532B;border-color:#9E532B}';

  /* Every request is filed in the Travel Pals app (Lead Pipeline, stage New, source Website), which also emails the sales desk
     and sends the traveller an acknowledgement. If the app cannot be reached the form is sent by FormSubmit email instead. */
  var INTAKE = 'https://app.travelpals.us/api/leads/intake';
  function fileLead(lead) {
    return fetch(INTAKE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.lead) throw new Error(j.error || 'not saved'); return j; }); });
  }
  /* The app keeps one card for a traveller who writes twice within a month and does not store the second message,
     so in that case the details are also emailed. */
  function emailCopy(form) {
    var o = {}; [].forEach.call(form.elements, function (el) { if (el.name && el.name !== '_honey' && el.name !== '_next' && (el.type !== 'checkbox' || el.checked)) o[el.name] = el.value; });
    try { fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(o) }).catch(function () {}); } catch (e) {}
  }

  var drawer, back, tab, form, shownAt = Date.now(), human = 0, lastFocus = null, lastAsk = '', meet = '', lockY = 0;
  function lockPage() {
    lockY = window.scrollY || window.pageYOffset || 0;
    document.documentElement.classList.add('tpe-open');
    document.body.style.position = 'fixed';
    document.body.style.top = '-' + lockY + 'px';
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
  }
  function unlockPage() {
    document.documentElement.classList.remove('tpe-open');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    window.scrollTo(0, lockY);
  }
  var TITLE = IS_RETREAT ? 'Enquire about the retreat' : IS_GROUP ? 'Ask about this tour' : 'Request your itinerary and price';
  var WHEN = IS_RETREAT ? ['Room preference', ''] : IS_GROUP ? ['Departure you prefer', 'Date, or flexible'] : ['When would you travel?', 'e.g. October 2027'];
  var SEND = IS_RETREAT ? 'Send my enquiry →' : IS_GROUP ? 'Send my question →' : 'Request a detailed itinerary with price →';
  var JLABEL = IS_RETREAT ? 'Retreat' : IS_GROUP ? 'Tour' : 'Journey';

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function build() {
    if (drawer) return;
    var st = el('style'); st.textContent = CSS + (document.querySelector('link[href*="styles.css"]') ? '' : FALLBACK); document.head.appendChild(st);

    tab = el('button', 'tpe-tab'); tab.type = 'button'; tab.textContent = IS_RETREAT ? 'Enquire about the retreat' : IS_GROUP ? 'Ask about this tour' : 'Request itinerary & price';
    tab.addEventListener('click', function () { open({ source: 'sticky_bar' }); });

    back = el('div', 'tpe-back'); back.addEventListener('click', close);

    var opts = JOURNEYS.map(function (j) { return '<option>' + j.replace(/&/g, '&amp;') + '</option>'; }).join('');
    drawer = el('aside', 'tpe-drawer');
    drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'true'); drawer.setAttribute('aria-label', TITLE);
    drawer.innerHTML =
      '<button type="button" class="tpe-x" aria-label="Close">×</button>' +
      '<div class="tpe-drawer-scroll">' +
      '<h2>' + TITLE + '</h2>' +
      '<p class="tpe-sub">Tell us a little. We reply personally within one business day.</p>' +
      '<p class="tpe-for"></p>' +
      '<form id="tpe-form" action="https://formsubmit.co/' + TO + '" method="POST">' +
        '<input type="hidden" name="_subject" value="' + (IS_RETREAT ? 'Renewal Retreat enquiry from travelpals.us' : IS_GROUP ? 'Group tour question from travelpals.us' : 'Private India enquiry from travelpals.us') + '" />' +
        '<input type="hidden" name="_cc" value="' + CC + '" />' +
        '<input type="hidden" name="_template" value="table" />' +
        '<input type="hidden" name="_captcha" value="false" />' +
        '<input type="hidden" name="_next" value="https://travelpals.us/thank-you.html" />' +
        '<input type="hidden" name="Source page" value="' + PAGE + '" />' +
        '<input type="hidden" name="Planner answers" value="" />' +
        /* Spam trap: hidden from people and from browser autofill; filled in by bots. */
        '<div style="display:none;" aria-hidden="true"><input type="text" name="_honey" tabindex="-1" autocomplete="new-password" /></div>' +
        '<div class="field"><label for="tpe-name">Your Name</label><input id="tpe-name" type="text" name="Name" placeholder="Full name" autocomplete="name" required /></div>' +
        '<div class="field"><label for="tpe-email">Email Address</label><input id="tpe-email" type="email" name="Email" placeholder="you@example.com" autocomplete="email" inputmode="email" required /></div>' +
        (IS_RETREAT
          ? '<div class="field"><label for="tpe-when">Room preference</label><select id="tpe-when" name="Room preference"><option>Twin sharing</option><option>Single occupancy</option><option>Not sure yet</option></select><input type="hidden" name="Travel dates" value="16–25 July 2027" /></div>'
          : '<div class="field"><label for="tpe-when">' + WHEN[0] + '</label><input id="tpe-when" type="text" name="Travel dates" placeholder="' + WHEN[1] + '"' + (IS_GROUP ? '' : ' required') + ' /></div>') +
        '<button type="button" class="tpe-more" aria-expanded="false" aria-controls="tpe-optional">Add optional details</button>' +
        '<div class="tpe-optional" id="tpe-optional" hidden>' +
          '<div class="field"><label for="tpe-phone">Phone (optional)</label><input id="tpe-phone" type="tel" name="Phone" placeholder="+1 555 555 5555" autocomplete="tel" /></div>' +
          '<div class="field"><label for="tpe-pax">Travellers</label><select id="tpe-pax" name="Travellers"><option>2</option><option>1</option><option>3–4</option><option>5–8</option><option>9 or more</option></select></div>' +
          (IS_GROUP ? '' : '<div class="field"><label for="tpe-budget">Budget per person (excluding flights)</label><select id="tpe-budget" name="Budget per person">' +
            '<option value="">Please choose</option>' + (PAGE_BUDGETS[PAGE] || BUDGETS).map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div>') +
          '<div class="field"><label for="tpe-journey">' + JLABEL + '</label><select id="tpe-journey" name="Journey of interest">' + opts + '</select></div>' +
          '<div class="field"><label for="tpe-msg">' + (IS_GROUP ? 'Your question' : 'Anything you would love to see or do?') + '</label><textarea id="tpe-msg" name="Message" rows="3" placeholder="' +
            (IS_RETREAT ? 'Availability, rooms, flights to Liberia, dietary needs…' : IS_GROUP ? 'Availability, single rooms, flights, extending your stay…' : 'Palaces, tigers, textiles, food, a special occasion…') + '"></textarea></div>' +
        '</div>' +
        '<p class="tpe-msg" role="status" style="display:none;margin:12px 0 0;padding:10px 14px;background:#EFE9DB;border-left:2px solid #B8924A;font-size:15px;color:#14213D;"></p>' +
      '</form>' +
      '</div>' +
      '<div class="tpe-drawer-foot">' +
        '<button type="submit" class="btn" form="tpe-form">' + SEND + '</button>' +
        '<p class="tpe-fine">No obligation. We never share your details.</p>' +
      '</div>';
    form = drawer.querySelector('form');
    drawer.querySelector('.tpe-x').addEventListener('click', close);
    drawer.querySelector('.tpe-more').addEventListener('click', function () {
      var box = document.getElementById('tpe-optional'), openMore = box.hasAttribute('hidden');
      if (openMore) box.removeAttribute('hidden'); else box.setAttribute('hidden', '');
      this.setAttribute('aria-expanded', openMore ? 'true' : 'false');
      this.textContent = openMore ? 'Hide optional details' : 'Add optional details';
    });

    /* Real typing, clicking or tapping in the form marks the visitor as a person. Scripts that fill fields directly do not fire these. */
    ['keydown', 'pointerdown', 'touchstart'].forEach(function (ev) {
      drawer.addEventListener(ev, function (e) { if (e.isTrusted) human++; }, true);
    });
    /* A blocked send is never silent: the visitor is told, and a second press always goes through. */
    var tries = 0;
    function hold(e) {
      e.preventDefault(); tries++;
      var m = drawer.querySelector('.tpe-msg');
      m.textContent = 'One moment. Please press the button once more to send your request.'; m.style.display = 'block';
    }
    form.addEventListener('submit', function (e) {
      var hp = form.elements._honey;
      if (tries === 0 && Date.now() - shownAt < 3000) { hold(e); return; }
      /* Browser autofill sometimes fills the hidden trap for a real visitor. If a person has been using the form, empty it and send. */
      if (hp.value) { if (human < 2 && tries === 0) { hold(e); return; } if (human < 2) { e.preventDefault(); return; } hp.value = ''; }
      var btn = drawer.querySelector('.tpe-drawer-foot button.btn');
      if (!window.fetch) { btn.textContent = 'Sending your request…'; return; }
      e.preventDefault(); btn.disabled = true; btn.textContent = 'Sending your request…';
      var v = function (n) { var el = form.elements[n]; return el ? String(el.value || '').replace(/\s+/g, ' ').trim() : ''; };
      var money = (v('Budget per person').match(/[\d,]+/g) || []).map(function (x) { return Number(x.replace(/,/g, '')); });
      var notes = [['Meeting requested at', meet], ['Preferred day and time', meet ? v('Travel dates') : ''], ['Message', v('Message')], ['Budget per person', v('Budget per person')], ['Room preference', v('Room preference')], ['Travellers', v('Travellers')], ['Planner answers', v('Planner answers')]]
        .filter(function (l) { return l[1]; }).map(function (l) { return l[0] + ': ' + l[1]; }).join('\n');
      fileLead({
        name: v('Name'), email: v('Email'), phone: v('Phone'), source: 'Website', source_detail: meet ? ('Show meeting · ' + meet).slice(0, 118) : (IS_RETREAT ? 'Retreat enquiry · ' : IS_GROUP ? 'Tour question · ' : 'Itinerary request · ') + PAGE,
        destinations: v('Journey of interest'), approx_dates: meet ? '' : v('Travel dates'), party_size: parseInt(v('Travellers'), 10) || '',
        budget_min: money[0] || '', budget_max: money[1] || '', trip_type: meet ? 'Show meeting' : IS_GROUP ? 'Group tour' : 'Private journey', notes: notes
      }).then(function (j) {
        if (j.repeat) emailCopy(form);
        form.style.display = 'none'; drawer.querySelector('.tpe-for').style.display = 'none';
        drawer.querySelector('.tpe-drawer-foot').style.display = 'none';
        drawer.querySelector('h2').textContent = 'Thank you';
        drawer.querySelector('.tpe-sub').textContent = 'Your request has reached us. We will reply personally within one business day, and a confirmation is on its way to your inbox.';
      }).catch(function () { form.submit(); });
    });

    document.body.appendChild(back); document.body.appendChild(drawer); document.body.appendChild(tab);
    document.body.classList.add('tpe-has-tab');
  }

  function setJourney(name) {
    var sel = form.elements['Journey of interest'], want = ALIAS[name] || name, i;
    if (!want) return;
    for (i = 0; i < sel.options.length; i++) if (sel.options[i].text === want) { sel.selectedIndex = i; return; }
    var o = document.createElement('option'); o.text = want; sel.add(o); sel.selectedIndex = sel.options.length - 1;
  }

  function open(o) {
    build(); o = o || {};
    var journey = o.journey || PAGE_JOURNEY[PAGE] || '';
    if (journey) setJourney(journey);
    form.elements['Planner answers'].value = o.brief || '';
    /* A link written for one part of the page starts the message for the visitor, unless they have already typed their own. */
    var box = form.elements.Message;
    if (o.ask !== undefined && (!box.value || box.value === lastAsk)) { box.value = o.ask; lastAsk = o.ask; }
    if (o.ask || o.brief) {
      var extra = document.getElementById('tpe-optional'), more = drawer.querySelector('.tpe-more');
      if (extra) extra.removeAttribute('hidden');
      if (more) { more.setAttribute('aria-expanded', 'true'); more.textContent = 'Hide optional details'; }
    }
    /* A meeting at a travel show: the same form, asking for a day and time instead of a budget. */
    meet = o.meet || '';
    drawer.querySelector('h2').textContent = meet ? 'Book fifteen minutes at the show' : TITLE;
    drawer.querySelector('.tpe-sub').textContent = meet ? 'Tell us the day and time that suit you. We confirm your slot by email.' : 'Tell us a little. We reply personally within one business day.';
    drawer.querySelector('label[for="tpe-when"]').textContent = meet ? 'Day and time you prefer' : WHEN[0];
    form.elements['Travel dates'].placeholder = meet ? 'e.g. Saturday, 2pm' : WHEN[1];
    var bf = document.getElementById('tpe-budget'); if (bf) bf.closest('.field').style.display = meet ? 'none' : '';
    drawer.querySelector('label[for="tpe-journey"]').textContent = meet ? 'Journey you are curious about' : JLABEL;
    drawer.querySelector('.tpe-drawer-foot button.btn').textContent = meet ? 'Request my fifteen minutes →' : SEND;
    drawer.querySelector('.tpe-drawer-foot').style.display = '';
    form.style.display = '';
    var note = drawer.querySelector('.tpe-for');
    if (meet) { note.innerHTML = 'Meeting at: <b></b>'; note.querySelector('b').textContent = meet; note.style.display = 'block'; journey = ''; }
    if (journey && journey !== 'Help me decide') { note.innerHTML = IS_GROUP ? 'You are asking about: <b></b>.' : 'Your starting point: <b></b>. We will tailor it to you.'; note.querySelector('b').textContent = ALIAS[journey] || journey; note.style.display = 'block'; }
    else note.style.display = 'none';
    lastFocus = document.activeElement;
    lockPage();
    try {
      if (typeof window.gtag === 'function' && !window['ga-disable-G-3V0J6M56XW']) {
        window.gtag('event', 'enquiry_open', { from_page: PAGE, source: o.source || (o.meet ? 'show_meeting' : 'page') });
      }
    } catch (err) {}
    setTimeout(function () { try { document.getElementById('tpe-name').focus({ preventScroll: true }); } catch (e) {} }, 360);
  }
  function close() {
    if (!document.documentElement.classList.contains('tpe-open')) return;
    unlockPage();
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  window.tpEnquire = { open: open, close: close };

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-enquire]');
    if (!t) return;
    e.preventDefault();
    var ask = t.getAttribute('data-ask');
    open({ journey: t.getAttribute('data-enquire') || '', ask: ask === null ? undefined : ask });
  });
  /* Calendly's booking calendar in a large window of our own, with a close button at the top right. */
  var cal = null;
  function calendar(url, title) {
    build();
    if (!cal) {
      cal = el('div', 'tpe-cal', '<div class="tpe-cal-box" role="dialog" aria-modal="true"><button type="button" class="tpe-cal-x" aria-label="Close">×</button><button type="button" class="tpe-cal-back">← All shows</button><iframe title="Book a meeting" allow="payment"></iframe><div class="tpe-pick"></div></div>');
      cal.addEventListener('click', function (e) {
        if (e.target === cal || e.target.closest('.tpe-cal-x')) return closeCalendar();
        if (e.target.closest('.tpe-cal-back')) return picker();
        var c = e.target.closest('.tpe-pick-card'), pk = cal.querySelector('.tpe-pick');
        if (c && c.matches('g.tpe-pin') && touch() && pk._tipFor && !c.classList.contains('is-on')) return pk._tipFor(c);
        if (c) { calendar(c.getAttribute('data-url'), c.getAttribute('data-title')); cal.classList.add('has-back'); }
      });
      document.body.appendChild(cal);
    }
    cal.classList.remove('is-pick', 'has-back');
    var f = cal.querySelector('iframe');
    f.title = 'Book a meeting' + (title ? ': ' + title : '');
    f.src = url + (url.indexOf('?') < 0 ? '?' : '&') + 'embed_domain=' + encodeURIComponent(location.hostname || 'travelpals.us') + '&embed_type=Inline';
    lastFocus = document.activeElement;
    document.documentElement.classList.add('tpe-cal-open');
    setTimeout(function () { try { cal.querySelector('.tpe-cal-x').focus({ preventScroll: true }); } catch (e) {} }, 50);
  }
  /* "Fix a time": our own list of the shows on this page, read from the calendar rows, so a show added there appears here.
     Choosing one opens that show's Calendly in the same window, with a way back to the list. */
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function touch() { return !!(window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches); }
  function picker() {
    var rows = [].slice.call(document.querySelectorAll('.shows .show')).map(function (li) {
      var a = li.querySelector('[data-calendly]'), q = function (s) { var n = li.querySelector(s); return n ? n.textContent.replace(/\s+/g, ' ').trim() : ''; };
      return a && { url: a.getAttribute('data-calendly'), title: a.getAttribute('data-meet') || '', no: q('.show-no'), city: q('.show-where h3'), when: q('.show-when .d'), year: (q('.show-when .y').match(/\d{4}/) || [''])[0], venue: q('.show-where p'), booth: q('.show-booth .n'), hrs: q('.show-where .hrs'), xy: /^\d+,\d+$/.test(li.getAttribute('data-xy') || '') ? li.getAttribute('data-xy').split(',').map(Number) : null, lab: li.getAttribute('data-lab') || '', labSmall: li.getAttribute('data-lab-small') || '' };
    }).filter(Boolean);
    if (!rows.length) return false;
    calendar('about:blank', '');
    cal.querySelector('iframe').src = 'about:blank';
    var head = '<div class="tpe-pick-head"><div class="tpe-pick-k">Fix a Time · Fifteen Minutes, One to One</div><h2>Choose your show, <em>then your time.</em></h2><div class="tpe-pick-rule"></div>' +
      '<p>Choose the city nearest you and reserve fifteen minutes with Mohit at the Travel Pals booth. No charge, and no obligation.</p></div>';
    var foot = '<p class="tpe-pick-foot">Atithi Devo Bhava: the guest is God.</p>';
    var M = window.tpUSMap, box = cal.querySelector('.tpe-pick');
    var mapped = M && rows.every(function (r) { return r.xy; });
    box.classList.toggle('is-map', !!mapped);
    if (mapped) {
      /* the shows on a map of the United States: a gold pin and the city's name, and a click on either opens that show's calendar.
         A row may say where its name sits (data-lab="left" or "below") when the default would run into a neighbour. */
      var small = window.matchMedia && window.matchMedia('(max-width:760px)').matches, F = small ? 29 : 19, S = small ? 20 : 10.5;
      box.innerHTML = head + '<div class="tpe-map"><svg viewBox="0 0 ' + M.w + ' ' + M.h + '" role="group" aria-label="Map of the United States with the shows marked">' +
        '<path class="land" d="' + M.land + '"/><path class="bord" d="' + M.borders + '"/>' + rows.map(function (r, n) {
          var x = r.xy[0], y = r.xy[1], pos = (small && r.labSmall) || r.lab || (x > M.w * 0.7 ? 'left' : 'right');
          var words = r.city.split(' '), lines = [r.city];
          if (r.city.length > 14 && words.length > 2) { var h = Math.ceil(words.length / 2); lines = [words.slice(0, h).join(' '), words.slice(h).join(' ')]; }
          var day = r.when.replace(/^(\w{3})\w*/, '$1'), subs = [day];
          /* the block of lines (city, then dates and booth) sits right or left of the pin, centred on it, or above or below it */
          var lh = F * 1.08, gap = S * 1.45, tall = lines.length * lh + gap * subs.length, side = pos === 'left' || pos === 'right';
          var edge = !side && x < 130, lx = edge ? 2 : side ? x + (pos === 'left' ? -20 : 20) : x, an = edge ? 'start' : side ? (pos === 'left' ? 'end' : 'start') : 'middle';
          var top = side ? y - tall / 2 : pos === 'above' ? y - 18 - tall : y + 17;
          var t = lines.map(function (s, k) { return '<text class="lab" style="font-size:' + F + 'px" x="' + lx + '" y="' + (top + lh * (k + 0.78)).toFixed(1) + '" text-anchor="' + an + '">' + esc(s) + '</text>'; }).join('') +
            subs.map(function (s, k) { return '<text class="sub" style="font-size:' + S + 'px" x="' + lx + '" y="' + (top + lines.length * lh + gap * (k + 0.72)).toFixed(1) + '" text-anchor="' + an + '">' + esc(s) + '</text>'; }).join('');
          return '<g class="tpe-pin tpe-pick-card" data-n="' + n + '" data-url="' + esc(r.url) + '" data-title="' + esc(r.title) + '" tabindex="0" role="button" aria-label="' + esc(r.city + ', ' + r.when + (r.booth ? ', booth ' + r.booth : '') + ': choose a time') + '">' +
            '<circle class="hit" cx="' + x + '" cy="' + y + '" r="26"/><circle class="halo" cx="' + x + '" cy="' + y + '" r="12"/><circle class="dot" cx="' + x + '" cy="' + y + '" r="6"/>' + t + '</g>';
        }).join('') + '</svg><div class="tpe-tip" aria-hidden="true"></div></div>' + foot;
      box._rows = rows;
      if (!box.getAttribute('data-keys')) { box.setAttribute('data-keys', '1');
        /* a tile beside the pin with the venue, the show hours and the booth number: on hover or keyboard focus,
           and on a touch screen at the first tap (the tile then carries the button that opens the calendar) */
        var tipFor = function (g) {
          var tip = box.querySelector('.tpe-tip'), map = box.querySelector('.tpe-map');
          if (!g) { tip.classList.remove('on'); box.querySelectorAll('g.tpe-pin.is-on').forEach(function (p) { p.classList.remove('is-on'); }); return; }
          var r = box._rows[+g.getAttribute('data-n')]; if (!r) return;
          box.querySelectorAll('g.tpe-pin.is-on').forEach(function (p) { p.classList.remove('is-on'); }); g.classList.add('is-on');
          tip.innerHTML = '<div class="tpe-tip-c">' + esc(r.city) + '</div><div class="tpe-tip-w">' + esc(r.when) + (r.year ? ' · ' + esc(r.year) : '') + '</div>' +
            '<div class="tpe-tip-row"><div class="tpe-tip-t"><div class="tpe-tip-v">' + esc(r.venue) + '</div>' + (r.hrs ? '<div class="tpe-tip-h">' + esc(r.hrs) + '</div>' : '') + '</div>' +
            (r.booth ? '<div class="tpe-tip-b"><span>Booth</span><b>' + esc(r.booth) + '</b></div>' : '') + '</div>' +
            '<button type="button" class="tpe-tip-go tpe-pick-card" data-url="' + esc(r.url) + '" data-title="' + esc(r.title) + '">Choose a time →</button>';
          tip.classList.add('on');
          /* above the city and its lines when there is room in the window, otherwise below them: never over the city itself */
          var m = map.getBoundingClientRect(), d = g.querySelector('.dot').getBoundingClientRect(), gr = g.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
          var cx = d.left + d.width / 2 - m.left, left = Math.max(0, Math.min(m.width - w, cx - w / 2));
          var above = gr.top - h - 4 >= box.getBoundingClientRect().top + 8;
          tip.style.left = left + 'px'; tip.style.top = (above ? gr.top - h - 4 : gr.bottom + 4) - m.top + 'px';
        };
        box._tipFor = tipFor;
        /* with a mouse the tile stays a moment after the pointer leaves the city, long enough to reach its button */
        var away = 0, stay = function () { clearTimeout(away); }, leave = function () { clearTimeout(away); away = setTimeout(function () { tipFor(null); }, 320); };
        box.addEventListener('mouseover', function (e) { if (touch() || !e.target.closest) return; var g = e.target.closest('g.tpe-pin'); if (g) { stay(); tipFor(g); } else if (e.target.closest('.tpe-tip')) stay(); });
        box.addEventListener('mouseout', function (e) { if (touch() || !e.target.closest) return; var g = e.target.closest('g.tpe-pin, .tpe-tip'); if (g && !(e.relatedTarget && g.contains(e.relatedTarget))) leave(); });
        box.addEventListener('focusin', function (e) { if (touch()) return; var g = e.target.closest && e.target.closest('g.tpe-pin'); if (g) tipFor(g); });
        box.addEventListener('focusout', function (e) { if (!touch() && e.target.closest && e.target.closest('g.tpe-pin, .tpe-tip') && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.tpe-tip'))) leave(); });
        box.addEventListener('click', function (e) { if (touch() && !(e.target.closest && e.target.closest('g.tpe-pin, .tpe-tip'))) tipFor(null); });
        box.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('g.tpe-pin'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); } }); }
    } else box.innerHTML = head +
      '<div class="tpe-pick-grid">' + rows.map(function (r) {
        return '<button type="button" class="tpe-pick-card" data-url="' + esc(r.url) + '" data-title="' + esc(r.title) + '"><span class="tpe-pick-no">' + esc(r.no) + '</span>' +
          '<span><span class="tpe-pick-city">' + esc(r.city) + '</span><span class="tpe-pick-when">' + esc(r.when) + (r.year ? ' · ' + esc(r.year) : '') + '</span><span class="tpe-pick-venue">' + esc(r.venue) + '</span><span class="tpe-pick-go">Choose a time →</span></span>' +
          (r.booth ? '<span class="tpe-pick-booth"><span>Booth</span><b>' + esc(r.booth) + '</b></span>' : '') + '</button>';
      }).join('') + '</div>' + foot;
    cal.classList.add('is-pick'); cal.querySelector('.tpe-pick').scrollTop = 0;
    return true;
  }
  function closeCalendar() {
    if (!cal) return;
    document.documentElement.classList.remove('tpe-cal-open'); cal.querySelector('iframe').src = 'about:blank';
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* "Book fifteen minutes" beside a travel show. With a Calendly link on the button (data-calendly) the visitor picks a slot in
     Calendly's own calendar; until a link is added, the button opens the form and the slot is confirmed by email. */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-meet]');
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-meet-list') && picker()) return;
    var url = t.getAttribute('data-calendly');
    if (!url) { open({ meet: t.getAttribute('data-meet'), ask: 'I would like fifteen minutes with you at this show.' }); return; }
    calendar(url, t.getAttribute('data-meet'));
  });
  /* Any "request a quote", "talk to us" or "start planning" button on the page opens the form here, with the note its link carried.
     The Contact links in the menu and the footer still go to the contact page. */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('a[href^="contact.html"]');
    if (!t || e.defaultPrevented || t.closest('nav, header, footer, .site-nav, .site-footer, [data-enquire]')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    var brief = ''; try { brief = new URL(t.href).searchParams.get('brief') || ''; } catch (err) {}
    open({ brief: brief });
  });

  /* A question and a button between the sections of the page, roughly one for every screen and a half of reading,
     so a visitor who wants to ask something never has to hunt for the way to do it. */
  var ASKS = [
    ['Wondering what this would cost for your dates?', 'Ask for the price'],
    ['Would you like this journey shaped around you?', 'Request your itinerary'],
    ['A question about the hotels, the pace or the season?', 'Ask us anything'],
    ['Travelling for an anniversary, a birthday, a honeymoon?', 'Tell us the occasion'],
    ['Like what you see so far?', 'Request itinerary & price'],
    ['Not quite right? We will redraw it around you.', 'Tell us what to change'],
    ['Ready to see it on paper, day by day, with a price?', 'Send me the itinerary']
  ];
  if (IS_GROUP) ASKS = [
    ['Is there still a place on the date you want?', 'Check availability'],
    ['Travelling on your own? Ask about single rooms and sharing.', 'Ask about rooms'],
    ['A question about the hotels, the pace or the weather?', 'Ask us anything'],
    ['Thinking of a few more days before or after the tour?', 'Ask about extensions'],
    ['Not sure about flights, visas or what to pack?', 'Ask the people who run it'],
    ['Would you prefer this route privately, on your own dates?', 'Ask for a private version'],
    ['Something we have not answered yet?', 'Send us your question']
  ];
  if (IS_RETREAT) ASKS = [
    ['Is there still a place in the circle?', 'Check availability'],
    ['Travelling on your own? Ask about single rooms and sharing.', 'Ask about rooms'],
    ['A question about the practices, the pace or the hotels?', 'Ask us anything'],
    ['Not sure about flights into Liberia or travel insurance?', 'Ask the people who run it'],
    ['Dietary needs, or anything we should know before you travel?', 'Tell us what you need'],
    ['Something we have not answered yet?', 'Send us your question']
  ];
  function isDark(node) {
    for (; node && node.nodeType === 1; node = node.parentNode) {
      var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(getComputedStyle(node).backgroundColor);
      if (m && (m[4] === undefined || Number(m[4]) > 0.5)) return (Number(m[1]) * 299 + Number(m[2]) * 587 + Number(m[3]) * 114) / 1000 < 110;
    }
    return false;
  }
  function prompts() {
    if (['private-india-tours.html', 'travel-shows.html', 'index.html', 'private.html'].indexOf(PAGE) >= 0 || document.querySelector('.tpe-ask')) return;
    var INVITE = 'a[href^="contact.html"], [data-enquire]';
    var secs = [].filter.call(document.querySelectorAll('section'), function (x) { return !x.parentNode.closest('section') && x.offsetHeight > 0; });
    var gap = Math.max(1100, Math.min(1700, window.innerHeight * 1.5)), since = 0, n = 0;
    secs.forEach(function (sec, i) {
      since += sec.offsetHeight;
      /* A section that already invites an enquiry counts as a prompt. */
      if (sec.querySelector(INVITE)) { since = 0; return; }
      var next = secs[i + 1];
      if (i === 0 || !next || since < gap || next.parentNode !== sec.parentNode || next.querySelector(INVITE)) return;
      /* Cream between two cream sections would vanish, so those alternate with navy; beside a dark section the cream band stands out. */
      var a = ASKS[n % ASKS.length], bar = el('div', 'tpe-ask' + (!isDark(sec) && !isDark(next) && n % 2 === 0 ? ' tpe-dark' : ''));
      bar.appendChild(el('p', '', a[0]));
      var b = el('button', '', a[1].replace(/&/g, '&amp;') + ' →'); b.type = 'button'; b.addEventListener('click', function () { open({ source: 'section_prompt' }); }); bar.appendChild(b);
      sec.parentNode.insertBefore(bar, next); since = 0; n++;
    });
    /* A long section, such as the day-by-day itinerary, gets its prompts between its own entries. */
    secs.forEach(function (sec) {
      if (sec.offsetHeight < gap * 1.7) return;
      var best = null, most = 0;
      [].forEach.call(sec.querySelectorAll('*'), function (c) {
        if (c.children.length < 4 || c.children.length <= most || c.offsetHeight < sec.offsetHeight * 0.5 || c.closest('.tpe-ask')) return;
        var d = getComputedStyle(c).display;
        if (d === 'block' || d === 'flow-root' || d === 'grid') { best = c; most = c.children.length; }   /* the list with the most entries */
      });
      if (!best) return;
      var kids = [].filter.call(best.children, function (k) { return k.offsetHeight > 0; });
      if (kids.length < 4) return;
      var tops = kids.map(function (k) { return k.offsetTop; }), end = tops[tops.length - 1] + kids[kids.length - 1].offsetHeight, mark = tops[0], dark = isDark(best);
      kids.forEach(function (k, i) {
        if (k.querySelector(INVITE) || k.matches(INVITE)) { mark = tops[i] + k.offsetHeight; return; }
        /* Only where one row ends and the next begins, so a grid of tiles is never split mid-row. */
        if (i + 1 >= kids.length || tops[i + 1] < tops[i] + k.offsetHeight - 2) return;
        if (tops[i + 1] - mark < gap || end - tops[i + 1] < gap * 0.5) return;
        var a = ASKS[n % ASKS.length], bar = el('div', 'tpe-ask tpe-in' + (dark ? ' tpe-dark' : ''));
        bar.appendChild(el('p', '', a[0]));
        var b = el('button', '', a[1].replace(/&/g, '&amp;') + ' →'); b.type = 'button'; b.addEventListener('click', function () { open({ source: 'section_prompt' }); }); bar.appendChild(b);
        best.insertBefore(bar, kids[i + 1]); mark = tops[i + 1]; n++;
      });
    });
  }
  if (document.readyState === 'complete') setTimeout(prompts, 0); else window.addEventListener('load', function () { setTimeout(prompts, 0); });

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); closeCalendar(); } });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
