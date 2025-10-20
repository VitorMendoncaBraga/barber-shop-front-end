import { CircleUserRound } from "lucide-react";

import React, { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";

import { Skeleton } from "@/components/ui/skeleton"

import { EditProfile } from "./EditProfile";
import { Logout } from "./Logout";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "@/api/get-profile";


export function Profile() {
  const [isOpen, setIsOpen] = useState(false);

  const {data: userProfile, isLoading} = useQuery({
    queryKey: ['me'],
    queryFn: getProfile
  })



  return (
    <div className="flex flex-col gap-2">
      
      <Menubar >
        <Sheet>
          <MenubarMenu >
            <MenubarTrigger>
              <CircleUserRound onClick={() => setIsOpen(!isOpen)} />
            </MenubarTrigger>
            <MenubarContent >
              <MenubarItem>
                {
                  isLoading ? <Skeleton className="h-5 w-full" /> : <p className="font-bold">Olá, {userProfile?.user.name}</p>
                }
              </MenubarItem>
              <SheetTrigger className="w-full">
                <MenubarItem>Editar perfil</MenubarItem>
              </SheetTrigger>
              <MenubarSeparator />

             <Logout />
            </MenubarContent>
          </MenubarMenu>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Editar perfil</SheetTitle>
              <SheetDescription>
                Faça as alterações do seu perfil aqui. Clique em salvar quando
                terminar.
              </SheetDescription>
            </SheetHeader>
            <div className="p-5 h-full">
              <EditProfile />
            </div>
          </SheetContent>
        </Sheet>
      </Menubar>
    </div>
  );
}
