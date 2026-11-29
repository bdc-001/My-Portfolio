---
title: "How to Prototype with AI and Ship a Production-Ready Design"
excerpt: "A screen made in Lovable can look finished and still be useless to your engineers. First write your design rules, then write what the screen must do, then build the clickable version, then ask Claude or ChatGPT to grade it."
date: 2026-11-29
tags: [Product, AI, Design]
cover: ./cover.webp
coverAlt: Hands reviewing a paper sketch of a website, with navigation and content blocks drawn on the page
coverCredit: Sage Ross · CC BY-SA 4.0
coverCreditUrl: https://commons.wikimedia.org/wiki/File:Paper_prototype_of_website_user_interface,_2015-04-16.jpg
coverPosition: "center 68%"
summary:
  - Write your design rules on one page before your first prompt. Without them, every screen looks like a different product.
  - Write down what the screen must do before you ask any tool to draw it.
  - Use that writing to build a clickable version in Lovable, or a tool like it.
  - Show the screens to Claude or ChatGPT and ask them to grade the screens against clear rules for that kind of screen.
  - Production-ready means engineers can build it without a meeting with you. It does not mean the prototype code becomes the product.
---

Before anyone can react to a feature idea, they need to see a screen. These days I build those clickable screens myself, in Lovable, an AI tool where you describe a screen in plain English and it builds a version you can click. I wrote about how this landed on my desk in [how my job as a PM changed in a year](/blog/how-my-pm-job-changed-in-a-year).

Some context on who is talking. I'm a chemical engineer by degree. Nobody taught me design. The closest I came was sketching the same Darjeeling hills in a notebook as a kid. So I learned everything below the hard way, one ugly screen at a time.

Making a screen that looks finished is easy now. That is the trap. My first screens looked lovely, and engineering still couldn't build them. I had never decided which grey was the real one, what the button did, or who the screen was for. So the tool decided, and it decided differently every time I prompted it.

Here is the method I use when a design has to become a real product. A **prototype** is a rough clickable version you use to test an idea. **Production** is the real app customers use. Getting from one to the other takes four steps, in this order. Skip one, and your pretty prototype becomes a week of arguments.

## Step 1: Write your design rules on one page

This is the step I would never skip.

A **design system** is a set of rules for how your product looks: colours, text sizes, buttons, words. Big companies have huge ones. You need one page.

An AI design tool doesn't remember yesterday's screen. It only sees the prompt in front of it. Without written rules, Tuesday's screen and Thursday's screen will both look polished, but not like the same product. Different buttons, different greys, two names for the same action. When engineering asks which one is right, you have no answer, because you never chose.

Keep the page short enough that you will actually maintain it.

1. **Four colours, each with a job.** Background, text, one for the main action, one for warnings. Name them. The day you add a fifth blue, the system starts falling apart.

2. **Two text sizes.** One for what people should see first, one for normal text. Don't add a third until a real screen needs it.

3. **One spacing number.** Pick a gap size and use multiples of it. Eight points is fine. What matters is not inventing a new gap in every prompt.

4. **Two buttons.** One main, one quiet. If every button is the main one, nothing stands out.

5. **Empty, loading and error, one sentence each.** What the screen says, and the one action it offers. "No data" is not a design.

6. **The words you use, and the words you don't.** If the action is "delete", every screen says "delete". A second word for the same action is a bug you will ship.

In Lovable, connect your project to this design system instead of pasting a paragraph when you remember. Lovable can keep your components (reusable pieces like buttons), tokens (named values like your colours) and rules in their own project, copy them into the one you are building, and flag random colours and one-off pieces that skip the system. Treat those warnings like a failing test. Fix them before you admire the screen.

In any other tool, put the page in the project as a file the AI reads before it draws. A prompt that says "use our design system" without the system is just a wish.

Write this page on a calm day. Written mid-prototype, you will just approve whatever the AI invented.

## Step 2: Write what the screen must do

The second mistake is opening the tool and typing "make it look clean."

How it looks is the last decision. What it does is the first. If you don't write what the screen is for, the AI picks something that looks good in a screenshot. Charts appear. A settings page appears with toggles that do nothing. Then your review is about the chart, which was never the point.

Before I prompt, I fill six lines. If one is empty, I'm not ready.

1. **Who opens this, and what were they doing a minute ago?** A person and a moment, like "A CX lead, between calls, with four minutes." (A CX lead runs a customer support team.) Not "users."

2. **The one thing they must finish.** One sentence. Two things means two screens, or you haven't chosen.

3. **What the screen must show for that.** Facts, not widgets. "Which calls failed, why, and which one to open first."

4. **What it must refuse.** The action it won't take, the data it won't make up, the button that waits for a human.

5. **The bad days.** No data yet. Still loading. The request failed. So much data the list is useless. One line each.

6. **The button words.** The result, not "Submit." "Open the failed call." "Save the rule." "Send to engineering."

That writing is the prompt. I paste it in and tell the tool to follow the design system and build those six lines, not some generic screen it has seen online. "A dashboard" is generic. "A CX lead opening the first failed call" is a product.

If this writing feels hard, the design isn't ready. The tool won't fix that. It will hide the gap under a nice gradient.

## Step 3: Build the clickable version, then stop

Now you build. I use Lovable because I can send someone a link and they can click through while the question is still fresh. v0, Bolt and the visual side of Claude do the same job. Pick one. The method doesn't care which logo is in the corner.

A few rules while you prompt:

- Give it the design system in the same prompt as your six lines, not later as "polish". Otherwise the first screen sets a style every other screen copies.
- Ask for the full job, including empty, loading and error. The "happy path", where everything goes right, is a poster. Real products live in the other three.
- Change one thing per prompt. "Move the failed calls up, and also restyle the page" loses your plan and your system in one message.
- Stop when someone who wasn't in the room can finish the job on the clickable screen. More prompting is decoration.

The clickable screen is a spec, meaning a clear description of what to build that people can argue about. It is not the real app. I say this now because the next step feels like approval, and approval is easy to confuse with shipping.

## Step 4: Ask Claude or ChatGPT to grade the screens

This step turns a prototype into a design I will defend.

I don't ask the chatbot to make it prettier. That just gets you a seventh version. I ask it to check the design against rules I already wrote, and to point at the part that failed.

It's simple, which is why people skip it. Screenshot every state, including empty and error. Open Claude or ChatGPT. Paste four things, in this order, and nothing else.

1. Your one-page design system.

2. Your six lines.

3. The rules for this type of screen. The next section shows where they come from. Don't let the AI invent them. It will invent impressive ones you don't believe.

4. The screenshots.

Then this instruction, kept blunt:

> Grade each principle pass or fail. Quote the part of the screen that failed. Do not redesign it. Do not add a feature. If a principle does not apply, say so.

A pass without a quote doesn't count. "The hierarchy is clear" is the AI being polite. "The failed-call list is under two charts, so the first action takes a scroll" is feedback you can use.

Take only the failures back to Lovable as your next prompt, pointing at the design system again. Grade once more. Two rounds is usually enough. A third round means your six lines were vague and you are decorating.

Why a second AI? Because it didn't draw the screen. It's like a friend checking your exam paper instead of you. The tool that drew it is proud of it. If you only ask that same tool "is this good?", it will tell you that you have great taste.

![A paper prototype of a phone screen on an iPad, with one large play button and two smaller choices](./screen.webp "The action is the biggest thing on the screen. The other choices are smaller, and they are still choices. | Photo: Tobe101 · CC BY-SA 4.0")

## The rules depend on the kind of screen

A rule that fits a reports page can ruin a settings page. Write rules for the screen in front of you before grading, or the AI will grade your dashboard like a marketing website.

Three kinds of screen cover most of what I build. Copy the questions and use your own users.

### A screen that shows data

People open this to decide, not to browse. I answer three questions in the brief so Claude has something to grade.

**Who it is for.** Name the person and moment. A CX lead with four minutes between calls needs a different screen from an analyst with an hour and a notebook. If the brief says "the team", the design tries to please everyone and helps no one. Put the person's job in the first line of the prompt.

**Information hierarchy.** This means what comes first, what comes next, and what gets cut. One fact is the page. The proof comes next. Everything else could be deleted. If two numbers are the same size, you haven't chosen. On a call-quality screen, the fact might be "twelve calls failed this rule today", and the proof is the list. A quarterly trend chart doesn't belong, unless your decision was about the quarter.

**Time to action.** Write the action first: "Open the first failed call." Then count the steps on the prototype from page load to that action. Every chart above the list is a step. If a serious-looking summary pushes the action off the visible screen, the order is wrong, even if the summary is correct. I don't keep a magic click count. I fail the screen when the action isn't the first thing a tired person would hit.

Two smaller checks:

- Every number has a unit and a range. "12" is not a metric. "12 failed calls, today, this rule" is.
- The comparison is the one you promised. Versus yesterday, or versus the target, not both, unless both change the action.

### A screen where someone finishes a task

A form, checkout, rule editor or settings page. Different questions:

- One job per screen. A second job is a second screen.
- Show the error on the field that failed, in your six-line words, not a pop-up saying "something went wrong."
- The button says the result. "Save rule" beats "Submit."
- Don't ask for information you won't use. Every extra field makes the prototype look thorough and the real task slower.
- The empty screen explains the job and offers the one action. A blank form is not an empty state.

### A screen where an AI agent wants to act

An AI agent is an AI that can do things by itself, like update a record or send a message. It can look helpful and still be unsafe, so I keep a separate list.

- The screen says what the agent will do next, in one sentence, before it does it.
- Anything that writes, deletes, sends or pays waits for a human. Lookups can run. Writes show a preview, and the preview is exactly what gets saved.
- The person can see where each claim came from. A summary with no source is a story.
- There is a clear way to say no, and no stops the agent without a second confirmation buried in a menu.

If the AI grader calls the layout "clean" but can't find the approval step, it failed. Clean is not a rule.

## What production-ready means

It means an engineer who wasn't in your chat can build the screen and match it. That is true when:

- The one-page system decides every colour, size, gap and button. No mystery grey.
- The six lines match the clickable flow, including empty, loading, error and too much data.
- Claude or ChatGPT graded it against the rules for its type, and the failures are fixed on the prototype, not noted in a comment.
- The button words are the words engineering should ship. You are done renaming.
- Someone who didn't write the prompt can finish the job without you explaining over their shoulder.

It does not mean your Lovable project is the real system. The prototype fakes data, skips messy permissions, and will happily show a button that doesn't actually lock. Engineering still owns sign-in, real data, tests, and the decision to put it before a customer. The graded prototype is the spec. They build the product. Mix those up and you get a demo in production, plus a design review that never ends because the code and the picture drifted apart on day two.

So pause. Let the second AI check it. Then hand it over. Don't keep prompting all weekend and call it a launch.

## The whole method on one page

1. Write the one-page design system. Connect or paste it before any design prompt.

2. Write the six lines: who, the one job, the facts, what it refuses, the bad days, the button words.

3. Build the clickable flow in Lovable or a similar tool from that writing, bad days included.

4. Pick the rules for this screen type. Data screens: order of information, the named user, time to action. Task screens: one job and honest errors. Agent screens: show the next action, and wait for a human before writing.

5. Grade the screens in Claude or ChatGPT. Pass or fail, with a quote. No redesign.

6. Fix only the failures. Grade once more.

7. Hand the graded prototype to engineering as the spec. They own what customers actually use.

I still feel a small thrill when a screen comes back looking like a real product. The work is making sure that look is a decision I can repeat, and that someone can build it on a Tuesday when I'm not around.

## Questions people ask

### Do I need a designer to write the design system?

You need the page. A designer will write a better one, so if you have one, write it together before prototyping. If not, write the short version yourself. No designer is no excuse to let the AI invent a new button every afternoon. The page is what made my Lovable screens buildable.

### Should I let Claude redesign the screen?

No. Ask it to grade. A chatbot redesign throws away your system and your six lines, and gives you a new opinion with nicer lighting. If a rule fails, fix that part in your original tool, with the same system.

### Can I skip grading if the prototype already looks right?

Looking right is the exact trap. The screen that looks right but hides the action under two charts gets built, because nobody argues with a polished picture. Grade it anyway. It takes less time than the meeting where engineering asks what the second chart was for.

## What you can do this week

Pick one screen you plan to build. Before opening any AI tool, write your one-page design rules and the six lines. Build it, screenshot every state, and ask Claude or ChatGPT to grade it with the instruction above.

A beautiful screen is easy now. A screen someone else can build without you is the real skill.
