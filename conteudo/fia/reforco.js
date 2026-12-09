registrarReforco({
  disciplina: "fia",
  visaoGeral: `<p>Aula de reforço sobre os <strong>tipos de aprendizado de máquina</strong> e as <strong>tarefas</strong> que cada um resolve. Para cada tipo: o que é, como os dados chegam ao modelo, quais tarefas resolve, algoritmos típicos, exemplos e como reconhecer o tipo numa questão.</p>
  <div class="caixa nota"><p>Base principal: <em>U1 - Livro Didático</em> (Aula 1.3), <em>U2 - Livro Didático</em> (Aula 2.1) e <em>Aula 03 - Modelos de Aprendizado</em>. O que vem de fora do material (conhecimento geral e referências da literatura) está nas caixas "Complemento externo" ou marcado como tal. Para a prova, siga o material quando houver diferença.</p></div>`,
  fontes: [
    "U1 - Livro Didático (Aula 1.3, Tabela 1: supervisionada, não supervisionada e por reforço)",
    "U2 - Livro Didático (Aula 2.1: quatro categorias de aprendizado, regressão, classificação, clusterização, redução de dimensionalidade, reforço)",
    "Aula 03 - Modelos de Aprendizado (slides: regressão, classificação, regras de associação, tipos de agrupamento, aprendizado por reforço, aplicações)",
    "Complementos externos: conhecimento geral de aprendizado de máquina (Russell e Norvig; Géron, Mãos à Obra; documentação do scikit-learn; Sutton e Barto, Reinforcement Learning), sinalizados no texto"
  ],
  modulos: [
    {
      id: "ap-base",
      titulo: "1. Ponto de partida: o que é aprender e o mapa dos tipos",
      topicos: [
        {
          id: "ap-conceito",
          titulo: "O que é aprendizado de máquina",
          fonte: "U2 - Livro Didático, Aula 2.1; U1 - Livro Didático, Aula 1.3",
          html: `
            <dl class="campos">
              <dt>Samuel (1959)</dt><dd>Dar aos computadores a habilidade de aprender <strong>sem programação explícita</strong>.</dd>
              <dt>Mitchell (1997)</dt><dd>Um programa aprende com a experiência <strong>E</strong>, numa classe de tarefas <strong>T</strong>, medida por <strong>P</strong>, quando seu desempenho em T, medido por P, melhora com E.</dd>
              <dt>Ideia central</dt><dd>Na programação tradicional, <em>dados + algoritmo → resultados</em>. No aprendizado de máquina, <em>dados + resultados → algoritmo (modelo)</em>.</dd>
            </dl>
            <div class="caixa exemplo" data-titulo="E, T e P num filtro de spam"><p><strong>T</strong>: classificar e-mails em spam ou não spam. <strong>E</strong>: milhares de e-mails já marcados pelos usuários. <strong>P</strong>: porcentagem de e-mails classificados corretamente.</p></div>
            <p>O que define o <strong>tipo</strong> de aprendizado é a forma como as saídas (rótulos) ou o feedback chegam ao modelo durante o treino. O que define a <strong>tarefa</strong> é o que se quer obter: uma classe, um número, grupos, regras, uma decisão.</p>`
        },
        {
          id: "ap-mapa",
          titulo: "Mapa: tipos de aprendizado e suas tarefas",
          fonte: "U2 - Livro Didático, Aula 2.1 (quatro categorias, Russell 2024); Aula 03 - Modelos de Aprendizado. Linha de autossupervisionado: U1, Aula 1.3",
          html: `
            <table>
              <thead><tr><th>Tipo</th><th>O que o modelo recebe</th><th>Tarefas</th><th>Exemplo</th></tr></thead>
              <tbody>
                <tr><td>Supervisionado</td><td>Entradas <strong>com rótulo</strong> (resposta certa)</td><td>Classificação, regressão</td><td>Spam ou não spam; preço de imóvel</td></tr>
                <tr><td>Não supervisionado</td><td>Entradas <strong>sem rótulo</strong></td><td>Clusterização, regras de associação, redução de dimensionalidade (e detecção de anomalias)</td><td>Perfis de consumidores; cesta de compras</td></tr>
                <tr><td>Semissupervisionado</td><td><strong>Poucos</strong> rotulados + <strong>muitos</strong> não rotulados</td><td>Classificação e regressão com poucos rótulos; recomendação</td><td>Recomendação em streaming</td></tr>
                <tr><td>Autossupervisionado</td><td>Sem rótulo humano; o rótulo é <strong>gerado a partir dos próprios dados</strong></td><td>Tarefas de pretexto (prever parte ausente) para pré-treinar modelos</td><td>Prever a próxima palavra (modelos de linguagem)</td></tr>
                <tr><td>Por reforço</td><td><strong>Recompensa ou penalidade</strong> após cada ação</td><td>Tomada de decisão sequencial, controle, jogos, navegação</td><td>Robô que aprende a força para pegar uma maçã; AlphaGo</td></tr>
              </tbody>
            </table>
            <div class="caixa prova" data-titulo="Regra rápida (U2)"><p>Rótulo conhecido = supervisionado. Sem rótulo = não supervisionado. Mistura de rotulados e não rotulados = semissupervisionado. Recompensa ou penalidade = reforço.</p></div>
            <div class="caixa nota"><p>O U2 fala em <strong>quatro categorias</strong> (supervisionado, não supervisionado, semissupervisionado e por reforço). O U1 dá três como principais (supervisionada, não supervisionada e por reforço) e cita semissupervisionada e autossupervisionada como variações.</p></div>`
        }
      ]
    },
    {
      id: "ap-sup",
      titulo: "2. Aprendizado supervisionado",
      intro: `<p>É o tipo mais usado. O modelo aprende com exemplos que já trazem a resposta certa, como um aluno que estuda com o gabarito.</p>`,
      topicos: [
        {
          id: "ap-sup-conceito",
          titulo: "Conceito e funcionamento",
          fonte: "U1 - Livro Didático, Aula 1.3; U2 - Livro Didático, Aula 2.1; Aula 03 - Modelos de Aprendizado",
          html: `
            <dl class="campos">
              <dt>Definição</dt><dd>Aprende a partir de pares <strong>entrada → saída</strong> (dados rotulados). As entradas e saídas são conhecidas, e a máquina descobre o padrão que liga umas às outras.</dd>
              <dt>Como aprende</dt><dd>Faz uma previsão, compara com o rótulo, mede o erro (função de perda) e ajusta os parâmetros para reduzi-lo (otimização). No fim, produz uma <strong>função inferida</strong> que mapeia exemplos novos.</dd>
              <dt>Objetivo</dt><dd>Prever resultados conhecidos para dados que nunca viu (<strong>generalizar</strong>).</dd>
              <dt>Requisito</dt><dd>Grandes conjuntos <strong>rotulados</strong>, caros de produzir (alguém precisa marcar cada exemplo).</dd>
              <dt>Limitações (U1)</dt><dd>Depende de muitos rótulos; é bom em <strong>interpolação</strong> (casos parecidos com os do treino) e ruim em <strong>extrapolação</strong> (casos fora do que viu).</dd>
            </dl>
            <div class="caixa definicao" data-titulo="Fluxo do supervisionado"><p>Coletar dados → rotular → separar treino e teste → treinar → avaliar no teste (métricas) → usar em dados novos.</p></div>
            <div class="caixa externo" data-titulo="Complemento externo"><p>A separação em <strong>treino</strong> e <strong>teste</strong> (e às vezes <strong>validação</strong>) serve para medir a generalização. Se o modelo vai muito bem no treino e mal no teste, houve <strong>overfitting</strong> (decorou os exemplos). Se vai mal nos dois, houve <strong>underfitting</strong> (modelo simples demais). Fonte: conhecimento geral (Géron).</p></div>`
        },
        {
          id: "ap-sup-classificacao",
          titulo: "Tarefa: classificação",
          fonte: "U2 - Livro Didático, Aula 2.1 (regressão logística, árvore de decisão); Aula 03 - Modelos de Aprendizado (classificação, algoritmos famosos); U2 (matriz de confusão)",
          html: `
            <dl class="campos">
              <dt>O que faz</dt><dd>Coloca cada exemplo em uma <strong>categoria (classe) pré-definida</strong>. A saída é um rótulo discreto.</dd>
              <dt>Pergunta típica</dt><dd>"Isto é A ou B?" "A qual grupo conhecido pertence?"</dd>
            </dl>
            <table>
              <thead><tr><th>Variação</th><th>O que é</th><th>Exemplo</th></tr></thead>
              <tbody>
                <tr><td>Binária</td><td>Duas classes</td><td>Spam / não spam; fraude / não fraude; tumor maligno / benigno</td></tr>
                <tr><td>Multiclasse</td><td>Três ou mais classes, uma por exemplo</td><td>Reconhecer dígitos de 0 a 9 (MNIST); espécie da flor Iris</td></tr>
                <tr><td>Multirrótulo (externo)</td><td>Vários rótulos ao mesmo tempo</td><td>Uma foto marcada como "praia", "pôr do sol" e "pessoas"</td></tr>
              </tbody>
            </table>
            <p><strong>Algoritmos citados no material:</strong> KNN (k vizinhos mais próximos), Naive Bayes, regressão logística, SVM (máquinas de vetores de suporte) e árvores de decisão. Na U4: redes neurais, Perceptron, MLP e CNN.</p>
            <ul>
              <li><strong>Regressão logística:</strong> apesar do nome, classifica. Estima a probabilidade (0 a 1) de um evento com a sigmoide <code>P = 1 / (1 + e^(−g(x)))</code>.</li>
              <li><strong>Árvore de decisão:</strong> faz perguntas encadeadas (nó raiz → nós de decisão → folhas). Exemplo do livro: jogar golfe ou não conforme clima, temperatura, umidade e vento.</li>
              <li><strong>KNN:</strong> classifica pelo voto dos k exemplos mais próximos.</li>
              <li><strong>Naive Bayes:</strong> usa o teorema de Bayes supondo atributos independentes; clássico em filtros de spam.</li>
            </ul>
            <p><strong>Como avaliar:</strong> matriz de confusão (VP, VN, FP, FN), acurácia, precisão, revocação (recall) e F1.</p>
            <div class="caixa exemplo" data-titulo="Aplicações"><p>Detecção de fraude em cartão (bancos), diagnóstico por imagem (CNN detectando tumores em raios-X), reconhecimento facial, análise de sentimento (positivo/negativo), reconhecimento de fala em comandos.</p></div>`
        },
        {
          id: "ap-sup-regressao",
          titulo: "Tarefa: regressão",
          fonte: "U2 - Livro Didático, Aula 2.1 (regressão linear simples e múltipla); Aula 03 - Modelos de Aprendizado (classificação das regressões)",
          html: `
            <dl class="campos">
              <dt>O que faz</dt><dd>Prevê um <strong>valor numérico</strong> a partir da relação entre variáveis.</dd>
              <dt>Pergunta típica</dt><dd>"Quanto?" "Qual valor?"</dd>
              <dt>Exemplos do material</dt><dd>Preço de uma casa; produtos vendidos num mês; salário pelos anos de experiência.</dd>
            </dl>
            <table>
              <thead><tr><th>Divisão</th><th>Tipos</th></tr></thead>
              <tbody>
                <tr><td>Número de variáveis</td><td><strong>Simples</strong> (uma variável preditora) e <strong>múltipla</strong> (duas ou mais)</td></tr>
                <tr><td>Forma da relação</td><td><strong>Linear</strong> e <strong>não linear</strong></td></tr>
              </tbody>
            </table>
            <div class="formula">y = β0 + β1·x + ε</div>
            <p>β0 é o intercepto, β1 a inclinação da reta e ε o erro aleatório (média 0, variância σ²). Modelos citados: Linear Regression, Polynomial Regression, Logistic Regression e PCR.</p>
            <div class="caixa externo" data-titulo="Complemento externo"><p>Métricas usuais de regressão: <strong>MAE</strong> (erro absoluto médio), <strong>MSE</strong> (erro quadrático médio, também usado como função de perda em redes neurais, citado na U4), <strong>RMSE</strong> e <strong>R²</strong>. Outras aplicações: previsão de demanda, temperatura, consumo de energia, valor de ações. Fonte: conhecimento geral.</p></div>
            <div class="caixa prova" data-titulo="Classificação x regressão"><p>Classificação prevê <strong>classe</strong>; regressão prevê <strong>número</strong>. Pegadinha: regressão logística é usada para <strong>classificação</strong>.</p></div>`
        }
      ]
    },
    {
      id: "ap-nao",
      titulo: "3. Aprendizado não supervisionado",
      intro: `<p>Não há gabarito. O algoritmo recebe os dados brutos e precisa descobrir sozinho a estrutura que existe neles.</p>`,
      topicos: [
        {
          id: "ap-nao-conceito",
          titulo: "Conceito e funcionamento",
          fonte: "U1 - Livro Didático, Aula 1.3; U2 - Livro Didático, Aula 2.1; Aula 03 - Modelos de Aprendizado",
          html: `
            <dl class="campos">
              <dt>Definição</dt><dd>Treina com dados <strong>não rotulados</strong> e busca padrões ocultos que agrupam ou relacionam as informações por semelhanças ou diferenças.</dd>
              <dt>Objetivo</dt><dd>Descobrir estruturas escondidas (autodescoberta).</dd>
              <dt>Requisito</dt><dd>Dados brutos, sem rótulo (mais baratos).</dd>
              <dt>Limitações (U1)</dt><dd>Sem métrica clara como a acurácia, a avaliação é mais subjetiva; e correlação encontrada não implica causalidade.</dd>
            </dl>
            <div class="caixa exemplo" data-titulo="Exemplo da Aula 03"><p>Uma pilha de imagens de cães e gatos sem nenhuma indicação de qual é qual: o algoritmo separa por semelhanças, sem saber os nomes "cão" e "gato".</p></div>`
        },
        {
          id: "ap-nao-cluster",
          titulo: "Tarefa: clusterização (agrupamento)",
          fonte: "U2 - Livro Didático, Aula 2.1 (K-Means, centroide, método do cotovelo); Aula 03 - Modelos de Aprendizado (tipos de agrupamento e aplicações)",
          html: `
            <dl class="campos">
              <dt>O que faz</dt><dd>Divide os dados em <strong>grupos (clusters)</strong> de elementos parecidos entre si e diferentes dos outros grupos. Os grupos não são conhecidos antes.</dd>
              <dt>Pergunta típica</dt><dd>"Que grupos naturais existem nesses dados?"</dd>
              <dt>K-Means</dt><dd>Particiona N objetos em K clusters; cada objeto vai para o cluster de <strong>centroide</strong> (centro) mais próximo. O K é escolhido antes, por exemplo pelo <strong>método do cotovelo</strong> (Elbow).</dd>
            </dl>
            <table>
              <thead><tr><th>Tipo de agrupamento (Aula 03)</th><th>Ideia</th></tr></thead>
              <tbody>
                <tr><td>Exclusivo</td><td>Cada elemento pertence a um único grupo (K-Means)</td></tr>
                <tr><td>Sobreposto</td><td>Um elemento pode estar em mais de um grupo (ex.: fuzzy C-Means)</td></tr>
                <tr><td>Hierárquico</td><td>Grupos dentro de grupos, formando uma árvore (dendrograma)</td></tr>
                <tr><td>Probabilístico</td><td>Cada elemento tem uma probabilidade de pertencer a cada grupo</td></tr>
              </tbody>
            </table>
            <div class="caixa exemplo" data-titulo="Aplicações"><p>Segmentação de clientes para marketing direcionado; perfis de consumidores de supermercado; segmentação de imagens; agrupamento de notícias por assunto; exercício do livro com K-Means no conjunto Iris.</p></div>
            <div class="caixa nota"><p>Os exemplos "fuzzy C-Means" e "dendrograma" são conhecimento geral; os quatro tipos são da Aula 03.</p></div>`
        },
        {
          id: "ap-nao-assoc",
          titulo: "Tarefa: regras de associação",
          fonte: "Aula 03 - Modelos de Aprendizado (regras de associação: Apriori, Eclat, FP-Growth)",
          html: `
            <dl class="campos">
              <dt>O que faz</dt><dd>Descobre relações do tipo <strong>"se X, então Y"</strong> (X → Y) entre itens que aparecem juntos.</dd>
              <dt>Antecedente (X)</dt><dd>O item ou condição que já está na transação.</dd>
              <dt>Consequente (Y)</dt><dd>O item que tende a aparecer junto.</dd>
              <dt>Algoritmos</dt><dd>Apriori, Eclat e FP-Growth.</dd>
            </dl>
            <div class="caixa exemplo" data-titulo="Cesta de compras"><p>"Quem compra pão e manteiga também compra leite." O mercado usa a regra para posicionar produtos ou montar promoções.</p></div>
            <div class="caixa externo" data-titulo="Complemento externo: medidas da regra"><p><strong>Suporte</strong>: em quantas transações X e Y aparecem juntos. <strong>Confiança</strong>: das transações com X, quantas também têm Y. <strong>Lift</strong>: quanto a presença de X aumenta a chance de Y além do acaso (lift &gt; 1 indica associação positiva). Fonte: conhecimento geral.</p></div>`
        },
        {
          id: "ap-nao-reducao",
          titulo: "Tarefa: redução de dimensionalidade",
          fonte: "U2 - Livro Didático, Aula 2.1 (redução de dimensionalidade); U1 - Livro Didático, Aula 1.3",
          html: `
            <dl class="campos">
              <dt>O que faz</dt><dd>Reduz o número de variáveis (dimensões) mantendo o máximo de informação.</dd>
              <dt>Para quê (U2)</dt><dd>Otimizar a performance, eliminar redundâncias, simplificar a visualização e eliminar ruídos.</dd>
            </dl>
            <div class="caixa externo" data-titulo="Complemento externo"><p>Técnica mais conhecida: <strong>PCA</strong> (Análise de Componentes Principais), que combina as variáveis originais em poucas "componentes" que explicam a maior parte da variação. Outras: t-SNE e UMAP (visualização em 2D/3D) e autoencoders (redes neurais). Exemplo: reduzir 100 atributos de clientes para 2 e plotar num gráfico. Fonte: conhecimento geral.</p></div>`
        },
        {
          id: "ap-nao-anomalia",
          titulo: "Tarefa: detecção de anomalias",
          fonte: "U1 - Livro Didático, Aula 1.3 (aplicação do não supervisionado); Aula 03 - Modelos de Aprendizado (detecção de fraudes)",
          html: `
            <dl class="campos">
              <dt>O que faz</dt><dd>Identifica exemplos que <strong>fogem do padrão</strong> da maioria (outliers).</dd>
              <dt>Exemplo da Aula 03</dt><dd>Cartão com limite de R$ 2.000 e uso mensal de no máximo R$ 800: uma compra de R$ 2.000 não se encaixa no padrão e a transação fica em espera.</dd>
            </dl>
            <div class="caixa nota"><p>Detecção de fraude aparece nos dois lados: é <strong>não supervisionada</strong> quando o sistema só aprende o que é "normal" e sinaliza o diferente, e <strong>supervisionada</strong> quando há histórico de transações já marcadas como fraude (classificação). O U1 cita o banco usando supervisionado para fraude. Leia o enunciado: há rótulos ou não?</p></div>`
        }
      ]
    },
    {
      id: "ap-semi",
      titulo: "4. Aprendizado semissupervisionado",
      topicos: [
        {
          id: "ap-semi-conceito",
          titulo: "Conceito, tarefas e exemplos",
          fonte: "U2 - Livro Didático, Aula 2.1; U1 - Livro Didático, Aula 1.3 (GPT-4 como semissupervisionado)",
          html: `
            <dl class="campos">
              <dt>Definição</dt><dd>Mistura supervisionado e não supervisionado: usa <strong>poucos dados rotulados</strong> e <strong>muitos não rotulados</strong>, com algoritmos híbridos que alternam ou combinam resultados.</dd>
              <dt>Por que existe</dt><dd>Rotular é caro; dados sem rótulo são abundantes. Aproveita os dois.</dd>
              <dt>Tarefas</dt><dd>As mesmas do supervisionado (classificação e regressão), só que com poucos rótulos; e sistemas de recomendação.</dd>
            </dl>
            <div class="caixa exemplo" data-titulo="Exemplo do U2: streaming"><p>Os dados <strong>rotulados</strong> são as avaliações que o usuário deu (gostei / não gostei); os <strong>não rotulados</strong> são os conteúdos que ele não avaliou. O sistema usa os dois para recomendar.</p></div>
            <div class="caixa exemplo" data-titulo="Exemplo do U1: GPT-4"><p>Pré-treinamento não supervisionado em grandes volumes de texto + ajuste fino supervisionado = semissupervisionado (classificação do livro).</p></div>
            <div class="caixa externo" data-titulo="Complemento externo: como funciona na prática"><p><strong>Autotreinamento (pseudo-rótulos)</strong>: treina com os poucos rotulados, usa o modelo para rotular os não rotulados em que tem alta confiança, junta tudo e treina de novo. Exemplo: classificar milhares de fotos médicas tendo só 100 laudadas por um especialista. Fonte: conhecimento geral.</p></div>`
        }
      ]
    },
    {
      id: "ap-auto",
      titulo: "5. Aprendizado autossupervisionado",
      topicos: [
        {
          id: "ap-auto-conceito",
          titulo: "Conceito, tarefas e exemplos",
          fonte: "U1 - Livro Didático, Aula 1.3 (definição e exemplo de imagem); complementos de conhecimento geral",
          html: `
            <dl class="campos">
              <dt>Definição (U1)</dt><dd>Gera os rótulos <strong>automaticamente a partir da estrutura dos próprios dados</strong>, sem anotação humana. Exemplo do livro: prever partes ausentes de uma imagem.</dd>
              <dt>Ideia</dt><dd>Esconde uma parte do dado e treina o modelo para adivinhá-la. A "resposta certa" já estava no dado.</dd>
            </dl>
            <div class="caixa externo" data-titulo="Complemento externo: tarefas de pretexto"><ul>
              <li><strong>Prever a próxima palavra</strong> de um texto: base dos modelos de linguagem (GPT).</li>
              <li><strong>Preencher palavras mascaradas</strong> numa frase (BERT).</li>
              <li><strong>Completar ou recolorir</strong> trechos de imagens.</li>
              <li><strong>Reconhecer se duas imagens</strong> são versões da mesma foto (aprendizado contrastivo).</li>
            </ul><p>O modelo pré-treinado assim depois é ajustado (supervisionado) para a tarefa final, com poucos rótulos. Fonte: conhecimento geral.</p></div>
            <div class="caixa nota"><p>O U2 não lista o autossupervisionado entre as quatro categorias; ele aparece só no U1. Na literatura costuma ser tratado como um caso especial do não supervisionado.</p></div>`
        }
      ]
    },
    {
      id: "ap-reforco",
      titulo: "6. Aprendizado por reforço",
      intro: `<p>Não há exemplos prontos com a resposta. Um agente aprende fazendo: age, recebe recompensa ou punição e ajusta o comportamento.</p>`,
      topicos: [
        {
          id: "ap-ref-conceito",
          titulo: "Conceito e elementos",
          fonte: "U2 - Livro Didático, Aula 2.1; Aula 03 - Modelos de Aprendizado (agente, ambiente, estado, recompensa); U1 - Livro Didático, Aula 1.3",
          html: `
            <dl class="campos">
              <dt>Definição</dt><dd>Um <strong>agente</strong> aprende interagindo com um <strong>ambiente</strong> por tentativa e erro, buscando <strong>maximizar a recompensa acumulada</strong> (ou minimizar a penalidade) a longo prazo.</dd>
              <dt>Requisito</dt><dd>Um ambiente interativo (real ou simulado).</dd>
            </dl>
            <table>
              <thead><tr><th>Elemento</th><th>Significado</th><th>No labirinto (Aula 03)</th></tr></thead>
              <tbody>
                <tr><td>Agente</td><td>Quem aprende e toma decisões</td><td>O robô</td></tr>
                <tr><td>Ambiente</td><td>Meio onde o agente atua e de onde recebe estímulos</td><td>O labirinto</td></tr>
                <tr><td>Estado</td><td>Situação atual do agente</td><td>A posição do robô</td></tr>
                <tr><td>Ação</td><td>O que o agente faz no ambiente</td><td>Mover para cima, baixo, esquerda, direita</td></tr>
                <tr><td>Recompensa / percepção</td><td>Feedback do ambiente após a ação</td><td>+ ao chegar no diamante; − ao cair na fogueira</td></tr>
                <tr><td>Aprendizado</td><td>Ajustar as ações para maximizar recompensas</td><td>Aprender o caminho mais curto e seguro</td></tr>
              </tbody>
            </table>
            <div class="caixa definicao" data-titulo="Ciclo (U2)"><p>Analisar o ambiente → realizar a ação → avaliar o resultado → aprender e calibrar → analisar o ambiente de novo. É iterativo, com muitos ciclos.</p></div>
            <div class="caixa exemplo" data-titulo="Robô com garra (U2)"><p>O robô precisa pegar uma maçã. Força demais amassa, força de menos deixa cair. Uma câmera avalia o resultado e o estímulo ajusta a força na próxima tentativa.</p></div>
            <p><strong>Desafios (U1):</strong> atribuição de crédito em sequências longas (qual das muitas ações causou a vitória?) e projeto da função de recompensa.</p>`
        },
        {
          id: "ap-ref-tarefas",
          titulo: "Tarefas do aprendizado por reforço",
          fonte: "U1 - Livro Didático, Aula 1.3 (robótica, AlphaGo, negociação algorítmica, veículos autônomos); U2 (multiagentes); complementos de conhecimento geral",
          html: `
            <p>A tarefa geral é a <strong>tomada de decisão sequencial</strong>: escolher uma série de ações em que cada uma muda a situação e afeta as próximas.</p>
            <table>
              <thead><tr><th>Tarefa</th><th>O que o agente aprende</th><th>Exemplo</th></tr></thead>
              <tbody>
                <tr><td>Jogos</td><td>Estratégia para vencer</td><td>AlphaGo (Go); IA em jogos de videogame</td></tr>
                <tr><td>Controle e robótica</td><td>Movimentos e força adequados</td><td>Garra que pega a maçã; robô que aprende a andar</td></tr>
                <tr><td>Navegação</td><td>Rota até um objetivo evitando perigos</td><td>Robô no labirinto; veículo autônomo navegando</td></tr>
                <tr><td>Decisão em finanças</td><td>Quando comprar e vender</td><td>Negociação algorítmica simulada (U1)</td></tr>
                <tr><td>Sistemas multiagentes</td><td>Cooperar ou competir com outros agentes</td><td>Agentes inteligentes (U2, Wooldridge)</td></tr>
                <tr><td>Otimização de recursos (externo)</td><td>Ajustar recursos para maximizar eficiência</td><td>Refrigeração de data centers; semáforos inteligentes</td></tr>
              </tbody>
            </table>
            <div class="caixa externo" data-titulo="Complemento externo: conceitos que caem"><ul>
              <li><strong>Política</strong>: a regra que diz qual ação tomar em cada estado. É o que o agente aprende.</li>
              <li><strong>Exploração x explotação</strong>: testar ações novas para descobrir algo melhor ou repetir a ação que já se sabe boa.</li>
              <li><strong>Q-learning</strong>: algoritmo clássico que aprende o valor de cada par (estado, ação).</li>
              <li><strong>RLHF</strong>: reforço com feedback humano, usado para ajustar chatbots como o ChatGPT.</li>
            </ul><p>Fonte: conhecimento geral (Sutton e Barto).</p></div>`
        }
      ]
    },
    {
      id: "ap-fechamento",
      titulo: "7. Fechamento para a prova",
      topicos: [
        {
          id: "ap-identificar",
          titulo: "Como identificar o tipo e a tarefa no enunciado",
          fonte: "U2 - Livro Didático, Aula 2.1; U1 - Livro Didático, Aula 1.3; Aula 03 - Modelos de Aprendizado",
          html: `
            <table>
              <thead><tr><th>Pista no enunciado</th><th>Tipo</th><th>Tarefa</th></tr></thead>
              <tbody>
                <tr><td>"dados rotulados", "histórico com a resposta", "previamente classificados"</td><td>Supervisionado</td><td>—</td></tr>
                <tr><td>"categoria", "sim ou não", "spam", "qual classe"</td><td>Supervisionado</td><td>Classificação</td></tr>
                <tr><td>"prever o valor", "quanto", "preço", "estimativa numérica"</td><td>Supervisionado</td><td>Regressão</td></tr>
                <tr><td>"sem rótulo", "descobrir grupos", "perfis", "segmentar"</td><td>Não supervisionado</td><td>Clusterização</td></tr>
                <tr><td>"comprados juntos", "se... então", "cesta de compras"</td><td>Não supervisionado</td><td>Regras de associação</td></tr>
                <tr><td>"reduzir atributos", "eliminar redundância", "visualizar"</td><td>Não supervisionado</td><td>Redução de dimensionalidade</td></tr>
                <tr><td>"comportamento fora do padrão", "atípico"</td><td>Não supervisionado (geralmente)</td><td>Detecção de anomalias</td></tr>
                <tr><td>"poucos rotulados e muitos não rotulados"</td><td>Semissupervisionado</td><td>Classificação / recomendação</td></tr>
                <tr><td>"recompensa", "penalidade", "agente", "tentativa e erro", "ambiente"</td><td>Por reforço</td><td>Decisão sequencial / controle</td></tr>
              </tbody>
            </table>`
        },
        {
          id: "ap-pegadinhas",
          titulo: "Pegadinhas",
          fonte: "U2 - Livro Didático, Aula 2.1; U1 - Livro Didático, Aula 1.3",
          html: `
            <ul>
              <li><strong>Regressão logística</strong> é de <strong>classificação</strong>, não de regressão.</li>
              <li><strong>Classificação x clusterização</strong>: a primeira usa classes <strong>conhecidas</strong> (supervisionado); a segunda <strong>descobre</strong> grupos (não supervisionado).</li>
              <li><strong>Reforço não é supervisionado</strong>: não há resposta certa por exemplo, só um sinal de recompensa, muitas vezes atrasado.</li>
              <li><strong>K-Means</strong> é não supervisionado; <strong>KNN</strong> é supervisionado. Os nomes parecem, as tarefas não.</li>
              <li><strong>Recomendação</strong>: o U2 usa streaming como exemplo de semissupervisionado; o U1 classifica a filtragem colaborativa (Amazon) como não supervisionada. Siga o exemplo que a questão der.</li>
              <li><strong>Veículos autônomos</strong> combinam os três (U1): supervisionado para reconhecer objetos, reforço para navegar e não supervisionado para situações incomuns.</li>
              <li>Afirmações com <strong>"sempre"</strong>, <strong>"exclusivamente"</strong> ou <strong>"elimina completamente"</strong> costumam ser falsas.</li>
            </ul>`
        }
      ]
    }
  ]
});
