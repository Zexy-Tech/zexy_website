import type { Card, Shot } from "@/components/ui";
import type { Faq } from "./content";

/**
 * The second half of each feature, creator and guide page, and the explanations under each policy.
 * Every entry in content.ts and LEGAL needs one here, by slug or path; the build fails without it.
 */

type FeatureExtra = {
  facts: [value: string, label: string][];
  uses: Card[];
  steps: [title: string, text: string][];
  tips: string[];
  faqs: Faq[];
};

export const FEATURE_EXTRA: Record<string, FeatureExtra> = {
  memberships: {
    facts: [["Free", "to create and to join today"], ["Days", "You set the length of each plan"], ["None", "follower minimum"], ["No", "automatic renewal"]],
    uses: [
      ["calendar", "A monthly circle", "Thirty days of posts, one live and room to talk. Simple to explain and simple to keep up."],
      ["book", "A fixed course", "Match the plan to the programme: 28 days for a beginner block, 90 for a full one."],
      ["star", "An early look", "A short plan around a launch, a tour or a festival season."],
      ["users", "A small batch", "Name the plan after the group, such as one class or one season, and close it to new members when it is full."],
    ],
    steps: [
      ["Name the plan", "Pick a name your fans would use themselves."],
      ["Set the days", "Choose how long a membership lasts from the day a fan joins."],
      ["Describe the perks", "Say what members get, how often, and whether you reply to messages."],
      ["Point posts at it", "When you publish, choose who it is for: everyone or your subscribers."],
    ],
    tips: ["My plan name makes sense to a stranger", "The description says how often I post", "I have said whether I reply to messages", "There are subscriber posts waiting for new members", "My Zexy link is in my bio"],
    faqs: [
      { q: "Can I have more than one plan?", a: "Free accounts include one plan at the moment, which is enough to start well. We will say so here when that changes." },
      { q: "Do memberships renew by themselves?", a: "No. A membership lasts for the days shown on the plan and then ends. The fan can join again." },
    ],
  },
  "exclusive-posts": {
    facts: [["2", "photos in a photo post"], ["3 min", "longest video"], ["5 min", "longest audio"], ["500 MB", "largest video file"]],
    uses: [
      ["image", "Photo posts", "Up to two photos, good for a before and after or a page from your notebook."],
      ["video", "Video posts", "One video of up to three minutes: a take, a technique or a look behind the scenes."],
      ["mic", "Audio posts", "One recording of up to five minutes: a demo, a voice note or a short lesson."],
      ["clock", "Posts that expire", "Rough drafts and time-limited news that should not stay up for ever."],
    ],
    steps: [
      ["Choose the format", "Photo, video or audio. Each post holds one kind."],
      ["Add a title and tags", "Tell fans what they are about to open."],
      ["Pick who sees it", "Everyone, or only the fans on your plan."],
      ["Publish or save", "Put it up now, keep it as a draft, or give it an expiry."],
    ],
    tips: ["The title says what the post is", "I checked the background for private details", "Everyone who appears has agreed", "I chose the right audience", "AI-made parts are labelled"],
    faqs: [
      { q: "How long can a video be?", a: "Up to three minutes and 500 MB. For something longer, post it in parts or go live." },
      { q: "Can I change who sees a post later?", a: "You can edit a post from your content library in the creator app, or delete it at any time." },
    ],
  },
  "live-streaming": {
    facts: [["2", "kinds of room: open or subscribers"], ["1 min", "about how long you have to reconnect"], ["Phone", "is all you need to stream"], ["Never", "recorded by Zexy"]],
    uses: [
      ["music", "Requests night", "Let comments choose the next song, dish or sketch."],
      ["message", "Questions and answers", "Collect questions in a post, then answer them out loud."],
      ["dumbbell", "Do it together", "A workout, a cook-along or a drawing session at a fixed time."],
      ["eye", "Early look", "Show subscribers something unfinished and ask what they think."],
    ],
    steps: [
      ["Choose the room", "Open to everyone, or only for subscribers."],
      ["Check your picture", "Switch cameras, test the microphone and face the light."],
      ["Start the live", "Subscribers with notifications on are told that you have begun."],
      ["Run the comments", "Reply, pin what newcomers need, and remove what does not belong."],
    ],
    tips: ["Phone charged and plugged in", "Do not disturb is on", "Light is in front of me, not behind", "I have three things to talk about", "I told people the time twice"],
    faqs: [
      { q: "Does Zexy record my live?", a: "No. If you want to keep it, record your own copy. Viewers could still capture their own screen." },
      { q: "Can I remove a comment during a live?", a: "Yes. Press and hold a comment to reply, pin it or remove it." },
    ],
  },
  messages: {
    facts: [["1 to 1", "between you and a subscriber"], ["4", "kinds: text, photo, video and voice"], ["Zero", "messages from strangers"], ["Both", "sides lose a deleted message"]],
    uses: [
      ["check", "Feedback", "A fan sends a clip or a photo of their work, and you answer with a voice message."],
      ["heart", "Welcome notes", "Two lines to a new member make it far more likely they stay."],
      ["bulb", "Ideas", "Ask a few regulars what they would like to see next."],
      ["book", "Doubts", "Answer the question someone was too shy to ask in front of everyone."],
    ],
    steps: [
      ["A fan joins", "Messages open once they have an active subscription."],
      ["They write", "You get a notification, if you have those on."],
      ["You answer", "Reply when it suits you, in text, photo, video or voice."],
      ["You stay in control", "Pin, mute, clear, block or report whenever you need to."],
    ],
    tips: ["My plan says when I usually reply", "I have set aside a time for messages", "I never ask for bank details or codes", "I know how to block and report"],
    faqs: [
      { q: "Can I edit or delete a message?", a: "Yes. You can correct a message you sent, and deleting a message removes it for both people." },
      { q: "Are messages end-to-end encrypted?", a: "No. Connections are encrypted, and our team can look at messages only when needed for a report or a legal duty." },
    ],
  },
  products: {
    facts: [["3", "products on a free account"], ["Free", "to list"], ["Saves", "show what fans want"], ["Display", "only, no orders yet"]],
    uses: [
      ["brush", "Art and prints", "Show the finished piece, a close-up and how large it is."],
      ["file", "Digital work", "Presets, sheet music, templates and lesson notes."],
      ["bag", "Merchandise", "Test a design before you print it."],
      ["dumbbell", "Programmes", "Describe a course or training plan in full."],
    ],
    steps: [
      ["Add clear photos", "Up to three. Use daylight and a plain background."],
      ["Describe it", "Size, material, format and who it is for."],
      ["Choose a category", "It helps fans understand what they are looking at."],
      ["Watch the saves", "Compare two or three ideas before you make a batch."],
    ],
    tips: ["Photos show the real item", "The description answers the first three questions", "I have the right to sell this design", "I have not promised delivery through Zexy"],
    faqs: [
      { q: "Does Zexy deliver products?", a: "No. Zexy does not take orders, ship goods or deliver downloads. The product section is for display." },
      { q: "How many photos can a product have?", a: "Up to three." },
    ],
  },
  "audience-insights": {
    facts: [["30 days", "of daily growth"], ["12 months", "of monthly growth"], ["City", "and state, by number of fans"], ["Hours", "shown in Indian time"]],
    uses: [
      ["clock", "Pick a time", "Plan lives for the hour when most of your fans are around."],
      ["pin", "Choose a city", "See where a meet-up, show or workshop would make sense."],
      ["globe", "Choose a language", "Places and age groups hint at the words and references that will land."],
      ["refresh", "Look at retention", "See how many memberships are active, expired or renewed."],
    ],
    steps: [
      ["Open Audience", "It is in the menu of the creator app."],
      ["Start with growth", "Switch between the last 30 days and the last 12 months."],
      ["Find your busy hours", "Note the two best ones."],
      ["Change one thing", "Move a live or a post, then compare next month."],
    ],
    tips: ["I check insights once a month, not every hour", "I change one thing at a time", "I wait for enough subscribers before drawing conclusions", "I ask fans why, as well as counting them"],
    faqs: [
      { q: "Can I see a fan's phone number or email?", a: "No. Creators never receive a fan's mobile number, email address or date of birth. Insights show totals." },
      { q: "How often should I look?", a: "Once a month is enough for most creators. Small numbers change a lot from day to day." },
    ],
  },
  "creator-profile": {
    facts: [["1", "link for everything"], ["3", "social accounts you can link"], ["No", "sign-in needed to look around"], ["Preview", "your page as a fan sees it"]],
    uses: [
      ["link", "In your bio", "One link that leads to your plans, posts and products."],
      ["mail", "In your email signature", "An easy way for event organisers and brands to see your work."],
      ["video", "In video descriptions", "Send viewers to the longer story behind the clip."],
      ["users", "At events", "Say it out loud: zexy.live, then your username."],
    ],
    steps: [
      ["Choose a username", "Short, easy to spell and close to your other handles."],
      ["Add a clear photo", "Your face or your work, readable at a small size."],
      ["Write two lines", "What you make, and what people get when they join."],
      ["Link your accounts", "Up to three, from Instagram, YouTube, X, Facebook, Pinterest and TikTok."],
    ],
    tips: ["My username matches my other accounts", "My introduction says what I make", "I have at least three public posts", "I previewed my profile as a fan", "My link works on a friend's phone"],
    faqs: [
      { q: "Which social accounts can I link?", a: "Instagram, YouTube, X, Facebook, Pinterest and TikTok. Free accounts can link up to three at the moment." },
      { q: "Can I see my profile the way fans do?", a: "Yes. Use Preview as Fan on your profile in the creator app." },
    ],
  },
  "content-protection": {
    facts: [["1", "device at a time for a fan account"], ["5", "devices at most for a creator account"], ["1 day", "after expiry, files are deleted"], ["Every", "subscriber post is checked"]],
    uses: [
      ["lock", "Membership check", "Zexy looks for an active membership before it opens a subscriber post."],
      ["link", "Temporary links", "A file link copied out of a subscriber post stops working."],
      ["drop", "Viewer watermark", "The viewing fan's Zexy name and the date, over your content."],
      ["block", "Block and report", "Stop one person, and ask our team to look at what they did."],
    ],
    steps: [
      ["Turn on the watermark", "It is under Settings in the creator app."],
      ["Set expiry dates", "Use them for drafts and anything time-limited."],
      ["Keep originals", "Dated source files are your best proof of ownership."],
      ["Act on a leak", "Screenshot it, report it, then look at the name on the watermark."],
    ],
    tips: ["The content watermark is on", "Two-step verification is on for my Google account", "I checked my active sessions this month", "I keep dated originals", "Nothing I posted would harm me if it leaked"],
    faqs: [
      { q: "Does Zexy block screenshots?", a: "No website can fully stop them. The watermark makes a leaked screenshot traceable to the account that took it." },
      { q: "What happens to files when a post expires?", a: "Fans can no longer open it, and its files are deleted about a day later." },
    ],
  },
};

type NicheExtra = Shot & {
  ideas: Card[];
  plans: [name: string, days: string, promise: string][];
  week: [day: string, text: string][];
  avoid: string[];
  faqs: Faq[];
};

export const NICHE_EXTRA: Record<string, NicheExtra> = {
  musicians: {
    photo: "guitar.webp",
    alt: "A hand plucking the strings of an acoustic guitar",
    ideas: [
      ["mic", "First take, last take", "The demo and the final side by side, with a minute on what changed."],
      ["music", "One part at a time", "Only the bass line, only the harmony. Players love this."],
      ["file", "Chord sheet", "A photo of your own handwritten chart, smudges included."],
      ["live", "Sound-check live", "Ten minutes before a show, for subscribers only."],
      ["heart", "Dedication", "Play a song for a member who had a hard week, if they are happy to be named."],
      ["bulb", "Name this song", "Post the tune without a title and use the best suggestion."],
    ],
    plans: [
      ["Front row", "30 days", "New songs a few days early and one requests live"],
      ["Rehearsal room", "90 days", "Raw takes, chord sheets and subscriber lives"],
      ["Album season", "60 days", "Follow one record from first demo to release"],
    ],
    week: [["Monday", "Voice note: the line you are stuck on."], ["Thursday", "A rehearsal take of up to three minutes."], ["Saturday", "Requests live in your busiest hour."]],
    avoid: ["Posting covers without checking the rights", "Promising a new song every week", "Going live next to a fan or a road", "Saving everything until it is perfect"],
    faqs: [
      { q: "Can I post cover songs on Zexy?", a: "Only if you have the permission you need. Covers, samples and backing tracks may belong to someone else, and the owner can ask us to remove them." },
      { q: "How long can an audio post be?", a: "Up to five minutes and 50 MB." },
    ],
  },
  "fitness-coaches": {
    photo: "barbell.webp",
    alt: "A barbell resting on a squat rack in a gym",
    ideas: [
      ["dumbbell", "One movement, done well", "A three-minute video with the two mistakes you see most."],
      ["calendar", "The week ahead", "A photo of the plan, so nobody has to guess on Monday."],
      ["mic", "Run with me", "Five minutes of audio cues for warm-ups or intervals."],
      ["food", "What I actually ate", "Ordinary meals, without claims about results."],
      ["live", "Train together", "Same day, same time, cameras optional for them."],
      ["check", "Form check", "Members send a clip in messages. You answer by voice."],
    ],
    plans: [
      ["Start here", "28 days", "Three sessions a week for beginners"],
      ["Strength block", "90 days", "A weekly plan, a live session and form checks"],
      ["Mobility month", "30 days", "Ten minutes a day, no equipment"],
    ],
    week: [["Sunday", "Post the plan for the week."], ["Wednesday", "Live session at a fixed time."], ["Friday", "Answer form checks in messages."]],
    avoid: ["Promising a number on the scale", "Giving medical advice", "Before and after photos without consent", "Advanced moves with no easier option"],
    faqs: [
      { q: "Can members send me videos for a form check?", a: "Yes. Subscribers can send photos, videos and voice messages, and you can reply the same way." },
      { q: "Can I run a programme with a fixed end?", a: "Yes. Set the plan's length in days to match your programme." },
    ],
  },
  teachers: {
    photo: "notebook.webp",
    alt: "A hand writing study notes in a ruled spiral notebook",
    ideas: [
      ["video", "One idea, three minutes", "A single concept is easier to replay than a long lecture."],
      ["image", "Solved on paper", "A photo of the working, not only the answer."],
      ["mic", "Recap to go", "A short audio summary for the bus."],
      ["live", "Doubt hour", "Open questions two days before a test."],
      ["bulb", "Common mistakes", "The five errors you correct most often."],
      ["check", "Practice sheet", "Two photos: questions now, answers on Sunday."],
    ],
    plans: [
      ["Evening batch", "30 days", "Short lessons and a weekly doubt hour"],
      ["Exam month", "45 days", "Practice sheets and live problem solving"],
      ["English at work", "60 days", "Phrases, role play and voice feedback"],
    ],
    week: [["Monday", "A three-minute lesson on one idea."], ["Thursday", "Doubt hour, live for the batch."], ["Sunday", "Worked answers and an audio recap."]],
    avoid: ["Enrolling anyone under 18", "Sharing textbook pages you do not own", "Posting student work without asking", "Teaching five topics in one video"],
    faqs: [
      { q: "Can I teach school students on Zexy?", a: "No. Everyone on Zexy must be 18 or over, so it suits college students, working people and adult learners." },
      { q: "Can I run two batches at once?", a: "Free accounts include one plan at the moment, so run one batch at a time, or teach both groups in the same plan and say in the title who each post is for." },
    ],
  },
  comedians: {
    photo: "stage.svg",
    alt: "Drawing of a microphone under a spotlight on an empty stage",
    ideas: [
      ["clock", "Draft of the day", "A joke that disappears after 24 hours."],
      ["mic", "Two versions", "Same joke, two endings. Members tell you which one lands."],
      ["eye", "Annotated set", "Explain why each line is where it is."],
      ["live", "Writing room", "Write live and let the comments throw in tags."],
      ["smile", "It died", "Audio of the joke that did not work, with the post-mortem."],
      ["calendar", "Green room note", "A voice message right before you go on."],
    ],
    plans: [
      ["Open mic", "30 days", "Rough jokes and one live writing session"],
      ["Green room", "60 days", "Show-day notes and early clips"],
      ["Special season", "90 days", "Follow an hour of material as it gets built"],
    ],
    week: [["Tuesday", "A rough bit that expires in a day."], ["Friday", "Voice note from the green room."], ["Sunday", "What worked, what died, and why."]],
    avoid: ["Filming the audience without consent", "Posting a closing joke without the watermark", "Targeting private people", "Explaining the joke in public first"],
    faqs: [
      { q: "Can I make a post disappear?", a: "Yes. Set it to expire after an hour, a day, a week or a month. Its files are deleted about a day after it expires." },
      { q: "Can I record other performers?", a: "Only with their permission. The same goes for anyone in the audience who can be recognised." },
    ],
  },
  artists: {
    photo: "watercolour.webp",
    alt: "A hand painting a small watercolour landscape on a block of paper",
    ideas: [
      ["brush", "Blank to finished", "A sped-up process video in under three minutes."],
      ["trash", "The abandoned one", "Show a piece you gave up on and say when you knew."],
      ["drop", "Palette notes", "The colours you used and the one you regret."],
      ["live", "Draw my pet", "Take subject requests in a subscriber live."],
      ["image", "Detail and distance", "Two photos: the whole piece and a close-up."],
      ["bag", "Which should I print?", "Add designs as products and watch the saves."],
    ],
    plans: [
      ["Sketchbook", "30 days", "Pages, palettes and one live drawing"],
      ["Studio visit", "60 days", "Process videos and early looks at new work"],
      ["Learn with me", "90 days", "A technique each week, with feedback"],
    ],
    week: [["Tuesday", "Two photos from the sketchbook."], ["Friday", "A short process video."], ["Sunday", "Live drawing with requests."]],
    avoid: ["Uploading print-size files", "Hiding the use of AI tools", "Tracing without credit or permission", "Showing only finished work"],
    faqs: [
      { q: "Can I sell prints on Zexy?", a: "Not yet. You can show them as products, and fans can like and save them." },
      { q: "Do I need to label AI-made art?", a: "If an image was made or changed with AI and could be taken as real, label it clearly in the post." },
    ],
  },
  "food-creators": {
    photo: "cake.webp",
    alt: "A slice of layered chocolate cake on a white plate with chocolate sauce",
    ideas: [
      ["food", "The full recipe", "Quantities, swaps and the step people skip."],
      ["mic", "Listen to this", "The sound of oil at the right temperature."],
      ["heart", "From my family", "An old recipe and the person who taught you."],
      ["trash", "It flopped", "What went wrong and how to rescue it."],
      ["live", "Cook-along", "Sunday lunch together, step by step."],
      ["bag", "Market run", "Two photos of what was good this week and what it cost."],
    ],
    plans: [
      ["Weeknight table", "30 days", "Two quick dinners a week, with swaps"],
      ["Sunday kitchen", "60 days", "A cook-along every other weekend"],
      ["Festival sweets", "21 days", "One sweet at a time, in the run-up"],
    ],
    week: [["Wednesday", "A full recipe with your notes."], ["Friday", "The ingredient list for Sunday."], ["Sunday", "Cook-along, live for subscribers."]],
    avoid: ["Leaving out allergens", "Health claims you cannot support", "Copying a recipe without credit", "Starting a live with nothing chopped"],
    faqs: [
      { q: "Where do I put the written recipe?", a: "In the post's description, under your photos or video. Fans can save the post to find it again." },
      { q: "Can people cook along with me?", a: "Yes. Start a live for everyone or for subscribers, and pin a comment with the current step." },
    ],
  },
};

type GuideExtra = Shot & {
  takeaways: string[];
  mistakes: [mistake: string, instead: string][];
  checklist: string[];
  related: string[]; // feature slugs
  faqs: Faq[];
};

export const GUIDE_EXTRA: Record<string, GuideExtra> = {
  "start-a-membership": {
    photo: "desk.webp",
    alt: "A tidy wooden desk with a computer, a keyboard and a pen",
    takeaways: ["Begin with twenty people, not twenty thousand.", "Offer one clear thing each week.", "Post five times before you invite anyone.", "Review after a month and drop what nobody missed."],
    mistakes: [
      ["A plan with ten perks", "One perk, described in one sentence"],
      ["“Exclusive content” as the offer", "Name the thing: “the full rehearsal take, every Friday”"],
      ["One big announcement", "A short mention, every week"],
      ["Daily posts that stop in week three", "One post a week that never stops"],
    ],
    checklist: ["Write down twenty people who would join", "Finish the sentence “When you join, every week you get…”", "Create one plan with a plain name", "Publish five posts, some public", "Put the Zexy link in your bio", "Message five people yourself", "Set a date to review the first month"],
    related: ["memberships", "creator-profile", "exclusive-posts"],
    faqs: [
      { q: "How many followers do I need to start a membership?", a: "There is no minimum. What matters is whether some people already reply to you, share your work or ask for more." },
      { q: "Should I charge from the start?", a: "On Zexy you cannot charge yet, so your first members join for free. Use the time to learn what they value." },
    ],
  },
  "first-live-stream": {
    photo: "phone.webp",
    alt: "A phone with its clock on the screen, standing at an angle",
    takeaways: ["Sound matters more than picture.", "Start on time, even with two viewers.", "Plan thirty minutes in four parts.", "Read each question aloud before you answer."],
    mistakes: [
      ["Waiting for more people to arrive", "Start, and repeat the plan at minute ten"],
      ["A window behind you", "Turn round so the light falls on your face"],
      ["Arguing with a troll", "Remove the comment and carry on"],
      ["Ending with “so, yeah, bye”", "Say when the next one is"],
    ],
    checklist: ["Announce the time the day before", "Record a one-minute sound test", "Charge the phone and find the cable", "Turn on do not disturb", "Write three talking points on paper", "Remind people an hour before", "Write down the best question afterwards"],
    related: ["live-streaming", "messages", "audience-insights"],
    faqs: [
      { q: "How long should my first live be?", a: "About thirty minutes. It is long enough for people to arrive and short enough to keep your energy up." },
      { q: "What if nobody comes?", a: "Carry on as planned and treat it as a rehearsal. Ask two friends to join so there is someone to talk to." },
    ],
  },
  "what-to-post-for-subscribers": {
    photo: "watercolour.webp",
    alt: "An artist at work on a small watercolour painting",
    takeaways: ["Closer beats bigger.", "Half your ideas are already on your phone.", "Ask members to decide something.", "About three hours a week is enough."],
    mistakes: [
      ["Posting the same thing everywhere", "Give members the part others did not see"],
      ["Only polished work", "Mix in drafts, notes and mistakes"],
      ["Guessing what people want", "Offer two options and ask"],
      ["Making everything new", "Turn one public post into two for members"],
    ],
    checklist: ["Pick three ideas from the list above", "Find two unused photos on your phone", "Record one voice note under five minutes", "Ask members one question", "Put your posting days in a calendar"],
    related: ["exclusive-posts", "live-streaming", "memberships"],
    faqs: [
      { q: "How often should I post for subscribers?", a: "Once or twice a week suits most creators. A steady rhythm matters more than the number." },
      { q: "What formats can I use?", a: "A post on Zexy can hold up to two photos, one video of up to three minutes, or one audio file of up to five minutes." },
    ],
  },
  "protect-your-content": {
    photo: "phone.webp",
    alt: "A phone with its clock on the screen, standing at an angle",
    takeaways: ["Anything on a screen can be copied.", "Dated originals are your best proof.", "Your Google account is the key to your Zexy account.", "Report first. Do not argue with the person who copied you."],
    mistakes: [
      ["A huge logo across the picture", "A watermark that names the viewer"],
      ["Deleting the originals to save space", "Keep them, with their dates"],
      ["Threatening the person in public", "Screenshot, then use the site's report form"],
      ["One password used everywhere", "A strong one, plus two-step verification"],
    ],
    checklist: ["Turn on the content watermark", "Turn on two-step verification for Google", "Sign out of devices I do not recognise", "Back up originals with their dates", "Get written permission from people I show", "Set an expiry on my next time-limited post"],
    related: ["content-protection", "exclusive-posts", "messages"],
    faqs: [
      { q: "Is it illegal to reshare my subscriber posts?", a: "Copying someone's work without permission usually infringes their copyright, and it breaks our terms. For advice on a particular case, speak to a lawyer." },
      { q: "Where do I report private images shared without consent?", a: "Report them on the site where they appear and at cybercrime.gov.in. If it happens on Zexy, report the post or email us with “Urgent” in the subject." },
    ],
  },
};

/** Plain explanations under each policy. They repeat the policy in simpler words and add no new promises. */
export const LEGAL_EXTRA: Record<string, { words: [word: string, meaning: string][]; faqs: Faq[] }> = {
  "/terms-of-service": {
    words: [["Creator", "Someone who publishes posts, runs plans or goes live on Zexy."], ["Fan", "Someone who follows, joins or messages creators."], ["Membership", "Access to one creator's subscriber posts, subscriber lives and messages for a set number of days."], ["Infringe", "To use someone's work or rights without the permission the law requires."]],
    faqs: [
      { q: "Does Zexy own what I post?", a: "No. You keep ownership. You allow Zexy to store, convert and show it so the service works, and that permission ends when the content is deleted, apart from short-lived backups and anything the law has us keep." },
      { q: "Can I share my account with a friend?", a: "No. Accounts are personal. A fan account works on one device at a time." },
      { q: "What if my account is suspended by mistake?", a: "Write to us and a person will look again. The Grievance Redressal page has the steps and time limits." },
    ],
  },
  "/privacy-policy": {
    words: [["Personal data", "Any information about you, such as your name, email address or how you use Zexy."], ["Consent", "Your agreement to a use of your data. You can withdraw it."], ["IP address", "A number that identifies your internet connection."], ["Notification token", "A code that lets us send alerts to your device."]],
    faqs: [
      { q: "Can a creator see my phone number?", a: "No. Creators never receive a fan's mobile number, email address or date of birth." },
      { q: "How do I get a copy of my data?", a: "Write to us from your account's email address. It is free, and we answer within 7 days." },
      { q: "Does Zexy show me adverts based on my data?", a: "No. We do not use your data for advertising, and we do not sell it." },
    ],
  },
  "/community-guidelines": {
    words: [["Consent", "A clear yes from the person shown, which they can take back."], ["Impersonation", "Pretending to be another person, brand or organisation."], ["AI-made", "Created or changed with artificial intelligence tools."], ["Scraping", "Collecting data from Zexy with automated tools."]],
    faqs: [
      { q: "Are the rules looser for subscriber-only posts?", a: "No. The same rules apply to public posts, subscriber posts, messages and live streams." },
      { q: "Will someone know that I reported them?", a: "We do not tell them who reported them." },
      { q: "Is parody allowed?", a: "Yes, if it is clearly labelled and follows the other rules." },
    ],
  },
  "/creator-terms": {
    words: [["Plan", "The membership you offer, with a name, a length and a description."], ["Member", "A fan with an active membership to your profile."], ["Payout", "Money sent to a creator. Zexy has no payouts today."]],
    faqs: [
      { q: "Can I post the same work on other platforms?", a: "Yes. Zexy does not ask for exclusivity." },
      { q: "Can I add members to my WhatsApp group or mailing list?", a: "Only if you ask them first. Their details are for running your membership." },
      { q: "What if I need a break?", a: "Tell your members first. You can also deactivate your account, which hides your profile until you write to us." },
    ],
  },
  "/refund-policy": {
    words: [["Refund", "Money returned after a payment."], ["Renewal", "When a membership starts again after it ends. On Zexy this never happens by itself."], ["Cancellation", "Ending a membership before its last day."]],
    faqs: [
      { q: "Do I need to cancel my free membership?", a: "No. It ends after the number of days shown on the plan." },
      { q: "I paid someone who said they were from Zexy. What now?", a: "That was not us. Call 1930, the national cyber fraud helpline, tell your bank as soon as you can, and send us the details." },
      { q: "Will my free plan start charging me?", a: "No. Free memberships will not turn into paid ones unless you agree." },
    ],
  },
  "/copyright-policy": {
    words: [["Copyright", "The right of the person who made a work to decide how it is used."], ["Fair dealing", "Limited uses that Indian law allows without permission, such as some criticism or review."], ["Trademark", "A name or logo that identifies a business."]],
    faqs: [
      { q: "Do I need to register my work before I complain?", a: "We ask for proof that you own the work or act for its owner. A link to the original or your source files can help." },
      { q: "Will the other person see my name?", a: "We may pass on your complaint, including your name, so they can answer it." },
      { q: "My post was removed but I had permission. What can I do?", a: "Reply to our notice with an explanation and any proof. We will look again and tell both sides." },
    ],
  },
  "/child-safety": {
    words: [["CSAE", "Child sexual abuse and exploitation."], ["CSAM", "Child sexual abuse material, in any form, including drawings and AI-made images."], ["Grooming", "Building contact with a child for sexual purposes."]],
    faqs: [
      { q: "Should I save the material as proof?", a: "No. Do not download, copy or forward it. Send us the username or a link." },
      { q: "Can I report without a Zexy account?", a: "Yes. Email us with “Urgent” in the subject. If a child is in danger now, call 112, or Childline on 1098 in India." },
      { q: "Can parents post photos with their children?", a: "An ordinary, safe setting such as a family photo is allowed with a parent's or guardian's consent. Anything that sexualises or endangers a child is banned." },
    ],
  },
  "/grievance-redressal": {
    words: [["Grievance", "A formal complaint about content, an account, privacy or a decision we made."], ["Grievance Officer", "The named person who must receive and deal with complaints."], ["Grievance Appellate Committee", "A government body you can appeal to if our answer does not settle it."]],
    faqs: [
      { q: "How fast will I hear back?", a: "We confirm complaints within 24 hours, act on intimate images and impersonation within 2 hours, and resolve other complaints within 7 days." },
      { q: "Do I need a Zexy account to complain?", a: "No. Give us your name and how to reach you, and your username only if you have one." },
      { q: "What if I disagree with the decision?", a: "You can appeal to a Grievance Appellate Committee at gac.gov.in within 30 days of our decision, or go to court." },
    ],
  },
  "/cookie-policy": {
    words: [["Cookie", "A small piece of text a website stores in your browser."], ["Browser storage", "Another place where a website can keep settings on your device."], ["Tracker", "Code that follows what you do. This website has none."]],
    faqs: [
      { q: "Why is there no cookie banner?", a: "This website sets no cookies, so there is nothing to ask about." },
      { q: "What happens if I clear my browser data?", a: "On the fan website you are signed out and your theme and text size go back to their defaults." },
      { q: "Can I block the sign-in cookie?", a: "You can, but then the fan website cannot keep you signed in." },
    ],
  },
  "/delete-account": {
    words: [["Deactivate", "Hide a creator account without erasing it."], ["Delete", "Hide the account at once and erase its data after 30 days."], ["Backup", "A safety copy of our database, which expires by itself."]],
    faqs: [
      { q: "Can I change my mind after deleting?", a: "No. You cannot cancel it or sign in again during the 30 days. After that you can use the same Google account to start from nothing." },
      { q: "Do I need the app to delete my account?", a: "No. Fans can do it on the fan website, and anyone can email us from the address of their Zexy account." },
      { q: "What is kept after 30 days?", a: "A few registration details until day 180, as Indian rules require, along with an empty account record, any payment records, and reports about the account." },
    ],
  },
  "/accessibility": {
    words: [["WCAG", "Web Content Accessibility Guidelines, the international standard for usable websites."], ["Screen reader", "Software that reads a page aloud or sends it to a braille display."], ["Barrier", "Anything that stops a person from finishing what they came to do."]],
    faqs: [
      { q: "Can I make the text bigger?", a: "Yes. Use your browser's zoom on this website. The fan website also has its own text size setting." },
      { q: "Do videos have captions?", a: "Not always. Creators' videos and lives may have none." },
      { q: "Can you do something for me if a page does not work?", a: "Yes. If a barrier stops you from finishing something, such as deleting your account or sending a report, we will do it for you by email." },
    ],
  },
  "/security": {
    words: [["Session", "One signed-in device."], ["Two-step verification", "A second check, such as a phone prompt, after your password."], ["Good faith", "Testing honestly, without harming people or taking data."]],
    faqs: [
      { q: "Will Zexy ever ask for my password?", a: "No. We never ask for your Google password, a one-time code or a payment." },
      { q: "I think someone is in my account. What should I do?", a: "Sign out of all sessions, secure your Google account and write to us." },
      { q: "Is there a reward for finding a bug?", a: "Not at the moment. If you act in good faith and follow the testing rules, we will not take legal action over your report." },
    ],
  },
};
