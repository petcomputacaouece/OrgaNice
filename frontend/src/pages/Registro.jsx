import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Section, Button } from "../ui";
import { registrarUsuario } from "../services/api";

const labelClass = "text-sm font-medium text-gray-700 mb-1";
const inputClass =
    "h-10 px-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4a5bc4]";

export function Registro() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        nome: "",
        email: "",
        handle: "",
        senha: "",
        confirmarSenha: "",
        codigoGrupo: ""
    });
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErro("");

        if (form.senha !== form.confirmarSenha) {
            setErro("As senhas não coincidem");
            return;
        }

        setCarregando(true);
        try {
            const { nome, email, handle, senha, codigoGrupo } = form;
            await registrarUsuario({ nome, email, handle, senha, codigoGrupo });
            navigate("/login");
        } catch (err) {
            setErro(err.message);
        } finally {
            setCarregando(false);
        }
    }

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
                <Link to="/login">
                    <Button textButton="Fazer Login" className="px-4 h-10" />
                </Link>
            </header>

            <main className="relative z-10 flex justify-center mt-8">
                <Section
                    nameSection="Registro"
                    className="w-96 bg-white rounded-[2rem] shadow-lg flex justify-center text-center"
                >
                    <form onSubmit={handleSubmit} className="grid gap-5 py-6">
                        <div className="flex flex-col text-left">
                            <label htmlFor="nome" className={labelClass}>Nome:</label>
                            <input id="nome" name="nome" type="text" required
                                value={form.nome} onChange={handleChange} className={inputClass} />
                        </div>

                        <div className="flex flex-col text-left">
                            <label htmlFor="email" className={labelClass}>Email:</label>
                            <input id="email" name="email" type="email" required
                                value={form.email} onChange={handleChange} className={inputClass} />
                        </div>

                        <div className="flex flex-col text-left">
                            <label htmlFor="handle" className={labelClass}>Usuário (@):</label>
                            <input id="handle" name="handle" type="text" required
                                value={form.handle} onChange={handleChange} className={inputClass} />
                        </div>

                        <div className="flex flex-col text-left">
                            <label htmlFor="senha" className={labelClass}>Senha:</label>
                            <input id="senha" name="senha" type="password" required minLength={6}
                                value={form.senha} onChange={handleChange} className={inputClass} />
                        </div>

                        <div className="flex flex-col text-left">
                            <label htmlFor="confirmarSenha" className={labelClass}>Confirmar senha:</label>
                            <input id="confirmarSenha" name="confirmarSenha" type="password" required
                                value={form.confirmarSenha} onChange={handleChange} className={inputClass} />
                        </div>

                        <div className="flex flex-col text-left">
                            <label htmlFor="codigoGrupo" className={labelClass}>Código do Grupo: </label>
                            <input id="codigoGrupo" name="codigoGrupo" type="text" required
                                value={form.codigoGrupo} onChange={handleChange} className={inputClass} />
                        </div>

                        {erro && <p className="text-sm text-red-600">{erro}</p>}

                        <div className="flex justify-center mt-2">
                            <Button
                                textButton={carregando ? "Criando..." : "Criar conta"}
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