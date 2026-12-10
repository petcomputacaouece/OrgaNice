export default class MembrosLogic {
    constructor(selector) {
        this.container = document.querySelector(selector);
    }

    render(viewMode = 'list', members = [], onEdit = null) {
        if (!this.container) return;

        if (viewMode === 'list') {
            this.renderList(members);
        } else {
            this.renderCards(members);
        }

        if (onEdit) {
            this.container.querySelectorAll('.btn-editar-membro').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const id = Number(btn.dataset.id);
                    const membro = members.find((m) => m.id === id);
                    if (membro) onEdit(membro);
                });
            });
        }
    }

    getEditIconSvg() {
        return `
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                <path d="m15 5 4 4"/>
            </svg>
        `;
    }

    renderList(members) {
        if (members.length === 0) {
            this.container.innerHTML = `
                <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center text-gray-500">
                    Nenhum membro encontrado no banco de dados.
                </div>
            `;
            return;
        }

        const editIcon = this.getEditIconSvg();

        const rows = members.map(m => `
            <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors h-16">
                <td class="pl-6 py-4">
                    <div class="flex items-center gap-4">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(m.name)}&background=4f46e5&color=fff" 
                             class="w-10 h-10 rounded-full border border-gray-200" alt="${m.name}">
                        <span class="font-medium text-gray-800">${m.name}</span>
                    </div>
                </td>
                <td class="px-4 py-4 text-gray-700">${m.commission || 'Sem comissão'}</td>
                <td class="px-4 py-4 text-gray-700 text-sm">${m.activities || 'Nenhuma atividade'}</td>
                <td class="px-4 py-4 font-bold text-gray-700">${m.presence || '100%'}</td>
                <td class="pr-6 py-4 text-right">
                    <button 
                        type="button"
                        data-id="${m.id}" 
                        title="Editar membro"
                        aria-label="Editar membro"
                        class="btn-editar-membro inline-flex items-center justify-center text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-3 py-1.5 rounded-lg text-sm font-medium transition"
                    >
                        ${editIcon}
                    </button>
                </td>
            </tr>
        `).join('');

        this.container.innerHTML = `
            <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-indigo-600 text-white text-sm">
                                <th class="pl-6 py-4 font-semibold">Membro</th>
                                <th class="px-4 py-4 font-semibold">Comissão</th>
                                <th class="px-4 py-4 font-semibold">Atividades</th>
                                <th class="px-4 py-4 font-semibold">Presença</th>
                                <th class="pr-6 py-4 font-semibold text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">${rows}</tbody>
                    </table>
                </div>
            </div>
        `;
    }

    renderCards(members) {
        if (members.length === 0) {
            this.container.innerHTML = `
                <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center text-gray-500">
                    Nenhum membro encontrado no banco de dados.
                </div>
            `;
            return;
        }

        const cards = members.map(m => `
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                    <div class="bg-indigo-600 h-24 flex justify-center items-center relative">
                        <div class="absolute -bottom-8 p-1 bg-white rounded-full">
                             <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(m.name)}&background=4f46e5&color=fff&size=128" 
                                 class="w-16 h-16 rounded-full border-2 border-white shadow-sm" alt="${m.name}">
                        </div>
                    </div>
                    <div class="pt-12 pb-4 px-6 flex flex-col gap-3 text-sm">
                        <div class="text-center font-bold text-lg text-gray-800 mb-2">${m.name}</div>
                        <div><span class="font-bold text-gray-800">Comissão:</span> <span class="text-gray-600">${m.commission || 'Sem comissão'}</span></div>
                        <div><span class="font-bold text-gray-800">Atividades:</span> <span class="text-gray-600">${m.activities || 'Nenhuma atividade'}</span></div>
                        <div><span class="font-bold text-gray-800">Presença/Falta:</span> <span class="text-gray-600">${m.presence || '100%'} / ${m.absence || '0%'}</span></div>
                    </div>
                </div>
                <div class="px-6 pb-5 pt-2 border-t border-gray-50 flex justify-end">
                    <button 
                        type="button"
                        data-id="${m.id}" 
                        class="btn-editar-membro w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 py-2 rounded-lg text-sm font-medium transition"
                    >
                        Editar Comissão / Atividades
                    </button>
                </div>
            </div>
        `).join('');

        this.container.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${cards}</div>`;
    }
}