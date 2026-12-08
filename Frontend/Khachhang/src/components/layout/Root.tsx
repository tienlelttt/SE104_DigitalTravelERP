import { Outlet } from 'react-router';
import Header from './Header';
import Footer from './Footer';

export default function Root() {
  return (
    <div className="customer-app min-h-screen bg-gray-50 flex flex-col max-lg:min-w-0 max-lg:overflow-x-clip">
      <Header />
      <main className="flex-grow max-lg:w-full max-lg:min-w-0">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
