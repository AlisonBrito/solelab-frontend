"use client";

import { useId, useState } from "react";
import Icon from "@/components/Icons";

// Campo de senha com botão para mostrar ou esconder o que foi digitado.
// O que vier além do label (value, onChange, required...) vai direto para o <input>.
export default function PasswordInput({ label, ...inputProps }) {
    const id = useId();
    const [visible, setVisible] = useState(false);

    return (
        <div>
            <label htmlFor={id} className="mb-1 block text-sm">
                {label}
            </label>

            <div className="relative">
                <input
                    {...inputProps}
                    id={id}
                    type={visible ? "text" : "password"}
                    autoCapitalize="none"
                    spellCheck={false}
                    className="password-input w-full rounded-md border bg-transparent py-2 pl-3 pr-12"
                />
                {/* type="button": sem isso, clicar no olho enviaria o formulário */}
                <button
                    type="button"
                    onClick={() => setVisible(!visible)}
                    aria-label={visible ? "Esconder senha" : "Mostrar senha"}
                    className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted hover:text-ink"
                >
                    <Icon name={visible ? "eyeOff" : "eye"} />
                </button>
            </div>
        </div>
    );
}
