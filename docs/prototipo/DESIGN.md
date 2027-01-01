# Design System

The complete reference in Portuguese, with tokens and live components, is `docs/design-system/` in the repository.

## 1. Idea
Two people use the same product: the psychologist on the web and the patient on the phone. Pages are neutral. Three marks carry meaning and nothing else does: green acts, blue is what the patient recorded, Literata is the patient's own words. The layout is the one psychologists already know: menu on the left, the day as a list ordered by time, the next patient open in place, tables and rows for lists. `screens/psicologo-hoje.html`, `screens/psicologo-paciente-resumo.html` and `screens/paciente-hoje.html` are the approved references: every other screen reuses their CSS variables, type sizes, buttons, rows and navigation exactly. Light mode only.

## 2. Colour
- Page and open surface on web `#FFFFFF`. Page of the patient app `#F4F6F5`, with white open surfaces
- Action green `#1D6650`: primary button, outline button, links, current tab, switch on, focus ring. White text on it
- Menu green `#17473A`: left menu on web and the title band of the four main screens of the app. One place per screen, white text on it
- Light green `#E4EFEA`: in the app, the blocks that come from the psychologist (session, task) and the current tab. On web, the selected choice and the sessions in the calendar
- Patient blue `#2B5C94`: only what the patient recorded, which means chart lines and markers, the border of a selected answer in the app, and a time request. Never on a button or a link
- Light blue `#EAF1F9`: behind the patient's words and behind a selected answer in the app. One block per screen
- Text `#17211D`. Secondary text `#55625C`
- Hairline `#DBE2DE`. Outline of inputs, choices, steppers and arrow buttons `#7C8982`
- Risk: solid `#B3261E` bar with white text. The same red is used for field errors and actions that cannot be undone, never for late payment
- Pending `#7A4B00`, text only
- Never paint a whole page with a brand colour. The only exception is the first fold of the site, half menu green and half light blue. No pink, no purple, no gradient.

## 3. Typography
- Interface: Schibsted Grotesk. Web page title 32px/40px weight 700, letter-spacing -0.02em. App title and open patient name 28px/34px weight 700. Side panel title 26px/32px weight 700. Long reading text 17px/27px. Row and body 16px/24px. Small 14px/20px. Selected items never change weight.
- The patient's own words: Literata, regular, never italic, in quotation marks when quoted. 22px/32px when quoted to the psychologist, 18px/27px when the patient writes or reviews in the app. Nothing else uses it, not even questions the app asks.

## 4. Shape and authorship
- Blocks have 16px radius on all four corners. Buttons, inputs, choices and menu items have 10px.
- Patient block: light blue, no border, inside or beside the open surface. Psychologist block in the app: light green, no border.
- AI draft not signed yet: dotted green underline under the text. It becomes plain only after signing.
- What the psychologist agreed or wrote is never blue. What the clinic or the system computed (money, reports, attendance) is never blue.
- Symbol: two leaf shapes that overlap, green and light blue, white where they meet, in `marca/simbolo.svg`. On the green menu the first leaf is `#5FA68C`. 32px at the top of the web menu above the first item, at the left of the site navigation, and on sign-in screens. It is provisional until the product has a name. No product name on any screen.

## 5. Components
- Primary button: filled green, 44px tall on web, 52px on mobile, radius 10px, weight 600. Exactly one per screen.
- Secondary button: 1px green outline, same size. Tertiary: green text, underlined when it sits inside a row.
- Open surface: white, 16px radius, one hairline around it, no shadow. At most ONE per screen, for the dominant element. Never a grid of cards.
- Row: sits directly on the page or on the open surface, 16px text, separated by one hairline, whole row clickable, chevron at the end only when it opens another page.
- Tabs: plain text on one line, 2px green underline on the selected one, one hairline under the whole set.
- Input: visible label above, 48px tall, white fill, 1px `#7C8982` border, radius 10px. No placeholder used as label.
- Choice: 48px tall option, white with 1px `#7C8982` border. Selected on web: light green fill and 2px green border. Selected in the patient app: light blue fill and 2px blue border.
- Switch: only for settings that apply at once. On: green track, white knob at the right. Off: `#6B7A72` track, white knob at the left. No outline.
- Side panel on web: 480px wide, white, full height at the right, title at the top left, "Fechar" at the top right, primary button full width at the bottom. The page behind it is an exact copy of a finished screen. That page is dimmed with `rgba(23, 33, 29, 0.36)`.
- Pending state: small text in the pending colour, no badge. Normal states show no text at all.
- Risk line: white text on a solid risk bar, radius 10px, with one underlined white link.

## 6. Mood chart, the signature element
A person can be accelerated and low on the same day. Mood is always two independent marks per day around one centre line: elevation goes up, depression goes down, 0 to 4 each. A zero rests on the centre line. Straight lines, square markers, direct labels, no legend, no area fill. Everything in this chart is patient blue. On web, elevation is a solid line with filled markers and depression a dashed line with hollow markers. On mobile, each day is one thin vertical stroke ending in square markers. Sleep is a separate band under it, same blue line, in hours.

## 7. Layout
- 8px grid. Web canvas 1280px wide with a 200px green navigation rail, full height, current item white with green text. Mobile 390px wide, 20px margins.
- Web rail for the psychologist: "Hoje", "Agenda", "Pacientes", "Financeiro", and at the bottom "Helena Prado". Same position and size on every screen.
- Mobile main screens have the bottom navigation "Hoje", "Tarefas", "Histórico", "Perfil". Above it, always, the outline button with a phone icon "Preciso de ajuda agora".
- Mobile task screens (one step at a time) have a back arrow with label at the top left and, at the top right, the phone icon with the text "Preciso de ajuda". No bottom navigation.
- Content starts at the top. Actions sit right after the content they act on.

## 8. Management screens (finance, patient list, patient file, clinic)
These are work tools for running a practice. They hold more data than the daily screens, but keep one dominant element, clear groups and one filled button.
- Finance tabs, always these six on one line: "Visão geral", "Cobranças", "Despesas", "Extrato", "Recibos e notas", "Relatórios". 28px gap.
- Patient file tabs, always these eight on one line: "Resumo", "Linha do tempo", "Prontuário", "Tarefas e escalas", "Plano de segurança", "Sessões e pagamentos", "Documentos", "Cadastro". 16px text, 19px gap, never wrap.
- Account tabs, always these six: "Assinatura e créditos", "Configurações", "Cobrança", "Modelos", "Histórico de acessos", "Exportar e cancelar". 24px gap.
- Sub tabs: plain 14px text under the main tabs, 20px gap, the selected one in `#17211D` with a 2px green underline, no hairline under the set.
- Figures line: up to five figures side by side directly on the page, separated only by space. Label 14px secondary text above, number 22px weight 600 below. No boxes, no icons, no arrows, no percentages of change. Only on finance, clinic finance and patient payments.
- Data table: header row 14px secondary text, rows 52px tall, one hairline between rows, numbers and money right aligned with tabular numbers, total row weight 600. A second line of 14px secondary text under a name is allowed. The action is an underlined text link at the right end.
- Filters: one line above the table, inputs and selects 44px tall, labels above.
- Small mood chart inside a table row: 112px by 28px, 14 days, blue, solid line for elevation above the centre, dashed line for depression below, no axis, no text.
- Money chart: straight lines, square markers, value written beside each marker, months on the horizontal axis. Received is solid green, expenses are solid `#7A4B00`. The part that is still a forecast is dashed.
- Clinic rail, always: "Agenda", "Pacientes", "Salas", "Equipe", "Financeiro", "Dados da clínica", and at the bottom "Sônia Aroeira".
- Today in every screen is Tuesday, 15 September 2026.

## 9. Use
- The primary action is visible when the screen opens, on a 1280x720 laptop and on a 390x760 phone. In long forms and side panels it sticks to the bottom.
- The whole row is the target, with mouse, finger or keyboard. Small links still have a 44px target.
- After an action, the result takes the place of the invitation, with a way to change it: a 24px filled circle with a check, green when the person acted, blue when the patient recorded something.
- Whatever is not needed now waits: intake form and contract appear in "Hoje", never before the first record.

## 10. Motion
Stitch keeps still frames, so motion lives in the repository: `docs/design-system/movimento.md`, played in `docs/prototipo/telas/movimento.html`. Leave room for it: the primary button and the block it changes are both on screen, and no text sits on top of a leaf shape.
- The page itself never moves, shrinks or gets covered. Blocks travel at most 8px, side panels 24px. No rotation, no zoom, no overshoot.
- Four critically damped springs (stiffness, damping, mass 1): touch 520/46, change 320/36, enter 190/28, scene 120/22.
- Nothing moves on risk screens. People can switch motion off.

## Hard rules for every screen
- This is a working tool used in mental health care. Calm, human, trustworthy. It must look like it was drawn by a product designer, not generated.
- Only show the content listed in the request, with the exact Portuguese strings. Never invent extra text, cards, stats, tips, greetings, quotes, slogans or menu items.
- No KPI tiles, no counters, no progress rings, no streaks, no badges for normal states.
- No gradients, no glow, no glassmorphism, no blobs, no illustrations, no photos, no avatars, no pulsing dots, no sparkle or magic icons, no emoji.
- No nested borders: never put a bordered box inside a bordered box. Prefer spacing and one hairline over cards. Never use a coloured left border as an accent.
- No eyebrow text, no ALL CAPS, no zero-padded numbering, no middle dots or pipes joining words.
- Exactly one filled primary button per screen. Every other action is a text link or an outline button.
- Colour only carries meaning. Red is reserved for risk.
- Icons only where they carry meaning, one family, 1.5px stroke, always next to a text label.
- Sentence case everywhere. Portuguese from Brazil. 24-hour time, written like 14:00.
- Text contrast at least 4.5:1. Touch targets at least 48px on mobile.
- Charts use straight line segments, square markers, visible isolated points, direct labels, no legend box, no area fill.
- No product name.
