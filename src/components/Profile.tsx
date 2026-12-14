import React, { useState, useEffect, useRef } from 'react';
import type { Internship, Skill, UserProfile } from '../types';

interface ProfileProps { internships: Internship[]; skills: Skill[]; }
const DEFAULT_PROFILE: UserProfile = {
  name: 'Alex Johnson', email: 'alex.johnson@email.com', phone: '+1 (555) 123-4567',
  linkedin: 'linkedin.com/in/alexjohnson', github: 'github.com/alexjohnson', careerGoal: 'Full Stack Developer',
  bio: 'Passionate computer science student with a focus on web development and software engineering. Actively seeking internship opportunities to apply my skills in real-world projects.',
  university: 'University of Technology', major: 'Computer Science', graduationYear: '2025'
};
const PROFILE_STORAGE_KEY = 'internlog-profile';
type Field = keyof UserProfile;
const fields: { key: Field; label: string; type?: string; autoComplete?: string }[] = [
  { key: 'name', label: 'Full name', autoComplete: 'name' },
  { key: 'careerGoal', label: 'Career goal' },
  { key: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { key: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { key: 'linkedin', label: 'LinkedIn' }, { key: 'github', label: 'GitHub' },
  { key: 'university', label: 'University', autoComplete: 'organization' },
  { key: 'major', label: 'Major' }, { key: 'graduationYear', label: 'Graduation year' },
  { key: 'bio', label: 'Bio' }
];
function loadStoredProfile() {
  const profile = { ...DEFAULT_PROFILE };
  for (const { key } of fields) profile[key] = '';
  const issue = 'Profile recovery required. Saving is paused. Copy any draft before leaving, back up the original profile, restore access or repair the stored data, then reload.';
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (raw === null) return { profile: { ...DEFAULT_PROFILE }, raw, issue: '' };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { profile, raw, issue };
    let damaged = !fields.some(({ key }) => key in parsed);
    for (const { key } of fields) {
      if (typeof parsed[key] === 'string') profile[key] = parsed[key];
      else if (key === 'graduationYear' && Number.isFinite(parsed[key])) profile[key] = String(parsed[key]);
      else if (key in parsed) damaged = true;
    }
    if (!damaged) {
      for (const { key } of fields) if (!(key in parsed)) profile[key] = DEFAULT_PROFILE[key];
    }
    return { profile, raw, issue: damaged ? issue : '' };
  } catch { return { profile, raw: null, issue }; }
}
function socialUrl(value: string): string | undefined {
  const text = value.trim();
  if (!text || /\s/.test(text)) return;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`);
    if (!['https:', 'http:'].includes(url.protocol) || !url.hostname.includes('.') || url.username || url.password) return;
    return url.href;
  } catch { return; }
}
const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const Profile: React.FC<ProfileProps> = ({ internships, skills }) => {
  const [loaded] = useState(loadStoredProfile);
  const [profile, setProfile] = useState<UserProfile>(loaded.profile);
  const baseline = useRef(loaded.raw);
  const [draft, setDraft] = useState<UserProfile | null>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [storageError, setStorageError] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const editRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const wasEditing = useRef(false);
  const pendingErrorFocus = useRef<Field | null>(null);
  const editing = draft !== null;
  useEffect(() => {
    if (editing) formRef.current?.querySelector<HTMLInputElement>('input')?.focus();
    else if (wasEditing.current) editRef.current?.focus();
    wasEditing.current = editing;
  }, [editing]);
  useEffect(() => {
    if (pendingErrorFocus.current) {
      formRef.current?.querySelector<HTMLInputElement>(`#profile-${pendingErrorFocus.current}`)?.focus();
      pendingErrorFocus.current = null;
    }
  }, [errors]);
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft || loaded.issue) return;
    const next: Partial<Record<Field, string>> = {};
    if (!draft.name.trim()) next.name = 'Enter your full name.';
    if (draft.email.trim() && !validEmail(draft.email)) next.email = 'Enter a valid email address, such as name@example.com.';
    for (const key of ['linkedin', 'github'] as const) {
      if (draft[key].trim() && !socialUrl(draft[key])) next[key] = 'Enter a valid web address, with or without https://.';
    }
    setErrors(next); setStorageError('');
    if (Object.keys(next).length) {
      const first = fields.find(field => next[field.key]);
      pendingErrorFocus.current = first?.key ?? null;
      return;
    }
    try {
      if (localStorage.getItem(PROFILE_STORAGE_KEY) !== baseline.current) {
        setStorageError('The stored profile changed after opening this view. Copy your draft before reloading. Nothing was saved.');
        return;
      }
      const raw = JSON.stringify(draft);
      localStorage.setItem(PROFILE_STORAGE_KEY, raw);
      baseline.current = raw;
      setProfile({ ...draft }); setDraft(null); setAnnouncement('Profile saved successfully.');
    } catch { setStorageError('Your profile could not be saved on this device. Your draft is still available; please try again.'); }
  };
  const exportData = () => {
    const blob = new Blob([JSON.stringify({ app: 'Internlog', exportedAt: new Date().toISOString(), profile, internships, skills }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = `internlog-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
  };
  const groups = skills.reduce((result, skill) => {
    (result[skill.category] ||= []).push(skill.name); return result;
  }, {} as Record<string, string[]>);
  const interviews = internships.filter(item => item.status === 'Interview').length;
  const offers = internships.filter(item => item.status === 'Offer').length;
  const metrics = [
    ['Applications', internships.length, 'All tracked applications'],
    ['Skills Learned', skills.length, 'Journal entries, including repeated skills'],
    ['Interviews', interviews, 'Currently marked Interview'],
    ['Offers', offers, 'Currently marked Offer']
  ];
  return <div className="tracker profile">
    <header className="tracker-heading"><div><h1>Profile &amp; Resume</h1><p>Your professional profile, skills and career record.</p></div>
      {!editing && <button ref={editRef} className="tracker-button tracker-primary" type="button" onClick={() => { setDraft({ ...profile }); setErrors({}); setStorageError(''); setAnnouncement(''); }}>Edit profile</button>}
    </header>
    {loaded.issue && <p role="alert" className="profile-error">{loaded.issue}</p>}
    <p className="sr-only" role="status">{announcement}</p>
    {draft ? <section className="tracker-form-section" aria-labelledby="profile-edit-title">
      <h2 id="profile-edit-title">Edit profile</h2><p>Changes are saved only when you select Save changes. Full name is required; other fields are optional.</p>
      <form ref={formRef} className="tracker-form profile-form" noValidate onSubmit={save}>
        {fields.map(({ key, label, type, autoComplete }) => <div className={`tracker-field ${key === 'bio' ? 'profile-wide' : ''}`} key={key}>
          <label htmlFor={`profile-${key}`}>{label}{key === 'name' ? ' (required)' : ''}</label>
          {key === 'bio' ? <textarea id={`profile-${key}`} rows={5} value={draft[key]} onChange={e => { setDraft({ ...draft, [key]: e.target.value }); setErrors(current => ({ ...current, [key]: undefined })); }} /> :
            <input id={`profile-${key}`} type={type || 'text'} autoComplete={autoComplete} required={key === 'name'} value={draft[key]} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `profile-${key}-error` : undefined} onChange={e => { setDraft({ ...draft, [key]: e.target.value }); setErrors(current => ({ ...current, [key]: undefined })); }} />}
          {errors[key] && <p className="profile-error" id={`profile-${key}-error`}>{errors[key]}</p>}
        </div>)}
        {Object.values(errors).some(Boolean) && <p role="alert" className="profile-wide profile-error">Please correct the highlighted fields before saving.</p>}
        {storageError && <p role="alert" className="profile-wide profile-error">{storageError}</p>}
        <div className="tracker-actions profile-wide"><button disabled={!!loaded.issue} type="submit" className="tracker-button tracker-primary">Save changes</button><button type="button" className="tracker-button" onClick={() => { setDraft(null); setErrors({}); setStorageError(''); setAnnouncement('Unsaved changes discarded.'); }}>Cancel</button></div>
      </form>
    </section> : <div className="profile-dossier">
      <section className="profile-identity" aria-labelledby="profile-name"><h2 id="profile-name">{profile.name || 'Your profile'}</h2><p className="profile-goal">{profile.careerGoal || 'Career goal not provided'}</p><p className="profile-bio">{profile.bio || 'Add a bio to introduce your experience and interests.'}</p></section>
      <section className="profile-section" aria-labelledby="profile-contact"><h2 id="profile-contact">Contact</h2><dl className="profile-register">
        <div><dt>Email</dt><dd>{validEmail(profile.email) ? <a href={`mailto:${profile.email.trim()}`}>{profile.email}</a> : profile.email || 'Not provided'}</dd></div>
        <div><dt>Phone</dt><dd>{profile.phone || 'Not provided'}</dd></div>
        {(['linkedin', 'github'] as const).map(key => <div key={key}><dt>{key === 'linkedin' ? 'LinkedIn' : 'GitHub'}</dt><dd>{socialUrl(profile[key]) ? <a href={socialUrl(profile[key])} target="_blank" rel="noopener noreferrer">{profile[key]}<span className="sr-only"> (opens in a new tab)</span></a> : profile[key] || 'Not provided'}</dd></div>)}
      </dl></section>
      <section className="profile-section profile-wide" aria-labelledby="profile-education"><h2 id="profile-education">Education</h2><dl className="profile-education">
        {(['university', 'major', 'graduationYear'] as const).map(key => <div key={key}><dt>{key === 'graduationYear' ? 'Graduation year' : key === 'university' ? 'University' : 'Major'}</dt><dd>{profile[key] || 'Not provided'}</dd></div>)}
      </dl></section>
    </div>}
    <section className="profile-section" aria-labelledby="profile-skills"><h2 id="profile-skills">Technical skills</h2><p className="tracker-muted">Your journal entries, grouped by category.</p>
      {skills.length ? <dl className="profile-skills">{Object.entries(groups).map(([category, names]) => <div key={category}><dt>{category}</dt><dd><ul>{names.map((name, index) => <li key={index}>{name}</li>)}</ul></dd></div>)}</dl> : <p className="profile-empty">Start logging skills to see your resume summary.</p>}
    </section>
    <section className="profile-section" aria-labelledby="profile-summary"><h2 id="profile-summary">Career summary</h2><p className="tracker-muted">Derived from your application tracker and skill journal, not a resume document.</p>
      <dl className="profile-metrics">{metrics.map(([label, value, description]) => <div key={label}><dt>{label}</dt><dd>{value}<p>{description}</p></dd></div>)}</dl>
      <dl className="profile-insights"><div><dt>Application Success Rate</dt><dd>{internships.length ? Math.round(interviews / internships.length * 100) : 0}%<p>Interview conversion rate: current Interview status divided by all applications, not historical interview attendance.</p></dd></div>
        <div><dt>Total Learning Time</dt><dd>{skills.reduce((total, skill) => total + (Number(skill.timeSpent) || 0), 0)} <span>hours</span><p>Hours logged across {skills.length} skills.</p></dd></div>
        <div><dt>Goal Progress</dt><dd>{Math.min(100, Math.round(skills.length / 20 * 100))}%<p>{skills.length} of 20 skills towards {profile.careerGoal || 'your career goal'}. Fixed entry target; not a career-readiness assessment.</p></dd></div>
      </dl>
    </section>
    <section className="profile-section profile-export" aria-labelledby="profile-export"><div><h2 id="profile-export">Export your data</h2><p>Download your saved profile, applications and skills as JSON. This is a data export, not a resume document.</p>{editing && <p className="tracker-muted">Unsaved profile changes are not included.</p>}</div><button type="button" className="tracker-button" onClick={exportData}>Export data (JSON)</button></section>
  </div>;
};
export default Profile;
