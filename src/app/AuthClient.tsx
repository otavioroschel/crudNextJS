'use client';

import { createContext, useContext, useState } from 'react';

// ==========================================
// 1. O Contexto de Autenticação
// ==========================================
const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [usuario, setUsuario] = useState<string | null>(null);
  const estaLogado = !!usuario;

  // A função de login agora valida os usuários específicos
  const login = (nome: string, senha: string) => {
    // Transforma em minúsculo para aceitar "Otavio", "OTAVIO", etc.
    const nomeNormalizado = nome.toLowerCase().trim();

    const credenciaisValidas = 
      (nomeNormalizado === 'otavio' && senha === '12345') ||
      (nomeNormalizado === 'kaian' && senha === '12345');

    if (credenciaisValidas) {
      setUsuario(nome); // Salva o nome do jeito que o usuário digitou
      return true; // Sucesso
    }
    
    return false; // Falha na autenticação
  };

  const logout = () => setUsuario(null);

  return (
    <AuthContext.Provider value={{ usuario, estaLogado, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ==========================================
// 2. Componentes Visuais do Cliente
// ==========================================
const BarraNavegacao = () => {
  const { usuario, logout } = useContext(AuthContext);
  return (
    <nav className="w-full max-w-4xl flex justify-between items-center p-4 bg-white shadow-sm rounded-lg mb-6 border border-gray-200">
      <div className="flex flex-col">
        <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Status</span>
        <span className="text-indigo-900 font-medium">Sessão ativa: <strong className="capitalize">{usuario}</strong></span>
      </div>
      <button 
        onClick={logout} 
        className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
      >
        Encerrar Sessão
      </button>
    </nav>
  );
};

const LoginArea = () => {
  const { login } = useContext(AuthContext);
  
  // Novos estados para gerenciar a senha, erros e carregamento
  const [nomeInput, setNomeInput] = useState('');
  const [senhaInput, setSenhaInput] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); // Evita que o formulário recarregue a página
    setErro('');

    // Validação básica de campos vazios
    if (!nomeInput.trim() || !senhaInput.trim()) {
      setErro('Por favor, preencha o usuário e a senha.');
      return;
    }

    setCarregando(true);

    // Simulando um tempo de resposta do servidor (1 segundo)
    setTimeout(() => {
      const sucesso = login(nomeInput, senhaInput);
      
      if (!sucesso) {
        setErro('Usuário ou senha incorretos!');
        setCarregando(false); // Só para o loading se der erro
      }
    }, 1000);
  };

  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 w-full max-w-md text-center">
      <div className="mb-6">
        <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">🔒</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Acesso Restrito</h2>
        <p className="text-gray-500 mt-1">Insira suas credenciais para continuar</p>
      </div>

      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        {/* Mensagem de Erro Condicional */}
        {erro && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-left border border-red-200">
            ⚠️ {erro}
          </div>
        )}

        <div className="text-left">
          <label className="text-sm font-semibold text-gray-600 ml-1">Usuário</label>
          <input
            type="text"
            placeholder="Ex: admin"
            /* Adicionado text-gray-900 para garantir a leitura */
            className="w-full p-3 mt-1 text-gray-900 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            value={nomeInput}
            onChange={(e) => setNomeInput(e.target.value)}
            disabled={carregando}
          />
        </div>

        <div className="text-left">
          <label className="text-sm font-semibold text-gray-600 ml-1">Senha</label>
          <input
            type="password"
            placeholder="••••••••"
            /* Adicionado text-gray-900 para garantir a leitura */
            className="w-full p-3 mt-1 text-gray-900 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            value={senhaInput}
            onChange={(e) => setSenhaInput(e.target.value)}
            disabled={carregando}
          />
        </div>

        <button 
          type="submit"
          disabled={carregando}
          className={`w-full text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95 mt-2 flex justify-center items-center gap-2
            ${carregando ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}
        >
          {carregando ? (
             <span className="animate-pulse">Autenticando...</span>
          ) : (
             'Entrar no Sistema'
          )}
        </button>
      </form>
    </div>
  );
};

// ==========================================
// 3. O Guardião
// ==========================================
export const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { estaLogado } = useContext(AuthContext);

  if (!estaLogado) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
        <LoginArea />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-8">
      <BarraNavegacao />
      {children}
    </div>
  );
};