const products = [

  // ================= SNACKS =================
  { name: "Boondi", category: "Snacks", image: "images/snacks/boondi.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Chakodi", category: "Snacks", image: "images/snacks/chakodi.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Sanna Karappusa", category: "Snacks", image: "images/snacks/sanna-karappusa.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Bellam Gavvalu", category: "Snacks", image: "images/snacks/bellam-gavvalu.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Vam Pusa", category: "Snacks", image: "images/snacks/vam-pusa.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Murukulu", category: "Snacks", image: "images/snacks/murukulu.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Star Murukulu", category: "Snacks", image: "images/snacks/star-murukulu.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Dalmodi", category: "Snacks", image: "images/snacks/dalmoti.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Masala Mixture", category: "Snacks", image: "images/snacks/masala-mixture.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Ribbon Pakoda", category: "Snacks", image: "images/snacks/ribbon-pakoda.jpg", prices: { "250g": 100, "500g": 200, "1kg": 375 } },
  { name: "Masala Cashew", category: "Snacks", image: "images/snacks/masala-mixture.jpg", prices: { "250g": 350, "500g": 700, "1kg": 1350 } },

  // ================= CHIKKIS =================
  { name: "Peanut Chikki", category: "Chikkis", image: "images/chikkis/peanut-chikki.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Sesame Chikki", category: "Chikkis", image: "images/chikkis/sesame-chikki.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Boondi Chikki", category: "Chikkis", image: "images/chikkis/boondi-chikki.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Flaxseed Chikki", category: "Chikkis", image: "images/chikkis/flaxseed-chikki.jpg", prices: { "250g": 200, "500g": 400, "1kg": 750 } },
  { name: "Cashew Chikki", category: "Chikkis", image: "images/chikkis/cashew-chikki.jpg", prices: { "250g": 250, "500g": 500, "1kg": 950 } },
  { name: "Special Cashew Chikki", category: "Chikkis", image: "images/chikkis/special-cashew-chikki.jpg", prices: { "250g": 300, "500g": 600, "1kg": 1150 } },

  // ================= SPECIAL LADDOOS =================
  { name: "Groundnut Thill Flaxseed Laddoo", category: "Special Laddus", image: "images/laddus/groundnut-laddu.jpg", prices: { "250g": 250 } },
  { name: "Urad Dal Laddoo (Sunnundalu)", category: "Special Laddus", image: "images/laddus/urad-laddu.jpg", prices: { "250g": 300 } },
  { name: "Ragi Dry Fruits Laddoo", category: "Special Laddus", image: "images/laddus/ragi-laddu.jpg", prices: { "250g": 200 } },
  { name: "Millets Dry Fruits Laddoo", category: "Special Laddus", image: "images/laddus/millets-laddu.jpg", prices: { "250g": 350 } },

  // ================= REGULAR LADDOOS =================
  { name: "Peanut Laddoo", category: "Laddus", image: "images/laddus/peanut-laddu.jpg", prices: { "200g": 100 } },
  { name: "Puffed Rice Laddoo", category: "Laddus", image: "images/laddus/puffed-rice-laddu.jpg", prices: { "200g": 70 } },
  { name: "Boondi Laddoo", category: "Laddus", image: "images/laddus/boondi-laddu.jpg", prices: { "200g": 100 } },
  { name: "Thill/Sesame Laddoo", category: "Laddus", image: "images/laddus/til-laddu.jpg", prices: { "200g": 125 } },

  // ================= POOTHAREKULU =================
  { name: "Dry Fruits Pootharekulu", category: "Pootarekulu", image: "images/others/pootharekulu.jpg", prices: { "5pcs": 125 } },

  // ================= JELLY =================
  { name: "Mango Jelly", category: "Jelly", image: "images/others/mango-jelly.jpg", prices: { "250g": 100 } },

  // ================= POWDERS =================
  { name: "Kandi Podi (Toor Dal)", category: "Powders", image: "images/powders/kandi-podi.jpg", prices: { "100g": 80 } },
  { name: "Kakarakaya Podi", category: "Powders", image: "images/powders/kakarakaya-podi.jpg", prices: { "100g": 80 } },
  { name: "Aviseginjalu Podi", category: "Powders", image: "images/powders/aviseginjalu-podi.jpg", prices: { "100g": 80 } },
  { name: "Munagaku Podi", category: "Powders", image: "images/powders/munagaku-podi.jpg", prices: { "100g": 80 } },
  { name: "Karivepaku Podi", category: "Powders", image: "images/powders/karivepaku-podi.jpg", prices: { "100g": 80 } },
  { name: "Palli Karam", category: "Powders", image: "images/powders/palli-karam.jpg", prices: { "100g": 80 } },
  { name: "Nuvvula Karam", category: "Powders", image: "images/powders/nuvvula-karam.jpg", prices: { "100g": 80 } },
  { name: "Kottimeera Karam", category: "Powders", image: "images/powders/kottimeera-karam.jpg", prices: { "100g": 80 } },
  { name: "Spl Idly Karam", category: "Powders", image: "images/powders/spl-idly-karam.jpg", prices: { "100g": 80 } },
  { name: "Pudina Karam", category: "Powders", image: "images/powders/pudina-karam.jpg", prices: { "100g": 80 } },

  // ================= GHEE / HONEY =================
  { name: "Buffalo Ghee", category: "Ghee", image: "images/others/buffalo-ghee.jpg", prices: { "250g": 250, "500g": 500, "1kg": 950 } },
  { name: "Honey", category: "Ghee", image: "images/others/honey.jpg", prices: { "250g": 250, "500g": 499 } },
  { name: "Ulavacharu", category: "Ghee", image: "images/others/ulavacharu.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },

  // ================= VEG PICKLES =================
  { name: "Mango Avakaya", category: "Veg Pickles", image: "images/veg-pickles/mango-avakaya.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Tomato Pickle", category: "Veg Pickles", image: "images/veg-pickles/tomato-pickel.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Red Chilli Pickle", category: "Veg Pickles", image: "images/veg-pickles/red-chilli.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Gongura Pickle", category: "Veg Pickles", image: "images/veg-pickles/gongura.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Amla Pickle", category: "Veg Pickles", image: "images/veg-pickles/amla.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Allam Bellam", category: "Veg Pickles", image: "images/veg-pickles/allam-bellam-pickel.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Lemon Pickle", category: "Veg Pickles", image: "images/veg-pickles/lemon-pickel.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Mango Turumu", category: "Veg Pickles", image: "images/veg-pickles/mango-turumu-pickel.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },
  { name: "Tamarind Pickle", category: "Veg Pickles", image: "images/veg-pickles/tamarind-pickel.jpg", prices: { "250g": 150, "500g": 300, "1kg": 550 } },

  // ================= NON-VEG PICKLES =================
  { name: "Chicken Pickle", category: "Non-Veg Pickles", image: "images/nonveg-pickles/chicken-pickel.jpg", prices: { "250g": 250, "500g": 500, "1kg": 1000 } },
  { name: "Chicken Gongura", category: "Non-Veg Pickles", image: "images/nonveg-pickles/gongura-chicken.jpg", prices: { "250g": 250, "500g": 500, "1kg": 1000 } },
  { name: "Boneless Chicken Pickle", category: "Non-Veg Pickles", image: "images/nonveg-pickles/boneless-chincken-pickel.jpg", prices: { "250g": 300, "500g": 600, "1kg": 1200 } },
  { name: "Prawns Pickle", category: "Non-Veg Pickles", image: "images/nonveg-pickles/prawn-gongura-pickel.jpg", prices: { "250g": 400, "500g": 800, "1kg": 1550 } },
  { name: "Prawn Gongura", category: "Non-Veg Pickles", image: "images/nonveg-pickles/prawn-gongura-pickel.jpg", prices: { "250g": 400, "500g": 800, "1kg": 1550 } },
  { name: "Mutton Pickle", category: "Non-Veg Pickles", image: "images/nonveg-pickles/mutton-pickel.jpg", prices: { "250g": 450, "500g": 900, "1kg": 1750 } },
  { name: "Methalu Pickle", category: "Non-Veg Pickles", image: "images/nonveg-pickles/methalu-pickel.jpg", prices: { "250g": 250, "500g": 500, "1kg": 1000 } },
  { name: "Korameenu Pickle", category: "Non-Veg Pickles", image: "images/nonveg-pickles/korameenu.jpg", prices: { "250g": 400, "500g": 800, "1kg": 1550 } }

];

module.exports = products;
