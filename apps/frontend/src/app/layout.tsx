import { Navbar } from '@/components/Navbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-16 px-4 py-8">{children}</main>
    </div>
  );
}