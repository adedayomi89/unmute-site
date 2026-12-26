// All editable copy lives here. Change a string, save, done.
export const SITE = {
  name: "UNMUTE.",
  url: "https://iunmute.netlify.app", // used by the Windows/Android apps to reach downloads and forms
  tagline: "The internet doesn't have to be a cruel place.",
  email: "segun.ogunsunlade@gmail.com",
  founder: "Segun Ogunsunlade",
  linkedin: "https://linkedin.com/in/segunogunsunlade",
  portfolio: "https://segun-ogunsunlade.netlify.app",
  footerLine: "An initiative of Segun Ogunsunlade. Built for a kinder Nigerian internet.",
};

export const NAV = [
  { to: "/understand", label: "Understand" },
  { to: "/toolkit", label: "Toolkit" },
  { to: "/human-side", label: "Human side" },
  { to: "/take-action", label: "Take action" },
  { to: "/about", label: "About" },
];

export const TICKER = ["Your voice has power. Use it wisely.", "Don't scroll past someone's humanity.", "Make kindness louder.", "Be the reason someone feels safe online.", "Different opinions. Equal dignity.", "Silence isn't the only option."];

// Verified on Find A Helpline (findahelpline.com/countries/ng) in December 2026. Re-check before launch and every few months.
export const HELPLINES = [
  { name: "SURPIN Helpline", detail: "24-hour lifeline: depression, anxiety, thoughts of self-harm", tel: "08000787746", show: "0800 078 7746" },
  { name: "MANI (Mentally Aware Nigeria Initiative)", detail: "Free, confidential support for young people. Call or text", tel: "08091116264", show: "0809 111 6264" },
  { name: "Asido Foundation", detail: "Psychological first aid helpline", tel: "+2349028080416", show: "+234 902 808 0416" },
  { name: "Women Safe House Sustenance Initiative", detail: "24/7 crisis line for gender-based violence", tel: "+2348121133399", show: "+234 812 113 3399" },
];
export const EMERGENCY = { name: "National emergency number", tel: "112", show: "112" };

export const STAT = {
  text: "Roughly half of Nigerian internet users experience online harms regularly, including hate speech and cyberbullying.",
  src: "Gatefield, State of Online Harms report, as reported by allAfrica, Oct 2025",
  href: "https://allafrica.com/stories/202510280043.html",
};

export const TRUTHS = [
  ["Words have weight.", "What we post shapes how people see themselves and whether they feel they belong."],
  ["Silence shapes culture.", "Cruelty that nobody challenges starts to look normal."],
  ["Change starts with us.", "Every one of us can make respect the default setting."],
];

export const HABITS = [
  { word: "Pause.", line: "Ten seconds is the gap between a reaction you regret and a reply you're proud of.", img: "toolkit-pause", to: "/toolkit" },
  { word: "Stand beside someone.", line: "A private check-in says: you are not alone.", img: "hero-hands", to: "/toolkit" },
  { word: "Set the standard.", line: "Culture is simply what a group keeps repeating.", img: "action-rally", to: "/take-action" },
];

export const FORMS = [
  ["Cyberbullying", "Repeated, deliberate attempts to hurt, embarrass or isolate someone through messages, posts or group chats."],
  ["Ethnic hatred", "Comments, memes or exclusion that target people because of their tribe, ethnicity or origin."],
  ["Religious intolerance", "Mocking, threatening or stereotyping people because of their faith, dress or practice."],
  ["Sexism", "Degrading people because of their gender, from 'jokes' about where they belong to sexualised abuse."],
  ["Identity-based harassment", "Attacking people for their sexual orientation, gender identity, disability or health."],
  ["Colourism & body shaming", "Mocking skin tone, hair, weight or appearance until someone feels they are the problem."],
  ["Pile-ons & doxxing", "Coordinated attacks, shared screenshots to humiliate, or exposing private details."],
];

export const DISTINCTIONS = [
  ["Disagreement", "Hate", "Disagreement challenges an idea. Hate attacks a person or group for who they are."],
  ["Criticism", "Harassment", "Criticism is about actions or arguments. Harassment is repeated, personal and meant to wear someone down."],
  ["Free expression", "Discriminatory attacks", "Free expression protects sharing views. It is not a licence to demean people for their identity."],
  ["Jokes", "Harmful stereotypes", "Humour connects us. Calling a stereotype 'just a joke' does not make it harmless to the people it targets."],
];

export const QUIZ = [
  { t: "Under a budget post: “I disagree with this plan. Here is why the figures don't add up.”", hate: false, why: "That challenges an argument, not a person. It is exactly what healthy debate looks like." },
  { t: "Under a post by a woman entrepreneur: “Women like you belong in the kitchen, not in business.”", hate: true, why: "It targets her because of her gender. That is sexism, not opinion." },
  { t: "In a class group chat, someone keeps joking about a classmate's skin tone.", hate: true, why: "Repeated mockery of appearance and identity is harassment, and it is colourism whether or not anyone laughs." },
  { t: "A post says an entire ethnic group are “cheats and criminals”.", hate: true, why: "Generalising a whole group is a stereotype that fuels prejudice, however it is phrased." },
  { t: "“That is a stereotype and it hurts people. Please take it down.”", hate: false, why: "That is responsible participation: it challenges the content without attacking the person." },
  { t: "A harsh but accurate review of a restaurant's slow service.", hate: false, why: "Criticism of a service is not an attack on identity. Tone matters, but this is not hate." },
];

export const CAUSES = [
  ["Anonymity", "Hidden identities create a feeling of no accountability."],
  ["Peer pressure", "Joining in feels safer than standing apart from the group."],
  ["Prejudice", "Stereotypes learned offline get louder online."],
  ["Polarisation", "Like-minded spaces push opinions to extremes."],
  ["Platform misuse", "Tools built to connect are used to target and exclude."],
  ["Lost empathy", "Screens remove the face, voice and reaction of the person."],
  ["Speed", "Shares and forwards move harm faster than corrections."],
];

export const IMPACT = [
  ["You", "Confidence, wellbeing and the sense that you belong."],
  ["Community", "Trust, inclusion and the willingness to take part."],
  ["Culture", "Prejudice starts to look normal and hostile spaces become the default."],
];

export const STEPS = [
  ["Pause", "Do not react on impulse. Close the app, breathe, and give yourself ten seconds before you type anything."],
  ["Assess", "Is it hate, harassment, misinformation or simply a disagreement? Who is affected? Is anyone in danger?"],
  ["Support", "Reach out to the person targeted. A private message or a visible kind comment can change their whole day."],
  ["Report", "Use the platform's report and block tools. Save evidence safely, and ask a trusted adult for help when it is serious."],
  ["Educate", "Once things are calm, model respectful discussion and help the conversation heal."],
];

export const SIMS = [
  {
    title: "The class group chat",
    setup: "Someone posts an edited photo of a classmate in your WhatsApp class group, with mocking captions. The classmate is in the group. Messages are piling up.",
    thread: [["Member 1", "lmaooo look at this"], ["Member 2", "someone make it a sticker"], ["The classmate", "can you guys stop"]],
    options: [
      ["Reply with a laughing emoji so you don't seem uptight", "harmful", "Joining in tells the group the behaviour is fine and tells the classmate nobody is on their side."],
      ["Say nothing and mute the group", "okay", "Protecting your peace is valid, but the classmate is still alone in it. Pair it with a private message."],
      ["Message the classmate privately, then post: “Not funny, let's drop it.”", "best", "Support first, then a calm redirect. You have not attacked anyone, and you have shown others it is safe to speak."],
      ["Screenshot it and post it publicly to shame the senders", "harmful", "You might feel justified, but a pile-on in the other direction spreads the humiliation further."],
    ],
  },
  {
    title: "The viral clip",
    setup: "A video is trending. The comments are filling with jokes about an entire ethnic group, and people are tagging friends to join in.",
    thread: [["Comment", "you know how those people are"], ["Comment", "😂😂 tag someone"], ["Comment", "this is why…"]],
    options: [
      ["Add a joke of your own, it's just a comment section", "harmful", "Every added joke makes the stereotype feel more normal and makes the next one easier."],
      ["Report the worst comments, then scroll on", "okay", "Reporting is the right instinct and costs you nothing. You could do more, but this already helps."],
      ["Report the comments and post once: “Stereotyping a whole group isn't a joke.” Then leave it", "best", "One calm line models the standard without feeding an argument you can't win."],
      ["Argue with every commenter until they back down", "harmful", "Arguing for hours rewards the attention-seekers and wears you down."],
    ],
  },
  {
    title: "The forwarded rumour",
    setup: "A forwarded message about someone in your community says something private and damaging about them. It claims to be 'confirmed'. Everyone is forwarding it.",
    thread: [["Forwarded many times", "Confirmed!! Please share before it is deleted"], ["Group member", "wow, is it true?"], ["Group member", "forwarding to my other groups"]],
    options: [
      ["Forward it to the one group that hasn't seen it yet", "harmful", "Spreading an unverified claim about a real person can do lasting harm, even if you meant no harm."],
      ["Ignore it entirely", "okay", "You have not made it worse, but it keeps travelling without you."],
      ["Do not forward. Say: “I'm not sharing this, it's unconfirmed and it's about a real person.” Report if it's abusive", "best", "You stopped the chain at you, and gave others permission to stop theirs."],
      ["Message the person it is about, so they can 'know what's being said'", "okay", "Warning someone can help, but do it with care. Lead with support, not with the rumour's details."],
    ],
  },
];

export const PLATFORMS = [
  ["WhatsApp", "Open the chat, tap the menu, choose Report. In a group, press and hold a message to report it. Group admins can remove members. Under Privacy, choose who can add you to groups."],
  ["Instagram", "Tap the ⋯ on a post, comment or profile and choose Report. Use Restrict to quietly limit someone, and Hidden Words to filter abusive comments and messages."],
  ["TikTok", "Press and hold a video or comment and choose Report. Filter keywords and restrict who can comment or message you under Privacy."],
  ["Facebook", "Tap the ⋯ on a post or comment, choose Find support or report. Block from the profile menu, and review who can tag you and see your posts."],
  ["X", "Tap the ⋯ on a post and choose Report. Mute words and accounts so abuse never reaches your timeline, and block repeat offenders."],
];

export const SCRIPTS = [
  ["Redirect, in the group", "“That comment goes after who someone is, not what they said. Let's keep this respectful.”", "Abeg, no be everything be joke. Make we respect person."],
  ["Check in, in private", "“I saw what was posted about you. It was not okay and it isn't your fault. I'm here if you want to talk.”", "I see wetin dem post. E no good, and no be your fault. I dey here if you wan talk."],
  ["Friend to friend", "“I know you didn't mean it that way, but that post plays into a stereotype that really hurts people. Would you take it down?”", null],
  ["Stop the spread", "“I'm not sharing this. It's unconfirmed, and it's about a real person. Let's leave it here.”", null],
  ["Ask an adult", "“Someone is being targeted online and I'm worried. I've saved screenshots. Can you help me work out the next step?”", null],
];

export const GAP = [
  ["Dissociative anonymity", "“You don't know me.”", "Without a name attached, people feel their actions aren't really theirs."],
  ["Invisibility", "“You can't see me.”", "No eye contact, no flinch, no tears. The cues that stop us in person disappear."],
  ["Asynchronicity", "“See you later.”", "Post and leave. You never have to witness the reaction in real time."],
  ["Solipsistic introjection", "“It's all in my head.”", "Others become characters we imagine, not people with full inner lives."],
  ["Dissociative imagination", "“It's just a game.”", "The online world feels like fiction where real-life rules don't apply."],
  ["Minimised authority", "“We're equals here.”", "With no visible teachers, parents or elders, limits start to feel optional."],
];
export const CLOSE_GAP = ["Picture their face reading it", "Read it aloud before you post", "Wait ten minutes when you're angry", "Ask: would I say this in person?"];

export const PROMPTS = [
  "Think of a time you stayed silent when someone was being mocked. What were you afraid of?",
  "Which of the words you use online would hurt if they were said about you?",
  "Who is the quietest person in your group chats? What might they need to hear?",
  "Describe a time a kind message changed your day. What made it land?",
  "What is something you've laughed at online that you would not laugh at in person?",
  "If a younger sibling read your comments, would you be proud? What would you change?",
  "What does 'respect' look like in your corner of the internet?",
  "What is one small thing you could do this week to make someone feel safer online?",
];

export const COMMITMENTS = [
  "Pause before posting in anger",
  "Reach out to anyone being targeted",
  "Refuse to amplify cruelty",
  "Report hate instead of reposting it",
  "Challenge stereotypes respectfully",
  "Check facts before I share",
  "Keep my comment sections kind",
  "Ask a trusted adult for help when it's serious",
];

export const PYRAMID = [
  ["Ambassador", "You lead and help others take action.", "Bring UNMUTE. to your school, mosque, church or community group · Mentor younger people"],
  ["Upstander", "You step in safely and support people who are targeted.", "Use a script · Check in privately · Report and document"],
  ["Supporter", "You show where you stand.", "Take the pledge · Leave a message on the Kindness Wall"],
  ["Observer", "You notice and you start learning.", "Learn disagreement vs hate · Try the simulator"],
];

export const TOOLKITS = [
  { audience: "Students", title: "The Upstander Starter Kit", tag: "Quick guide", desc: "The 5-step response, scripts, reporting basics and an evidence checklist in one shareable guide.", file: "/downloads/UNMUTE-Upstander-Starter-Kit.pdf" },
  { audience: "Teachers", title: "Classroom Discussion Guide", tag: "40-minute lesson", desc: "Ground rules, a ready lesson flow and twelve discussion prompts for civic education, English or form periods.", file: "/downloads/UNMUTE-Classroom-Discussion-Guide.pdf" },
  { audience: "Parents & friends", title: "Conversation Starters", tag: "Pocket guide", desc: "Low-pressure ways to talk about online life, what to say, what to avoid, and when to step in.", file: "/downloads/UNMUTE-Conversation-Starters.pdf" },
  { audience: "Clubs & councils", title: "Campaign Planning Kit", tag: "6-week plan", desc: "Everything to run an UNMUTE. week: timeline, roles, a pledge drive and event ideas.", file: "/downloads/UNMUTE-Campaign-Planning-Kit.pdf" },
];

export const VALUES = [
  ["Empathy", "Remember there is a real human being behind every screen."],
  ["Respect", "Differences should never justify discrimination."],
  ["Courage", "Challenge harmful behaviour responsibly."],
  ["Accountability", "Our online actions have real consequences."],
  ["Community", "Everyone has a role in making digital spaces safer."],
];

export const CHARTER = [
  "Dignity first: every person is more than their post.",
  "Safety before debate: nobody has to be argued into staying hurt.",
  "Challenge ideas, never identities.",
  "Check before you share.",
  "Support quietly, intervene safely.",
  "Report, don't retaliate.",
  "Use words that could be read aloud to the person.",
  "Keep learning. We will get things wrong and fix them.",
];

export const FAQ = [
  ["Is UNMUTE. a charity or an organisation?", "UNMUTE. is an independent initiative founded by Segun Ogunsunlade. It is a campaign and a set of free tools, not a registered charity."],
  ["What if someone attacks me for speaking up?", "Your safety comes first. You never have to reply publicly. A private message to the person targeted, or a report, is just as powerful."],
  ["What should I do if I'm the one being targeted?", "It is not your fault. Save evidence, report and block, and talk to someone you trust. If it is affecting your wellbeing, use the helplines on this site."],
  ["Is hate speech illegal in Nigeria?", "Some online behaviour, such as threats and cyberstalking, can fall under Nigeria's Cybercrimes Act. This site is not legal advice. If you're in danger or being threatened, contact the police and seek legal advice."],
  ["How can my school get involved?", "Apply to the Ambassador Programme on the Take Action page and download the free Campaign Planning Kit and Classroom Discussion Guide."],
  ["Can I use these materials?", "Yes. The toolkits are free to share and print. Please keep the UNMUTE. name on them."],
];

export const FOUNDER_NOTE = [
  // DRAFT written for Segun to edit. Replace with your own words any time.
  "I have spent more than fourteen years designing learning for people, in classrooms, boardrooms and everywhere in between. One lesson keeps coming back: people rarely become kinder because they were told to. They become kinder when someone shows them how, gives them the words, and invites them into a community that expects it.",
  "UNMUTE. is my attempt to build that for the internet. It is not a lecture about screens. It is a set of tools you can use today: a way to pause, to read a situation, to stand beside someone, and to speak up safely.",
  "If this helps one person reply with care instead of cruelty, or helps one person feel less alone, it has done its job.",
];

/* ---------- v2 additions: restored interactive modules ---------- */
export const RECOGNISE = [
  { id: "r1", scenario: "Someone disagrees with another person's opinion and respectfully explains why.", verdict: "Not online hate", tone: "lime", answer: "Respectful disagreement challenges an idea, not a person. It's healthy debate, and exactly what we want more of online." },
  { id: "r2", scenario: "A classmate is repeatedly targeted with humiliating comments about their tribe or ethnicity.", verdict: "Discriminatory harassment", tone: "coral", answer: "Repeated, personal and based on identity. Whether or not it's called banter, this is harassment and it can seriously harm someone." },
  { id: "r3", scenario: "Someone shares a stereotype about an entire religious community, “just as a joke”.", verdict: "Promotes prejudice", tone: "coral", answer: "Generalising a whole group spreads prejudice. Calling it a joke doesn't change who it targets." },
  { id: "r4", scenario: "Someone calmly challenges a harmful comment without attacking the person who wrote it.", verdict: "Responsible participation", tone: "lime", answer: "Speaking up respectfully is how culture shifts. Challenge the content, protect the person, keep your own safety first." },
];
export const IMPACT_FULL = [
  { key: "individuals", label: "Individuals", lead: "The first and deepest impact is personal.", points: ["Lower confidence and self-worth", "Anxiety, stress and pulling away from friends or online spaces", "Fear of speaking, posting or simply being seen"] },
  { key: "communities", label: "Communities", lead: "Hate breaks the trust that groups run on.", points: ["Class groups, clubs and fan spaces start to feel unsafe", "People stay silent to avoid being the next target", "Friendships and teamwork weaken"] },
  { key: "culture", label: "Digital culture", lead: "Left unchallenged, cruelty becomes the default.", points: ["Prejudice starts to look normal and funny", "Stereotypes travel faster than corrections", "Younger users learn that hostility is just how the internet works"] },
];
export const FRAMEWORK = [
  { name: "Pause", text: "Do not react on impulse. Close the app, breathe, and give yourself ten seconds before you type anything.", example: "You see a cruel comment under a friend's post. Instead of firing back, you close the app for a minute." },
  { name: "Assess", text: "Is it hate, harassment, misinformation or simply a disagreement? Who is affected? Is anyone in danger?", example: "You notice the comment targets your friend's tribe, not their post. That's identity-based, not a disagreement." },
  { name: "Support", text: "Reach out to the person targeted. A private message or a visible kind comment can change their whole day.", example: "You message your friend: “I saw that. It wasn't okay. Are you alright?”" },
  { name: "Report", text: "Use the platform's report and block tools. Save evidence safely, and ask a trusted adult for help when it is serious.", example: "You screenshot the comment, report it, and block the account." },
  { name: "Educate", text: "Once things are calm, model respectful discussion and help the conversation heal.", example: "Later you post a calm note on why stereotypes hurt, without naming anyone." },
];
export const SIM_STEPS = [
  [[], ["Pause"], ["Pause", "Support", "Educate"], []],
  [[], ["Report"], ["Report", "Educate", "Pause"], []],
  [[], ["Pause"], ["Pause", "Assess", "Educate"], ["Support"]],
];
export const PLATFORM_TABS = [
  ["WhatsApp", ["Open the chat, tap the contact or group name, then tap Report.", "In a group, press and hold a message and choose Report.", "Block from the same menu. Group admins can remove members.", "Settings → Privacy → Groups: choose who can add you."]],
  ["Instagram", ["Tap ⋯ on a post, comment or profile, then Report.", "Use Restrict to quietly limit someone without them knowing.", "Settings → Hidden Words filters abusive comments and messages.", "Block from the profile's ⋯ menu."]],
  ["TikTok", ["Press and hold a video or comment, then Report.", "Settings → Privacy: limit who can comment, Duet or message you.", "Use comment filters for keywords.", "Block from the profile's ⋯ menu."]],
  ["Facebook", ["Tap ⋯ on a post or comment, then Find support or report.", "Block or restrict from the profile menu.", "Review who can tag you and see your posts.", "Save the link before you report."]],
  ["X", ["Tap ⋯ on a post, then Report post.", "Mute words and accounts to keep abuse off your timeline.", "Block repeat offenders from the profile menu.", "Settings → Privacy and safety controls who can reply."]],
];
export const TIERS = [
  { level: "Observer", tag: "Level 1", line: "You notice, and you start learning what you're seeing.", actions: ["Learn the difference between disagreement and hate", "Try the thread simulator", "Read one toolkit"] },
  { level: "Supporter", tag: "Level 2", line: "You show publicly where you stand.", actions: ["Take the digital pledge", "Leave a line on the Kindness Wall", "Share your pledge card"] },
  { level: "Upstander", tag: "Level 3", line: "You step in safely and support people who are targeted.", actions: ["Use a script in a group chat", "Check in privately with someone hurt", "Report and document harmful content"] },
  { level: "Ambassador", tag: "Level 4", line: "You lead and help others take action.", actions: ["Bring UNMUTE. to your school, mosque, church or community", "Mentor younger students", "Run a pledge drive"] },
];
export const REFLECT = [
  { title: "Silence", prompt: "Think of a time you stayed silent when someone was being mocked. What were you afraid of?", nudge: "There's no wrong answer. Fear of being next is the most common reason people stay quiet." },
  { title: "Words", prompt: "Which words people use online would hurt if they were said about you or someone you love?", nudge: "Try writing the word, then picturing the person it is aimed at." },
  { title: "Belonging", prompt: "Describe a time a kind message changed your day. What made it land?", nudge: "Small, specific kindness usually works better than big gestures." },
  { title: "Courage", prompt: "What is one small thing you could do this week to make someone feel safer online?", nudge: "Smaller is better. A DM, a reply, a report, a pause." },
];
