import { expect, inject, test } from 'vitest';

test('a página inicial retorna 200 e mostra Em Construção', async () => {
  const response = await fetch(inject('baseUrl'));

  expect(response.status).toBe(200);
  expect(await response.text()).toContain('<h1>Em Construção</h1>');
});

test('uma rota inexistente retorna 404', async () => {
  const response = await fetch(`${inject('baseUrl')}/rota-que-nao-existe`);

  expect(response.status).toBe(404);
  await response.body?.cancel();
});
