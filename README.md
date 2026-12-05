# Tarefa 4 — Gerenciador de tarefas

Aplicação React para praticar o compartilhamento de estado entre componentes e efeitos colaterais com useEffect.

## Tecnologias

- React com Vite
- Tailwind CSS

## Como executar

Na pasta do projeto, com Node.js e npm instalados:

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite. Para compilar a aplicação, use `npm run build`.

## Funcionamento

O App guarda a lista de tarefas. O componente Formulario envia a descrição de uma nova tarefa ao App por uma função recebida via props. O componente Lista recebe as tarefas e as funções para concluir ou remover. O número de pendências aparece na tela e no título da aba. Outro efeito atualiza o tempo em que a página está aberta a cada segundo e limpa o intervalo ao desmontar o componente.

## Reflexão

**O que acontece se omitirmos o array de dependências do useEffect?** Sem esse array, o efeito é executado após toda renderização. Isso pode causar trabalho desnecessário e, se o efeito atualizar um estado a cada vez, pode provocar um ciclo de renderizações. Com `[pendentes]`, o efeito do título roda quando a quantidade de pendências muda. Com `[]`, o timer é criado uma vez e removido pela função de limpeza.

**Como funciona o fluxo de dados no lifting state up?** O estado compartilhado sobe para o componente pai mais próximo. O pai passa os dados aos filhos por props; os filhos avisam sobre ações chamando funções também recebidas por props. Neste projeto, Formulario envia uma nova descrição ao App, o App atualiza sua lista e passa a nova lista para Lista. Assim, ambos trabalham com a mesma fonte de dados.
