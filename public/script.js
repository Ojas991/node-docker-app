const list = document.getElementById('list');
const input = document.getElementById('title');

async function loadTodos() {
  const todos = await (await fetch('/todos')).json();
  list.replaceChildren(...todos.map(todo => {
    const item = document.createElement('li');
    item.textContent = todo.title;
    return item;
  }));
}

document.getElementById('form').addEventListener('submit', async event => {
  event.preventDefault();
  await fetch('/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: input.value })
  });
  input.value = '';
  loadTodos();
});

loadTodos();