import React, { useEffect, useState } from 'react';
import ApiService from '../services/ApiService';

const ActivityLog = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    ApiService.getActivityLogs()
      .then(res => setLogs(res.data || []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="admin-page">
      <h2>Activity Log</h2>
      <table className="users-table">
        <thead>
          <tr><th>ID</th><th>User</th><th>Action</th><th>Target</th><th>Desc</th><th>Time</th></tr>
        </thead>
        <tbody>
          {logs.map(l => (
            <tr key={l.activityId}>
              <td>{l.activityId}</td>
              <td>{l.user?.email || l.user?.username || '—'}</td>
              <td>{l.actionType}</td>
              <td>{l.targetId}</td>
              <td>{l.actionDescription}</td>
              <td>{new Date(l.timeStamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ActivityLog;
