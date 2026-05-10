-- =============================================
-- data.sql — Donnees de test EStore
-- Emplacement : src/main/resources/data.sql
-- Spring Boot charge ce fichier automatiquement
-- au demarrage si spring.sql.init.mode=always
-- =============================================

-- INSERT IGNORE evite les erreurs si les donnees
-- existent deja (redemarrage du backend)

-- ═══════════════════════════════════════════
-- 1. CATEGORIES
-- ═══════════════════════════════════════════

INSERT IGNORE INTO categories (id, name) VALUES
(1, 'Luminaires'),
(2, 'Mobilier'),
(3, 'Textiles et coussins'),
(4, 'Objets decoratifs'),
(5, 'Cuisine et art de la table');

-- ═══════════════════════════════════════════
-- 2. PRODUITS
-- ═══════════════════════════════════════════

INSERT IGNORE INTO products (id, name, description, price, image_url, category_id) VALUES

-- LUMINAIRES
(1,  'Vase decoratif premium',
     'Vase decoratif moderne avec finition luxueuse pour sublimer votre interieur.',
     199.99, '/src/assets/images/vase1.jpeg', 4),


(2, 'Canapé moderne',
 'Canapé confortable et élégant parfait pour votre salon.',
 1200.00, '/src/assets/images/canape.jpeg', 2),

(3, 'Coussin décoratif papillon',
 'Coussin élégant en forme de papillon, parfait pour ajouter une touche douce et artistique à votre intérieur.',
 159.99, '/src/assets/images/papillon.jpeg', 4),

(4, 'Lampe décorative élégante',
 'Lampe décorative moderne avec finition dorée, idéale pour créer une ambiance chaleureuse et élégante.',
 299.99, '/src/assets/images/lampe.jpeg', 1),

(5,  'Guirlande lumineuse 3m',
     'Guirlande lumineuse a 30 LEDs chaud. Fil de cuivre flexible de 3 metres. Fonctionne avec piles ou USB.',
     15.99, '/src/assets/images/Guirlande.jpeg', 1),

-- MOBILIER
(6,  'Table basse en teck recycle',
     'Table basse en teck massif recycle. Dimensions 120x60x40cm. Traitement huile naturelle.',
     299.99,'/src/assets/images/Table.jpeg', 2),

(7,  'Etagere murale metal noir',
     'Etagere murale style industriel en metal noir mat. 3 tablettes en bois de pin. 80cm de large.',
     149.99, '/src/assets/images/Etagere.jpeg', 2),

(8,  'Miroir dore baroque 80cm',
     'Grand miroir mural en bois sculpte et dore. Dimensions 80x120cm. Cadre baroque travaille a la main.',
     349.99, '/src/assets/images/Miroir.jpeg', 2),

(9,  'Tabouret decoratif macrame',
     'Tabouret en bois naturel avec assise en macrame tresse a la main. Hauteur 45cm.',
     79.99, '/src/assets/images/Tabouret.jpeg', 2),

(10, 'Table dappoint bambou',
     'Table dappoint ronde en bambou naturel. Diametre 35cm, hauteur 55cm. Legere et ecologique.',
     59.99,  '/src/assets/images/Table-dappoint.jpeg', 2),

-- TEXTILES ET COUSSINS
(11, 'Coussin velours bleu nuit',
     'Coussin decoratif en velours bleu nuit. 45x45cm. Housse amovible et lavable a 30 degres.',
     28.99, '/src/assets/images/Coussin-velours.jpeg' , 3),

(12, 'Plaid cachemire gris perle',
     'Plaid douillet en melange cachemire et laine. Couleur gris perle. Dimensions 130x170cm.',
     189.99, '/src/assets/images/Plaid-cachemire.jpeg', 3),

(13, 'Tapis berbere fait main',
     'Tapis berbere authentique tisse a la main au Maroc. 160x230cm. Laine naturelle non traitee.',
     449.99, '/src/assets/images/Tapis-berbere.jpeg', 3),

(14, 'Rideau lin naturel 140x260',
     'Paire de rideaux en lin lave naturel. 140x260cm par panneau. Oeillets metal dore.',
     89.99, '/src/assets/images/Rideau-lin.jpeg', 3),

(15, 'Jete de canape boheme',
     'Jete de canape en coton tisse avec franges. 150x200cm. Motif boheme multicolore.',
     49.99, '/src/assets/images/Jete-de.jpeg', 3),

-- OBJETS DECORATIFS
(16, 'Vase ceramique terracotta',
     'Vase en ceramique terracotta fait main par un artisan marocain. Hauteur 35cm.',
     34.99, '/src/assets/images/Vase-ceramique.jpeg', 4),

(17, 'Set 3 cadres photo metal dore',
     'Set de 3 cadres photo en metal dore brosse. Formats 10x15, 13x18 et 20x25cm.',
     49.99, '/src/assets/images/Set-3.jpeg', 4),

(18, 'Sculpture tete abstraite',
     'Sculpture decorative visage abstrait en resine effet beton. Hauteur 28cm.',
     69.99, '/src/assets/images/Sculpture-tete.jpeg', 4),

(19, 'Plante artificielle ficus',
     'Plante artificielle ficus dans un pot en ciment. Hauteur totale 85cm. Zero entretien.',
     119.99, '/src/assets/images/Plante-artificielle.jpeg', 4),

(20, 'Bougeoir triptyque laiton',
     'Set de 3 bougeoirs en laiton de hauteurs differentes : 15, 20 et 25cm. Finition or mat.',
     44.99,  '/src/assets/images/Bougeoir-triptyque.jpeg', 4),

-- CUISINE ET ART DE LA TABLE
(21, 'Bol decoratif en ceramique',
     'Bol en ceramique peint a la main. Motifs marocains bleu et blanc. Diametre 22cm.',
     29.99, '/src/assets/images/Bol-decoratif.jpeg', 5),

(22, 'Plateau marbre et laiton',
     'Plateau de service en marbre blanc avec poignees en laiton dore. 40x25cm.',
     89.99,  '/src/assets/images/Plateau-marbre.jpeg', 5),

(23, 'Set de table lin 6 pieces',
     'Set de 6 sets de table en lin lave. 35x45cm chacun. Couleur naturel beige.',
     39.99, '/src/assets/images/Set-de-table.jpeg' ,5),

(24, 'Carafe design verre souffle',
     'Carafe en verre souffle a la bouche. Contenance 1.2 litre. Piece unique artisanale.',
     59.99, '/src/assets/images/Carafe-design.jpeg', 5),

(25, 'Coupe decorative en bois olive',
     'Coupe decorative taillee dans du bois dolivier massif. Diametre 30cm. Chaque piece est unique.',
     74.99, '/src/assets/images/Coupe-decorative.jpeg', 5);



-- ═══════════════════════════════════════════
-- 3. INVENTAIRES
-- ═══════════════════════════════════════════

INSERT IGNORE INTO inventories (id, product_id, quantity, min_threshold) VALUES
(1,  1,  15, 3),
(2,  2,  8,  3),
(3,  3,  25, 3),
(4,  4,  12, 3),
(5,  5,  30, 3),
(6,  6,  5,  3),
(7,  7,  10, 3),
(8,  8,  2,  3),
(9,  9,  18, 3),
(10, 10, 7,  3),
(11, 11, 20, 3),
(12, 12, 6,  3),
(13, 13, 3,  3),
(14, 14, 14, 3),
(15, 15, 22, 3),
(16, 16, 17, 3),
(17, 17, 11, 3),
(18, 18, 9,  3),
(19, 19, 4,  3),
(20, 20, 0,  3),
(21, 21, 16, 3),
(22, 22, 8,  3),
(23, 23, 24, 3),
(24, 24, 5,  3),
(25, 25, 13, 3);