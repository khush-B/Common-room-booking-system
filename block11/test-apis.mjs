const BASE = 'http://localhost:3001/api';

async function req(path, opts = {}) {
  const { headers: extraHeaders, ...rest } = opts;
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...extraHeaders },
    ...rest,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`${res.status}: ${JSON.stringify(data)}`);
  return data;
}

async function run() {
  let token;
  const results = [];
  const test = (name, pass, detail) => {
    results.push({ name, pass, detail });
    console.log(`${pass ? '✅' : '❌'} ${name}: ${detail}`);
  };

  // 1. Login
  try {
    const r = await req('/auth/login', { method: 'POST', body: JSON.stringify({ username: 'john', password: 'password' }) });
    token = r.token;
    test('POST /auth/login', true, `user=${r.user.username} id=${r.user.id}`);
  } catch (e) { test('POST /auth/login', false, e.message); return; }

  const auth = { Authorization: `Bearer ${token}` };

  // 2. Me
  try {
    const r = await req('/auth/me', { headers: auth });
    test('GET /auth/me', true, `${r.user.full_name} (${r.user.email})`);
  } catch (e) { test('GET /auth/me', false, e.message); }

  // 3. Rules status
  try {
    const r = await req('/rules/status', { headers: auth });
    test('GET /rules/status', true, `accepted=${r.accepted}`);
  } catch (e) { test('GET /rules/status', false, e.message); }

  // 4. Rules accept
  try {
    const r = await req('/rules/accept', { method: 'POST', headers: auth });
    token = r.token;
    test('POST /rules/accept', true, `msg="${r.message}" tokenLen=${token.length}`);
  } catch (e) { test('POST /rules/accept', false, e.message); }

  const auth2 = { Authorization: `Bearer ${token}` };

  // 5. Dashboard
  try {
    const r = await req('/dashboard', { headers: auth2 });
    test('GET /dashboard', true, `rooms=${r.roomCount} upcoming=${r.upcomingCount} cap=${r.capacity}`);
  } catch (e) { test('GET /dashboard', false, e.message); }

  // 6. Rooms list
  try {
    const r = await req('/rooms', { headers: auth2 });
    test('GET /rooms', true, `count=${r.rooms.length} name="${r.rooms[0]?.name}"`);
  } catch (e) { test('GET /rooms', false, e.message); }

  // 7. Room by ID
  try {
    const r = await req('/rooms/2', { headers: auth2 });
    test('GET /rooms/2', true, `${r.room.name} cap=${r.room.capacity}`);
  } catch (e) { test('GET /rooms/2', false, e.message); }

  // 8. Booked dates
  try {
    const r = await req('/rooms/2/booked-dates', { headers: auth2 });
    test('GET /rooms/2/booked-dates', true, `dates=${JSON.stringify(r.dates)}`);
  } catch (e) { test('GET /rooms/2/booked-dates', false, e.message); }

  // 9. Bookings - upcoming
  try {
    const r = await req('/bookings?tab=upcoming', { headers: auth2 });
    test('GET /bookings?tab=upcoming', true, `count=${r.bookings.length}`);
    r.bookings.forEach(b => console.log(`   📅 id=${b.id} date=${b.booking_date} status=${b.status} purpose=${b.purpose}`));
  } catch (e) { test('GET /bookings?tab=upcoming', false, e.message); }

  // 10. Create booking
  let newId;
  try {
    const r = await req('/bookings', { method: 'POST', headers: auth2, body: JSON.stringify({ roomId: 2, bookingDate: '2026-07-20', purpose: 'Movie Night' }) });
    newId = r.booking.id;
    test('POST /bookings (create)', true, `id=${newId} status=${r.booking.status} date=${r.booking.booking_date}`);
  } catch (e) { test('POST /bookings (create)', false, e.message); }

  // 11. Booking detail
  if (newId) {
    try {
      const r = await req(`/bookings/${newId}`, { headers: auth2 });
      test(`GET /bookings/${newId}`, true, `purpose=${r.booking.purpose} status=${r.booking.status}`);
    } catch (e) { test(`GET /bookings/${newId}`, false, e.message); }

    // 12. Confirm booking
    try {
      const r = await req(`/bookings/${newId}/confirm`, { method: 'PATCH', headers: auth2 });
      test(`PATCH /bookings/${newId}/confirm`, true, `status=${r.booking.status}`);
    } catch (e) { test(`PATCH /bookings/${newId}/confirm`, false, e.message); }

    // 13. Cancel booking
    try {
      const r = await req(`/bookings/${newId}/cancel`, { method: 'PATCH', headers: auth2 });
      test(`PATCH /bookings/${newId}/cancel`, true, `status=${r.booking.status}`);
    } catch (e) { test(`PATCH /bookings/${newId}/cancel`, false, e.message); }
  }

  // 14. Cancelled tab
  try {
    const r = await req('/bookings?tab=cancelled', { headers: auth2 });
    test('GET /bookings?tab=cancelled', true, `count=${r.bookings.length}`);
  } catch (e) { test('GET /bookings?tab=cancelled', false, e.message); }

  // 15. Past tab
  try {
    const r = await req('/bookings?tab=past', { headers: auth2 });
    test('GET /bookings?tab=past', true, `count=${r.bookings.length}`);
  } catch (e) { test('GET /bookings?tab=past', false, e.message); }

  // Summary
  const passed = results.filter(r => r.pass).length;
  const total = results.length;
  console.log(`\n${'='.repeat(50)}`);
  console.log(`RESULTS: ${passed}/${total} passed${passed === total ? ' ✅ ALL PASS' : ' ❌ SOME FAILED'}`);
}

run().catch(console.error);
