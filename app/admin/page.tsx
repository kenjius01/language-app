import { getAdminAccess } from '@/lib/admin';

import { AdminAccessDenied } from './access-denied';
import App from './client-app';

const AdminPage = async () => {
  const access = await getAdminAccess();
  if (!access.allowed) return <AdminAccessDenied reason={access.reason} />;

  return <App />;
};

export default AdminPage;
