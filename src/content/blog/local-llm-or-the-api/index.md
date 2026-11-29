---
title: "We Cut LLM Infrastructure Cost by 65%. Here Is When a Local LLM Is the Wrong Move."
excerpt: "A local LLM cut our infrastructure cost by 65%. It is still the wrong move when the machines sit idle, the eval fails, or nobody can run them. Four checks before you leave the API."
date: 2026-11-28
tags: [AI/LLM, Cost Optimization, Product Strategy]
cover: ./cover.webp
coverAlt: Rows of server racks in a CERN data hall, with cables visible under the floor tiles
coverCredit: Hugovanmeijeren · CC BY-SA 3.0
coverCreditUrl: https://commons.wikimedia.org/wiki/File:Cern_datacenter.jpg
summary:
  - The 65% cut was LLM infrastructure cost, on our own GPUs, for one product. It is not a promise that a local LLM is cheaper for you.
  - Ask four things first: does it pass the eval, is the machine busy, who runs it, and is price even the reason.
  - A work week is about a quarter of the hours in a week. Live calls that only happen in that quarter leave the GPU idle the rest of the time.
  - Work that can wait, like scoring yesterday's recordings, can fill the night. A caller on the line cannot.
  - If the checks fail, stay on the API and switch models with an eval, not with a server rack.
---

Someone will send you a screenshot this month of a GPU price next to an API price and ask why you are still paying per token.

I have been the person who said yes to leaving the API. At Convin we fine-tuned open models and served them on our own H200s. LLM infrastructure cost came down 65%. That number is real, and it is narrow. It is infrastructure cost for the models, on that product, at that volume. It is not a law of local LLMs.

The bill got smaller because the move passed a test. This is the test. If you fail it, a local LLM is the more expensive choice, and the API is the grown-up answer.

The other half of the work, how to know a cheaper model has not broken the product, is in [how to switch to a cheaper LLM without breaking your product](/blog/cheaper-llm-without-breaking-product). Read that before you migrate anything. Read this before you decide the cheaper thing should be a machine in your own rack.

![Labeled power cables in a server rack, with status lights behind them](./cables.webp "Every cable has a number and an owner. A local model needs the same thing, or the rack is just a bill. | Photo: Victor Grigas (WMF) · CC BY-SA 3.0")

## The question to ask before you price a GPU

Do not start with the hourly rate. Start with the hour the machine is doing nothing.

You pay for a GPU by the hour whether a call is in progress or not. An API charges you for the work. Those are different shapes of bill, and the hourly rate hides the shape.

A week has 168 hours. A working week, five days of eight hours, is 40 of them. Forty divided by 168 is about a quarter. If your calls only arrive while the office is open, and you cannot move them, the machine is idle about three hours out of every four you are paying for. The pretty hourly rate just got four times worse, and you have not bought a spare machine yet.

That arithmetic is not a benchmark from a cloud vendor. It is a calendar. Use your own hours. A follow-the-sun support desk is a different fraction. A shop that is busy on payday weekend and quiet on Tuesday is a different fraction again. Write the fraction down before anyone opens a pricing page.

## Why a call center breaks the local-LLM pitch

Contact centers feel like the perfect local LLM story. The calls never stop, the transcripts are sensitive, and the API invoice is the line everyone can see.

Calls do stop. They clump. Monday morning is not 3 a.m. If you size the machines for Monday morning, you pay Monday-morning prices on Wednesday night. A second machine for failover doubles the quiet hours too.

Split the work into two kinds.

- **Someone is waiting.** A caller is on the line. A rep is staring at a suggestion. This cannot sit in a queue until the GPU is free. You size for the peak, and you eat the trough.
- **The work can wait.** Scoring yesterday's recordings. Tagging the short calls. Drafting the notes for a review on Thursday. This can run when the machines would otherwise be idle, and it is the work that makes a local model honest.

If most of your token spend is the first kind, and the first kind is lumpy, do the eval against a cheaper API before you do it against a server. Owning the peak is a much bigger purchase than owning the average.

There is a second reason call centers jump at a local LLM, and it is a good one. Some recordings are not allowed to leave. A customer contract, a regulator, a promise you already made in the sales deck. If that constraint is real, price stops being the decider. You host because you have to, and you still run the other checks so the thing you host is the thing you can operate. "We might need residency someday" is not that constraint. Get it in writing before you treat it as one.

## The four checks I run

I run these in order. The first failure is a stop. I do not average them into a maybe.

1. **The eval passes on the promises you sell.** Take the three lines from the sales deck and turn them into cases. If the deck says the product handles the caller's language, the local model has to do that on real calls, not on a demo prompt. The way we build that set, and the way we shadow the new model before a customer sees it, is the [eval playbook](/blog/cheaper-llm-without-breaking-product). A model that is cheap and wrong is not a saving. We learned that when a cheaper model said yes to requests the careful model refused.

2. **The machine will be busy.** Write the busy fraction from your own week. If live traffic cannot fill it, name the waiting work that will. If you cannot name that work, you are renting silence.

3. **A person owns the machine.** An API has a status page and a vendor who gets paged. A local model has whoever you assign. Ask who patches it, who notices it is slow, and who is allowed to roll back at 9 p.m. If the answer is "we will figure it out after the migration," you are not ready. The 65% cut did not run itself.

4. **Price is the actual reason.** Sometimes it is not. A fine-tune no API will host, or a recording that cannot leave, can justify a machine that loses on price. Say which one it is, in a sentence, in the doc. If the sentence is only "GPUs are cheaper now," go back to check two.

## What the 65% cut was, and what it was not

It was the infrastructure cost of the LLMs, down 65%, after open models were fine-tuned and served on our own H200s. The work around it is on the [Convin](/work/convin) page.

It was not a cut to every vendor invoice in the company. It was not proof that the next team to buy a GPU will see the same number. Volume, the shape of the day, and whether the eval passed were all doing work in that result. Copy the checks. Do not copy the percentage into your forecast.

## A one-page test you can fill in this week

Paste this into a doc. If a line is blank, that line is the decision.

1. **One successful task on the API, in money.** Not a token. A finished job: a call scored, a summary a rep can use, a refusal that should have been a refusal. What did the last hundred of those cost?

2. **A busy day and a quiet day.** How many of those tasks run on each? What hours do they actually happen?

3. **The work that is allowed to wait.** Name it. If the only work is a live caller, write "none."

4. **The three sales promises, and whether this model passed them.** Link the test set. A shrug is a fail.

5. **The person who gets paged.** A name, not a team.

6. **The non-price reason, if there is one.** One sentence, or "price only."

If line 4 fails, stop and fix the eval. The playbook is the next page, not a purchase order.

If line 3 says "none" and line 2 says the work sits in a third of the week, stay on the API. Switch to a cheaper model there if you want, with the same eval. You will spend less than you would on an idle rack, and you will still have a vendor awake at 9 p.m.

If the lines are filled and they point at your own machines, then the local LLM is a decision, not a trend. That is the only version of this move I trust. It is the version that cut our infrastructure cost by 65%, and it is the version I would refuse on a product whose calls only show up between lunch and six.
