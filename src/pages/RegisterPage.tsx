import { zodResolver } from "@hookform/resolvers/zod";
import { FileSignature } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "../hooks/useAuth";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8).regex(/[a-z]/).regex(/[A-Z]/).regex(/[0-9]/).regex(/[^A-Za-z0-9]/),
  confirmPassword: z.string()
}).refine((value) => value.password === value.confirmPassword, { path: ["confirmPassword"], message: "Passwords do not match" });
type Form = z.infer<typeof schema>;

export function RegisterPage() {
  const { register: createAccount } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<Form>({ resolver: zodResolver(schema) });

  async function onSubmit(values: Form) {
    try {
      await createAccount(values);
      navigate("/");
    } catch {
      setError("root", { message: "This email may already be registered" });
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-paper p-4 dark:bg-slate-950">
      <form onSubmit={handleSubmit(onSubmit)} className="panel w-full max-w-lg p-6">
        <div className="mb-6 flex items-center gap-3 text-xl font-bold"><span className="grid size-10 place-items-center rounded-md bg-brand text-white"><FileSignature /></span> SignFlow</div>
        <h1 className="text-2xl font-bold">Create your account</h1>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium sm:col-span-2">Name<input className="input mt-1" {...register("name")} /></label>
          <label className="block text-sm font-medium sm:col-span-2">Email<input className="input mt-1" {...register("email")} /></label>
          <label className="block text-sm font-medium">Password<input className="input mt-1" type="password" {...register("password")} /></label>
          <label className="block text-sm font-medium">Confirm<input className="input mt-1" type="password" {...register("confirmPassword")} /></label>
          {(errors.password || errors.confirmPassword || errors.root) && <p className="text-sm text-red-600 sm:col-span-2">{errors.password?.message || errors.confirmPassword?.message || errors.root?.message}</p>}
          <button className="btn-primary sm:col-span-2" disabled={isSubmitting}>Register</button>
        </div>
        <p className="mt-5 text-sm text-slate-500">Already registered? <Link className="font-semibold text-brand" to="/login">Log in</Link></p>
      </form>
    </main>
  );
}
