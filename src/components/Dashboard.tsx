import React from 'react';
import { formatRecordDate, isInRecentCalendarWeek } from '../utils/activityDates';
import type { Internship, Skill } from '../types';

interface DashboardProps {
  internships: Internship[];
  skills: Skill[];
}

const Dashboard: React.FC<DashboardProps> = ({ internships, skills }) => {
  const statusCounts = internships.reduce((acc, internship) => {
    acc[internship.status] = (acc[internship.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const recentSkills = skills.slice(-5).reverse();
  const totalSkills = skills.length;
  const today = new Date();
  const thisWeekSkills = skills.filter(skill => isInRecentCalendarWeek(skill.date, today)).length;
  const stats = [
    { label: 'Total applications', value: internships.length, detail: 'All recorded statuses' },
    { label: 'Skills learned', value: totalSkills, detail: 'Logged learning entries' },
    { label: 'This week', value: thisWeekSkills, detail: 'Today and the previous 6 calendar days' },
    { label: 'Interviews', value: statusCounts['Interview'] || 0, detail: 'Currently at interview stage' },
  ];

  return (
    <div className="dashboard">
      <header className="dashboard-heading">
        <h1>Dashboard</h1>
        <p>Track your career progress and skill development</p>
      </header>
      <dl className="dashboard-metrics" aria-label="Career metrics from your records">
        {stats.map(stat => (
          <div key={stat.label} className="dashboard-metric">
            <dt>{stat.label}</dt>
            <dd className="font-numeric">{stat.value}</dd>
            <dd className="metric-context">{stat.detail}</dd>
          </div>
        ))}
      </dl>
      <div className="dashboard-records">
        <section className="dashboard-pipeline" aria-labelledby="pipeline-heading">
          <div className="dashboard-section-heading">
            <h2 id="pipeline-heading">Application pipeline</h2>
            <p id="pipeline-description">Current status of all {internships.length} applications. Bars show each status as a share of the total, not conversion between stages.</p>
          </div>
          {internships.length === 0 && <p className="dashboard-empty">No applications yet. Add an application in Internships to begin tracking your pipeline.</p>}
          <table className="pipeline-table" aria-describedby="pipeline-description">
            <caption className="sr-only">Application counts and percentage of total by current status</caption>
            <thead><tr><th scope="col">Status</th><th scope="col">Applications</th><th scope="col">Share</th></tr></thead>
            <tbody>
              {['Applied', 'Shortlisted', 'Interview', 'Offer', 'Rejected'].map(status => {
                const count = statusCounts[status] || 0;
                const share = internships.length ? count / internships.length * 100 : 0;
                return (
                  <tr key={status}>
                    <th scope="row">{status}</th>
                    <td><div className="pipeline-count"><span className="pipeline-track" aria-hidden="true"><span className="pipeline-fill" style={{ width: `${share}%` }} /></span><span className="font-numeric">{count}</span></div></td>
                    <td className="font-numeric">{internships.length ? `${Math.round(share)}%` : 'N/A'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="dashboard-note">Each application appears in its current status only. Percentages are rounded.</p>
        </section>
        <section className="dashboard-recent" aria-labelledby="recent-heading">
          <div className="dashboard-section-heading"><h2 id="recent-heading">Recent skills</h2><p>Your last five added learning entries, newest addition first.</p></div>
          {recentSkills.length ? (
            <ol className="learning-list">
              {recentSkills.map(skill => (
                <li key={skill.id}>
                  <div><h3>{skill.name}</h3><p>{skill.category}</p></div>
                  <time dateTime={skill.date}>{formatRecordDate(skill.date)}</time>
                </li>
              ))}
            </ol>
          ) : <p className="dashboard-empty">No skills logged yet. Use the Skill Journal to record your learning.</p>}
          <p className="dashboard-note">{skills.length} skills logged so far. Keep building on them.</p>
        </section>
      </div>
      <section className="dashboard-guidance" aria-labelledby="guidance-heading">
        <div className="dashboard-section-heading"><h2 id="guidance-heading">Learning recommendations</h2><p>Static guidance. These suggestions are not generated from your records.</p></div>
        <dl className="guidance-list">
          <div><dt>Next skill</dt><dd>Learn React Hooks for better state management</dd></div>
          <div><dt>Career focus</dt><dd>Add more backend skills to become full-stack</dd></div>
        </dl>
      </section>
    </div>
  );
};

export default Dashboard;
