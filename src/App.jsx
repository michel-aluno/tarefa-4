import React, { useEffect, useState } from 'react';
import Formulario from './components/Formulario.jsx';
import Lista from './components/Lista.jsx';

export default function App() {
  // A lista fica no pai para que Formulario e Lista usem o mesmo estado.
  const [tarefas, setTarefas] = useState([]);
  const [segundos, setSegundos] = useState(0);
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length;

  useEffect(() => {
    document.title = pendentes + (pendentes === 1 ? ' tarefa pendente' : ' tarefas pendentes');
  }, [pendentes]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSegundos((tempoAtual) => tempoAtual + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  function adicionar(descricao) {
    setTarefas((listaAtual) => {
      const proximoId = Math.max(0, ...listaAtual.map((tarefa) => tarefa.id)) + 1;
      return [...listaAtual, { id: proximoId, descricao, concluida: false }];
    });
  }

  function alternar(id) {
    setTarefas((listaAtual) =>
      listaAtual.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    );
  }

  function remover(id) {
    setTarefas((listaAtual) => listaAtual.filter((tarefa) => tarefa.id !== id));
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-2xl space-y-6">
        <header>
          <h1 className="text-3xl font-bold">Gerenciador de tarefas</h1>
          <p className="mt-2 text-slate-600">Organize tarefas e acompanhe as pendências na aba do navegador.</p>
        </header>
        <section aria-label="Resumo" className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-blue-900">
          <p className="font-medium">{pendentes} {pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}</p>
          <p className="mt-1 text-sm">Tempo nesta página: {segundos} {segundos === 1 ? 'segundo' : 'segundos'}</p>
        </section>
        <Formulario aoAdicionar={adicionar} />
        <section aria-label="Lista de tarefas">
          <h2 className="mb-3 text-xl font-semibold">Minhas tarefas</h2>
          <Lista tarefas={tarefas} aoAlternar={alternar} aoRemover={remover} />
        </section>
      </div>
    </main>
  );
}
