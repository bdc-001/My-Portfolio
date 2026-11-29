---
title: "How to Switch to a Cheaper LLM Without Breaking Your Product"
excerpt: "Moving from an expensive AI model to a cheaper one is a risk, not a simple swap. Here is the step-by-step process we used, so the product kept working and the costs came down."
date: 2026-10-26
tags: [AI/LLM, Product Strategy, Engineering, Cost Optimization]
cover: ./cover.webp
coverAlt: A server-room aisle lined with racks of blue and green lights
coverCredit: The National Archives (UK) · CC BY 3.0
coverCreditUrl: https://commons.wikimedia.org/wiki/File:A_view_of_the_server_room_at_The_National_Archives.jpg
summary:
  - When a new model "seems fine" after a few tries, that is hope, not proof.
  - A golden test set, a fixed list of real examples, is the one thing you can trust when everyone has an opinion.
  - Score the model on what your business cares about, not on scores that only sound impressive in meetings.
  - Shadow testing runs the new model quietly in the background, so you find problems before customers do.
  - Roll out slowly, with a switch to go back, so you can sleep at night after shipping.
---

By early 2026, most of our post-call product, the part that analyses calls after they end, had become my responsibility. It came with something nobody mentions in the handover doc: the LLM bill.

An LLM, or large language model, is the kind of AI behind tools like ChatGPT. Our product sends text to one through an API, which is a way for one piece of software to ask another for something. Every request costs money.

Three months ago, someone asked me if we could swap the expensive model for a cheaper one. I said yes. Then I sat at my desk for twenty minutes, trying to work out what that yes actually meant.

The feature worked, and every API call cost real money. A cheaper model looked close enough on paper. But "close enough" is not a plan. It is how you fail with your name on it.

This is the post I wish I had read first: what to build, what to check, and what to watch once the cheaper model is live and you were the one who said it would be fine.

## Why "it seems fine" is not proof

We swapped in the cheaper model and tried a few test prompts. The answers looked reasonable: same structure, same tone. We nodded at each other on Slack and called it tested.

Two weeks later, a support ticket came in. The feature was confidently answering questions it should have declined. It wasn't making things up. It was worse. It said "yes, we can do that" when the real answer was "no, this is not supported."

The expensive model had been careful. The cheaper one was eager to please. In a quick check, that looks like good performance. With real customers, it looks like broken promises.

So "it seems fine" only means you hope it is fine. Here is what proof looks like.

## Step 1: Build a golden test set

A golden test set is a fixed list of example inputs, each with the answer you expect. You run every model through the same list and compare. It is not every possible input. It is the inputs that matter.

We started out wanting to be thorough and listed every rare case we could imagine. The spreadsheet grew to 400 rows. Nobody ever ran all 400. The test set we actually used had 80 examples. Here is how we got there.

### Start with real customer data

Open your logs, the records your system keeps of every request. Pull the last 1,000 API calls. Not the ones you wrote while building. The ones customers actually sent.

You will see the same few kinds of request again and again, some rare cases more often than you expected, and inputs messier than anything you tested yourself.

Pick 50: the most common requests, the messiest inputs, and the ones that caused an error or a retry.

### Add the bugs you already know

Think of every bug, support ticket and "wait, it did what?" moment since launch. Each one is a test case. Write down the exact input, the answer you expected, and why it matters.

We once had a customer name with an apostrophe break the output formatting. Rare, but once you have seen it, you can't forget it. It went into the test set.

### Add the promises your sales team makes

Engineering-heavy teams usually skip this part.

Ask your sales team for the top three promises in the sales deck, and turn each into test cases. If the deck says "handles regional accents", you need regional accents in the set. If it says "works for enterprises with complex hierarchies", you need complex hierarchies.

These cases don't break the code. They break your promise to the customer.

Now you have about 80 examples: enough to catch what matters, small enough that you will actually run it. Save it in a shared doc and keep old versions. This is your ground truth. Everything else is a guess.

## Step 2: Score what the business cares about

A common mistake is judging an LLM with the scores research papers use: BLEU, perplexity, F1, precision, recall. They won't tell you if the cheaper model will spoil your customer's experience. Your business does not care about BLEU.

### Ask what makes the feature valuable

Our feature summarised long conversations. It was valuable because it saved people time, and the summary was accurate enough to act on. So we tracked three things:

- **Accuracy:** Does the summary include all key decisions?
- **Precision:** Does it skip the irrelevant small talk?
- **Actionability:** Can someone who did not hear the call understand what to do next?

We scored each test case from 1 to 5 on each. Not perfect, but tied to what the product was supposed to do.

### Write a scoring guide

A scoring guide, also called a rubric, turns "this feels right" into "this is a 4 out of 5". For each thing you score, write what a 1, a 3 and a 5 look like. For example:

**Actionability**

- **1:** Summary is too vague to act on. Missing next steps entirely.
- **3:** Summary mentions next steps but is unclear about ownership or timing.
- **5:** Summary lists next steps with clear owners and deadlines.

Yes, this is boring. Do it anyway. It is the only way to know if the cheaper model is truly cheaper, or only cheaper until you count the support tickets.

### Run both models on the same test set

Run your 80 examples through the expensive model and score each answer. Then do the same with the cheaper model.

Now you have real numbers instead of a feeling. This process, testing a model on a fixed set and scoring it, is called an eval, short for evaluation. If the cheaper model is within 10% on the scores that matter, you have a case. If it is 30% worse on accuracy, that is a very different conversation.

![Labeled power cables in a server rack, with status lights behind them](./cables.webp "A cheaper model still needs an owner. Every one of these cables has a number. | Photo: Victor Grigas (WMF) · CC BY-SA 3.0")

## Step 3: Shadow test on real traffic

Shadow testing lets you find problems quietly, before customers notice.

The expensive model stays live, and customers keep getting its answers. In the background, every request also goes to the cheaper model. You save both answers and compare them. Nobody sees the cheaper model's answers yet. This is real customer traffic, not a practice setup.

### Save everything

For every request, save:

- The input prompt
- The response from each model
- The rubric scores for both
- Latency for both, meaning how long each took to reply
- Any errors or retries

If you are not saving all of this, you are not really shadow testing.

We ran shadow tests for two weeks, on 10,000 requests. That is when we found the "eager to please" problem I mentioned earlier. The cheaper model scored higher on helpfulness but lower on accuracy. Its answers were more confident, and some were wrong.

In shadow mode, that was a line in a log. Shipped directly, it would have been an angry customer complaint.

### Set your pass marks before you start

Decide in advance how big a gap is okay. Our rule: the cheaper model had to be within 5% on accuracy and within 10% on actionability. Latency could not get worse by more than 50ms, a twentieth of a second.

If it hit those numbers, we would move to rollout. If not, we would adjust the prompt or try another model.

Pass marks keep you honest. The pressure to cut costs is real, and without them you will justify any result.

## Step 4: Roll out slowly, with a way back

The cheaper model has passed. Now you ship it. This is where most teams relax. Don't.

### Use a feature flag

A feature flag is an on/off switch for a feature that you can flip without changing code. Put the model swap behind one, so you can flip back in five seconds instead of waiting for a new release.

Then roll out by percentage, giving the new model to more users step by step. We started at 1% of traffic and watched for 24 hours. If nothing broke, we went to 5%, then 10%, 25%, 50%, and finally 100%. At each stage, check the same scores as in shadow testing. If any score drops past your pass mark, roll back.

### Watch for quiet problems

Some problems are loud: errors, timeouts, crashes. You see them right away.

Others are quiet. People slowly stop using the feature. Support tickets say "the summaries seem off". Customers leave around the time of the rollout. Set alerts for:

- Feature usage dropping more than 10% week-over-week
- Any increase in support tickets that mention the feature
- Customer satisfaction scores, like NPS or CSAT, if you track them for this feature

We caught a subtle issue at 25% rollout. Usage did not drop, but sessions got longer. People were reading the summary, then going back to listen to the full call anyway. They had stopped trusting the summary. No log showed that. People's behaviour did.

### Have a rollback plan everyone knows

Rolling back means switching to the old model. Before you ship, write down:

- Who has access to the feature flag
- The exact steps to roll back
- What number triggers an automatic rollback
- Who gets alerted when a number crosses the line

Test the rollback once before you need it. Make sure the flag really works and the alerts really fire.

We learned this the hard way. The flag worked, but the alert went to a Slack channel nobody was watching. When the numbers dipped at 3 a.m., we found out only at the morning standup.

## The one-page checklist

I keep this on my desk and tick every box before any model swap.

### LLM Migration Checklist

**Golden Test Set**

- [ ] Pulled 50 real production examples
- [ ] Added known failure cases
- [ ] Added the top sales promises as test cases
- [ ] Test set saved, with versions

**Scores and Rubric**

- [ ] Picked scores tied to business value
- [ ] Wrote a scoring guide (1 to 5, with clear meanings)
- [ ] Scored the expensive model first
- [ ] Scored the cheaper model on the same test set
- [ ] Gap within your pass mark (under 10% on the scores that matter)

**Shadow Testing**

- [ ] Saving both responses and their scores
- [ ] Shadow test running on 100% of production traffic
- [ ] Ran for at least 1 week or 5,000 requests
- [ ] Checked how it handles rare cases
- [ ] No silent failures or accuracy drops

**Rollout Plan**

- [ ] Feature flag set up for percentage rollout
- [ ] Rollback steps written down and tested
- [ ] Alerts set for usage drop, support tickets and errors
- [ ] Everyone affected, like sales and support, knows the rollout dates
- [ ] Monitoring dashboard ready

**Rollout Stages**

- [ ] 1% for 24 hours, then check
- [ ] 5% for 24 hours, then check
- [ ] 10% for 48 hours, then check
- [ ] 25% for 48 hours, then check
- [ ] 50% for 72 hours, then check
- [ ] 100%, then keep watching for 1 week

**After Rollout**

- [ ] Cost saving confirmed (actual vs expected)
- [ ] Scores stable or better
- [ ] No increase in support tickets
- [ ] Feature usage stable or growing
- [ ] Lessons written down

## What I would do differently next time

The first time, we skipped shadow testing and went straight from test set to rollout. That was a silly risk, and we got lucky.

The second time, we went too far the other way and spent three weeks reading logs that mostly said "everything is fine". That was slow.

Where I have landed: shadow test for one week or 5,000 requests, whichever comes first. That catches the loud problems. The quiet ones only show up in a real rollout with real users.

I would also build the golden test set earlier. We built ours after deciding to switch, so it leaned towards cases where the cheaper model looked good.

The first switch is scary. By the third, it is just part of how you release. That is the goal: a process you can repeat when the next cheaper model shows up.

## What I told the person who asked

Yes, but not today. Doing it right takes three weeks: a test set, a shadow test and a slow rollout. Do it right, and costs go down while the product stays stable. Rush it, and costs go down, the product breaks, and we spend the next two months winning back customer trust.

Three weeks for the process, or six months for the recovery. Pick one.

They picked three weeks.

The cheaper model is live now. Costs are down, the feature still works, and customers haven't noticed. Nobody talks about it, because nothing broke.

## What you can do this week

Start small. Pull 50 real requests from your logs, add your known bugs and your top three sales promises, and write a 1 to 5 scoring guide. That is your golden test set. Shadow testing and a slow rollout come after.

If the cheaper option means running a model on your own machines, read [when a local LLM is the wrong move](/blog/local-llm-or-the-api) before you price a GPU, the special chip that runs AI models. Our 65% infrastructure cut came after this checklist, not instead of it.

I will put a downloadable PDF of the checklist on the site soon. Until then, screenshot it, print it, or copy it into your runbook, your team's step-by-step guide for going live.

Skipping steps because you are in a hurry is how products break. The boring steps are how you get the savings without the damage.
