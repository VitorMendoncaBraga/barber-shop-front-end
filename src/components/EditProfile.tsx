import React from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./ui/button";
import { SheetClose } from "./ui/sheet";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "@/api/get-profile";


const editProfileFormSchema = z.object({
  name: z.string().nonoptional(),
  email: z.email().nonoptional(),
  phone: z.string().nonoptional(),
});

type EditProfileFormType = z.infer<typeof editProfileFormSchema>;

export function EditProfile() {

   const {data: userProfile } = useQuery({
    queryKey: ['me'],
    queryFn: getProfile
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EditProfileFormType>({
    resolver: zodResolver(editProfileFormSchema),
    defaultValues: {
      email: userProfile?.user.email ?? "",
      name: userProfile?.user.name ?? "",
      phone: userProfile?.user.phone ?? ""
    }
  });

 
 
  async function formSubmit(data: EditProfileFormType) {
    console.log(data);
  }

  return (
    <form
      onSubmit={handleSubmit(formSubmit)}
      className="flex flex-col justify-between h-full"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label>Nome</Label>
          <Input className="" {...register("name")} required />
          {errors.email && <span className="text-red-700">Nome inválido</span>}
        </div>

        <div className="flex flex-col gap-2">
          <Label>E-mail</Label>
          <Input className="" {...register("email")} type="email" required />
          {errors.email && (
            <span className="text-red-700">E-mail inválido</span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label>Telefone</Label>
          <Input className="" {...register("phone")} required />
          {errors.email && (
            <span className="text-red-700">Telefone inválido</span>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Button type="submit" className="w-full cursor-pointer">Salvar</Button>
        <SheetClose>
          <Button variant={"secondary"} type="button" className="w-full cursor-pointer">Cancelar</Button>
        </SheetClose>
      </div>
    </form>
  );
}
