registrarProva({
  disciplina: "sdm",
  visaoGeral: `<p>Conceitos rápidos para responder a prova: a ideia central de cada ponto, sem aprofundar. As caixas <strong>"Como explicar"</strong> trazem uma frase pronta para questões abertas.</p>
  <div class="caixa nota"><p>Para detalhes, use as abas Revisão e Reforço. Base: AulaSD_3.pptx, AulaSD_4.pptx, U2 e U3 (Livros Didáticos) e o resumo enviado pelo Kevin.</p></div>`,
  fontes: [
    "Resumo para as provas (enviado pelo Kevin, 14/12/2026)",
    "AulaSD_3.pptx (latch, flip-flops, clock)",
    "U2 - Livro Didático, Aula 4 (flip-flops RS, JK, D e T)",
    "AulaSD_4.pptx e U3 - Livro Didático, Aulas 3 e 4 (RISC, CISC, MIPS, pipeline)",
    "Conhecimento geral: hazards, forwarding, micro-operações"
  ],
  modulos: [
    {
      id: "pv-memoria",
      titulo: "1. Circuitos sequenciais: latches e flip-flops",
      topicos: [
        {
          id: "pv-comb-seq",
          titulo: "Circuito combinacional x sequencial",
          fonte: "U2 - Livro Didático, Aula 1; AulaSD_3.pptx (Introdução)",
          html: `
            <table>
              <thead><tr><th></th><th>Combinacional</th><th>Sequencial</th></tr></thead>
              <tbody>
                <tr><td>Saída depende de</td><td>Só das <strong>entradas atuais</strong></td><td>Das entradas atuais <strong>e do estado anterior</strong></td></tr>
                <tr><td>Memória</td><td><strong>Não tem</strong></td><td><strong>Tem</strong> (guarda bits)</td></tr>
                <tr><td>Realimentação</td><td>Não (sinal vai só da entrada para a saída)</td><td>Sim (a saída volta para a entrada)</td></tr>
                <tr><td>Clock</td><td>Não usa</td><td>Geralmente usa (síncrono); latch é assíncrono</td></tr>
                <tr><td>Blocos</td><td>Portas lógicas (AND, OR, NOT...)</td><td>Latches e flip-flops + portas</td></tr>
                <tr><td>Exemplos</td><td>MUX, DEMUX, somador, subtrator, comparador, codificador, decodificador</td><td>Latch, flip-flop, contador, registrador, memória, máquina de estados</td></tr>
              </tbody>
            </table>
            <p>Uma CPU usa os dois: a parte combinacional (ULA) faz as contas; a sequencial (registradores) guarda o estado e controla a execução.</p>
            <div class="caixa exemplo" data-titulo="Exemplo do dia a dia"><p>Combinacional: uma calculadora que só mostra A + B enquanto você segura as teclas. Sequencial: o botão de elevador, que "lembra" do andar chamado mesmo depois que você solta.</p></div>
            <div class="caixa prova" data-titulo="Como explicar"><p>"No circuito combinacional a saída depende só das entradas daquele momento e não há memória. No sequencial a saída depende também do estado anterior, porque ele tem memória (flip-flops e latches) com realimentação."</p></div>`
        },
        {
          id: "pv-armazenar",
          titulo: "Como um latch armazena um bit",
          fonte: "AulaSD_3.pptx (Latch); U2 - Livro Didático, Aula 1 (combinacional x sequencial)",
          html: `
            <p>Latches e flip-flops são circuitos <strong>sequenciais</strong>: a saída depende das entradas <strong>e do estado anterior</strong>. Cada um guarda <strong>1 bit</strong>. São a base de registradores, contadores e memórias.</p>
            <dl class="campos">
              <dt>Como guarda</dt><dd>Duas portas (NOR ou NAND) <strong>cruzadas</strong>: a saída de uma volta como entrada da outra (<strong>realimentação</strong>). Uma sustenta a outra, e o valor fica "preso" mesmo depois que a entrada volta ao repouso.</dd>
              <dt>Entradas</dt><dd><strong>SET</strong> grava 1 (Q = 1); <strong>RESET</strong> grava 0 (Q = 0).</dd>
              <dt>Saídas</dt><dd>Q e Q̅, sempre complementares no funcionamento normal.</dd>
              <dt>Repouso</dt><dd>Nenhuma entrada ativa: <strong>mantém</strong> o último valor. Isso é a memória.</dd>
            </dl>
            <div class="caixa prova" data-titulo="Como explicar"><p>"O latch armazena um bit porque suas duas portas são ligadas em realimentação: a saída de uma alimenta a entrada da outra. Depois de um SET ou RESET, esse laço mantém o valor sozinho até chegar um novo comando."</p></div>`
        },
        {
          id: "pv-nor-nand",
          titulo: "Latch com NOR x latch com NAND (tabela verdade)",
          fonte: "AulaSD_3.pptx (Latch NOR e NAND); Atividade_avaliativa.pdf",
          html: `
            <p>A diferença é o <strong>nível que ativa</strong> as entradas: no NOR o comando é dado com <strong>1</strong>; no NAND, com <strong>0</strong> (entradas invertidas, S̅ e R̅).</p>
            <table>
              <thead><tr><th>Situação</th><th>NOR (ativo em 1)</th><th>NAND (ativo em 0)</th></tr></thead>
              <tbody>
                <tr><td>Mantém (repouso)</td><td>S = 0, R = 0</td><td>S̅ = 1, R̅ = 1</td></tr>
                <tr><td>SET (Q = 1)</td><td>S = 1, R = 0</td><td>S̅ = 0, R̅ = 1</td></tr>
                <tr><td>RESET (Q = 0)</td><td>S = 0, R = 1</td><td>S̅ = 1, R̅ = 0</td></tr>
                <tr><td>Proibido</td><td>S = 1, R = 1 → Q = Q̅ = <strong>0</strong></td><td>S̅ = 0, R̅ = 0 → Q = Q̅ = <strong>1</strong></td></tr>
              </tbody>
            </table>
            <ul>
              <li><strong>Por que proibido:</strong> Q e Q̅ ficam iguais (deixam de ser complementares) e, se as duas entradas voltarem ao repouso juntas, o estado final é imprevisível.</li>
              <li><strong>Memorização:</strong> NOR: repouso 00, proibido 11. NAND: o contrário, repouso 11, proibido 00.</li>
            </ul>
            <div class="caixa nota"><p>O AulaSD_3 diz que no NAND proibido Q = Q̅ = 0; pela lógica da porta NAND as duas saídas vão a 1 (como na tabela).</p></div>`
        },
        {
          id: "pv-flipflops",
          titulo: "Flip-flops (RS, JK, D, T) e latch x flip-flop",
          fonte: "U2 - Livro Didático, Aula 4; AulaSD_3.pptx (clock, flip-flops)",
          html: `
            <p><strong>Flip-flop</strong> = latch com <strong>clock</strong>: só muda de estado na <strong>borda</strong> do clock (subida ou descida). O <strong>latch</strong> responde ao <strong>nível</strong> da entrada (ou do enable) a qualquer momento.</p>
            <table>
              <thead><tr><th>Tipo</th><th>Comportamento na borda do clock</th></tr></thead>
              <tbody>
                <tr><td>RS</td><td>10: Q = 1 · 01: Q = 0 · 00: mantém · 11: <strong>proibido</strong></td></tr>
                <tr><td>JK</td><td>Igual ao RS, mas 11 <strong>inverte</strong> (toggle); não tem estado proibido</td></tr>
                <tr><td>D</td><td>Q recebe D (copia o dado). Usado para transferir e guardar dados</td></tr>
                <tr><td>T</td><td>T = 0: mantém · T = 1: inverte. Usado em contadores e divisores de frequência</td></tr>
              </tbody>
            </table>
            <ul>
              <li><strong>PRESET</strong> (Q = 1) e <strong>CLEAR</strong> (Q = 0) são assíncronas e têm prioridade sobre tudo.</li>
              <li>JK com J = K = 1 vira T; cada flip-flop T divide a frequência do clock por 2.</li>
            </ul>
            <div class="caixa prova" data-titulo="Como explicar"><p>"Latch e flip-flop guardam 1 bit. O latch muda sempre que a entrada muda; o flip-flop só muda na borda do clock, o que sincroniza o circuito. O JK resolve o estado proibido do RS trocando-o por inversão."</p></div>`
        }
      ]
    },
    {
      id: "pv-arquitetura",
      titulo: "2. CISC, RISC, pipeline e MIPS",
      topicos: [
        {
          id: "pv-cisc",
          titulo: "CISC",
          fonte: "Resumo do Kevin; U3 - Livro Didático, Aula 4; AulaSD_4.pptx",
          html: `
            <ul>
              <li>Conjunto <strong>grande</strong> de instruções, algumas complexas (uma instrução faz várias operações).</li>
              <li>Instruções de <strong>tamanho variável</strong> e <strong>vários ciclos</strong> de clock.</li>
              <li>O programa tem <strong>menos instruções</strong>; o hardware é mais complexo (usa microprogramação).</li>
              <li>Exemplo: <strong>x86</strong> (Intel, AMD).</li>
            </ul>
            <div class="caixa prova" data-titulo="Como explicar"><p>"CISC tem um conjunto grande de instruções complexas que fazem muito trabalho cada uma. O programa precisa de menos instruções, mas o processador é mais complicado."</p></div>`
        },
        {
          id: "pv-risc",
          titulo: "RISC",
          fonte: "Resumo do Kevin; U3 - Livro Didático, Aula 3; AulaSD_4.pptx",
          html: `
            <ul>
              <li>Conjunto <strong>pequeno</strong> de instruções simples, que executam em <strong>poucos ciclos</strong> (idealmente 1).</li>
              <li>Instruções de <strong>tamanho fixo</strong>.</li>
              <li><strong>Load/store:</strong> só LOAD e STORE acessam a memória; o resto trabalha em registradores.</li>
              <li><strong>Muitos registradores</strong>.</li>
              <li>O programa tem <strong>mais instruções</strong>; o hardware é mais simples e <strong>facilita o pipeline</strong>; menor consumo (celulares, portáteis).</li>
              <li>Exemplos: <strong>ARM, MIPS, RISC-V</strong>.</li>
            </ul>
            <div class="caixa prova" data-titulo="Como explicar"><p>"RISC tem um conjunto pequeno de instruções simples, rápidas e do mesmo tamanho. O programa precisa de mais instruções, mas o processador é mais simples e eficiente."</p></div>
            <div class="caixa nota"><p>Pegadinha: dizer que <strong>todas</strong> as instruções RISC executam <strong>obrigatoriamente em exatamente 1 ciclo</strong> é falso.</p></div>`
        },
        {
          id: "pv-comparacao",
          titulo: "CISC x RISC",
          fonte: "Resumo do Kevin; AulaSD_4.pptx",
          html: `
            <table>
              <thead><tr><th></th><th>CISC</th><th>RISC</th></tr></thead>
              <tbody>
                <tr><td>Conjunto de instruções</td><td>Grande, complexas</td><td>Pequeno, simples</td></tr>
                <tr><td>Instruções por programa</td><td>Menos</td><td>Mais</td></tr>
                <tr><td>Tamanho da instrução</td><td>Variável</td><td>Fixo</td></tr>
                <tr><td>Ciclos por instrução</td><td>Vários</td><td>Poucos (geralmente 1)</td></tr>
                <tr><td>Acesso à memória</td><td>Várias instruções acessam</td><td>Só load/store</td></tr>
                <tr><td>Complexidade fica</td><td>No hardware</td><td>No compilador</td></tr>
                <tr><td>Exemplo</td><td>x86</td><td>ARM, MIPS</td></tr>
              </tbody>
            </table>`
        },
        {
          id: "pv-pipeline",
          titulo: "Pipeline e hazards",
          fonte: "Resumo do Kevin; AulaSD_4.pptx (pipeline MIPS); hazards: conhecimento geral",
          html: `
            <p>Divide a execução em etapas e <strong>sobrepõe instruções</strong>, como uma linha de montagem (ou lavanderia: enquanto uma leva seca, a próxima lava).</p>
            <table>
              <thead><tr><th>Estágio</th><th>O que faz</th></tr></thead>
              <tbody>
                <tr><td>IF</td><td>Busca a instrução na memória (usando o PC)</td></tr>
                <tr><td>ID</td><td>Decodifica e lê os registradores</td></tr>
                <tr><td>EX</td><td>Executa na ULA (ou calcula endereço)</td></tr>
                <tr><td>MEM</td><td>Acessa a memória (só load/store)</td></tr>
                <tr><td>WB</td><td>Escreve o resultado no registrador</td></tr>
              </tbody>
            </table>
            <p><strong>Ganho:</strong> não deixa cada instrução mais rápida; aumenta a <strong>vazão</strong> (mais instruções terminadas por unidade de tempo).</p>
            <table>
              <thead><tr><th>Hazard (conflito)</th><th>Causa</th><th>Solução</th></tr></thead>
              <tbody>
                <tr><td>Estrutural</td><td>Duas instruções disputam o mesmo recurso</td><td>Duplicar recursos ou esperar</td></tr>
                <tr><td>De dados</td><td>Instrução precisa de um resultado ainda não pronto</td><td>Forwarding (adiantamento) ou stall (bolha)</td></tr>
                <tr><td>De controle</td><td>Desvio deixa incerta a próxima instrução</td><td>Previsão de desvio</td></tr>
              </tbody>
            </table>
            <div class="caixa prova" data-titulo="Como explicar"><p>"Pipeline é dividir a execução em etapas e sobrepor instruções, como uma linha de montagem. Cada instrução não fica mais rápida, mas o processador termina mais instruções no mesmo tempo."</p></div>`
        },
        {
          id: "pv-mips",
          titulo: "MIPS",
          fonte: "Resumo do Kevin; AulaSD_4.pptx (slides 25-34); U3 - Livro Didático, Aula 3",
          html: `
            <p>Arquitetura <strong>RISC</strong> clássica, muito usada no ensino.</p>
            <ul>
              <li>Instruções de <strong>32 bits</strong>, tamanho fixo.</li>
              <li><strong>32 registradores</strong> de uso geral.</li>
              <li><strong>Load/store</strong>.</li>
              <li><strong>Pipeline de 5 estágios</strong> (IF, ID, EX, MEM, WB).</li>
            </ul>
            <table>
              <thead><tr><th>Formato</th><th>Uso</th><th>Exemplos</th></tr></thead>
              <tbody>
                <tr><td>Tipo R</td><td>Operações entre registradores</td><td>add, sub, and, or</td></tr>
                <tr><td>Tipo I</td><td>Com constante (imediato), memória e desvio condicional</td><td>addi, lw, sw, beq</td></tr>
                <tr><td>Tipo J</td><td>Saltos incondicionais</td><td>j, jal</td></tr>
              </tbody>
            </table>
            <div class="caixa prova" data-titulo="Como explicar"><p>"MIPS é uma arquitetura RISC com instruções simples de 32 bits e tamanho fixo, onde só load e store acessam a memória. É o exemplo clássico de pipeline de 5 estágios."</p></div>`
        },
        {
          id: "pv-ligacao",
          titulo: "Ligação entre os conceitos",
          fonte: "Resumo do Kevin; micro-operações: conhecimento geral",
          html: `
            <p>O RISC foi pensado para aproveitar o pipeline: instruções simples e do mesmo tamanho passam pelas etapas de forma uniforme. O MIPS é o exemplo prático. Processadores CISC modernos (x86) também usam pipeline: por dentro, quebram as instruções complexas em <strong>micro-operações</strong> parecidas com as do RISC.</p>
            <div class="caixa prova" data-titulo="Cenário típico de prova"><p>Dispositivo portátil, baixo consumo, eficiência → <strong>RISC</strong> (ARM). Computador de uso geral, compatibilidade com software, instruções complexas → <strong>CISC</strong> (x86).</p></div>`
        }
      ]
    }
  ]
});
