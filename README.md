<p align="center">
  <a href="https://debate-iq.debateiqapp.workers.dev/"><img src="https://debate-iq.debateiqapp.workers.dev/mark.svg" width="76" height="76" alt="Debate IQ logo"></a>
</p>

<h1 align="center">Debate IQ</h1>

<p align="center">
  Practice a speech, hear where you rushed, and try that part again.<br>
  Created by Akash Dravidam
</p>

<p align="center">
  <a href="https://debate-iq.debateiqapp.workers.dev/"><strong>Open Debate IQ</strong></a> ·
  <a href="https://debate-iq.debateiqapp.workers.dev/#coach">Record a speech</a> ·
  <a href="https://debate-iq.debateiqapp.workers.dev/#rounds">Plan a round</a> ·
  <a href="SPRING-2027.md">Spring 2027 Congress</a>
</p>

## Try it in a minute

Imagine your school is about to cut the late bus. You have 30 seconds to tell the principal why it matters. Record your answer, then play it back. Can you hear the moment you got to your point?

Try it again. Start with the student who would have to quit debate practice. Pause before you explain why. Compare the two takes and keep the opening that sounds like you.

## What are you practicing?

Debate IQ is free to try without an account. Pick from 24 speaking settings, including everyday conversations, interviews, presentations, speech events and debate.

| I want to… | Start here |
| --- | --- |
| Get ready for an interview | [Practice an answer](https://debate-iq.debateiqapp.workers.dev/?mode=8#coach) and listen for places where you speed up. |
| Present to my class | [Open my slides](https://debate-iq.debateiqapp.workers.dev/?tool=slides#coach) and rehearse with a time goal. |
| Review a video from my phone | [Choose a video](https://debate-iq.debateiqapp.workers.dev/?tool=video#coach) and replay the parts you want to improve. |
| Practice with a new topic | [Draw an impromptu prompt](https://debate-iq.debateiqapp.workers.dev/?mode=4#coach) or [start extemp prep](https://debate-iq.debateiqapp.workers.dev/?mode=3#coach). |
| Get ready for Congress | [Find a bill](https://debate-iq.debateiqapp.workers.dev/?season=spring#bills), read both sides and try a timed speech. |
| Practice against another team | [Plan a round](https://debate-iq.debateiqapp.workers.dev/#rounds) and invite the people you want to practice with. |

The timer follows the event you choose. Turn on the camera if you want feedback on movement. You can also use **Ask IQ** for help with your practice. Use the feedback to pick one thing to try on your next take.

## What gets saved?

Open [My profile](https://debate-iq.debateiqapp.workers.dev/#signin) to see your account, recordings and rounds. Google sign in is in testing. If you sign in with Google, the menu can show your name and photo. You can add a photo to a local profile too.

To keep a history, use a local profile and choose **Save to history** after you practice. Saved audio is encrypted in that browser. It won’t follow you to a different device. Download a copy before you clear your browser data. [Read the privacy details](https://debate-iq.debateiqapp.workers.dev/#privacy).

## Spring 2027 Congress

The [student guide](SPRING-2027.md) covers all 20 proposals on the Texas Forensic Association docket. Each brief links to the original page and a breakdown with three questions, arguments on both sides, sources and a video.

**Should police be able to search plate records to find a missing child?** [Bill 8](https://debate-iq.debateiqapp.workers.dev/?season=spring&item=8#docket) would ban automated license plate readers nationwide. [Bill 16](https://debate-iq.debateiqapp.workers.dev/?season=spring&item=16#docket) would still let police get a warrant for a specific car or plate. Decide whether that exception changes your vote, then [practice your case on Bill 8](https://debate-iq.debateiqapp.workers.dev/?mode=2&bill=8#coach).

## What’s in this repository?

The Debate IQ website runs on Cloudflare. This public repository contains the [Congress guide](SPRING-2027.md) and a [small JavaScript example](docket.mjs) that reads the separate [docket service](https://debate-iq-docket.easy-snow-7847.chatgpt.site/).

The example calls two read only tools through the Model Context Protocol (MCP). `search_tfa_bills` finds proposals by school, topic or number. `get_tfa_bill` returns a proposal, its sections and its sources. Enter a bill number to get direct links to the original page, full guide and timed practice.

<details>
<summary><strong>Run the example with Node.js 20 or newer</strong></summary>

From the repository folder, run any of these commands. You won’t need extra packages or an API key. The example sends searches to the public service. Use public topics, school names or item numbers only.

```sh
node docket.mjs
node docket.mjs Flock
node docket.mjs 16
node docket.mjs --check
```

The Flock search should find items 8 and 16. The check reads all 20 entries and verifies the question counts, school credits and link formats. It does not visit third party links.

</details>

## Corrections

[Report a mistake](https://github.com/akashdravidam/DebateIQ/issues) with the item number, the wording to check and a public source. Leave out names, private notes and student files.

Use Debate IQ for practice outside competition. Check the [TFA docket](https://texasforensicassociation.com/congress/), your tournament rules and the original sources before quoting them. Debate IQ is an independent student project.

[Docket support](https://debate-iq-docket.easy-snow-7847.chatgpt.site/support) · [Website privacy](https://debate-iq.debateiqapp.workers.dev/#privacy) · [Docket terms](https://debate-iq-docket.easy-snow-7847.chatgpt.site/terms)
