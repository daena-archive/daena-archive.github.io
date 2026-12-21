---
name: Language
package: daena.language
author: daena-archive
title: Language tools for conlangs and fictional scripts
summary: Create a fictional language with its own sounds, vocabulary, grammar and writing system.
module: language
version: 0.1.0
hostApi: '>=1.0.0 <2.0.0'
runtimeKind: sandboxed
categories: [sounds, vocabulary, grammar]
official: true
bundled: true
featured: true
capabilities:
  [
    entity.read,
    entity.write,
    entity.delete,
    document.read,
    document.write,
    'field.read:self',
    'field.write:self',
    'record.read:self',
    'record.write:self',
    'host.surface:daena.language/workspace@1',
  ]
license: Apache-2.0
updated: 2026-11-07
---

[Start a conlang](../../docs/languages/creating-a-language/) with a name and a handful of words. Add a pronunciation, a translation and an example sentence to show how a word changes in context.

## Installation

Language is bundled with Daena. You can turn it on or off in Extensions.

## What it adds

A language starts as one shared record with an article and a few optional details. Vocabulary, sounds, writing, grammar, and samples grow around it as you need them, with each word kept as its own entry that can hold meanings, pronunciations, forms, and notes.

## Where it lives

Language keeps its vocabulary and language-specific work in its own space, while people, places, and other lore stay in the shared archive. A speaker is still a Lore person who can be linked to the languages they use. Turning Language off hides its views without deleting people or other archive records.
