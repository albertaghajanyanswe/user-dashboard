import { Header } from '@/components/custom/Header';
import { UsersListPage } from '@/pages/UsersListPage';
import { Footer } from '@/components/custom/Footer';

export default function App() {
  return (
    <div className='min-h-screen bg-dark-1'>
      <Header />
      <UsersListPage />
      <Footer />
    </div>
  );
}
