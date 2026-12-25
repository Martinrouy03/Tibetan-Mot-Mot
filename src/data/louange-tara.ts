import type { PracticeText } from "../types";

export const louangeTara: PracticeText = {
  id: "louange-tara",
  title: "Louange à Tara",
  tibetanTitle: "སྒྲོལ་མའི་བསྟོད་པ།",
  thumbnail: "/TaraVerte.jpg",
  audioSrc: "/audio/GreenTaraPraise.mp3",
  sections: [
    {
      id: "lt-intro",
      title: "",
      phrases: [
        {
          id: "lt-intro-1",
          type: "normal",
          tibetan: "ཨོཾ་རྗེ་བཙུན་མ་འཕགས་མ་སྒྲོལ་མ་ལ་ཕྱག་འཚལ་ལོ།",
          phonetics: "om / djé tsun ma / pak ma / dreul ma la / tcha tsel lo",
          translation:
            "OM. Je rends hommage à la très vénérable et noble Libératrice.",
          words: [
            { tibetan: "ཨོཾ་", phonetics: "om", translation: "OM" },
            {
              tibetan: "རྗེ་བཙུན་མ་",
              phonetics: "djé tsun ma",
              translation: "très vénérable",
            },
            { tibetan: "འཕགས་མ་", phonetics: "pak ma", translation: "noble" },
            {
              tibetan: "སྒྲོལ་མ་ལ་",
              phonetics: "dreul ma la",
              translation: "à la Libératrice",
            },
            {
              tibetan: "ཕྱག་འཚལ་ལོ།",
              phonetics: "tcha tsel lo",
              translation: "je rends hommage",
            },
          ],
        },
      ],
    },
    {
      id: "lt-mantra-racine",
      title: "",
      phrases: [
        {
          id: "lt-racine-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "Mantra-racine",
          words: [],
        },
        {
          id: "lt-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ཏཱ་རེ་མྱུར་མ་དཔའ་མོ།",
          phonetics: "tcha tsel / ta ré / nyour ma / pa mo",
          translation: "Je rends hommage à Taré, la prompte et courageuse",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            { tibetan: "ཏཱ་རེ་", phonetics: "ta ré", translation: "Taré" },
            {
              tibetan: "མྱུར་མ་",
              phonetics: "nyour ma",
              translation: "prompte",
            },
            {
              tibetan: "དཔའ་མོ།",
              phonetics: "pa mo",
              translation: "courageuse",
            },
          ],
        },
        {
          id: "lt-2",
          type: "normal",
          tibetan: "ཏུཏྟཱ་ར་ཡིས་འཇིགས་པ་སེལ་མ།",
          phonetics: "tutta ra yi / djik pa / sel ma",
          translation: "qui par TUTTARA dissipe toute peur,",
          words: [
            {
              tibetan: "ཏུཏྟཱ་ར་ཡིས་",
              phonetics: "tutta ra yi",
              translation: "par TUTTARA",
            },
            { tibetan: "འཇིགས་པ་", phonetics: "djik pa", translation: "peur" },
            { tibetan: "སེལ་མ།", phonetics: "sel ma", translation: "dissipe" },
          ],
        },
        {
          id: "lt-3",
          type: "normal",
          tibetan: "ཏུ་རེས་དོན་ཀུན་སྦྱིན་པའི་སྒྲོལ་མ།",
          phonetics: "tou ré / teun kun / djin peï / dreul ma",
          translation: "par Touré libère et accorde tous les bienfaits,",
          words: [
            {
              tibetan: "ཏུ་རེས་",
              phonetics: "tou ré",
              translation: "par Touré",
            },
            {
              tibetan: "དོན་ཀུན་",
              phonetics: "teun kun",
              translation: "tous les bienfaits",
            },
            {
              tibetan: "སྦྱིན་པའི་",
              phonetics: "djin peï",
              translation: "accorde",
            },
            {
              tibetan: "སྒྲོལ་མ།",
              phonetics: "dreul ma",
              translation: "libère",
            },
          ],
        },
        {
          id: "lt-4",
          type: "normal",
          tibetan: "སྭཱ་ཧཱའི་ཡི་གེ་ཁྱོད་ལ་འདུད་དོ།",
          phonetics: "so heï / yi gué / kyeu la / du to",
          translation: "et par SOHA je rends complètement hommage.",
          words: [
            {
              tibetan: "སྭཱ་ཧཱའི་",
              phonetics: "so heï",
              translation: "par SOHA",
            },
            { tibetan: "ཡི་གེ་", phonetics: "yi gué", translation: "syllabe" },
            { tibetan: "ཁྱོད་ལ་", phonetics: "kyeu la", translation: "à toi" },
            {
              tibetan: "འདུད་དོ།",
              phonetics: "du to",
              translation: "je rends hommage",
            },
          ],
        },
      ],
    },
    {
      id: "lt-louanges",
      title: "",
      phrases: [
        // Louange 1
        {
          id: "lt-1-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "1. Dreulma Nyourma Pamo - སྒྲོལ་མ་མྱུར་མ་དཔའ་མོ",
          words: [],
          src: "/21Tara/Tara1.jpg",
        },
        {
          id: "lt-1-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་སྒྲོལ་མ་མྱུར་མ་དཔའ་མོ།",
          phonetics: "tcha tsel / dreul ma / nyour ma / pa mo",
          translation:
            "Je rends hommage à la Libératrice, prompte et courageuse",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "སྒྲོལ་མ་",
              phonetics: "dreul ma",
              translation: "Libératrice",
            },
            {
              tibetan: "མྱུར་མ་",
              phonetics: "nyour ma",
              translation: "prompte",
            },
            {
              tibetan: "དཔའ་མོ།",
              phonetics: "pa mo",
              translation: "courageuse",
            },
          ],
        },
        {
          id: "lt-1-2",
          type: "normal",
          tibetan: "སྤྱན་ནི་སྐད་ཅིག་གློག་དང་འདྲ་མ།",
          phonetics: "tchen ni / ké tchik / lok tang / dra ma",
          translation: "dont l'œil est instantané comme l'éclair,",
          words: [
            {
              tibetan: "སྤྱན་ནི་",
              phonetics: "tchen ni",
              translation: "dont l'œil",
            },
            {
              tibetan: "སྐད་ཅིག་",
              phonetics: "ké tchik",
              translation: "instantané",
            },
            {
              tibetan: "གློག་དང་",
              phonetics: "lok tang",
              translation: "l'éclair",
            },
            { tibetan: "འདྲ་མ།", phonetics: "dra ma", translation: "comme" },
          ],
        },
        {
          id: "lt-1-3",
          type: "normal",
          tibetan: "འཇིག་རྟེན་གསུམ་མགོན་ཆུ་སྐྱེས་ཞལ་གྱི།",
          phonetics: "djik ten soum gueun / tchou kyé chal gyi",
          translation: "issue des larmes du protecteur des trois mondes,",
          words: [
            {
              tibetan: "འཇིག་རྟེན་གསུམ་མགོན་",
              phonetics: "djik ten soum gueun",
              translation: "du protecteur des trois mondes",
            },
            {
              tibetan: "ཆུ་སྐྱེས་ཞལ་གྱི།",
              phonetics: "tchou kyé chal gyi",
              translation: "issue des larmes",
            },
          ],
        },
        {
          id: "lt-1-4",
          type: "normal",
          tibetan: "གེ་སར་བྱེ་བ་ལས་ནི་བྱུང་མ།",
          phonetics: "gué sar / djé oua / lé ni djoung ma",
          translation: "apparue des étamines ouvertes de la fleur.",
          words: [
            {
              tibetan: "གེ་སར་",
              phonetics: "gué sar",
              translation: "étamines",
            },
            {
              tibetan: "བྱེ་བ་",
              phonetics: "djé oua",
              translation: "ouvertes",
            },
            {
              tibetan: "ལས་ནི་བྱུང་མ།",
              phonetics: "lé ni djoung ma",
              translation: "apparue",
            },
          ],
        },
        // Louange 2
        {
          id: "lt-2-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "2. Dreulma Okar Chen - སྒྲོལ་མ་འོད་དཀར་ཅན་",
          words: [],
          src: "/21Tara/Tara2.jpg",
        },
        {
          id: "lt-2-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་སྟོན་ཀའི་ཟླ་བ་ཀུན་ཏུ།",
          phonetics: "tcha tsel / teun keï / da oua / kun tou",
          translation: "Je rends hommage à celle dont le visage est semblable",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "སྟོན་ཀའི་",
              phonetics: "teun keï",
              translation: "d'automne",
            },
            { tibetan: "ཟླ་བ་", phonetics: "da oua", translation: "lunes" },
            {
              tibetan: "ཀུན་ཏུ།",
              phonetics: "kun tou",
              translation: "entièrement",
            },
          ],
        },
        {
          id: "lt-2-2",
          type: "normal",
          tibetan: "གང་བ་བརྒྱ་ནི་བརྩེགས་པའི་ཞལ་མ།",
          phonetics: "kang oua / gya ni / tsek peï / chal ma",
          translation:
            "à l'amoncellement d'une centaine de lunes d'automne parfaitement pleines qui,",
          words: [
            { tibetan: "གང་བ་", phonetics: "kang oua", translation: "pleines" },
            {
              tibetan: "བརྒྱ་ནི་",
              phonetics: "gya ni",
              translation: "centaine",
            },
            {
              tibetan: "བརྩེགས་པའི་",
              phonetics: "tsek peï",
              translation: "amoncellement",
            },
            { tibetan: "ཞལ་མ།", phonetics: "chal ma", translation: "visage" },
          ],
        },
        {
          id: "lt-2-3",
          type: "normal",
          tibetan: "སྐར་མ་སྟོང་ཕྲག་ཚོགས་པ་རྣམས་ཀྱིས།",
          phonetics: "kar ma / tong trak / tsok pa / nam kyi",
          translation: "brillant de la lumière de mille étoiles,",
          words: [
            { tibetan: "སྐར་མ་", phonetics: "kar ma", translation: "étoiles" },
            {
              tibetan: "སྟོང་ཕྲག་",
              phonetics: "tong trak",
              translation: "mille",
            },
            {
              tibetan: "ཚོགས་པ་",
              phonetics: "tsok pa",
              translation: "rassemblées",
            },
            {
              tibetan: "རྣམས་ཀྱིས།",
              phonetics: "nam kyi",
              translation: "lumière",
            },
          ],
        },
        {
          id: "lt-2-4",
          type: "normal",
          tibetan: "རབ་ཏུ་ཕྱེ་བའི་འོད་རབ་འབར་མ།",
          phonetics: "rap tou / tché oueï / eu rap / bar ma",
          translation: "illumine complètement.",
          words: [
            {
              tibetan: "རབ་ཏུ་",
              phonetics: "rap tou",
              translation: "complètement",
            },
            {
              tibetan: "ཕྱེ་བའི་",
              phonetics: "tché oueï",
              translation: "illumine",
            },
            {
              tibetan: "འོད་རབ་",
              phonetics: "eu rap",
              translation: "lumière intense",
            },
            {
              tibetan: "འབར་མ།",
              phonetics: "bar ma",
              translation: "celle qui flamboie",
            },
          ],
        },
        // Louange 3
        {
          id: "lt-3-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "3. Dreulma Serdok Chen - སྒྲོལ་མ་གསེར་མདོག་ཅན་",
          words: [],
          src: "/21Tara/Tara3.jpg",
        },
        {
          id: "lt-3-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་གསེར་སྔོ་ཆུ་ནས་སྐྱེས་ཀྱི།",
          phonetics: "tcha tsel / ser gno / tchou né kyé kyi",
          translation: "Je rends hommage à celle qui est dorée et bleue,",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "གསེར་སྔོ་",
              phonetics: "ser gno",
              translation: "dorée et bleue",
            },
            {
              tibetan: "ཆུ་ནས་སྐྱེས་ཀྱི།",
              phonetics: "tchou né kyé kyi",
              translation: "née de l'eau",
            },
          ],
        },
        {
          id: "lt-3-2",
          type: "normal",
          tibetan: "པདྨས་ཕྱག་ནི་རྣམ་པར་བརྒྱན་མ།",
          phonetics: "pé mé / tcha ni / nam par / gyen ma",
          translation:
            "dont la main est parfaitement ornée du lotus né de l'eau,",
          words: [
            { tibetan: "པདྨས་", phonetics: "pé mé", translation: "d'un lotus" },
            {
              tibetan: "ཕྱག་ནི་",
              phonetics: "tcha ni",
              translation: "sa main",
            },
            {
              tibetan: "རྣམ་པར་",
              phonetics: "nam par",
              translation: "parfaitement",
            },
            { tibetan: "བརྒྱན་མ།", phonetics: "gyen ma", translation: "ornée" },
          ],
        },
        {
          id: "lt-3-3",
          type: "normal",
          tibetan: "སྦྱིན་པ་བརྩོན་འགྲུས་དཀའ་ཐུབ་ཞི་བ།",
          phonetics: "djin pa / tseun dru / ka thoup / chi oua",
          translation:
            "à celle qui est l'essence du domaine d'activité de la générosité, de l'ardeur enthousiaste, de l'ascèse, de la pacification,",
          words: [
            {
              tibetan: "སྦྱིན་པ་",
              phonetics: "djin pa",
              translation: "générosité",
            },
            {
              tibetan: "བརྩོན་འགྲུས་",
              phonetics: "tseun dru",
              translation: "ardeur enthousiaste",
            },
            {
              tibetan: "དཀའ་ཐུབ་",
              phonetics: "ka thoup",
              translation: "ascèse",
            },
            {
              tibetan: "ཞི་བ།",
              phonetics: "chi oua",
              translation: "pacification",
            },
          ],
        },
        {
          id: "lt-3-4",
          type: "normal",
          tibetan: "བཟོད་པ་བསམ་གཏན་སྤྱོད་ཡུལ་ཉིད་མ།",
          phonetics: "zeu pa / sam ten / tcheu yul / nyi ma",
          translation: "de la patience et de la stabilité méditative.",
          words: [
            {
              tibetan: "བཟོད་པ་",
              phonetics: "zeu pa",
              translation: "patience",
            },
            {
              tibetan: "བསམ་གཏན་",
              phonetics: "sam ten",
              translation: "stabilité méditative",
            },
            {
              tibetan: "སྤྱོད་ཡུལ་",
              phonetics: "tcheu yul",
              translation: "domaine d'activité",
            },
            {
              tibetan: "ཉིད་མ།",
              phonetics: "nyi ma",
              translation: "Celle qui est l'essence même",
            },
          ],
        },
        // Louange 4
        {
          id: "lt-4-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "4. Dreulma Deshinshegpa TsouktorChen - སྒྲོལ་མ་བཞིན་གཤེགས་པའི་གཙུག་ཏོར་ཅན་",
          words: [],
          src: "/21Tara/Tara4.jpg",
        },
        {
          id: "lt-4-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་དེ་བཞིན་གཤེགས་པའི་གཙུག་ཏོར།",
          phonetics: "tcha tsel / té chin shek peï / tsouk tor",
          translation:
            "Je rends hommage à celle qui est l'ouchnicha des tathagata,",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "དེ་བཞིན་གཤེགས་པའི་",
              phonetics: "té chin shek peï",
              translation: "des tathagata",
            },
            {
              tibetan: "གཙུག་ཏོར།",
              phonetics: "tsouk tor",
              translation: "l'ouchnicha",
            },
          ],
        },
        {
          id: "lt-4-2",
          type: "normal",
          tibetan: "མཐའ་ཡས་རྣམ་པར་རྒྱལ་བར་སྤྱོད་མ།",
          phonetics: "tha yé / nam par / gyal ouar / tcheu ma",
          translation: "qui manifeste la victoire totale et universelle,",
          words: [
            {
              tibetan: "མཐའ་ཡས་",
              phonetics: "tha yé",
              translation: "universelle",
            },
            { tibetan: "རྣམ་པར་", phonetics: "nam par", translation: "totale" },
            {
              tibetan: "རྒྱལ་བར་",
              phonetics: "gyal ouar",
              translation: "la victoire",
            },
            {
              tibetan: "སྤྱོད་མ།",
              phonetics: "tcheu ma",
              translation: "celle qui manifeste",
            },
          ],
        },
        {
          id: "lt-4-3",
          type: "normal",
          tibetan: "མ་ལུས་ཕ་རོལ་ཕྱིན་པ་ཐོབ་པའི།",
          phonetics: "ma lu / pa reul tchin pa / thop peï",
          translation:
            "celle qui est extrêmement vénérée par les fils des vainqueurs",
          words: [
            {
              tibetan: "མ་ལུས་",
              phonetics: "ma lu",
              translation: "sans exception",
            },
            {
              tibetan: "ཕ་རོལ་ཕྱིན་པ་",
              phonetics: "pa reul tchin pa",
              translation: "les paramita",
            },
            {
              tibetan: "ཐོབ་པའི།",
              phonetics: "thop peï",
              translation: "qui ont réalisé",
            },
          ],
        },
        {
          id: "lt-4-4",
          type: "normal",
          tibetan: "རྒྱལ་བའི་སྲས་ཀྱིས་ཤིན་ཏུ་བསྟེན་མ།",
          phonetics: "gyal oueï sé kyi / shin tou / ten ma",
          translation: "qui ont réalisé toutes les paramita sans exception.",
          words: [
            {
              tibetan: "རྒྱལ་བའི་སྲས་ཀྱིས་",
              phonetics: "gyal oueï sé kyi",
              translation: "les fils des vainqueurs",
            },
            {
              tibetan: "ཤིན་ཏུ་",
              phonetics: "shin tou",
              translation: "extrêmement",
            },
            {
              tibetan: "བསྟེན་མ།",
              phonetics: "ten ma",
              translation: "celle qui est vénérée",
            },
          ],
        },
        // Louange 5
        {
          id: "lt-5-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "5. Dreulman Houngdra Drogma - སྒྲོལ་མ་ཧཱུྃ་སྒྲ་སྒྲོགས་མ་",
          words: [],
          src: "/21Tara/Tara5.jpg",
        },
        {
          id: "lt-5-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ཏུཏྟཱ་ར་ཧཱུྃ་ཡི་གེས།",
          phonetics: "tcha tsel / tutta / ra houng / yi gué",
          translation:
            "Je rends hommage à celle qui par les syllabes TUTTARA et HOUNG",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            { tibetan: "ཏུཏྟཱ་ར་", phonetics: "tutta", translation: "TUTTARA" },
            { tibetan: "ཧཱུྃ་", phonetics: "ra houng", translation: "HOUNG" },
            {
              tibetan: "ཡི་གེས།",
              phonetics: "yi gué",
              translation: "par les syllabes",
            },
          ],
        },
        {
          id: "lt-5-2",
          type: "normal",
          tibetan: "འདོད་དང་ཕྱོགས་དང་ནམ་མཁའ་གང་མ།",
          phonetics: "deu tang / tcho tang / nam kha / kang ma",
          translation:
            "emplit les sphères du désir, des directions et de l'espace,",
          words: [
            {
              tibetan: "འདོད་དང་",
              phonetics: "deu tang",
              translation: "du désir",
            },
            {
              tibetan: "ཕྱོགས་དང་",
              phonetics: "tcho tang",
              translation: "des directions",
            },
            {
              tibetan: "ནམ་མཁའ་",
              phonetics: "nam kha",
              translation: "de l'espace",
            },
            {
              tibetan: "གང་མ།",
              phonetics: "kang ma",
              translation: "celle qui emplit",
            },
          ],
        },
        {
          id: "lt-5-3",
          type: "normal",
          tibetan: "འཇིག་རྟེན་བདུན་པོ་ཞབས་ཀྱིས་མནན་ཏེ།",
          phonetics: "djik ten / dun po / chap kyi / nen té",
          translation: "à celle qui règne sur les sept mondes",
          words: [
            {
              tibetan: "འཇིག་རྟེན་",
              phonetics: "djik ten",
              translation: "les mondes",
            },
            { tibetan: "བདུན་པོ་", phonetics: "dun po", translation: "sept" },
            {
              tibetan: "ཞབས་ཀྱིས་",
              phonetics: "chap kyi",
              translation: "sous ses pieds",
            },
            {
              tibetan: "མནན་ཏེ།",
              phonetics: "nen té",
              translation: "celle qui règne",
            },
          ],
        },
        {
          id: "lt-5-4",
          type: "normal",
          tibetan: "ལུས་པ་མེད་པར་འགུགས་པར་ནུས་མ།",
          phonetics: "lu pa / mé par / gouk par / nu ma",
          translation:
            "et qui a le pouvoir d'attirer à elle [tous les êtres] sans exception.",
          words: [
            {
              tibetan: "ལུས་པ་མེད་པར་",
              phonetics: "lu pa mé par",
              translation: "sans exception",
            },
            {
              tibetan: "འགུགས་པར་",
              phonetics: "gouk par",
              translation: "d'attirer",
            },
            {
              tibetan: "ནུས་མ།",
              phonetics: "nu ma",
              translation: "celle qui a le pouvoir",
            },
          ],
        },
        // Louange 6
        {
          id: "lt-6-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "6. Dreulam Djikten Soum Gyalma - སྒྲོལ་མ་འཇིག་རྟེན་གསུམ་རྒྱལ་མ་",
          words: [],
          src: "/21Tara/Tara6.jpg",
        },
        {
          id: "lt-6-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་བརྒྱ་བྱིན་མེ་ལྷ་ཚངས་པ།",
          phonetics: "tcha tsel / gya djin / mé la / tsang pa",
          translation: "Je rends hommage à celle qui est l'objet",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "བརྒྱ་བྱིན་",
              phonetics: "gya djin",
              translation: "Indra",
            },
            { tibetan: "མེ་ལྷ་", phonetics: "mé la", translation: "Agni" },
            { tibetan: "ཚངས་པ།", phonetics: "tsang pa", translation: "Brahma" },
          ],
        },
        {
          id: "lt-6-2",
          type: "normal",
          tibetan: "རླུང་ལྷ་སྣ་ཚོགས་དབང་ཕྱུག་མཆོད་མ།",
          phonetics: "loung lha / na tso / ouang tchouk / tcheu ma",
          translation:
            "du culte des dieux les plus puissants: Indra, Agni, Brahma,",
          words: [
            {
              tibetan: "རླུང་ལྷ་",
              phonetics: "loung lha",
              translation: "Vayou",
            },
            {
              tibetan: "སྣ་ཚོགས་",
              phonetics: "na tso",
              translation: "et autres",
            },
            {
              tibetan: "དབང་ཕྱུག་",
              phonetics: "ouang tchouk",
              translation: "les plus puissants",
            },
            {
              tibetan: "མཆོད་མ།",
              phonetics: "tcheu ma",
              translation: "celle qui est objet de culte",
            },
          ],
        },
        {
          id: "lt-6-3",
          type: "normal",
          tibetan: "འབྱུང་པོ་རོ་ལངས་དྲི་ཟ་རྣམས་དང།",
          phonetics: "djoung po / ro lang / dri za / nam tang",
          translation:
            "Vayou et autres, celle devant qui s'inclinent et que louent",
          words: [
            {
              tibetan: "འབྱུང་པོ་",
              phonetics: "djoung po",
              translation: "élémentaux",
            },
            {
              tibetan: "རོ་ལངས་",
              phonetics: "ro lang",
              translation: "zombies",
            },
            {
              tibetan: "དྲི་ཟ་",
              phonetics: "dri za",
              translation: "gandharva",
            },
            {
              tibetan: "རྣམས་དང།",
              phonetics: "nam tang",
              translation: "et autres",
            },
          ],
        },
        {
          id: "lt-6-4",
          type: "normal",
          tibetan: "གནོད་སྦྱིན་ཚོགས་ཀྱིས་མདུན་ནས་བསྟོད་མ།",
          phonetics: "neu djin / tso kyi / dun né / teu ma",
          translation:
            "les élémentaux, les zombies, les gandharva et les neudjin.",
          words: [
            {
              tibetan: "གནོད་སྦྱིན་",
              phonetics: "neu djin",
              translation: "neudjin",
            },
            {
              tibetan: "ཚོགས་ཀྱིས་",
              phonetics: "tso kyi",
              translation: "foule",
            },
            {
              tibetan: "མདུན་ནས་",
              phonetics: "dun né",
              translation: "devant elle",
            },
            {
              tibetan: "བསྟོད་མ།",
              phonetics: "teu ma",
              translation: "celle qui est louée",
            },
          ],
        },
        // Louange 7
        {
          id: "lt-7-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "7. Dreulma Rabjoma - སྒྲོལ་མ་རབ་འཇོམས་མ་",
          words: [],
          src: "/21Tara/Tara7.jpg",
        },
        {
          id: "lt-7-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ཏྲཊ་ཅེས་བྱ་དང་ཕཊ་ཀྱིས།",
          phonetics: "tcha tsel / tret tché dja tang / phet kyi",
          translation: "Je rends hommage à celle qui par TRET et PHET",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "ཏྲཊ་ཅེས་བྱ་དང་",
              phonetics: "tret tché dja tang",
              translation: "TRET",
            },
            {
              tibetan: "ཕཊ་ཀྱིས།",
              phonetics: "phet kyi",
              translation: "et PHET",
            },
          ],
        },
        {
          id: "lt-7-2",
          type: "normal",
          tibetan: "ཕ་རོལ་འཁྲུལ་འཁོར་རབ་ཏུ་འཇོམས་མ།",
          phonetics: "pa reul / trul khor / rap tou / djom ma",
          translation: "anéantit complètement les machinations extérieures,",
          words: [
            {
              tibetan: "ཕ་རོལ་",
              phonetics: "pa reul",
              translation: "extérieures",
            },
            {
              tibetan: "འཁྲུལ་འཁོར་",
              phonetics: "trul khor",
              translation: "machinations",
            },
            {
              tibetan: "རབ་ཏུ་",
              phonetics: "rap tou",
              translation: "complètement",
            },
            {
              tibetan: "འཇོམས་མ།",
              phonetics: "djom ma",
              translation: "celle qui anéantit",
            },
          ],
        },
        {
          id: "lt-7-3",
          type: "normal",
          tibetan: "གཡས་བསྐུམས་གཡོན་བརྐྱངས་ཞབས་ཀྱིས་མནན་ཏེ།",
          phonetics: "yé koum / yeun kyang / chap kyi / nen té",
          translation:
            "qui subjugue par sa jambe droite repliée et sa gauche tendue",
          words: [
            {
              tibetan: "གཡས་བསྐུམས་",
              phonetics: "yé koum",
              translation: "droite repliée",
            },
            {
              tibetan: "གཡོན་བརྐྱངས་",
              phonetics: "yeun kyang",
              translation: "gauche tendue",
            },
            {
              tibetan: "ཞབས་ཀྱིས་",
              phonetics: "chap kyi",
              translation: "par ses jambes",
            },
            {
              tibetan: "མནན་ཏེ།",
              phonetics: "nen té",
              translation: "qui subjugue",
            },
          ],
        },
        {
          id: "lt-7-4",
          type: "normal",
          tibetan: "མེ་འབར་འཁྲུག་པ་ཤིན་ཏུ་འབར་མ།",
          phonetics: "mé bar / throuk pa / chin tou / bar ma",
          translation: "et qui consume totalement par le feu qui fait rage.",
          words: [
            {
              tibetan: "མེ་འབར་",
              phonetics: "mé bar",
              translation: "feu qui brûle",
            },
            {
              tibetan: "འཁྲུག་པ་",
              phonetics: "throuk pa",
              translation: "qui fait rage",
            },
            {
              tibetan: "ཤིན་ཏུ་",
              phonetics: "chin tou",
              translation: "totalement",
            },
            {
              tibetan: "འབར་མ།",
              phonetics: "bar ma",
              translation: "celle qui consume",
            },
          ],
        },
        // Louange 8
        {
          id: "lt-8-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "8. Dreulma Dudjom Ouangtchoukma - སྒྲོལ་མ་བདུད་འཇོམས་དབང་ཕྱུག་མ་",
          words: [],
          src: "/21Tara/Tara8.jpg",
        },
        {
          id: "lt-8-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ཏུ་རེ་འཇིགས་པ་ཆེན་མོ།",
          phonetics: "tcha tsel / tou ré / djik pa / tchen mo",
          translation: "Je rends hommage à TOURÉ qui triomphe parfaitement",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            { tibetan: "ཏུ་རེ་", phonetics: "tou ré", translation: "TOURÉ" },
            {
              tibetan: "འཇིགས་པ་",
              phonetics: "djik pa",
              translation: "les plus virulents",
            },
            {
              tibetan: "ཆེན་མོ།",
              phonetics: "tchen mo",
              translation: "grands",
            },
          ],
        },
        {
          id: "lt-8-2",
          type: "normal",
          tibetan: "བདུད་ཀྱི་དཔའ་བོ་རྣམ་པར་འཇོམས་མ།",
          phonetics: "du kyi / pa ouo / nam par / djom ma",
          translation: "des démons les plus virulents,",
          words: [
            {
              tibetan: "བདུད་ཀྱི་",
              phonetics: "du kyi",
              translation: "des démons",
            },
            {
              tibetan: "དཔའ་བོ་",
              phonetics: "pa ouo",
              translation: "les héros",
            },
            {
              tibetan: "རྣམ་པར་",
              phonetics: "nam par",
              translation: "parfaitement",
            },
            {
              tibetan: "འཇོམས་མ།",
              phonetics: "djom ma",
              translation: "celle qui triomphe",
            },
          ],
        },
        {
          id: "lt-8-3",
          type: "normal",
          tibetan: "ཆུ་སྐྱེས་ཞལ་ནི་ཁྲོ་གཉེར་ལྡན་མཛད།",
          phonetics: "tchou kyé chal ni / thro nyer / den dzé",
          translation: "à celle dont le visage de lotus froncé de courroux",
          words: [
            {
              tibetan: "ཆུ་སྐྱེས་ཞལ་ནི་",
              phonetics: "tchou kyé chal ni",
              translation: "visage de lotus",
            },
            {
              tibetan: "ཁྲོ་གཉེར་",
              phonetics: "thro nyer",
              translation: "froncé de courroux",
            },
            {
              tibetan: "ལྡན་མཛད།",
              phonetics: "den dzé",
              translation: "qui arbore",
            },
          ],
        },
        {
          id: "lt-8-4",
          type: "normal",
          tibetan: "དགྲ་བོ་ཐམས་ཅད་མ་ལུས་གསོད་མ།",
          phonetics: "dra ouo / tham tché / ma lu / seu ma",
          translation: "tue tous les ennemis jusqu'au dernier.",
          words: [
            {
              tibetan: "དགྲ་བོ་",
              phonetics: "dra ouo",
              translation: "ennemis",
            },
            { tibetan: "ཐམས་ཅད་", phonetics: "tham tché", translation: "tous" },
            {
              tibetan: "མ་ལུས་",
              phonetics: "ma lu",
              translation: "jusqu'au dernier",
            },
            {
              tibetan: "གསོད་མ།",
              phonetics: "seu ma",
              translation: "celle qui tue",
            },
          ],
        },
        // Louange 9
        {
          id: "lt-9-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "9. Sengdong Nakyi Dreulma - སེང་ལྡེང་ནགས་ཀྱི་སྒྲོལ་མ་",
          words: [],
          src: "/21Tara/Tara9.jpg",
        },
        {
          id: "lt-9-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་དཀོན་མཆོག་གསུམ་མཚོན་ཕྱག་རྒྱའི།",
          phonetics: "tcha tsel / keun tchok soum tseun / tcha gyeï",
          translation:
            "Je rends hommage à celle dont le cœur est parfaitement orné",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "དཀོན་མཆོག་གསུམ་",
              phonetics: "keun tchok soum",
              translation: "les Trois Rares et Sublimes",
            },
            {
              tibetan: "མཚོན་",
              phonetics: "tseun",
              translation: "qui symbolise",
            },
            {
              tibetan: "ཕྱག་རྒྱའི།",
              phonetics: "tcha gyeï",
              translation: "du moudra",
            },
          ],
        },
        {
          id: "lt-9-2",
          type: "normal",
          tibetan: "སོར་མོས་ཐུགས་ཀར་རྣམ་པར་བརྒྱན་མ།",
          phonetics: "sor meu / thouk kar / nam par / gyen ma",
          translation:
            "du moudra des Trois Rares et Sublimes que forment ses doigts,",
          words: [
            {
              tibetan: "སོར་མོས་",
              phonetics: "sor meu",
              translation: "ses doigts",
            },
            {
              tibetan: "ཐུགས་ཀར་",
              phonetics: "thouk kar",
              translation: "au cœur",
            },
            {
              tibetan: "རྣམ་པར་",
              phonetics: "nam par",
              translation: "parfaitement",
            },
            { tibetan: "བརྒྱན་", phonetics: "gyen", translation: "ornée" },
            { tibetan: "མ།", phonetics: "ma", translation: "celle" },
          ],
        },
        {
          id: "lt-9-3",
          type: "normal",
          tibetan: "མ་ལུས་ཕྱོགས་ཀྱི་འཁོར་ལོས་བརྒྱན་པའི།",
          phonetics: "ma lu / tcho kyi / khor leu / gyen peï",
          translation: "qui est parée de la roue universelle",
          words: [
            {
              tibetan: "མ་ལུས་",
              phonetics: "ma lu",
              translation: "universelle",
            },
            {
              tibetan: "ཕྱོགས་ཀྱི་",
              phonetics: "tcho kyi",
              translation: "des directions",
            },
            {
              tibetan: "འཁོར་ལོས་",
              phonetics: "khor leu",
              translation: "roue",
            },
            {
              tibetan: "བརྒྱན་པའི།",
              phonetics: "gyen peï",
              translation: "parée de",
            },
          ],
        },
        {
          id: "lt-9-4",
          type: "normal",
          tibetan: "རང་གི་འོད་ཀྱི་ཚོགས་རྣམས་འཁྲུག་མ།",
          phonetics: "rang gui / eu kyi / tsok nam / trouk ma",
          translation: "dont les faisceaux lumineux désintégrent.",
          words: [
            {
              tibetan: "རང་གི་",
              phonetics: "rang gui",
              translation: "ses propres",
            },
            {
              tibetan: "འོད་ཀྱི་",
              phonetics: "eu kyi",
              translation: "lumineux",
            },
            {
              tibetan: "ཚོགས་རྣམས་",
              phonetics: "tsok nam",
              translation: "faisceaux",
            },
            {
              tibetan: "འཁྲུག་མ།",
              phonetics: "trouk ma",
              translation: "celle qui désintègre",
            },
          ],
        },
        // Louange 10
        {
          id: "lt-10-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "10. Dreulma Nyangen Seldjéma - སྒྲོལ་མ་མྱ་ངན་སེལ་བྱེད་མ་",
          words: [],
          src: "/21Tara/Tara10.jpg",
        },
        {
          id: "lt-10-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་རབ་ཏུ་དགའ་བ་བརྗིད་པའི།",
          phonetics: "tcha tsel / rap tou ga oua / dji peï",
          translation: "Je rends hommage à celle qui, depuis son diadème,",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "རབ་ཏུ་དགའ་བ་",
              phonetics: "rap tou ga oua",
              translation: "joie parfaite",
            },
            {
              tibetan: "བརྗིད་པའི།",
              phonetics: "dji peï",
              translation: "éblouissante",
            },
          ],
        },
        {
          id: "lt-10-2",
          type: "normal",
          tibetan: "དབུ་རྒྱན་འོད་ཀྱི་འཕྲེང་བ་སྤེལ་མ།",
          phonetics: "ou gyen / eu kyi / treng oua / pel ma",
          translation:
            "répand des guirlandes de lumière qui apportent la joie parfaite et éblouissent,",
          words: [
            {
              tibetan: "དབུ་རྒྱན་",
              phonetics: "ou gyen",
              translation: "diadème",
            },
            {
              tibetan: "འོད་ཀྱི་",
              phonetics: "eu kyi",
              translation: "de lumière",
            },
            {
              tibetan: "འཕྲེང་བ་",
              phonetics: "treng oua",
              translation: "guirlandes",
            },
            {
              tibetan: "སྤེལ་མ།",
              phonetics: "pel ma",
              translation: "celle qui répand",
            },
          ],
        },
        {
          id: "lt-10-3",
          type: "normal",
          tibetan: "བཞད་པ་རབ་བཞད་ཏུཏྟཱ་ར་ཡིས།",
          phonetics: "ché pa rap ché / tutta ra yi",
          translation: "celle qui par l'éclat de rire de TUTTARA",
          words: [
            {
              tibetan: "བཞད་པ་རབ་བཞད་",
              phonetics: "ché pa rap ché",
              translation: "éclat de rire",
            },
            {
              tibetan: "ཏུཏྟཱ་ར་ཡིས།",
              phonetics: "tutta ra yi",
              translation: "par TUTTARA",
            },
          ],
        },
        {
          id: "lt-10-4",
          type: "normal",
          tibetan: "བདུད་དང་འཇིག་རྟེན་དབང་ཏུ་མཛད་མ།",
          phonetics: "du tang / djik ten / ouang tou / dzé ma",
          translation: "assujettit Mara et le monde.",
          words: [
            {
              tibetan: "བདུད་དང་",
              phonetics: "du tang",
              translation: "Mara et",
            },
            {
              tibetan: "འཇིག་རྟེན་",
              phonetics: "djik ten",
              translation: "le monde",
            },
            {
              tibetan: "དབང་ཏུ་",
              phonetics: "ouang tou",
              translation: "sous son pouvoir",
            },
            {
              tibetan: "མཛད་མ།",
              phonetics: "dzé ma",
              translation: "celle qui assujettit",
            },
          ],
        },
        // Louange 11
        {
          id: "lt-11-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "11. Dreulma Djikten Ouangduma - སྒྲོལ་མ་འཇིག་རྟེན་དབང་སྡུད་མ་",
          words: [],
          src: "/21Tara/Tara11.jpg",
        },
        {
          id: "lt-11-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ས་གཞི་སྐྱོང་བའི་ཚོགས་རྣམས།",
          phonetics: "tcha tsel / sa chi kyong oueï / tsok nam",
          translation:
            "Je rends hommage à celle qui a le pouvoir d'attirer à elle",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "ས་གཞི་སྐྱོང་བའི་",
              phonetics: "sa chi kyong oueï",
              translation: "protecteurs de l'univers",
            },
            {
              tibetan: "ཚོགས་རྣམས།",
              phonetics: "tsok nam",
              translation: "l'assemblée",
            },
          ],
        },
        {
          id: "lt-11-2",
          type: "normal",
          tibetan: "ཐམས་ཅད་འགུགས་པར་ནུས་པ་ཉིད་མ།",
          phonetics: "tham tché / gouk par / nu pa nyi ma",
          translation:
            "l'assemblée des protecteurs de l'univers et toute leur suite,",
          words: [
            {
              tibetan: "ཐམས་ཅད་",
              phonetics: "tham tché",
              translation: "toute leur suite",
            },
            {
              tibetan: "འགུགས་པར་",
              phonetics: "gouk par",
              translation: "d'attirer",
            },
            {
              tibetan: "ནུས་པ་ཉིད་མ།",
              phonetics: "nu pa nyi ma",
              translation: "celle qui a le pouvoir",
            },
          ],
        },
        {
          id: "lt-11-3",
          type: "normal",
          tibetan: "ཁྲོ་གཉེར་གཡོ་བའི་ཡི་གེ་ཧཱུྃ་གིས།",
          phonetics: "thro nyer / yo oueï / yi gué houng gui",
          translation:
            "celle qui en fronçant son visage et par la syllabe HOUNG",
          words: [
            {
              tibetan: "ཁྲོ་གཉེར་",
              phonetics: "thro nyer",
              translation: "rides de colère",
            },
            {
              tibetan: "གཡོ་བའི་",
              phonetics: "yo oueï",
              translation: "fronçant",
            },
            {
              tibetan: "ཡི་གེ་ཧཱུྃ་གིས།",
              phonetics: "yi gué houng gui",
              translation: "par la syllabe HOUNG",
            },
          ],
        },
        {
          id: "lt-11-4",
          type: "normal",
          tibetan: "ཕོངས་པ་ཐམས་ཅད་རྣམ་པར་སྒྲོལ་མ།",
          phonetics: "pong pa / tham tché / nam par dreul ma",
          translation: "délivre de toutes les formes de pauvreté.",
          words: [
            {
              tibetan: "ཕོངས་པ་",
              phonetics: "pong pa",
              translation: "pauvreté",
            },
            {
              tibetan: "ཐམས་ཅད་",
              phonetics: "tham tché",
              translation: "toutes les formes",
            },
            {
              tibetan: "རྣམ་པར་སྒྲོལ་མ།",
              phonetics: "nam par dreul ma",
              translation: "celle qui délivre",
            },
          ],
        },
        // Louange 12
        {
          id: "lt-12-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "12. Dreulma Trashi Nangoua - སྒྲོལ་མ་བཀྲ་ཤིས་སྣང་བ་",
          words: [],
          src: "/21Tara/Tara12.jpg",
        },
        {
          id: "lt-12-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ཟླ་བའི་དུམ་བུས་དབུ་བརྒྱན།",
          phonetics: "tcha tsel / da oueï / toum pu / ou gyen",
          translation: "Je rends hommage à celle qui scintille par son diadème",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "ཟླ་བའི་",
              phonetics: "da oueï",
              translation: "de lune",
            },
            {
              tibetan: "དུམ་བུས་",
              phonetics: "toum pu",
              translation: "croissant",
            },
            {
              tibetan: "དབུ་བརྒྱན།",
              phonetics: "ou gyen",
              translation: "diadème",
            },
          ],
        },
        {
          id: "lt-12-2",
          type: "normal",
          tibetan: "བརྒྱན་པ་ཐམས་ཅད་ཤིན་ཏུ་འབར་མ།",
          phonetics: "gyen pa / tham tché / chin tou bar ma",
          translation: "avec le croissant de lune et par tous ses ornements,",
          words: [
            {
              tibetan: "བརྒྱན་པ་",
              phonetics: "gyen pa",
              translation: "ornements",
            },
            { tibetan: "ཐམས་ཅད་", phonetics: "tham tché", translation: "tous" },
            {
              tibetan: "ཤིན་ཏུ་འབར་མ།",
              phonetics: "chin tou bar ma",
              translation: "celle qui scintille",
            },
          ],
        },
        {
          id: "lt-12-3",
          type: "normal",
          tibetan: "རལ་པའི་ཁྲོད་ན་འོད་དཔག་མེད་ལས།",
          phonetics: "rel peï / treu na / eu pa / mé lé",
          translation: "à celle qui émet continuellement une lumière intense",
          words: [
            {
              tibetan: "རལ་པའི་",
              phonetics: "rel peï",
              translation: "de sa chevelure",
            },
            {
              tibetan: "ཁྲོད་ན་",
              phonetics: "treu na",
              translation: "au sein",
            },
            {
              tibetan: "འོད་དཔག་མེད་",
              phonetics: "eu pa mé",
              translation: "Amitabha",
            },
            { tibetan: "ལས།", phonetics: "lé", translation: "provenant de" },
          ],
        },
        {
          id: "lt-12-4",
          type: "normal",
          tibetan: "རྟག་པར་ཤིན་ཏུ་འོད་རབ་མཛད་མ།",
          phonetics: "tak par / shin tou / eu rap / dzé ma",
          translation: "provenant d'Amitabha dans sa chevelure.",
          words: [
            {
              tibetan: "རྟག་པར་",
              phonetics: "tak par",
              translation: "continuellement",
            },
            {
              tibetan: "ཤིན་ཏུ་",
              phonetics: "shin tou",
              translation: "intensément",
            },
            {
              tibetan: "འོད་རབ་",
              phonetics: "eu rap",
              translation: "lumière intense",
            },
            {
              tibetan: "མཛད་མ།",
              phonetics: "dzé ma",
              translation: "celle qui émet",
            },
          ],
        },
        // Louange 13
        {
          id: "lt-13-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "13. Dreulma Yongsou Djéma - སྒྲོལ་མ་ཡོངས་སུ་སྨིན་བྱེད་མ་",
          words: [],
          src: "/21Tara/Tara13.jpg",
        },
        {
          id: "lt-13-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་བསྐལ་པ་ཐ་མའི་མེ་ལྟར།",
          phonetics: "tcha tsel / kal pa tha meï / mé / tar",
          translation: "Je rends hommage à celle qui demeure au cœur",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "བསྐལ་པ་ཐ་མའི་",
              phonetics: "kal pa tha meï",
              translation: "fin des temps",
            },
            { tibetan: "མེ་", phonetics: "mé", translation: "feu" },
            { tibetan: "ལྟར།", phonetics: "tar", translation: "semblable" },
          ],
        },
        {
          id: "lt-13-2",
          type: "normal",
          tibetan: "འབར་བའི་ཕྲེང་བའི་དབུས་ན་གནས་མ།",
          phonetics: "bar oueï / treng oueï / u na / né ma",
          translation:
            "d'une guirlande flamboyante semblable à un feu de fin des temps,",
          words: [
            {
              tibetan: "འབར་བའི་",
              phonetics: "bar oueï",
              translation: "flamboyante",
            },
            {
              tibetan: "ཕྲེང་བའི་",
              phonetics: "treng oueï",
              translation: "guirlande",
            },
            { tibetan: "དབུས་ན་", phonetics: "u na", translation: "au cœur" },
            {
              tibetan: "གནས་མ།",
              phonetics: "né ma",
              translation: "celle qui demeure",
            },
          ],
        },
        {
          id: "lt-13-3",
          type: "normal",
          tibetan: "གཡས་བརྐྱངས་གཡོན་བསྐུམས་ཀུན་ནས་བསྐོར་དགའི།",
          phonetics: "yé kyang / yeun koum / kun né / kor gueï",
          translation:
            "à celle qui, avec la jambe droite tendue et la gauche repliée,",
          words: [
            {
              tibetan: "གཡས་བརྐྱངས་",
              phonetics: "yé kyang",
              translation: "droite tendue",
            },
            {
              tibetan: "གཡོན་བསྐུམས་",
              phonetics: "yeun koum",
              translation: "gauche repliée",
            },
            {
              tibetan: "ཀུན་ནས་",
              phonetics: "kun né",
              translation: "sous toutes ses formes",
            },
            {
              tibetan: "བསྐོར་དགའི།",
              phonetics: "kor gueï",
              translation: "se réjouissent de la roue [du Dharma]",
            },
          ],
        },
        {
          id: "lt-13-4",
          type: "normal",
          tibetan: "དགྲ་ཡི་དཔུང་ནི་རྣམ་པར་འཇོམས་མ།",
          phonetics: "dra yi / poung ni / nam par / djom ma",
          translation:
            "vainc complètement les hordes des ennemis de ceux qui se réjouissent de l'exposition de l'enseignement sous toutes ses formes.",
          words: [
            {
              tibetan: "དགྲ་ཡི་",
              phonetics: "dra yi",
              translation: "des ennemis",
            },
            {
              tibetan: "དཔུང་ནི་",
              phonetics: "poung ni",
              translation: "les hordes",
            },
            {
              tibetan: "རྣམ་པར་",
              phonetics: "nam par",
              translation: "complètement",
            },
            {
              tibetan: "འཇོམས་མ།",
              phonetics: "djom ma",
              translation: "celle qui vainc",
            },
          ],
        },
        // Louange 14
        {
          id: "lt-14-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "14. Dreulma Thronyer Chenma - སྒྲོལ་མ་ཁྲོ་གཉེར་ཅན་མ་",
          words: [],
          src: "/21Tara/Tara14.jpg",
        },
        {
          id: "lt-14-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ས་གཞིའི་ངོས་ལ་ཕྱག་གི",
          phonetics: "tcha tsel / sa chi / gneu la / tcha gui",
          translation:
            "Je rends hommage à celle qui écrase de la paume de sa main,",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "ས་གཞིའི་",
              phonetics: "sa chi",
              translation: "l'univers",
            },
            {
              tibetan: "ངོས་ལ་ཕྱག་གི",
              phonetics: "gneu la tcha gui",
              translation: "de sa main",
            },
          ],
        },
        {
          id: "lt-14-2",
          type: "normal",
          tibetan: "མཐིལ་གྱིས་བསྣུན་ཅིང་ཞབས་ཀྱིས་བརྡུང་མ།",
          phonetics: "thil gyi / nun tching / chap kyi / doung ma",
          translation: "frappe de ses pieds la surface de l'univers,",
          words: [
            {
              tibetan: "མཐིལ་གྱིས་",
              phonetics: "thil gyi",
              translation: "paume",
            },
            {
              tibetan: "བསྣུན་ཅིང་",
              phonetics: "nun tching",
              translation: "écrase",
            },
            {
              tibetan: "ཞབས་ཀྱིས་",
              phonetics: "chap kyi",
              translation: "de ses pieds",
            },
            {
              tibetan: "བརྡུང་མ།",
              phonetics: "doung ma",
              translation: "celle qui frappe",
            },
          ],
        },
        {
          id: "lt-14-3",
          type: "normal",
          tibetan: "ཁྲོ་གཉེར་ཅན་མཛད་ཡི་གེ་ཧཱུྃ་གིས།",
          phonetics: "tro nyer tchen dzé / yi gué / houng gui",
          translation: "à celle qui, prenant un aspect courroucé,",
          words: [
            {
              tibetan: "ཁྲོ་གཉེར་ཅན་མཛད་",
              phonetics: "tro nyer tchen dzé",
              translation: "prenant un aspect courroucé",
            },
            { tibetan: "ཡི་གེ་", phonetics: "yi gué", translation: "syllabe" },
            {
              tibetan: "ཧཱུྃ་གིས།",
              phonetics: "houng gui",
              translation: "HOUNG",
            },
          ],
        },
        {
          id: "lt-14-4",
          type: "normal",
          tibetan: "རིམ་པ་བདུན་པོ་རྣམས་ནི་འགེམས་མ།",
          phonetics: "rim pa / dun po / nam ni / guem ma",
          translation: "assujettit les sept degrés par la syllabe HOUNG.",
          words: [
            { tibetan: "རིམ་པ་", phonetics: "rim pa", translation: "degrés" },
            { tibetan: "བདུན་པོ་", phonetics: "dun po", translation: "sept" },
            { tibetan: "རྣམས་ནི་", phonetics: "nam ni", translation: "les" },
            {
              tibetan: "འགེམས་མ།",
              phonetics: "guem ma",
              translation: "celle qui assujettit",
            },
          ],
        },
        // Louange 15
        {
          id: "lt-15-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "15. Dreulma Shima Chenmo - སྒྲོལ་མ་ཞི་མ་ཆེན་མོ་",
          words: [],
          src: "/21Tara/Tara15.jpg",
        },
        {
          id: "lt-15-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་བདེ་མ་དགེ་མ་ཞི་མ།",
          phonetics: "tcha tsel / dé ma / gué ma / chi ma",
          translation:
            "Je rends hommage à celle qui est bienheureuse, vertueuse, paisible,",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "བདེ་མ་",
              phonetics: "dé ma",
              translation: "bienheureuse",
            },
            {
              tibetan: "དགེ་མ་",
              phonetics: "gué ma",
              translation: "vertueuse",
            },
            { tibetan: "ཞི་མ།", phonetics: "chi ma", translation: "paisible" },
          ],
        },
        {
          id: "lt-15-2",
          type: "normal",
          tibetan: "མྱ་ངན་འདས་ཞི་སྤྱོད་ཡུལ་ཉིད་མ།",
          phonetics: "nya gnen / dé chi / tcheu yul / nyi ma",
          translation:
            "dont l'essence est le domaine d'activité de la paix qui transcende la souffrance,",
          words: [
            {
              tibetan: "མྱ་ངན་འདས་",
              phonetics: "nya gnen dé",
              translation: "qui transcende la souffrance",
            },
            { tibetan: "ཞི་", phonetics: "chi", translation: "paix" },
            {
              tibetan: "སྤྱོད་ཡུལ་",
              phonetics: "tcheu yul",
              translation: "domaine d'activité",
            },
            {
              tibetan: "ཉིད་མ།",
              phonetics: "nyi ma",
              translation: "celle qui",
            },
          ],
        },
        {
          id: "lt-15-3",
          type: "normal",
          tibetan: "སྭཱ་ཧཱ་ཨོཾ་དང་ཡང་དག་ལྡན་པས།",
          phonetics: "so ha / om tang / yang tak / den pé",
          translation: "qui au moyen du mantra parfaitement pur avec SOHA",
          words: [
            { tibetan: "སྭཱ་ཧཱ་", phonetics: "so ha", translation: "SOHA" },
            {
              tibetan: "ཨོཾ་དང་",
              phonetics: "om tang",
              translation: "avec OM",
            },
            {
              tibetan: "ཡང་དག་",
              phonetics: "yang tak",
              translation: "parfaitement pur",
            },
            {
              tibetan: "ལྡན་པས།",
              phonetics: "den pé",
              translation: "possédant",
            },
          ],
        },
        {
          id: "lt-15-4",
          type: "normal",
          tibetan: "སྡིག་པ་ཆེན་པོ་འཇོམས་པ་ཉིད་མ།",
          phonetics: "dik pa / tchen po / djom pa / nyi ma",
          translation: "et OM triomphe des actes nuisibles.",
          words: [
            {
              tibetan: "སྡིག་པ་",
              phonetics: "dik pa",
              translation: "actes nuisibles",
            },
            {
              tibetan: "ཆེན་པོ་",
              phonetics: "tchen po",
              translation: "grands",
            },
            {
              tibetan: "འཇོམས་པ་",
              phonetics: "djom pa",
              translation: "triomphe",
            },
            {
              tibetan: "ཉིད་མ།",
              phonetics: "nyi ma",
              translation: "celle qui",
            },
          ],
        },
        // Louange 16
        {
          id: "lt-16-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "16. Dreulma Chagjoma - སྒྲོལ་མ་ཆགས་འཇོམས་མ་",
          words: [],
          src: "/21Tara/Tara16.jpg",
        },
        {
          id: "lt-16-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ཀུན་ནས་བསྐོར་རབ་དགའ་བའི།",
          phonetics: "tcha tsel / kun né / kor rap / gua oueï",
          translation:
            "Je rends hommage à celle qui subjugue complètement tous les ennemis",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "ཀུན་ནས་",
              phonetics: "kun né",
              translation: "de tous les enseignements",
            },
            {
              tibetan: "བསྐོར་རབ་",
              phonetics: "kor rap",
              translation: "complètement",
            },
            {
              tibetan: "དགའ་བའི།",
              phonetics: "gua oueï",
              translation: "ceux qui se réjouissent",
            },
          ],
        },
        {
          id: "lt-16-2",
          type: "normal",
          tibetan: "དགྲ་ཡི་ལུས་ནི་རབ་ཏུ་འགེམས་མ།",
          phonetics: "dra yi / lu ni / rap tou / guem ma",
          translation:
            "de ceux qui se réjouissent pleinement de tous les enseignements,",
          words: [
            {
              tibetan: "དགྲ་ཡི་",
              phonetics: "dra yi",
              translation: "des ennemis",
            },
            { tibetan: "ལུས་ནི་", phonetics: "lu ni", translation: "le corps" },
            {
              tibetan: "རབ་ཏུ་",
              phonetics: "rap tou",
              translation: "pleinement",
            },
            {
              tibetan: "འགེམས་མ།",
              phonetics: "guem ma",
              translation: "celle qui subjugue",
            },
          ],
        },
        {
          id: "lt-16-3",
          type: "normal",
          tibetan: "ཡི་གེ་བཅུ་པའི་ངག་ནི་བཀོད་པའི།",
          phonetics: "yi gué tchou peï / gnak ni / keu peï",
          translation:
            "à celle qui libère par l'établissement du mantra de dix syllabes",
          words: [
            {
              tibetan: "ཡི་གེ་བཅུ་པའི་",
              phonetics: "yi gué tchou peï",
              translation: "10 syllabes",
            },
            { tibetan: "ངག་ནི་", phonetics: "gnak ni", translation: "mantra" },
            {
              tibetan: "བཀོད་པའི།",
              phonetics: "keu peï",
              translation: "l'établissement",
            },
          ],
        },
        {
          id: "lt-16-4",
          type: "normal",
          tibetan: "རིག་པ་ཧཱུྃ་ལས་སྒྲོལ་མ་ཉིད་མ།",
          phonetics: "rik pa / houng / lé / dreul ma nyi ma",
          translation: "et par HOUNG avec le mantra de sagesse.",
          words: [
            {
              tibetan: "རིག་པ་",
              phonetics: "rik pa",
              translation: "de sagesse",
            },
            { tibetan: "ཧཱུྃ་", phonetics: "houng", translation: "HOUNG" },
            { tibetan: "ལས་", phonetics: "lé", translation: "par" },
            {
              tibetan: "སྒྲོལ་མ་ཉིད་མ།",
              phonetics: "dreul ma nyi ma",
              translation: "celle qui libère",
            },
          ],
        },
        // Louange 17
        {
          id: "lt-17-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "17. Déwa Droupai Dreulma - བདེ་བ་སྒྲུབ་པའི་སྒྲོལ་མ་",
          words: [],
          src: "/21Tara/Tara17.jpg",
        },
        {
          id: "lt-17-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ཏུ་རེའི་ཞབས་ནི་བརྡབས་པས།",
          phonetics: "tcha tsel / tou reï / chap ni / dap pé",
          translation: "Je rends hommage à TOURÉ,",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            { tibetan: "ཏུ་རེའི་", phonetics: "tou reï", translation: "TOURÉ" },
            {
              tibetan: "ཞབས་ནི་",
              phonetics: "chap ni",
              translation: "du pied",
            },
            {
              tibetan: "བརྡབས་པས།",
              phonetics: "dap pé",
              translation: "frappe",
            },
          ],
        },
        {
          id: "lt-17-2",
          type: "normal",
          tibetan: "ཧཱུྃ་གི་རྣམ་པའི་ས་བོན་ཉིད་མ།",
          phonetics: "houng gui / nam peï / sa peun / nyi ma",
          translation: "celle dont l'aspect essentiel prend la forme de HOUNG,",
          words: [
            {
              tibetan: "ཧཱུྃ་གི་",
              phonetics: "houng gui",
              translation: "de HOUNG",
            },
            {
              tibetan: "རྣམ་པའི་",
              phonetics: "nam peï",
              translation: "l'aspect",
            },
            {
              tibetan: "ས་བོན་",
              phonetics: "sa peun",
              translation: "essentiel",
            },
            {
              tibetan: "ཉིད་མ།",
              phonetics: "nyi ma",
              translation: "celle dont",
            },
          ],
        },
        {
          id: "lt-17-3",
          type: "normal",
          tibetan: "རི་རབ་མན་དཱ་ར་དང་འབིགས་བྱེད།",
          phonetics: "ri rap / men da ra tang / bik djé",
          translation:
            "qui frappe du pied et ébranle les êtres des trois mondes,",
          words: [
            {
              tibetan: "རི་རབ་",
              phonetics: "ri rap",
              translation: "le Mont-Mérou",
            },
            {
              tibetan: "མན་དཱ་ར་དང་",
              phonetics: "men da ra tang",
              translation: "le Mandara et",
            },
            {
              tibetan: "འབིགས་བྱེད།",
              phonetics: "bik djé",
              translation: "le Bikdjé",
            },
          ],
        },
        {
          id: "lt-17-4",
          type: "normal",
          tibetan: "འཇིག་རྟན་གསུམ་རྣམས་གཡོ་བ་ཉིད་མ།",
          phonetics: "djik ten / soum nam / yo oua / nyi ma",
          translation: "le Mont-Mérou, le Mandara, le Bikdjé.",
          words: [
            {
              tibetan: "འཇིག་རྟན་",
              phonetics: "djik ten",
              translation: "les mondes",
            },
            {
              tibetan: "གསུམ་རྣམས་",
              phonetics: "soum nam",
              translation: "trois",
            },
            { tibetan: "གཡོ་བ་", phonetics: "yo oua", translation: "ébranle" },
            {
              tibetan: "ཉིད་མ།",
              phonetics: "nyi ma",
              translation: "celle dont",
            },
          ],
        },
        // Louange 18
        {
          id: "lt-18-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation: "18. Nampar Gyalwé Dreulma - རྣམ་པར་རྒྱལ་བའི་སྒྲོལ་མ་",
          words: [],
          src: "/21Tara/Tara18.jpg",
        },
        {
          id: "lt-18-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ལྷ་ཡི་མཚོ་ཡི་རྣམ་པའི།",
          phonetics: "tcha tsel / lha yi tso yi / nam peï",
          translation:
            "Je rends hommage à celle qui détient le symbole qui ressemble au lac des dieux,",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "ལྷ་ཡི་མཚོ་ཡི་",
              phonetics: "lha yi tso yi",
              translation: "lac des dieux",
            },
            {
              tibetan: "རྣམ་པའི།",
              phonetics: "nam peï",
              translation: "qui ressemble",
            },
          ],
        },
        {
          id: "lt-18-2",
          type: "normal",
          tibetan: "རི་དྭགས་རྟགས་ཅན་ཕྱག་ན་བསྣམས་མ།",
          phonetics: "ri dak / tak tchen / tcha na / nam ma",
          translation: "marqué de la biche,",
          words: [
            { tibetan: "རི་དྭགས་", phonetics: "ri dak", translation: "biche" },
            {
              tibetan: "རྟགས་ཅན་",
              phonetics: "tak tchen",
              translation: "marqué",
            },
            {
              tibetan: "ཕྱག་ན་",
              phonetics: "tcha na",
              translation: "dans sa main",
            },
            {
              tibetan: "བསྣམས་མ།",
              phonetics: "nam ma",
              translation: "celle qui détient",
            },
          ],
        },
        {
          id: "lt-18-3",
          type: "normal",
          tibetan: "ཏཱ་ར་གཉིས་བརྗོད་ཕཊ་ཀྱི་ཡི་གེས།",
          phonetics: "ta ra / nyi djeu / phet kyi / yi gué",
          translation: "celle qui par la récitation redoublée de TARA",
          words: [
            { tibetan: "ཏཱ་ར་", phonetics: "ta ra", translation: "TARA" },
            {
              tibetan: "གཉིས་བརྗོད་",
              phonetics: "nyi djeu",
              translation: "récitation redoublée",
            },
            { tibetan: "ཕཊ་", phonetics: "phet", translation: "PHET" },
            {
              tibetan: "ཀྱི་ཡི་གེས།",
              phonetics: "kyi yi gué",
              translation: "syllabe",
            },
          ],
        },
        {
          id: "lt-18-4",
          type: "normal",
          tibetan: "དུག་རྣམས་མ་ལུས་པར་ནི་སེལ་མ།",
          phonetics: "touk nam / ma lu par ni / sel ma",
          translation:
            "avec la syllabe PHET dissipe complètement tous les poisons.",
          words: [
            {
              tibetan: "དུག་རྣམས་",
              phonetics: "touk nam",
              translation: "tous les poisons",
            },
            {
              tibetan: "མ་ལུས་པར་ནི་",
              phonetics: "ma lu par ni",
              translation: "sans exception",
            },
            {
              tibetan: "སེལ་མ།",
              phonetics: "sel ma",
              translation: "celle qui dissipe",
            },
          ],
        },
        // Louange 19
        {
          id: "lt-19-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "19. Dreulma Doukgnel Seldjéma - སྒྲོལ་མ་སྡུ་བསྔལ་སེལ་བྱེད་མ་",
          words: [],
          src: "/21Tara/Tara19.jpg",
        },
        {
          id: "lt-19-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ལྷ་ཡི་ཚོགས་རྣམས་རྒྱལ་པོ།",
          phonetics: "tcha tsel / lha yi tso nam / gyal po",
          translation:
            "Je rends hommage à celle que vénèrent le roi des dieux,",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "ལྷ་ཡི་ཚོགས་རྣམས་",
              phonetics: "lha yi tso nam",
              translation: "assemblée des dieux",
            },
            { tibetan: "རྒྱལ་པོ།", phonetics: "gyal po", translation: "roi" },
          ],
        },
        {
          id: "lt-19-2",
          type: "normal",
          tibetan: "ལྷ་དང་མིའམ་ཅི་ཡིས་བསྟེན་མ།",
          phonetics: "lha tang / mi am tchi / yi / ten ma",
          translation: "les déva et les spectres quels qu'ils soient,",
          words: [
            {
              tibetan: "ལྷ་དང་",
              phonetics: "lha tang",
              translation: "les déva et",
            },
            {
              tibetan: "མིའམ་ཅི་",
              phonetics: "mi am tchi",
              translation: "spectres quels qu'ils soient",
            },
            { tibetan: "ཡིས་", phonetics: "yi", translation: "par" },
            {
              tibetan: "བསྟེན་མ།",
              phonetics: "ten ma",
              translation: "celle que vénèrent",
            },
          ],
        },
        {
          id: "lt-19-3",
          type: "normal",
          tibetan: "ཀུན་ནས་གོ་ཆ་དགའ་བའི་བརྗིད་ཀྱིས།",
          phonetics: "kun né / go tcha / ga oueï / dji kyi",
          translation: "celle qui, par son armure et la joie qu'elle diffuse,",
          words: [
            {
              tibetan: "ཀུན་ནས་",
              phonetics: "kun né",
              translation: "en tous lieux",
            },
            { tibetan: "གོ་ཆ་", phonetics: "go tcha", translation: "armure" },
            {
              tibetan: "དགའ་བའི་",
              phonetics: "ga oueï",
              translation: "la joie",
            },
            {
              tibetan: "བརྗིད་ཀྱིས།",
              phonetics: "dji kyi",
              translation: "par sa splendeur",
            },
          ],
        },
        {
          id: "lt-19-4",
          type: "normal",
          tibetan: "རྩོད་དང་རྨི་ལམ་ངན་པ་སེལ་མ།",
          phonetics: "tseu tang / mi lam / gnen pa / sel ma",
          translation: "élimine les conflits et les mauvais rêves.",
          words: [
            {
              tibetan: "རྩོད་དང་",
              phonetics: "tseu tang",
              translation: "les conflits et",
            },
            {
              tibetan: "རྨི་ལམ་",
              phonetics: "mi lam",
              translation: "les rêves",
            },
            { tibetan: "ངན་པ་", phonetics: "gnen pa", translation: "mauvais" },
            {
              tibetan: "སེལ་མ།",
              phonetics: "sel ma",
              translation: "celle qui élimine",
            },
          ],
        },
        // Louange 20
        {
          id: "lt-20-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "20. Dreulma Ngeudroup Djoungnéma - སྒྲོལ་མ་དངོས་གྲུབ་འབྱུང་གནས་མ་",
          words: [],
          src: "/21Tara/Tara20.jpg",
        },
        {
          id: "lt-20-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་ཉི་མ་ཟླ་བ་རྒྱས་པའི།",
          phonetics: "tcha tsel / nyi ma / da oua / gyé peï",
          translation: "Je rends hommage à celle qui illumine par",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            { tibetan: "ཉི་མ་", phonetics: "nyi ma", translation: "soleil" },
            { tibetan: "ཟླ་བ་", phonetics: "da oua", translation: "lune" },
            {
              tibetan: "རྒྱས་པའི།",
              phonetics: "gyé peï",
              translation: "pleine",
            },
          ],
        },
        {
          id: "lt-20-2",
          type: "normal",
          tibetan: "སྤྱན་གཉིས་པོ་ལ་འོད་རབ་གསལ་མ།",
          phonetics: "tchen nyi po la / eu rap / sel ma",
          translation: "ses deux yeux de soleil au zénith et de pleine lune,",
          words: [
            {
              tibetan: "སྤྱན་གཉིས་པོ་",
              phonetics: "tchen nyi po",
              translation: "ses deux yeux",
            },
            { tibetan: "ལ་", phonetics: "la", translation: "par" },
            {
              tibetan: "འོད་རབ་",
              phonetics: "eu rap",
              translation: "lumière intense",
            },
            {
              tibetan: "གསལ་མ།",
              phonetics: "sel ma",
              translation: "celle qui illumine",
            },
          ],
        },
        {
          id: "lt-20-3",
          type: "normal",
          tibetan: "ཧ་ར་གཉིས་བརྗོད་ཏུཏྟཱ་ར་ཡིས།",
          phonetics: "ha ra / nyi djeu / tutta ra / yi",
          translation: "celle qui par le redoublement de HARA et TUTTARA",
          words: [
            { tibetan: "ཧ་ར་", phonetics: "ha ra", translation: "HARA" },
            {
              tibetan: "གཉིས་བརྗོད་",
              phonetics: "nyi djeu",
              translation: "redoublement",
            },
            {
              tibetan: "ཏུཏྟཱ་ར་",
              phonetics: "tutta ra",
              translation: "TUTTARA",
            },
            { tibetan: "ཡིས།", phonetics: "yi", translation: "par" },
          ],
        },
        {
          id: "lt-20-4",
          type: "normal",
          tibetan: "ཤིན་ཏུ་དྲག་པོའི་རིམས་ནད་སེལ་མ།",
          phonetics: "shin tou / drak peuï / rim né / sel ma",
          translation: "endigue les épidémies les plus redoutables.",
          words: [
            {
              tibetan: "ཤིན་ཏུ་",
              phonetics: "shin tou",
              translation: "les plus",
            },
            {
              tibetan: "དྲག་པོའི་",
              phonetics: "drak peuï",
              translation: "redoutables",
            },
            {
              tibetan: "རིམས་ནད་",
              phonetics: "rim né",
              translation: "épidémies",
            },
            {
              tibetan: "སེལ་མ།",
              phonetics: "sel ma",
              translation: "celle qui endigue",
            },
          ],
        },
        // Louange 21
        {
          id: "lt-21-header",
          type: "tara-stance-header",
          tibetan: "",
          phonetics: "",
          translation:
            "21. Dreulma Yongsou Dzokjéma - སྒྲོལ་མ་ཡོངས་སུ་རྫོགས་བྱེད་མ་",
          words: [],
          src: "/21Tara/Tara21.jpg",
        },
        {
          id: "lt-21-1",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་དེ་ཉིད་གསུམ་རྣམས་བཀོད་པས།",
          phonetics: "tcha tsel / té nyi / soum nam / keu pé",
          translation:
            "Je rends hommage à celle qui par l'établissement des trois syllabes essentielles",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་",
              phonetics: "tcha tsel",
              translation: "je rends hommage",
            },
            {
              tibetan: "དེ་ཉིད་",
              phonetics: "té nyi",
              translation: "essentielles",
            },
            {
              tibetan: "གསུམ་རྣམས་",
              phonetics: "soum nam",
              translation: "trois syllabes",
            },
            {
              tibetan: "བཀོད་པས།",
              phonetics: "keu pé",
              translation: "l'établissement",
            },
          ],
        },
        {
          id: "lt-21-2",
          type: "normal",
          tibetan: "ཞི་བའི་མཐུ་དང་ཡང་དག་ལྡན་མ།",
          phonetics: "chi oueï / thou tang / yang tak / den ma",
          translation: "détient authentiquement le pouvoir de pacification,",
          words: [
            {
              tibetan: "ཞི་བའི་",
              phonetics: "chi oueï",
              translation: "de pacification",
            },
            {
              tibetan: "མཐུ་དང་",
              phonetics: "thou tang",
              translation: "le pouvoir",
            },
            {
              tibetan: "ཡང་དག་",
              phonetics: "yang tak",
              translation: "authentiquement",
            },
            {
              tibetan: "ལྡན་མ།",
              phonetics: "den ma",
              translation: "celle qui détient",
            },
          ],
        },
        {
          id: "lt-21-3",
          type: "normal",
          tibetan: "གདོན་དང་རོ་ལངས་གནོད་སྦྱིན་ཚོགས་རྣམས།",
          phonetics: "deun tang / ro lang / neu djin / tso nam",
          translation: "celle qui est la sublime TOURÉ",
          words: [
            {
              tibetan: "གདོན་དང་",
              phonetics: "deun tang",
              translation: "des démons et",
            },
            {
              tibetan: "རོ་ལངས་",
              phonetics: "ro lang",
              translation: "des zombies",
            },
            {
              tibetan: "གནོད་སྦྱིན་",
              phonetics: "neu djin",
              translation: "des esprits malfaisants",
            },
            {
              tibetan: "ཚོགས་རྣམས།",
              phonetics: "tso nam",
              translation: "l'assemblée",
            },
          ],
        },
        {
          id: "lt-21-4",
          type: "normal",
          tibetan: "འཇོམས་པ་ཏུ་རེ་རབ་མཆོག་ཉིད་མ།",
          phonetics: "djom pa / tou ré / rap tcho / nyi ma",
          translation:
            "qui triomphe des démons, des zombies et des esprits malfaisants.",
          words: [
            {
              tibetan: "འཇོམས་པ་",
              phonetics: "djom pa",
              translation: "triomphe",
            },
            { tibetan: "ཏུ་རེ་", phonetics: "tou ré", translation: "TOURÉ" },
            {
              tibetan: "རབ་མཆོག་",
              phonetics: "rap tcho",
              translation: "sublime",
            },
            {
              tibetan: "ཉིད་མ།",
              phonetics: "nyi ma",
              translation: "celle qui",
            },
          ],
        },
      ],
    },
    {
      id: "lt-conclusion",
      title: "Conclusion",
      phrases: [
        {
          id: "lt-conclusion-1",
          type: "normal",
          tibetan: "རྩ་བའི་སྔགས་ཀྱི་བསྟོད་པ་འདི་དང༌།",
          phonetics: "tsa oueï gna kyi / teu pa di / tang",
          translation: "Cette louange est composée des mantras-racines",
          words: [
            {
              tibetan: "རྩ་བའི་སྔགས་ཀྱི་",
              phonetics: "tsa oueï gna kyi",
              translation: "mantras-racines",
            },
            {
              tibetan: "བསྟོད་པ་འདི་",
              phonetics: "teu pa di",
              translation: "cette louange",
            },
            { tibetan: "དང༌།", phonetics: "tang", translation: "et" },
          ],
        },
        {
          id: "lt-conclusion-2",
          type: "normal",
          tibetan: "ཕྱག་འཚལ་བ་ནི་ཉི་ཤུ་རྩ་གཅིག",
          phonetics: "tcha tsel oua ni / nyi shou tsa tchik",
          translation: "et des vingt et un hommages.",
          words: [
            {
              tibetan: "ཕྱག་འཚལ་བ་ནི་",
              phonetics: "tcha tsel oua ni",
              translation: "hommages",
            },
            {
              tibetan: "ཉི་ཤུ་རྩ་གཅིག",
              phonetics: "nyi shou tsa tchik",
              translation: "21",
            },
          ],
        },
      ],
    },
    {
      id: "lt-bienfaits",
      title: "Les bienfaits",
      phrases: [
        {
          id: "lt-bienfaits-1",
          type: "normal",
          tibetan: "ལྷ་མོ་ལ་གུས་ཡང་དག་ལྡན་པའི།",
          phonetics: "lha mo la / gu / yang dak / den peï",
          translation: "récitée le soir ou le matin de bonne heure,",
          words: [
            {
              tibetan: "ལྷ་མོ་ལ་",
              phonetics: "lha mo la",
              translation: "pour la divinité",
            },
            { tibetan: "གུས་", phonetics: "gu", translation: "dévotion" },
            {
              tibetan: "ཡང་དག་",
              phonetics: "yang dak",
              translation: "authentique",
            },
            {
              tibetan: "ལྡན་པའི།",
              phonetics: "den peï",
              translation: "doué d'une",
            },
          ],
        },
        {
          id: "lt-bienfaits-2",
          type: "normal",
          tibetan: "བློ་ལྡན་གང་གིས་རབ་དང་བརྗོད་པས།",
          phonetics: "lo den / kang gui / rap tang / djeu pé",
          translation:
            "avec une confiance totale, par quelqu'un de conscient et",
          words: [
            {
              tibetan: "བློ་ལྡན་",
              phonetics: "lo den",
              translation: "conscient",
            },
            {
              tibetan: "གང་གིས་",
              phonetics: "kang gui",
              translation: "par quelqu'un",
            },
            {
              tibetan: "རབ་དང་",
              phonetics: "rap tang",
              translation: "avec une confiance totale",
            },
            {
              tibetan: "བརྗོད་པས།",
              phonetics: "djeu pé",
              translation: "récitée",
            },
          ],
        },
        {
          id: "lt-bienfaits-3",
          type: "normal",
          tibetan: "སྲོད་དང་ཐོ་རངས་ལངས་པར་བྱས་ནས།",
          phonetics: "seu tang / tho rang / lang par djé né",
          translation:
            "doué d'une dévotion authentique pour la divinité, procurera,",
          words: [
            {
              tibetan: "སྲོད་དང་",
              phonetics: "seu tang",
              translation: "le soir ou",
            },
            {
              tibetan: "ཐོ་རངས་",
              phonetics: "tho rang",
              translation: "le matin",
            },
            {
              tibetan: "ལངས་པར་བྱས་ནས།",
              phonetics: "lang par djé né",
              translation: "de bonne heure",
            },
          ],
        },
        {
          id: "lt-bienfaits-4",
          type: "normal",
          tibetan: "དྲན་པས་མི་འཇིགས་ཐམས་ཅད་རབ་སྟེར།",
          phonetics: "dren pé / mi djik / tham tché / rap ter",
          translation: "par le rappel, la parfaite absence de peur,",
          words: [
            {
              tibetan: "དྲན་པས་",
              phonetics: "dren pé",
              translation: "par le rappel",
            },
            {
              tibetan: "མི་འཇིགས་",
              phonetics: "mi djik",
              translation: "absence de peur",
            },
            {
              tibetan: "ཐམས་ཅད་",
              phonetics: "tham tché",
              translation: "toute",
            },
            {
              tibetan: "རབ་སྟེར།",
              phonetics: "rap ter",
              translation: "procurera parfaitement",
            },
          ],
        },
        {
          id: "lt-bienfaits-5",
          type: "normal",
          tibetan: "སྡིག་པ་ཐམས་ཅད་རབ་ཏུ་ཞི་བ།",
          phonetics: "dik pa / tham tché / rap tou / chi oua",
          translation: "pacifiera totalement tous les actes négatifs",
          words: [
            {
              tibetan: "སྡིག་པ་",
              phonetics: "dik pa",
              translation: "les actes négatifs",
            },
            { tibetan: "ཐམས་ཅད་", phonetics: "tham tché", translation: "tous" },
            {
              tibetan: "རབ་ཏུ་",
              phonetics: "rap tou",
              translation: "totalement",
            },
            {
              tibetan: "ཞི་བ།",
              phonetics: "chi oua",
              translation: "pacifiera",
            },
          ],
        },
        {
          id: "lt-bienfaits-6",
          type: "normal",
          tibetan: "ངན་འགྲོ་ཐམས་ཅད་འཇོམས་པ་ཉིད་དོ།",
          phonetics: "gnen dro / tham tché / djom pa nyi to",
          translation: "et anéantira tous les états infortunés.",
          words: [
            {
              tibetan: "ངན་འགྲོ་",
              phonetics: "gnen dro",
              translation: "les états infortunés",
            },
            { tibetan: "ཐམས་ཅད་", phonetics: "tham tché", translation: "tous" },
            {
              tibetan: "འཇོམས་པ་ཉིད་དོ།",
              phonetics: "djom pa nyi to",
              translation: "anéantira",
            },
          ],
        },
        {
          id: "lt-bienfaits-7",
          type: "normal",
          tibetan: "རྒྱལ་བ་བྱེ་བ་ཕྲག་བདུན་རྣམས་ཀྱིས།",
          phonetics: "gyal oua / djé oua / tra dun / nam kyi",
          translation: "Soixante dix millions de bouddhas",
          words: [
            {
              tibetan: "རྒྱལ་བ་",
              phonetics: "gyal oua",
              translation: "victorieux",
            },
            {
              tibetan: "བྱེ་བ་",
              phonetics: "djé oua",
              translation: "dix millions",
            },
            {
              tibetan: "ཕྲག་བདུན་",
              phonetics: "tra dun",
              translation: "sept fois",
            },
            {
              tibetan: "རྣམས་ཀྱིས།",
              phonetics: "nam kyi",
              translation: "par les",
            },
          ],
        },
        {
          id: "lt-bienfaits-8",
          type: "normal",
          tibetan: "མྱུར་དུ་དབང་ནི་བསྐུར་བར་འགྱུར་ལ།",
          phonetics: "nyour tou / ouang ni / kour ouar gyour la",
          translation: "conféreront rapidement leur initiation.",
          words: [
            {
              tibetan: "མྱུར་དུ་",
              phonetics: "nyour tou",
              translation: "rapidement",
            },
            {
              tibetan: "དབང་ནི་",
              phonetics: "ouang ni",
              translation: "initiation",
            },
            {
              tibetan: "བསྐུར་བར་འགྱུར་ལ།",
              phonetics: "kour ouar gyour la",
              translation: "conféreront",
            },
          ],
        },
        {
          id: "lt-bienfaits-9",
          type: "normal",
          tibetan: "འདི་ལས་ཆེ་བ་ཉིད་ནི་ཐོབ་ཅིང་།",
          phonetics: "di lé / tché oua / nyi ni / thop tching",
          translation:
            "En conséquence, on obtiendra une condition supérieure à la présente",
          words: [
            {
              tibetan: "འདི་ལས་",
              phonetics: "di lé",
              translation: "que celle-ci",
            },
            {
              tibetan: "ཆེ་བ་",
              phonetics: "tché oua",
              translation: "plus grande",
            },
            {
              tibetan: "ཉིད་ནི་",
              phonetics: "nyi ni",
              translation: "condition",
            },
            {
              tibetan: "ཐོབ་ཅིང་།",
              phonetics: "thop tching",
              translation: "on obtiendra",
            },
          ],
        },
        {
          id: "lt-bienfaits-10",
          type: "normal",
          tibetan: "སངས་རྒྱས་གོ་འཕང་མཐར་ཐུག་དེར་འགྲོ།",
          phonetics: "sang gyé / ko pang / thar thouk / ter dro",
          translation: "et on atteindra l'état d'éveil ultime.",
          words: [
            {
              tibetan: "སངས་རྒྱས་",
              phonetics: "sang gyé",
              translation: "de Bouddha",
            },
            { tibetan: "གོ་འཕང་", phonetics: "ko pang", translation: "l'état" },
            {
              tibetan: "མཐར་ཐུག་",
              phonetics: "thar thouk",
              translation: "ultime",
            },
            {
              tibetan: "དེར་འགྲོ།",
              phonetics: "ter dro",
              translation: "on atteindra",
            },
          ],
        },
        {
          id: "lt-bienfaits-11",
          type: "normal",
          tibetan: "དེ་ཡི་དུག་ནི་དྲག་པོ་ཆེན་པོ།",
          phonetics: "té yi / touk ni / drak po / tchen po",
          translation: "Par le rappel de cela, les poisons les plus virulents,",
          words: [
            { tibetan: "དེ་ཡི་", phonetics: "té yi", translation: "de cela" },
            {
              tibetan: "དུག་ནི་",
              phonetics: "touk ni",
              translation: "les poisons",
            },
            {
              tibetan: "དྲག་པོ་",
              phonetics: "drak po",
              translation: "virulents",
            },
            {
              tibetan: "ཆེན་པོ།",
              phonetics: "tchen po",
              translation: "grands",
            },
          ],
        },
        {
          id: "lt-bienfaits-12",
          type: "normal",
          tibetan: "བརྟན་གནས་པའམ་གཞན་ཡང་འགྲོ་བ།",
          phonetics: "ten né pa am / chen yang / dro oua",
          translation: "qu'ils soient végétaux, animaux ou minéraux,",
          words: [
            {
              tibetan: "བརྟན་གནས་པའམ་",
              phonetics: "ten né pa am",
              translation: "immobiles ou",
            },
            {
              tibetan: "གཞན་ཡང་",
              phonetics: "chen yang",
              translation: "d'autres encore",
            },
            {
              tibetan: "འགྲོ་བ།",
              phonetics: "dro oua",
              translation: "qui se déplacent",
            },
          ],
        },
        {
          id: "lt-bienfaits-13",
          type: "normal",
          tibetan: "ཟོས་པ་དང་ནི་འཐུངས་པ་ཉིད་ཀྱང་།",
          phonetics: "zeu pa / tang ni / thoung pa / nyi kyang",
          translation: "qu'ils aient été mangés ou bus,",
          words: [
            { tibetan: "ཟོས་པ་", phonetics: "zeu pa", translation: "mangés" },
            { tibetan: "དང་ནི་", phonetics: "tang ni", translation: "et" },
            { tibetan: "འཐུངས་པ་", phonetics: "thoung pa", translation: "bus" },
            {
              tibetan: "ཉིད་ཀྱང་།",
              phonetics: "nyi kyang",
              translation: "même",
            },
          ],
        },
        {
          id: "lt-bienfaits-14",
          type: "normal",
          tibetan: "དྲན་པས་རབ་ཏུ་སེལ་བ་ཉིད་ཐོབ།",
          phonetics: "dren pé / rap tou / sel oua / nyi thop",
          translation: "seront totalement éliminés.",
          words: [
            {
              tibetan: "དྲན་པས་",
              phonetics: "dren pé",
              translation: "par le rappel",
            },
            {
              tibetan: "རབ་ཏུ་",
              phonetics: "rap tou",
              translation: "totalement",
            },
            {
              tibetan: "སེལ་བ་",
              phonetics: "sel oua",
              translation: "éliminés",
            },
            {
              tibetan: "ཉིད་ཐོབ།",
              phonetics: "nyi thop",
              translation: "on obtient",
            },
          ],
        },
        {
          id: "lt-bienfaits-15",
          type: "normal",
          tibetan: "གདོན་དང་རིམས་དང་དུག་གིས་གཟིར་བའི།",
          phonetics: "deun tang / rim tang / touk gui / zir oueï",
          translation:
            "La souffrance cuisante causée par les ennemis, les épidémies,",
          words: [
            {
              tibetan: "གདོན་དང་",
              phonetics: "deun tang",
              translation: "les esprits malfaisants et",
            },
            {
              tibetan: "རིམས་དང་",
              phonetics: "rim tang",
              translation: "les épidémies et",
            },
            {
              tibetan: "དུག་གིས་",
              phonetics: "touk gui",
              translation: "par les poisons",
            },
            {
              tibetan: "གཟིར་བའི།",
              phonetics: "zir oueï",
              translation: "tourmentés",
            },
          ],
        },
        {
          id: "lt-bienfaits-16",
          type: "normal",
          tibetan: "སྡུག་བསྔལ་ཚོགས་ནི་རྣམ་པར་སྤོང་སྟེ།",
          phonetics: "douk gnel / tso ni / nam par / pong té",
          translation: "sera complètement anéantie.",
          words: [
            {
              tibetan: "སྡུག་བསྔལ་",
              phonetics: "douk gnel",
              translation: "la souffrance",
            },
            {
              tibetan: "ཚོགས་ནི་",
              phonetics: "tso ni",
              translation: "l'ensemble",
            },
            {
              tibetan: "རྣམ་པར་",
              phonetics: "nam par",
              translation: "complètement",
            },
            {
              tibetan: "སྤོང་སྟེ།",
              phonetics: "pong té",
              translation: "élimine",
            },
          ],
        },
        {
          id: "lt-bienfaits-17",
          type: "normal",
          tibetan: "སེམས་ཅན་གཞན་པ་རྣམས་ལ་ཡང་ངོ་།",
          phonetics: "sem tchen / chen pa / nam la / yang gno",
          translation: "Il en sera de même pour les autres êtres.",
          words: [
            {
              tibetan: "སེམས་ཅན་",
              phonetics: "sem tchen",
              translation: "êtres",
            },
            { tibetan: "གཞན་པ་", phonetics: "chen pa", translation: "autres" },
            {
              tibetan: "རྣམས་ལ་",
              phonetics: "nam la",
              translation: "pour les",
            },
            { tibetan: "ཡང་ངོ་།", phonetics: "yang gno", translation: "aussi" },
          ],
        },
        {
          id: "lt-bienfaits-18",
          type: "normal",
          tibetan: "གཉིས་གསུམ་བདུན་དུ་མངོན་པར་བརྗོད་ན།",
          phonetics: "nyi soum / dun tou / gneun par / djeu na",
          translation:
            "Par la pratique intensive de la louange sept fois durant les trois sessions du jour et de la nuit,",
          words: [
            {
              tibetan: "གཉིས་གསུམ་",
              phonetics: "nyi soum",
              translation: "deux, trois",
            },
            {
              tibetan: "བདུན་དུ་",
              phonetics: "dun tou",
              translation: "sept fois",
            },
            {
              tibetan: "མངོན་པར་",
              phonetics: "gneun par",
              translation: "clairement",
            },
            {
              tibetan: "བརྗོད་ན།",
              phonetics: "djeu na",
              translation: "si l'on récite",
            },
          ],
        },
        {
          id: "lt-bienfaits-19",
          type: "normal",
          tibetan: "བུ་འདོད་པས་ནི་བུ་ཐོབ་འགྱུར་ཞིང༌།",
          phonetics: "pou / deu pé ni / pou thop gyour ching",
          translation: "si l'on souhaite un fils, on l'obtiendra,",
          words: [
            { tibetan: "བུ་", phonetics: "pou", translation: "un fils" },
            {
              tibetan: "འདོད་པས་ནི་",
              phonetics: "deu pé ni",
              translation: "si l'on souhaite",
            },
            {
              tibetan: "བུ་ཐོབ་འགྱུར་ཞིང༌།",
              phonetics: "pou thop gyour ching",
              translation: "on obtiendra un fils",
            },
          ],
        },
        {
          id: "lt-bienfaits-20",
          type: "normal",
          tibetan: "ནོར་འདོད་པས་ནི་ནོར་རྣམས་ཉིད་ཐོབ།",
          phonetics: "nor / deu pé ni / nor nam / nyi thop",
          translation: "si l'on désire des biens on les obtiendra également.",
          words: [
            { tibetan: "ནོར་", phonetics: "nor", translation: "des biens" },
            {
              tibetan: "འདོད་པས་ནི་",
              phonetics: "deu pé ni",
              translation: "si l'on désire",
            },
            {
              tibetan: "ནོར་རྣམས་",
              phonetics: "nor nam",
              translation: "les biens",
            },
            {
              tibetan: "ཉིད་ཐོབ།",
              phonetics: "nyi thop",
              translation: "on obtiendra",
            },
          ],
        },
        {
          id: "lt-bienfaits-21",
          type: "normal",
          tibetan: "འདོད་པ་ཐམས་ཅད་ཐོབ་པར་འགྱུར་ཏེ།",
          phonetics: "deu pa / tham tché / thop par gyour té",
          translation: "Tout ce que l'on souhaite sera accordé,",
          words: [
            {
              tibetan: "འདོད་པ་",
              phonetics: "deu pa",
              translation: "ce que l'on souhaite",
            },
            { tibetan: "ཐམས་ཅད་", phonetics: "tham tché", translation: "tout" },
            {
              tibetan: "ཐོབ་པར་འགྱུར་ཏེ།",
              phonetics: "thop par gyour té",
              translation: "sera obtenu",
            },
          ],
        },
        {
          id: "lt-bienfaits-22",
          type: "normal",
          tibetan: "བགེགས་རྣམས་མེད་ཅིང་སོ་སོར་འཇོམས་འགྱུར།",
          phonetics: "guek nam / mé tching / so sor / djom gyour",
          translation:
            "toutes les forces obstructives disparaîtront, chacune sera vaincue.",
          words: [
            {
              tibetan: "བགེགས་རྣམས་",
              phonetics: "guek nam",
              translation: "les forces obstructives",
            },
            {
              tibetan: "མེད་ཅིང་",
              phonetics: "mé tching",
              translation: "disparaîtront",
            },
            { tibetan: "སོ་སོར་", phonetics: "so sor", translation: "chacune" },
            {
              tibetan: "འཇོམས་འགྱུར།",
              phonetics: "djom gyour",
              translation: "sera vaincue",
            },
          ],
        },
      ],
    },
  ],
};
