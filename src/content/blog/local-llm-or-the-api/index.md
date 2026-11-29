---
title: "We Cut LLM Infrastructure Cost by 65%. Here Is When a Local LLM Is the Wrong Move."
excerpt: "Running our own AI models cut our infrastructure cost by 65%. It is still the wrong move if the machines sit idle, the model fails your tests, or nobody can look after it. Four simple checks before you stop paying for an API."
date: 2026-11-28
tags: [AI/LLM, Cost Optimization, Product Strategy]
cover: ./cover.webp
coverAlt: Rows of server racks in a CERN data hall, with cables visible under the floor tiles
coverCredit: Hugovanmeijeren · CC BY-SA 3.0
coverCreditUrl: https://commons.wikimedia.org/wiki/File:Cern_datacenter.jpg
summary:
  - The 65% cut was in LLM infrastructure cost, on our own GPUs, for one product. It does not mean running your own model will be cheaper for you.
  - Ask four things first. Does it pass your tests? Will the machine stay busy? Who looks after it? Is price really the reason?
  - A work week is only about a quarter of all the hours in a week. If your calls only happen then, the GPU sits idle the rest of the time.
  - Work that can wait, like scoring yesterday's recordings, can run at night. A customer waiting on a live call cannot.
  - If the checks fail, stay on the API and move to a cheaper model there, after testing it properly.
---

Sometime this month, someone will send you a screenshot. On one side, the price of renting a GPU. On the other, what you pay an AI company per token. And the question: "Why are we still paying per token?"

Quick terms. A GPU is the powerful chip that runs AI models. A token is a small piece of text, roughly a word. AI companies charge per token through their API, the way your software talks to their model. A "local LLM" means running a model on machines you control instead.

I have been the person who said yes to leaving the API. At Convin, we fine-tuned open models and ran them on our own H200s. Open models are ones anyone can download and run. Fine-tuning means training one a bit more on your own data so it gets better at your job. The H200 is a powerful data-centre GPU made by Nvidia.

Our LLM infrastructure cost came down 65%. That number is real, but narrow. It is the cost of running the models, for that product, at that volume. It is not a rule that local LLMs are always cheaper.

I'll be honest about the other side. When you signed off on leaving the API, every slow response at 9 p.m. feels like your fault. Because it is. A saving looks great in a review meeting. It feels very different when a customer is waiting.

Our bill went down because the move passed a set of checks. Fail them, and your own model is the more expensive choice.

The other half of the work, making sure a cheaper model hasn't broken your product, is in [how to switch to a cheaper LLM without breaking your product](/blog/cheaper-llm-without-breaking-product). Read that before you switch anything. Read this before you decide the cheaper option should be a machine you own.

![Labeled power cables in a server rack, with status lights behind them](./cables.webp "Every cable has a number and an owner. A local model needs the same thing, or the rack is just a bill. | Photo: Victor Grigas (WMF) · CC BY-SA 3.0")

## The question to ask before you look at GPU prices

Don't start with the hourly price. Start with the hours the GPU will do nothing.

You pay for a GPU every hour, busy or not. An API only charges you for actual work. The hourly price hides that difference.

Do the maths. A week has 168 hours. A work week, five days of eight hours, is 40 of them. Forty out of 168 is about a quarter. If your calls only come during office hours, and you can't move them, the machine sits idle about three of every four hours you pay for. The cheap hourly price just got four times worse, and you haven't bought a backup machine yet.

That isn't a benchmark. It's a calendar, so use your own hours. A support team working round the clock gets a different fraction. A shop busy on payday weekend gets another. Write yours down before anyone opens a pricing page.

## Why call centres look perfect for a local LLM, but often aren't

Call centres seem ideal. The calls never stop, the recordings are sensitive, and everyone sees the API bill.

But calls do stop. They come in bunches, and Monday morning is nothing like 3 a.m. Buy enough machines for Monday morning, and you pay Monday-morning prices on Wednesday night too. A second machine as backup doubles the idle hours.

So split the work into two kinds.

- **Someone is waiting.** A caller is on the line, or an agent is staring at a suggestion. This can't sit in a queue until the GPU is free. You buy for the busiest hour and accept the quiet ones.
- **The work can wait.** Scoring yesterday's recordings. Tagging short calls. Drafting notes for Thursday's review. This can run when the machines would be idle, and it is what makes owning a model worth it.

If most of your spend is the first kind, and it comes in bunches, test a cheaper API model before you test your own server. Paying for your busiest hour costs far more than paying for your average hour.

There is one more reason call centres want their own model, and it's a good one. Some recordings are not allowed to leave your systems, because of a customer contract, a regulator, or a promise in the sales deck. If that rule is real, price stops being the main question. You host because you must, and you still run the other checks so you can actually look after it. "We might need this someday" doesn't count. Get it in writing first.

## The four checks I run

I run these in order. If one fails, I stop. I don't average them into a "maybe".

1. **The model passes tests based on what you sell.** Turn three promises from your sales deck into test cases. If the deck says the product understands the caller's language, your model must do that on real calls, not a demo. How we build that test set, and test a new model quietly before customers see it, is in the [eval playbook](/blog/cheaper-llm-without-breaking-product). (An eval is a structured test of how well a model does the job.) A model that is cheap but wrong saves nothing. We learned that when a cheaper model said yes to requests the careful model refused.

2. **The machine will stay busy.** Write down how much of your week it will actually work. If live calls can't fill it, name the waiting work that will. If you can't, you are paying to rent silence.

3. **A person owns the machine.** An API has a status page and a company whose engineers get woken up when it breaks. Your own model has only whoever you assign. Ask who updates it, who notices when it's slow, and who can switch back at 9 p.m. If the answer is "we'll figure it out after the move," you're not ready. Our 65% cut did not run itself.

4. **Price is really the reason.** Sometimes it isn't. A fine-tuned model no API company will host, or recordings that can't leave, can justify a machine that costs more. Write the real reason in one sentence. If it's only "GPUs are cheaper now," go back to check two.

## What the 65% cut was, and what it wasn't

It was the infrastructure cost of our LLMs, down 65%, after we fine-tuned open models and ran them on our own H200s. More on that work is on the [Convin](/work/convin) page.

It was not a cut to every bill in the company, or proof the next team to buy a GPU will see the same number. Our volume, the shape of our day, and passing the tests all played a part. Copy the checks. Don't copy the percentage into your budget.

## A one-page test you can fill in this week

Paste this into a doc. If you can't fill a line, that empty line is your answer.

1. **The cost of one finished task on the API.** Not per token. Per finished job: a call scored, a summary an agent can use, a correct refusal. What did your last hundred cost?

2. **A busy day and a quiet day.** How many tasks run on each, and at what hours?

3. **The work that can wait.** Name it. If the only work is a live caller, write "none."

4. **Your three sales promises, and whether this model passed them.** Link the test set. A shrug counts as a fail.

5. **The person who gets woken up when it breaks.** A name, not a team.

6. **The reason other than price, if any.** One sentence, or "price only."

If line 4 fails, fix your tests first. The next step is the playbook, not a purchase order.

If line 3 says "none" and line 2 shows the work sits in a third of the week, stay on the API. Move to a cheaper model there if you like, with the same tests. You'll spend less than on an idle machine, and a company will still be awake at 9 p.m. when it breaks.

If every line is filled and they point to your own machines, then a local LLM is a real decision, not a trend. That's the only version of this move I trust. It's the version that cut our infrastructure cost by 65%, and the version I would refuse for a product whose calls only come between lunch and six.

Do the calendar maths before the price maths. An idle GPU is the most expensive machine you will ever own.
