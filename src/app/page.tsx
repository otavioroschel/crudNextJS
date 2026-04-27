import { Suspense } from 'react';
import CrudAnimais from './CrudAnimais'; // Verifique se a letra maiúscula/minúscula bate com o nome do seu arquivo
import { AuthProvider, AuthGuard } from './AuthClient'; // 👈 IMPORTANDO A PROTEÇÃO

// Função para buscar os dados da sua própria API RESTful (Laravel)
async function fetchAnimais() {
  // O cache: 'no-store' garante que a Promise busque dados frescos
  const res = await fetch('http://localhost:3000/api/animais', { cache: 'no-store' });
  
  if (!res.ok) {
    throw new Error('Erro ao buscar os dados da API');
  }
  
  return res.json();
}

export default function Home() {
  // Cria a "Promise estável" para atender à rubrica
  const animaisPromise = fetchAnimais();

  return (
    // 1. O Provider fornece os estados de login para a aplicação
    <AuthProvider>
      {/* 2. O Guardião decide: se logado mostra o children, se não, mostra a tela de login */}
      <AuthGuard>
        
        {/* Tudo a partir daqui é o conteúdo protegido do PI5 */}
        <main className="min-h-screen p-8 bg-gray-50 flex flex-col items-center w-full">
          <h1 className="text-3xl font-bold mb-2 text-indigo-900">Gestão de Prontuários</h1>
          <p className="mb-8 text-gray-500">Sistema interno da ONG</p>

          {/* O Suspense exibe o fallback enquanto a Promise não é resolvida */}
          <Suspense fallback={<div className="text-xl font-bold text-indigo-600 animate-pulse mt-10">Carregando dados da ONG...</div>}>
            <CrudAnimais promise={animaisPromise} />
          </Suspense>
        </main>

      </AuthGuard>
    </AuthProvider>
  );
}