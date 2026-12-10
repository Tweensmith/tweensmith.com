# Display

Display is how content is shown once it is there: a card around a block, a list of rows, a person's face, a number. These pieces hold what you give them and move only when it changes or when someone touches them. A Carousel knows where it will come to rest the moment you let go. A Number Ticker turns its digits like wheels when the value changes. An Avatar Group fans apart under the pointer or keyboard focus. Text puts your own words on the kit's type scale, with no font size written by hand.

## Containers

- [Card](/docs/components/card): The general surface: a titled card or panel for a block of anything (a settings section, an order summary, a sign-in panel, a feed).
- [Separator](/docs/components/separator): A hairline rule between two groups of content, the same weight as the kit's card edges.
- [Accordion / FAQ](/docs/components/accordion): A searchable FAQ accordion that takes your own questions (the sample content, behind `demo`, is the help centre of Northwind, a travel eSIM app: 13 questions in four topics, with numbered steps, a data-use table and a heads-up note).
- [Carousel](/docs/components/carousel): Flat slides in a row that you drag, flick, swipe sideways on a trackpad or step through with arrows, dots and keys.

## People

- [Avatar](/docs/components/avatar): One person or team: their profile picture when there is one, otherwise initials on a tint that is always the same for the same name (the identity colours, the same hash Avatar Group uses).
- [Avatar Group](/docs/components/avatar-group): An overlapping avatar stack of your people with a "+N" overflow chip.

## Numbers

- [Number Ticker](/docs/components/number-ticker): Animated number whose digits are physical wheels: pass `value` and each column springs on an endless 0–9 reel keyed by place value.

## Lists

- [List](/docs/components/list): The plain list an app is made of: rows with a leading mark, a title, a line under it and something at the end, and its sibling, the description list of term and value pairs (an account's details, an order summary).

## Text

- [Text](/docs/components/text): Your own words on the kit's type scale, with no font size written by hand.

## Colour

- [Swatch](/docs/components/swatch): One colour shown as a chip, with its name and its value beside or under it.
