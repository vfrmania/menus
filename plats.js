// Catalogue des plats — Patricia & Mickael
// p = préparation (min), c = cuisson (min), g = glucides estimés par personne (g)
const CATALOGUE = [
  {id:1,  nom:"Cabillaud vapeur, purée de brocoli-courgette", emoji:"🐟", app:["Four combiné vapeur","Mixeur plongeant"], p:15, c:15, g:15, cat:"Poisson", desc:"Cabillaud cuit à la vapeur, purée de légumes verte onctueuse."},
  {id:2,  nom:"Poulet curry express, riz basmati complet", emoji:"🍛", app:["Cookeo","Cuiseur à riz"], p:15, c:12, g:40, cat:"Volaille", desc:"Émincé de poulet au curry doux, lait de coco léger, riz basmati complet."},
  {id:3,  nom:"Chili de haricots rouges et dinde hachée", emoji:"🌶️", app:["Cookeo"], p:15, c:10, g:35, cat:"Viande", desc:"Chili con carne allégé à la dinde, haricots rouges, tomates et épices."},
  {id:4,  nom:"Omelette aux champignons et courgettes, salade verte", emoji:"🍳", app:["Plaques induction"], p:10, c:8, g:8, cat:"Œufs", desc:"Omelette moelleuse garnie, salade verte vinaigrette au citron."},
  {id:5,  nom:"Poisson pané croustillant, frites de patate douce", emoji:"🍟", app:["Actifry","Four combiné"], p:20, c:25, g:38, cat:"Poisson", desc:"Poisson pané à la chapelure fine, frites de patate douce Actifry."},
  {id:6,  nom:"Bouillon thaï crevettes, nouilles de konjac", emoji:"🍜", app:["Plaques induction"], p:15, c:8, g:18, cat:"Poisson", desc:"Bouillon citronnelle-gingembre, crevettes, nouilles konjac IG très bas."},
  {id:7,  nom:"Filet mignon de porc mijoté aux endives", emoji:"🥘", app:["Cookeo"], p:15, c:15, g:12, cat:"Viande", desc:"Filet mignon tendre, endives fondantes au jus."},
  {id:8,  nom:"Papillote de saumon aux légumes du soleil", emoji:"📦", app:["Four combiné vapeur"], p:15, c:18, g:14, cat:"Poisson", desc:"Saumon, courgette, tomate et poivron en papillote vapeur."},
  {id:9,  nom:"Wok de bœuf aux légumes, riz complet", emoji:"🥡", app:["Plaques induction","Cuiseur à riz"], p:15, c:10, g:38, cat:"Viande", desc:"Émincé de bœuf sauté, poivrons, brocoli, sauce soja réduite en sel."},
  {id:10, nom:"Soupe de lentilles corail au curcuma", emoji:"🍲", app:["Blender","Plaques induction"], p:10, c:20, g:30, cat:"Légumineuses", desc:"Velouté de lentilles corail, lait de coco, cumin — IG bas."},
  {id:11, nom:"Poulet rôti aux épices, légumes vapeur", emoji:"🍗", app:["Four combiné"], p:15, c:35, g:12, cat:"Volaille", desc:"Cuisses de poulet au paprika fumé, courgettes et carottes vapeur."},
  {id:12, nom:"Tortilla espagnole aux pommes de terre douces", emoji:"🥔", app:["Plaques induction"], p:15, c:15, g:28, cat:"Œufs", desc:"Omelette épaisse à la patate douce et oignons, servie tiède."},
  {id:13, nom:"Dahl de pois chiches aux épinards", emoji:"🥣", app:["Cookeo"], p:10, c:12, g:32, cat:"Légumineuses", desc:"Curry de pois chiches crémeux, épinards, coriandre fraîche."},
  {id:14, nom:"Crevettes à l'ail, quinoa aux petits légumes", app:["Plaques induction"], emoji:"🍤", p:15, c:12, g:35, cat:"Poisson", desc:"Crevettes poêlées à l'ail et persil, quinoa aux légumes."},
  {id:15, nom:"Pain de viande de dinde aux courgettes", emoji:"🍖", app:["Four combiné","Hachoir"], p:20, c:35, g:15, cat:"Viande", desc:"Pain de viande moelleux aux courgettes râpées, sauce tomate maison."},
  {id:16, nom:"Salade tiède de pois chiches, feta et concombre", emoji:"🥗", app:["Plaques induction"], p:10, c:10, g:30, cat:"Légumineuses", desc:"Salade complète méditerranéenne, menthe et citron."},
  {id:17, nom:"Escalope de dinde à la crème de champignons", emoji:"🍄", app:["Plaques induction"], p:15, c:12, g:10, cat:"Volaille", desc:"Escalope légère, sauce champignons à la crème 15%, purée de céleri."},
  {id:18, nom:"Chou-fleur rôti aux épices, œufs brouillés", emoji:"🥬", app:["Four combiné"], p:12, c:25, g:12, cat:"Œufs", desc:"Chou-fleur doré cumin et curcuma, œufs brouillés moelleux."},
  {id:19, nom:"Ragoût express de lotte à la tomate", emoji:"🍅", app:["Cookeo"], p:15, c:10, g:16, cat:"Poisson", desc:"Lotte mijotée tomates, ail et basilic, servi avec haricots verts vapeur."},
  {id:20, nom:"Boulettes de veau sauce tomate, spaghetti de konjac", emoji:"🍝", app:["Hachoir","Plaques induction"], p:20, c:15, g:20, cat:"Viande", desc:"Boulettes maison, sauce tomate basilic, spaghetti konjac IG très bas."},
  {id:21, nom:"Poulet au citron et olives, boulgour", emoji:"🍋", app:["Cookeo"], p:15, c:12, g:38, cat:"Volaille", desc:"Poulet citron-olives façon tagine express, boulgour complet."},
  {id:22, nom:"Velouté de courgette-menthe, tartine de chèvre", emoji:"🥒", app:["Blender","Plaques induction"], p:10, c:15, g:22, cat:"Soupe", desc:"Velouté frais à la menthe, tartine de pain complet au chèvre."},
  {id:23, nom:"Poisson meunière, flageolets beurre citron", emoji:"🧈", app:["Plaques induction"], p:12, c:10, g:20, cat:"Poisson", desc:"Filet de colin doré au beurre clarifié, flageolets fondants."},
  {id:24, nom:"Curry de chou-fleur et pois, tofu grillé", emoji:"🍛", app:["Plaques induction","Four combiné"], p:15, c:15, g:25, cat:"Végétarien", desc:"Curry de légumes lait de coco, tofu grillé croustillant."}
];
