/* Munro Hill Wardrobe inventory.
   For now every piece links to its Depop listing (synced by hand 2026-12-27 from depop.com/eglacialis).
   Photos load from Depop. If a Depop listing sells or is deleted, set status to "sold" or remove the entry.
   Fields: price = current price; was = original price if on sale (or null); buy = checkout link
   (Depop listing now; later a Shopify product link or Stripe Payment Link). Empty buy = "Message to buy". */
const PRODUCTS = [
  {
    "id": "vintage-90s-llbean-gecko-lizard-300a",
    "name": "Vintage 90s Gecko Print Fleece Pullover",
    "brand": "L.L.Bean",
    "category": "Tops",
    "price": 125,
    "was": null,
    "size": "S",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5594565716_423761e8feba44348c791eac3420e87b/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglaciavis-vintage-90s-llbean-gecko-lizard-300a/"
  },
  {
    "id": "archives-gray-wool-blend-chesterfield-cc49",
    "name": "Gray Wool Blend Chesterfield Coat",
    "brand": "Archives",
    "category": "Outerwear",
    "price": 34,
    "was": null,
    "size": "S",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/r1/367666355/5594501394_e66b4431aa304a84be815e63705c545f/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/egla7ialis-archives-gray-wool-blend-chesterfield-cc49/"
  },
  {
    "id": "vintage-1960s-simon-japan-woven-af3f",
    "name": "Vintage 1960s Woven Raffia Handbag, Japan",
    "brand": "Simon",
    "category": "Bags",
    "price": 51,
    "was": 60,
    "size": "One size",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5573581594_3c87e746e79547efb75ad920a3b0b903/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/egwacialis-vintage-1960s-simon-japan-woven-af3f/"
  },
  {
    "id": "llbean-rollneck-sweater-marled-blue-e686",
    "name": "Rollneck Sweater, Marled Blue",
    "brand": "L.L.Bean",
    "category": "Tops",
    "price": 44,
    "was": null,
    "size": "M",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5569198644_dcd7bf07d97b4cd9bd4252024eabc7ff/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/egla6ialis-llbean-rollneck-sweater-marled-blue-e686/"
  },
  {
    "id": "talbots-oxblood-burgundy-wool-blazer-c27d",
    "name": "Oxblood Wool Blazer, Crest Buttons",
    "brand": "Talbots",
    "category": "Outerwear",
    "price": 48,
    "was": null,
    "size": "18",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5569128461_9a89b02e22be4a7db444de15518a5a12/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglacizlis-talbots-oxblood-burgundy-wool-blazer-c27d/"
  },
  {
    "id": "atolea-brand-new-statement-butterfly-27c6",
    "name": "Gold Butterfly-Back Statement Earrings, New",
    "brand": "Atolea",
    "category": "Accessories",
    "price": 15,
    "was": 20,
    "size": "One size",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5568835243_ce012831c30943c79d691a1b9bd465bb/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglacealis-atolea-brand-new-statement-butterfly-27c6/"
  },
  {
    "id": "llbean-red-button-up-insulated-wool-ff80",
    "name": "Red Insulated Wool Blend Barn Jacket",
    "brand": "L.L.Bean",
    "category": "Outerwear",
    "price": 62,
    "was": null,
    "size": "S/M Petite",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5553233298_10da837612dd4924abd6d0180887d531/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglaci5lis-llbean-red-button-up-insulated-wool-ff80/"
  },
  {
    "id": "mate-the-label-white-linen-06c7",
    "name": "White Linen Tailored Pants",
    "brand": "MATE The Label",
    "category": "Bottoms",
    "price": 30,
    "was": null,
    "size": "M",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/r1/367666355/5552941239_bfd96a487e7f41c1931ce58cd764f55f/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglacialis-mate-the-label-white-linen-06c7/"
  },
  {
    "id": "woolrich-light-blue-long-sleeve-button-up-62a4",
    "name": "Light Blue Button-Up Hiking Shirt",
    "brand": "Woolrich",
    "category": "Tops",
    "price": 12.6,
    "was": 18,
    "size": "S",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5552530674_7918bd1898684dca89cff95cc6ea820b/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglaaialis-woolrich-light-blue-long-sleeve-button-up-62a4/"
  },
  {
    "id": "l-l-bean-navy-cotton-f33d",
    "name": "Navy Shawl Collar Lounge Cardigan",
    "brand": "L.L.Bean",
    "category": "Tops",
    "price": 34,
    "was": null,
    "size": "XL Petite",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5552441731_2bc7dd925ff04dd3aa7f54f20540ee07/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/egtacialis-l-l-bean-navy-cotton-f33d/"
  },
  {
    "id": "st-johns-bay-coral-cotton-ab08",
    "name": "Coral Cotton Henley Sweater",
    "brand": "St. John's Bay",
    "category": "Tops",
    "price": 17.5,
    "was": 22,
    "size": "S",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5552414231_03761a22cdb545ffa976640fe48674de/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/egl5cialis-st-johns-bay-coral-cotton-ab08/"
  },
  {
    "id": "st-johns-bay-navy-long-9344",
    "name": "Navy Crewneck Thermal",
    "brand": "St. John's Bay",
    "category": "Tops",
    "price": 11.2,
    "was": 16,
    "size": "XL",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/r1/367666355/5552389905_48d900eb05d746c1b7667fdb8a48a2c6/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglacialik-st-johns-bay-navy-long-9344/"
  },
  {
    "id": "lucky-brand-red-cashmere-blend-2ef9",
    "name": "Red Cashmere Blend Turtleneck",
    "brand": "Lucky Brand",
    "category": "Tops",
    "price": 24,
    "was": null,
    "size": "XS",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5552319230_bb0797ea7ae249b29e905b9289ddcfd6/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglacpalis-lucky-brand-red-cashmere-blend-2ef9/"
  },
  {
    "id": "l-l-bean-blue-1c6b",
    "name": "Blue Striped Crewneck Shirt",
    "brand": "L.L.Bean",
    "category": "Tops",
    "price": 22,
    "was": null,
    "size": "S",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5551753837_a1e34312766a4799a6dc1803d1040cab/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglaciaris-l-l-bean-blue-1c6b/"
  },
  {
    "id": "llbean-butter-yellow-v-neck-pullover-e4e1",
    "name": "Butter Yellow V-Neck Sweater",
    "brand": "L.L.Bean",
    "category": "Tops",
    "price": 38,
    "was": null,
    "size": "S",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5551564168_81a97b31fdda4b3aafd63c235f275731/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/egl6cialis-llbean-butter-yellow-v-neck-pullover-e4e1/"
  },
  {
    "id": "eddie-bauer-burgundy-cotton-henley-2b15",
    "name": "Burgundy Cotton Henley Sweater",
    "brand": "Eddie Bauer",
    "category": "Tops",
    "price": 34,
    "was": null,
    "size": "XL",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5551623558_ec9ae2800d3844218401fee37a6f94e8/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglbcialis-eddie-bauer-burgundy-cotton-henley-2b15/"
  },
  {
    "id": "vineyard-vines-blue-striped-long-sleeve-dea6",
    "name": "Blue Striped Long-Sleeve Shirt",
    "brand": "Vineyard Vines",
    "category": "Tops",
    "price": 36,
    "was": 42,
    "size": "S",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/r1/367666355/5551471292_fb4250724e7946138a0da98a6fbfeb2b/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglacialis-vineyard-vines-blue-striped-long-sleeve-dea6/"
  },
  {
    "id": "steve-madden-black-pebbled-leather-2ef8",
    "name": "Black Pebbled Leather Wristlet Wallet",
    "brand": "Steve Madden",
    "category": "Bags",
    "price": 12,
    "was": 22,
    "size": "One size",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5547930187_d8bc85467e624ddbb1c26d14937d16ee/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglac7alis-steve-madden-black-pebbled-leather-2ef8/"
  },
  {
    "id": "healthy-freedom-black-slip-on-barefoot-91d9",
    "name": "Black Slip-On Barefoot Shoes",
    "brand": "Healthy Freedom",
    "category": "Shoes",
    "price": 21,
    "was": 28,
    "size": "US 8.5",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5525485916_4318dbbacb514720a07981234b8e6af8/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglavialis-healthy-freedom-black-slip-on-barefoot-91d9/"
  },
  {
    "id": "kotn-cream-open-knit-crewneck-sweater-bc07",
    "name": "Cream Open-Knit Crewneck Sweater",
    "brand": "Kotn",
    "category": "Tops",
    "price": 45,
    "was": null,
    "size": "M",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/r1/367666355/5516115991_e7f04eec1c6e4cad9a4cd56349da29b7/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglycialis-kotn-cream-open-knit-crewneck-sweater-bc07/"
  },
  {
    "id": "kotn-azhar-crepe-black-cropped-89a7",
    "name": "Azhar Crepe Black Cropped Blazer",
    "brand": "Kotn",
    "category": "Outerwear",
    "price": 49.3,
    "was": 58,
    "size": "M",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/b1/367666355/5415993925_8a2b53db40ec482482f076bafcac9f44/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglaciagis-kotn-azhar-crepe-black-cropped-89a7/"
  },
  {
    "id": "everlane-90s-cheeky-jeans-in-33e0",
    "name": "90s Cheeky Jeans",
    "brand": "Everlane",
    "category": "Bottoms",
    "price": 10.5,
    "was": 15,
    "size": "27",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/r1/367666355/5500369725_d813de045d694ac99c25d4d566bbbb1a/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eglaciavis-everlane-90s-cheeky-jeans-in-33e0/"
  },
  {
    "id": "vintage-90s-light-purple-100-c459",
    "name": "Vintage 90s Light Purple Overall Dress",
    "brand": "American Vintage",
    "category": "Dresses",
    "price": 15,
    "was": 22,
    "size": "M",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/r1/367666355/5508009868_4f03492549f44909b28ddb7052710ff7/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/eg0acialis-vintage-90s-light-purple-100-c459/"
  },
  {
    "id": "marimekko-crocheted-cream-short-sleeve-b353",
    "name": "Crocheted Cream Short-Sleeve Cardigan",
    "brand": "Marimekko",
    "category": "Tops",
    "price": 68,
    "was": 85,
    "size": "S",
    "era": "",
    "condition": "",
    "measurements": "",
    "description": "Full details, measurements, and more photos on Depop.",
    "photos": [
      "https://media-photos.depop.com/r1/367666355/repop_13178073_4933751417/5500499777_be310e821c8c40f6b5799664ffd7d6e9/P0.jpg"
    ],
    "status": "available",
    "buy": "https://www.depop.com/products/egldcialis-marimekko-crocheted-cream-short-sleeve-b353/"
  }
];
