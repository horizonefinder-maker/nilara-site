// A-frame stays in Wayanad, and the A-Frame cottages at Nilara Hills. Sources and notes: research-notes/a-frame-stay-wayanad.md
// Facts about Nilara Hills come from the Cottages page and site.config.json (first-party). No tariff here: link to /cottages/.

const DB = 'https://www.designingbuildings.co.uk/wiki/A-frame_house';
const DAHP = 'https://dahp.wa.gov/node/398';
const WM = 'https://www.windermere.com/real-estate/architectural-styles/a-frame?from=list';
const DTE_RAIN = 'https://www.downtoearth.org.in/climate-change/wayanad-received-6-of-its-annual-rainfall-in-just-a-few-hours-on-july-30-dte-analysis';
const DTE_WARM = 'https://www.downtoearth.org.in/climate-change/wayanad-is-losing-its-cool-indias-closely-watched-western-ghats-hill-district-is-getting-warmer';
const ANGI = 'https://angi.com/articles/what-frame-house.htm';
const GIRA = 'https://www.gira.com/en/en/g-pulse-magazine/architecture/a-frame-house';
const OM_WINTER = 'https://www.onmanorama.com/travel/kerala/2026/12/14/drop-in-mercury-wayanad-cooler-christmas-tourist-footfall-rise.html';

export default {
  slug: 'a-frame-stay-wayanad',
  publishDate: '2026-12-19',
  status: 'ready',
  hub: false,
  keyword: 'a frame stay wayanad',
  checked: '2026-12-19',
  ogImage: 'aframeRoom',
  cardLabel: 'Where to stay',
  title: 'A-Frame Stay in Wayanad: Cottages at Nilara Hills, Mananthavady',
  description: 'Thinking of an A-frame stay in Wayanad? What an A-frame cottage is, why the shape suits the hills, who it is best for, and the AC A-Frames at Nilara Hills.',
  h1: 'A-frame stay in Wayanad: what to expect at Nilara Hills',
  lead: 'A-frame cottages, with their steep triangle roofs, are a popular choice for a hill stay. Here is what an A-frame is, who it suits, and what you get in the two A-Frames at Nilara Hills, Mananthavady.',
  excerpt: 'What an A-frame cottage is, why the shape suits a rainy hill district, who it is best for, and the two AC A-Frames at Nilara Hills.',
  crumb: 'A-frame stay in Wayanad',
  body: (h) => `
<h2>What is an A-frame stay?</h2>
<p>It is a stay in a cottage shaped like the letter A. The roof slopes steeply down on both sides, almost to the ground, so the roof also does the work of the side walls. <a href="${DB}" rel="noopener">Designing Buildings</a> describes the roofline as usually starting at or near the foundation, with the two sides meeting at the top.</p>
<p>The idea is old. Washington State’s <a href="${DAHP}" rel="noopener">Department of Archaeology and Historic Preservation</a> traces A-frame designs to ancient Japan, Polynesia and Europe, where they were used as cottages, sheds and shelters. <a href="${WM}" rel="noopener">Windermere</a> notes that the style became popular from the 1950s to the 1970s, typically for holiday homes.</p>

<h2>Why does the A-frame shape suit Wayanad?</h2>
<p>Because the steep roof sheds water fast, and Wayanad gets a lot of rain. A-frames were first loved in snowy places, where the steep roof stops heavy loads building up. <a href="${ANGI}" rel="noopener">Angi</a> notes that the sharp pitch also lets rain drain off easily, which matters in a monsoon district.</p>
<p>According to India Meteorological Department figures quoted by <a href="${DTE_RAIN}" rel="noopener">Down To Earth</a>, about 80% of Wayanad’s yearly rain falls in the southwest monsoon, and the normal rainfall for June to September is 2,464.7 mm. That is a lot of water for any roof.</p>

<h2>What is it like inside an A-frame cottage?</h2>
<p>Cosy, with a high ceiling in the middle and sloping walls at the sides. Because the walls lean in, there is less upright wall space than in a box-shaped room, which Designing Buildings lists as the main design challenge of the style. Many A-frames use the space under the peak as a loft, often for sleeping.</p>
<p>The sloping walls make the room feel snug, which is a big part of the charm, especially on a cold, misty Wayanad night. Layouts differ from one A-frame to the next, so if the floor plan matters to you, ask the property for photos of the inside before you book.</p>

<h2>What are the A-Frame cottages at Nilara Hills like?</h2>
<p>Nilara Hills, a boutique resort 2.5 km from Mananthavady town, has two A-Frame cottages, alongside eight two-bedroom cottages. Both A-Frames are fully air-conditioned and have the cosy, sloping-roof design described above. Inside, the sloping wood-panelled roof frames a double bed, a sofa and a small table for two, on a wooden floor.</p>
<ul>
  <li><b>Who can stay:</b> 2 adults and 2 children below 6, up to 4 guests in all.</li>
  <li><b>Breakfast:</b> included. Lunch and dinner can be arranged on request.</li>
  <li><b>Around you:</b> the swimming pool, a kids’ play area and BBQ facility. A campfire can be arranged on request.</li>
  <li><b>Timings:</b> check-in from 2 PM, check-out by 11 AM.</li>
</ul>
<figure>${h.img('aframeRoom', { sizes: '(max-width:900px) 100vw, 760px' })}<figcaption>${h.caption('aframeRoom')}</figcaption></figure>
<figure>${h.img('aframeBed', { sizes: '(max-width:900px) 100vw, 760px' })}<figcaption>${h.caption('aframeBed')}</figcaption></figure>
<figure>${h.img('aframeSitout', { sizes: '(max-width:900px) 100vw, 760px' })}<figcaption>${h.caption('aframeSitout')}</figcaption></figure>
<p>See the ${h.link('/cottages/#a-frame', 'A-Frame cottages and tariff')} on our Cottages page.</p>
<p class="todo">[ASHWIN-LINE] Describe the inside of the Nilara A-Frames in your own words: the beds, the bathroom, any loft or sit-out, and what guests like most about them.</p>

<h2>Do you need AC in Wayanad?</h2>
<p>Not on a cold December night, but often in the daytime and in the warmer months. Winter nights are chilly: <a href="${OM_WINTER}" rel="noopener">Onmanorama</a> reports that Wayanad’s winter usually runs from December to the end of January, coldest between 15 December and 15 January, and that the minimum temperature had fallen to 12.4°C by mid-December 2026.</p>
<p>Days can be warm, though, and Wayanad is getting warmer. <a href="${DTE_WARM}" rel="noopener">Down To Earth</a> reports an average temperature of 29.2°C in the first half of September 2026, about two degrees above the same period in 2023 to 2025. <a href="${GIRA}" rel="noopener">Gira</a> points out that the two long roof surfaces of an A-frame take in a lot of sun. That is why both A-Frames at Nilara Hills are fully air-conditioned.</p>

<h2>Is an A-frame or a two-bedroom cottage better for you?</h2>
<p>It depends on who is coming. At Nilara Hills:</p>
<ul>
  <li><b>An A-Frame</b> suits couples and small families: up to 4 guests (2 adults and 2 children below 6), fully AC.</li>
  <li><b>A two-bedroom cottage</b> suits bigger families and friends: 4 adults and 2 children below 6, up to 7 guests, with one attached and one common bathroom. Five have one AC bedroom; three are non-AC.</li>
</ul>
<p>For a bigger group, mix the two, or book the whole resort. See ${h.link('/group-stays/', 'group stays at Nilara Hills')}.</p>
<p>There are only two A-Frames, so for long weekends and the Christmas season, send your dates early.</p>

<h2>What can you do from an A-frame stay near Mananthavady?</h2>
<p>A lot of north Wayanad is within an easy drive: ${h.post('kuruva-island-wayanad-guide', 'Kuruva Island')}, the ${h.post('tholpetty-wildlife-sanctuary-safari', 'Tholpetty wildlife safari')}, ${h.post('thirunelli-temple-guide', 'Thirunelli Temple')} and the Pazhassi Tomb in town. See all ${h.link('/places-near-mananthavady/', 'places to visit near Mananthavady')}.</p>
<p>Coming in the holiday season? Read ${h.post('mananthavady-wayanad-peak-season', 'why Mananthavady is a calmer base in peak season')}.</p>`,
  faq: [
    ['What is an A-frame cottage?', 'A cottage shaped like the letter A, with a steep roof that slopes down on both sides almost to the ground, so the roof also forms the side walls.'],
    ['How many people can stay in an A-Frame at Nilara Hills?', 'Two adults and two children below 6, up to 4 guests in all. For bigger groups, a two-bedroom cottage takes up to 7 guests.'],
    ['Are the A-Frames at Nilara Hills air-conditioned?', 'Yes. Both A-Frame cottages are fully air-conditioned, and breakfast is included with the stay.'],
    ['Where are the Nilara Hills A-Frames?', 'At Nilara Hills, Kallumottamkunnu, 2.5 km from Mananthavady town in north Wayanad, Kerala.'],
  ],
  sources: [
    ['Designing Buildings — A-frame house', DB, '2026-12-19'],
    ['Washington State DAHP — A-frame architectural style', DAHP, '2026-12-19'],
    ['Windermere — A-frame architectural style', WM, '2026-12-19'],
    ['Angi — What is an A-frame house?', ANGI, '2026-12-19'],
    ['Gira — The A-frame house', GIRA, '2026-12-19'],
    ['Down To Earth — Wayanad rainfall analysis of IMD data (2024)', DTE_RAIN, '2026-12-19'],
    ['Down To Earth — Wayanad is getting warmer (2026)', DTE_WARM, '2026-12-19'],
    ['Onmanorama — Cooler Christmas in Wayanad (14 Dec 2026)', OM_WINTER, '2026-12-19'],
  ],
};
