# Munro Hill Wardrobe (first draft, 2026-12-27)

The clothing resale side of munrohill.com. Lives at munrohill.com/wardrobe/.
Plain HTML, CSS, and JavaScript, no build step. It uses the studio site's
`../styles.css`, fonts, and logo files, so keep this folder inside `website/`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The shop page: hero, the rack (product grid with category filters), about, shipping & policies |
| `products.js` | The inventory. One entry per piece. This is the only file to edit when adding or selling pieces |
| `wardrobe.js` | Draws the rack and the item pop-up from `products.js` |
| `wardrobe.css` | Wardrobe-only styles on top of `../styles.css` |
| `images/` | Product photos. Name them `<id>-1.jpg`, `<id>-2.jpg`, and so on |

## Adding a piece

1. Put the photos in `images/`.
2. Copy an entry in `products.js`, give it a new `id`, and fill in the fields.
3. Put the checkout link in `buy`. If `buy` is empty, the button says "Message to buy" and opens an Instagram DM.

When it sells, change `status` to `"sold"`.

## Checkout

- **Shopify (if you go that way):** create each product in Shopify, then paste its product link
  (or a Buy Button checkout link) into `buy`. Shopify then handles payment, inventory, sales tax, and shipping labels.
  Shopify can also run the whole Wardrobe store on its own at wardrobe.munrohill.com instead of this page.
- **Stripe Payment Links (free to start):** make a link per item and paste it into `buy`.
  You mark items sold by hand.

Register for sales tax before taking payments here (marketplaces do this for you; your own site doesn't).

## Current state: linked to Depop (2026-12-27)

`products.js` holds all 24 live listings from depop.com/eglacialis. Each piece shows its Depop
cover photo (loaded from Depop) and the button says "Buy on Depop". Depop handles checkout.
Prices and sale prices were copied by hand on 12/27; Depop does not update this page by itself.
When a piece sells on Depop, set its status to "sold" (or delete the entry).

## Draft markers and placeholders

`<body class="show-guesses">` shows a draft banner and dashed outlines around guesses. Remove before launch.

| Item | Draft value |
| --- | --- |
| Ship time | "within 2 business days" (confirmed) |
| Email | munrohillstudio@gmail.com |
| Categories | Tops, Outerwear, Bottoms, Dresses, Shoes, Bags, Accessories |
| Buy buttons | Link to each Depop listing for now |
