/* ============================================================ */
/* TRABALHO.JS - Funcionalidades interativas do site            */
/* Tema: Ácidos Nucleicos, DNA e RNA                            */
/* ============================================================ */
// ------------------------------------------------------------
// 1. DADOS DO MAPA CONCEITUAL
// ------------------------------------------------------------
// ESTRUTURA DE CADA NÓ:
//   id          -> identificador único usado nas conexões
//   title       -> título exibido no nó
//   sub         -> subtítulo exibido no nó
//   type        -> tipo visual do nó (root | dna | rna | process | sub)
//   x, y        -> posição em % dentro do mapa (largura 2600px / altura 1400px)
//   description -> texto completo exibido no modal ao clicar no nó
//   link        -> link externo (Brasil Escola) para aprofundar
//
// OBSERVAÇÃO: o layout foi organizado em COLUNAS VERTICAIS para
// que as setas não se cruzem (sem entrelaçamento). Cada grupo
// ocupa uma coluna própria e as conexões descem verticalmente.
// ------------------------------------------------------------
// ------------------------------------------------------------
// 1.1 GRUPO ROOT - TEMA CENTRAL (nó principal do mapa)
// ------------------------------------------------------------ 

const mapData = [
    {
        id: 'root',
        title: 'Ácidos Nucleicos',
        sub: 'DNA e RNA · informação genética',
        type: 'root',
        x: 50,
        y: 2,
        description: 'Os ácidos nucleicos são macromoléculas (polímeros) formadas por nucleotídeos. Eles são responsáveis por armazenar e transmitir a informação genética e por comandar a síntese de proteínas nos seres vivos.',
        link: 'https://brasilescola.uol.com.br/biologia/acidos-nucleicos.htm'
    },

    // ------------------------------------------------------------
    // 1.2 GRUPO NUCLEOTÍDEOS - A UNIDADE BÁSICA (COLUNA 1)
    // Componentes: fosfato, pentose e base nitrogenada.
    // ------------------------------------------------------------
    {
        id: 'nucleotideos',
        title: 'Nucleotídeos',
        sub: 'Unidade básica dos ácidos nucleicos',
        type: 'sub',
        x: 8,
        y: 15,
        description: 'Cada nucleotídeo é formado por três componentes: um grupo fosfato, uma pentose (açúcar de 5 carbonos) e uma base nitrogenada.',
        link: 'https://brasilescola.uol.com.br/biologia/acidos-nucleicos.htm'
    },
    {
        id: 'fosfato',
        title: 'Grupo Fosfato',
        sub: 'Liga os nucleotídeos entre si',
        type: 'sub',
        x: 4,
        y: 38,
        description: 'O grupo fosfato liga os nucleotídeos por ligações fosfodiéster, formando o esqueleto açúcar-fosfato. Ele confere carga negativa à molécula de ácido nucleico.',
        link: 'https://brasilescola.uol.com.br/biologia/acidos-nucleicos.htm'
    },
    {
        id: 'pentose',
        title: 'Pentose (Açúcar)',
        sub: 'Desoxirribose ou ribose',
        type: 'sub',
        x: 9,
        y: 38,
        description: 'É o açúcar de 5 carbonos. No DNA a pentose é a desoxirribose; no RNA é a ribose. A ribose possui uma hidroxila (OH) a mais do que a desoxirribose.',
        link: 'https://brasilescola.uol.com.br/biologia/acidos-nucleicos.htm'
    },
    {
        id: 'basesNitro',
        title: 'Bases Nitrogenadas',
        sub: 'Parte que codifica a informação',
        type: 'sub',
        x: 14,
        y: 38,
        description: 'São as estruturas que carregam a informação genética. Dividem-se em purinas (Adenina e Guanina) e pirimidinas (Citosina, Timina e Uracila).',
        link: 'https://brasilescola.uol.com.br/biologia/bases-nitrogenadas.htm'
    },
    {
        id: 'purinas',
        title: 'Purinas',
        sub: 'Adenina (A) e Guanina (G)',
        type: 'sub',
        x: 11,
        y: 60,
        description: 'Bases nitrogenadas de anel duplo: Adenina (A) e Guanina (G). Presentes tanto no DNA quanto no RNA.',
        link: 'https://brasilescola.uol.com.br/biologia/bases-nitrogenadas.htm'
    },
    {
        id: 'pirimidinas',
        title: 'Pirimidinas',
        sub: 'Citosina, Timina e Uracila',
        type: 'sub',
        x: 17,
        y: 60,
        description: 'Bases nitrogenadas de anel simples: Citosina (C), presente no DNA e RNA; Timina (T), exclusiva do DNA; Uracila (U), exclusiva do RNA.',
        link: 'https://brasilescola.uol.com.br/biologia/bases-nitrogenadas.htm'
    },

    // ------------------------------------------------------------
    // 1.3 GRUPO DNA - ÁCIDO DESOXIRRIBONUCLEICO (COLUNA 2)
    // Estrutura, função, replicação e localização.
    // ------------------------------------------------------------
    {
        id: 'dna',
        title: 'DNA',
        sub: 'Desoxirribonucleico · dupla hélice',
        type: 'dna',
        x: 30,
        y: 12,
        description: 'O DNA é a molécula que armazena a informação genética dos seres vivos. Possui estrutura de dupla hélice, açúcar desoxirribose e as bases Adenina-Timina (A-T) e Citosina-Guanina (C-G).',
        link: 'https://brasilescola.uol.com.br/biologia/dna.htm'
    },
    {
        id: 'dnaEstrutura',
        title: 'Dupla Hélice',
        sub: 'Fitas complementares A-T e C-G',
        type: 'dna',
        x: 31,
        y: 38,
        description: 'Duas cadeias de polinucleotídeos enroladas em hélice. As bases se pareiam por pontes de hidrogênio: Adenina-Timina (2 pontes) e Citosina-Guanina (3 pontes), garantindo a complementaridade das fitas.',
        link: 'https://brasilescola.uol.com.br/biologia/dna.htm'
    },
    {
        id: 'dnaReplicacao',
        title: 'Replicação',
        sub: 'Duplicação semiconservativa',
        type: 'dna',
        x: 36,
        y: 38,
        description: 'Processo de duplicação do DNA: a dupla hélice se abre e cada fita serve de molde para formar uma nova fita complementar. Ocorre antes da divisão celular.',
        link: 'https://brasilescola.uol.com.br/biologia/replicacao-dna.htm'
    },
    {
        id: 'dnaFuncao',
        title: 'Função do DNA',
        sub: 'Armazenar informação genética',
        type: 'dna',
        x: 41,
        y: 38,
        description: 'O DNA guarda e transmite a informação genética, determinando as características hereditárias e fornecendo as instruções para a síntese de proteínas.',
        link: 'https://brasilescola.uol.com.br/biologia/dna.htm'
    },
    {
        id: 'dnaLocalizacao',
        title: 'Localização',
        sub: 'Núcleo, mitocôndrias e cloroplastos',
        type: 'dna',
        x: 35,
        y: 60,
        description: 'Em eucariontes, o DNA está no núcleo (cromossomos), nas mitocôndrias e, em plantas, nos cloroplastos. Em procariontes, fica disperso no citoplasma.',
        link: 'https://brasilescola.uol.com.br/biologia/dna.htm'
    },

    // ------------------------------------------------------------
    // 1.4 GRUPO RNA - ÁCIDO RIBONUCLEICO (COLUNA 3)
    // Tipos de RNA e sua função na síntese de proteínas.
    // ------------------------------------------------------------
    {
        id: 'rna',
        title: 'RNA',
        sub: 'Ribonucleico · fita simples',
        type: 'rna',
        x: 62,
        y: 15,
        description: 'O RNA é a molécula responsável pela síntese de proteínas. Possui fita simples, açúcar ribose e as bases Adenina-Uracila (A-U) e Citosina-Guanina (C-G).',
        link: 'https://brasilescola.uol.com.br/biologia/rna.htm'
    },
    {
        id: 'mrna',
        title: 'RNA mensageiro',
        sub: 'Carrega a informação (mRNA)',
        type: 'rna',
        x: 57,
        y: 38,
        description: 'O mRNA é produzido no núcleo a partir do DNA (transcrição) e leva a mensagem genética até os ribossomos, onde serve de molde para a síntese de proteínas (tradução).',
        link: 'https://brasilescola.uol.com.br/biologia/rna.htm'
    },
    {
        id: 'trna',
        title: 'RNA transportador',
        sub: 'Leva os aminoácidos (tRNA)',
        type: 'rna',
        x: 62,
        y: 38,
        description: 'O tRNA carrega os aminoácidos até o ribossomo. Possui um anticódon que reconhece o códon do mRNA, garantindo a sequência correta de aminoácidos na proteína.',
        link: 'https://brasilescola.uol.com.br/biologia/rna.htm'
    },
    {
        id: 'rrna',
        title: 'RNA ribossômico',
        sub: 'Composição dos ribossomos (rRNA)',
        type: 'rna',
        x: 67,
        y: 38,
        description: 'O rRNA forma os ribossomos, junto com proteínas, onde ocorre a síntese de proteínas. Participa da formação das ligações peptídicas entre aminoácidos.',
        link: 'https://brasilescola.uol.com.br/biologia/rna.htm'
    },
    {
        id: 'rnaFuncao',
        title: 'Função: Síntese de Proteínas',
        sub: 'Transcrição + tradução',
        type: 'rna',
        x: 62,
        y: 60,
        description: 'O RNA realiza a síntese de proteínas em duas etapas: transcrição (DNA → mRNA) e tradução (mRNA → proteína nos ribossomos).',
        link: 'https://brasilescola.uol.com.br/biologia/rna.htm'
    },

    // ------------------------------------------------------------
    // 1.5 GRUPO PROCESSOS - TRANSCRIÇÃO E TRADUÇÃO (COLUNA 4)
    // Fluxo da informação genética (expressão gênica).
    // ------------------------------------------------------------
    {
        id: 'transcricao',
        title: 'Transcrição',
        sub: 'DNA → RNA · ocorre no núcleo',
        type: 'process',
        x: 50,
        y: 78,
        description: 'Etapa da síntese proteica em que a enzima RNA polimerase usa o DNA como molde para produzir o RNA mensageiro (mRNA). Ocorre no núcleo da célula.',
        link: 'https://brasilescola.uol.com.br/biologia/transcricao.htm'
    },
    {
        id: 'traducao',
        title: 'Tradução',
        sub: 'RNA → Proteína · ocorre no ribossomo',
        type: 'process',
        x: 60,
        y: 78,
        description: 'Etapa em que o mRNA é lido em trincas de bases (códons) e os aminoácidos são unidos formando a proteína. Ocorre nos ribossomos, no citoplasma.',
        link: 'https://brasilescola.uol.com.br/biologia/sintese-proteica.htm'
    },

    // ------------------------------------------------------------
    // 1.6 GRUPO PROTEÍNAS E DOGMA CENTRAL (COLUNA 5)
    // Resultado final da expressão gênica.
    // ------------------------------------------------------------
    {
        id: 'proteina',
        title: 'Proteínas',
        sub: 'Produto da expressão gênica',
        type: 'sub',
        x: 72,
        y: 78,
        description: 'Moléculas formadas por aminoácidos. Exercem funções estruturais e funcionais: enzimas, anticorpos, hormônios, transporte, etc. São o resultado final do fluxo DNA → RNA → Proteína.',
        link: 'https://brasilescola.uol.com.br/biologia/proteinas.htm'
    },
    {
        id: 'dogma',
        title: 'Dogma Central',
        sub: 'DNA → RNA → Proteína',
        type: 'sub',
        x: 88,
        y: 40,
        description: 'O dogma central da biologia molecular descreve o fluxo da informação genética: o DNA é transcrito em RNA, que por sua vez é traduzido em proteínas.',
        link: 'https://brasilescola.uol.com.br/biologia/acidos-nucleicos.htm'
    },

    // ------------------------------------------------------------
    // 1.7 GRUPO FUNÇÕES - RESUMO DAS FUNÇÕES DOS ÁCIDOS NUCLEICOS
    // ------------------------------------------------------------
    {
        id: 'funcoes',
        title: 'Funções',
        sub: 'Armazenar, transmitir e sintetizar',
        type: 'sub',
        x: 88,
        y: 15,
        description: 'Principais funções dos ácidos nucleicos: o DNA armazena e transmite a informação genética; o RNA participa da síntese de proteínas. Ambos são essenciais para a vida.',
        link: 'https://brasilescola.uol.com.br/biologia/acidos-nucleicos.htm'
    }
    ,
    // Novos nós: processos e doenças hereditárias
    {
        id: 'reparo_dna',
        title: 'Reparo de DNA',
        sub: 'Mecanismos de correção',
        type: 'process',
        x: 45,
        y: 25,
        description: 'Sistemas celulares que corrigem lesões no DNA, como reparo por excisão de bases e reparo por excisão de nucleotídeos.',
           link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'recombinacao',
        title: 'Recombinação',
        sub: 'Troca de material genético',
        type: 'process',
        x: 50,
        y: 35,
        description: 'Crossing-over e outros mecanismos que geram variabilidade genética e rearranjos cromossômicos.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'mutacao',
        title: 'Mutações',
        sub: 'Alteração de sequência',
        type: 'process',
        x: 60,
        y: 35,
        description: 'Substituições, inserções e deleções na sequência de nucleotídeos que podem alterar proteínas e funções celulares.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'doencas',
        title: 'Doenças Genéticas',
        sub: 'Impacto das mutações',
        type: 'sub',
        x: 40,
        y: 60,
        description: 'Alterações genéticas podem causar doenças hereditárias como anemia falciforme, fibrose cística e distrofias.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'exemplos_doencas',
        title: 'Exemplos de Doenças',
        sub: 'Fibrose cística, Anemia falciforme',
        type: 'sub',
        x: 55,
        y: 60,
        description: 'Doenças causadas por diferentes tipos de mutações: pontuais, deleções ou relacionadas ao cromossomo sexual.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'epigenetica',
        title: 'Epigenética',
        sub: 'Regulação sem mutação',
        type: 'process',
        x: 50,
        y: 50,
        description: 'Modificações como metilação do DNA e alteração de histonas que regulam a expressão gênica sem alterar a sequência.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'padroes_heranca',
        title: 'Padrões de Herança',
        sub: 'Autossômica / Ligada ao X / Mitocondrial',
        type: 'sub',
        x: 80,
        y: 50,
        description: 'Classificação das formas de transmissão genética: autossômica dominante/recessiva, ligada ao X e herança mitocondrial.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'mendeliana',
        title: 'Herança Mendeliana',
        sub: 'Dominância e segregação',
        type: 'sub',
        x: 70,
        y: 50,
        description: 'Princípios básicos da hereditariedade descritos por Mendel: segregação de alelos e dominância/recessividade.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'diagnostico_genetico',
        title: 'Diagnóstico Genético',
        sub: 'Testes moleculares',
        type: 'process',
        x: 60,
        y: 70,
        description: 'Ferramentas como PCR e sequenciamento usadas para identificar variantes patogênicas e orientar o manejo clínico.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'terapia_genica',
        title: 'Terapia Gênica',
        sub: 'Edições e tratamentos',
        type: 'process',
        x: 85,
        y: 75,
        description: 'Abordagens como CRISPR e vetores virais que visam corrigir ou atenuar defeitos genéticos em pacientes.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },

    // Hierarquia: Informação → Genes → Cromossomos → Genoma
    {
        id: 'informacao_genetica',
        title: 'Informação Genética',
        sub: 'Código contido no DNA',
        type: 'sub',
        x: 36,
        y: 50,
        description: 'A sequência de nucleotídeos que codifica genes e determina características hereditárias.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'genes',
        title: 'Genes',
        sub: 'Unidades funcionais',
        type: 'sub',
        x: 30,
        y: 54,
        description: 'Segmentos de DNA que contêm instruções para sintetizar proteínas ou RNAs funcionais.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'cromossomos',
        title: 'Cromossomos',
        sub: 'Estruturas organizadas',
        type: 'sub',
        x: 30,
        y: 66,
        description: 'Moléculas de DNA associadas a proteínas que compactam e organizam o material genético nas células.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'genoma',
        title: 'Genoma',
        sub: 'Conjunto completo de genes',
        type: 'sub',
        x: 30,
        y: 78,
        description: 'Totalidade do material genético de um organismo, incluindo cromossomos e DNA extra-nuclear quando presente.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },

    // Características / Funcionamento → proteínas → fenótipo
    {
        id: 'caracteristicas_celulares',
        title: 'Características Celulares',
        sub: 'Fenótipos celulares',
        type: 'sub',
        x: 56,
        y: 92,
        description: 'Traços das células determinados pelo conjunto de proteínas e regulação gênica.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'funcionamento_organismo',
        title: 'Funcionamento do Organismo',
        sub: 'Sistemas e processos',
        type: 'sub',
        x: 72,
        y: 92,
        description: 'Conjunto de processos coordenados que mantêm a homeostase e as funções vitais.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },

    // Mutações: consequences
    {
        id: 'mutacao_benefica_neutra',
        title: 'Benéficas / Neutras',
        sub: 'Efeitos não prejudiciais',
        type: 'sub',
        x: 48,
        y: 110,
        description: 'Algumas mutações não afetam a função ou conferem vantagem adaptativa.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'mutacao_prejudicial',
        title: 'Prejudiciais',
        sub: 'Efeitos deletérios',
        type: 'sub',
        x: 64,
        y: 110,
        description: 'Mutações que alteram proteínas ou processos celulares e podem causar doenças genéticas.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },

    // Tipos de doenças genéticas
    {
        id: 'monogenicas',
        title: 'Monogênicas',
        sub: 'Uma variante causa',
        type: 'sub',
        x: 56,
        y: 126,
        description: 'Doenças causadas por mutações em um único gene, frequentemente com padrão mendeliano.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'cromossomicas',
        title: 'Cromossômicas',
        sub: 'Alterações no número/estrutura',
        type: 'sub',
        x: 66,
        y: 126,
        description: 'Trissomias, deleções e rearranjos cromossômicos que produzem síndromes e alterações fenotípicas.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'multifatoriais',
        title: 'Multifatoriais',
        sub: 'Genes + Ambiente',
        type: 'sub',
        x: 76,
        y: 126,
        description: 'Doenças que resultam da interação entre múltiplos genes e fatores ambientais.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'sindrome_down',
        title: 'Ex.: Síndrome de Down',
        sub: 'Trissomia do cromossomo 21',
        type: 'sub',
        x: 66,
        y: 140,
        description: 'Exemplo de doença cromossômica causada por uma cópia extra do cromossomo 21.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },

    // Micro-organismos and infection
    {
        id: 'micro_organismos',
        title: 'Micro-organismos',
        sub: 'Vírus, Bactérias, Outros',
        type: 'sub',
        x: 12,
        y: 150,
        description: 'Organismos microscópicos que podem infectar células e causar doenças.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'virus',
        title: 'Vírus',
        sub: 'Material genético: DNA ou RNA',
        type: 'sub',
        x: 6,
        y: 168,
        description: 'Agentes infecciosos com DNA ou RNA que dependem da célula hospedeira para replicação.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'bacterias',
        title: 'Bactérias',
        sub: 'Organismos procariontes',
        type: 'sub',
        x: 12,
        y: 180,
        description: 'Organismos unicelulares que podem ser patogênicos ou benéficos, com genoma próprio.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'outros_micro',
        title: 'Outros',
        sub: 'Fungos, Protistas',
        type: 'sub',
        x: 18,
        y: 180,
        description: 'Diversos microrganismos que podem interagir com seres vivos e causar infecções.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },

    // Infecção flow
    {
        id: 'material_genetico',
        title: 'Material Genético (Vírus)',
        sub: 'DNA ou RNA viral',
        type: 'sub',
        x: 6,
        y: 198,
        description: 'Vírus podem carregar DNA ou RNA que é introduzido na célula hospedeira durante a infecção.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'infeccao_celular',
        title: 'Infecção Celular',
        sub: 'Entrada e replicação do agente',
        type: 'process',
        x: 30,
        y: 200,
        description: 'Processo de entrada do agente na célula hospedeira seguido de replicação do material genético viral.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'replicacao_virus',
        title: 'Replicação do Vírus',
        sub: 'Produção de novos vírus',
        type: 'process',
        x: 30,
        y: 220,
        description: 'Uso da maquinaria celular pelo vírus para produzir proteínas virais e montar novos vírions.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'doenca_infecciosa',
        title: 'Doença Infecciosa',
        sub: 'Consequência da replicação',
        type: 'sub',
        x: 30,
        y: 240,
        description: 'Condição patológica resultante da replicação viral/bacteriana e resposta do hospedeiro.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'sistema_imune',
        title: 'Sistema Imune',
        sub: 'Resposta ao patógeno',
        type: 'sub',
        x: 62,
        y: 220,
        description: 'Conjunto de células e moléculas que detectam e eliminam infecções, com respostas inata e adaptativa.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'resposta_inata',
        title: 'Resposta Inata',
        sub: 'Defesa imediata',
        type: 'sub',
        x: 52,
        y: 240,
        description: 'Barreiras e células que respondem rapidamente a patógenos sem especificidade, como fagócitos e complemento.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'resposta_adaptativa',
        title: 'Resposta Adaptativa',
        sub: 'Específica e memória',
        type: 'sub',
        x: 72,
        y: 240,
        description: 'Resposta mediada por linfócitos B e T que gera anticorpos e células de memória para proteção a longo prazo.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'linfocitos_b',
        title: 'Linfócitos B',
        sub: 'Produzem anticorpos',
        type: 'sub',
        x: 66,
        y: 260,
        description: 'Células que produzem anticorpos específicos contra antígenos e participam da imunidade humoral.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'linfocitos_t',
        title: 'Linfócitos T',
        sub: 'Eliminam células infectadas',
        type: 'sub',
        x: 78,
        y: 260,
        description: 'Células que reconhecem e destroem células infectadas e auxiliam na coordenação da resposta imune.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'anticorpos_map',
        title: 'Anticorpos',
        sub: 'Proteínas de defesa',
        type: 'sub',
        x: 66,
        y: 280,
        description: 'Proteínas produzidas pelos linfócitos B que reconhecem antígenos e ajudam na neutralização de patógenos.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'celulas_memoria_map',
        title: 'Células de Memória',
        sub: 'Protegem a longo prazo',
        type: 'sub',
        x: 78,
        y: 280,
        description: 'Células geradas após a infecção ou vacinação que respondem rapidamente a novas exposições ao patógeno.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'imunidade',
        title: 'Imunidade',
        sub: 'Proteção contra doenças',
        type: 'sub',
        x: 72,
        y: 300,
        description: 'Estado de proteção conferido por respostas imunes e vacinas, reduzindo risco e severidade de infecções.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'vacinas_map',
        title: 'Vacinas',
        sub: 'Prevenção ativa',
        type: 'process',
        x: 72,
        y: 320,
        description: 'Preparações que estimulam o sistema imune a gerar memória e proteção contra agentes patogênicos.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'vacina_atenuada',
        title: 'Atenuadas',
        sub: 'Vírus enfraquecido',
        type: 'sub',
        x: 68,
        y: 340,
        description: 'Vacinas contendo formas atenuadas do patógeno que induzem resposta imune forte.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'vacina_inativada',
        title: 'Inativadas',
        sub: 'Patógeno morto',
        type: 'sub',
        x: 84,
        y: 340,
        description: 'Vacinas com agentes inativados que não podem replicar, mas estimulam resposta imune.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'vacina_subunidade',
        title: 'Subunidades',
        sub: 'Proteínas purificadas',
        type: 'sub',
        x: 100,
        y: 340,
        description: 'Vacinas que contêm partes do patógeno (proteínas/antígenos) capazes de induzir resposta imune.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'novas_tecnologias',
        title: 'Novas Tecnologias',
        sub: 'mRNA, vetores, recombinantes',
        type: 'process',
        x: 92,
        y: 360,
        description: 'Abordagens modernas em vacinologia e biotecnologia, incluindo vacinas de mRNA e vetores virais.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    },
    {
        id: 'antigeno',
        title: 'Antígeno',
        sub: 'Parte reconhecida pelo sistema imune',
        type: 'sub',
        x: 92,
        y: 380,
        description: 'Molécula que desencadeia resposta imune; alvo de anticorpos e vacinas.',
        link: 'https://brasilescola.uol.com.br/biologia/'
    }
];
// ------------------------------------------------------------
// 2. MAPEAMENTO DAS CONEXÕES ENTRE OS NÓS
// Cada par [pai, filho] representa uma seta no fluxograma.
// As conexões foram organizadas para descerem em colunas,
// evitando o cruzamento (entrelaçamento) das linhas.
// ------------------------------------------------------------

const connections = [
    // Ligações do tema central (o root desce para cada coluna)
    // formato: [origem, destino, verbo de ligação]
    ['root', 'nucleotideos', 'formado por'],
    ['root', 'dna', 'inclui'],
    ['root', 'rna', 'inclui'],
    ['root', 'funcoes', 'desempenha'],

    // Ligações do grupo Nucleotídeos (coluna 1)
    ['nucleotideos', 'fosfato', 'contém'],
    ['nucleotideos', 'pentose', 'contém'],
    ['nucleotideos', 'basesNitro', 'contém'],
    ['basesNitro', 'purinas', 'divide-se em'],
    ['basesNitro', 'pirimidinas', 'divide-se em'],

    // Ligações do grupo DNA (coluna 2)
    ['dna', 'dnaEstrutura', 'possui'],
    ['dna', 'dnaReplicacao', 'sofre'],
    ['dna', 'dnaFuncao', 'exerce'],
    ['dna', 'dnaLocalizacao', 'encontra-se em'],
    ['dnaFuncao', 'transcricao', 'inicia'],

    // Ligações do grupo RNA (coluna 3)
    ['rna', 'mrna', 'produz'],
    ['rna', 'trna', 'produz'],
    ['rna', 'rrna', 'produz'],
    ['rna', 'rnaFuncao', 'realiza'],
    ['rnaFuncao', 'transcricao', 'depende de'],
    ['rnaFuncao', 'traducao', 'depende de'],

    // Ligações dos processos de expressão gênica (coluna 4)
    ['transcricao', 'mrna', 'gera'],
    ['traducao', 'proteina', 'sintetiza'],

    // Ligações finais (coluna 5)
    ['funcoes', 'dogma', 'resume no'],
    ['dogma', 'proteina', 'resulta em']
    ,
    // Conexões adicionais: processos → doenças / herança / diagnóstico / terapia
    ['dna', 'reparo_dna', 'sofre'],
    ['dna', 'recombinacao', 'pode gerar'],
    ['dna', 'mutacao', 'pode levar a'],
    ['mutacao', 'doencas', 'pode causar'],
    ['doencas', 'exemplos_doencas', 'inclui'],
    ['doencas', 'padroes_heranca', 'transmissão via'],
    ['transcricao', 'epigenetica', 'é regulada por'],
    ['padroes_heranca', 'mendeliana', 'exemplifica'],
    ['diagnostico_genetico', 'doencas', 'detecta'],
    ['terapia_genica', 'doencas', 'visa tratar']
    // Fluxo de informação genética
    ,['dna', 'informacao_genetica', 'contém']
    ,['informacao_genetica', 'genes', 'organiza']
    ,['genes', 'cromossomos', 'localizado em']
    ,['cromossomos', 'genoma', 'compõe']
    ,['genes', 'transcricao', 'é transcrito em']

    // Proteínas → características / funcionamento
    ,['proteina', 'caracteristicas_celulares', 'define']
    ,['proteina', 'funcionamento_organismo', 'sustenta']

    // Mutações → consequências
    ,['mutacao', 'mutacao_benefica_neutra', 'pode ser']
    ,['mutacao', 'mutacao_prejudicial', 'pode ser']
    ,['mutacao_prejudicial', 'doencas', 'pode causar']

    // Tipos de doenças
    ,['doencas', 'monogenicas', 'inclui']
    ,['doencas', 'cromossomicas', 'inclui']
    ,['doencas', 'multifatoriais', 'inclui']
    ,['monogenicas', 'exemplos_doencas', 'ex.:']
    ,['cromossomicas', 'sindrome_down', 'ex.:']

    // Micro-organismos e infecção
    ,['micro_organismos', 'virus', 'inclui']
    ,['virus', 'material_genetico', 'contém']
    ,['virus', 'infeccao_celular', 'pode causar']
    ,['infeccao_celular', 'replicacao_virus', 'leva a']
    ,['replicacao_virus', 'doenca_infecciosa', 'pode causar']
    ,['doenca_infecciosa', 'sistema_imune', 'estimula']

    // Micro-organismos detalhes
    ,['micro_organismos', 'bacterias', 'inclui']
    ,['micro_organismos', 'outros_micro', 'inclui']
    ,['bacterias', 'infeccao_celular', 'pode causar']
    ,['outros_micro', 'infeccao_celular', 'pode causar']

    // Reparo e recombinação relacionados a variação/mutações
    ,['reparo_dna', 'mutacao_prejudicial', 'previne']
    ,['recombinacao', 'mutacao', 'pode gerar']

    // Vacinas promovem imunidade
    ,['vacinas_map', 'imunidade', 'promove']

    // Sistema imune e vacinas
    ,['sistema_imune', 'resposta_inata', 'inclui']
    ,['sistema_imune', 'resposta_adaptativa', 'inclui']
    ,['resposta_adaptativa', 'linfocitos_b', 'envolve']
    ,['resposta_adaptativa', 'linfocitos_t', 'envolve']
    ,['linfocitos_b', 'anticorpos_map', 'produz']
    ,['linfocitos_b', 'celulas_memoria_map', 'gera']
    ,['anticorpos_map', 'imunidade', 'contribui']
    ,['celulas_memoria_map', 'imunidade', 'contribui']
    ,['vacinas_map', 'vacina_atenuada', 'tipo']
    ,['vacinas_map', 'vacina_inativada', 'tipo']
    ,['vacinas_map', 'vacina_subunidade', 'tipo']
    ,['vacinas_map', 'novas_tecnologias', 'inclui']
    ,['novas_tecnologias', 'antigeno', 'apresenta']
    ,['antigeno', 'linfocitos_b', 'ativa']
    // Integração do bloco de micro-organismos ao mapa principal
    ,['root', 'micro_organismos', 'relaciona-se com']
    ,['micro_organismos', 'doenca_infecciosa', 'pode causar']
];
// ------------------------------------------------------------
// 3. REFERÊNCIAS AOS ELEMENTOS DO DOM
// ------------------------------------------------------------
const mapWrapper = document.getElementById('mapWrapper'); // área de visualização com scroll
const mapContainer = document.getElementById('mapContainer'); // contêiner do mapa (dimensões base)
const mapContent = document.getElementById('mapContent'); // conteúdo interno escalável
const modal = document.getElementById('modal'); // modal de detalhes
const modalTitle = document.getElementById('modalTitle'); // título do modal
const modalText = document.getElementById('modalText'); // texto do modal
const modalLink = document.getElementById('modalLink'); // link do modal
const modalClose = document.getElementById('modalClose'); // botão fechar modal
const searchInput = document.getElementById('searchInput'); // campo de busca
const darkModeBtn = document.getElementById('darkModeBtn'); // botão modo escuro
const fullscreenBtn = document.getElementById('fullscreenBtn'); // botão tela cheia
// Dimensões base do mapa (em pixels)
// Aumentadas para dar MAIS ESPAÇAMENTO entre os cards (nós) do fluxograma
// Aumentei as dimensões base do mapa para melhorar visualização
// (mais espaço para distribuir os cartões e conexões)
const BASE_WIDTH = 15000; // largura do mapa para maior folga entre colunas de nós
const BASE_HEIGHT = 9000; // altura maior para separar os cards e melhorar o fluxo visual
// Variáveis de estado do mapa
let scale = 1; // escala atual do zoom
let nodes = []; // lista dos elementos DOM dos nós
let isFullscreen = false; // estado da tela cheia do mapa
// Escalas de zoom permitidas (limites delimitados do zoom)
// MIN_SCALE: o mapa nunca fica menor que a área de visualização (evita o
//            mapa "vazar"/ficar menor que o contêiner, gerando áreas vazias)
// MAX_SCALE: impede aproximar demais (limite máximo de ampliação permitido)
const MIN_SCALE = 0.05; // zoom mínimo (permite o mapa inteiro caber na tela)
const MAX_SCALE = 4;   // zoom máximo (aproximação máxima permitida)

// Corrige a posição do scroll para que o mapa nunca fique menor que o
// contêiner (sem "vazar" para fora do site) e sem sobrar espaço em branco.
function clampScroll() {
    const maxScrollLeft = Math.max(0, mapContainer.clientWidth - mapWrapper.clientWidth);
    const maxScrollTop = Math.max(0, mapContainer.clientHeight - mapWrapper.clientHeight);
    mapWrapper.scrollLeft = Math.max(0, Math.min(mapWrapper.scrollLeft, maxScrollLeft));
    mapWrapper.scrollTop = Math.max(0, Math.min(mapWrapper.scrollTop, maxScrollTop));
}

// Garante que a escala mínima faça o mapa cobrir toda a área visível
function getMinScale() {
    return Math.min(
        mapWrapper.clientWidth / BASE_WIDTH,
        mapWrapper.clientHeight / BASE_HEIGHT
    );
}

// Centro do viewport (usado para manter o mapa "acompanhando" o zoom)
let viewportCenterStartX = 0;
let viewportCenterStartY = 0;
// ------------------------------------------------------------
// 4. CRIAÇÃO DO MAPA CONCEITUAL (nós + conexões)
// ------------------------------------------------------------
// ======================================================
// EXPANSÃO DO MAPA CONCEITUAL — DNA → RNA → PROTEÍNAS
// Doenças, Vírus, Vacinas, Biotecnologia e CRISPR
// Cole este bloco no final do seu vsfd.js
// ======================================================

const mapaExpandido = {
  nodes: [
    // Centro
    { id: 'acidos', label: 'Ácidos Nucleicos', type: 'root', x: 1200, y: 120 },

    // DNA
    { id: 'dna', label: 'DNA', type: 'dna', x: 600, y: 300 },
    { id: 'gene', label: 'Gene', type: 'sub', x: 420, y: 470 },
    { id: 'replicacao', label: 'Replicação', type: 'process', x: 780, y: 470 },
    { id: 'exp', label: 'Expressão Gênica', type: 'process', x: 250, y: 650 },
    { id: 'epi', label: 'Epigenética', type: 'sub', x: 430, y: 830 },

    // RNA
    { id: 'rna', label: 'RNA', type: 'rna', x: 1200, y: 300 },
    { id: 'transcricao', label: 'Transcrição', type: 'process', x: 1040, y: 470 },
    { id: 'mrna', label: 'mRNA', type: 'rna', x: 1200, y: 620 },
    { id: 'trna', label: 'tRNA', type: 'rna', x: 1380, y: 620 },
    { id: 'rrna', label: 'rRNA', type: 'rna', x: 1560, y: 620 },
    { id: 'processamento', label: 'Processamento do RNA', type: 'process', x: 1040, y: 790 },

    // Proteínas
    { id: 'traducao', label: 'Tradução', type: 'process', x: 1380, y: 790 },
    { id: 'proteina', label: 'Proteína', type: 'sub', x: 1560, y: 980 },
    { id: 'enzimas', label: 'Enzimas', type: 'sub', x: 1760, y: 1140 },
    { id: 'hormonios', label: 'Hormônios', type: 'sub', x: 1560, y: 1220 },
    { id: 'anticorpos', label: 'Anticorpos', type: 'sub', x: 1360, y: 1140 },
    { id: 'estrutura', label: 'Estrutura', type: 'sub', x: 1180, y: 1220 },
    { id: 'fenotipo', label: 'Fenótipo', type: 'sub', x: 1560, y: 1380 },

    // Mutações e doenças
    { id: 'mutacao', label: 'Mutações', type: 'process', x: 640, y: 1040 },
    { id: 'doencas', label: 'Doenças Genéticas', type: 'sub', x: 420, y: 1220 },
    { id: 'anemia', label: 'Anemia Falciforme', type: 'sub', x: 240, y: 1380 },
    { id: 'fibrose', label: 'Fibrose Cística', type: 'sub', x: 420, y: 1460 },
    { id: 'distrofia', label: 'Distrofia Muscular', type: 'sub', x: 620, y: 1380 },
    { id: 'hemofilia', label: 'Hemofilia', type: 'sub', x: 760, y: 1460 },
    { id: 'cancer', label: 'Câncer', type: 'sub', x: 820, y: 1220 },
    { id: 'p53', label: 'Genes p53 / Proto-oncogenes', type: 'sub', x: 980, y: 1380 },

    // Vírus
    { id: 'virus', label: 'Vírus', type: 'sub', x: 1980, y: 470 },
    { id: 'virusrna', label: 'Vírus de RNA', type: 'sub', x: 2160, y: 650 },
    { id: 'sars', label: 'SARS-CoV-2', type: 'sub', x: 2340, y: 820 },

    // Vacinas
    { id: 'vacinas', label: 'Vacinas', type: 'process', x: 2160, y: 980 },
    { id: 'mrnavac', label: 'Vacina de mRNA', type: 'process', x: 2360, y: 1160 },
    { id: 'imune', label: 'Sistema Imunológico', type: 'sub', x: 2160, y: 1340 },
    { id: 'linfb', label: 'Linfócitos B', type: 'sub', x: 1980, y: 1520 },
    { id: 'linft', label: 'Linfócitos T', type: 'sub', x: 2160, y: 1600 },
    { id: 'memoria', label: 'Memória Imunológica', type: 'sub', x: 2360, y: 1520 },

    // Biotecnologia
    { id: 'bio', label: 'Biotecnologia', type: 'process', x: 1200, y: 1560 },
    { id: 'crispr', label: 'CRISPR-Cas9', type: 'process', x: 980, y: 1740 },
    { id: 'terapia', label: 'Terapia Gênica', type: 'process', x: 1200, y: 1880 },
    { id: 'ogm', label: 'OGMs', type: 'sub', x: 1420, y: 1740 },
    { id: 'insulina', label: 'Insulina Recombinante', type: 'sub', x: 1600, y: 1880 }
  ],

  edges: [
    ['acidos', 'dna'],
    ['acidos', 'rna'],

    // DNA
    ['dna', 'gene'],
    ['dna', 'replicacao'],
    ['dna', 'exp'],
    ['exp', 'epi'],
    ['dna', 'mutacao'],

    // RNA
    ['dna', 'transcricao'],
    ['transcricao', 'mrna'],
    ['mrna', 'processamento'],
    ['processamento', 'traducao'],
    ['trna', 'traducao'],
    ['rrna', 'traducao'],
    ['rna', 'mrna'],
    ['rna', 'trna'],
    ['rna', 'rrna'],

    // Proteínas
    ['traducao', 'proteina'],
    ['proteina', 'enzimas'],
    ['proteina', 'hormonios'],
    ['proteina', 'anticorpos'],
    ['proteina', 'estrutura'],
    ['proteina', 'fenotipo'],

    // Doenças
    ['mutacao', 'doencas'],
    ['doencas', 'anemia'],
    ['doencas', 'fibrose'],
    ['doencas', 'distrofia'],
    ['doencas', 'hemofilia'],
    ['mutacao', 'cancer'],
    ['cancer', 'p53'],

    // Vírus
    ['rna', 'virus'],
    ['virus', 'virusrna'],
    ['virusrna', 'sars'],
    ['virusrna', 'vacinas'],

    // Vacinas
    ['vacinas', 'mrnavac'],
    ['mrnavac', 'imune'],
    ['imune', 'linfb'],
    ['imune', 'linft'],
    ['imune', 'memoria'],
    ['anticorpos', 'imune'],

    // Biotecnologia
    ['proteina', 'bio'],
    ['bio', 'crispr'],
    ['bio', 'terapia'],
    ['bio', 'ogm'],
    ['bio', 'insulina'],
    ['crispr', 'terapia']


  ]
};

// ======================================================
// TEXTOS DOS MODAIS (detalhes ao clicar nos nós)
// ======================================================

const detalhesExpandido = {
  gene: {
    title: 'Gene',
    text: 'Segmento do DNA que contém a informação necessária para produzir uma proteína ou um RNA funcional.'
  },
  replicacao: {
    title: 'Replicação do DNA',
    text: 'O DNA é duplicado antes da divisão celular. A helicase separa as fitas, a DNA polimerase adiciona nucleotídeos e a ligase une os fragmentos da nova fita.'
  },
  exp: {
    title: 'Expressão Gênica',
    text: 'Processo de ativação ou inibição de genes. Determina quais proteínas serão produzidas em cada tipo celular.'
  },
  epi: {
    title: 'Epigenética',
    text: 'Alterações na expressão dos genes sem modificar a sequência do DNA, como metilação do DNA e modificações em histonas.'
  },
  transcricao: {
    title: 'Transcrição',
    text: 'A RNA polimerase lê uma fita do DNA e produz um RNA mensageiro (mRNA) complementar.'
  },
  processamento: {
    title: 'Processamento do RNA',
    text: 'Inclui adição do CAP 5’, cauda poli-A e remoção de íntrons por splicing antes do mRNA sair do núcleo.'
  },
  traducao: {
    title: 'Tradução',
    text: 'O ribossomo lê os códons do mRNA. O tRNA entrega aminoácidos, formando uma cadeia polipeptídica que dará origem a uma proteína.'
  },
  proteina: {
    title: 'Proteínas',
    text: 'Moléculas responsáveis por praticamente todas as funções celulares: catálise, transporte, estrutura, movimento, sinalização e defesa.'
  },
  mutacao: {
    title: 'Mutações',
    text: 'Alterações na sequência de nucleotídeos do DNA. Podem ser substituições, inserções ou deleções e alterar a proteína produzida.'
  },
  doencas: {
    title: 'Doenças Genéticas',
    text: 'Resultam de mutações em genes específicos, como anemia falciforme, fibrose cística, distrofia muscular e hemofilia.'
  },
  cancer: {
    title: 'Câncer',
    text: 'Doença causada pelo acúmulo de mutações em genes que controlam crescimento, divisão celular e reparo do DNA.'
  },
  virusrna: {
    title: 'Vírus de RNA',
    text: 'Utilizam RNA como material genético e dependem da maquinaria da célula hospedeira para produzir proteínas virais.'
  },
  vacinas: {
    title: 'Vacinas',
    text: 'Estimulam o sistema imunológico a produzir anticorpos e células de memória, prevenindo doenças infecciosas.'
  },
  mrnavac: {
    title: 'Vacina de mRNA',
    text: 'O mRNA da vacina entra na célula, é traduzido em proteína viral e desencadeia resposta imune, sem alterar o DNA da pessoa.'
  },
  imune: {
    title: 'Sistema Imunológico',
    text: 'Linfócitos B produzem anticorpos, linfócitos T eliminam células infectadas e células de memória garantem resposta mais rápida no futuro.'
  },
  bio: {
    title: 'Biotecnologia',
    text: 'Aplicação do DNA e do RNA em vacinas, produção de insulina recombinante, terapia gênica, organismos geneticamente modificados e diagnóstico molecular.'
  },
  crispr: {
    title: 'CRISPR-Cas9',
    text: 'Ferramenta de edição genética que permite cortar e modificar genes específicos, sendo utilizada em pesquisa e terapias experimentais.'
  },
  terapia: {
    title: 'Terapia Gênica',
    text: 'Introdução, remoção ou correção de genes para tratar doenças causadas por alterações genéticas.'
  },
  ogms: {
    title: 'OGMs',
    text: 'Organismos Geneticamente Modificados (OGMs) têm genes alterados para conferir características desejáveis, como resistência a pragas ou produção de medicamentos.'
  } 
    ,
    reparo_dna: {
        title: 'Reparo de DNA',
        text: 'Conjunto de mecanismos celulares que identificam e corrigem quebras ou alterações na molécula de DNA, mantendo a integridade genômica.'
    },
    recombinacao: {
        title: 'Recombinação',
        text: 'Processos que promovem a troca ou reorganização de fragmentos de DNA entre cromátides, contribuindo para variabilidade genética e reparo.'
    },
    mutacao: {
        title: 'Mutações',
        text: 'Alterações na sequência de nucleotídeos que podem ocorrer espontaneamente ou por agentes mutagênicos e afetar a estrutura e função de proteínas.'
    },
    doencas: {
        title: 'Doenças Genéticas',
        text: 'Condições causadas por alterações em genes ou cromossomos, que podem ser herdadas ou surgir por mutações de novo.'
    },
    exemplos_doencas: {
        title: 'Exemplos de Doenças',
        text: 'Exemplos incluem fibrose cística (deleção), anemia falciforme (substituição pontual) e distrofias musculares (deleções/alterações maiores).'
    },
    epigenetica: {
        title: 'Epigenética',
        text: 'Mecanismos como metilação do DNA e modificações de histonas alteram a expressão gênica sem mudar a sequência de nucleotídeos.'
    },
    padroes_heranca: {
        title: 'Padrões de Herança',
        text: 'Classificações que descrevem como características e doenças são transmitidas: autossômica dominante/recessiva, ligada ao X e mitocondrial.'
    },
    mendeliana: {
        title: 'Herança Mendeliana',
        text: 'Princípios básicos da genética clássica: segregação e assortimento independente dos alelos que explicam muitos padrões observados.'
    },
    diagnostico_genetico: {
        title: 'Diagnóstico Genético',
        text: 'Técnicas laboratoriais como PCR, painéis de genes e sequenciamento permitem identificar variantes patogênicas e orientar decisões clínicas.'
    },
    terapia_genica: {
        title: 'Terapia Gênica',
        text: 'Estratégias que visam corrigir ou compensar genes defeituosos, como edição gênica (CRISPR) e entrega de genes terapêuticos por vetores.'
    }
    ,
    informacao_genetica: {
        title: 'Informação Genética',
        text: 'Sequência de nucleotídeos no DNA que codifica genes e controla características hereditárias.'
    },
    genes: {
        title: 'Genes',
        text: 'Unidades funcionais do DNA que contêm instruções para proteínas ou RNAs funcionais.'
    },
    cromossomos: {
        title: 'Cromossomos',
        text: 'Estruturas formadas por DNA e proteínas que organizam e compactam o material genético.'
    },
    genoma: {
        title: 'Genoma',
        text: 'Conjunto completo de material genético de um organismo, incluindo todos os seus genes.'
    },
    caracteristicas_celulares: {
        title: 'Características Celulares',
        text: 'Traços observáveis em células resultantes da ação de proteínas e regulação gênica.'
    },
    funcionamento_organismo: {
        title: 'Funcionamento do Organismo',
        text: 'Processos fisiológicos coordenados que mantêm a vida e dependem das proteínas produzidas.'
    },
    mutacao_benefica_neutra: {
        title: 'Benéficas / Neutras',
        text: 'Mutações que não prejudicam a função ou conferem alguma vantagem adaptativa.'
    },
    mutacao_prejudicial: {
        title: 'Prejudiciais',
        text: 'Mutações que alteram proteínas ou processos e podem causar doenças genéticas.'
    },
    monogenicas: {
        title: 'Monogênicas',
        text: 'Doenças causadas por alterações em um único gene, comumente seguindo padrões mendelianos.'
    },
    cromossomicas: {
        title: 'Cromossômicas',
        text: 'Doenças resultantes de alterações no número ou estrutura dos cromossomos.'
    },
    multifatoriais: {
        title: 'Multifatoriais',
        text: 'Doenças causadas pela interação de múltiplos genes com fatores ambientais.'
    },
    sindrome_down: {
        title: 'Síndrome de Down',
        text: 'Exemplo de aneuploidia (trissomia do cromossomo 21) que causa um padrão característico de alterações.'
    },
    micro_organismos: {
        title: 'Micro-organismos',
        text: 'Organismos microscópicos que podem ser patogênicos ou benéficos, incluindo vírus e bactérias.'
    },
    virus: {
        title: 'Vírus',
        text: 'Agentes infecciosos que portam DNA ou RNA e necessitam de células hospedeiras para replicação.'
    },
    bacterias: {
        title: 'Bactérias',
        text: 'Organismos unicelulares com seu próprio genoma; alguns são patogênicos para humanos.'
    },
    outros_micro: {
        title: 'Outros Microrganismos',
        text: 'Fungos, protistas e outros microrganismos que podem causar doenças ou interagir com hospedeiros.'
    },
    material_genetico: {
        title: 'Material Genético Viral',
        text: 'DNA ou RNA que contém a informação necessária para a replicação viral dentro da célula hospedeira.'
    },
    infeccao_celular: {
        title: 'Infecção Celular',
        text: 'Entrada do agente infeccioso na célula e início do ciclo de replicação.'
    },
    replicacao_virus: {
        title: 'Replicação Viral',
        text: 'Processo de produção de novos vírus usando a maquinaria celular do hospedeiro.'
    },
    doenca_infecciosa: {
        title: 'Doença Infecciosa',
        text: 'Afecção resultante da replicação e disseminação de agentes patogênicos no organismo.'
    },
    sistema_imune: {
        title: 'Sistema Imune',
        text: 'Rede de células e moléculas que protegem o organismo contra infecções.'
    },
    resposta_inata: {
        title: 'Resposta Inata',
        text: 'Defesas imediatas e não específicas que limitam a infecção nas fases iniciais.'
    },
    resposta_adaptativa: {
        title: 'Resposta Adaptativa',
        text: 'Resposta específica mediada por linfócitos que gera anticorpos e memória imunológica.'
    },
    linfocitos_b: {
        title: 'Linfócitos B',
        text: 'Células que produzem anticorpos e participam da resposta humoral.'
    },
    linfocitos_t: {
        title: 'Linfócitos T',
        text: 'Células que reconhecem e eliminam células infectadas e ajudam a modular a resposta imune.'
    },
    anticorpos_map: {
        title: 'Anticorpos',
        text: 'Proteínas que reconhecem antígenos e neutralizam patógenos.'
    },
    celulas_memoria_map: {
        title: 'Células de Memória',
        text: 'Células de longa vida que permitem respostas mais rápidas em exposições futuras ao mesmo patógeno.'
    },
    imunidade: {
        title: 'Imunidade',
        text: 'Estado de proteção decorrente da resposta imune natural ou induzida por vacinas.'
    },
    vacinas_map: {
        title: 'Vacinas',
        text: 'Intervenções que treinam o sistema imune para reconhecer e combater agentes infecciosos.'
    },
    vacina_atenuada: {
        title: 'Vacinas Atenuadas',
        text: 'Contêm formas enfraquecidas do agente, induzindo resposta imune robusta.'
    },
    vacina_inativada: {
        title: 'Vacinas Inativadas',
        text: 'Contêm agentes mortos que não podem replicar, usados para estimular imunidade segura.'
    },
    vacina_subunidade: {
        title: 'Vacinas por Subunidade',
        text: 'Contêm proteínas ou antígenos purificados do patógeno para induzir resposta imune.'
    },
    novas_tecnologias: {
        title: 'Novas Tecnologias',
        text: 'Plataformas modernas como vacinas de mRNA e vetores virais que aceleraram o desenvolvimento vacinal.'
    },
    antigeno: {
        title: 'Antígeno',
        text: 'Parte do patógeno reconhecida pelo sistema imune e alvo de anticorpos e vacinas.'
    }
};

// ======================================================
// JUNTA O MAPA EXPANDIDO COM O MAPA ORIGINAL
// ======================================================

// Se seu projeto já possui arrays "nodes" e "edges",
// este trecho adiciona automaticamente os novos elementos.

if (typeof nodes !== 'undefined') {
  mapaExpandido.nodes.forEach(n => nodes.push(n));
}

if (typeof edges !== 'undefined') {
  mapaExpandido.edges.forEach(e => edges.push(e));
}

if (typeof nodeDetails !== 'undefined') {
  Object.assign(nodeDetails, detalhesExpandido);
}

console.log('Mapa conceitual expandido carregado com sucesso!');

// Função de layout automático: distribui os nós em colunas por palavras-chave
function applyAutomaticLayout(data) {
    const columns = [
        { name: 'leftmost', x: 8, keywords: ['micro', 'virus', 'bacter', 'material_genetico', 'infeccao', 'replicacao', 'doenca_infecciosa'] },
        { name: 'left', x: 22, keywords: ['nucleotid', 'fosfato', 'pentose', 'base', 'purina', 'pirimid'] },
        { name: 'genetic', x: 38, keywords: ['dna', 'gene', 'genes', 'cromossomo', 'genoma', 'informacao'] },
        { name: 'center', x: 52, keywords: ['transcricao', 'traducao', 'rna', 'mrna', 'trna', 'rrna', 'process', 'reparo', 'recombinacao', 'mutacao', 'epigenetica', 'diagnostico'] },
        { name: 'right', x: 70, keywords: ['sistema_imune', 'vacina', 'vacinas', 'imunidade', 'linfocito', 'anticorpo', 'terapia', 'bio', 'crispr'] },
        { name: 'farRight', x: 88, keywords: ['proteina', 'dogma', 'funcoes', 'funcionamento', 'caracteristicas'] }
    ];

    const buckets = {};
    columns.forEach(c => buckets[c.name] = []);

    data.forEach(item => {
        if (item.id === 'root') return;
        const text = ((item.id || '') + ' ' + (item.title || '') + ' ' + (item.sub || '')).toLowerCase();
        let placed = false;
        for (const col of columns) {
            for (const kw of col.keywords) {
                if (text.includes(kw)) {
                    buckets[col.name].push(item);
                    placed = true;
                    break;
                }
            }
            if (placed) break;
        }
        if (!placed) buckets['center'].push(item);
    });

    const startY = 8;
    const endY = 90;
    for (const col of columns) {
        const list = buckets[col.name];
        const n = list.length;
        if (!n) continue;

        const spacing = (endY - startY) / Math.max(n + 0.3, 1);
        list.forEach((itm, i) => {
            itm.x = col.x;
            const jitter = (i % 2 === 0) ? -2.4 : 2.6;
            itm.y = Math.round((startY + spacing * (i + 0.75) + jitter) * 100) / 100;
        });
    }
}





function createMap() {
    // Limpa o conteúdo antes de recriar
    mapContent.innerHTML = '';

    // Função auxiliar: determina uma classe de grupo baseada em palavras-chave
    function determineGroupClass(item) {
        const text = ((item.id || '') + ' ' + (item.title || '') + ' ' + (item.sub || '')).toLowerCase();
        if (/micro|virus|bacter|protist|fung|patógeno|patogeno/.test(text)) return 'group-micro';
        if (/dna|gene|genes|cromossom|genoma|informacao|nucleotid|purin|pirimid/.test(text)) return 'group-genetic';
        if (/mutacao|reparo|recombinacao|doenca|cancer|sindrome|anemia|fibrose|distrofia|hemofilia/.test(text)) return 'group-disease';
        if (/sistema_imune|imunidade|linfócitos|linfocito|anticorpo|resposta_inata|resposta_adaptativa|memoria/.test(text)) return 'group-immune';
        if (/vacina|vacinas|mrna|vacina_de_mrna|vacina_atenuada|vacina_inativada|vacina_subunidade/.test(text)) return 'group-vaccine';
        if (/bio|crispr|terapia|ogm|insulina|biotecnologia/.test(text)) return 'group-biotech';
        return 'group-other';
    }

    // Cria os nós do mapa a partir dos dados
    mapData.forEach((item) => {
        const node = document.createElement('div');
        node.className = 'map-node type-' + item.type;
        node.id = 'node-' + item.id;
        node.dataset.id = item.id;

        // Posiciona o nó em LOCAL FIXO dentro do conteúdo (porcentagens)
        node.style.left = item.x + '%';
        node.style.top = item.y + '%';

        // Conteúdo interno do nó (título + subtítulo)
        node.innerHTML = `
            <div class="node-title">${item.title}</div>
            <div class="node-sub">${item.sub}</div>
        `;

        // Clique abre o modal de detalhes (posição fixa, sem arrastar)
        node.addEventListener('click', () => {
            openModal(item);
        });

        // Aplica classe de grupo para colorização específica
        try {
            const grp = determineGroupClass(item);
            if (grp) node.classList.add(grp);
        } catch (e) {
            // não crítico; segue normalmente
        }

        mapContent.appendChild(node);
        nodes.push(node);
    });

    // Cria as linhas de conexão entre os nós (com verbo de ligação)
    connections.forEach(([fromId, toId, verb]) => {
        drawConnection(fromId, toId, verb);
    });
}

// Cria caixas de grupo (backgrounds discretos) com base nas classes aplicadas nos nós

// ------------------------------------------------------------
// 5. DESENHO DAS CONEXÕES (setas com curvas + verbo entre os nós)
// ------------------------------------------------------------
function drawConnection(fromId, toId, verb) {
    const fromNode = document.getElementById('node-' + fromId);
    const toNode = document.getElementById('node-' + toId);
    if (!fromNode || !toNode) return;

    const fromLeft = fromNode.offsetLeft;
    const fromTop = fromNode.offsetTop;
    const fromW = fromNode.offsetWidth;
    const fromH = fromNode.offsetHeight;
    const toLeft = toNode.offsetLeft;
    const toTop = toNode.offsetTop;
    const toW = toNode.offsetWidth;
    const toH = toNode.offsetHeight;

    const cFromX = fromLeft + fromW / 2;
    const cFromY = fromTop + fromH / 2;
    const cToX = toLeft + toW / 2;
    const cToY = toTop + toH / 2;

    const dx = cToX - cFromX;
    const dy = cToY - cFromY;

    let startX, startY, endX, endY;
    if (Math.abs(dy) >= Math.abs(dx)) {
        if (cToY >= cFromY) {
            startX = cFromX;
            startY = fromTop + fromH;
            endX = cToX;
            endY = toTop;
        } else {
            startX = cFromX;
            startY = fromTop;
            endX = cToX;
            endY = toTop + toH;
        }
    } else {
        if (cToX >= cFromX) {
            startX = fromLeft + fromW;
            startY = cFromY;
            endX = toLeft;
            endY = cToY;
        } else {
            startX = fromLeft;
            startY = cFromY;
            endX = toLeft + toW;
            endY = cToY;
        }
    }

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'map-connection');
    svg.setAttribute('width', BASE_WIDTH);
    svg.setAttribute('height', BASE_HEIGHT);
    svg.style.left = '0px';
    svg.style.top = '0px';

    const path = document.createElementNS(svgNS, 'path');
    const midX = (startX + endX) / 2;
    const midY = (startY + endY) / 2;

    let d;
    if (Math.abs(dy) >= Math.abs(dx)) {
        const routeY = midY;
        d = `M ${startX} ${startY} L ${startX} ${routeY} L ${endX} ${routeY} L ${endX} ${endY}`;
    } else {
        const routeX = midX;
        d = `M ${startX} ${startY} L ${routeX} ${startY} L ${routeX} ${endY} L ${endX} ${endY}`;
    }

    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'var(--primary)');
    path.setAttribute('stroke-width', '3');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    path.setAttribute('marker-end', 'url(#arrow)');
    path.style.filter = 'drop-shadow(0 0 8px rgba(0, 212, 255, 0.35))';

    svg.appendChild(path);
    mapContent.appendChild(svg);

    if (verb) {
        const verbEl = document.createElement('div');
        verbEl.className = 'map-verb';
        verbEl.textContent = verb;
        verbEl.style.left = midX + 'px';
        verbEl.style.top = midY + 'px';
        mapContent.appendChild(verbEl);
    }
}
// ------------------------------------------------------------
// 6. ADIÇÃO DA DEFINIÇÃO DA SETA (arrow marker) AO SVG
// ------------------------------------------------------------
function addArrowDefinitions() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const defsSvg = document.createElementNS(svgNS, 'svg');
    defsSvg.setAttribute('width', '0');
    defsSvg.setAttribute('height', '0');
    defsSvg.style.position = 'absolute';

    const defs = document.createElementNS(svgNS, 'defs');
    const marker = document.createElementNS(svgNS, 'marker');
    marker.setAttribute('id', 'arrow');
    marker.setAttribute('viewBox', '0 0 10 10');
    marker.setAttribute('refX', '5');
    marker.setAttribute('refY', '5');
    marker.setAttribute('markerWidth', '7');
    marker.setAttribute('markerHeight', '7');
    marker.setAttribute('orient', 'auto-start-reverse');

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M 0 0 L 10 5 L 0 10 z');
    path.setAttribute('fill', 'var(--primary)');

    marker.appendChild(path);
    defs.appendChild(marker);
    defsSvg.appendChild(defs);
    document.body.appendChild(defsSvg);
}
// ------------------------------------------------------------
// 7. FUNÇÕES DE ZOOM (aumenta/diminui o mapa inteiro)
// ------------------------------------------------------------
function applyZoom() {
    // Garante que a escala mínima faça o mapa sempre cobrir a área visível
    // (evitando o mapa "vazar" para fora do site / ficar menor que o contêiner)
    const minScale = getMinScale();
    scale = Math.min(Math.max(scale, minScale), MAX_SCALE);

    // Aplica a escala no conteúdo interno (nós + setas juntos)
    // Define origem do transform para o canto superior esquerdo
    mapContent.style.transformOrigin = '0 0';
    mapContent.style.transform = `scale(${scale})`;

// Ajusta as dimensões do contêiner para o conteúdo escalado
    mapContainer.style.width = BASE_WIDTH * scale + 'px';
    mapContainer.style.height = BASE_HEIGHT * scale + 'px';

    // Centraliza o contêiner quando ele é MENOR que a área de visualização.
    // (Quando é maior, o scroll cuida da navegação; quando é menor, usa margem
    //  para o mapa ficar centralizado em vez de preso no canto superior esquerdo.)
    const cw = mapContainer.clientWidth;
    const ch = mapContainer.clientHeight;
    const ww = mapWrapper.clientWidth;
    const wh = mapWrapper.clientHeight;
    mapContainer.style.marginLeft = (cw < ww) ? ((ww - cw) / 2) + 'px' : '0px';
    mapContainer.style.marginTop = (ch < wh) ? ((wh - ch) / 2) + 'px' : '0px';
}

// Centraliza o mapa no viewport atual (o zoom cresce a partir do centro)
function centerViewport() {
    mapWrapper.scrollLeft = (mapContainer.clientWidth - mapWrapper.clientWidth) / 2;
    mapWrapper.scrollTop = (mapContainer.clientHeight - mapWrapper.clientHeight) / 2;
}

// Faz o zoom mantendo o centro do viewport fixo (o mapa "acompanha" a tela)
function zoomAroundCenter(newScale) {
    const prevScale = scale;
    scale = Math.min(Math.max(newScale, MIN_SCALE), MAX_SCALE);
    if (scale === prevScale) return;

    // Ponto central do viewport em coordenadas do mapa (antes do zoom)
    const centerX = (mapWrapper.scrollLeft + mapWrapper.clientWidth / 2) / prevScale;
    const centerY = (mapWrapper.scrollTop + mapWrapper.clientHeight / 2) / prevScale;

    applyZoom();

// Reposiciona o scroll para que o mesmo ponto central permaneça no centro
    mapWrapper.scrollLeft = centerX * scale - mapWrapper.clientWidth / 2;
    mapWrapper.scrollTop = centerY * scale - mapWrapper.clientHeight / 2;
    clampScroll(); // garante que o mapa não saia dos limites do contêiner
}

// Faz o zoom em direção à posição do cursor (o ponto sob o mouse fica fixo)
function zoomAtPoint(newScale, clientX, clientY) {
    const prevScale = scale;
    scale = Math.min(Math.max(newScale, MIN_SCALE), MAX_SCALE);
    if (scale === prevScale) return;

    // Posição do cursor dentro do viewport do mapa
    const rect = mapWrapper.getBoundingClientRect();
    const mouseX = (clientX - rect.left);
    const mouseY = (clientY - rect.top);

    // Coordenadas do ponto do mapa sob o cursor (antes do zoom)
    const mapX = (mapWrapper.scrollLeft + mouseX) / prevScale;
    const mapY = (mapWrapper.scrollTop + mouseY) / prevScale;

    applyZoom();

// Mantém o mesmo ponto do mapa sob o cursor após o zoom
    mapWrapper.scrollLeft = mapX * scale - mouseX;
    mapWrapper.scrollTop = mapY * scale - mouseY;
    clampScroll(); // garante que o mapa não saia dos limites do contêiner
}

// Evento de zoom + (aumentar) — em tela cheia é desativado (só visualização)
document.getElementById('zoomIn').addEventListener('click', () => {
    if (isFullscreen) return; // sem zoom na tela cheia
    zoomAroundCenter(scale + 0.2);
});
// Evento de zoom - (diminuir) — em tela cheia é desativado
document.getElementById('zoomOut').addEventListener('click', () => {
    if (isFullscreen) return; // sem zoom na tela cheia
    zoomAroundCenter(scale - 0.2);
});
// Evento de reset (volta o mapa a caber inteiro na tela)
document.getElementById('resetView').addEventListener('click', () => {
    if (isFullscreen) {
        fitMapToScreen(); // recoloca o mapa inteiro na tela
        return;
    }
    scale = getMinScale();
    applyZoom();
    centerViewport();
    clampScroll();
});
// ------------------------------------------------------------
// 7.1 TELA CHEIA (fullscreen) DO MAPA
// ------------------------------------------------------------
const fullscreenExit = document.getElementById('fullscreenExit'); // botão sair da tela cheia

// Ajusta o zoom para que o mapa INTEIRO fique visível na tela (tela cheia).
// Usa Math.min para "conter" o mapa (cabe inteiro, sem cortar nada).
function fitMapToScreen() {
    const fitScale = Math.min(
        window.innerWidth / BASE_WIDTH,
        window.innerHeight / BASE_HEIGHT
    );
    scale = Math.min(Math.max(fitScale, MIN_SCALE), MAX_SCALE);
    applyZoom();
    // Centraliza o mapa na tela cheia
    centerViewport();
}

function toggleFullscreen() {
    isFullscreen = !isFullscreen;
    mapWrapper.classList.toggle('map-fullscreen', isFullscreen);
    fullscreenBtn.textContent = isFullscreen ? '🗗' : '⛶';

    if (isFullscreen) {
        // Ao entrar em tela cheia, ajusta o zoom para mostrar o mapa inteiro
        fitMapToScreen();
    } else {
        // Ao sair da tela cheia, restaura o zoom padrão (1x)
        scale = 1;
        applyZoom();
        mapWrapper.scrollLeft = 0;
        mapWrapper.scrollTop = 0;
    }
}

// Mantém o mapa inteiro cabendo na tela quando a janela é redimensionada
window.addEventListener('resize', () => {
    if (isFullscreen) {
        fitMapToScreen();
    }
});

// Caso ainda não esteja em tela cheia, sai dela
function exitFullscreen() {
    if (isFullscreen) {
        toggleFullscreen();
    }
}

if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', toggleFullscreen);
}
if (fullscreenExit) {
    fullscreenExit.addEventListener('click', exitFullscreen);
}
// ------------------------------------------------------------
// 7.2 SCROLL DO MOUSE (zoom SEMPRE em direção ao cursor)
// O zoom acompanha o mouse: o ponto do mapa sob o cursor permanece
// fixo enquanto o scroll amplia/reduz (não anda em diagonal).
// ------------------------------------------------------------
mapWrapper.addEventListener('wheel', (e) => {
    e.preventDefault();

    // Em tela cheia o zoom está DESATIVADO (apenas visualização do mapa inteiro).
    if (isFullscreen) return;

    // Em tela normal, o scroll dá zoom em direção ao cursor:
    // o ponto sob o mouse fica fixo (o mapa "acompanha" o mouse).
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    zoomAtPoint(scale * factor, e.clientX, e.clientY);
}, { passive: false });
// ------------------------------------------------------------
// 8. BOTÕES DE NAVEGAÇÃO ESQUERDA / DIREITA DO MAPA
// ------------------------------------------------------------
document.getElementById('scrollLeft').addEventListener('click', () => {
    mapWrapper.scrollBy({ left: -400, behavior: 'smooth' });
});
document.getElementById('scrollRight').addEventListener('click', () => {
    mapWrapper.scrollBy({ left: 400, behavior: 'smooth' });
});
// ------------------------------------------------------------
// 9. ARRASTAR (PAN) O MAPA COM O MOUSE
// Onde o usuário clica e segura, o mapa acompanha o movimento
// do mouse na mesma direção (arrastar para navegar).
// ------------------------------------------------------------
function enablePan() {
    let isDown = false;        // controle de pressionamento do mouse
    let startX, startY;        // posição inicial do mouse
    let startScrollLeft;       // posição inicial do scroll horizontal
    let startScrollTop;        // posição inicial do scroll vertical

mapContainer.addEventListener('mousedown', (e) => {
        // Ignora se o clique foi em um nó (cada nó tem seu próprio evento)
        if (e.target.classList.contains('map-node')) return;

        // Em tela cheia o mapa NÃO pode ser arrastado (apenas zoom)
        if (isFullscreen) return;

        isDown = true;
        startX = e.clientX;
        startY = e.clientY;
        startScrollLeft = mapWrapper.scrollLeft;
        startScrollTop = mapWrapper.scrollTop;
        mapContainer.classList.add('is-panning');
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDown) return;

        // Em tela cheia o mapa NÃO pode ser arrastado (apenas zoom)
        if (isFullscreen) {
            isDown = false;
            mapContainer.classList.remove('is-panning');
            return;
        }

        e.preventDefault();
        // Move o scroll acompanhando o movimento do mouse,
        // dividindo pela escala para o mapa "grudar" no cursor.
        const deltaX = (e.clientX - startX) / scale;
        const deltaY = (e.clientY - startY) / scale;
        mapWrapper.scrollLeft = startScrollLeft - deltaX;
        mapWrapper.scrollTop = startScrollTop - deltaY;
        clampScroll(); // garante que o mapa não saia dos limites do contêiner
    });

    document.addEventListener('mouseup', () => {
        isDown = false;
        mapContainer.classList.remove('is-panning');
    });
}
// ------------------------------------------------------------
// 9. MODAL DE DETALHES (abrir e fechar)
// ------------------------------------------------------------
function openModal(item) {
    // Preenche as informações do nó clicado
    modalTitle.textContent = item.title;
    modalText.textContent = item.description;
    modalLink.href = item.link;

    // Exibe o modal
    modal.classList.add('show');
}
function closeModal() {
    modal.classList.remove('show');
}
// Fecha o modal ao clicar no botão "✖"
modalClose.addEventListener('click', closeModal);
// Fecha o modal ao clicar fora da caixa
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});
// Fecha o modal ao pressionar a tecla Esc
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
// ------------------------------------------------------------
// 11. BUSCA NO MAPA (destaca e navega até os nós que correspondem)
// ------------------------------------------------------------
if (searchInput) {
    // Rolagem suave até um nó (centraliza na área de visualização)
    function scrollToNode(id) {
        const nodeEl = document.getElementById('node-' + id);
        if (!nodeEl) return;
        // Posição do nó em coordenadas do mapa escalado
        const x = nodeEl.offsetLeft * scale;
        const y = nodeEl.offsetTop * scale;
        mapWrapper.scrollLeft = x - mapWrapper.clientWidth / 2;
        mapWrapper.scrollTop = y - mapWrapper.clientHeight / 2;
        clampScroll();
    }

// Limpa o sublinhado de destaques anteriormente aplicado nos cards
    function clearSearchHighlights() {
        document.querySelectorAll('mark.search-mark').forEach((m) => {
            const parent = m.parentNode;
            parent.replaceChild(document.createTextNode(m.textContent), m);
            parent.normalize();
        });
    }

    // Sublinha todas as ocorrências do termo dentro de um card (seção)
    function underlineTermInCard(card, term) {
        clearSearchHighlights();
        if (!term) return;

        const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, {
            acceptNode: function (node) {
                // Ignora textos dentro de links (para não quebrar os hrefs)
                if (node.parentElement && node.parentElement.closest('a')) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);

        textNodes.forEach((node) => {
            const lower = node.textContent.toLowerCase();
            if (!lower.includes(term)) return;
            const frag = document.createDocumentFragment();
            let rest = node.textContent;
            let idx;
            while ((idx = rest.toLowerCase().indexOf(term)) !== -1) {
                if (idx > 0) frag.appendChild(document.createTextNode(rest.slice(0, idx)));
                const mark = document.createElement('mark');
                mark.className = 'search-mark';
                mark.textContent = rest.slice(idx, idx + term.length);
                frag.appendChild(mark);
                rest = rest.slice(idx + term.length);
            }
            if (rest) frag.appendChild(document.createTextNode(rest));
            node.parentNode.replaceChild(frag, node);
        });
    }

    // Executa a busca completa (destaca nós do mapa, rola até o card e sublinha)
    function performSearch() {
        const term = searchInput.value.trim().toLowerCase();
        let firstMatch = null;

        nodes.forEach((node) => {
            const title = node.querySelector('.node-title').textContent.toLowerCase();
            const sub = node.querySelector('.node-sub').textContent.toLowerCase();
            const matches = term && (title.includes(term) || sub.includes(term));

            if (matches) {
                node.classList.add('highlight');
                node.classList.remove('dimmed');
                if (!firstMatch) firstMatch = node.dataset.id;
            } else {
                node.classList.remove('highlight');
                node.classList.toggle('dimmed', !!term);
            }
        });

        // Centraliza o primeiro nó encontrado dentro do mapa
        if (firstMatch) {
            scrollToNode(firstMatch);
            const target = document.getElementById('node-' + firstMatch);
            if (target && typeof gsap !== 'undefined') {
                gsap.fromTo(target,
                    { scale: 1.25 },
                    { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' }
                );
            }
        }

        // Encontra o card (seção de informação) que contenha o termo
        if (term) {
            let cardTarget = null;
            document.querySelectorAll('.info-section').forEach((card) => {
                if (cardTarget) return;
                if (card.textContent.toLowerCase().includes(term)) {
                    cardTarget = card;
                }
            });
            if (cardTarget) {
                // Rola a página até o card correspondente (rolagem suave)
                cardTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // Sublinha as ocorrências do termo dentro do card
                underlineTermInCard(cardTarget, term);
                // Animação de destaque no card
                if (typeof gsap !== 'undefined') {
                    gsap.fromTo(cardTarget,
                        { scale: 1.03 },
                        { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' }
                    );
                }
            }
        }
    }

    // A busca só é executada quando o usuário pressiona ENTER
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            performSearch();
        }
    });
}
// ------------------------------------------------------------
// 12. MODO ESCURO / CLARO
// O tema claro é ativado pela classe "light" (definida no CSS).
// Por padrão (sem a classe "light"), o site usa o tema escuro.
// ------------------------------------------------------------
function applyThemeButton() {
    // Se o body tem "light", estamos no modo claro → mostrar ícone de lua
    const isLight = document.body.classList.contains('light');
    darkModeBtn.textContent = isLight ? '🌙' : '☀️';
    darkModeBtn.title = isLight ? 'Ativar modo escuro' : 'Ativar modo claro';
}

darkModeBtn.addEventListener('click', () => {
    // Alterna o tema claro (a classe "light" liga/desliga o tema claro)
    document.body.classList.toggle('light');
    applyThemeButton();
});

// Define o ícone inicial correto (o modo escuro é o padrão).
// O body começa SEM a classe "light", então o tema escuro está ativo.
applyThemeButton();
// ------------------------------------------------------------
// 13. ROLAGEM SUAVE AO CLICAR NOS LINKS DA NAVEGAÇÃO
// ------------------------------------------------------------
document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        // Obtém a seção alvo a partir do atributo href (ex.: #mapa)
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
// ------------------------------------------------------------
// 14. ANIMAÇÃO DE CLIQUE NOS CARDS (pop suave)
// ------------------------------------------------------------
document.querySelectorAll('.info-section').forEach((card) => {
    card.addEventListener('click', () => {
        // Reinicia a animação a cada clique (remove e readiciona a classe)
        card.classList.remove('card-pop');
        void card.offsetWidth; // força o reflow para reiniciar a animação
        card.classList.add('card-pop');
    });
});
// ------------------------------------------------------------
// 15. REVEAL (APPARECER) DAS SEÇÕES AO ROLAR A PÁGINA
// ------------------------------------------------------------
const revealSections = document.querySelectorAll('.info-section, .animacao-section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target); // anima apenas uma vez
        }
    });
}, { threshold: 0.15 });

revealSections.forEach((section) => {
    section.classList.add('reveal');
    revealObserver.observe(section);
});
// ------------------------------------------------------------
// 16. ANIMAÇÕES GSAP (aparecimento dinâmico dos nós do mapa)
// ------------------------------------------------------------
function animateMapNodes() {
    if (typeof gsap === 'undefined') return; // se GSAP não carregou, ignora

    // Cada nó surge com um efeito de escala + deslize, em cascata
    gsap.fromTo(nodes, {
        opacity: 0,
        scale: 0.4,
        y: 40,
        rotation: -8
    }, {
        opacity: 1,
        scale: 1,
        y: 0,
        rotation: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'back.out(1.6)',
        delay: 0.2
    });

    // As conexões (linhas) surgem depois, desenhando-se na tela
    if (window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }
}

// Animação de "pulso" dos cartões de informação ao passar o mouse
function addHoverAnimations() {
    if (typeof gsap === 'undefined') return;

    document.querySelectorAll('.info-section').forEach((card) => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, { y: -6, scale: 1.01, duration: 0.3, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
        });
    });

    document.querySelectorAll('.resource-list a').forEach((link, i) => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, { scale: 1.04, duration: 0.25, ease: 'back.out(2)' });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(link, { scale: 1, duration: 0.25, ease: 'power2.out' });
        });
    });
}

// Animação de contagem "tech" no título do mapa (efeito de digitação leve)
function animateMapTitle() {
    const h2 = document.querySelector('.map-section h2');
    if (!h2 || typeof gsap === 'undefined') return;
    const original = h2.textContent;
    h2.dataset.original = original;
    h2.textContent = '';
    gsap.to({ val: 0 }, {
        val: original.length,
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: function () {
            h2.textContent = original.slice(0, Math.round(this.targets()[0].val)) + (Math.round(this.targets()[0].val) < original.length ? '▎' : '');
        }
    });
}

// ------------------------------------------------------------
// 17. INICIALIZAÇÃO DO SITE
// ------------------------------------------------------------
function init() {
    // Aplica layout automático para distribuir nós e reduzir sobreposições
    try {
        applyAutomaticLayout(mapData);
    } catch (e) {
        console.warn('Layout automático falhou, usando posições existentes:', e);
    }
    createMap(); // monta os nós e conexões (posições ajustadas)
    addArrowDefinitions(); // adiciona as setas no SVG
    enablePan(); // habilita arrastar (pan) o mapa com o mouse
    // Ajusta o zoom para que o mapa inteiro caiba na tela ao carregar
    // e centraliza a visualização (melhor para mapas expandidos).
    fitMapToScreen();
    // garante que o scroll e posicionamento estejam corretos
    centerViewport(); // centraliza o mapa na área de visualização
    clampScroll(); // garante que o mapa não "vaze" para fora do contêiner

    // Animações GSAP (nós, hover e título) — só estilo, sem alterar funções
    animateMapNodes();
    addHoverAnimations();
    if (typeof gsap !== 'undefined') {
        animateMapTitle();
    }
}
// Executa a inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', init);
