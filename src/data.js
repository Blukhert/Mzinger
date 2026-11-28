// All people, sessions and messages below are fictional sample data.
export const IMG = {
  mishkaki: '/img/mishkaki.png',
  boardgames: '/img/boardgames.png',
  karura: '/img/karura.png',
  gaming: '/img/gaming.png',
  hero: '/img/hero.png',
}

export const CATEGORIES = [
  { id: 'Music', hue: 268 }, { id: 'Food', hue: 14 }, { id: 'Gaming', hue: 285 },
  { id: 'Sports', hue: 140 }, { id: 'Outdoor', hue: 100 }, { id: 'Movies', hue: 340 },
  { id: 'Art', hue: 320 }, { id: 'Travel', hue: 200 }, { id: 'Fitness', hue: 80 },
  { id: 'Technology', hue: 220 }, { id: 'Photography', hue: 40 }, { id: 'Nightlife', hue: 300 },
  { id: 'Learning', hue: 170 }, { id: 'Adventure', hue: 25 },
]

export const PEOPLE = {
  me: { id: 'me', name: 'Brian Otieno', display: 'Brian', age: 24, area: 'Westlands, Nairobi', hue: 80, verified: true, bio: 'Gamer, mishkaki loyalist and weekend explorer. Always up for a plan that starts with "kuja tu".', interests: ['Gaming', 'Food', 'Music', 'Technology', 'Adventure'] },
  wanjiru: { id: 'wanjiru', name: 'Wanjiru Kamau', display: 'Wanjiru', age: 26, area: 'Westlands', hue: 14, verified: true, bio: 'Food-first host. Will find the best grill in any town.', interests: ['Food', 'Music', 'Travel'] },
  otieno: { id: 'otieno', name: 'Otieno Mwangi', display: 'Otieno', age: 28, area: 'Kilimani', hue: 268, verified: true, bio: 'Board game collector. Bad decisions encouraged, bad sportsmanship not.', interests: ['Gaming', 'Learning'] },
  amina: { id: 'amina', name: 'Amina Hassan', display: 'Amina', age: 25, area: 'Lavington', hue: 100, verified: true, bio: 'Trail shoes always in the car.', interests: ['Outdoor', 'Fitness', 'Photography'] },
  kevin: { id: 'kevin', name: 'Kevin Njoroge', display: 'Kevin', age: 23, area: 'Parklands', hue: 285, verified: false, bio: 'FIFA, Tekken and strong Wi-Fi.', interests: ['Gaming', 'Technology', 'Music'] },
  alex: { id: 'alex', name: 'Alex Mutiso', display: 'Alex', age: 22, area: 'Parklands', hue: 200, verified: true, bio: 'Into astronomy, gaming and random weekend adventures.', interests: ['Gaming', 'Music', 'Technology', 'Adventure'], intents: ['Activity partners', 'Making new friends'] },
  njeri: { id: 'njeri', name: 'Njeri Wambui', display: 'Njeri', age: 24, area: 'Kilimani', hue: 340, verified: true, bio: 'Gallery hopping, vinyl digging and very good playlists.', interests: ['Art', 'Music', 'Photography'], intents: ['Just hanging out', 'Making new friends'] },
  kip: { id: 'kip', name: 'Kipchirchir Rono', display: 'Kip', age: 27, area: 'Nakuru', hue: 140, verified: false, bio: 'Run club on Saturdays, open mic on Fridays.', interests: ['Fitness', 'Music', 'Sports'], intents: ['Activity partners'] },
  fatma: { id: 'fatma', name: 'Fatma Said', display: 'Fatma', age: 23, area: 'Mombasa', hue: 40, verified: true, bio: 'Beach football, swahili street food and sunsets.', interests: ['Sports', 'Food', 'Travel'], intents: ['Making new friends', 'Networking'] },
  odhis: { id: 'odhis', name: 'Odhiambo Ouma', display: 'Odhis', age: 25, area: 'Kisumu', hue: 170, verified: false, bio: 'Lakeside picnics and tech meetups.', interests: ['Technology', 'Outdoor', 'Learning'], intents: ['Networking', 'Just hanging out'] },
  mwende: { id: 'mwende', name: 'Mwende Musyoka', display: 'Mwende', age: 21, area: 'Rongai', hue: 320, verified: true, bio: 'New in Rongai, looking for a gym buddy and good nyama.', interests: ['Fitness', 'Food', 'Movies'], intents: ['Activity partners', 'Making new friends'] },
}

export const SESSIONS = [
  { id: 's1', title: 'Mzinga & Mishkaki', cat: 'Food', area: 'Westlands', place: 'A busy grill spot off Ring Road', when: 'soon', time: 'Today, 7:30 PM', going: 4, cap: 6, min: 3, budget: 'KSh 800–1,200', budgetMax: 1200, host: 'wanjiru', join: 'open', status: 'open', img: IMG.mishkaki, people: ['wanjiru', 'kevin', 'njeri', 'alex'],
    desc: 'Skewers, soft drinks or whatever you like, and good conversation. Table is booked for six. No awkward interviews, just come hungry.', rules: ['Be on time, the table is held for 15 minutes', 'Pay for what you order, no pooled money', 'Everyone is welcome, harassment is not'] },
  { id: 's2', title: 'Board Games & Bad Decisions', cat: 'Gaming', area: 'Kilimani', place: 'Cafe near Yaya Centre', when: 'later', time: 'Saturday, 4 PM', going: 3, cap: 5, min: 3, budget: 'KSh 500', budgetMax: 500, host: 'otieno', join: 'approval', status: 'open', img: IMG.boardgames, people: ['otieno', 'njeri', 'alex'],
    desc: 'Catan, Uno Flip and a few card games I will not name. Beginners welcome, sore losers tolerated.', rules: ['Host approves every request', 'Bring one game if you have it', 'Keep it friendly'] },
  { id: 's3', title: 'Sunset at Karura', cat: 'Outdoor', area: 'Karura Forest', place: 'Main gate, Limuru Road', when: 'later', time: 'Sunday, 3 PM', going: 5, cap: 8, min: 4, budget: 'KSh 300', budgetMax: 300, host: 'amina', join: 'open', status: 'open', img: IMG.karura, people: ['amina', 'mwende', 'kip', 'njeri', 'fatma'],
    desc: 'An easy 6km walk through the forest, ending at the viewpoint. Entry fee only. Bring water and a light jacket.', rules: ['Meet at the main gate', 'Stay with the group on the trail', 'Carry your litter out'] },
  { id: 's4', title: 'Late Night Gaming', cat: 'Gaming', area: 'Parklands', place: 'Apartment lounge, shared with a verified host', when: 'soon', time: 'Today, 8 PM', going: 2, cap: 4, min: 2, budget: 'Free', budgetMax: 0, host: 'kevin', join: 'open', status: 'open', img: IMG.gaming, people: ['kevin', 'alex'],
    desc: 'FIFA and Tekken tournament, winner stays on. Snacks provided by whoever loses first.', rules: ['Controllers provided', 'First-timers meet in the lobby, public area', 'Keep the volume friendly'] },
  { id: 's5', title: 'Chai & Chess in Town', cat: 'Learning', area: 'CBD', place: 'Tea house near Kenyatta Avenue', when: 'now', time: 'Happening now', going: 3, cap: 6, min: 2, budget: 'KSh 150', budgetMax: 150, host: 'otieno', join: 'open', status: 'open', img: null, people: ['otieno', 'kip', 'mwende'],
    desc: 'Drop in, grab a chai and take on whoever is free. Boards are on the table.', rules: ['Walk-ins welcome', 'Public place, daytime'] },
  { id: 's6', title: 'Beach Football at Nyali', cat: 'Sports', area: 'Mombasa', place: 'Nyali beach, near the main steps', when: 'later', time: 'Saturday, 5 PM', going: 9, cap: 14, min: 8, budget: 'Free', budgetMax: 0, host: 'fatma', join: 'open', status: 'open', img: null, people: ['fatma', 'kip', 'odhis'],
    desc: 'Five-a-side on the sand. Teams get mixed on arrival. Samosas after.', rules: ['Bring water', 'Mixed teams, play fair'] },
  { id: 's7', title: 'Lakeside Sunset Picnic', cat: 'Travel', area: 'Kisumu', place: 'Dunga Beach viewpoint', when: 'later', time: 'Sunday, 4 PM', going: 4, cap: 10, min: 4, budget: 'KSh 400', budgetMax: 400, host: 'odhis', join: 'approval', status: 'open', img: null, people: ['odhis', 'fatma', 'njeri', 'alex'],
    desc: 'Fresh tilapia, music from a small speaker and the best sunset on the lake.', rules: ['Host approval required', 'Public beach, daylight only'] },
  { id: 's8', title: 'Open Mic Night', cat: 'Music', area: 'Nakuru', place: 'Cafe on Kenyatta Avenue', when: 'later', time: 'Friday, 7 PM', going: 6, cap: 15, min: 5, budget: 'KSh 200', budgetMax: 200, host: 'kip', join: 'open', status: 'open', img: null, people: ['kip', 'njeri', 'alex', 'mwende', 'amina', 'kevin'],
    desc: 'Poetry, guitar and stand-up. Perform or just cheer loudly.', rules: ['Three minutes per act', 'Respect every performer'] },
  { id: 's9', title: 'Ngara Photo Walk', cat: 'Photography', area: 'Ngara', place: 'Starts at a cafe on Ngara Road', when: 'later', time: 'Saturday, 9 AM', going: 2, cap: 6, min: 3, budget: 'Free', budgetMax: 0, host: 'amina', join: 'private', status: 'open', img: null, people: ['amina', 'njeri'],
    desc: 'Street photography around Ngara. Phone cameras are completely fine.', rules: ['Invite-only, request access', 'Ask before photographing people'] },
  { id: 's10', title: 'Thika Road Run Club', cat: 'Fitness', area: 'Thika', place: 'Meet at the Thika Road mall entrance', when: 'later', time: 'Sunday, 6 AM', going: 8, cap: 8, min: 4, budget: 'Free', budgetMax: 0, host: 'kip', join: 'open', status: 'full', img: null, people: ['kip', 'mwende', 'amina'],
    desc: 'Easy 5K pace, no one left behind.', rules: ['Warm up with the group', 'Stay on the pavement'] },
  { id: 's11', title: 'Rooftop Movie Night', cat: 'Movies', area: 'Kasarani', place: 'Rooftop lounge', when: 'later', time: 'Friday, 7:30 PM', going: 5, cap: 10, min: 5, budget: 'KSh 250', budgetMax: 250, host: 'wanjiru', join: 'approval', status: 'cancelled', img: null, people: ['wanjiru'],
    desc: 'Cancelled because of weather.', rules: [] },
  { id: 's12', title: 'Lavington Sunday Brunch', cat: 'Food', area: 'Lavington', place: 'Garden cafe', when: 'later', time: 'Last Sunday, 11 AM', going: 6, cap: 6, min: 3, budget: 'KSh 900', budgetMax: 900, host: 'amina', join: 'open', status: 'expired', img: null, people: ['amina'],
    desc: 'This brunch already happened.', rules: [] },
]

SESSIONS.unshift({ id: 'h1', title: 'Friday Mzinga Mission', cat: 'Food', area: 'Westlands', place: 'Rooftop cafe, Westlands', when: 'later', time: 'Friday, 7 PM', going: 3, cap: 6, min: 3, budget: 'KSh 700', budgetMax: 700, host: 'me', join: 'approval', status: 'open', img: IMG.mishkaki, people: ['me', 'kevin', 'alex'], desc: 'Good vibes, board games, music and meeting new people. No awkward interviews please.', rules: ['Host approval required', 'Public rooftop cafe', 'Be kind'] })

export const BROADCASTS = [
  { id: 'b1', who: 'kevin', activity: 'Gaming', area: 'Parklands', avail: 'Tonight', note: 'Looking for 2–3 people', expires: 118, shared: ['Gaming', 'Technology', 'Music'] },
  { id: 'b2', who: 'wanjiru', activity: 'Food', area: 'Westlands', avail: 'Right now', note: 'Anyone up for nyama choma?', expires: 46, shared: ['Food', 'Music'] },
  { id: 'b3', who: 'njeri', activity: 'Exploring', area: 'Kilimani', avail: 'Tomorrow', note: 'Gallery hop and coffee, small group', expires: 640, shared: ['Art', 'Music'] },
  { id: 'b4', who: 'fatma', activity: 'Sports', area: 'Mombasa', avail: 'Later today', note: 'Beach run, anyone?', expires: 210, shared: ['Sports', 'Travel'] },
]

export const DECK_PEOPLE = ['alex', 'njeri', 'kip', 'fatma', 'odhis', 'mwende']

export const CONVOS = [
  { id: 'c1', type: 'direct', with: 'alex', online: true, unread: 2, time: '2m', messages: [
    { from: 'alex', text: 'Yo Brian, saw you are into Tekken too', t: '6:41 PM' },
    { from: 'me', text: 'Lol yes. Parklands tonight? Kevin is hosting', t: '6:43 PM' },
    { from: 'alex', text: 'I am down. Is it a public spot?', t: '6:44 PM' },
    { from: 'alex', text: 'Asking since we have not met 😅', t: '6:44 PM' } ] },
  { id: 'c2', type: 'direct', with: 'njeri', online: false, unread: 0, time: '1h', messages: [
    { from: 'njeri', text: 'Playlist for Saturday is ready', t: '4:10 PM' },
    { from: 'me', text: 'Send it, I trust your taste', t: '4:22 PM' } ] },
  { id: 'g1', type: 'group', session: 's1', unread: 5, time: '12m', messages: [
    { from: 'wanjiru', text: 'Table is booked for 7:30. Entrance is the green gate.', t: '5:02 PM' },
    { from: 'kevin', text: 'Might be 10 minutes late, save me a skewer', t: '5:20 PM' },
    { from: 'njeri', text: 'On my way from Kilimani', t: '6:05 PM' } ] },
  { id: 'g2', type: 'group', session: 's3', unread: 0, time: 'Yesterday', messages: [
    { from: 'amina', text: 'Weather looks good. Wear closed shoes, trail is muddy.', t: 'Yesterday' } ] },
]

export const NOTIFS = [
  { id: 'n1', kind: 'request', text: 'Njeri requested to join Friday Mzinga Mission', time: '5m', unread: true, to: '/host' },
  { id: 'n2', kind: 'approved', text: 'Your request to join Lakeside Sunset Picnic was approved', time: '32m', unread: true, to: '/session/s7' },
  { id: 'n3', kind: 'match', text: 'You have a new match: Alex', time: '1h', unread: true, to: '/chat/c1' },
  { id: 'n4', kind: 'message', text: 'Wanjiru: Table is booked for 7:30', time: '2h', unread: false, to: '/chat/g1' },
  { id: 'n5', kind: 'soon', text: 'Sunset at Karura starts in 2 days. Check the forecast.', time: '3h', unread: false, to: '/session/s3' },
  { id: 'n6', kind: 'broadcast', text: 'Kevin responded to your broadcast', time: '5h', unread: false, to: '/imdown' },
  { id: 'n7', kind: 'cancelled', text: 'Rooftop Movie Night was cancelled by the host', time: 'Yesterday', unread: false, to: '/session/s11' },
]

export const HOST_REQUESTS = [
  { id: 'r1', who: 'njeri', note: 'Hi! I play a lot of Catan. Can I join?' },
  { id: 'r2', who: 'kip', note: 'New to board games but keen to learn.' },
]

export const AREAS = ['Westlands', 'Parklands', 'Kilimani', 'Lavington', 'CBD', 'Ngara', 'Kasarani', 'Rongai', 'Thika', 'Mombasa', 'Kisumu', 'Nakuru']
