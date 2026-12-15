import {MIA_BANKS,miaItemId} from './miaContent.js';
import {CONTENT_REVISION,SKILL_EXERCISE_MAP} from './contentMeta.js';
import {EXTENSION_CRITERIA} from './skillExtensions.js';

// Linked practice moments, not a simulated conversation that guesses the learner's reply.
const paths={
 easy:[
  ['empathic-understanding',1,'Mia begins with a moment of help from Alex.',"Mia begynner med å fortelle om hjelpen fra Alex.",'Reflect her frustration and wish to try for herself.','Speil frustrasjonen og ønsket om å prøve selv.'],
  ['providing-treatment-rationale',4,'She asks what working on a request could offer.','Hun spør hva det kan gi å jobbe med en forespørsel.','Explain how a short rehearsal could help with her request.',"Forklar hvordan en kort øving kan hjelpe henne med forespørselen."],
  ['empathic-affirmation-validation',3,'Another moment brings care and a wish to be asked together.','Et annet øyeblikk rommer omsorg og ønsket om å bli spurt.','Validate both without asking her to choose between them.','Valider begge uten å be henne velge mellom dem.'],
  ['exploratory-questions',0,'The conversation returns to Alex reaching for a bag.','Samtalen vender tilbake til at Alex strekker seg etter en veske.','Ask one open question about the unclear experience.','Still ett åpent spørsmål om den uklare opplevelsen.'],
  ['empathic-explorations',1,'In this moment, anger about being talked over is already present.',"I dette øyeblikket er hun allerede sint over at andre snakket i munnen på henne.",'Explore what the anger wants heard.',"Utforsk hva sinnet vil uttrykke."],
  ['empathic-conjectures',2,'Another offer of help brings a sharp response.','Et annet tilbud om hjelp vekker en skarp reaksjon.','Tentatively check the wish beneath the reaction.','Undersøk tentativt ønsket under reaksjonen.'],
  ['empathic-evocations',5,'Mia describes the timing of Alex’s help at a distance.',"Mia beskriver med følelsesmessig avstand hvordan hjelpen fra Alex kommer henne i forkjøpet.",'Use her description to bring the moment closer, checking fit.',"Bruk beskrivelsen hennes til å gjøre øyeblikket mer levende, og undersøk om det passer."],
  ['empathic-refocusing',1,'A moment of anger shifts toward a detail about the bag.',"Hun går fra å uttrykke sinne til å snakke om en detalj ved vesken.",'Check whether she wants to return to not being asked.','Undersøk om hun vil vende tilbake til å ikke bli spurt.'],
  ['staying-in-contact-intense-affect',1,'A later emotional moment needs a slower pace.','Et senere emosjonelt øyeblikk trenger et roligere tempo.','Stay in contact without pressing for more.','Behold kontakten uten å presse på for mer.'],
  ['empathic-understanding',11,'Another moment gives the request a clearer shape.','Et annet øyeblikk gir forespørselen en tydeligere form.','Reflect the help she wants and the choice she keeps.',"Speil hjelpen hun ønsker, og at hun fortsatt vil bestemme selv."],
  ['consolidating-emotional-change',8,"Mia finds words that distinguish help with carrying from help with deciding.","Mia finner ord som skiller hjelp med å bære fra hjelp med å bestemme.","Recognize the distinction in the words she has found.","Anerkjenn forskjellen i ordene hun har funnet."],
  ['closing-after-emotional-work',2,'The imagined session is nearly over.','Den tenkte timen er snart over.','Keep her chosen words and make room for leaving.',"Ta vare på ordene hun valgte, og sett av tid til overgangen ut herfra."]
 ],
 moderate:[
  ['empathic-understanding',0,'Help from Alex brings gratitude and a lost chance to answer.',"Hjelpen fra Alex vekker takknemlighet, men han tar også fra henne muligheten til å svare selv.",'Reflect both meanings of the help.','Speil begge betydningene av hjelpen.'],
  ['providing-treatment-rationale',2,'Mia asks how exploration could help with mixed feelings.','Mia spør hvordan utforskning kan hjelpe med blandede følelser.','Explain listening to both wishes without judging one away.',"Forklar hvordan dere kan lytte til begge ønskene uten å dømme ett av dem som feil."],
  ['empathic-affirmation-validation',0,'Another helpful act leaves a choice missing.',"Et annet øyeblikk handler om at Alex hjalp, men at Mia savnet å velge selv.",'Validate appreciation alongside the missing choice.',"Valider både at hun setter pris på hjelpen, og at hun savner å velge selv."],
  ['exploratory-questions',1,"Mia did not want the offer to stop, but something about its manner mattered.","Mia ville fortsatt ha tilbudet om hjelp, men det var noe ved måten det ble gitt på.","Ask what stood out about the way the offer came.","Spør hva hun særlig la merke til ved måten tilbudet ble gitt på."],
  ['empathic-explorations',1,'A wish for a say is present, followed by self-judgment.',"Ønsket om å være med og bestemme er der, fulgt av selvkritikk.",'Make room for her wish and how it feels to express it.','Gi plass til ønsket og hvordan det kjennes å uttrykke det.'],
  ['empathic-conjectures',0,'In another moment, Mia can describe the tasks but not her quiet.','I et annet øyeblikk kan Mia beskrive oppgavene, men ikke stillheten sin.','Offer one tentative meaning and leave room for correction.','Tilby én tentativ betydning og gi rom for korrigering.'],
  ['empathic-evocations',0,'She describes being behind the helpful action.',"Hun beskriver å bli hengende etter det Alex gjør for å hjelpe.",'Bring her description closer without enlarging it.',"Gjør beskrivelsen mer levende uten å forstørre den."],
  ['empathic-refocusing',1,"A wish for a say is followed by mention of Alex’s busy day.","Et ønske om et ord med i laget følges av at hun nevner den travle dagen til Alex.","Keep his busy day in view while checking whether she wants to return to having a say.","Ha den travle dagen hans med i bildet, og undersøk om hun vil vende tilbake til hva det betydde for henne å ha et ord med i laget."],
  ['staying-in-contact-intense-affect',1,'Mia’s voice shakes as she describes having to put the pencils away.',"Stemmen til Mia skjelver mens hun forteller at hun måtte legge bort blyantene.",'Listen for what she wants heard without speeding up.','Lytt etter det hun vil ha hørt uten å øke tempoet.'],
  ['empathic-understanding',7,'Another moment concerns Alex stopping the offers of help.','Et annet øyeblikk handler om at Alex har sluttet å tilby hjelp.','Reflect the change and her feelings without deciding what help she wants now.','Speil endringen og følelsene hennes uten å bestemme hvilken hjelp hun ønsker nå.'],
  ['consolidating-emotional-change',6,'Mia finds a distinction within the help she wants.',"Mia finner et skille i hjelpen hun ønsker.",'Explore what her new words make clearer.','Undersøk hva de nye ordene tydeliggjør.'],
  ['closing-after-emotional-work',1,'Time is nearly over; using the words remains her choice.','Tiden er snart ute; om ordene skal brukes, er fortsatt hennes valg.','End without turning the request into homework.','Avslutt uten å gjøre forespørselen til en hjemmeoppgave.']
 ],
 hard:[
  ['empathic-understanding',0,'Mia wants company without someone doing everything.','Mia ønsker selskap uten at noen gjør alt.',"Reflect both wishes without composing the message for her.","Speil begge ønskene uten å finne ordene for henne."],
  ['providing-treatment-rationale',11,'She asks for usable words within her available energy.','Hun ber om brukbare ord med de kreftene hun har.','Offer a modest rationale for a short request.',"Gi en nøktern begrunnelse for en kort forespørsel."],
  ['empathic-affirmation-validation',0,'In another moment, Mia says Ella asked properly and she still felt hurt.','I et annet øyeblikk sier Mia at Ella spurte på en ordentlig måte, og at hun likevel ble såret.','Give the hurt room without deciding who was at fault.','Gi det såre plass uten å avgjøre hvem som hadde skyld.'],
  ['exploratory-questions',6,"Mia knows what she wanted him to stop, but not quite what she wanted instead.","Mia vet hva hun ville at han skulle slutte med, men ikke helt hva hun ønsket i stedet.","Explore what she wanted instead without requiring a finished answer.","Utforsk hva hun ønsket i stedet uten å kreve et ferdig svar."],
  ['empathic-explorations',2,'In another moment, closeness is followed by wanting to hurry Alex.','I et annet øyeblikk kjenner hun seg nær Alex, før hun vil skynde på ham.','Follow the change without deciding what caused it.','Følg endringen uten å bestemme hva som forårsaket den.'],
  ['empathic-conjectures',3,'Ella asks, and Mia is unsure how to answer.','Ella spør, og Mia er usikker på hva hun skal svare.','Tentatively check whether time matters alongside choice.','Undersøk tentativt om tid betyr noe ved siden av valg.'],
  ['empathic-evocations',11,'She describes the pause before her own answer.','Hun beskriver pausen før hennes eget svar.','Offer a close image and check whether it fits.',"Tilby ett treffende bilde og undersøk om det passer."],
  ['empathic-refocusing',6,'A real practical request takes priority over returning to hurt.',"En reell praktisk forespørsel får prioritet foran å vende tilbake til det såre.",'Respect her chosen direction.','Respekter retningen hun har valgt.'],
  ['staying-in-contact-intense-affect',7,'Mia is uncertain about your silence after speaking about drawing.',"Etter å ha snakket om tegningen er Mia usikker på stillheten din.",'Respond to her uncertainty without adding pressure to answer.',"Møt usikkerheten hennes uten å legge press på henne om å svare."],
  ['empathic-understanding',7,'Another moment concerns Alex no longer offering.','Et annet øyeblikk handler om at Alex ikke lenger tilbyr seg.','Reflect the mismatch she points to without supplying the request for her.',"Speil det som ikke traff, uten å bestemme for henne hva hun ba om."],
  ['consolidating-emotional-change',1,'Mia finds words that fit only part of the experience.','Mia finner ord som passer til bare en del av opplevelsen.','Hold the useful distinction and what remains unfinished.',"Ha med både det nyttige skillet og det som fortsatt er uferdig."],
  ['closing-after-emotional-work',0,'The hour is ending, with no obligation to act on the words today.','Timen slutter, uten plikt til å bruke ordene i dag.','End without adding a plan she is not ready for.','Avslutt uten å legge til en plan hun ikke er klar for.']
 ]
};
export const MIA_MASTERY=Object.entries(paths).map(([level,path])=>({
 id:`mastery-mia-help-and-choice-${level}`,type:'mastery',caseId:'case-mia',difficulty:level,supportedLevels:[level],revision:CONTENT_REVISION,
 title:{en:'Mia · Help without taking over',no:'Mia · Hjelp uten å ta over'},
 orientation:{en:'Twelve linked moments about help, choice and being heard. Use the prompted skill, give feedback and retry. Each next scene is a new moment, not a response to your exact words.',no:'Tolv sammenhengende øyeblikk om hjelp, valg og å bli hørt. Bruk ferdigheten som vises, gi tilbakemelding og prøv igjen. Hver neste scene er et nytt øyeblikk, ikke et svar på akkurat dine ord.'},
 scenes:path.map(([skillId,index,bridge,bridgeNo,prompt,promptNo],position)=>{
  const [text,suggestion,textNo,suggestionNo]=MIA_BANKS[level][skillId][index];
  return {id:`mastery_mia_${level}_${String(position+1).padStart(2,'0')}`,skillId,sourceItemId:miaItemId(skillId,level,index),
   criteriaTags:SKILL_EXERCISE_MAP[skillId]?.defaultCriteriaTags??EXTENSION_CRITERIA[skillId],
   en:{bridge,prompt,text,suggestion},no:{bridge:bridgeNo,prompt:promptNo,text:textNo,suggestion:suggestionNo}};
 })
}));
