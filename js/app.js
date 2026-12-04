(function () {
  'use strict';

  var BCB = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.';
  var GECKO = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl';

  var FIAT = ['BRL', 'USD', 'EUR'];

  var LIMITE_HISTORICO = 10;
  var CHAVES = {
    preferencias: 'ch-preferencias',
    historico: 'ch-historico',
    favoritas: 'ch-favoritas',
    visitas: 'ch-visitas',
  };
  var TEXTOS = {
    favoritas: 'Favoritas',
    estrela: { true: '\u2605', false: '\u2606' },
    acao: { true: 'Remover dos favoritos: ', false: 'Favoritar: ' },
  };

  function criarArmazem(chave, valorInicial) {
    var inicial = JSON.stringify(valorInicial);

    function padrao() {
      return JSON.parse(inicial);
    }

    function mesmoTipo(lido) {
      return lido !== null && typeof lido === typeof valorInicial &&
        Array.isArray(lido) === Array.isArray(valorInicial);
    }

    return {
      ler: function () {
        try {
          var bruto = localStorage.getItem(chave);
          if (bruto === null) return padrao();
          var lido = JSON.parse(bruto);
          if (!mesmoTipo(lido)) return padrao();
          return lido;
        } catch (e) {
          return padrao();
        }
      },
      gravar: function (valor) {
        try {
          localStorage.setItem(chave, JSON.stringify(valor));
          return true;
        } catch (e) {
          return false;
        }
      },
    };
  }

  var armazemPreferencias = criarArmazem(CHAVES.preferencias, {});
  var armazemHistorico = criarArmazem(CHAVES.historico, []);
  var armazemFavoritas = criarArmazem(CHAVES.favoritas, []);
  var armazemVisitas = criarArmazem(CHAVES.visitas, 0);

  var state = {
    rates: { BRL: 1 },
    date: null,
    loading: false,
    favoritas: [],
    historico: [],
  };

  var form = document.getElementById('conversor-form');
  var valorInput = document.getElementById('valor');
  var deSelect = document.getElementById('de');
  var paraSelect = document.getElementById('para');
  var resultado = document.getElementById('resultado');
  var statusEl = document.getElementById('status');
  var favoritasLista = document.getElementById('favoritas-lista');
  var historicoLista = document.getElementById('historico-lista');
  var historicoVazio = document.getElementById('historico-vazio');
  var historicoLimpar = document.getElementById('historico-limpar');

  var moedas = Array.prototype.map.call(deSelect.options, function (opt) {
    return { codigo: opt.value, nome: opt.textContent };
  });
  var codigos = moedas.map(function (m) {
    return m.codigo;
  });

  function elemento(tag, texto) {
    var el = document.createElement(tag);
    el.textContent = texto || '';
    return el;
  }

  function setStatus(msg) {
    if (statusEl) statusEl.textContent = msg;
  }

  function parseValor(raw) {
    var n = parseFloat(String(raw).replace(',', '.'));
    return isNaN(n) || n < 0 ? null : n;
  }

  function formatMoeda(valor, moeda) {
    if (moeda === 'BTC') return valor.toFixed(8) + ' BTC';
    try {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda }).format(valor);
    } catch (e) {
      return valor.toFixed(2) + ' ' + moeda;
    }
  }

  function converter(valor, de, para) {
    if (!(de in state.rates) || !(para in state.rates)) return null;
    var emBRL = valor * state.rates[de];
    return emBRL / state.rates[para];
  }

  function entradaAtual() {
    return { valor: parseValor(valorInput.value), de: deSelect.value, para: paraSelect.value };
  }

  function conversaoAtual() {
    var entrada = entradaAtual();
    if (entrada.valor === null) return null;
    var out = converter(entrada.valor, entrada.de, entrada.para);
    if (out === null) return null;
    entrada.resultado = out;
    return entrada;
  }

  function render() {
    var entrada = entradaAtual();
    var valor = entrada.valor;
    var de = entrada.de;
    var para = entrada.para;
    if (valor === null) {
      resultado.innerHTML = '<h3>Resultado</h3><p>Digite um valor válido (número maior ou igual a zero).</p>';
      return;
    }
    var out = converter(valor, de, para);
    if (out === null) {
      resultado.innerHTML = '<h3>Resultado</h3><p>Cotação indisponível. Tente recarregar a página.</p>';
      return;
    }
    resultado.innerHTML =
      '<h3>Resultado</h3>' +
      '<p class="valor">' + formatMoeda(out, para) + '</p>' +
      '<p><small>' + formatMoeda(valor, de) + ' = ' + formatMoeda(out, para) +
      ' (1 ' + de + ' = ' + formatMoeda(state.rates[de] / state.rates[para], para) + ')</small></p>';
  }

  function salvarPreferencias() {
    armazemPreferencias.gravar({ valor: valorInput.value, de: deSelect.value, para: paraSelect.value });
  }

  function aplicarMoeda(select, codigo) {
    if (!codigos.includes(codigo)) return;
    select.value = codigo;
  }

  function aplicarPreferencias() {
    var salvas = armazemPreferencias.ler();
    aplicarMoeda(deSelect, salvas.de);
    aplicarMoeda(paraSelect, salvas.para);
    if (typeof salvas.valor !== 'string' || parseValor(salvas.valor) === null) return;
    valorInput.value = salvas.valor;
  }

  function adicionarOpcoes(destino, lista) {
    lista.forEach(function (m) {
      var opcao = elemento('option', m.nome);
      opcao.value = m.codigo;
      destino.appendChild(opcao);
    });
  }

  function adicionarGrupo(select, rotulo, lista) {
    if (lista.length === 0) return;
    var grupo = document.createElement('optgroup');
    grupo.label = rotulo;
    adicionarOpcoes(grupo, lista);
    select.appendChild(grupo);
  }

  function montarSelect(select) {
    var atual = select.value;
    var favoritas = moedas.filter(function (m) {
      return state.favoritas.includes(m.codigo);
    });
    var outras = moedas.filter(function (m) {
      return !state.favoritas.includes(m.codigo);
    });
    select.textContent = '';
    adicionarGrupo(select, TEXTOS.favoritas, favoritas);
    adicionarOpcoes(select, outras);
    select.value = atual;
  }

  function montarSelects() {
    montarSelect(deSelect);
    montarSelect(paraSelect);
  }

  function renderFavoritas() {
    favoritasLista.textContent = '';
    moedas.forEach(function (m) {
      var favorita = state.favoritas.includes(m.codigo);
      var botao = elemento('button', TEXTOS.estrela[favorita] + ' ' + m.codigo);
      botao.type = 'button';
      botao.dataset.codigo = m.codigo;
      botao.setAttribute('aria-pressed', String(favorita));
      botao.title = TEXTOS.acao[favorita] + m.nome;
      var item = document.createElement('li');
      item.appendChild(botao);
      favoritasLista.appendChild(item);
    });
  }

  var ALTERNAR_FAVORITA = {
    true: function (lista, codigo) {
      return lista.filter(function (c) {
        return c !== codigo;
      });
    },
    false: function (lista, codigo) {
      return lista.concat([codigo]);
    },
  };

  function alternarFavorita(codigo) {
    state.favoritas = ALTERNAR_FAVORITA[state.favoritas.includes(codigo)](state.favoritas, codigo);
    armazemFavoritas.gravar(state.favoritas);
    montarSelects();
    renderFavoritas();
    salvarPreferencias();
  }

  function entradaHistoricoValida(item) {
    return item !== null && typeof item === 'object' &&
      typeof item.valor === 'number' && isFinite(item.valor) &&
      typeof item.resultado === 'number' && isFinite(item.resultado) &&
      codigos.includes(item.de) && codigos.includes(item.para) &&
      typeof item.data === 'string' && !isNaN(Date.parse(item.data));
  }

  function chaveConversao(item) {
    return [item.valor, item.de, item.para, item.resultado].join('|');
  }

  function renderHistorico() {
    historicoLista.textContent = '';
    state.historico.forEach(function (item, indice) {
      var botao = document.createElement('button');
      botao.type = 'button';
      botao.dataset.indice = indice;
      botao.appendChild(elemento('span', formatMoeda(item.valor, item.de) + ' \u2192 ' + formatMoeda(item.resultado, item.para)));
      botao.appendChild(elemento('small', new Date(item.data).toLocaleString('pt-BR')));
      var li = document.createElement('li');
      li.appendChild(botao);
      historicoLista.appendChild(li);
    });
    historicoVazio.hidden = state.historico.length > 0;
    historicoLimpar.hidden = state.historico.length === 0;
  }

  function registrarHistorico(conversao) {
    if (!conversao) return;
    var recente = state.historico[0];
    if (recente && chaveConversao(recente) === chaveConversao(conversao)) return;
    var item = {
      valor: conversao.valor,
      de: conversao.de,
      para: conversao.para,
      resultado: conversao.resultado,
      data: new Date().toISOString(),
    };
    state.historico = [item].concat(state.historico).slice(0, LIMITE_HISTORICO);
    armazemHistorico.gravar(state.historico);
    renderHistorico();
  }

  function limparHistorico() {
    state.historico = [];
    armazemHistorico.gravar(state.historico);
    renderHistorico();
  }

  function carregarConversao(item) {
    valorInput.value = String(item.valor);
    deSelect.value = item.de;
    paraSelect.value = item.para;
    aoMudar();
  }

  function aoMudar() {
    render();
    salvarPreferencias();
  }

  function fetchJSON(url) {
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  function carregarCotacoes() {
    if (state.loading) return;
    state.loading = true;
    setStatus('Buscando cotações…');
    Promise.all([
      fetchJSON(BCB + '1/dados/ultimos/1?formato=json'),
      fetchJSON(BCB + '21619/dados/ultimos/1?formato=json'),
      fetchJSON(GECKO),
    ]).then(function (resp) {
      var usd = parseFloat(resp[0][0].valor);
      var eur = parseFloat(resp[1][0].valor);
      var btc = resp[2] && resp[2].bitcoin && resp[2].bitcoin.brl;
      if (!(usd > 0) || !(eur > 0) || !(btc > 0)) throw new Error('cotação inválida');
      state.rates.USD = usd;
      state.rates.EUR = eur;
      state.rates.BTC = btc;
      state.date = resp[0][0].data;
      state.loading = false;
      setStatus('Cotações atualizadas em ' + state.date + ' (BCB + CoinGecko).');
      render();
    }).catch(function () {
      state.loading = false;
      setStatus('Falha ao buscar cotações. Verifique sua conexão e recarregue.');
      resultado.innerHTML = '<h3>Resultado</h3><p>Não foi possível carregar as cotações agora.</p>';
    });
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    aoMudar();
    registrarHistorico(conversaoAtual());
  });
  [valorInput, deSelect, paraSelect].forEach(function (el) {
    el.addEventListener('input', aoMudar);
    el.addEventListener('change', aoMudar);
  });
  favoritasLista.addEventListener('click', function (ev) {
    var botao = ev.target.closest('button');
    if (!botao) return;
    alternarFavorita(botao.dataset.codigo);
  });
  historicoLista.addEventListener('click', function (ev) {
    var botao = ev.target.closest('button');
    if (!botao) return;
    carregarConversao(state.historico[botao.dataset.indice]);
  });
  historicoLimpar.addEventListener('click', limparHistorico);

  state.favoritas = armazemFavoritas.ler().filter(function (codigo) {
    return codigos.includes(codigo);
  });
  state.historico = armazemHistorico.ler().filter(entradaHistoricoValida).slice(0, LIMITE_HISTORICO);
  montarSelects();
  renderFavoritas();
  aplicarPreferencias();
  renderHistorico();
  carregarCotacoes();

  var visitasEl = document.getElementById('visitas');
  if (visitasEl) {
    var n = armazemVisitas.ler() + 1;
    var gravou = armazemVisitas.gravar(n);
    visitasEl.textContent = {
      true: 'Visitante nº ' + n + ' — obrigado pela visita! Assine o livro de visitas.',
      false: '',
    }[gravou];
  }
})();
