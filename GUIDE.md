# Comprendre AlgoLab

Ouvre index.html et saisis `4, 2, 3`. Choisis **Insertion sort** et avance avec **Step**. Les indices commencent à zéro.

1. On compare 4 et 2. Ils sont mal ordonnés, donc on les échange.
2. Le début du tableau contient maintenant 2 et 4 dans l’ordre. Pour insérer 3, on échange 4 et 3.
3. On compare 2 et 3 et on s’arrête. Bilan de ce tri, trois comparaisons et deux échanges.

Avec **Selection sort**, le programme cherche d’abord le minimum dans toute la partie restante. Essaie ensuite les deux tris sur un tableau déjà rangé. L’insertion s’arrête dès que les voisins sont dans l’ordre. La sélection doit encore examiner tous les candidats.

## Suivre le code

- Dans algorithms.js, `trace` copie les valeurs avec `slice()`. Chaque appel à `record` crée une nouvelle copie pour conserver l’état de cette étape. Sans cette copie, tous les états partageraient les mêmes modifications.
- Dans app.js, `prepare` valide les champs puis construit la liste des étapes. `render` dessine les barres pour l’étape courante. `play` utilise une minuterie pour appeler `advance`. La pause arrête la minuterie sans perdre l’indice.
- Dans test.js, une assertion compare le résultat obtenu au résultat attendu. Lance `node test.js` depuis le dossier du projet.

## Présenter la recherche binaire

Sur `2, 4, 6, 8, 10, 12, 14`, cherche 12. Le milieu vaut 8. Puisque le tableau est trié, on peut éliminer les quatre premières valeurs. Le nouveau milieu vaut 12. Diviser la zone de recherche par deux explique O(log n). Sur des valeurs désordonnées, on risquerait d’éliminer la cible. Trier au préalable a aussi un coût.

## Défis personnels

1. Ajouter un test qui vérifie les six comparaisons du tri par sélection sur quatre valeurs.
2. Ajouter un bouton pour revenir à l’étape précédente sans descendre sous zéro.
3. Adapter la recherche binaire pour renvoyer la première occurrence sur `2, 4, 4, 4, 9`. Après une égalité, garder le résultat et continuer à gauche.

Pour ta démonstration, explique un exemple que tu as vérifié toi-même et distingue les extensions que tu as réalisées.
