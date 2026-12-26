# Contribution Guidelines

Thanks for helping. This list is a shortlist, so most suggestions that get turned down are fine resources that did not beat what is already here.

## Before you suggest something

- You have used it yourself, more than once.
- It works today, and it is at least 30 days old.
- It is about motion design or animation. General design tools and code libraries belong on other lists.
- A visitor can see what it is without paying. Paid resources are fine if the description says they are paid.
- MCP servers have to come from the maker of the product they connect to.

## One resource per pull request

1. Search the list and the closed pull requests, in case it has come up before.
2. Add it in alphabetical order, in one section, in this format:

   ```markdown
   - [Name](https://example.com) - What it is and when it helps. Say if it is paid.
   ```

3. In the pull request, say why it belongs, in your own words. "What does this do that the entries next to it do not?" is the question we ask.
4. Do not add affiliate links, referral codes or tracking parameters.

Descriptions are plain and short. They start with a capital letter, end with a period and leave out words like "best" and "ultimate".

## If it is yours

You can suggest your own work. Say so in the pull request. An undisclosed self-submission is closed, and so is the same link sent to many lists at once.

The maintainer's own project, [Kisto](https://kisto.app), follows a stricter rule: one entry per section at most, labelled every time. If a Kisto entry does not deserve its place, open an issue and say so.

## Limits

- A section holds at most 8 entries. If it is full, name the entry yours should replace and say why.
- The whole list holds at most 80 entries.
- A new section needs at least 3 entries worth listing. Open an issue before writing it.

## Removals

An entry leaves when its site is dead or sold, when it has stopped being useful, or when something better takes its place. A site that no longer updates can stay if the archive is worth visiting and the description says it is an archive.

Links are checked every week by a script. A script cannot tell when a domain has been sold to someone else, so every entry is also opened by hand once a quarter. If you spot a bad link before we do, [open an issue](https://github.com/idohart/awesome-motion-design-resources/issues/new/choose).

## Review

One person reviews this list, usually in batches, so give it a couple of weeks. You may be asked to shorten a description, or it may be edited before merging.

You can run the format check yourself with `node scripts/check-list.mjs`.
