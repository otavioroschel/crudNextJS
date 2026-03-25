'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';

type Animal = {
  id: number;
  nome: string;
  especie: string;
  porte: string;
  sexo: string;
  idade_estimada: number | null;
  castrado: boolean;
  vacinado: boolean;
  status_adocao: string; 
};

export default function CrudAnimais({ promise }: { promise: Promise<Animal[]> }) {
  const animais = use(promise);
  const router = useRouter();

  const estadoInicial = {
    nome: '',
    especie: 'Cão',
    porte: 'Médio',
    sexo: 'Macho',
    idade_estimada: '',
    castrado: false,
    vacinado: false,
    status_adocao: 'DISPONIVEL'
  };

  const [formData, setFormData] = useState(estadoInicial);
  const [editId, setEditId] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const url = editId ? `/api/animais/${editId}` : '/api/animais';
    const method = editId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      alert(editId ? 'Prontuário atualizado!' : 'Animal cadastrado!');
      setFormData(estadoInicial); 
      setEditId(null);
      router.refresh(); 
    } else {
      alert('Erro ao salvar o prontuário.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja remover este animal da ONG?')) return;
    const res = await fetch(`/api/animais/${id}`, { method: 'DELETE' });
    if (res.ok) {
      alert('Prontuário removido!');
      router.refresh();
    }
  };

  const handleEdit = (animal: Animal) => {
    setFormData({
      nome: animal.nome,
      especie: animal.especie,
      porte: animal.porte,
      sexo: animal.sexo,
      idade_estimada: animal.idade_estimada ? String(animal.idade_estimada) : '',
      castrado: animal.castrado,
      vacinado: animal.vacinado,
      status_adocao: animal.status_adocao 
    });
    setEditId(animal.id);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-5xl">
  <form onSubmit={handleSubmit} className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-4">
    <div>
      <label className="block text-sm font-medium text-gray-700">Nome</label>
      <input type="text" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} required className="mt-1 w-full border rounded-md p-2 text-gray-900" placeholder="Ex: Rex" />
    </div>
   <div>
  <label className="block text-sm font-medium text-gray-700">Idade Estimada</label>
  <input 
    type="number" 
    value={formData.idade_estimada} 
    onChange={e => setFormData({...formData, idade_estimada: e.target.value})} 
    className="mt-1 w-full border rounded-md p-2 text-gray-900" 
    placeholder="Anos" 
  />
</div>
    
    <div className="grid grid-cols-3 gap-2 col-span-1 md:col-span-2">
      <div>
        <label className="block text-sm font-medium text-gray-700">Espécie</label>
        <select value={formData.especie} onChange={e => setFormData({...formData, especie: e.target.value})} className="mt-1 w-full border rounded-md p-2 text-gray-900">
          <option>Cão</option><option>Gato</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Porte</label>
        <select value={formData.porte} onChange={e => setFormData({...formData, porte: e.target.value})} className="mt-1 w-full border rounded-md p-2 text-gray-900">
          <option>Pequeno</option><option>Médio</option><option>Grande</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Sexo</label>
        <select value={formData.sexo} onChange={e => setFormData({...formData, sexo: e.target.value})} className="mt-1 w-full border rounded-md p-2 text-gray-900">
          <option>Macho</option><option>Fêmea</option>
        </select>
      </div>
    </div>

    <div className="col-span-1 md:col-span-2">
      <label className="block text-sm font-medium text-gray-700">Status de Adoção</label>
      <select 
        value={formData.status_adocao} 
        onChange={e => setFormData({...formData, status_adocao: e.target.value})} 
        className="mt-1 w-full border rounded-md p-2 bg-blue-50 border-blue-300 text-gray-900 font-medium"
      >
        <option value="DISPONIVEL">Disponível</option>
        <option value="EM_TRATAMENTO">Em tratamento</option>
        <option value="ADOTADO">Adotado</option>
        <option value="LAR_TEMPORARIO">Lar Temporário</option>
      </select>
    </div>

        <div className="col-span-1 md:col-span-2 flex gap-4 mt-2">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={formData.castrado} onChange={e => setFormData({...formData, castrado: e.target.checked})} className="w-4 h-4" /> Castrado
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={formData.vacinado} onChange={e => setFormData({...formData, vacinado: e.target.checked})} className="w-4 h-4" /> Vacinado
          </label>
        </div>

        <div className="col-span-1 md:col-span-2 mt-4">
          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-md hover:bg-indigo-700 transition shadow-md">
            {editId ? '💾 Salvar Alterações' : '🐾 Cadastrar Animal'}
          </button>
          {editId && (
            <button type="button" onClick={() => { setEditId(null); setFormData(estadoInicial); }} className="w-full mt-2 bg-gray-200 text-gray-800 font-bold py-2 rounded-md hover:bg-gray-300 transition">
              Cancelar Edição
            </button>
          )}
        </div>
      </form>

      <hr className="mb-6" />
      <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        📋 Prontuários da ONG
      </h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="p-3">Nome</th>
              <th className="p-3">Espécie/Sexo</th>
              <th className="p-3">Status</th>
              <th className="p-3">Saúde</th>
              <th className="p-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {animais.length === 0 ? (
              <tr><td colSpan={5} className="p-4 text-center text-gray-400 italic">A fila está vazia. Nenhum animal para adoção.</td></tr>
            ) : (
              animais.map(animal => (
                <tr key={animal.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3 font-bold text-gray-900">{animal.nome}</td>
                  <td className="p-3">{animal.especie} - {animal.sexo}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        animal.status_adocao === 'DISPONIVEL' ? 'bg-green-100 text-green-700' : 
                        animal.status_adocao === 'ADOTADO' ? 'bg-blue-100 text-blue-700' : 
                        animal.status_adocao === 'EM_TRATAMENTO' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-purple-100 text-purple-700' 
                        }`}>
                      {animal.status_adocao}
                    </span>
                  </td>
                  <td className="p-3 text-xs leading-tight">
                    {animal.castrado ? '✅ Castrado' : '❌ Não castrado'}<br/>
                    {animal.vacinado ? '✅ Vacinado' : '❌ Não vacinado'}
                  </td>
                  <td className="p-3 text-right">
                    <button onClick={() => handleEdit(animal)} className="text-indigo-600 hover:text-indigo-900 font-bold mr-4">Editar</button>
                    <button onClick={() => handleDelete(animal.id)} className="text-red-500 hover:text-red-700 font-bold">Excluir</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}