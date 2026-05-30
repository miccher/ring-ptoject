import dynamic from 'next/dynamic';

// Admin panel loaded client-side only (no SSR needed)
const AdminPanel = dynamic(() => import('../components/admin/AdminPanel'), { ssr: false });

export default function AdminPage() {
  return <AdminPanel />;
}
