import { Link } from '@heroui/link';

import { button as buttonStyles } from '@heroui/theme';

import { siteConfig } from '@/config/site';
import { title, subtitle } from '@/components/primitives';
import { Image } from '@heroui/react';
import { useUser } from '@/context/UserContext.tsx';
import event from '@/assets/Event.png';
import process from '@/assets/Process.png';
import invite from '@/assets/Users.png';
export default function IndexPage() {
  const user = useUser();
  return (
    <section className="pt-11 flex flex-col items-center justify-center gap-6 py-10">
      <div className="flex gap-4">
        {/* {user?.user ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h2 className={title({ color: "violet" })}>Organiza Eventos</h2>
                <p className={subtitle({ class: "mt-2" })}>
                  Crea y administra eventos de manera sencilla y eficiente.
                </p>
              </div>
              <div className="text-center">
                <h2 className={title({ color: "violet" })}>Invita Participantes</h2>
                <p className={subtitle({ class: "mt-2" })}>
                  Envía invitaciones personalizadas y gestiona la asistencia.
                </p>
              </div>
              <div className="text-center">
                <h2 className={title({ color: "violet" })}>Disfruta el Proceso</h2>
                <p className={subtitle({ class: "mt-2" })}>
                  Deja que nuestra plataforma haga el trabajo pesado por ti.
                </p>
              </div>
            </div>
          ) : (
           <p>Login to start</p>
          )}  */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 bg-white shadow-md rounded-lg text-center ">
            {/* Example SVG: <svg className="w-12 h-12 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m9-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> */}
            <h2 className={title({ color: 'violet' })}>Organiza Eventos</h2>
            <p className={subtitle({ class: 'mt-2' })}>
              Crea y administra eventos de manera sencilla y eficiente.
            </p>
            <Image
              isBlurred
              alt="HeroUI Album Cover"
              className="item-center m-20"
              src={event}
              width={240}
            />
          </div>
          <div className="p-8 bg-white shadow-md rounded-lg text-center">
            {/* Example SVG: <svg className="w-12 h-12 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12v4m0 0v4m0-4h4m-4 0H8" /></svg> */}
            <h2 className={title({ color: 'violet' })}>Invita Participantes</h2>
            <p className={subtitle({ class: 'mt-2' })}>
              Envía invitaciones personalizadas y gestiona la asistencia.
            </p>
            <Image
              isBlurred
              alt="HeroUI Album Cover"
              className="item-center m-20"
              src={invite}
              width={240}
            />
          </div>
          <div className="p-8 bg-white shadow-md rounded-lg text-center justify-center items-center">
            {/* Example SVG: <svg className="w-12 h-12 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-3-3v6m9-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> */}
            <h2 className={title({ color: 'violet' })}>Disfruta el Proceso</h2>
            <p className={subtitle({ class: 'mt-2' })}>
              Deja que nuestra plataforma haga el trabajo pesado por ti.
            </p>
            <Image
              isBlurred
              
              alt="HeroUI Album Cover"
              className="item-center m-20"
              src={process}
              width={240}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
