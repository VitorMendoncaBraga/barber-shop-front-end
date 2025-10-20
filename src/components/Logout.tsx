import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
// Ajuste o caminho se "@/components/ui/menubar" for o correto
import { MenubarItem, MenubarShortcut } from "@/components/ui/menubar";
import { LogOut } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { logout } from "@/api/logout";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export function Logout() {

    const {mutateAsync: logoutFunction} = useMutation({
        mutationFn: logout
    })

    const navigate = useNavigate()

    async function logoutSubmit() {
        console.log("AQUI")
        try{
            await logoutFunction()
            toast.success('Logout realizado com sucesso!')
            navigate('/auth')
        }

        catch(error){
            toast.error("Erro: Erro ao realizar logout")
        }
    }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <MenubarItem
          className="w-full"
          onSelect={(e) => e.preventDefault()} // <-- ESSENCIAL
        >
          Sair
          <MenubarShortcut>
            <LogOut className="text-red-500" />
          </MenubarShortcut>
        </MenubarItem>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
          <AlertDialogDescription>
            Essa ação não poderá ser revertida.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="cursor-pointer">Cancelar</AlertDialogCancel>
          <AlertDialogAction className="bg-red-500 hover:bg-red-700 cursor-pointer" onClick={() => logoutSubmit()}>Confirmar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
