import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../App.jsx';
import { TAXAS_FALSAS, criarEnvoltorio, criarStorageFalso } from './ambiente.jsx';

function abrir({ storage = criarStorageFalso(), rota = '/', buscar } = {}) {
  const busca = buscar ?? vi.fn().mockResolvedValue(TAXAS_FALSAS);
  const Envoltorio = criarEnvoltorio({ storage, buscar: busca, rota });
  const tela = render(<App />, { wrapper: Envoltorio });
  return { storage, tela, Envoltorio };
}

async function prontas() {
  await screen.findByText(/Cotações atualizadas em 03\/12\/2026/);
}

const converter = () => fireEvent.click(screen.getByRole('button', { name: 'Converter' }));
const digitar = (valor) => fireEvent.change(screen.getByLabelText('Valor:'), { target: { value: valor } });
const irPara = (nome) => fireEvent.click(screen.getByRole('link', { name: nome }));

const historicoSalvo = (storage) => JSON.parse(storage.dados['ch-historico']);

describe('fluxo do conversor', () => {
  it('calcula o resultado com as cotações injetadas', async () => {
    abrir();
    await prontas();
    expect(screen.getByText('R$ 100,00 = US$ 20,00 (1 BRL = US$ 0,20)')).toBeTruthy();
  });

  it('só grava no submit, não duplica a conversão idêntica e grava a nova', async () => {
    const { storage } = abrir();
    await prontas();
    digitar('50');
    expect(historicoSalvo(storage)).toEqual([]);
    converter();
    converter();
    expect(historicoSalvo(storage)).toHaveLength(1);
    digitar('60');
    converter();
    expect(historicoSalvo(storage).map((item) => item.valor)).toEqual([60, 50]);
  });

  it('não grava quando o valor é inválido', async () => {
    const { storage } = abrir();
    await prontas();
    digitar('');
    converter();
    expect(historicoSalvo(storage)).toEqual([]);
  });

  it('item do histórico recarrega o formulário e volta para a rota do conversor', async () => {
    const { storage } = abrir();
    await prontas();
    digitar('77');
    converter();
    digitar('1');
    irPara('Histórico');
    fireEvent.click(await screen.findByRole('button', { name: /77,00/ }));
    expect(screen.getByLabelText('Valor:').value).toBe('77');
    expect(historicoSalvo(storage)).toHaveLength(1);
  });

  it('limpar histórico persiste a lista vazia', async () => {
    const { storage } = abrir();
    await prontas();
    converter();
    irPara('Histórico');
    fireEvent.click(await screen.findByRole('button', { name: 'Limpar histórico' }));
    expect(storage.dados['ch-historico']).toBe('[]');
    expect(screen.getByText(/Nenhuma conversão ainda/).hidden).toBe(false);
  });

  it('favorita vira optgroup nos dois selects sem duplicar a opção, e persiste', async () => {
    const { storage } = abrir();
    await prontas();
    fireEvent.click(screen.getByTitle(/Favoritar: Bitcoin/));
    ['De:', 'Para:'].forEach((rotulo) => {
      const select = screen.getByLabelText(rotulo);
      const grupo = select.querySelector('optgroup');
      expect(grupo.label).toBe('Favoritas');
      expect(Array.from(grupo.children).map((o) => o.value)).toEqual(['BTC']);
      expect(select.querySelectorAll('option[value="BTC"]')).toHaveLength(1);
    });
    expect(storage.dados['ch-favoritas']).toBe('["BTC"]');
  });

  it('restaura preferências e favoritas ao remontar com o mesmo storage', async () => {
    const primeiro = abrir();
    await prontas();
    digitar('250');
    fireEvent.change(screen.getByLabelText('De:'), { target: { value: 'EUR' } });
    primeiro.tela.unmount();
    abrir({ storage: primeiro.storage });
    await prontas();
    expect(screen.getByLabelText('Valor:').value).toBe('250');
    expect(screen.getByLabelText('De:').value).toBe('EUR');
  });

  it('dados inválidos no storage caem nos padrões sem quebrar', async () => {
    const storage = criarStorageFalso({
      'ch-preferencias': '{{{',
      'ch-historico': '{}',
      'ch-favoritas': '"x"',
    });
    abrir({ storage });
    await prontas();
    expect(screen.getByLabelText('Valor:').value).toBe('100');
  });

  it('mostra erro quando a busca de cotações falha', async () => {
    abrir({ buscar: vi.fn().mockRejectedValue(new Error('rede')) });
    await screen.findByText(/Falha ao buscar cotações/);
    expect(screen.getByText('Não foi possível carregar as cotações agora.')).toBeTruthy();
  });

  it('rota desconhecida mostra a página não encontrada', async () => {
    abrir({ rota: '/xyz' });
    expect(await screen.findByText('Página não encontrada.')).toBeTruthy();
  });

  it('visitas contam uma vez por carga (StrictMode)', async () => {
    const { storage } = abrir({ storage: criarStorageFalso({ 'ch-visitas': '9' }) });
    await waitFor(() => expect(storage.dados['ch-visitas']).toBe('10'));
    expect(screen.getByText(/Visitante nº 10/)).toBeTruthy();
  });
});
