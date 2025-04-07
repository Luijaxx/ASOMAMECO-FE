import { Link } from "@heroui/link";

import { button as buttonStyles } from "@heroui/theme";

import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";

import { useUser } from '@/context/UserContext.tsx';

export default function IndexPage() {
  const user = useUser();
  return (
  
      <section className="flex flex-col items-center justify-center gap-6 py-10">
        <div className="text-center">
          <h1 className={title({ color: "violet" })}>Create Your Event</h1>
          <p className={subtitle({ class: "mt-2" })}>
        Plan and manage events effortlessly.
          </p>
        </div>

        <div className="flex gap-4">
        {user?.user ? (
            <Link
            isExternal
            className={buttonStyles({
              color: "primary",
              radius: "full",
              variant: "solid",
            })}
            href={siteConfig.links.docs}
              >
            Get Started
              </Link>
          ) : (
           <p>Login to start</p>
          )} 
          
        </div>
      </section>
 
  );
}
