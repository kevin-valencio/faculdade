registrarProva({
  disciplina: "fia",
  visaoGeral: `<p>Conceitos rápidos para responder a prova: a ideia central de cada ponto, sem aprofundar. As caixas <strong>"Como explicar"</strong> trazem uma frase pronta para questões abertas.</p>
  <div class="caixa nota"><p>Para detalhes, use as abas Revisão e Reforço. Base: U1 a U4 (Livros Didáticos), Aulas 01 a 03 e o resumo enviado pelo Kevin. Trechos que não estão no material (ex.: soluções do vanishing gradient) são conhecimento geral.</p></div>`,
  fontes: [
    "Resumo para as provas (enviado pelo Kevin, 14/12/2026)",
    "U1 - Livro Didático (IA forte e fraca, metodologias, paradigmas de aprendizagem)",
    "U2 - Livro Didático e Aula 03 - Modelos de Aprendizado (tipos de aprendizado e tarefas)",
    "U3 - Livro Didático (lógica fuzzy)",
    "U4 - Livro Didático (Perceptron, MLP, redes profundas, CNN, retropropagação)",
    "Conhecimento geral: soluções do vanishing gradient, Minsky e Papert, detalhes de CNN"
  ],
  modulos: [
    {
      id: "pv-ia",
      titulo: "1. IA: forte x fraca, metodologias e campos",
      topicos: [
        {
          id: "pv-forte-fraca",
          titulo: "IA forte x IA fraca",
          fonte: "U1 - Livro Didático, Aula 1.2; Aulas 01 e 02",
          html: `
            <table>
              <thead><tr><th></th><th>IA fraca</th><th>IA forte</th></tr></thead>
              <tbody>
                <tr><td>Ideia</td><td><strong>Simula</strong> inteligência, sem compreender</td><td>Teria <strong>compreensão real</strong>, consciência e intenção</td></tr>
                <tr><td>Existe?</td><td>Sim, é toda a IA de hoje</td><td>Não; é teórica</td></tr>
                <tr><td>Exemplos</td><td>ChatGPT, assistentes virtuais, filtro de spam, reconhecimento facial, carro autônomo</td><td>Nenhum real (ficção científica)</td></tr>
              </tbody>
            </table>
            <p><strong>Quarto Chinês (Searle, 1980):</strong> uma pessoa segue um manual e responde em chinês sem entender chinês. Mostra que manipular símbolos (sintaxe) não é entender (semântica). É o argumento contra a IA forte e contra o Teste de Turing como prova de inteligência.</p>
            <p><strong>Teste de Turing:</strong> se um juiz não distingue a máquina de um humano numa conversa por texto, a máquina "passa".</p>
            <div class="caixa prova" data-titulo="Como explicar"><p>"IA fraca simula comportamento inteligente para tarefas específicas, sem entender o que faz; é a que existe hoje. IA forte teria compreensão e consciência reais, como um humano, e ainda é só teórica."</p></div>`
        },
        {
          id: "pv-metodologias",
          titulo: "Metodologias (enfoques) da IA",
          fonte: "U1 - Livro Didático, Aula 1.2; Aula 02 - Introdução_Metodologias; LIVRO_UNICO, Seção 1.2",
          html: `
            <table>
              <thead><tr><th>Enfoque</th><th>Ideia central</th><th>Exemplo</th></tr></thead>
              <tbody>
                <tr><td>Simbólico</td><td>Conhecimento em símbolos e regras "se-então" escritas por pessoas</td><td>Sistemas especialistas (MYCIN), chatterbots, PROLOG</td></tr>
                <tr><td>Subsimbólico (conexionista)</td><td>Redes de neurônios artificiais aprendem padrões com os dados, sem regras explícitas</td><td>Redes neurais, reconhecimento de imagem e voz</td></tr>
                <tr><td>Estatístico</td><td>Probabilidade e modelos matemáticos; rápido e preciso, mas pouco flexível</td><td>Mineração de dados, recomendação da Netflix</td></tr>
                <tr><td>Evolucionista</td><td>Imita a evolução biológica (seleção, cruzamento, mutação)</td><td>Algoritmos genéticos</td></tr>
              </tbody>
            </table>
            <p><strong>Três enfoques de Shapiro:</strong> psicologia computacional (sistema com comportamento humano), filosofia computacional (mente que pensa por si), ciência computacional (sistema que age por si).</p>
            <div class="caixa prova" data-titulo="Associação rápida"><p>"Se-então" = simbólico. Rede neural = conexionista. Probabilidade = estatístico. Algoritmo genético = evolucionista.</p></div>`
        },
        {
          id: "pv-quatro-campos",
          titulo: "Os quatro campos",
          fonte: "U1 - Livro Didático, Aula 1.2 (Rosa, 2011; Russell e Norvig, 2013); Aula 02",
          html: `
            <p>Russell e Norvig organizam as definições de IA em dois eixos: <strong>pensar x agir</strong> e <strong>como humano x racionalmente</strong>.</p>
            <table>
              <thead><tr><th></th><th>Como ser humano</th><th>Racionalmente</th></tr></thead>
              <tbody>
                <tr><td>Pensar</td><td><strong>Pensa como humano</strong>: modela a mente humana (ciência cognitiva)</td><td><strong>Pensa racionalmente</strong>: segue a lógica formal, raciocínio correto</td></tr>
                <tr><td>Agir</td><td><strong>Age como humano</strong>: comportamento indistinguível de uma pessoa (Teste de Turing)</td><td><strong>Age racionalmente</strong>: agente que faz a melhor ação para atingir o objetivo (agente racional)</td></tr>
              </tbody>
            </table>
            <div class="caixa nota"><p>Se a questão falar em "quatro campos de estudo" no sentido da Aula 02, ela se refere aos quatro enfoques do tópico anterior: simbólico, subsimbólico, estatístico e evolucionista.</p></div>`
        }
      ]
    },
    {
      id: "pv-aprendizado",
      titulo: "2. Paradigmas de aprendizado e suas tarefas",
      topicos: [
        {
          id: "pv-paradigmas",
          titulo: "Tipos de aprendizado e tarefas",
          fonte: "U1 - Livro Didático, Aula 1.3; U2 - Livro Didático, Aula 2.1; Aula 03 - Modelos de Aprendizado",
          html: `
            <table>
              <thead><tr><th>Tipo</th><th>Como aprende</th><th>Tarefas</th><th>Exemplo</th></tr></thead>
              <tbody>
                <tr><td>Supervisionado</td><td>Dados <strong>com rótulo</strong> (resposta certa)</td><td><strong>Classificação</strong> (classe) e <strong>regressão</strong> (número)</td><td>Spam ou não; preço de casa</td></tr>
                <tr><td>Não supervisionado</td><td>Dados <strong>sem rótulo</strong>; descobre estrutura</td><td><strong>Clusterização</strong>, <strong>regras de associação</strong>, <strong>redução de dimensionalidade</strong>, detecção de anomalias</td><td>Perfis de clientes; "quem compra pão compra leite"</td></tr>
                <tr><td>Semissupervisionado</td><td><strong>Poucos</strong> rotulados + <strong>muitos</strong> sem rótulo</td><td>Classificação com poucos rótulos; recomendação</td><td>Streaming (avaliados x não avaliados)</td></tr>
                <tr><td>Por reforço</td><td><strong>Recompensa ou penalidade</strong> por tentativa e erro</td><td>Decisão sequencial: jogos, robótica, navegação</td><td>Robô no labirinto; AlphaGo</td></tr>
              </tbody>
            </table>
            <p><strong>Reforço, elementos:</strong> agente (quem decide), ambiente, estado, ação e recompensa. O objetivo é maximizar a recompensa acumulada.</p>
            <div class="caixa prova" data-titulo="Pegadinhas"><ul>
              <li>Classificação usa classes <strong>conhecidas</strong>; clusterização <strong>descobre</strong> grupos.</li>
              <li>Regressão logística é de <strong>classificação</strong>.</li>
              <li>KNN é supervisionado; K-Means é não supervisionado.</li>
            </ul></div>`
        },
        {
          id: "pv-ml-dl",
          titulo: "Machine Learning x Deep Learning",
          fonte: "Resumo do Kevin; U2 e U4 - Livros Didáticos",
          html: `
            <p><strong>Machine learning (ML):</strong> algoritmos que aprendem padrões com dados, sem regras programadas explicitamente (Samuel). Ex.: regressão linear, árvore de decisão, SVM.</p>
            <p><strong>Deep learning (DL):</strong> subárea do ML que usa redes neurais com <strong>muitas camadas</strong>.</p>
            <table>
              <thead><tr><th></th><th>ML clássico</th><th>Deep learning</th></tr></thead>
              <tbody>
                <tr><td>Atributos</td><td>Escolhidos por uma pessoa (feature engineering)</td><td>Aprendidos pela própria rede</td></tr>
                <tr><td>Volume de dados</td><td>Funciona com pouco</td><td>Precisa de muito</td></tr>
                <tr><td>Processamento</td><td>CPU comum</td><td>Geralmente GPU</td></tr>
                <tr><td>Interpretação</td><td>Mais fácil</td><td>Mais difícil ("caixa-preta")</td></tr>
                <tr><td>Uso típico</td><td>Dados em tabela</td><td>Imagem, voz, texto</td></tr>
              </tbody>
            </table>
            <div class="caixa prova" data-titulo="Como explicar"><p>"Todo deep learning é machine learning, mas nem todo machine learning é deep learning. No ML clássico a pessoa escolhe as características; no DL a rede aprende sozinha, mas precisa de muito mais dados e processamento."</p></div>
            <div class="caixa nota"><p>Pegadinhas da prova: DL <strong>não</strong> elimina a preparação dos dados, e ML <strong>não</strong> exige mais dados que DL.</p></div>`
        }
      ]
    },
    {
      id: "pv-fuzzy",
      titulo: "3. Lógica fuzzy",
      topicos: [
        {
          id: "pv-fuzzy-conceito",
          titulo: "Conceito, pertinência e etapas",
          fonte: "U3 - Livro Didático (lógica nebulosa)",
          html: `
            <p><strong>Ideia:</strong> a lógica clássica só aceita verdadeiro (1) ou falso (0). A fuzzy aceita <strong>graus de verdade entre 0 e 1</strong>, como o raciocínio humano ("está meio quente"). Criada por Lotfi Zadeh (1965).</p>
            <dl class="campos">
              <dt>Grau de pertinência μ(x)</dt><dd>Quanto um elemento pertence a um conjunto, de 0 a 1. Ex.: 28 °C = 0,8 "quente" e 0,2 "agradável". Um valor pode pertencer a vários conjuntos ao mesmo tempo.</dd>
              <dt>Pertinência ≠ probabilidade</dt><dd>0,8 quente é "quanto" é quente (grau), não a "chance" de ser quente.</dd>
              <dt>Funções de pertinência</dt><dd>Formatos variados (triangular, trapezoidal, gaussiana); podem ser crescentes, decrescentes ou subir e descer. São <strong>subjetivas</strong>: dependem do especialista e do problema.</dd>
            </dl>
            <div class="caixa definicao" data-titulo="Etapas do sistema fuzzy"><ol>
              <li><strong>Fuzzificação:</strong> número de entrada → graus de pertinência (28 °C → quente 0,8).</li>
              <li><strong>Inferência:</strong> aplica regras "se-então" (SE quente ENTÃO ventilador alto). E = mínimo, OU = máximo, NÃO = 1 − μ.</li>
              <li><strong>Defuzzificação:</strong> resultado fuzzy → um número para a ação (ex.: centroide → ventilador em 75%).</li>
            </ol></div>
            <div class="caixa prova" data-titulo="Como explicar"><p>"A lógica fuzzy trabalha com graus de verdade entre 0 e 1 em vez de só verdadeiro ou falso. O valor medido é fuzzificado, passa por regras se-então e é defuzzificado em um número para controlar o sistema."</p></div>`
        }
      ]
    },
    {
      id: "pv-redes",
      titulo: "4. Redes neurais",
      topicos: [
        {
          id: "pv-perceptron",
          titulo: "Perceptron e o problema do XOR",
          fonte: "U4 - Livro Didático, Aulas 4.1 e 4.2; resumo do Kevin; Minsky e Papert (conhecimento geral)",
          html: `
            <p>Neurônio artificial mais simples (Rosenblatt, 1958). Classificador <strong>binário</strong> de <strong>camada única</strong>, com aprendizado supervisionado.</p>
            <div class="formula">z = w₁x₁ + w₂x₂ + ... + wₙxₙ + b &nbsp;→&nbsp; saída 1 se z ≥ 0, senão 0</div>
            <p><strong>Aprende</strong> ajustando os pesos só quando erra: <code>w ← w + η·(y − ŷ)·x</code> (η = taxa de aprendizagem, y = esperado, ŷ = obtido).</p>
            <p><strong>Geometria:</strong> traça uma <strong>fronteira linear</strong> (reta em 2D, hiperplano em mais dimensões) que separa duas classes.</p>
            <p><strong>Limitação:</strong> só resolve problemas <strong>linearmente separáveis</strong>. Aprende AND e OR, mas <strong>não aprende XOR</strong>.</p>
            <table class="curta">
              <thead><tr><th>x₁</th><th>x₂</th><th>XOR</th></tr></thead>
              <tbody><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td></tr></tbody>
            </table>
            <p>Os pontos de saída 1 ficam em cantos opostos; nenhuma reta separa os dois grupos. Mais épocas ou taxa maior <strong>não resolvem</strong>.</p>
            <p><strong>Solução:</strong> camada oculta (MLP). Ex.: XOR = AND(OR(x₁,x₂), NAND(x₁,x₂)); cada neurônio oculto traça uma reta e a combinação separa as classes. A crítica de Minsky e Papert (1969) contribuiu para o primeiro inverno da IA.</p>
            <div class="caixa prova" data-titulo="Como explicar"><p>"O Perceptron faz uma soma ponderada das entradas e traça uma fronteira linear que divide os dados em duas classes. Aprende ajustando os pesos quando erra, mas só resolve problemas separáveis por uma reta; por isso não resolve o XOR."</p></div>`
        },
        {
          id: "pv-dnn",
          titulo: "DNN: input layer, hidden layers, training e output layer",
          fonte: "U4 - Livro Didático, Aula 4.2",
          html: `
            <table>
              <thead><tr><th>Etapa</th><th>O que faz</th></tr></thead>
              <tbody>
                <tr><td><strong>Input layer</strong> (entrada)</td><td>Recebe os dados (pixels, texto, áudio, números). Não processa; só repassa.</td></tr>
                <tr><td><strong>Hidden layers</strong> (ocultas)</td><td>Soma ponderada + função de ativação. Extraem características cada vez mais complexas. "Profunda" = muitas camadas ocultas.</td></tr>
                <tr><td><strong>Training</strong> (treino)</td><td>Ajusta os pesos para reduzir a diferença entre a saída da rede e a resposta esperada (perda → backpropagation → otimizador).</td></tr>
                <tr><td><strong>Output layer</strong> (saída)</td><td>Gera o resultado final: a classe ou o valor previsto (ex.: probabilidades com softmax).</td></tr>
              </tbody>
            </table>
            <div class="caixa prova" data-titulo="Pegadinhas"><ul>
              <li>A camada de saída <strong>produz a resposta</strong>; os pesos ficam nas conexões de todas as camadas.</li>
              <li>Mais camadas <strong>não</strong> garantem mais precisão (overfitting, vanishing gradient, dados ruins).</li>
            </ul></div>`
        },
        {
          id: "pv-camadas",
          titulo: "Vantagem de muitas camadas ocultas (reconhecimento facial)",
          fonte: "U4 - Livro Didático, Aula 4.2; enunciado da prova de FIA (Questão 9)",
          html: `
            <p><strong>Vantagem:</strong> cada camada aprende a partir do que a anterior já extraiu. Assim a rede monta uma <strong>hierarquia de características</strong>, do simples ao complexo, aprende sozinha o que é importante (sem a pessoa definir atributos) e resolve problemas muito complexos.</p>
            <table>
              <thead><tr><th>Camadas</th><th>O que aprendem no rosto</th></tr></thead>
              <tbody>
                <tr><td><strong>Iniciais</strong></td><td>Linhas, bordas, contornos, contraste de claro e escuro</td></tr>
                <tr><td><strong>Intermediárias</strong></td><td>Partes do rosto: olhos, nariz, boca, sobrancelhas</td></tr>
                <tr><td><strong>Mais profundas</strong></td><td>Combinação das partes e de suas posições: o rosto inteiro, e de quem é o rosto (classificação)</td></tr>
              </tbody>
            </table>
            <div class="caixa prova" data-titulo="Como explicar"><p>"Com várias camadas ocultas a rede aprende de forma progressiva: as primeiras camadas detectam bordas e linhas, as intermediárias combinam isso em olhos, nariz e boca, e as mais profundas juntam essas partes para reconhecer o rosto e identificar a pessoa."</p></div>`
        },
        {
          id: "pv-cnn",
          titulo: "CNN: loss function, backpropagation e gradient descent",
          fonte: "U4 - Livro Didático, Aulas 4.2 e 4.4 (CNN, entropia cruzada, filtros)",
          html: `
            <p><strong>CNN (rede neural convolucional):</strong> rede própria para <strong>imagens</strong>. Usa <strong>filtros</strong> que percorrem a imagem e aprendem bordas, texturas e formas. Camadas típicas: convolução → ReLU → pooling (reduz o tamanho) → flatten → camada densa → saída.</p>
            <table>
              <thead><tr><th>Peça</th><th>Função</th></tr></thead>
              <tbody>
                <tr><td><strong>Loss function</strong> (função de perda)</td><td><strong>Mede o erro</strong> entre a previsão e a resposta certa (ex.: entropia cruzada, MSE). Quanto menor, melhor.</td></tr>
                <tr><td><strong>Backpropagation</strong> (retropropagação)</td><td><strong>Calcula os gradientes</strong>: leva o erro da saída para trás, camada por camada (regra da cadeia), dizendo quanto cada peso contribuiu para o erro.</td></tr>
                <tr><td><strong>Gradient descent</strong> (otimizador)</td><td><strong>Atualiza os pesos e filtros</strong> na direção que reduz o erro: <code>w ← w − η·gradiente</code>.</td></tr>
              </tbody>
            </table>
            <div class="caixa definicao" data-titulo="Ciclo do treino"><p>Imagem rotulada → previsão → perda (erro) → backpropagation (gradientes) → gradient descent (ajuste) → repete com a próxima imagem.</p></div>
            <div class="caixa prova" data-titulo="Pegadinha"><p>O otimizador <strong>não classifica</strong> imagens e <strong>depende</strong> da perda e do backpropagation; não os dispensa.</p></div>`
        },
        {
          id: "pv-vanishing",
          titulo: "Vanishing gradient (gradiente desaparecido)",
          fonte: "Resumo do Kevin; U4 - Livro Didático (retropropagação); soluções e números: conhecimento geral",
          html: `
            <dl class="campos">
              <dt>O que é</dt><dd>Em redes profundas, o gradiente fica tão pequeno nas <strong>primeiras camadas</strong> que elas quase param de aprender.</dd>
              <dt>Causa</dt><dd>No backpropagation as derivadas são <strong>multiplicadas</strong> camada por camada. Com a sigmoide (derivada máxima 0,25), multiplicar muitos números menores que 1 leva o resultado a quase zero.</dd>
              <dt>Consequência</dt><dd>Treino lento ou estagnado; as camadas iniciais não aprendem bem as características básicas. Em RNNs, a rede não aprende dependências longas.</dd>
              <dt>Soluções</dt><dd>ReLU, boa inicialização dos pesos (Xavier, He), batch normalization, conexões residuais (ResNet), LSTM/GRU.</dd>
              <dt>Oposto</dt><dd><strong>Exploding gradient</strong>: gradientes enormes; resolve-se com gradient clipping.</dd>
            </dl>
            <div class="caixa exemplo" data-titulo="Exemplo numérico"><p>10 camadas com sigmoide, derivada 0,25 em cada: 0,25¹⁰ ≈ 0,00000095. O peso da primeira camada muda cerca de um milhão de vezes menos que o da última.</p></div>
            <div class="caixa prova" data-titulo="Como explicar"><p>"No backpropagation o gradiente é um produto de derivadas de todas as camadas. Com sigmoide essas derivadas são pequenas, então o produto vai a quase zero nas primeiras camadas, que deixam de atualizar os pesos. Usa-se ReLU para evitar."</p></div>`
        }
      ]
    }
  ]
});
