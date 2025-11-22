import { Question, ResultCategory, CognitivePattern } from './types';

export const QUIZ_QUESTIONS: Question[] = [
  {
    text: 'You send an important email to your manager. Several hours pass, and you see they have been online, but you have not received a reply. What is your most likely initial thought?',
    options: [
      { text: "I must have said something wrong; they are probably upset with my work.", pattern: CognitivePattern.InterpretationBias, score: 3 },
      { text: "They are likely busy with other tasks and will reply when they have a moment.", pattern: CognitivePattern.Adaptive, score: 0 },
      { text: "This is a sign of disrespect; they are ignoring me on purpose.", pattern: CognitivePattern.Personalization, score: 2 },
      { text: "I'll wait for their response; it's hard to know why they haven't replied yet.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 1 },
    ],
  },
  {
    text: 'You have a major presentation in one week. As you begin to think about it, you feel a surge of anxiety. Which statement best describes your internal experience?',
    options: [
      { text: "This is going to be a complete disaster. I'll forget everything and humiliate myself.", pattern: CognitivePattern.Catastrophizing, score: 3 },
      { text: "Oh no, I'm starting to worry. I won't be able to stop this feeling all week, and it's going to ruin my preparation.", pattern: CognitivePattern.NegativeMetacognition, score: 2 },
      { text: "I really should be more confident about this by now. It's pathetic that I still get so nervous.", pattern: CognitivePattern.ShouldStatements, score: 1 },
      { text: "I feel nervous, which is normal. I need to break down the preparation into smaller steps.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You are invited to a social gathering where you won\'t know many people. What is your primary concern?',
    options: [
      { text: "I'll probably say something awkward and make a fool of myself.", pattern: CognitivePattern.Catastrophizing, score: 3 },
      { text: "I won't know what to say and everyone will think I'm boring.", pattern: CognitivePattern.InterpretationBias, score: 2 },
      { text: "It might be a good opportunity to meet new people, even if I feel a bit anxious.", pattern: CognitivePattern.Adaptive, score: 0 },
      { text: "I need to know exactly who will be there before I can decide if I should go.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 1 },
    ],
  },
  {
    text: 'You receive feedback on a project that is mostly positive, but includes one minor criticism. What do you focus on?',
    options: [
      { text: "The one piece of criticism. It probably means the whole project was a failure.", pattern: CognitivePattern.Catastrophizing, score: 3 },
      { text: "The criticism proves I'm not good enough for this role.", pattern: CognitivePattern.Personalization, score: 2 },
      { text: "I feel anxious about the criticism and I can't stop thinking about it.", pattern: CognitivePattern.NegativeMetacognition, score: 1 },
      { text: "The positive feedback is great, and the criticism is a helpful point for improvement.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'Your friend, who is usually very responsive, doesn\'t reply to your text for a whole day. You think:',
    options: [
      { text: "I must have offended them. Our friendship is probably over.", pattern: CognitivePattern.Catastrophizing, score: 3 },
      { text: "They are definitely upset with me for something I did.", pattern: CognitivePattern.Personalization, score: 2 },
      { text: "I can't stand not knowing if they are okay or mad at me. The uncertainty is killing me.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 1 },
      { text: "They're probably just swamped with work. I'll hear from them eventually.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You are about to start a new task you\'ve never done before. Your first thought is:',
    options: [
      { text: "I am definitely going to fail this. There's no way I can do it.", pattern: CognitivePattern.Catastrophizing, score: 3 },
      { text: "I should already know how to do this. It's embarrassing that I don't.", pattern: CognitivePattern.ShouldStatements, score: 2 },
      { text: "What if I can't figure it out? The uncertainty of the outcome is very stressful.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 1 },
      { text: "This is a new challenge. I'll take it one step at a time and it's okay to ask for help.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'When you feel anxious, what is your typical thought about the anxiety itself?',
    options: [
      { text: "This feeling of anxiety is unbearable and harmful. It might make me lose control.", pattern: CognitivePattern.NegativeMetacognition, score: 3 },
      { text: "I shouldn't be feeling anxious. I need to be stronger.", pattern: CognitivePattern.ShouldStatements, score: 2 },
      { text: "My anxiety is a part of me and I can't do anything about it.", pattern: CognitivePattern.Personalization, score: 1 },
      { text: "This is a temporary feeling. I can use my coping strategies to manage it.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'A colleague gives a presentation and seems a bit nervous. You think:',
    options: [
      { text: "They probably think everyone is judging them, just like I would.", pattern: CognitivePattern.InterpretationBias, score: 2 },
      { text: "Public speaking is tough. It takes courage to get up there.", pattern: CognitivePattern.Adaptive, score: 0 },
      { text: "If they are this nervous, the presentation is probably not going to be good.", pattern: CognitivePattern.Catastrophizing, score: 1 },
      { text: "I feel anxious for them. This whole situation is uncomfortable.", pattern: CognitivePattern.Personalization, score: 3 },
    ],
  },
  {
    text: 'You make a small, easily correctable mistake at work. Your first thought is:',
    options: [
        { text: "This is it, they're going to fire me for being incompetent.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "Now everyone will know I'm a fraud and don't deserve this job.", pattern: CognitivePattern.Personalization, score: 2 },
        { text: "I should never have made that mistake. I'm so stupid.", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "Oops, a mistake. I'll correct it and double-check my work next time.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You\'re waiting for important test results (e.g., medical, academic). How do you feel?',
    options: [
        { text: "The uncertainty is agonizing. I can't focus on anything else until I know.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 3 },
        { text: "I'm sure it's bad news. I'm mentally preparing for the worst-case scenario.", pattern: CognitivePattern.Catastrophizing, score: 2 },
        { text: "If the results are bad, it's my fault. I should have worked harder.", pattern: CognitivePattern.Personalization, score: 1 },
        { text: "It's out of my hands now. Worrying won't change it, so I'll deal with the results when they arrive.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'A friend seems quiet and withdrawn during your conversation. You assume:',
    options: [
        { text: "They are angry with me. I must have said something to upset them.", pattern: CognitivePattern.InterpretationBias, score: 3 },
        { text: "I'm boring them. I'm just not an interesting person to talk to.", pattern: CognitivePattern.Personalization, score: 2 },
        { text: "I should be able to cheer them up. I'm failing as a friend.", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "They might be having a tough day. I'll ask if they're okay.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You are feeling overwhelmed with your to-do list. Your internal monologue is:',
    options: [
        { text: "I'll never get all this done. It's a total disaster.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "I can't handle this stress. My anxiety is taking over and I'm going to break down.", pattern: CognitivePattern.NegativeMetacognition, score: 2 },
        { text: "A competent person would manage this easily. I shouldn't be so disorganized.", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "This is a lot, but I can prioritize. What's the most important first step?", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You hear a sudden, unexplained noise in your home at night. You think:',
    options: [
        { text: "It's definitely an intruder. My life is in danger.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "Why is this happening to me? I can't feel safe anywhere.", pattern: CognitivePattern.Personalization, score: 2 },
        { text: "I can't rest until I know for sure what that was. The not-knowing is terrifying.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 1 },
        { text: "It's probably just the house settling or the wind. I'll listen for a moment.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You\'re scrolling through social media and see posts about friends\' achievements. You feel:',
    options: [
        { text: "My life is pathetic in comparison. I've accomplished nothing.", pattern: CognitivePattern.Personalization, score: 3 },
        { text: "They are all so much happier and more successful. I'll never be on their level.", pattern: CognitivePattern.Catastrophizing, score: 2 },
        { text: "I should be doing more with my life. What am I doing wrong?", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "Good for them! It's nice to see what my friends are up to.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'Your boss gives you a compliment on your work in front of others. You think:',
    options: [
        { text: "They're just being nice. They don't really mean it.", pattern: CognitivePattern.InterpretationBias, score: 3 },
        { text: "Oh no, now everyone will have higher expectations, and I'll definitely disappoint them later.", pattern: CognitivePattern.Catastrophizing, score: 2 },
        { text: "They must have mistaken my work for someone else's.", pattern: CognitivePattern.Personalization, score: 1 },
        { text: "That feels good. I'm glad my hard work was noticed.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You are running a few minutes late to meet a friend. You think:',
    options: [
        { text: "They're going to be furious and it will ruin the whole day.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "I'm such an inconsiderate person. I can't do anything right.", pattern: CognitivePattern.Personalization, score: 2 },
        { text: "I should have managed my time better. This is completely my fault.", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "I'll send a quick text to let them know I'm running a little late.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You have a minor physical symptom, like a headache. You worry:',
    options: [
        { text: "This is probably a sign of a rare, fatal disease.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "This worry about my health is going to consume me and I won't be able to stop it.", pattern: CognitivePattern.NegativeMetacognition, score: 2 },
        { text: "Why does my body always betray me? I'm so fragile.", pattern: CognitivePattern.Personalization, score: 1 },
        { text: "It's probably just stress or dehydration. I'll rest and drink some water.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You\'re planning a vacation, but some details are not yet finalized. How do you feel?',
    options: [
        { text: "I can't relax until every single detail is planned. What if something goes wrong?", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 3 },
        { text: "The trip is probably going to be a disaster because of these loose ends.", pattern: CognitivePattern.Catastrophizing, score: 2 },
        { text: "A perfect vacation should have a perfect plan. I'm failing at this.", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "It's okay if some things are spontaneous. We'll figure it out as we go.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You overhear a group of coworkers laughing as you walk by. You think:',
    options: [
        { text: "They are definitely laughing at me.", pattern: CognitivePattern.InterpretationBias, score: 3 },
        { text: "I must look ridiculous today. What's wrong with my clothes or hair?", pattern: CognitivePattern.Personalization, score: 2 },
        { text: "I should be more likable so people include me in their jokes.", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "They seem to be having a good time.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'A store cashier is rude to you for no apparent reason. You feel:',
    options: [
        { text: "This ruins my whole day. Why are people so horrible?", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "It must be me. I probably did something to annoy them.", pattern: CognitivePattern.Personalization, score: 2 },
        { text: "People should always be polite. This is unacceptable.", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "They might just be having a bad day. It's not about me.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You have to make a decision between two good options. You are feeling:',
    options: [
        { text: "What if I choose the wrong one? It could ruin everything.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "I'm so worried about making this decision that I can't think straight. This anxiety is paralyzing.", pattern: CognitivePattern.NegativeMetacognition, score: 2 },
        { text: "I can't handle the uncertainty of which path is 'correct'. I need a guarantee.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 1 },
        { text: "This is a great position to be in. I'll list the pros and cons and trust my judgment.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You\'re trying a new hobby and you\'re not good at it immediately. You think:',
    options: [
        { text: "I'm completely hopeless at this. I should just quit now.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "Everyone else is probably better at this than I am. I'm just not talented.", pattern: CognitivePattern.Personalization, score: 2 },
        { text: "I should be able to pick this up faster. I'm so slow.", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "Learning something new takes time and practice. It's okay to be a beginner.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'Your partner wants to discuss "something important" later. Your mind goes to:',
    options: [
        { text: "They're going to break up with me. This is the end.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "I can't bear waiting to find out what it is. The suspense is unbearable.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 2 },
        { text: "What did I do wrong now? It must be my fault.", pattern: CognitivePattern.Personalization, score: 1 },
        { text: "Okay, I'll be available to talk later. I hope everything is alright.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'When you think about your future, you primarily feel:',
    options: [
        { text: "Overwhelmed by all the terrible things that could happen.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "Anxious because it's so unknown and I can't control it.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 2 },
        { text: "Worried that I'll never achieve my goals or be happy.", pattern: CognitivePattern.NegativeMetacognition, score: 1 },
        { text: "Hopeful and curious, with an understanding that there will be ups and downs.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'A project you are managing is going unusually smoothly. You think:',
    options: [
        { text: "Something is bound to go terribly wrong soon. This is too good to be true.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "I can't relax and enjoy this. I'm just waiting for the other shoe to drop.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 2 },
        { text: "The worry that it will fall apart is preventing me from focusing.", pattern: CognitivePattern.NegativeMetacognition, score: 1 },
        { text: "Great! The team's hard work is paying off. Let's keep up the momentum.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'Reflecting on a past conversation, you find yourself:',
    options: [
        { text: "Replaying every single thing I said, convinced I sounded foolish.", pattern: CognitivePattern.NegativeMetacognition, score: 3 },
        { text: "Certain that I misinterpreted their tone and they actually disliked what I said.", pattern: CognitivePattern.InterpretationBias, score: 2 },
        { text: "Blaming myself for the awkward pause that happened at one point.", pattern: CognitivePattern.Personalization, score: 1 },
        { text: "Moving on, recognizing that conversations are rarely 'perfect'.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'The power goes out during a storm. Your immediate reaction is:',
    options: [
        { text: "This is a catastrophe. We'll be without power for days, food will spoil, a nightmare.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "I can't handle this. The darkness and lack of control make me incredibly anxious.", pattern: CognitivePattern.IntoleranceOfUncertainty, score: 2 },
        { text: "I should have been more prepared with flashlights and batteries.", pattern: CognitivePattern.ShouldStatements, score: 1 },
        { text: "Okay, power's out. Time to find some candles and wait for it to come back on.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You have a free evening with no plans. You feel:',
    options: [
        { text: "Anxious because I'm not being productive. I should be doing something useful.", pattern: CognitivePattern.ShouldStatements, score: 3 },
        { text: "Worried that I'm wasting my life if I'm not busy.", pattern: CognitivePattern.NegativeMetacognition, score: 2 },
        { text: "Lonely and convinced it's because no one wants to hang out with me.", pattern: CognitivePattern.Personalization, score: 1 },
        { text: "Happy to have some time to relax and recharge.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'Your team at work successfully completes a difficult project. You think:',
    options: [
        { text: "It was just luck. We'll probably fail the next one.", pattern: CognitivePattern.Catastrophizing, score: 3 },
        { text: "I didn't contribute as much as everyone else. They carried me.", pattern: CognitivePattern.Personalization, score: 2 },
        { text: "My own contribution was probably full of flaws they just didn't notice.", pattern: CognitivePattern.InterpretationBias, score: 1 },
        { text: "We did a great job as a team. I'm proud of what we accomplished.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
  {
    text: 'You are asked for your opinion in a group discussion. You hesitate because:',
    options: [
        { text: "What if I say something stupid and everyone judges me?", pattern: CognitivePattern.InterpretationBias, score: 3 },
        { text: "My opinion isn't as valuable as others'. I should just stay quiet.", pattern: CognitivePattern.Personalization, score: 2 },
        { text: "I feel a surge of panic about speaking up and now I can't think clearly.", pattern: CognitivePattern.NegativeMetacognition, score: 1 },
        { text: "I'll take a moment to formulate my thoughts before I share.", pattern: CognitivePattern.Adaptive, score: 0 },
    ],
  },
];


export const RESULT_CATEGORIES: ResultCategory[] = [
    { 
        level: "Low Tendency", 
        minScore: 0, 
        description: "Your responses suggest you generally use adaptive cognitive patterns.", 
        color: "text-green-500",
        detailedFeedback: "Your score indicates a low tendency for anxiety-related cognitive patterns. You appear to handle stress and uncertainty with a balanced perspective, often choosing adaptive responses. To maintain this well-being, continue cultivating your support networks and practicing self-care."
    },
    { 
        level: "Mild Tendency", 
        minScore: 22, 
        description: "Your responses suggest some tendency towards anxiety-related cognitive patterns.", 
        color: "text-yellow-500",
        detailedFeedback: "Your score indicates a mild tendency towards anxiety-related cognitive patterns. You may occasionally experience self-doubt, worry, or 'should' statements, but these do not seem to dominate your thinking. Awareness is key—noticing these thoughts when they arise can help you gently shift back to a more balanced perspective."
    },
    { 
        level: "Moderate Tendency", 
        minScore: 45, 
        description: "Your responses suggest a moderate tendency towards anxiety-related cognitive patterns.", 
        color: "text-orange-500",
        detailedFeedback: "Your score indicates a moderate tendency towards anxiety-related cognitive patterns. You likely experience frequent periods of worry, catastrophizing, or taking things personally. These patterns can be draining. Consider exploring mindfulness practices or cognitive behavioral strategies to help challenge these automatic thoughts and reduce their impact."
    },
    { 
        level: "High Tendency", 
        minScore: 67, 
        description: "Your responses suggest a high tendency towards anxiety-related cognitive patterns.", 
        color: "text-red-500",
        detailedFeedback: "Your score indicates a high tendency towards anxiety-related cognitive patterns. It's likely that patterns like catastrophizing, personalization, or intolerance of uncertainty are significantly affecting your daily experience. Please remember you are not alone. We strongly encourage speaking with a mental health professional who can offer personalized support and strategies to help you navigate these feelings."
    },
].reverse(); // Reverse to find the first match from highest score