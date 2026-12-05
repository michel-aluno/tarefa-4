import React, { useState } from 'react';

export default function Formulario({ aoAdicionar }) {
  const [texto, setTexto] = useState('');

  function enviar(evento) {
    evento.preventDefault();
    const descricao = texto.trim();
    if (descricao === '') return;

    aoAdicionar(descricao);
    setTexto('');
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-5 sm:flex-row">
      <label htmlFor="nova-tarefa" className="sr-only">Nova tarefa</label>
      <input
        id="nova-tarefa"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        placeholder="Digite uma tarefa"
        className="min-w-0 flex-1 rounded border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-300"
      />
      <button type="submit" className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
        Adicionar tarefa
      </button>
    </form>
  );
}
