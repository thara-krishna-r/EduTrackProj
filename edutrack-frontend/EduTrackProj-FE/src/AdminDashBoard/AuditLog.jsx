import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/AuditLog.css";

const AuditLog = () => {
const [auditLogs, setAuditLogs] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
fetchAuditLogs();
}, []);

const fetchAuditLogs = async () => {
try {
const response = await ApiService.getAuditLogs();
setAuditLogs(response.data);
} catch (error) {
console.error("Error fetching audit logs:", error);
} finally {
setLoading(false);
}
};

return ( <div className="audit-page"> <Sidebar />

```
  <div className="audit-content">
    <Header title="Audit Log" />

    <div className="audit-container">
      <h2>Audit Log History</h2>
      <p>
        View all audited changes performed across the system.
      </p>

      {loading ? (
        <p>Loading audit logs...</p>
      ) : (
        <div className="table-wrapper">
          <table className="audit-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Action</th>
                <th>Table</th>
                <th>Record ID</th>
                <th>Old Value</th>
                <th>New Value</th>
                <th>Timestamp</th>
              </tr>
            </thead>

            <tbody>
              {auditLogs.length > 0 ? (
                auditLogs.map((log) => (
                  <tr key={log.auditId}>
                    <td>{log.auditId}</td>

                    <td>
                      {log.user
                        ? `${log.user.firstname} ${log.user.lastname}`
                        : "N/A"}
                    </td>

                    <td>{log.actionType}</td>

                    <td>{log.tableName}</td>

                    <td>{log.recordId}</td>

                    <td>{log.oldValue || "-"}</td>

                    <td>{log.newValue || "-"}</td>

                    <td>
                      {log.timeStamp
                        ? new Date(log.timeStamp).toLocaleString()
                        : "-"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-data">
                    No audit logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
</div>

);
};

export default AuditLog;
