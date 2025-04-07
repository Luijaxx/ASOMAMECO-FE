

  import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button, Image, addToast} from "@heroui/react";
import logo from "@/assets/asomamecoLogo.png"; // Adjust the path to your logo image
import { useHref } from "react-router-dom";
import { useUser } from '@/context/UserContext.tsx';
import { Toast } from "@heroui/react";
import { useNavigate } from "react-router-dom";
export default function Header() {
  const userContext = useUser();
  // user = React.useContext(UserContext);
  const navigate = useNavigate();
  const logout = () => {
    userContext.logout();
    addToast({
      title: "Success",
      description: "Logout Successful!",
      color: "success",
    });
    navigate("/"); // Redirect to the login page after logout

  }
  
  return (
    <Navbar isBlurred isBordered className="flex flex-col fixed z-10 w-full shadow-md">
       <Link color="foreground" href="/" >
      <NavbarBrand  >
        <Image
        isZoomed
        src={logo}
        width={100}
        
        />
        <p  className="font-bold text-inherit">Asomameco</p>
      </NavbarBrand>
      </Link>
      <NavbarContent className="flex-1 flex justify-center sm:flex gap-4 " justify="center">
        <NavbarItem>
          <Link color="foreground" href="#">
            Funciones
          </Link>
        </NavbarItem>
        <NavbarItem isActive>
          <Link aria-current="page" href="#">
            Asociados
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link color="foreground" href="/">
            Acerca de
          </Link>
        </NavbarItem>
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
        {userContext?.user ? (
            <p className="font-bold text-inherit">Hola, {userContext.user.name}</p>
          ) : (
            <Link href="/login">Ingresar</Link>
          )} 
          
        </NavbarItem>
        <NavbarItem>
        {userContext?.user ? (
            <Button as={Link} color="danger" variant="flat" onPress={() => {logout();}}>
            Logout
          </Button>
          ) : (
            <Button as={Link} color="primary"  variant="flat">
            Registrarse
          </Button>
          )} 
          
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
