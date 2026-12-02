'use client';

import { useEffect, useMemo, useState } from 'react';
import { imageManifest } from '../lib/image-manifest';

const API = 'https://readonly-api.momence.com/host-plugins/host/31927/host-schedule/sessions';
const fallbackImage = imageManifest['/images/vinyasa-level.webp'].fallback;
const types = [
  ['classes', 'Classes'],
  ['workshops', 'Workshops'],
  ['courses', 'Courses'],
];

function dateKey(value, timeZone) {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(value);
}

function inputDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function startOfWeek(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - start.getDay());
  return start;
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function zoneLabel(zone) {
  if (zone === 'Asia/Makassar') return 'Bali GMT+8';
  if (zone === 'UTC') return 'UTC';
  const offset = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'shortOffset' })
    .formatToParts(new Date()).find((part) => part.type === 'timeZoneName')?.value || 'GMT';
  const match = offset.match(/GMT([+-])(\d+)(?::(\d+))?/);
  const hours = match ? Number(match[2]) + Number(match[3] || 0) / 60 : 0;
  const city = zone.split('/').pop().replaceAll('_', ' ');
  return `${city} ${match ? `GMT${match[1]}${hours}` : 'GMT'}`;
}

async function loadSchedule({ from, to, timeZone, signal }) {
  const getPage = async (page) => {
    const params = new URLSearchParams({ fromDate: from, toDate: to, pageSize: '100', page: String(page), timeZone });
    const response = await fetch(`${API}?${params}`, { signal, cache: 'no-store' });
    if (!response.ok) throw new Error('Schedule request failed');
    return response.json();
  };
  const first = await getPage(0);
  const pageSize = first.pagination?.pageSize || 100;
  const total = first.pagination?.totalCount || first.payload?.length || 0;
  const remainingPages = Math.max(0, Math.ceil(total / pageSize) - 1);
  const remaining = await Promise.all(Array.from({ length: remainingPages }, (_, index) => getPage(index + 1)));
  return [first, ...remaining].flatMap((result) => Array.isArray(result.payload) ? result.payload : []);
}

function Icon({ name }) {
  const paths = {
    teacher: 'M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 8a6 6 0 0 1 12 0',
    calendar: 'M4 5h12v12H4zM7 3v4m6-4v4M4 9h12',
    clock: 'M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-12v5l3 2',
    pin: 'M10 18s6-5 6-10a6 6 0 1 0-12 0c0 5 6 10 6 10Zm0-8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  };
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function Arrow({ direction }) {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d={direction === 'previous' ? 'M12 4 6 10l6 6' : 'm8 4 6 6-6 6'} /></svg>;
}

function SessionCard({ session, timeZone, type }) {
  const starts = new Date(session.startsAt);
  const ends = new Date(session.endsAt);
  const fullDate = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(starts);
  const timeFormat = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' });
  const amount = session.fixedTicketPrice ?? session.price;
  const price = session.freeEvent ? 'Free' : amount == null ? 'Contact' : new Intl.NumberFormat('en-US', { style: 'currency', currency: (session.currency || 'idr').toUpperCase(), maximumFractionDigits: 0 }).format(amount);
  const remaining = session.remainingSpots?.remaining;
  const isFull = remaining === 0;
  const unavailable = isFull && !session.allowWaitlist;

  return (
    <article className="session-card">
      <div className="session-image">
        <img
          src={session.image || fallbackImage}
          alt={`${session.sessionName} at The Space Bali`}
          width="640"
          height="360"
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackImage;
          }}
        />
      </div>
      <div className="session-body">
        <span className="class-kind">{type === 'classes' ? 'Class' : type === 'workshops' ? 'Workshop' : 'Course'}</span>
        <div className="session-title-row"><h3>{session.sessionName}</h3><span className="session-price">{price}</span></div>
        <div className="session-meta">
          <p><Icon name="teacher" />{session.teacher || 'The Space'}</p>
          <p><Icon name="calendar" />{fullDate}</p>
          <p><Icon name="clock" />{timeFormat.format(starts)} – {timeFormat.format(ends)} · {session.durationMinutes} min</p>
          <p><Icon name="pin" />{session.location || 'The Space Bali'}</p>
        </div>
        {unavailable ? <button className="book-button" type="button" disabled>Class full</button> : <a className="book-button" href={session.link} target="_blank" rel="noreferrer">{isFull ? 'Join waitlist' : 'Book now'}</a>}
      </div>
    </article>
  );
}

export default function Schedule() {
  const [viewMode, setViewMode] = useState('week');
  const [offset, setOffset] = useState(0);
  const [type, setType] = useState('classes');
  const [selectedDate, setSelectedDate] = useState(null);
  const [teacher, setTeacher] = useState('all');
  const [location, setLocation] = useState('all');
  const [timeZone, setTimeZone] = useState('');
  const [localZone, setLocalZone] = useState('Asia/Makassar');
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const local = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Makassar';
    setLocalZone(local);
    setTimeZone(local);
    setSelectedDate(dateKey(new Date(), local));
    const params = new URLSearchParams(window.location.search);
    const requestedType = params.get('class');
    const requestedView = params.get('view');
    if (types.some(([value]) => value === requestedType)) setType(requestedType);
    if (requestedView === 'month' || requestedView === 'week') {
      setViewMode(requestedView);
      if (requestedView === 'month') setSelectedDate(null);
    }
  }, []);

  const range = useMemo(() => {
    const today = new Date();
    if (viewMode === 'month') {
      const start = new Date(today.getFullYear(), today.getMonth() + offset, 1);
      const end = new Date(today.getFullYear(), today.getMonth() + offset + 1, 0);
      return { start, end, from: inputDate(start), to: inputDate(end) };
    }
    const start = addDays(startOfWeek(today), offset * 7);
    const end = addDays(start, 6);
    return { start, end, from: inputDate(start), to: inputDate(end) };
  }, [offset, viewMode]);

  const weekDays = useMemo(() => Array.from({ length: 7 }, (_, index) => addDays(range.start, index)), [range]);

  useEffect(() => {
    if (!timeZone) return;
    const controller = new AbortController();
    setLoading(true);
    setError('');
    loadSchedule({ from: range.from, to: range.to, timeZone, signal: controller.signal })
      .then((data) => {
        setSessions(data);
        setLoading(false);
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        setSessions([]);
        setLoading(false);
        setError('The live schedule could not load. Please retry or contact The Space Bali.');
      });
    return () => controller.abort();
  }, [range, timeZone, viewMode, retry]);

  const filtered = useMemo(() => sessions.filter((session) => {
    const groupMatch = type === 'classes' ? session.type === 'fitness' : type === 'workshops' ? session.type === 'special-event-new' : !['fitness', 'special-event-new'].includes(session.type);
    return groupMatch
      && (teacher === 'all' || String(session.teacherId) === teacher)
      && (location === 'all' || session.location === location)
      && (!selectedDate || dateKey(new Date(session.startsAt), timeZone) === selectedDate);
  }).sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt)), [sessions, type, teacher, location, selectedDate, timeZone]);

  const groups = useMemo(() => Object.entries(Object.groupBy(filtered, (session) => dateKey(new Date(session.startsAt), timeZone))), [filtered, timeZone]);
  const teachers = useMemo(() => Array.from(new Map(sessions.map((session) => [session.teacherId, session.teacher])).entries()), [sessions]);
  const locations = useMemo(() => [...new Set(sessions.map((session) => session.location).filter(Boolean))], [sessions]);

  const updateUrl = (nextType, nextView = viewMode) => {
    const url = new URL(window.location.href);
    url.searchParams.set('class', nextType);
    url.searchParams.set('view', nextView);
    url.hash = 'schedule';
    window.history.replaceState(null, '', url);
  };

  const chooseType = (value) => {
    setType(value);
    setSelectedDate(null);
    updateUrl(value);
  };

  const chooseView = (value) => {
    setViewMode(value);
    setOffset(0);
    setSelectedDate(null);
    updateUrl(type, value);
  };

  const showToday = () => {
    setViewMode('week');
    setOffset(0);
    setSelectedDate(dateKey(new Date(), timeZone));
  };

  const clearFilters = () => {
    setType('classes');
    setTeacher('all');
    setLocation('all');
    setSelectedDate(null);
    setOffset(0);
    updateUrl('classes', 'week');
  };

  return (
    <section className="section schedule" id="schedule" aria-labelledby="schedule-title" tabIndex={-1}>
      <div className="section-inner schedule-inner">
        <div className="section-head"><h2 id="schedule-title">Practice with us.</h2><p>Live daily classes, workshops and availability from The Space Bali.</p></div>
        <div className="schedule-toolbar">
          <div className="schedule-tabs" role="group" aria-label="Schedule type">
            {types.map(([value, label]) => <button key={value} type="button" aria-pressed={type === value} className={type === value ? 'active' : ''} onClick={() => chooseType(value)}>{label}</button>)}
          </div>
          {timeZone && <select className="timezone-select" aria-label="Schedule timezone" value={timeZone} onChange={(event) => setTimeZone(event.target.value)}>
            {[...new Set([localZone, 'Asia/Makassar', 'UTC'])].map((zone) => <option key={zone} value={zone}>{zoneLabel(zone)}</option>)}
          </select>}
          <div className="view-toggle" role="group" aria-label="Schedule view"><button type="button" className={viewMode === 'week' ? 'active' : ''} aria-pressed={viewMode === 'week'} onClick={() => chooseView('week')}>Week</button><button type="button" className={viewMode === 'month' ? 'active' : ''} aria-pressed={viewMode === 'month'} onClick={() => chooseView('month')}>Month</button></div>
        </div>
        <div className="week-controls">
          <button className="period-button" type="button" aria-label={`Previous ${viewMode}`} onClick={() => { setOffset((value) => value - 1); setSelectedDate(null); }}><Arrow direction="previous" /></button>
          {viewMode === 'week' ? <div className="week-days">{weekDays.map((day) => {
            const key = inputDate(day);
            return <button key={key} type="button" className={selectedDate === key ? 'active' : ''} aria-pressed={selectedDate === key} onClick={() => setSelectedDate(key)}><span>{new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(day)}</span><strong>{day.getDate()}</strong></button>;
          })}</div> : <h3 className="month-title">{new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(range.start)}</h3>}
          <button className="period-button" type="button" aria-label={`Next ${viewMode}`} onClick={() => { setOffset((value) => value + 1); setSelectedDate(null); }}><Arrow direction="next" /></button>
        </div>
        <div className="filter-row">
          <button type="button" className={!selectedDate ? 'active' : ''} aria-pressed={!selectedDate} onClick={() => setSelectedDate(null)}>Show all</button>
          <button type="button" onClick={showToday}>Today</button>
          <select aria-label="Filter by teacher" value={teacher} onChange={(event) => setTeacher(event.target.value)}><option value="all">Teachers</option>{teachers.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select>
          <select aria-label="Filter by location" value={location} onChange={(event) => setLocation(event.target.value)}><option value="all">Locations</option>{locations.map((value) => <option key={value} value={value}>{value}</option>)}</select>
        </div>
        <div className="schedule-results" aria-busy={loading}>
          {loading && <div className="session-grid" aria-label="Loading schedule">{Array.from({ length: 4 }, (_, index) => <div className="session-card skeleton-card" key={index}><div /><span /><span /><span /></div>)}</div>}
          {!loading && error && <div className="schedule-empty" role="alert"><p>{error}</p><button type="button" className="button button-dark" onClick={() => setRetry((value) => value + 1)}>Retry</button><a href="mailto:hello@thespacebali.org" className="text-link">Email The Space Bali</a></div>}
          {!loading && !error && filtered.length === 0 && <div className="schedule-empty"><p>No sessions match these filters. Try another date or clear your filters.</p><button type="button" className="button button-dark" onClick={clearFilters}>Clear filters</button></div>}
          {!loading && !error && groups.map(([day, daySessions]) => <div className="session-day" key={day}>
            {!selectedDate && <h3>{new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', month: 'long', day: 'numeric' }).format(new Date(`${day}T12:00:00`))}</h3>}
            <div className="session-grid">{daySessions.map((session) => <SessionCard key={session.id} session={session} timeZone={timeZone} type={type} />)}</div>
          </div>)}
        </div>
        <p className="schedule-note">Booking finishes securely on Momence. Times follow your selected timezone.</p>
      </div>
    </section>
  );
}
