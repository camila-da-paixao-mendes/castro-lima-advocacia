# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Static HTML, CSS and JS, with no framework or build step, published on GitHub Pages (account `camila-da-paixao-mendes`). Same stack as the Clínica Aurora portfolio piece (user decision, 2026-12-11).

## Users
Adults aged 30 to 55 in Niterói and nearby (São Gonçalo, Maricá), middle class, going through a separation, a custody dispute, unpaid child support, or an inventory after a death in the family. They are scared, ashamed of exposing their private life, and do not know their rights, the cost or how long it will take. Sometimes a relative searches on their behalf. They research on their phone, often at night, before sending a message.

## Product Purpose
A one-page site for Castro & Lima Advocacia de Família, a FICTIONAL family-law firm built as Camila's freelance portfolio piece (99Freelas, Workana). Its real audience is the small law firms and solo lawyers who might hire her, so the page has to show own art direction, clear conversion, compliance with OAB advertising rules and good performance. Inside the fiction, the conversion is a WhatsApp conversation to start a first talk. Success means the visitor feels heard, understands how the firm works and what they would walk away knowing, and taps WhatsApp.

## Positioning
"Acordo primeiro" plus clarity. Negotiation and mediation are the default path, and litigation happens only when an agreement would not protect the client or the children. From the first conversation, the client knows the steps, the likely timelines and how fees work. The two partners handle cases directly, the firm does only family law, and it explains to ordinary people the súmulas, court decisions and law changes that affect family life.

## Operating Context
- Visitors arrive from Google (local searches like "advogada de divórcio Niterói"), Instagram and referrals, mostly on mobile.
- The visitor reads, checks whether the firm feels trustworthy and tapping WhatsApp feels safe, then taps it. An n8n bot will answer WhatsApp later.
- Service is in person in Icaraí or by video call.
- Full marketing context, objections and customer language: `.agents/product-marketing.md`.

## Capabilities and Constraints
- WhatsApp is the primary action: a prominent button that opens the chat directly with a pre-filled message. The number should live in one JS constant, as in the Clínica project.
- Practice areas: divórcio, guarda, pensão alimentícia, partilha de bens, união estável, inventário, plus planejamento sucessório, holding familiar and pacto antenupcial/regime de bens (user decision 2026-12-11). Family and succession law only.
- Educational section "Seus direitos em dia": short cards that explain a real súmula, decision or law change in plain language. Each card has a topic tag, a question-style title, 2 to 3 lines, and the cited source with a date. There is no sales pitch inside cards. Every citation must be real and checked against an official source (STJ, STF, Planalto). Unverifiable items are marked as examples. Never invent a súmula, case number or decision.
- OAB advertising rules (Provimento 205/2021) bind all copy:
  - no promise of results;
  - no prices or "free consultation" as bait;
  - no "best/biggest firm" superlatives;
  - no testimonials about case outcomes;
  - informative content only, no client solicitation.
- Undecided: the exact section structure (for `shape`), and specific fictional figures such as years in practice.

## Brand Commitments
- Name: Castro & Lima Advocacia de Família. Partners: Helena Castro and Marina Lima (fictional; the user may still rename them).
- Location: Icaraí, Niterói/RJ.
- Voice (revised 2026-12-11): formal and strategic, "rigor técnico e sensibilidade", discreet. Precise legal vocabulary explained when needed. No colloquialisms ("a gente"), no archaic juridiquês, no war language about the ex.
- The user rejects anything that looks AI-generated or like a generic template. Scales of justice, gavels and Lady Justice statues are out as visual clichés.

## Evidence on Hand
Nothing real exists yet. All firm data is fictional and must stay labeled as a fictional portfolio project in the footer (user decision, 2026-12-11).
- Plausible invented details may appear. They are chosen and must stay consistent (2026-12-11):
  - Helena Castro, OAB/RJ 912.408; Marina Lima, OAB/RJ 915.233. The 900k range is not yet issued, so these cannot clash with real lawyers.
  - Rua Coronel Moreira César, 426, sala 908, Icaraí, Niterói/RJ.
  - Hours: Mon–Fri, 9h–18h.
  - WhatsApp: (21) 90000-0000 (placeholder).
  - First appointment is paid, with the fee given at booking (never published). The digital service has no brand name.
- Years in practice: not defined. Do not invent them.
- Photos: real stock photography from Unsplash or Pexels for the partners and the office, credited in the footer.
- Do not fabricate:
  - metrics such as cases won or success rates;
  - outcome testimonials;
  - awards or press;
  - legal citations.

## Product Principles
1. Agreement before conflict: the page presents mediation as the first step and litigation as the justified exception.
2. Nothing is hidden: process, steps and how fees work are explained before any contract.
3. Educate before selling: the firm earns trust by explaining rights, within OAB rules.
4. Every section leads to one action, a WhatsApp conversation.
5. It is honest about being fictional: credits and disclaimers stay visible, and legal content stays real.

## Accessibility & Inclusion
WCAG AA contrast, visible keyboard focus, `prefers-reduced-motion` respected, mobile first. The text must stay readable for stressed, non-expert readers: short paragraphs, plain language, comfortable type size.
