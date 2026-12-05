import React from 'react';

export default function Lista({ tarefas, aoAlternar, aoRemover }) {
  if (tarefas.length === 0) {
    return <p className="rounded-lg border border-slate-200 bg-white p-5 text-slate-600">Nenhuma tarefa cadastrada.</p>;
  }

  return (
    <ul className="space-y-3">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-4">
          <input
            type="checkbox"
            checked={tarefa.concluida}
            onChange={() => aoAlternar(tarefa.id)}
            aria-label={'Concluir ' + tarefa.descricao}
            className="h-5 w-5 accent-blue-600"
          />
          <span className={'min-w-0 flex-1 break-words ' + (tarefa.concluida ? 'text-slate-500 line-through' : 'text-slate-900')}>
            {tarefa.descricao}
          </span>
          <button type="button" onClick={() => aoRemover(tarefa.id)} className="font-medium text-red-700 hover:underline" aria-label={'Remover ' + tarefa.descricao}>
            Remover
          </button>
        </li>
      ))}
    </ul>
  );
}
