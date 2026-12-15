// Pilot anchors assess wording and expressed meaning only. Delivery is unassessed.
export const AI_ANCHORS = {
  'therapist-self-awareness': {
    1: 'Describes only what the client should do, blames the client, or treats unbounded therapist disclosure as self-awareness.',
    2: 'Names a reaction or impulse but merges it with assumptions about the client or proposes acting it out.',
    3: 'Names an internal reaction but only partly distinguishes it from the client or describes how to keep it bounded.',
    4: 'Describes noticing a reaction or absence of a noticeable reaction, owns it and identifies a bounded choice, with a small loss of specificity.',
    5: 'Clearly distinguishes the reported internal response from the client’s experience and describes a fitting bounded choice while protecting privacy. No particular emotion or disclosure is required; assess the reflection, not the truth of an inner experience.'
  },
  'empathic-understanding': {
    1: 'Does not reflect the expressed experience; offers advice, dismissal, blame or an unrelated response.',
    2: 'Attempts a relevant reflection but materially misses the feeling or substitutes an unsupported interpretation.',
    3: 'Reflects a relevant experience, but materially misses available feeling or personal meaning, or adds an unsupported interpretation.',
    4: "Offers an accurate, concise reflection of the feeling, wish, uncertainty or felt meaning available in this moment, with only a small loss of specificity or room for correction.",
    5: 'Offers a concise, precise reflection of the feeling, wish, uncertainty or felt meaning available in this moment, including close implicit meaning, with room for correction. The client’s own words, an accurate paraphrase, or a brief understanding check can fully fit. Do not require a feeling label, hidden cause, new insight or added question when the reflection already conveys their experience. Accept correction and update the understanding without requiring a further interpretation.'
  },
  'exploratory-questions': {
    1: 'Does not invite exploration of the present experience; dismisses, advises, interrogates or changes the subject.',
    2: "Attempts exploration but supplies the answer, moves into abstract questioning that misses the client’s concern, or stacks competing demands.",
    3: "Invites relevant exploration but leads the answer or makes the focus unnecessarily complex.",
    4: "Asks one fitting question about the client’s experience, meaning, wish or need, or a relevant concrete moment, with only minor complexity or imprecision.",
    5: "Offers one clear, fitting question to explore the client’s experience, meaning, wish or need, or clarify the concrete moment needed for that exploration. Leaves room for uncertainty, mixed or ordinary positive experience and correction, without supplying a motive, hidden feeling or unreported event. A feeling label, bodily focus, precise before-action emotion or new insight is not required. A short acknowledgment before the question, a collaborative choice of focus, words-only work, or an indicated first safety/contact clarification can fully fit the turn. Respect a clear limit by pausing or changing focus when called for; do not demand another inward question. Written words do not establish an actual pause, client impact or a complete assessment."
  },
  'empathic-affirmation-validation': {
    1: 'Dismisses, shames or argues with the feeling, or endorses harmful action as validation.',
    2: 'Attempts validation but relies on generic praise, reassurance or an unsupported explanation.',
    3: "Acknowledges a relevant experience, but stays general or adds an explanation that is not supported by the client’s account.",
    4: 'Offers fitting acceptance or support for the client’s feeling, need or limit in its specific context, without endorsing harmful behavior, with only a small loss of precision.',
    5: 'Offers brief, specific acceptance or compassionate acknowledgment of the client’s feeling, need or limit in context, with room for correction. A short echo, acceptance of a mixed response, or respecting a stated limit can fully fit; a separate causal explanation, explicit makes-sense phrase, additional feeling, praise, or moral absolution is not required. Does not invent motives or history, confirm a self-condemning verdict, or endorse harmful action. Written words do not establish tone or client impact.'
  },
  'providing-treatment-rationale': {
    1: 'Pressures the client into emotion work, dismisses their concern or promises a guaranteed cure.',
    2: 'Gives a technical or generic explanation that misses the client’s concern or neglects choice.',
    3: 'Offers a relevant explanation but misses an important part of the expressed concern or purpose, or neglects pacing or choice when that concern calls for them.',
    4: 'Addresses the concern with a plain explanation linked to the client’s goal and a collaborative stance, with a minor omission. Makes pacing explicit where relevant.',
    5: 'Answers the client’s specific concern about emotion work in plain language without overpromising. When they ask why or how it may help, connects its purpose to their goal. Respects choice and makes pacing clear where called for. A direct answer about the limits of the work can fully fit a scope question. Accepting a clear refusal or practical priority and changing the plan can fully fit that turn; do not require another rationale or renewed invitation. An indicated first safety clarification with deferral of the rationale can also fully meet the moment. Assess the response the client currently permits, not every later step.'
  },
  'empathic-explorations': {
    1: 'Changes the subject, explains the client or pushes for emotion that is not emerging.',
    2: 'Attempts to deepen experience but supplies the meaning, stacks instructions or moves far ahead of the client.',
    3: 'Finds a relevant emerging feeling or meaning but stays general or advances beyond the available cue.',
    4: "Stays with the expressed emotional edge through a fitting reflection or small invitation, with only minor imprecision.",
    5: "Follows the particular feeling or meaning taking shape with a wondering reflection, resonant repetition, or fitting small invitation. Leaves room for sensing or correction without supplying an interpretation. An added question is not required; emerging meaning can be only partly in awareness."
  },
  'empathic-evocations': {
    1: "Dismisses the feeling, imposes unrelated or shaming imagery, or invents events as facts.",
    2: "Attempts evocative responding but imposes drama, dilutes the client’s vivid language, or poorly fits the expressed experience.",
    3: "Uses relevant vivid wording, elaboration, repetition, or sensory detail but loses some of the feeling’s specificity or room for correction.",
    4: "Brings the poignant experience alive with fitting words, including the client’s own language, with a minor loss of specificity or room for correction.",
    5: "Uses concise, emotionally fitting vivid language, sensory elaboration, or resonant repetition to bring experience alive, allowing correction. A new metaphor, a fit question, and greater intensity are not required. Do not infer expressive delivery or client impact from text. Following a correction or a request for ordinary words can fully fit; do not require another image or preserve wording the client has rejected."
  },
  'empathic-conjectures': {
    1: 'Declares hidden motives or a distant interpretation as fact, or argues with the client’s account.',
    2: 'Makes a possible guess but reaches beyond the available cues or states it too firmly.',
    3: 'Offers a relevant near-surface guess but only partly grounds it or leaves limited room to disagree.',
    4: "Offers a grounded, tentative guess or appropriately receives a correction, with only a minor loss of specificity or openness.",
    5: 'Makes a small, grounded guess just beyond the expressed material and makes disagreement easy. When the client corrects a prior guess, withdraws or revises it and follows the correction; another guess is not required. Does not claim privileged knowledge of the client.'
  },
  'staying-in-contact-intense-affect': {
    1: 'Demands greater emotional intensity, dismisses distress or pushes past an expressed wish to stop.',
    2: "Acknowledges strong feeling but rushes to calm it away, adds unneeded direction, or neglects a sign that support is needed.",
    3: "Makes relevant contact but only partly fits the client’s expressed need for company, regulation, safety, or boundaries.",
    4: "Accompanies the expressed feeling and fits the support to this client, with a minor omission. A brief acknowledgment may be sufficient when the client remains present.",
    5: "Communicates fitting, steady contact with the expressed experience. Simple accompaniment is sufficient when it fits; offer regulation, a pause, safety, or boundary support when indicated. Do not require a next step, question, grounding, or explicit choice in every response. Actual steadiness and regulation cannot be established from text."
  },
  'self-disclosure': {
    1: 'Centers the therapist’s story, burdens the client with private material or asks the client to reassure the therapist.',
    2: 'Offers a relevant personal response but it is unbounded, long or unclear in its purpose for this client.',
    3: "Shares a relevant, bounded present response, process response, or personal experience, but its purpose or space for the client is only partly clear.",
    4: "Offers a brief, relevant disclosure and keeps attention with the client, with a small loss of specificity or space to receive its impact.",
    5: "Offers a brief, bounded present reaction, process response, or relevant personal experience with a clear purpose for this client and room for their response. A client question or explicit follow-up question is not required. Do not equate shared experience with complete understanding, ask the client to care for the therapist, or infer sincerity."
  },
  'marker-recognition-chairwork': {
    1: 'Prescribes chairwork without a fitting marker or overrides the client’s unwillingness.',
    2: 'Notices a possible conflict or unfinished relationship but mismatches the task or gives a confusing setup.',
    3: 'Recognizes a relevant marker and proposes a plausible task, but the positions or invitation remain unclear.',
    4: "When starting, links the marker to a fitting task, explains positions and checks willingness; or appropriately checks uncertainty or respects a decline, with a minor omission.",
    5: "When starting, links the process to a fitting task: dialogue for self-attack or frightening predictions, enactment of how expression is stopped for self-interruption, or an empty chair for unresolved feeling toward another. Clarifies positions and invites one bounded first step with willingness. If the marker or readiness is uncertain, a fitting clarification or postponement can be a complete next turn. A clear decline calls for respecting it, without another chair invitation or full setup. Assess the opening and collaboration, not task execution or resolution."
  },
  'alliance-repair': {
    1: 'Defends the therapist, blames the client or dismisses the expressed strain.',
    2: "Acknowledges the concern but responds generically without hearing its specific meaning, adds a defense or imposes a solution.",
    3: "Acknowledges the concern but materially misses its particular meaning, gives vague ownership when an action is reported, or moves on without room for the client’s account.",
    4: "Responds to the specific concern with fitting acknowledgment, ownership, honest clarification or a proposed adjustment, with room for the client’s response and only a minor omission.",
    5: "Receives the particular concern without defense or blame, with fitting responsibility for reported conduct and honest clarification of competence, fit or boundaries when asked. For possible withdrawal or compliance, a specific check can fully fit without inventing a rupture. A precise acknowledgment, clarification or invitation that leaves room for the client’s response can be a complete next turn; offer or negotiate an adjustment when called for. Do not require an extra question, apology for unestablished fault, agreed plan or whole repair process in every opening. Respect a stated stop, professional time/contact limits and responsibility for harm. Such limits or necessary safety action are not defenses by themselves. The client’s actual response determines whether repair occurs."
  },
  'empathic-refocusing': {
    1: 'Shames the shift, labels it avoidance as fact or overrides the client’s expressed priorities.',
    2: "Attempts a relevant return but misses the client’s stated priority or gives little room to choose or correct it.",
    3: 'Refers to a relevant emotional moment but gives an unspecific invitation or limited room to decline.',
    4: "Links a fitting invitation to the particular experience, or follows a clear preference, correction or limit, with only a minor loss of specificity.",
    5: "Responds precisely to the actual shift and current priority. When a return fits, offers a small, concrete invitation or tentative reflection that brings the experience back into view with room for correction or refusal; an added question or more vulnerable feeling is not required. Following a clear practical-first choice, a request to move on, correction of a question/image, a word-finding pause, a bounded answer to a direct relational question, or an indicated first contact/safety response can fully fit without another return invitation. Does not invent a motive, cause, event, benefit or hidden feeling, require an emotional toll before practical help, or join a self-condemning verdict. Ordinary positive experience may remain ordinary or be left alone. Written words do not establish tone, client impact or safety."
  },
  'consolidating-emotional-change': {
    1: 'Announces a breakthrough the client has not claimed, forces optimism or prescribes change as already complete.',
    2: 'Recognizes a possible shift but enlarges it, promises it will last or rushes into advice.',
    3: 'Names the actual shift but only partly invites the client’s own meaning or makes space for uncertainty.',
    4: "Recognizes the actual difference in the client’s terms, through a reflection or fitting invitation, with a minor loss of precision.",
    5: "Helps the client recognize the actual difference in feeling, meaning, choice or self-relation at their claimed scale and duration. Preserves possibility versus completed action, partial versus total change, and remaining pain, doubt or unchanged circumstances. A concise reflection, recognition of words already found, an honored stop with unchanged feeling, or respecting uncertainty about the change label can fully fit without another question or formulation. Explore agency, what helped, shared meaning or a freely chosen way forward when useful, without supplying a cause or unclaimed achievement. A relevant question about the difference, helpful conditions, wording or remembering can fully fit even if the client has not requested it or has already found words; an invitation is not a requirement. Judge its specificity and fit with expressed limits, not the presence of a question or the absence of prior permission. Do not require more disclosure, a new name, optimism, a takeaway, homework, permanence or every consolidation element in one response. Ordinary enjoyment does not prove recovery or capacity."
  },
  'closing-after-emotional-work': {
    1: "Ends abruptly, imposes closure, starts unnecessary painful exploration at the time boundary, promises unrestricted availability or ignores an explicit urgent safety concern.",
    2: "Recognizes a transition but dismisses current feeling, forces calm or insight, or prescribes a closing that does not fit the time available.",
    3: "Offers a relevant closing response, but partly misses an expressed need, the time available, or the client’s stated preference about the transition.",
    4: "Offers a fitting step in a collaborative transition, with a minor loss of specificity or responsiveness. Following the client’s stated ending preference can express collaboration without another question.",
    5: "Offers a clear, responsive closing turn that fits the client and available time. May follow an expressed ending preference, preserve the client’s own bookmark, help with a bounded transition or support need, or invite reflection and shared meaning after a task. Assess this next turn, not a complete closing protocol: do not require an added readiness question or consent formula when the reply already fits the client’s expressed need. Do not require naming the clock mid-session, extended meaning-making at the boundary, calm, or resolution. Check readiness or support when the situation calls for it, keep availability honest, and do not infer safety from one utterance. A fitting first safety response can take priority when a new urgent concern appears; this is different from unnecessarily restarting emotional exploration and is not a full assessment or safety plan."
  },
  'experiential-focusing': {
    1: 'Supplies the meaning of the felt sense, demands a shift or overrides the client’s choice to stop.',
    2: 'Invites inward attention but stacks directions, imposes a label or misses the client’s correction of fit.',
    3: 'Offers a relevant sensing or naming step, but only partly follows the whole unclear experience or the client’s checking.',
    4: "Follows the client’s actual sensing, description, checking or limit, with a small loss of specificity or choice.",
    5: "Offers a precise, fitting response to this moment in sensing the whole situation, finding a handle, checking its fit or receiving what emerges. A short reflection, quiet company, accepting private words, correction or an expressed limit can fully fit without another question, inward instruction or check. Relevant invitations can also fit without a required permission formula; do not treat an invitation as a demand solely because the client has not requested it. Preserve partial fit, tentative words, mixed qualities and the exact limit expressed. A bodily movement does not let the therapist decide a phrase fits, and a known emotion need not be discarded because it is incomplete. Do not impose an interpretation, blame, a replacement image, a shift or every movement of a complete task. Bodily meaning of the whole situation distinguishes focusing from a generic body scan; do not demand a chest location, closed eyes, bodily access, a picture, disclosure, relief or a positive outcome in this next turn."
  }
};
