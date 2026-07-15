import { useState, useEffect } from 'react';

export default function Dashboard() {
  // Estados do usuário
  const [salario, setSalario] = useState(5000);
  const [guardado, setGuardado] = useState(1200);
  const [metaPoupanca, setMetaPoupanca] = useState(500);
  
  // Lista de transações
  const [transacoes, setTransacoes] = useState([
    { id: 1, descricao: 'Internet Fibra', valor: 120, tipo: 'despesa_fixa', pago: true },
    { id: 2, descricao: 'Fatura Nubank', valor: 850, tipo: 'cartao_credito', pago: false },
    { id: 3, descricao: 'Almoço', valor: 35, tipo: 'despesa_diaria', pago: true },
  ]);

  // Estados de novos inputs
  const [novaDescricao, setNovaDescricao] = useState('');
  const [novoValor, setNovoValor] = useState('');
  const [novoTipo, setNovoTipo] = useState('despesa_diaria');

  // Cálculos financeiros automáticos
  const totalFixo = transacoes
    .filter(t => t.tipo === 'despesa_fixa')
    .reduce((acc, t) => acc + Number(t.valor), 0);

  const totalCartao = transacoes
    .filter(t => t.tipo === 'cartao_credito')
    .reduce((acc, t) => acc + Number(t.valor), 0);

  const totalDiario = transacoes
    .filter(t => t.tipo === 'despesa_diaria')
    .reduce((acc, t) => acc + Number(t.valor), 0);

  // Simulação: Quanto posso gastar no mês de forma variável?
  // Fórmula: Salário - Gastos Fixos - Limite do Cartão - Meta de Poupança
  const saldoDisponivelVariavel = salario - totalFixo - totalCartao - metaPoupanca;
  const saldoRestanteVariavelReal = saldoDisponivelVariavel - totalDiario;

  const adicionarTransacao = (e) => {
    e.preventDefault();
    if (!novaDescricao || !novoValor) return;

    const nova = {
      id: Date.now(),
      descricao: novaDescricao,
      valor: parseFloat(novoValor),
      tipo: novoTipo,
      pago: novoTipo === 'despesa_diaria' ? true : false
    };

    setTransacoes([...transacoes, nova]);
    setNovaDescricao('');
    setNovoValor('');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Meu Controle Financeiro</h1>

        {/* 1. CONFIGURAÇÃO DE SALÁRIO E METAS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Salário Mensal (Alterável)</p>
            <input 
              type="number" 
              value={salario} 
              onChange={(e) => setSalario(Number(e.target.value))}
              className="text-2xl font-bold text-green-600 bg-transparent border-b border-gray-300 focus:outline-none w-full"
            />
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Meta de Economia/Mês</p>
            <input 
              type="number" 
              value={metaPoupanca} 
              onChange={(e) => setMetaPoupanca(Number(e.target.value))}
              className="text-2xl font-bold text-blue-600 bg-transparent border-b border-gray-300 focus:outline-none w-full"
            />
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Total Guardado Acumulado</p>
            <input 
              type="number" 
              value={guardado} 
              onChange={(e) => setGuardado(Number(e.target.value))}
              className="text-2xl font-bold text-indigo-600 bg-transparent border-b border-gray-300 focus:outline-none w-full"
            />
          </div>
        </div>

        {/* 2. PAINEL DE SIMULAÇÃO E LIMITES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg">
            <h2 className="text-lg font-semibold">Simulador de Limite Variável</h2>
            <p className="text-xs opacity-80 mt-1">(Salário - Fixos - Cartões - Meta Poupança)</p>
            <p className="text-3xl font-extrabold mt-3">R$ {saldoDisponivelVariavel.toFixed(2)}</p>
            <p className="text-sm mt-2 opacity-90">Esse é o seu teto seguro de gastos aleatórios no mês.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow border-l-4 border-yellow-500">
            <h2 className="text-lg font-semibold text-gray-700">Saldo Variável Restante</h2>
            <p className="text-xs text-gray-500 mt-1">(Limite Variável - Gastos Diários já feitos)</p>
            <p className={`text-3xl font-extrabold mt-3 ${saldoRestanteVariavelReal < 0 ? 'text-red-500' : 'text-gray-800'}`}>
              R$ {saldoRestanteVariavelReal.toFixed(2)}
            </p>
          </div>
        </div>

        {/* 3. FORMULÁRIO DE ADIÇÃO E TRANSAÇÕES */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow h-fit">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Adicionar Gasto/Fixo</h3>
            <form onSubmit={adicionarTransacao} className="space-y-4">
              <div>
                <label className="text-xs text-gray-500">Descrição</label>
                <input 
                  type="text" 
                  value={novaDescricao} 
                  onChange={(e) => setNovaDescricao(e.target.value)}
                  placeholder="Ex: Mercado, Conta de Luz" 
                  className="w-full border p-2 rounded"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">Valor (R$)</label>
                <input 
                  type="number" 
                  value={novoValor} 
                  onChange={(e) => setNovoValor(e.target.value)}
                  placeholder="0.00" 
                  className="w-full border p-2 rounded"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">Tipo de Despesa</label>
                <select 
                  value={novoTipo} 
                  onChange={(e) => setNovoTipo(e.target.value)}
                  className="w-full border p-2 rounded"
                >
                  <option value="despesa_diaria">Gasto Diário (Variável)</option>
                  <option value="despesa_fixa">Gasto Fixo (Aluguel, Luz...)</option>
                  <option value="cartao_credito">Cartão de Crédito</option>
                </select>
              </div>
              <button className="w-full bg-green-600 text-white p-2 rounded font-bold hover:bg-green-700">
                Adicionar
              </button>
            </form>
          </div>

          {/* LISTA DE TRANSAÇÕES */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Extrato do Mês</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {transacoes.map((t) => (
                <div key={t.id} className="flex justify-between items-center p-3 bg-gray-50 rounded border-l-4 border-red-400">
                  <div>
                    <p className="font-semibold text-gray-800">{t.descricao}</p>
                    <span className="text-xs text-gray-400 capitalize">{t.tipo.replace('_', ' ')}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-600">R$ {Number(t.valor).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}