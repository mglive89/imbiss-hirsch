// Allergene (LMIV, Buchstaben) und Zusatzstoffe (Zahlen) – Kennzeichnung der Speisekarte.
// Gespeichert pro Gericht in menu_items.allergens / menu_items.additives (Arrays mit den Kürzeln).
// null = keine Angabe hinterlegt, [] = enthält nichts davon.
// Sprachen in der Reihenfolge de, en, it, tr, fr.
window.IH_ALLERGENS = {
  A1: ["Weizen (Gluten)", "Wheat (gluten)", "Frumento (glutine)", "Buğday (gluten)", "Blé (gluten)"],
  A2: ["Roggen (Gluten)", "Rye (gluten)", "Segale (glutine)", "Çavdar (gluten)", "Seigle (gluten)"],
  A3: ["Gerste (Gluten)", "Barley (gluten)", "Orzo (glutine)", "Arpa (gluten)", "Orge (gluten)"],
  A4: ["Hafer (Gluten)", "Oats (gluten)", "Avena (glutine)", "Yulaf (gluten)", "Avoine (gluten)"],
  B:  ["Krebstiere", "Crustaceans", "Crostacei", "Kabuklular", "Crustacés"],
  C:  ["Ei", "Egg", "Uova", "Yumurta", "Œuf"],
  D:  ["Fisch", "Fish", "Pesce", "Balık", "Poisson"],
  E:  ["Erdnüsse", "Peanuts", "Arachidi", "Yer fıstığı", "Arachides"],
  F:  ["Soja", "Soy", "Soia", "Soya", "Soja"],
  G:  ["Milch / Laktose", "Milk / lactose", "Latte / lattosio", "Süt / laktoz", "Lait / lactose"],
  H:  ["Schalenfrüchte (Nüsse)", "Tree nuts", "Frutta a guscio", "Sert kabuklu yemişler", "Fruits à coque"],
  I:  ["Sellerie", "Celery", "Sedano", "Kereviz", "Céleri"],
  J:  ["Senf", "Mustard", "Senape", "Hardal", "Moutarde"],
  K:  ["Sesam", "Sesame", "Sesamo", "Susam", "Sésame"],
  L:  ["Sulfite", "Sulphites", "Solfiti", "Sülfitler", "Sulfites"],
  M:  ["Lupinen", "Lupin", "Lupini", "Acı bakla", "Lupin"],
  N:  ["Weichtiere", "Molluscs", "Molluschi", "Yumuşakçalar", "Mollusques"]
};
window.IH_ADDITIVES = {
  "1":  ["mit Farbstoff", "with colouring", "con coloranti", "renklendirici içerir", "avec colorant"],
  "2":  ["mit Konservierungsstoff", "with preservative", "con conservanti", "koruyucu içerir", "avec conservateur"],
  "3":  ["mit Antioxidationsmittel", "with antioxidant", "con antiossidanti", "antioksidan içerir", "avec antioxydant"],
  "4":  ["mit Geschmacksverstärker", "with flavour enhancer", "con esaltatore di sapidità", "lezzet artırıcı içerir", "avec exhausteur de goût"],
  "5":  ["geschwefelt", "sulphured", "solforato", "kükürtlenmiş", "soufré"],
  "6":  ["geschwärzt", "blackened", "annerito", "karartılmış", "noirci"],
  "7":  ["gewachst", "waxed", "cerato", "mumlanmış", "ciré"],
  "8":  ["mit Phosphat", "with phosphate", "con fosfati", "fosfat içerir", "avec phosphate"],
  "9":  ["mit Süßungsmittel", "with sweetener", "con edulcoranti", "tatlandırıcı içerir", "avec édulcorant"],
  "10": ["enthält eine Phenylalaninquelle", "contains a source of phenylalanine", "contiene una fonte di fenilalanina", "fenilalanin kaynağı içerir", "contient une source de phénylalanine"],
  "11": ["koffeinhaltig", "contains caffeine", "contiene caffeina", "kafein içerir", "contient de la caféine"],
  "12": ["chininhaltig", "contains quinine", "contiene chinino", "kinin içerir", "contient de la quinine"]
};
