import type { CuratedLessonSummary, LessonData } from "./types.js";

interface CuratedEntry extends LessonData {
  durationLabel: string;
  description: string;
}

const CURATED_LESSONS: CuratedEntry[] = [
  {
    videoId: "8w3wmQAMoxQ",
    title: "Friends — Pivot! (A Cena do Sofá)",
    channel: "TBS / Friends",
    category: "Série • Comédia",
    level: "Intermediário",
    durationLabel: "1:50",
    description:
      "Diálogo rápido e natural entre Ross, Rachel e Chandler tentando subir um sofá pela escada. Ótimo para treinar contrações e humor cotidiano.",
    source: "curated",
    aiEnhanced: true,
    phrases: [
      {
        id: 0,
        start: 6.5,
        end: 10.05,
        text: "Hey, Ross! I brought reinforcements.",
        translationPt: "Ei, Ross! Eu trouxe reforços.",
        explanation: {
          summaryPt: "Rachel chega avisando Ross que trouxe ajuda extra para carregar o sofá.",
          expressions: [
            {
              term: "bring reinforcements",
              meaningPt: "trazer reforços (termo militar usado de forma bem-humorada no dia a dia)",
              example: "Moving this fridge is tough—let's call some reinforcements.",
            },
          ],
          grammarNotes: [
            "'Brought' é o passado simples irregular do verbo 'bring' (trazer).",
          ],
          pronunciationTip:
            "Em 'brought reinforcements', o 't' final de 'brought' quase desaparece antes do 'r' de 'reinforcements'.",
        },
      },
      {
        id: 1,
        start: 10.1,
        end: 14.2,
        text: "Oh, great! What, you brought Joey? Well, I brought the next best thing.",
        translationPt: "Ah, ótimo! O quê, você trouxe o Joey? Bem, eu trouxe a segunda melhor opção.",
        explanation: {
          summaryPt: "Ross acha que Rachel trouxe Joey (o mais forte), e ela responde que trouxe a 'próxima melhor opção'.",
          expressions: [
            {
              term: "the next best thing",
              meaningPt: "a segunda melhor opção / o mais próximo do ideal",
              example: "I couldn't go to Paris, so I went to a French bakery—the next best thing.",
            },
          ],
          grammarNotes: [
            "No inglês falado, 'What, you brought Joey?' omite o auxiliar 'did' por ser uma reação informal de surpresa.",
          ],
          pronunciationTip:
            "'Next best thing' soa quase como 'neks bes thing' — nativos suavizam o 't' no meio de encontros consonantais.",
        },
      },
      {
        id: 2,
        start: 15.5,
        end: 19.95,
        text: "Chandler? You brought Chandler? The next best thing would be Monica!",
        translationPt: "Chandler? Você trouxe o Chandler? A segunda melhor opção seria a Monica!",
        explanation: {
          summaryPt: "Ross fica indignado por ser o Chandler e diz que até a Monica seria melhor opção.",
          expressions: [
            {
              term: "would be",
              meaningPt: "seria (condicional para indicar uma alternativa hipotética)",
              example: "That would be much easier.",
            },
          ],
          grammarNotes: [
            "Uso de 'would + be' para expressar o que seria ideal em contraste com a realidade.",
          ],
          pronunciationTip:
            "Na fala rápida, 'would be' costuma soar bem suave, quase como 'wud-bi'.",
        },
      },
      {
        id: 3,
        start: 20.05,
        end: 23.85,
        text: "You know, I wouldn't be offended, but Monica is freakishly strong.",
        translationPt: "Sabe, eu ficaria ofendido, mas a Monica é absurdamente forte.",
        explanation: {
          summaryPt: "Chandler admite sem se ofender que a Monica tem uma força fora do comum.",
          expressions: [
            {
              term: "freakishly strong",
              meaningPt: "absurdamente / bizarramente forte",
              example: "He is freakishly good at math.",
            },
          ],
          grammarNotes: [
            "Advérbios terminados em '-ly' ('freakishly') intensificam adjetivos ('strong').",
          ],
          pronunciationTip:
            "'Wouldn't be' perde o som forte do 't' final, ficando parecido com 'wudn-bi'.",
        },
      },
      {
        id: 4,
        start: 24.05,
        end: 27.0,
        text: "All right, look, I drew a sketch of how we're going to do it.",
        translationPt: "Certo, olhem, eu fiz um rascunho de como nós vamos fazer isso.",
        explanation: {
          summaryPt: "Ross mostra o desenho do plano dele para subir o sofá pela escada.",
          expressions: [
            {
              term: "draw a sketch",
              meaningPt: "fazer um rascunho / esboço",
              example: "She drew a quick sketch on a napkin.",
            },
          ],
          grammarNotes: [
            "'Drew' é o passado simples de 'draw'. 'We're going to' indica plano já decidido.",
          ],
          pronunciationTip:
            "'Going to' na fala natural quase sempre soa como 'gonna' ('how we're gonna do it').",
        },
      },
      {
        id: 5,
        start: 27.05,
        end: 33.3,
        text: "Okay, Rachel, that's you, that's the couch. What's that?",
        translationPt: "Ok, Rachel, essa é você, esse é o sofá. O que é aquilo?",
        explanation: {
          summaryPt: "Ross aponta os elementos no desenho, e Rachel estranha um detalhe no rascunho.",
          expressions: [
            {
              term: "couch",
              meaningPt: "sofá (muito comum no inglês americano; 'sofa' também existe)",
              example: "Let's sit on the couch and watch a movie.",
            },
          ],
          grammarNotes: [
            "'That's' = 'That is'; 'What's' = 'What is'.",
          ],
          pronunciationTip:
            "'Couch' rima com 'ouch' (/kaʊtʃ/), com o 'ch' forte no final.",
        },
      },
      {
        id: 6,
        start: 33.4,
        end: 43.4,
        text: "Oh, that's me. Wow, you certainly think a lot of yourself.",
        translationPt: "Ah, esse sou eu. Uau, você realmente tem uma autoestima bem alta.",
        explanation: {
          summaryPt: "Rachel faz uma piada sarcástica sobre o desenho que Ross fez de si mesmo.",
          expressions: [
            {
              term: "think a lot of yourself",
              meaningPt: "se achar muito / ter uma opinião exageradamente alta de si mesmo",
              example: "He thinks a lot of himself since he got promoted.",
            },
          ],
          grammarNotes: [
            "'Yourself' é pronome reflexivo (você mesmo).",
          ],
          pronunciationTip:
            "'A lot of' liga os sons e soa quase como 'a lotta' (/ə ˈlɑːɾə/).",
        },
      },
      {
        id: 7,
        start: 43.55,
        end: 49.65,
        text: "Oh, that's my arm.",
        translationPt: "Ah, aquilo é o meu braço.",
        explanation: {
          summaryPt: "Ross tenta esclarecer rapidamente o mal-entendido sobre o desenho.",
          expressions: [
            {
              term: "that's my...",
              meaningPt: "isso é o meu / a minha...",
              example: "Oh, that's my jacket.",
            },
          ],
          grammarNotes: [
            "'That's' é a contração padrão de 'that is'.",
          ],
          pronunciationTip:
            "Perceba a pausa cômica entre 'that's my' e 'arm' — o timing faz parte da piada.",
        },
      },
      {
        id: 8,
        start: 49.75,
        end: 54.85,
        text: "Oh, I see! I thought you just really, really liked your new couch.",
        translationPt: "Ah, entendi! Eu achei que você só gostasse muito, muito mesmo do seu sofá novo.",
        explanation: {
          summaryPt: "Depois que Ross explica que era o braço dele no desenho, Rachel completa a piada.",
          expressions: [
            {
              term: "Oh, I see",
              meaningPt: "Ah, entendi / Ah, saquei (muito natural em conversas)",
              example: "Oh, I see what you mean now!",
            },
          ],
          grammarNotes: [
            "'Thought' é o passado de 'think'. Repetir 'really, really' reforça a ênfase na fala.",
          ],
          pronunciationTip:
            "'Liked your' frequentemente junta os sons em algo próximo de 'like-tcher'.",
        },
      },
      {
        id: 9,
        start: 54.95,
        end: 59.1,
        text: "You know, just follow my lead, okay?",
        translationPt: "Olha, só siga o meu comando, ok?",
        explanation: {
          summaryPt: "Ross encerra a brincadeira e pede para eles apenas seguirem as instruções dele.",
          expressions: [
            {
              term: "follow my lead",
              meaningPt: "seguir minha liderança / fazer como eu fizer",
              example: "Don't worry, just follow my lead during the presentation.",
            },
          ],
          grammarNotes: [
            "Imperativo suavizado com 'just' ('só siga...').",
          ],
          pronunciationTip:
            "'Lead' aqui se pronuncia /liːd/ (liderança/exemplo), diferente do metal chumbo (/lɛd/).",
        },
      },
      {
        id: 10,
        start: 68.05,
        end: 76.2,
        text: "Ready? Turn! Okay, turn, turn. I don't think we can turn anymore.",
        translationPt: "Prontos? Vira! Ok, vira, vira. Eu acho que não dá mais para virar.",
        explanation: {
          summaryPt: "Eles tentam fazer a curva na escada, mas o sofá fica travado na quina.",
          expressions: [
            {
              term: "not ... anymore",
              meaningPt: "não ... mais (indica que algo não é mais possível)",
              example: "I can't carry this bag anymore.",
            },
          ],
          grammarNotes: [
            "Em inglês, dizemos 'I don't think we can...' (negando 'think') em vez de 'I think we can't...'.",
          ],
          pronunciationTip:
            "'I don't think' na fala rápida vira quase 'I don think' (o 't' de 'don't' é engolido).",
        },
      },
      {
        id: 11,
        start: 76.35,
        end: 82.4,
        text: "I just don't think it's going to fit. Oh yeah? Well, come on, up, up, up!",
        translationPt: "Eu simplesmente acho que não vai caber. Ah vai sim, vamos lá, sobe, sobe, sobe!",
        explanation: {
          summaryPt: "Rachel duvida que o sofá caiba, mas Ross insiste para levantarem mais.",
          expressions: [
            {
              term: "come on",
              meaningPt: "vamos lá / anda logo (incentivo)",
              example: "Come on, we're almost there!",
            },
            {
              term: "fit",
              meaningPt: "caber (em um espaço ou roupa)",
              example: "Will this table fit through the door?",
            },
          ],
          grammarNotes: [
            "'It's going to fit' usa 'be going to' para fazer uma previsão baseada no que estão vendo.",
          ],
          pronunciationTip:
            "'Going to fit' soa como 'gonna fit', e 'come on' liga as palavras em 'c'mon'.",
        },
      },
      {
        id: 12,
        start: 82.55,
        end: 97.3,
        text: "Yes! Here we go! Pivot! Pivot! Pivot!",
        translationPt: "Isso! Lá vamos nós! Gira! Gira! Gira!",
        explanation: {
          summaryPt: "A famosa cena clássica em que Ross grita 'Pivot!' repetidamente tentando girar o sofá.",
          expressions: [
            {
              term: "Here we go!",
              meaningPt: "Lá vamos nós! / Agora vai!",
              example: "Are you ready? Here we go!",
            },
            {
              term: "pivot",
              meaningPt: "girar sobre um eixo / mudar de direção mantendo um ponto fixo",
              example: "Pivot the sofa to the left.",
            },
          ],
          grammarNotes: [
            "Imperativo de uma única palavra ('Pivot!') muito comum em instruções rápidas.",
          ],
          pronunciationTip:
            "A sílaba tônica de 'pivot' está no início: PI-vət (/ˈpɪv.ət/).",
        },
      },
      {
        id: 13,
        start: 97.5,
        end: 104.5,
        text: "Shut up! Shut up! Shut up!",
        translationPt: "Cala a boca! Cala a boca! Cala a boca!",
        explanation: {
          summaryPt: "Chandler perde a paciência com Ross gritando 'Pivot!' sem parar.",
          expressions: [
            {
              term: "shut up",
              meaningPt: "cala a boca / fica quieto (informal e forte, muito usado em comédias entre amigos)",
              example: "Shut up, you're kidding me!",
            },
          ],
          grammarNotes: [
            "Phrasal verb 'shut up' usado no imperativo direto.",
          ],
          pronunciationTip:
            "No inglês americano, 'shut up' liga o 't' ao 'u' com som de 'r' suave: 'sha-rʌp'.",
        },
      },
      {
        id: 14,
        start: 104.6,
        end: 110.5,
        text: "Okay, I don't think it's going to pivot anymore. You think?",
        translationPt: "Ok, eu acho que não vai mais girar. Jura?!",
        explanation: {
          summaryPt: "Ross finalmente admite que o sofá travou de vez, e Chandler responde com sarcasmo.",
          expressions: [
            {
              term: "You think?",
              meaningPt: "Você acha?! / Jura?! / Não me diga! (resposta sarcástica clássica)",
              example: "It's pouring rain, we might get wet. — You think?",
            },
          ],
          grammarNotes: [
            "'You think?' é a forma abreviada falada de 'Do you think so?'.",
          ],
          pronunciationTip:
            "Na resposta sarcástica, a entonação sobe forte em 'think?'.",
        },
      },
    ],
  },
  {
    videoId: "UNP03fDSj1U",
    title: "TED Talk — Try Something New for 30 Days (Matt Cutts)",
    channel: "TED-Ed / Matt Cutts",
    category: "Palestra • Dicção Clara",
    level: "Iniciante",
    durationLabel: "3:27",
    description:
      "Uma das palestras mais queridas para aprender inglês: fala pausada, vocabulário cotidiano super útil e excelente ritmo para treinar listening.",
    source: "curated",
    aiEnhanced: true,
    phrases: [
      {
        id: 0,
        start: 16.05,
        end: 20.15,
        text: "A few years ago, I felt like I was stuck in a rut.",
        translationPt: "Alguns anos atrás, eu senti que estava preso na rotina.",
        explanation: {
          summaryPt: "Matt começa contando que anos atrás sentia sua vida estagnada no piloto automático.",
          expressions: [
            {
              term: "stuck in a rut",
              meaningPt: "preso na rotina / estagnado fazendo sempre a mesma coisa",
              example: "Changing jobs helped me get out of a rut.",
            },
          ],
          grammarNotes: [
            "'A few' = alguns (usado com substantivos contáveis no plural, como 'years').",
          ],
          pronunciationTip:
            "'Felt like' conecta o 't' ao 'l', e 'stuck in a rut' liga tudo junto: 'stuh-ki-na-rut'.",
        },
      },
      {
        id: 1,
        start: 20.3,
        end: 28.6,
        text: "So I decided to follow in the footsteps of the great American philosopher Morgan Spurlock and try something new for 30 days.",
        translationPt: "Então decidi seguir os passos do grande filósofo americano Morgan Spurlock e tentar algo novo por 30 dias.",
        explanation: {
          summaryPt: "Ele conta (com um toque de humor) que se inspirou no documentarista Morgan Spurlock para fazer desafios de 30 dias.",
          expressions: [
            {
              term: "follow in the footsteps of",
              meaningPt: "seguir os passos de alguém / fazer algo inspirado em alguém",
              example: "She followed in her mother's footsteps and became a doctor.",
            },
          ],
          grammarNotes: [
            "'Decided to + verbo no infinitivo' expressa uma decisão tomada no passado.",
          ],
          pronunciationTip:
            "Em 'for 30 days', 'for' costuma ser reduzido para /fər/ na fala natural.",
        },
      },
      {
        id: 2,
        start: 28.8,
        end: 30.9,
        text: "The idea is actually pretty simple.",
        translationPt: "A ideia na verdade é bem simples.",
        explanation: {
          summaryPt: "Ele apresenta o conceito central da palestra de forma direta.",
          expressions: [
            {
              term: "pretty simple",
              meaningPt: "bem simples / bastante simples ('pretty' antes de adjetivo significa 'bem/muito')",
              example: "The rules of the game are pretty simple.",
            },
          ],
          grammarNotes: [
            "'Actually' é um falso cognato: significa 'na verdade', e não 'atualmente'.",
          ],
          pronunciationTip:
            "No inglês americano, 'pretty' tem o 'tt' com som de 'r' suave brasileiro: 'pri-ri'.",
        },
      },
      {
        id: 3,
        start: 31.0,
        end: 37.05,
        text: "Think about something you've always wanted to add to your life and try it for the next 30 days.",
        translationPt: "Pense em algo que você sempre quis adicionar à sua vida e experimente pelos próximos 30 dias.",
        explanation: {
          summaryPt: "Matt convida a plateia a escolher um novo hábito para testar por um mês.",
          expressions: [
            {
              term: "try it",
              meaningPt: "experimentar / testar",
              example: "You'll never know unless you try it.",
            },
          ],
          grammarNotes: [
            "'You've always wanted' usa Present Perfect ('have + wanted') para algo que vem desde o passado até hoje.",
          ],
          pronunciationTip:
            "'Think about' junta os sons como 'thin-ka-bout', e 'try it' conecta com um leve 'y': 'try-yit'.",
        },
      },
      {
        id: 4,
        start: 37.15,
        end: 46.1,
        text: "It turns out 30 days is just about the right amount of time to add a new habit or subtract a habit, like watching the news, from your life.",
        translationPt: "Acontece que 30 dias é exatamente o tempo certo para adicionar um novo hábito ou remover um hábito, como assistir ao noticiário, da sua vida.",
        explanation: {
          summaryPt: "Ele explica que 30 dias é o prazo ideal tanto para criar quanto para eliminar um hábito.",
          expressions: [
            {
              term: "it turns out",
              meaningPt: "acontece que / no fim das contas descobre-se que",
              example: "It turns out we live on the same street!",
            },
            {
              term: "just about",
              meaningPt: "praticamente / mais ou menos na medida certa",
              example: "Dinner is just about ready.",
            },
          ],
          grammarNotes: [
            "Após preposições ou 'like' (como exemplo), o verbo vem com '-ing' ('like watching').",
          ],
          pronunciationTip:
            "'Amount of time' frequentemente reduz 'of' para apenas 'a': 'amount-a-time'.",
        },
      },
      {
        id: 5,
        start: 46.2,
        end: 49.7,
        text: "There's a few things that I learned while doing these 30-day challenges.",
        translationPt: "Há algumas coisas que eu aprendi enquanto fazia esses desafios de 30 dias.",
        explanation: {
          summaryPt: "Ele introduz as lições que tirou dessa experiência.",
          expressions: [
            {
              term: "while doing",
              meaningPt: "enquanto fazia / ao fazer",
              example: "I listen to podcasts while walking.",
            },
          ],
          grammarNotes: [
            "Na fala informal, nativos frequentemente usam 'There's' mesmo antes de plural ('a few things'), embora na escrita formal seja 'There are'.",
          ],
          pronunciationTip:
            "'That I' se liga de forma muito rápida, soando parecido com 'tha-rai'.",
        },
      },
      {
        id: 6,
        start: 49.85,
        end: 57.4,
        text: "The first was, instead of the months flying by forgotten, the time was much more memorable.",
        translationPt: "A primeira foi que, em vez de os meses passarem voando e caírem no esquecimento, o tempo ficou muito mais memorável.",
        explanation: {
          summaryPt: "Fazer algo diferente cada mês fez o tempo parecer mais marcante e menos automático.",
          expressions: [
            {
              term: "instead of",
              meaningPt: "em vez de",
              example: "Let's walk instead of taking a cab.",
            },
            {
              term: "fly by",
              meaningPt: "passar voando (muito rápido, falando de tempo)",
              example: "The weekend flew by!",
            },
          ],
          grammarNotes: [
            "'Much more + adjetivo' ('much more memorable') intensifica o comparativo.",
          ],
          pronunciationTip:
            "A tônica de 'memorable' cai na primeira sílaba: MEM-o-ra-ble (/ˈmɛm.ər.ə.bəl/).",
        },
      },
      {
        id: 7,
        start: 57.45,
        end: 66.2,
        text: "This was part of a challenge I did to take a picture every day for a month, and I remember exactly where I was and what I was doing that day.",
        translationPt: "Isso fez parte de um desafio que fiz de tirar uma foto todos os dias por um mês, e eu lembro exatamente onde estava e o que estava fazendo naquele dia.",
        explanation: {
          summaryPt: "Ele cita o desafio de tirar uma foto por dia e como cada foto traz memórias vívidas.",
          expressions: [
            {
              term: "take a picture",
              meaningPt: "tirar uma foto (em inglês usa-se 'take', nunca 'make')",
              example: "Can you take a picture of us?",
            },
          ],
          grammarNotes: [
            "'What I was doing' usa Past Continuous ('was + -ing') para descrever uma ação em andamento naquele momento do passado.",
          ],
          pronunciationTip:
            "Em 'part of a', o som fica fluido: 'par-tə-və'.",
        },
      },
      {
        id: 8,
        start: 66.35,
        end: 72.7,
        text: "I also noticed that as I started to do more and harder 30-day challenges, my self-confidence grew.",
        translationPt: "Eu também percebi que, conforme comecei a fazer desafios de 30 dias mais numerosos e difíceis, minha autoconfiança cresceu.",
        explanation: {
          summaryPt: "Completar desafios maiores aumentou a confiança dele na própria capacidade.",
          expressions: [
            {
              term: "self-confidence",
              meaningPt: "autoconfiança",
              example: "Practicing every day builds self-confidence.",
            },
          ],
          grammarNotes: [
            "'Grew' é o passado irregular de 'grow' (crescer). 'As' aqui significa 'à medida que / conforme'.",
          ],
          pronunciationTip:
            "'Started to' com flap-T americano soa próximo de 'star-ded to'.",
        },
      },
      {
        id: 9,
        start: 72.8,
        end: 80.3,
        text: "I went from desk-dwelling computer nerd to the kind of guy who bikes to work for fun.",
        translationPt: "Eu passei de um nerd de computador preso à mesa para o tipo de cara que vai de bicicleta para o trabalho por diversão.",
        explanation: {
          summaryPt: "Ele brinca com a transformação do seu estilo de vida após os desafios.",
          expressions: [
            {
              term: "go from X to Y",
              meaningPt: "passar de X para Y (mudança de estado ou perfil)",
              example: "He went from beginner to fluent in two years.",
            },
            {
              term: "for fun",
              meaningPt: "por diversão",
              example: "She writes short stories just for fun.",
            },
          ],
          grammarNotes: [
            "'Bike' usado como verbo ('bikes to work') significa 'ir de bicicleta'.",
          ],
          pronunciationTip:
            "'Kind of' na fala americana quase sempre soa como 'kinda' ('the kinda guy').",
        },
      },
    ],
  },
];

export function listCuratedLessons(): CuratedLessonSummary[] {
  return CURATED_LESSONS.map((lesson) => ({
    videoId: lesson.videoId,
    title: lesson.title,
    channel: lesson.channel ?? "YouTube",
    category: lesson.category ?? "Curado",
    level: lesson.level ?? "Intermediário",
    durationLabel: lesson.durationLabel,
    description: lesson.description,
    phraseCount: lesson.phrases.length,
  }));
}

export function getCuratedLesson(videoId: string): LessonData | null {
  const found = CURATED_LESSONS.find((l) => l.videoId === videoId);
  if (!found) return null;

  return {
    videoId: found.videoId,
    title: found.title,
    channel: found.channel,
    category: found.category,
    level: found.level,
    source: found.source,
    aiEnhanced: found.aiEnhanced,
    phrases: found.phrases,
  };
}
