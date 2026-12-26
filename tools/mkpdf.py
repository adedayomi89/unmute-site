from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas
from reportlab.lib.utils import simpleSplit

NAVY, LIME, IVORY, STEEL = HexColor("#101A24"), HexColor("#C7F36B"), HexColor("#F5F3ED"), HexColor("#4a5b6b")
W, H = A4; M = 52

def doc(path, title, sub, sections):
    c = canvas.Canvas(path, pagesize=A4); c.setTitle(title); c.setAuthor("UNMUTE.")
    def cover():
        c.setFillColor(NAVY); c.rect(0, 0, W, H, 0, 1)
        c.setFillColor(LIME)
        for i in range(34):
            h = 20 + abs(((i * 37) % 13)) * 7 + abs(__import__("math").sin(i * .5)) * 90
            c.rect(M + i * 14.5, 90, 7, h, 0, 1)
        c.setFont("Courier", 9); c.drawString(M, H - 60, "UNMUTE.  ·  MAKE KINDNESS LOUDER")
        c.setFillColor(IVORY); c.setFont("Helvetica-Bold", 44)
        y = H - 190
        for ln in simpleSplit(title.upper(), "Helvetica-Bold", 44, W - 2 * M):
            c.drawString(M, y, ln); y -= 48
        c.setFillColor(LIME); c.setFont("Helvetica-Oblique", 17)
        for ln in simpleSplit(sub, "Helvetica-Oblique", 17, W - 2 * M - 40):
            y -= 8; c.drawString(M, y, ln); y -= 14
        c.setFillColor(HexColor("#A8B6C3")); c.setFont("Courier", 8); c.drawString(M, 50, "Free to print and share. Keep the UNMUTE. name on it.")
        c.showPage()
    def page_bg():
        c.setFillColor(IVORY); c.rect(0, 0, W, H, 0, 1)
        c.setFillColor(LIME); c.rect(0, H - 8, W, 8, 0, 1)
    cover(); page_bg(); y = H - 70
    def need(h):
        nonlocal y
        if y - h < 70: c.setFillColor(STEEL); c.setFont("Courier", 8); c.drawString(M, 36, "UNMUTE.  ·  Make kindness louder"); c.showPage(); page_bg(); y = H - 70
    for head, items in sections:
        need(70)
        c.setFillColor(NAVY); c.setFont("Helvetica-Bold", 20); c.drawString(M, y, head.upper()); y -= 10
        c.setFillColor(LIME); c.rect(M, y, 46, 4, 0, 1); y -= 24
        for it in items:
            lines = simpleSplit(it, "Helvetica", 11, W - 2 * M - 18)
            need(len(lines) * 15 + 8)
            c.setFillColor(NAVY); c.setFont("Helvetica-Bold", 11); c.drawString(M, y, "→")
            c.setFont("Helvetica", 11)
            for ln in lines: c.drawString(M + 18, y, ln); y -= 15
            y -= 6
        y -= 12
    c.setFillColor(STEEL); c.setFont("Courier", 8); c.drawString(M, 36, "UNMUTE.  ·  Make kindness louder"); c.save()

D = "public/downloads/"  # run from the project root
doc(D + "UNMUTE-Upstander-Starter-Kit.pdf", "The Upstander Starter Kit", "Five steps, a few words, and the confidence to use them.", [
 ("The five-step response", ["PAUSE. Don't react on impulse. Close the app, breathe, count to ten before you type.", "ASSESS. Is it hate, harassment, misinformation or a disagreement? Who is affected? Is anyone in danger?", "SUPPORT. Reach out to the person targeted. A private message or a visible kind comment can change their day.", "REPORT. Use the platform's report and block tools. Save evidence. Ask a trusted adult when it is serious.", "EDUCATE. Once things are calm, model respectful discussion and help the conversation heal."]),
 ("Words you can use", ["In the group: \"That comment goes after who someone is, not what they said. Let's keep this respectful.\"", "In private: \"I saw what was posted about you. It wasn't okay and it isn't your fault. I'm here if you want to talk.\"", "To stop a rumour: \"I'm not sharing this. It's unconfirmed, and it's about a real person.\"", "To ask for help: \"Someone is being targeted online and I'm worried. I've saved screenshots. Can you help me work out the next step?\"", "Naija Pidgin: \"Abeg, no be everything be joke. Make we respect person.\""]),
 ("Evidence checklist", ["Take screenshots that show the username, date, time and the full message.", "Copy the link to the post or profile. Don't edit or crop away context.", "Keep a private note of what happened and when. Store it somewhere safe.", "Do not forward harmful content to 'show people'. Share it only with a trusted adult or the platform's report tool.", "Report the content, then block the account if you need to."]),
 ("Know when to get help", ["If someone threatens violence, stalks you or shares private images, tell a trusted adult and contact the police.", "If you or a friend feels hopeless or unsafe: SURPIN 0800 078 7746 (24h) or MANI 0809 111 6264.", "In immediate danger: 112."]),
])
doc(D + "UNMUTE-Classroom-Discussion-Guide.pdf", "Classroom Discussion Guide", "A 40-minute lesson and twelve prompts for form periods, civic education and English.", [
 ("Ground rules (write them up together)", ["We challenge ideas, never identities.", "Speak from your own experience. No names of real people or classmates.", "Everyone has the right to pass.", "What is shared here stays here, unless someone is in danger.", "If something upsets you, you can step out. A teacher will check in."]),
 ("The 40-minute flow", ["0-5 min  OPEN. Show the line \"The internet doesn't have to be a cruel place.\" Ask: what is the first thing that comes to mind?", "5-15 min  DEFINE. Introduce the seven faces of online hate. Students sort real-style examples into 'hate' or 'not hate'. Use the quiz on the website.", "15-25 min  SIMULATE. Run one scenario from the Thread Simulator. Vote on a response before revealing the verdicts. Discuss why.", "25-35 min  SCRIPT. In pairs, rewrite a harmful comment into a respectful reply. Share two examples.", "35-40 min  PLEDGE. Each student picks one commitment from the pledge and writes it on a sticky note."]),
 ("Twelve discussion prompts", ["What is the difference between disagreeing with someone and attacking them?", "Why do people say things online they would never say in person?", "Who decides what is 'just a joke'?", "What does it feel like to be in a group chat where something cruel is happening and nobody speaks?", "What is one thing a friend could say that would make you feel safe to speak up?", "How can we support someone without making the situation worse?", "When is it safer to report than to reply?", "How do rumours spread, and how do we stop them?", "How might stereotypes about tribe, religion or gender show up in our comments?", "What responsibility do group admins have?", "What would a kind comment section look like?", "What will you do differently this week?"]),
 ("Teacher notes", ["Expect silence at first. Start with the quiz or scenarios so no one has to share personal stories.", "If a student discloses harm, follow your school's safeguarding procedure and share support lines: SURPIN 0800 078 7746, MANI 0809 111 6264.", "Close every session by naming one thing that went well."]),
])
doc(D + "UNMUTE-Conversation-Starters.pdf", "Conversation Starters", "Low-pressure ways to talk about online life, at home or between friends.", [
 ("Ten openers that work", ["\"What's the funniest thing you saw online this week?\" (Start light.)", "\"Has anything online ever made you feel left out?\"", "\"What do your friends do when someone gets mocked in a group chat?\"", "\"If I saw something upsetting on my phone, who would you want me to tell?\"", "\"What does a good group admin do?\"", "\"Is there anything you'd like me to understand about how you use WhatsApp, TikTok or Instagram?\"", "\"What would make it easier for you to tell me when something goes wrong?\"", "\"Do you know how to block and report on the apps you use? Can we do it together?\"", "\"What's one kind thing someone did for you online?\"", "\"How can I support you if something happens?\""]),
 ("What helps", ["Listen first. Thank them for telling you, even if the story is hard to hear.", "Ask before you act. Agree together on next steps.", "Believe them. Don't say 'just ignore it' or 'it's only online'.", "Keep screenshots and notes if the situation is serious."]),
 ("What to avoid", ["Taking the phone away as a first response. It can teach young people to hide problems.", "Confronting the other child or their parents before you have the full story.", "Sharing the story with others without permission."]),
 ("When to step in", ["Threats, blackmail, or sharing of private images: contact the police and keep evidence.", "Signs of distress, withdrawal, changes in sleep or school performance: reach out to a counsellor.", "Support lines: SURPIN 0800 078 7746 (24h), MANI 0809 111 6264, Asido Foundation +234 902 808 0416."]),
])
doc(D + "UNMUTE-Campaign-Planning-Kit.pdf", "Campaign Planning Kit", "Run an UNMUTE. week in six weeks, with a small team and a big idea.", [
 ("Week 1: Form the team", ["Recruit 5-8 members and one staff or community advisor.", "Assign roles: lead, communications, design, events, partnerships.", "Agree on your goal: for example, 200 pledges in your school or community."]),
 ("Week 2: Learn together", ["Everyone completes the Understand and Toolkit chapters on the website.", "Hold one internal discussion using the Classroom Discussion Guide.", "Agree on safeguarding: how you will respond if someone discloses harm."]),
 ("Week 3: Design", ["Choose your slogan from the UNMUTE. lines or write your own.", "Make posters, stickers or a WhatsApp status graphic.", "Plan your pledge drive: where, when, who staffs it."]),
 ("Week 4: Launch", ["Open the pledge drive at lunch, assembly or a community meeting.", "Share the pledge card on status updates with the tag #MakeKindnessLouder.", "Collect messages for a physical kindness wall."]),
 ("Week 5: Go deeper", ["Run one classroom or youth-group session.", "Invite a counsellor or local youth leader to speak.", "Share the support lines widely."]),
 ("Week 6: Celebrate and sustain", ["Count pledges and share the number.", "Thank volunteers publicly. Ask what to do next.", "Apply to the Ambassador Programme so we can support your next step."]),
])
print("pdfs ok")
