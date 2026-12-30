import type { CuratedLessonSummary, LessonData } from "./types.js";

interface CuratedEntry extends LessonData {
  durationLabel: string;
  description: string;
  levelDescription: string;
}

const CURATED_LESSONS: CuratedEntry[] = [
  {
    videoId: "Ks0E4iUyxuU",
    title: "Peppa Pig — Going on Holiday with Suzy!",
    channel: "ABC Kids / Peppa Pig",
    category: "Desenho Animado • Viagem",
    level: "Iniciante",
    levelDescription:
      "Inglês Básico (A1–A2): frases muito curtas, fala lenta e vocabulário simples do dia a dia.",
    durationLabel: "1:15",
    description:
      "Peppa e seus amigos viajam de ônibus para as férias. Excelente porta de entrada para acostumar o ouvido com inglês falado sem pressa.",
    source: "curated",
    aiEnhanced: true,
    phrases: [
      {
        id: 0,
        start: 4.9,
        end: 8.5,
        text: "Wonderful dinosaur. Does it have a name?",
        translationPt: "Dinossauro maravilhoso. Ele tem um nome?",
        explanation: {
          summaryPt: "Um elogio ao dinossauro de brinquedo seguido de uma pergunta simples no presente.",
          expressions: [
            {
              term: "wonderful",
              meaningPt: "maravilhoso / incrível",
              example: "We had a wonderful trip!",
            },
          ],
          grammarNotes: [
            "Perguntas no presente simples com 'it' usam o auxiliar 'Does' ('Does it have...?').",
          ],
          pronunciationTip:
            "'Does it' liga o som do 's' ao 'i', soando como 'da-zit'.",
        },
      },
      {
        id: 1,
        start: 11.1,
        end: 13.8,
        text: "Oh, a beautiful name.",
        translationPt: "Ah, um nome lindo.",
        explanation: {
          summaryPt: "Resposta carinhosa elogiando o nome escolhido.",
          expressions: [
            {
              term: "beautiful",
              meaningPt: "bonito / lindo",
              example: "What a beautiful day!",
            },
          ],
          grammarNotes: [
            "Adjetivo ('beautiful') sempre vem antes do substantivo ('name') em inglês.",
          ],
          pronunciationTip:
            "Em 'beautiful', a sílaba tônica é a primeira: BIU-ti-ful.",
        },
      },
      {
        id: 2,
        start: 14.4,
        end: 16.1,
        text: "Can we get up, Daddy?",
        translationPt: "A gente pode levantar, papai?",
        explanation: {
          summaryPt: "As crianças perguntam se podem levantar dos assentos do ônibus.",
          expressions: [
            {
              term: "get up",
              meaningPt: "levantar-se (de uma cadeira ou da cama)",
              example: "Can I get up now?",
            },
          ],
          grammarNotes: [
            "'Can we...?' é usado para pedir permissão de forma simples e educada.",
          ],
          pronunciationTip:
            "'Get up' conecta o 't' ao 'u' com som fluido ('ge-tʌp').",
        },
      },
      {
        id: 3,
        start: 16.2,
        end: 18.45,
        text: "Uh, no, you have to stay in your seats.",
        translationPt: "Hum, não, vocês têm que ficar nos seus assentos.",
        explanation: {
          summaryPt: "Daddy Pig explica que é obrigatório permanecer sentado durante a viagem.",
          expressions: [
            {
              term: "have to",
              meaningPt: "ter que / precisar (indica regra ou obrigação)",
              example: "You have to wear a seatbelt.",
            },
          ],
          grammarNotes: [
            "'Stay in your seats' usa o plural 'seats' porque ele fala com várias crianças.",
          ],
          pronunciationTip:
            "No inglês falado, 'have to' costuma soar como 'haf-to'.",
        },
      },
      {
        id: 4,
        start: 18.5,
        end: 22.0,
        text: "Unless you need the toilet, there's one on the coach.",
        translationPt: "A menos que precisem ir ao banheiro, tem um no ônibus de viagem.",
        explanation: {
          summaryPt: "Ele abre uma exceção caso alguém precise usar o banheiro do ônibus.",
          expressions: [
            {
              term: "unless",
              meaningPt: "a menos que / a não ser que",
              example: "Don't leave unless I call you.",
            },
            {
              term: "coach",
              meaningPt: "ônibus de viagem / rodoviário (muito usado no inglês britânico)",
              example: "We traveled to London by coach.",
            },
          ],
          grammarNotes: [
            "'There's one' evita repetir a palavra 'toilet' ('há um').",
          ],
          pronunciationTip:
            "'One on the' liga suavemente em 'wa-non-the'.",
        },
      },
      {
        id: 5,
        start: 27.8,
        end: 30.8,
        text: "I shall need the loo soon.",
        translationPt: "Eu vou precisar ir ao banheiro em breve.",
        explanation: {
          summaryPt: "Um dos passageiros avisa educadamente que logo precisará usar o banheiro.",
          expressions: [
            {
              term: "the loo",
              meaningPt: "o banheiro (gíria super comum e educada no inglês britânico)",
              example: "Excuse me, where is the loo?",
            },
          ],
          grammarNotes: [
            "'Shall' é usado no inglês britânico para futuro com 'I/we' (equivalente a 'will').",
          ],
          pronunciationTip:
            "'Loo' tem som longo de 'u': /luː/.",
        },
      },
      {
        id: 6,
        start: 32.5,
        end: 34.3,
        text: "Oh, but I don't.",
        translationPt: "Ah, mas eu não preciso.",
        explanation: {
          summaryPt: "Resposta curta negando a frase anterior sem precisar repetir o verbo.",
          expressions: [
            {
              term: "I don't",
              meaningPt: "eu não (resposta curta no presente simples)",
              example: "He likes coffee, but I don't.",
            },
          ],
          grammarNotes: [
            "Em inglês, respostas curtas usam apenas o auxiliar ('I don't') em vez de repetir 'I don't need the loo'.",
          ],
          pronunciationTip:
            "Perceba a entonação clara em 'don't' no final da frase.",
        },
      },
      {
        id: 7,
        start: 34.4,
        end: 36.0,
        text: "Me, neither.",
        translationPt: "Nem eu.",
        explanation: {
          summaryPt: "Forma super natural de concordar com uma frase negativa.",
          expressions: [
            {
              term: "Me neither",
              meaningPt: "Nem eu / Eu também não (usado para concordar com frases negativas)",
              example: "I'm not hungry. — Me neither.",
            },
          ],
          grammarNotes: [
            "Use 'Me too' para concordar com frases afirmativas e 'Me neither' para negativas.",
          ],
          pronunciationTip:
            "'Neither' pode ser pronunciado /ˈnaɪ.ðər/ ou /ˈniː.ðər/ — ambas são corretas.",
        },
      },
      {
        id: 8,
        start: 36.8,
        end: 42.6,
        text: "Bing bong. Attention passengers, things are about to get a bit bumpy.",
        translationPt: "Bim bom. Atenção passageiros, as coisas estão prestes a ficar um pouco trepidantes.",
        explanation: {
          summaryPt: "Aviso pelo alto-falante do ônibus antes de passar por uma estrada esburacada.",
          expressions: [
            {
              term: "be about to",
              meaningPt: "estar prestes a (algo que vai acontecer já já)",
              example: "The movie is about to start.",
            },
            {
              term: "a bit bumpy",
              meaningPt: "um pouco trepidante / esburacado",
              example: "The flight was a bit bumpy.",
            },
          ],
          grammarNotes: [
            "'Get + adjetivo' ('get bumpy') indica mudança de estado ('ficar trepidante').",
          ],
          pronunciationTip:
            "No inglês britânico, 'a bit' tem o 't' bem articulado e curto.",
        },
      },
      {
        id: 9,
        start: 54.5,
        end: 57.2,
        text: "It's like a roller coaster.",
        translationPt: "É igual a uma montanha-russa.",
        explanation: {
          summaryPt: "As crianças se divertem comparando o balanço do ônibus a uma montanha-russa.",
          expressions: [
            {
              term: "roller coaster",
              meaningPt: "montanha-russa",
              example: "I love riding roller coasters.",
            },
          ],
          grammarNotes: [
            "'It's like...' é a forma mais simples de fazer comparações em inglês ('parece / é como...').",
          ],
          pronunciationTip:
            "'Like a' se junta naturalmente como 'lai-kə'.",
        },
      },
      {
        id: 10,
        start: 60.8,
        end: 64.9,
        text: "Bing bong. There'll be no more bumps for the rest of the journey.",
        translationPt: "Bim bom. Não haverá mais solavancos pelo resto da viagem.",
        explanation: {
          summaryPt: "O motorista avisa que a estrada voltou a ficar lisa até o final da viagem.",
          expressions: [
            {
              term: "for the rest of the journey",
              meaningPt: "pelo resto da viagem",
              example: "She slept for the rest of the journey.",
            },
          ],
          grammarNotes: [
            "'There'll be' é a contração de 'There will be' ('haverá').",
          ],
          pronunciationTip:
            "'Rest of the' liga suavemente em 'res-təv-the'.",
        },
      },
      {
        id: 11,
        start: 68.4,
        end: 73.2,
        text: "Dr. Hamster, this is your stop. Have a lovely time.",
        translationPt: "Dra. Hamster, esta é a sua parada. Aproveite bastante.",
        explanation: {
          summaryPt: "O motorista anuncia a parada da Dra. Hamster e deseja um ótimo passeio.",
          expressions: [
            {
              term: "Have a lovely time",
              meaningPt: "Aproveite muito / Divirta-se (expressão super comum no Reino Unido)",
              example: "Enjoy the party—have a lovely time!",
            },
          ],
          grammarNotes: [
            "'This is your stop' é a frase exata usada em ônibus e trens para indicar onde descer.",
          ],
          pronunciationTip:
            "'This is' junta os sons como 'thi-siz'.",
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
    levelDescription:
      "Inglês Básico a Pré-Intermediário (A2–B1): fala pausada, ótima dicção americana e vocabulário útil sobre hábitos.",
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
  {
    videoId: "hThy6_fuLvI",
    title: "The Avengers — Discussão no Laboratório (Cena Clássica)",
    channel: "Marvel / The Avengers (2012)",
    category: "Filme • Ação",
    level: "Iniciante",
    levelDescription:
      "Inglês Básico a Pré-Intermediário (A2): falas mais pausadas e diretas que em séries de comédia, com ótima separação entre personagens.",
    durationLabel: "0:48",
    description:
      "Bruce Banner, Natasha, Nick Fury e Thor discutem sobre os planos da S.H.I.E.L.D. Diálogos dramáticos, claros e fáceis de acompanhar frase por frase.",
    source: "curated",
    aiEnhanced: true,
    phrases: [
      {
        id: 0,
        start: 0.15,
        end: 3.1,
        text: "You want to think about removing yourself from this environment, Doctor?",
        translationPt: "Você quer pensar em se retirar deste ambiente, Doutor?",
        explanation: {
          summaryPt: "Natasha sugere com cautela que Bruce Banner se afaste antes que a tensão aumente.",
          expressions: [
            {
              term: "remove yourself from",
              meaningPt: "afastar-se / retirar-se de um lugar ou situação",
              example: "Sometimes it's best to remove yourself from an argument.",
            },
          ],
          grammarNotes: [
            "Após preposição ('about'), o verbo entra na forma '-ing' ('about removing').",
          ],
          pronunciationTip:
            "'Want to' na fala americana soa suavizado como 'wanna'.",
        },
      },
      {
        id: 1,
        start: 3.15,
        end: 5.15,
        text: "I was in Calcutta. I was pretty well removed.",
        translationPt: "Eu estava em Calcutá. Eu já estava bem afastado.",
        explanation: {
          summaryPt: "Bruce responde com ironia que já vivia isolado do outro lado do mundo antes de o chamarem.",
          expressions: [
            {
              term: "pretty well",
              meaningPt: "bem / bastante (intensificador informal)",
              example: "The problem is pretty well solved.",
            },
          ],
          grammarNotes: [
            "'I was' é o passado simples do verbo 'be' (eu estava).",
          ],
          pronunciationTip:
            "Em 'pretty well', o 'tt' de 'pretty' soa leve como um 'r' suave.",
        },
      },
      {
        id: 2,
        start: 5.3,
        end: 6.75,
        text: "Loki is manipulating you.",
        translationPt: "O Loki está manipulando você.",
        explanation: {
          summaryPt: "Natasha alerta que Loki está provocando a briga de propósito.",
          expressions: [
            {
              term: "manipulate",
              meaningPt: "manipular (cognato direto com o português)",
              example: "Don't let him manipulate your decisions.",
            },
          ],
          grammarNotes: [
            "Present Continuous ('is manipulating') indica uma ação acontecendo agora mesmo.",
          ],
          pronunciationTip:
            "A tônica de 'manipulating' cai no 'ni': ma-NI-pyu-lei-ting.",
        },
      },
      {
        id: 3,
        start: 6.85,
        end: 8.28,
        text: "And you've been doing what, exactly?",
        translationPt: "E você tem feito o quê, exatamente?",
        explanation: {
          summaryPt: "Bruce rebate acusando a própria Natasha de também tê-lo manipulado.",
          expressions: [
            {
              term: "what, exactly?",
              meaningPt: "o quê, exatamente? (usado para cobrar sinceridade ou confrontar)",
              example: "What exactly are you trying to say?",
            },
          ],
          grammarNotes: [
            "'You've been doing' usa Present Perfect Continuous ('have been + -ing') para ações contínuas até agora.",
          ],
          pronunciationTip:
            "'You've been' soa bem rápido, próximo de 'yuv-bin'.",
        },
      },
      {
        id: 4,
        start: 9.95,
        end: 12.75,
        text: "Yes, and I'm not leaving because suddenly you get a little twitchy.",
        translationPt: "Sim, e eu não vou embora só porque de repente você ficou um pouco nervosa.",
        explanation: {
          summaryPt: "Bruce deixa claro que não vai sair da sala só porque ela ficou tensa.",
          expressions: [
            {
              term: "get a little twitchy",
              meaningPt: "ficar um pouco nervoso / agitado / apreensivo",
              example: "He gets a little twitchy before exams.",
            },
          ],
          grammarNotes: [
            "'I'm not leaving' usa Present Continuous com sentido de decisão imediata ('não vou sair').",
          ],
          pronunciationTip:
            "'A little' no inglês americano costuma soar como 'a li-dl'.",
        },
      },
      {
        id: 5,
        start: 12.9,
        end: 18.4,
        text: "I'd like to know why S.H.I.E.L.D. is using the Tesseract to build weapons of mass destruction.",
        translationPt: "Eu gostaria de saber por que a S.H.I.E.L.D. está usando o Tesseract para construir armas de destruição em massa.",
        explanation: {
          summaryPt: "Bruce confronta Nick Fury diretamente sobre o projeto secreto da agência.",
          expressions: [
            {
              term: "I'd like to know",
              meaningPt: "Eu gostaria de saber (forma educada ou firme de cobrar uma explicação)",
              example: "I'd like to know what happened here.",
            },
            {
              term: "weapons of mass destruction",
              meaningPt: "armas de destruição em massa",
              example: "They were secretly building dangerous weapons.",
            },
          ],
          grammarNotes: [
            "'I'd like' = 'I would like'. Após 'why' em pergunta indireta, a ordem fica normal ('why S.H.I.E.L.D. is using', e não 'is S.H.I.E.L.D.').",
          ],
          pronunciationTip:
            "Os pontos de 'S.H.I.E.L.D.' são preenchidos automaticamente — basta digitar SHIELD!",
        },
      },
      {
        id: 6,
        start: 19.0,
        end: 20.3,
        text: "Because of him.",
        translationPt: "Por causa dele.",
        explanation: {
          summaryPt: "Nick Fury aponta para Thor como justificativa para as armas.",
          expressions: [
            {
              term: "because of",
              meaningPt: "por causa de (sempre seguido de substantivo ou pronome, como 'him')",
              example: "We stayed home because of the rain.",
            },
          ],
          grammarNotes: [
            "Diferença importante: 'because' vem antes de frase com verbo; 'because of' vem antes de pessoa/coisa.",
          ],
          pronunciationTip:
            "'Because of him' liga tudo em 'bi-kʌ-zəv-him'.",
        },
      },
      {
        id: 7,
        start: 21.0,
        end: 22.15,
        text: "Me?",
        translationPt: "Eu?",
        explanation: {
          summaryPt: "Thor reage surpreso ao ser apontado por Fury.",
          expressions: [
            {
              term: "Me?",
              meaningPt: "Eu? (usa-se 'Me?' em vez de 'I?' quando a palavra está sozinha)",
              example: "Who wants pizza? — Me!",
            },
          ],
          grammarNotes: [
            "Em respostas isoladas de uma palavra, o inglês natural sempre usa pronome objeto ('Me?', 'Him?').",
          ],
          pronunciationTip:
            "Entonação subindo no final marca claramente a pergunta de surpresa.",
        },
      },
      {
        id: 8,
        start: 23.35,
        end: 29.12,
        text: "Last year, Earth had a visitor from another planet who had a grudge match that leveled a small town.",
        translationPt: "No ano passado, a Terra recebeu um visitante de outro planeta que teve uma briga pessoal que arrasou uma cidade pequena.",
        explanation: {
          summaryPt: "Fury lembra a batalha do primeiro filme do Thor no Novo México.",
          expressions: [
            {
              term: "grudge match",
              meaningPt: "acerto de contas / briga por rancor pessoal",
              example: "The rematch felt like a personal grudge match.",
            },
            {
              term: "level a town",
              meaningPt: "arrasar / destruir completamente uma cidade (deixar no chão)",
              example: "The storm leveled several old buildings.",
            },
          ],
          grammarNotes: [
            "'Who' retoma pessoa ('a visitor'); 'that' retoma coisa/evento ('a grudge match').",
          ],
          pronunciationTip:
            "'Last year' junta o 't' ao 'y', soando próximo de 'las-tcheer'.",
        },
      },
      {
        id: 9,
        start: 35.2,
        end: 37.42,
        text: "My people want nothing but peace with your planet.",
        translationPt: "Meu povo não quer nada além de paz com o seu planeta.",
        explanation: {
          summaryPt: "Thor defende Asgard afirmando que suas intenções são pacíficas.",
          expressions: [
            {
              term: "nothing but",
              meaningPt: "nada além de / apenas",
              example: "I have nothing but respect for you.",
            },
          ],
          grammarNotes: [
            "'People' em inglês é plural ('My people want', sem 's' no verbo).",
          ],
          pronunciationTip:
            "'Peace' (/piːs/) tem som longo de 'i', igual a 'piece'.",
        },
      },
      {
        id: 10,
        start: 37.55,
        end: 39.65,
        text: "But you're not the only people out there, are you?",
        translationPt: "Mas vocês não são o único povo lá fora, são?",
        explanation: {
          summaryPt: "Fury argumenta que existem outras ameaças no universo além de Asgard.",
          expressions: [
            {
              term: "out there",
              meaningPt: "lá fora (no mundo / no universo)",
              example: "There are millions of stars out there.",
            },
          ],
          grammarNotes: [
            "'...are you?' é uma question tag: como a frase principal é negativa ('you're not'), a tag no final é afirmativa ('are you?').",
          ],
          pronunciationTip:
            "'Out there' suaviza o 't' antes do 'th'.",
        },
      },
      {
        id: 11,
        start: 39.7,
        end: 41.65,
        text: "And you're not the only threat.",
        translationPt: "E você não é a única ameaça.",
        explanation: {
          summaryPt: "Fury amplia o argumento para outras ameaças emergentes na Terra.",
          expressions: [
            {
              term: "threat",
              meaningPt: "ameaça",
              example: "Climate change is a serious threat.",
            },
          ],
          grammarNotes: [
            "'The only' significa 'o único / a única'.",
          ],
          pronunciationTip:
            "'Threat' rima com 'met' (/θrɛt/), com o 'th' sem voz no começo.",
        },
      },
    ],
  },
  {
    videoId: "8w3wmQAMoxQ",
    title: "Friends — Pivot! (A Cena do Sofá)",
    channel: "TBS / Friends",
    category: "Série • Comédia",
    level: "Intermediário",
    levelDescription:
      "Inglês Intermediário (B1): fala rápida de sitcom americana, contrações naturais ('gonna', 'wouldn't') e humor cotidiano.",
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
    videoId: "Qgr4dcsY-60",
    title: "Harry Potter — It's Leviosa, Not Leviosar!",
    channel: "Harry Potter (Oficial)",
    category: "Filme • Sotaque Britânico",
    level: "Intermediário",
    levelDescription:
      "Inglês Intermediário (B1): sotaque britânico autêntico, entonação expressiva e expressões típicas do Reino Unido.",
    durationLabel: "1:12",
    description:
      "A aula clássica de Feitiços em Hogwarts com Hermione, Ron e o Professor Flitwick. Ideal para treinar inglês britânico e expressões idiomáticas curtas.",
    source: "curated",
    aiEnhanced: true,
    phrases: [
      {
        id: 0,
        start: 4.25,
        end: 8.3,
        text: "Stop, stop, stop! You're going to take someone's eye out.",
        translationPt: "Para, para, para! Você vai arrancar o olho de alguém.",
        explanation: {
          summaryPt: "Hermione interrompe Ron porque ele está agitando a varinha forte demais.",
          expressions: [
            {
              term: "take someone's eye out",
              meaningPt: "arrancar / furar o olho de alguém (aviso clássico quando alguém balança algo pontudo)",
              example: "Be careful with that umbrella, you'll take someone's eye out!",
            },
          ],
          grammarNotes: [
            "'Someone's' usa apóstrofo + 's' para indicar posse ('o olho de alguém').",
          ],
          pronunciationTip:
            "No sotaque britânico da Hermione, o 't' de 'out' é bem pronunciado.",
        },
      },
      {
        id: 1,
        start: 8.38,
        end: 10.65,
        text: "Besides, you're saying it wrong.",
        translationPt: "Além disso, você está falando errado.",
        explanation: {
          summaryPt: "Hermione acrescenta que o problema não é só o movimento, mas também a pronúncia.",
          expressions: [
            {
              term: "besides",
              meaningPt: "além disso / fora isso (usado para adicionar mais um argumento)",
              example: "I don't want to go out; besides, it's raining.",
            },
          ],
          grammarNotes: [
            "'You're saying it wrong' usa Present Continuous para algo acontecendo no momento.",
          ],
          pronunciationTip:
            "'Wrong' começa com som de 'r' — o 'w' inicial é totalmente mudo (/rɒŋ/).",
        },
      },
      {
        id: 2,
        start: 10.72,
        end: 14.8,
        text: "It's Leviosa, not Leviosar.",
        translationPt: "É Leviôsa, não Leviosá.",
        explanation: {
          summaryPt: "Uma das falas mais famosas do cinema, mostrando a importância da sílaba tônica em inglês!",
          expressions: [
            {
              term: "It's X, not Y",
              meaningPt: "É X, não Y (estrutura direta para corrigir pronúncia ou informação)",
              example: "It's pronounced 'receipt', not 'receip-t'.",
            },
          ],
          grammarNotes: [
            "No inglês britânico, a terminação '-ar' soa longa e sem o 'r' retroflexo americano.",
          ],
          pronunciationTip:
            "A cena brinca exatamente com o 'word stress' (sílaba tônica), algo fundamental no inglês real.",
        },
      },
      {
        id: 3,
        start: 15.05,
        end: 18.0,
        text: "You do it then, if you're so clever. Go on, go on.",
        translationPt: "Faz você então, se você é tão esperta. Vai lá, vai lá.",
        explanation: {
          summaryPt: "Ron fica irritado com a correção e desafia Hermione a fazer o feitiço.",
          expressions: [
            {
              term: "so clever",
              meaningPt: "tão esperto / inteligente (muito comum no inglês britânico no lugar de 'smart')",
              example: "That was a very clever solution.",
            },
            {
              term: "go on",
              meaningPt: "vai lá / manda ver / pode fazer",
              example: "Go on, give it a try!",
            },
          ],
          grammarNotes: [
            "Colocar 'You' antes do imperativo ('You do it') adiciona ênfase e tom de desafio.",
          ],
          pronunciationTip:
            "No sotaque britânico do Ron, 'clever' termina com som suave de vogal ('cle-və').",
        },
      },
      {
        id: 4,
        start: 18.02,
        end: 20.1,
        text: "Wingardium Leviosa.",
        translationPt: "Wingardium Leviosa.",
        explanation: {
          summaryPt: "Hermione pronuncia o feitiço perfeitamente e faz a pena levitar.",
          expressions: [
            {
              term: "Wingardium Leviosa",
              meaningPt: "Feitiço de levitação em Harry Potter (vem de 'wing' = asa + 'levis' = leve)",
            },
          ],
          grammarNotes: [
            "Nomes de feitiços mantêm iniciais maiúsculas como nomes próprios.",
          ],
          pronunciationTip:
            "Ouça como ela acentua claramente o 'O' em 'Levi-O-sa'.",
        },
      },
      {
        id: 5,
        start: 31.2,
        end: 37.9,
        text: "Oh, well done! See here, everyone! Miss Granger's done it! Oh, splendid!",
        translationPt: "Ah, muito bem! Olhem aqui, pessoal! A senhorita Granger conseguiu! Ah, esplêndido!",
        explanation: {
          summaryPt: "O Professor Flitwick comemora entusiasmado o sucesso de Hermione diante da turma.",
          expressions: [
            {
              term: "well done",
              meaningPt: "muito bem! / parabéns! (elogio clássico no inglês britânico)",
              example: "Well done on passing the test!",
            },
            {
              term: "splendid",
              meaningPt: "esplêndido / excelente (expressão bem britânica)",
              example: "What a splendid idea!",
            },
          ],
          grammarNotes: [
            "'Miss Granger's done it' = 'Miss Granger has done it' (Present Perfect indicando conquista recente).",
          ],
          pronunciationTip:
            "'Done it' se conecta suavemente como 'dʌ-nit'.",
        },
      },
      {
        id: 6,
        start: 40.1,
        end: 41.7,
        text: "Well done, dear.",
        translationPt: "Muito bem, querida.",
        explanation: {
          summaryPt: "Flitwick elogia Hermione mais uma vez de forma afetuosa.",
          expressions: [
            {
              term: "dear",
              meaningPt: "querido / querida (forma gentil e tradicional usada por pessoas mais velhas no Reino Unido)",
              example: "Thank you, dear.",
            },
          ],
          grammarNotes: [
            "Vocativo ('dear') sempre vem separado por vírgula.",
          ],
          pronunciationTip:
            "No inglês britânico, 'dear' soa como /dɪə/ sem puxar o 'r' final.",
        },
      },
      {
        id: 7,
        start: 46.45,
        end: 50.6,
        text: "I think we're going to need another feather over here, Professor.",
        translationPt: "Eu acho que vamos precisar de outra pena aqui, Professor.",
        explanation: {
          summaryPt: "Depois que a pena de Seamus explode, Harry avisa calmamente o professor.",
          expressions: [
            {
              term: "over here",
              meaningPt: "bem aqui / deste lado",
              example: "Could you bring the chair over here?",
            },
          ],
          grammarNotes: [
            "'Another' = 'um outro / uma outra' (sempre usado antes de substantivo no singular: 'another feather').",
          ],
          pronunciationTip:
            "Em 'feather', o 'ea' tem som curto de 'é' (/ˈfɛð.ər/), igual a 'weather'.",
        },
      },
    ],
  },
  {
    videoId: "t25LxJkZ1Ng",
    title: "BBC Learning English — Morning Routine: Phrasal Verbs",
    channel: "BBC Learning English",
    category: "Aula • Phrasal Verbs",
    level: "Intermediário",
    levelDescription:
      "Inglês Intermediário (B1–B2): foco em phrasal verbs reais do cotidiano (go off, wake up, sleep in, pick out) com explicação clara em inglês.",
    durationLabel: "1:35",
    description:
      "Georgie (BBC) conta sua rotina matinal usando phrasal verbs essenciais e explica o sentido de cada um logo em seguida. Perfeito para expandir vocabulário natural.",
    source: "curated",
    aiEnhanced: true,
    phrases: [
      {
        id: 0,
        start: 10.45,
        end: 12.65,
        text: "Good morning!",
        translationPt: "Bom dia!",
        explanation: {
          summaryPt: "Abertura animada da aula sobre rotina matinal.",
          expressions: [
            {
              term: "Good morning",
              meaningPt: "Bom dia",
              example: "Good morning! Did you sleep well?",
            },
          ],
          grammarNotes: [
            "Saudação padrão usada do amanhecer até o meio-dia.",
          ],
          pronunciationTip:
            "No inglês britânico, 'morning' tem 'o' longo e sem 'r' forte: 'mó-ning'.",
        },
      },
      {
        id: 1,
        start: 12.68,
        end: 21.34,
        text: "This is Georgie from BBC Learning English and today we're learning some phrasal verbs that you can use to talk about your morning routine.",
        translationPt: "Aqui é a Georgie da BBC Learning English e hoje vamos aprender alguns phrasal verbs que você pode usar para falar sobre sua rotina matinal.",
        explanation: {
          summaryPt: "Georgie se apresenta e explica o objetivo da aula: phrasal verbs para falar da manhã.",
          expressions: [
            {
              term: "morning routine",
              meaningPt: "rotina matinal",
              example: "Coffee is an essential part of my morning routine.",
            },
          ],
          grammarNotes: [
            "'We're learning' usa Present Continuous para descrever o tema da aula de hoje.",
          ],
          pronunciationTip:
            "'Talk about' liga suavemente em 'tó-kə-baut'.",
        },
      },
      {
        id: 2,
        start: 21.36,
        end: 22.82,
        text: "Let's start from the beginning.",
        translationPt: "Vamos começar do começo.",
        explanation: {
          summaryPt: "Frase ótima de organização para iniciar uma explicação passo a passo.",
          expressions: [
            {
              term: "from the beginning",
              meaningPt: "do começo / desde o início",
              example: "Let's practice the song from the beginning.",
            },
          ],
          grammarNotes: [
            "'Let's' = 'Let us' (usado para convites: 'vamos...').",
          ],
          pronunciationTip:
            "'Beginning' tem a tônica no meio: bi-GUI-ning.",
        },
      },
      {
        id: 3,
        start: 22.84,
        end: 26.58,
        text: "First, my alarm goes off.",
        translationPt: "Primeiro, o meu despertador toca (dispara).",
        explanation: {
          summaryPt: "Primeiro phrasal verb da rotina: o alarme disparar.",
          expressions: [
            {
              term: "go off",
              meaningPt: "tocar / disparar (falando de alarme, despertador ou sirene)",
              example: "My alarm goes off at 7 a.m. every day.",
            },
          ],
          grammarNotes: [
            "Na 3ª pessoa do singular ('my alarm'), 'go' vira 'goes'.",
          ],
          pronunciationTip:
            "'Goes off' conecta o som de 'z' ao 'o': 'gou-zof'.",
        },
      },
      {
        id: 4,
        start: 26.6,
        end: 35.38,
        text: "Then I wake up, but I decide I have time to sleep in. After a while I wake up,",
        translationPt: "Então eu acordo, mas decido que tenho tempo para dormir até mais tarde. Depois de um tempo eu acordo,",
        explanation: {
          summaryPt: "Ela apresenta 'wake up' (acordar) e 'sleep in' (dormir além do horário normal).",
          expressions: [
            {
              term: "wake up",
              meaningPt: "acordar (abrir os olhos e parar de dormir)",
              example: "I usually wake up early.",
            },
            {
              term: "sleep in",
              meaningPt: "dormir até mais tarde / ficar na cama além da hora habitual",
              example: "I love to sleep in on Sundays.",
            },
          ],
          grammarNotes: [
            "'After a while' significa 'depois de um tempo'.",
          ],
          pronunciationTip:
            "'Wake up' liga em 'wei-kʌp' e 'sleep in' liga em 'sli-pin'.",
        },
      },
      {
        id: 5,
        start: 35.4,
        end: 40.98,
        text: "I get up and then I put on my gym clothes.",
        translationPt: "eu levanto da cama e então visto minhas roupas de academia.",
        explanation: {
          summaryPt: "Diferença entre 'wake up' (acordar) e 'get up' (sair da cama), mais 'put on' (vestir).",
          expressions: [
            {
              term: "get up",
              meaningPt: "levantar-se da cama",
              example: "It's hard to get up when it's cold.",
            },
            {
              term: "put on",
              meaningPt: "vestir / colocar (roupa, sapato, óculos)",
              example: "Put on a jacket, it's windy outside.",
            },
          ],
          grammarNotes: [
            "'Clothes' é sempre plural em inglês.",
          ],
          pronunciationTip:
            "Em 'clothes', o 'th' quase não aparece na fala rápida — soa bem parecido com 'clouz'.",
        },
      },
      {
        id: 6,
        start: 41.88,
        end: 43.98,
        text: "I work out.",
        translationPt: "Eu malho / faço exercício.",
        explanation: {
          summaryPt: "Um dos phrasal verbs mais usados no inglês moderno para treinar/exercitar-se.",
          expressions: [
            {
              term: "work out",
              meaningPt: "malhar / treinar / fazer exercícios físicos",
              example: "She works out three times a week.",
            },
          ],
          grammarNotes: [
            "Note a diferença: 'work out' (verbo separado) = malhar; 'workout' (junto) = o treino (substantivo).",
          ],
          pronunciationTip:
            "'Work out' se conecta em 'wɜː-kaut'.",
        },
      },
      {
        id: 7,
        start: 44.08,
        end: 49.98,
        text: "Then, after showering, I pick out an outfit to put on.",
        translationPt: "Depois, após tomar banho, eu escolho uma roupa para vestir.",
        explanation: {
          summaryPt: "Mais um phrasal verb muito natural: 'pick out' (escolher entre várias opções).",
          expressions: [
            {
              term: "pick out",
              meaningPt: "escolher / selecionar (algo entre várias opções)",
              example: "Help me pick out a gift for my mom.",
            },
            {
              term: "outfit",
              meaningPt: "conjunto de roupa / look completo",
              example: "I love your outfit today!",
            },
          ],
          grammarNotes: [
            "Depois de 'after', quando não há sujeito explícito, usamos o verbo com '-ing' ('after showering').",
          ],
          pronunciationTip:
            "'Pick out an outfit' liga tudo de forma contínua: 'pi-kau-tə-naut-fit'.",
        },
      },
      {
        id: 8,
        start: 50.0,
        end: 54.82,
        text: "I get dressed and then I say, 'Good morning, world!'",
        translationPt: "Eu me visto e então digo: 'Bom dia, mundo!'",
        explanation: {
          summaryPt: "Ela encerra a rotina pronta para o dia.",
          expressions: [
            {
              term: "get dressed",
              meaningPt: "vestir-se (de modo geral, diferente de 'put on + peça específica')",
              example: "Give me five minutes to get dressed.",
            },
          ],
          grammarNotes: [
            "Use 'get dressed' sem objeto; use 'put on' quando especificar a roupa ('put on my shoes').",
          ],
          pronunciationTip:
            "O '-ed' final de 'dressed' tem som de 't': /drɛst/.",
        },
      },
      {
        id: 9,
        start: 59.72,
        end: 63.98,
        text: "'Go off' means the alarm starts making a noise.",
        translationPt: "'Go off' significa que o alarme começa a fazer barulho.",
        explanation: {
          summaryPt: "Georgie explica em inglês simples o significado de 'go off'.",
          expressions: [
            {
              term: "make a noise",
              meaningPt: "fazer barulho (colocação fixa com 'make', nunca 'do')",
              example: "Shh, don't make a noise!",
            },
          ],
          grammarNotes: [
            "'Start' pode ser seguido de '-ing' ('starts making') ou 'to' ('starts to make').",
          ],
          pronunciationTip:
            "'Starts making' suaviza o segundo 't' na transição para o 'm'.",
        },
      },
      {
        id: 10,
        start: 70.8,
        end: 76.38,
        text: "'Wake up', a basic one, means you open your eyes and stop sleeping.",
        translationPt: "'Wake up', um básico, significa abrir os olhos e parar de dormir.",
        explanation: {
          summaryPt: "Definição direta de 'wake up' em contraste com 'get up'.",
          expressions: [
            {
              term: "a basic one",
              meaningPt: "um (verbo) básico",
              example: "Let's start with a basic one.",
            },
          ],
          grammarNotes: [
            "'Stop + -ing' ('stop sleeping') significa interromper uma ação que estava acontecendo.",
          ],
          pronunciationTip:
            "'Open your eyes' conecta suavemente em 'ou-pə-nyɔː-raiz'.",
        },
      },
      {
        id: 11,
        start: 76.4,
        end: 85.85,
        text: "'Sleep in' means continue sleeping after the time you usually wake up. Lots of people like sleeping in at the weekends.",
        translationPt: "'Sleep in' significa continuar dormindo depois da hora em que você normalmente acorda. Muitas pessoas gostam de dormir até mais tarde nos fins de semana.",
        explanation: {
          summaryPt: "Explicação e exemplo real do phrasal verb 'sleep in'.",
          expressions: [
            {
              term: "at the weekends",
              meaningPt: "nos fins de semana (forma britânica; nos EUA diz-se 'on weekends')",
              example: "What do you like doing at the weekends?",
            },
          ],
          grammarNotes: [
            "'Lots of people' = 'Muitas pessoas' (sinônimo mais informal de 'many people').",
          ],
          pronunciationTip:
            "'Lots of' liga o 's' ao 'o': 'lót-səv'.",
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
    levelDescription: lesson.levelDescription,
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
    levelDescription: found.levelDescription,
    source: found.source,
    aiEnhanced: found.aiEnhanced,
    phrases: found.phrases,
  };
}
