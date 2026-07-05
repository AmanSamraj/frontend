import { zodResolver } from "@hookform/resolvers/zod";
import { FileSignature } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "../hooks/useAuth";

const schema = z.object({ email: z.string().email(), password: z.string().min(1) });
type Form = z.infer<typeof schema>;

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<Form>({ resolver: zodResolver(schema) });

  async function onSubmit(values: Form) {
    try {
      await login(values.email, values.password);
      navigate("/");
    } catch {
      setError("root", { message: "Invalid email or password" });
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-paper p-4 dark:bg-slate-950">
      <form onSubmit={handleSubmit(onSubmit)} className="panel w-full max-w-md p-6">
        <div className="mb-6 flex items-center gap-3 text-xl font-bold"><span className="grid size-10 place-items-center rounded-md bg-brand text-white"><FileSignature /></span> SignFlow</div>
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <div className="mt-5 space-y-4">
          <label className="block text-sm font-medium">Email<input className="input mt-1" {...register("email")} /></label>
          {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
          <label className="block text-sm font-medium">Password<input className="input mt-1" type="password" {...register("password")} /></label>
          {errors.root && <p className="text-sm text-red-600">{errors.root.message}</p>}
          <button className="btn-primary w-full" disabled={isSubmitting}>Log in</button>
        </div>
        <p className="mt-5 text-sm text-slate-500">New here? <Link className="font-semibold text-brand" to="/register">Create an account</Link></p>
      </form>
    </main>
  );
}
