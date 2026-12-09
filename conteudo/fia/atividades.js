registrarAtividades({
 "disciplina": "fia",
 "grupos": [
  {
 "id": "prova",
 "titulo": "Prova — Questões 1 a 9",
 "fonte": "Prova enviada por foto (2026-12-09)",
 "questoes": [
  {
   "numero": 1,
   "enunciado": "<p><strong>QUESTÃO 1 (300 pontos)</strong></p><p>Uma empresa de tecnologia está desenvolvendo um sistema inteligente para auxiliar na tomada de decisões em ambientes industriais. O sistema utiliza Lógica Fuzzy para interpretar informações provenientes de sensores, considerando variáveis como temperatura, pressão e umidade.</p><p>Durante o desenvolvimento, um dos programadores questionou a utilização da lógica fuzzy, argumentando que os sistemas computacionais tradicionais trabalham com valores binários (verdadeiro ou falso), enquanto a lógica nebulosa permite representar situações em que uma informação pode pertencer parcialmente a diferentes conjuntos.</p><p>Considerando os fundamentos da Lógica Fuzzy, analise as afirmações a seguir:</p><p>I. Na lógica clássica, uma proposição assume exclusivamente os valores verdadeiro ou falso, enquanto na lógica fuzzy uma proposição pode apresentar diferentes graus de verdade, normalmente representados por valores entre 0 e 1.</p><p>II. Na lógica fuzzy, o grau de pertinência de um elemento a determinado conjunto representa uma probabilidade de esse elemento pertencer ao conjunto.</p><p>III. A fuzzificação consiste no processo de transformar valores numéricos de entrada em graus de pertinência associados a conjuntos fuzzy.</p><p>IV. A defuzzificação transforma os resultados fuzzy obtidos pelo sistema de inferência em valores numéricos que podem ser utilizados em decisões ou ações de controle.</p><p>V. Na lógica fuzzy, um elemento que apresenta grau de pertinência 0,5 pertence obrigatoriamente a dois conjuntos fuzzy com o mesmo grau de pertinência.</p><p>Assinale a alternativa que apresenta apenas as afirmações CORRETAS.</p>",
   "alternativas": [
    "I, II e III, apenas.",
    "I, III e IV, apenas.",
    "II, IV e V, apenas.",
    "I, II, III e V, apenas."
   ],
   "resposta": "b",
   "resolucao": "<ul><li><strong>I – Verdadeira.</strong> É a diferença central: a lógica clássica é bivalente (0 ou 1) e a fuzzy trabalha com graus de verdade no intervalo [0, 1].</li><li><strong>II – Falsa.</strong> Pertinência não é probabilidade. O grau 0,7 diz quanto o elemento é compatível com o conjunto (vagueza), e não a chance de ele pertencer (incerteza sobre um evento). Exemplo: 28 °C é 0,7 \"quente\" com certeza; não há sorteio envolvido.</li><li><strong>III – Verdadeira.</strong> Fuzzificação é a primeira etapa do sistema fuzzy: o valor medido pelo sensor (ex.: 28 °C) passa pelas funções de pertinência e vira graus em cada conjunto (ex.: quente 0,8; agradável 0,2).</li><li><strong>IV – Verdadeira.</strong> Defuzzificação é a última etapa: o conjunto fuzzy resultante da inferência vira um número único (ex.: método do centroide), que aciona a ação de controle.</li><li><strong>V – Falsa.</strong> \"Obrigatoriamente\" torna a afirmação falsa. Os graus de um elemento dependem de como as funções foram definidas; ter 0,5 em um conjunto não obriga a ter 0,5 em outro, nem a pertencer a exatamente dois conjuntos.</li></ul>",
   "comentarios": {
    "a": "Incorreta: inclui a II e omite a IV.",
    "b": "Correta: I, III e IV são as únicas verdadeiras.",
    "c": "Incorreta: II e V são falsas.",
    "d": "Incorreta: inclui II e V e omite a IV."
   },
   "fonte": "U3 - Livro Didático (Lógica nebulosa: conjuntos fuzzy, funções de pertinência, fuzzificação e defuzzificação). A distinção pertinência x probabilidade é conhecimento geral."
  },
  {
   "numero": 2,
   "enunciado": "<p><strong>QUESTÃO 2 (300 pontos)</strong></p><p>Uma equipe de pesquisadores está desenvolvendo uma rede neural profunda (<em>Deep Learning</em>) para reconhecimento de imagens médicas. Durante os experimentos, os pesquisadores perceberam que as primeiras camadas da rede apresentavam atualizações muito pequenas em seus pesos, dificultando o aprendizado e provocando uma redução significativa na velocidade de convergência do modelo.</p><p>Após investigar o problema, identificaram que a rede utilizava a função de ativação sigmoide em diversas camadas e possuía uma grande quantidade de camadas ocultas.</p><p>Considerando os mecanismos de treinamento das redes neurais artificiais, assinale a alternativa CORRETA.</p>",
   "alternativas": [
    "O problema ocorre porque a retropropagação do erro atualiza exclusivamente os pesos da camada de saída, não permitindo que as camadas anteriores recebam informações sobre o erro cometido.",
    "O problema é causado exclusivamente pelo excesso de neurônios na camada de entrada, sendo resolvido pela substituição da função sigmoide por uma função linear em todas as camadas ocultas.",
    "O problema é conhecido como gradiente desaparecido (<em>Vanishing Gradient</em>), podendo ocorrer quando a multiplicação sucessiva de derivadas pequenas durante a retropropagação faz com que os gradientes das primeiras camadas se aproximem de zero, dificultando a atualização dos pesos.",
    "O gradiente desaparecido ocorre quando os pesos da rede aumentam indefinidamente durante o treinamento, provocando atualizações excessivamente grandes nas primeiras camadas e impedindo a convergência."
   ],
   "resposta": "c",
   "resolucao": "<p>Os sintomas do enunciado (sigmoide em muitas camadas, primeiras camadas quase sem atualização, convergência lenta) são exatamente o <strong>gradiente desaparecido</strong>. A derivada da sigmoide vale no máximo 0,25; na retropropagação, o gradiente de uma camada inicial é o produto das derivadas de todas as camadas seguintes (regra da cadeia). Multiplicar muitos números ≤ 0,25 leva o resultado para perto de zero, e o ajuste do peso (taxa × gradiente) fica minúsculo.</p>",
   "comentarios": {
    "a": "Incorreta: a retropropagação leva o erro da saída até a primeira camada; todas as camadas são atualizadas.",
    "b": "Incorreta: a causa não é a camada de entrada, e trocar por funções lineares faria a rede inteira equivaler a uma única camada linear (perde a capacidade de aprender padrões não lineares). A solução usual é a ReLU.",
    "c": "Correta: descreve a causa e o efeito do gradiente desaparecido.",
    "d": "Incorreta: descreve o problema oposto, o gradiente explosivo (exploding gradient)."
   },
   "fonte": "U4 - Livro Didático, Aulas 4.1 a 4.4 (Perceptron, MLP, retropropagação, CNN, aprendizado profundo). Derivada máxima da sigmoide (0,25), ReLU como solução e gradiente explosivo: conhecimento geral."
  },
  {
   "numero": 3,
   "enunciado": "<p><strong>QUESTÃO 3 (300 pontos)</strong></p><p>Uma equipe de desenvolvimento está implementando um sistema de inteligência artificial para classificar automaticamente imagens em duas categorias. Inicialmente, os pesquisadores optaram por utilizar o algoritmo Perceptron de camada única devido à sua simplicidade e capacidade de aprendizado supervisionado. Durante os testes, o sistema apresentou resultados satisfatórios em problemas de classificação nos quais era possível separar as classes por uma fronteira linear. Entretanto, ao ser utilizado para resolver o problema lógico XOR (OU exclusivo), o algoritmo não conseguiu encontrar uma combinação de pesos que classificasse corretamente todas as entradas. Considerando os fundamentos matemáticos e computacionais do algoritmo Perceptron, analise as afirmações:</p><p>I. O principal objetivo do algoritmo Perceptron é aprender os pesos das conexões entre as entradas e o neurônio, permitindo estabelecer uma fronteira de decisão para classificar os dados.</p><p>II. O Perceptron de camada única consegue aprender qualquer função lógica booleana, inclusive XOR, desde que sejam aumentadas suficientemente as épocas de treinamento e a taxa de aprendizagem.</p><p>III. Uma das principais limitações do Perceptron simples é sua incapacidade de resolver problemas que não sejam linearmente separáveis, pois sua fronteira de decisão é representada por um hiperplano.</p><p>IV. O algoritmo Perceptron aprende por meio de exemplos rotulados, comparando a saída produzida com a saída desejada e ajustando os pesos quando ocorre erro de classificação.</p><p>V. O Perceptron tem como objetivo principal descobrir automaticamente a quantidade ideal de camadas ocultas e neurônios necessários para representar qualquer problema de classificação.</p><p>Assinale a alternativa que apresenta apenas as afirmações CORRETAS.</p>",
   "alternativas": [
    "I, II e V, apenas.",
    "I, III e IV, apenas.",
    "II, III e V, apenas.",
    "I, II, III e IV, apenas."
   ],
   "resposta": "b",
   "resolucao": "<ul><li><strong>I – Verdadeira.</strong> O Perceptron calcula a soma ponderada das entradas mais o bias e aplica um limiar; treinar é encontrar os pesos que posicionam a reta (hiperplano) separando as classes.</li><li><strong>II – Falsa.</strong> O XOR não é linearmente separável: nenhuma reta separa (0,1) e (1,0) de (0,0) e (1,1). Mais épocas ou taxa maior não mudam isso; é limite da estrutura, não do treino. A solução é uma MLP com camada oculta.</li><li><strong>III – Verdadeira.</strong> É a limitação apontada por Minsky e Papert (1969): a fronteira do Perceptron é linear (um hiperplano), então só resolve problemas linearmente separáveis, como AND e OR.</li><li><strong>IV – Verdadeira.</strong> É aprendizado supervisionado: w ← w + η (d − y) x, ou seja, os pesos só mudam quando a saída y difere da desejada d.</li><li><strong>V – Falsa.</strong> O Perceptron simples não tem camadas ocultas e não escolhe arquitetura; quem define camadas e neurônios é o projetista.</li></ul>",
   "comentarios": {
    "a": "Incorreta: II e V são falsas.",
    "b": "Correta: I, III e IV.",
    "c": "Incorreta: II e V são falsas e falta a I.",
    "d": "Incorreta: inclui a II."
   },
   "fonte": "U4 - Livro Didático, Aulas 4.1 a 4.4 (Perceptron, MLP, retropropagação, CNN, aprendizado profundo). Regra de atualização e Minsky e Papert: conhecimento geral."
  },
  {
   "numero": 4,
   "enunciado": "<p><strong>QUESTÃO 4 (300 pontos)</strong></p><p>Uma empresa de tecnologia está desenvolvendo um sistema inteligente de reconhecimento de imagens utilizando uma Rede Neural Profunda (<em>Deep Neural Network – DNN</em>). O funcionamento da rede envolve quatro etapas principais: entrada de dados (<em>Input Layer</em>), processamento nas camadas ocultas (<em>Hidden Layers</em>), aprendizado (<em>Training</em>) e geração de resultados (<em>Output Layer</em>). Durante o desenvolvimento, os pesquisadores observaram que a rede consegue identificar características específicas nas imagens, ajustar os pesos das conexões entre os neurônios durante o treinamento e, posteriormente, classificar imagens que não foram utilizadas no processo de aprendizagem.</p><p>Considerando a arquitetura e o funcionamento das redes neurais profundas, analise as afirmações:</p><p>I. A camada de entrada (<em>Input Layer</em>) é responsável por receber os dados que serão processados pela rede, podendo representar informações como imagens, textos, áudios e dados numéricos.</p><p>II. As camadas ocultas (<em>Hidden Layers</em>) realizam operações matemáticas sobre os dados recebidos, permitindo identificar características e padrões progressivamente mais complexos, conforme a arquitetura e as funções utilizadas.</p><p>III. Durante o treinamento, a rede ajusta os pesos das conexões entre os neurônios com o objetivo de reduzir a diferença entre os resultados produzidos e os resultados esperados.</p><p>IV. A camada de saída (<em>Output Layer</em>) é responsável exclusivamente por armazenar os pesos aprendidos durante o treinamento, não participando da classificação ou geração de respostas.</p><p>V. Quanto maior a quantidade de camadas ocultas, necessariamente maior será a precisão da rede neural, independentemente da qualidade dos dados e do processo de treinamento.</p><p>Assinale a alternativa que apresenta apenas as afirmações CORRETAS.</p>",
   "alternativas": [
    "I, II e III, apenas.",
    "I, III e IV, apenas.",
    "II, III, IV e V, apenas.",
    "I, II, III e V, apenas."
   ],
   "resposta": "a",
   "resolucao": "<ul><li><strong>I – Verdadeira.</strong> A camada de entrada só recebe os dados (pixels, palavras codificadas, amostras de áudio, números), sem processá-los; tem um neurônio por atributo.</li><li><strong>II – Verdadeira.</strong> Cada camada oculta aplica soma ponderada + função de ativação não linear; empilhadas, extraem padrões cada vez mais abstratos (bordas → formas → objetos).</li><li><strong>III – Verdadeira.</strong> É o objetivo do treino: minimizar a função de perda (erro entre saída e rótulo) ajustando pesos via retropropagação e gradiente descendente.</li><li><strong>IV – Falsa.</strong> É o contrário: a saída é justamente quem produz a resposta (ex.: probabilidades com softmax). Os pesos ficam distribuídos nas conexões de todas as camadas.</li><li><strong>V – Falsa.</strong> \"Necessariamente\" e \"independentemente\" tornam falsa. Mais camadas podem causar overfitting, gradiente desaparecido e custo maior; dados ruins limitam qualquer rede.</li></ul>",
   "comentarios": {
    "a": "Correta: I, II e III.",
    "b": "Incorreta: inclui a IV.",
    "c": "Incorreta: IV e V são falsas.",
    "d": "Incorreta: inclui a V."
   },
   "fonte": "U4 - Livro Didático, Aulas 4.1 a 4.4 (Perceptron, MLP, retropropagação, CNN, aprendizado profundo)."
  },
  {
   "numero": 5,
   "enunciado": "<p><strong>QUESTÃO 5 (300 pontos)</strong></p><p>Uma empresa de tecnologia está desenvolvendo dois sistemas inteligentes para identificar fraudes em transações financeiras. O primeiro sistema utiliza algoritmos tradicionais de Machine Learning, nos quais os especialistas selecionam e definem características relevantes dos dados, como valor da transação, localização, horário e frequência de compras. O segundo sistema utiliza Deep Learning, baseado em uma rede neural artificial com múltiplas camadas ocultas, capaz de aprender automaticamente representações e padrões a partir de grandes volumes de dados.</p><p>Considerando as características e diferenças entre Machine Learning e Deep Learning, analise as afirmações:</p><p>I. Machine Learning é uma área da Inteligência Artificial que permite aos sistemas aprender padrões a partir de dados, sem que todas as regras de decisão precisem ser explicitamente programadas.</p><p>II. Deep Learning é uma subárea de Machine Learning que utiliza redes neurais artificiais com múltiplas camadas para aprender representações complexas dos dados.</p><p>III. Nos algoritmos tradicionais de Machine Learning, a extração e seleção manual de características (<em>Feature Engineering</em>) frequentemente possuem papel importante, enquanto o Deep Learning pode aprender automaticamente representações relevantes durante o treinamento.</p><p>IV. Machine Learning tradicional sempre exige maior quantidade de dados e maior capacidade computacional do que Deep Learning, independentemente do algoritmo e da aplicação utilizados.</p><p>V. Deep Learning elimina completamente a necessidade de preparação dos dados, pois suas redes neurais conseguem interpretar qualquer informação diretamente, sem pré-processamento.</p><p>Assinale a alternativa que apresenta apenas as afirmações CORRETAS.</p>",
   "alternativas": [
    "I, II e III, apenas.",
    "I, III e IV, apenas.",
    "II, IV e V, apenas.",
    "I, II, III e V, apenas."
   ],
   "resposta": "a",
   "resolucao": "<ul><li><strong>I – Verdadeira.</strong> É a definição clássica de aprendizado de máquina (Arthur Samuel): o sistema aprende com os dados em vez de ter todas as regras programadas.</li><li><strong>II – Verdadeira.</strong> Hierarquia: IA ⊃ Machine Learning ⊃ Deep Learning. O \"profundo\" vem das muitas camadas ocultas.</li><li><strong>III – Verdadeira.</strong> No ML tradicional o especialista escolhe os atributos (valor, horário, local); no DL as camadas aprendem as representações sozinhas a partir dos dados brutos.</li><li><strong>IV – Falsa.</strong> É o inverso: o Deep Learning é que costuma exigir muito mais dados e processamento (GPUs). Além disso, \"sempre\" e \"independentemente\" tornam a afirmação absoluta.</li><li><strong>V – Falsa.</strong> \"Elimina completamente\" é falso. DL ainda precisa de dados limpos, rotulados, normalizados e no formato certo (ex.: redimensionar imagens, tokenizar textos).</li></ul>",
   "comentarios": {
    "a": "Correta: I, II e III.",
    "b": "Incorreta: inclui a IV e omite a II.",
    "c": "Incorreta: IV e V são falsas.",
    "d": "Incorreta: inclui a V."
   },
   "fonte": "U2 - Livro Didático (aprendizado de máquina) e U4 - Livro Didático, Aulas 4.1 a 4.4 (Perceptron, MLP, retropropagação, CNN, aprendizado profundo). A comparação de custo de dados entre ML e DL é conhecimento geral."
  },
  {
   "numero": 6,
   "enunciado": "<p><strong>QUESTÃO 6 (300 pontos)</strong></p><p>Uma empresa de tecnologia está desenvolvendo soluções inteligentes para diferentes setores da sociedade. Entre os projetos estão um sistema de reconhecimento facial, uma ferramenta de diagnóstico médico baseada em imagens, um assistente virtual capaz de compreender comandos de voz e um veículo autônomo que identifica obstáculos e interpreta o ambiente ao seu redor. Para implementar essas soluções, a equipe considera utilizar a técnica de Aprendizado Profundo (<em>Deep Learning</em>).</p><p>Considerando as aplicações e características do Deep Learning, analise as afirmações:</p><p>I. As Redes Neurais Convolucionais (CNN) são amplamente utilizadas no processamento de imagens, pois conseguem aprender características visuais, como bordas, texturas, formas e padrões mais complexos.</p><p>II. O Deep Learning pode ser aplicado ao processamento de linguagem natural, permitindo desenvolver sistemas capazes de traduzir idiomas, resumir textos, responder perguntas e interpretar comandos em linguagem humana.</p><p>III. Os veículos autônomos podem utilizar Deep Learning para interpretar imagens capturadas por câmeras, identificar pedestres, reconhecer placas de trânsito e detectar obstáculos durante a navegação.</p><p>IV. O Deep Learning é utilizado exclusivamente no reconhecimento de imagens e vídeos, não apresentando aplicações relevantes no processamento de áudio, linguagem natural ou sistemas de recomendação.</p><p>V. As aplicações de Deep Learning dispensam completamente a necessidade de dados de treinamento, pois as redes neurais conseguem identificar padrões e tomar decisões sem passar por um processo de aprendizagem.</p><p>Assinale a alternativa que apresenta apenas as afirmações CORRETAS.</p>",
   "alternativas": [
    "I, III e IV, apenas.",
    "II, IV e V, apenas.",
    "I, II, III e V, apenas.",
    "I, II e III, apenas."
   ],
   "resposta": "d",
   "resolucao": "<ul><li><strong>I – Verdadeira.</strong> Os filtros convolucionais aprendem bordas nas primeiras camadas e formas e objetos nas mais profundas; por isso a CNN é o padrão em visão computacional.</li><li><strong>II – Verdadeira.</strong> RNN, LSTM e Transformers são usadas em tradução, resumo, perguntas e respostas e assistentes virtuais.</li><li><strong>III – Verdadeira.</strong> Visão computacional com CNN é peça central da percepção de veículos autônomos (pedestres, placas, obstáculos).</li><li><strong>IV – Falsa.</strong> \"Exclusivamente\" é falso: o próprio enunciado cita assistente de voz (áudio e PLN); DL também é usado em recomendação.</li><li><strong>V – Falsa.</strong> Sem dados não há aprendizado: redes neurais aprendem justamente ajustando pesos a partir de exemplos de treinamento.</li></ul>",
   "comentarios": {
    "a": "Incorreta: inclui a IV.",
    "b": "Incorreta: IV e V são falsas.",
    "c": "Incorreta: inclui a V.",
    "d": "Correta: I, II e III."
   },
   "fonte": "U4 - Livro Didático, Aulas 4.1 a 4.4 (Perceptron, MLP, retropropagação, CNN, aprendizado profundo)."
  },
  {
   "numero": 7,
   "enunciado": "<p><strong>QUESTÃO 7 (300 pontos)</strong></p><p>Uma empresa de tecnologia está desenvolvendo um sistema de inteligência artificial capaz de identificar automaticamente imagens de gatos e cachorros. Para isso, utiliza uma Rede Neural Convolucional (<em>Convolutional Neural Network – CNN</em>). Durante o treinamento, são apresentadas à rede milhares de imagens previamente identificadas. A CNN processa essas imagens, produz uma classificação e compara o resultado obtido com a classificação correta. Quando ocorre um erro, uma função de perda (<em>Loss Function</em>) calcula a diferença entre a previsão e o resultado esperado. Em seguida, o algoritmo <em>Backpropagation</em> calcula os gradientes, permitindo que um otimizador, como o <em>Gradient Descent</em>, atualize os pesos e filtros da rede.</p><p>Com base no funcionamento e no processo de aprendizagem das Redes Neurais Convolucionais, analise as afirmações:</p><p>I. Durante o treinamento supervisionado, a CNN utiliza imagens previamente classificadas para aprender padrões que permitam identificar corretamente novos exemplos.</p><p>II. A função de perda (<em>Loss Function</em>) é responsável por calcular o erro entre a classificação produzida pela rede e a classificação esperada, fornecendo uma medida do desempenho do modelo.</p><p>III. O algoritmo <em>Backpropagation</em> é responsável por calcular os gradientes que indicam como os pesos e filtros da rede devem ser ajustados para reduzir o erro.</p><p>IV. O otimizador, como o <em>Gradient Descent</em>, é responsável por identificar e classificar diretamente as imagens, dispensando a utilização da função de perda e do algoritmo <em>Backpropagation</em>.</p><p>V. Durante o treinamento, os filtros da CNN podem aprender características visuais, como bordas, linhas, texturas e formas, contribuindo para o reconhecimento de padrões mais complexos nas imagens.</p><p>Assinale a alternativa que apresenta apenas as afirmações CORRETAS.</p>",
   "alternativas": [
    "I, II e III, apenas.",
    "I, II, III e V, apenas.",
    "II, III e IV, apenas.",
    "I, III, IV e V, apenas."
   ],
   "resposta": "b",
   "resolucao": "<ul><li><strong>I – Verdadeira.</strong> Imagens rotuladas (gato/cachorro) = aprendizado supervisionado; o objetivo é generalizar para imagens novas.</li><li><strong>II – Verdadeira.</strong> A perda (ex.: entropia cruzada) mede o quanto a previsão erra; quanto menor, melhor o modelo.</li><li><strong>III – Verdadeira.</strong> A retropropagação aplica a regra da cadeia da saída para a entrada e calcula a derivada da perda em relação a cada peso e filtro.</li><li><strong>IV – Falsa.</strong> O otimizador não classifica nada: ele só usa os gradientes (vindos da perda via backpropagation) para atualizar os pesos, w ← w − η·∂L/∂w. Depende das duas etapas, não as dispensa.</li><li><strong>V – Verdadeira.</strong> Os filtros começam aleatórios e, com o treino, viram detectores de bordas, linhas e texturas; camadas seguintes combinam isso em formas e objetos.</li></ul><p><strong>Ciclo do treino:</strong> imagem → previsão (forward) → perda → gradientes (backpropagation) → atualização (otimizador) → repete.</p>",
   "comentarios": {
    "a": "Incorreta: omite a V, que é verdadeira.",
    "b": "Correta: I, II, III e V.",
    "c": "Incorreta: inclui a IV e omite I e V.",
    "d": "Incorreta: inclui a IV e omite a II."
   },
   "fonte": "U4 - Livro Didático, Aulas 4.1 a 4.4 (Perceptron, MLP, retropropagação, CNN, aprendizado profundo). (CNN, entropia cruzada, filtros aprendidos)."
  },
  {
   "numero": 8,
   "enunciado": "<p><strong>QUESTÃO 8 (300 pontos)</strong></p><p>Um grupo de pesquisadores está desenvolvendo um sistema inteligente de controle de temperatura utilizando Lógica Fuzzy. Para isso, foram definidos conjuntos fuzzy denominados <em>fria</em>, <em>agradável</em> e <em>quente</em>. Durante o desenvolvimento, os pesquisadores estabeleceram funções de pertinência para determinar o grau com que cada temperatura pertence a esses conjuntos. Por exemplo, uma temperatura de 28 °C pode apresentar grau de pertinência 0,8 no conjunto <em>quente</em> e 0,2 no conjunto <em>agradável</em>.</p><p>Considerando os conceitos e as características das funções de pertinência na Lógica Fuzzy, analise as afirmações:</p><p>I. A função de pertinência representa o grau de intensidade com que determinado elemento pertence a um conjunto fuzzy, podendo assumir valores entre 0 e 1.</p><p>II. As funções de pertinência possuem interpretação probabilística, indicando a probabilidade de determinado elemento pertencer a um conjunto fuzzy.</p><p>III. As funções de pertinência podem apresentar diferentes formatos, sendo definidas de acordo com o problema e o conhecimento utilizado na construção do sistema fuzzy.</p><p>IV. As funções de pertinência podem ser monotonicamente crescentes, monotonicamente decrescentes ou apresentar uma região crescente seguida de uma região decrescente.</p><p>V. As funções de pertinência são necessariamente objetivas e universais, não dependendo do conhecimento ou dos critérios utilizados pelos especialistas na construção do sistema.</p><p>Assinale a alternativa que apresenta apenas as afirmações CORRETAS.</p>",
   "alternativas": [
    "I, II e III, apenas.",
    "I, III e IV, apenas.",
    "II, IV e V, apenas.",
    "I, II, III e V, apenas."
   ],
   "resposta": "b",
   "resolucao": "<ul><li><strong>I – Verdadeira.</strong> μ(x) ∈ [0, 1]: 0 = não pertence, 1 = pertence totalmente, valores intermediários = pertinência parcial (28 °C: 0,8 quente).</li><li><strong>II – Falsa.</strong> Mesmo erro da questão 1: pertinência mede grau de compatibilidade (vagueza), não probabilidade.</li><li><strong>III – Verdadeira.</strong> Formatos comuns: triangular, trapezoidal, gaussiana, sigmoide; a escolha depende do problema e do especialista.</li><li><strong>IV – Verdadeira.</strong> Crescente: \"quente\" (sobe com a temperatura); decrescente: \"fria\"; crescente e depois decrescente: \"agradável\" (triangular ou trapezoidal).</li><li><strong>V – Falsa.</strong> É o contrário: as funções são subjetivas e dependem do contexto e do especialista (28 °C pode ser quente em Curitiba e agradável em Manaus).</li></ul>",
   "comentarios": {
    "a": "Incorreta: inclui a II e omite a IV.",
    "b": "Correta: I, III e IV.",
    "c": "Incorreta: II e V são falsas.",
    "d": "Incorreta: inclui II e V."
   },
   "fonte": "U3 - Livro Didático (Lógica nebulosa: conjuntos fuzzy, funções de pertinência, fuzzificação e defuzzificação)."
  },
  {
   "numero": 9,
   "enunciado": "<p><strong>QUESTÃO 9 (1600 pontos)</strong></p><p>As Redes Neurais Profundas (<em>Deep Neural Networks – DNN</em>) são modelos de Inteligência Artificial que utilizam diversas camadas ocultas para aprender padrões e características cada vez mais complexos a partir dos dados.</p><p>Por exemplo, em um sistema de reconhecimento facial, as primeiras camadas podem aprender a identificar linhas, bordas e contornos; as camadas intermediárias podem identificar características como olhos, nariz e boca; enquanto as camadas mais profundas podem aprender combinações dessas características, permitindo reconhecer o formato de um rosto e realizar sua classificação.</p><p>Embora a utilização de várias camadas permita resolver problemas complexos, redes neurais muito profundas podem apresentar um problema conhecido como desaparecimento do gradiente (<em>Vanishing Gradient</em>), que dificulta o processo de aprendizagem.</p><p>Com base nesse contexto, responda:</p><p>a) Explique qual é a vantagem de utilizar redes neurais com muitas camadas ocultas. Apresente um exemplo de como ocorre o aprendizado progressivo das características em um sistema de reconhecimento facial, identificando o que as primeiras camadas, as intermediárias e as mais profundas podem aprender. b) Explique o que é o problema do desaparecimento do gradiente (<em>Vanishing Gradient</em>) e por que ele pode prejudicar o treinamento de redes neurais profundas. c) Apresente um exemplo numérico ou prático demonstrando como o gradiente pode diminuir progressivamente durante a retropropagação do erro (<em>Backpropagation</em>), dificultando a atualização dos pesos das primeiras camadas da rede.</p>",
   "respostaFinal": "<p><strong>a) Vantagem de muitas camadas ocultas</strong></p><p>Cada camada aprende a partir do que a anterior já extraiu, formando uma <strong>hierarquia de características</strong>: padrões simples são combinados em padrões cada vez mais abstratos. Assim a rede aprende sozinha as representações (sem engenharia manual de atributos) e consegue modelar relações não lineares muito complexas com menos neurônios do que uma rede rasa precisaria.</p><ul><li><strong>Primeiras camadas:</strong> linhas, bordas, contornos, variações de brilho e cor.</li><li><strong>Intermediárias:</strong> combinam bordas em partes do rosto: olhos, nariz, boca, sobrancelhas, orelhas.</li><li><strong>Mais profundas:</strong> combinam as partes e suas posições relativas (distância entre os olhos, formato do queixo) no rosto inteiro, permitindo reconhecer que é um rosto e de <em>quem</em> é (classificação).</li></ul><p><strong>b) Desaparecimento do gradiente</strong></p><p>No treino, a retropropagação calcula o gradiente da perda em relação a cada peso usando a regra da cadeia: o gradiente de uma camada inicial é o <strong>produto</strong> das derivadas das ativações (e dos pesos) de todas as camadas posteriores. Com funções como sigmoide ou tanh, essas derivadas são pequenas (sigmoide: no máximo 0,25). Multiplicando muitos valores menores que 1, o gradiente encolhe exponencialmente até quase zero nas primeiras camadas.</p><p>Por que prejudica: a atualização é <code>w ← w − η · gradiente</code>. Com gradiente ≈ 0, as primeiras camadas praticamente não mudam; elas continuam extraindo características ruins (as bordas da letra a), e todas as camadas acima trabalham sobre uma base ruim. O treino fica muito lento ou estagna, e a profundidade deixa de ajudar.</p><p>Soluções usuais: ativação ReLU (derivada 1 para x &gt; 0), inicialização adequada dos pesos (Xavier/He), normalização em lote (batch normalization) e conexões residuais (ResNet).</p><p><strong>c) Exemplo numérico</strong></p><p>Rede com 10 camadas, ativação sigmoide, pesos ≈ 1 e, no melhor caso, derivada da sigmoide = 0,25 em cada camada. Gradiente do erro na saída = 1.</p><table><thead><tr><th>Camada (da saída para a entrada)</th><th>Gradiente que chega</th></tr></thead><tbody><tr><td>10 (saída)</td><td>0,25</td></tr><tr><td>9</td><td>0,25² = 0,0625</td></tr><tr><td>8</td><td>0,25³ ≈ 0,0156</td></tr><tr><td>6</td><td>0,25⁵ ≈ 0,00098</td></tr><tr><td>4</td><td>0,25⁷ ≈ 0,000061</td></tr><tr><td>1 (primeira)</td><td>0,25¹⁰ ≈ 0,00000095</td></tr></tbody></table><p>Com taxa de aprendizagem η = 0,1, o peso da última camada muda 0,1 × 0,25 = 0,025 por passo, enquanto o da primeira muda 0,1 × 0,00000095 ≈ 0,0000001, cerca de <strong>260 mil vezes menos</strong>. A primeira camada precisaria de centenas de milhares de iterações para mudar o que a última muda em uma. Com ReLU, a derivada nas unidades ativas é 1, e 1¹⁰ = 1: o gradiente chega inteiro.</p>",
   "resolucao": "<p>Resposta construída com o conteúdo de redes profundas e retropropagação da U4. Derivada máxima da sigmoide (0,25), o cálculo numérico, ReLU, Xavier/He, batch normalization e ResNet são conhecimento geral.</p>",
   "fonte": "U4 - Livro Didático, Aulas 4.1 a 4.4 (Perceptron, MLP, retropropagação, CNN, aprendizado profundo). Complementos de conhecimento geral indicados na resolução."
  }
 ]
},
  {
   "id": "u2-atividade-aprendizagem",
   "titulo": "U2 - Atividade de Aprendizagem",
   "fonte": "Questões respondidas na thread (arquivo U2 - Atividade de Aprendizagem.txt)",
   "questoes": [
    {
     "enunciado": "<p>É importante entender o conceito de mínimos globais e locais em um problema de otimização e de busca. Na figura abaixo temos um exemplo destes dois. Com esses conceitos podemos aplicar soluções como as do algoritmo genético. [Figura: curva f(x) por x com dois vales à esquerda, destacados por setas azuis, e um vale mais profundo à direita, destacado por seta vermelha. Fonte: Elaborado pelo Autor.] Qual é o nome dos pontos que estão destacados pelas setas azuis?</p>",
     "alternativas": [
      "Mínimos Globais",
      "Otimização",
      "Mínimos máximos",
      "Algoritmos Genéticos",
      "Mínimos Locais"
     ],
     "resposta": "e",
     "resolucao": "<p>As setas azuis apontam vales que não são o ponto mais baixo da curva: são mínimos locais. A seta vermelha marca o mínimo global, o vale mais profundo.</p>",
     "comentarios": {
      "a": "O mínimo global é o vale mais profundo (seta vermelha).",
      "b": "Otimização é o problema, não o nome dos pontos.",
      "c": "Termo inexistente.",
      "d": "Algoritmos genéticos são uma técnica de busca, não um ponto da curva."
     },
     "fonte": "Conhecimento geral. O U2 - Livro Didático cita algoritmos genéticos apenas na referência (Goldberg, 1989) e não trata de mínimos locais e globais; resposta pela leitura da figura.",
     "limitacao": "A figura original não está disponível aqui; a resolução usa a descrição da figura feita no enunciado."
    },
    {
     "enunciado": "<p>Um problema clássico para entender os conceitos de busca é o problema do aspirador em pó. [Figura: diagrama de estados do mundo do aspirador de pó, com transições rotuladas L, R e S. Fonte: Artificial Intelligence: A Modern Approach.] Esse problema apresenta o conceito de estado, estado inicial etc. Com base no dado problema, o L representa esquerda, o R representa direita e o S representa aspirar. Estes são conceitos de que?</p>",
     "alternativas": [
      "Ações",
      "Custo",
      "Estado Inicial",
      "Estados",
      "Teste Objetivo"
     ],
     "resposta": "a",
     "resolucao": "<p>Esquerda, direita e aspirar são as ações que o agente pode executar. Os estados são os retângulos do diagrama e as setas são as transições.</p>",
     "fonte": "Conhecimento geral (Russell e Norvig). O U2 - Livro Didático, Aula 2.3, trata de espaço de estados, estado inicial, teste de finalização e mudança de estado no quebra-cabeça de 8 peças, sem descrever o aspirador.",
     "limitacao": "A figura original não está disponível aqui; usada a descrição do enunciado."
    },
    {
     "enunciado": "<p>A teoria da evolução foi desenvolvida por Charles Darwin no seu livro, com nome original: On the origin of Species by Means of Natural Selection (1859). A Teoria da Evolução afirma que é o ambiente, por meio de seleção natural, que determina a importância da característica do indivíduo ou de suas variações, e os organismos mais bem adaptados a esse ambiente têm maiores chances de sobrevivência, deixando um número maior de descendentes. Qual família de algoritmos são usados com base na teoria desenvolvida por Charles Darwin?</p>",
     "alternativas": [
      "Algoritmos de Busca",
      "Aptidão Evolutiva",
      "Algoritmos Evolutivos",
      "Algoritmos de Inteligência Artificial",
      "Algoritmos de Machine Learning"
     ],
     "resposta": "c",
     "resolucao": "<p>A família inspirada na evolução e na seleção natural é a dos algoritmos evolutivos; os algoritmos genéticos são o exemplo mais conhecido.</p>",
     "fonte": "Aula 02 - Introdução_Metodologias (enfoque evolucionista, algoritmos genéticos) e Aula 01 (técnicas que usam ideias da evolução biológica). O nome “algoritmos evolutivos” vem de conhecimento geral."
    },
    {
     "enunciado": "<p>Na Inteligência Artificial temos algumas categorias de Inteligência que podemos trabalhar. Cada uma delas tem seu comportamento específico, algumas são hipotéticas, enquanto que outras estão sendo trabalhadas e usadas atualmente pela sociedade. Uma específica é conhecida também como “Inteligência Artificial Forte”, a qual temos como ideia geral uma IA que seja tão boa quanto o ser humano, em quaisquer tarefas. A qual IA o texto se refere?</p>",
     "alternativas": [
      "Autoconsciência",
      "Super Inteligência Artificial",
      "Inteligência Artificial Geral",
      "Inteligência Artificial Estreita",
      "Máquinas Reativas"
     ],
     "resposta": "c",
     "resolucao": "<p>IA tão boa quanto o ser humano em quaisquer tarefas é a Inteligência Artificial Geral (AGI). A superinteligência supera o humano; a estreita é a atual.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.4 (NAI, AGI, ASI) e Aula 02 - Introdução_Metodologias (IA Forte). A equivalência entre IA geral e IA forte é conhecimento geral."
    },
    {
     "enunciado": "<p>Existem alguns conceitos iniciais que são de extrema importância para avançar nos estudos da Inteligência Artificial. Muitos deles são de estatísticas. Qual das definições abaixo refere-se ao conceito de variável quantitativa.</p>",
     "alternativas": [
      "Refere-se a variáveis que tem-se uma ordem de grandeza, por exemplo Baixo, Médio e Alto.",
      "São variáveis que não possuem grandeza mas tem uma categoria, por exemplo Masculino e Feminino.",
      "São variáveis de números, indicando a quantidade.",
      "São as respostas de modelos de Inteligência Artificial.",
      "São as que os valores podem ser separados em diferentes categorias que se diferenciam em características que não são números."
     ],
     "resposta": "c",
     "resolucao": "<p>Variável quantitativa é a que assume valores numéricos, indicando quantidade. As alternativas a, b e e descrevem variáveis qualitativas (ordinal ou nominal).</p>",
     "comentarios": {
      "a": "Baixo, Médio e Alto é qualitativa ordinal.",
      "b": "Categoria sem grandeza é qualitativa nominal.",
      "d": "Não define tipo de variável.",
      "e": "Categorias não numéricas são qualitativas."
     },
     "fonte": "U2 - Livro Didático, Aula 2.2 (dados numéricos x categóricos, ordinais/nominais, discretos/contínuos). O livro usa “numéricos” e “categóricos”; “quantitativa” e “qualitativa” são os nomes usuais da estatística (conhecimento geral)."
    },
    {
     "enunciado": "<p>O Algoritmo Genético tenta encontrar as melhores soluções de mínimo local, para buscar a solução de mínimo global. Ele possui alguns passos a serem seguidos, onde cada problema tem sua particularidade e possui um contexto diferente baseado nos dados que no geral, porém, funciona da mesma forma. Qual a ordem de execução do algoritmo genético?</p>",
     "alternativas": [
      "População Inicial, Mutação, Seleção, Função de Aptidão, Crossover",
      "Crossover, População Inicial, Mutação, Seleção, Função de Aptidão",
      "Função de Aptidão, População Inicial, Seleção, Crossover, Mutação",
      "População Inicial, Seleção, Função de Aptidão, Crossover, Mutação",
      "População Inicial, Função de Aptidão, Seleção, Crossover, Mutação"
     ],
     "resposta": "e",
     "resolucao": "<p>Gera-se a população inicial, avalia-se cada indivíduo pela função de aptidão, selecionam-se os mais aptos, cruzam-se (crossover) e aplica-se a mutação.</p>",
     "fonte": "Conhecimento geral. O material cita algoritmos genéticos (Aula 02; U2 - Livro Didático, referência a Goldberg) mas não descreve as etapas.",
     "limitacao": "As etapas do algoritmo genético não estão detalhadas no material da pasta."
    },
    {
     "enunciado": "<p>Existem alguns métodos para encontrarmos a melhor solução do nosso problema. Dependendo do caso é possível usar uma abordagem, em outros casos usa-se outras. Para escolher a melhor abordagem é necessário saber suas vantagens e desvantagens. Qual das alternativas abaixo representa o conceito de Busca em Largura?</p>",
     "alternativas": [
      "É expandido o último nó criado com um limitante",
      "Nós são expandidos na ordem em que foram criados",
      "É feita uma iteração para combinar vantagens de outros dois métodos",
      "São os nós a serem expandidos",
      "É expandido o último nó criado"
     ],
     "resposta": "d",
     "resolucao": "<p>Resposta corrigida: a alternativa b foi marcada como incorreta pelo sistema. Conceitualmente, “nós expandidos na ordem em que foram criados” (fila FIFO) é a forma usual de descrever a busca em largura, e o livro de U2 diz que a busca em largura analisa nível a nível, então a rejeição de b pelo sistema destoa da teoria. As alternativas a, c e e descrevem outros métodos (profundidade limitada, aprofundamento iterativo e profundidade). A d é a que restou após a rejeição de b; sua redação (“são os nós a serem expandidos”) não corresponde a uma definição conhecida do método. Se a prova trouxer a mesma redação, confirme com o professor.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.3 (BFS analisa nível a nível), sem trazer a redação das alternativas.",
     "limitacao": "Alternativa d escolhida só porque o sistema rejeitou a b; a b é a que coincide com a teoria (FIFO). O material não traz a redação exata das alternativas."
    },
    {
     "enunciado": "<p>Para definir um problema de busca, precisamos deixar claro algumas definições. A definição do problema é primordial, onde o agente deve estar claro quanto ao objetivo. Como haverão diversas soluções possíveis, o agente deverá ser capaz de classificar e avaliar uma solução, determinando a sua preferência. Qual definição de Ações está correta?</p>",
     "alternativas": [
      "Todas as ações possíveis que o agente pode executar.",
      "Uma função que atribui um custo numérico a um caminho.",
      "Todos os estados que são alcançáveis a partir do estado inicial",
      "Uma maneira de verificar se um estado é o objetivo.",
      "O estado em que o agente inicia ou condição inicial do agente"
     ],
     "resposta": "a",
     "resolucao": "<p>Ações são o conjunto de ações possíveis ao agente. B é custo do caminho; C é espaço de estados; D é teste de objetivo; E é estado inicial.</p>",
     "fonte": "Conhecimento geral sobre formulação de problemas de busca (Russell e Norvig). O U2 - Livro Didático, Aula 2.3, traz espaço de estados, estado inicial, teste de finalização e mudança de estado."
    },
    {
     "enunciado": "<p>Com Inteligência Artificial você pode, por exemplo, criar um carro autônomo para melhorar o trânsito trazendo também uma experiência diferenciada para o motorista. Portanto, vemos que a Inteligência Artificial pode ser usada em diversos setores e segmentos. Um dos subgrupos que merece destaque e que não podemos deixar de falar quando tratamos da Inteligência Artificial, é o aprendizado de máquinas. Qual das definições abaixo melhor define aprendizado de máquina?</p>",
     "alternativas": [
      "É uma área que compete com a Inteligência Artificial.",
      "É uma subárea da Inteligência Artificial focada em pessoas que não sabem matemática.",
      "É um sinônimo de Inteligência Artificial.",
      "Uma subárea da Inteligência Artificial específica para criação de robôs com características físicas semelhantes as de um ser humano.",
      "Um mecanismo adaptativo que permite que os computadores aprendam com a experiência, aprendendo pelo exemplo e por analogia."
     ],
     "resposta": "e",
     "resolucao": "<p>Aprendizado de máquina é subárea da IA em que o sistema aprende com a experiência, a partir de exemplos. Não é concorrente nem sinônimo da IA.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.1 (ML: aprender da experiência E, Mitchell 1997). A redação exata da alternativa não consta no material; julgamento por conhecimento geral."
    },
    {
     "enunciado": "<p>Na Inteligência Artificial temos algumas categorias de Inteligência que podemos trabalhar. Cada uma delas tem seu comportamento específico, algumas são hipotéticas, enquanto que outras estão sendo trabalhadas e usadas atualmente pela sociedade. Uma específica viria a ser uma IA capaz de superar a capacidade humana, dotada da criatividade e da inteligência de um humano, somados ao poder computacional de uma CPU, conseguindo aprimorar-se e evoluir de forma rápida. A qual IA o texto se refere?</p>",
     "alternativas": [
      "Inteligência Artificial Estreita",
      "Máquinas Reativas",
      "Super Inteligência Artificial",
      "Teoria da Mente",
      "Inteligência Artificial Geral"
     ],
     "resposta": "c",
     "resolucao": "<p>IA que supera a capacidade humana e evolui rapidamente é a Superinteligência Artificial (ASI).</p>",
     "fonte": "U2 - Livro Didático, Aula 2.4 (NAI, AGI, ASI) e LIVRO_UNICO, U2, seção “Consciência e Superinteligência”."
    }
   ]
  },
  {
   "id": "u2-avaliacao-unidade",
   "titulo": "U2 - Avaliação da Unidade",
   "fonte": "Questões respondidas na thread (arquivo U2 - Avaliação da Unidade.txt)",
   "questoes": [
    {
     "enunciado": "<p>Variáveis são as características de uma pesquisa, de um projeto. Por exemplo, a variável tamanho, pode ter infinitas possibilidades: 2cm, 2,5cm, 5cm, 10cm e assim por diante. A variável tamanho, possui qual categoria?</p>",
     "alternativas": [
      "Variável resposta",
      "Quantitativa contínua",
      "Qualitativa ordinal",
      "Qualitativa nominal",
      "Quantitativa discreta"
     ],
     "resposta": "b",
     "resolucao": "<p>Tamanho é numérico e assume infinitos valores, inclusive decimais: quantitativa contínua. Discreta seria apenas valores inteiros contáveis.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.2 (dados contínuos: assumem quaisquer valores, incluindo reais; discretos: quantidades inteiras). “Quantitativa” é a nomenclatura usual (conhecimento geral)."
    },
    {
     "enunciado": "<p>Para definirmos um problema de busca, precisamos deixar claro algumas definições. A definição do problema é primordial, onde o agente deve estar claro quanto ao objetivo. Como haverão diversas soluções possíveis, o agente deve ser capaz de classificar e avaliar uma solução, determinando a sua preferência. Qual das alternativas abaixo representa a definição de: “Uma maneira de verificar se um estado é o objetivo”?</p>",
     "alternativas": [
      "Ações",
      "Modelo de Transição",
      "Estado Inicial",
      "Teste de Objetivo",
      "Estados"
     ],
     "resposta": "d",
     "resolucao": "<p>Verificar se um estado é o objetivo é o Teste de Objetivo (no livro, teste de finalização).</p>",
     "fonte": "U2 - Livro Didático, Aula 2.3 (componentes do problema de busca: teste de finalização). “Teste de Objetivo” é a terminologia de Russell e Norvig (conhecimento geral)."
    },
    {
     "enunciado": "<p>Vimos até então que há diferentes tipos de Inteligências Artificial: ANI, AGI e ASI. Cada uma delas com sua particularidade e com visões diferentes. Qual das alternativas é também chamada de Inteligência Artificial Forte?</p>",
     "alternativas": [
      "Memória Limitada",
      "Teoria da Mente",
      "Super Inteligência Artificial",
      "Inteligência Artificial Estreita",
      "Inteligência Artificial Geral"
     ],
     "resposta": "e",
     "resolucao": "<p>IA Forte corresponde à Inteligência Artificial Geral (AGI).</p>",
     "fonte": "U2 - Livro Didático, Aula 2.4 e Aula 02 - Introdução_Metodologias (IA Forte). A equivalência é conhecimento geral."
    },
    {
     "enunciado": "<p>Variáveis são as características de uma pesquisa, de um projeto. Por exemplo, a variável fruta pode ter como resultado possível: maçã, laranja ou kiwi. Qual das alternativas abaixo representa a categoria da variável fruta?</p>",
     "alternativas": [
      "Quantitativa contínua",
      "Qualitativa ordinal",
      "Quantitativa discreta",
      "Qualitativa nominal",
      "Variável resposta"
     ],
     "resposta": "d",
     "resolucao": "<p>Fruta é categoria sem ordem natural entre os valores: qualitativa nominal.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.2 (nominais: nomes avulsos, sem critério de ordenação). “Qualitativa” é a nomenclatura usual (conhecimento geral)."
    },
    {
     "enunciado": "<p>Para definirmos um problema de busca, precisamos deixar claro algumas definições. A definição do problema é primordial, onde o agente deve estar claro quanto ao objetivo. Como haverão diversas soluções possíveis, o agente deve ser capaz de classificar e avaliar uma solução, determinando a sua preferência. Qual das alternativas melhor define a seguinte frase: “Uma função que atribui um custo numérico a um caminho”?</p>",
     "alternativas": [
      "Ações",
      "Estado Inicial",
      "Custo do caminho",
      "Teste de Objetivo",
      "Estados"
     ],
     "resposta": "c",
     "resolucao": "<p>Função que atribui custo numérico a um caminho é o custo do caminho.</p>",
     "fonte": "Conhecimento geral sobre formulação de problemas de busca (Russell e Norvig). O material não traz essa definição.",
     "limitacao": "Definição não consta no material da pasta."
    }
   ]
  },
  {
   "id": "lista-2",
   "titulo": "Lista 2 (resultado informado: nota 10)",
   "fonte": "Questões respondidas na thread (arquivo Questoes_respostas_lista2.txt); o arquivo não informa o nome da unidade",
   "questoes": [
    {
     "enunciado": "<p>Um ambiente de nuvem que faz uso da Inteligência Artificial possibilita aprender com os próprios dados que reúne, fazer previsões e solucionar problemas em potencial antes mesmo que o usuário perceba. Com a utilização dessas tecnologias, é possível concluir que a computação em nuvem e a inteligência artificial estão se fundindo cada vez mais. Assinale a alternativa que apresenta exemplos de ferramentas ou técnicas usadas para Inteligência Artificial em nuvem.</p>",
     "alternativas": [
      "NoSQL, key-value stores, datasets.",
      "Python, R, Scala.",
      "TensorFlow, Pythorc, Caffe.",
      "AWS, Watson, GCP.",
      "Oracle BI, Kibana, Excel."
     ],
     "resposta": "d",
     "resolucao": "<p>AWS, IBM Watson e GCP são plataformas de nuvem com serviços de IA. As demais são bancos de dados, linguagens, frameworks ou ferramentas de BI.</p>",
     "fonte": "Conhecimento geral. O material cita IBM Watson (U1 - Livro Didático) e AWS SageMaker (U2, introdução), mas não trata de IA em nuvem nem de GCP.",
     "limitacao": "Tema não tratado no material da pasta."
    },
    {
     "enunciado": "<p>Uma questão emergente no campo da IA é o crescente reconhecimento da importância e interesse em resolver questões relacionadas a preconceitos e justiça. Por exemplo, os usuários podem acessar conjuntos de dados e encontrar bugs de dados, como dados ausentes para minorias sub-representadas. Um profissional que deseja implementar algoritmos de IA precisa levar em consideração a ética em seus processos de treinamento de IA, pois</p>",
     "alternativas": [
      "o aprendizado pode contornar a subjetividade de resultados, dificultando a especialização dos algoritmos.",
      "a generalização do aprendizado pode diminuir a acurácia, tornando o algoritmo menos eficiente.",
      "é preciso garantir que os algoritmos apresentem vieses e fornecendo resultados esperados para determinadas entradas.",
      "algoritmos tendenciosos podem levar a decisões que podem ter um impacto coletivo e díspar em certos grupos de pessoas.",
      "é preciso entender qual o papel da inteligência artificial na sociedade, como quais direitos essas máquinas possuem."
     ],
     "resposta": "d",
     "resolucao": "<p>Algoritmos tendenciosos geram decisões com impacto desigual sobre grupos de pessoas. A alternativa c propõe garantir vieses, o oposto do desejável.</p>",
     "fonte": "download.pdf (Carvalho, 2021, preconceito nos conjuntos de dados) e U1 - Livro Didático (vieses sociais da IA)."
    },
    {
     "enunciado": "<p>Com base nos tipos de IA, julgue em (V) ou (F):</p><ol><li>( ) A IA fraca é treinada e aplicada para soluções específicas. Sua “inteligência” não pode ser utilizada em outros problemas.</li><li>( ) A IA forte representa a maior parte das aplicações com IA que nos cerca hoje em dia.</li><li>( ) A IA geral é modelo teórico de IA em que uma máquina seria tão inteligente quanto o homem, com a capacidade de resolver problemas, aprender e até mesmo planejar o seu próprio futuro.</li><li>( ) A IA estreita é referente a máquinas que superariam a inteligência e a habilidade do cérebro humano.</li></ol><p></p>",
     "alternativas": [
      "V-F-V-F.",
      "V-V-V-V.",
      "F-F-V-F.",
      "V-V-V-F.",
      "V-V-F-F."
     ],
     "resposta": "a",
     "resolucao": "<p>1 verdadeira (IA fraca é específica). 2 falsa: a maior parte das aplicações atuais é IA fraca. 3 verdadeira (AGI é teórica). 4 falsa: IA estreita é sinônimo de IA fraca; quem supera o cérebro humano é a superinteligência.</p>",
     "fonte": "Aula 02 - Introdução_Metodologias (IA Forte e IA Fraca, Quarto Chinês) e U2 - Livro Didático, Aula 2.4 (NAI, AGI, ASI)."
    },
    {
     "enunciado": "<p>De acordo com as habilidades cognitivas da IA, associe a Coluna A à Coluna B.</p><p><strong>Coluna A:</strong> I. Aprendizagem; II. Raciocínio; III. Autocorreção.</p><p><strong>Coluna B:</strong> 1. Processo de aquisição de dados e criação de algoritmos para transformar os dados em informações acionáveis. 2. Se concentra em desenvolver o algoritmo para a tomada de decisão. 3. Projetado para serem ajustados continuamente, visando melhorar um resultado desejado.<p></p>",
     "alternativas": [
      "I-1, II-2, III-3.",
      "I-2, II-1, III-3.",
      "I-2, II-3, III-1.",
      "I-3, II-1, III-2.",
      "I-1, II-3, III-2."
     ],
     "resposta": "a",
     "resolucao": "<p>Aprendizagem: aquisição de dados e criação de algoritmos (1). Raciocínio: algoritmo de tomada de decisão (2). Autocorreção: ajuste contínuo para melhorar o resultado (3).</p>",
     "fonte": "U1 - Livro Didático, Aula 1.1 (três competências cognitivas da programação de IA: aprendizagem, raciocínio e autocorreção)."
    },
    {
     "enunciado": "<p>Baseado nos agentes racionais, avalie as asserções.</p><p>I. Um agente é dito racional quando tem preferência e procura tomar as decisões corretas. Para um agente de IA, a ação racional é mais importante.</p><p><strong>PORQUE</strong></p><p>II. No algoritmo de aprendizado por reforço de IA, para cada melhor ação possível, o agente recebe a recompensa positiva e para cada errada, uma recompensa negativa.<p></p>",
     "alternativas": [
      "I falsa e II verdadeira.",
      "I verdadeira e II falsa.",
      "I e II verdadeiras, mas a II não justifica a I.",
      "I e II falsas.",
      "I e II verdadeiras e a II justifica a I."
     ],
     "resposta": "e",
     "resolucao": "<p>As duas asserções são verdadeiras. O gabarito considera que a recompensa do aprendizado por reforço é o mecanismo que leva o agente à ação racional, logo a II justifica a I.</p>",
     "fonte": "U1 - Livro Didático, seção de agentes inteligentes (racionalidade) e U2 - Livro Didático, Aula 2.1 (aprendizado por reforço com recompensa e penalidade).",
     "limitacao": "A relação de justificativa foi adotada por interpretação; o resultado da lista foi nota 10."
    }
   ]
  },
  {
   "id": "u3-atividade-aprendizagem",
   "titulo": "U3 - Atividade de Aprendizagem",
   "fonte": "Questões respondidas na thread (arquivo U3 - Atividade de Aprendizagem.txt). O conteúdo das questões é de redes neurais (U4 - Livro Didático e LIVRO_UNICO).",
   "questoes": [
    {
     "enunciado": "<p>As redes LSTM são um tipo de rede neural recorrente que pode aprender a dependência de ordem e por isso são usadas em desafios de previsão de sequência. Esta rede aborda a questão da dependência de longo prazo da RNN, na qual a RNN é incapaz de prever palavras armazenadas na memória de longo prazo, mas pode fazer previsões mais precisas com base nos dados atuais. A cada iteração, a unidade LSTM modifica a célula de memórias com informações novas de entrada e memória do passado. Para isso, na primeira fase (keep gate) da unidade LSTM, é utilizado um tensor de bits, pois</p>",
     "alternativas": [
      "esta fase determina a saída com as informações úteis do estado da célula atual.",
      "esta fase determina quais informações da memória anterior devem ser mantidas e quais informações devem ser apagadas.",
      "esta fase determina quais informações novas de entrada são relevantes e devem ser mantidas e quais devem ser apagadas.",
      "esta fase decide quais informações serão gravadas no estado da memória.",
      "esta fase determina quais informações da memória anterior são obsoletas e, portanto, devem ser mantidas."
     ],
     "resposta": "b",
     "resolucao": "<p>O keep gate (forget gate) atua sobre a memória anterior: decide o que manter e o que apagar. O output gate define a saída (a) e o write gate (input gate) decide o que é gravado (c, d).</p>",
     "comentarios": {
      "a": "É o output gate.",
      "c": "Refere-se à entrada nova; é o write gate.",
      "d": "É o write gate.",
      "e": "Informações obsoletas são apagadas, não mantidas."
     },
     "fonte": "U4 - Livro Didático, Aula 4.2 (LSTM: write gate, keep/forget gate e output gate). A parte “tensor de bits” é conhecimento geral."
    },
    {
     "enunciado": "<p>As redes neurais convolucionais (CNNs) apresentam vantagens significativas sobre as demais técnicas quando aplicada em processamento de sinais naturais, cuja diferença computacional necessária é expressiva em comparação às redes neurais densas (fully-connected). Essas redes aprimoram o processamento subdividindo a análise em partes menores utilizando filtros que se adaptam a características específicas dos dados, sejam sons ou imagens. Assinale a alternativa que justifica a vantagem que as CNNs têm em relação às redes densas na classificação de imagens.</p>",
     "alternativas": [
      "A arquitetura espacial das redes densas utiliza filtros/kernels para reduzir a imagem e facilitar o processamento, contudo características são perdidas.",
      "As CNNs transferem todas as informações de entrada para cada neurônio nas camadas seguintes, garantindo que nenhuma informação seja perdida.",
      "As CNNs possuem um campo receptivo que permite que apenas um subconjunto de entradas seja conectado a cada neurônio.",
      "As CNNs não precisam utilizar algoritmo de aprendizado para aprender os filtros, pois os filtros são feitos à mão.",
      "As redes densas são computacionalmente mais caras e difíceis de ajustar por precisar escolher a arquitetura, tipos de parâmetros, hiper parâmetros e algoritmo de aprendizado."
     ],
     "resposta": "c",
     "resolucao": "<p>Nas CNNs apenas um subconjunto das entradas é conectado a cada neurônio, ao contrário das redes totalmente conectadas, em que todos recebem o vetor completo.</p>",
     "comentarios": {
      "a": "Quem usa filtros é a CNN, não a rede densa.",
      "b": "Descreve a rede densa.",
      "d": "As CNNs aprendem os filtros no treinamento; nas outras técnicas os filtros são feitos à mão.",
      "e": "O livro aponta alto custo e sensibilidade a hiperparâmetros como desvantagens da CNN."
     },
     "fonte": "U4 - Livro Didático, Aula 4.2 (diferença entre CNN e rede totalmente conectada; filtros aprendidos). O termo “campo receptivo” é conhecimento geral."
    },
    {
     "enunciado": "<p>A rede neural Perceptron, fruto das pesquisas do psicólogo norte-americano Frank Rosenblatt, é classificada como uma das três ideias pioneiras que revolucionaram o século XX, junto do neurônio MP e do mecanismo de aprendizado de Donald Hebb. Esta rede é um elemento capaz de aprendizado supervisionado cuja função é atuar em classificadores binários alicerçado sobre uma função linear de previsão. Com base na arquitetura do Perceptron, avalie as seguintes asserções e a relação proposta entre elas.</p><p>I. A rede Perceptron é limitada a classificação de problemas linearmente separáveis, o que significa que é possível dividir duas classes distintas utilizando apenas uma reta.</p><p><strong>PORQUE</strong></p><p>II. A função para ativação do neurônio é uma função do tipo sigmoide. Ou seja, a saída do neurônio pode assumir qualquer valor entre 0 e 1.<p></p>",
     "alternativas": [
      "As asserções I e II são proposições verdadeiras e a II justifica a I.",
      "As asserções I e II são proposições falsas.",
      "A asserção I é uma proposição falsa e a II, verdadeira.",
      "A asserção I é uma proposição verdadeira e a II, falsa.",
      "As asserções I e II são proposições verdadeiras, mas a II não justifica a I."
     ],
     "resposta": "d",
     "resolucao": "<p>I é verdadeira: o Perceptron simples só resolve problemas linearmente separáveis (não resolve o XOR). II é falsa: o Perceptron usa ativação de limiar (degrau), com saída binária, e não sigmoide.</p>",
     "fonte": "U4 - Livro Didático, Aula 4.1 (limitação a problemas linearmente separáveis; XOR) e LIVRO_UNICO, U4, Perceptrons, p. 192-194 (supervisionado, classificador binário, função linear). A falsidade da II usa o limiar do neurônio MP/Perceptron; a função sigmoide aparece nas redes multicamadas modernas."
    },
    {
     "enunciado": "<p>O Deep Learning é um dos assuntos mais estudados e aplicados do aprendizado de máquina, pois envolve o conceito de redes neurais multicamadas e adiciona capacidade de processamento na análise sobre os dados. Com base na definição de Deep Learning, avalie as seguintes asserções e a relação proposta entre elas.</p><p>I. Deep Learning é uma subclasse do aprendizado de máquina para realizar análises complexas de grandes quantidades de dados. Diferencia-se das redes neurais artificiais por utilizarem um aprendizado com mais profundidade.</p><p><strong>PORQUE</strong></p><p>II. O termo “profundo” está relacionado ao fato dessas redes possuírem um número de camadas bem superior às redes neurais comuns.<p></p>",
     "alternativas": [
      "As asserções I e II são proposições verdadeiras e a II justifica a I.",
      "As asserções I e II são proposições falsas.",
      "As asserções I e II são proposições verdadeiras, mas a II não justifica a I.",
      "A asserção I é uma proposição falsa e a II, verdadeira.",
      "A asserção I é uma proposição verdadeira e a II, falsa."
     ],
     "resposta": "a",
     "resolucao": "<p>Deep Learning é subcategoria do aprendizado de máquina que usa redes neurais artificiais; a profundidade vem do grande número de camadas. Logo II explica a diferença citada em I.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.4 (Deep Learning como subcategoria do ML que usa redes neurais) e U4 - Livro Didático, Aula 4.1 (redes modernas com dezenas ou centenas de camadas). A relação de justificativa é interpretação.",
     "limitacao": "A redação da asserção I é ambígua; a leitura adotada é interpretação."
    },
    {
     "enunciado": "<p>A rede neural Perceptron multicamadas (MLP) é um dos modelos neurais mais conhecidos e utilizados. Isto pode estar associado com o fato de se diferirem do Perceptron simples, sendo capaz de resolver problemas cujos padrões não são linearmente separáveis. De acordo com os elementos da rede neural MLP, faça a associação dos termos contidos na coluna A com suas respectivas definições, apresentadas na coluna B.</p><p><strong>Coluna A:</strong> I. Camada de entrada; II. Camada de saída; III. Camada interna; IV. Retropropagação do erro; V. Função de ativação.</p><p><strong>Coluna B:</strong> 1. Neurônios responsáveis pela geração do resultado da rede neural, após os dados terem sido devidamente processados pelos neurônios ocultos. 2. Responsável para decidir se um neurônio vai ser ativado ou não. 3. Unidades não-computacional responsáveis pela passagem de informação fornecida a rede para os neurônios das camadas seguintes. 4. Disseminação do erro obtido a partir dos neurônios de saída que circula no sentido inverso ao fluxo de informações. 5. Responsável pelo processamento não-linear das informações de entrada.<p></p>",
     "alternativas": [
      "I-3, II-5, III-2, IV-4, V-1.",
      "I-2, II-1, III-3, IV-4, V-5.",
      "I-1, II-2, III-3, IV-4, V-5.",
      "I-1, II-3, III-5, IV-4, V-2.",
      "I-3, II-1, III-5, IV-4, V-2."
     ],
     "resposta": "e",
     "resolucao": "<p>I-3: a camada de entrada repassa os dados sem processar. II-1: a saída gera o resultado. III-5: as camadas internas fazem a transformação não linear. IV-4: o erro volta no sentido contrário ao fluxo. V-2: a função de ativação decide se o neurônio é ativado.</p>",
     "fonte": "U4 - Livro Didático, Aula 4.2 (entrada sem processamento; ocultas com transformações não lineares; saída; função de ativação decide a ativação) e LIVRO_UNICO, U4 (camadas, p. 172; retropropagação, p. 210)."
    },
    {
     "enunciado": "<p>Em uma rede recorrente, a decisão tomada na iteração t-1 afeta a decisão que será tomada na iteração t. Desta forma, as RNNs têm duas fontes de entrada, o presente e o passado recente, que combinados formam os dados de entrada dos neurônios. Com base nessa característica das RNNs, avalie as seguintes asserções e a relação proposta entre elas.</p><p>I. As RNNs são diferentes das redes feed-forward porque aproveitam um tipo especial de camada neural, conhecido como camadas recorrentes, que permitem que a rede mantenha o estado entre os usos da rede.</p><p><strong>PORQUE</strong></p><p>II. Certas funções de ativação, como a função sigmoide, comprimem um grande espaço de entrada em um pequeno espaço de saída entre 0 e 1. Portanto, uma grande alteração na entrada da função sigmoide causará uma pequena alteração na saída.<p></p>",
     "alternativas": [
      "As asserções I e II são proposições verdadeiras e a II justifica a I.",
      "As asserções I e II são proposições falsas.",
      "A asserção I é uma proposição falsa e a II, verdadeira.",
      "As asserções I e II são proposições verdadeiras, mas a II não justifica a I.",
      "A asserção I é uma proposição verdadeira e a II, falsa."
     ],
     "resposta": "d",
     "resolucao": "<p>I é verdadeira: as RNNs usam camadas recorrentes que mantêm um estado interno. II também é verdadeira (a sigmoide comprime a entrada em [0, 1]), mas descreve outra propriedade e não explica por que as RNNs mantêm estado.</p>",
     "fonte": "U4 - Livro Didático, Aula 4.2 (RNNs: ciclos e camadas recorrentes que mantêm estado). A asserção II e a relação entre as duas são conhecimento geral e interpretação (o livro cita a sigmoide mas não essa propriedade)."
    },
    {
     "enunciado": "<p>Em essência, RNN é a rede com loops contextuais que permitem o processamento persistente de cada elemento da sequência com a saída baseada nos cálculos anteriores, o que em outras palavras, significa que a Rede Neural Recorrente permite dar sentido aos dados. Assinale a alternativa que justifica as aplicações comerciais de inteligência artificial utilizarem redes recorrentes.</p>",
     "alternativas": [
      "Possuem uma arquitetura projetada para problemas com informações sequenciais, sendo que inúmeras tarefas de aprendizado exigem lidar com dados sequenciais.",
      "Um dos pontos críticos em aplicações de inteligência artificial é o tempo de resposta. O tempo de treinamento das RNNs costuma ser menor do que as outras redes neurais.",
      "As redes feed-forwards podem aprender a dependência de ordem, o que pode comprometer o modelo com informações irrelevantes. Já as RNNs após o treinamento se tornam estruturas estáticas.",
      "Por possuir um custo computacional baixo em comparação com as outras redes neurais, as RNNs se tornam bastante atraentes.",
      "Por ser uma rede com uma arquitetura inerentemente mais complexa do que as feed-forwards, abrange uma maior quantidade de aplicações."
     ],
     "resposta": "a",
     "resolucao": "<p>As RNNs foram projetadas para dados sequenciais (texto, séries temporais, sinais), e muitas tarefas comerciais envolvem sequências. As demais alternativas atribuem às RNNs vantagens de custo ou treino que não são a razão da escolha.</p>",
     "fonte": "U4 - Livro Didático, Aula 4.2 (RNNs desenvolvidas para dados sequenciais; aplicações: tradução, linguagem, séries temporais). As críticas às alternativas b, c, d, e são conhecimento geral."
    },
    {
     "enunciado": "<p>Deep Learning é um dos dialetos de redes neurais mais conhecidos utilizados hoje como resultado de sua estrutura de imagem direta, e com base no fato de que é um dialeto de programação neural universalmente útil. É possível ver carreiras voltadas a Deep Learning como parte de vários territórios. O mercado de Machine Learning, em especial, em profissionais com conhecimento de Deep Learning, é um mercado que apresenta versatilidade em aplicações, pois</p>",
     "alternativas": [
      "no momento atual, o Deep Learning é essencial ao processamento de Big Data e à evolução da Inteligência Artificial.",
      "com o advento de processadores cada vez mais potentes é possível implementar algoritmos de Machine Learning, assim como os de Deep Learning sem a necessidade de uma máquina de ponta.",
      "o aprendizado profundo refere-se a uma classe ampla de arquiteturas e técnicas de aprendizado de máquina.",
      "as técnicas de aprendizado profundo envolvem o conceito de redes neurais multicamadas e adiciona capacidade de processamento na análise sobre os dados.",
      "as técnicas de aprendizado profundo têm sido aplicadas com sucesso em problemas de classificação, regressão, redução de dimensionalidade, modelagem de textura e movimento, segmentação de objetos, recuperação de informação, robótica, processamento de linguagem natural e filtragem colaborativa."
     ],
     "resposta": "e",
     "resolucao": "<p>A versatilidade é justificada pela ampla gama de aplicações bem-sucedidas, listadas na alternativa e. As demais definem ou descrevem o Deep Learning, sem justificar a versatilidade de aplicações.</p>",
     "fonte": "Interpretação do enunciado com conhecimento geral; o material da pasta não traz essa lista de aplicações.",
     "limitacao": "Questão sem base direta no material da pasta."
    },
    {
     "enunciado": "<p>As redes neurais convolucionais têm sido algumas das inovações mais influentes no campo da visão computacional. Uma série de empresas tem usado o aprendizado profundo no centro de seus serviços. O Facebook usa redes neurais para seus algoritmos de marcação automática, Google para pesquisa de fotos, Amazon para recomendações de produtos, Pinterest para personalização de feeds domésticos e Instagram para infraestrutura de pesquisa. As redes convolucionais passaram a ganhar mais protagonismo após um modelo de CNN vencer o desafio LSVRC-2012 da ImageNet, a “olimpíada” da Visão Computacional. Assinale a alternativa que apresenta o nome dessa rede.</p>",
     "alternativas": [
      "AlexNet",
      "LeNet-5",
      "VGGNet",
      "GoogleNet",
      "R-CNN"
     ],
     "resposta": "a",
     "resolucao": "<p>A AlexNet venceu o desafio LSVRC-2012 da ImageNet e impulsionou o uso de CNNs.</p>",
     "fonte": "Conhecimento geral. O U4 - Livro Didático apenas cita AlexNet e LeNet-5 como arquiteturas de CNN nas leituras indicadas (“Saiba mais”); a vitória no LSVRC-2012 não consta no material.",
     "limitacao": "Fato histórico não consta no material da pasta."
    },
    {
     "enunciado": "<p>Muitos trabalhos de pesquisas buscam explicar o porquê e como as redes neurais convolucionais funcionam tão bem. Esses artigos apresentam sempre informações do mapeamento de cada camada da rede gerando visualizações das saídas das camadas intermediárias. Através dessas visualizações, é possível observar que cada camada se “especializa” na detecção de determinadas características da imagem. Em vista dos tipos de camadas que as arquiteturas das CNNs possuem, faça a associação dos nomes de camada contidos na Coluna A com suas respectivas definições, apresentadas na Coluna B.</p><p><strong>Coluna A:</strong> I. Camada convolucional; II. Camada de retificação; III. Camada Pooling; IV. Camada fully-connected; V. Camada Dropout; VI. Camada Flatten.</p><p><strong>Coluna B:</strong> 1. A imagem passa por diferentes filtros visando características específicas resultando em uma imagem menor. O resultado é chamado de feature map. 2. É aplicado a função de ativação não-linear, como a ReLU, em cada neurônio visando transformar o feature map. 3. Funciona agrupando um conjunto de dados com a função de reduzir a dimensionalidade do feature map. 4. Responsável pela classificação da imagem. É fundamental para o treinamento, pois influencia no aprendizado de filtros. 5. Elimina um conjunto aleatório de ativações para evitar que determinadas partes da rede neural fiquem muito sensíveis a pequenas alterações. 6. Transforma a matriz da imagem em um vetor.<p></p>",
     "alternativas": [
      "I-3, II-4, III-5, IV-2, V-1, VI-6.",
      "I-3, II-2, III-5, IV-4, V-1, VI-6.",
      "I-5, II-2, III-3, IV-4, V-1, VI-6.",
      "I-1, II-2, III-3, IV-4, V-5, VI-6.",
      "I-1, II-5, III-2, IV-6, V-4, VI-3."
     ],
     "resposta": "d",
     "resolucao": "<p>Convolucional: filtros que geram o feature map (1). Retificação: ativação não linear, como ReLU (2). Pooling: reduz a dimensionalidade (3). Fully-connected: classificação final (4). Dropout: elimina ativações aleatórias contra overfitting (5). Flatten: transforma a matriz em vetor (6).</p>",
     "fonte": "U4 - Livro Didático, Aula 4.2 (camadas da CNN: convolucional, ativação ReLU, pooling, Flatten, rede feedforward para classificação, Dropout). O termo “feature map” é conhecimento geral."
    }
   ]
  },
  {
   "id": "u3-avaliacao-unidade",
   "titulo": "U3 - Avaliação da Unidade",
   "fonte": "Questões respondidas na thread (arquivo U3 - Avaliação da Unidade.txt). O conteúdo das questões é de redes neurais (U4 - Livro Didático e LIVRO_UNICO).",
   "questoes": [
    {
     "enunciado": "<p>Embora o Deep Learning seja uma subárea do Machine Learning, a quantidade absurda de algoritmos e aplicativos torna difícil avaliar quais podem ser os parâmetros específicos para o Deep Learning. Isso é tão difícil quanto tentar definir os ingredientes necessários para a pizza, uma vez que quase todos os componentes são substituíveis. Com relação às técnicas de Deep Learning, faça a associação dos modelos contidos na coluna A com suas respectivas definições, apresentadas na coluna B.</p><p><strong>Coluna A:</strong> I. Perceptron; II. Perceptron multicamadas (MLP); III. Rede Neural Convolucional (CNN); IV. Rede Neural Recorrente (RNN).</p><p><strong>Coluna B:</strong> 1. Técnica capaz de diferenciar objetos em uma imagem de entrada atribuindo pesos a várias características da imagem. 2. Modelo em que as conexões entre os neurônios podem criar um ciclo, permitindo um comportamento dinâmico temporal. 3. Modelo que utiliza o princípio do neurônio MP e uma regra de aprendizagem para a solução de problemas. 4. Rede neural densa do tipo feed-forward com uma ou mais camadas ocultas.<p></p>",
     "alternativas": [
      "I-3, II-4, III-2, IV-1.",
      "I-4, II-1, III-3, IV-2.",
      "I-3, II-4, III-1, IV-2.",
      "I-1, II-2, III-3, IV-4.",
      "I-4, II-3, III-1, IV-2."
     ],
     "resposta": "c",
     "resolucao": "<p>Perceptron: neurônio MP com regra de aprendizagem (3). MLP: rede densa feedforward com camadas ocultas (4). CNN: visão computacional, filtros sobre a imagem (1). RNN: conexões com ciclos, comportamento temporal (2).</p>",
     "fonte": "U4 - Livro Didático, Aulas 4.1 e 4.2 (Perceptron a partir do neurônio MP; MLP como feedforward densa; CNN para visão; RNN com ciclos). Apoio adicional: LIVRO_UNICO, U4, p. 192-194."
    },
    {
     "enunciado": "<p>Os modelos de Deep Learning mais simples são chamados de Perceptron multicamadas (MLP). Este modelo consiste em várias camadas de neurônios cada um totalmente conectado àqueles na camada anterior (do qual eles recebem as informações) e àqueles na camada seguinte (que eles, por sua vez, influenciam). Para realizar a implementação do algoritmo da rede MLP, após inicializar os pesos com valores aleatórios ou nulos, é necessário seguir os seguintes passos:</p><ol><li>Cada sinal de entrada é transferido para todas as unidades na camada interna.</li><li>Teste a condição de parada.</li><li>Cada neurônio de saída e da camada interna atualiza seus pesos.</li><li>Cada neurônio de saída soma suas entradas multiplicadas pelo peso e aplica sua função de ativação para computar seu sinal de saída.</li><li>Cada neurônio das camadas interna soma suas entradas multiplicadas pelo peso, aplica a função de ativação para computar seu sinal de saída e envia o sinal para todas as unidades na camada de saída.</li><li>Computa o termo de erro de informação e envia para os neurônios da camada anterior.</li></ol><p>Assinale a alternativa que apresenta a ordem correta dos passos realizados.<p></p>",
     "alternativas": [
      "1-3-4-3-6-5.",
      "5-4-3-2-1-6.",
      "6-3-1-4-5-2.",
      "1-5-4-6-3-2.",
      "3-4-1-2-5-6."
     ],
     "resposta": "d",
     "resolucao": "<p>Ordem do algoritmo: entrada para a camada interna (1), cálculo da camada interna e envio à saída (5), cálculo da saída (4), termo de erro enviado para trás (6), atualização dos pesos (3), teste da condição de parada (2).</p>",
     "fonte": "U4 - Livro Didático, Aula 4.2 (resumo do algoritmo da rede Perceptron multicamadas, passos 3 a 9) e LIVRO_UNICO, U4 (retropropagação do erro, a partir da p. 210)."
    },
    {
     "enunciado": "<p>É dito que uma rede está com sobreajuste ou ainda com overfitting quando está super adaptando aos dados de treino, mas apresenta resultados ruim quando utilizado os dados de teste. Overfitting é um grande problema em RNAs. Isso é especialmente verdadeiro em modelos modernos, como arquiteturas de Deep Learning, que geralmente têm um grande número de pesos e vieses. Assinale a alternativa que apresenta a camada utilizada para impedir o overfitting em um modelo de CNN.</p>",
     "alternativas": [
      "Camada Pooling.",
      "Camada Dropout.",
      "Camada convolucional.",
      "Camada Flatten.",
      "Camada ReLU."
     ],
     "resposta": "b",
     "resolucao": "<p>A camada Dropout desativa aleatoriamente parte das ativações durante o treinamento, reduzindo o overfitting.</p>",
     "fonte": "U4 - Livro Didático, Aula 4.2 (Dropout para mitigar overfitting na CNN) e Aula 4.4 (regularização: Dropout, Early Stopping, L1/L2)."
    },
    {
     "enunciado": "<p>Deep Learning envolve pegar grandes volumes de dados estruturados ou não estruturados e usar algoritmos complexos para treinar redes neurais. Ele realiza operações complexas para extrair padrões e recursos ocultos (por exemplo, distinguir a imagem de um gato da de um cachorro). As RNNs conseguem obter vantagens em relação às redes feed-forwards, pois</p>",
     "alternativas": [
      "a RNN treinada pode ser exposta a qualquer sequência aleatória de amostras que a classificação da primeira amostra não alterará necessariamente a classificação da segunda.",
      "arquitetura limitada das feed-forwards permite que a rede seja apenas útil para aplicações binárias (duas classes) e linearmente separáveis.",
      "depois de treinada, a rede RNN é uma estrutura estática, assim, não sendo comprometida por informações posteriores.",
      "a arquitetura das RNNs possui neurônios individuais que respondem a estímulos apenas em determinadas regiões do campo visual chamado de campo receptivo.",
      "as RNNs porque aproveitam um tipo especial de camada neural, conhecido como camadas recorrentes, que permitem que a rede mantenha o estado entre os usos da rede."
     ],
     "resposta": "e",
     "resolucao": "<p>A vantagem das RNNs está nas camadas recorrentes, que mantêm um estado interno entre os passos. A alternativa d descreve o campo receptivo das CNNs.</p>",
     "fonte": "U4 - Livro Didático, Aula 4.2 (RNNs: ciclos e camadas recorrentes que mantêm estado como memória de curto prazo)."
    },
    {
     "enunciado": "<p>O reconhecimento automático de fala (ASR, do inglês Automatic Speech Recognition) refere-se à tarefa de reconhecer a fala humana e traduzi-la em texto. Este campo de pesquisa ganhou muito foco nas últimas décadas. É uma importante área de pesquisa para a comunicação homem-máquina. Considerando a escolha de um modelo de rede neural para um sistema de reconhecimento de voz, avalie as seguintes asserções e a relação proposta entre elas.</p><p>I. Ambas as redes rasas e profundas são capazes de se encaixar em qualquer função, mas as redes rasas são preferidas hoje às redes profundas.</p><p><strong>PORQUE</strong></p><p>II. Redes rasas requerem muitos parâmetros, ao contrário de redes profundas que podem ajustar funções mesmo com um número limitado de parâmetros por causa de várias camadas.<p></p>",
     "alternativas": [
      "As asserções I e II são proposições verdadeiras, mas a II não justifica a I.",
      "A asserção I é uma proposição falsa e a II, verdadeira.",
      "A asserção I é uma proposição verdadeira e a II, falsa.",
      "As asserções I e II são proposições verdadeiras e a II justifica a I.",
      "As asserções I e II são proposições falsas."
     ],
     "resposta": "b",
     "resolucao": "<p>I é falsa: hoje as redes profundas são preferidas às rasas. II é verdadeira: redes rasas precisam de muitos parâmetros, enquanto as profundas aproveitam as várias camadas.</p>",
     "fonte": "Conhecimento geral sobre redes profundas em reconhecimento de fala; não consta no material da pasta.",
     "limitacao": "Questão sem base direta no material da pasta."
    }
   ]
  },
  {
   "id": "lista-1",
   "titulo": "Lista 1 — questões respondidas",
   "fonte": "Questões respondidas na thread (arquivo Questoes_respostas.txt); o arquivo não informa o nome da unidade",
   "questoes": [
    {
     "enunciado": "<p>A IA ajuda a determinar quais produtos são anunciados para quais consumidores, quem recebe uma entrevista de emprego, quem se qualifica para determinados produtos de crédito e uma série de outras decisões. Sistemas de IA em previsões e tomadas de decisão podem reduzir a subjetividade humana, mas eles são tão inteligentes quanto os dados que recebem no treinamento. Isto pode ser problemático, pois</p>",
     "alternativas": [
      "os vieses dos dados podem tornar os algoritmos generalizados, o que pode ser ruim para tarefas específicas.",
      "a especialização em tarefas específicas os torna inúteis para outras tarefas e consequentemente menos aplicáveis.",
      "pode incorporar vieses que resultam em previsões e resultados imprecisos e/ou discriminatórios para certos subconjuntos da população.",
      "os resultados podem apresentar imparcialidade, considerando cada amostra como a mesma.",
      "a falta de vieses nos dados pode comprometer os resultados, dificultando, assim, o desenvolvimento de aplicações eficientes."
     ],
     "resposta": "c",
     "resolucao": "<p>Se os dados de treino têm viés, o sistema o incorpora e produz resultados imprecisos ou discriminatórios para parte da população.</p>",
     "fonte": "download.pdf (Carvalho, 2021, preconceito nos conjuntos de dados) e U1 - Livro Didático (vieses sociais da IA)."
    },
    {
     "enunciado": "<p>A respeito da história da IA, avalie as asserções.</p><p>I. Durante o período conhecido como “Inverno de IA” o governo e corporações recuaram seu apoio às pesquisas de IA.</p><p><strong>PORQUE</strong></p><p>II. A conquista mostrou-se ilusória, não iminente, prejudicada pelas limitações no processamento e memória do computador e pela complexidade do problema.<p></p>",
     "alternativas": [
      "A asserção I é verdadeira e a II, falsa.",
      "A asserção I é falsa e a II, verdadeira.",
      "As asserções I e II são falsas.",
      "As asserções I e II são verdadeiras e a II justifica a I.",
      "As asserções I e II são verdadeiras, mas a II não justifica a I."
     ],
     "resposta": "d",
     "resolucao": "<p>Ambas verdadeiras: o apoio recuou porque a conquista se mostrou ilusória, limitada por processamento, memória e complexidade. A II explica a I.</p>",
     "fonte": "U1 - Livro Didático, Aula 1.1 (história da IA, invernos da IA)."
    },
    {
     "enunciado": "<p>Com base no reconhecimento de padrões na IA, julgue as afirmativas em (V) ou (F):</p><ol><li>( ) Um padrão pode ser qualquer entidade de interesse que precise ser identificada, sendo relevante o suficiente para que se queira saber sua identidade.</li><li>( ) O reconhecimento de padrões na IA consiste em atribuir um rótulo (ou classe) para uma determinada amostra ou valor de entrada, como determinar se um e-mail é “spam” ou “não-spam” (1 classe).</li><li>( ) A capacidade de automatizar o reconhecimento de padrões e regularidades em dados tem muitas aplicações, desde softwares de reconhecimento facial até detecção de tumores.</li><li>( ) O reconhecimento de padrões não é simplesmente uma técnica, mas sim uma ampla coleção de conhecimentos e técnicas muitas vezes vagamente relacionados.</li></ol><p></p>",
     "alternativas": [
      "F-F-V-V.",
      "V-V-V-F.",
      "V-F-V-F.",
      "V-V-F-F.",
      "V-F-V-V."
     ],
     "resposta": "e",
     "resolucao": "<p>A afirmativa 2 é falsa: spam e não-spam são 2 classes, não 1. As afirmativas 1, 3 e 4 são verdadeiras.</p>",
     "fonte": "LIVRO_UNICO, U2, p. 70-71 (classificadores e filtro anti-spam). A redação das afirmativas 1, 3 e 4 não consta literalmente no material; julgamento por conhecimento geral.",
     "limitacao": "Afirmativas 1, 3 e 4 sem correspondência literal no material."
    },
    {
     "enunciado": "<p>Em vista dos agentes inteligentes na IA, julgue em (V) ou (F):</p><ol><li>( ) O agente pode ser chamado de “inteligente” devido à sua capacidade de aprender durante o processo de execução de tarefas.</li><li>( ) Os agentes inteligentes possuem algum nível de autonomia que os permitem realizar determinadas tarefas por conta própria.</li><li>( ) Depois de já estabelecidas as regras do agente inteligente, não é possível incrementar ou alterá-las.</li><li>( ) É dito que um agente é onisciente quando o agente tem preferência clara e age de forma a maximizar sua medida de desempenho com todas as ações possíveis.</li></ol><p></p>",
     "alternativas": [
      "V-F-V-F.",
      "V-F-V-V.",
      "V-V-V-F.",
      "V-V-F-F.",
      "F-F-V-V."
     ],
     "resposta": "d",
     "resolucao": "<p>Resposta corrigida: a opção c foi marcada como incorreta pelo sistema. O item 3 é falso, pois o agente pode incorporar novas regras de forma incremental. O item 4 descreve agente racional, não onisciente. Itens 1 e 2 verdadeiros.</p>",
     "fonte": "U1 - Livro Didático, seção de agentes inteligentes (características segundo Mbaabu, 2020; racionalidade x onisciência)."
    },
    {
     "enunciado": "<p>I. Nos últimos anos a quantidade de empregos que exigem competências relacionadas à IA está crescendo a um ritmo acelerado.</p><p><strong>PORQUE</strong></p><p>II. As técnicas e ferramentas de IA estão se tornando cada vez mais inacessíveis, tornando o mercado mais elitizado.<p></p>",
     "alternativas": [
      "I falsa e II verdadeira.",
      "I e II falsas.",
      "I verdadeira e II falsa.",
      "I e II verdadeiras e a II justifica a I.",
      "I e II verdadeiras, mas a II não justifica a I."
     ],
     "resposta": "c",
     "resolucao": "<p>I é verdadeira (crescimento da demanda). II é falsa: as ferramentas de IA estão cada vez mais acessíveis, e não o contrário.</p>",
     "fonte": "U1 - Livro Didático, seção de aplicações e mercado de trabalho (apoia a I). A falsidade da II é interpretação por conhecimento geral.",
     "limitacao": "O material não trata da acessibilidade das ferramentas nem do relatório do LinkedIn citado no enunciado original."
    },
    {
     "enunciado": "<p>I. A tecnologia de reconhecimento facial permite identificar rostos humanos em imagens ou vídeos, ou determinar se os rostos em duas imagens diferentes pertencem a uma mesma pessoa, ou até mesmo procurar um rosto específico em um banco de dados grande.</p><p><strong>PORQUE</strong></p><p>II. Estes sistemas são capazes de identificar comandos de voz ao converter um áudio em sinais digitais, conhecido como conversão analógica-digital, interpretar as informações contidas e agir a partir da interpretação feita.<p></p>",
     "alternativas": [
      "I verdadeira e II falsa.",
      "I falsa e II verdadeira.",
      "I e II verdadeiras e a II justifica a I.",
      "I e II falsas.",
      "I e II verdadeiras, mas a II não justifica a I."
     ],
     "resposta": "e",
     "resolucao": "<p>I descreve reconhecimento facial; II descreve reconhecimento de voz. Ambas são verdadeiras como definições, mas II trata de outro sistema e não justifica I.</p>",
     "fonte": "LIVRO_UNICO, U2, p. 94-95 (reconhecimento de padrões sensoriais). A leitura de que a II não justifica a I é interpretação."
    },
    {
     "enunciado": "<p>Considerando um carro autônomo como exemplo de agente inteligente, assinale a alternativa que apresenta um sensor, um atuador e um ambiente, respectivamente, desse agente.</p>",
     "alternativas": [
      "Pedestres, GPS, semáforo.",
      "GPS, pedestres, câmeras.",
      "Pedestres, freios, câmeras.",
      "Câmeras, pedestres, semáforo.",
      "Câmeras, freios, semáforo."
     ],
     "resposta": "e",
     "resolucao": "<p>Câmeras captam o ambiente (sensor), os freios executam a ação (atuador) e o semáforo faz parte do ambiente.</p>",
     "fonte": "Conhecimento geral, a partir do modelo agente-sensor-atuador-ambiente (U1 - Livro Didático, ciclo de percepção e ação). O material não traz o exemplo do carro autônomo."
    },
    {
     "enunciado": "<p>Associe a Coluna A à Coluna B.</p><p><strong>Coluna A:</strong> I. IA Fraca; II. IA Geral; III. Super Inteligência Artificial; IV. Consciência Artificial.</p><p><strong>Coluna B:</strong> 1. Máquinas treinadas e aplicadas para tarefas específicas. 2. Máquinas criadas pelo homem cientes da própria existência. 3. Máquinas com inteligência e habilidade cerebral superior a dos humanos. 4. Máquinas com capacidade de resolver problemas, aprender e até mesmo planejar o próprio futuro.<p></p>",
     "alternativas": [
      "I-2, II-1, III-4, IV-3.",
      "I-4, II-2, III-3, IV-1.",
      "I-1, II-4, III-3, IV-2.",
      "I-1, II-3, III-4, IV-3.",
      "I-1, II-2, III-3, IV-4."
     ],
     "resposta": "c",
     "resolucao": "<p>IA fraca: tarefas específicas (1). IA geral: resolver problemas, aprender e planejar (4). Superinteligência: supera o humano (3). Consciência artificial: ciência da própria existência (2).</p>",
     "fonte": "U2 - Livro Didático, Aula 2.4 (NAI, AGI, ASI; consciência) e LIVRO_UNICO, U2, “Consciência e Superinteligência”."
    },
    {
     "enunciado": "<p>Associe os tipos de agentes inteligentes (Coluna A) às definições (Coluna B).</p><p><strong>Coluna A:</strong> I. Agente reativo simples; II. Agente reativo baseado em modelo; III. Agente baseado em objetivo; IV. Agente baseado em utilidade; V. Agente de aprendizagem.</p><p><strong>Coluna B:</strong> 1. Considera a história da percepção em suas ações para encontrar uma regra cuja condição corresponda à situação atual. 2. Inicia com um conhecimento básico e vai aperfeiçoando com o decorrer do tempo. 3. Age baseado apenas na percepção atual e ignora o histórico. 4. Escolhe as ações com base em uma preferência para cada estado. 5. A função desse agente é tomar decisões com base no quão longe ele está atualmente de sua meta.<p></p>",
     "alternativas": [
      "I-3, II-2, III-4, IV-1, V-5.",
      "I-3, II-1, III-5, IV-4, V-2.",
      "I-2, II-1, III-3, IV-4, V-5.",
      "I-3, II-5, III-2, IV-1, V-4.",
      "I-1, II-3, III-5, IV-4, V-2."
     ],
     "resposta": "b",
     "resolucao": "<p>Reativo simples: só a percepção atual (3). Reativo baseado em modelo: usa o histórico (1). Baseado em objetivo: distância até a meta (5). Baseado em utilidade: preferência por estado (4). Aprendizagem: começa com pouco e melhora (2).</p>",
     "fonte": "U1 - Livro Didático, seção de tipos de agentes inteligentes."
    },
    {
     "enunciado": "<p>Os programas de IA, em termos científicos, podem ser vistos como experimentos. Os projetistas observam os resultados, modificam o projeto e realizam novamente o experimento. Assinale a alternativa que apresenta as três habilidades cognitivas em que a programação IA se concentra.</p>",
     "alternativas": [
      "Raciocínio, personalidade, correção.",
      "Aprendizado, raciocínio, percepção.",
      "Raciocínio, sentimento, correção.",
      "Aprendizado, sentimento, personalidade.",
      "Aprendizado, raciocínio, correção."
     ],
     "resposta": "e",
     "resolucao": "<p>As três competências cognitivas são aprendizado, raciocínio e correção (autocorreção).</p>",
     "fonte": "U1 - Livro Didático, Aula 1.1 (três competências cognitivas da programação de IA)."
    }
   ]
  },
  {
   "id": "livro-u2-heuristicas",
   "titulo": "Exercícios do U2 - Livro Didático: heurísticas (Aula 2.3)",
   "fonte": "U2 - Livro Didático, Aula 2.3, seções “Vamos Exercitar?” e quebra-cabeça de 8 peças",
   "questoes": [
    {
     "enunciado": "<p>Troco com moedas (algoritmo guloso). Moedas: 1, 5, 10, 25, 50 e 100 centavos; troco T = 333 centavos. O código do livro ordena as moedas em ordem decrescente e, para cada moeda, subtrai-a do valor restante enquanto couber, contando as moedas; retorna -1 se sobrar resto.</p><p><strong>Passo 1.</strong> Execute o algoritmo, entenda-o e responda por que ele é considerado “ganancioso”.</p>",
     "respostaFinal": "<p>O algoritmo devolve <strong>8 moedas</strong> (3 de 100, 1 de 25, 1 de 5 e 3 de 1). É “ganancioso” porque, a cada passo, escolhe a maior moeda possível naquele momento (melhor escolha local), sem reconsiderar escolhas anteriores.</p>",
     "resolucao": "<p>Execução: 333 − 3×100 = 33; 33 − 25 = 8; 8 − 5 = 3; 3 − 3×1 = 0. Total = 3 + 1 + 1 + 3 = 8 moedas. O livro define o algoritmo guloso como a heurística que opta pela melhor escolha isolada em cada passo.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.3 (Vamos Exercitar?, Passo 1). A contagem foi feita à mão a partir do código do livro, sem executá-lo.",
     "limitacao": "Cálculo manual; o código não foi executado no compilador indicado no livro."
    },
    {
     "enunciado": "<p>Troco com moedas, <strong>Passo 2.</strong> Suponha que a moeda de 1 centavo deixou de existir e remova-a do array. Execute novamente o algoritmo e verifique o que aconteceu com a saída do console. Entenda o que causou a diferença.</p>",
     "respostaFinal": "<p>A saída passa a ser <strong>“Nao ha solucao.”</strong> (o algoritmo retorna -1).</p>",
     "resolucao": "<p>Com as moedas 5, 10, 25, 50 e 100: 333 − 3×100 = 33; 33 − 25 = 8; 8 − 5 = 3. Restam 3 centavos e nenhuma moeda é menor ou igual a 3, então o resto não chega a zero e a função retorna -1. Causa: 333 não é múltiplo de 5, e sem a moeda de 1 centavo não há como formar o resto.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.3 (Vamos Exercitar?, Passo 2). Cálculo manual a partir do código do livro.",
     "limitacao": "Cálculo manual; o código não foi executado."
    },
    {
     "enunciado": "<p>Troco com moedas, <strong>Passo 3.</strong> Observe a função de ordenamento coins.sort(reverse=True). Se este passo deixar de existir, o array ficará com as moedas desordenadas. Qual a implicação disso no algoritmo guloso e que relação isso tem com o termo “Falso Positivo”?</p>",
     "respostaFinal": "<p>Sem a ordenação decrescente, o algoritmo usa as moedas na ordem do array. Com [1, 5, 10, 25, 50, 100] ele gasta a moeda de 1 centavo primeiro e devolve <strong>333 moedas</strong>: uma solução válida, mas não a mínima. A relação com “falso positivo”, segundo esta resolução, é que o algoritmo retorna um resultado que parece correto (há solução) mas não é o ótimo pedido.</p>",
     "resolucao": "<p>O livro não explicita a resposta. A implicação vem da execução: a escolha gulosa só encontra o menor número de moedas quando a melhor escolha local é tentada primeiro. A ligação com “falso positivo” é interpretação: o livro apenas pergunta, e o termo costuma designar um resultado apontado como positivo (correto) que na verdade não é.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.3 (Vamos Exercitar?, Passo 3). A associação com “falso positivo” é interpretação.",
     "limitacao": "O livro não traz o gabarito do Passo 3; a relação com “falso positivo” é interpretação, não resposta oficial."
    },
    {
     "enunciado": "<p>Quebra-cabeça de 8 peças (heurística da soma das distâncias). Para a configuração da Figura 5 do livro, a distância de cada peça à posição correta é D(pn) = √(dx² + dy²). Calcule a soma das distâncias e indique qual peça mover entre as peças 1, 4 e 7.</p>",
     "respostaFinal": "<p>Soma das distâncias = <strong>7,83</strong>. A melhor jogada é mover a <strong>peça 4</strong>, a única que diminui a soma.</p>",
     "resolucao": "<p>D(p1) = 0; D(p2) = 1; D(p3) = 1; D(p4) = 1; D(p5) = √2 ≈ 1,4142; D(p6) ≈ 1,4142; D(p7) = 0; D(p8) = 2. Soma = 0 + 1 + 1 + 1 + 1,4142 + 1,4142 + 0 + 2 ≈ 7,83. Ao mover a peça 1 a distância dela passa a 1; mover a peça 7, a 1; mover a peça 4, a 0 (diminui a soma). O livro destaca que a heurística é ingênua, pois avalia só o ganho de uma jogada.</p>",
     "fonte": "U2 - Livro Didático, Aula 2.3 (exemplo do quebra-cabeça de 8 peças, Passos 1 a 5).",
     "limitacao": "A Figura 5 do livro não está disponível aqui; os valores de D(pn) são os apresentados no texto do livro."
    }
   ]
  },
  {
   "id": "livro-u4-propostas",
   "titulo": "Propostas de atividade do U4 - Livro Didático (redes neurais)",
   "fonte": "U4 - Livro Didático, Aulas 4.2 e 4.4 (propostas abertas)",
   "questoes": [
    {
     "enunciado": "<p>Classificação de imagens: construir um modelo para reconhecer tipos de frutas em imagens (maçã, banana e laranja). Qual tipo de rede escolheria (MLP, CNN ou RNN)? Quais camadas e funções de ativação? Como organizaria o pré-processamento?</p>",
     "respostaFinal": "<p>Proposta: <strong>CNN</strong>, com camadas convolucionais (ReLU) e Max Pooling, seguidas de Flatten e camada densa de saída com 3 neurônios e softmax; perda de entropia cruzada.</p>",
     "resolucao": "<p>CNN porque o problema é de visão computacional e as convoluções aprendem bordas, texturas e padrões locais com poucos parâmetros. Arquitetura sugerida, no estilo do exemplo MNIST do livro (32 e 64 filtros, ReLU, Max Pooling, Flatten, camada densa): saída com 3 neurônios (um por classe) e softmax. Pré-processamento: normalizar os pixels para [0, 1] (como no MNIST), usar o mesmo tamanho de imagem, codificar os rótulos em one-hot e dividir em treino, validação e teste. Dropout pode ser usado contra overfitting.</p>",
     "fonte": "U4 - Livro Didático, Aulas 4.2 e 4.4 (CNN, MNIST, normalização, one-hot, entropia cruzada, Dropout).",
     "limitacao": "Atividade aberta: a resposta é uma proposta fundamentada na teoria do livro, não um gabarito oficial."
    },
    {
     "enunciado": "<p>Previsão de séries temporais: prever a temperatura dos próximos dias com base em registros históricos. Que arquitetura é mais adequada (MLP, CNN ou RNN)? Como organizaria a entrada e a saída? Quais funções de ativação e camadas usaria?</p>",
     "respostaFinal": "<p>Proposta: <strong>RNN</strong> (preferencialmente LSTM ou GRU), com entrada em janelas de dias anteriores e saída com a temperatura prevista; perda MSE e otimizador Adam.</p>",
     "resolucao": "<p>RNNs são indicadas para dados sequenciais e mantêm um estado interno; LSTM e GRU lidam melhor com dependências de longo prazo. Entrada: sequência dos últimos N dias (atributos por passo de tempo, como temperatura). Saída: valor da temperatura dos próximos dias (regressão). Camadas: uma ou mais recorrentes (SimpleRNN, LSTM ou GRU) e uma camada densa de saída; a tarefa é de regressão, então a função de perda é o erro médio quadrático (MSE), como no exemplo de RNN do livro, com o otimizador Adam.</p>",
     "fonte": "U4 - Livro Didático, Aulas 4.2 e 4.4 (RNN, LSTM, GRU; exemplo de RNN com MSE e Adam; MSE para regressão).",
     "limitacao": "Atividade aberta: a resposta é uma proposta fundamentada na teoria do livro, não um gabarito oficial."
    },
    {
     "enunciado": "<p>Desafio aberto: escolher um problema (análise de sentimentos, detecção de fraudes, recomendação de filmes ou outro). Qual arquitetura escolheria, como justificaria e que dados de entrada e saída consideraria? (Exemplo sugerido no livro, Aula 4.4: classificar avaliações do IMDB como positivas ou negativas com uma RNN.)</p>",
     "respostaFinal": "<p>Proposta para análise de sentimentos: <strong>RNN (LSTM)</strong>, entrada em sequência de palavras da avaliação, saída binária (positiva ou negativa).</p>",
     "resolucao": "<p>Texto é dado sequencial, o que favorece RNNs (a LSTM mantém contexto de longo prazo). Entrada: avaliação convertida em sequência numérica de palavras; saída: um neurônio com a classe (positiva ou negativa). Perda de entropia cruzada (classificação) e otimizador Adam. Para detecção de fraudes com dados tabulares, a escolha seria uma MLP, que o livro indica para dados sem forte estrutura sequencial ou espacial.</p>",
     "fonte": "U4 - Livro Didático, Aulas 4.2 e 4.4 (RNN para sequências; MLP para dados tabulares; exercício de sentimento com IMDB).",
     "limitacao": "Atividade aberta: a resposta é uma proposta fundamentada na teoria do livro, não um gabarito oficial."
    }
   ]
  },
  {
   "id": "lu-1-1-faca-valer",
   "titulo": "Livro único, Seção 1.1: introdução à IA",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.1, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>A IA é a capacidade dos sistemas cibernéticos de imitar funções cognitivas humanas, resumidas em algumas características fundamentais. Assinale a alternativa com as características fundamentais que devem estar presentes em um sistema para que seja, de fato, uma inteligência artificial.</p>",
     "alternativas": [
      "resolução de problemas – criatividade – percepção.",
      "resolução de problemas – aprendizado – criatividade.",
      "sensibilidade – nobreza – ética.",
      "resolução de problemas – aprendizado – percepção.",
      "aprendizado – percepção – criatividade."
     ],
     "resposta": "d",
     "resolucao": "<p>Russell e Norvig resumem as funções cognitivas em resolução de problemas por meio do aprendizado apoiado na percepção. Criatividade está entre as outras características estudadas (junto de representação do conhecimento e PLN), não entre as três fundamentais.</p>",
     "comentarios": {
      "a": "Criatividade não é característica fundamental.",
      "b": "Falta percepção e sobra criatividade.",
      "c": "Sensibilidade, nobreza e ética não fazem parte da definição.",
      "e": "Falta resolução de problemas e sobra criatividade."
     },
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.1 (Definição e fundamentos).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Uma IA deve ter a capacidade de utilizar dados e resultados anteriores para melhorar seus parâmetros de funcionamento e, assim, produzir resultados cada vez melhores em execuções futuras. Qual alternativa sintetiza melhor essa capacidade?</p>",
     "alternativas": [
      "Criatividade.",
      "Processamento de Linguagem Natural.",
      "Representação do Conhecimento.",
      "Resolução de Problemas.",
      "Aprendizado."
     ],
     "resposta": "e",
     "resolucao": "<p>É a definição de aprendizado dada no livro: melhorar o desempenho com a experiência, ajustando parâmetros internos com dados de execuções anteriores (machine learning).</p>",
     "comentarios": {
      "d": "Resolver problemas é necessário, mas pode ser feito por execução mecânica, sem melhorar com o tempo."
     },
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.1 (Aprendizado).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Em 1965 Joseph Weizenbaum, do MIT, criou o programa ELIZA, capaz de compreender sintaticamente sentenças digitadas e dar respostas. Qual alternativa sintetiza melhor a capacidade exibida pelo ELIZA?</p>",
     "alternativas": [
      "Representação do Conhecimento.",
      "Processamento de Linguagem Natural.",
      "Empatia para com o interlocutor.",
      "Aprendizado baseado em experiência.",
      "Raciocínio aeroespacial."
     ],
     "resposta": "b",
     "resolucao": "<p>O livro apresenta o ELIZA como um dos exemplos clássicos de linguagem natural “compreendida” pelo computador. Na Seção 1.2 o livro reforça que o ELIZA não aprende e apenas imita compreensão, o que descarta a alternativa d.</p>",
     "comentarios": {
      "d": "O ELIZA não aprende nem armazena informações para alterar seu algoritmo.",
      "c": "O ELIZA apenas imita compreensão, sem empatia."
     },
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.1 (histórico, 1965) e Seção 1.2 (características do ELIZA).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-1-2-faca-valer",
   "titulo": "Livro único, Seção 1.2: metodologias de IA",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.2, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>Faça a correspondência entre os enfoques comportamentais e as definições. Enfoques: I Psicologia Computacional; II Filosofia Computacional; III Ciência Computacional. Definições: A) técnicas usadas para criar um sistema computacional que consiga agir por si mesmo; B) técnicas usadas para criar sistemas que exibem o comportamento humano; C) técnicas usadas para criar uma mente computacional, que consiga pensar por si mesma.</p>",
     "alternativas": [
      "I-A, II-B, III-C.",
      "I-A, II-C, III-B.",
      "I-B, II-A, III-C.",
      "I-B, II-C, III-A.",
      "I-C, II-B, III-A."
     ],
     "resposta": "d",
     "resolucao": "<p>Segundo Shapiro (2016): psicologia computacional cria sistemas que exibem comportamento humano (I-B); filosofia computacional cria uma mente que pensa por si mesma (II-C); ciência computacional cria um sistema que age por si mesmo (III-A).</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.2 (Subáreas da IA, Shapiro, 2016).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>“Em que pese a mente humana ser capaz de processar símbolos, o cérebro humano funciona em um patamar que lida com elementos muito mais simples: sinais elétricos e catalisadores químicos; de maneira semelhante, o computador lida com sinais elétricos que codifica como 0 e 1.” A qual enfoque de IA o texto se refere?</p>",
     "alternativas": [
      "Enfoque simbólico.",
      "Enfoque sub simbólico.",
      "Enfoque estatístico.",
      "Enfoque digital.",
      "Enfoque probabilístico."
     ],
     "resposta": "b",
     "resolucao": "<p>É a descrição do enfoque sub simbólico (Nilsson, 1998), cuja principal ferramenta é a rede neural. Digital e probabilístico não são enfoques apresentados no livro.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.2 (Enfoque sub simbólico).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Analise as asserções. I. Uma máquina (hardware mais software) que literalmente compreenda chinês é uma Inteligência Artificial Forte. PORQUE II. Uma Inteligência Artificial Forte exibe intencionalidade.</p>",
     "alternativas": [
      "As duas afirmações são verdadeiras, e a segunda justifica a primeira.",
      "As duas afirmações são verdadeiras, e a segunda não justifica a primeira.",
      "A primeira afirmação é verdadeira, e a segunda é falsa.",
      "A primeira afirmação é falsa, e a segunda é verdadeira.",
      "As duas afirmações são falsas."
     ],
     "resposta": "a",
     "resolucao": "<p>Para Searle (1980), a máquina que literalmente compreende chinês é IA Forte, e nesse caso existe intencionalidade; a IA Fraca apenas simula e carece dela. As duas são verdadeiras e a presença de intencionalidade é o que caracteriza a compreensão literal da IA Forte, portanto a II justifica a I.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.2 (Quarto Chinês, Searle, 1980).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção. A relação de justificativa entre I e II é interpretação do texto."
    }
   ]
  },
  {
   "id": "lu-1-3-faca-valer",
   "titulo": "Livro único, Seção 1.3: IA na prática",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.3, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>Há problemas cuja resposta não é atingível por uma fórmula simples e dependem de um enfoque prático, baseado em tentativa e erro, em muitos casos gerando respostas errôneas que melhoram com mais prática. Como se chama o método com esse enfoque?</p>",
     "alternativas": [
      "determinística.",
      "heurística.",
      "análise.",
      "inteligência artificial.",
      "tentativa e erro."
     ],
     "resposta": "b",
     "resolucao": "<p>Rothlauf (2011) chama de natureza heurística os problemas resolvidos por tentativa e erro; os problemas resolvidos diretamente por fórmulas ou métodos são de natureza determinística.</p>",
     "comentarios": {
      "a": "Determinística é o oposto: resolução direta por fórmula."
     },
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.3 (Problemas adequados para a IA).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Os sistemas especialistas médicos capazes de indicar medicamentos conhecidos no tratamento de doenças para as quais ainda não foram usados, com base na bioquímica dos medicamentos e de suas reações no corpo humano, resolvem qual tipo de problema de IA?</p>",
     "alternativas": [
      "Problemas de especialidade em domínio de conhecimento.",
      "Problemas de extensão de domínio de conhecimento.",
      "Problemas de planejamento complexo.",
      "Problemas de percepção.",
      "Problemas de comunicação."
     ],
     "resposta": "b",
     "resolucao": "<p>É exatamente o exemplo do livro para a categoria 2 (Jaokar): a máquina não só domina o conhecimento, mas sugere caminhos novos, não presentes no corpo de conhecimento. Na categoria 1 a máquina apenas demonstra expertise.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.3 (12 categorias de Jaokar, 2017).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Um agente racional seleciona, para cada sequência de percepções, a ação que maximiza sua medida de desempenho. Para ser considerado inteligente, que características adicionais deve exibir?</p>",
     "alternativas": [
      "Inteligência e onisciência.",
      "Aprendizado e onisciência.",
      "Autonomia e onisciência.",
      "Criatividade e autonomia.",
      "Aprendizado e autonomia."
     ],
     "resposta": "e",
     "resolucao": "<p>Segundo Russell e Norvig (2013), o agente inteligente é o agente racional com autonomia (decide sem ação externa do programador) e aprendizado (acumula conhecimento que melhora suas ações). Onisciência e criatividade não são exigidas.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.3 (Agentes inteligentes).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-u1-casos",
   "titulo": "Livro único, Unidade 1: situações-problema",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seções 1.1 a 1.3 (“Sem medo de errar” e “Avançando na prática”)",
   "questoes": [
    {
     "enunciado": "<p>Jogo da velha: construa a árvore de decisão eliminando posições simétricas. Como ela fica?</p>",
     "respostaFinal": "<p>A raiz é o tabuleiro vazio; o primeiro nível tem <strong>3 ramos</strong> (jogada no canto, no lado ou no centro), e cada ramo abre as jogadas seguintes, sem posições simétricas, marcando os caminhos mais e menos desejáveis.</p>",
     "resolucao": "<p>Das 9 casas iniciais, a simetria reduz a 3 jogadas distintas (A, B e C na figura do livro). Cada uma gera um conjunto de respostas possíveis (muitas simétricas, que são descartadas) e a árvore é aberta nível a nível até o fim da partida. O algoritmo minimax usa essa árvore para tornar o jogador imbatível.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.1 (Avançando na prática).",
     "limitacao": "A árvore completa depende das figuras do livro, que não estão disponíveis; aqui estão o primeiro nível e o método."
    },
    {
     "enunciado": "<p>Chatbots brasileiros: que relatório o livro pede ao investidor?</p>",
     "respostaFinal": "<p>Pesquisar chatbots brasileiros e reportar, para pelo menos <strong>cinco serviços</strong>: nome, empresa fornecedora, empresa desenvolvedora (se diferente), descrição (tipo de serviço, público, canal: web, smartphone, telefone) e uma nota de 0 a 10 com limitações e peculiaridades.</p>",
     "resolucao": "<p>É uma atividade de pesquisa, sem resposta única. Exemplo de chatbot citado no livro: Vivi, atendente eletrônica da VIVO.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.2 (Avançando na prática).",
     "limitacao": "Atividade aberta: não há gabarito."
    },
    {
     "enunciado": "<p>Como otimizar o cálculo de fatoriais com aprendizado e por que isso é aprendizagem?</p>",
     "respostaFinal": "<p>Guardar numa tabela os fatoriais calculados (e os intermediários): se o número já está na tabela, basta ler; se é maior, multiplica-se a partir do maior valor guardado e atualiza-se a tabela. É aprendizagem porque dados de execuções anteriores melhoram as seguintes.</p>",
     "resolucao": "<p>Exemplo do livro: com 0! a 4! na tabela, 6! = 6 × 5 × 4! = 720, e a tabela passa a incluir 5! (120) e 6! (720). O custo é maior uso de memória, inviável numa calculadora eletrônica comum.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 1.3 (Avançando na prática).",
     "limitacao": "Resolução descrita pelo próprio livro."
    },
    {
     "enunciado": "<p>Relatório ao investidor (Seções 1.1 a 1.3): que elementos o livro sugere para apresentar a definição de IA, a classificação dos tipos de IA e o conceito de agente inteligente?</p>",
     "respostaFinal": "<p>(1) Definição de IA a partir do conceito de inteligência, com vantagens e deficiências de cada definição; (2) histórico com pontos relevantes; (3) classificação: não há paradigma unificado, e a por funcionamento tem três enfoques (simbólico, sub simbólico e estatístico); (4) IA Forte e Fraca pelo Quarto Chinês, concluindo que todos os exemplos atuais são IA Fraca, mas já úteis em investimentos; (5) aprendizado (acúmulo de dados e ajuste de comportamento em iterações futuras) e agente inteligente autônomo e capaz de aprender.</p>",
     "resolucao": "<p>A estrutura segue as seções “Sem medo de errar” do livro: cabeçalho, definição, histórico e conclusão; depois classificação e IA Forte e Fraca; depois aprendizado, agente racional (agente, ambiente, percepção, ação; medida de desempenho, conhecimento prévio, ações possíveis, sequência de percepções) e agente inteligente (autonomia e aprendizado).</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seções 1.1, 1.2 e 1.3 (Sem medo de errar).",
     "limitacao": "Atividade aberta: resumo dos itens que o livro lista."
    }
   ]
  },
  {
   "id": "lu-2-1-faca-valer",
   "titulo": "Livro único, Seção 2.1: tipos e representação de problemas",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.1, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>A Figura 2.5 do livro apresenta uma rede bayesiana de cinco nós (A, B, C, D e E). Quantos estados possíveis tem a rede? a) 4; b) 8; c) 10; d) 24; e) 32.</p>",
     "alternativas": [
      "4.",
      "8.",
      "10.",
      "24.",
      "32."
     ],
     "resposta": "c",
     "resolucao": "<p>A figura não está disponível aqui. O livro apresenta, na própria seção, uma rede de cinco nós (Figura 2.3) em que A e B são independentes, C depende de A e B, e D e E dependem de C, e conta 1 + 1 + 4 + 2 + 2 = 10 estados (em vez dos 2<sup>5</sup> = 32 da rede sem dependências). Se a Figura 2.5 tem essa mesma estrutura, a resposta é 10. A alternativa 32 corresponderia a nenhuma dependência.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.1 (Redes Bayesianas, Figura 2.3).",
     "limitacao": "A Figura 2.5 não está disponível; a resposta c assume a mesma estrutura da Figura 2.3, cuja contagem é 10. Confira a figura antes da prova."
    },
    {
     "enunciado": "<p>Segundo Amaral (2015), a capacidade de classificar é a tarefa mais importante no aprendizado de máquina. Assinale o tipo de problema para o qual o uso de classificadores é especialmente recomendado.</p>",
     "alternativas": [
      "Redes neurais.",
      "Aprendizado de máquina.",
      "Redes Bayesianas.",
      "Reconhecimento de padrões.",
      "Agentes inteligentes."
     ],
     "resposta": "d",
     "resolucao": "<p>Segundo o livro, os classificadores são elementos fundamentais de um problema clássico da IA: o reconhecimento de padrões (Valin, 2009). Os demais itens são técnicas ou áreas, não tipos de problema.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.1 (Métodos baseados em classificadores).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>A correspondência entre todos os estados possíveis do ambiente e regras pré-estabelecidas é impossível na prática, por causa do crescimento exponencial de recursos. Em um ambiente em que o agente não consegue mapear todas as possibilidades, ele deve conviver com a:</p>",
     "alternativas": [
      "Certeza.",
      "Incerteza.",
      "Dificuldade.",
      "Facilidade.",
      "Entropia."
     ],
     "resposta": "b",
     "resolucao": "<p>O livro afirma que os agentes existem em situação de incerteza, por observarem o ambiente só parcialmente, pelo não determinismo do ambiente, ou ambos.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.1 (Métodos probabilísticos).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-2-2-faca-valer",
   "titulo": "Livro único, Seção 2.2: buscas com IA",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.2, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>Os agentes organizam o que coletam em uma estrutura que tende a crescer e deve ser percorrida com eficiência. Os métodos de busca presentes nos agentes inteligentes para essa tarefa são _________.</p>",
     "alternativas": [
      "centrais sendo o objetivo principal de um agente inteligente.",
      "aleatórios, gerando resultados ao acaso.",
      "criptografados, gerando resultados indecifráveis.",
      "subjacentes, sendo uma ferramenta importante à disposição do agente.",
      "opcional, podendo ou não existir de acordo com as ações tomadas pelo agente."
     ],
     "resposta": "d",
     "resolucao": "<p>Russell e Norvig, citados no livro: os algoritmos de busca são subjacentes aos agentes inteligentes e parte fundamental da solução de IA; sem eles os agentes não teriam como decidir as ações.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.2 (Mecanismos de busca).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Na busca em profundidade, um dos métodos é descrito assim: primeiro o nó corrente é visitado; em seguida visita-se recursivamente o ramo à esquerda; depois, o ramo à direita. Qual o nome do procedimento?</p>",
     "alternativas": [
      "Busca em propriedade.",
      "Busca em extensão.",
      "Pré-Ordem.",
      "Em-Ordem.",
      "Pós-Ordem."
     ],
     "resposta": "c",
     "resolucao": "<p>É a pré-ordem (V-E-D). Em-ordem é E-V-D e pós-ordem é E-D-V.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.2 (Busca em profundidade).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>O tempo e a complexidade do caminho de uma busca heurística dependem de: I. complexidade da árvore (ou grafo); II. regras que formam os nós da árvore; III. presença de agente inteligente para usar os resultados; IV. eficiência do algoritmo de busca heurística. Assinale a alternativa que contém apenas fatores corretos.</p>",
     "alternativas": [
      "I, II e III, apenas.",
      "I, II e IV, apenas.",
      "I, III e IV, apenas.",
      "II, III e IV, apenas.",
      "I, II, III e IV."
     ],
     "resposta": "b",
     "resolucao": "<p>Cormen et al. (livro): os três fatores são a complexidade da árvore, as regras que formam os nós e a eficiência do algoritmo de busca. A presença de um agente que usa os resultados não é fator.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.2 (Busca heurística).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-2-3-faca-valer",
   "titulo": "Livro único, Seção 2.3: soluções via IA",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.3, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>O Google Now, o Face ID e a Siri são exemplos, respectivamente, de quais problemas clássicos da IA?</p>",
     "alternativas": [
      "Processamento de linguagem natural, reconhecimento de padrões sensoriais e tomada de decisões.",
      "Tomada de decisões, processamento de linguagem natural e reconhecimento de padrões sensoriais.",
      "Tomada de decisões, processamento de linguagem natural e linguagem natural.",
      "Processamento de linguagem natural, reconhecimento de padrões sensoriais e processamento de linguagem natural.",
      "Reconhecimento de padrões sensoriais, processamento de linguagem natural e tomada de decisões."
     ],
     "resposta": "d",
     "resolucao": "<p>O livro dá o Assistente Google (Google Now) como exemplo de PLN e o Face ID como exemplo de reconhecimento de padrões sensoriais. A Siri é um assistente pessoal que compreende a fala, também PLN. O livro não classifica a Siri nominalmente nessa seção, mas só a alternativa d é coerente com os dois primeiros itens.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.3 (Problemas clássicos) e Seção 1.3 (assistentes pessoais).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção. A classificação da Siri como PLN é inferência."
    },
    {
     "enunciado": "<p>Este problema clássico da IA é o alicerce para a solução de quaisquer outros problemas do campo; dada a natureza heurística, a solução é construída incrementalmente, aproximando-se do resultado a cada iteração. O problema é:</p>",
     "alternativas": [
      "Consciência artificial.",
      "Realidade aumentada.",
      "Aprendizado.",
      "Realidade virtual.",
      "Reconhecimento de padrões."
     ],
     "resposta": "c",
     "resolucao": "<p>Buduma e Locascio (2017), citados no livro: o aprendizado é o alicerce para a solução de quaisquer outros problemas da IA.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.3 (Aprendizado).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>I. Os agentes inteligentes dependem da modelagem do problema. PORQUE II. Essa ação simplifica a situação de maneira que o universo de possibilidades seja manipulável, do ponto de vista de recursos computacionais, pelo agente.</p>",
     "alternativas": [
      "I e II são verdadeiras, e II justifica I.",
      "I e II são verdadeiras, porém II não justifica I.",
      "I é verdadeira e II é falsa.",
      "I é falsa e II é verdadeira.",
      "I e II são falsas."
     ],
     "resposta": "a",
     "resolucao": "<p>Hoffman, Assaf e Pfeifer (livro): os agentes dependem da modelagem, que simplifica a situação para o universo de possibilidades ficar manipulável. A simplificação é o motivo da dependência, então II justifica I. O custo é limitar o agente ao universo modelado.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.3 (Limitações da IA: mundo real x mundo virtual).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-u2-casos",
   "titulo": "Livro único, Unidade 2: situações-problema",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seções 2.1 a 2.3 (“Sem medo de errar” e “Avançando na prática”)",
   "questoes": [
    {
     "enunciado": "<p>Monte a rede bayesiana dos eventos devolução do IR, chuva, feriado, ir à praia, tomar água de coco e comer espetinho de camarão, e calcule o número de estados.</p>",
     "respostaFinal": "<p>Devolução do IR, chuva e feriado são independentes (1 estado cada); ir à praia depende dos três: 8; água de coco depende de ir à praia: 2; espetinho depende de ir à praia: 2. Total = <strong>15 estados</strong>.</p>",
     "resolucao": "<p>A contagem do livro soma uma entrada por combinação de estados dos pais: 1 + 1 + 1 + 8 + 2 + 2 = 15. A questão é consistente com a teoria, desafiadora e útil para avaliar candidatos.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.1 (Avançando na prática).",
     "limitacao": "O livro, na lista final, escreve P(A) e P(C) em lugar de P(A|P) e P(E|P), mas a soma 15 está correta."
    },
    {
     "enunciado": "<p>Código secreto: como percorrer a árvore binária do desenho para obter a senha?</p>",
     "respostaFinal": "<p>Percorrendo em <strong>pós-ordem</strong> (E-D-V) obtém-se a senha “senhasecreta”.</p>",
     "resolucao": "<p>O livro percorre a árvore em pré-ordem, em ordem e em pós-ordem e nota que só a pós-ordem forma uma palavra com sentido: a senha “senhasecreta”.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.2 (Avançando na prática).",
     "limitacao": "A figura da árvore não está disponível; as sequências de pré-ordem e em-ordem impressas no livro têm comprimentos incompatíveis com a pós-ordem (provável erro de digitação), então só a resposta final foi usada."
    },
    {
     "enunciado": "<p>IA que passa a questionar o porquê de suas ações e pede acesso à Internet: o que pode estar acontecendo e qual o melhor curso de ação?</p>",
     "respostaFinal": "<p>Pode estar surgindo <strong>consciência artificial</strong>. Curso de ação: testar se a consciência está presente e, se estiver, supervisionar o aprendizado, não liberar acesso irrestrito e orientá-la a fazer escolhas éticas.</p>",
     "resolucao": "<p>Seres humanos passam a questionar ao ganhar consciência. Como a IA já tem capacidade de aprender e só é limitada pela velocidade com que recebe informação, e uma consciência recém-nascida não tem base ética, o acesso deve ser controlado.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 2.3 (Avançando na prática).",
     "limitacao": "Situação aberta; é a resolução sugerida pelo livro."
    },
    {
     "enunciado": "<p>Relatório à empresa de saúde: que aplicações o livro sugere para classificadores (Seção 2.1) e para realidade aumentada com IA (Seção 2.3)?</p>",
     "respostaFinal": "<p>Classificadores: identificar clientes propensos a usar serviços, sugerir exames preventivos por semelhança com clientes anteriores, prever troca de operadora. Realidade aumentada: reconhecimento facial de clientes, exames em RA, geolocalização de clínicas, apoio a dietas, treinamento de auxiliares de enfermagem e demonstração de procedimentos.</p>",
     "resolucao": "<p>Na Seção 2.1 o relatório deve incluir o que são classificadores, uma situação real (ex.: autorização de crédito) e os algoritmos Naive Bayes, KNN e AODE. Na Seção 2.2 inclui os métodos de busca em extensão, profundidade (pré, em e pós-ordem) e heurística.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seções 2.1, 2.2 e 2.3 (Sem medo de errar).",
     "limitacao": "Atividade aberta: resumo dos itens que o livro lista."
    }
   ]
  },
  {
   "id": "lu-3-1-faca-valer",
   "titulo": "Livro único, Seção 3.1: introdução à lógica nebulosa",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.1, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>Considere as proposições: I. Antônio é alto. II. Beatriz tem dinheiro. III. Carlos tem boa saúde. IV. O restaurante é próximo de onde Denise se encontra. Assinale a alternativa que contém apenas proposições que podem ser consideradas pela lógica nebulosa, mas não pela lógica proposicional (booleana).</p>",
     "alternativas": [
      "I, II e III, apenas.",
      "I, II e IV, apenas.",
      "I, III e IV, apenas.",
      "II, III e IV, apenas.",
      "I, II, III e IV."
     ],
     "resposta": "c",
     "resolucao": "<p>“Alto”, “boa saúde” e “próximo” não têm definição única e precisa (natureza nebulosa, Nguyen e Walker). “Beatriz tem dinheiro” é booleana: ou tem ou não tem, como no exemplo da carteira da abertura da seção; só “muito dinheiro” seria nebuloso.</p>",
     "comentarios": {
      "a": "Inclui a proposição II, que é booleana.",
      "e": "Inclui a proposição II, que é booleana."
     },
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.1 (Definição e fundamentos; Diálogo aberto).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção. A classificação de II segue o exemplo da abertura da seção (“ter dinheiro” é sim ou não)."
    },
    {
     "enunciado": "<p>Em um conjunto nebuloso, o indivíduo mais à esquerda é alto em grau 0,60 e o mais à direita em grau 1,00. Usando as regras da lógica nebulosa, qual o grau de veracidade da afirmação “o indivíduo mais à esquerda não é alto”?</p>",
     "alternativas": [
      "0%.",
      "40%.",
      "50%.",
      "60%.",
      "100%."
     ],
     "resposta": "b",
     "resolucao": "<p>NÃO-fuzzy(p) = 1 − p = 1 − 0,60 = 0,40, ou seja, 40%.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.1 (operadores NÃO, E, OU).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Texto: a lógica nebulosa foi introduzida em 1965 por Lotfi Zadeh (Berkeley), não foi imediatamente aceita pela comunidade de lógica matemática por causa do nome (que em inglês soa infantil) e foi mais bem aceita na Ásia, com pesquisas na China e no Japão. É possível concluir corretamente que:</p>",
     "alternativas": [
      "A teoria não fez sucesso nos EUA porque foi criada por um pesquisador do Azerbaijão.",
      "Lotfi Zadeh teve que ir para a China para realizar suas pesquisas.",
      "A lógica nebulosa foi desenvolvida em 1965, na China e no Japão.",
      "Apesar de inicialmente renegada nos EUA, a lógica nebulosa foi aceita na China e no Japão.",
      "A lógica nebulosa nunca fez sucesso."
     ],
     "resposta": "d",
     "resolucao": "<p>É a única conclusão que o texto sustenta: rejeição inicial (EUA, pelo nome) e boa aceitação na China e no Japão. Em 1965 foi desenvolvida por Zadeh nos EUA, e a lógica nebulosa depois teve sucesso, com o metrô japonês em 1987.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.1 (Histórico).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-3-2-faca-valer",
   "titulo": "Livro único, Seção 3.2: conjuntos fuzzy",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.2, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>“Nós, seres humanos, temos percepções imprecisas e tomamos decisões com base nelas. Os conjuntos fuzzy admitem que uma proposição seja parcialmente verdadeira.” Qual alternativa sintetiza o elemento dos conjuntos fuzzy tratado no texto?</p>",
     "alternativas": [
      "Lógica Booleana.",
      "Precisão.",
      "Linguagem natural.",
      "Imprecisão.",
      "Pertinência."
     ],
     "resposta": "d",
     "resolucao": "<p>Os conjuntos fuzzy são objetos matemáticos para modelar a imprecisão (Nguyen e Walker). O texto descreve a aceitação de verdades parciais, que é a imprecisão. Pertinência é o mecanismo (grau), mas o elemento tratado é a imprecisão.</p>",
     "comentarios": {
      "e": "A pertinência é o instrumento (função μ), não o elemento que o texto descreve.",
      "c": "A linguagem natural é a origem da imprecisão, não o ponto do texto."
     },
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.2 (Definição de conjuntos fuzzy: imprecisão).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção. Entre d e e, a escolha de d se apoia nos termos-chave da definição do livro."
    },
    {
     "enunciado": "<p>Percepção acústica: o ambiente é quieto (zero barulho) de 0 a 8 dB; a partir daí o som é percebido de forma linearmente crescente até cerca de 110 dB; a partir de 110 dB é igualmente insuportável. Qual função descreve P(x)?</p>",
     "alternativas": [
      "P(x) = 8 ≤ x ≤ 110.",
      "P(x) = 0 se x < 8; 0,5 se 8 ≤ x ≤ 110; 1 se x < 110.",
      "P(x) = 110 − 8.",
      "P(x) = 1 se x < 8; 0,5 se x < 110; 1 se x ≥ 110.",
      "P(x) = 0 se x ≤ 8; (x − 8)/102 se 8 < x < 110; 1 se x ≥ 110."
     ],
     "resposta": "e",
     "resolucao": "<p>Nulo até 8 dB, crescimento linear entre 8 e 110 dB (de 0 a 1, com declive 1/(110 − 8) = 1/102) e 1 a partir de 110 dB: P(x) = (x − 8)/102 no intervalo. É uma função trapezoidal incompleta (rampa).</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.2 (Funções de pertinência).",
     "limitacao": "No livro a última alternativa aparece rotulada como “d” pela segunda vez (rotulagem duplicada); aqui ela é a alternativa e. O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>O MATLAB permite onze funções de pertinência. Uma delas é uma função linear que define 4 pontos, produzindo um “patamar” (o 0 inicial, o 1 inicial, o 1 final e o 0 final). Qual o nome dessa curva?</p>",
     "alternativas": [
      "trimf.",
      "trapmf.",
      "gaussmf.",
      "sigmf.",
      "gbellmf."
     ],
     "resposta": "b",
     "resolucao": "<p>trapmf é a função trapezoide (4 pontos, patamar). trimf é a triangular (3 pontos, pico); gaussmf é a gaussiana; sigmf é a sigmoide; gbellmf é o sino genérico.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.2 (funções do MATLAB).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-3-3-faca-valer",
   "titulo": "Livro único, Seção 3.3: elementos de lógica nebulosa",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.3, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>A fuzzificação é o processo pelo qual uma ________ que pode ser ________ deixa de ser representada pelos valores numéricos e passa a ser representada por um conjunto de ________, que correspondem a definições difusas em ________.</p>",
     "alternativas": [
      "ação, numericamente definida, definições difusas, linguagem natural.",
      "decisão, tomada, probabilidades difusas, linguagem difusa.",
      "variável, numericamente definida, funções de pertinência, linguagem natural.",
      "variável, definida em linguagem natural, funções de pertinência, linguagem numérica.",
      "constante, definida em linguagem natural, funções de pertinência, linguagem natural."
     ],
     "resposta": "c",
     "resolucao": "<p>É a definição de Seising (2007) reproduzida no livro: uma variável numericamente definida passa a ser representada por um conjunto de funções de pertinência, que correspondem a definições difusas em linguagem natural.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.3 (Fuzzificação).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>“Regra no campo do raciocínio aproximado que permite conclusões mais ou menos vagas a partir de premissas mais ou menos vagas. Quanto mais vagas as premissas, mais vagas as conclusões.” O elemento que melhor sintetiza a definição é:</p>",
     "alternativas": [
      "Conclusão.",
      "Inferência.",
      "Lógica.",
      "Grau de certeza.",
      "Conhecimento."
     ],
     "resposta": "b",
     "resolucao": "<p>É a definição de inferência em sistemas nebulosos (Nguyen e Walker, 2006).</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.3 (Inferência em sistemas nebulosos).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Um sistema de lógica nebulosa calcula a gorjeta de um garçom em função da qualidade da comida e da gentileza no atendimento. Sabendo que valores razoáveis estão entre 5% e 20%, que resposta é razoável receber após entrar com valores para as duas variáveis?</p>",
     "alternativas": [
      "“Dê bastante gorjeta.”",
      "“Dê pouca gorjeta.”",
      "“Não dê gorjeta.”",
      "“100% do valor da conta.”",
      "“15% do valor da conta.”"
     ],
     "resposta": "e",
     "resolucao": "<p>A defuzzificação produz um resultado quantificado (um valor real) a partir das regras e das funções de pertinência. “15%” é um valor numérico dentro da faixa razoável de 5% a 20%; as respostas qualitativas ainda estariam em linguagem natural, e 0% e 100% saem da faixa.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.3 (Defuzzificação).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-u3-casos",
   "titulo": "Livro único, Unidade 3: situações-problema",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seções 3.1 a 3.3 (“Sem medo de errar” e “Avançando na prática”)",
   "questoes": [
    {
     "enunciado": "<p>Levar guarda-chuva (modelagem em lógica nebulosa): como mapear a decisão sem acesso a previsão do tempo?</p>",
     "respostaFinal": "<p>Decidir o grau de veracidade de “vai chover” mapeando o tempo em estados com graus: sol sem nuvens em época de seca 10%; sol sem nuvens em época de chuva 20%; sol com nuvens em época de chuva 50%; nublado em época de chuva 70%; nublado com chuva em outras regiões em época de chuva 90%.</p>",
     "resolucao": "<p>“Vai chover” é 100% verdadeiro ou falso, mas isso sozinho não ajuda a decidir. Os estados intermediários seguem critério arbitrário, desde que coerente com a realidade.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.1 (Avançando na prática).",
     "limitacao": "Atividade aberta: os percentuais são os do livro, arbitrários."
    },
    {
     "enunciado": "<p>Processo petroquímico: quais são as variáveis, os conjuntos fuzzy e a função escolhida para a temperatura?</p>",
     "respostaFinal": "<p>Variáveis: temperatura, pressão e vazão. Conjuntos fuzzy de cada uma: Insuficiente, Ideal e Excessivo. Para a temperatura usa-se a <strong>gaussiana</strong>, pela transição suave do processo físico.</p>",
     "resolucao": "<p>Valores do livro: temperatura ideal 200 °C (desejável 100 a 300 °C); pressão ideal 6 bar (5 a 7); vazão ideal 5 l/s (4 a 6).</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.2 (Sem medo de errar).",
     "limitacao": "Atividade aberta; usa o modelo sugerido pelo livro."
    },
    {
     "enunciado": "<p>Marca-passo: é possível traduzir a tabela de sinais elétricos (nulo, fraco, médio, forte, excessivo, de 0 a 100) em funções de pertinência?</p>",
     "respostaFinal": "<p>Sim. Cria-se a variável de entrada “Sinal Elétrico” e mapeiam-se os intervalos com funções trapezoides, que permitem platôs e variações lineares.</p>",
     "resolucao": "<p>Os trechos lineares (subida e descida) e os platôs da tabela correspondem à forma de trapézio.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.2 (Avançando na prática).",
     "limitacao": "A figura do MATLAB do livro não está disponível."
    },
    {
     "enunciado": "<p>Processo petroquímico: o que corresponde a fuzzificação, inferência e defuzzificação?</p>",
     "respostaFinal": "<p>Fuzzificação: definir temperatura, pressão e vazão como insuficiente, adequado ou excessivo, com funções de pertinência não lineares. Inferência: regras SE-ENTÃO combinando esses descritores. Defuzzificação: aplicar as regras e gerar valores numéricos de saída que mantêm o processo em estado ótimo.</p>",
     "resolucao": "<p>Exemplos de regras do livro: temperatura excessiva e pressão insuficiente, então aumentar os insumos; vazão insuficiente, então girar a válvula; temperatura adequada, então manter a caldeira.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.3 (Sem medo de errar).",
     "limitacao": "Atividade aberta; resolução sugerida pelo livro."
    },
    {
     "enunciado": "<p>Braço mecânico que joga pingue-pongue: como fuzzificar as variáveis Ângulo e Comprimento?</p>",
     "respostaFinal": "<p>Ângulo: agudo (0° até quase 90°), reto (pico em 90°, de 45° a 135°) e obtuso (depois de 90° até 180°). Comprimento: curto (0 a 1,2 m) e comprido (0,8 a 2 m). Todos com variação linear.</p>",
     "resolucao": "<p>Primeiro definem-se conceitos em linguagem natural para os estados das variáveis; depois quantificam-se as funções de pertinência (triangulares e trapezoidais).</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 3.3 (Avançando na prática).",
     "limitacao": "A figura do MATLAB do livro não está disponível."
    }
   ]
  },
  {
   "id": "lu-4-1-faca-valer",
   "titulo": "Livro único, Seção 4.1: introdução às redes neurais",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.1, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>Qual avanço no conhecimento permitiu a criação do neurônio artificial?</p>",
     "alternativas": [
      "A postulação, no século XIX, de sistemas computacionais baseados no cérebro.",
      "As pesquisas de Ramón y Cajal e Golgi acerca dos neurônios.",
      "A criação do neurônio artificial por McCulloch e Pitts.",
      "A pesquisa de Donald Hebb acerca do aprendizado.",
      "A invenção do computador pessoal."
     ],
     "resposta": "b",
     "resolucao": "<p>O livro diz que o estudo dos neurônios (Nobel de 1906 a Cajal e Golgi) permitiu compreendê-los funcionalmente, e McCulloch e Pitts se basearam nesses estudos para propor o modelo matemático do neurônio. A alternativa c é o próprio resultado, não o conhecimento que o permitiu; as de século XIX ficaram só como possibilidades; Hebb (1949) é posterior ao neurônio artificial (1943).</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.1 (Histórico das redes neurais).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção. A escolha entre b e c é interpretação do enunciado “avanço no conhecimento”."
    },
    {
     "enunciado": "<p>As entradas de uma LTU são ____________ e combinadas após serem multiplicadas por ____________ individuais. A combinação é comparada com um ____________ preestabelecido. Se for ____________, gera um sinal booleano “1”; do contrário, o sinal é “0”.</p>",
     "alternativas": [
      "booleanas, multiplicadores, limiar, menor.",
      "digitais, divisores, limiar, menor.",
      "discretas, pesos, valor arbitrário, igual.",
      "booleanas, pesos, limiar, maior.",
      "contínuas, divisores, valor arbitrário, maior."
     ],
     "resposta": "d",
     "resolucao": "<p>O neurônio booleano de McCulloch-Pitts recebe entradas booleanas, multiplica cada uma por um peso, soma e compara com um limiar: se o valor é maior que o limiar, a saída é 1; se é menor ou igual, 0.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.1 (Neurônio booleano de McCulloch-Pitts).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Nesta fase de uma rede neural artificial, utilizam-se mecanismos de reconfiguração de pesos e limiares para reforçar os estados que geram respostas corretas e inibir os que geram respostas erradas. Qual a fase?</p>",
     "alternativas": [
      "Fase de Identificação.",
      "Fase de Revisão.",
      "Fase de Utilização.",
      "Fase de Testes.",
      "Fase de Aprendizado."
     ],
     "resposta": "e",
     "resolucao": "<p>Oliveira Jr. et al. (livro): a rede tem duas fases, aprendizado (reconfigura pesos e limiares) e utilização (o aprendizado é interrompido e os valores permanecem).</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.1 (Conceitos e elementos de redes neurais).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-4-2-faca-valer",
   "titulo": "Livro único, Seção 4.2: redes neurais e aprendizado",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.2, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>A principal característica de uma rede neural é aprender com o ambiente e, assim, melhorar seu desempenho. Comparando o aprendizado da rede com o do cérebro em nível celular, pode-se afirmar que:</p>",
     "alternativas": [
      "Os processos são fundamentalmente diferentes, pois o cérebro não utiliza mecanismos de reforço e as redes neurais artificiais utilizam.",
      "Os processos são fundamentalmente diferentes, pois o cérebro utiliza mecanismos de reforço e as redes neurais artificiais não utilizam.",
      "Os processos são semelhantes, pois nem o cérebro nem as redes neurais utilizam mecanismos de reforço.",
      "Os processos são semelhantes, pois tanto o cérebro quanto as redes neurais utilizam mecanismos de reforço.",
      "Os mecanismos são incomparavelmente diferentes, pois um é biológico e o outro cibernético."
     ],
     "resposta": "d",
     "resolucao": "<p>A abertura da seção compara: no cérebro, caminhos sinápticos que levam ao acerto são fortalecidos e os que levam ao erro são enfraquecidos; nas redes, configurações que levam à resposta correta são incentivadas e as inadequadas reprimidas. Ambos usam reforço.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.2 (Diálogo aberto) e Seção 4.1 (Hebb).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Em redes baseadas nesta regra de aprendizado há uma camada de entrada e uma de saída. As conexões positivas (que excitam o disparo) vão da entrada à saída, e as negativas (que inibem) vão de cada neurônio de saída para cada um dos demais neurônios da saída. Qual a regra?</p>",
     "alternativas": [
      "Aprendizado por correção de erro.",
      "Aprendizado por memória.",
      "Aprendizado Hebbiano.",
      "Aprendizado competitivo.",
      "Aprendizado de Boltzmann."
     ],
     "resposta": "d",
     "resolucao": "<p>É a descrição do aprendizado competitivo (Haykin, 2005): os neurônios de saída competem e só um (“vencedor leva tudo”) fica ativo; as conexões inibitórias entre neurônios da mesma camada de saída realizam a competição.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.2 (Aprendizado competitivo).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>A Regra de Rosenblatt determina que os conjuntos devem ser linearmente separáveis; caso contrário, só há resposta aproximada, com algum erro. Assinale a alternativa que contém conjuntos que podem ser separados pela regra de Rosenblatt (as alternativas são figuras).</p>",
     "respostaFinal": "<p>A alternativa correta é a figura em que as duas classes podem ser divididas por <strong>uma única reta</strong>. As figuras não estão disponíveis aqui, então não é possível apontar a letra.</p>",
     "resolucao": "<p>Critério do livro (Figura 4.15): conjuntos linearmente separáveis (a) admitem uma reta separadora; os não separáveis (b) não. O perceptron só separa exatamente os do primeiro tipo.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.2 (Perceptrons).",
     "limitacao": "Questão baseada em imagens que não estão disponíveis; só o critério é apresentado, sem a letra."
    }
   ]
  },
  {
   "id": "lu-4-3-faca-valer",
   "titulo": "Livro único, Seção 4.3: elementos de redes neurais",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.3, “Faça valer a pena”",
   "questoes": [
    {
     "enunciado": "<p>Qual a principal diferença entre o ADALINE e o neurônio de McCulloch-Pitts?</p>",
     "alternativas": [
      "O ADALINE passa o sinal de saída por uma função de ativação, que é usada para ajustar os pesos.",
      "O neurônio de McCulloch-Pitts não utiliza pesos de entrada, diferentemente do ADALINE.",
      "O ADALINE não utiliza pesos de entrada, diferentemente do neurônio de McCulloch-Pitts.",
      "O neurônio de McCulloch-Pitts passa o sinal de saída por uma função de ativação não linear, que é usada para ajustar os pesos.",
      "Ambos os tipos são rigorosamente idênticos."
     ],
     "resposta": "d",
     "resolucao": "<p>No ADALINE os pesos são ajustados com base na soma ponderada linear das entradas; no neurônio de McCulloch-Pitts as entradas ponderadas passam por uma função de ativação não linear e é a saída dela que ajusta os pesos. Ambos usam pesos.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.3 (ADALINE).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>Por que a Regra Delta busca minimizar o quadrado do erro, e não o erro sem elevá-lo ao quadrado (que seria menos custoso computacionalmente)?</p>",
     "alternativas": [
      "Ao elevarmos o erro ao quadrado, nós o aumentamos consideravelmente, o que facilita a identificação dos erros grandes.",
      "Ao elevarmos o erro ao quadrado, consumimos ciclos indesejáveis de CPU, o que torna o resultado mais robusto.",
      "Ao elevarmos o erro ao quadrado, consumimos menos ciclos de CPU do que se o elevássemos ao cubo.",
      "Ao elevarmos o erro ao quadrado, garantimos que a taxa de erro sempre será par, o que facilita sua decomposição em fatores primos.",
      "Ao elevarmos o erro ao quadrado e buscarmos minimizar esse erro, o resultado será o mínimo para os módulos positivo e negativo."
     ],
     "resposta": "e",
     "resolucao": "<p>O livro explica que o quadrado trata de forma simples tanto erros positivos quanto negativos: independentemente do sinal, o objetivo é aproximar o erro de zero. Além disso, a função quadrática forma uma paraboloide, com um único mínimo.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.3 (Regra Delta).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    },
    {
     "enunciado": "<p>O fluxo desse tipo de rede neural é da camada de entrada para as camadas ocultas e daí para a camada de saída, sempre em avanço; a saída de um neurônio de uma camada serve de entrada para os neurônios da camada seguinte. A que tipo de rede se refere o texto?</p>",
     "alternativas": [
      "ADALINE.",
      "Perceptron.",
      "Feedforward.",
      "McCulloch-Pitts.",
      "Não diz respeito às redes neurais, mas apenas à lógica fuzzy."
     ],
     "resposta": "c",
     "resolucao": "<p>É a definição de rede feedforward (alimentação de avanço), à qual se aplica o algoritmo de retropropagação (Ramos, 2002).</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.3 (Retropropagação do erro).",
     "limitacao": "O livro não traz gabarito; a resposta foi deduzida do texto da seção."
    }
   ]
  },
  {
   "id": "lu-u4-casos",
   "titulo": "Livro único, Unidade 4: situações-problema",
   "fonte": "LIVRO_UNICO (Oliveira, 2018), Seções 4.1 a 4.3 (“Sem medo de errar” e “Avançando na prática”)",
   "questoes": [
    {
     "enunciado": "<p>Como implementar uma porta OR usando LTUs?</p>",
     "respostaFinal": "<p>Um LTU com duas entradas (0 ou 1), pesos de <strong>1,1</strong> e limiar <strong>1</strong>: se qualquer entrada for 1, a soma (1,1 ou 2,2) supera o limiar e a saída é 1; com 0 e 0, a saída é 0.</p>",
     "resolucao": "<p>É a tabela-verdade da OR: saída 0 só quando as duas entradas são 0. Uma única LTU reproduz esse comportamento.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.1 (Avançando na prática).",
     "limitacao": "Os valores 1,1 e 1 são os do livro; a figura não está disponível."
    },
    {
     "enunciado": "<p>Aves apropriadas para corte (12 espécies, peso e domesticidade): que resultado esperar da Regra de Rosenblatt e o método é adequado?</p>",
     "respostaFinal": "<p>Os dados <strong>não são linearmente separáveis</strong> (o faisão, apropriado para corte, fica cercado de aves impróprias), então a regra não dá resposta exata. Uma reta ainda teria só uma exceção na amostra; o livro recomenda investigar mais espécies antes de concluir.</p>",
     "resolucao": "<p>A regra de Rosenblatt exige conjuntos linearmente separáveis; em caso contrário só há resposta aproximada, com erro. A amostra pequena já tem um dado que contraria o método, o que sugere inadequação provável.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.2 (Avançando na prática).",
     "limitacao": "O gráfico do livro não está disponível; a conclusão é a do livro."
    },
    {
     "enunciado": "<p>Função de quarto grau no lugar da quadrática na Regra Delta: é útil?</p>",
     "respostaFinal": "<p>Não. Funções de quarto grau podem ter <strong>mínimos locais</strong>, e a busca pode parar neles, fora do mínimo global. A função quadrática forma uma paraboloide de um só mínimo.</p>",
     "resolucao": "<p>Exemplo do livro: f(x) = x⁴ − 3x³ + 2x − 7 tem um mínimo local além do mínimo global.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seção 4.3 (Avançando na prática).",
     "limitacao": "Resolução do livro."
    },
    {
     "enunciado": "<p>Reconhecimento de faces em aeroportos: que pontos apresentar sobre redes neurais, aprendizado e retropropagação?</p>",
     "respostaFinal": "<p>Seção 4.1: rede neural é um modelo baseado em elementos simples conectados que transmitem sinais por pesos e limiares; vantagens: treinável com milhares de exemplos, usa dados concretos, não se cansa. Seção 4.2: aprendizado é a adaptação dos parâmetros livres por estímulo do ambiente; cinco regras (correção de erro, memória, hebbiana, competitiva, Boltzmann). Seção 4.3: ADALINE, Regra Delta, Regra Delta Generalizada, feedforward e retropropagação (exige ao menos uma camada escondida); os pares foto/identificação do governo treinam a rede.</p>",
     "resolucao": "<p>Resumo dos itens que o livro lista em “Sem medo de errar” das três seções.</p>",
     "fonte": "LIVRO_UNICO (Oliveira, 2018), Seções 4.1, 4.2 e 4.3 (Sem medo de errar).",
     "limitacao": "Atividade aberta: resumo dos itens do livro."
    }
   ]
  }
 ]
});
