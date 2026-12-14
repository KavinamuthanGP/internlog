import { useState, useEffect, useRef } from 'react';
import SplashScreen from './components/SplashScreen';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import InternshipTracker from './components/InternshipTracker';
import SkillJournal from './components/SkillJournal';
import Profile from './components/Profile';
import type { Internship, Skill } from './types';
import { readStoredList, persistStoredList, isInternship, isSkill } from './utils/storage';
import type { StoredList } from './utils/storage';

const STORAGE_KEYS = {
  internships: 'internlog-internships',
  skills: 'internlog-skills',
  profile: 'internlog-profile',
} as const;

const LEGACY_KEYS = {
  internships: 'careertrack-internships',
  skills: 'careertrack-skills',
} as const;

function availableId(records: { id: string }[]): string {
  let candidate = Date.now();
  while (records.some(record => record.id === String(candidate))) candidate++;
  return String(candidate);
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  const [internships, setInternships] = useState<Internship[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);

  const [storageReady, setStorageReady] = useState(false);
  const initialized = useRef(false);
  const internshipStorage = useRef<StoredList<Internship> | null>(null);
  const skillStorage = useRef<StoredList<Skill> | null>(null);
  const [storageIssues, setStorageIssues] = useState({ internships: '', skills: '' });

  // Hydrate once per mount; StrictMode may replay this effect before committing state.
  useEffect(() => {
    if (initialized.current) return;

    const applications = readStoredList(STORAGE_KEYS.internships, LEGACY_KEYS.internships, isInternship);
    const learning = readStoredList(STORAGE_KEYS.skills, LEGACY_KEYS.skills, isSkill);
    internshipStorage.current = applications;
    skillStorage.current = learning;
    setStorageIssues({ internships: applications.issue, skills: learning.issue });

    if (applications.missing) {
      // Sample data for demonstration
      setInternships([
        {
          id: '1',
          company: 'TechCorp',
          role: 'Frontend Developer Intern',
          location: 'San Francisco, CA',
          applicationDate: '2024-01-15',
          status: 'Interview',
          notes: 'Technical interview scheduled for next week',
          companyWebsite: 'https://techcorp.com'
        },
        {
          id: '2',
          company: 'StartupXYZ',
          role: 'Full Stack Intern',
          location: 'Remote',
          applicationDate: '2024-01-10',
          status: 'Shortlisted',
          notes: 'Reached out for code challenge',
          companyWebsite: 'https://startupxyz.com'
        }
      ]);
    } else {
      setInternships(applications.records);
    }

    if (learning.missing) {
      // Sample skills data
      setSkills([
        {
          id: '1',
          name: 'React.js',
          category: 'Frontend',
          date: '2024-01-20',
          proficiency: 4,
          notes: 'Learned hooks, context API, and component lifecycle',
          timeSpent: 8
        },
        {
          id: '2',
          name: 'TypeScript',
          category: 'Frontend',
          date: '2024-01-18',
          proficiency: 3,
          notes: 'Types, interfaces, and generic programming',
          timeSpent: 6
        },
        {
          id: '3',
          name: 'Node.js',
          category: 'Backend',
          date: '2024-01-15',
          proficiency: 3,
          notes: 'Express.js, middleware, and REST API development',
          timeSpent: 5
        }
      ]);
    } else {
      setSkills(learning.records);
    }
    initialized.current = true;
    setStorageReady(true);
  }, []);

  // Persist only committed, hydrated state. Never write the initial placeholder arrays.
  useEffect(() => {
    if (!storageReady) return;
    if (!internshipStorage.current) return;
    const issue = persistStoredList(STORAGE_KEYS.internships, internships, internshipStorage.current);
    if (issue) setStorageIssues(current => ({ ...current, internships: issue }));
  }, [internships, storageReady]);

  useEffect(() => {
    if (!storageReady) return;
    if (!skillStorage.current) return;
    const issue = persistStoredList(STORAGE_KEYS.skills, skills, skillStorage.current);
    if (issue) setStorageIssues(current => ({ ...current, skills: issue }));
  }, [skills, storageReady]);

  const addInternship = (internshipData: Omit<Internship, 'id'>) => {
    setInternships(records => [...records, { ...internshipData, id: availableId(records) }]);
  };

  const updateInternship = (id: string, updates: Partial<Internship>) => {
    setInternships(internships.map(internship =>
      internship.id === id ? { ...internship, ...updates } : internship
    ));
  };

  const deleteInternship = (id: string) => {
    setInternships(internships.filter(internship => internship.id !== id));
  };

  const addSkill = (skillData: Omit<Skill, 'id'>) => {
    setSkills(records => [...records, { ...skillData, id: availableId(records) }]);
  };

  const deleteSkill = (id: string) => {
    setSkills(skills.filter(skill => skill.id !== id));
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard internships={internships} skills={skills} />;
      case 'internships':
        return (
          <InternshipTracker
            internships={internships}
            onAddInternship={addInternship}
            onUpdateInternship={updateInternship}
            onDeleteInternship={deleteInternship}
          />
        );
      case 'skills':
        return (
          <SkillJournal
            skills={skills}
            onAddSkill={addSkill}
            onDeleteSkill={deleteSkill}
          />
        );
      case 'profile':
        return <Profile internships={internships} skills={skills} />;
      default:
        return <Dashboard internships={internships} skills={skills} />;
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {(storageIssues.internships || storageIssues.skills) && (
        <section role="alert" aria-label="Storage warning" className="tracker-form-section mb-8">
          <h2 className="font-semibold">Some changes will not persist</h2>
          {storageIssues.internships && <p>Internships: {storageIssues.internships}</p>}
          {storageIssues.skills && <p>Skills: {storageIssues.skills}</p>}
          <p>You can continue working in this tab. Export your current data from Profile before reloading. The export includes only loaded records and current changes, not unreadable records. Back up the original browser storage before repairing it; restore storage access or repair the affected data, then reload. No automatic reset is performed.</p>
        </section>
      )}
      {renderCurrentView()}
    </Layout>
  );
}

export default App;
