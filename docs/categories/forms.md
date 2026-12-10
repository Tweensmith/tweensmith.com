# Forms

Forms hold everything a person types, picks or switches. The fields share one resting look: a Select and a Combobox match a Text Field, with the same label, hint and error line. Checkboxes, radios, choice cards and the segmented control are built on the browser's own inputs, and a Rating, a Stepper and a Range Slider carry a hidden one, so their values arrive in a plain form submit. A text field checks what was typed when the person leaves it, never while they are typing. Field wires a label, a hint and an error to any control for screen readers.

## Text entry

- [Text Field](/docs/components/text-field): Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.
- [OTP Input](/docs/components/otp-input): One-time code entry: auto-advance, Backspace steps back, paste fills every cell, arrows move, SMS autofill supported.
- [Textarea](/docs/components/textarea): Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.
- [Password Field](/docs/components/password-field): Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.
- [Hex Field](/docs/components/hex-field): A text field for one colour.
- [Tag Input](/docs/components/tag-input): Chips input with suggestions, paste-to-split, a max count, and two-step Backspace removal.

## Choices

- [Switch](/docs/components/switch): On/off setting with label and description.
- [Checkbox](/docs/components/checkbox): Checkbox and CheckboxGroup on a real native checkbox: tick boxes for forms, terms agreement, multi-select filters and table row selection, with an indeterminate (mixed) state and a select-all parent.
- [Radio Group](/docs/components/radio-group): Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).
- [Segmented Control](/docs/components/segmented-control): Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
- [Mode Switch](/docs/components/mode-switch): The reader's choice of light, dark or their system's setting, drawn as a sun, a moon and a screen and never as words.
- [Swatch Group](/docs/components/swatch-group): A handful of colours to choose one from: a label colour, an accent, a tag.
- [Choice Cards](/docs/components/choice-cards): Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.
- [Rating](/docs/components/rating): Stars that fill to the pointer in half steps; click commits, leaving reverts.

## Pickers

- [Select](/docs/components/select): Dropdown select field for picking one value, or several, from a list of options: a country, a role, a time zone, a status.
- [Combobox](/docs/components/combobox): Searchable dropdown field: type to filter a long list and pick from it, or type free text with suggestions (autocomplete).
- [Stepper](/docs/components/stepper): Increment/decrement with odometer digits.
- [Slider](/docs/components/slider): One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.
- [Range Slider](/docs/components/range-slider): Dual-thumb range with a histogram behind the track that lights up inside the selected range, so people see how much their filter keeps.
- [Date Picker](/docs/components/date-picker): Single-date or range calendar with one or two months.
- [Date Field](/docs/components/date-field): A date someone types, part by part, in the order their language writes it, with the calendar one press away for a date they need to find.

## Labels and validation

- [Field](/docs/components/field): Label, hint and error for any control, wired for screen readers, plus the parts around it: Fieldset groups fields under a legend with one error and one disabled switch, Label stands alone, and ErrorSummary lists a form's problems at the top after a failed submit.
