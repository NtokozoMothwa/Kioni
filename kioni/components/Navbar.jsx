import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-indigo-900 p-4 flex justify-around rounded-lg mb-4">
      <Link href="/" className="font-bold text-white">Dashboard</Link>
      <Link href="/scan" className="font-bold text-white">Scan</Link>
      <Link href="/reports" className="font-bold text-white">Reports</Link>
      <Link href="/settings" className="font-bold text-white">Settings</Link>
    </nav>
  );
}
