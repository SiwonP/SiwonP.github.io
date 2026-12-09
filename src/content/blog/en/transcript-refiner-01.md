---
title: 'After Whisper: Teaching a Model to Edit Without Rewriting'
description: 'The first Cephal Transcript Refiner devlog: spoken self-corrections, French homophones, and a test for knowing when to leave the text alone.'
pubDate: 2026-12-09
category: ai
tags: ['cephal', 'whisper', 'fine-tuning']
draft: true
---

“Quatre, euh non trois balais.” Four, uh, no, three brooms. If I dictate that into Cephal, I want my note to say “trois balais.” Whisper hasn't necessarily made a mistake. I did say both numbers. But when I go back to my note, I want the quantity I settled on.

Now take “trois ou quatre balais,” or “three or four brooms.” That should stay as it is. So should “prendre trois balais, pas quatre”: “take three brooms, not four.” The “not four” is part of the instruction. A model that just keeps the last number gets the first example right and the next two wrong.

That's the starting point for **Cephal Transcript Refiner**, an experiment I'll document here. Whisper does the transcription. Then a small text model running on the PC tries to fix only what needs fixing, without sending the dictation to a remote service.

## Two kinds of edits

For the first experiment, I'm sticking to explicit quantity corrections and homophones that the surrounding words can disambiguate. “Boire un vert d’eau” should become “boire un verre d’eau”: you drink a *glass* of water, not a *green* of water. But “un verre vert,” a green glass, is already right. And if all I have is “j’ai vu un ver” (“I saw a worm”), there's no reason to guess that the speaker meant something else.

No summaries, headings, or Markdown lists in this first experiment. If a sentence doesn't need a correction, I want the original transcript back unchanged. That's something I'll test, not just something I'll put in the prompt.

## The test comes before the training

The generation script is ready. The plan is to use an LLM through Azure OpenAI to write fictional examples, with as many tempting inputs to leave alone as inputs to correct. The model that actually edits dictation in Cephal will run locally. I'll review a small generated batch before scaling to **2,000 training examples and 240 validation examples**.

For the test, I'm aiming for **120 scripted recordings**, with no personal notes. I'll run them through Whisper and annotate what it actually returns. If Whisper already wrote “un verre d’eau,” the refiner should leave it alone.

I'll start by comparing the raw transcript, a small rule, and a base model with a prompt. If the rule already handles the quantity corrections that matter, there's no point fine-tuning a model just for those. If I do go ahead, I'll compare two fine-tuning runs on the same dictations: quantities only, then quantities plus homophones. I'll count fixes, missed edits, and mistakes introduced by the model separately. I'd rather miss an “euh non” than silently change the number of brooms.

## What's next

The code is ready to try, but I don't have training results to share yet. For the next post, I want to start with examples Whisper actually produced: where the rule is enough, where the model helps, and how much time it adds on a Linux CPU. Windows comes next, with the same inputs.
