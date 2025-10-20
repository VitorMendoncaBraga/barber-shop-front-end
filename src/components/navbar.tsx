import React from "react";
import Logo from "@/assets/images/barbershop-logo-barber-shop-logo-sem-fundo.png";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Profile } from "./profile";

export function Navbar() {
  return (
    <header className="flex justify-between items-center px-5">
      <img src={Logo} alt="" width={100} height={100} />
      <div className="flex items-center gap-10">
        <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink>Link</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Profile />
      </div>
    </header>
  );
}
