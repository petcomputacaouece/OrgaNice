import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Section, Button } from "../ui";
import { loginUsuario } from "../services/api";

export function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ identificador: "", senha: "" });
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro("");
        setCarregando(true);

        try {
            const usuario = await loginUsuario(form);
            localStorage.setItem("usuario", JSON.stringify(usuario));
            navigate("/home");
        } catch (err) {
            setErro(err.message);
        } finally {
            setCarregando(false);
        }
    };

    const labelClass = "text-lg text-[var(--text)] font-secondary font-[300]";
    const inputClass =
        "border border-gray-300 rounded-full px-4 py-1 mt-2 w-64 outline-none focus:border-[#4a5bc4]";

    return (
        <div className="relative w-full min-h-screen overflow-hidden bg-white">
            <svg
                className="absolute bottom-0 left-0 w-full h-[45%]"
                viewBox="0 0 1440 400"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#4a5bc4" />
                        <stop offset="100%" stopColor="#2b3270" />
                    </linearGradient>
                </defs>
                <path
                    d="M0,320 C300,400 600,330 850,200 C1050,100 1250,80 1440,110 L1440,400 L0,400 Z"
                    fill="url(#waveGradient)"
                />
            </svg>

            <header className="relative z-10 flex items-center justify-between px-8 pt-6">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gray-300" />
                    <h1 className="text-3xl font-semibold text-black">OrgaNice</h1>
                </div>
                <Link to="/registro">
                    <Button textButton="Criar conta" className="px-4 h-10" />
                </Link>
            </header>

            <main className="relative z-10 flex justify-center mt-12">
                <Section
                    nameSection="Login"
                    className="w-96 bg-white rounded-[2rem] shadow-lg flex justify-center text-center"
                >
                    <form onSubmit={handleSubmit} className="grid gap-6 py-6">
                        <div className="flex flex-col text-left">
                            <label htmlFor="identificador" className={labelClass}>Usuário ou e-mail:</label>
                            <input
                                id="identificador"
                                name="identificador"
                                type="text"
                                required
                                value={form.identificador}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-col text-left">
                            <label htmlFor="senha" className={labelClass}>Senha:</label>
                            <input
                                id="senha"
                                name="senha"
                                type="password"
                                required
                                value={form.senha}
                                onChange={handleChange}
                                className={inputClass}
                            />
                            <Link to="/recuperar-senha" className="text-xs underline text-[#4a5bc4] mt-1">
                                Esqueceu a senha?
                            </Link>
                        </div>

                        {erro && <p className="text-sm text-red-600">{erro}</p>}

                        <div className="flex justify-center">
                            <Button
                                textButton={carregando ? "Entrando..." : "Entrar"}
                                type="submit"
                                disabled={carregando}
                                className="w-40 h-10 rounded-full"
                            />
                        </div>
                    </form>
                </Section>
            </main>


            <img
                src="src/assets/logoPET.png"
                alt="PET Computação"
                className="absolute bottom-4 left-6 z-10 w-36"
            />
        </div>
    );
}