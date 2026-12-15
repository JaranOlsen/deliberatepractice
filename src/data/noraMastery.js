import {NORA_BANKS,noraItemId} from './noraContent.js';
import {CONTENT_REVISION,SKILL_EXERCISE_MAP} from './contentMeta.js';
import {EXTENSION_CRITERIA} from './skillExtensions.js';
// Bridges introduce another practice moment, even after a pass. They never
// pretend to respond to the learner's unrecorded words.
const paths={
 easy:[
  ['empathic-understanding',0,'Nora begins with the comment about presenting her design.','Nora begynner med kommentaren om å presentere tegningene.','Reflect the exclusion alongside the wanted work.',"Speil både at de ønsket arbeidet hennes, og at hun ble holdt utenfor."],
  ['providing-treatment-rationale',0,'She asks what exploring the impact could offer.','Hun spør hva det kan gi å undersøke virkningen.','Give a modest rationale without promising workplace change.',"Gi en nøktern begrunnelse uten å love endring på jobben."],
  ['empathic-affirmation-validation',0,'Another moment brings self-judgment about still being upset.','Et annet øyeblikk vekker selvkritikk over fortsatt å være opprørt.','Make the reaction understandable in its concrete context.','Gjør reaksjonen forståelig i den konkrete sammenhengen.'],
  ['exploratory-questions',3,"Nora recalls not wanting to look at her drawings.","Nora husker at hun ikke ville se på tegningene sine.",'Ask one open question about that unclear experience.','Still ett åpent spørsmål om den uklare opplevelsen.'],
  ['empathic-explorations',0,'In this moment, the hurt from the comment is already present.','I dette øyeblikket er det såre fra kommentaren allerede til stede.','Explore the hurt she is noticing now.','Undersøk det såre hun merker nå.'],
  ['empathic-conjectures',0,'Another moment at her desk has an unspoken meaning.','Et annet øyeblikk ved pulten har en usagt betydning.','Offer one tentative guess, leaving room for correction.','Tilby én tentativ gjetning med rom for korrigering.'],
  ['empathic-evocations',0,'She describes the exclusion at a distance.',"Hun beskriver utestengingen med følelsesmessig avstand.",'Use vivid, fitting words and leave room for correction.','Bruk levende, treffende ord og gi rom for korrigering.'],
  ['empathic-refocusing',2,'A wish to have her work seen shifts to a project detail.','Et ønske om å få arbeidet sett går over til en prosjektdetalj.','Check whether she wants to return to that wish.','Undersøk om hun vil vende tilbake til det ønsket.'],
  ['staying-in-contact-intense-affect',0,'A later tearful moment needs company rather than a solution.','Et senere tårefylt øyeblikk trenger selskap heller enn en løsning.','Stay close without rushing to fix the hurt.',"Bli hos henne uten å skynde deg å få bort det vonde."],
  ['empathic-understanding',8,'Another moment gives the wish for recognition clearer words.','Et annet øyeblikk gir ønsket om anerkjennelse tydeligere ord.','Reflect the recognition she is asking for.','Speil anerkjennelsen hun ber om.'],
  ['consolidating-emotional-change',1,'Nora notices a clearer wish within the anger.','Nora merker et tydeligere ønske i sinnet.','Help her name what she wants to keep.','Hjelp henne å sette ord på det hun vil ta vare på.'],
  ['closing-after-emotional-work',1,'The imagined session is nearly over.','Den tenkte timen er snart over.','End without claiming the problem is resolved.','Avslutt uten å hevde at problemet er løst.']
 ],
 moderate:[
  ['empathic-understanding',0,'Valued work and the burden of proving belonging appear together.','Viktig arbeid og belastningen ved å bevise tilhørighet kommer sammen.','Reflect both without reducing the job to the problem.','Speil begge uten å redusere jobben til problemet.'],
  ['providing-treatment-rationale',0,'Nora asks whether exploring expectations means doubting the exclusion.','Nora spør om å undersøke forventninger betyr å tvile på utestengingen.','Explain exploration without explaining away the exclusion.','Forklar utforskning uten å bortforklare utestengingen.'],
  ['empathic-affirmation-validation',3,'In another moment, she sets having a good job alongside the impact of a comment.',"I et annet øyeblikk lurer hun på hvorfor kommentaren betyr så mye når hun har en god jobb.",'Give the impact room alongside what is good about the job.','Gi virkningen av kommentaren plass sammen med det som er godt ved jobben.'],
  ['exploratory-questions',1,"Nora knows the words were wrong; their impact on working remains unclear.","Nora vet at ordene var feil, men er mindre sikker på hvorfor hun ikke kunne jobbe etterpå.",'Ask about the experience without requiring a finished explanation.','Spør om opplevelsen uten å kreve en ferdig forklaring.'],
  ['empathic-explorations',1,"Hurt is present, followed by defending why it makes sense to feel hurt.","Hun kjenner seg såret og begynner så å forsvare at hun har grunn til det.",'Explore the hurt without making her defend it.','Undersøk det såre uten å få henne til å forsvare det.'],
  ['empathic-conjectures',9,'Another account stalls at the personal impact.','En annen fortelling stopper ved den personlige virkningen.','Check one small guess about what makes sharing difficult.','Undersøk én liten gjetning om det som gjør deling vanskelig.'],
  ['empathic-evocations',0,'Nora uses a concrete description of preparing for a meeting.',"Nora beskriver konkret hvordan hun forbereder seg til et møte.",'Bring that description closer and check fit.',"Gjør beskrivelsen mer levende og undersøk om den treffer."],
  ['empathic-refocusing',0,"A wish to have her work seen sits alongside her view that the firm does good work.","Ønsket om å få arbeidet sett kommer sammen med at hun sier at firmaet gjør godt arbeid.",'Keep the good work in view while inviting a return.','Behold det gode arbeidet i bildet mens du inviterer tilbake.'],
  ['staying-in-contact-intense-affect',1,'A later emotional moment holds anger and hurt together.','Et senere emosjonelt øyeblikk rommer sinne og det såre sammen.','Listen for both and follow her pace.','Lytt etter begge og følg tempoet hennes.'],
  ['empathic-understanding',10,'Another moment brings a choice to leave the topic for today.','Et annet øyeblikk gir et valg om å la temaet ligge i dag.','Reflect the break without making the event less important.','Speil pausen uten å gjøre hendelsen mindre viktig.'],
  ['consolidating-emotional-change',0,'Nora notices room for both valuing and objecting.','Nora merker plass til både å verdsette og protestere.',"Help her recognize that both can belong.","Hjelp henne å kjenne igjen at begge deler kan få plass."],
  ['closing-after-emotional-work',2,'Time is nearly over, with the hurt still present.','Tiden er snart ute, med det såre fortsatt til stede.','End the hour without equating leaving with resolution.',"Avslutt timen uten å sette likhetstegn mellom å gå herfra og at noe er løst."]
 ],
 hard:[
  ['empathic-understanding',0,'Nora begins with plain facts and the habit of softening them.',"Nora begynner med konkrete hendelser og hvordan hun pakker dem inn når hun forteller.",'Reflect the exclusion without softening or enlarging it.','Speil utestengingen uten å gjøre den mildere eller større.'],
  ['providing-treatment-rationale',2,'She asks whether the event itself can be enough to hurt.','Hun spør om selve hendelsen kan være nok til å såre.','Offer exploration without inventing a deeper cause.','Tilby utforskning uten å finne på en dypere årsak.'],
  ['empathic-affirmation-validation',0,'Another moment distinguishes disputed belonging from identity confusion.','Et annet øyeblikk skiller bestridt tilhørighet fra identitetsforvirring.','Respect her clear belonging while accepting how the repeated questioning affects her.','Respekter at hun vet hvor hun hører til, og gi plass til det de gjentatte spørsmålene gjør med henne.'],
  ['exploratory-questions',1,'Nora corrects a phrase that misses her experience.','Nora retter et uttrykk som bommer på opplevelsen.',"Ask what the phrase misses while respecting her clear sense of belonging.","Spør hva uttrykket ikke fanger, uten å så tvil om at hun hører til."],
  ['empathic-explorations',0,"The hurt is present; Nora does not want an older hurt used to explain it.","Det såre er til stede. Nora vil ikke at noe sårt fra før skal brukes som forklaring.",'Explore this hurt on her terms.',"Utforsk det som gjør vondt nå, på hennes premisser."],
  ['empathic-conjectures',9,'She names a wish to be included and rejects a broader label.','Hun setter ord på ønsket om å bli inkludert og avviser en videre merkelapp.','Offer one tentative distinction and check fit.','Tilby én tentativ forskjell og undersøk om den passer.'],
  ['empathic-evocations',0,'A concrete phrase connects the design table and her place there.',"Et konkret uttrykk knytter arbeidet på bordet til hennes egen plass ved bordet.",'Use her phrase to bring the experience close, without overstatement.',"Bruk uttrykket hennes til å gjøre opplevelsen levende uten å overdrive."],
  ['empathic-refocusing',6,'Practical support now takes priority over returning to hurt.','Praktisk støtte får nå prioritet foran å gå tilbake til det såre.','Respect the direction she chooses.','Respekter retningen hun velger.'],
  ['staying-in-contact-intense-affect',3,'After describing the meeting with Ben, Nora wonders about your silence.',"Etter å ha fortalt om møtet med Ben undrer Nora seg over stillheten din.",'Respond to the uncertainty while keeping the demands low.',"Møt usikkerheten og still få krav."],
  ['empathic-understanding',2,'Another workplace moment is unclear without changing the earlier facts.','Et annet øyeblikk på jobb er uklart uten at de tidligere fakta endres.','Hold the uncertainty and the concrete exclusion separately.','Behold usikkerheten og den konkrete utestengingen hver for seg.'],
  ['consolidating-emotional-change',7,'Nora notices a distinction between this moment and the earlier ones.','Nora merker en forskjell mellom dette øyeblikket og de tidligere.','Help her name that small distinction without enlarging it.','Hjelp henne å sette ord på den lille forskjellen uten å gjøre den større.'],
  ['closing-after-emotional-work',6,'The hour ends with a correction she wants remembered.',"Timen slutter med en korrigering hun vil at terapeuten skal huske.",'Keep her words as the starting point for another time.','Behold ordene hennes som utgangspunkt til en annen gang.']
 ]
};
export const NORA_MASTERY=Object.entries(paths).map(([level,path])=>({
 id:`mastery-nora-work-and-belonging-${level}`,type:'mastery',caseId:'case-nora',difficulty:level,supportedLevels:[level],revision:CONTENT_REVISION,
 title:{en:'Nora · Work and belonging',no:'Nora · Arbeid og tilhørighet'},
 orientation:{en:'Twelve linked moments about exclusion, valued work and having a voice. Use the prompted skill, give feedback and retry. Each next scene is a new moment, not a response to your exact words.',no:'Tolv sammenhengende øyeblikk om utestenging, viktig arbeid og en egen stemme. Bruk ferdigheten som vises, gi tilbakemelding og prøv igjen. Hver neste scene er et nytt øyeblikk, ikke et svar på akkurat dine ord.'},
 scenes:path.map(([skillId,index,bridge,bridgeNo,prompt,promptNo],position)=>{
  const [text,suggestion,textNo,suggestionNo]=NORA_BANKS[level][skillId][index];
  return {id:`mastery_nora_${level}_${String(position+1).padStart(2,'0')}`,skillId,sourceItemId:noraItemId(skillId,level,index),
   criteriaTags:SKILL_EXERCISE_MAP[skillId]?.defaultCriteriaTags??EXTENSION_CRITERIA[skillId],
   en:{bridge,prompt,text,suggestion},no:{bridge:bridgeNo,prompt:promptNo,text:textNo,suggestion:suggestionNo}};
 })
}));
