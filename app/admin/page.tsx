import { redirect } from 'next/navigation';

import { isAdmin } from '@/lib/admin';
import { ROUTES } from '@/lib/routes';

import App from './client-app';

const AdminPage = async () => {
  if (!(await isAdmin())) {
    redirect(ROUTES.HOME);
  }

  return <App />;
};

export default AdminPage;
