<p align="center">
  <a href="https://debate-iq.debateiqapp.workers.dev/"><img src="https://debate-iq.debateiqapp.workers.dev/mark.svg" width="76" height="76" alt="Speakapella logo"></a>
</p>

<h1 align="center">Speakapella</h1>

<p align="center">
  Practice a speech, hear where you rushed, and try that part again.<br>
  Created by Akash Dravidam
</p>

<p align="center">
  <a href="https://debate-iq.debateiqapp.workers.dev/"><strong>Open Speakapella</strong></a> ·
  <a href="https://debate-iq.debateiqapp.workers.dev/#coach">Record a speech</a> ·
  <a href="https://debate-iq.debateiqapp.workers.dev/#rounds">Plan a round</a> ·
  <a href="SPRING-2027.md">Spring 2027 Congress</a>
</p>

## Try it in a minute

Imagine your school is about to cut the late bus. You have 30 seconds to tell the principal why it matters. Record your answer, then play it back. Can you hear the moment you got to your point?

Try it again. Start with the student who would have to quit debate practice. Pause before you explain why. Compare the two takes and keep the opening that sounds like you.

## What are you practicing?

Speakapella is free to try without an account. Pick from 24 speaking settings, including everyday conversations, interviews, presentations, speech events and debate.

| I want to… | Start here |
| --- | --- |
| Get ready for an interview | [Practice an answer](https://debate-iq.debateiqapp.workers.dev/?mode=8#coach) and listen for places where you speed up. |
| Present to my class | [Open my slides](https://debate-iq.debateiqapp.workers.dev/?tool=slides#coach) and rehearse with a time goal. |
| Review a video from my phone | [Choose a video](https://debate-iq.debateiqapp.workers.dev/?tool=video#coach) and replay the parts you want to improve. |
| Practice with a new topic | [Draw an impromptu prompt](https://debate-iq.debateiqapp.workers.dev/?mode=4#coach) or [start extemp prep](https://debate-iq.debateiqapp.workers.dev/?mode=3#coach). |
| Get ready for Congress | [Find a bill](https://debate-iq.debateiqapp.workers.dev/?season=spring#bills), read both sides and try a timed speech. |
| Practice against another team | [Plan a round](https://debate-iq.debateiqapp.workers.dev/#rounds) and invite the people you want to practice with. |

The timer follows your event. Record a take and replay a section to hear your pace and pauses. Turn on the [camera](https://debate-iq.debateiqapp.workers.dev/#camera) for movement feedback. **Ask Speakapella** can help you decide what to work on before you try again.

You can also bring a recording of up to 15 minutes. Audio files can be up to 48 MB and videos up to 512 MB. For a presentation, choose a PDF, PowerPoint deck, JPG or PNG with up to 80 slides and 60 MB.

## Practice with other people

[Invite a team](https://debate-iq.debateiqapp.workers.dev/#rounds) to agree on a time. If you need a judge, sign in with Google and check [My requests](https://debate-iq.debateiqapp.workers.dev/#rounds/ask) for an assignment. A pending request still needs a judge. Ask a coach or trusted adult to arrange the call. Speakapella does not screen judges.

## What gets saved?

You can practice as a guest and download the audio before you leave. Video stays on your device. You decide which recordings to keep.

* **Local profile.** Saved audio is encrypted in this browser on this device. Download a copy before clearing site data.
* **Google account.** Where Google sign in is available, choose **Save to account** and confirm. Open [Recordings](https://debate-iq.debateiqapp.workers.dev/?history=1#coach) with the same account on another device. You can keep up to 10 recordings of up to 15 minutes each.

[Get help with a recording](https://debate-iq.debateiqapp.workers.dev/support) · [Read the privacy details](https://debate-iq.debateiqapp.workers.dev/privacy)

## Spring 2027 Congress

The [student guide](SPRING-2027.md) covers all 20 proposals on the Texas Forensic Association docket. Each brief links to the original page and a breakdown with three questions, arguments on both sides, sources and a video.

**Should police be able to search plate records to find a missing child?** [Bill 8](https://debate-iq.debateiqapp.workers.dev/?season=spring&item=8#docket) would ban automated license plate readers nationwide. [Bill 16](https://debate-iq.debateiqapp.workers.dev/?season=spring&item=16#docket) would still let police get a warrant for a specific car or plate. Decide whether that exception changes your vote, then [practice your case on Bill 8](https://debate-iq.debateiqapp.workers.dev/?mode=2&bill=8#coach).

You can also [draft a speech](https://debate-iq.debateiqapp.workers.dev/#drafts) or [practice presiding](https://debate-iq.debateiqapp.workers.dev/#po).

## What’s in this repository?

The Speakapella website runs on Cloudflare. This public repository contains the [Congress guide](SPRING-2027.md) and a [small JavaScript example](docket.mjs) that reads the separate [docket service](https://debate-iq-docket.easy-snow-7847.chatgpt.site/).

The example calls two read-only tools through the Model Context Protocol (MCP). `search_tfa_bills` finds proposals by school, topic or number. `get_tfa_bill` returns a proposal, its sections and its sources. Enter a bill number to get direct links to the original page, full guide and timed practice.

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

## About Speakapella

[Why Akash built it](https://debate-iq.debateiqapp.workers.dev/mission) · [Instagram](https://www.instagram.com/speakapella/) · [TikTok](https://www.tiktok.com/@speakapella)

## Corrections

[Report a mistake](https://github.com/akashdravidam/Speakapella/issues) with the item number, the wording to check and a public source. Leave out names, private notes and student files.

Use Speakapella for practice outside competition. Check the [TFA docket](https://texasforensicassociation.com/congress/), your tournament rules and the original sources before quoting them. Speakapella is an independent student project.

[Docket support](https://debate-iq-docket.easy-snow-7847.chatgpt.site/support) · [Website privacy](https://debate-iq.debateiqapp.workers.dev/privacy) · [Docket terms](https://debate-iq-docket.easy-snow-7847.chatgpt.site/terms)
