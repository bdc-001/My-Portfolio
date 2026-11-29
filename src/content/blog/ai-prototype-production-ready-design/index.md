---
title: "How to Prototype with AI and Ship a Production-Ready Design"
excerpt: "A Lovable screen can look finished and still be useless to engineering. Write the design system first, write what the screen must do, build the clickable version, then make Claude or ChatGPT grade it."
date: 2026-11-29
tags: [Product, AI, Design]
cover: ./cover.webp
coverAlt: Hands reviewing a paper sketch of a website, with navigation and content blocks drawn on the page
coverCredit: Sage Ross · CC BY-SA 4.0
coverCreditUrl: https://commons.wikimedia.org/wiki/File:Paper_prototype_of_website_user_interface,_2015-04-16.jpg
coverPosition: "center 68%"
summary:
  - A design system on one page, before the first prompt. Without it, every screen is a new product.
  - Write what the screen must do before you ask any tool to draw it.
  - Build the clickable flow in Lovable, or a tool like it, from that writing.
  - Take the screens to Claude or ChatGPT and grade them against the rules for that kind of product.
  - Production-ready means engineering can build it without a meeting. It does not mean the prototype code is the product.
---

I need a screen before anyone can react to a feature, and these days I build the clickable ones myself, in Lovable. I wrote about how that landed on my desk in [how my job as a PM changed in a year](/blog/how-my-pm-job-changed-in-a-year).

A screen that looks finished is easy now. That is the trap. The first versions I made were handsome, and engineering could not build them, because I had never decided which gray was real, what the button did, or who the screen was for. The tool had decided, differently, on every prompt.

This is the practice I use when the design has to survive contact with production. Four steps, in this order. Skip one and the pretty prototype becomes a week of arguments.

## Put a design system on one page before the first prompt

This is the step I would not swap with anything else.

An AI design tool does not remember the product you made yesterday. It remembers the prompt in front of it. If the rules are not written down, Tuesday's screen and Thursday's screen will both look polished, and they will not be the same product. Different button. Different gray. A different word for the same action. Engineering then asks which one is real, and you do not have an answer, because you never chose.

You do not need a design team's library to start. You need one page the tool is forced to read. I keep it short enough that I will actually maintain it.

1. **Four colors, with jobs.** Background, text, one color for the action, one color for a warning. Name them. A fifth blue is how the system dies.

2. **Two sizes that matter.** The thing you want seen first, and the body text under it. Resist a third size until a real screen demands it.

3. **A spacing step you will repeat.** Pick one, and use multiples of it. Eight points is fine. The number matters less than refusing to invent a new gap every prompt.

4. **Two buttons.** One primary, one quiet. If everything is primary, nothing is.

5. **Empty, loading, and error, in one sentence each.** What the screen says, and the one action it offers. "No data" is not a design.

6. **The words you use, and the words you do not.** If the action is delete, every screen says delete. A second verb for the same action is a bug you will ship.

In Lovable, that page should be a design system the project is connected to, not a paragraph you paste when you remember. Lovable can keep components, tokens, and rules in their own project, copy them into the one you are building, and check each generation for raw colors and one-off components that bypass the system. Treat those warnings the way you would treat a failing test. Fix them before you admire the screen.

If your tool is not Lovable, the same rule holds. Put the page in the project as a file the model reads before it draws. A prompt that says "use our design system" and does not include the system is a wish.

Write this page on a calm day. Writing it in the middle of a prototype means you will bless whatever the model just invented.

## Write what the screen must do before anyone draws it

The second mistake is opening the tool with "make it look clean."

Look is the last decision. Function is the first. If you have not written what the screen is for, the model will pick a function that photographs well. Dashboards appear. Charts appear. A settings page appears with toggles that do nothing. You then spend the review talking about the chart, which was never the product.

Before I prompt, I fill six lines. If a line is blank, I am not ready to design.

1. **Who opens this, and what they were doing a minute ago.** A name and a moment. "A CX lead, between calls, with four minutes." Not "users."

2. **The one thing they must finish.** One sentence. If you have two, you have two screens, or you have not chosen.

3. **What the screen has to show for that to be possible.** The facts, not the widgets. "Which calls failed, why, and which one to open first."

4. **What it must refuse.** The action it will not take, the data it will not invent, the button that waits for a person.

5. **The bad days.** No data yet. Data still loading. The request failed. So much data the list is useless. Write one line for each.

6. **The words on the button.** The outcome, not "Submit." "Open the failed call." "Save the rule." "Send to engineering."

That writing is the prompt. I paste it in, and I tell the tool to use the design system and to draw those six lines, not a genre of screen it has seen on the internet. A dashboard is a genre. A CX lead opening the first failed call is a product.

If the writing is hard, the design is not ready. The tool will not save you. It will hide the gap under a gradient.

## Build the clickable version, then stop admiring it

Now you draw. Lovable is where I do it, because I can hand someone a link and they can click the flow while the question is still fresh. v0, Bolt, and the visual side of Claude are the same kind of step. Pick one. The practice does not care which logo is in the corner.

A few rules while you prompt, or the system you just wrote will be ignored.

- Paste the one-page system, or connect the design system project, in the same breath as the six lines. Do not add it later as a polish pass. Later is how the first screen sets a style the rest of the flow has to imitate.
- Ask for the whole job, including empty, loading, and error. A happy path is a poster. Production is the other three.
- Change one thing per prompt. "Move the failed calls up, and also restyle the page" is how you lose the plot and the system in one message.
- Stop when a person who was not in the room can finish the job on the clickable screen. More prompting after that is decoration.

The clickable screen is a spec you can argue with. It is not the production app. I want that said before the next step, because the next step feels like approval, and approval is easy to confuse with shipping.

## Take the screens to Claude or ChatGPT and make them grade the work

This is the step that turns a prototype into a design I will defend.

I do not ask the chat model to make it prettier. Prettier is how you get a seventh version. I ask it to mark the design against rules I already wrote, and to quote the part of the screen that failed.

The connection is ordinary, which is why people skip it. Export or screenshot every state, including the empty one and the error. Open Claude or ChatGPT. Paste four things, in this order, and nothing else.

1. The one-page design system.

2. The six lines of functionality.

3. The principles for this kind of screen. The next section is where those come from. Do not ask the model to invent the principles. It will invent impressive ones you do not believe.

4. The screens.

Then the instruction, which I keep blunt:

> Grade each principle pass or fail. Quote the part of the screen that failed. Do not redesign it. Do not add a feature. If a principle does not apply, say so.

A pass with no quote is not a pass. "The hierarchy is clear" is the model being polite. "The failed-call list is under two charts, so the first action takes a scroll" is a grade you can use.

Take only the fails back to Lovable, as the next prompt, and point at the system again. Then grade once more. Two rounds is usually enough. A third round means the functionality was vague, and you are decorating.

Claude and ChatGPT are good at this because they are not the tool that just drew the screen. The drawer is proud of the drawing. The second model has no reason to be. That is the whole point of the handoff. If you only ever ask the same tool "is this good?", it will tell you that you have taste.

![A paper prototype of a phone screen on an iPad, with one large play button and two smaller choices](./screen.webp "The action is the biggest thing on the screen. The other choices are smaller, and they are still choices. | Photo: Tobe101 · CC BY-SA 4.0")

## The rules depend on what you are designing

A principle that fits an analytics page will wreck a settings page. Write the rules for the thing in front of you, before the grading step, or the model will grade your dashboard like a marketing site.

Three kinds of screen cover most of what I prototype. Steal the questions. Replace the examples with your user.

### An analytics screen

Someone opens this to decide, not to browse. I use three questions, and I write the answers in the brief so Claude has something to grade against.

**Who it is for.** Name them and the moment. A CX lead with four minutes between calls does not want the same screen as an analyst with an hour and a notebook. If the brief says "the team," the design will try to please both and serve neither. Put the person's job in the first line of the prompt.

**Information hierarchy.** One fact is the page. The evidence for that fact comes next. Everything else is a candidate for deletion. If two numbers are the same size, you have not chosen, and the model will not choose for you in a way you can repeat. On a call-quality screen, the fact might be "twelve calls failed this rule today." The evidence is the list. A trend for the quarter is not the page, unless the decision you wrote down was about the quarter.

**Time to action.** Write the action first. "Open the first failed call." Then count the steps on the prototype from the moment the page loads to that action. Every chart above the list is a step. If the action is below the fold because a summary looked more serious, the hierarchy is wrong, even if the summary is accurate. I do not keep a magic number of clicks. I keep the action written down, and I fail the screen when the action is not the first thing a tired person would hit.

Two smaller checks, still on analytics, still easy to grade.

- Every number has a unit and a range. "12" is not a metric. "12 failed calls, today, this rule" is.
- The comparison is the one you promised. Versus yesterday, or versus the threshold, not both, unless both change the action.

### A screen where a person has to finish something

A form, a checkout, a rule editor, a settings page. The questions change.

- One job on the screen. A second job is a second screen.
- The error sits on the field that failed, in the words of the six-line brief, not a toast that says something went wrong.
- The button says the outcome. "Save rule" beats "Submit."
- You do not ask for a fact you will not use. Every extra field is a place the prototype looked thorough and the real task got slower.
- The empty version of the screen explains the job and offers the one action. A blank form is not an empty state.

### A screen where an agent wants to act

I build these often enough to keep a separate list. The agent can look helpful and still be unsafe.

- The screen says what the agent will do next, in one sentence, before it does it.
- Anything that writes, deletes, sends, or pays is waiting on a person. Lookups can run. The write shows a preview, and the preview is what will actually be saved.
- The person can see where a claim came from. A summary with no source is a story.
- There is a visible way to say no, and no puts the agent back, without a second confirmation buried in a menu.

If you are grading one of these and the model says the layout is "clean" but cannot find the approval, it failed. Clean is not a principle.

## What production-ready means

Production-ready design means a builder who was not in the chat can implement the screen and match it.

They can, when all of these are true.

- The one-page system is the source of the colors, type, spacing, and buttons. There is no mystery gray.
- The six lines of functionality match the clickable flow, including empty, loading, error, and too much data.
- Claude or ChatGPT has graded the principles for this kind of screen, and the fails are fixed on the prototype, not noted in a comment.
- The words on the buttons are the words engineering should ship. You are done renaming.
- A person who did not write the prompt can finish the job without you narrating over their shoulder.

Production-ready design does not mean the Lovable project is the production system. The prototype fakes data, skips the ugly permissions, and will happily ship a button that does not lock. Engineering still owns sign-in, the real records, the tests, and the decision to put it on a customer. I treat the graded prototype as the spec. They build the product. When those two get blurred, you get a demo in production, and a design review that never ends because the code and the picture drifted on day two.

The pause is the practice. Validate with the second model. Then hand it over. Do not keep prompting the prototype into the weekend and call that a launch.

## The order, on one page

1. Write the one-page design system. Connect it, or paste it, before any visual prompt.

2. Write the six lines of functionality. Who, the one job, the facts, the refusal, the bad days, the button.

3. Build the clickable flow in Lovable or a tool like it, from that writing, including the bad days.

4. Pick the principles for this kind of screen. Analytics is hierarchy, the named user, and time to action. A task screen is one job and honest errors. An agent screen shows the next action and waits on a person before it writes.

5. Grade the screens in Claude or ChatGPT. Pass or fail, with a quote. No redesign.

6. Fix only the fails. Grade once more.

7. Hand the graded prototype to engineering as the spec. They own what customers actually touch.

I still enjoy the moment a screen comes back looking like a product. The work is making sure that look is a decision I can repeat on the next screen, and that someone else can build it on a Tuesday when I am not in the room.

## Questions people ask

### Do I need a designer to write the system?

You need the page. A designer will make a better page, and if you have one, write it with them before the prototyping starts. If you do not, write the short version yourself. Not having a designer is not a reason to let the model invent a new button every afternoon. That was my situation. The page is what made the Lovable screens buildable.

### Should I let Claude redesign the screen?

No. Ask it to grade. A redesign from the chat model throws away the system and the functionality, and gives you a new opinion with better lighting. If a principle fails, you change that part in the original tool, against the same system.

### Can I skip the grading if the prototype already looks right?

Looking right is the thing this practice is for. The screen that looks right and hides the action under two charts is the one that will get built, because nobody wants to argue with a polished picture. Grade it anyway. It takes less time than the meeting where engineering asks what the second chart was for.
