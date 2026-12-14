import { formatRecordDate, localDateValue } from '../utils/activityDates';
import React, { useEffect, useRef, useState } from 'react';
import { Check, Clock, FileText, Star, X } from 'lucide-react';
import type { Internship } from '../types';

interface InternshipTrackerProps {
  internships: Internship[];
  onAddInternship: (internship: Omit<Internship, 'id'>) => void;
  onUpdateInternship: (id: string, updates: Partial<Internship>) => void;
  onDeleteInternship: (id: string) => void;
}

const statuses: Internship['status'][] = ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Rejected'];
const statusIcons = { Applied: FileText, Shortlisted: Star, Interview: Clock, Offer: Check, Rejected: X };
const emptyForm = () => ({ company: '', role: '', location: '', applicationDate: localDateValue(), status: 'Applied' as Internship['status'], notes: '', companyWebsite: '' });

const InternshipTracker: React.FC<InternshipTrackerProps> = ({ internships, onAddInternship, onUpdateInternship, onDeleteInternship }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingInternship, setDeletingInternship] = useState<Internship | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [announcement, setAnnouncement] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const formReturnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (showForm) companyRef.current?.focus();
  }, [showForm, editingId]);

  useEffect(() => {
    if (!deletingInternship) return;
    const dialog = dialogRef.current;
    const fallbackFocus = addRef.current;
    dialog?.showModal();
    cancelRef.current?.focus();
    return () => {
      dialog?.close();
      const target = returnFocus.current;
      if (target?.isConnected) target.focus();
      else fallbackFocus?.focus();
    };
  }, [deletingInternship]);

  const containDialogFocus = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Tab') return;
    const dialog = event.currentTarget;
    const controls = Array.from(dialog.querySelectorAll<HTMLElement>(
      'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]',
    )).filter(element => element.tabIndex >= 0 && !element.matches(':disabled') &&
      !element.closest('[inert]') && element.getClientRects().length > 0 &&
      getComputedStyle(element).visibility === 'visible');
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!first || !last) {
      event.preventDefault();
      dialog.focus();
    } else if (event.shiftKey && (document.activeElement === first || !controls.includes(document.activeElement as HTMLElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !controls.includes(document.activeElement as HTMLElement))) {
      event.preventDefault();
      first.focus();
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm());
    const target = formReturnFocus.current;
    if (target?.isConnected) target.focus();
    else addRef.current?.focus();
  };
  const openAdd = () => {
    formReturnFocus.current = document.activeElement as HTMLElement;
    setEditingId(null);
    setFormData(emptyForm());
    setShowForm(true);
    companyRef.current?.focus();
  };
  const startEdit = (internship: Internship) => {
    formReturnFocus.current = document.activeElement as HTMLElement;
    setFormData({ company: internship.company, role: internship.role, location: internship.location, applicationDate: internship.applicationDate, status: internship.status, notes: internship.notes, companyWebsite: internship.companyWebsite || '' });
    setEditingId(internship.id);
    setShowForm(true);
    companyRef.current?.focus();
  };
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (editingId) onUpdateInternship(editingId, formData);
    else onAddInternship(formData);
    setAnnouncement(`${formData.company} application ${editingId ? 'updated' : 'added'}.`);
    closeForm();
  };

  return (
    <div className="tracker">
      <header className="tracker-heading">
        <div><h1>Internship Tracker</h1><p>Manage your internship applications and track progress</p></div>
        <button ref={addRef} type="button" className="tracker-button tracker-primary" onClick={openAdd}>Add Application</button>
      </header>
      <p className="sr-only" role="status">{announcement}</p>
      {showForm && (
        <section className="tracker-form-section" aria-labelledby="application-form-title">
          <h2 id="application-form-title">{editingId ? 'Edit Application' : 'Add New Application'}</h2>
          <p className="tracker-muted">Company, role, location and application date are required.</p>
          <form className="tracker-form" onSubmit={handleSubmit}>
            {(['company', 'role', 'location', 'applicationDate', 'companyWebsite'] as const).map(field => (
              <div className="tracker-field" key={field}>
                <label htmlFor={`application-${field}`}>{({ company: 'Company', role: 'Role', location: 'Location', applicationDate: 'Application date', companyWebsite: 'Company website (optional)' })[field]}</label>
                <input ref={field === 'company' ? companyRef : undefined} id={`application-${field}`} name={field} type={field === 'applicationDate' ? 'date' : field === 'companyWebsite' ? 'url' : 'text'} value={formData[field]} onChange={event => setFormData({ ...formData, [field]: event.target.value })} required={field !== 'companyWebsite'} placeholder={field === 'companyWebsite' ? 'https://company.com' : undefined} />
              </div>
            ))}
            <div className="tracker-field"><label htmlFor="application-status">Status</label><select id="application-status" name="status" value={formData.status} onChange={event => setFormData({ ...formData, status: event.target.value as Internship['status'] })}>{statuses.map(status => <option key={status}>{status}</option>)}</select></div>
            <div className="tracker-field tracker-form-wide"><label htmlFor="application-notes">Notes (optional)</label><textarea id="application-notes" name="notes" rows={3} value={formData.notes} onChange={event => setFormData({ ...formData, notes: event.target.value })} placeholder="Interview feedback, requirements, etc." /></div>
            <div className="tracker-actions tracker-form-wide"><button className="tracker-button tracker-primary" type="submit">{editingId ? 'Update' : 'Add'} Application</button><button className="tracker-button" type="button" onClick={closeForm}>Cancel</button></div>
          </form>
        </section>
      )}
      <section aria-label="Application register">
        <div className="tracker-register-heading"><h2>Applications</h2><span className="font-numeric">{internships.length} total</span></div>
        <div className="tracker-column-head" aria-hidden="true"><span>Company and role</span><span>Application date</span><span>Status</span><span>Actions</span></div>
        <ol className="tracker-register">
          {internships.map(internship => {
            const StatusIcon = statusIcons[internship.status];
            const final = internship.status === 'Offer' || internship.status === 'Rejected';
            return (
              <li key={internship.id} className="tracker-record">
                <div className="tracker-identity"><h3>{internship.company}</h3><p>{internship.role}</p><p className="tracker-muted">{internship.location}</p>{internship.companyWebsite && <a href={internship.companyWebsite} target="_blank" rel="noopener noreferrer">Company Website<span className="sr-only"> for {internship.company} (opens in a new tab)</span></a>}</div>
                <div><span className="tracker-mobile-label">Application date</span><time className="tracker-date" dateTime={internship.applicationDate}>{formatRecordDate(internship.applicationDate)}</time></div>
                <div><span className="tracker-mobile-label">Status</span><span className="tracker-status" data-status={internship.status}><StatusIcon size={16} aria-hidden="true" />{internship.status}</span></div>
                <div className="tracker-actions tracker-record-actions">
                  <button type="button" className="tracker-button" aria-label={`Edit ${internship.company} application`} onClick={() => startEdit(internship)}>Edit</button>
                  <button type="button" className="tracker-button tracker-delete" aria-label={`Delete ${internship.company} application`} onClick={event => { returnFocus.current = event.currentTarget; setDeletingInternship(internship); }}>Delete</button>
                  <button type="button" className="tracker-button tracker-forward" disabled={final} aria-label={final ? `${internship.company}: final status` : `Move ${internship.company} forward`} onClick={() => { const order: Internship['status'][] = ['Applied', 'Shortlisted', 'Interview', 'Offer']; const index = order.indexOf(internship.status); if (index < order.length - 1) { onUpdateInternship(internship.id, { status: order[index + 1] }); setAnnouncement(`${internship.company} moved to ${order[index + 1]}.`); } }}>{final ? 'Final' : 'Move Forward'}</button>
                </div>
                {internship.notes && <div className="tracker-notes"><span className="tracker-muted">Notes</span><p>{internship.notes}</p></div>}
              </li>
            );
          })}
        </ol>
        {internships.length === 0 && <div className="tracker-empty"><h2>No applications yet</h2><p>Start tracking your internship applications to monitor your progress</p><button type="button" className="tracker-button tracker-primary" onClick={openAdd}>Add Your First Application</button></div>}
      </section>
      <dialog tabIndex={-1} onKeyDown={containDialogFocus} ref={dialogRef} className="tracker-dialog" aria-labelledby="delete-title" aria-describedby="delete-description" onCancel={event => { event.preventDefault(); setDeletingInternship(null); }} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setDeletingInternship(null); } }}>
        <h2 id="delete-title">Delete Application</h2>
        <p id="delete-description">Delete your {deletingInternship?.role} application at {deletingInternship?.company}? This cannot be undone.</p>
        <div className="tracker-actions"><button ref={cancelRef} type="button" className="tracker-button" onClick={() => setDeletingInternship(null)}>Cancel</button><button type="button" className="tracker-button tracker-danger" onClick={() => { if (deletingInternship) { onDeleteInternship(deletingInternship.id); setAnnouncement(`${deletingInternship.company} application deleted.`); setDeletingInternship(null); } }}>Delete</button></div>
      </dialog>
    </div>
  );
};

export default InternshipTracker;
