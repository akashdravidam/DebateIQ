<p align="center">
  <a href="https://debate-iq.easy-snow-7847.chatgpt.site/"><img src="https://debate-iq.easy-snow-7847.chatgpt.site/mark.svg" width="76" height="76" alt="Debate IQ logo"></a>
</p>

<h1 align="center">Debate IQ</h1>

<p align="center">
  <strong>Spring 2027 · Texas Forensic Association Congressional Debate</strong><br>
  Created by Akash Dravidam
</p>

<p align="center">
  <a href="https://debate-iq.easy-snow-7847.chatgpt.site/"><strong>Open Debate IQ</strong></a> ·
  <a href="SPRING-2027.md">Read all 20 briefs</a> ·
  <a href="https://debate-iq-docket.easy-snow-7847.chatgpt.site/walkthrough">Watch the lookup demo</a>
</p>

## Start with a bill

Pick one of the 19 bills or the resolution. Read the original page, then see what each section would change. Each breakdown has three questions to debate, arguments on both sides, sources and a video. You can use the website without an account.

| What do you want to do? | Where to start |
| --- | --- |
| Learn how a round works | [Your first round](https://debate-iq.easy-snow-7847.chatgpt.site/#circuit) |
| Research a proposal | [Bill breakdowns](https://debate-iq.easy-snow-7847.chatgpt.site/?season=spring#bills) |
| Practice speaking | [Write a speech](https://debate-iq.easy-snow-7847.chatgpt.site/?season=spring#drafts) |
| Run the chamber | [Presiding officer guide](https://debate-iq.easy-snow-7847.chatgpt.site/#po) |

## Try this in 30 seconds

Should police be able to search license plate records to find a missing child?

* [Bill 8](https://debate-iq.easy-snow-7847.chatgpt.site/?season=spring&item=8#docket) would ban automated plate readers nationwide.
* [Bill 16](https://debate-iq.easy-snow-7847.chatgpt.site/?season=spring&item=16#docket) would limit police use of certain private networks. Police could still get a warrant for a specific car or plate.

Defend one bill in two sentences. Now switch to the other. Which part of your answer changes?

When you write a speech, start with an opening, make your point and give evidence. Explain what changes, who feels the effects and why that should decide the vote. Rewrite any line you wouldn’t say out loud.

## How Debate IQ works

**Website.** The bill guides and practice drafts load in your browser. Your notes, saved bills and edits stay in that browser. Use **Save with sources** to keep a copy of a speech.

**ChatGPT tools.** The [docket service](https://debate-iq-docket.easy-snow-7847.chatgpt.site/) runs on a small server called a Worker. The plugin uses two tools through the Model Context Protocol (MCP). Both can only read the docket. `search_tfa_bills` finds matches by topic, school or number. `get_tfa_bill` returns one proposal with its sections, sources and practice questions. The catalog covers Spring 2027. Google News links open a separate search for recent reporting.

**GitHub.** This repository contains the [student guide](SPRING-2027.md) and a [working example](docket.mjs). The website and Worker are hosted separately on ChatGPT Sites.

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

[Support](https://debate-iq-docket.easy-snow-7847.chatgpt.site/support) · [Privacy](https://debate-iq-docket.easy-snow-7847.chatgpt.site/privacy) · [Terms](https://debate-iq-docket.easy-snow-7847.chatgpt.site/terms)
