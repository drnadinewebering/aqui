/* Brand-specific product catalogs.
   Source for the first item: Nadine's supplied IMG_9963.jpg and IMG_9964.PNG.
   Keep complete:false until every existing product/photo has been migrated.
   productIds link catalog entries to the existing search taxonomy; never remove
   those IDs from brands.js when adding or updating a catalog. */
window.BRAND_CATALOGS = {
  "deli-saludable": {
    "complete": false,
    "items": [
      {
        "id": "chimichurri",
        "productIds": [
          "chimichurri"
        ],
        "name": {
          "en": "Chimichurri Sauce. Original Recipe",
          "es": "Chimichurri. Receta de Origen"
        },
        "description": {
          "en": "Enjoy this delicious and original Chimichurri, like in the Pampas! A recipe of origin that always goes well! Try with steamed vegetables, boiled potatoes, plantain chips and more",
          "es": "Disfruta este delicioso y original Chimichurri, como en las Pampas! Una receta de origen que acompaña bien siempre! Pruébalo con vegetales al vapor, patacones, papas cocidas, etc."
        },
        "image": "catalog/deli-saludable/chimichurri.jpg",
        "variants": [
          {
            "size": "220 g",
            "price": "$9.00"
          },
          {
            "size": "110 g",
            "price": "$5.00"
          }
        ]
      }
    ]
  }
};
