export type Faq = { q: string; a: string };
export type Block = { h: string; p?: string[]; items?: string[] };
export type Doc = {
  slug: string;
  name: string; // short, for links
  title: string; // the page's h1 and <title>
  description: string;
  intro: string;
  blocks: Block[];
};
export type Art = "plans" | "posts" | "live" | "messages" | "products" | "insights" | "profile";

export const FEATURES: (Doc & { art: Art; faqs: Faq[] })[] = [
  {
    slug: "memberships",
    art: "plans",
    name: "Memberships",
    title: "Membership plans for your fans",
    description:
      "Create your own membership plans on Zexy. Choose the name, length and perks, and decide which posts are for members only.",
    intro: "Turn casual followers into members. You name the plan, set how long it lasts and choose what it opens up.",
    blocks: [
      {
        h: "Plans that work the way you do",
        p: [
          "A plan can last a day, a month, a season or a whole year. Give it a name your fans will recognise and describe what they get, in your own words.",
          "You can take a plan off your profile when you no longer want new members on it.",
        ],
      },
      {
        h: "Decide who sees each post",
        items: [
          "Public posts are open to anyone who visits your profile.",
          "Subscriber posts stay locked until a fan joins.",
          "You choose the audience for every post, so you can mix open and members-only posts.",
        ],
      },
      {
        h: "What members get",
        items: [
          "Your subscriber-only photos, videos and audio.",
          "Live streams that you open to subscribers only.",
          "The option to message you directly.",
          "An alert when you go live, if they have notifications on.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do fans pay to join a plan?",
        a: "Not today. Paid plans are not available yet, so fans join for free. We will publish prices and payment terms before that changes.",
      },
      {
        q: "What happens when a membership ends?",
        a: "The fan loses access to subscriber-only posts, subscriber lives and messages with you until they join again.",
      },
    ],
  },
  {
    slug: "exclusive-posts",
    art: "posts",
    name: "Exclusive posts",
    title: "Exclusive photo, video and audio posts",
    description:
      "Share photos, videos and audio with everyone or with subscribers only. Save drafts, set posts to expire and add a traceable watermark.",
    intro: "Post the things that never fit a public feed: raw takes, rough drafts, outtakes and voice notes.",
    blocks: [
      {
        h: "One post, the formats you already make",
        items: [
          "One or two photos, up to 50 MB each.",
          "One video of up to three minutes and 500 MB.",
          "One audio file of up to five minutes and 50 MB.",
          "Titles, descriptions and tags to tell fans what they are looking at.",
        ],
      },
      {
        h: "Publish on your own terms",
        p: [
          "Keep a post as a draft until it is ready. If something is only meant to be around for a while, set it to expire after an hour, a day, a week or a month.",
        ],
      },
      {
        h: "A watermark that points back",
        p: [
          "Turn on the content watermark and each fan sees their own Zexy name and the date over your posts. If a screenshot turns up elsewhere, you have a lead on where it came from.",
          "No website can fully stop someone from capturing a screen. The watermark makes sharing traceable. It does not make it impossible.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can fans save posts?",
        a: "Fans can like and save posts inside Zexy to find them again. Saving keeps the post in their Zexy account.",
      },
      {
        q: "Who owns what I post?",
        a: "You do. You only give Zexy permission to store, process and show it so that the service works.",
      },
    ],
  },
  {
    slug: "live-streaming",
    art: "live",
    name: "Live streaming",
    title: "Live streaming for everyone or just subscribers",
    description:
      "Go live from your phone on Zexy. Open the stream to everyone or keep it for subscribers, read comments, reply and pin the best ones.",
    intro: "Go live from your phone, for everybody or only for the people who joined you.",
    blocks: [
      {
        h: "Choose the room before you start",
        p: [
          "An open live is a good way to meet new fans. A subscriber live is a smaller room for rehearsals, questions and early looks. Zexy checks each viewer's membership when they join, so a shared link does not get around it.",
        ],
      },
      {
        h: "Run the stream from your phone",
        items: [
          "Switch between the front and back cameras.",
          "Go full screen and keep comments in view.",
          "Reply to a comment, pin it for everyone or remove it.",
          "Your subscribers are notified when you start.",
        ],
      },
      {
        h: "If your connection drops",
        p: ["A short drop does not end your stream. You have about a minute to come back before the live is closed."],
      },
    ],
    faqs: [
      {
        q: "Do viewers need an app?",
        a: "No. Fans watch in their phone's browser at fan.zexy.live after signing in with Google.",
      },
      {
        q: "Can I stream from a computer?",
        a: "Not at the moment. Live streams start from the Zexy Creator app on a phone.",
      },
    ],
  },
  {
    slug: "messages",
    art: "messages",
    name: "Messages",
    title: "Direct messages with your subscribers",
    description:
      "Talk to your subscribers one to one on Zexy. Send text, photos, video and voice, pin important people, mute, and block anyone who crosses a line.",
    intro:
      "Only fans with an active subscription can message you, so your messages stay a place for people who chose to be there.",
    blocks: [
      {
        h: "More than text",
        p: [
          "Send photos, videos and voice messages as well as text. Reply to a particular message, correct one you sent, or delete it.",
        ],
      },
      {
        h: "Keep it manageable",
        items: [
          "Pin the people you want at the top.",
          "Mute someone without telling them.",
          "Clear old messages when you want a fresh start.",
        ],
      },
      {
        h: "You decide who can reach you",
        p: [
          "Block a fan and they can no longer message you. If someone breaks the rules, report them and our team will review it.",
          "Messages are visible to the two people in them, and to our team only when needed to look into a report or meet a legal duty.",
        ],
      },
    ],
    faqs: [
      { q: "Can anyone message a creator?", a: "No. A fan needs an active subscription to that creator." },
      {
        q: "Do I have to reply to everyone?",
        a: "No. Replying is up to you. Tell fans in your plan description what they can expect.",
      },
    ],
  },
  {
    slug: "products",
    art: "products",
    name: "Product showcase",
    title: "Show your products on your profile",
    description:
      "Add your merchandise, art, courses or downloads to your Zexy profile with photos, a description and a category, and see what fans like and save.",
    intro: "Give the things you make a proper place on your profile, next to the posts that inspired them.",
    blocks: [
      {
        h: "A simple catalogue",
        items: [
          "Up to three photos for each product.",
          "A name and a full description.",
          "Categories for digital, fashion, art, fitness and everything else.",
        ],
      },
      {
        h: "Find out what people want",
        p: ["Fans can like and save products. That is useful to know before you print two hundred T-shirts."],
      },
      {
        h: "Selling is not switched on yet",
        p: [
          "For now this is a showcase. Fans cannot buy products on Zexy, and Zexy does not take orders or ship anything. We will say so clearly when that changes.",
        ],
      },
    ],
    faqs: [{ q: "Can fans buy my products on Zexy?", a: "Not yet. They can view, like and save them." }],
  },
  {
    slug: "audience-insights",
    art: "insights",
    name: "Audience insights",
    title: "Audience insights that help you plan",
    description:
      "See how your subscribers grow month by month, their age groups and gender split, where they live and when they are most active.",
    intro: "Know who is there and when they turn up, then plan your week around it.",
    blocks: [
      {
        h: "What you can see",
        items: [
          "New subscribers month by month.",
          "Age groups and gender split.",
          "The places most of your fans live.",
          "The hours of the day they are most active, in Indian time.",
        ],
      },
      {
        h: "How to use it",
        p: [
          "Go live in your busiest hour. Pick a language and references that suit where your fans are. If growth jumps in one month, look at what you posted and do more of it.",
        ],
      },
      {
        h: "What the numbers are based on",
        p: [
          "Insights come from details your subscribers gave Zexy and how they use it. With only a few subscribers the numbers will swing a lot, so give it time.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Zexy show data from my other accounts?",
        a: "Zexy can show public follower counts for social accounts you link. Insights cover your Zexy subscribers only.",
      },
    ],
  },
  {
    slug: "creator-profile",
    art: "profile",
    name: "Creator profile",
    title: "A creator profile with one link to share",
    description:
      "Get a zexy.live/@username link for your bio, with your introduction, category, social accounts, plans, posts and products on one page.",
    intro: "One short link that shows who you are, what you make and how to join.",
    blocks: [
      {
        h: "Your own address",
        p: [
          "Your username becomes your link: zexy.live/@yourname. It opens your profile in any phone browser, and visitors can look around before they sign in.",
        ],
      },
      {
        h: "What fans see",
        items: [
          "Your photo, name, introduction and category.",
          "The plans they can join.",
          "Your public posts, and which ones are for subscribers.",
          "Your products and links to your social accounts.",
        ],
      },
      {
        h: "Show the following you already have",
        p: [
          "Link your social accounts and Zexy can show their public follower counts, so new visitors know they have found the right person.",
        ],
      },
    ],
    faqs: [
      { q: "Do fans need an account to see my profile?", a: "No. They sign in when they want to join, comment or message." },
      {
        q: "Can I hide my profile?",
        a: "Yes. Switching to a fan account or deactivating your account hides it from fans.",
      },
    ],
  },
  {
    slug: "content-protection",
    art: "posts",
    name: "Content protection",
    title: "Content protection for subscriber posts",
    description:
      "How Zexy protects subscriber posts: membership checks, temporary file links, viewer watermarks, expiry dates, blocking and reports.",
    intro: "Nothing on a screen is impossible to copy. Zexy makes copying harder, and easier to trace.",
    blocks: [
      {
        h: "Only members get in",
        items: [
          "Zexy checks the viewer's membership before it opens a subscriber post or live.",
          "Files in subscriber posts open through temporary links, so a copied link stops working.",
          "A fan account can be signed in on one device at a time.",
        ],
      },
      {
        h: "Leaks can be traced",
        p: ["With the watermark on, each viewer sees their own Zexy name and the date across your content."],
      },
      {
        h: "You can pull things back",
        items: [
          "Set a post to expire, and its files are deleted about a day after that.",
          "Delete a post at any time.",
          "Block a fan, or report them for our team to review.",
        ],
      },
      {
        h: "What it cannot do",
        p: [
          "It cannot stop someone photographing their screen with another phone. Do not post anything that would harm you if it got out.",
        ],
      },
    ],
    faqs: [
      {
        q: "What if my post appears somewhere else?",
        a: "Report it on that site and keep screenshots. If it is on Zexy, use Report in the post's menu. Our guide to protecting your content has the steps.",
      },
    ],
  },
];

export const NICHES: Doc[] = [
  {
    slug: "musicians",
    name: "Musicians",
    title: "Zexy for musicians and singers",
    description:
      "Share demos, raw takes and rehearsals with the fans who care most, and play subscriber-only live sets on Zexy.",
    intro: "A thirty-second clip gets you heard. The people who want the whole song need somewhere to go.",
    blocks: [
      {
        h: "What to share",
        items: [
          "Demos and voice notes as audio posts, before the final mix.",
          "Rehearsal takes of up to three minutes, mistakes included.",
          "Lyrics, chord sheets and the story behind a track.",
          "An unplugged live set for subscribers, with requests from the comments.",
        ],
      },
      {
        h: "A first month that works",
        p: [
          "Post one finished cover for everyone, then the raw take for subscribers. Follow it with a short live where fans choose the next song. Release that song to subscribers a few days before it goes public. By then members have had a hand in something, which is why they stay.",
        ],
      },
      {
        h: "Watch the rights",
        p: [
          "Covers, samples and backing tracks may belong to someone else. Make sure you have permission for anything you did not write or record.",
        ],
      },
    ],
  },
  {
    slug: "fitness-coaches",
    name: "Fitness coaches",
    title: "Zexy for fitness coaches and trainers",
    description: "Run weekly workouts, form checks and live training sessions for your community on Zexy.",
    intro: "Followers watch workouts. Members do them. Zexy helps you look after the second group.",
    blocks: [
      {
        h: "What to share",
        items: [
          "A weekly plan as a photo post, and a short video for each movement.",
          "Subscriber-only live sessions at a fixed time.",
          "Form checks in messages, using video fans send you.",
          "Audio cues for runs and warm-ups.",
        ],
      },
      {
        h: "Build plans around a goal",
        p: [
          "Set the plan's length to match a programme: 28 days for a beginner block, 90 for strength. A clear start and finish is easier to commit to than an open-ended promise.",
        ],
      },
      {
        h: "Keep people safe",
        p: [
          "Tell members who a workout is suitable for and when to see a doctor. Do not promise results or give medical advice you are not qualified to give.",
        ],
      },
    ],
  },
  {
    slug: "teachers",
    name: "Teachers and educators",
    title: "Zexy for teachers and educators",
    description: "Teach a small group properly with lesson videos, live doubt sessions and direct messages on Zexy.",
    intro: "Public videos explain a topic. A small group lets you find out who is still stuck.",
    blocks: [
      {
        h: "What to share",
        items: [
          "Short video lessons of up to three minutes, with your notes as a separate photo post.",
          "Live doubt-clearing sessions before a test.",
          "Short audio recaps students can replay on the way to class.",
          "Answers to individual questions in messages.",
        ],
      },
      {
        h: "Organise it by batch",
        p: [
          "Name your plan after the batch and set its length to match the course. Free accounts include one plan at the moment, so start each new batch when the last one ends.",
        ],
      },
      {
        h: "Adults only",
        p: [
          "Everyone on Zexy must be 18 or over. It suits college students, working professionals and adult learners. It is not a place to teach school children.",
        ],
      },
    ],
  },
  {
    slug: "comedians",
    name: "Comedians",
    title: "Zexy for comedians and performers",
    description:
      "Test new material with fans who get your humour, share longer sets and go live with subscribers on Zexy.",
    intro: "New jokes need a friendly room before they need a big one.",
    blocks: [
      {
        h: "What to share",
        items: [
          "Rough bits for subscribers, posted to expire after a day.",
          "The part of a set you cut from the public clip.",
          "Live writing sessions where comments decide the tag line.",
          "Audio of the show that went wrong, and why.",
        ],
      },
      {
        h: "Protect unreleased material",
        p: [
          "Turn on the watermark before posting anything you plan to use on stage. Set an expiry so half-finished jokes do not outlive their purpose.",
        ],
      },
      {
        h: "Know where the line is",
        p: [
          "Comedy has room on Zexy. Harassment, hate and threats do not. Our community guidelines explain the difference.",
        ],
      },
    ],
  },
  {
    slug: "artists",
    name: "Artists and designers",
    title: "Zexy for artists and designers",
    description:
      "Share process videos, sketchbooks and finished pieces, and show your prints and products on your Zexy profile.",
    intro: "People who love your work want to see how it gets made. That is worth a membership.",
    blocks: [
      {
        h: "What to share",
        items: [
          "Process videos from blank page to finished piece.",
          "Sketchbook pages and abandoned ideas.",
          "Live drawing sessions with subject requests from subscribers.",
          "Prints and originals in your product showcase.",
        ],
      },
      {
        h: "Let fans tell you what to make",
        p: [
          "Add two or three designs as products and see which gets saved most. It is a cheap way to choose what to print.",
        ],
      },
      {
        h: "Before you upload",
        p: [
          "Post images large enough to enjoy and too small to print. If you use AI tools in a piece, say so in the description.",
        ],
      },
    ],
  },
  {
    slug: "food-creators",
    name: "Food creators",
    title: "Zexy for chefs and food creators",
    description: "Share full recipes, cook along live and answer kitchen questions from your most loyal fans on Zexy.",
    intro: "The reel makes people hungry. The full recipe, with your notes, is what they come back for.",
    blocks: [
      {
        h: "What to share",
        items: [
          "Complete recipes with quantities and swaps.",
          "Weekend cook-alongs, live for subscribers.",
          "Voice notes on technique, like how onions should sound when they are ready.",
          "Regional and family recipes with the story attached.",
        ],
      },
      {
        h: "Make live cooking work",
        p: [
          "Post the ingredient list two days early. Start with everything chopped. Pin a comment with the current step, so people who join late can catch up.",
        ],
      },
      {
        h: "Mention allergens",
        p: ["List common allergens in the description and be clear about substitutions you have not tried yourself."],
      },
    ],
  },
];

export const GUIDES: (Doc & { minutes: number })[] = [
  {
    slug: "start-a-membership",
    minutes: 4,
    name: "How to start a membership",
    title: "How to start a membership for your followers",
    description:
      "A practical guide for creators in India: what to offer, how to name your plan, how to invite people and what to do in the first month.",
    intro:
      "You do not need a huge following to start a membership. You need a clear offer and a schedule you can keep.",
    blocks: [
      {
        h: "Start with the people who already reply",
        p: [
          "Look at who comments on most of your posts, sends thoughtful messages or shares your work without being asked. Write down twenty names. Your membership is for them first. If you cannot think what those twenty would want, ask five of them.",
        ],
      },
      {
        h: "Offer one thing, clearly",
        p: [
          "A long list of perks is hard to deliver and hard to understand. Finish this sentence instead: “When you join, every week you get…”",
        ],
        items: [
          "A singer: the full rehearsal take.",
          "A trainer: next week's plan and one live session.",
          "A cook: the complete recipe with notes.",
        ],
      },
      {
        h: "Keep the promise small",
        p: [
          "Promise a little less than you can manage. One good post a week for a year is better than daily posts for three weeks and then silence. Add more once the habit holds.",
        ],
      },
      {
        h: "Write a plan people understand",
        p: [
          "Use a plain name. “Rehearsal room” says more than “Gold tier”. In the description, state what members get, how often, and whether you reply to messages.",
        ],
      },
      {
        h: "Post before you invite",
        p: [
          "Publish at least five posts first, some public and some for subscribers. Nobody wants to join an empty room.",
        ],
      },
      {
        h: "Invite people more than once",
        p: [
          "Put your Zexy link in your bio. Mention it at the end of posts where it fits. Show a glimpse of what members saw this week. Most followers will miss your first announcement, so repeat it.",
        ],
      },
      {
        h: "Review after a month",
        items: [
          "Which post got the most response?",
          "What took longest to make, and was it worth it?",
          "Who left, and did you ask why?",
        ],
        p: ["Drop whatever drained you and nobody noticed. Keep what people talked about."],
      },
    ],
  },
  {
    slug: "first-live-stream",
    minutes: 3,
    name: "Your first live stream",
    title: "First live stream checklist for creators",
    description:
      "Everything to check before you go live from your phone: light, sound, internet, a simple running order and what to do with comments.",
    intro:
      "Most first lives go wrong for dull reasons: a low battery, an echo or nothing to say in minute four. All of them are easy to prevent.",
    blocks: [
      {
        h: "The day before",
        items: [
          "Tell people the time, and say it again an hour before you start.",
          "Write down three things you want to cover.",
          "Do a private test recording in the same spot and listen with headphones.",
        ],
      },
      {
        h: "Light and sound",
        p: [
          "Face a window or a lamp. Do not sit with it behind you. Sound matters more than picture: choose a small room with curtains or a bed in it, switch off the fan if you can, and use wired earphones with a mic if you have nothing better.",
        ],
      },
      {
        h: "Phone and internet",
        items: [
          "Charge the phone and keep it plugged in.",
          "Turn on do not disturb so calls do not interrupt.",
          "Prop it up at eye level. A stack of books is fine.",
          "Stand near the router, or use mobile data if it is faster.",
        ],
      },
      {
        h: "A running order for thirty minutes",
        items: [
          "0 to 3: say hello and what is coming. Do not wait for the crowd.",
          "3 to 12: the main thing you promised.",
          "12 to 25: questions and requests.",
          "25 to 30: what is next, and how to join.",
        ],
      },
      {
        h: "Handling comments",
        p: [
          "Read the question aloud before answering, since most viewers will not have seen it. Pin whatever newcomers need to know. Remove abuse without discussing it.",
        ],
      },
      { h: "Afterwards", p: ["Write down the best question you got. It is your next post."] },
    ],
  },
  {
    slug: "what-to-post-for-subscribers",
    minutes: 3,
    name: "What to post for subscribers",
    title: "What to post for subscribers: 20 ideas",
    description:
      "Twenty ideas for subscriber-only posts, grouped by effort, plus a simple weekly rhythm for creators who are short on time.",
    intro: "Subscriber posts do not have to be bigger than your public ones. They have to be closer.",
    blocks: [
      {
        h: "Five minutes or less",
        items: [
          "A voice note about your day at work.",
          "A photo you chose not to post publicly, and why.",
          "Two options and a question: which one?",
          "A screenshot of your notes for the next idea.",
          "Something you are reading, watching or listening to.",
        ],
      },
      {
        h: "Made from what you already have",
        items: [
          "The part you cut from a public video.",
          "Bloopers.",
          "Two outtakes from one shoot.",
          "An old piece with today's commentary.",
          "The first draft next to the final.",
        ],
      },
      {
        h: "Worth an afternoon",
        items: [
          "A tutorial, split into short parts.",
          "A tour of your setup and what it cost.",
          "Answers to ten subscriber questions.",
          "An early release, a few days ahead of everyone else.",
          "A step-by-step breakdown of your best-known work.",
        ],
      },
      {
        h: "Made together",
        items: [
          "A live session where subscribers choose the topic.",
          "A challenge, with results shared at the end of the week.",
          "Feedback on work your subscribers send you.",
          "A poll in the comments of a live, acted on straight away.",
          "A thank-you post naming people who helped, with their permission.",
        ],
      },
      {
        h: "A weekly rhythm",
        p: [
          "Try one quick post, one made from existing material and one live or longer piece every second week. That is about three hours a week for most people.",
        ],
      },
    ],
  },
  {
    slug: "protect-your-content",
    minutes: 4,
    name: "Protect your content",
    title: "How to protect your content online",
    description:
      "How creators can reduce leaks and copying: watermarks, expiry, sensible habits, and what to do when your work appears somewhere else.",
    intro:
      "Anything that can be seen on a screen can be copied. You cannot prevent all of it, but you can make it rarer, traceable and easier to take down.",
    blocks: [
      {
        h: "Before you post",
        items: [
          "Keep the original files with their dates. They are your best proof.",
          "Check the background for addresses, number plates and documents.",
          "Get written permission from everyone who appears.",
          "Never post something that would harm you if it leaked.",
        ],
      },
      {
        h: "While it is up",
        items: [
          "Turn on the content watermark in the Zexy Creator app, under Settings.",
          "Set an expiry on anything time-limited.",
          "Keep work-in-progress for subscribers, not public posts.",
        ],
      },
      {
        h: "Secure your account",
        p: [
          "You sign in to Zexy with Google, so your Google account is the key to it. Use a strong password and turn on two-step verification. Check active sessions in Zexy settings now and then, and sign out of devices you do not recognise.",
        ],
      },
      {
        h: "If your work is copied",
        items: [
          "Take screenshots that show the address, account name and date.",
          "Do not threaten the person. Report the post on the site where it appears.",
          "Most large sites have a copyright form. Link to your original.",
          "On Zexy, use Report in the post's menu or follow our copyright policy.",
        ],
      },
      {
        h: "If private images are shared",
        p: [
          "This is a crime in India, and it is not your fault. Report it to the site at once and at cybercrime.gov.in, the national cybercrime portal. StopNCII.org can help stop adult intimate images from spreading across participating sites. If it happens on Zexy, write to us with “Urgent” in the subject.",
        ],
      },
    ],
  },
];

export const FAQS: { group: string; faqs: Faq[] }[] = [
  {
    group: "The basics",
    faqs: [
      {
        q: "What is Zexy?",
        a: "Zexy is a membership platform where creators share posts, go live and exchange messages with the fans who subscribe to them. Creators use the Zexy Creator app, and fans use fan.zexy.live on their phone.",
      },
      {
        q: "Is Zexy free?",
        a: "Yes. Creating an account, publishing and subscribing are all free today. Paid features are not available yet.",
      },
      { q: "Who can use Zexy?", a: "Anyone aged 18 or over who follows our terms and community guidelines." },
      {
        q: "Is adult content allowed?",
        a: "No. Pornography, sexually explicit content and offering sexual services are not allowed on Zexy.",
      },
      {
        q: "Do I have to leave Instagram or YouTube?",
        a: "No. Keep using them to reach new people. Zexy is for the fans who want to be closer to your work.",
      },
    ],
  },
  {
    group: "For creators",
    faqs: [
      {
        q: "How do I become a creator?",
        a: "Sign in to the Zexy Creator app with Google, choose a username, tell fans about yourself and confirm you are 18 or over. If you already use Zexy as a fan, you can switch to a creator account from your profile.",
      },
      {
        q: "Can I earn money on Zexy today?",
        a: "Not yet. Paid memberships, tips and product sales are switched off. You can build your membership now, and we will publish prices, fees and payout terms before payments start.",
      },
      { q: "Is there a follower minimum?", a: "No. You can start with any number of followers." },
      { q: "Which languages does the creator app support?", a: "English, Hindi and Marathi." },
      {
        q: "Can I switch back to a fan account?",
        a: "Yes, from Settings in the creator app. Your creator profile is hidden from fans when you switch.",
      },
    ],
  },
  {
    group: "For fans",
    faqs: [
      {
        q: "How do I join a creator?",
        a: "Open fan.zexy.live on your phone, sign in with Google, find the creator and choose one of their plans.",
      },
      {
        q: "Why does the fan website ask me to use a phone?",
        a: "It is built for phones and tablets and does not open on a computer. You can add it to your home screen from Settings.",
      },
      { q: "Can I message any creator?", a: "You can message creators you have an active subscription with." },
    ],
  },
  {
    group: "Account and safety",
    faqs: [
      { q: "How do I sign in?", a: "With your Google account. There is no separate Zexy password." },
      {
        q: "How do I report a post or person?",
        a: "Use the report option in the post or profile menu. You can also write to us from the contact page.",
      },
      {
        q: "How do I delete my account?",
        a: "Creators: open Settings and choose Delete Account. Fans: open Profile and choose Delete account. Your account is hidden straight away and your data is permanently deleted after 30 days. The law requires us to keep a few records longer, such as registration details for 180 days.",
      },
      { q: "Does Zexy sell my data?", a: "No. Our privacy policy lists what we collect and who can see it." },
    ],
  },
];
