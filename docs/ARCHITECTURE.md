# Architecture cible n8n

## Phase 1 — lancement contrôlé

- Shopify : catalogue central et commandes.
- Printful : fabrication et expédition.
- n8n : orchestration uniquement.
- Gmail ou Hostinger Mail : alertes et demandes de validation.
- GitHub : versionnage des workflows exportés, sans secrets.

## Règles de sécurité

- Aucun token dans GitHub ni dans les exports n8n.
- Secrets stockés dans les credentials n8n ou un gestionnaire de secrets.
- Webhooks signés et vérifiés.
- Validation humaine obligatoire avant création ou publication d’un produit.
- Produits créés en brouillon par défaut.
- Journalisation sans données personnelles inutiles.
- Limitation de débit, reprise sur erreur et idempotence.
- Séparation dev/prod.

## Premier workflow prévu

`trend-candidate-to-draft` :

1. entrée manuelle d’une tendance autorisée ;
2. contrôle des marques, personnalités et contenus protégés ;
3. génération d’idées originales ;
4. validation par e-mail ;
5. génération du visuel ;
6. création Printful ;
7. création Shopify en brouillon ;
8. seconde validation avant activation.

Les automatisations de scraping, publication multicanale et prospection ne seront ajoutées qu’après validation juridique et tests.
