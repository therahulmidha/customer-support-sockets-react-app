import { useForm } from "react-hook-form"

interface LoginForm {
    email: string;
    password: string;
}
export function Login() {
    const { register, handleSubmit } = useForm<LoginForm>();

    const submitHandler = (data: LoginForm) => {
        console.log(data);
    }
    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit(submitHandler)} className="flex flex-col">
                <input placeholder="Email" {...register('email')} />
                <input placeholder="Password" {...register('password')} />
                <button className="btn-primary" type="submit">Submit</button>
            </form>
        </div>
    )
}