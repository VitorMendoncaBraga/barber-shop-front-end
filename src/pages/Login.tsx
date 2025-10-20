import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import z from 'zod'
import {zodResolver} from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { authenticate } from '@/api/authenticate'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Eye } from 'lucide-react';
import { EyeClosed } from 'lucide-react';
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import type { AxiosError } from 'axios'

const formSchema = z.object({
  email: z.email().nonoptional(),
  password: z.string().nonoptional()
})

type FormSchemaType = z.infer<typeof formSchema>

export function Login() {

  const {handleSubmit, register, formState: {errors}} = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: localStorage.getItem("email") || ''
    }
  })

  const {mutateAsync: signIn, } = useMutation({
    mutationFn: authenticate
  })

  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  async function formSubmit(data: FormSchemaType) {
    try {
      await signIn(data)
      await toast.success("Entrou com sucesso!")
      if(rememberMe) {
        localStorage.setItem("email", data.email)
      }
      navigate("/")
    } catch (error) {
      const err = error as AxiosError<{error: string}>
      toast.error("Erro: " + err.response?.data.error)
    }
  }

  return (
    <div className='flex justify-center items-center w-full md:w-5/10 h-screen p-6 md:p-0'>

        <form className='flex flex-col gap-5 w-full md:w-5/10' onSubmit={handleSubmit(formSubmit)}>
            <h1 className='text-center font-bold text-3xl'>Acessar conta</h1>
            <div className='flex flex-col gap-2'>
              <Label>E-mail</Label>
              <Input className='' {...register('email')} type='email' required/>
              {errors.email && <span className='text-red-700'>E-mail inválido</span>}
            </div>
             <div className='flex flex-col gap-2'>
              <Label>Senha</Label>
              <div className='relative flex'>
                  <Input className='' {...register('password')} type={showPassword ? '' : 'password'} required/>
                  { showPassword ? <EyeClosed className='absolute right-4 top-1.5 cursor-pointer' onClick={() => setShowPassword(false)} /> : <Eye className='absolute right-4 top-1.5 cursor-pointer' onClick={() => setShowPassword(true)}/> }
              </div>
              
              {errors.password && <span>{errors.password.message}</span>}
            </div>

            <div className='flex items-center gap-2 justify-between'>
              <div className='flex items-center gap-2'>
                <Input type='checkbox' className='h-4 w-4'id='rememberMe'  onChange={(e) => setRememberMe(e.target.checked)} />
                <p>Lembrar de mim</p>
              </div>
              
              <div>
                <p className='text-blue-400'>Esqueci minha senha</p>
              </div>
            </div>

            <Button type='submit' className='cursor-pointer'>Entrar</Button>
        </form>
    </div>
  )
}


