import DashboardLayout from "../components/DashboardLayout";
import ScanChart from "../components/ScanChart";
import RemediationCard from "../components/RemediationCard";

export default function Home() {
  const aiIssues = [
    { issue: "Open Ports Detected", suggestion: "Close unused ports and enable firewall", severity: "High" },
    { issue: "Outdated SSL", suggestion: "Renew SSL certificate", severity: "Medium" },
    { issue: "Weak Password Policy", suggestion: "Enforce strong password rules", severity: "Low" },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <ScanChart scanName="Website Risk Score" />
        <ScanChart scanName="Server Risk Score" />
      </div>

      <h2 className="text-2xl font-bold mb-4">AI-Powered Remediation Suggestions</h2>
      <div className="space-y-4">
        {aiIssues.map((issue, idx) => (
          <RemediationCard
            key={idx}
            issue={issue.issue}
            suggestion={issue.suggestion}
            severity={issue.severity}
          />
        ))}
      </div>
    </DashboardLayout>
  );
}
