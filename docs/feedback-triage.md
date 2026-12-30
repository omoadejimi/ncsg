# Feedback triage runbook

NCSG maintainers own the public feedback queue. This runbook supports the
[public feedback process](https://ncsg.guide/docs/operations/feedback); it does
not change editorial voting, proposal comment periods or governance rules.

## Collection routes

- `01-feedback.yml`: corrections, questions, website and accessibility problems.
- `02-proposal.yml`: new guidance and material recommendation changes.
- `03-evidence.yml`: research findings, observations and adoption experiences.

The forms live in `.github/ISSUE_TEMPLATE`. They become available in the
repository's issue chooser when merged into its default branch. Website links
open forms for review; they do not submit an issue. Per-page feedback links
prefill the `page` field. Blank issues remain available for people who cannot
use the structured forms. Do not publish test issues to validate the forms.

Public GitHub issues are the feedback register. No separate spreadsheet,
third-party form, email list or personal contact database is required. A GitHub
account is required; anonymous and confidential intake remain unavailable.
Never invite sensitive reports into this queue. Follow the existing code of
conduct rather than inventing a private contact route.

## Weekly queue review

The response target is an acknowledgement within five working days. Review new
and existing open feedback weekly. These are volunteer targets, not guaranteed
service levels. If capacity is limited, say so and give the next update date.
Do not promise a repair date before an owner has agreed to the work.

1. Read new submissions and look for related issues. Link duplicates and keep
   the most useful thread as the main record.
2. Check for personal or confidential material. Do not quote or copy it into a
   triage comment. Use GitHub's moderation/reporting tools as appropriate and
   explain how future reports should be summarised without repeating details.
3. Record the category, impact and evidence basis. Distinguish a reported
   experience from a verified problem or a research finding.
4. Agree a responsible maintainer and next update date. An unassigned item
   remains the responsibility of NCSG maintainers; do not invent an assignee.
5. Add the triage record below as a comment. Update it when the state changes.
6. Review items whose update date has passed and give a status update, including
   when there is no new progress. Do not automatically close quiet issues.

## Priority and routing

| Priority | Typical impact | Next step |
| --- | --- | --- |
| High | Potentially misleading money or identity instructions, access barriers, broken essential journeys | Promptly verify the report and involve the appropriate reviewer; consider a scoped correction or a visible qualification while a material proposal is reviewed |
| Normal | Unclear guidance, a recurring question, a missing example or research finding | Assess the context and evidence, then route to a correction, proposal or research task |
| Low | Cosmetic inconsistencies and optional improvements | Group related work and record the next review date |

Priority does not establish that the report is correct. Feedback volume and
reactions can identify patterns but do not replace evidence. Do not turn a
single anecdote into a claim about all Nigerians.

Use these routes:

- **Correction:** open a linked PR for a typo, broken link, clarification or
  example supporting existing guidance. Apply the editorial checklist.
- **Proposal:** new pages and material changes follow the existing minimum
  14-day community comment period and editorial decision process. A proposal
  form is a request for discussion, not approval.
- **Evidence review:** record the source, date, audience, method, sample where
  relevant, limitations, reviewer and next review trigger. Ask for a consented,
  anonymised summary or public report, never raw participant data. Keep
  standards, research and editorial conventions distinct.
- **Question:** answer with relevant guidance. If the same confusion recurs,
  link an improvement issue or PR.

## Triage record template

Use a comment rather than a custom label or project field. No label or board
setup is needed for this process to work.

```text
Status: Needs information / Under review / Proposal discussion / Needs research / Planned / Deferred / Resolved / Declined / Duplicate
Category: Correction / Website or accessibility / Question / Proposal / Evidence
Impact and priority: [who or what is affected; high, normal or low; reason]
Page or topic: [URL or topic]
Evidence basis: [standard, documented research, reported experience, editorial suggestion or unknown]
Responsible maintainer: [agreed GitHub handle, or NCSG maintainers if unassigned]
Next step: [one concrete action]
Next update: [date]
Related issue or PR: [link, if available]
Changelog credit preference: [requested / ask before credit / no credit / not specified]
```

If there is not enough information, ask the smallest useful question and say
why it matters. Do not make evidence a prerequisite for reporting an ordinary
problem. Mark untested suggestions as such.

## Decision and closure

Keep an issue open while a change is only proposed, accepted or in a PR. To
resolve it, record what changed, why, the merged PR, the live page check and the
changelog entry. If an issue was automatically closed by a merge before the live
check, reopen it until publication is verified or clearly record a separate
publication follow-up.

For other outcomes, give a reason and a link or review trigger as applicable.
State what new evidence would allow reconsideration. Do not imply silence is
agreement. Keep attribution optional; honour the submitted credit preference.
An omitted preference is not permission to use a person's real name. Avoid
turning adoption feedback into an endorsement without explicit permission.

```text
Outcome: Resolved / Answered / Deferred / Declined / Duplicate
Reason: [decision and supporting context]
Change: [merged PR and changelog, or not applicable]
Published check: [live URL and date checked, or not applicable]
Credit: [as requested, omitted, or awaiting permission]
Follow-up: [remaining work or evidence that would reopen the decision]
```

## Monthly process review

Use actual issues from the period to record submissions received, outcomes,
items awaiting evidence, and open items overdue for an update. Record recurring
themes and one improvement to the guide or the process. Keep counts linked to
their date range and source issues; do not invent an initial baseline or treat
submission volume as representative user research. Summaries can be recorded
in a repository discussion, without copying personal information.

## Activation check

- Confirm Issues is enabled and templates are present on the default branch.
- Open each form without submitting. Check required fields, public-submission
  notice, credit preference and the prefilled page URL.
- Confirm the feedback page is linked from documentation, navigation, homepage,
  footer and contribution instructions.
- Confirm a maintainer is checking the queue. Documented response targets do
  not create an automated monitoring service.
