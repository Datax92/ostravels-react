// Islamabad golf tour package (/islamabad-golf-tour-package/).
// One source for the React page (src/pages/GolfPackage.jsx) and the static
// HTML written by scripts/prerender.js. Photos: public/img/golf/.
export const golfPage = {
  path: "/islamabad-golf-tour-package/",
  title: "Islamabad Golf Tour Package — 6 Days, $900",
  description:
    "6-day Islamabad golf tour package from $900 per person: 18 holes at Margalla Greens, Islamabad Club and DHA Pine Hills, 5-star hotel, private car and city tour.",
  h1: "Islamabad golf tour package",
  image: "https://ostravels.com/img/golf/og-golf.jpg",
  updated: "2026-12-27",
};

export const golfFaqs = [
  {
    "question": "How much does the Islamabad golf tour cost?",
    "answer": "This Islamabad golf package is $900 per person with two people sharing a room, so $1,800 for the minimum booking of two. It covers 5 hotel nights, daily breakfast, three rounds of 18 holes, a private car, a city tour and one special dinner."
  },
  {
    "question": "Which golf courses will I play in Islamabad?",
    "answer": "You play 18 holes at each of three courses: Margalla Greens Golf Club, Islamabad Club and DHA Pine Hills. Pine Hills has nine holes, so you play it twice."
  },
  {
    "question": "Why choose Islamabad for a golf vacation in Pakistan?",
    "answer": "Islamabad has several golf courses in and around one city, so you keep the same hotel for the whole trip and drive to each round. You play with the Margalla Hills and Faisal Mosque in view, and there is a day free for sightseeing. It is an easy first trip for golf in Pakistan."
  },
  {
    "question": "Can foreign visitors play golf in Islamabad?",
    "answer": "Yes, with arrangements made in advance. Islamabad Club is a private members' club, so we confirm guest access and tee times for you before you travel. Bring your passport to every course."
  },
  {
    "question": "When is the best time for a golf trip to Islamabad?",
    "answer": "October to April is the most comfortable season. Spring and autumn are mild, while December and January mornings can be foggy, so tee times may start later. Summer is hot, with monsoon rain in July and August."
  },
  {
    "question": "Do I need to bring my own golf clubs?",
    "answer": "Bring your own set if you can, as club hire is not included in the price. If you would rather hire, tell us when you book and we will ask the courses what they have."
  },
  {
    "question": "Are meals included?",
    "answer": "Breakfast is included every day, along with one special Pakistani dinner on Day 4. Lunches and all other dinners are your own choice and cost."
  },
  {
    "question": "Is airport pick-up included?",
    "answer": "Yes. We meet you at Islamabad International Airport, and a private car takes you to the hotel, the golf courses, the city tour and back to the airport."
  }
];

export const golfHtml = `
<div class="golf-page" style="color: #131a2b; background: #ffffff; font-size: 17px; line-height: 1.55; overflow-x: clip">

<div style="background: #dce9fb">
<div style="max-width: 1180px; margin: 0 auto; padding: 36px 24px 40px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 28px 48px; align-items: flex-end; justify-content: space-between">
<div style="flex: 1 1 480px; min-width: 0; max-width: 680px">
<h1 style="margin: 0 0 18px; font-size: clamp(38px, 5.4vw, 64px); line-height: 1.04; font-weight: 800; letter-spacing: -0.02em; text-wrap: balance">Islamabad golf tour package</h1>
<p style="margin: 0; font-size: 20px; line-height: 1.5; max-width: 560px">A 6-day, 5-night golf holiday in Islamabad, Pakistan. Play 18 holes at Margalla Greens, Islamabad Club and DHA Pine Hills, stay in a five-star hotel and see the city with a private car and driver.</p>
</div>
<div style="flex: 0 1 300px; min-width: 260px">
<div style="font-size: 60px; line-height: 1; font-weight: 800; letter-spacing: -0.02em">$900</div>
<div style="margin: 8px 0 18px; font-weight: 600">per person, minimum 2 people</div>
<a href="#book" style="display: inline-block; background: #b4480a; color: #ffffff; font-weight: 700; padding: 14px 26px; border-radius: 8px; text-decoration: none">Check your dates</a>
</div>
</div>
<img src="/img/golf/faisal-mosque-margalla-hills.webp" width="1392" height="615" fetchpriority="high" decoding="async" alt="Faisal Mosque below the green Margalla Hills in Islamabad" style="display: block; width: 100%; height: clamp(260px, 42vw, 600px); object-fit: cover; object-position: 30% 50%">
</div>

<section style="background: #11295c; color: #ffffff">
<div style="max-width: 1180px; margin: 0 auto; padding: 30px 24px; box-sizing: border-box; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px 32px">
<div><div style="font-size: 26px; font-weight: 800; line-height: 1.2">6 days</div><div style="color: #d3e0f8">5 hotel nights</div></div>
<div><div style="font-size: 26px; font-weight: 800; line-height: 1.2">3 rounds</div><div style="color: #d3e0f8">18 holes each</div></div>
<div><div style="font-size: 26px; font-weight: 800; line-height: 1.2">5-star stay</div><div style="color: #d3e0f8">Serena or Marriott</div></div>
<div><div style="font-size: 26px; font-weight: 800; line-height: 1.2">City tour</div><div style="color: #d3e0f8">Full day, private car</div></div>
</div>
</section>

<section id="itinerary">
<div style="max-width: 1180px; margin: 0 auto; padding: 72px 24px 40px; box-sizing: border-box">
<h2 style="margin: 0 0 10px; font-size: clamp(30px, 3.6vw, 44px); line-height: 1.1; font-weight: 800; letter-spacing: -0.015em">Your 6-day Islamabad golf itinerary</h2>
<p style="margin: 0 0 40px; max-width: 620px">Three days of golf, one day in the city, and a private car to and from your hotel every time. Times are a guide and can move to suit your flight.</p>

<div style="display: flex; flex-direction: column; gap: 44px">

<article style="display: flex; flex-wrap: wrap; gap: 24px 44px; align-items: center">
<figure style="margin: 0; flex: 1 1 420px; min-width: 0">
<img src="/img/golf/islamabad-airport.webp" width="1112" height="460" loading="lazy" decoding="async" alt="Islamabad International Airport terminal at dusk" style="display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 12px">
<figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">Islamabad International Airport</figcaption>
</figure>
<div style="flex: 1 1 420px; min-width: 0">
<div style="font-weight: 700; color: #b4480a">Day 1</div>
<h3 style="margin: 2px 0 10px; font-size: 27px; line-height: 1.2; font-weight: 800">Welcome to Islamabad</h3>
<p style="margin: 0 0 12px">Our representative meets you in the arrivals hall at Islamabad International Airport with your name on a board, helps with the bags and drives you to your hotel by private car. We help you check in, then the rest of the day is yours to relax.</p>
<p style="margin: 0"><strong>Evening:</strong> free. We confirm your tee times, dress code and pick-up times for the days ahead.</p>
</div>
</article>

<article style="display: flex; flex-wrap: wrap; gap: 24px 44px; align-items: center">
<div style="flex: 1 1 420px; min-width: 0; box-sizing: border-box; padding: 12px; background: linear-gradient(180deg, #ffffff 40%, #e6effd 100%); border: 1px solid #b7cdf3; border-bottom: 3px solid #1769db; border-radius: 20px; box-shadow: 0 8px 22px rgba(23, 73, 160, 0.16)">
<div data-golf-box="2" role="region" aria-label="Margalla Greens photos" tabindex="0" style="display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; border-radius: 12px">
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/margalla-greens-fairway.webp" width="640" height="479" loading="lazy" decoding="async" alt="Margalla Greens fairway with golfers and Faisal Mosque behind" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 50%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">1 of 3. Down the fairway to Faisal Mosque, Margalla Greens</figcaption></figure>
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/margalla-greens-clubhouse-lawn.webp" width="499" height="614" loading="lazy" decoding="async" alt="Clubhouse lawn at Margalla Greens looking down the fairway to Faisal Mosque" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 62%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">2 of 3. The view from the clubhouse lawn, Margalla Greens</figcaption></figure>
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/faisal-mosque-hills.webp" width="800" height="500" loading="lazy" decoding="async" alt="Faisal Mosque at the foot of the Margalla Hills" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 50%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">3 of 3. Faisal Mosque and the Margalla Hills</figcaption></figure>
</div>
<div style="display: flex; gap: 10px; margin-top: 10px">
<button type="button" aria-label="Previous Margalla Greens photo" data-golf-go="2" data-golf-dir="-1" style="width: 48px; height: 48px; border: 1px solid #b9c8e6; border-radius: 24px; background: #ffffff; color: #11295c; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>
<button type="button" aria-label="Next Margalla Greens photo" data-golf-go="2" data-golf-dir="1" style="width: 48px; height: 48px; border: 1px solid #b9c8e6; border-radius: 24px; background: #ffffff; color: #11295c; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button>
</div>
</div>
<div style="flex: 1 1 420px; min-width: 0">
<div style="font-weight: 700; color: #b4480a">Day 2</div>
<h3 style="margin: 2px 0 10px; font-size: 27px; line-height: 1.2; font-weight: 800">18 holes at Margalla Greens</h3>
<p style="margin: 0 0 12px">After breakfast our car takes you from the hotel to Margalla Greens Golf Club in Sector E-8. The first tee looks out towards Faisal Mosque, so keep a camera handy. Then play the full 18 on hilly ground, with uneven lies and quick greens.</p>
<p style="margin: 0"><strong>Afternoon:</strong> we drive you back to the hotel. The evening is free.</p>
</div>
</article>

<article style="display: flex; flex-wrap: wrap; gap: 24px 44px; align-items: center">
<div style="flex: 1 1 420px; min-width: 0; box-sizing: border-box; padding: 12px; background: linear-gradient(180deg, #ffffff 40%, #e6effd 100%); border: 1px solid #b7cdf3; border-bottom: 3px solid #1769db; border-radius: 20px; box-shadow: 0 8px 22px rgba(23, 73, 160, 0.16)">
<div data-golf-box="3" role="region" aria-label="Islamabad Club photos" tabindex="0" style="display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; border-radius: 12px">
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/golfer-swing.webp" width="768" height="1024" loading="lazy" decoding="async" alt="Golfer in a blue shirt and white cap finishing his swing in front of a clubhouse" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 6%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">1 of 4. Sample golf photo: a full swing</figcaption></figure>
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/golfer-approach.webp" width="780" height="585" loading="lazy" decoding="async" alt="Golfer hitting an approach shot from the fairway" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 50%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">2 of 4. Sample golf photo: an approach from the fairway</figcaption></figure>
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/rawal-lake-sunset.webp" width="1112" height="630" loading="lazy" decoding="async" alt="Sunset over Rawal Lake, Islamabad" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 50%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">3 of 4. Sunset over Rawal Lake, beside Islamabad Club</figcaption></figure>
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/rawal-lake-boats.webp" width="868" height="651" loading="lazy" decoding="async" alt="Boats on Rawal Lake, Islamabad" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 50%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">4 of 4. Boats on Rawal Lake</figcaption></figure>
</div>
<div style="display: flex; gap: 10px; margin-top: 10px">
<button type="button" aria-label="Previous Islamabad Club photo" data-golf-go="3" data-golf-dir="-1" style="width: 48px; height: 48px; border: 1px solid #b9c8e6; border-radius: 24px; background: #ffffff; color: #11295c; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>
<button type="button" aria-label="Next Islamabad Club photo" data-golf-go="3" data-golf-dir="1" style="width: 48px; height: 48px; border: 1px solid #b9c8e6; border-radius: 24px; background: #ffffff; color: #11295c; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button>
</div>
</div>
<div style="flex: 1 1 420px; min-width: 0">
<div style="font-weight: 700; color: #b4480a">Day 3</div>
<h3 style="margin: 2px 0 10px; font-size: 27px; line-height: 1.2; font-weight: 800">18 holes at Islamabad Club</h3>
<p style="margin: 0 0 12px">Breakfast, hotel pick-up, then a full round at Islamabad Club. The championship course dates from 1967, sits beside Rawal Lake and has hosted national and international tournaments.</p>
<p style="margin: 0"><strong>Afternoon:</strong> drop-off at your hotel, or at the lake if you would like to catch the sunset.</p>
</div>
</article>

<article style="display: flex; flex-wrap: wrap; gap: 24px 44px; align-items: center">
<figure style="margin: 0; flex: 1 1 420px; min-width: 0">
<img src="/img/golf/pakistan-monument.webp" width="1112" height="678" loading="lazy" decoding="async" alt="Pakistan Monument lit up at blue hour" style="display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 12px">
<figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">Pakistan Monument in the evening</figcaption>
</figure>
<div style="flex: 1 1 420px; min-width: 0">
<div style="font-weight: 700; color: #b4480a">Day 4</div>
<h3 style="margin: 2px 0 10px; font-size: 27px; line-height: 1.2; font-weight: 800">City tour and special dinner</h3>
<p style="margin: 0 0 12px">After breakfast, a rest from golf and a full day in the city with a private car and driver:</p>
<ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 5px">
<li><strong>Faisal Mosque</strong>, the city's landmark, visited between prayer times</li>
<li><strong>Daman-e-Koh</strong>, the hillside viewpoint over the capital</li>
<li><strong>Saidpur Village</strong>, the old hillside village</li>
<li><strong>Lok Virsa Museum</strong>, for crafts, music and folk heritage</li>
<li><strong>Pakistan Monument</strong>, timed for late afternoon light</li>
</ul>
<p style="margin: 14px 0 0"><strong>Evening:</strong> a special Pakistani dinner, hosted by O.S Travel &amp; Tours, with drop-off at your hotel afterwards.</p>
</div>
</article>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 20px">
<figure style="margin: 0; min-width: 0"><img src="/img/golf/daman-e-koh.webp" width="1112" height="658" loading="lazy" decoding="async" alt="View over Islamabad from the Daman-e-Koh terrace" style="display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">The city from Daman-e-Koh</figcaption></figure>
<figure style="margin: 0; min-width: 0"><img src="/img/golf/saidpur-village.webp" width="1112" height="674" loading="lazy" decoding="async" alt="Rooftops of Saidpur Village below the hills" style="display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">Saidpur Village</figcaption></figure>
</div>

<article style="display: flex; flex-wrap: wrap; gap: 24px 44px; align-items: center">
<div style="flex: 1 1 420px; min-width: 0; box-sizing: border-box; padding: 12px; background: linear-gradient(180deg, #ffffff 40%, #e6effd 100%); border: 1px solid #b7cdf3; border-bottom: 3px solid #1769db; border-radius: 20px; box-shadow: 0 8px 22px rgba(23, 73, 160, 0.16)">
<div data-golf-box="5" role="region" aria-label="Pine Hills day photos" tabindex="0" style="display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; border-radius: 12px">
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/golf-green.webp" width="644" height="483" loading="lazy" decoding="async" alt="Golfers on a tree-lined fairway below green hills" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 50%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">1 of 4. Sample golf photo: green and fairway</figcaption></figure>
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/golfer-trolley.webp" width="644" height="483" loading="lazy" decoding="async" alt="Golfer pulling a trolley across a golf course in Lahore" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 50%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">2 of 4. Sample golf photo: walking the course</figcaption></figure>
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/golf-pond-green.webp" width="970" height="727" loading="lazy" decoding="async" alt="Golf green beside a pond with hills beyond" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 50%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">3 of 4. Sample golf photo: a green by the water</figcaption></figure>
<figure style="margin: 0; flex: 0 0 100%; min-width: 0; scroll-snap-align: start"><img src="/img/golf/golf-statue-islamabad.webp" width="1112" height="700" loading="lazy" decoding="async" alt="Bronze statue of a golfer in Islamabad" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 50%; border-radius: 12px"><figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">4 of 4. Golf statue at Jinnah Golf Driving Range, Islamabad</figcaption></figure>
</div>
<div style="display: flex; gap: 10px; margin-top: 10px">
<button type="button" aria-label="Previous Pine Hills day photo" data-golf-go="5" data-golf-dir="-1" style="width: 48px; height: 48px; border: 1px solid #b9c8e6; border-radius: 24px; background: #ffffff; color: #11295c; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>
<button type="button" aria-label="Next Pine Hills day photo" data-golf-go="5" data-golf-dir="1" style="width: 48px; height: 48px; border: 1px solid #b9c8e6; border-radius: 24px; background: #ffffff; color: #11295c; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button>
</div>
</div>
<div style="flex: 1 1 420px; min-width: 0">
<div style="font-weight: 700; color: #b4480a">Day 5</div>
<h3 style="margin: 2px 0 10px; font-size: 27px; line-height: 1.2; font-weight: 800">18 holes at DHA Pine Hills</h3>
<p style="margin: 0 0 12px">Your last round is at the Pine Hills course in DHA Phase 5, one of the newest in Islamabad, laid out along the Ling River. It has nine holes, so you play them twice to complete 18, with a chance to put the first loop right on the second.</p>
<p style="margin: 0"><strong>Afternoon:</strong> back to the hotel by car, with free time for shopping or packing.</p>
</div>
</article>

<article style="display: flex; flex-wrap: wrap; gap: 24px 44px; align-items: center">
<figure style="margin: 0; flex: 1 1 420px; min-width: 0">
<img src="/img/golf/margalla-road.webp" width="1112" height="630" loading="lazy" decoding="async" alt="Tree-lined road leading towards the Margalla Hills" style="display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 12px">
<figcaption style="margin-top: 8px; font-size: 14px; color: #4d5668">One last drive below the Margalla Hills</figcaption>
</figure>
<div style="flex: 1 1 420px; min-width: 0">
<div style="font-weight: 700; color: #b4480a">Day 6</div>
<h3 style="margin: 2px 0 10px; font-size: 27px; line-height: 1.2; font-weight: 800">Goodbye, and safe travels</h3>
<p style="margin: 0">Have breakfast and check out. Our car collects you from the hotel and takes you to Islamabad International Airport, about three hours before an international flight, and we see you off at departures.</p>
</div>
</article>



</div>
</div>
</section>

<section id="stay" style="background: #dce9fb">
<div style="max-width: 1180px; margin: 0 auto; padding: 68px 24px; box-sizing: border-box">
<h2 style="margin: 0 0 32px; font-size: clamp(30px, 3.6vw, 44px); line-height: 1.1; font-weight: 800; letter-spacing: -0.015em">Three golf courses in Islamabad</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 36px 56px">
<article><h3 style="margin: 0 0 8px; font-size: 24px; line-height: 1.2; font-weight: 800">Margalla Greens Golf Club</h3><p style="margin: 0">18 holes in Sector E-8, at the foot of the Margalla Hills. The opening tee shot has Faisal Mosque in view, and the ground climbs and falls all the way round. You play here on Day 2.</p></article>
<article><h3 style="margin: 0 0 8px; font-size: 24px; line-height: 1.2; font-weight: 800">Islamabad Club Golf Course</h3><p style="margin: 0">An 18-hole, par 72 championship course opened in 1967, with nine more holes added in 2011, beside Rawal Lake. Golfers also know it as Islamabad Golf Club. It is a private members' club, so guest access is confirmed when you book. If it isn't available, we arrange another local course. You play here on Day 3.</p></article>
<article><h3 style="margin: 0 0 8px; font-size: 24px; line-height: 1.2; font-weight: 800">DHA Pine Hills Golf Course</h3><p style="margin: 0">Nine holes in DHA Phase 5, laid out along the Ling River. You play them twice on Day 5 to complete 18.</p></article>
<article><h3 style="margin: 0 0 8px; font-size: 24px; line-height: 1.2; font-weight: 800">Your five-star hotel in Islamabad</h3><p style="margin: 0">Five nights at Islamabad Serena Hotel or Islamabad Marriott Hotel, depending on availability for your dates. Two guests share one room, with breakfast every morning.</p></article>
</div>
</div>
</section>

<section id="included">
<div style="max-width: 1180px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 44px 72px">
<div>
<h2 style="margin: 0 0 20px; font-size: 32px; line-height: 1.15; font-weight: 800">Included in the price</h2>
<ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 9px">
<li>Airport meet and greet, with transfers both ways</li>
<li>5 nights in a five-star hotel, two sharing</li>
<li>Breakfast every morning at the hotel</li>
<li>3 rounds of golf, 18 holes each, with green fees</li>
<li>A caddie for each round</li>
<li>Private car with hotel pick-up and drop-off for golf, the city tour and the special dinner</li>
<li>One special Pakistani dinner on Day 4</li>
<li>Entry tickets on the city tour</li>
<li>Support by phone throughout your stay</li>
</ul>
</div>
<div>
<h2 style="margin: 0 0 20px; font-size: 32px; line-height: 1.15; font-weight: 800">Not included</h2>
<ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 9px">
<li>International flights and visa fees</li>
<li>Travel insurance</li>
<li>Lunches, drinks and all other dinners</li>
<li>Golf club hire and buggies</li>
<li>Extra rounds or day trips</li>
<li>Tips, laundry and personal spending</li>
</ul>
</div>
</div>
</section>

<section id="faq">
<div style="max-width: 1180px; margin: 0 auto; padding: 8px 24px 72px; box-sizing: border-box">
<h2 style="margin: 0 0 28px; font-size: clamp(30px, 3.6vw, 44px); line-height: 1.1; font-weight: 800; letter-spacing: -0.015em">Questions golfers ask</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 28px 56px">
<div><h3 style="margin: 0 0 6px; font-size: 20px; line-height: 1.3; font-weight: 700">How much does the Islamabad golf tour cost?</h3><p style="margin: 0">This Islamabad golf package is $900 per person with two people sharing a room, so $1,800 for the minimum booking of two. It covers 5 hotel nights, daily breakfast, three rounds of 18 holes, a private car, a city tour and one special dinner.</p></div>
<div><h3 style="margin: 0 0 6px; font-size: 20px; line-height: 1.3; font-weight: 700">Which golf courses will I play in Islamabad?</h3><p style="margin: 0">You play 18 holes at each of three courses: Margalla Greens Golf Club, Islamabad Club and DHA Pine Hills. Pine Hills has nine holes, so you play it twice.</p></div>
<div><h3 style="margin: 0 0 6px; font-size: 20px; line-height: 1.3; font-weight: 700">Why choose Islamabad for a golf vacation in Pakistan?</h3><p style="margin: 0">Islamabad has several golf courses in and around one city, so you keep the same hotel for the whole trip and drive to each round. You play with the Margalla Hills and Faisal Mosque in view, and there is a day free for sightseeing. It is an easy first trip for golf in Pakistan.</p></div>
<div><h3 style="margin: 0 0 6px; font-size: 20px; line-height: 1.3; font-weight: 700">Can foreign visitors play golf in Islamabad?</h3><p style="margin: 0">Yes, with arrangements made in advance. Islamabad Club is a private members' club, so we confirm guest access and tee times for you before you travel. Bring your passport to every course.</p></div>
<div><h3 style="margin: 0 0 6px; font-size: 20px; line-height: 1.3; font-weight: 700">When is the best time for a golf trip to Islamabad?</h3><p style="margin: 0">October to April is the most comfortable season. Spring and autumn are mild, while December and January mornings can be foggy, so tee times may start later. Summer is hot, with monsoon rain in July and August.</p></div>
<div><h3 style="margin: 0 0 6px; font-size: 20px; line-height: 1.3; font-weight: 700">Do I need to bring my own golf clubs?</h3><p style="margin: 0">Bring your own set if you can, as club hire is not included in the price. If you would rather hire, tell us when you book and we will ask the courses what they have.</p></div>
<div><h3 style="margin: 0 0 6px; font-size: 20px; line-height: 1.3; font-weight: 700">Are meals included?</h3><p style="margin: 0">Breakfast is included every day, along with one special Pakistani dinner on Day 4. Lunches and all other dinners are your own choice and cost.</p></div>
<div><h3 style="margin: 0 0 6px; font-size: 20px; line-height: 1.3; font-weight: 700">Is airport pick-up included?</h3><p style="margin: 0">Yes. We meet you at Islamabad International Airport, and a private car takes you to the hotel, the golf courses, the city tour and back to the airport.</p></div>
</div>
</div>
</section>

<section id="book" style="background: #11295c; color: #ffffff">
<div style="max-width: 1180px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 44px 72px">
<div style="flex: 1 1 380px; min-width: 0">
<h2 style="margin: 0 0 20px; font-size: clamp(30px, 3.6vw, 44px); line-height: 1.1; font-weight: 800">Book your Islamabad golf trip</h2>
<div style="font-size: 72px; line-height: 1; font-weight: 800; letter-spacing: -0.02em">$900</div>
<p style="margin: 10px 0 0; font-size: 19px">per person, two sharing a room. That is $1,800 for the minimum booking of 2 people.</p>
</div>
<div style="flex: 1 1 420px; min-width: 0">
<p style="margin: 0 0 18px; font-size: 19px">Send us your travel dates, the number of golfers and your handicaps. We'll reply with hotel and tee-time availability.</p>
<div style="display: flex; flex-direction: column; gap: 6px; font-size: 20px; font-weight: 700; margin-bottom: 24px">
<div>WhatsApp: <a href="https://wa.me/923335542877" style="color: #ffffff">+92 333 5542877</a></div>
<div>Phone: <a href="tel:+92512120700" style="color: #ffffff">+92 51 2120700</a></div>
<div>Email: <a href="mailto:ostravelsisb@gmail.com" style="color: #ffffff">ostravelsisb@gmail.com</a></div>
</div>
<h3 style="margin: 0 0 8px; font-size: 18px; font-weight: 800">Good to know</h3>
<ul style="margin: 0; padding-left: 20px; color: #d3e0f8; display: flex; flex-direction: column; gap: 6px">
<li>Hotel, courses and tee times are subject to availability until confirmed.</li>
<li>The museums close on Mondays, so we may swap days to fit the city tour.</li>
<li>Clubs expect golf attire. Please bring modest clothing for the mosque.</li>
<li>Bring your passport or ID to the golf clubs.</li>
</ul>
</div>
</div>
</section>

<div style="max-width: 1180px; margin: 0 auto; padding: 20px 24px 28px; box-sizing: border-box; font-size: 13px; line-height: 1.7; color: #4d5668">Photos from Wikimedia Commons, cropped. Hero: <a href="https://commons.wikimedia.org/wiki/File:Faisal_Mosque_snuggled_in_the_hills_of_Margalla.jpg" style="color: #4d5668">Shoaib Zafar</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" style="color: #4d5668">CC BY-SA 4.0</a>; Margalla Greens day: <a href="https://commons.wikimedia.org/wiki/File:ALI_MUJTABA_WLM2015_FAISAL_MOSQUE_DSC_1542_m.jpg" style="color: #4d5668">Ali Mujtaba</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" style="color: #4d5668">CC BY-SA 4.0</a>; Airport: <a href="https://commons.wikimedia.org/wiki/File:New_Islamabad_International_Airport_front_view.jpg" style="color: #4d5668">Ahabbscience Studio Pak</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" style="color: #4d5668">CC BY-SA 4.0</a>; Margalla Hills: <a href="https://commons.wikimedia.org/wiki/File:Margalla_behind_Faisal_maseet.JPG" style="color: #4d5668">Khalid Mahmood</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" style="color: #4d5668">CC BY-SA 3.0</a>; Monument: <a href="https://commons.wikimedia.org/wiki/File:Blue_Hour_at_Pakistan_Monument.jpg" style="color: #4d5668">Muhammad Ashar</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" style="color: #4d5668">CC BY-SA 4.0</a>; Daman-e-Koh: <a href="https://commons.wikimedia.org/wiki/File:Aerial_View_of_Islamabad_from_Daman-e-Koh_Park.jpg" style="color: #4d5668">Azam Ishaque</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" style="color: #4d5668">CC BY-SA 3.0</a>; Saidpur: <a href="https://commons.wikimedia.org/wiki/File:Saidpur_Village_View.jpg" style="color: #4d5668">a8junea</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" style="color: #4d5668">CC BY-SA 3.0</a>; Golf statue: <a href="https://commons.wikimedia.org/wiki/File:Jinnah_Golf_Driving_Range_%26_Club_Islamabad_Pakistan.jpg" style="color: #4d5668">Hiba Gilani</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" style="color: #4d5668">CC BY-SA 4.0</a>; Rawal Lake sunset: <a href="https://commons.wikimedia.org/wiki/File:Viewpoint_pier_at_Lake_View_Park,_Rawal_Lake_in_Islamabad_DSC_0097.jpg" style="color: #4d5668">Ali Mujtaba</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" style="color: #4d5668">CC BY-SA 4.0</a>; Rawal Lake boats: <a href="https://commons.wikimedia.org/wiki/File:Rawal_lake_islamabad.pakistan.jpg" style="color: #4d5668">Haider shaheen</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" style="color: #4d5668">CC BY-SA 4.0</a>. Other sample golf photos from Pexels: <a href="https://www.pexels.com/photo/15019325/" style="color: #4d5668">Fairway and green</a>, <a href="https://www.pexels.com/photo/10028414/" style="color: #4d5668">Fairway shot</a>, <a href="https://www.pexels.com/photo/8267489/" style="color: #4d5668">Golfer with trolley</a>, <a href="https://www.pexels.com/photo/11363153/" style="color: #4d5668">Green by the water</a>.</div>
</div>
`;

// Same content without presentation, for the prerendered page (its <h1> is
// added by the template).
export const golfStaticHtml = golfHtml
  .replace(/<h1[\s\S]*?<\/h1>/, "")
  .replace(/<button[\s\S]*?<\/button>/g, "")
  .replace(/ (?:style|class|data-golf-[a-z]+|tabindex|role|aria-label)="[^"]*"/g, "");
