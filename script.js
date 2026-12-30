const textarea = document.getElementById("mensagem");
const btnColar = document.getElementById("btn-colar");
const btnLimpar = document.getElementById("btn-limpar");
const btnAnalisar = document.getElementById("btn-analisar");
const btnExplicar = document.getElementById("btn-explicar");
const resultado = document.getElementById("resultado");

const sinaisPerigo = [
  { palavra: "urgente", motivo: "tenta apressar-te para não pensares com calma" },
  { palavra: "último aviso", motivo: "cria pressão ou medo artificial" },
  { palavra: "clique aqui", motivo: "pede para abrir uma ligação que pode ser falsa" },
  { palavra: "código", motivo: "pedir códigos de segurança/SMS é um sinal clássico de burla" },
  { palavra: "pin", motivo: "nunca deves partilhar o teu PIN" },
  { palavra: "mb way", motivo: "atenção a pedidos ou pagamentos inesperados por MB WAY" },
  { palavra: "encomenda", motivo: "burlas de entregas falsas e taxas pequenas são muito comuns" },
  { palavra: "conta bloqueada", motivo: "usa o medo de perder acesso para te fazer agir rápido" },
  { palavra: "prémio", motivo: "promessas de ganhos fáceis costumam ser isco" }
];

const linksSuspeitos = [
  { padrao: "bit.ly", motivo: "link encurtado (esconde o site verdadeiro)" },
  { padrao: "tinyurl", motivo: "link encurtado (esconde o site verdadeiro)" },
  { padrao: "http://", motivo: "ligação sem segurança (falta o 's' em https://)" },
  { padrao: ".xyz", motivo: "domínio pouco comum frequentemente usado em esquemas" },
  { padrao: ".top", motivo: "domínio pouco comum frequentemente usado em esquemas" }
];

const dicionarioSimples = [
  { termo: "notificação", traducao: "aviso oficial ou recado importante" },
  { termo: "regularização", traducao: "pôr uma situação ou pagamento em dia" },
  { termo: "regularizar", traducao: "resolver ou pagar o que está pendente" },
  { termo: "prazo", traducao: "data limite para fazer alguma coisa" },
  { termo: "autenticação", traducao: "confirmar que és mesmo tu" },
  { termo: "retenção", traducao: "ficou parado ou guardado" },
  { termo: "retida", traducao: "ficou parada (não avançou)" },
  { termo: "inadimplência", traducao: "atraso num pagamento" },
  { termo: "coima", traducao: "multa (dinheiro a pagar por atraso ou regra quebrada)" },
  { termo: "entidade", traducao: "instituição, empresa ou organização" },
  { termo: "verificação", traducao: "confirmação de dados" }
];

btnColar.addEventListener("click", async () => {
  try {
    const texto = await navigator.clipboard.readText();
    textarea.value = texto;
    textarea.focus();
  } catch (erro) {
    resultado.className = "resultado risco-medio";
    resultado.innerHTML = "<strong>Nota:</strong> O navegador bloqueou a colagem automática. Podes colar normalmente dentro da caixa.";
  }
});

btnLimpar.addEventListener("click", () => {
  textarea.value = "";
  resultado.className = "resultado";
  resultado.innerHTML = "<p>O resultado vai aparecer aqui.</p>";
  textarea.focus();
});

btnAnalisar.addEventListener("click", () => {
  const textoOriginal = textarea.value.trim();

  if (!textoOriginal) {
    resultado.className = "resultado risco-medio";
    resultado.innerHTML = "<strong>Atenção:</strong> Escreve ou cola primeiro uma mensagem na caixa acima.";
    return;
  }

  const textoMinusculo = textoOriginal.toLowerCase();
  const encontrados = [];

  sinaisPerigo.forEach((item) => {
    if (textoMinusculo.includes(item.palavra)) {
      encontrados.push({ item: item.palavra, motivo: item.motivo });
    }
  });

  linksSuspeitos.forEach((link) => {
    if (textoMinusculo.includes(link.padrao)) {
      encontrados.push({ item: link.padrao, motivo: link.motivo });
    }
  });

  if (encontrados.length >= 2) {
    resultado.className = "resultado risco-alto";
    const listaMotivos = encontrados
      .map((e) => `<li><strong>"${e.item}"</strong>: ${e.motivo}.</li>`)
      .join("");

    resultado.innerHTML = `
      <h3>Risco Alto (Provável Burla)</h3>
      <p><strong>O que fazer:</strong> Não cliques em links nem partilhes dados ou códigos. Confirma sempre por um contacto oficial que já conheças.</p>
      <p><strong>Sinais detetados:</strong></p>
      <ul>${listaMotivos}</ul>
    `;
  } else if (encontrados.length === 1) {
    const e = encontrados[0];
    resultado.className = "resultado risco-medio";
    resultado.innerHTML = `
      <h3>Risco Médio (Tenha Cuidado)</h3>
      <p><strong>O que fazer:</strong> Lê com calma e confirma se estavas à espera desta mensagem antes de responder ou clicar.</p>
      <p><strong>Sinal detetado:</strong> <strong>"${e.item}"</strong> — ${e.motivo}.</p>
    `;
  } else {
    resultado.className = "resultado risco-baixo";
    resultado.innerHTML = `
      <h3>Sem Sinais Óbvios de Burla</h3>
      <p>Não encontrámos palavras ou links de alerta típicos nesta análise básica, mas mantém sempre atenção se pedirem dinheiro, palavras-passe ou dados pessoais.</p>
    `;
  }
});

btnExplicar.addEventListener("click", () => {
  const textoOriginal = textarea.value.trim();

  if (!textoOriginal) {
    resultado.className = "resultado risco-medio";
    resultado.innerHTML = "<strong>Atenção:</strong> Escreve ou cola primeiro um texto na caixa acima.";
    return;
  }

  const textoMinusculo = textoOriginal.toLowerCase();
  const explicacoes = dicionarioSimples.filter((d) =>
    textoMinusculo.includes(d.termo)
  );

  resultado.className = "resultado";

  if (explicacoes.length > 0) {
    const lista = explicacoes
      .map((d) => `<li><strong>${d.termo}</strong> = ${d.traducao}.</li>`)
      .join("");

    resultado.innerHTML = `
      <h3>Explicação Simples</h3>
      <p>Encontrámos alguns termos mais formais no texto. Eis o que significam:</p>
      <ul>${lista}</ul>
    `;
  } else {
    resultado.innerHTML = `
      <h3>Explicação Simples</h3>
      <p>O texto não tem termos difíceis do nosso dicionário básico. Se tiveres dúvidas sobre uma frase específica, mostra-a a alguém de confiança ou lê com calma antes de agir.</p>
    `;
  }
});