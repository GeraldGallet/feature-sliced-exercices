# Feature Sliced Design exercice
Concernant l'exercice Feature Sliced Design on pourrait partir sur l'affichage d'une liste d'actions (ça nous mettra en jambe éventuellement pour la page de refont UI que Perrine nous a partagé)!
On peut le faire en deux temps :


### Bounded context actions-plan
L'utilisateur a la possibilité de 
- Créer une action (état "A réaliser")
- Marquer une action comme "En cours"
- Marquer une action comme "Terminée"
- Supprimer une action

Invariants : 
- Une action peut transitioner seulement de `A réaliser` > `En cours` > `Terminée`. Pas de saut d'étape. Pas de retour possible.
- (Optionnel - Une action doit avoir un nom d'au minimum 3 caractères)


### Bounded context iam (authentication et authorization)
  
Invariants:
- Un utilisateur ne peut accéder au module actions-plan que s'il a les droits pour le faire. Partons simplement sur un admin - pas admin
Cette étape permet de faire interagir deux bounded contexts ensemble.
