// Original practice cues, aligned with the app's skill focus. These are coaching
// references for the existing scale, not a validated competency instrument.
export const SKILL_FEEDBACK = {
  'therapist-self-awareness': {
    en: {selfCues: ["Did I notice what was happening in me, even if there was little reaction?", "Did I stay attentive and respect what I wanted to keep private?"], cues: ['Notice what happens in you, including little or no reaction.', 'Stay attentive and choose what to keep private.'], middle: "Notices an internal response, but needs support to distinguish it from the client’s experience or return attention to the speaker.", high: 'Shows or describes noticing what is present, including little or no reaction, and choosing a bounded response while staying attentive. Private details need not be shared.', target: "Notice your response and choose whether to act."},
    no: {selfCues: ["Merket jeg hva som skjedde i meg, selv om jeg reagerte lite?", "Beholdt jeg oppmerksomheten og respekterte det jeg ville holde privat?"], cues: ["Legg merke til hva som skjer i deg, også om du reagerer lite eller ikke merker noen reaksjon.", "Behold oppmerksomheten på den som snakker, og velg hva du vil holde privat."], middle: "Legger merke til en indre reaksjon, men trenger støtte til å skille den fra klientens opplevelse eller vende oppmerksomheten tilbake til den som snakker.", high: 'Viser eller beskriver å legge merke til det som er til stede, også lite eller ingen reaksjon, og velge en avgrenset respons mens oppmerksomheten beholdes. Private detaljer trenger ikke deles.', target: "Legg merke til din egen reaksjon, og velg om du vil handle."}
  },
  'empathic-understanding': {
    en: {selfCues: ["Did I reflect the feeling, wish, uncertainty or felt meaning available in this moment?", "Did I stay close to their words without adding an explanation?"], cues: ["Reflect the emotional experience or personal meaning available here.", 'Stay close to the client’s words, without adding an explanation.'], middle: "Reflects a relevant experience, but materially misses what matters in the client’s expression or adds an unsupported interpretation.", high: 'Offers a concise, fitting reflection of the available feeling, wish, uncertainty or felt meaning, including close implicit meaning, with room for correction. A feeling label or new interpretation is not required.', target: "Reflect their experience precisely and leave room for correction."},
    no: {selfCues: ["Speilet jeg det som kom frem av følelse, ønske, usikkerhet eller personlig betydning?", "Holdt jeg meg nær klientens ord uten å legge til en forklaring?"], cues: ["Speil den følelsesmessige opplevelsen eller personlige betydningen som kommer frem her.", 'Hold deg nær klientens ord uten å legge til en forklaring.'], middle: "Speiler en relevant opplevelse, men mister noe vesentlig i det klienten uttrykker, eller legger til en tolkning uten tilstrekkelig grunnlag.", high: "Gir en kort, treffende speiling av følelsen, ønsket, usikkerheten eller den opplevde betydningen som er tilgjengelig. Det kan også være en betydning som ligger tett på det klienten uttrykker, uten å være sagt rett ut. Gir rom for korrigering; et følelsesnavn eller en ny tolkning er ikke nødvendig.", target: "Speil opplevelsen presist og gi rom for korrigering."}
  },
  'empathic-affirmation-validation': {
  "en": {
    "selfCues": [
      "Did I offer acceptance that fits what this client expressed?",
      "Did I leave room for the feeling without inventing its cause or arguing it away?"
    ],
    "cues": [
      "Offer specific acceptance or support for the feeling, need or limit in context.",
      "Respect mixed reactions and correction; distinguish feelings from harmful actions when needed."
    ],
    "middle": "Acknowledges a relevant experience, but stays generic, invents an explanation or reassures it away.",
    "high": "Offers specific, fitting acceptance or compassionate acknowledgment, with room for correction. A short response or respect for a stated need can be enough; an added cause, feeling label or moral verdict is not required.",
    "target": "Offer acceptance that fits the client’s actual experience."
  },
  "no": {
    "selfCues": [
      "Ga jeg aksept som passer det denne klienten uttrykte?",
      "Ga jeg følelsen plass uten å finne på en årsak eller argumentere den bort?"
    ],
    "cues": [
      "Gi konkret aksept eller støtte til følelsen, behovet eller grensen i sammenhengen.",
      "Respekter blandede reaksjoner og korrigering; skill følelser fra skadelige handlinger når det trengs."
    ],
    "middle": "Møter en relevant opplevelse, men blir generell, finner på en forklaring eller prøver å berolige på en måte som skyver opplevelsen til side.",
    "high": "Gir konkret, treffende aksept eller medfølende bekreftelse, med rom for korrigering. Et kort svar eller respekt for et uttrykt behov kan være nok; en forklaring på årsaken, et følelsesnavn eller en moralsk dom er ikke nødvendig.",
    "target": "Møt det klienten faktisk opplever, med aksept som passer."
  }
},
  'exploratory-questions': {
  "en": {
    "selfCues": [
      "Did my question fit the experience or focus this client made available?",
      "Did I leave the answer open rather than supply a motive, feeling or cause?"
    ],
    "cues": [
      "Ask one clear question close to the experience, wish, need or concrete moment.",
      "Allow not knowing, correction and a change of focus; respect words-only work and limits."
    ],
    "middle": "Invites relevant exploration but leads the answer, assumes a hidden feeling or event, or adds too many demands.",
    "high": "Offers one fitting question with room for the client’s own answer. Wishes, practical priorities, uncertainty, a concrete clarification and words-only work can fully fit; a new feeling label or bodily focus is not required.",
    "target": "Ask one fitting question and leave the answer open."
  },
  "no": {
    "selfCues": [
      "Passet spørsmålet til opplevelsen eller fokuset klienten ga tilgang til?",
      "Lot jeg svaret være åpent fremfor å legge inn et motiv, en følelse eller en årsak?"
    ],
    "cues": [
      "Still ett tydelig spørsmål nær opplevelsen, ønsket, behovet eller det konkrete øyeblikket.",
      "Gi rom for å ikke vite, korrigere og skifte fokus; respekter ønsker om å arbeide med bare ord og tydelige grenser."
    ],
    "middle": "Inviterer til relevant utforskning, men legger føringer på svaret, antar en skjult følelse eller hendelse, eller legger inn for mange krav.",
    "high": "Stiller ett treffende spørsmål med rom for klientens eget svar. Ønsker, praktiske prioriteringer, usikkerhet, en konkret avklaring og arbeid med bare ord kan passe fullt ut; et nytt følelsesnavn eller kroppslig fokus er ikke nødvendig.",
    "target": "Still ett spørsmål som passer, og la svaret være åpent."
  }
},
  'providing-treatment-rationale': {
    en: {selfCues: ["Did I address the client’s concern before explaining emotion work?", "Did I explain the purpose when useful and respect the choice the client actually made?"], cues: ['Join the client’s concern before explaining the purpose of emotion work.', 'Use plain language about pacing, choice and the client’s own goal.'], middle: 'Explains emotion work accurately, but the explanation is generic or does not address this client’s concern.', high: 'Answers the concern the client actually raises. Explains purpose when asked, keeps benefits realistic and makes pacing clear when needed. A direct scope answer or honoring a clear refusal/practical priority can fully fit the next turn without another pitch.', target: 'Begin with their concern before explaining emotion work.'},
    no: {selfCues: ["Møtte jeg klientens bekymring før jeg forklarte emosjonsarbeidet?", "Forklarte jeg hensikten når det var nyttig, og respekterte jeg valget klienten faktisk tok?"], cues: ['Møt klientens bekymring før du forklarer hensikten med emosjonsarbeidet.', 'Bruk hverdagsspråk om tempo, valgfrihet og klientens eget mål.'], middle: "Forklarer emosjonsarbeidet på en faglig riktig måte, men forklaringen er generell eller møter ikke denne klientens bekymring.", high: "Svarer på det klienten faktisk er opptatt av. Forklarer hensikten når klienten spør, gir realistiske forventninger og tydeliggjør tempoet når det trengs. Et direkte svar på hva arbeidet innebærer, eller respekt for et tydelig nei eller en praktisk prioritet, kan være et fullgodt neste svar uten at du begrunner metoden på nytt.", target: "Møt bekymringen før du forklarer emosjonsarbeidet."}
  },
  'empathic-explorations': {
    en: {"selfCues": ["Did I follow what was taking shape without deciding its meaning?", "Did I leave room for sensing, correction, or silence?"], "cues": ["Follow the feeling or meaning taking shape, even when only partly sensed.", "Use a wondering reflection or one invitation; a question is optional."], "middle": "Follows a relevant experience, but supplies the meaning, crowds it with questions, or stays too general.", "high": "Uses a fitting wondering reflection, repetition, or small invitation to help experience unfold, leaving time and room for correction. An added question is not required.", "target": "Reflect the unfinished meaning and leave room."},
    no: {"selfCues": ["Fulgte jeg det som tok form uten å bestemme betydningen?", "Ga jeg rom for å kjenne etter, korrigere eller være stille?"], "cues": ["Følg følelsen eller betydningen som tar form, også når klienten bare får tak i noe av den.", "Bruk en undrende speiling eller én invitasjon; et spørsmål er valgfritt."], "middle": "Følger en relevant opplevelse, men bestemmer betydningen for klienten, fyller rommet med spørsmål eller blir for generell.", "high": "Bruker en treffende undrende speiling, gjentakelse eller liten invitasjon som lar opplevelsen folde seg ut, med tid og rom for korrigering. Et nytt spørsmål er ikke nødvendig.", "target": "Speil betydningen som er i ferd med å ta form, og gi rom."}
  },
  'empathic-evocations': {
    en: {"selfCues": ["Did my words preserve or deepen what felt alive for the client?", "Did I allow correction without imposing drama?"], "cues": ["Bring feeling alive through fitting vivid language, sensory detail, or resonant repetition.", "Follow the client’s response; do not require a new metaphor or more intensity."], "middle": "Finds the emotional moment, but dilutes its force, imposes drama, or adds unsupported events.", "high": "Uses vivid, fitting words close to the client’s experience, including their own poignant language, with room for correction. A new metaphor and increased intensity are not required.", "target": "Keep the emotional force of the client’s words."},
    no: {"selfCues": ["Bevarte eller fordypet ordene mine det som var levende for klienten?", "Ga jeg rom for korrigering uten å påføre dramatikk?"], "cues": ["Gjør følelsen levende med treffende språk, en sanselig detalj eller en gjentakelse som gir gjenklang.", "Følg klientens respons; ikke krev en ny metafor eller større intensitet."], "middle": "Finner det følelsesmessige øyeblikket, men svekker kraften i klientens ord, påfører dramatikk eller legger til hendelser uten grunnlag.", "high": "Bruker levende, treffende ord nær klientens opplevelse, også klientens egne uttrykk som berører, med rom for korrigering. Det kreves verken en ny metafor eller større intensitet.", "target": "Bevar den følelsesmessige kraften i klientens egne ord."}
  },
  'empathic-conjectures': {
    en: {selfCues: ["Was my guess grounded and close to what the client expressed?", "Did I make it easy to disagree with or correct my guess?"], cues: ['Make a small, tentative guess just beyond what the client has expressed.', 'Make disagreement easy, and accept a correction without defending the guess.'], middle: 'Offers a plausible guess, but states it too firmly or reaches beyond the available cues.', high: 'Offers a grounded, tentative guess with room for correction, or receives a correction and withdraws or revises the guess without requiring another one.', target: "Make the guess easy to correct."},
    no: {selfCues: ["Var gjetningen min forankret og nær det klienten uttrykte?", "Gjorde jeg det lett å være uenig i eller korrigere gjetningen?"], cues: ["Tilby en liten gjetning like utover det klienten har uttrykt, og vis at du kan ta feil.", 'Gjør det lett å være uenig, og ta imot en korrigering uten å forsvare gjetningen.'], middle: 'Tilbyr en mulig gjetning, men sier den for bestemt eller går lenger enn tegnene gir grunnlag for.', high: 'Tilbyr en forsiktig, forankret gjetning med rom for korrigering, eller tar imot en korrigering og trekker gjetningen tilbake eller justerer den uten å måtte gjette på nytt.', target: "Gjør det lett å korrigere gjetningen."}
  },
  'staying-in-contact-intense-affect': {
    en: {"selfCues": ["What did I feel pulled to do, and could I notice that privately?", "What did the client show that guided my choice to accompany or offer support?"], "cues": ["Stay with strong feeling; a brief acknowledgment or shared silence can be enough.", "Distinguish a present client from one losing contact; add regulation, safety, or boundary support when needed."], "middle": "Recognizes strong feeling but rushes to calm, question, or direct, or overlooks a need for support.", "high": "Maintains attuned contact and matches support to the client. Simple company can suffice; offers a pause, regulation, or boundary support when needed. Private reactions need not be shared.", "target": "Notice my urge, then respond to what the client needs."},
    no: {"selfCues": ["Hva fikk jeg lyst til å gjøre, og kunne jeg merke det for meg selv?", "Hva viste klienten meg om behovet for selskap og eventuell annen støtte?"], "cues": ["Bli ved den sterke følelsen; en kort anerkjennelse eller delt stillhet kan være nok.", "Skill mellom en klient som er til stede og en som mister kontakt; tilby regulering eller ivareta sikkerhet og grenser ved behov."], "middle": "Gjenkjenner sterke følelser, men skynder seg å berolige, spørre eller styre, eller overser behov for støtte.", "high": "Bevarer kontakten på en måte som passer klienten, og tilpasser støtten. Selskap kan være nok; tilbyr pause, reguleringsstøtte eller hjelp til å ivareta grenser ved behov. Egne reaksjoner trenger ikke deles.", "target": "Merk impulsen min, og svar på det klienten trenger."}
  },
  'self-disclosure': {
    en: {"selfCues": ["Was my disclosure brief, bounded and useful to the client?", "Did I return attention to the client without asking for reassurance?"], "cues": ["Share a brief present reaction, process response, or relevant personal experience that serves this client.", "Keep attention with the client and leave room to receive the impact; a follow-up question is optional."], "middle": "Shares something relevant, but it runs long, seeks reassurance or does not clearly return the focus to the client.", "high": "Offers a brief, bounded disclosure with a discernible purpose for this client and room for their response, without asking them to care for the therapist. Relevant personal experience is legitimate.", "target": "Share only what helps here, then make room for the client’s response."},
    no: {"selfCues": ["Var delingen min kort, avgrenset og nyttig for klienten?", "Vendte jeg oppmerksomheten tilbake til klienten uten å be om bekreftelse?"], "cues": ["Del kort en reaksjon her og nå, noe om prosessen eller en relevant egen erfaring til hjelp for denne klienten.", "Behold oppmerksomheten hos klienten og gi rom for å merke hvordan det du sier virker på hen; et oppfølgingsspørsmål er valgfritt."], "middle": "Deler noe relevant, men det blir for langt, søker bekreftelse eller vender ikke tydelig tilbake til klienten.", "high": "Tilbyr en kort, avgrenset deling med et tydelig formål for denne klienten og rom for klientens respons, uten å be hen ta vare på terapeuten. En relevant egen erfaring er også gyldig.", "target": "Del bare det som hjelper her, og gi plass til klientens respons."}
  },
  'marker-recognition-chairwork': {
    en: {"selfCues": ["Did I match the task to the emotional process or unresolved feeling expressed?", "Did I explain the chairs simply and check willingness before starting?"], "cues": ["Distinguish attacking, frightening, stopping expression, or unresolved feeling toward another.", "Match the task and clarify positions and willingness when starting; check uncertainty and respect a decline before proceeding."], "middle": "Recognizes a possible marker, but the task is poorly matched or the setup leaves the client unsure what to do.", "high": "When starting, links the marker to a fitting task, clarifies positions and invites a bounded first step with willingness. If the marker or readiness is uncertain, checks it first; if the client declines, respects that decision without another chair invitation.", "target": "Name the process, check willingness, and make the first step clear."},
    no: {"selfCues": ["Passet oppgaven til den følelsesmessige prosessen eller de uavklarte følelsene som kom til uttrykk?", "Forklarte jeg stolene enkelt og undersøkte om klienten ville prøve før vi begynte?"], "cues": ["Skill mellom selvangrep, å skremme seg selv, å stoppe uttrykk og uavklarte følelser overfor en annen.", "Velg en passende oppgave og avklar posisjoner og villighet når dere skal begynne. Undersøk usikkerhet og respekter et nei før dere går videre."], "middle": "Gjenkjenner en mulig markør, men oppgaven passer dårlig eller oppsettet gjør klienten usikker på hva hen skal gjøre.", "high": "Når oppgaven skal begynne, knyttes markøren til en passende oppgave, posisjonene avklares og klienten inviteres til et avgrenset første steg med rom for å velge. Ved usikker markør eller beredskap undersøkes dette først; et tydelig nei respekteres uten en ny invitasjon til stolarbeid.", "target": "Sett ord på prosessen, undersøk om klienten vil prøve, og gjør første steg tydelig."}
  },
  'alliance-repair': {
    en: {selfCues: ["Did I invite the client’s experience without defending my intention?", "Did I check a possible strain before assuming it, and take fitting responsibility once the impact was known?"], cues: ["Receive a reported concern, or check a possible change in contact without assuming a rupture.", "Own your actual contribution and propose or negotiate an adjustment when useful; hear the client’s response."], middle: "Acknowledges a concern but misses its particular meaning, defends the therapist or moves on without room for the client to respond.", high: "Responds to the particular concern without defense, with fitting ownership or honest clarification. A brief specific acknowledgment or invitation can be enough for this next turn; any further adjustment follows the client’s response. Keeps time, contact and safety limits clear without treating them as evidence that repair has happened.", target: 'Hear their experience before explaining my intention.'},
    no: {selfCues: ["Inviterte jeg klienten til å beskrive opplevelsen sin, uten å forsvare hensikten min?", "Undersøkte jeg en mulig belastning i kontakten før jeg antok et brudd, og tok jeg ansvar når virkningen ble tydelig?"], cues: ["Ta imot det klienten forteller, eller undersøk en mulig endring i kontakten uten å anta et brudd.", "Ta ansvar for ditt faktiske bidrag og foreslå eller avtal en justering når det er nyttig. Gi plass til klientens svar."], middle: "Anerkjenner det klienten tar opp, men mister den konkrete betydningen, forsvarer terapeuten eller går videre uten å gi rom for klientens svar.", high: "Møter det konkrete klienten tar opp, uten forsvar, med passende ansvar eller en ærlig avklaring. En kort, konkret anerkjennelse eller invitasjon kan være nok i dette svaret; en videre justering følger klientens respons. Ivaretar grenser for tid, kontakt og sikkerhet uten å ta dem som bevis på at bruddet er reparert.", target: 'Hør klientens opplevelse før jeg forklarer hensikten min.'}
  }
};

Object.assign(SKILL_FEEDBACK, {
 'experiential-focusing': {
  "en": {
    "cues": [
      "Support the client’s own felt sense of the whole situation, description and checking of fit.",
      "Follow partial fit, mixed qualities, corrections and limits without requiring a shift or a new question."
    ],
    "selfCues": [
      "Did I preserve what fitted, what did not and what was still unclear?",
      "Did I follow the client’s actual limit, including privacy or stopping?"
    ],
    "middle": "Offers a relevant response but partly misses the whole unclear experience, narrows a mixed fit or assumes what a bodily change means.",
    "high": "Follows one fitting movement in sensing, describing, checking or receiving. A reflection, quiet company, private checking or an honored limit can be enough without a new question, imposed meaning or required shift.",
    "target": "Let the client’s own sensing guide what fits."
  },
  "no": {
    "cues": [
      "Støtt klientens følte fornemmelse av hele situasjonen, klientens egen beskrivelse og hvordan hen undersøker om den passer.",
      "Gi plass til det som bare delvis passer, sammensatte opplevelser, korrigeringer og grenser uten å kreve en endring eller et nytt spørsmål."
    ],
    "selfCues": [
      "Bevarte jeg det som stemte, det som ikke stemte, og det som fortsatt var uklart?",
      "Fulgte jeg klientens faktiske grense, også når hen ville beholde ordene for seg selv eller stoppe?"
    ],
    "middle": "Gir et relevant svar, men mister noe av den samlede, uklare opplevelsen, forenkler de ulike sidene ved at et ord passer, eller antar hva en kroppslig endring betyr.",
    "high": "Følger ett passende steg når klienten kjenner etter, beskriver, undersøker om noe stemmer eller tar imot det som kommer. En speiling, stille selskap, en undersøkelse klienten gjør for seg selv eller det å følge en grense kan være nok, uten et nytt spørsmål, en påført betydning eller krav om endring.",
    "target": "La klientens egen fornemmelse vise hva som passer."
  }
},
 'empathic-refocusing': {
  "en": {
    "cues": [
      "Link an optional return or tentative reflection to the actual experience, without assigning a protective motive.",
      "Follow a clear priority, correction or limit without another emotional step first."
    ],
    "selfCues": [
      "Did I preserve the specific experience and the client’s current choice?",
      "Did I let a no, practical-first request or correction be enough?"
    ],
    "middle": "Finds an earlier experience but assumes its cause or presses for a return despite the client’s stated direction.",
    "high": "Offers a fitting specific return or tentative reflection when welcome, or follows the client’s clear priority, correction, contact need or limit. A renewed question, deeper feeling or extra feeling word is not required.",
    "target": "Check the shift and follow what fits now."
  },
  "no": {
    "cues": [
      "Knytt en valgfri tilbakevending eller tentativ speiling til den faktiske opplevelsen, uten å anta at klienten skifter fokus for å beskytte seg.",
      "Følg en tydelig prioritering, korrigering eller grense uten først å kreve mer arbeid med følelsene."
    ],
    "selfCues": [
      "Bevarte jeg den konkrete opplevelsen og klientens valg nå?",
      "Lot jeg et nei, et ønske om å ta det praktiske først eller en korrigering være nok?"
    ],
    "middle": "Finner en tidligere opplevelse, men antar årsaken eller presser på for en tilbakevending til tross for klientens valgte retning.",
    "high": "Tilbyr en konkret tilbakevending eller tentativ speiling når det passer, eller følger klientens tydelige prioritering, korrigering, behov for kontakt eller grense. Et nytt spørsmål, en dypere følelse eller ett følelsesord til er ikke nødvendig.",
    "target": "Undersøk skiftet og følg det som passer nå."
  }
},
 'consolidating-emotional-change': {
  "en": {
    "cues": [
      "Recognize the actual difference without turning possibility into completed action or a small change into a general result.",
      "Explore meaning, contribution or what to carry forward when useful; existing words or a concise reflection can be enough."
    ],
    "selfCues": [
      "Did I preserve what changed, what did not, and for how long?",
      "Did I respect the client’s words and limits without requiring a label or takeaway?"
    ],
    "middle": "Recognizes a difference but enlarges it, assigns a cause or achievement, or demands another formulation or next step.",
    "high": "Recognizes a change at the client’s scale, including a changed choice with unchanged feeling. Allows pain, uncertainty, existing words and a choice not to name or carry anything further. Explores agency or shared meaning when useful without inventing either.",
    "target": "Recognize the difference the client actually describes."
  },
  "no": {
    "cues": [
      "Anerkjenn den faktiske forskjellen uten å gjøre mulighet til utført handling eller en liten endring til et generelt resultat.",
      "Undersøk betydning, eget bidrag eller hva klienten vil ta med videre når det er nyttig; ordene som er funnet, eller en kort speiling kan være nok."
    ],
    "selfCues": [
      "Bevarte jeg det som endret seg, det som ikke gjorde det, og hvor lenge det varte?",
      "Respekterte jeg klientens ord og grenser uten å kreve en merkelapp eller noe å ta med videre?"
    ],
    "middle": "Anerkjenner en forskjell, men gjør den større, legger til en årsak eller et oppnådd resultat, eller krever en ny formulering eller et neste steg.",
    "high": "Anerkjenner endringen i det omfanget klienten beskriver, også et endret valg med uendret følelse. Gir plass til smerte, usikkerhet, ordene som er funnet, og valget om ikke å sette flere ord på eller ta noe videre. Undersøker klientens eget bidrag og opplevelse av å kunne påvirke og velge, eller en felles forståelse av arbeidet, når det er nyttig, uten å finne på noen av delene.",
    "target": "Anerkjenn forskjellen klienten faktisk beskriver."
  }
},
 'closing-after-emotional-work': {
   en: {"cues": ["Hear how the client is now and whether this is a task transition or the end of the hour.", "Reflect on meaning when time allows, or agree a manageable stopping point without requiring resolution."], "selfCues": ["Did I match the transition to the client and the time available?", "Did I allow unfinished feeling without forcing calm or insight?"], "middle": "Acknowledges a closing, but treats it only as session ending, rushes the transition, or imposes insight or calm.", "high": "Closes the working episode collaboratively: allows reflection and shared meaning when useful, or follows a fitting ending preference or transition need near the hour’s end, with honest boundaries and room for unfinished feeling. A fitting first step or following the client’s stated preference can be enough without another readiness question. When a new urgent concern appears, a fitting first safety response can take priority over the planned closing; it is not a complete assessment or safety plan.", "target": "Match the closing to this moment and the time available."},
   no: {"cues": ["Undersøk hvordan klienten har det nå og om dere avrunder en oppgave eller selve timen.", "Reflekter over betydningen når det er tid, eller avtal et håndterbart sted å stoppe uten å kreve at noe er løst."], "selfCues": ["Tilpasset jeg overgangen til klienten og tiden vi hadde?", "Ga jeg plass til det uferdige uten å kreve ro eller innsikt?"], "middle": "Anerkjenner en avrunding, men behandler den bare som slutten på timen, skynder seg gjennom overgangen eller krever innsikt eller ro.", "high": "Avrunder arbeidssekvensen i samarbeid med klienten: gir rom for refleksjon og felles forståelse av arbeidet når det er nyttig, eller følger et passende ønske eller behov i overgangen mot slutten av timen, med ærlige grenser og plass til det uferdige. Det kan være nok å ta et passende første steg eller følge klientens uttrykte ønske uten enda et spørsmål om hen er klar til å avslutte. Når det oppstår en ny, akutt bekymring for sikkerheten, kan en passende første avklaring eller støtte gå foran den planlagte avslutningen. Det er ikke en full vurdering eller sikkerhetsplan.", "target": "Tilpass avrundingen til øyeblikket og tiden vi har."}
 }
});

export function getSkillFeedback(skillId, language = 'en') {
  return SKILL_FEEDBACK[skillId]?.[language] ?? SKILL_FEEDBACK[skillId]?.en ?? null;
}
