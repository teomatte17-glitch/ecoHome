const ARCHIVIO_PIANTE_PARTE_1 = [
  {
    id: "marimo",
    nome: "Marimo (Aegagropila linnaei)",
    categoria: "alga_acquario",
    nota_anatomia: "È un'alga verde a sfera, NON ha radici, fusto né foglie vere.",
    malattie_e_problemi: [
      { problema: "Colorazione marrone", sintomi: "Sfumature brune o marroni", cause: "Troppa luce, acqua calda o alghe brune/detriti", rimedi: "Luce più tenue, acqua fresca, strizzatura delicata in acqua vasca e rotazione" },
      { problema: "Sfaldamento", sintomi: "Palla molle o filamenti staccati", cause: "Calore eccessivo o usura", rimedi: "Abbassa temperatura, rimuovi parti rovinate e modella con delicatezza" }
    ]
  },
  {
    id: "monstera_deliciosa",
    nome: "Monstera deliciosa",
    categoria: "appartamento",
    nota_anatomia: "Pianta con fusto rampicante/strisciante, radici aeree e foglie grandi.",
    malattie_e_problemi: [
      { problema: "Marciume radicale", sintomi: "Foglie gialle e base/radici scure e molli", cause: "Troppa acqua e scarso drenaggio", rimedi: "Rinvasa, taglia radici marce, substrato drenante e riduci annaffiature" },
      { problema: "Macchie brune fogliari", sintomi: "Macchie scure con alone giallo", cause: "Ristagno, correnti fredde o funghi", rimedi: "Elimina foglie compromesse, migliora aerazione e regola acqua" }
    ]
  },
  {
    id: "monstera_adansonii",
    nome: "Monstera adansonii",
    categoria: "appartamento",
    nota_anatomia: "Pianta rampicante/ricadente con fusto sottile e foglie forate.",
    malattie_e_problemi: [
      { problema: "Foglie gialle", sintomi: "Ingiallimento dal basso", cause: "Eccesso idrico o carenza luce/nutrienti", rimedi: "Asciuga tra un'annaffiatura e l'altra e dai luce luminosa indiretta" },
      { problema: "Ragnetto rosso", sintomi: "Puntini chiari e ragnatele fini", cause: "Aria secca e calda", rimedi: "Aumenta umidità, lava foglie e tratta con prodotti mirati" }
    ]
  },
  {
    id: "pothos_epipremnum",
    nome: "Pothos / Epipremnum aureum",
    categoria: "appartamento",
    nota_anatomia: "Pianta rampicante o ricadente con tralci (fusti) e foglie cuoriformi.",
    malattie_e_problemi: [
      { problema: "Marciume del fusto/radici", sintomi: "Steli molli o anneriti e foglie gialle", cause: "Acqua in eccesso nel sottovaso", rimedi: "Svuota sottovaso, pota parti molli e rinvasa se grave" },
      { problema: "Perdita variegatura", sintomi: "Foglie tutte verdi", cause: "Poca luce", rimedi: "Sposta in zona più luminosa senza sole diretto forte" }
    ]
  },
  {
    id: "spathiphyllum",
    nome: "Spathiphyllum (Spatifillo)",
    categoria: "appartamento",
    nota_anatomia: "Pianta senza fusto aereo evidente: foglie e fiori partono da un rizoma basale.",
    malattie_e_problemi: [
      { problema: "Afflosciamento foglie", sintomi: "Foglie cadenti", cause: "Sete o marciume radicale per troppa acqua", rimedi: "Controlla il terriccio: bagna se asciutto, svasa se fradicio e molle" },
      { problema: "Punte nere", sintomi: "Estremità delle foglie scure o secche", cause: "Aria troppo secca, sali/cloro o sbalzi", rimedi: "Aumenta umidità, usa acqua decantata e taglia solo la punta secca" }
    ]
  },
  {
    id: "sansevieria_dracaena_trifasciata",
    nome: "Sansevieria / Dracaena trifasciata",
    categoria: "appartamento",
    nota_anatomia: "Foglie carnose ed erette che nascono da un rizoma sotterraneo; non ha fusto legnoso.",
    malattie_e_problemi: [
      { problema: "Base molle e marcia", sintomi: "Foglie che cedono o si staccano alla base", cause: "Troppa acqua o freddo", rimedi: "Lascia asciugare bene, elimina parti marce e bagna pochissimo" },
      { problema: "Cocciniglia", sintomi: "Fiocchi bianchi o scudetti su foglie", cause: "Aria secca o pianta indebolita", rimedi: "Rimuovi a mano con alcol/cotton fioc e isola la pianta" }
    ]
  },
  {
    id: "zamioculcas",
    nome: "Zamioculcas zamiifolia",
    categoria: "appartamento",
    nota_anatomia: "Rizomi sotterranei (tuberi) con fusti eretti carnosi e foglioline opposte.",
    malattie_e_problemi: [
      { problema: "Marciume dei rizomi", sintomi: "Fusti gialli/molli, rizomi marroni e molli", cause: "Eccesso d'acqua", rimedi: "Sospendi acqua, rimuovi rizomi marci e rinvasa in miscela drenante" },
      { problema: "Foglie raggrinzite", sintomi: "Foglioline non turgide", cause: "Carenza idrica prolungata o radici danneggiate", rimedi: "Controlla le radici e riprendi annaffiature moderate" }
    ]
  },
  {
    id: "ficus_elastica",
    nome: "Ficus elastica (Pianta della gomma)",
    categoria: "appartamento",
    nota_anatomia: "Arbusto/alberello con fusto eretto, lattice bianco e foglie grandi e coriacee.",
    malattie_e_problemi: [
      { problema: "Caduta foglie basse", sintomi: "Foglie inferiori che ingialliscono e cadono", cause: "Correnti d'aria, sbalzi o eccesso/difetto d'acqua", rimedi: "Posizione stabile e luminosa, annaffia solo a substrato asciutto in alto" },
      { problema: "Cocciniglia a scudetto", sintomi: "Piccoli scudi marroni su fusto e nervature", cause: "Ambiente secco", rimedi: "Pulisci con panno/alcol o sapone molle e controlla le ascelle" }
    ]
  },
  {
    id: "ficus_lyrata",
    nome: "Ficus lyrata",
    categoria: "appartamento",
    nota_anatomia: "Fusto legnoso con grandi foglie a forma di violino.",
    malattie_e_problemi: [
      { problema: "Macchie marroni al centro o bordi", sintomi: "Chiazze scure o bordi secchi", cause: "Eccesso d'acqua, luce scarsa o sbalzi", rimedi: "Luce intensa filtrata, drenaggio ottimo e acqua moderata" },
      { problema: "Afidi o acari", sintomi: "Foglie deformate o puntinate", cause: "Aria secca o getti teneri", rimedi: "Lava foglie e interviene con rimedi idonei" }
    ]
  },
  {
    id: "ficus_benjamina",
    nome: "Ficus benjamina",
    categoria: "appartamento",
    nota_anatomia: "Pianta arbustiva/arborea con rami sottili e foglie piccole lucide.",
    malattie_e_problemi: [
      { problema: "Defogliazione improvvisa", sintomi: "Pioggia di foglie verdi o gialle", cause: "Spostamenti, correnti fredde o cambio luce", rimedi: "Non spostarlo continuamente e proteggilo da spifferi" },
      { problema: "Cocciniglia o melata", sintomi: "Foglie appiccicose e lucide", cause: "Parassiti succhiatori", rimedi: "Pulisci le foglie e tratta contro cocciniglia/afidi" }
    ]
  },
  {
    id: "calathea_goeppertia",
    nome: "Calathea / Goeppertia",
    categoria: "appartamento",
    nota_anatomia: "Pianta da rizoma con foglie decorative che si alzano e abbassano con la luce.",
    malattie_e_problemi: [
      { problema: "Bordi secchi o accartocciati", sintomi: "Foglie arrotolate o bordi marroni", cause: "Umidità bassa o acqua calcarea", rimedi: "Aumenta umidità ambientale e usa acqua demineralizzata/piovana" },
      { problema: "Ragnetto rosso", sintomi: "Foglie opache, puntinate e ragnatele", cause: "Caldo e aria secca", rimedi: "Nebulizza l'ambiente (non in pieno sole) e tratta gli acari" }
    ]
  },
  {
    id: "maranta_leuconeura",
    nome: "Maranta leuconeura",
    categoria: "appartamento",
    nota_anatomia: "Pianta strisciante/ricadente con fusti e foglie con venature marcate.",
    malattie_e_problemi: [
      { problema: "Foglie gialle e molli", sintomi: "Ingiallimento rapido", cause: "Ristagno idrico o freddo", rimedi: "Migliora drenaggio e mantieni temperature miti" },
      { problema: "Punte marroni", sintomi: "Estremità secche", cause: "Aria secca", rimedi: "Aumenta umidità intorno alla pianta" }
    ]
  },
  {
    id: "philodendron_scandens_hederaceum",
    nome: "Philodendron hederaceum",
    categoria: "appartamento",
    nota_anatomia: "Pianta rampicante/pendente con fusti nodulari e foglie a cuore.",
    malattie_e_problemi: [
      { problema: "Foglie piccole e distanziate", sintomi: "Crescita allungata ma rada", cause: "Poca luce", rimedi: "Avvicina a una finestra luminosa senza sole diretto estivo" },
      { problema: "Marciume radicale", sintomi: "Foglie gialle e radici scure", cause: "Troppa acqua", rimedi: "Riduci irrigazioni e controlla il drenaggio" }
    ]
  },
  {
    id: "anthurium_andreaeanum",
    nome: "Anthurium",
    categoria: "appartamento",
    nota_anatomia: "Pianta con fusto corto/radici aeree, foglie lucide e spata colorata.",
    malattie_e_problemi: [
      { problema: "Foglie nere o macchie scure", sintomi: "Macchie nere su foglie o spata", cause: "Freddo, ristagno o funghi/batteri", rimedi: "Elimina parti colpite, evita freddo e non lasciare acqua ferma" },
      { problema: "Radici marce", sintomi: "Radici marroni molli", cause: "Substrato troppo compatto/bagnato", rimedi: "Rinvasa in substrato aerato (corteccia/perlite)" }
    ]
  },
  {
    id: "pilea_peperomioides",
    nome: "Pilea peperomioides",
    categoria: "appartamento",
    nota_anatomia: "Fusto centrale eretto con foglie tonde a forma di moneta su piccioli lunghi.",
    malattie_e_problemi: [
      { problema: "Foglie a cupola o ricce", sintomi: "Foglie che si incurvano verso il basso", cause: "Luce troppo forte o eccesso/carenza idrica", rimedi: "Luce diffusa e annaffiature equilibrate" },
      { problema: "Fusto nero alla base", sintomi: "Colletto scuro e molle", cause: "Troppa acqua vicino al fusto", rimedi: "Bagna più lontano dal colletto e migliora il drenaggio" }
    ]
  },
  {
    id: "peperomia_obtusifolia",
    nome: "Peperomia",
    categoria: "appartamento",
    nota_anatomia: "Pianta compatta con fusti carnosi e foglie spesse.",
    malattie_e_problemi: [
      { problema: "Steli molli e collasso", sintomi: "Fusti che si piegano e marciscono", cause: "Eccesso d'acqua", rimedi: "Lascia asciugare bene il terriccio tra un'annaffiatura e l'altra" },
      { problema: "Foglie nere/molli", sintomi: "Macchie acquose", cause: "Troppa umidità o freddo", rimedi: "Riduci acqua e tieni al riparo da correnti" }
    ]
  },
  {
    id: "chlorophytum_comosum",
    nome: "Chlorophytum (Falangio / Nastro)",
    categoria: "appartamento",
    nota_anatomia: "Radici tuberose spesse, foglie a nastro e stoloni con piantine figlie.",
    malattie_e_problemi: [
      { problema: "Punte marroni o secche", sintomi: "Punte delle foglie scure/secche", cause: "Fluoro/cloro nell'acqua, aria secca o carenza idrica", rimedi: "Usa acqua decantata/filtrata e regola annaffiature" },
      { problema: "Foglie pallide", sintomi: "Verde sbiadito", cause: "Carenza nutritiva o sole troppo forte", rimedi: "Concima moderatamente in primavera-estate e evita sole diretto" }
    ]
  },
  {
    id: "aloe_vera",
    nome: "Aloe vera",
    categoria: "succulenta",
    nota_anatomia: "Succulenta a rosetta senza fusto evidente: foglie carnose con gel interno e margini dentati.",
    malattie_e_problemi: [
      { problema: "Foglie molli e traslucide/marroni", sintomi: "Foglie basse molli e collassanti", cause: "Troppa acqua o marciume basale", rimedi: "Sospendi acqua, rimuovi parti marce e rinvasa in terriccio sabbioso/drenante" },
      { problema: "Foglie sottili e piatte", sintomi: "Foglie che perdono spessore", cause: "Sete o poca luce", rimedi: "Più luce graduale e annaffiature profonde ma distanziate" }
    ]
  },
  {
    id: "echeveria",
    nome: "Echeveria",
    categoria: "succulenta",
    nota_anatomia: "Succulenta a rosetta compatta con foglie carnose (spesso pruinose); non ha un fusto legnoso sviluppato.",
    malattie_e_problemi: [
      { problema: "Eziolatura (pianta allungata)", sintomi: "Rosetta aperta e fusto allungato con foglie distanziate", cause: "Poca luce", rimedi: "Aumenta gradualmente la luce/sole diretto" },
      { problema: "Marciume del colletto", sintomi: "Foglie gialle/traslucide che cadono al tocco", cause: "Acqua trattenuta o ristagno", rimedi: "Substrato molto drenante, niente acqua ristagnante" }
    ]
  },
  {
    id: "crassula_ovata",
    nome: "Crassula ovata (Albero di giada)",
    categoria: "succulenta",
    nota_anatomia: "Succulenta arbustiva con fusto che lignifica col tempo e foglie ovali carnose.",
    malattie_e_problemi: [
      { problema: "Foglie raggrinzite ma sode", sintomi: "Foglie rugose/opache", cause: "Disidratazione", rimedi: "Annaffia abbondantemente e fai scolare bene l'eccesso" },
      { problema: "Foglie molli e cadenti", sintomi: "Foglie gonfie ma molli che cadono", cause: "Troppa acqua o marciume radicale", rimedi: "Riduci acqua, controlla radici e drenaggio" }
    ]
  },
  {
    id: "haworthia",
    nome: "Haworthia",
    categoria: "succulenta",
    nota_anatomia: "Piccola succulenta a rosetta con foglie spesse e talvolta finestre traslucide.",
    malattie_e_problemi: [
      { problema: "Rossore o scottature", sintomi: "Foglie rossastre o biancastre", cause: "Sole diretto troppo intenso", rimedi: "Luce brillante filtrata o sole del mattino leggero" },
      { problema: "Marciume radicale", sintomi: "Radici marroni e rosetta instabile", cause: "Troppa acqua", rimedi: "Substrato minerale/drenante e bagnature rade" }
    ]
  },
  {
    id: "cactus_generico",
    nome: "Cactus (Cactacee)",
    categoria: "succulenta",
    nota_anatomia: "Fusto succulento (a colonna, globo o pale) con areole e spine; non ha foglie normali.",
    malattie_e_problemi: [
      { problema: "Marciume molle", sintomi: "Macchie scure e molli sul fusto", cause: "Eccesso d'acqua o freddo umido", rimedi: "Taglia via la parte marcia fino a tessuto sano e asciuga" },
      { problema: "Cocciniglia radicale o sul fusto", sintomi: "Polvere bianca o insetti sulle areole", cause: "Aria secca o substrato contaminato", rimedi: "Rimuovi e tratta con alcol/prodotti specifici" }
    ]
  },
  {
    id: "orchidea_phalaenopsis",
    nome: "Orchidea Phalaenopsis",
    categoria: "appartamento",
    nota_anatomia: "Pianta epifita con fusto corto, radici aeree verdi/argentee e foglie spesse; non va in terriccio normale.",
    malattie_e_problemi: [
      { problema: "Radici marroni/molli e vuote", sintomi: "Radici non argentee o verdi e non sode", cause: "Ristagno d'acqua o marciume in corteccia vecchia", rimedi: "Rinvasa in bark fresco, elimina radici marce" },
      { problema: "Marciume del colletto/cuore", sintomi: "Acqua ferma al centro delle foglie e base nera", cause: "Acqua ristagnata tra le foglie", rimedi: "Asciuga il centro con carta e non lasciare acqua ferma" }
    ]
  },
  {
    id: "anubias_acquario",
    nome: "Anubias (pianta d'acquario)",
    categoria: "acquario",
    nota_anatomia: "Pianta acquatica a rizoma con radici e foglie coriacee; il rizoma non va sepolto nel fondo.",
    malattie_e_problemi: [
      { problema: "Marciume del rizoma", sintomi: "Rizoma molle/scuro e foglie che si staccano", cause: "Rizoma interrato o scarsa circolazione", rimedi: "Fissa a legno/roccia lasciando rizoma libero e taglia parti marce" },
      { problema: "Alghe sulle foglie", sintomi: "Patina verde, nera o a pennello", cause: "Troppa luce o squilibrio nutrienti/CO2", rimedi: "Riduci luce/tempo fotoperiodo e cura equilibrio vasca" }
    ]
  },
  {
    id: "java_fern_microsorum",
    nome: "Microsorum pteropus (Felce di Giava)",
    categoria: "acquario",
    nota_anatomia: "Felce acquatica con rizoma e fronde (foglie) che spesso producono plantule sulle foglie.",
    malattie_e_problemi: [
      { problema: "Foglie nere o traslucide", sintomi: "Fronde scure o che si disfano", cause: "Carenza di potassio o rizoma interrato", rimedi: "Lega a legno/roccia e integra potassio se necessario" },
      { problema: "Alghe a barba/pennello", sintomi: "Ciuffetti scuri sui bordi fogliari", cause: "Fluttuazioni CO2 o eccesso organico", rimedi: "Stabilità parametri, pulizia e riduzione luce" }
    ]
  },
  {
    id: "vallisneria",
    nome: "Vallisneria",
    categoria: "acquario",
    nota_anatomia: "Pianta a rosetta con lunghe foglie a nastro e stoloni.",
    malattie_e_problemi: [
      { problema: "Foglie trasparenti o che si sciolgono", sintomi: "Lame fogliari vitree o sfaldate", cause: "Carenza nutrienti, acqua troppo dura/acida o alcuni alghicidi/prodotti", rimedi: "Controlla fertilizzazione e compatibilità prodotti in vasca" },
      { problema: "Crescita bloccata", sintomi: "Foglie corte e ingiallite", cause: "Fondo povero o poca luce", rimedi: "Fertilizza il fondo o usa pastiglie radicali" }
    ]
  },
  {
    id: "cryptocoryne",
    nome: "Cryptocoryne",
    categoria: "acquario",
    nota_anatomia: "Pianta acquatica a rosetta/rizoma con foglie variegate o verdi.",
    malattie_e_problemi: [
      { problema: "Fusione delle foglie (Cryptocoryne melt)", sintomi: "Foglie che si sciolgono o marciscono in pochi giorni", cause: "Stress da trapianto o cambi bruschi di parametri", rimedi: "Rimuovi parti marce e mantieni parametri stabili; spesso rigermoglia dal rizoma" },
      { problema: "Ingiallimento foglie vecchie", sintomi: "Foglie esterne gialle", cause: "Carenza nutrienti o poca luce", rimedi: "Nutrimento al substrato e luce adeguata" }
    ]
  },
  {
    id: "echinodorus",
    nome: "Echinodorus (Pianta spada)",
    categoria: "acquario",
    nota_anatomia: "Pianta a rosetta con foglie larghe e picciolate.",
    malattie_e_problemi: [
      { problema: "Clorosi (foglie gialle con nervature verdi)", sintomi: "Foglie chiare/gialle", cause: "Carenza di ferro o micronutrienti", rimedi: "Fertilizzante liquido/radicali con ferro" },
      { problema: "Foglie bucherellate", sintomi: "Buchi nelle foglie", cause: "Carenza potassio o pesci/lumache erbivori", rimedi: "Integra potassio e verifica la fauna in vasca" }
    ]
  },
  {
    id: "cabomba_o_stelo_acquario",
    nome: "Cabomba / Piante a stelo d'acquario",
    categoria: "acquario",
    nota_anatomia: "Steli eretti con verticilli o foglie finemente divise.",
    malattie_e_problemi: [
      { problema: "Fusti nudi in basso", sintomi: "Perdita foglie nella parte inferiore", cause: "Poca luce che arriva in basso o auto-ombreggiamento", rimedi: "Pota e ripianta le cime sane, migliora luce" },
      { problema: "Steli molli o gialli", sintomi: "Apici gialli o fusti fragili", cause: "Carenza ferro/microelementi o CO2 insufficiente", rimedi: "Bilancia luce, CO2 e fertilizzazione" }
    ]
  },
  {
    id: "muschio_di_giava_taxiphyllum",
    nome: "Muschio di Giava (Taxiphyllum barbieri)",
    categoria: "acquario",
    nota_anatomia: "Briofita (muschio) senza vere radici o vasi conduttori, forma cuscinetti/ciuffi.",
    malattie_e_problemi: [
      { problema: "Imbrunimento e detriti", sintomi: "Ciuffi scuri o pieni di sporco", cause: "Accumulo di detriti/alghe o acqua troppo calda", rimedi: "Sposta in zona con lieve movimento d'acqua e pulisci delicatamente" },
      { problema: "Crescita filamentosa/algosa", sintomi: "Filamenti algali intrecciati al muschio", cause: "Eccesso luce/nutrienti", rimedi: "Riduci fotoperiodo e rimuovi manualmente le alghe" }
    ]
  },
  {
    id: "pomodoro_solanum_lycopersicum",
    nome: "Pomodoro",
    categoria: "orto_esterno",
    nota_anatomia: "Pianta erbacea con fusto, foglie composte, fiori gialli e frutti.",
    malattie_e_problemi: [
      { problema: "Peronospora", sintomi: "Macchie scure/oleose su foglie e fusto, muffa biancastra su umido", cause: "Umidità elevata e temperature fresche/umide", rimedi: "Elimina parti colpite, aerazione, evita bagnare le foglie e usa trattamenti rameici se indicato" },
      { problema: "Marciume apicale del frutto", sintomi: "Macchia nera e secca sulla punta del pomodoro", cause: "Irregolarità idrica e sbalzi assorbimento calcio", rimedi: "Annaffiature regolari e costanti" }
    ]
  },
  {
    id: "basilico",
    nome: "Basilico",
    categoria: "aromatica",
    nota_anatomia: "Pianta erbacea aromatica con fusto quadrangolare e foglie opposte.",
    malattie_e_problemi: [
      { problema: "Peronospora del basilico", sintomi: "Ingiallimento foglie e patina grigio-violacea sotto la pagina", cause: "Eccesso umidità e bagnatura fogliare serale", rimedi: "Bagna al mattino sul terreno, non bagnare le foglie, elimina foglie malate" },
      { problema: "Afidi", sintomi: "Germogli appiccicosi con piccoli insetti verdi/neri", cause: "Crescita tenera e caldo", rimedi: "Rimuovi germogli molto infestati o usa sapone molle/rimedi idonei" }
    ]
  },
  {
    id: "rosmarino",
    nome: "Rosmarino",
    categoria: "aromatica",
    nota_anatomia: "Arbusto perenne legnoso con foglie aghiformi aromatiche.",
    malattie_e_problemi: [
      { problema: "Marciume radicale da ristagno", sintomi: "Rami che seccano improvvisamente con terreno fradicio", cause: "Troppa acqua o terreno pesante", rimedi: "Terreno molto drenante, annaffia solo quando asciutto" },
      { problema: "Oidio (mal bianco)", sintomi: "Polvere bianca sulle foglie", cause: "Scarsa aerazione e sbalzi termici", rimedi: "Pota per arieggiare e posiziona in pieno sole" }
    ]
  },
  {
    id: "menta",
    nome: "Menta",
    categoria: "aromatica",
    nota_anatomia: "Pianta erbacea rizomatosa/stolonifera con fusti e foglie aromatiche.",
    malattie_e_problemi: [
      { problema: "Ruggine", sintomi: "Pustole arancioni/ruggine sotto le foglie", cause: "Umidità e scarsa circolazione d'aria", rimedi: "Elimina foglie infette, dirada gli steli e evita bagnature fogliari" },
      { problema: "Oidio", sintomi: "Patina farinosa bianca", cause: "Umidità e ombra eccessiva", rimedi: "Più luce e migliore aerazione" }
    ]
  },
  {
    id: "lavanda",
    nome: "Lavanda",
    categoria: "esterno_aromatica",
    nota_anatomia: "Arbusto mediterraneo legnoso con foglie strette grigio-verdi e spighe.",
    malattie_e_problemi: [
      { problema: "Marciume del colletto/radici", sintomi: "Rami secchi e base scura", cause: "Troppa acqua o terreno che trattiene umidità", rimedi: "Substrato sabbioso/drenante e pochissima acqua" },
      { problema: "Cicalina delle spume / insetti", sintomi: "Schiuma bianca sui germogli", cause: "Insetti succhiatori in primavera/estate", rimedi: "Rimuovi o lava delicatamente" }
    ]
  },
  {
    id: "rosa",
    nome: "Rosa",
    categoria: "esterno",
    nota_anatomia: "Arbusto con fusti spinosi, foglie composte e fiori.",
    malattie_e_problemi: [
      { problema: "Ticchiolatura", sintomi: "Macchie nere circolari su foglie che poi ingialliscono e cadono", cause: "Umidità e piogge/bagnature fogliari", rimedi: "Raccogli foglie cadute, favorisci aria e usa trattamenti mirati" },
      { problema: "Oidio e afidi", sintomi: "Polvere bianca su germogli o colonie di afidi sui boccioli", cause: "Sbalzi termici e germogli teneri", rimedi: "Interviene con rimedi specifici e potatura di arieggiamento" }
    ]
  },
  {
    id: "ortensia_hydrangea",
    nome: "Ortensia (Hydrangea)",
    categoria: "esterno",
    nota_anatomia: "Arbusto con fusti, foglie grandi e infiorescenze a corimbo/pannocchia.",
    malattie_e_problemi: [
      { problema: "Clorosi ferrica", sintomi: "Foglie gialle con nervature verdi", cause: "pH troppo alto (terreno calcareo) o carenza ferro", rimedi: "Substrato acido e chelato di ferro" },
      { problema: "Appassimento estivo", sintomi: "Foglie moscie nelle ore calde", cause: "Elevata traspirazione e sete", rimedi: "Annaffia al mattino presto o sera, pacciama" }
    ]
  },
  {
    id: "geranio_pelargonium",
    nome: "Geranio (Pelargonium)",
    categoria: "esterno",
    nota_anatomia: "Pianta erbacea/suffruticosa con fusti carnosi, foglie lobate e fiori a ombrello.",
    malattie_e_problemi: [
      { problema: "Farfallina del geranio (Cacyreus marshalli)", sintomi: "Gallerie nei fusti e germogli anneriti/secchi", cause: "Larve di farfalla che scavano gli steli", rimedi: "Pota e distruggi parti scavate, tratta preventivamente nei periodi a rischio" },
      { problema: "Ruggine del geranio", sintomi: "Macchie gialle sopra e pustole marroni sotto", cause: "Umidità e bagnatura foglie", rimedi: "Elimina foglie colpite e non bagnare la chioma" }
    ]
  },
  {
    id: "limone_agrumi",
    nome: "Limone / Agrumi",
    categoria: "esterno_vaso",
    nota_anatomia: "Albero/arbusto sempreverde con fusto legnoso, spine in molte varietà e foglie lucide.",
    malattie_e_problemi: [
      { problema: "Minatrice serpentina degli agrumi", sintomi: "Mine argentate a zig-zag sulle foglie giovani", cause: "Larva che scava sotto l'epidermide", rimedi: "Riduci eccesso di germogli teneri con potature mirate e tratta se necessario" },
      { problema: "Cocciniglia e fumaggine", sintomi: "Scudi/fiocchi e patina nera polverosa sulle foglie", cause: "Cocciniglia che produce melata su cui cresce il fungo", rimedi: "Elimina la cocciniglia e lava la fumaggine" }
    ]
  },
  {
    id: "ulivo",
    nome: "Ulivo (Olea europaea)",
    categoria: "esterno",
    nota_anatomia: "Albero sempreverde con tronco contorto, foglie lanceolate verde-argento e drupe.",
    malattie_e_problemi: [
      { problema: "Occhio di pavone", sintomi: "Macchie circolari scure con alone giallo sulle foglie", cause: "Umidità elevata e temperature miti", rimedi: "Potatura di arieggiamento e trattamenti rameici nei periodi consigliati" },
      { problema: "Mosca dell'olivo", sintomi: "Punture e danni sulle olive in sviluppo", cause: "Insetto dittero su frutti", rimedi: "Monitoraggio e difesa mirata secondo fase del frutto" }
    ]
  },
  {
    id: "vite",
    nome: "Vite (Vitis vinifera)",
    categoria: "esterno_orto",
    nota_anatomia: "Pianta rampicante legnosa con tralci, viticci, foglie palmate e grappoli.",
    malattie_e_problemi: [
      { problema: "Peronospora della vite", sintomi: "Macchie d'olio sulle foglie e muffa bianca sotto", cause: "Piogge, umidità e temperature miti", rimedi: "Difesa fitosanitaria mirata e buona gestione chioma" },
      { problema: "Oidio (mal bianco)", sintomi: "Polvere grigio-bianca su foglie, tralci e acini", cause: "Umidità senza pioggia e temperature moderate", rimedi: "Zolfo o trattamenti specifici e arieggiamento" }
    ]
  },
  {
    id: "melograno",
    nome: "Melograno (Punica granatum)",
    categoria: "esterno",
    nota_anatomia: "Arbusto/piccolo albero con rami, foglie lucide e frutti a buccia coriacea.",
    malattie_e_problemi: [
      { problema: "Spaccatura dei frutti", sintomi: "Melagrane che si spaccano", cause: "Sbalzi idrici (siccità seguita da pioggia/irrigazione abbondante)", rimedi: "Irrigazione regolare" },
      { problema: "Afidi sui germogli", sintomi: "Apici appiccicosi e deformati", cause: "Crescita primaverile/estiva", rimedi: "Lavaggio o trattamento mirato" }
    ]
  },
  {
    id: "fico",
    nome: "Fico (Ficus carica)",
    categoria: "esterno",
    nota_anatomia: "Albero/arbusto con lattice bianco, foglie lobate e frutti (siconi).",
    malattie_e_problemi: [
      { problema: "Ruggine del fico", sintomi: "Macchioline giallo-marroni e caduta precoce foglie", cause: "Umidità tardo-estiva/autunnale", rimedi: "Rimuovi foglie cadute e arieggiamento" },
      { problema: "Cascola dei frutti", sintomi: "Fichini che cadono prima di maturare", cause: "Stress idrico o mancata impollinazione in alcune varietà", rimedi: "Acqua costante e verifica varietà" }
    ]
  },
  {
    id: "peperoncino",
    nome: "Peperoncino (Capsicum)",
    categoria: "orto_vaso",
    nota_anatomia: "Pianta erbacea/arbustiva con fusto, foglie ovate, fiori e bacche.",
    malattie_e_problemi: [
      { problema: "Afidi e ragnetto rosso", sintomi: "Foglie accartocciate/puntinate e melata", cause: "Caldo e secco o poca ventilazione", rimedi: "Controllo frequente e trattamenti idonei" },
      { problema: "Marciume radicale", sintomi: "Pianta afflosciata e radici scure", cause: "Troppa acqua", rimedi: "Drenaggio e bagnature moderate" }
    ]
  },
  {
    id: "zucchino",
    nome: "Zucchino",
    categoria: "orto",
    nota_anatomia: "Pianta erbacea strisciante/a cespo con fusto, grandi foglie ruvide e fiori/frutti.",
    malattie_e_problemi: [
      { problema: "Oidio (mal bianco)", sintomi: "Patina bianca polverosa sulle foglie", cause: "Umidità e sbalzi termici", rimedi: "Rimuovi foglie più colpite, migliora aria e tratta se necessario" },
      { problema: "Marciume apicale o marciume frutto", sintomi: "Estremità del frutto marcia o molle", cause: "Irregolarità idrica o umidità eccessiva", rimedi: "Irrigazione regolare e non bagnare i frutti" }
    ]
  },
  {
    id: "cetriolo",
    nome: "Cetriolo",
    categoria: "orto",
    nota_anatomia: "Pianta rampicante/strisciante con viticci, foglie ruvide e frutti.",
    malattie_e_problemi: [
      { problema: "Peronospora", sintomi: "Macchie angolari gialle poi marroni sulle foglie", cause: "Umidità elevata", rimedi: "Coltivazione ariosa e trattamenti mirati" },
      { problema: "Frutti amari o incurvati", sintomi: "Sapore amaro o forma curva", cause: "Stress idrico/termico o impollinazione incompleta", rimedi: "Acqua costante e temperatura regolare" }
    ]
  },
  {
    id: "fragola",
    nome: "Fragola (Fragaria)",
    categoria: "orto_vaso",
    nota_anatomia: "Pianta a rosetta con stoloni, foglie trifogliate e falsi frutti (fragole).",
    malattie_e_problemi: [
      { problema: "Muffa grigia (Botrytis)", sintomi: "Muffa grigia su frutti e parti a contatto col suolo", cause: "Umidità e frutti appoggiati a terra bagnata", rimedi: "Pacciamatura, rimuovi frutti marci e non bagnare i frutti" },
      { problema: "Ragnetto rosso o afidi", sintomi: "Foglie puntinate o arricciate", cause: "Caldo secco", rimedi: "Controlla pagina inferiore e interviene se necessario" }
    ]
  },
  {
    id: "salvia",
    nome: "Salvia officinalis",
    categoria: "aromatica",
    nota_anatomia: "Arbusto perenne con fusti quadrangolari e foglie vellutate.",
    malattie_e_problemi: [
      { problema: "Oidio", sintomi: "Polvere bianca sulle foglie", cause: "Ombra o ristagno umidità", rimedi: "Pieno sole e buon ricambio d'aria" },
      { problema: "Marciume radicale", sintomi: "Pianta che deperisce con suolo bagnato", cause: "Eccesso d'acqua", rimedi: "Suolo drenante e bagnature rade" }
    ]
  },
  {
    id: "timo",
    nome: "Timo",
    categoria: "aromatica",
    nota_anatomia: "Piccolo arbusto legnoso compatto con minuscole foglie aromatiche.",
    malattie_e_problemi: [
      { problema: "Ristagno e marciume", sintomi: "Rami secchi/scuri", cause: "Troppa acqua", rimedi: "Substrato molto drenante e poca acqua" },
      { problema: "Carenza luce (filatura)", sintomi: "Steli lunghi e deboli", cause: "Poca luce", rimedi: "Posizione soleggiata" }
    ]
  },
  {
    id: "origano",
    nome: "Origano",
    categoria: "aromatica",
    nota_anatomia: "Pianta erbacea perenne/suffruticosa con fusti e foglie aromatiche.",
    malattie_e_problemi: [
      { problema: "Marciume da eccesso idrico", sintomi: "Steli scuri e molli", cause: "Troppa acqua", rimedi: "Lascia asciugare il terreno e migliora drenaggio" },
      { problema: "Afidi sui germogli", sintomi: "Apici con piccoli insetti", cause: "Germogli teneri in primavera/estate", rimedi: "Potatura leggera o rimedi idonei" }
    ]
  },
  {
    id: "alloro_lauro",
    nome: "Alloro / Lauro (Laurus nobilis)",
    categoria: "esterno_aromatica",
    nota_anatomia: "Albero/arbusto sempreverde con foglie aromatiche coriacee.",
    malattie_e_problemi: [
      { problema: "Psilla del lauro", sintomi: "Foglie accartocciate/deformate con cera bianca", cause: "Insetto psillide sui germogli", rimedi: "Pota germogli infestati e tratta se necessario" },
      { problema: "Cocciniglia", sintomi: "Scudi o fiocchi su rami/foglie", cause: "Ambiente caldo/secco o poco areato", rimedi: "Pulisci e tratta con prodotti mirati" }
    ]
  },
  {
    id: "oleandro_nerium",
    nome: "Oleandro (Nerium oleander)",
    categoria: "esterno",
    nota_anatomia: "Arbusto sempreverde con foglie strette lanceolate e fiori; attenzione: pianta tossica.",
    malattie_e_problemi: [
      { problema: "Rogna dell'oleandro", sintomi: "Galle/escrescenze su rami e foglie", cause: "Batterio che entra da ferite/grandine/potature", rimedi: "Pota e disinfetta attrezzi tra un taglio e l'altro, evita ferite inutili" },
      { problema: "Afidi gialli", sintomi: "Colonie gialle su germogli e boccioli", cause: "Primavera/estate", rimedi: "Rimuovi o tratta contro afidi" }
    ]
  },
  {
    id: "bougainvillea",
    nome: "Bougainvillea (Buganvillea)",
    categoria: "esterno",
    nota_anatomia: "Rampicante legnoso con spine e brattee colorate intorno ai piccoli fiori.",
    malattie_e_problemi: [
      { problema: "Caduta brattee/foglie", sintomi: "Perdita foglie o brattee", cause: "Sbalzi termici, freddo o eccesso/difetto acqua", rimedi: "Proteggi dal freddo e regola annaffiature" },
      { problema: "Poca fioritura", sintomi: "Tante foglie ma pochi fiori", cause: "Poca luce o troppo azoto", rimedi: "Più sole e concime bilanciato/ricco di potassio" }
    ]
  },
  {
    id: "camelia",
    nome: "Camelia",
    categoria: "esterno_vaso",
    nota_anatomia: "Arbusto sempreverde acidofilo con foglie lucide e fiori.",
    malattie_e_problemi: [
      { problema: "Clorosi e bordi marroni", sintomi: "Foglie gialle o bordi bruni", cause: "Acqua calcarea, suolo non acido o eccesso sali", rimedi: "Terriccio per acidofile e acqua non calcarea" },
      { problema: "Cascola dei boccioli", sintomi: "Boccioli che cadono prima di aprirsi", cause: "Sbalzi termici, secchezza o troppa acqua", rimedi: "Umidità costante ma senza ristagni" }
    ]
  },
  {
    id: "azalea_rododendro",
    nome: "Azalea / Rododendro",
    categoria: "esterno_vaso",
    nota_anatomia: "Arbusti acidofili con foglie coriacee e fioriture abbondanti.",
    malattie_e_problemi: [
      { problema: "Foglie gialle", sintomi: "Ingiallimento generale o tra le nervature", cause: "pH elevato (calcare) o carenza ferro", rimedi: "Substrato acido e ferro chelato" },
      { problema: "Marciume radicale", sintomi: "Pianta che appassisce con radici scure", cause: "Ristagno idrico", rimedi: "Drenaggio ottimo e non lasciare acqua ferma" }
    ]
  },
  {
    id: "ortica_o_erbacce_generico",
    nome: "Piante erbacee da vaso generiche",
    categoria: "generico",
    nota_anatomia: "Piante con fusto erbaceo e foglie non legnose.",
    malattie_e_problemi: [
      { problema: "Eccesso d'acqua / marciume", sintomi: "Steli molli, foglie gialle, odore sgradevole dal vaso", cause: "Sottovaso pieno o substrato asfittico", rimedi: "Svuota sottovaso, riduci acqua e migliora drenaggio" },
      { problema: "Carenza di luce", sintomi: "Steli allungati e sottili, foglie pallide", cause: "Posizione buia", rimedi: "Avvicina a fonte di luce adeguata" }
    ]
  }
];

const ARCHIVIO_PIANTE_PARTE_2 = [
  {
    id: "croton_codiaeum",
    nome: "Croton (Codiaeum variegatum)",
    categoria: "appartamento",
    nota_anatomia: "Arbusto con fusto legnoso e foglie colorate di varie forme.",
    malattie_e_problemi: [
      { problema: "Caduta foglie e perdita colori", sintomi: "Foglie che cadono o diventano verdi/spente", cause: "Poca luce, correnti fredde o sbalzi d'acqua", rimedi: "Molta luce filtrata, temperatura stabile e umidità" },
      { problema: "Ragnetto rosso", sintomi: "Foglie opache con puntini e ragnatele", cause: "Aria secca", rimedi: "Aumenta umidità e tratta acari" }
    ]
  },
  {
    id: "dieffenbachia",
    nome: "Dieffenbachia",
    categoria: "appartamento",
    nota_anatomia: "Fusto eretto carnoso con grandi foglie variegate; attenzione: linfa irritante/tossica.",
    malattie_e_problemi: [
      { problema: "Marciume del fusto", sintomi: "Fusto molle o marcio alla base", cause: "Eccesso d'acqua", rimedi: "Sospendi acqua, rimuovi parti marce e rinvasa" },
      { problema: "Macchie gialle/marroni", sintomi: "Chiazze sulle foglie", cause: "Colpi di freddo o troppa acqua", rimedi: "Ripara da correnti e regola bagnature" }
    ]
  },
  {
    id: "aglaonema",
    nome: "Aglaonema",
    categoria: "appartamento",
    nota_anatomia: "Pianta da appartamento con fusto corto e foglie variegate.",
    malattie_e_problemi: [
      { problema: "Foglie gialle e molli", sintomi: "Ingiallimento rapido", cause: "Troppa acqua o freddo", rimedi: "Riduci acqua e mantieni ambiente tiepido" },
      { problema: "Cocciniglia", sintomi: "Fiocchi bianchi o scudetti", cause: "Aria secca", rimedi: "Rimuovi e isola la pianta" }
    ]
  },
  {
    id: "dracaena_marginata",
    nome: "Dracaena marginata",
    categoria: "appartamento",
    nota_anatomia: "Fusti legnosi slanciati con ciuffi di foglie lineari strette.",
    malattie_e_problemi: [
      { problema: "Punte secche o marroni", sintomi: "Punte delle foglie secche", cause: "Aria secca, fluoro o poca acqua", rimedi: "Regola acqua e umidità" },
      { problema: "Fusto molle/rugoso", sintomi: "Cime cadenti o fusto che si raggrinzisce", cause: "Marciume radicale per troppa acqua o forte disidratazione", rimedi: "Controlla le radici e adatta l'acqua" }
    ]
  },
  {
    id: "yucca",
    nome: "Yucca",
    categoria: "appartamento_esterno",
    nota_anatomia: "Tronchi/fusti robusti con rosette di foglie rigide a spada.",
    malattie_e_problemi: [
      { problema: "Tronco molle o marcio", sintomi: "Fusto molle e foglie gialle/molli", cause: "Eccesso d'acqua e scarso drenaggio", rimedi: "Pochissima acqua e substrato molto drenante" },
      { problema: "Cocciniglia", sintomi: "Piccoli depositi bianchi/marroni", cause: "Ambiente secco", rimedi: "Pulisci e tratta" }
    ]
  },
  {
    id: "schefflera",
    nome: "Schefflera (Pianta ombrello)",
    categoria: "appartamento",
    nota_anatomia: "Fusti semi-legnosi con foglie palmate (a raggiera di foglioline).",
    malattie_e_problemi: [
      { problema: "Caduta foglioline verdi", sintomi: "Foglioline che cadono anche verdi", cause: "Sbalzi termici, correnti d'aria o eccesso/carenza acqua", rimedi: "Posizione stabile e bagnature equilibrate" },
      { problema: "Macchie nere sulle foglie", sintomi: "Chiazze nere", cause: "Ristagno idrico o funghi", rimedi: "Migliora drenaggio e rimuovi foglie colpite" }
    ]
  },
  {
    id: "begonia_rex_e_ibridi",
    nome: "Begonia",
    categoria: "appartamento_esterno",
    nota_anatomia: "Pianta con foglie asimmetriche e talvolta rizoma o tubero.",
    malattie_e_problemi: [
      { problema: "Oidio sulle foglie", sintomi: "Patina bianca polverosa", cause: "Umidità e scarsa circolazione d'aria", rimedi: "Elimina foglie malate e migliora aerazione" },
      { problema: "Marciume di rizoma/fusto", sintomi: "Base molle o nera", cause: "Acqua sulle foglie/base o ristagno", rimedi: "Bagna il terreno con attenzione senza bagnare continuamente le foglie" }
    ]
  },
  {
    id: "stella_di_natale_euphorbia_pulcherrima",
    nome: "Stella di Natale (Euphorbia pulcherrima)",
    categoria: "appartamento",
    nota_anatomia: "Arbusto con lattice bianco (irritante), foglie e brattee colorate.",
    malattie_e_problemi: [
      { problema: "Caduta foglie e brattee", sintomi: "Perdita foglie rapida", cause: "Correnti fredde, sbalzi o eccesso/difetto d'acqua", rimedi: "Temperatura stabile (circa 16-20°C), niente spifferi e substrato leggermente umido" },
      { problema: "Marciume radicale", sintomi: "Radici marroni e foglie gialle", cause: "Acqua ferma nel coprivaso", rimedi: "Scola l'acqua in eccesso" }
    ]
  },
  {
    id: "strelitzia_reginae_o_nicolai",
    nome: "Strelitzia (Uccello del paradiso)",
    categoria: "appartamento_esterno",
    nota_anatomia: "Pianta a ciuffo con foglie grandi e robuste su lunghi piccioli.",
    malattie_e_problemi: [
      { problema: "Foglie spaccate", sintomi: "Fenditure longitudinali nelle foglie", cause: "Vento, secchezza o urti meccanici", rimedi: "Ripara dal vento forte e mantieni discreta umidità" },
      { problema: "Radici marce", sintomi: "Foglie gialle e radici scure", cause: "Troppa acqua", rimedi: "Drenaggio ottimo e bagnature moderate" }
    ]
  },
  {
    id: "felce_nephrolepis",
    nome: "Felce (Nephrolepis)",
    categoria: "appartamento",
    nota_anatomia: "Fronde piumate che nascono da rizoma/corona; non ha fiori né semi.",
    malattie_e_problemi: [
      { problema: "Fronde secche o che si sbriciolano", sintomi: "Foglioline secche e cadenti", cause: "Aria secca o disidratazione", rimedi: "Aumenta umidità ambientale e mantieni substrato lievemente umido" },
      { problema: "Ingiallimento", sintomi: "Fronde gialle", cause: "Troppa acqua o luce diretta troppo forte", rimedi: "Luce diffusa e drenaggio regolare" }
    ]
  },
  {
    id: "ceropegia_woodii",
    nome: "Ceropegia woodii (Collana di cuori)",
    categoria: "appartamento_succulenta",
    nota_anatomia: "Steli sottili ricadenti con piccole foglie cuoriformi e piccoli tuberi aerei/sotterranei.",
    malattie_e_problemi: [
      { problema: "Steli molli/marci", sintomi: "Filamenti scuri o molli", cause: "Troppa acqua", rimedi: "Lascia asciugare bene il substrato tra un'annaffiatura e l'altra" },
      { problema: "Foglie piccole/pallide", sintomi: "Foglie rade e chiare", cause: "Poca luce", rimedi: "Più luce luminosa indiretta" }
    ]
  },
  {
    id: "hoya",
    nome: "Hoya (Pianta di cera)",
    categoria: "appartamento",
    nota_anatomia: "Rampicante/ricadente con foglie carnose cerose e fiori a stella.",
    malattie_e_problemi: [
      { problema: "Foglie raggrinzite", sintomi: "Foglie spesse che fanno grinze", cause: "Sete o problemi alle radici", rimedi: "Controlla radici e annaffia quando il substrato è quasi asciutto" },
      { problema: "Marciume radicale", sintomi: "Foglie gialle e radici molli", cause: "Troppa acqua", rimedi: "Substrato areato e bagnature controllate" }
    ]
  },
  {
    id: "tradescantia",
    nome: "Tradescantia",
    categoria: "appartamento_esterno",
    nota_anatomia: "Steli succulenti striscianti/ricadenti con nodi e foglie colorate.",
    malattie_e_problemi: [
      { problema: "Steli spogli o marci", sintomi: "Fusti lunghi e nudi o base molle", cause: "Scarsa luce o eccesso d'acqua", rimedi: "Più luce e talee fresche se i fusti sono troppo lunghi" },
      { problema: "Perdita colore viola/argento", sintomi: "Foglie più verdi", cause: "Poca luce", rimedi: "Più luce" }
    ]
  },
  {
    id: "anubias_nana",
    nome: "Anubias barteri var. nana",
    categoria: "acquario",
    nota_anatomia: "Piccola pianta d'acquario a rizoma con foglie compatte; rizoma non interrato.",
    malattie_e_problemi: [
      { problema: "Alghe a pennello/barba", sintomi: "Ciuffetti scuri sulle foglie", cause: "Squilibrio CO2/nutrienti/luce", rimedi: "Stabilizza vasca e rimuovi foglie molto colpite" },
      { problema: "Marciume del rizoma", sintomi: "Rizoma molle", cause: "Rizoma sepolto", rimedi: "Lega a legno/roccia" }
    ]
  },
  {
    id: "anubias_petite",
    nome: "Anubias nana 'Petite' / 'Bonsai'",
    categoria: "acquario",
    nota_anatomia: "Varietà nana d'acquario con rizoma e foglioline piccolissime.",
    malattie_e_problemi: [
      { problema: "Copertura da alghe", sintomi: "Foglioline coperte da alghe verdi o brune", cause: "Crescita lenta rispetto alle alghe", rimedi: "Luce moderata e manutenzione regolare" },
      { problema: "Rizoma marcio", sintomi: "Base molle", cause: "Rizoma interrato", rimedi: "Fissa su arredi in superficie" }
    ]
  },
  {
    id: "bucephalandra",
    nome: "Bucephalandra",
    categoria: "acquario",
    nota_anatomia: "Pianta acquatica epifita/litofita a rizoma con foglie spesso ondulate o puntinate.",
    malattie_e_problemi: [
      { problema: "Scioglimento/marciume rizoma", sintomi: "Rizoma molle o foglie che si staccano", cause: "Rizoma interrato o sbalzi bruschi di parametri", rimedi: "Lega su roccia/legno e mantieni acqua stabile" },
      { problema: "Alghe", sintomi: "Patine sulle foglie", cause: "Eccesso luce o nutrienti sbilanciati", rimedi: "Riduci luce e bilancia fertilizzazione" }
    ]
  },
  {
    id: "hygrophila_polysperma",
    nome: "Hygrophila polysperma",
    categoria: "acquario",
    nota_anatomia: "Pianta a stelo d'acquario a crescita rapida con foglie opposte.",
    malattie_e_problemi: [
      { problema: "Foglie gialle o bucherellate", sintomi: "Foglie chiare o con piccoli fori", cause: "Carenza di ferro o potassio", rimedi: "Fertilizzante liquido completo" },
      { problema: "Filamenti algali", sintomi: "Alghe filamentose sugli apici", cause: "Eccesso luce o squilibrio nutrienti", rimedi: "Regola fotoperiodo e cambi d'acqua" }
    ]
  },
  {
    id: "ludwigia_repens",
    nome: "Ludwigia repens",
    categoria: "acquario",
    nota_anatomia: "Pianta a stelo d'acquario con foglie che tendono al rosso/arancio con buona luce.",
    malattie_e_problemi: [
      { problema: "Perdita del colore rossastro", sintomi: "Foglie tutte verdi", cause: "Luce insufficiente o carenza ferro/nitrati bilanciati", rimedi: "Aumenta luce gradualmente e fertilizza" },
      { problema: "Caduta foglie basali", sintomi: "Stelo spoglio in basso", cause: "Ombra delle foglie superiori", rimedi: "Pota e ripianta le cime" }
    ]
  },
  {
    id: "egeria_densa_anacharis",
    nome: "Egeria densa / Elodea",
    categoria: "acquario",
    nota_anatomia: "Pianta a stelo sommersa con verticilli di foglie strette.",
    malattie_e_problemi: [
      { problema: "Apici gialli o fragili", sintomi: "Punte che si sfaldano", cause: "Acqua troppo calda o carenza nutrienti", rimedi: "Temperatura moderata e fertilizzazione" },
      { problema: "Alghe", sintomi: "Patina sulle foglie", cause: "Eccesso luce/organico", rimedi: "Pulisci e riduci luce" }
    ]
  },
  {
    id: "ceratophyllum_demersum",
    nome: "Ceratophyllum demersum (Ceratofillo)",
    categoria: "acquario",
    nota_anatomia: "Pianta sommersa senza vere radici, galleggiante o ancorata, con foglie aghiformi.",
    malattie_e_problemi: [
      { problema: "Perdita aghi", sintomi: "Aghi che si staccano facilmente", cause: "Sbalzi di temperatura o durezza/prodotti non adatti", rimedi: "Stabilizza parametri" },
      { problema: "Ammassi algali", sintomi: "Intrappolamento detriti e alghe", cause: "Scarsa pulizia o troppi nutrienti", rimedi: "Sciacqua delicatamente e pota l'eccesso" }
    ]
  },
  {
    id: "lemna_minor",
    nome: "Lemna minor (Lenticchia d'acqua)",
    categoria: "acquario",
    nota_anatomia: "Piccola pianta galleggiante con minuscole fronde e radici sottili.",
    malattie_e_problemi: [
      { problema: "Proliferazione eccessiva", sintomi: "Copertura totale della superficie che blocca luce", cause: "Nutrienti disponibili e luce", rimedi: "Rimuovi l'eccesso con un retino" },
      { problema: "Ingiallimento", sintomi: "Fronde gialle", cause: "Carenza nutrienti o eccesso calore", rimedi: "Controlla vasca" }
    ]
  },
  {
    id: "limnobium_laevigatum",
    nome: "Limnobium laevigatum (Morsus ranae)",
    categoria: "acquario",
    nota_anatomia: "Pianta galleggiante a rosetta con foglie arrotondate e radici pendenti.",
    malattie_e_problemi: [
      { problema: "Foglie marroni/marce", sintomi: "Foglie superiori marroni e molli", cause: "Condensa/gocce d'acqua fredda o luce troppo vicina/calda", rimedi: "Aumenta distanza dalla luce e riduci condensa" },
      { problema: "Radici corte o scure", sintomi: "Radici poco sviluppate", cause: "Carenza nutrienti in colonna d'acqua", rimedi: "Fertilizzante liquido" }
    ]
  },
  {
    id: "pistia_stratiotes",
    nome: "Pistia stratiotes (Lattuga d'acqua)",
    categoria: "acquario",
    nota_anatomia: "Pianta galleggiante a rosetta vellutata con radici pendenti.",
    malattie_e_problemi: [
      { problema: "Foglie marroni e disfacimento", sintomi: "Foglie che ingialliscono e marciscono", cause: "Troppa umidità/condensa sul coperchio o luce debole", rimedi: "Luce intensa e buona aerazione sopra la superficie" },
      { problema: "Perdita radici", sintomi: "Radici che si staccano", cause: "Carenza nutrienti o predazione pesci", rimedi: "Controlla fertilizzazione e compatibilità pesci" }
    ]
  },
  {
    id: "riccia_fluitans",
    nome: "Riccia fluitans",
    categoria: "acquario",
    nota_anatomia: "Epatica acquatica ramificata a cuscinetto, senza radici.",
    malattie_e_problemi: [
      { problema: "Imbrunimento interno", sintomi: "Parte interna del cuscinetto scura", cause: "Mancanza di luce in profondità", rimedi: "Sfoltisci e riancora cuscinetti sottili" },
      { problema: "Alghe", sintomi: "Alghe tra i rami", cause: "Eccesso luce/nutrienti", rimedi: "Riduci luce e cura equilibrio" }
    ]
  },
  {
    id: "hemicarpha_cuba_o_monte_carlo",
    nome: "Micranthemum 'Monte Carlo' / Piante da prato acquario",
    categoria: "acquario",
    nota_anatomia: "Piccole piante striscianti da primo piano in acquario.",
    malattie_e_problemi: [
      { problema: "Stacco dal fondo", sintomi: "Ciuffi che galleggiano", cause: "Radicamento non ancora avvenuto o flusso forte", rimedi: "Ripianta con pinzette e riduci corrente diretta" },
      { problema: "Ingiallimento", sintomi: "Foglioline gialle", cause: "Carenza nutrienti o poca luce", rimedi: "Luce adeguata e fertilizzazione" }
    ]
  },
  {
    id: "carota",
    nome: "Carota",
    categoria: "orto",
    nota_anatomia: "Radice fittonante commestibile con ciuffo di foglie aeree.",
    malattie_e_problemi: [
      { problema: "Radici biforcute o storte", sintomi: "Carote ramificate o deformate", cause: "Suolo sassoso/compatto o letame fresco", rimedi: "Terreno soffice e privo di sassi/concime fresco non maturo" },
      { problema: "Mosca della carota", sintomi: "Gallerie nella radice e ciuffo arrossato/appassito", cause: "Larve dell'insetto", rimedi: "Reti anti-insetto e consociazioni" }
    ]
  },
  {
    id: "lattuga",
    nome: "Lattuga",
    categoria: "orto",
    nota_anatomia: "Pianta erbacea a rosetta/cespo con foglie tenere.",
    malattie_e_problemi: [
      { problema: "Lumache e chiocciole", sintomi: "Foglie mangiucchiate con tracce di bava", cause: "Umidità notturna/suolo umido", rimedi: "Rimozione manuale serale e barriere" },
      { problema: "Marciume del colletto", sintomi: "Base del cespo molle e scura", cause: "Ristagno idrico o semina troppo fitta", rimedi: "Dirada e non bagnare in eccesso" }
    ]
  },
  {
    id: "melanzana",
    nome: "Melanzana",
    categoria: "orto",
    nota_anatomia: "Pianta erbacea/suffruticosa con fusto, foglie grandi, fiori viola e frutti.",
    malattie_e_problemi: [
      { problema: "Dorifera della patata/melanzana", sintomi: "Foglie divorate da larve rossastre e adulti striati", cause: "Insetto defogliatore", rimedi: "Raccolta manuale o trattamenti specifici" },
      { problema: "Ragnetto rosso", sintomi: "Foglie ingiallite/puntinate con ragnatele", cause: "Caldo secco", rimedi: "Umidità e difesa mirata" }
    ]
  },
  {
    id: "peperone",
    nome: "Peperone",
    categoria: "orto",
    nota_anatomia: "Pianta con fusto, foglie ovate, fiori bianchi e frutti.",
    malattie_e_problemi: [
      { problema: "Marciume apicale", sintomi: "Macchia scura sulla punta del frutto", cause: "Squilibrio idrico", rimedi: "Irrigazione regolare" },
      { problema: "Afidi", sintomi: "Germogli e foglie con afidi e melata", cause: "Primavera/estate", rimedi: "Trattamento mirato" }
    ]
  },
  {
    id: "patata",
    nome: "Patata",
    categoria: "orto",
    nota_anatomia: "Pianta erbacea con fusti, foglie composte e tuberi sotterranei.",
    malattie_e_problemi: [
      { problema: "Peronospora", sintomi: "Macchie scure su foglie e steli", cause: "Umidità elevata", rimedi: "Rincalzatura, eliminazione parti colpite e difesa mirata" },
      { problema: "Tuberi verdi", sintomi: "Buccia verde sui tuberi", cause: "Esposizione alla luce per poca rincalzatura", rimedi: "Rincalza bene i tuberi con terra" }
    ]
  },
  {
    id: "cipolla_aglio",
    nome: "Cipolla / Aglio",
    categoria: "orto",
    nota_anatomia: "Piante a bulbo con foglie tubolari o appiattite.",
    malattie_e_problemi: [
      { problema: "Marciume del bulbo", sintomi: "Bulbi molli o maleodoranti", cause: "Eccesso d'acqua o suolo mal drenato", rimedi: "Riduci acqua prima della raccolta e asciuga bene dopo" },
      { problema: "Tignola del porro/cipolla", sintomi: "Gallerie nelle foglie e bulbi danneggiati", cause: "Larve", rimedi: "Reti o difesa mirata" }
    ]
  },
  {
    id: "fagiolo_fagiolino",
    nome: "Fagiolo / Fagiolino",
    categoria: "orto",
    nota_anatomia: "Pianta erbacea rampicante o nana con foglie trifogliate e baccelli.",
    malattie_e_problemi: [
      { problema: "Ruggine o antracnosi", sintomi: "Macchie o pustole su foglie e baccelli", cause: "Umidità", rimedi: "Evita bagnature fogliari eccessive e rotazione colturale" },
      { problema: "Afidi neri", sintomi: "Colonie nere su apici e baccelli", cause: "Primavera/estate", rimedi: "Controllo e rimedi idonei" }
    ]
  },
  {
    id: "pisello",
    nome: "Pisello",
    categoria: "orto",
    nota_anatomia: "Pianta rampicante con cirri, foglie composte e baccelli.",
    malattie_e_problemi: [
      { problema: "Oidio", sintomi: "Patina bianca su foglie e baccelli", cause: "Sbalzi caldo-umido", rimedi: "Aerazione e trattamenti specifici" },
      { problema: "Afidi", sintomi: "Apici infestati", cause: "Primavera", rimedi: "Intervento mirato" }
    ]
  },
  {
    id: "spinacio",
    nome: "Spinacio",
    categoria: "orto",
    nota_anatomia: "Pianta erbacea a rosetta con foglie tenere.",
    malattie_e_problemi: [
      { problema: "Peronospora", sintomi: "Macchie gialle sopra e muffa grigio-viola sotto", cause: "Umidità e fresco", rimedi: "Elimina foglie malate e non bagnare in eccesso" },
      { problema: "Montata a seme precoce", sintomi: "Allungamento rapido dello stelo fiorifero", cause: "Giornate lunghe o caldo", rimedi: "Semina in periodi adatti" }
    ]
  },
  {
    id: "bieta_coste",
    nome: "Bietola da coste",
    categoria: "orto",
    nota_anatomia: "Pianta a rosetta con coste carnose e lembo fogliare.",
    malattie_e_problemi: [
      { problema: "Cercospora / macchie fogliari", sintomi: "Macchioline circolari sulle foglie", cause: "Umidità", rimedi: "Rimuovi foglie colpite e migliora aerazione" },
      { problema: "Minatrici", sintomi: "Gallerie chiare nelle foglie", cause: "Larve", rimedi: "Elimina foglie minate" }
    ]
  },
  {
    id: "cavolo_broccolo",
    nome: "Cavolo / Broccolo / Cavolfiore",
    categoria: "orto",
    nota_anatomia: "Brassicacea con fusto, foglie cerose e infiorescenza/testa.",
    malattie_e_problemi: [
      { problema: "Cavolaia (bruchi)", sintomi: "Foglie bucherellate o scheletrite", cause: "Bruchi di farfalla", rimedi: "Reti anti-insetto o rimozione manuale bruchi" },
      { problema: "Ernia del cavolo", sintomi: "Ingrossamenti/galle sulle radici e appassimento", cause: "Funghi del suolo in terreni acidi/umidi", rimedi: "Rotazione colturale e drenaggio" }
    ]
  },
  {
    id: "sedano",
    nome: "Sedano",
    categoria: "orto",
    nota_anatomia: "Pianta con coste carnose e foglie divise aromatiche.",
    malattie_e_problemi: [
      { problema: "Septoriosi", sintomi: "Macchie brune con puntini neri su foglie e coste", cause: "Umidità e bagnature fogliari", rimedi: "Rimuovi parti colpite e non bagnare la chioma" },
      { problema: "Coste fibrose/vuote", sintomi: "Gambi stopposi", cause: "Carenza d'acqua", rimedi: "Irrigazione regolare" }
    ]
  },
  {
    id: "finocchio",
    nome: "Finocchio",
    categoria: "orto",
    nota_anatomia: "Grumolo formato da guaine fogliari ingrossate e foglie piumate.",
    malattie_e_problemi: [
      { problema: "Spaccatura o marciume del grumolo", sintomi: "Grumolo fessurato o molle", cause: "Sbalzi d'acqua o ristagno", rimedi: "Acqua regolare e drenaggio" },
      { problema: "Afidi", sintomi: "Foglioline infestate", cause: "Primavera/estate", rimedi: "Intervento mirato" }
    ]
  },
  {
    id: "cipollotto_scalogno",
    nome: "Scalogno / Cipollotto",
    categoria: "orto",
    nota_anatomia: "Bulbi/steli con foglie tubolari.",
    malattie_e_problemi: [
      { problema: "Marciume basale", sintomi: "Base molle", cause: "Eccesso umidità", rimedi: "Drenaggio e riduci acqua" },
      { problema: "Ruggine/macchie", sintomi: "Macchie sulle foglie", cause: "Umidità", rimedi: "Aerazione" }
    ]
  },
  {
    id: "anguria_cocomero",
    nome: "Anguria / Cocomero",
    categoria: "orto",
    nota_anatomia: "Pianta rampicante/strisciante con viticci, foglie lobate e frutti grandi.",
    malattie_e_problemi: [
      { problema: "Oidio", sintomi: "Polvere bianca sulle foglie", cause: "Umidità e sbalzi", rimedi: "Trattamenti specifici e aerazione" },
      { problema: "Marciume radicale/colletto", sintomi: "Pianta che appassisce rapidamente", cause: "Troppa acqua", rimedi: "Evita ristagni" }
    ]
  },
  {
    id: "melone",
    nome: "Melone",
    categoria: "orto",
    nota_anatomia: "Rampicante/strisciante con foglie lobate e frutti.",
    malattie_e_problemi: [
      { problema: "Oidio e peronospora", sintomi: "Macchie o patina bianca sulle foglie", cause: "Umidità", rimedi: "Difesa mirata e aerazione" },
      { problema: "Afidi", sintomi: "Foglie accartocciate", cause: "Caldo", rimedi: "Intervento idoneo" }
    ]
  },
  {
    id: "zucca",
    nome: "Zucca",
    categoria: "orto",
    nota_anatomia: "Pianta strisciante/rampicante con fusti robusti, grandi foglie e frutti.",
    malattie_e_problemi: [
      { problema: "Oidio", sintomi: "Patina bianca sulle foglie", cause: "Fine estate / umidità", rimedi: "Rimuovi foglie molto colpite e tratta se serve" },
      { problema: "Marciume del frutto", sintomi: "Punto molle sul frutto a terra", cause: "Umidità a contatto col suolo", rimedi: "Metti un supporto o paglia sotto il frutto" }
    ]
  },
  {
    id: "melo",
    nome: "Melo",
    categoria: "frutteto",
    nota_anatomia: "Albero da frutto con tronco, rami, foglie ovali e pomi (mele).",
    malattie_e_problemi: [
      { problema: "Ticchiolatura del melo", sintomi: "Macchie olivastre/brune su foglie e frutti", cause: "Piogge e umidità primaverile", rimedi: "Difesa mirata e gestione residui fogliari" },
      { problema: "Carpocapsa (verme della mela)", sintomi: "Gallerie e fori nei frutti", cause: "Larve", rimedi: "Trappole/difesa mirata secondo stagione" }
    ]
  },
  {
    id: "pero",
    nome: "Pero",
    categoria: "frutteto",
    nota_anatomia: "Albero da frutto con rami, foglie lucide e pere.",
    malattie_e_problemi: [
      { problema: "Ticchiolatura e ruggine del pero", sintomi: "Macchie scure o arancioni sulle foglie", cause: "Umidità e ginepri vicini (per la ruggine)", rimedi: "Trattamenti mirati" },
      { problema: "Psilla del pero", sintomi: "Melata appiccicosa e fumaggine su foglie/germogli", cause: "Insetto psillide", rimedi: "Intervento mirato" }
    ]
  },
  {
    id: "pesco",
    nome: "Pesco",
    categoria: "frutteto",
    nota_anatomia: "Albero da frutto con foglie lanceolate e pesche.",
    malattie_e_problemi: [
      { problema: "Bolla del pesco", sintomi: "Foglie bollose, ispessite e arrossate/giallastre che cadono", cause: "Fungo attivo in primavera umida", rimedi: "Trattamenti preventivi a gemma gonfia/caduta foglie secondo calendario" },
      { problema: "Afidi del pesco", sintomi: "Foglie arricciate e appiccicose", cause: "Primavera", rimedi: "Difesa mirata" }
    ]
  },
  {
    id: "ciliegio",
    nome: "Ciliegio",
    categoria: "frutteto",
    nota_anatomia: "Albero da frutto con corteccia a lenticelle, foglie e ciliegie.",
    malattie_e_problemi: [
      { problema: "Mosca delle ciliegie", sintomi: "Ciliegie bacate/rovinate", cause: "Insetto su frutti in invaiatura", rimedi: "Trappole/difesa mirata nei tempi corretti" },
      { problema: "Moniliosi", sintomi: "Fiori/rametti/frutti che seccano con muffa", cause: "Umidità durante fioritura o maturazione", rimedi: "Elimina parti infette e potature" }
    ]
  },
  {
    id: "albicocco",
    nome: "Albicocco",
    categoria: "frutteto",
    nota_anatomia: "Albero da frutto con rami, foglie e albicocche.",
    malattie_e_problemi: [
      { problema: "Moniliosi dei fiori/rametti", sintomi: "Seccume di fiori e rametti", cause: "Umidità primaverile", rimedi: "Elimina rametti secchi e difesa mirata" },
      { problema: "Corineo", sintomi: "Piccole macchie con foro ('pallino') sulle foglie", cause: "Umidità", rimedi: "Trattamenti mirati" }
    ]
  },
  {
    id: "susino",
    nome: "Susino",
    categoria: "frutteto",
    nota_anatomia: "Albero da frutto con rami, foglie e susine/prugne.",
    malattie_e_problemi: [
      { problema: "Afidi farinosi/verdi", sintomi: "Colonie su foglie e germogli", cause: "Primavera/estate", rimedi: "Difesa mirata" },
      { problema: "Moniliosi", sintomi: "Frutti marci con muffa", cause: "Umidità e ferite/insetti", rimedi: "Rimuovi frutti marci" }
    ]
  },
  {
    id: "nocciolo",
    nome: "Nocciolo (Corylus avellana)",
    categoria: "frutteto_esterno",
    nota_anatomia: "Arbusto/albero con foglie seghettate e nocciole.",
    malattie_e_problemi: [
      { problema: "Cimice / cimiciato delle nocciole", sintomi: "Nocciole raggrinzite o con difetti interni", cause: "Punture di cimici", rimedi: "Monitoraggio e difesa mirata" },
      { problema: "Acariosi / erinosi", sintomi: "Galle/bolle sulle foglie", cause: "Acari", rimedi: "Controllo e potature di arieggiamento" }
    ]
  },
  {
    id: "castagno",
    nome: "Castagno",
    categoria: "esterno_bosco",
    nota_anatomia: "Albero con foglie allungate dentate e ricci con castagne.",
    malattie_e_problemi: [
      { problema: "Cancro corticale del castagno", sintomi: "Fessure e seccume di rami/tronco", cause: "Fungo su ferite corticali", rimedi: "Gestione fitosanitaria e potatura parti compromesse" },
      { problema: "Mal dell'inchiostro", sintomi: "Chioma che deperisce e imbrunimento alla base/radici", cause: "Patogeni radicali in suoli umidi/ristagnanti", rimedi: "Drenaggio e gestione del suolo" }
    ]
  },
  {
    id: "cipresso_e_conifere",
    nome: "Cipresso / Tuia / Conifere",
    categoria: "esterno",
    nota_anatomia: "Alberi/arbusti sempreverdi con squame o aghi; non hanno foglie larghe.",
    malattie_e_problemi: [
      { problema: "Seccume e ingiallimento interno/estivo", sintomi: "Rametti che ingialliscono e seccano", cause: "Siccità, eccesso idrico o patogeni/parassiti", rimedi: "Verifica umidità suolo, elimina parti secche e valuta cause" },
      { problema: "Afidi delle conifere / cocciniglie", sintomi: "Squame appiccicose o ingiallimento", cause: "Parassiti", rimedi: "Intervento mirato" }
    ]
  },
  {
    id: "buxus_bosso",
    nome: "Bosso (Buxus sempervirens)",
    categoria: "esterno",
    nota_anatomia: "Arbusto sempreverde compatto con piccole foglie opposte.",
    malattie_e_problemi: [
      { problema: "Piralide del bosso", sintomi: "Bruchi verdi con testa nera, foglie mangiate e ragnatele/escrementi", cause: "Larve di farfalla molto voraci", rimedi: "Ispeziona l'interno della chioma e tratta tempestivamente con prodotti idonei" },
      { problema: "Maculature/seccume fogliare", sintomi: "Foglie macchiate e caduta", cause: "Umidità/funghi", rimedi: "Aerazione e rimozione parti colpite" }
    ]
  },
  {
    id: "allium_ornamentale",
    nome: "Allium ornamentale",
    categoria: "esterno_bulbosa",
    nota_anatomia: "Bulbosa con foglie nastriformi e stelo fiorifero a sfera.",
    malattie_e_problemi: [
      { problema: "Ingiallimento punte foglie dopo fioritura", sintomi: "Foglie che seccano dopo i fiori", cause: "Ciclo naturale della bulbosa", rimedi: "Lascia seccare naturalmente per nutrire il bulbo prima di tagliare" },
      { problema: "Marciume del bulbo", sintomi: "Bulbo molle", cause: "Ristagno", rimedi: "Buon drenaggio" }
    ]
  },
  {
    id: "tulipano_e_bulbi_primaverili",
    nome: "Tulipano / Narciso / Giacinto",
    categoria: "esterno_bulbosa",
    nota_anatomia: "Piante bulbose con foglie basali e stelo fiorifero.",
    malattie_e_problemi: [
      { problema: "Marciume del bulbo", sintomi: "Bulbo molle e germoglio fermo o marcio", cause: "Troppa acqua o suolo pesante", rimedi: "Pianta in suolo drenante senza ristagni" },
      { problema: "Botrite dei tulipani", sintomi: "Macchie marroni su foglie e fiori", cause: "Umidità e freddo/pioggia", rimedi: "Elimina parti colpite" }
    ]
  },
  {
    id: "girasole",
    nome: "Girasole (Helianthus annuus)",
    categoria: "esterno_orto",
    nota_anatomia: "Pianta erbacea con fusto robusto, foglie grandi e capolino.",
    malattie_e_problemi: [
      { problema: "Ruggine o peronospora", sintomi: "Macchie o pustole sulle foglie", cause: "Umidità", rimedi: "Spaziatura adeguata e aerazione" },
      { problema: "Uccelli sui semi", sintomi: "Capolino beccato a maturazione", cause: "Uccelli selvatici", rimedi: "Protezione con rete leggera a maturazione" }
    ]
  },
  {
    id: "mais_granturco",
    nome: "Mais / Granturco",
    categoria: "orto_campo",
    nota_anatomia: "Graminacea con culmo (fusto), foglie nastriformi, pennacchio e pannocchia.",
    malattie_e_problemi: [
      { problema: "Piralide del mais", sintomi: "Fori su fusto/pannocchia e segatura/escrementi", cause: "Larve", rimedi: "Gestione residui colturali e difesa mirata" },
      { problema: "Carbone del mais", sintomi: "Galle/gonfiori grigio-neri su pannocchia, foglie o fusto", cause: "Fungo (Ustilago maydis)", rimedi: "Rimuovi le galle prima che rilascino spore" }
    ]
  }
];

const ARCHIVIO_PIANTE_EXTRA = [
  {
    id: "caladium",
    nome: "Caladium",
    categoria: "appartamento_esterno",
    nota_anatomia: "Pianta da tubero con foglie sottili a freccia/cuore molto colorate; va in riposo.",
    malattie_e_problemi: [
      { problema: "Foglie molli o cadenti", sintomi: "Foglie che si piegano o marciscono", cause: "Troppa acqua o freddo", rimedi: "Substrato areato, niente ristagni e riposo invernale asciutto" },
      { problema: "Scottature", sintomi: "Macchie chiare/secche", cause: "Sole diretto troppo forte", rimedi: "Luce brillante filtrata" }
    ]
  },
  {
    id: "alocasia",
    nome: "Alocasia",
    categoria: "appartamento",
    nota_anatomia: "Pianta da rizoma/tubero con grandi foglie a scudo/freccia.",
    malattie_e_problemi: [
      { problema: "Ragnetto rosso", sintomi: "Puntini chiari e ragnatele sotto le foglie", cause: "Aria secca", rimedi: "Aumenta umidità e tratta acari" },
      { problema: "Marciume tubero/radici", sintomi: "Foglie gialle e base molle", cause: "Troppa acqua o freddo", rimedi: "Rinvasa in substrato drenante e riduci acqua" }
    ]
  },
  {
    id: "colocasia",
    nome: "Colocasia (Orecchie d'elefante)",
    categoria: "esterno_appartamento",
    nota_anatomia: "Pianta da tubero con foglie grandi rivolte verso il basso.",
    malattie_e_problemi: [
      { problema: "Afidi e ragnetto rosso", sintomi: "Foglie deformate o puntinate", cause: "Caldo/secco", rimedi: "Controllo e rimedi idonei" },
      { problema: "Freddo e marciume", sintomi: "Foglie annerite o tubero molle", cause: "Temperature basse o ristagno", rimedi: "Proteggi dal freddo e gestisci tuberi in inverno" }
    ]
  },
  {
    id: "syngonium",
    nome: "Syngonium podophyllum",
    categoria: "appartamento",
    nota_anatomia: "Rampicante/ricadente con fusti nodulari e foglie che cambiano forma con l'età.",
    malattie_e_problemi: [
      { problema: "Foglie gialle", sintomi: "Foglie che ingialliscono", cause: "Eccesso idrico o poca luce", rimedi: "Luce filtrata e asciugatura parziale tra bagnature" },
      { problema: "Bordi secchi", sintomi: "Margini marroni", cause: "Aria troppo secca", rimedi: "Aumenta umidità" }
    ]
  },
  {
    id: "fittonia",
    nome: "Fittonia albivenis (Pianta mosaico)",
    categoria: "appartamento",
    nota_anatomia: "Piccola pianta strisciante con fusti sottili e foglie con venature evidenti.",
    malattie_e_problemi: [
      { problema: "Afflosciamento rapido", sintomi: "Steli e foglie giù in poche ore", cause: "Sete (molto sensibile alla disidratazione)", rimedi: "Bagna subito con moderazione senza lasciare ristagno" },
      { problema: "Marciume radicale", sintomi: "Foglie molli/marce con terreno fradicio", cause: "Troppa acqua", rimedi: "Drenaggio e controllo umidità" }
    ]
  },
  {
    id: "chamaedorea_elegans",
    nome: "Chamaedorea elegans (Palma da salotto)",
    categoria: "appartamento",
    nota_anatomia: "Piccola palma con fusto sottile a canna e foglie pennate.",
    malattie_e_problemi: [
      { problema: "Punte marroni", sintomi: "Estremità delle foglioline secche", cause: "Aria secca o poca acqua", rimedi: "Umidità ambientale e bagnature regolari" },
      { problema: "Ragnetto rosso", sintomi: "Foglioline ingiallite e sottili ragnatele", cause: "Aria calda e secca", rimedi: "Nebulizza e tratta" }
    ]
  },
  {
    id: "areca_dypsis",
    nome: "Areca / Dypsis lutescens",
    categoria: "appartamento",
    nota_anatomia: "Palma cespitosa con fusti multipli e foglie pennate.",
    malattie_e_problemi: [
      { problema: "Foglie gialle o punte secche", sintomi: "Ingiallimento e seccume punte", cause: "Aria secca, eccesso/difetto acqua o poca luce", rimedi: "Luce luminosa filtrata, umidità e acqua equilibrata" },
      { problema: "Cocciniglia/ragnetto rosso", sintomi: "Parassiti su fusti e foglie", cause: "Ambiente secco", rimedi: "Pulisci e tratta" }
    ]
  },
  {
    id: "beaucarnea_recurvata",
    nome: "Beaucarnea recurvata (Nolina / Mangiafumo)",
    categoria: "appartamento_succulenta",
    nota_anatomia: "Base ingrossata a caudice che immagazzina acqua, fusto e ciuffo di foglie nastriformi.",
    malattie_e_problemi: [
      { problema: "Caudice molle/marcio", sintomi: "Base gonfia molle o scura", cause: "Troppa acqua", rimedi: "Sospendi acqua, substrato drenantissimo e bagnature rare" },
      { problema: "Punte secche", sintomi: "Punte foglie secche", cause: "Aria secca o poca luce", rimedi: "Più luce e umidità moderata" }
    ]
  },
  {
    id: "pachira_aquatica",
    nome: "Pachira aquatica",
    categoria: "appartamento",
    nota_anatomia: "Fusto spesso (spesso intrecciato) con foglie palmate.",
    malattie_e_problemi: [
      { problema: "Fusto molle/marcio", sintomi: "Tronco molle o raggrinzito per marciume", cause: "Eccesso d'acqua", rimedi: "Bagna solo quando il terriccio è asciutto in profondità" },
      { problema: "Caduta foglie", sintomi: "Foglie gialle o verdi che cadono", cause: "Correnti fredde o sbalzi d'acqua", rimedi: "Posizione stabile e luce filtrata" }
    ]
  },
  {
    id: "citrus_limon_arancio_mandarino",
    nome: "Arancio / Mandarino / Pompelmo",
    categoria: "esterno_vaso",
    nota_anatomia: "Alberi/arbusti agrumi sempreverdi con fusto legnoso, foglie lucide e frutti esperidi.",
    malattie_e_problemi: [
      { problema: "Clorosi e cascola", sintomi: "Foglie gialle e caduta fiori/frutticini", cause: "Carenze nutritive, stress idrico o sbalzi", rimedi: "Concime specifico per agrumi e acqua regolare" },
      { problema: "Cocciniglia e minatrice", sintomi: "Scudi/fiocchi o mine sulle foglie", cause: "Parassiti estivi", rimedi: "Controllo e difesa mirata" }
    ]
  },
  {
    id: "hibiscus_rosa_sinensis",
    nome: "Ibisco (Hibiscus)",
    categoria: "esterno_vaso",
    nota_anatomia: "Arbusto con fusto legnoso, foglie dentate e grandi fiori a imbuto.",
    malattie_e_problemi: [
      { problema: "Cascola dei boccioli", sintomi: "Boccioli che cadono prima di aprirsi", cause: "Sbalzi termici, secchezza o troppa acqua/poca luce", rimedi: "Sole/luce intensa e acqua costante senza ristagni" },
      { problema: "Afidi e mosca bianca", sintomi: "Foglie appiccicose o moscerini bianchi", cause: "Caldo", rimedi: "Difesa mirata" }
    ]
  },
  {
    id: "gelsomino_jasminum",
    nome: "Gelsomino (Jasminum)",
    categoria: "esterno_rampicante",
    nota_anatomia: "Rampicante/arbusto con rami flessibili, foglie e fiori profumati.",
    malattie_e_problemi: [
      { problema: "Cocciniglia o afidi", sintomi: "Fiocchi/scudi o afidi su germogli", cause: "Primavera/estate", rimedi: "Intervento mirato" },
      { problema: "Seccume rami", sintomi: "Rami secchi", cause: "Gelate o stress idrico", rimedi: "Pota parti morte e proteggi dal gelo" }
    ]
  },
  {
    id: "rincospermo_gelsomino_falso",
    nome: "Rincospermo (Trachelospermum jasminoides)",
    categoria: "esterno_rampicante",
    nota_anatomia: "Rampicante sempreverde con fusti legnosi, lattice bianco e foglie coriacee.",
    malattie_e_problemi: [
      { problema: "Foglie rosse o gialle in inverno/primavera", sintomi: "Arrossamento o ingiallimento fogliare", cause: "Freddo, vento o carenze nutritive", rimedi: "Concimazione equilibrata e riparo da venti freddi" },
      { problema: "Cocciniglia", sintomi: "Scudi/fiocchi", cause: "Caldo/secco", rimedi: "Trattamento mirato" }
    ]
  },
  {
    id: "edera_hedera_helix",
    nome: "Edera (Hedera helix)",
    categoria: "esterno_appartamento",
    nota_anatomia: "Rampicante/strisciante con radici aeree adesive e foglie lobate.",
    malattie_e_problemi: [
      { problema: "Ragnetto rosso", sintomi: "Foglie puntinate di chiaro e ragnatele", cause: "Aria calda e secca (soprattutto in casa)", rimedi: "Aumenta umidità e tratta acari" },
      { problema: "Macchie fogliari", sintomi: "Macchie scure sulle foglie", cause: "Umidità o ristagno", rimedi: "Elimina foglie colpite e regola acqua" }
    ]
  },
  {
    id: "peonia",
    nome: "Peonia",
    categoria: "esterno",
    nota_anatomia: "Erbacea perenne (da rizoma) o arbustiva con foglie divise e grandi fiori.",
    malattie_e_problemi: [
      { problema: "Botrite / marciume germogli", sintomi: "Germogli o boccioli scuri e molli", cause: "Umidità e piogge primaverili", rimedi: "Rimuovi parti colpite e non interrare troppo profondamente" },
      { problema: "Oidio", sintomi: "Patina bianca a fine estate", cause: "Caldo/umidità", rimedi: "Aerazione e pulizia residui autunnali" }
    ]
  },
  {
    id: "dalia",
    nome: "Dalia",
    categoria: "esterno_bulbosa",
    nota_anatomia: "Pianta da radici tuberose con fusti eretti, foglie composte e fiori decorativi.",
    malattie_e_problemi: [
      { problema: "Oidio", sintomi: "Polvere bianca sulle foglie", cause: "Fine estate", rimedi: "Aerazione e difesa se necessario" },
      { problema: "Lumache e orecchie di forbicione", sintomi: "Germogli e petali rosicchiati", cause: "Umidità e ombra/notte", rimedi: "Difesa manuale o trappole" }
    ]
  },
  {
    id: "gladiolo_iris",
    nome: "Gladiolo / Iris",
    categoria: "esterno_bulbosa",
    nota_anatomia: "Piante da bulbo/rizoma con foglie ensiformi (a spada) e fiori vistosi.",
    malattie_e_problemi: [
      { problema: "Marciume di bulbo/rizoma", sintomi: "Base molle o maleodorante", cause: "Ristagno idrico", rimedi: "Buon drenaggio" },
      { problema: "Macchie fogliari", sintomi: "Macchie brune sulle foglie", cause: "Umidità", rimedi: "Rimuovi foglie secche/colpite" }
    ]
  },
  {
    id: "piante_grasse_generico",
    nome: "Piante grasse / succulente generiche",
    categoria: "succulenta",
    nota_anatomia: "Piante con tessuti acquosi ispessiti (foglie, fusti o radici) per trattenere acqua.",
    malattie_e_problemi: [
      { problema: "Marciume da eccesso idrico", sintomi: "Tessuti molli, traslucidi o marroni/neri", cause: "Troppa acqua o substrato poco drenante", rimedi: "Sospendi acqua, rimuovi parti marce e rinvasa in substrato drenante" },
      { problema: "Eziolatura", sintomi: "Crescita allungata e debole", cause: "Poca luce", rimedi: "Aumenta luce gradualmente" }
    ]
  },
  {
    id: "piante_da_appartamento_generico",
    nome: "Piante da appartamento generiche",
    categoria: "appartamento",
    nota_anatomia: "Piante coltivate in interno con esigenze variabili di luce, umidità e acqua.",
    malattie_e_problemi: [
      { problema: "Foglie gialle e cadenti", sintomi: "Ingiallimento con o senza caduta", cause: "Eccesso d'acqua, carenza idrica, sbalzi o carenza luce/nutrienti", rimedi: "Controlla umidità del substrato, luce e correnti d'aria" },
      { problema: "Parassiti comuni (cocciniglia, ragnetto, afidi)", sintomi: "Puntini, ragnatele, fiocchi bianchi o melata", cause: "Ambiente secco o piante indebolite", rimedi: "Isola e interviene con rimedi idonei" }
    ]
  },
  {
    id: "piante_da_orto_generico",
    nome: "Piante da orto generiche",
    categoria: "orto",
    nota_anatomia: "Colture erbacee da orto con radici, fusto, foglie, fiori e frutti/ortaggi.",
    malattie_e_problemi: [
      { problema: "Malattie fungine (peronospora, oidio, ruggine)", sintomi: "Macchie, polveri bianche o pustole sulle foglie", cause: "Umidità e sbalzi termici", rimedi: "Aerazione, evita bagnature fogliari eccessive e usa difesa mirata" },
      { problema: "Insetti e lumache", sintomi: "Foglie o frutti rosicchiati/forati", cause: "Parassiti dell'orto", rimedi: "Monitoraggio, reti o rimedi specifici" }
    ]
  }
];

const ARCHIVIO_PIANTE = [
  ...ARCHIVIO_PIANTE_PARTE_1,
  ...ARCHIVIO_PIANTE_PARTE_2,
  ...ARCHIVIO_PIANTE_EXTRA
];

function cercaPiantaEMalattie(testoUtente) {
  const query = (testoUtente || "").toLowerCase().trim();
  if (!query || typeof ARCHIVIO_PIANTE === "undefined") return [];

  const parole = query.split(/\s+/).filter(p => p.length > 2);

  return ARCHIVIO_PIANTE
    .map(pianta => {
      const testoScheda = JSON.stringify(pianta).toLowerCase();
      let punteggio = 0;

      if (pianta.nome.toLowerCase().includes(query)) punteggio += 20;
      for (const p of parole) {
        if (pianta.nome.toLowerCase().includes(p)) punteggio += 8;
        if (testoScheda.includes(p)) punteggio += 3;
      }

      return { pianta, punteggio };
    })
    .filter(item => item.punteggio > 0)
    .sort((a, b) => b.punteggio - a.punteggio)
    .slice(0, 3)
    .map(item => item.pianta);
}

function generaDomandeApprofondimento(testoUtente, schedeTrovate) {
  const q = (testoUtente || "").toLowerCase();
  const domande = [];
  const primaScheda = (schedeTrovate && schedeTrovate[0]) || null;

  if (primaScheda && primaScheda.id === "marimo") {
    domande.push("La colorazione marrone è su tutta la sfera o solo in un punto/su un lato?");
    domande.push("Riceve luce diretta del sole/lampada o l'acqua della vasca è più calda del solito?");
    domande.push("Se lo strizzi delicatamente nell'acqua dell'acquario esce sporco/polvere o resta uguale?");
    return domande;
  }

  if (q.includes("marr") || q.includes("brunn") || q.includes("scur") || q.includes("macchi")) {
    domande.push("Le macchie o il colore marrone sono al centro, sui bordi, sulle punte o alla base?");
    domande.push("Da quanti giorni hai notato il cambiamento e sta peggiorando o restando uguale?");
  }

  if (q.includes("giall") || q.includes("moll") || q.includes("marci") || q.includes("acqu")) {
    domande.push("Come senti il terreno o il substrato: è fradicio/molle, asciutto o compatto?");
    domande.push("Quanta acqua dai e ogni quanti giorni, e c'è ristagno nel sottovaso o sul fondo?");
  }

  if (q.includes("luce") || q.includes("sole") || q.includes("ombra") || q.includes("secc")) {
    domande.push("Quanta luce riceve al giorno (sole diretto, luce filtrata o ombra) ed è vicina a termosifoni, finestre o correnti d'aria?");
  }

  if (q.includes("ragn") || q.includes("punt") || q.includes("afid") || q.includes("coccin") || q.includes("parass")) {
    domande.push("Noti ragnatele sottili, puntini chiari, insetti o parti appiccicose sotto le foglie o sugli steli?");
  }

  if (domande.length < 2) {
    domande.push("Da quanto tempo c'è questo problema e interessa solo poche foglie/parti o tutta la pianta?");
    domande.push("In che ambiente sta (interno, balcone, orto o acquario) e come la gestisci di solito tra acqua e luce?");
  }

  return domande.slice(0, 3);
}

function analizzaPiantaEDomande(testoUtente, haFoto = false) {
  const schede = cercaPiantaEMalattie(testoUtente);
  const domande = generaDomandeApprofondimento(testoUtente, schede);

  if (!schede.length) {
    return {
      schedaPrincipale: null,
      schedeCollegate: [],
      domande: domande,
      primaRispostaTesto:
        (haFoto ? "Ho ricevuto la foto e il tuo messaggio. " : "") +
        "Non ho trovato una corrispondenza precisa nell'archivio botanico per i termini indicati, ma posso aiutarti a restringere il campo.

" +
        "Per darti una spiegazione più mirata, rispondi a queste domande:
" +
        domande.map((d, i) => `${i + 1}. ${d}`).join("\n"),
      contestoPerAI:
        `Messaggio utente: "${testoUtente || ""}" (foto allegata: ${haFoto ? "sì" : "no"}). ` +
        `Nessuna scheda specifica trovata in ARCHIVIO_PIANTE. Non inventare parti anatomiche non osservabili; formula 2-3 domande brevi e utili.`
    };
  }

  const top = schede[0];
  const listaProblemi = (top.malattie_e_problemi || [])
    .slice(0, 3)
    .map(m => `- **${m.problema}**: possibili cause -> ${m.cause}; cosa controllare/fare -> ${m.rimedi}`)
    .join("\n");

  const primaRispostaTesto =
    (haFoto ? "Ho ricevuto la foto e il tuo messaggio. " : "") +
    `**${top.nome}**
` +
    `Nota strutturale: ${top.nota_anatomia}

` +
    `Prime ipotesi da verificare (non c'è un'unica causa fissa):
${listaProblemi}

` +
    `Per darti una spiegazione più precisa al prossimo messaggio:
` +
    domande.map((d, i) => `${i + 1}. ${d}`).join("\n");

  const contestoPerAI =
    `Scheda di riferimento: ${top.nome}. ` +
    `Regola anatomica obbligatoria: ${top.nota_anatomia} ` +
    `Problemi noti: ${(top.malattie_e_problemi || []).map(p => `${p.problema} (cause: ${p.cause}; rimedi: ${p.rimedi})`).join(" | ")}. ` +
    `Domande suggerite per approfondire: ${domande.join(" / ")}.`;

  return {
    schedaPrincipale: top,
    schedeCollegate: schede,
    domande,
    primaRispostaTesto,
    contestoPerAI
  };
}
