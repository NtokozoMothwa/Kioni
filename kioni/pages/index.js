import DashboardLayout from "../components/DashboardLayout";
import ScanCard from "../components/ScanCard";

export default function Home() {
  const dummyScans = [
    { title: "Website Scan", status: "Safe", riskScore: 12 },
    { title: "Server Scan", status: "Warning", riskScore: 45 },
    { title: "Email Scan", status: "Safe", riskScore: 8 },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dummyScans.map((scan, index) => (
          <ScanCard
            key={index}
            title={scan.title}
            status={scan.status}
            riskScore={scan.riskScore}
          />
        ))}
      </div>
    </DashboardLayout>
  );
}
