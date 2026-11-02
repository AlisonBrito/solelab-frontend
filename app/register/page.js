"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
    const { register } = useAuth();
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setErrors([]);
        setLoading(true);

        try {
            await register(name, email, password);
            router.push("/");
        } catch (err) {
            const messages = Object.values(err.errors || {}).flat();
            setErrors(messages.length > 0 ? messages : [err.message]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="mx-auto max-w-sm p-6">
            <h1 className="mb-6 text-2xl font-bold">Criar conta</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm">Nome</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full rounded-md border bg-transparent px-3 py-2"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm">E-mail</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full rounded-md border bg-transparent px-3 py-2"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm">Senha (mínimo 8 caracteres)</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                        className="w-full rounded-md border bg-transparent px-3 py-2"
                    />
                </div>

                {errors.length > 0 && (
                    <ul className="space-y-1 text-sm text-red-400">
                        {errors.map((message, i) => (
                            <li key={i}>{message}</li>
                        ))}
                    </ul>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-md bg-brand py-2 font-semibold text-white disabled:opacity-40"
                >
                    {loading ? "Criando conta..." : "Criar conta"}
                </button>
            </form>

            <p className="mt-4 text-sm text-gray-400">
                Já tem conta?{" "}
                <Link href="/login" className="underline">
                    Entrar
                </Link>
            </p>
        </main>
    );
}