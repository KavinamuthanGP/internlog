import { formatRecordDate, localDateValue, recordSortTime } from '../utils/activityDates';
import React, { useEffect, useRef, useState } from 'react';
import type { Skill, SkillCategory } from '../types';

interface SkillJournalProps {
  skills: Skill[];
  onAddSkill: (skill: Omit<Skill, 'id'>) => void;
  onDeleteSkill: (id: string) => void;
}

const SkillJournal: React.FC<SkillJournalProps> = ({ skills, onAddSkill, onDeleteSkill }) => {
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [deletingSkill, setDeletingSkill] = useState<Skill | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Frontend' as SkillCategory,
    date: localDateValue(),
    proficiency: 3,
    notes: '',
    timeSpent: 2
  });

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Design', 'Other'];


  const filteredSkills = selectedCategory === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

  const sortedSkills = [...filteredSkills].sort((a, b) => 
    recordSortTime(b.date) - recordSortTime(a.date)
  );

  // Static guidance selected by existing category/name rules
  const getRecommendations = () => {
    const skillsByCategory = skills.reduce((acc, skill) => {
      acc[skill.category] = (acc[skill.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const recommendations = [];
    
    if (skillsByCategory.Frontend > 2 && !skillsByCategory.Backend) {
      recommendations.push({
        skill: 'Node.js & Express',
        reason: 'Complete your full-stack journey',
        priority: 'High'
      });
    }
    
    if (skillsByCategory.Frontend && !skills.some(s => s.name.toLowerCase().includes('testing'))) {
      recommendations.push({
        skill: 'Jest & Testing',
        reason: 'Essential for production code',
        priority: 'Medium'
      });
    }
    
    if (skills.length > 5 && !skillsByCategory.DevOps) {
      recommendations.push({
        skill: 'Docker & Deployment',
        reason: 'Deploy your applications',
        priority: 'Medium'
      });
    }

    return recommendations.slice(0, 3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddSkill(formData);
    draftEdited.current = false;
    setFormData({
      name: '',
      category: 'Frontend',
      date: localDateValue(),
      proficiency: 3,
      notes: '',
      timeSpent: 2
    });
    setShowForm(false);
    addRef.current?.focus();
  };

  const recommendations = getRecommendations();

  const addRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  useEffect(() => { if (showForm) nameRef.current?.focus(); }, [showForm]);
  useEffect(() => {
    if (!deletingSkill) return;
    const dialog = dialogRef.current;
    const fallback = addRef.current;
    dialog?.showModal(); cancelRef.current?.focus();
    return () => { dialog?.close(); if (triggerRef.current?.isConnected) triggerRef.current.focus(); else fallback?.focus(); };
  }, [deletingSkill]);
  const draftEdited = useRef(false);
  const openForm = () => {
    if (!draftEdited.current) setFormData(current => ({ ...current, date: localDateValue() }));
    setShowForm(true);
  };
  const closeForm = () => { setShowForm(false); addRef.current?.focus(); };
  return (
    <div className="journal tracker">
      <header className="tracker-heading"><div><h1>Skill Journal</h1><p>Track your daily learning and skill development</p></div><button ref={addRef} type="button" className="tracker-button tracker-primary" onClick={showForm ? closeForm : openForm}>Log Skill</button></header>
      {showForm && <section className="tracker-form-section" aria-labelledby="journal-form-title"><h2 id="journal-form-title">Log New Skill</h2><p className="tracker-muted">Name, date and time spent are required.</p><form className="tracker-form" onChange={() => { draftEdited.current = true; }} onSubmit={handleSubmit}>
        <div className="tracker-field"><label htmlFor="skill-name">Skill name</label><input id="skill-name" ref={nameRef} value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required placeholder="e.g., React Hooks, Python Pandas" /></div>
        <div className="tracker-field"><label htmlFor="skill-category">Category</label><select id="skill-category" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value as SkillCategory })}>{categories.slice(1).map(cat => <option key={cat}>{cat}</option>)}</select></div>
        <div className="tracker-field"><label htmlFor="skill-date">Date learned</label><input id="skill-date" type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required /></div>
        <div className="tracker-field"><label htmlFor="skill-time">Time spent (hours)</label><input id="skill-time" type="number" min="0.5" step="0.5" value={formData.timeSpent} onChange={e => setFormData({ ...formData, timeSpent: parseFloat(e.target.value) })} required /></div>
        <div className="tracker-field tracker-form-wide"><label htmlFor="skill-level">Proficiency level: {formData.proficiency}/5</label><input id="skill-level" type="range" min="1" max="5" value={formData.proficiency} aria-valuetext={`Level ${formData.proficiency} of 5, from beginner to expert`} onChange={e => setFormData({ ...formData, proficiency: parseInt(e.target.value) })} /><p className="tracker-muted">1: Beginner. 5: Expert.</p></div>
        <div className="tracker-field tracker-form-wide"><label htmlFor="skill-notes">Notes (optional)</label><textarea id="skill-notes" rows={3} value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} placeholder="What did you learn? Key takeaways, resources used..." /></div>
        <div className="tracker-actions tracker-form-wide"><button className="tracker-button tracker-primary" type="submit">Log Skill</button><button className="tracker-button" type="button" onClick={closeForm}>Cancel</button></div>
      </form></section>}
      <section aria-labelledby="journal-entries-title"><h2 id="journal-entries-title" className="sr-only">Learning entries</h2><div className="journal-filters" role="group" aria-label="Filter skills by category">{categories.map(category => <button key={category} type="button" className="tracker-button" aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>{category}{category !== 'All' && <span className="font-numeric">{skills.filter(s => s.category === category).length}</span>}</button>)}</div>
        <p className="journal-summary" role="status">{sortedSkills.length} {selectedCategory === 'All' ? 'entries' : `${selectedCategory} entries`}. Latest learning date first.</p>
        <ol className="journal-entries">{sortedSkills.map(skill => <li key={skill.id} className="journal-entry"><div className="journal-entry-head"><div><h3>{skill.name}</h3><p className="tracker-muted">{skill.category}</p></div><button type="button" className="tracker-button tracker-delete" aria-label={`Delete ${skill.name} entry`} onClick={e => { triggerRef.current = e.currentTarget; setDeletingSkill(skill); }}>Delete</button></div><dl className="journal-facts"><div><dt>Date learned</dt><dd><time dateTime={skill.date}>{formatRecordDate(skill.date)}</time></dd></div><div><dt>Proficiency</dt><dd>Level {skill.proficiency}/5</dd></div><div><dt>Time invested</dt><dd>{skill.timeSpent} hours</dd></div></dl>{skill.notes && <p className="journal-notes">{skill.notes}</p>}</li>)}</ol>
        {sortedSkills.length === 0 && <div className="tracker-empty"><h3>{skills.length ? `No ${selectedCategory} entries yet` : 'No skills logged yet'}</h3><p>Start logging your daily learning to track your progress</p><button type="button" className="tracker-button tracker-primary" onClick={openForm}>Log Your First Skill</button></div>}
      </section>
      {recommendations.length > 0 && <section className="journal-guidance" aria-labelledby="journal-guidance-title"><h2 id="journal-guidance-title">Learning Suggestions</h2><p className="tracker-muted">Static guidance selected by fixed rules using your logged skills. These suggestions are not AI-generated.</p><ul>{recommendations.map(rec => <li key={rec.skill}><h3>{rec.skill}</h3><p>{rec.reason}</p><p className="tracker-muted">{rec.priority} Priority</p></li>)}</ul></section>}
      <dialog onKeyDown={e => { if (e.key === 'Tab') { const buttons = e.currentTarget.querySelectorAll<HTMLButtonElement>('button'); const first = buttons[0]; const last = buttons[buttons.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } } }} ref={dialogRef} className="tracker-dialog" aria-labelledby="skill-delete-title" aria-describedby="skill-delete-description" onCancel={e => { e.preventDefault(); setDeletingSkill(null); }} onClick={e => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) setDeletingSkill(null); } }}><h2 id="skill-delete-title">Delete Skill Entry</h2><p id="skill-delete-description">Delete the {deletingSkill?.name} entry? This cannot be undone.</p><div className="tracker-actions"><button type="button" ref={cancelRef} className="tracker-button" onClick={() => setDeletingSkill(null)}>Cancel</button><button type="button" className="tracker-button tracker-danger" onClick={() => { if (deletingSkill) onDeleteSkill(deletingSkill.id); setDeletingSkill(null); }}>Delete</button></div></dialog>
    </div>
  );
};
export default SkillJournal;
