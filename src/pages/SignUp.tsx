import { useForm } from "react-hook-form"

interface SignUpForm {
    name: string;
    email: string;
    role: string;
    password: string;
    confirmPassword: string;
}
export function SignUp() {
    const { register, handleSubmit } = useForm<SignUpForm>({
        defaultValues: {
            role: ''
        }
    });

    const submitHandler = (data: SignUpForm) => {
        console.log(data);
    }
    return (
        <div>
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit(submitHandler)} className="flex flex-col">
                <input placeholder="Name" {...register('name')} />
                <input placeholder="Email" {...register('email')} />
                <label>Account Role</label>
                <select {...register('role')}>
                    <option value='' disabled hidden>Choose an Account Role:</option>
                    <option value='executive'>Executive</option>
                    <option value='customer'>Customer</option>
                </select>
                <input placeholder="Password" {...register('password')} />
                <input placeholder="Confirm Password" {...register('confirmPassword')} />
                <button className="btn-primary" type="submit">Submit</button>
            </form>
        </div>
    )
}