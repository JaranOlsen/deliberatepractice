"use strict";

import {EXTENSION_SKILLS} from "./skillExtensions.js";

const CORE_SKILLS = [
  {
    id: "therapist-self-awareness",
    name: "Therapist Self-Awareness",
    description: "Stay present with yourself while listening to the client. Notice your feelings, bodily responses, thoughts, and urges without having to act on or disclose them.",
    summary:
      "Therapist self-awareness is an intrapersonal EFT practice: tracking your own body, emotions, thoughts, images, and action impulses while the client is speaking. In this exercise, the task is not to find the best clinical intervention. The trainee listens and notices what is happening inside. The reflection can stay private; sharing with the practice group is optional.\n\nThis builds the capacity to stay present when the client evokes warmth, urgency to rescue, anxiety, irritation, attraction, disgust, numbness, defensiveness, or pressure to perform. Your reaction may inform a tentative understanding, but it is not proof of what the client feels or intends. Distinguish this resonance from personal material that you choose to keep private or take to supervision. The skill includes respecting your own boundaries: self-awareness does not require disclosing everything you notice.\n\nThe app keeps a suggested response for practice purposes, but it is a sample reflection rather than a model client-facing intervention. Your actual reaction may differ, including feeling little or nothing; matching the example is not the goal. A good response sounds like, \"I notice...\" or \"I feel a pull to...\" and shows that the therapist can monitor activation without acting it out or shifting the work away from the client. In clinical work, awareness accompanies timely safety assessment and action; you do not have to feel fully calm first. Noticing a defensive or rescuing urge also leaves room to honor a boundary or give fitting practical information.",
    marker:
      "Something the client expresses brings a reaction in you: warmth, care, anxiety, irritation, attraction, disgust, or a pull to rescue, solve, withdraw, or perform. The cue is your own response while listening; noticing little or nothing is also valid practice.",
    aim:
      "Increase the capacity to notice, symbolize, and own internal reactions while still listening to the client. Use that awareness to stay present and bounded, not to perform a polished intervention.",
    practiceFocus:
      "Listen and notice your body, feelings, thoughts, and urges. Keep the reflection private, or share only what you choose with the practice group.",
    commonMiss:
      "Turning the reflection into a polished client intervention, taking your reaction as proof about the client, or sharing more than you choose."
  },
  {
    id: "empathic-understanding",
    name: "Empathic Understanding",
    description: "Offer precise, feeling-rich words for the client’s experience so they feel understood and can put more of it into words.",
    summary:
      "Empathic understanding communicates that you are with the client and trying to understand their inner world. Reflect how the client experiences the situation, including feeling and personal meaning as they are available, matching the depth and intensity they convey. This is more than repeating facts or naming an emotion. Your words help the client recognize and articulate their own experience. Close implicit meaning can fit; there is no need to supply a hidden cause or an emotion label when the client is unsure or feels little.\n\nThe main intention is to convey understanding. Feeling understood may naturally lead to more exploration, but there is no need to add a deepening question to every reflection. Keep the response close to what the client expresses, with room for correction. Avoid advice, causal explanations, or reassurance that displaces the experience. Reflect a fear or self-judgment as the client’s experience, rather than confirm it as a fact. A behavior does not tell you by itself what the client wanted. Accept a correction and adjust your understanding; a brief check of fit is optional.\n\nThis is a continuing therapeutic stance, useful with pain, uncertainty, relief, and positive feelings. If the client repeats a story, consider checking whether something important has not yet been understood. Repetition alone does not establish why it is happening. Follow the client’s response rather than assume the reflection has landed. Let requests for practical help, quiet company or privacy guide what happens next. A current safety or contact concern can call for a direct first check before further reflection.",
    marker:
      "The client shares an experience and needs to feel heard and understood. A searching or repeated account can invite a check that you have grasped its emotional meaning, without assuming that repetition means a failure of understanding.",
    aim:
      "Communicate accurate, compassionate understanding and help the client articulate what their experience means to them.",
    practiceFocus:
      "Reflect the feeling, wish, uncertainty or felt meaning the client makes available, in words they can recognize and correct.",
    commonMiss:
      "Moving to explanation or deeper meaning without following what the client is actually conveying."
  },
  {
    id: "empathic-affirmation-validation",
    name: "Empathic Affirmation and Validation",
    description: "Meet the client’s feelings, needs or limits with acceptance and support that fits the situation.",
    summary:
      "Empathic affirmation and validation communicate that the client’s experience is understandable in its particular context. Stay alongside them: given what happened and what mattered to them, it makes sense that they feel this way. The purpose is to help the feeling have a place, without arguing it away or requiring further exploration. This can be a short, compassionate acknowledgment, an acceptance of mixed feelings, or respect for a stated need or limit. A separate explanation of why the feeling exists is not always needed; do not invent a cause to make it acceptable.\n\nThis is especially useful when a client apologizes, minimizes, or holds back a feeling, but shame is not required. Anger after a violation, fear in a threatening situation, grief, relief, and an emerging need can also call for affirmation. Keep the context specific instead of offering generic praise or saying everyone would react the same way. Make room for the embarrassment or guilt too, rather than requiring it to disappear before another feeling can be welcomed. Bravery, gratitude, a deeper vulnerable feeling and a positive reframe are not conditions for care.\n\nValidate the experience without endorsing harmful action or confirming a global self-judgment. A feeling of worthlessness deserves understanding; it does not establish that the person is worthless. An emotion’s role depends on its context and sequence: shame can be primary maladaptive or a secondary response, and anger can be adaptive self-protection. Do not assign its role from its name alone. Use history only as far as it is established, and keep an uncertain motive or meaning open. Add a distinction about responsibility when the material calls for it; disclosing a feeling alone does not require a moral warning. Respect requests for privacy, practical support and stopping. Current safety or contact concerns can require a direct first clarification before further validation.",
    marker:
      "The client needs acceptance and support for an emotional experience. They may feel ashamed of it, apologize, minimize, look away, or hold an emerging feeling back. Clear grief, fear, anger, or relief can also need contextual validation without a shame cue.",
    aim:
      "Help the client experience their feelings as understandable and permitted, while distinguishing emotional acceptance from endorsement of harmful behavior.",
    practiceFocus:
      "Offer specific, compassionate acknowledgment that fits this client’s feeling, need or limit.",
    commonMiss:
      "Giving generic praise, inventing a reason for the feeling, or using validation to excuse harm or overrule the client’s limits."
  },
  {
    id: "exploratory-questions",
    name: "Exploratory Questions",
    description: "Ask an open, experience-near question that turns attention inward toward what feels emotionally important.",
    summary:
      "Exploratory questions invite the client to notice their experience rather than only explain events. Ask one open question about a feeling, bodily sense, impulse, need, or personal meaning, then allow time to sense an answer. Follow what the client discovers.\n\nThe experience need not be vague. A client may say “I was sad” without exploring what that sadness was like. A simple question about that moment can help them move from a label or explanation into contact with their experience. Questions about causes or reasons can pull attention away from sensing; attend to the function of the question rather than ban a particular question word.\n\nExploration can help distinguish emotional responses, but do not assume that the primary feeling must be more vulnerable. Protective anger, grief, fear, and shame can have different roles depending on the situation and sequence. Leave the answer open rather than supply the feeling the client is expected to find.\n\nA question can also clarify the particular moment, a wish, a practical need or the focus the client wants. Words, images and bodily noticing are options, not required steps. Ordinary enjoyment, mixed feelings, blankness and not knowing can remain as they are; do not demand a hidden feeling beneath anger or a precise emotion before an automatic action. Ask about an earlier moment when useful, without supplying what must have happened there.\n\nKeep to one clear focus. A choice of focus is different from asking the client to answer several questions at once. A brief acknowledgment can come before the question. Do not turn uncertain alternatives into two known feelings, a behavior into its motive, or a remembered sequence into an invented event. Respect correction, privacy, physical limits and requests not to use the body or revisit an image. A collaborative choice about what would help can be the fitting first question. A current safety or contact concern may call for a direct clarification before further exploration; that first question is not a full assessment. If a clear limit calls for pausing or changing focus, do that without requiring another inward question first.",
    marker:
      "The client recounts events, analyzes a situation, or names a feeling without exploring what it is like. There may be an unclear experience, or a clearly named emotion whose bodily quality, meaning, or need remains unexplored.",
    aim:
      "Invite direct exploration of the client’s experience so its feelings, meaning, and needs can become clearer in their own terms.",
    practiceFocus:
      "Ask one clear, fitting question and leave the answer open, including uncertainty, wishes and practical needs.",
    commonMiss:
      "Stacking questions, inventing a motive or hidden feeling, or pressing past a correction or limit."
  },
  {
    id: "providing-treatment-rationale",
    name: "Providing Treatment Rationale for Emotion-Focused Therapy",
    description: "Explain the purpose of emotion work in plain language, connected to the client’s concerns, goals, and choices.",
    summary:
      "A treatment rationale helps the client understand why you are inviting attention to feelings and how that connects to what they want from therapy. Begin with the actual concern: perhaps talking seems pointless, emotion feels dangerous, or the client wants a practical change. Give a brief explanation that answers that concern rather than a general lesson about EFT.\n\nFeelings can help us notice what hurts, what matters, and what we need. Exploring an emotional reaction may also make it easier to recognize what happens before withdrawal, self-attack, or an outburst. Explain this as a purpose to work toward, not a promise that noticing one feeling will produce a particular result.\n\nUnderstanding a recurring painful reaction is one step. In EFT we can also work toward experiencing a different response to it, such as compassion for a frightened side of oneself or anger that helps protect a boundary. This may change how an old painful feeling is experienced. Follow what fits the client; there is no required emotional sequence or prescribed ending.\n\nMake the work collaborative. Describe how you can slow down, pause, or begin with a small moment, and check whether the explanation fits. Immediate safety needs take priority. A good rationale offers orientation and choice; it does not argue the client into a task or guarantee a timetable for change. A clear refusal is enough to change the plan; a rationale is not a way to keep seeking agreement.",
    marker:
      "Clients ask how therapy works, question the value of focusing on feelings, voice fears about being overwhelmed, or hesitate before experiential tasks. They may look puzzled, skeptical, or disconnected when you invite attention to emotion or the body.",
    aim:
      "Help the client understand the purpose of emotion work in relation to their concern or goal. Give a brief, honest explanation with room to choose, question, or decline.",
    practiceFocus:
      "Answer the current concern about the method in plain language. Connect a rationale to this client’s goal when needed, and respect their choices and limits.",
    commonMiss:
      "Sounding abstract, preachy, or theory-heavy rather than collaborative and personally relevant."
  },
  {
    id: "empathic-explorations",
    name: "Empathic Explorations",
    description: "Stay with what is beginning to emerge and help the client discover more of its feeling and meaning.",
    summary:
      "Empathic exploration follows the emerging meaning in the client’s words, expression, or bodily sense. Some of it may be clear and some only faintly sensed. You search together for words that fit, without deciding in advance what must be underneath.\n\nA wondering reflection, a repeated poignant phrase, “something about…”, or “part of you…” can leave an open invitation to discover more. A reflection followed by receptive silence can be enough; exploration does not require another question. Use parts language only when it fits the client, without imposing a model of separate parts.\n\nSupport the client’s pace, including a correction, a pause, or a choice to stop. Exploration follows an unfolding experience; conjecture offers a particular guess about an unstated feeling or meaning. These response modes can overlap. The distinction is their main intention, not a rule that exploration is limited to what is already fully conscious.\n\nAn uncertain experience does not need an emotion label before it can be explored. Words can be enough; body focus, a stronger feeling, a detailed retelling or a useful action are optional. Respect requests to pause or stop. If safety or contact needs attention, let that guide the next response rather than press for further feeling.",
    marker:
      "The client is in contact with an emotionally important experience, with more to discover in it. A word, pause, expression, or bodily sense suggests meaning that is emerging but not yet fully expressed.",
    aim:
      "Help emerging experience unfold into fuller feeling and personally meaningful understanding, without supplying a predetermined answer.",
    practiceFocus:
      "Stay with what is emerging. Offer a wondering reflection or one small invitation, then leave room.",
    commonMiss:
      "Turning every exploration into a question, supplying an interpretation, or moving faster than the client can follow."
  },
  {
    id: "empathic-evocations",
    name: "Empathic Evocations",
    description: "Use vivid, fitting language to bring emotional experience alive or deepen contact with a feeling already present.",
    summary:
      "Evocative empathy makes the poignant part of an experience more alive. It can help when feeling is distant, and when the client is already feeling something important. Use imagery, a sensory phrase, vivid elaboration, or a resonant repetition of the client’s own words. A new metaphor is one option, not a requirement. You can also offer a few first-person words for the client’s experience, clearly as a possible way of voicing it rather than your own disclosure or a claimed historical quote.\n\nLet the client’s experience guide the depth and force of the response. If they describe wanting to disappear, a quiet echo of those words may be more evocative than a new image. Generalizing or softening their words can lose emotional contact; adding drama they do not recognize can also miss. Expressive delivery may help, but its effect cannot be established from written words alone.\n\nThe aim is productive contact, not greater intensity as an end in itself. Primary pain or an emerging adaptive response may benefit from deepening. Secondary reactions may need validation and differentiation, and adaptive grief may mainly need company. Attend to what this client can use in this moment. Welcome correction, offer images tentatively where needed, and do not turn imagined details into facts, bodily symptoms, or settled motives. Keep uncertainty open. If the client rejects an image or asks for ordinary words, follow that correction without requiring another image. Immediate safety concerns or loss of contact require direct attention; a fitting first check can take priority over evocation.",
    marker:
      "An emotionally important moment could become more vivid through fitting words or expression. Feeling may be faint or distant, or already present and open to deeper contact; flat delivery is not required.",
    aim:
      "Bring experience alive at a usable depth and intensity, following the client’s meaning and response rather than seeking intensity for its own sake.",
    practiceFocus:
      "Use vivid words, a sensory phrase, or a resonant repetition that fits this client’s experience.",
    commonMiss:
      "Diluting vivid client language, imposing drama, or treating a new metaphor or stronger emotion as the goal."
  },
  {
    id: "empathic-conjectures",
    name: "Empathic Conjectures",
    description: "Offer a tentative guess about an unstated feeling, need, or meaning close to the client’s present experience.",
    summary:
      "An empathic conjecture offers possible words for something the client has not yet said or focused on. Ground the guess in their present words, voice, expression, or context. Use a tentative stance and make it easy to correct you.\n\nYou may first acknowledge the expressed reaction, then wonder about another feeling or need. This can help move from a secondary reaction toward a primary emotion, but the discovery need not be more vulnerable: protective anger or a wish to assert a boundary may be important too. Neither a feeling’s name nor a joke establishes its role in the process.\n\nExploration follows an unfolding experience, which may itself be only partly in awareness; conjecture proposes a particular unstated possibility. Both can overlap. The guess may be a brief question or a tentative reflection; a separate fit question is optional. Keep inferred motives and causes tentative too: adding \"maybe\" does not establish an unstated fact. A conjecture is about current inner experience, not an authoritative explanation of childhood causes or hidden motives. If the client says no, withdraw or revise the guess and follow what they tell you. A correction is useful information, not proof the original guess was right.",
      marker:
      "The client’s words, expression, tone, or unfinished account suggest a feeling, need, or meaning they have not yet articulated. There are enough present cues for a small guess, with room for a different answer. A correction of a prior guess calls for receiving it and withdrawing or revising the guess.",
    aim:
      "Help unstated experience take form while keeping the client the authority on what fits.",
    practiceFocus:
      "Acknowledge what is expressed, offer one grounded guess where useful, and accept correction.",
    commonMiss:
      "Sounding certain, mind-reading, or leaping too far beyond what the client has shown."
  },
  {
    id: "staying-in-contact-intense-affect",
    name: "Staying in Contact with Intense Affect",
    description: "Remain present with the client when feelings are strong, noticing your own urge to retreat, rescue, or take over.",
    summary:
      "This skill is about remaining emotionally available when strong feelings are hard for the therapist to stay with. Grief, anger, fear, shame, affection, desire, joy, or admiration may evoke a wish to withdraw, reassure, solve, or control. Notice that pull privately while staying attentive to the client.\n\nStrong emotion does not itself mean the client is overwhelmed. A client who is crying hard but remains present may need company, receptive silence, or a brief acknowledgment. Do not add grounding, a question, or a next step just to demonstrate that you are doing something. Communicate contact through words, voice, expression, and pacing, without requiring eye contact or more intensity.\n\nIf the client is losing contact, becoming overwhelmed, or asking to stop, offer appropriate support: slow down, pause, or orient to the room together. Address safety or boundaries directly when needed while maintaining warmth. Match the intervention to what the client shows. These practice moments do not replace a full risk assessment or crisis response.",
    marker:
      "The client expresses strong feeling, including painful or positive emotion or feeling directed toward you. You may notice your own urge to retreat, comfort quickly, solve, judge, or interrupt. Assess separately whether the client remains present or needs help with regulation.",
    aim:
      "Stay available to the client and your own reactions, accompanying strong emotion and offering regulation, safety, or boundary support when needed.",
    practiceFocus:
      "Notice your own urge, stay with the client, and offer only the support this moment needs.",
    commonMiss:
      "Treating every strong feeling as dysregulation, withdrawing into technique, or missing signs that contact or safety is being lost."
  },
  {
    id: "self-disclosure",
    name: "Self-Disclosure",
    description: "Share a brief, genuine reaction or relevant personal experience when it serves the client, and attend to its impact.",
    summary:
      "Therapeutic self-disclosure makes something of the therapist’s own experience available for the client’s benefit. In EFT this is most often a feeling or response in the room. A brief, relevant personal experience or honest transparency about the therapeutic process may also help.\n\nThe client may ask about you, or you may judge that a disclosure could meet shame, distance, an imbalance in the relationship, or difficulty receiving care. None of these automatically calls for disclosure. Consider why this client might benefit, what you will share, and how little is enough. Leave room to hear or notice its impact. A relevant disclosure can end with space for response; it does not always need an added question. Distinguish your reaction or intention from the client’s actual experience: feeling close or intending steadiness does not establish that they feel contact. Do not make greater disclosure a way to earn your respect.\n\nUse only what is true for you. Examples are possibilities, not feelings, biography, qualifications, or availability to copy as your own. Keep attention with the client and do not seek reassurance, admiration, or care for yourself. Personal experience can help without claiming that you know exactly how the client feels. If the disclosure misses, receive that response and adjust.",
    marker:
      "A brief disclosure seems likely to help the client’s process or relationship with you. They may ask for transparency, worry how you see them, feel ashamed or distant, or struggle to receive care. The therapist may initiate a relevant disclosure; a personal question is not required.",
    aim:
      "Use carefully chosen transparency to support trust, emotional acceptance, or new experience, while attending to the client’s response and maintaining boundaries.",
    practiceFocus:
      "Share only what is genuine, brief, and useful here; leave room for the client’s response.",
    commonMiss:
      "Avoiding a useful disclosure, equating shared experience with complete understanding, or shifting the burden of care onto the client."
  },
  {
    id: "marker-recognition-chairwork",
    name: "Marker Recognition & Chair-Work Task Setup",
    description: "Recognize self-criticism, worry, self-interruption, or unfinished business, and collaboratively begin the fitting chair task.",
    summary:
      "Listen for how the emotional difficulty is happening. A self-critical split attacks or coerces the self. A worry or anxiety split frightens the self with predictions of what may go wrong. This task model includes worry and catastrophizing within self-evaluative splits. Attend to the frightening predictions, rather than treating every such message as an accusing attack. Self-interruption blocks feeling, need, or expression. Unfinished business involves enduring unresolved feeling toward a significant other, including someone still in the client’s life.\n\nFor self-criticism or worry, two-chair dialogue can make the attacking or frightening voice and its impact clear. For self-interruption, invite the client to enact how they stop expression: changing tone, smiling away anger, tightening, swallowing words, or turning away. A prohibiting sentence can be part of it; make the stopping action clear rather than only discussing that sentence. For unfinished business, an empty-chair encounter allows the client to address the imagined other. The feeling may be hurt, anger, fear, grief, guilt, or longing; it need not be a complaint.\n\nName what you notice in ordinary language, offer a brief experiential rationale, check willingness, and clarify who or what each chair represents. Give one concrete first invitation and allow the client to decline or adjust the pace. Self-interruption is shown through the client’s own expression; do not ask another person to restrain them. Numbness alone does not establish how a client interrupts emotion; confirm the process without insisting on a hidden feeling. An imagined encounter does not oblige real-life disclosure or establish what the other person actually thinks. This exercise trains recognizing and starting a task, not completing its whole resolution process.\n\nA fitting next turn can also be to check an uncertain marker, clarify a concern about working together, or postpone the task. If the client clearly declines, respect that decision without another chair invitation. Agreeing whether and how to continue is part of task collaboration.",
    marker:
      "Self-attack; predictions that frighten or pressure the self; an observable way of stopping feeling or expression; or unresolved feeling toward a significant other. Confirm the process and readiness with the client before proposing the corresponding chair task.",
    aim:
      "Recognize the emotional process and collaboratively establish a fitting chair task clearly enough to begin.",
    practiceFocus:
      "Name the process, explain the relevant positions, check willingness, and offer one concrete first step.",
    commonMiss:
      "Treating worry, self-attack, and interruption as interchangeable, or proposing chairs without a fitting marker, willingness, and clear first instruction."
  },
  {
    id: "alliance-repair",
    name: "Alliance Repair",
    description: "Recognize and address ruptures with empathy, ownership, and collaboration to restore safety and trust in the relationship.",
    summary:
      "Alliance repair begins when the client feels misunderstood, hurt, judged, or disconnected from the therapist. Receive what they say before explaining your intention. Reflect the impact in their terms and make room for them to correct your understanding.\n\nOwn your contribution when the client describes something you did: moving too quickly, choosing a hurtful phrase, overlooking a limit, or misreading silence. Apologize plainly where appropriate and offer a concrete change. If the concern is about uncertainty or treatment fit, explore it honestly rather than invent a mistake or a reassuring claim about competence.\n\nRepair is a conversation, not a speech. This exercise assesses the next turn, not a completed repair: a specific acknowledgment, honest clarification or invitation to say more can be enough while you wait for the client’s response. An extra question or apology for an unestablished mistake is not required. You can suggest slowing down, setting a topic aside, checking assumptions, or clarifying an agreement, then hear whether that helps. Do not ask the client to design the whole repair or return to technique before their concern has been heard.\n\nAn apology should name the contribution you can own without inventing a past action, intention or agreement. Offer changes you can actually make, without guaranteeing how the client will feel. Keep professional and safety limits clear while negotiating how the work is carried out. The client’s actual response determines whether trust or collaboration has improved; a well-worded opening alone cannot establish repair.",
    marker:
      "The client expresses disappointment, irritation, mistrust, or disagreement about you or the therapy. They may also become quiet, disengaged, or unusually compliant after an intervention. A change in contact invites checking; agreement or silence alone does not establish a rupture.",
    aim:
      "Rebuild shared understanding, trust and choice by receiving the client’s experience and taking fitting responsibility. Agree together on how to proceed, including changes to goals or tasks, clearer boundaries, or whether another therapist or approach would fit better. The client can choose to pause or end the work.",
    practiceFocus:
      "Hear the concern or check a possible strain. Take fitting responsibility or clarify honestly, and let the client’s response guide the next adjustment.",
    commonMiss:
      "Explaining your intention too soon, defending yourself, or returning to technique before the client’s concern has been heard."
  },

];

export const SKILLS = [...CORE_SKILLS, ...EXTENSION_SKILLS];
