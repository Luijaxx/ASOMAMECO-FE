import Header from './header';
import Footer from './footer';

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col h-screen w-screen">
      <Header />
      <main className="container mx-auto  px-6 flex-grow pt-16 bg-cover bg-center bg-no-repeat">
        {children}
      </main>
      <Footer />
    </div>
  );
}
