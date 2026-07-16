import { useState } from 'react'
import { User } from '../types/User'
import { Error } from '../types/Error'
import { validate } from '../utils/validate'

function Form() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [agree, setAgree] = useState(false)

    const [errors, setErrors] = useState<Error | null>(null)

    const handleSubmit = (event: any) => {
        event.preventDefault();
        setErrors(null)

        const data: User = {
            name,
            email,
            agree
        }

        const validateErrors = validate(data)

        if(Object.keys(validateErrors).length > 0){
            setErrors(validateErrors)
            return;
        } 

        alert("Obrigado por se inscrever!")

        setEmail("")
        setName("")
        setAgree(false)
    }

    return <form className="flex flex-col gap-3">
        <div className="flex flex-col">
            <label className="text-sm">Nome</label>
            <input type="text" placeholder="Digite seu nome" value={name} onChange={(e) => setName(e.target.value)} className="bg-gray-100 rounded-lg py-2 px-2 text-sm placeholder:text-stone-400" />
            {errors?.name && (
                <small className='mt-2 text-xs text-red-600'>*{errors.name}</small>
            )}
        </div>
        <div className="flex flex-col">
            <label className="text-sm">E-mail</label>
            <input type="email" placeholder="Insira seu e-mail" value={email} onChange={(e) => setEmail(e.target.value)}className="bg-gray-100 rounded-lg py-2 px-2 text-sm placeholder:text-stone-400" />
            {errors?.email && (
                <small className='mt-2 text-xs text-red-600'>*{errors.email}</small>
            )}
        </div>
        <div className="flex flex-col">
            <a href="#" className="text-xs underline mb-2">Leia os termos</a>
            <div className="flex items-center">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)}/>
                <label className="ml-1 text-sm">Concordo com os termos</label>
            </div>
            {errors?.agree && (
                <small className='mt-2 text-xs text-red-600'>*{errors.agree}</small>
            )}
        </div>
        <button type="submit" onClick={handleSubmit}className="bg-slate-600 hover:bg-slate-500 font-medium text-sm text-white py-2 px-4 rounded-lg cursor-pointer">Cadastrar</button>
    </form>
}

export default Form;