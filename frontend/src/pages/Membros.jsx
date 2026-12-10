import React, { useEffect, useState } from 'react';
import MembrosLogic from '../js/functions/Membros.js';
import {
    listarMembros,
    listarComissoes,
    listarAtividades,
    vincularMembro
} from '../services/api.js';

const Membros = () => {
    const [viewMode, setViewMode] = useState('list');
    const [membros, setMembros] = useState([]);
    const [comissoes, setComissoes] = useState([]);
    const [atividades, setAtividades] = useState([]);

    // Estado do Modal de Edição
    const [membroEditando, setMembroEditando] = useState(null);
    const [comissaoId, setComissaoId] = useState('');
    const [atividadesSelecionadas, setAtividadesSelecionadas] = useState([]);
    const [erro, setErro] = useState('');
    const [salvando, setSalvando] = useState(false);

    async function carregarDados() {
        try {
            const [dadosMembros, dadosComissoes, dadosAtividades] = await Promise.all([
                listarMembros(),
                listarComissoes(),
                listarAtividades()
            ]);
            setMembros(dadosMembros);
            setComissoes(dadosComissoes);
            setAtividades(dadosAtividades);
        } catch (err) {
            console.error("Erro ao carregar dados:", err);
        }
    }

    useEffect(() => {
        carregarDados();
    }, []);

    function abrirModalEdicao(membro) {
        setErro('');
        setMembroEditando(membro);
        setComissaoId(membro.comissao_id ? String(membro.comissao_id) : '');
        setAtividadesSelecionadas(Array.isArray(membro.atividades_ids) ? membro.atividades_ids : []);
    }

    useEffect(() => {
        const logic = new MembrosLogic('#membros-content');
        logic.render(viewMode, membros, abrirModalEdicao);
    }, [viewMode, membros]);

    function toggleAtividade(id) {
        setAtividadesSelecionadas((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    }

    async function handleSalvar(e) {
        e.preventDefault();
        if (!membroEditando) return;
        setErro('');

        try {
            setSalvando(true);
            await vincularMembro(
                membroEditando.id,
                comissaoId ? Number(comissaoId) : null,
                atividadesSelecionadas
            );
            setMembroEditando(null);
            await carregarDados();
        } catch (err) {
            setErro(err.message);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 mt-20">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Geral / Membros</h1>
                        <p className="text-gray-500 text-sm">Lista de Membros</p>
                    </div>

                    <div className="bg-white p-1 rounded-lg border border-gray-200 shadow-sm flex items-center">
                        <button
                            onClick={() => setViewMode('list')}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                                viewMode === 'list' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'
                            }`}
                        >
                            Lista
                        </button>
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                                viewMode === 'grid' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'
                            }`}
                        >
                            Cards
                        </button>
                    </div>
                </div>

                <div id="membros-content"></div>
            </div>

            {/* Popup de Edição do Membro */}
            {membroEditando && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-3">
                                <img
                                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(membroEditando.name)}&background=4f46e5&color=fff`}
                                    className="w-9 h-9 rounded-full"
                                    alt={membroEditando.name}
                                />
                                <div>
                                    <h2 className="text-lg font-bold text-gray-800">{membroEditando.name}</h2>
                                    <p className="text-xs text-gray-500">Editar comissão e atividades</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setMembroEditando(null)}
                                className="text-gray-400 hover:text-gray-600 text-xl font-bold"
                            >
                                &times;
                            </button>
                        </div>

                        {erro && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
                                {erro}
                            </div>
                        )}

                        <form onSubmit={handleSalvar} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Comissão (máximo 1 por membro)
                                </label>
                                <select
                                    value={comissaoId}
                                    onChange={(e) => setComissaoId(e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                >
                                    <option value="">Sem comissão</option>
                                    {comissoes.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.nome}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Atividades
                                </label>
                                <div className="border border-gray-200 rounded-lg p-3 max-h-44 overflow-y-auto space-y-2 bg-gray-50">
                                    {atividades.length === 0 ? (
                                        <p className="text-xs text-gray-400">Nenhuma atividade cadastrada.</p>
                                    ) : (
                                        atividades.map((a) => (
                                            <label key={a.id} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={atividadesSelecionadas.includes(a.id)}
                                                    onChange={() => toggleAtividade(a.id)}
                                                    className="rounded text-indigo-600 focus:ring-indigo-500"
                                                />
                                                <span>{a.nome}</span>
                                            </label>
                                        ))
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setMembroEditando(null)}
                                    className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={salvando}
                                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition disabled:opacity-50"
                                >
                                    {salvando ? 'Salvando...' : 'Salvar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Membros;