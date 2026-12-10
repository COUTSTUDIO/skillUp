import React from 'react';
import StatCard from '../components/StatCard';
import { IconUsers, IconGraduate, IconChalkboard, IconMail } from '../components/icons';

const DashboardPage = ({ onNavigate, records }) => {
  const pendingDemoRequests = records.visitors.filter(
    (visitor) => visitor.demoClassUsed && !visitor.demoClassTaken
  ).length;

  return (
    <>
      <div className="admin-page-head">
        <div>
          <div className="admin-page-head__crumb">Overview</div>
          <h1 className="admin-page-head__title">Welcome back</h1>
          <p className="admin-page-head__subtitle">A quick look at who&rsquo;s on SkillUp right now.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-3 xl:gap-5">
        <StatCard
          icon={IconUsers}
          label="Visitors"
          value={records.visitors.length}
          meta="Tracked visitors"
          onClick={() => onNavigate('visitors')}
        />
        <StatCard
          icon={IconGraduate}
          label="Students"
          value={records.students.length}
          meta="Registered students"
          onClick={() => onNavigate('students')}
        />
        <StatCard
          icon={IconChalkboard}
          label="Instructors"
          value={records.instructors.length}
          meta="Registered instructors"
          onClick={() => onNavigate('instructors')}
        />
        <StatCard
          icon={IconMail}
          label="Pending demo classes"
          value={pendingDemoRequests}
          meta="Visitors waiting for a demo"
          actionLabel="Review"
          onClick={() => onNavigate('demo-requests')}
        />
      </div>
    </>
  );
};

export default DashboardPage;
