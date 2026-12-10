/* ============================================================================
   Robo Tools — traduzioni dei contenuti dei plugin (EN/DE/FR/ES)
   ----------------------------------------------------------------------------
   L'italiano resta l'origine in data.js/PLUGINS. Ogni blocco qui sotto aggiunge
   a I18N_PLUGINS[lang][id] i campi tradotti: tagline, simple, steps, how, pros,
   solves, specs — stessa struttura dei campi in PLUGINS. Un campo mancante
   ricade sull'italiano (vedi pf() in i18n.js).
   ============================================================================ */

/* ================================================================== BASEFORM */
I18N_PLUGINS.en.baseform = {
  tagline: "3D solids, 2D shapes and curves, placed on faces and lines with one click.",
  simple: "Choose whether to work in 3D or 2D, pick the shape in the bar at the top left of the view and type the measures: the preview updates as you type. Click a face or a line and the shape is created there, always perpendicular, also inside groups and components without opening them.",
  intro: ["robo baseform is a bar fixed in the SketchUp view that creates solids, flat shapes and curves in seconds: cube, cylinder, cone, frustum, sphere, icosphere, torus, helix, square, circle and spiral. Type the measures and the shape is ready, already closed and smooth.", "Since version 2.0 every shape is placed on faces and lines, also on those inside groups and components, without opening them: perpendicular to faces and, since 2.2, across lines and curves, with the blue Z axis along the segment (a 2D shape becomes a profile for Follow Me). The same bar can also move or copy a group or component that already exists."],
  main: [{"t": "Solids, flat shapes and curves", "d": "Seven closed, smooth solids, the helix in 3D, and square, circle and spiral in 2D. Each one shows only the measures it needs."}, {"t": "One button for 2D and 3D", "d": "The first button of the bar switches level: the bar stays short and you see at once which level you are on."}, {"t": "Always perpendicular", "d": "Move the mouse over a face or a line: the shape turns by itself, also inside closed groups and components. Where there is nothing, it goes on the ground."}, {"t": "Live preview", "d": "The preview is there as soon as the bar opens and changes with every digit you type, even with the mouse on the bar."}, {"t": "Handy fields", "d": "A click puts the cursor on the digit, a double click selects everything and the little arrows raise or lower the value."}, {"t": "Move and copy objects", "d": "With Object you take an existing group or component and move it or copy it onto faces and lines, without changing its size."}],
  steps: ["Open robo baseform from the toolbar or the Robo Tool menu: the bar appears at the top left of the view.", "Choose 2D or 3D with the first button, then the shape, and type the measures: the preview follows what you type.", "Move the mouse over a face or a line and click. With Rotate Z on, turn the shape and click again to confirm."],
  how: [{"t": "The problem it solves", "d": "To get a precise shape on a sloping surface or inside a group, SketchUp needs several tools: you draw, extrude, orient, open the group. robo baseform brings it all into one bar: pick the shape, type the measures and click where it must go."}, {"t": "Step 1 · Level and shape", "d": "The first button shows the level in use, 3D or 2D. In 3D you find Cube, Cylinder, Cone, Frustum, UV Sphere, Icosphere, Torus, Helix and Object; in 2D Square, Circle, Spiral and Object. The Shape section is light blue in 3D and green in 2D."}, {"t": "Step 2 · The measures", "d": "A click puts the cursor on the digit, a double click selects everything, the little arrows on the right change the value, Tab goes to the next field. Measures are in the unit of the model. The chain keeps the sides of the cube and the square and the two diameters of the helix proportional."}, {"t": "Step 3 · Where it goes", "d": "The Z axis of the shape is always perpendicular to the face or line under the mouse, also inside groups and components. The Tab key or Invert Z puts it on the other side. With Rotate Z, after the click you turn it about the axis with the mouse, or type the degrees."}, {"t": "Which point is on the axis", "d": "For solids: corner, center of the base or center. For the square: center, corner or edge. For the helix: side, bottom center or center at half height. For the spiral: center, start or end."}, {"t": "Helix and spiral", "d": "Each is one curve. The helix has start and end diameter, height, turns and total segments; the flat spiral has the two diameters, turns and total segments, and can start from the center."}, {"t": "Existing objects", "d": "With Object you click a group or component and choose Move or Copy: you place it on faces and lines, perpendicular, and its size stays the same."}, {"t": "A concrete example", "d": "You need cylinders on a sloping wall. Choose Cylinder, type radius and height and bring the mouse to the wall: the cylinder stands perpendicular by itself. Click, confirm the rotation and go on to the next one. One Ctrl+Z undoes the last."}],
  pros: ["Solids, 2D shapes and curves in one tool", "Always perpendicular to faces and lines", "Works inside groups and components without opening them", "Live preview as you type", "Moves and copies existing objects", "Built-in guide in five languages", "One Ctrl+Z for each placement"],
  solves: [{"p": "A precise shape takes several tools and steps.", "s": "One command: pick the shape, type the measures and click."}, {"p": "Orienting an object on a sloping surface takes time.", "s": "The shape stands perpendicular to the face or line by itself."}, {"p": "To work inside a group you have to open it.", "s": "Faces and lines inside are used without entering the group."}, {"p": "You do not know where the volume will land until it is drawn.", "s": "The preview shows shape, position and axes before the click."}],
  specs: [["3D objects", "Cube, cylinder, cone, frustum, UV sphere, icosphere, torus, helix"], ["2D objects", "Square, circle, spiral"], ["Existing objects", "Moves and copies groups and components"], ["Bar", "In the view, can move to the bottom and right"], ["Guide", "In 5 languages"], ["Menu", "Robo Tool › robo baseform"], ["Toolbar", "1 button"], ["Undo", "A single Ctrl+Z"]]
};

I18N_PLUGINS.de.baseform = {
  tagline: "3D-Körper, 2D-Formen und Kurven, mit einem Klick auf Flächen und Linien.",
  simple: "Wähle, ob du in 3D oder 2D arbeitest, wähle die Form in der Leiste oben links in der Ansicht und tippe die Maße: Die Vorschau ändert sich beim Tippen. Klicke auf eine Fläche oder Linie, und die Form entsteht dort, immer senkrecht, auch in Gruppen und Komponenten, ohne sie zu öffnen.",
  intro: ["robo baseform ist eine feste Leiste in der SketchUp-Ansicht, die in Sekunden Körper, flache Formen und Kurven erzeugt: Würfel, Zylinder, Kegel, Kegelstumpf, Kugel, Ikosphäre, Torus, Helix, Quadrat, Kreis und Spirale. Maße tippen, und die Form ist fertig, bereits geschlossen und glatt.", "Seit Version 2.0 wird jede Form auf Flächen und Linien gesetzt, auch auf solchen in Gruppen und Komponenten, ohne sie zu öffnen: senkrecht auf Flächen und, seit 2.2, quer auf Linien und Kurven, mit der blauen Z-Achse entlang des Segments (eine 2D-Form wird ein Profil für Folge mir). Dieselbe Leiste kann auch eine vorhandene Gruppe oder Komponente verschieben oder kopieren."],
  main: [{"t": "Körper, flache Formen und Kurven", "d": "Sieben geschlossene, glatte Körper, die Helix in 3D und Quadrat, Kreis und Spirale in 2D. Jede Form zeigt nur die Maße, die sie braucht."}, {"t": "Ein Knopf für 2D und 3D", "d": "Der erste Knopf der Leiste wechselt die Ebene: Die Leiste bleibt kurz, und du siehst sofort, auf welcher Ebene du bist."}, {"t": "Immer senkrecht", "d": "Bewege die Maus über eine Fläche oder Linie: Die Form richtet sich von selbst aus, auch in geschlossenen Gruppen und Komponenten. Wo nichts ist, kommt sie auf den Boden."}, {"t": "Live-Vorschau", "d": "Die Vorschau ist sofort beim Öffnen da und ändert sich mit jeder getippten Ziffer, auch wenn die Maus auf der Leiste ist."}, {"t": "Bequeme Felder", "d": "Ein Klick setzt den Cursor auf die Ziffer, ein Doppelklick wählt alles aus, und die kleinen Pfeile erhöhen oder verringern den Wert."}, {"t": "Objekte verschieben und kopieren", "d": "Mit Objekt nimmst du eine vorhandene Gruppe oder Komponente und verschiebst oder kopierst sie auf Flächen und Linien, ohne ihre Größe zu ändern."}],
  steps: ["Öffne robo baseform über die Symbolleiste oder das Menü Robo Tool: Die Leiste erscheint oben links in der Ansicht.", "Wähle 2D oder 3D mit dem ersten Knopf, dann die Form, und tippe die Maße: Die Vorschau folgt dem Getippten.", "Bewege die Maus über eine Fläche oder Linie und klicke. Mit aktivem Z-Achse drehen drehst du die Form und klickst zum Bestätigen erneut."],
  how: [{"t": "Das Problem, das es löst", "d": "Für eine präzise Form auf einer schrägen Fläche oder in einer Gruppe braucht SketchUp mehrere Werkzeuge: zeichnen, extrudieren, ausrichten, Gruppe öffnen. robo baseform bringt alles in eine Leiste: Form wählen, Maße tippen und dorthin klicken, wo sie hin soll."}, {"t": "Schritt 1 · Ebene und Form", "d": "Der erste Knopf zeigt die aktive Ebene, 3D oder 2D. In 3D gibt es Würfel, Zylinder, Kegel, Kegelstumpf, UV-Kugel, Ikosphäre, Torus, Helix und Objekt; in 2D Quadrat, Kreis, Spirale und Objekt. Der Bereich Form ist in 3D hellblau und in 2D grün."}, {"t": "Schritt 2 · Die Maße", "d": "Ein Klick setzt den Cursor auf die Ziffer, ein Doppelklick wählt alles aus, die kleinen Pfeile rechts ändern den Wert, Tab geht zum nächsten Feld. Die Maße sind in der Einheit des Modells. Die Kette hält die Seiten von Würfel und Quadrat und die zwei Durchmesser der Helix proportional."}, {"t": "Schritt 3 · Wohin sie kommt", "d": "Die Z-Achse der Form steht immer senkrecht auf der Fläche oder Linie unter der Maus, auch in Gruppen und Komponenten. Die Tab-Taste oder Z-Achse umkehren bringt sie auf die andere Seite. Mit Z-Achse drehen drehst du sie nach dem Klick mit der Maus um die Achse oder tippst die Grad."}, {"t": "Welcher Punkt auf der Achse liegt", "d": "Bei Körpern: Ecke, Mitte der Basis oder Mitte. Beim Quadrat: Mitte, Ecke oder Rand. Bei der Helix: Seite, Mitte unten oder Mitte auf halber Höhe. Bei der Spirale: Mitte, Anfang oder Ende."}, {"t": "Helix und Spirale", "d": "Beide sind eine einzige Kurve. Die Helix hat Anfangs- und Enddurchmesser, Höhe, Windungen und Segmente insgesamt; die flache Spirale hat die zwei Durchmesser, Windungen und Segmente insgesamt und kann in der Mitte beginnen."}, {"t": "Vorhandene Objekte", "d": "Mit Objekt klickst du eine Gruppe oder Komponente an und wählst Verschieben oder Kopieren: Du setzt sie senkrecht auf Flächen und Linien, und ihre Größe bleibt gleich."}, {"t": "Ein konkretes Beispiel", "d": "Du brauchst Zylinder an einer schrägen Wand. Wähle Zylinder, tippe Radius und Höhe und führe die Maus zur Wand: Der Zylinder steht von selbst senkrecht. Klicke, bestätige die Drehung und mach mit dem nächsten weiter. Ein Strg+Z macht den letzten rückgängig."}],
  pros: ["Körper, 2D-Formen und Kurven in einem Werkzeug", "Immer senkrecht zu Flächen und Linien", "Funktioniert in Gruppen und Komponenten, ohne sie zu öffnen", "Live-Vorschau beim Tippen", "Verschiebt und kopiert vorhandene Objekte", "Integrierte Anleitung in fünf Sprachen", "Ein Strg+Z pro Platzierung"],
  solves: [{"p": "Eine präzise Form braucht mehrere Werkzeuge und Schritte.", "s": "Ein Befehl: Form wählen, Maße tippen und klicken."}, {"p": "Ein Objekt auf einer schrägen Fläche auszurichten dauert.", "s": "Die Form steht von selbst senkrecht zur Fläche oder Linie."}, {"p": "Um in einer Gruppe zu arbeiten, muss man sie öffnen.", "s": "Innere Flächen und Linien werden genutzt, ohne die Gruppe zu öffnen."}, {"p": "Man weiß nicht, wo das Volumen landet, bis es gezeichnet ist.", "s": "Die Vorschau zeigt Form, Position und Achsen vor dem Klick."}],
  specs: [["3D-Objekte", "Würfel, Zylinder, Kegel, Kegelstumpf, UV-Kugel, Ikosphäre, Torus, Helix"], ["2D-Objekte", "Quadrat, Kreis, Spirale"], ["Vorhandene Objekte", "Verschiebt und kopiert Gruppen und Komponenten"], ["Leiste", "In der Ansicht, nach unten und rechts verschiebbar"], ["Anleitung", "In 5 Sprachen"], ["Menü", "Robo Tool › robo baseform"], ["Symbolleiste", "1 Schaltfläche"], ["Rückgängig", "Ein einziges Strg+Z"]]
};

I18N_PLUGINS.fr.baseform = {
  tagline: "Solides 3D, formes 2D et courbes, posés sur les faces et les lignes en un clic.",
  simple: "Choisissez de travailler en 3D ou en 2D, choisissez la forme dans la barre en haut à gauche de la vue et saisissez les mesures : l’aperçu change pendant la saisie. Cliquez sur une face ou une ligne et la forme y est créée, toujours perpendiculaire, y compris dans les groupes et composants sans les ouvrir.",
  intro: ["robo baseform est une barre fixe dans la vue de SketchUp qui crée en quelques secondes des solides, des formes planes et des courbes : cube, cylindre, cône, tronc de cône, sphère, icosphère, tore, hélice, carré, cercle et spirale. Saisissez les mesures et la forme est prête, déjà fermée et lisse.", "Depuis la version 2.0, chaque forme se pose sur les faces et les lignes, y compris dans les groupes et composants, sans les ouvrir : perpendiculaire aux faces et, depuis la 2.2, en travers des lignes et des courbes, avec l’axe Z bleu le long du segment (une forme 2D devient un profil pour Suivez-moi). La même barre peut aussi déplacer ou copier un groupe ou un composant existant."],
  main: [{"t": "Solides, formes planes et courbes", "d": "Sept solides fermés et lisses, l’hélice en 3D, et carré, cercle et spirale en 2D. Chacun n’affiche que les mesures nécessaires."}, {"t": "Un bouton pour 2D et 3D", "d": "Le premier bouton de la barre change de niveau : la barre reste courte et vous voyez tout de suite sur quel niveau vous êtes."}, {"t": "Toujours perpendiculaire", "d": "Déplacez la souris sur une face ou une ligne : la forme s’oriente toute seule, y compris dans les groupes et composants fermés. Là où il n’y a rien, elle va au sol."}, {"t": "Aperçu en direct", "d": "L’aperçu est visible dès l’ouverture et change à chaque chiffre saisi, même avec la souris sur la barre."}, {"t": "Champs pratiques", "d": "Un clic place le curseur sur le chiffre, un double clic sélectionne tout et les petites flèches augmentent ou diminuent la valeur."}, {"t": "Déplacer et copier des objets", "d": "Avec Objet, vous prenez un groupe ou un composant existant et vous le déplacez ou le copiez sur les faces et les lignes, sans changer sa taille."}],
  steps: ["Ouvrez robo baseform depuis la barre d’outils ou le menu Robo Tool : la barre apparaît en haut à gauche de la vue.", "Choisissez 2D ou 3D avec le premier bouton, puis la forme, et saisissez les mesures : l’aperçu suit ce que vous saisissez.", "Déplacez la souris sur une face ou une ligne et cliquez. Avec Tourner Z actif, tournez la forme et cliquez de nouveau pour confirmer."],
  how: [{"t": "Le problème qu’il résout", "d": "Pour obtenir une forme précise sur une surface inclinée ou dans un groupe, SketchUp demande plusieurs outils : dessiner, extruder, orienter, ouvrir le groupe. robo baseform réunit tout dans une barre : choisissez la forme, saisissez les mesures et cliquez là où elle doit aller."}, {"t": "Étape 1 · Niveau et forme", "d": "Le premier bouton indique le niveau en cours, 3D ou 2D. En 3D : Cube, Cylindre, Cône, Tronc, Sphère UV, Icosphère, Tore, Hélice et Objet ; en 2D : Carré, Cercle, Spirale et Objet. La section Forme est bleu clair en 3D et verte en 2D."}, {"t": "Étape 2 · Les mesures", "d": "Un clic place le curseur sur le chiffre, un double clic sélectionne tout, les petites flèches à droite changent la valeur, Tab passe au champ suivant. Les mesures sont dans l’unité du modèle. La chaîne garde proportionnels les côtés du cube et du carré et les deux diamètres de l’hélice."}, {"t": "Étape 3 · Où elle va", "d": "L’axe Z de la forme est toujours perpendiculaire à la face ou à la ligne sous la souris, y compris dans les groupes et composants. La touche Tab ou Inverser Z la met de l’autre côté. Avec Tourner Z, après le clic, vous la tournez autour de l’axe avec la souris, ou vous saisissez les degrés."}, {"t": "Quel point est sur l’axe", "d": "Pour les solides : coin, centre de la base ou centre. Pour le carré : centre, coin ou bord. Pour l’hélice : côté, centre bas ou centre à mi-hauteur. Pour la spirale : centre, début ou fin."}, {"t": "Hélice et spirale", "d": "Chacune est une seule courbe. L’hélice a un diamètre de départ et d’arrivée, une hauteur, des spires et un total de segments ; la spirale plate a les deux diamètres, des spires et un total de segments, et peut partir du centre."}, {"t": "Objets existants", "d": "Avec Objet, vous cliquez un groupe ou un composant et choisissez Déplacer ou Copier : vous le posez sur les faces et les lignes, perpendiculaire, et sa taille reste la même."}, {"t": "Un exemple concret", "d": "Il vous faut des cylindres sur un mur incliné. Choisissez Cylindre, saisissez rayon et hauteur et amenez la souris sur le mur : le cylindre se place perpendiculaire tout seul. Cliquez, confirmez la rotation et passez au suivant. Un Ctrl+Z annule le dernier."}],
  pros: ["Solides, formes 2D et courbes dans un seul outil", "Toujours perpendiculaire aux faces et aux lignes", "Fonctionne dans les groupes et composants sans les ouvrir", "Aperçu en direct pendant la saisie", "Déplace et copie les objets existants", "Guide intégré en cinq langues", "Un seul Ctrl+Z par placement"],
  solves: [{"p": "Une forme précise demande plusieurs outils et étapes.", "s": "Une seule commande : choisissez la forme, saisissez les mesures et cliquez."}, {"p": "Orienter un objet sur une surface inclinée prend du temps.", "s": "La forme se place toute seule perpendiculaire à la face ou à la ligne."}, {"p": "Pour travailler dans un groupe, il faut l’ouvrir.", "s": "Les faces et lignes internes s’utilisent sans entrer dans le groupe."}, {"p": "On ne sait pas où atterrira le volume avant qu’il soit dessiné.", "s": "L’aperçu montre la forme, la position et les axes avant le clic."}],
  specs: [["Objets 3D", "Cube, cylindre, cône, tronc de cône, sphère UV, icosphère, tore, hélice"], ["Objets 2D", "Carré, cercle, spirale"], ["Objets existants", "Déplace et copie groupes et composants"], ["Barre", "Dans la vue, déplaçable en bas et à droite"], ["Guide", "En 5 langues"], ["Menu", "Robo Tool › robo baseform"], ["Barre d’outils", "1 bouton"], ["Annulation", "Un seul Ctrl+Z"]]
};

I18N_PLUGINS.es.baseform = {
  tagline: "Sólidos 3D, formas 2D y curvas, colocados en caras y líneas con un clic.",
  simple: "Elige si trabajar en 3D o en 2D, elige la forma en la barra arriba a la izquierda de la vista y escribe las medidas: la vista previa cambia mientras escribes. Haz clic en una cara o una línea y la forma se crea allí, siempre perpendicular, también dentro de grupos y componentes sin abrirlos.",
  intro: ["robo baseform es una barra fija en la vista de SketchUp que crea en segundos sólidos, formas planas y curvas: cubo, cilindro, cono, tronco de cono, esfera, icosfera, toro, hélice, cuadrado, círculo y espiral. Escribe las medidas y la forma está lista, ya cerrada y lisa.", "Desde la versión 2.0 cada forma se coloca sobre caras y líneas, también dentro de grupos y componentes, sin abrirlos: perpendicular a las caras y, desde la 2.2, atravesada sobre líneas y curvas, con el eje Z azul a lo largo del segmento (una forma 2D se convierte en un perfil para Sígueme). La misma barra también puede mover o copiar un grupo o componente que ya existe."],
  main: [{"t": "Sólidos, formas planas y curvas", "d": "Siete sólidos cerrados y lisos, la hélice en 3D, y cuadrado, círculo y espiral en 2D. Cada uno muestra solo las medidas que necesita."}, {"t": "Un botón para 2D y 3D", "d": "El primer botón de la barra cambia de nivel: la barra sigue corta y ves enseguida en qué nivel estás."}, {"t": "Siempre perpendicular", "d": "Mueve el ratón sobre una cara o una línea: la forma se orienta sola, también dentro de grupos y componentes cerrados. Donde no hay nada, va al suelo."}, {"t": "Vista previa en directo", "d": "La vista previa aparece al abrir y cambia con cada cifra que escribes, también con el ratón sobre la barra."}, {"t": "Campos cómodos", "d": "Un clic pone el cursor en la cifra, un doble clic selecciona todo y las flechitas aumentan o disminuyen el valor."}, {"t": "Mover y copiar objetos", "d": "Con Objeto tomas un grupo o componente existente y lo mueves o lo copias sobre caras y líneas, sin cambiar su tamaño."}],
  steps: ["Abre robo baseform desde la barra de herramientas o el menú Robo Tool: la barra aparece arriba a la izquierda de la vista.", "Elige 2D o 3D con el primer botón, luego la forma, y escribe las medidas: la vista previa sigue lo que escribes.", "Mueve el ratón sobre una cara o una línea y haz clic. Con Girar Z activo, gira la forma y haz clic de nuevo para confirmar."],
  how: [{"t": "El problema que resuelve", "d": "Para tener una forma precisa sobre una superficie inclinada o dentro de un grupo, SketchUp necesita varias herramientas: dibujar, extruir, orientar, abrir el grupo. robo baseform lo reúne todo en una barra: elige la forma, escribe las medidas y haz clic donde debe ir."}, {"t": "Paso 1 · Nivel y forma", "d": "El primer botón muestra el nivel en uso, 3D o 2D. En 3D encuentras Cubo, Cilindro, Cono, Tronco, Esfera UV, Icosfera, Toro, Hélice y Objeto; en 2D Cuadrado, Círculo, Espiral y Objeto. La sección Forma es azul claro en 3D y verde en 2D."}, {"t": "Paso 2 · Las medidas", "d": "Un clic pone el cursor en la cifra, un doble clic selecciona todo, las flechitas de la derecha cambian el valor, Tab pasa al campo siguiente. Las medidas están en la unidad del modelo. La cadena mantiene proporcionales los lados del cubo y del cuadrado y los dos diámetros de la hélice."}, {"t": "Paso 3 · Dónde va", "d": "El eje Z de la forma siempre es perpendicular a la cara o línea bajo el ratón, también dentro de grupos y componentes. La tecla Tab o Invertir Z la pone al otro lado. Con Girar Z, después del clic la giras alrededor del eje con el ratón, o escribes los grados."}, {"t": "Qué punto está sobre el eje", "d": "Para los sólidos: esquina, centro de la base o centro. Para el cuadrado: centro, esquina o borde. Para la hélice: lado, centro inferior o centro a media altura. Para la espiral: centro, inicio o fin."}, {"t": "Hélice y espiral", "d": "Cada una es una sola curva. La hélice tiene diámetro inicial y final, altura, espiras y segmentos totales; la espiral plana tiene los dos diámetros, espiras y segmentos totales, y puede empezar en el centro."}, {"t": "Objetos existentes", "d": "Con Objeto haces clic en un grupo o componente y eliges Mover o Copiar: lo colocas sobre caras y líneas, perpendicular, y su tamaño no cambia."}, {"t": "Un ejemplo concreto", "d": "Necesitas cilindros en una pared inclinada. Elige Cilindro, escribe radio y altura y lleva el ratón a la pared: el cilindro se pone perpendicular solo. Haz clic, confirma el giro y sigue con el siguiente. Un Ctrl+Z deshace el último."}],
  pros: ["Sólidos, formas 2D y curvas en una sola herramienta", "Siempre perpendicular a caras y líneas", "Funciona dentro de grupos y componentes sin abrirlos", "Vista previa en directo mientras escribes", "Mueve y copia objetos existentes", "Guía integrada en cinco idiomas", "Un solo Ctrl+Z por colocación"],
  solves: [{"p": "Una forma precisa requiere varias herramientas y pasos.", "s": "Un solo comando: elige la forma, escribe las medidas y haz clic."}, {"p": "Orientar un objeto sobre una superficie inclinada lleva tiempo.", "s": "La forma se pone sola perpendicular a la cara o a la línea."}, {"p": "Para trabajar dentro de un grupo hay que abrirlo.", "s": "Las caras y líneas internas se usan sin entrar en el grupo."}, {"p": "No sabes dónde quedará el volumen hasta que está dibujado.", "s": "La vista previa muestra forma, posición y ejes antes del clic."}],
  specs: [["Objetos 3D", "Cubo, cilindro, cono, tronco de cono, esfera UV, icosfera, toro, hélice"], ["Objetos 2D", "Cuadrado, círculo, espiral"], ["Objetos existentes", "Mueve y copia grupos y componentes"], ["Barra", "En la vista, se puede mover abajo y a la derecha"], ["Guía", "En 5 idiomas"], ["Menú", "Robo Tool › robo baseform"], ["Barra de herramientas", "1 botón"], ["Deshacer", "Un solo Ctrl+Z"]]
};

/* =================================================================== EXTRACT */
I18N_PLUGINS.en.extract = {
  tagline: 'Copy faces and lines out of groups, in the same position.',
  simple: 'Hover a face or a line of any group or component, even closed ones: Robo highlights it and, with one click, makes a copy of it outside the group, in the exact same position and slope. Works on tilted planes and organic shapes, and there\'s nothing to open or select first.',
  steps: ['Click the robo extract button on the toolbar (or in the menu): the tool starts and the preferences window opens.', 'Hover a face or a line: it turns orange and the status bar says where the copy will go.', 'Click: the copy appears in a new group, already selected. Shift+click to add more.'],
  how: [
    { t: 'Reaches any context', d: 'The tool reaches faces and lines inside closed groups and components, even nested ones, and reads the position from the exact instance under the cursor: translations, rotations, scaling and mirroring never move the copy.' },
    { t: 'Where the copy goes', d: 'With nothing open the copy is created at the model root, outside the source group. With a group open: if you pick geometry from another group it goes into the open group; if you pick geometry from the same group it goes up one level.' },
    { t: 'Organic shapes', d: 'On an organic surface a face extends to neighbouring faces until the fold exceeds the "smoothness limit". In Preferences a slider with a live preview shows how much the selection changes.' },
    { t: 'Multi-select and curves', d: 'Shift+click adds several faces, segments or curves from the same group and copies them together into one group. Pointing at one segment of an arc or a circle takes the whole curve.' },
    { t: 'Same position or beside it', d: 'In the preferences, "Copy in the same position" (on by default) puts the copy exactly on top of the original; switched off, the copy appears beside it, shifted sideways, so you see both. Geometry at the model root is duplicated in place. The "Apply" button saves the settings and confirms the collected items, like the Enter key.' }
  ],
  pros: ['No need to open groups', 'Position and slope identical to the original', 'Works on tilted and organic surfaces', 'Materials, tags and interface in 5 languages'],
  solves: [
    { p: 'Extracting a face from a group means opening it, copying and pasting, risking moving it.', s: 'One click creates the copy already in the right position, without opening anything.' },
    { p: 'Organic surfaces are made of hundreds of small faces.', s: 'The smooth patch is taken all at once, with an adjustable limit.' }
  ],
  specs: [['Menu', 'Robo Tool › robo extract (one entry)'], ['Toolbar', '1 button'], ['Languages', 'Italiano, English, Deutsch, Français, Español'], ['Undo', 'A single Ctrl+Z']]
};
I18N_PLUGINS.de.extract = {
  tagline: 'Kopiert Flächen und Linien aus Gruppen, an derselben Position.',
  simple: 'Fahren Sie mit der Maus über eine Fläche oder eine Linie einer beliebigen, auch geschlossenen Gruppe oder Komponente: Robo hebt sie hervor und erstellt mit einem Klick eine Kopie außerhalb der Gruppe, an exakt derselben Position und Neigung. Funktioniert auf geneigten Ebenen und organischen Formen, ohne dass Sie etwas öffnen oder auswählen müssen.',
  steps: ['Klicken Sie auf robo extract in der Symbolleiste (oder im Menü): das Werkzeug startet und das Einstellungsfenster öffnet sich.', 'Fahren Sie mit der Maus über eine Fläche oder Linie: sie wird orange und die Statusleiste zeigt, wohin die Kopie geht.', 'Klicken Sie: die Kopie erscheint in einer neuen, bereits ausgewählten Gruppe. Umschalt+Klick fügt weitere hinzu.'],
  how: [
    { t: 'Erreicht jeden Kontext', d: 'Das Werkzeug erreicht Flächen und Linien in geschlossenen, auch verschachtelten Gruppen und Komponenten und liest die Position aus der exakten Instanz unter dem Cursor: Verschiebungen, Drehungen, Skalierungen und Spiegelungen verschieben die Kopie nicht.' },
    { t: 'Wohin die Kopie geht', d: 'Ohne geöffneten Kontext entsteht die Kopie an der Modellwurzel, außerhalb der Ursprungsgruppe. Bei geöffneter Gruppe: Wählen Sie Geometrie einer anderen Gruppe, landet sie in der geöffneten Gruppe; wählen Sie Geometrie derselben Gruppe, geht sie eine Ebene höher.' },
    { t: 'Organische Formen', d: 'Auf einer organischen Oberfläche erweitert sich eine Fläche auf benachbarte Flächen, bis die Knickung das "Glättungslimit" überschreitet. In den Einstellungen zeigt ein Schieberegler mit Live-Vorschau, wie stark sich die Auswahl ändert.' },
    { t: 'Mehrfachauswahl und Kurven', d: 'Umschalt+Klick fügt mehrere Flächen, Segmente oder Kurven derselben Gruppe hinzu und kopiert sie zusammen in eine Gruppe. Zeigt man auf ein Segment eines Bogens oder Kreises, wird die ganze Kurve übernommen.' },
    { t: 'Gleiche Position oder daneben', d: 'In den Einstellungen legt "In derselben Position kopieren" (standardmäßig an) die Kopie genau auf das Original; ausgeschaltet erscheint die Kopie daneben, seitlich verschoben, sodass Sie beide sehen. Geometrie im Modellstamm wird an Ort und Stelle dupliziert. Die Schaltfläche "Anwenden" speichert die Einstellungen und bestätigt die gesammelten Elemente, wie die Enter-Taste.' }
  ],
  pros: ['Gruppen müssen nicht geöffnet werden', 'Position und Neigung identisch zum Original', 'Funktioniert auf geneigten und organischen Oberflächen', 'Materialien, Tags und Oberfläche in 5 Sprachen'],
  solves: [
    { p: 'Eine Fläche aus einer Gruppe zu extrahieren bedeutet Öffnen, Kopieren und Einfügen, mit dem Risiko, sie zu verschieben.', s: 'Ein Klick erstellt die Kopie sofort an der richtigen Position, ohne etwas zu öffnen.' },
    { p: 'Organische Oberflächen bestehen aus Hunderten kleiner Flächen.', s: 'Der glatte Bereich wird auf einmal übernommen, mit einstellbarem Limit.' }
  ],
  specs: [['Menü', 'Robo Tool › robo extract (ein Eintrag)'], ['Symbolleiste', '1 Schaltfläche'], ['Sprachen', 'Italiano, English, Deutsch, Français, Español'], ['Rückgängig', 'Ein einziges Strg+Z']]
};
I18N_PLUGINS.fr.extract = {
  tagline: 'Copie faces et lignes hors des groupes, à la même position.',
  simple: 'Survolez une face ou une ligne de n\'importe quel groupe ou composant, même fermé : Robo la met en surbrillance et, en un clic, en crée une copie hors du groupe, exactement à la même position et inclinaison. Fonctionne sur des plans inclinés et des formes organiques, sans rien ouvrir ni sélectionner.',
  steps: ['Cliquez sur le bouton robo extract dans la barre d\'outils (ou dans le menu) : l\'outil démarre et la fenêtre des préférences s\'ouvre.', 'Survolez une face ou une ligne : elle devient orange et la barre d\'état indique où ira la copie.', 'Cliquez : la copie apparaît dans un nouveau groupe, déjà sélectionnée. Maj+clic pour en ajouter d\'autres.'],
  how: [
    { t: 'Atteint n\'importe quel contexte', d: 'L\'outil atteint les faces et les lignes à l\'intérieur de groupes et composants fermés, même imbriqués, et lit la position depuis l\'instance exacte sous le curseur : translations, rotations, mises à l\'échelle et symétries ne déplacent jamais la copie.' },
    { t: 'Où va la copie', d: 'Sans rien d\'ouvert, la copie naît à la racine du modèle, hors du groupe d\'origine. Avec un groupe ouvert : si vous choisissez la géométrie d\'un autre groupe, elle entre dans le groupe ouvert ; si vous choisissez sa propre géométrie, elle monte d\'un niveau.' },
    { t: 'Formes organiques', d: 'Sur une surface organique, une face s\'étend aux faces voisines jusqu\'à ce que le pli dépasse la « limite de lissage ». Dans les Préférences, un curseur avec aperçu en direct montre à quel point la sélection change.' },
    { t: 'Sélection multiple et courbes', d: 'Maj+clic ajoute plusieurs faces, segments ou courbes du même groupe et les copie ensemble dans un seul groupe. Pointer un segment d\'un arc ou d\'un cercle prend toute la courbe.' },
    { t: 'Même position ou à côté', d: 'Dans les préférences, « Copier à la même position » (activé par défaut) place la copie exactement sur l\'original ; désactivé, la copie apparaît à côté, décalée latéralement, pour voir les deux. La géométrie à la racine du modèle est dupliquée sur place. Le bouton « Appliquer » enregistre les réglages et valide les éléments collectés, comme la touche Entrée.' }
  ],
  pros: ['Pas besoin d\'ouvrir les groupes', 'Position et inclinaison identiques à l\'original', 'Fonctionne sur surfaces inclinées et organiques', 'Matériaux, tags et interface en 5 langues'],
  solves: [
    { p: 'Extraire une face d\'un groupe signifie l\'ouvrir, copier-coller, avec le risque de la déplacer.', s: 'Un clic crée la copie déjà à la bonne position, sans rien ouvrir.' },
    { p: 'Les surfaces organiques sont faites de centaines de petites faces.', s: 'La portion lisse est prise en une fois, avec une limite réglable.' }
  ],
  specs: [['Menu', 'Robo Tool › robo extract (une seule entrée)'], ['Barre d\'outils', '1 bouton'], ['Langues', 'Italiano, English, Deutsch, Français, Español'], ['Annulation', 'Un seul Ctrl+Z']]
};
I18N_PLUGINS.es.extract = {
  tagline: 'Copia caras y líneas fuera de los grupos, en la misma posición.',
  simple: 'Pasa el ratón sobre una cara o una línea de cualquier grupo o componente, incluso cerrado: Robo la resalta y, con un clic, crea una copia fuera del grupo, en la misma posición e inclinación exactas. Funciona en planos inclinados y formas orgánicas, sin necesidad de abrir ni seleccionar nada.',
  steps: ['Haz clic en el botón robo extract de la barra de herramientas (o en el menú): la herramienta se inicia y se abre la ventana de preferencias.', 'Pasa el ratón sobre una cara o línea: se vuelve naranja y la barra de estado indica adónde irá la copia.', 'Haz clic: la copia aparece en un nuevo grupo, ya seleccionada. Mayús+clic para añadir más.'],
  how: [
    { t: 'Llega a cualquier contexto', d: 'La herramienta llega a caras y líneas dentro de grupos y componentes cerrados, incluso anidados, y lee la posición desde la instancia exacta bajo el cursor: traslaciones, rotaciones, escalados y simetrías nunca mueven la copia.' },
    { t: 'Adónde va la copia', d: 'Sin nada abierto la copia nace en la raíz del modelo, fuera del grupo de origen. Con un grupo abierto: si eliges geometría de otro grupo entra en el grupo abierto; si eliges su propia geometría, sube un nivel.' },
    { t: 'Formas orgánicas', d: 'En una superficie orgánica una cara se extiende a las caras vecinas hasta que el pliegue supera el "límite de suavizado". En Preferencias, un deslizador con vista previa en vivo muestra cuánto cambia la selección.' },
    { t: 'Selección múltiple y curvas', d: 'Mayús+clic añade varias caras, segmentos o curvas del mismo grupo y las copia juntas en un solo grupo. Señalar un segmento de un arco o círculo toma toda la curva.' },
    { t: 'Misma posición o al lado', d: 'En las preferencias, «Copiar en la misma posición» (activado por defecto) coloca la copia exactamente sobre el original; desactivado, la copia aparece al lado, desplazada lateralmente, para ver ambos. La geometría en la raíz del modelo se duplica en el sitio. El botón «Aplicar» guarda los ajustes y confirma los elementos reunidos, como la tecla Intro.' }
  ],
  pros: ['No hace falta abrir los grupos', 'Posición e inclinación idénticas al original', 'Funciona en superficies inclinadas y orgánicas', 'Materiales, etiquetas e interfaz en 5 idiomas'],
  solves: [
    { p: 'Extraer una cara de un grupo significa abrirlo, copiar y pegar, con el riesgo de moverla.', s: 'Un clic crea la copia ya en la posición correcta, sin abrir nada.' },
    { p: 'Las superficies orgánicas están hechas de cientos de caras pequeñas.', s: 'La porción lisa se toma de una vez, con un límite ajustable.' }
  ],
  specs: [['Menú', 'Robo Tool › robo extract (una sola entrada)'], ['Barra de herramientas', '1 botón'], ['Idiomas', 'Italiano, English, Deutsch, Français, Español'], ['Deshacer', 'Un solo Ctrl+Z']]
};

/* ================================================================ DEMOLITION */
I18N_PLUGINS.en.demolition = {
  tagline: 'Reduces the triangle count of a heavy mesh, keeping its shape.',
  simple: 'Select heavy faces, groups or components: robo demolition previews a lighter version, drawn on the model, and a slider lets you decide how much to reduce. The engine is built into the plugin, nothing to install; nested objects stay separate objects and materials stay in place.',
  steps: ['Select the faces, groups or components to lighten.', 'Press Preview: the lighter mesh is drawn in blue on the model. Move the slider to reduce more or less.', 'Press Apply: a single Ctrl+Z restores everything.'],
  how: [
    { t: 'Everything local', d: 'No server, no online service: the plugin runs its built-in engine directly, in the background, without blocking SketchUp. Elapsed time is shown and there\'s a Cancel button.' },
    { t: 'Two methods', d: 'Quadric removes the triangles that change the shape least (better quality). Voxel merges points into grid cells (very fast and very light).' },
    { t: 'Objects, materials and faces', d: 'Every nested group and component is reduced in its own place: it stays a separate object and is never merged with the others. Materials (front and back) and tags are kept, and reversed faces on closed shapes are corrected.' }
  ],
  pros: ['Free and offline', 'Preview with an adjustment slider', 'Groups and components stay separate objects', 'Materials preserved', 'A single Undo'],
  solves: [
    { p: 'Imported meshes have hundreds of thousands of triangles and slow the model down.', s: 'A copy with the triangle percentage you choose, with nearly the same shape.' }
  ],
  specs: [['Menu', 'Robo Tool › robo demolition (one entry)'], ['Toolbar', '1 button'], ['Requires', 'Nothing to install (engine included)'], ['Languages', 'Italiano, English, Deutsch, Français, Español']],
installNote: 'robo demolition is not available for download.',
unavailableNote: 'robo demolition is not available for download.'
};
I18N_PLUGINS.de.demolition = {
  tagline: 'Reduziert die Dreiecke eines schweren Mesh, ohne die Form zu verändern.',
  simple: 'Wählen Sie schwere Flächen, Gruppen oder Komponenten: robo demolition zeigt die leichtere Version als Vorschau direkt im Modell, und ein Regler bestimmt, wie stark reduziert wird. Die Engine ist im Plugin enthalten, nichts zu installieren; innere Objekte bleiben eigene Objekte, Materialien bleiben an ihrem Platz.',
  steps: ['Wählen Sie die zu erleichternden Flächen, Gruppen oder Komponenten aus.', 'Drücken Sie Vorschau: das leichtere Mesh wird blau im Modell gezeichnet. Bewegen Sie den Regler, um mehr oder weniger zu reduzieren.', 'Drücken Sie Anwenden: ein einziges Strg+Z stellt alles wieder her.'],
  how: [
    { t: 'Alles lokal', d: 'Kein Server, kein Online-Dienst: das Plugin startet direkt seine eingebaute Engine im Hintergrund, ohne SketchUp zu blockieren. Die verstrichene Zeit ist sichtbar, und es gibt eine Abbrechen-Schaltfläche.' },
    { t: 'Zwei Methoden', d: 'Quadric entfernt die Dreiecke, die die Form am wenigsten verändern (bessere Qualität). Voxel fasst Punkte in Rasterzellen zusammen (sehr schnell und sehr leicht).' },
    { t: 'Objekte, Materialien und Flächen', d: 'Jede verschachtelte Gruppe und Komponente wird an ihrem Platz reduziert: sie bleibt ein eigenes Objekt und wird nicht mit anderen zusammengeführt. Materialien (Vorder- und Rückseite) und Tags bleiben erhalten, umgekehrte Flächen auf geschlossenen Formen werden korrigiert.' }
  ],
  pros: ['Kostenlos und offline', 'Vorschau mit Regler', 'Gruppen und Komponenten bleiben eigene Objekte', 'Materialien bleiben erhalten', 'Ein einziges Undo'],
  solves: [
    { p: 'Importierte Meshes haben Hunderttausende Dreiecke und verlangsamen das Modell.', s: 'Eine Kopie mit dem gewählten Dreiecksanteil, mit fast identischer Form.' }
  ],
  specs: [['Menü', 'Robo Tool › robo demolition (ein Eintrag)'], ['Symbolleiste', '1 Schaltfläche'], ['Erfordert', 'Keine Installation (Engine enthalten)'], ['Sprachen', 'Italiano, English, Deutsch, Français, Español']],
installNote: 'robo demolition steht nicht zum Download bereit.',
unavailableNote: 'robo demolition steht nicht zum Download bereit.'
};
I18N_PLUGINS.fr.demolition = {
  tagline: 'Réduit les triangles d\'un maillage lourd, en gardant la forme.',
  simple: 'Sélectionnez des faces, groupes ou composants lourds : robo demolition affiche un aperçu de la version plus légère, dessinée sur le modèle, et une barre permet de décider combien démolir. Le moteur est intégré au plugin, rien à installer ; les objets internes restent des objets et les matériaux restent en place.',
  steps: ['Sélectionnez les faces, groupes ou composants à alléger.', 'Appuyez sur Aperçu : le maillage plus léger est dessiné en bleu sur le modèle. Déplacez la barre pour démolir plus ou moins.', 'Appuyez sur Appliquer : un seul Ctrl+Z restaure tout.'],
  how: [
    { t: 'Tout en local', d: 'Aucun serveur ni service en ligne : le plugin lance directement son moteur intégré, en arrière-plan, sans bloquer SketchUp. Le temps écoulé est visible et un bouton Annuler est disponible.' },
    { t: 'Deux méthodes', d: 'Quadric retire les triangles qui changent le moins la forme (meilleure qualité). Voxel fusionne les points en cellules d\'une grille (très rapide et très léger).' },
    { t: 'Objets, matériaux et faces', d: 'Chaque groupe et composant imbriqué est réduit à sa place : il reste un objet séparé et n\'est pas fusionné avec les autres. Les matériaux (avant et arrière) et les tags sont conservés, et les faces inversées sur les formes fermées sont corrigées.' }
  ],
  pros: ['Gratuit et hors ligne', 'Aperçu avec curseur de réglage', 'Groupes et composants restent des objets séparés', 'Matériaux conservés', 'Un seul Undo'],
  solves: [
    { p: 'Les maillages importés ont des centaines de milliers de triangles et ralentissent le modèle.', s: 'Une copie avec le pourcentage de triangles choisi, avec une forme presque identique.' }
  ],
  specs: [['Menu', 'Robo Tool › robo demolition (une seule entrée)'], ['Barre d\'outils', '1 bouton'], ['Nécessite', 'Aucune installation (moteur inclus)'], ['Langues', 'Italiano, English, Deutsch, Français, Español']],
installNote: 'robo demolition n’est pas disponible au téléchargement.',
unavailableNote: 'robo demolition n’est pas disponible au téléchargement.'
};
I18N_PLUGINS.es.demolition = {
  tagline: 'Reduce los triángulos de una malla pesada, manteniendo la forma.',
  simple: 'Selecciona caras, grupos o componentes pesados: robo demolition muestra una vista previa de la versión más ligera, dibujada sobre el modelo, y una barra decide cuánto demoler. El motor está incluido en el plugin, nada que instalar; los objetos internos siguen siendo objetos y los materiales permanecen en su sitio.',
  steps: ['Selecciona las caras, grupos o componentes a aligerar.', 'Pulsa Vista previa: la malla más ligera se dibuja en azul sobre el modelo. Mueve la barra para demoler más o menos.', 'Pulsa Aplicar: un solo Ctrl+Z restaura todo.'],
  how: [
    { t: 'Todo en local', d: 'Sin servidor ni servicio en línea: el plugin ejecuta directamente su motor integrado en segundo plano, sin bloquear SketchUp. El tiempo transcurrido es visible y hay un botón Cancelar.' },
    { t: 'Dos métodos', d: 'Quadric elimina los triángulos que cambian menos la forma (mejor calidad). Voxel une los puntos en celdas de una cuadrícula (muy rápido y muy ligero).' },
    { t: 'Objetos, materiales y caras', d: 'Cada grupo y componente anidado se reduce en su propio lugar: sigue siendo un objeto separado y no se fusiona con los demás. Los materiales (frente y reverso) y las etiquetas se mantienen, y las caras invertidas en formas cerradas se corrigen.' }
  ],
  pros: ['Gratis y sin conexión', 'Vista previa con control deslizante', 'Grupos y componentes siguen siendo objetos separados', 'Materiales conservados', 'Un solo deshacer'],
  solves: [
    { p: 'Las mallas importadas tienen cientos de miles de triángulos y ralentizan el modelo.', s: 'Una copia con el porcentaje de triángulos que elijas, con la forma casi idéntica.' }
  ],
  specs: [['Menú', 'Robo Tool › robo demolition (una sola entrada)'], ['Barra de herramientas', '1 botón'], ['Requiere', 'Ninguna instalación (motor incluido)'], ['Idiomas', 'Italiano, English, Deutsch, Français, Español']],
installNote: 'robo demolition no está disponible para descargar.',
unavailableNote: 'robo demolition no está disponible para descargar.'
};

/* ============================================================= EXPORTER */
I18N_PLUGINS.en.fillet = {
  tagline: 'Fillets and chamfers between two lines, on any plane.',
  simple: 'Click two lines that meet at a corner, choose the radius: the sharp corner becomes a smooth curve (or a chamfer). Works on any plane in space, not just the floor.',
  steps: ['Activate robo fillet and click the first line (it turns red).', 'Click the second line (blue) and enter radius and segment count.', 'Check the green preview and press Apply.'],
  how: [
    { t: 'Coplanarity check', d: 'The tool checks that the two lines lie on the same plane and computes the intersection, even when the lines don\'t actually touch (a virtual corner).' },
    { t: 'Live green preview', d: 'As you change the radius you immediately see the resulting arc. The maximum possible radius is computed for you, so you never get an impossible fillet.' },
    { t: 'Curve or chamfer', d: 'The segment count goes from 1 to 99: with 1 you get a clean chamfer, with more segments an increasingly smooth arc.' },
    { t: 'Ready for the next fillet', d: 'After Apply the tool stays armed. If the lines didn\'t touch, it offers to join them; a guide point is left at the centre of the arc.' }
  ],
  pros: ['Precise radius in the model\'s units', 'Works on tilted planes and in 3D', 'Even with edges that don\'t touch', 'Radius and segments remembered between fillets'],
  solves: [
    { p: 'Rounding a corner between two edges means building the arc by hand and then trimming the lines.', s: 'Two clicks and a radius: arc built and edges cleaned up.' },
    { p: 'On tilted planes, building a tangent arc is slow and imprecise.', s: 'The calculation happens on the plane of the two lines, whatever its orientation.' }
  ],
  specs: [['Menu', 'Robo Tool › robo fillet'], ['Segments', '1 – 99 (1 = chamfer)'], ['Planes', 'Any orientation'], ['Undo', 'A single Ctrl+Z per fillet']]
};
I18N_PLUGINS.de.fillet = {
  tagline: 'Rundungen und Fasen zwischen zwei Linien, auf jeder Ebene.',
  simple: 'Klicken Sie auf zwei Linien, die sich in einem Winkel treffen, wählen Sie den Radius: die scharfe Ecke wird zu einer weichen Kurve (oder einer Fase). Funktioniert auf jeder Ebene im Raum, nicht nur auf dem Boden.',
  steps: ['Aktivieren Sie robo fillet und klicken Sie die erste Linie (färbt sich rot).', 'Klicken Sie die zweite Linie (blau) und geben Sie Radius und Segmentzahl ein.', 'Prüfen Sie die grüne Vorschau und drücken Sie Anwenden.'],
  how: [
    { t: 'Komplanaritätsprüfung', d: 'Das Werkzeug prüft, ob die zwei Linien auf derselben Ebene liegen, und berechnet den Schnittpunkt, auch wenn sich die Linien nicht wirklich berühren (virtueller Winkel).' },
    { t: 'Live-Vorschau in Grün', d: 'Während Sie den Radius ändern, sehen Sie sofort den entstehenden Bogen. Der maximal mögliche Radius wird für Sie berechnet, sodass Sie nie eine unmögliche Rundung erhalten.' },
    { t: 'Kurve oder Fase', d: 'Die Segmentzahl reicht von 1 bis 99: mit 1 erhalten Sie eine klare Fase, mit mehr Segmenten einen zunehmend glatten Bogen.' },
    { t: 'Bereit für die nächste Rundung', d: 'Nach Anwenden bleibt das Werkzeug aktiv. Berührten sich die Linien nicht, wird angeboten, sie zu verbinden; in der Mitte des Bogens bleibt ein Hilfspunkt.' }
  ],
  pros: ['Präziser Radius in den Einheiten des Modells', 'Funktioniert auf geneigten Ebenen und in 3D', 'Auch bei Kanten, die sich nicht berühren', 'Radius und Segmente werden zwischen Rundungen gemerkt'],
  solves: [
    { p: 'Eine Ecke zwischen zwei Kanten abzurunden erfordert normalerweise, den Bogen von Hand zu bauen und die Linien zu schneiden.', s: 'Zwei Klicks und ein Radius: Bogen gebaut, Kanten bereinigt.' },
    { p: 'Auf geneigten Ebenen einen tangentialen Bogen zu bauen ist langsam und ungenau.', s: 'Die Berechnung erfolgt auf der Ebene der beiden Linien, unabhängig von ihrer Ausrichtung.' }
  ],
  specs: [['Menü', 'Robo Tool › robo fillet'], ['Segmente', '1 – 99 (1 = Fase)'], ['Ebenen', 'Beliebige Ausrichtung'], ['Rückgängig', 'Ein einziges Strg+Z pro Rundung']]
};
I18N_PLUGINS.fr.fillet = {
  tagline: 'Raccords et chanfreins entre deux lignes, sur n\'importe quel plan.',
  simple: 'Cliquez sur deux lignes qui se rencontrent en un angle, choisissez le rayon : l\'angle vif devient une courbe douce (ou un chanfrein). Fonctionne sur n\'importe quel plan dans l\'espace, pas seulement le sol.',
  steps: ['Activez robo fillet et cliquez sur la première ligne (elle devient rouge).', 'Cliquez sur la seconde ligne (bleue) et saisissez le rayon et le nombre de segments.', 'Vérifiez l\'aperçu vert et appuyez sur Appliquer.'],
  how: [
    { t: 'Vérification de coplanarité', d: 'L\'outil vérifie que les deux lignes reposent sur le même plan et calcule l\'intersection, même quand les lignes ne se touchent pas vraiment (angle virtuel).' },
    { t: 'Aperçu vert en direct', d: 'Pendant que vous changez le rayon, vous voyez immédiatement l\'arc résultant. Le rayon maximal possible est calculé pour vous, afin de ne jamais obtenir un raccord impossible.' },
    { t: 'Courbe ou chanfrein', d: 'Le nombre de segments va de 1 à 99 : avec 1 vous obtenez un chanfrein net, avec plus de segments un arc de plus en plus lisse.' },
    { t: 'Prêt pour le raccord suivant', d: 'Après Appliquer, l\'outil reste armé. Si les lignes ne se touchaient pas, il propose de les relier ; un point guide est laissé au centre de l\'arc.' }
  ],
  pros: ['Rayon précis dans les unités du modèle', 'Fonctionne sur plans inclinés et en 3D', 'Même avec des arêtes qui ne se touchent pas', 'Rayon et segments mémorisés entre les raccords'],
  solves: [
    { p: 'Arrondir un angle entre deux arêtes demande normalement de construire l\'arc à la main puis de couper les lignes.', s: 'Deux clics et un rayon : arc construit et arêtes ajustées.' },
    { p: 'Sur les plans inclinés, construire un arc tangent est lent et imprécis.', s: 'Le calcul se fait sur le plan des deux lignes, quelle que soit son orientation.' }
  ],
  specs: [['Menu', 'Robo Tool › robo fillet'], ['Segments', '1 – 99 (1 = chanfrein)'], ['Plans', 'Toute orientation'], ['Annulation', 'Un seul Ctrl+Z par raccord']]
};
I18N_PLUGINS.es.fillet = {
  tagline: 'Redondeos y chaflanes entre dos líneas, en cualquier plano.',
  simple: 'Haz clic en dos líneas que se encuentran en un ángulo, elige el radio: el ángulo vivo se convierte en una curva suave (o un chaflán). Funciona en cualquier plano del espacio, no solo en el suelo.',
  steps: ['Activa robo fillet y haz clic en la primera línea (se colorea de rojo).', 'Haz clic en la segunda línea (azul) e introduce radio y número de segmentos.', 'Comprueba la vista previa verde y pulsa Aplicar.'],
  how: [
    { t: 'Comprobación de coplanaridad', d: 'La herramienta comprueba que las dos líneas estén en el mismo plano y calcula la intersección, incluso cuando las líneas no se tocan realmente (ángulo virtual).' },
    { t: 'Vista previa verde en vivo', d: 'Mientras cambias el radio ves de inmediato el arco resultante. El radio máximo posible se calcula por ti, así nunca obtienes un redondeo imposible.' },
    { t: 'Curva o chaflán', d: 'El número de segmentos va de 1 a 99: con 1 obtienes un chaflán limpio, con más segmentos un arco cada vez más suave.' },
    { t: 'Listo para el siguiente redondeo', d: 'Tras Aplicar la herramienta sigue activa. Si las líneas no se tocaban, propone unirlas; en el centro del arco queda un punto guía.' }
  ],
  pros: ['Radio preciso en las unidades del modelo', 'Funciona en planos inclinados y en 3D', 'Incluso con bordes que no se tocan', 'Radio y segmentos recordados entre redondeos'],
  solves: [
    { p: 'Redondear un ángulo entre dos bordes requiere normalmente construir el arco a mano y luego recortar las líneas.', s: 'Dos clics y un radio: arco construido y bordes arreglados.' },
    { p: 'En planos inclinados, construir un arco tangente es lento e impreciso.', s: 'El cálculo se realiza en el plano de las dos líneas, sea cual sea su orientación.' }
  ],
  specs: [['Menú', 'Robo Tool › robo fillet'], ['Segmentos', '1 – 99 (1 = chaflán)'], ['Planos', 'Cualquier orientación'], ['Deshacer', 'Un solo Ctrl+Z por redondeo']]
};

/* ---------------------------------------------------- GROUP TO COMPONENT */
I18N_PLUGINS.en.group_to_component = {
  tagline: 'Turns groups into components, merging identical ones.',
  simple: 'Select many groups: Robo recognises the ones with the same shape and turns them into copies of the same component. The file gets lighter, and editing one changes them all.',
  steps: ['Select the groups to convert.', 'Open robo group to component: you see how many are identical and how many unique.', 'Choose a name and options and confirm.'],
  how: [
    { t: 'Geometric fingerprint', d: 'A "fingerprint" is computed for each group (face count, volume, vertex positions). Two groups with the same fingerprint are considered identical.' },
    { t: 'Shared definition', d: 'Identical groups become instances of the same component definition: the geometry is stored only once.' },
    { t: 'Tolerance and deep analysis', d: 'You can adjust the comparison tolerance and enable a vertex-by-vertex check ("Deep Vertex Hash"), slower but more rigorous.' },
    { t: 'Ordered names', d: 'You assign a component name and automatic numbering (Name_1, Name_2… or 0001, 0002…).' }
  ],
  pros: ['Lighter file', 'One edit propagates to every copy', 'Prepares the model for proxies and rendering', 'Automatic names and numbering'],
  solves: [
    { p: 'A model full of duplicate groups is heavy and has to be edited copy by copy.', s: 'The duplicates become a single component, editable once.' },
    { p: 'Telling which groups are truly identical by eye is impossible.', s: 'The analysis panel shows identical and unique ones before converting.' }
  ],
  specs: [['Window', '480 × 700px, resizable'], ['Menu', 'Robo Tool › robo group to component'], ['Comparison', 'Geometric fingerprint + tolerance'], ['Undo', 'A single Ctrl+Z']]
};
I18N_PLUGINS.de.group_to_component = {
  tagline: 'Verwandelt Gruppen in Komponenten und vereint identische.',
  simple: 'Wählen Sie viele Gruppen aus: Robo erkennt die mit gleicher Form und macht sie zu Kopien derselben Komponente. Die Datei wird leichter, und die Änderung einer Kopie ändert alle.',
  steps: ['Wählen Sie die zu konvertierenden Gruppen aus.', 'Öffnen Sie robo group to component: Sie sehen, wie viele identisch und wie viele einzigartig sind.', 'Wählen Sie Namen und Optionen und bestätigen Sie.'],
  how: [
    { t: 'Geometrischer Fingerabdruck', d: 'Für jede Gruppe wird ein "Fingerabdruck" berechnet (Anzahl Flächen, Volumen, Position der Eckpunkte). Zwei Gruppen mit gleichem Fingerabdruck gelten als identisch.' },
    { t: 'Gemeinsame Definition', d: 'Identische Gruppen werden zu Instanzen derselben Komponentendefinition: die Geometrie wird nur einmal gespeichert.' },
    { t: 'Toleranz und tiefe Analyse', d: 'Sie können die Vergleichstoleranz anpassen und einen Vertex-für-Vertex-Vergleich aktivieren ("Deep Vertex Hash"), langsamer, aber strenger.' },
    { t: 'Geordnete Namen', d: 'Sie vergeben einen Komponentennamen und automatische Nummerierung (Name_1, Name_2… oder 0001, 0002…).' }
  ],
  pros: ['Leichtere Datei', 'Eine Änderung überträgt sich auf alle Kopien', 'Bereitet das Modell für Proxys und Rendering vor', 'Automatische Namen und Nummerierung'],
  solves: [
    { p: 'Ein Modell voller doppelter Gruppen ist schwer und muss Kopie für Kopie bearbeitet werden.', s: 'Die Duplikate werden zu einer einzigen, einmal bearbeitbaren Komponente.' },
    { p: 'Von Auge zu erkennen, welche Gruppen wirklich gleich sind, ist unmöglich.', s: 'Das Analysepanel zeigt Identische und Einzigartige vor der Umwandlung.' }
  ],
  specs: [['Fenster', '480 × 700px, skalierbar'], ['Menü', 'Robo Tool › robo group to component'], ['Vergleich', 'Geometrischer Fingerabdruck + Toleranz'], ['Rückgängig', 'Ein einziges Strg+Z']]
};
I18N_PLUGINS.fr.group_to_component = {
  tagline: 'Transforme les groupes en composants, en fusionnant les identiques.',
  simple: 'Sélectionnez de nombreux groupes : Robo reconnaît ceux ayant la même forme et les transforme en copies du même composant. Le fichier devient plus léger et, en modifiant l\'un, tous changent.',
  steps: ['Sélectionnez les groupes à convertir.', 'Ouvrez robo group to component : vous voyez combien sont identiques et combien uniques.', 'Choisissez un nom et des options et confirmez.'],
  how: [
    { t: 'Empreinte géométrique', d: 'Une « empreinte » est calculée pour chaque groupe (nombre de faces, volume, position des sommets). Deux groupes avec la même empreinte sont considérés comme identiques.' },
    { t: 'Définition partagée', d: 'Les groupes identiques deviennent des instances de la même définition de composant : la géométrie est stockée une seule fois.' },
    { t: 'Tolérance et analyse approfondie', d: 'Vous pouvez régler la tolérance de comparaison et activer une comparaison sommet par sommet (« Deep Vertex Hash »), plus lente mais plus rigoureuse.' },
    { t: 'Noms ordonnés', d: 'Vous attribuez un nom au composant et une numérotation automatique (Nom_1, Nom_2… ou 0001, 0002…).' }
  ],
  pros: ['Fichier plus léger', 'Une modification se propage à toutes les copies', 'Prépare le modèle pour les proxys et le rendu', 'Noms et numérotation automatiques'],
  solves: [
    { p: 'Un modèle plein de groupes dupliqués est lourd et doit être modifié copie par copie.', s: 'Les doublons deviennent un seul composant, modifiable une fois.' },
    { p: 'Distinguer à l\'œil les groupes vraiment identiques est impossible.', s: 'Le panneau d\'analyse montre identiques et uniques avant conversion.' }
  ],
  specs: [['Fenêtre', '480 × 700px, redimensionnable'], ['Menu', 'Robo Tool › robo group to component'], ['Comparaison', 'Empreinte géométrique + tolérance'], ['Annulation', 'Un seul Ctrl+Z']]
};
I18N_PLUGINS.es.group_to_component = {
  tagline: 'Convierte grupos en componentes, fusionando los idénticos.',
  simple: 'Selecciona muchos grupos: Robo reconoce los que tienen la misma forma y los convierte en copias del mismo componente. El archivo se vuelve más ligero y, al modificar uno, cambian todos.',
  steps: ['Selecciona los grupos a convertir.', 'Abre robo group to component: ves cuántos son idénticos y cuántos únicos.', 'Elige nombre y opciones y confirma.'],
  how: [
    { t: 'Huella geométrica', d: 'Para cada grupo se calcula una "huella" (número de caras, volumen, posición de los vértices). Dos grupos con la misma huella se consideran idénticos.' },
    { t: 'Definición compartida', d: 'Los grupos idénticos se convierten en instancias de la misma definición de componente: la geometría se almacena una sola vez.' },
    { t: 'Tolerancia y análisis profundo', d: 'Puedes ajustar la tolerancia de comparación y activar la comparación vértice por vértice ("Deep Vertex Hash"), más lenta pero más rigurosa.' },
    { t: 'Nombres ordenados', d: 'Asignas un nombre al componente y una numeración automática (Nombre_1, Nombre_2… o 0001, 0002…).' }
  ],
  pros: ['Archivo más ligero', 'Una modificación se propaga a todas las copias', 'Prepara el modelo para proxies y renderizado', 'Nombres y numeración automáticos'],
  solves: [
    { p: 'Un modelo lleno de grupos duplicados pesa mucho y hay que modificarlo copia por copia.', s: 'Los duplicados se convierten en un solo componente, modificable una vez.' },
    { p: 'Distinguir a simple vista qué grupos son realmente iguales es imposible.', s: 'El panel de análisis muestra idénticos y únicos antes de convertir.' }
  ],
  specs: [['Ventana', '480 × 700px, redimensionable'], ['Menú', 'Robo Tool › robo group to component'], ['Comparación', 'Huella geométrica + tolerancia'], ['Deshacer', 'Un solo Ctrl+Z']]
};

/* ---------------------------------------------------------------- IMPACT */
I18N_PLUGINS.en.impact_object = {
  tagline: 'Find out which objects are weighing your model down.',
  simple: 'A sortable table shows how much each component in the model "weighs", counting how many times it repeats too. So you instantly find the trees, furniture or details slowing SketchUp down.',
  steps: ['Open robo impact object from the menu.', 'Sort the table by Total and spot the heaviest rows.', 'Select them, isolate with zoom, or delete what you don\'t need.'],
  how: [
    { t: 'Weight = entities × instances', d: 'For each definition, the entity count is measured and how many times it appears in the model. The product is the real impact on the program.' },
    { t: 'Nested-level tree', d: 'Components inside other components expand as a tree: on open you only see the top levels, one click opens the children.' },
    { t: 'Size in MB on request', d: 'Weight in MB is computed only when you ask for it, so very large models don\'t slow down when opening the table.' },
    { t: 'Per-row actions', d: 'Select in the model, isolate and zoom on the object, purge unused components. Selection is synced in both directions. Model state is restored after zooming.' }
  ],
  pros: ['Find bottlenecks in seconds', 'Sortable table and expandable tree', 'No slowdown on large models', 'Isolation and cleanup from the same panel'],
  solves: [
    { p: 'The model is slow but you don\'t know which object is to blame.', s: 'The ranking by total weight shows it right away.' },
    { p: 'A small, heavily repeated object weighs more than a large, unique one.', s: 'The entities × instances calculation reveals the effect of repetition.' }
  ],
  specs: [['Window', '820 × 570px, resizable'], ['Menu', 'Robo Tool › robo impact objects'], ['Columns', 'Level, Entities, Instances, Total, MB'], ['Undo', 'Model state restored']]
};
I18N_PLUGINS.de.impact_object = {
  tagline: 'Finden Sie heraus, welche Objekte Ihr Modell belasten.',
  simple: 'Eine sortierbare Tabelle zeigt, wie viel jede Komponente im Modell "wiegt", auch unter Berücksichtigung ihrer Wiederholungen. So finden Sie sofort Bäume, Möbel oder Details, die SketchUp verlangsamen.',
  steps: ['Öffnen Sie robo impact object über das Menü.', 'Sortieren Sie die Tabelle nach Gesamt und finden Sie die schwersten Zeilen.', 'Wählen Sie sie aus, isolieren Sie sie mit Zoom, oder löschen Sie, was nicht gebraucht wird.'],
  how: [
    { t: 'Gewicht = Entitäten × Instanzen', d: 'Für jede Definition wird die Anzahl der Entitäten gezählt und wie oft sie im Modell vorkommt. Das Produkt ist die tatsächliche Auswirkung auf das Programm.' },
    { t: 'Baum verschachtelter Ebenen', d: 'Komponenten innerhalb anderer Komponenten werden als Baum erweitert: beim Öffnen sehen Sie nur die oberen Ebenen, ein Klick öffnet die Kinder.' },
    { t: 'Größe in MB auf Anfrage', d: 'Das Gewicht in MB wird nur auf Anfrage berechnet, damit sehr große Modelle die Tabelle nicht beim Öffnen verlangsamen.' },
    { t: 'Aktionen pro Zeile', d: 'Im Modell auswählen, das Objekt isolieren und heranzoomen, ungenutzte Komponenten bereinigen. Die Auswahl ist in beide Richtungen synchronisiert. Der Modellzustand wird nach dem Zoom wiederhergestellt.' }
  ],
  pros: ['Engpässe in Sekunden finden', 'Sortierbare Tabelle und erweiterbarer Baum', 'Keine Verlangsamung bei großen Modellen', 'Isolierung und Bereinigung im selben Panel'],
  solves: [
    { p: 'Das Modell ist langsam, aber Sie wissen nicht, welches Objekt schuld ist.', s: 'Die Rangliste nach Gesamtgewicht zeigt es sofort.' },
    { p: 'Ein kleines, oft wiederholtes Objekt wiegt mehr als ein großes, einzigartiges.', s: 'Die Berechnung Entitäten × Instanzen macht den Effekt der Wiederholung sichtbar.' }
  ],
  specs: [['Fenster', '820 × 570px, skalierbar'], ['Menü', 'Robo Tool › robo impact objects'], ['Spalten', 'Ebene, Entitäten, Instanzen, Gesamt, MB'], ['Rückgängig', 'Modellzustand wiederhergestellt']]
};
I18N_PLUGINS.fr.impact_object = {
  tagline: 'Découvrez quels objets alourdissent votre modèle.',
  simple: 'Un tableau triable montre combien "pèse" chaque composant du modèle, en tenant compte aussi de ses répétitions. Vous trouvez ainsi immédiatement les arbres, meubles ou détails qui ralentissent SketchUp.',
  steps: ['Ouvrez robo impact object depuis le menu.', 'Triez le tableau par Total et repérez les lignes les plus lourdes.', 'Sélectionnez-les, isolez avec le zoom, ou supprimez ce qui n\'est pas utile.'],
  how: [
    { t: 'Poids = entités × instances', d: 'Pour chaque définition, le nombre d\'entités est compté ainsi que le nombre d\'apparitions dans le modèle. Le produit est l\'impact réel sur le programme.' },
    { t: 'Arbre des niveaux imbriqués', d: 'Les composants contenus dans d\'autres composants se développent en arbre : à l\'ouverture vous ne voyez que les niveaux principaux, un clic ouvre les enfants.' },
    { t: 'Taille en Mo sur demande', d: 'Le poids en Mo n\'est calculé que sur demande, afin que les très grands modèles ne ralentissent pas à l\'ouverture du tableau.' },
    { t: 'Actions par ligne', d: 'Sélectionner dans le modèle, isoler et zoomer sur l\'objet, purger les composants inutilisés. La sélection est synchronisée dans les deux sens. L\'état du modèle est restauré après le zoom.' }
  ],
  pros: ['Trouvez les goulots d\'étranglement en quelques secondes', 'Tableau triable et arbre extensible', 'Aucun ralentissement sur les grands modèles', 'Isolation et nettoyage depuis le même panneau'],
  solves: [
    { p: 'Le modèle est lent mais vous ne savez pas quel objet en est responsable.', s: 'Le classement par poids total le montre immédiatement.' },
    { p: 'Un petit objet très répété pèse plus qu\'un grand objet unique.', s: 'Le calcul entités × instances rend visible l\'effet de la répétition.' }
  ],
  specs: [['Fenêtre', '820 × 570px, redimensionnable'], ['Menu', 'Robo Tool › robo impact objects'], ['Colonnes', 'Niveau, Entités, Instances, Total, Mo'], ['Annulation', 'État du modèle restauré']]
};
I18N_PLUGINS.es.impact_object = {
  tagline: 'Descubre qué objetos hacen pesado tu modelo.',
  simple: 'Una tabla ordenable muestra cuánto "pesa" cada componente del modelo, contando también cuántas veces se repite. Así encuentras al instante árboles, muebles o detalles que ralentizan SketchUp.',
  steps: ['Abre robo impact object desde el menú.', 'Ordena la tabla por Total y localiza las filas más pesadas.', 'Selecciónalas, aíslalas con zoom o elimina lo que no necesites.'],
  how: [
    { t: 'Peso = entidades × instancias', d: 'Para cada definición se cuenta el número de entidades y cuántas veces aparece en el modelo. El producto es el impacto real sobre el programa.' },
    { t: 'Árbol de niveles anidados', d: 'Los componentes contenidos en otros componentes se expanden en árbol: al abrir solo ves los niveles principales, un clic abre los hijos.' },
    { t: 'Tamaño en MB bajo demanda', d: 'El peso en MB se calcula solo cuando lo pides, así los modelos muy grandes no ralentizan la apertura de la tabla.' },
    { t: 'Acciones por fila', d: 'Selecciona en el modelo, aísla y haz zoom sobre el objeto, limpia componentes no usados. La selección está sincronizada en ambas direcciones. El estado del modelo se restaura tras el zoom.' }
  ],
  pros: ['Encuentra los cuellos de botella en segundos', 'Tabla ordenable y árbol expandible', 'Sin ralentización en modelos grandes', 'Aislamiento y limpieza desde el mismo panel'],
  solves: [
    { p: 'El modelo es lento pero no sabes qué objeto es el culpable.', s: 'La clasificación por peso total lo muestra de inmediato.' },
    { p: 'Un objeto pequeño muy repetido pesa más que uno grande y único.', s: 'El cálculo entidades × instancias hace visible el efecto de la repetición.' }
  ],
  specs: [['Ventana', '820 × 570px, redimensionable'], ['Menú', 'Robo Tool › robo impact objects'], ['Columnas', 'Nivel, Entidades, Instancias, Total, MB'], ['Deshacer', 'Estado del modelo restaurado']]
};

/* -------------------------------------------------------- LIBRARY EXPLORER */
I18N_PLUGINS.en.library_explorer = {
  tagline: 'Browse your libraries with real previews and insert with one click.',
  simple: 'Point to the folders where you keep components and materials: Robo shows them with previews, sorted by folder, with tags and favourites. One click and the object enters the model.',
  steps: ['Press "Folder" and choose your library folder.', 'Browse the previews, filter by tag or search by name.', 'Click a component to insert it, a material to apply it to the selection.'],
  how: [
    { t: 'A list for every folder', d: 'Every added folder becomes its own topic, with its subfolders. You can also rename a folder\'s displayed name (right-click › Edit Name) without touching the folder on disk.' },
    { t: 'Real previews', d: 'The image of a .skp file is the one SketchUp itself saved inside the file; for .skm materials it\'s obtained by loading them for a moment into the model. Missing previews are generated in the background.' },
    { t: 'Tags, favourites and views', d: 'Label objects with tags, mark favourites with the heart, search by name, and choose between a detail view and small, medium or large icons.' },
    { t: 'Proxy, 3D Warehouse and cloud', d: 'For objects created with robo proxy manager it also shows the proxy. A button opens 3D Warehouse to download models into the library, and cloud backup saves the list in a OneDrive or Google Drive folder: the password never passes through the plugin.' },
    { t: 'Files from newer versions', d: 'If a component was saved with a newer SketchUp than yours, it is inserted the way File › Import does (SketchUp warns you) instead of failing or loading only part of it. Empty files (0 bytes) are no longer listed.' },
    { t: 'Faster Refresh and previews', d: 'The scan walks each folder only once and, for many files, the preview is read straight from the start of the .skp, without opening it.' }
  ],
  pros: ['Duplicates, measures and similar objects', 'Real previews, not just file names', 'One-click insertion', 'Tags, favourites and search', 'Files on disk are never touched'],
  solves: [
    { p: 'Finding a component among hundreds of files forces you to open them one by one.', s: 'The previews and filters show it right away.' },
    { p: 'Libraries scattered across many folders are hard to keep tidy.', s: 'One panel collects them all, each with its own list.' }
  ],
  specs: [['Menu', 'Robo Tool › robo library explorer'], ['Toolbar', '1 button'], ['Files', '.skp (components) and .skm (materials)'], ['Safety', 'Only deletes files inside library folders, after confirmation']]
};
I18N_PLUGINS.de.library_explorer = {
  tagline: 'Durchsuchen Sie Ihre Bibliotheken mit echten Vorschauen und fügen Sie mit einem Klick ein.',
  simple: 'Geben Sie die Ordner an, in denen Sie Komponenten und Materialien aufbewahren: Robo zeigt sie mit Vorschauen, nach Ordner sortiert, mit Tags und Favoriten. Ein Klick und das Objekt gelangt ins Modell.',
  steps: ['Drücken Sie "Ordner" und wählen Sie den Bibliotheksordner.', 'Durchsuchen Sie die Vorschauen, filtern Sie nach Tag oder suchen Sie nach Namen.', 'Klicken Sie eine Komponente zum Einfügen, ein Material zum Anwenden auf die Auswahl.'],
  how: [
    { t: 'Eine Liste pro Ordner', d: 'Jeder hinzugefügte Ordner wird zu einem eigenen Thema, mit seinen Unterordnern. Sie können auch den angezeigten Namen eines Ordners ändern (Rechtsklick › Namen bearbeiten), ohne den Ordner auf der Festplatte zu berühren.' },
    { t: 'Echte Vorschauen', d: 'Das Bild einer .skp-Datei ist das, was SketchUp selbst in der Datei gespeichert hat; bei .skm-Materialien wird es durch kurzes Laden ins Modell gewonnen. Fehlende Vorschauen werden im Hintergrund erstellt.' },
    { t: 'Tags, Favoriten und Ansichten', d: 'Beschriften Sie Objekte mit Tags, markieren Sie Favoriten mit dem Herz, suchen Sie nach Namen und wählen Sie zwischen Detailansicht und kleinen, mittleren oder großen Symbolen.' },
    { t: 'Proxy, 3D Warehouse und Cloud', d: 'Für mit robo proxy manager erstellte Objekte wird auch der Proxy angezeigt. Eine Schaltfläche öffnet 3D Warehouse zum Herunterladen von Modellen in die Bibliothek, und das Cloud-Backup speichert die Liste in einem OneDrive- oder Google-Drive-Ordner: das Passwort läuft nie über das Plugin.' },
    { t: 'Dateien aus neueren Versionen', d: 'Wurde eine Komponente mit einem neueren SketchUp als deinem gespeichert, wird sie wie bei Datei › Importieren eingefügt (SketchUp warnt dich), statt zu scheitern oder nur teilweise zu laden. Leere Dateien (0 Byte) werden nicht mehr aufgelistet.' },
    { t: 'Schnelleres Aktualisieren und Vorschauen', d: 'Der Scan durchläuft jeden Ordner nur einmal, und bei vielen Dateien wird die Vorschau direkt vom Anfang der .skp gelesen, ohne sie zu öffnen.' }
  ],
  pros: ['Duplikate, Maße und ähnliche Objekte', 'Echte Vorschauen, nicht nur Dateinamen', 'Einfügen mit einem Klick', 'Tags, Favoriten und Suche', 'Dateien auf der Festplatte werden nie berührt'],
  solves: [
    { p: 'Eine Komponente unter Hunderten Dateien zu finden zwingt, sie einzeln zu öffnen.', s: 'Die Vorschauen und Filter zeigen sie sofort.' },
    { p: 'Über viele Ordner verstreute Bibliotheken sind schwer zu ordnen.', s: 'Ein einziges Panel sammelt sie alle, jede mit ihrer eigenen Liste.' }
  ],
  specs: [['Menü', 'Robo Tool › robo library explorer'], ['Symbolleiste', '1 Schaltfläche'], ['Dateien', '.skp (Komponenten) und .skm (Materialien)'], ['Sicherheit', 'Löscht nur Dateien innerhalb der Bibliotheksordner, nach Bestätigung']]
};
I18N_PLUGINS.fr.library_explorer = {
  tagline: 'Parcourez vos bibliothèques avec de vrais aperçus et insérez en un clic.',
  simple: 'Indiquez les dossiers où vous gardez composants et matériaux : Robo les montre avec des aperçus, triés par dossier, avec tags et favoris. Un clic et l\'objet entre dans le modèle.',
  steps: ['Appuyez sur « Dossier » et choisissez le dossier de votre bibliothèque.', 'Parcourez les aperçus, filtrez par tag ou cherchez par nom.', 'Cliquez sur un composant pour l\'insérer, un matériau pour l\'appliquer à la sélection.'],
  how: [
    { t: 'Une liste par dossier', d: 'Chaque dossier ajouté devient un sujet à part, avec ses sous-dossiers. Vous pouvez aussi renommer le nom affiché d\'un dossier (clic droit › Edit Name) sans toucher au dossier sur le disque.' },
    { t: 'Aperçus réels', d: 'L\'image d\'un fichier .skp est celle enregistrée par SketchUp lui-même dans le fichier ; pour les matériaux .skm, elle est obtenue en les chargeant un instant dans le modèle. Les aperçus manquants sont créés en arrière-plan.' },
    { t: 'Tags, favoris et vues', d: 'Étiquetez les objets avec des tags, marquez les favoris avec le cœur, cherchez par nom et choisissez entre vue détaillée et icônes petites, moyennes ou grandes.' },
    { t: 'Proxy, 3D Warehouse et cloud', d: 'Pour les objets créés avec robo proxy manager, le proxy est aussi affiché. Un bouton ouvre 3D Warehouse pour télécharger des modèles dans la bibliothèque, et la sauvegarde cloud enregistre la liste dans un dossier OneDrive ou Google Drive : le mot de passe ne passe jamais par le plugin.' },
    { t: 'Fichiers de versions plus récentes', d: 'Si un composant a été enregistré avec une version de SketchUp plus récente que la tienne, il est inséré comme avec Fichier › Importer (SketchUp t\'avertit) au lieu d\'échouer ou de n\'en charger qu\'une partie. Les fichiers vides (0 octet) ne sont plus listés.' },
    { t: 'Actualisation et aperçus plus rapides', d: 'L\'analyse ne parcourt chaque dossier qu\'une fois et, pour beaucoup de fichiers, l\'aperçu est lu directement au début du .skp, sans l\'ouvrir.' }
  ],
  pros: ['Doublons, mesures et objets semblables', 'De vrais aperçus, pas seulement des noms de fichiers', 'Insertion en un clic', 'Tags, favoris et recherche', 'Les fichiers sur le disque ne sont jamais touchés'],
  solves: [
    { p: 'Trouver un composant parmi des centaines de fichiers oblige à les ouvrir un par un.', s: 'Les aperçus et les filtres le montrent immédiatement.' },
    { p: 'Les bibliothèques dispersées dans de nombreux dossiers sont difficiles à ranger.', s: 'Un seul panneau les rassemble, chacune avec sa propre liste.' }
  ],
  specs: [['Menu', 'Robo Tool › robo library explorer'], ['Barre d\'outils', '1 bouton'], ['Fichiers', '.skp (composants) et .skm (matériaux)'], ['Sécurité', 'Ne supprime que les fichiers dans les dossiers de bibliothèque, après confirmation']]
};
I18N_PLUGINS.es.library_explorer = {
  tagline: 'Explora tus bibliotecas con vistas previas reales e inserta con un clic.',
  simple: 'Indica las carpetas donde guardas componentes y materiales: Robo los muestra con vistas previas, ordenados por carpeta, con etiquetas y favoritos. Un clic y el objeto entra en el modelo.',
  steps: ['Pulsa "Carpeta" y elige la carpeta de tu biblioteca.', 'Explora las vistas previas, filtra por etiqueta o busca por nombre.', 'Haz clic en un componente para insertarlo, en un material para aplicarlo a la selección.'],
  how: [
    { t: 'Una lista por cada carpeta', d: 'Cada carpeta añadida se convierte en un tema propio, con sus subcarpetas. También puedes renombrar el nombre mostrado de una carpeta (clic derecho › Edit Name) sin tocar la carpeta en el disco.' },
    { t: 'Vistas previas reales', d: 'La imagen de un archivo .skp es la que el propio SketchUp guardó dentro del archivo; para los materiales .skm se obtiene cargándolos un instante en el modelo. Las vistas previas que faltan se generan en segundo plano.' },
    { t: 'Etiquetas, favoritos y vistas', d: 'Etiqueta objetos con tags, marca favoritos con el corazón, busca por nombre y elige entre vista de detalles e iconos pequeños, medianos o grandes.' },
    { t: 'Proxy, 3D Warehouse y nube', d: 'Para los objetos creados con robo proxy manager también muestra el proxy. Un botón abre 3D Warehouse para descargar modelos a la biblioteca, y la copia de seguridad en la nube guarda la lista en una carpeta de OneDrive o Google Drive: la contraseña nunca pasa por el plugin.' },
    { t: 'Archivos de versiones más recientes', d: 'Si un componente se guardó con un SketchUp más reciente que el tuyo, se inserta como con Archivo › Importar (SketchUp te avisa) en lugar de fallar o cargar solo una parte. Los archivos vacíos (0 bytes) ya no se listan.' },
    { t: 'Actualizar y vistas previas más rápidas', d: 'El análisis recorre cada carpeta una sola vez y, en muchos archivos, la vista previa se lee directamente del inicio del .skp, sin abrirlo.' }
  ],
  pros: ['Duplicados, medidas y objetos parecidos', 'Vistas previas reales, no solo nombres de archivo', 'Inserción con un clic', 'Etiquetas, favoritos y búsqueda', 'Los archivos del disco nunca se tocan'],
  solves: [
    { p: 'Encontrar un componente entre cientos de archivos obliga a abrirlos uno a uno.', s: 'Las vistas previas y los filtros lo muestran de inmediato.' },
    { p: 'Las bibliotecas dispersas en muchas carpetas son difíciles de mantener ordenadas.', s: 'Un solo panel las reúne, cada una con su propia lista.' }
  ],
  specs: [['Menú', 'Robo Tool › robo library explorer'], ['Barra de herramientas', '1 botón'], ['Archivos', '.skp (componentes) y .skm (materiales)'], ['Seguridad', 'Solo elimina archivos dentro de las carpetas de biblioteca, tras confirmación']]
};

/* ----------------------------------------------------------------- PROXY */
I18N_PLUGINS.en.proxy_manager = {
  tagline: 'Replace heavy objects with lightweight proxies.',
  simple: 'Detailed trees, furniture and people make the model painfully slow. With Robo you replace them with lightweight "placeholders" and get them back identical when you need them, with a right-click.',
  steps: ['Select the heavy objects and choose the proxy type.', 'Robo saves the original to an external file and puts the proxy in its place.', 'Manage or restore originals from Proxy Manager or with a right-click.'],
  how: [
    { t: 'Two proxy types', d: 'The Bounding Box proxy is the lightest; the Low Resolution proxy keeps a simplified version of the real shape.' },
    { t: 'Original kept safe', d: 'The original geometry is saved as a .skp file in the Robo_ProxyAssets folder, along with the information needed to find it again. The model gets lighter without losing anything.' },
    { t: 'Restore and relink', d: 'With "Restore Proxy" you go back to the original object. If you move the files, the Manager flags proxies as ok / missing / damaged and relinks them.' },
    { t: 'Control panel', d: 'The Manager lists every proxy in the model. In the settings you can choose, among other things, whether to delete the external file after restoring.' }
  ],
  pros: ['Smooth viewport even in huge scenes', 'Much lighter model files', 'Originals stay recoverable', 'A list and control of every proxy'],
  solves: [
    { p: 'Scenes with detailed vegetation and furniture are impossible to orbit.', s: 'Light proxies keep the view smooth; originals return for rendering.' },
    { p: 'Deleting objects to lighten the file loses your work.', s: 'The original is saved to disk and restorable at any time.' }
  ],
  specs: [['Windows', 'Manager, Settings, Low Resolution, Guide'], ['Menu', 'Robo Tool › robo proxy manager (6 entries)'], ['Toolbar', '6 buttons'], ['Asset folder', 'Robo_ProxyAssets']]
};
I18N_PLUGINS.de.proxy_manager = {
  tagline: 'Ersetzt schwere Objekte durch leichte Proxys.',
  simple: 'Detaillierte Bäume, Möbel und Personen machen das Modell sehr langsam. Mit Robo ersetzen Sie sie durch leichte "Platzhalter" und finden sie bei Bedarf identisch wieder, per Rechtsklick.',
  steps: ['Wählen Sie die schweren Objekte aus und wählen Sie den Proxy-Typ.', 'Robo speichert das Original in einer externen Datei und setzt den Proxy an seine Stelle.', 'Verwalten oder stellen Sie Originale über den Proxy Manager oder per Rechtsklick wieder her.'],
  how: [
    { t: 'Zwei Proxy-Typen', d: 'Der Bounding-Box-Proxy ist der leichteste; der Low-Resolution-Proxy behält eine vereinfachte Version der echten Form.' },
    { t: 'Original in Sicherheit', d: 'Die Originalgeometrie wird als .skp-Datei im Ordner Robo_ProxyAssets gespeichert, zusammen mit den Informationen, um sie wiederzufinden. Das Modell wird leichter, ohne etwas zu verlieren.' },
    { t: 'Wiederherstellen und neu verknüpfen', d: 'Mit "Restore Proxy" kehren Sie zum Originalobjekt zurück. Verschieben Sie Dateien, meldet der Manager Proxys als ok / fehlend / beschädigt und verknüpft sie neu.' },
    { t: 'Kontrollpanel', d: 'Der Manager listet alle Proxys des Modells auf. In den Einstellungen wählen Sie unter anderem, ob die externe Datei nach der Wiederherstellung gelöscht werden soll.' }
  ],
  pros: ['Flüssiger Viewport auch bei riesigen Szenen', 'Deutlich leichtere Modelldateien', 'Originale bleiben wiederherstellbar', 'Liste und Kontrolle aller Proxys'],
  solves: [
    { p: 'Szenen mit detaillierter Vegetation und Möbeln lassen sich unmöglich orbiten.', s: 'Leichte Proxys machen die Ansicht flüssig; Originale kommen fürs Rendering zurück.' },
    { p: 'Objekte zu löschen, um die Datei zu erleichtern, kostet Arbeit.', s: 'Das Original ist auf der Festplatte gespeichert und jederzeit wiederherstellbar.' }
  ],
  specs: [['Fenster', 'Manager, Einstellungen, Low Resolution, Anleitung'], ['Menü', 'Robo Tool › robo proxy manager (6 Einträge)'], ['Symbolleiste', '6 Schaltflächen'], ['Asset-Ordner', 'Robo_ProxyAssets']]
};
I18N_PLUGINS.fr.proxy_manager = {
  tagline: 'Remplace les objets lourds par des proxys légers.',
  simple: 'Arbres, meubles et personnages détaillés rendent le modèle très lent. Avec Robo, vous les remplacez par des « marque-emplacements » légers et les retrouvez identiques quand il le faut, d\'un clic droit.',
  steps: ['Sélectionnez les objets lourds et choisissez le type de proxy.', 'Robo enregistre l\'original dans un fichier externe et met le proxy à sa place.', 'Gérez ou restaurez les originaux depuis Proxy Manager ou par clic droit.'],
  how: [
    { t: 'Deux types de proxy', d: 'Le proxy Bounding Box est le plus léger ; le proxy Low Resolution conserve une version simplifiée de la forme réelle.' },
    { t: 'Original en sécurité', d: 'La géométrie d\'origine est enregistrée en fichier .skp dans le dossier Robo_ProxyAssets, avec les informations pour la retrouver. Le modèle s\'allège sans rien perdre.' },
    { t: 'Restauration et reconnexion', d: 'Avec « Restore Proxy » vous revenez à l\'objet d\'origine. Si vous déplacez les fichiers, le Manager signale les proxys ok / manquant / endommagé et les reconnecte.' },
    { t: 'Panneau de contrôle', d: 'Le Manager liste tous les proxys du modèle. Dans les paramètres, vous choisissez entre autres si le fichier externe doit être supprimé après restauration.' }
  ],
  pros: ['Vue fluide même dans d\'énormes scènes', 'Fichiers de modèle bien plus légers', 'Les originaux restent récupérables', 'Liste et contrôle de tous les proxys'],
  solves: [
    { p: 'Les scènes avec végétation et mobilier détaillés sont impossibles à faire pivoter.', s: 'Les proxys légers rendent la vue fluide ; les originaux reviennent pour le rendu.' },
    { p: 'Supprimer des objets pour alléger fait perdre le travail.', s: 'L\'original est enregistré sur disque et restaurable à tout moment.' }
  ],
  specs: [['Fenêtres', 'Manager, Paramètres, Low Resolution, Guide'], ['Menu', 'Robo Tool › robo proxy manager (6 entrées)'], ['Barre d\'outils', '6 boutons'], ['Dossier assets', 'Robo_ProxyAssets']]
};
I18N_PLUGINS.es.proxy_manager = {
  tagline: 'Sustituye los objetos pesados por proxies ligeros.',
  simple: 'Árboles, muebles y personas detallados hacen el modelo lentísimo. Con Robo los sustituyes por "marcadores" ligeros y los recuperas idénticos cuando los necesitas, con un clic derecho.',
  steps: ['Selecciona los objetos pesados y elige el tipo de proxy.', 'Robo guarda el original en un archivo externo y pone el proxy en su lugar.', 'Gestiona o restaura los originales desde Proxy Manager o con clic derecho.'],
  how: [
    { t: 'Dos tipos de proxy', d: 'El proxy de caja (Bounding Box) es el más ligero; el proxy Low Resolution mantiene una versión simplificada de la forma real.' },
    { t: 'Original a salvo', d: 'La geometría original se guarda como archivo .skp en la carpeta Robo_ProxyAssets, junto con la información para encontrarla. El modelo se aligera sin perder nada.' },
    { t: 'Restauración y reconexión', d: 'Con "Restore Proxy" vuelves al objeto original. Si mueves los archivos, el Manager marca los proxies como ok / ausente / dañado y los reconecta.' },
    { t: 'Panel de control', d: 'El Manager lista todos los proxies del modelo. En los ajustes eliges, entre otras cosas, si eliminar el archivo externo tras restaurar.' }
  ],
  pros: ['Viewport fluido incluso en escenas enormes', 'Archivos de modelo mucho más ligeros', 'Los originales siguen siendo recuperables', 'Lista y control de todos los proxies'],
  solves: [
    { p: 'Escenas con vegetación y mobiliario detallados son imposibles de orbitar.', s: 'Los proxies ligeros hacen la vista fluida; los originales vuelven para el render.' },
    { p: 'Eliminar objetos para aligerar hace perder el trabajo.', s: 'El original se guarda en disco y es restaurable en cualquier momento.' }
  ],
  specs: [['Ventanas', 'Manager, Ajustes, Low Resolution, Guía'], ['Menú', 'Robo Tool › robo proxy manager (6 entradas)'], ['Barra de herramientas', '6 botones'], ['Carpeta assets', 'Robo_ProxyAssets']]
};

/* ----------------------------------------------------------------- SCALE */
I18N_PLUGINS.en.scale_definition = {
  tagline: 'Bakes the scale into the geometry and resets it to 1.0.',
  simple: 'If you\'ve enlarged or shrunk a component, SketchUp remembers that "scale factor" separately. Robo bakes it into the geometry and resets the scale to 1.0: dimensions and materials become correct for rendering.',
  steps: ['Select one or more groups or components.', 'Open robo scale definition and choose the mode.', 'Click Apply: read the operation summary.'],
  how: [
    { t: 'Scale "baked" into the geometry', d: 'Each instance\'s visual scale (even non-uniform) is applied to the definition\'s points and the transform is reset to 1.0. Instances are made unique first, so other copies are not touched.' },
    { t: 'Three modes', d: 'Scale only; Scale + Tri-Planar World (textures reprojected in global coordinates); Scale + Tri-Planar Fit (local coordinates, texture follows the object).' },
    { t: 'Nested objects', d: 'Nested elements are processed from innermost to outermost, so every level is fixed only once.' },
    { t: 'Special cases handled', d: 'Dynamic components, locked objects, and mirrored or deformed references are left unchanged: they are listed at the end of the operation with the reason.' }
  ],
  pros: ['Batch over the whole selection', 'Correct materials thanks to tri-planar', 'Doesn\'t touch other copies of the definition', 'Lists what it skips and why'],
  solves: [
    { p: 'Scaled components can give wrong textures and dimensions in render.', s: 'With scale 1.0 and correct geometry the result is predictable.' },
    { p: 'The native "Reset Scale" is limited and doesn\'t handle textures.', s: 'Robo works in bulk and reprojects textures if you ask.' }
  ],
  specs: [['Window', '340 × 490px (guide 360 × 620)'], ['Menu', 'Robo Tool › robo scale definition'], ['Tolerance', '0.0001'], ['Undo', 'A single Ctrl+Z']]
};
I18N_PLUGINS.de.scale_definition = {
  tagline: 'Brennt die Skalierung in die Geometrie ein und setzt sie auf 1,0 zurück.',
  simple: 'Wenn Sie eine Komponente vergrößert oder verkleinert haben, merkt sich SketchUp diesen "Skalierungsfaktor" separat. Robo brennt ihn in die Geometrie ein und setzt die Skalierung auf 1,0 zurück: Abmessungen und Materialien werden für das Rendering korrekt.',
  steps: ['Wählen Sie eine oder mehrere Gruppen oder Komponenten aus.', 'Öffnen Sie robo scale definition und wählen Sie den Modus.', 'Klicken Sie auf Anwenden: lesen Sie die Zusammenfassung des Vorgangs.'],
  how: [
    { t: 'Skalierung in die Geometrie "eingebrannt"', d: 'Die visuelle Skalierung jeder Instanz (auch ungleichmäßig) wird auf die Punkte der Definition angewendet, und die Transformation wird auf 1,0 zurückgesetzt. Instanzen werden zuerst eindeutig gemacht, sodass andere Kopien nicht berührt werden.' },
    { t: 'Drei Modi', d: 'Nur Skalierung; Skalierung + Tri-Planar World (Texturen in globalen Koordinaten neu projiziert); Skalierung + Tri-Planar Fit (lokale Koordinaten, Textur folgt dem Objekt).' },
    { t: 'Verschachtelte Objekte', d: 'Verschachtelte Elemente werden von innen nach außen verarbeitet, sodass jede Ebene nur einmal korrigiert wird.' },
    { t: 'Sonderfälle behandelt', d: 'Dynamische Komponenten, gesperrte Objekte sowie gespiegelte oder verformte Referenzen werden nicht verändert: sie werden am Ende des Vorgangs mit Begründung aufgelistet.' }
  ],
  pros: ['Stapelverarbeitung über die gesamte Auswahl', 'Korrekte Materialien dank Tri-Planar', 'Berührt keine anderen Kopien der Definition', 'Listet auf, was übersprungen wird und warum'],
  solves: [
    { p: 'Skalierte Komponenten können im Rendering falsche Texturen und Maße ergeben.', s: 'Mit Skalierung 1,0 und korrekter Geometrie ist das Ergebnis vorhersehbar.' },
    { p: 'Das native "Reset Scale" ist begrenzt und behandelt keine Texturen.', s: 'Robo arbeitet im Stapel und projiziert Texturen neu, wenn Sie es wünschen.' }
  ],
  specs: [['Fenster', '340 × 490px (Anleitung 360 × 620)'], ['Menü', 'Robo Tool › robo scale definition'], ['Toleranz', '0,0001'], ['Rückgängig', 'Ein einziges Strg+Z']]
};
I18N_PLUGINS.fr.scale_definition = {
  tagline: 'Fige l\'échelle dans la géométrie et la remet à 1,0.',
  simple: 'Si vous avez agrandi ou réduit un composant, SketchUp mémorise ce « facteur d\'échelle » à part. Robo l\'incorpore dans la géométrie et remet l\'échelle à 1,0 : dimensions et matériaux deviennent corrects pour le rendu.',
  steps: ['Sélectionnez un ou plusieurs groupes ou composants.', 'Ouvrez robo scale definition et choisissez le mode.', 'Cliquez sur Appliquer : lisez le résumé de l\'opération.'],
  how: [
    { t: 'Échelle « figée » dans la géométrie', d: 'L\'échelle visuelle de chaque instance (même non uniforme) est appliquée aux points de la définition et la transformation est ramenée à 1,0. Les instances sont d\'abord rendues uniques, afin que les autres copies ne soient pas touchées.' },
    { t: 'Trois modes', d: 'Échelle seule ; Échelle + Tri-Planar World (textures reprojetées en coordonnées globales) ; Échelle + Tri-Planar Fit (coordonnées locales, la texture suit l\'objet).' },
    { t: 'Objets imbriqués', d: 'Les éléments imbriqués sont traités du plus interne au plus externe, afin que chaque niveau soit corrigé une seule fois.' },
    { t: 'Cas particuliers gérés', d: 'Les composants dynamiques, les objets verrouillés et les références en miroir ou déformées ne sont pas modifiés : ils sont listés à la fin de l\'opération avec la raison.' }
  ],
  pros: ['Traitement par lot sur toute la sélection', 'Matériaux corrects grâce au tri-planaire', 'Ne touche pas les autres copies de la définition', 'Liste ce qui est ignoré et pourquoi'],
  solves: [
    { p: 'Des composants mis à l\'échelle peuvent donner des textures et dimensions erronées au rendu.', s: 'Avec une échelle de 1,0 et une géométrie correcte, le résultat est prévisible.' },
    { p: 'Le « Reset Scale » natif est limité et ne gère pas les textures.', s: 'Robo travaille en bloc et reprojette les textures si vous le demandez.' }
  ],
  specs: [['Fenêtre', '340 × 490px (guide 360 × 620)'], ['Menu', 'Robo Tool › robo scale definition'], ['Tolérance', '0,0001'], ['Annulation', 'Un seul Ctrl+Z']]
};
I18N_PLUGINS.es.scale_definition = {
  tagline: 'Fija la escala en la geometría y la devuelve a 1.0.',
  simple: 'Si has ampliado o reducido un componente, SketchUp recuerda ese "factor de escala" aparte. Robo lo incorpora a la geometría y devuelve la escala a 1.0: dimensiones y materiales quedan correctos para el renderizado.',
  steps: ['Selecciona uno o varios grupos o componentes.', 'Abre robo scale definition y elige el modo.', 'Haz clic en Aplicar: lee el resumen de la operación.'],
  how: [
    { t: 'Escala "cocida" en la geometría', d: 'La escala visual de cada instancia (incluso no uniforme) se aplica a los puntos de la definición y la transformación vuelve a 1.0. Las instancias se hacen únicas antes, así las demás copias no se tocan.' },
    { t: 'Tres modos', d: 'Solo escala; Escala + Tri-Planar World (texturas reproyectadas en coordenadas globales); Escala + Tri-Planar Fit (coordenadas locales, la textura sigue al objeto).' },
    { t: 'Objetos anidados', d: 'Los elementos anidados se procesan del más interno al más externo, así cada nivel se corrige una sola vez.' },
    { t: 'Casos especiales gestionados', d: 'Componentes dinámicos, objetos bloqueados y referencias reflejadas o deformadas no se modifican: se listan al final de la operación con el motivo.' }
  ],
  pros: ['Procesamiento por lotes de toda la selección', 'Materiales correctos gracias al tri-planar', 'No toca las demás copias de la definición', 'Lista qué se omite y por qué'],
  solves: [
    { p: 'Los componentes escalados pueden dar texturas y dimensiones erróneas en el render.', s: 'Con escala 1.0 y geometría correcta el resultado es predecible.' },
    { p: 'El "Reset Scale" nativo es limitado y no gestiona las texturas.', s: 'Robo trabaja en bloque y reproyecta las texturas si lo pides.' }
  ],
  specs: [['Ventana', '340 × 490px (guía 360 × 620)'], ['Menú', 'Robo Tool › robo scale definition'], ['Tolerancia', '0.0001'], ['Deshacer', 'Un solo Ctrl+Z']]
};

/* --------------------------------------------------------------- SECTION */
I18N_PLUGINS.en.section = {
  tagline: 'Every section plane in a single panel.',
  simple: 'In complex models section planes are scattered inside groups and components. Robo finds them all, lists them and lets you activate, rename, move and link them to scenes.',
  steps: ['Open the robo section panel: the list of every plane appears.', 'Activate, rename or select a plane from the list.', 'Save the state to scenes, or isolate objects in a sectionable group.'],
  how: [
    { t: 'Recursive scan', d: 'Robo walks the model, groups and nested components and collects every section plane with its name, context and active state.' },
    { t: 'Two-way selection', d: 'Select a row and the plane selects in the model, and vice versa.' },
    { t: 'Move and isolate', d: 'Move planes into another context keeping position and orientation, or wrap the selection in a sectionable group.' },
    { t: 'Scene synchronization', d: 'The planes\' state is saved into scenes, copied between scenes, or applied to all, so every view has its own section.' }
  ],
  pros: ['Overview of every plane', 'Manage without entering groups', 'Sections linked to scenes', 'One-click isolation'],
  solves: [
    { p: 'Finding a section plane inside nested groups is a treasure hunt.', s: 'The scan lists them all, with their context.' },
    { p: 'Repeating the same section across several scenes is tedious.', s: 'You copy or apply the state to all scenes.' }
  ],
  specs: [['Window', 'Control panel + guide'], ['Menu', 'Robo Tool › robo section'], ['Toolbar', '2 buttons (manage, isolate)'], ['Undo', 'Undoable operations']]
};
I18N_PLUGINS.de.section = {
  tagline: 'Alle Schnittebenen in einem Panel.',
  simple: 'In komplexen Modellen sind Schnittebenen in Gruppen und Komponenten verstreut. Robo findet sie alle, zeigt sie in einer Liste und lässt Sie sie aktivieren, umbenennen, verschieben und mit Szenen verknüpfen.',
  steps: ['Öffnen Sie das robo section-Panel: die Liste aller Ebenen erscheint.', 'Aktivieren, benennen Sie um oder wählen Sie eine Ebene aus der Liste.', 'Speichern Sie den Zustand in Szenen, oder isolieren Sie Objekte in einer schneidbaren Gruppe.'],
  how: [
    { t: 'Rekursiver Scan', d: 'Robo durchläuft Modell, Gruppen und verschachtelte Komponenten und sammelt jede Schnittebene mit Name, Kontext und aktivem Zustand.' },
    { t: 'Beidseitige Auswahl', d: 'Wählen Sie eine Zeile aus, wird die Ebene im Modell ausgewählt, und umgekehrt.' },
    { t: 'Verschieben und isolieren', d: 'Verschieben Sie Ebenen in einen anderen Kontext unter Beibehaltung von Position und Ausrichtung, oder fassen Sie die Auswahl in einer schneidbaren Gruppe zusammen.' },
    { t: 'Synchronisierung mit Szenen', d: 'Der Zustand der Ebenen wird in Szenen gespeichert, zwischen Szenen kopiert oder auf alle angewendet, sodass jede Ansicht ihren eigenen Schnitt hat.' }
  ],
  pros: ['Überblick über alle Ebenen', 'Verwaltung ohne Gruppen zu öffnen', 'Schnitte mit Szenen verknüpft', 'Isolierung mit einem Klick'],
  solves: [
    { p: 'Eine Schnittebene in verschachtelten Gruppen zu finden ist eine Schatzsuche.', s: 'Der Scan listet sie alle auf, mit ihrem Kontext.' },
    { p: 'Denselben Schnitt in mehreren Szenen zu wiederholen ist mühsam.', s: 'Sie kopieren oder wenden den Zustand auf alle Szenen an.' }
  ],
  specs: [['Fenster', 'Kontrollpanel + Anleitung'], ['Menü', 'Robo Tool › robo section'], ['Symbolleiste', '2 Schaltflächen (Verwalten, Isolieren)'], ['Rückgängig', 'Rückgängig zu machende Vorgänge']]
};
I18N_PLUGINS.fr.section = {
  tagline: 'Tous les plans de coupe dans un seul panneau.',
  simple: 'Dans les modèles complexes, les plans de coupe sont dispersés dans des groupes et composants. Robo les trouve tous, les liste et vous permet de les activer, renommer, déplacer et lier aux scènes.',
  steps: ['Ouvrez le panneau robo section : la liste de tous les plans apparaît.', 'Activez, renommez ou sélectionnez un plan dans la liste.', 'Enregistrez l\'état dans les scènes, ou isolez les objets dans un groupe sécable.'],
  how: [
    { t: 'Analyse récursive', d: 'Robo parcourt le modèle, les groupes et composants imbriqués et rassemble chaque plan de coupe avec son nom, son contexte et son état actif.' },
    { t: 'Sélection bidirectionnelle', d: 'Vous sélectionnez une ligne et le plan se sélectionne dans le modèle, et inversement.' },
    { t: 'Déplacer et isoler', d: 'Déplacez les plans vers un autre contexte en conservant position et orientation, ou enveloppez la sélection dans un groupe sécable.' },
    { t: 'Synchronisation avec les scènes', d: 'L\'état des plans est enregistré dans les scènes, copié entre scènes ou appliqué à toutes, afin que chaque vue ait sa propre coupe.' }
  ],
  pros: ['Vue d\'ensemble de tous les plans', 'Gestion sans entrer dans les groupes', 'Sections liées aux scènes', 'Isolation en un clic'],
  solves: [
    { p: 'Trouver un plan de coupe dans des groupes imbriqués est une chasse au trésor.', s: 'L\'analyse les liste tous, avec leur contexte.' },
    { p: 'Répéter la même coupe dans plusieurs scènes est laborieux.', s: 'Vous copiez ou appliquez l\'état à toutes les scènes.' }
  ],
  specs: [['Fenêtre', 'Panneau de contrôle + guide'], ['Menu', 'Robo Tool › robo section'], ['Barre d\'outils', '2 boutons (gestion, isolation)'], ['Annulation', 'Opérations annulables']]
};
I18N_PLUGINS.es.section = {
  tagline: 'Todos los planos de sección en un solo panel.',
  simple: 'En modelos complejos los planos de sección están dispersos dentro de grupos y componentes. Robo los encuentra todos, los muestra en una lista y te permite activarlos, renombrarlos, moverlos y vincularlos a escenas.',
  steps: ['Abre el panel robo section: aparece la lista de todos los planos.', 'Activa, renombra o selecciona un plano de la lista.', 'Guarda el estado en las escenas, o aísla los objetos en un grupo seccionable.'],
  how: [
    { t: 'Escaneo recursivo', d: 'Robo recorre el modelo, grupos y componentes anidados y recopila cada plano de sección con su nombre, contexto y estado activo.' },
    { t: 'Selección bidireccional', d: 'Seleccionas una fila y el plano se selecciona en el modelo, y viceversa.' },
    { t: 'Mover y aislar', d: 'Mueves los planos a otro contexto manteniendo posición y orientación, o envuelves la selección en un grupo seccionable.' },
    { t: 'Sincronización con las escenas', d: 'El estado de los planos se guarda en las escenas, se copia entre escenas o se aplica a todas, así cada vista tiene su propia sección.' }
  ],
  pros: ['Panorama de todos los planos', 'Gestión sin entrar en los grupos', 'Secciones vinculadas a las escenas', 'Aislamiento en un clic'],
  solves: [
    { p: 'Encontrar un plano de sección dentro de grupos anidados es una búsqueda del tesoro.', s: 'El escaneo los lista todos, con su contexto.' },
    { p: 'Repetir la misma sección en varias escenas es laborioso.', s: 'Copias o aplicas el estado a todas las escenas.' }
  ],
  specs: [['Ventana', 'Panel de control + guía'], ['Menú', 'Robo Tool › robo section'], ['Barra de herramientas', '2 botones (gestión, aislar)'], ['Deshacer', 'Operaciones deshacibles']]
};

/* --------------------------------------------------------------- SPACING */
I18N_PLUGINS.en.spacing_tool = {
  tagline: 'Perfectly spaced copies along a line or a curve.',
  simple: 'Choose an object and a path (a line, an arc, even a closed curve): Robo places the copies at a regular distance along the path, like lamp posts along a street or chairs around a table.',
  steps: ['Select the object and the path (the lines).', 'Choose "Count" of copies or a fixed "Distance".', 'Adjust rotation and scale, watch the preview and confirm.'],
  how: [
    { t: 'Two ways to space', d: 'With "Count" you get N equally spaced copies; with "Distance" a fixed step (e.g. 100 cm). You can set a starting and ending offset.' },
    { t: 'Full paths', d: '"Full line" extends the selection to the whole chain of connected segments, even if the path is a closed loop.' },
    { t: 'Rotation and scale', d: 'Rotation and scale can be random or progressive (growing or shrinking gradually along the path). You can choose the insertion axis and keep upright relative to the world.' },
    { t: 'Lightweight preview', d: 'The preview shows the objects\' outlines and direction arrows; to stay fast it automatically caps how many copies are drawn.' }
  ],
  pros: ['Non-destructive: editable afterwards', 'Regular, repeatable spacing', 'Works on closed curves and loops', 'Progressive rotation and scale', 'Non-modal window, always at hand'],
  solves: [
    { p: 'Copying and placing objects by hand along a curve gives irregular distances.', s: 'Robo computes the points along the path precisely.' },
    { p: 'Changing the number of copies means starting over.', s: 'Select the group, change the number or the path and the copies update, even days later.' }
  ],
  specs: [['Window', '500 × 640px, non-modal'], ['Menu', 'Robo Tool › robo spacing tool'], ['Mode', 'Count / Distance'], ['Undo', 'A single Ctrl+Z'], ['Editable', 'Non-destructive: the distribution can be reopened and changed later']]
};
I18N_PLUGINS.de.spacing_tool = {
  tagline: 'Perfekt verteilte Kopien entlang einer Linie oder Kurve.',
  simple: 'Wählen Sie ein Objekt und einen Pfad (eine Linie, einen Bogen, auch eine geschlossene Kurve): Robo setzt die Kopien in regelmäßigem Abstand entlang des Pfads, wie Laternenpfähle entlang einer Straße oder Stühle um einen Tisch.',
  steps: ['Wählen Sie das Objekt und den Pfad (die Linien) aus.', 'Wählen Sie "Anzahl" der Kopien oder eine feste "Distanz".', 'Stellen Sie Drehung und Skalierung ein, betrachten Sie die Vorschau und bestätigen Sie.'],
  how: [
    { t: 'Zwei Arten der Verteilung', d: 'Mit "Anzahl" erhalten Sie N gleichmäßig verteilte Kopien; mit "Distanz" einen festen Abstand (z. B. 100 cm). Sie können einen Anfangs- und Endversatz einstellen.' },
    { t: 'Vollständige Pfade', d: '"Ganze Linie" erweitert die Auswahl auf die gesamte Kette verbundener Segmente, auch wenn der Pfad eine geschlossene Schleife ist.' },
    { t: 'Drehung und Skalierung', d: 'Drehung und Skalierung können zufällig oder progressiv sein (allmählich zu- oder abnehmend entlang des Pfads). Sie können die Einfügeachse wählen und senkrecht zur Welt bleiben.' },
    { t: 'Leichte Vorschau', d: 'Die Vorschau zeigt die Umrisse der Objekte und Richtungspfeile; um schnell zu bleiben, begrenzt sie automatisch, wie viele Kopien gezeichnet werden.' }
  ],
  pros: ['Nicht destruktiv: nachträglich bearbeitbar', 'Regelmäßiger, wiederholbarer Abstand', 'Funktioniert auf geschlossenen Kurven und Schleifen', 'Progressive Drehung und Skalierung', 'Nicht-modales Fenster, immer griffbereit'],
  solves: [
    { p: 'Objekte von Hand entlang einer Kurve zu kopieren und zu platzieren ergibt unregelmäßige Abstände.', s: 'Robo berechnet die Punkte entlang des Pfads präzise.' },
    { p: 'Die Anzahl der Kopien zu ändern bedeutet, alles neu zu machen.', s: 'Gruppe wählen, Anzahl oder Pfad ändern, und die Kopien aktualisieren sich, auch Tage später.' }
  ],
  specs: [['Fenster', '500 × 640px, nicht modal'], ['Menü', 'Robo Tool › robo spacing tool'], ['Modus', 'Anzahl / Distanz'], ['Rückgängig', 'Ein einziges Strg+Z'], ['Änderbar', 'Zerstörungsfrei: die Verteilung lässt sich später wieder öffnen und ändern']]
};
I18N_PLUGINS.fr.spacing_tool = {
  tagline: 'Copies parfaitement espacées le long d\'une ligne ou d\'une courbe.',
  simple: 'Choisissez un objet et un chemin (une ligne, un arc, même une courbe fermée) : Robo place les copies à distance régulière le long du chemin, comme des lampadaires le long d\'une rue ou des chaises autour d\'une table.',
  steps: ['Sélectionnez l\'objet et le chemin (les lignes).', 'Choisissez « Nombre » de copies ou une « Distance » fixe.', 'Réglez rotation et échelle, regardez l\'aperçu et confirmez.'],
  how: [
    { t: 'Deux façons d\'espacer', d: 'Avec « Nombre » vous obtenez N copies équidistantes ; avec « Distance » un pas fixe (par exemple 100 cm). Vous pouvez définir un décalage initial et final.' },
    { t: 'Chemins complets', d: '« Ligne entière » étend la sélection à toute la chaîne de segments connectés, même si le chemin forme une boucle fermée.' },
    { t: 'Rotation et échelle', d: 'Rotation et échelle peuvent être aléatoires ou progressives (croissantes ou décroissantes graduellement le long du chemin). Vous pouvez choisir l\'axe d\'insertion et garder la verticale par rapport au monde.' },
    { t: 'Aperçu léger', d: 'L\'aperçu montre les contours des objets et des flèches de direction ; pour rester rapide, il limite automatiquement le nombre de copies dessinées.' }
  ],
  pros: ['Non destructif : modifiable après coup', 'Espacement régulier et reproductible', 'Fonctionne sur courbes et boucles fermées', 'Rotation et échelle progressives', 'Fenêtre non modale, toujours à portée'],
  solves: [
    { p: 'Copier et positionner des objets à la main le long d\'une courbe donne des distances irrégulières.', s: 'Robo calcule les points le long du chemin avec précision.' },
    { p: 'Changer le nombre de copies signifie tout refaire.', s: 'Sélectionnez le groupe, changez le nombre ou le chemin et les copies se mettent à jour, même des jours après.' }
  ],
  specs: [['Fenêtre', '500 × 640px, non modale'], ['Menu', 'Robo Tool › robo spacing tool'], ['Mode', 'Nombre / Distance'], ['Annulation', 'Un seul Ctrl+Z'], ['Modifiable', 'Non destructif : la distribution peut être rouverte et modifiée plus tard']]
};
I18N_PLUGINS.es.spacing_tool = {
  tagline: 'Copias perfectamente espaciadas a lo largo de una línea o curva.',
  simple: 'Elige un objeto y un recorrido (una línea, un arco, incluso una curva cerrada): Robo coloca las copias a distancia regular a lo largo del recorrido, como farolas a lo largo de una calle o sillas alrededor de una mesa.',
  steps: ['Selecciona el objeto y el recorrido (las líneas).', 'Elige "Número" de copias o una "Distancia" fija.', 'Ajusta rotación y escala, mira la vista previa y confirma.'],
  how: [
    { t: 'Dos formas de espaciar', d: 'Con "Número" obtienes N copias equidistantes; con "Distancia" un paso fijo (por ejemplo 100 cm). Puedes fijar un desfase inicial y final.' },
    { t: 'Recorridos completos', d: '"Línea entera" extiende la selección a toda la cadena de segmentos conectados, incluso si el recorrido es un anillo cerrado.' },
    { t: 'Rotación y escala', d: 'Rotación y escala pueden ser aleatorias o progresivas (crecen o disminuyen gradualmente a lo largo del recorrido). Puedes elegir el eje de inserción y mantener la vertical respecto al mundo.' },
    { t: 'Vista previa ligera', d: 'La vista previa muestra los contornos de los objetos y flechas de dirección; para no ralentizar, limita automáticamente cuántas copias se dibujan.' }
  ],
  pros: ['No destructivo: editable después', 'Espaciado regular y repetible', 'Funciona en curvas y anillos cerrados', 'Rotación y escala progresivas', 'Ventana no modal, siempre a mano'],
  solves: [
    { p: 'Copiar y colocar objetos a mano a lo largo de una curva da distancias irregulares.', s: 'Robo calcula los puntos a lo largo del recorrido con precisión.' },
    { p: 'Cambiar el número de copias significa rehacerlo todo.', s: 'Seleccionas el grupo, cambias el número o la ruta y las copias se actualizan, incluso días después.' }
  ],
  specs: [['Ventana', '500 × 640px, no modal'], ['Menú', 'Robo Tool › robo spacing tool'], ['Modo', 'Número / Distancia'], ['Deshacer', 'Un solo Ctrl+Z'], ['Editable', 'No destructivo: la distribución se puede volver a abrir y cambiar después']]
};

/* ---------------------------------------------------------------- STANDARD */
I18N_PLUGINS.en.standard = {
  tagline: 'Everyday commands in one toolbar with Robo icons.',
  simple: 'New, Open, Save, Cut, Copy, Paste, Undo… SketchUp\'s most used commands gathered in a single toolbar, with clear icons in the Robo style.',
  steps: ['Turn on the "robo standard" toolbar from View › Toolbars.', 'Use the buttons instead of the menus.', 'The same commands are also under Extensions › Robo Tool › robo standard.'],
  how: [
    { t: 'Native commands', d: 'New, Open, Cut, Copy and Paste call SketchUp\'s own actions; Save and Save As use the standard dialogs.' },
    { t: 'Paste in place', d: 'Pastes objects exactly at their original position, on Windows and macOS, in a single undoable operation. It works with what you copied or cut with the Copy and Cut buttons of this toolbar (not with SketchUp’s Ctrl+C), in the same file: useful to put objects into a group or take them out without losing their position.' },
    { t: 'Delete selection', d: 'Deletes the selected objects in one step, undoable with a Ctrl+Z.' },
    { t: 'Grouped by use', d: 'Buttons are split into groups (File, Clipboard, Edit), and the status bar shows the usual shortcut.' }
  ],
  pros: ['Every basic command one click away', 'Icons consistent with the rest of Robo Tools', 'Paste in place included', 'Menu entries too, with icons'],
  solves: [
    { p: 'Basic commands are scattered across different menus and toolbars.', s: 'One toolbar with everything you need.' },
    { p: 'Pasting at the original position means digging through menus.', s: 'A dedicated button.' }
  ],
  specs: [['Menu', 'Robo Tool › robo standard (11 entries)'], ['Toolbar', '11 buttons in 4 groups'], ['Commands', 'New, Open, Save, Save As, Cut, Copy, Paste, Paste in Place, Delete, Undo, Redo'], ['Undo', 'A single Ctrl+Z per action']]
};
I18N_PLUGINS.de.standard = {
  tagline: 'Alltägliche Befehle in einer Symbolleiste mit Robo-Icons.',
  simple: 'Neu, Öffnen, Speichern, Ausschneiden, Kopieren, Einfügen, Rückgängig… die meistgenutzten SketchUp-Befehle in einer einzigen Symbolleiste, mit klaren Icons im Robo-Stil.',
  steps: ['Aktivieren Sie die Symbolleiste "robo standard" über Ansicht › Symbolleisten.', 'Nutzen Sie die Schaltflächen statt der Menüs.', 'Dieselben Befehle finden Sie auch unter Erweiterungen › Robo Tool › robo standard.'],
  how: [
    { t: 'Native Befehle', d: 'Neu, Öffnen, Ausschneiden, Kopieren und Einfügen rufen die SketchUp-eigenen Aktionen auf; Speichern und Speichern unter nutzen die Standarddialoge.' },
    { t: 'An Ort einfügen', d: 'Fügt Objekte genau an ihrer ursprünglichen Position ein, unter Windows und macOS, in einem einzigen rückgängig zu machenden Vorgang. Es funktioniert mit dem, was Sie mit den Schaltflächen Kopieren und Ausschneiden dieser Leiste kopiert oder ausgeschnitten haben (nicht mit Strg+C von SketchUp), in derselben Datei: nützlich, um Objekte in eine Gruppe zu bringen oder herauszuholen, ohne ihre Position zu verlieren.' },
    { t: 'Auswahl löschen', d: 'Löscht die ausgewählten Objekte in einem Schritt, rückgängig zu machen mit Strg+Z.' },
    { t: 'Nach Nutzung gruppiert', d: 'Die Schaltflächen sind in Gruppen unterteilt (Datei, Zwischenablage, Bearbeiten), und in der Statusleiste erscheint die übliche Tastenkombination.' }
  ],
  pros: ['Alle Grundbefehle griffbereit', 'Icons passend zum restlichen Robo Tools', 'An Ort einfügen inklusive', 'Auch Menüeinträge, mit Icon'],
  solves: [
    { p: 'Grundbefehle sind über verschiedene Menüs und Leisten verstreut.', s: 'Eine einzige Leiste mit allem Nötigen.' },
    { p: 'An der Originalposition einzufügen erfordert die Suche in den Menüs.', s: 'Eine eigene Schaltfläche.' }
  ],
  specs: [['Menü', 'Robo Tool › robo standard (11 Einträge)'], ['Symbolleiste', '11 Schaltflächen in 4 Gruppen'], ['Befehle', 'Neu, Öffnen, Speichern, Speichern unter, Ausschneiden, Kopieren, Einfügen, An Ort einfügen, Löschen, Rückgängig, Wiederholen'], ['Rückgängig', 'Ein einziges Strg+Z pro Aktion']]
};
I18N_PLUGINS.fr.standard = {
  tagline: 'Les commandes quotidiennes dans une barre avec icônes Robo.',
  simple: 'Nouveau, Ouvrir, Enregistrer, Couper, Copier, Coller, Annuler… les commandes les plus utilisées de SketchUp réunies dans une seule barre, avec des icônes claires dans le style Robo.',
  steps: ['Activez la barre « robo standard » depuis Affichage › Barres d\'outils.', 'Utilisez les boutons à la place des menus.', 'Les mêmes commandes se trouvent aussi dans Extensions › Robo Tool › robo standard.'],
  how: [
    { t: 'Commandes natives', d: 'Nouveau, Ouvrir, Couper, Copier et Coller appellent les actions de SketchUp ; Enregistrer et Enregistrer sous utilisent les fenêtres standard.' },
    { t: 'Coller sur place', d: 'Colle les objets exactement à leur position d’origine, sous Windows comme sous macOS, en une seule opération annulable. Cela fonctionne avec ce que vous avez copié ou coupé avec les boutons Copier et Couper de cette barre (pas avec Ctrl+C de SketchUp), dans le même fichier : utile pour mettre des objets dans un groupe ou les en sortir sans perdre leur position.' },
    { t: 'Supprimer la sélection', d: 'Supprime les objets sélectionnés en une seule étape, annulable avec un Ctrl+Z.' },
    { t: 'Regroupées par usage', d: 'Les boutons sont répartis en groupes (Fichier, Presse-papiers, Édition), et la barre d\'état affiche le raccourci habituel.' }
  ],
  pros: ['Toutes les commandes de base à portée de clic', 'Icônes cohérentes avec le reste de Robo Tools', 'Coller sur place inclus', 'Entrées aussi dans le menu, avec icône'],
  solves: [
    { p: 'Les commandes de base sont dispersées entre différents menus et barres.', s: 'Une seule barre avec tout ce qu\'il faut.' },
    { p: 'Coller à la position d\'origine demande de chercher la commande dans les menus.', s: 'Un bouton dédié.' }
  ],
  specs: [['Menu', 'Robo Tool › robo standard (11 entrées)'], ['Barre d\'outils', '11 boutons en 4 groupes'], ['Commandes', 'Nouveau, Ouvrir, Enregistrer, Enregistrer sous, Couper, Copier, Coller, Coller sur place, Supprimer, Annuler, Rétablir'], ['Annulation', 'Un seul Ctrl+Z par action']]
};
I18N_PLUGINS.es.standard = {
  tagline: 'Los comandos de cada día en una barra con iconos Robo.',
  simple: 'Nuevo, Abrir, Guardar, Cortar, Copiar, Pegar, Deshacer… los comandos más usados de SketchUp reunidos en una sola barra, con iconos claros al estilo Robo.',
  steps: ['Activa la barra "robo standard" desde Ver › Barras de herramientas.', 'Usa los botones en lugar de los menús.', 'Los mismos comandos también están en Extensiones › Robo Tool › robo standard.'],
  how: [
    { t: 'Comandos nativos', d: 'Nuevo, Abrir, Cortar, Copiar y Pegar invocan las acciones de SketchUp; Guardar y Guardar como usan las ventanas estándar.' },
    { t: 'Pegar en su sitio', d: 'Pega los objetos exactamente en su posición original, en Windows y en macOS, en una única operación que se puede deshacer. Funciona con lo que copiaste o cortaste con los botones Copiar y Cortar de esta barra (no con Ctrl+C de SketchUp), en el mismo archivo: útil para meter objetos en un grupo o sacarlos sin perder su posición.' },
    { t: 'Eliminar la selección', d: 'Elimina los objetos seleccionados en un solo paso, deshacible con un Ctrl+Z.' },
    { t: 'Agrupados por uso', d: 'Los botones están divididos en grupos (Archivo, Portapapeles, Edición), y en la barra de estado aparece el atajo habitual.' }
  ],
  pros: ['Todos los comandos básicos a un clic', 'Iconos coherentes con el resto de Robo Tools', 'Pegar en su sitio incluido', 'También en el menú, con icono'],
  solves: [
    { p: 'Los comandos básicos están dispersos entre distintos menús y barras.', s: 'Una sola barra con todo lo necesario.' },
    { p: 'Pegar en la posición original obliga a buscar el comando en los menús.', s: 'Un botón dedicado.' }
  ],
  specs: [['Menú', 'Robo Tool › robo standard (11 entradas)'], ['Barra de herramientas', '11 botones en 4 grupos'], ['Comandos', 'Nuevo, Abrir, Guardar, Guardar como, Cortar, Copiar, Pegar, Pegar en su sitio, Eliminar, Deshacer, Rehacer'], ['Deshacer', 'Un solo Ctrl+Z por acción']]
};

/* ----------------------------------------------------------------- START */
I18N_PLUGINS.en.start = {
  tagline: 'Over 20 quick commands in a single toolbar.',
  simple: 'A toolbar with everyday operations: create groups and components, select, hide, delete guides and dimensions. Every button has its own icon and a keyboard shortcut. From Settings you can also enable or disable the individual buttons you want to see on the toolbar.',
  steps: ['Turn on the "robo start" toolbar from View › Toolbars.', 'Use the buttons or the keyboard shortcuts.', 'From Settings choose which buttons to show.'],
  how: [
    { t: 'Grouped commands', d: 'Groups and components, explode, selection (all, invert, deselect), visibility, guides and dimensions, zoom and find centre: every function is a button.' },
    { t: 'Customizable shortcuts', d: 'Every command has a shortcut; the Shortcut List shows them all, and you can change them in the code.' },
    { t: 'Toolbar tailored to you', d: 'From Settings, hide the buttons you don\'t use; the choice is remembered.' },
    { t: 'Safe operations', d: 'Every action on the model is a single operation, undoable with Ctrl+Z.' }
  ],
  pros: ['Everything one click away', 'Consistent shortcuts', 'Customizable toolbar', 'Built-in guide with the command list'],
  solves: [
    { p: 'Repetitive operations require menus and right-clicks every time.', s: 'One button, or one shortcut, for each.' },
    { p: 'Removing guides or dimensions scattered around the model is tedious.', s: 'One button removes them all.' }
  ],
  specs: [['Menu', 'Robo Tool › robo start (Shortcut List, Settings, Guide)'], ['Toolbar', 'robo start, customizable'], ['Guide', 'Window with the command list'], ['Undo', 'A single Ctrl+Z per action']]
};
I18N_PLUGINS.de.start = {
  tagline: 'Über 20 schnelle Befehle in einer Symbolleiste.',
  simple: 'Eine Symbolleiste mit den täglichen Aufgaben: Gruppen und Komponenten erstellen, auswählen, ausblenden, Hilfslinien und Maße löschen. Jede Schaltfläche hat ein eigenes Icon und eine Tastenkombination. In den Einstellungen können Sie außerdem die einzelnen Schaltflächen aktivieren oder deaktivieren, die in der Symbolleiste erscheinen sollen.',
  steps: ['Aktivieren Sie die Symbolleiste "robo start" über Ansicht › Symbolleisten.', 'Nutzen Sie die Schaltflächen oder die Tastenkombinationen.', 'Wählen Sie in den Einstellungen, welche Schaltflächen angezeigt werden.'],
  how: [
    { t: 'Gruppierte Befehle', d: 'Gruppen und Komponenten, Explodieren, Auswahl (alles, umkehren, aufheben), Sichtbarkeit, Hilfslinien und Maße, Zoom und Mittelpunktsuche: jede Funktion ist eine Schaltfläche.' },
    { t: 'Anpassbare Tastenkombinationen', d: 'Jeder Befehl hat eine Tastenkombination; die Shortcut List zeigt alle, und im Code können Sie sie ändern.' },
    { t: 'Maßgeschneiderte Leiste', d: 'In den Einstellungen blenden Sie nicht genutzte Schaltflächen aus; die Wahl wird gemerkt.' },
    { t: 'Sichere Vorgänge', d: 'Jede Aktion am Modell ist ein einziger, mit Strg+Z rückgängig zu machender Vorgang.' }
  ],
  pros: ['Alles griffbereit', 'Konsistente Tastenkombinationen', 'Anpassbare Symbolleiste', 'Integrierte Anleitung mit Befehlsliste'],
  solves: [
    { p: 'Wiederkehrende Vorgänge erfordern jedes Mal Menüs und Rechtsklicks.', s: 'Eine Schaltfläche oder eine Tastenkombination für jeden.' },
    { p: 'Im Modell verstreute Hilfslinien oder Maße zu entfernen ist mühsam.', s: 'Eine Schaltfläche entfernt sie alle.' }
  ],
  specs: [['Menü', 'Robo Tool › robo start (Shortcut List, Einstellungen, Anleitung)'], ['Symbolleiste', 'robo start, anpassbar'], ['Anleitung', 'Fenster mit Befehlsliste'], ['Rückgängig', 'Ein einziges Strg+Z pro Aktion']]
};
I18N_PLUGINS.fr.start = {
  tagline: 'Plus de 20 commandes rapides dans une seule barre.',
  simple: 'Une barre avec les opérations quotidiennes : créer des groupes et composants, sélectionner, masquer, supprimer les repères et cotes. Chaque bouton a sa propre icône et un raccourci clavier. Depuis Paramètres, vous pouvez aussi activer ou désactiver les boutons que vous souhaitez voir dans la barre.',
  steps: ['Activez la barre « robo start » depuis Affichage › Barres d\'outils.', 'Utilisez les boutons ou les raccourcis clavier.', 'Depuis Paramètres, choisissez quels boutons afficher.'],
  how: [
    { t: 'Commandes regroupées', d: 'Groupes et composants, exploser, sélection (tout, inverser, désélectionner), visibilité, repères et cotes, zoom et recherche du centre : chaque fonction est un bouton.' },
    { t: 'Raccourcis personnalisables', d: 'Chaque commande a un raccourci ; la Shortcut List les montre tous, et vous pouvez les modifier dans le code.' },
    { t: 'Barre sur mesure', d: 'Depuis Paramètres, masquez les boutons que vous n\'utilisez pas ; le choix est mémorisé.' },
    { t: 'Opérations sûres', d: 'Chaque action sur le modèle est une seule opération, annulable avec Ctrl+Z.' }
  ],
  pros: ['Tout à portée de clic', 'Raccourcis cohérents', 'Barre personnalisable', 'Guide intégré avec la liste des commandes'],
  solves: [
    { p: 'Les opérations répétitives demandent menus et clics droits à chaque fois.', s: 'Un bouton, ou un raccourci, pour chacune.' },
    { p: 'Supprimer les repères ou cotes dispersés dans le modèle est fastidieux.', s: 'Un bouton les supprime tous.' }
  ],
  specs: [['Menu', 'Robo Tool › robo start (Shortcut List, Paramètres, Guide)'], ['Barre d\'outils', 'robo start, personnalisable'], ['Guide', 'Fenêtre avec la liste des commandes'], ['Annulation', 'Un seul Ctrl+Z par action']]
};
I18N_PLUGINS.es.start = {
  tagline: 'Más de 20 comandos rápidos en una sola barra.',
  simple: 'Una barra con las operaciones de cada día: crea grupos y componentes, selecciona, oculta, borra guías y cotas. Cada botón tiene su icono y un atajo de teclado. Desde Ajustes también puedes activar o desactivar los botones que quieras ver en la barra.',
  steps: ['Activa la barra "robo start" desde Ver › Barras de herramientas.', 'Usa los botones o los atajos de teclado.', 'Desde Ajustes elige qué botones mostrar.'],
  how: [
    { t: 'Comandos agrupados', d: 'Grupos y componentes, explosionar, selección (todo, invertir, deseleccionar), visibilidad, guías y cotas, zoom y búsqueda de centro: cada función es un botón.' },
    { t: 'Atajos personalizables', d: 'Cada comando tiene un atajo; la Shortcut List los muestra todos, y en el código puedes cambiarlos.' },
    { t: 'Barra a tu medida', d: 'Desde Ajustes ocultas los botones que no usas; la elección se recuerda.' },
    { t: 'Operaciones seguras', d: 'Cada acción sobre el modelo es una sola operación, deshacible con Ctrl+Z.' }
  ],
  pros: ['Todo a un clic', 'Atajos coherentes', 'Barra personalizable', 'Guía integrada con la lista de comandos'],
  solves: [
    { p: 'Las operaciones repetitivas exigen menús y clic derecho cada vez.', s: 'Un botón, o un atajo, para cada una.' },
    { p: 'Eliminar guías o cotas dispersas por el modelo es tedioso.', s: 'Un botón las elimina todas.' }
  ],
  specs: [['Menú', 'Robo Tool › robo start (Shortcut List, Ajustes, Guía)'], ['Barra de herramientas', 'robo start, personalizable'], ['Guía', 'Ventana con la lista de comandos'], ['Deshacer', 'Un solo Ctrl+Z por acción']]
};

/* --------------------------------------------------------------- TANGENT */
I18N_PLUGINS.en.tangent = {
  tagline: 'The exact tangent between arcs, circles and segments.',
  simple: 'Click two circles (or a circle and a line) and the tool draws the line that touches each one exactly at one point. See the possibilities in preview and choose the one you need by moving the mouse.',
  steps: ['Activate robo tangent: hover the elements, they light up yellow.', 'Click the first (red) and the second element (blue).', 'Move the mouse to pick the green tangent and click to draw it.'],
  how: [
    { t: 'Analytical calculation', d: 'Tangents are computed geometrically, not by eye: for two circles there are up to four solutions (two external, two internal); for a circle and a segment, two per endpoint.' },
    { t: 'Candidates in preview', d: 'The one closest to the cursor is green; the others stay grey and dashed. A click confirms and the tool starts over.' },
    { t: 'Protection from impossible cases', d: 'If the two elements don\'t lie on the same plane, the pair is rejected instead of producing a wrong line.' },
    { t: 'Precision on demand', d: 'From Settings choose between "Exact" (mathematical point) and "Rounded" (the line touches the real vertex of the polygonal curve), useful with circles made of segments.' }
  ],
  pros: ['Exact tangents, no trial and error', 'See every solution before choosing', 'Rejects invalid cases', 'Modes that truly snap to the curve'],
  solves: [
    { p: 'Drawing a common tangent by hand isn\'t possible with SketchUp\'s inferences alone.', s: 'The tangent point is computed for you.' },
    { p: 'SketchUp\'s curves are polygons: an "exact" tangent may never actually touch the curve.', s: 'Rounded mode snaps to the nearest vertex, so the line really touches.' }
  ],
  specs: [['Menu', 'Robo Tool › robo tangent (+ Settings)'], ['Solutions', '2 – 4 candidates'], ['Precision', 'Exact / Rounded'], ['Undo', 'Esc cancels, Ctrl+Z removes the last line']]
};
I18N_PLUGINS.de.tangent = {
  tagline: 'Die exakte Tangente zwischen Bögen, Kreisen und Segmenten.',
  simple: 'Klicken Sie auf zwei Kreise (oder einen Kreis und eine Linie), und das Werkzeug zeichnet die Linie, die jeden davon exakt in einem Punkt berührt. Sehen Sie die Möglichkeiten in der Vorschau und wählen Sie die gewünschte durch Bewegen der Maus.',
  steps: ['Aktivieren Sie robo tangent: Fahren Sie über die Elemente, sie leuchten gelb.', 'Klicken Sie das erste (rot) und das zweite Element (blau).', 'Bewegen Sie die Maus, um die grüne Tangente zu wählen, und klicken Sie zum Zeichnen.'],
  how: [
    { t: 'Analytische Berechnung', d: 'Die Tangenten werden geometrisch berechnet, nicht nach Augenmaß: für zwei Kreise gibt es bis zu vier Lösungen (zwei äußere, zwei innere), für Kreis und Segment zwei pro Endpunkt.' },
    { t: 'Kandidaten in der Vorschau', d: 'Die dem Cursor nächste ist grün; die anderen bleiben grau und gestrichelt. Ein Klick bestätigt, und das Werkzeug beginnt von vorn.' },
    { t: 'Schutz vor unmöglichen Fällen', d: 'Liegen die beiden Elemente nicht in derselben Ebene, wird das Paar abgelehnt, statt eine falsche Linie zu erzeugen.' },
    { t: 'Präzision nach Wahl', d: 'In den Einstellungen wählen Sie zwischen "Exakt" (mathematischer Punkt) und "Gerundet" (die Linie berührt den echten Eckpunkt der Polygonkurve), nützlich bei aus Segmenten bestehenden Kreisen.' }
  ],
  pros: ['Exakte Tangenten, ohne Ausprobieren', 'Alle Lösungen vor der Wahl sichtbar', 'Lehnt ungültige Fälle ab', 'Modi, die wirklich an der Kurve einrasten'],
  solves: [
    { p: 'Eine gemeinsame Tangente von Hand zu zeichnen ist mit den Inferenzen von SketchUp allein nicht möglich.', s: 'Der Tangentenpunkt wird für Sie berechnet.' },
    { p: 'SketchUp-Kurven sind Polygone: eine "exakte" Tangente berührt die Kurve manchmal nie.', s: 'Der Modus Gerundet rastet am nächsten Eckpunkt ein, sodass die Linie wirklich berührt.' }
  ],
  specs: [['Menü', 'Robo Tool › robo tangent (+ Einstellungen)'], ['Lösungen', '2 – 4 Kandidaten'], ['Präzision', 'Exakt / Gerundet'], ['Rückgängig', 'Esc bricht ab, Strg+Z entfernt die letzte Linie']]
};
I18N_PLUGINS.fr.tangent = {
  tagline: 'La tangente exacte entre arcs, cercles et segments.',
  simple: 'Cliquez sur deux cercles (ou un cercle et une ligne) et l\'outil dessine la ligne qui les touche exactement en un point chacun. Voyez les possibilités en aperçu et choisissez celle qu\'il vous faut en déplaçant la souris.',
  steps: ['Activez robo tangent : survolez les éléments, ils s\'illuminent en jaune.', 'Cliquez sur le premier (rouge) puis le second élément (bleu).', 'Déplacez la souris pour choisir la tangente verte et cliquez pour la dessiner.'],
  how: [
    { t: 'Calcul analytique', d: 'Les tangentes sont calculées géométriquement, pas à l\'œil : pour deux cercles il existe jusqu\'à quatre solutions (deux externes et deux internes), pour cercle et segment deux par extrémité.' },
    { t: 'Candidates en aperçu', d: 'Celle la plus proche du curseur est verte ; les autres restent grises et pointillées. Un clic confirme et l\'outil recommence.' },
    { t: 'Protection contre les cas impossibles', d: 'Si les deux éléments ne sont pas sur le même plan, la paire est rejetée au lieu de produire une ligne erronée.' },
    { t: 'Précision au choix', d: 'Depuis Paramètres, choisissez entre « Exacte » (point mathématique) et « Arrondie » (la ligne touche le vrai sommet de la courbe polygonale), utile avec des cercles faits de segments.' }
  ],
  pros: ['Tangentes exactes, sans tâtonnement', 'Voyez toutes les solutions avant de choisir', 'Rejette les cas non valides', 'Modes qui accrochent vraiment la courbe'],
  solves: [
    { p: 'Dessiner à la main une tangente commune n\'est pas possible avec les seules inférences de SketchUp.', s: 'Le point de tangence est calculé pour vous.' },
    { p: 'Les courbes de SketchUp sont des polygones : une tangente « exacte » peut ne jamais toucher la courbe.', s: 'Le mode Arrondie accroche le sommet le plus proche, afin que la ligne touche vraiment.' }
  ],
  specs: [['Menu', 'Robo Tool › robo tangent (+ Paramètres)'], ['Solutions', '2 – 4 candidates'], ['Précision', 'Exacte / Arrondie'], ['Annulation', 'Échap annule, Ctrl+Z retire la dernière ligne']]
};
I18N_PLUGINS.es.tangent = {
  tagline: 'La tangente exacta entre arcos, círculos y segmentos.',
  simple: 'Haz clic en dos círculos (o un círculo y una línea) y la herramienta dibuja la línea que toca a cada uno exactamente en un punto. Ve las posibilidades en vista previa y elige la que necesitas moviendo el ratón.',
  steps: ['Activa robo tangent: pasa por los elementos, se iluminan en amarillo.', 'Haz clic en el primero (rojo) y el segundo elemento (azul).', 'Mueve el ratón para elegir la tangente verde y haz clic para dibujarla.'],
  how: [
    { t: 'Cálculo analítico', d: 'Las tangentes se calculan geométricamente, no a ojo: para dos círculos hay hasta cuatro soluciones (dos externas y dos internas), para círculo y segmento dos por cada extremo.' },
    { t: 'Candidatas en vista previa', d: 'La más cercana al cursor es verde; las demás quedan grises y discontinuas. Un clic confirma y la herramienta reinicia.' },
    { t: 'Protección ante casos imposibles', d: 'Si los dos elementos no están en el mismo plano, el par se rechaza en lugar de producir una línea incorrecta.' },
    { t: 'Precisión a elegir', d: 'Desde Ajustes elige entre "Exacta" (punto matemático) y "Redondeada" (la línea toca el vértice real de la curva poligonal), útil con círculos hechos de segmentos.' }
  ],
  pros: ['Tangentes exactas, sin tanteo', 'Ves todas las soluciones antes de elegir', 'Rechaza los casos no válidos', 'Modos que realmente se enganchan a la curva'],
  solves: [
    { p: 'Dibujar a mano una tangente común no es posible solo con las inferencias de SketchUp.', s: 'El punto de tangencia se calcula por ti.' },
    { p: 'Las curvas de SketchUp son polígonos: una tangente "exacta" puede no tocar nunca la curva.', s: 'El modo Redondeada se engancha al vértice más cercano, así la línea toca de verdad.' }
  ],
  specs: [['Menú', 'Robo Tool › robo tangent (+ Ajustes)'], ['Soluciones', '2 – 4 candidatas'], ['Precisión', 'Exacta / Redondeada'], ['Deshacer', 'Esc cancela, Ctrl+Z quita la última línea']]
};

/* --------------------------------------------------------------- UPLEVEL */
I18N_PLUGINS.en.uplevel = {
  tagline: 'Brings objects out of a group, without moving them.',
  simple: 'You are inside a group or component and want to pull some objects up to the level above, staying exactly where they are. One click moves them up in the hierarchy without changing their position.',
  steps: ['Enter the group or component and select the objects.', 'Press the robo uplevel button.', 'The objects move to the level above, at the same position.'],
  how: [
    { t: 'Active context', d: 'The command starts from the group or component currently open for editing and brings the objects into the container that holds it (or into the model, if it\'s the top level).' },
    { t: 'Position preserved', d: 'Objects are passed through a temporary container that combines the inner level\'s transform with the outer one\'s. The container is then exploded: no geometry moves.' },
    { t: 'A single undo', d: 'The whole operation is wrapped in one step: if something goes wrong, everything returns to how it was.' },
    { t: 'Clear warnings', d: 'If you\'re not inside a group, or nothing is selected, a message explains it.' }
  ],
  pros: ['Moves up a level without moving in space', 'One click instead of cut and "paste in place"', 'Undoable with a single Ctrl+Z', 'Also available in robo start'],
  solves: [
    { p: 'Extracting objects from a group with cut and paste risks moving them or getting the level wrong.', s: 'The transform is compensated automatically.' },
    { p: 'With several nested levels it\'s not clear where the objects end up.', s: 'They always go exactly one level higher.' }
  ],
  specs: [['Command', 'Extract to Top Level'], ['Toolbar', '1 button'], ['Levels', 'One level at a time'], ['Undo', 'A single Ctrl+Z']]
};
I18N_PLUGINS.de.uplevel = {
  tagline: 'Holt Objekte aus einer Gruppe heraus, ohne sie zu verschieben.',
  simple: 'Sie befinden sich in einer Gruppe oder Komponente und möchten einige Objekte auf die übergeordnete Ebene ziehen, genau an ihrem Platz bleibend. Ein Klick verschiebt sie in der Hierarchie, ohne ihre Position zu ändern.',
  steps: ['Betreten Sie die Gruppe oder Komponente und wählen Sie die Objekte aus.', 'Drücken Sie die Schaltfläche robo uplevel.', 'Die Objekte wechseln auf die übergeordnete Ebene, an derselben Position.'],
  how: [
    { t: 'Aktiver Kontext', d: 'Der Befehl geht von der zur Bearbeitung geöffneten Gruppe oder Komponente aus und bringt die Objekte in den Container, der sie enthält (oder ins Modell, wenn es die oberste Ebene ist).' },
    { t: 'Position erhalten', d: 'Die Objekte werden über einen temporären Container geleitet, der die Transformation der inneren mit der äußeren Ebene kombiniert. Der Container wird danach aufgelöst: keine Geometrie bewegt sich.' },
    { t: 'Ein einziges Rückgängig', d: 'Der gesamte Vorgang ist in einem Schritt zusammengefasst: bei einem Fehler kehrt alles zum vorherigen Zustand zurück.' },
    { t: 'Klare Hinweise', d: 'Sind Sie nicht in einer Gruppe, oder ist nichts ausgewählt, erklärt eine Meldung dies.' }
  ],
  pros: ['Wechselt die Ebene, ohne im Raum zu verschieben', 'Ein Klick statt Ausschneiden und "An Ort einfügen"', 'Mit einem einzigen Strg+Z rückgängig', 'Auch in robo start verfügbar'],
  solves: [
    { p: 'Objekte mit Ausschneiden und Einfügen aus einer Gruppe zu holen riskiert, sie zu verschieben oder die Ebene zu verfehlen.', s: 'Die Transformation wird automatisch ausgeglichen.' },
    { p: 'Bei mehreren verschachtelten Ebenen ist unklar, wo die Objekte landen.', s: 'Sie gehen immer genau eine Ebene höher.' }
  ],
  specs: [['Befehl', 'Auf oberste Ebene extrahieren'], ['Symbolleiste', '1 Schaltfläche'], ['Ebenen', 'Eine Ebene pro Mal'], ['Rückgängig', 'Ein einziges Strg+Z']]
};
I18N_PLUGINS.fr.uplevel = {
  tagline: 'Sort les objets d\'un groupe, sans les déplacer.',
  simple: 'Vous êtes dans un groupe ou un composant et voulez faire remonter certains objets au niveau supérieur, en restant exactement à leur place. Un clic les déplace dans la hiérarchie sans changer leur position.',
  steps: ['Entrez dans le groupe ou le composant et sélectionnez les objets.', 'Appuyez sur le bouton robo uplevel.', 'Les objets passent au niveau supérieur, à la même position.'],
  how: [
    { t: 'Contexte actif', d: 'La commande part du groupe ou composant ouvert pour modification et amène les objets dans le conteneur qui le contient (ou dans le modèle, si c\'est le niveau le plus haut).' },
    { t: 'Position préservée', d: 'Les objets passent par un conteneur temporaire qui compose la transformation du niveau interne avec celle du niveau externe. Le conteneur est ensuite explosé : aucune géométrie ne se déplace.' },
    { t: 'Une seule annulation', d: 'Toute l\'opération est enfermée dans une seule étape : en cas d\'erreur, tout revient comme avant.' },
    { t: 'Avertissements clairs', d: 'Si vous n\'êtes pas dans un groupe, ou si rien n\'est sélectionné, un message l\'explique.' }
  ],
  pros: ['Change de niveau sans déplacer dans l\'espace', 'Un clic au lieu de couper et « coller sur place »', 'Annulable avec un seul Ctrl+Z', 'Aussi disponible dans robo start'],
  solves: [
    { p: 'Extraire des objets d\'un groupe avec couper-coller risque de les déplacer ou de se tromper de niveau.', s: 'La transformation est compensée automatiquement.' },
    { p: 'Avec plusieurs niveaux imbriqués, on ne sait pas où finissent les objets.', s: 'Ils vont toujours exactement un niveau plus haut.' }
  ],
  specs: [['Commande', 'Extraire au niveau supérieur'], ['Barre d\'outils', '1 bouton'], ['Niveaux', 'Un niveau à la fois'], ['Annulation', 'Un seul Ctrl+Z']]
};
I18N_PLUGINS.es.uplevel = {
  tagline: 'Saca los objetos de un grupo, sin moverlos.',
  simple: 'Estás dentro de un grupo o componente y quieres subir algunos objetos al nivel superior, quedándose exactamente donde están. Un clic los mueve en la jerarquía sin cambiar su posición.',
  steps: ['Entra en el grupo o componente y selecciona los objetos.', 'Pulsa el botón robo uplevel.', 'Los objetos pasan al nivel superior, en la misma posición.'],
  how: [
    { t: 'Contexto activo', d: 'El comando parte del grupo o componente abierto para edición y lleva los objetos al contenedor que lo contiene (o al modelo, si es el nivel más alto).' },
    { t: 'Posición preservada', d: 'Los objetos pasan a través de un contenedor temporal que combina la transformación del nivel interno con la del externo. El contenedor se explosiona después: ninguna geometría se mueve.' },
    { t: 'Un solo deshacer', d: 'Toda la operación queda encerrada en un solo paso: si algo falla, todo vuelve a como estaba.' },
    { t: 'Avisos claros', d: 'Si no estás dentro de un grupo, o no has seleccionado nada, un mensaje te lo explica.' }
  ],
  pros: ['Cambia de nivel sin desplazar en el espacio', 'Un clic en vez de cortar y "pegar en su sitio"', 'Deshacible con un solo Ctrl+Z', 'También disponible en robo start'],
  solves: [
    { p: 'Extraer objetos de un grupo con cortar y pegar arriesga a moverlos o a equivocar el nivel.', s: 'La transformación se compensa automáticamente.' },
    { p: 'Con varios niveles anidados no está claro dónde acaban los objetos.', s: 'Siempre van exactamente un nivel más arriba.' }
  ],
  specs: [['Comando', 'Extraer al Nivel Superior'], ['Barra de herramientas', '1 botón'], ['Niveles', 'Un nivel cada vez'], ['Deshacer', 'Un solo Ctrl+Z']]
};


/* ================================================================== APPROFONDIMENTI (intro, main, how) */
/* Spiegazione estesa di ogni plugin in EN/DE/FR/ES. L'italiano e' in data.js. */
I18N_PLUGINS.en.extract = I18N_PLUGINS.en.extract || {};
I18N_PLUGINS.en.extract.intro = [
  'robo extract takes a face or an edge from inside a group or component and gives you a copy outside it, in exactly the same position. You don\'t need to open the group or copy and paste: just hover and click.',
  'It is useful whenever you want to reuse part of an object you\'ve already modeled: the outline of a wall to draw on, the profile of a piece to build another, an organic surface to reuse. The copy arrives already in the right place, even on sloped planes.'
];
I18N_PLUGINS.en.extract.main = [
  { t: 'Works inside closed groups', d: 'It highlights and copies faces and edges even inside nested groups and components, without opening them and without selecting anything first.' },
  { t: 'Same position and slope', d: 'The copy overlaps the original, even if the object was rotated, scaled or mirrored. If you prefer, you can make it appear beside it.' },
  { t: 'Organic surfaces', d: 'On a curved shape it picks up the whole smooth area in one go, with a limit you can adjust using a slider with preview.' },
  { t: 'Several items at once', d: 'With Shift you add more faces or edges and copy them all into a single new group. On an arc or circle it takes the whole curve.' }
];
I18N_PLUGINS.en.extract.how = [
  { t: 'The problem it solves', d: 'When a face or an edge is inside a group or component, to use it you have to open the group, copy, exit and paste, with the risk of moving it or choosing the wrong level. If the object was also rotated, scaled or mirrored, putting it back in the exact spot is a long job. robo extract does it all with a click, without opening anything.' },
  { t: 'Step 1 · Start the tool', d: 'Press the robo extract button (or the menu entry): the tool starts and the preferences window opens. You don\'t have to select anything first and you don\'t have to enter groups: the tool reaches faces and edges inside closed, even nested, groups and components on its own.' },
  { t: 'Step 2 · Hover and look', d: 'As you move the mouse over a face or edge, it turns orange and the status bar tells you where the copy will go. The plugin reads the position from the exact instance under the cursor, so translations, rotations, scales and mirrors don\'t shift the result.' },
  { t: 'Step 3 · Click to copy', d: 'With a click the copy appears in a new group, already selected. With Shift+click you add more faces, segments or curves of the same group and copy them all together. If you point at a segment of an arc or circle, it takes the whole curve.' },
  { t: 'Where the copy goes', d: 'With nothing open, the copy is created at the model root, outside the source group. If you have a group open for editing and pick the geometry of another group, the copy goes into the open group; if you pick its own geometry, it goes up one level.' },
  { t: 'Organic surfaces', d: 'A curved surface is made of hundreds of small faces. When you click one, the tool extends it to nearby faces until the fold exceeds the "smoothness limit". In Preferences, a slider with a live preview shows how the selection changes.' },
  { t: 'Same position or beside it', d: 'By default the copy overlaps the original exactly. If you turn off "Copy in the same position", it appears beside it instead, shifted aside, so you see both. The "Apply" button saves the settings and confirms the collected items, like the Enter key. Materials, tags and the interface are available in five languages.' },
  { t: 'A concrete example', d: 'You have a building modeled in many groups and want to draw a window on the facade of a sloped wall. You start robo extract, hover over the wall, which highlights, and click: the copy of the face appears exactly on the wall, with the same slope, outside the group. Now you can draw on it without opening anything. One Ctrl+Z undoes the copy.' }
];
I18N_PLUGINS.de.extract = I18N_PLUGINS.de.extract || {};
I18N_PLUGINS.de.extract.intro = [
  'robo extract nimmt eine Fläche oder eine Kante aus dem Inneren einer Gruppe oder Komponente und liefert eine Kopie außerhalb, an exakt derselben Position. Sie müssen die Gruppe nicht öffnen oder kopieren und einfügen: Maus darüberführen und klicken.',
  'Es ist nützlich, wenn Sie einen Teil eines bereits modellierten Objekts wiederverwenden möchten: die Kontur einer Wand zum Daraufzeichnen, das Profil eines Teils, um ein anderes zu bauen, eine organische Oberfläche. Die Kopie liegt bereits an der richtigen Stelle, auch auf geneigten Ebenen.'
];
I18N_PLUGINS.de.extract.main = [
  { t: 'Funktioniert in geschlossenen Gruppen', d: 'Es hebt Flächen und Kanten hervor und kopiert sie auch in verschachtelten Gruppen und Komponenten, ohne sie zu öffnen und ohne vorher etwas auszuwählen.' },
  { t: 'Gleiche Position und Neigung', d: 'Die Kopie liegt auf dem Original, auch wenn das Objekt gedreht, skaliert oder gespiegelt wurde. Wenn Sie möchten, erscheint sie daneben.' },
  { t: 'Organische Oberflächen', d: 'Auf einer gekrümmten Form erfasst es die ganze glatte Zone auf einmal, mit einem Grenzwert, den Sie über einen Regler mit Vorschau einstellen.' },
  { t: 'Mehrere Elemente gleichzeitig', d: 'Mit Umschalt fügen Sie weitere Flächen oder Kanten hinzu und kopieren alle in eine einzige neue Gruppe. Bei einem Bogen oder Kreis wird die ganze Kurve genommen.' }
];
I18N_PLUGINS.de.extract.how = [
  { t: 'Das Problem, das es löst', d: 'Liegt eine Fläche oder Kante in einer Gruppe oder Komponente, müssen Sie die Gruppe öffnen, kopieren, verlassen und einfügen, mit dem Risiko, sie zu verschieben oder die falsche Ebene zu erwischen. War das Objekt zudem gedreht, skaliert oder gespiegelt, ist es mühsam, sie exakt zurückzusetzen. robo extract erledigt alles mit einem Klick, ohne etwas zu öffnen.' },
  { t: 'Schritt 1 · Werkzeug starten', d: 'Drücken Sie die Schaltfläche robo extract (oder den Menüeintrag): Das Werkzeug startet und das Einstellungsfenster öffnet sich. Sie müssen vorher nichts auswählen und keine Gruppen betreten: Das Werkzeug erreicht Flächen und Kanten in geschlossenen, auch verschachtelten Gruppen und Komponenten von selbst.' },
  { t: 'Schritt 2 · Maus darüberführen und hinsehen', d: 'Wenn Sie die Maus über eine Fläche oder Kante bewegen, wird sie orange, und die Statusleiste zeigt, wohin die Kopie kommt. Das Plugin liest die Position von der genauen Instanz unter dem Cursor, sodass Verschiebungen, Drehungen, Skalierungen und Spiegelungen das Ergebnis nicht verfälschen.' },
  { t: 'Schritt 3 · Zum Kopieren klicken', d: 'Mit einem Klick erscheint die Kopie in einer neuen, bereits ausgewählten Gruppe. Mit Umschalt+Klick fügen Sie weitere Flächen, Segmente oder Kurven derselben Gruppe hinzu und kopieren alle zusammen. Zeigen Sie auf ein Segment eines Bogens oder Kreises, wird die ganze Kurve genommen.' },
  { t: 'Wohin die Kopie kommt', d: 'Ist nichts geöffnet, entsteht die Kopie in der Wurzel des Modells, außerhalb der Ausgangsgruppe. Haben Sie eine Gruppe zum Bearbeiten geöffnet und wählen die Geometrie einer anderen Gruppe, kommt die Kopie in die geöffnete Gruppe; wählen Sie deren eigene Geometrie, steigt sie eine Ebene nach oben.' },
  { t: 'Organische Oberflächen', d: 'Eine gekrümmte Oberfläche besteht aus Hunderten kleiner Flächen. Beim Klick auf eine erweitert das Werkzeug sie auf benachbarte Flächen, bis der Knick die „Glättungsgrenze“ überschreitet. In den Einstellungen zeigt ein Regler mit Echtzeitvorschau, wie sich die Auswahl ändert.' },
  { t: 'Gleiche Position oder daneben', d: 'Standardmäßig liegt die Kopie genau auf dem Original. Schalten Sie „In derselben Position kopieren“ aus, erscheint sie stattdessen daneben, seitlich verschoben, sodass Sie beide sehen. Die Schaltfläche „Anwenden“ speichert die Einstellungen und bestätigt die gesammelten Elemente, wie die Eingabetaste. Materialien, Tags und Oberfläche gibt es in fünf Sprachen.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie haben ein Gebäude in vielen Gruppen modelliert und möchten ein Fenster auf die Fassade einer geneigten Wand zeichnen. Sie starten robo extract, fahren über die Wand, die sich färbt, und klicken: Die Kopie der Fläche erscheint exakt auf der Wand, mit derselben Neigung, außerhalb der Gruppe. Nun können Sie darauf zeichnen, ohne etwas zu öffnen. Ein Strg+Z macht die Kopie rückgängig.' }
];
I18N_PLUGINS.fr.extract = I18N_PLUGINS.fr.extract || {};
I18N_PLUGINS.fr.extract.intro = [
  'robo extract prend une face ou une arête à l\'intérieur d\'un groupe ou d\'un composant et vous en donne une copie à l\'extérieur, exactement à la même position. Pas besoin d\'ouvrir le groupe ni de copier-coller : il suffit de survoler et de cliquer.',
  'Il sert chaque fois que vous voulez réutiliser une partie d\'un objet déjà modélisé : le contour d\'un mur pour dessiner dessus, le profil d\'une pièce pour en construire une autre, une surface organique. La copie arrive déjà au bon endroit, même sur des plans inclinés.'
];
I18N_PLUGINS.fr.extract.main = [
  { t: 'Fonctionne dans les groupes fermés', d: 'Il met en évidence et copie faces et arêtes même dans des groupes et composants imbriqués, sans les ouvrir et sans rien sélectionner au préalable.' },
  { t: 'Même position et même inclinaison', d: 'La copie se superpose à l\'original, même si l\'objet a été pivoté, mis à l\'échelle ou en miroir. Si vous préférez, elle peut apparaître à côté.' },
  { t: 'Surfaces organiques', d: 'Sur une forme courbe, il prend d\'un coup toute la zone lisse, avec une limite réglable par un curseur avec aperçu.' },
  { t: 'Plusieurs éléments à la fois', d: 'Avec Maj, vous ajoutez d\'autres faces ou arêtes et les copiez toutes dans un seul nouveau groupe. Sur un arc ou un cercle, il prend la courbe entière.' }
];
I18N_PLUGINS.fr.extract.how = [
  { t: 'Le problème qu\'il résout', d: 'Quand une face ou une arête est dans un groupe ou un composant, pour l\'utiliser il faut ouvrir le groupe, copier, sortir et coller, au risque de la déplacer ou de se tromper de niveau. Si l\'objet a en plus été pivoté, mis à l\'échelle ou en miroir, la remettre exactement en place est long. robo extract fait tout d\'un clic, sans rien ouvrir.' },
  { t: 'Étape 1 · Activez l\'outil', d: 'Appuyez sur le bouton robo extract (ou l\'entrée de menu) : l\'outil démarre et la fenêtre des préférences s\'ouvre. Rien à sélectionner avant et pas besoin d\'entrer dans les groupes : l\'outil atteint de lui-même les faces et arêtes dans des groupes et composants fermés, même imbriqués.' },
  { t: 'Étape 2 · Survolez et regardez', d: 'En déplaçant la souris sur une face ou une arête, elle devient orange et la barre d\'état indique où ira la copie. Le plugin lit la position de l\'instance exacte sous le curseur : translations, rotations, échelles et miroirs ne décalent donc pas le résultat.' },
  { t: 'Étape 3 · Cliquez pour copier', d: 'D\'un clic, la copie apparaît dans un nouveau groupe, déjà sélectionnée. Avec Maj+clic, vous ajoutez d\'autres faces, segments ou courbes du même groupe et les copiez ensemble. Si vous pointez un segment d\'un arc ou d\'un cercle, il prend la courbe entière.' },
  { t: 'Où va la copie', d: 'Si rien n\'est ouvert, la copie est créée à la racine du modèle, hors du groupe d\'origine. Si un groupe est ouvert en édition et que vous choisissez la géométrie d\'un autre groupe, la copie entre dans le groupe ouvert ; si vous choisissez sa propre géométrie, elle monte d\'un niveau.' },
  { t: 'Surfaces organiques', d: 'Une surface courbe est faite de centaines de petites faces. En cliquant sur l\'une d\'elles, l\'outil l\'étend aux faces voisines jusqu\'à ce que le pli dépasse la « limite de lissage ». Dans les Préférences, un curseur avec aperçu en temps réel montre comment la sélection change.' },
  { t: 'Même position ou à côté', d: 'Par défaut, la copie se superpose exactement à l\'original. Si vous désactivez « Copier à la même position », elle apparaît à côté, décalée, pour que vous voyiez les deux. Le bouton « Appliquer » enregistre les réglages et confirme les éléments collectés, comme la touche Entrée. Matériaux, tags et interface existent en cinq langues.' },
  { t: 'Un exemple concret', d: 'Vous avez un bâtiment modélisé en plusieurs groupes et voulez dessiner une fenêtre sur la façade d\'un mur incliné. Vous activez robo extract, survolez le mur, qui se colore, et cliquez : la copie de la face apparaît exactement sur le mur, avec la même inclinaison, hors du groupe. Vous pouvez dessiner dessus sans rien ouvrir. Un Ctrl+Z annule la copie.' }
];
I18N_PLUGINS.es.extract = I18N_PLUGINS.es.extract || {};
I18N_PLUGINS.es.extract.intro = [
  'robo extract toma una cara o una arista del interior de un grupo o componente y te da una copia fuera, exactamente en la misma posición. No hace falta abrir el grupo ni copiar y pegar: basta pasar el ratón y hacer clic.',
  'Sirve siempre que quieras reutilizar una parte de un objeto ya modelado: el contorno de una pared para dibujar encima, el perfil de una pieza para construir otra, una superficie orgánica. La copia llega ya en el lugar correcto, incluso en planos inclinados.'
];
I18N_PLUGINS.es.extract.main = [
  { t: 'Funciona dentro de grupos cerrados', d: 'Resalta y copia caras y aristas incluso dentro de grupos y componentes anidados, sin abrirlos y sin seleccionar nada antes.' },
  { t: 'Misma posición e inclinación', d: 'La copia se superpone al original, aunque el objeto esté girado, escalado o reflejado. Si prefieres, puede aparecer al lado.' },
  { t: 'Superficies orgánicas', d: 'En una forma curva toma de golpe toda la zona lisa, con un límite ajustable mediante un control deslizante con vista previa.' },
  { t: 'Varios elementos a la vez', d: 'Con Mayús añades más caras o aristas y las copias todas en un único grupo nuevo. En un arco o círculo toma la curva entera.' }
];
I18N_PLUGINS.es.extract.how = [
  { t: 'El problema que resuelve', d: 'Cuando una cara o una arista está dentro de un grupo o componente, para usarla hay que abrir el grupo, copiar, salir y pegar, con el riesgo de moverla o de equivocarse de nivel. Si además el objeto estaba girado, escalado o reflejado, volver a ponerla en el punto exacto es un trabajo largo. robo extract lo hace todo con un clic, sin abrir nada.' },
  { t: 'Paso 1 · Activa la herramienta', d: 'Pulsa el botón robo extract (o la entrada de menú): la herramienta arranca y se abre la ventana de preferencias. No tienes que seleccionar nada antes ni entrar en los grupos: la herramienta llega sola a caras y aristas dentro de grupos y componentes cerrados, incluso anidados.' },
  { t: 'Paso 2 · Pasa el ratón y mira', d: 'Al mover el ratón sobre una cara o arista, esta se vuelve naranja y la barra de estado te dice dónde irá la copia. El plugin lee la posición de la instancia exacta bajo el cursor, así que traslaciones, giros, escalas y reflejos no desplazan el resultado.' },
  { t: 'Paso 3 · Haz clic para copiar', d: 'Con un clic la copia aparece en un grupo nuevo, ya seleccionada. Con Mayús+clic añades más caras, segmentos o curvas del mismo grupo y las copias todas juntas. Si apuntas a un segmento de un arco o círculo, toma la curva entera.' },
  { t: 'Dónde va la copia', d: 'Con nada abierto, la copia nace en la raíz del modelo, fuera del grupo de origen. Si tienes un grupo abierto para editar y eliges la geometría de otro grupo, la copia entra en el grupo abierto; si eliges su propia geometría, sube un nivel.' },
  { t: 'Superficies orgánicas', d: 'Una superficie curva está hecha de cientos de caras pequeñas. Al hacer clic en una, la herramienta la extiende a las caras vecinas hasta que el pliegue supera el «límite de suavidad». En Preferencias, un control deslizante con vista previa en tiempo real muestra cuánto cambia la selección.' },
  { t: 'Misma posición o al lado', d: 'Por defecto la copia se superpone exactamente al original. Si desactivas «Copiar en la misma posición», aparece en cambio al lado, desplazada, para que veas ambas. El botón «Aplicar» guarda los ajustes y confirma los elementos recogidos, como la tecla Intro. Materiales, etiquetas e interfaz están en cinco idiomas.' },
  { t: 'Un ejemplo concreto', d: 'Tienes un edificio modelado en muchos grupos y quieres dibujar una ventana en la fachada de una pared inclinada. Activas robo extract, pasas el ratón sobre la pared, que se colorea, y haces clic: la copia de la cara aparece exactamente sobre la pared, con la misma inclinación, fuera del grupo. Ahora puedes dibujar encima sin abrir nada. Un Ctrl+Z deshace la copia.' }
];
I18N_PLUGINS.en.demolition = I18N_PLUGINS.en.demolition || {};
I18N_PLUGINS.en.demolition.intro = [
  'robo demolition lightens objects with too many triangles, for example those imported from other programs or downloaded from the internet. It creates a simpler version that keeps the shape but weighs far less.',
  'It is useful when the model is slow, the file is huge or SketchUp struggles to move. You see the result as a preview on the model and decide how much to simplify with a slider, before applying.'
];
I18N_PLUGINS.en.demolition.main = [
  { t: 'Preview with an adjustment slider', d: 'The lightened version appears in blue over the object: move the slider to demolish more or less and see right away how the shape changes.' },
  { t: 'Two ways to simplify', d: 'One favors the quality of the shape, the other is very fast and very light. Choose according to the object.' },
  { t: 'Groups and components stay separate', d: 'Each object is lightened in place, without being merged with the others.' },
  { t: 'Materials and tags kept', d: 'Colors, textures and tags stay as before, and reversed faces on closed shapes are fixed.' },
  { t: 'All on your computer', d: 'The work happens locally, with no online services, and a single Ctrl+Z restores everything.' }
];
I18N_PLUGINS.en.demolition.how = [
  { t: 'The problem it solves', d: 'Every surface in SketchUp is made of faces, and a curved or scanned object can have hundreds of thousands. The model becomes slow, the view stutters, the file weighs tens of megabytes and rendering struggles. Many of those faces are invisible to the eye though: on an almost flat surface you need very few triangles to look the same. robo demolition removes the useless ones and keeps those that matter.' },
  { t: 'Step 1 · Choose what to lighten', d: 'Select loose faces, groups or components, even many at once. The window immediately shows how many faces the selection contains. If it is huge, the plugin warns that the job may take time and asks whether you want to continue.' },
  { t: 'Step 2 · Move the slider and watch', d: 'With the "Demolition amount" slider you decide how much to remove: the higher it is, the lighter the model. Press Preview and a draft of the simplified object is drawn in blue over the original, with the "faces before → after" numbers and the percentage reduction below. Move the slider and review the result until the shape satisfies you: nothing in the model changes until you confirm.' },
  { t: 'Step 3 · Apply, or keep the original', d: 'With "Apply" the result enters the model in a single operation: one Ctrl+Z restores everything. By default the original stays and the demolished copy is created beside it, in the same position; if you turn off "Keep the original object", the original is replaced. After the preview, if you change the model, the plugin asks you to redo it, so it never applies an outdated result.' },
  { t: 'Two reduction methods', d: 'Quadric removes first the triangles that change the shape least, and is the one to choose when quality matters. Voxel divides space into a grid of cells and merges everything in the same cell: it is very fast and gives very light but coarser results. In both cases the slider means the same thing: how much is removed.' },
  { t: 'Built-in engine, nothing to install', d: 'The reduction engine is included in the plugin: no Python or other programs are needed, and it works right after installation. The work happens locally, in the background, and it protects open borders.' },
  { t: 'Objects, materials and edges', d: 'Each group and component inside the selection is reduced in place: it remains a separate object, with its own name and position, and is not merged with the others. Components used several times are reduced only once. Materials (front and back) and tags remain. You can protect open edges so surfaces don\'t shrink; fix reversed faces on closed shapes; and soften the edges between nearly flat faces for a smooth look. The result is made of triangles, but the texture mapping (UV) is carried over from the original faces: textures keep their look.' },
  { t: 'All local, without blocking you', d: 'The calculation runs on your computer: nothing is sent over the internet. It happens in the background, so SketchUp stays usable; you see the elapsed time and can press Cancel at any moment.' },
  { t: 'A concrete example', d: 'You downloaded an armchair from the internet: it has 480,000 faces and the model crawls. You select it, press Preview and bring the slider to 90%: the numbers show 480,000 → 48,000 faces, and the blue draft still looks like the same armchair. Push to 97% and edges start to show on the armrests: go back to 93% and confirm. You apply: the light copy takes the place of the original (or sits beside it, if you kept it) with its fabrics and materials, and the model is fluid again. If you don\'t like it, one Ctrl+Z and you are back at the start.' }
];
I18N_PLUGINS.de.demolition = I18N_PLUGINS.de.demolition || {};
I18N_PLUGINS.de.demolition.intro = [
  'robo demolition erleichtert Objekte mit zu vielen Dreiecken, zum Beispiel solche, die aus anderen Programmen importiert oder aus dem Internet geladen wurden. Es erstellt eine einfachere Version, die die Form behält, aber deutlich weniger wiegt.',
  'Es ist nützlich, wenn das Modell langsam ist, die Datei riesig ist oder SketchUp ins Stocken gerät. Sie sehen das Ergebnis als Vorschau auf dem Modell und entscheiden mit einem Regler, wie stark vereinfacht wird, bevor Sie anwenden.'
];
I18N_PLUGINS.de.demolition.main = [
  { t: 'Vorschau mit Regler', d: 'Die erleichterte Version erscheint blau über dem Objekt: Bewegen Sie den Regler, um mehr oder weniger zu reduzieren, und sehen Sie sofort, wie sich die Form ändert.' },
  { t: 'Zwei Arten der Vereinfachung', d: 'Die eine bevorzugt die Qualität der Form, die andere ist sehr schnell und sehr leicht. Wählen Sie je nach Objekt.' },
  { t: 'Gruppen und Komponenten bleiben getrennt', d: 'Jedes Objekt wird an Ort und Stelle erleichtert, ohne mit den anderen verschmolzen zu werden.' },
  { t: 'Materialien und Tags bleiben erhalten', d: 'Farben, Texturen und Tags bleiben wie zuvor, und verdrehte Flächen auf geschlossenen Formen werden korrigiert.' },
  { t: 'Alles auf Ihrem Computer', d: 'Die Arbeit erfolgt lokal, ohne Online-Dienste, und ein einziges Strg+Z stellt alles wieder her.' }
];
I18N_PLUGINS.de.demolition.how = [
  { t: 'Das Problem, das es löst', d: 'Jede Oberfläche in SketchUp besteht aus Flächen, und ein gekrümmtes oder gescanntes Objekt kann Hunderttausende haben. Das Modell wird langsam, die Ansicht ruckelt, die Datei wiegt Dutzende Megabyte und das Rendern tut sich schwer. Viele dieser Flächen sind für das Auge unsichtbar: Auf einer fast ebenen Oberfläche genügen sehr wenige Dreiecke für dasselbe Aussehen. robo demolition entfernt die überflüssigen und behält die wichtigen.' },
  { t: 'Schritt 1 · Wählen, was erleichtert wird', d: 'Wählen Sie lose Flächen, Gruppen oder Komponenten aus, auch viele gleichzeitig. Das Fenster zeigt sofort, wie viele Flächen die Auswahl enthält. Ist sie riesig, warnt das Plugin, dass die Arbeit dauern kann, und fragt, ob Sie fortfahren möchten.' },
  { t: 'Schritt 2 · Regler bewegen und hinsehen', d: 'Mit dem Regler „Reduzierungsmenge“ legen Sie fest, wie viel entfernt wird: Je höher, desto leichter das Modell. Klicken Sie auf Vorschau, und ein Entwurf des vereinfachten Objekts wird blau über das Original gezeichnet, darunter die Zahlen „Flächen vorher → nachher“ und der prozentuale Rückgang. Bewegen Sie den Regler und prüfen Sie das Ergebnis, bis die Form passt: Im Modell ändert sich nichts, bis Sie bestätigen.' },
  { t: 'Schritt 3 · Anwenden oder Original behalten', d: 'Mit „Anwenden“ gelangt das Ergebnis in einem einzigen Vorgang ins Modell: Ein Strg+Z stellt alles wieder her. Standardmäßig bleibt das Original, und daneben entsteht an derselben Position die reduzierte Kopie; schalten Sie „Originalobjekt behalten“ aus, wird das Original ersetzt. Ändern Sie nach der Vorschau das Modell, bittet das Plugin Sie, sie zu wiederholen, damit kein veraltetes Ergebnis angewendet wird.' },
  { t: 'Zwei Reduzierungsmethoden', d: 'Quadric entfernt zuerst die Dreiecke, die die Form am wenigsten verändern, und ist die Wahl, wenn Qualität zählt. Voxel teilt den Raum in ein Raster aus Zellen und fasst alles in derselben Zelle zusammen: Es ist sehr schnell und liefert sehr leichte, aber gröbere Ergebnisse. In beiden Fällen bedeutet der Regler dasselbe: wie viel entfernt wird.' },
  { t: 'Eingebaute Engine, nichts zu installieren', d: 'Die Reduzierungs-Engine ist im Plugin enthalten: Weder Python noch andere Programme sind nötig, und sie funktioniert sofort nach der Installation. Die Arbeit läuft lokal im Hintergrund und schützt offene Ränder.' },
  { t: 'Objekte, Materialien und Kanten', d: 'Jede Gruppe und Komponente in der Auswahl wird an Ort und Stelle reduziert: Sie bleibt ein eigenes Objekt mit eigenem Namen und eigener Position und wird nicht mit den anderen verschmolzen. Mehrfach verwendete Komponenten werden nur einmal reduziert. Materialien (Vorder- und Rückseite) und Tags bleiben erhalten. Sie können offene Kanten schützen, damit Flächen nicht schrumpfen, verdrehte Flächen auf geschlossenen Formen korrigieren und die Kanten zwischen fast ebenen Flächen weichzeichnen. Das Ergebnis besteht aus Dreiecken, aber die Texturzuordnung (UV) wird von den Originalflächen übernommen: Die Texturen behalten ihr Aussehen.' },
  { t: 'Alles lokal, ohne Sie zu blockieren', d: 'Die Berechnung läuft auf Ihrem Computer: Es wird nichts über das Internet gesendet. Sie erfolgt im Hintergrund, sodass SketchUp nutzbar bleibt; Sie sehen die verstrichene Zeit und können jederzeit Abbrechen drücken.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie haben einen Sessel aus dem Internet geladen: Er hat 480.000 Flächen, und das Modell schleppt sich. Sie wählen ihn aus, klicken auf Vorschau und stellen den Regler auf 90 %: Die Zahlen zeigen 480.000 → 48.000 Flächen, und der blaue Entwurf sieht noch wie derselbe Sessel aus. Bei 97 % werden an den Armlehnen Kanten sichtbar: Gehen Sie auf 93 % zurück und bestätigen Sie. Sie wenden an: Die leichte Kopie ersetzt das Original (oder steht daneben, falls Sie es behalten haben) mit Stoffen und Materialien, und das Modell läuft wieder flüssig. Gefällt es Ihnen nicht, ein Strg+Z, und Sie sind wieder am Anfang.' }
];
I18N_PLUGINS.fr.demolition = I18N_PLUGINS.fr.demolition || {};
I18N_PLUGINS.fr.demolition.intro = [
  'robo demolition allège les objets qui ont trop de triangles, par exemple ceux importés d\'autres logiciels ou téléchargés sur internet. Il crée une version plus simple qui garde la forme mais pèse beaucoup moins.',
  'Il sert quand le modèle est lent, que le fichier est énorme ou que SketchUp peine à bouger. Vous voyez le résultat en aperçu sur le modèle et décidez avec un curseur de combien simplifier, avant d\'appliquer.'
];
I18N_PLUGINS.fr.demolition.main = [
  { t: 'Aperçu avec curseur de réglage', d: 'La version allégée apparaît en bleu sur l\'objet : déplacez le curseur pour réduire plus ou moins et voyez tout de suite comment la forme change.' },
  { t: 'Deux façons de simplifier', d: 'L\'une privilégie la qualité de la forme, l\'autre est très rapide et très légère. Choisissez selon l\'objet.' },
  { t: 'Groupes et composants restent séparés', d: 'Chaque objet est allégé sur place, sans être fusionné avec les autres.' },
  { t: 'Matériaux et tags conservés', d: 'Couleurs, textures et tags restent comme avant, et les faces inversées sur les formes fermées sont corrigées.' },
  { t: 'Tout sur votre ordinateur', d: 'Le travail se fait en local, sans service en ligne, et un seul Ctrl+Z rétablit tout.' }
];
I18N_PLUGINS.fr.demolition.how = [
  { t: 'Le problème qu\'il résout', d: 'Chaque surface dans SketchUp est faite de faces, et un objet courbe ou scanné peut en avoir des centaines de milliers. Le modèle devient lent, la vue saccade, le fichier pèse des dizaines de mégaoctets et le rendu peine. Beaucoup de ces faces sont pourtant invisibles à l\'œil : sur une surface presque plane, très peu de triangles suffisent pour le même aspect. robo demolition supprime les inutiles et garde ceux qui comptent.' },
  { t: 'Étape 1 · Choisissez quoi alléger', d: 'Sélectionnez des faces isolées, des groupes ou des composants, même nombreux. La fenêtre indique tout de suite combien de faces contient la sélection. Si elle est énorme, le plugin prévient que le travail peut prendre du temps et demande si vous voulez continuer.' },
  { t: 'Étape 2 · Déplacez le curseur et regardez', d: 'Avec le curseur « Quantité de démolition », vous décidez de combien retirer : plus il est haut, plus le modèle est léger. Appuyez sur Aperçu et un brouillon de l\'objet simplifié est dessiné en bleu sur l\'original, avec dessous les chiffres « faces avant → après » et le pourcentage de réduction. Déplacez le curseur et revoyez le résultat jusqu\'à ce que la forme vous convienne : rien ne change dans le modèle tant que vous ne confirmez pas.' },
  { t: 'Étape 3 · Appliquez, ou gardez l\'original', d: 'Avec « Appliquer », le résultat entre dans le modèle en une seule opération : un seul Ctrl+Z rétablit tout. Par défaut l\'original reste et la copie réduite est créée à côté, à la même position ; si vous désactivez « Conserver l\'objet d\'origine », l\'original est remplacé. Après l\'aperçu, si vous modifiez le modèle, le plugin vous demande de le refaire, pour ne jamais appliquer un résultat périmé.' },
  { t: 'Deux méthodes de réduction', d: 'Quadric supprime d\'abord les triangles qui changent le moins la forme, et c\'est le choix quand la qualité compte. Voxel divise l\'espace en une grille de cellules et fusionne tout ce qui est dans la même cellule : il est très rapide et donne des résultats très légers mais plus grossiers. Dans les deux cas, le curseur signifie la même chose : combien on retire.' },
  { t: 'Moteur intégré, rien à installer', d: 'Le moteur de réduction est inclus dans le plugin : ni Python ni autre programme ne sont nécessaires, et il fonctionne dès l\'installation. Le travail se fait en local, en arrière-plan, et protège les bords ouverts.' },
  { t: 'Objets, matériaux et bords', d: 'Chaque groupe et composant de la sélection est réduit sur place : il reste un objet séparé, avec son nom et sa position, et n\'est pas fusionné avec les autres. Les composants utilisés plusieurs fois ne sont réduits qu\'une fois. Matériaux (recto et verso) et tags restent. Vous pouvez protéger les bords ouverts pour que les surfaces ne rétrécissent pas, corriger les faces inversées sur les formes fermées et adoucir les arêtes entre faces presque planes pour un aspect lisse. Le résultat est fait de triangles, mais le mappage des textures (UV) est reporté depuis les faces d\'origine : les textures gardent leur aspect.' },
  { t: 'Tout en local, sans vous bloquer', d: 'Le calcul tourne sur votre ordinateur : rien n\'est envoyé sur internet. Il se fait en arrière-plan, SketchUp reste donc utilisable ; vous voyez le temps écoulé et pouvez appuyer sur Annuler à tout moment.' },
  { t: 'Un exemple concret', d: 'Vous avez téléchargé un fauteuil sur internet : il a 480 000 faces et le modèle rame. Vous le sélectionnez, appuyez sur Aperçu et amenez le curseur à 90 % : les chiffres indiquent 480 000 → 48 000 faces, et le brouillon bleu ressemble toujours au même fauteuil. À 97 %, des arêtes apparaissent sur les accoudoirs : revenez à 93 % et confirmez. Vous appliquez : la copie légère prend la place de l\'original (ou se met à côté, si vous l\'avez conservé) avec ses tissus et matériaux, et le modèle redevient fluide. Si le résultat ne vous plaît pas, un Ctrl+Z et vous revenez au départ.' }
];
I18N_PLUGINS.es.demolition = I18N_PLUGINS.es.demolition || {};
I18N_PLUGINS.es.demolition.intro = [
  'robo demolition aligera los objetos con demasiados triángulos, por ejemplo los importados de otros programas o descargados de internet. Crea una versión más simple que conserva la forma pero pesa mucho menos.',
  'Sirve cuando el modelo va lento, el archivo es enorme o SketchUp se atasca. Ves el resultado como vista previa sobre el modelo y decides con un control deslizante cuánto simplificar, antes de aplicar.'
];
I18N_PLUGINS.es.demolition.main = [
  { t: 'Vista previa con control deslizante', d: 'La versión aligerada aparece en azul sobre el objeto: mueve el control para reducir más o menos y ve enseguida cómo cambia la forma.' },
  { t: 'Dos modos de simplificar', d: 'Uno favorece la calidad de la forma, el otro es muy rápido y muy ligero. Elige según el objeto.' },
  { t: 'Grupos y componentes siguen separados', d: 'Cada objeto se aligera en su sitio, sin fusionarse con los demás.' },
  { t: 'Materiales y etiquetas conservados', d: 'Colores, texturas y etiquetas quedan como antes, y las caras invertidas en formas cerradas se corrigen.' },
  { t: 'Todo en tu ordenador', d: 'El trabajo se hace en local, sin servicios en línea, y un solo Ctrl+Z lo restablece todo.' }
];
I18N_PLUGINS.es.demolition.how = [
  { t: 'El problema que resuelve', d: 'Cada superficie en SketchUp está hecha de caras, y un objeto curvo o escaneado puede tener cientos de miles. El modelo se vuelve lento, la vista va a tirones, el archivo pesa decenas de megabytes y el render sufre. Muchas de esas caras son invisibles a simple vista: en una superficie casi plana bastan muy pocos triángulos para el mismo aspecto. robo demolition elimina los inútiles y conserva los que cuentan.' },
  { t: 'Paso 1 · Elige qué aligerar', d: 'Selecciona caras sueltas, grupos o componentes, incluso muchos a la vez. La ventana muestra enseguida cuántas caras contiene la selección. Si es enorme, el plugin avisa de que el trabajo puede tardar y pregunta si quieres continuar.' },
  { t: 'Paso 2 · Mueve el control y mira', d: 'Con el control «Cantidad de demolición» decides cuánto quitar: cuanto más alto, más ligero el modelo. Pulsa Vista previa y un borrador del objeto simplificado se dibuja en azul sobre el original, con debajo los números «caras antes → después» y el porcentaje de reducción. Mueve el control y revisa el resultado hasta que la forma te convenza: nada cambia en el modelo hasta que confirmes.' },
  { t: 'Paso 3 · Aplica, o conserva el original', d: 'Con «Aplicar» el resultado entra en el modelo en una sola operación: un Ctrl+Z lo restablece todo. Por defecto el original se queda y al lado, en la misma posición, nace la copia reducida; si desactivas «Conservar el objeto original», el original se sustituye. Tras la vista previa, si modificas el modelo, el plugin te pide rehacerla, para no aplicar un resultado obsoleto.' },
  { t: 'Dos métodos de reducción', d: 'Quadric elimina primero los triángulos que menos cambian la forma, y es la elección cuando importa la calidad. Voxel divide el espacio en una cuadrícula de celdas y fusiona todo lo que está en la misma celda: es muy rápido y da resultados muy ligeros pero más toscos. En ambos casos el control significa lo mismo: cuánto se quita.' },
  { t: 'Motor incluido, nada que instalar', d: 'El motor de reducción está incluido en el plugin: no hacen falta Python ni otros programas, y funciona nada más instalar. El trabajo se hace en local, en segundo plano, y protege los bordes abiertos.' },
  { t: 'Objetos, materiales y bordes', d: 'Cada grupo y componente dentro de la selección se reduce en su sitio: sigue siendo un objeto separado, con su nombre y su posición, y no se fusiona con los demás. Los componentes usados varias veces se reducen una sola vez. Materiales (anverso y reverso) y etiquetas se conservan. Puedes proteger los bordes abiertos para que las superficies no se encojan, corregir las caras invertidas en formas cerradas y suavizar las aristas entre caras casi planas para un aspecto liso. El resultado está hecho de triángulos, pero el mapeado de las texturas (UV) se traslada desde las caras originales: las texturas mantienen su aspecto.' },
  { t: 'Todo en local, sin bloquearte', d: 'El cálculo corre en tu ordenador: no se envía nada por internet. Se hace en segundo plano, así que SketchUp sigue siendo utilizable; ves el tiempo transcurrido y puedes pulsar Cancelar en cualquier momento.' },
  { t: 'Un ejemplo concreto', d: 'Has descargado un sillón de internet: tiene 480.000 caras y el modelo se arrastra. Lo seleccionas, pulsas Vista previa y llevas el control al 90 %: los números muestran 480.000 → 48.000 caras, y el borrador azul sigue pareciendo el mismo sillón. Al 97 % empiezan a verse aristas en los reposabrazos: vuelves al 93 % y confirmas. Aplicas: la copia ligera ocupa el lugar del original (o se queda al lado, si lo conservaste) con sus telas y materiales, y el modelo vuelve a ir fluido. Si no te gusta, un Ctrl+Z y estás de nuevo al principio.' }
];
I18N_PLUGINS.en.fillet = I18N_PLUGINS.en.fillet || {};
I18N_PLUGINS.en.fillet.intro = [
  'robo fillet rounds the corner formed by two lines: it turns it into a soft curve, called a fillet, or into a chamfer. You click the two lines, type the radius and the corner is fixed.',
  'It is useful when drawing profiles, plans, furniture, sheet metal and any shape with edges to soften. Unlike other methods it works on any plane, even a sloped one, and even when the two lines don\'t actually touch.'
];
I18N_PLUGINS.en.fillet.main = [
  { t: 'Two clicks and a radius', d: 'You click the first line, then the second, type the radius in the model\'s units and confirm.' },
  { t: 'Live preview', d: 'As you change the radius you immediately see the resulting curve. The maximum possible radius is calculated for you, so you never get impossible fillets.' },
  { t: 'Fillet or chamfer', d: 'With a single segment you get a sharp chamfer, with more segments an increasingly smooth arc.' },
  { t: 'On any plane', d: 'It also works on sloped planes and in space, not just the horizontal plane.' },
  { t: 'Ready for the next fillet', d: 'After applying, the tool stays active and remembers radius and segments, so you can round corners one after another.' }
];
I18N_PLUGINS.en.fillet.how = [
  { t: 'The problem it solves', d: 'Rounding the corner between two edges in SketchUp means building the arc by hand, finding the right center, cutting the two lines at the tangent point and deleting the leftover pieces. On sloped planes it becomes slow and imprecise. robo fillet does it all with two clicks and a radius.' },
  { t: 'Step 1 · Choose the two lines', d: 'You start robo fillet and click the first line, which turns red, then the second, which turns blue. The lines must lie on the same plane: the tool checks this and calculates by itself the point where they meet, even when they don\'t actually touch (a "virtual corner").' },
  { t: 'Step 2 · Set radius and segments', d: 'Type the radius in your model\'s units and the number of segments, from 1 to 99. With 1 segment you get a sharp chamfer; with more segments an increasingly smooth arc. The maximum possible radius is calculated for you, so you never get impossible fillets.' },
  { t: 'Step 3 · Check the preview and apply', d: 'As you change the values you immediately see the resulting arc, drawn in green. When you like it, press Apply: the two lines are cut at the right point and the arc is created. A single Ctrl+Z undoes the fillet.' },
  { t: 'On any plane', d: 'The calculation happens on the plane of the two lines, whatever its orientation: horizontal, vertical or sloped in space. You don\'t have to rotate the view or build auxiliary planes.' },
  { t: 'Ready for the next fillet', d: 'After Apply the tool stays active and remembers radius and segments, so you can round corners one after another. If the lines didn\'t touch, it offers to join them; a guide point is left at the center of the arc.' },
  { t: 'A concrete example', d: 'You drew the outline of a counter in plan with four sharp corners and want to round them with a 10 cm radius. You start robo fillet, click the two lines of the first corner, type 10 and see the green arc. Press Apply and move to the next corner: the radius is already set, two clicks are enough. In under a minute the outline is complete and clean.' }
];
I18N_PLUGINS.de.fillet = I18N_PLUGINS.de.fillet || {};
I18N_PLUGINS.de.fillet.intro = [
  'robo fillet rundet die Ecke zweier Linien ab: Es verwandelt sie in eine weiche Kurve, eine Verrundung, oder in eine Fase. Sie klicken die beiden Linien an, geben den Radius ein, und die Ecke ist bearbeitet.',
  'Es ist nützlich beim Zeichnen von Profilen, Grundrissen, Möbeln, Blechteilen und jeder Form mit Kanten, die weicher werden sollen. Anders als andere Methoden funktioniert es auf jeder Ebene, auch geneigt, und auch wenn sich die beiden Linien gar nicht berühren.'
];
I18N_PLUGINS.de.fillet.main = [
  { t: 'Zwei Klicks und ein Radius', d: 'Sie klicken die erste Linie, dann die zweite, geben den Radius in den Einheiten des Modells ein und bestätigen.' },
  { t: 'Live-Vorschau', d: 'Während Sie den Radius ändern, sehen Sie sofort die entstehende Kurve. Der maximal mögliche Radius wird für Sie berechnet, sodass keine unmöglichen Verrundungen entstehen.' },
  { t: 'Verrundung oder Fase', d: 'Mit einem Segment erhalten Sie eine scharfe Fase, mit mehr Segmenten einen immer glatteren Bogen.' },
  { t: 'Auf jeder Ebene', d: 'Es funktioniert auch auf geneigten Ebenen und im Raum, nicht nur auf der waagerechten Ebene.' },
  { t: 'Bereit für die nächste Verrundung', d: 'Nach dem Anwenden bleibt das Werkzeug aktiv und merkt sich Radius und Segmente, sodass Sie Ecken nacheinander abrunden können.' }
];
I18N_PLUGINS.de.fillet.how = [
  { t: 'Das Problem, das es löst', d: 'Die Ecke zwischen zwei Kanten in SketchUp abzurunden heißt, den Bogen von Hand zu konstruieren, den richtigen Mittelpunkt zu finden, die beiden Linien am Tangentenpunkt zu kürzen und die Reste zu löschen. Auf geneigten Ebenen wird das langsam und ungenau. robo fillet erledigt alles mit zwei Klicks und einem Radius.' },
  { t: 'Schritt 1 · Die zwei Linien wählen', d: 'Sie starten robo fillet und klicken die erste Linie an, die sich rot färbt, dann die zweite, die blau wird. Die Linien müssen in derselben Ebene liegen: Das Werkzeug prüft das und berechnet selbst den Punkt, an dem sie sich treffen, auch wenn sie sich nicht wirklich berühren (eine „virtuelle Ecke“).' },
  { t: 'Schritt 2 · Radius und Segmente einstellen', d: 'Geben Sie den Radius in den Einheiten Ihres Modells und die Anzahl der Segmente von 1 bis 99 ein. Mit 1 Segment erhalten Sie eine scharfe Fase, mit mehr Segmenten einen immer glatteren Bogen. Der maximal mögliche Radius wird für Sie berechnet, sodass keine unmöglichen Verrundungen entstehen.' },
  { t: 'Schritt 3 · Vorschau prüfen und anwenden', d: 'Während Sie die Werte ändern, sehen Sie sofort den entstehenden Bogen, grün gezeichnet. Gefällt er Ihnen, klicken Sie auf Anwenden: Die beiden Linien werden an der richtigen Stelle gekürzt, und der Bogen wird erstellt. Ein einziges Strg+Z macht die Verrundung rückgängig.' },
  { t: 'Auf jeder Ebene', d: 'Die Berechnung erfolgt in der Ebene der beiden Linien, gleich welcher Ausrichtung: waagerecht, senkrecht oder im Raum geneigt. Sie müssen weder die Ansicht drehen noch Hilfsebenen bauen.' },
  { t: 'Bereit für die nächste Verrundung', d: 'Nach Anwenden bleibt das Werkzeug aktiv und merkt sich Radius und Segmente, sodass Sie Ecken nacheinander abrunden können. Berührten sich die Linien nicht, bietet es an, sie zu verbinden; in der Mitte des Bogens bleibt ein Hilfspunkt.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie haben die Kontur einer Theke im Grundriss mit vier scharfen Ecken gezeichnet und möchten sie mit 10 cm Radius abrunden. Sie starten robo fillet, klicken die beiden Linien der ersten Ecke an, geben 10 ein und sehen den grünen Bogen. Klicken Sie auf Anwenden und gehen Sie zur nächsten Ecke: Der Radius ist schon eingestellt, zwei Klicks genügen. In weniger als einer Minute ist die Kontur fertig und sauber.' }
];
I18N_PLUGINS.fr.fillet = I18N_PLUGINS.fr.fillet || {};
I18N_PLUGINS.fr.fillet.intro = [
  'robo fillet arrondit l\'angle formé par deux lignes : il le transforme en courbe douce, appelée congé, ou en chanfrein. Vous cliquez sur les deux lignes, saisissez le rayon et l\'angle est traité.',
  'Il sert pour le dessin de profils, de plans, de meubles, de tôlerie et de toute forme aux arêtes à adoucir. Contrairement à d\'autres méthodes, il fonctionne sur n\'importe quel plan, même incliné, et même quand les deux lignes ne se touchent pas vraiment.'
];
I18N_PLUGINS.fr.fillet.main = [
  { t: 'Deux clics et un rayon', d: 'Vous cliquez sur la première ligne, puis sur la seconde, saisissez le rayon dans les unités du modèle et confirmez.' },
  { t: 'Aperçu en direct', d: 'Pendant que vous changez le rayon, vous voyez tout de suite la courbe obtenue. Le rayon maximal possible est calculé pour vous, vous n\'obtenez donc jamais de congés impossibles.' },
  { t: 'Congé ou chanfrein', d: 'Avec un seul segment, vous obtenez un chanfrein net, avec plus de segments un arc de plus en plus lisse.' },
  { t: 'Sur n\'importe quel plan', d: 'Il fonctionne aussi sur des plans inclinés et dans l\'espace, pas seulement sur le plan horizontal.' },
  { t: 'Prêt pour le congé suivant', d: 'Après l\'application, l\'outil reste actif et mémorise rayon et segments, pour arrondir les angles les uns après les autres.' }
];
I18N_PLUGINS.fr.fillet.how = [
  { t: 'Le problème qu\'il résout', d: 'Arrondir l\'angle entre deux arêtes dans SketchUp oblige à construire l\'arc à la main, trouver le bon centre, couper les deux lignes au point de tangence et supprimer les morceaux restants. Sur des plans inclinés, c\'est lent et imprécis. robo fillet fait tout en deux clics et un rayon.' },
  { t: 'Étape 1 · Choisissez les deux lignes', d: 'Vous activez robo fillet et cliquez sur la première ligne, qui devient rouge, puis sur la seconde, qui devient bleue. Les lignes doivent être dans le même plan : l\'outil le vérifie et calcule lui-même le point où elles se rencontrent, même quand elles ne se touchent pas vraiment (un « angle virtuel »).' },
  { t: 'Étape 2 · Réglez rayon et segments', d: 'Saisissez le rayon dans les unités de votre modèle et le nombre de segments, de 1 à 99. Avec 1 segment, vous obtenez un chanfrein net ; avec plus de segments, un arc de plus en plus lisse. Le rayon maximal possible est calculé pour vous, vous n\'obtenez donc jamais de congés impossibles.' },
  { t: 'Étape 3 · Vérifiez l\'aperçu et appliquez', d: 'Pendant que vous changez les valeurs, vous voyez tout de suite l\'arc obtenu, dessiné en vert. Quand il vous plaît, appuyez sur Appliquer : les deux lignes sont coupées au bon point et l\'arc est créé. Un seul Ctrl+Z annule le congé.' },
  { t: 'Sur n\'importe quel plan', d: 'Le calcul se fait dans le plan des deux lignes, quelle que soit son orientation : horizontal, vertical ou incliné dans l\'espace. Pas besoin de tourner la vue ni de construire des plans auxiliaires.' },
  { t: 'Prêt pour le congé suivant', d: 'Après Appliquer, l\'outil reste actif et mémorise rayon et segments, pour arrondir les angles les uns après les autres. Si les lignes ne se touchaient pas, il propose de les joindre ; un point guide est laissé au centre de l\'arc.' },
  { t: 'Un exemple concret', d: 'Vous avez dessiné en plan le contour d\'un comptoir avec quatre angles vifs et voulez les arrondir avec un rayon de 10 cm. Vous activez robo fillet, cliquez sur les deux lignes du premier angle, saisissez 10 et voyez l\'arc vert. Appuyez sur Appliquer et passez à l\'angle suivant : le rayon est déjà réglé, deux clics suffisent. En moins d\'une minute, le contour est complet et propre.' }
];
I18N_PLUGINS.es.fillet = I18N_PLUGINS.es.fillet || {};
I18N_PLUGINS.es.fillet.intro = [
  'robo fillet redondea la esquina formada por dos líneas: la convierte en una curva suave, llamada empalme, o en un chaflán. Haces clic en las dos líneas, escribes el radio y la esquina queda resuelta.',
  'Sirve al dibujar perfiles, plantas, muebles, chapa y cualquier forma con aristas que suavizar. A diferencia de otros métodos funciona en cualquier plano, incluso inclinado, e incluso cuando las dos líneas no se tocan realmente.'
];
I18N_PLUGINS.es.fillet.main = [
  { t: 'Dos clics y un radio', d: 'Haces clic en la primera línea, luego en la segunda, escribes el radio en las unidades del modelo y confirmas.' },
  { t: 'Vista previa en vivo', d: 'Mientras cambias el radio ves enseguida la curva resultante. El radio máximo posible se calcula por ti, así nunca obtienes empalmes imposibles.' },
  { t: 'Empalme o chaflán', d: 'Con un solo segmento obtienes un chaflán neto, con más segmentos un arco cada vez más liso.' },
  { t: 'En cualquier plano', d: 'Funciona también en planos inclinados y en el espacio, no solo en el plano horizontal.' },
  { t: 'Listo para el siguiente empalme', d: 'Tras aplicar, la herramienta sigue activa y recuerda radio y segmentos, para redondear las esquinas una tras otra.' }
];
I18N_PLUGINS.es.fillet.how = [
  { t: 'El problema que resuelve', d: 'Redondear la esquina entre dos aristas en SketchUp obliga a construir el arco a mano, encontrar el centro correcto, cortar las dos líneas en el punto de tangencia y borrar los trozos sobrantes. En planos inclinados resulta lento e impreciso. robo fillet lo hace todo con dos clics y un radio.' },
  { t: 'Paso 1 · Elige las dos líneas', d: 'Activas robo fillet y haces clic en la primera línea, que se vuelve roja, y luego en la segunda, que se vuelve azul. Las líneas deben estar en el mismo plano: la herramienta lo comprueba y calcula sola el punto donde se encuentran, incluso cuando no se tocan realmente (una «esquina virtual»).' },
  { t: 'Paso 2 · Ajusta radio y segmentos', d: 'Escribe el radio en las unidades de tu modelo y el número de segmentos, de 1 a 99. Con 1 segmento obtienes un chaflán neto; con más segmentos, un arco cada vez más liso. El radio máximo posible se calcula por ti, así nunca obtienes empalmes imposibles.' },
  { t: 'Paso 3 · Revisa la vista previa y aplica', d: 'Mientras cambias los valores ves enseguida el arco resultante, dibujado en verde. Cuando te guste, pulsa Aplicar: las dos líneas se cortan en el punto correcto y se crea el arco. Un solo Ctrl+Z deshace el empalme.' },
  { t: 'En cualquier plano', d: 'El cálculo se hace en el plano de las dos líneas, sea cual sea su orientación: horizontal, vertical o inclinado en el espacio. No hace falta girar la vista ni construir planos auxiliares.' },
  { t: 'Listo para el siguiente empalme', d: 'Tras Aplicar, la herramienta sigue activa y recuerda radio y segmentos, para redondear las esquinas una tras otra. Si las líneas no se tocaban, propone unirlas; en el centro del arco queda un punto guía.' },
  { t: 'Un ejemplo concreto', d: 'Has dibujado en planta el contorno de una barra con cuatro esquinas vivas y quieres redondearlas con radio 10 cm. Activas robo fillet, haces clic en las dos líneas de la primera esquina, escribes 10 y ves el arco verde. Pulsa Aplicar y pasa a la esquina siguiente: el radio ya está ajustado, bastan dos clics. En menos de un minuto el contorno está completo y limpio.' }
];
I18N_PLUGINS.en.group_to_component = I18N_PLUGINS.en.group_to_component || {};
I18N_PLUGINS.en.group_to_component.intro = [
  'robo group to component turns groups into components and, above all, recognizes identical groups and makes them copies of the same component. Before converting, it shows you how many are the same and how many are unique.',
  'It is useful when the model is full of duplicate groups, such as chairs, windows or screws copied and pasted. With a single component the file weighs less and, editing one, all change. It is also a good preparation step for rendering and proxies.'
];
I18N_PLUGINS.en.group_to_component.main = [
  { t: 'Recognizes identical groups', d: 'It compares the shape of each group and gathers the identical ones, even if they are in different parts of the model.' },
  { t: 'Analysis before converting', d: 'You see how many groups are identical and how many unique, and decide whether to proceed.' },
  { t: 'Adjustable precision', d: 'You can choose how strict the comparison should be: faster or more precise.' },
  { t: 'Automatic names and numbering', d: 'You give the component a name and the copies are numbered in order.' }
];
I18N_PLUGINS.en.group_to_component.how = [
  { t: 'The problem it solves', d: 'A model full of duplicate groups, such as chairs or windows copied and pasted, weighs a lot and must be edited copy by copy. A group, unlike a component, doesn\'t share geometry with its copies. Telling by eye which groups are really the same is impossible. robo group to component recognizes them and turns them into copies of the same component.' },
  { t: 'Step 1 · Select the groups', d: 'Select the groups to convert, even hundreds. Open robo group to component: the panel analyzes the selection and shows you how many groups are identical and how many unique, before changing anything.' },
  { t: 'How it recognizes them', d: 'For each group a geometric "fingerprint" is calculated: number of faces, volume and vertex positions. Two groups with the same fingerprint are considered identical, even if they are in different places or rotated in the model.' },
  { t: 'Step 2 · Adjust the comparison', d: 'You can adjust the tolerance, meaning how much two shapes may differ to be considered equal. With vertex-by-vertex comparison ("Deep Vertex Hash") the analysis is slower but more rigorous: useful when similar but not identical shapes risk being merged.' },
  { t: 'Step 3 · Name, numbering and confirm', d: 'You give the component a name and choose automatic numbering: Name_1, Name_2… or 0001, 0002… You confirm and the identical groups become instances of the same definition: the geometry is stored only once.' },
  { t: 'What you get', d: 'The file becomes lighter, and editing a component changes all its copies. The model is also ready for light proxies and for rendering. A single Ctrl+Z restores everything.' },
  { t: 'A concrete example', d: 'You have a restaurant with 60 chairs, all groups copied and pasted. You select them and open robo group to component: the panel says "58 identical, 2 unique". You type the name "Chair", choose the numbering and confirm. Now there are two "Chair" components and the 58 copies share the same definition: the file weighs less and, if you change the seat color in one, it changes in all.' }
];
I18N_PLUGINS.de.group_to_component = I18N_PLUGINS.de.group_to_component || {};
I18N_PLUGINS.de.group_to_component.intro = [
  'robo group to component verwandelt Gruppen in Komponenten und erkennt vor allem identische Gruppen, die es zu Kopien derselben Komponente macht. Vor dem Umwandeln zeigt es Ihnen, wie viele gleich und wie viele einzigartig sind.',
  'Es ist nützlich, wenn das Modell voller doppelter Gruppen ist, etwa kopierter Stühle, Fenster oder Schrauben. Mit einer einzigen Komponente wird die Datei leichter, und bei Änderung einer ändern sich alle. Es ist auch ein guter Vorbereitungsschritt für Rendering und Proxys.'
];
I18N_PLUGINS.de.group_to_component.main = [
  { t: 'Erkennt identische Gruppen', d: 'Es vergleicht die Form jeder Gruppe und fasst die identischen zusammen, auch wenn sie an verschiedenen Stellen im Modell liegen.' },
  { t: 'Analyse vor der Umwandlung', d: 'Sie sehen, wie viele Gruppen identisch und wie viele einzigartig sind, und entscheiden, ob Sie fortfahren.' },
  { t: 'Einstellbare Genauigkeit', d: 'Sie können wählen, wie streng der Vergleich sein soll: schneller oder genauer.' },
  { t: 'Automatische Namen und Nummerierung', d: 'Sie geben der Komponente einen Namen, und die Kopien werden der Reihe nach nummeriert.' }
];
I18N_PLUGINS.de.group_to_component.how = [
  { t: 'Das Problem, das es löst', d: 'Ein Modell voller doppelter Gruppen, etwa kopierter Stühle oder Fenster, wiegt viel und muss Kopie für Kopie bearbeitet werden. Eine Gruppe teilt im Gegensatz zu einer Komponente ihre Geometrie nicht mit ihren Kopien. Mit bloßem Auge zu erkennen, welche Gruppen wirklich gleich sind, ist unmöglich. robo group to component erkennt sie und macht sie zu Kopien derselben Komponente.' },
  { t: 'Schritt 1 · Gruppen auswählen', d: 'Wählen Sie die umzuwandelnden Gruppen aus, auch Hunderte. Öffnen Sie robo group to component: Das Fenster analysiert die Auswahl und zeigt, wie viele Gruppen identisch und wie viele einzigartig sind, bevor etwas geändert wird.' },
  { t: 'Wie es sie erkennt', d: 'Für jede Gruppe wird ein geometrischer „Fingerabdruck“ berechnet: Anzahl der Flächen, Volumen und Position der Eckpunkte. Zwei Gruppen mit demselben Fingerabdruck gelten als identisch, auch wenn sie an verschiedenen Stellen liegen oder im Modell gedreht sind.' },
  { t: 'Schritt 2 · Vergleich einstellen', d: 'Sie können die Toleranz einstellen, also wie stark sich zwei Formen unterscheiden dürfen, um als gleich zu gelten. Beim Vergleich Eckpunkt für Eckpunkt („Deep Vertex Hash“) ist die Analyse langsamer, aber strenger: nützlich, wenn ähnliche, aber nicht identische Formen sonst zusammengelegt würden.' },
  { t: 'Schritt 3 · Name, Nummerierung und Bestätigung', d: 'Sie geben der Komponente einen Namen und wählen die automatische Nummerierung: Name_1, Name_2… oder 0001, 0002… Sie bestätigen, und die identischen Gruppen werden zu Instanzen derselben Definition: Die Geometrie wird nur einmal gespeichert.' },
  { t: 'Was Sie erhalten', d: 'Die Datei wird leichter, und beim Ändern einer Komponente ändern sich alle ihre Kopien. Das Modell ist außerdem bereit für leichte Proxys und für das Rendering. Ein einziges Strg+Z stellt alles wieder her.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie haben ein Restaurant mit 60 Stühlen, alle als kopierte Gruppen. Sie wählen sie aus und öffnen robo group to component: Das Fenster sagt „58 identisch, 2 einzigartig“. Sie geben den Namen „Stuhl“ ein, wählen die Nummerierung und bestätigen. Nun gibt es zwei „Stuhl“-Komponenten, und die 58 Kopien teilen sich dieselbe Definition: Die Datei wiegt weniger, und wenn Sie die Sitzfarbe bei einem ändern, ändert sie sich bei allen.' }
];
I18N_PLUGINS.fr.group_to_component = I18N_PLUGINS.fr.group_to_component || {};
I18N_PLUGINS.fr.group_to_component.intro = [
  'robo group to component transforme les groupes en composants et, surtout, reconnaît les groupes identiques et en fait des copies du même composant. Avant de convertir, il vous montre combien sont identiques et combien sont uniques.',
  'Il sert quand le modèle est plein de groupes dupliqués, comme des chaises, fenêtres ou vis copiées-collées. Avec un seul composant, le fichier est plus léger et, en modifiant un, tous changent. C\'est aussi une bonne étape de préparation pour le rendu et les proxys.'
];
I18N_PLUGINS.fr.group_to_component.main = [
  { t: 'Reconnaît les groupes identiques', d: 'Il compare la forme de chaque groupe et regroupe les identiques, même s\'ils sont à des endroits différents du modèle.' },
  { t: 'Analyse avant conversion', d: 'Vous voyez combien de groupes sont identiques et combien sont uniques, et décidez de poursuivre ou non.' },
  { t: 'Précision réglable', d: 'Vous pouvez choisir la rigueur de la comparaison : plus rapide ou plus précise.' },
  { t: 'Noms et numérotation automatiques', d: 'Vous donnez un nom au composant et les copies sont numérotées dans l\'ordre.' }
];
I18N_PLUGINS.fr.group_to_component.how = [
  { t: 'Le problème qu\'il résout', d: 'Un modèle plein de groupes dupliqués, comme des chaises ou des fenêtres copiées-collées, pèse lourd et doit être modifié copie par copie. Un groupe, contrairement à un composant, ne partage pas sa géométrie avec ses copies. Savoir à l\'œil quels groupes sont vraiment identiques est impossible. robo group to component les reconnaît et en fait des copies du même composant.' },
  { t: 'Étape 1 · Sélectionnez les groupes', d: 'Sélectionnez les groupes à convertir, même des centaines. Ouvrez robo group to component : le panneau analyse la sélection et vous montre combien de groupes sont identiques et combien sont uniques, avant de rien changer.' },
  { t: 'Comment il les reconnaît', d: 'Pour chaque groupe, une « empreinte » géométrique est calculée : nombre de faces, volume et position des sommets. Deux groupes avec la même empreinte sont considérés identiques, même s\'ils sont à des endroits différents ou pivotés dans le modèle.' },
  { t: 'Étape 2 · Réglez la comparaison', d: 'Vous pouvez régler la tolérance, c\'est-à-dire de combien deux formes peuvent différer pour être jugées égales. Avec la comparaison sommet par sommet (« Deep Vertex Hash »), l\'analyse est plus lente mais plus rigoureuse : utile quand des formes semblables mais non identiques risqueraient d\'être fusionnées.' },
  { t: 'Étape 3 · Nom, numérotation et confirmation', d: 'Vous donnez un nom au composant et choisissez la numérotation automatique : Nom_1, Nom_2… ou 0001, 0002… Vous confirmez et les groupes identiques deviennent des instances de la même définition : la géométrie n\'est stockée qu\'une fois.' },
  { t: 'Ce que vous obtenez', d: 'Le fichier devient plus léger, et modifier un composant change toutes ses copies. Le modèle est aussi prêt pour des proxys légers et pour le rendu. Un seul Ctrl+Z rétablit tout.' },
  { t: 'Un exemple concret', d: 'Vous avez un restaurant avec 60 chaises, toutes des groupes copiés-collés. Vous les sélectionnez et ouvrez robo group to component : le panneau indique « 58 identiques, 2 uniques ». Vous saisissez le nom « Chaise », choisissez la numérotation et confirmez. Il y a maintenant deux composants « Chaise » et les 58 copies partagent la même définition : le fichier pèse moins et, si vous changez la couleur de l\'assise dans l\'une, elle change dans toutes.' }
];
I18N_PLUGINS.es.group_to_component = I18N_PLUGINS.es.group_to_component || {};
I18N_PLUGINS.es.group_to_component.intro = [
  'robo group to component convierte grupos en componentes y, sobre todo, reconoce los grupos idénticos y los convierte en copias del mismo componente. Antes de convertir, te muestra cuántos son iguales y cuántos únicos.',
  'Sirve cuando el modelo está lleno de grupos duplicados, como sillas, ventanas o tornillos copiados y pegados. Con un solo componente el archivo pesa menos y, al editar uno, cambian todos. Es también un buen paso de preparación para el renderizado y los proxies.'
];
I18N_PLUGINS.es.group_to_component.main = [
  { t: 'Reconoce los grupos idénticos', d: 'Compara la forma de cada grupo y reúne los idénticos, aunque estén en puntos distintos del modelo.' },
  { t: 'Análisis antes de convertir', d: 'Ves cuántos grupos son idénticos y cuántos únicos, y decides si continuar.' },
  { t: 'Precisión ajustable', d: 'Puedes elegir lo estricta que debe ser la comparación: más rápida o más precisa.' },
  { t: 'Nombres y numeración automáticos', d: 'Das un nombre al componente y las copias se numeran en orden.' }
];
I18N_PLUGINS.es.group_to_component.how = [
  { t: 'El problema que resuelve', d: 'Un modelo lleno de grupos duplicados, como sillas o ventanas copiadas y pegadas, pesa mucho y hay que editarlo copia por copia. Un grupo, a diferencia de un componente, no comparte la geometría con sus copias. Saber a ojo qué grupos son realmente iguales es imposible. robo group to component los reconoce y los convierte en copias del mismo componente.' },
  { t: 'Paso 1 · Selecciona los grupos', d: 'Selecciona los grupos a convertir, incluso cientos. Abre robo group to component: el panel analiza la selección y te muestra cuántos grupos son idénticos y cuántos únicos, antes de cambiar nada.' },
  { t: 'Cómo los reconoce', d: 'Para cada grupo se calcula una «huella» geométrica: número de caras, volumen y posición de los vértices. Dos grupos con la misma huella se consideran idénticos, aunque estén en sitios distintos o girados en el modelo.' },
  { t: 'Paso 2 · Ajusta la comparación', d: 'Puedes ajustar la tolerancia, es decir, cuánto pueden diferir dos formas para considerarse iguales. Con la comparación vértice a vértice («Deep Vertex Hash») el análisis es más lento pero más riguroso: útil cuando formas parecidas pero no idénticas podrían fusionarse.' },
  { t: 'Paso 3 · Nombre, numeración y confirmación', d: 'Das un nombre al componente y eliges la numeración automática: Nombre_1, Nombre_2… o 0001, 0002… Confirmas y los grupos idénticos pasan a ser instancias de la misma definición: la geometría se guarda una sola vez.' },
  { t: 'Qué obtienes', d: 'El archivo se aligera, y al modificar un componente cambian todas sus copias. El modelo queda además listo para usar proxies ligeros y para el renderizado. Un solo Ctrl+Z lo restablece todo.' },
  { t: 'Un ejemplo concreto', d: 'Tienes un restaurante con 60 sillas, todas grupos copiados y pegados. Las seleccionas y abres robo group to component: el panel dice «58 idénticos, 2 únicos». Escribes el nombre «Silla», eliges la numeración y confirmas. Ahora hay dos componentes «Silla» y las 58 copias comparten la misma definición: el archivo pesa menos y, si cambias el color del asiento en una, cambia en todas.' }
];
I18N_PLUGINS.en.impact_object = I18N_PLUGINS.en.impact_object || {};
I18N_PLUGINS.en.impact_object.intro = [
  'robo impact object is a table that shows how much each component in the model weighs, also taking into account how many times it is repeated. In practice it tells you who is slowing SketchUp down.',
  'It is useful when the model is slow and you don\'t know where to start: trees, very detailed furniture or small objects repeated hundreds of times become immediately visible, so you know where to intervene.'
];
I18N_PLUGINS.en.impact_object.main = [
  { t: 'Ranking by weight', d: 'You sort the table and find the heaviest objects in a few seconds.' },
  { t: 'Counts repetitions too', d: 'A small object copied a thousand times can weigh more than a large unique one: the table shows it.' },
  { t: 'Nested levels', d: 'Components inside other components open like a tree, one level at a time.' },
  { t: 'Actions from the same row', d: 'You select the object in the model, isolate it, zoom to it or clean up unused components.' },
  { t: 'Size in MB on request', d: 'The weight in MB is calculated only when you ask, so large models don\'t slow down.' }
];
I18N_PLUGINS.en.impact_object.how = [
  { t: 'The problem it solves', d: 'A slow model is hard to diagnose: you can\'t see which object is weighing it down. Often the culprit is not the biggest object, but a small one copied hundreds of times, like a tree, a piece of furniture or a detail. robo impact object ranks all components by real weight.' },
  { t: 'Step 1 · Open the table', d: 'From the menu open robo impact object: a table appears with one row for each definition in the model and the columns Level, Entities, Instances, Total and MB. Components contained in other components expand as a tree: on opening you see only the main levels, a click opens the children.' },
  { t: 'How the weight is calculated', d: 'For each definition the number of entities (faces, edges, groups…) is counted, along with how many times it appears in the model. The product, entities × instances, is the real impact on the program, and is read in the Total column.' },
  { t: 'Step 2 · Sort and spot', d: 'Sort the table by Total and in a few seconds you see the heaviest rows. A small but heavily repeated object can weigh more than a large unique one: the table makes this effect visible.' },
  { t: 'Step 3 · Act from the row', d: 'For each row you can select the object in the model, isolate it and zoom, or clean up unused components. Selection is synchronized both ways: select in the model and the row is highlighted, and vice versa. After zooming, the state of the model is restored.' },
  { t: 'Size in MB on request', d: 'The weight in MB is calculated only when you ask, so very large models don\'t slow down when the table opens.' },
  { t: 'A concrete example', d: 'Your garden model is very slow. You open robo impact object and sort by Total: at the top is "Hedge", a small component of 800 entities copied 300 times. You select it, see where it is in the model and decide to replace it with a light proxy, perhaps with robo proxy manager. The model is fluid again.' }
];
I18N_PLUGINS.de.impact_object = I18N_PLUGINS.de.impact_object || {};
I18N_PLUGINS.de.impact_object.intro = [
  'robo impact object ist eine Tabelle, die zeigt, wie viel jede Komponente im Modell wiegt, auch unter Berücksichtigung, wie oft sie wiederholt wird. Praktisch sagt sie Ihnen, wer SketchUp ausbremst.',
  'Es ist nützlich, wenn das Modell langsam ist und Sie nicht wissen, wo Sie anfangen sollen: Bäume, sehr detaillierte Möbel oder hundertfach wiederholte kleine Objekte werden sofort sichtbar, sodass Sie wissen, wo Sie eingreifen müssen.'
];
I18N_PLUGINS.de.impact_object.main = [
  { t: 'Rangliste nach Gewicht', d: 'Sie sortieren die Tabelle und finden in wenigen Sekunden die schwersten Objekte.' },
  { t: 'Zählt auch die Wiederholungen', d: 'Ein kleines, tausendfach kopiertes Objekt kann mehr wiegen als ein großes einzelnes: Die Tabelle zeigt es.' },
  { t: 'Verschachtelte Ebenen', d: 'Komponenten in anderen Komponenten öffnen sich wie ein Baum, eine Ebene nach der anderen.' },
  { t: 'Aktionen aus derselben Zeile', d: 'Sie wählen das Objekt im Modell aus, isolieren es, zoomen darauf oder bereinigen unbenutzte Komponenten.' },
  { t: 'Größe in MB auf Anfrage', d: 'Das Gewicht in MB wird nur berechnet, wenn Sie danach fragen, sodass große Modelle nicht ausgebremst werden.' }
];
I18N_PLUGINS.de.impact_object.how = [
  { t: 'Das Problem, das es löst', d: 'Ein langsames Modell ist schwer zu diagnostizieren: Man sieht nicht, welches Objekt es belastet. Oft ist nicht das größte Objekt der Übeltäter, sondern ein kleines, hundertfach kopiertes, wie ein Baum, ein Möbelstück oder ein Detail. robo impact object ordnet alle Komponenten nach ihrem tatsächlichen Gewicht.' },
  { t: 'Schritt 1 · Tabelle öffnen', d: 'Öffnen Sie robo impact object über das Menü: Eine Tabelle erscheint mit einer Zeile je Definition im Modell und den Spalten Ebene, Elemente, Instanzen, Gesamt und MB. In anderen Komponenten enthaltene Komponenten klappen sich wie ein Baum auf: Beim Öffnen sehen Sie nur die Hauptebenen, ein Klick öffnet die Untergeordneten.' },
  { t: 'Wie das Gewicht berechnet wird', d: 'Für jede Definition wird die Anzahl der Elemente (Flächen, Kanten, Gruppen …) gezählt, sowie wie oft sie im Modell vorkommt. Das Produkt, Elemente × Instanzen, ist die tatsächliche Belastung des Programms und steht in der Spalte Gesamt.' },
  { t: 'Schritt 2 · Sortieren und erkennen', d: 'Sortieren Sie die Tabelle nach Gesamt, und in wenigen Sekunden sehen Sie die schwersten Zeilen. Ein kleines, aber oft wiederholtes Objekt kann mehr wiegen als ein großes einzelnes: Die Tabelle macht diesen Effekt sichtbar.' },
  { t: 'Schritt 3 · Aus der Zeile handeln', d: 'Zu jeder Zeile können Sie das Objekt im Modell auswählen, isolieren und darauf zoomen oder unbenutzte Komponenten bereinigen. Die Auswahl ist in beide Richtungen synchronisiert: Wählen Sie im Modell, wird die Zeile hervorgehoben, und umgekehrt. Nach dem Zoomen wird der Modellzustand wiederhergestellt.' },
  { t: 'Größe in MB auf Anfrage', d: 'Das Gewicht in MB wird nur berechnet, wenn Sie danach fragen, sodass sehr große Modelle beim Öffnen der Tabelle nicht ausgebremst werden.' },
  { t: 'Ein konkretes Beispiel', d: 'Ihr Gartenmodell ist sehr langsam. Sie öffnen robo impact object und sortieren nach Gesamt: Ganz oben steht „Hecke“, eine kleine Komponente mit 800 Elementen, 300-mal kopiert. Sie wählen sie aus, sehen, wo sie im Modell liegt, und beschließen, sie durch einen leichten Proxy zu ersetzen, vielleicht mit robo proxy manager. Das Modell läuft wieder flüssig.' }
];
I18N_PLUGINS.fr.impact_object = I18N_PLUGINS.fr.impact_object || {};
I18N_PLUGINS.fr.impact_object.intro = [
  'robo impact object est un tableau qui montre combien pèse chaque composant du modèle, en tenant compte aussi du nombre de fois où il est répété. En pratique, il vous dit qui ralentit SketchUp.',
  'Il sert quand le modèle est lent et que vous ne savez pas par où commencer : arbres, mobilier très détaillé ou petits objets répétés des centaines de fois deviennent immédiatement visibles, et vous savez où intervenir.'
];
I18N_PLUGINS.fr.impact_object.main = [
  { t: 'Classement par poids', d: 'Vous triez le tableau et trouvez en quelques secondes les objets les plus lourds.' },
  { t: 'Compte aussi les répétitions', d: 'Un petit objet copié mille fois peut peser plus qu\'un grand objet unique : le tableau le montre.' },
  { t: 'Niveaux imbriqués', d: 'Les composants dans d\'autres composants s\'ouvrent comme un arbre, un niveau à la fois.' },
  { t: 'Actions depuis la même ligne', d: 'Vous sélectionnez l\'objet dans le modèle, l\'isolez, zoomez dessus ou nettoyez les composants inutilisés.' },
  { t: 'Taille en Mo sur demande', d: 'Le poids en Mo n\'est calculé que lorsque vous le demandez, les grands modèles ne ralentissent donc pas.' }
];
I18N_PLUGINS.fr.impact_object.how = [
  { t: 'Le problème qu\'il résout', d: 'Un modèle lent est difficile à diagnostiquer : on ne voit pas quel objet l\'alourdit. Souvent le coupable n\'est pas le plus grand objet, mais un petit copié des centaines de fois, comme un arbre, un meuble ou un détail. robo impact object classe tous les composants par poids réel.' },
  { t: 'Étape 1 · Ouvrez le tableau', d: 'Depuis le menu, ouvrez robo impact object : un tableau apparaît avec une ligne par définition du modèle et les colonnes Niveau, Entités, Instances, Total et Mo. Les composants contenus dans d\'autres composants se déploient comme un arbre : à l\'ouverture, vous ne voyez que les niveaux principaux, un clic ouvre les enfants.' },
  { t: 'Comment le poids est calculé', d: 'Pour chaque définition, on compte le nombre d\'entités (faces, arêtes, groupes…) et le nombre de fois où elle apparaît dans le modèle. Le produit, entités × instances, est l\'impact réel sur le programme, et se lit dans la colonne Total.' },
  { t: 'Étape 2 · Triez et repérez', d: 'Triez le tableau par Total et en quelques secondes vous voyez les lignes les plus lourdes. Un petit objet très répété peut peser plus qu\'un grand objet unique : le tableau rend cet effet visible.' },
  { t: 'Étape 3 · Agissez depuis la ligne', d: 'Pour chaque ligne, vous pouvez sélectionner l\'objet dans le modèle, l\'isoler et zoomer, ou nettoyer les composants inutilisés. La sélection est synchronisée dans les deux sens : vous sélectionnez dans le modèle et la ligne est surlignée, et inversement. Après le zoom, l\'état du modèle est rétabli.' },
  { t: 'Taille en Mo sur demande', d: 'Le poids en Mo n\'est calculé que lorsque vous le demandez, les très grands modèles ne ralentissent donc pas à l\'ouverture du tableau.' },
  { t: 'Un exemple concret', d: 'Votre modèle de jardin est très lent. Vous ouvrez robo impact object et triez par Total : en tête, « Haie », un petit composant de 800 entités copié 300 fois. Vous le sélectionnez, voyez où il se trouve dans le modèle et décidez de le remplacer par un proxy léger, par exemple avec robo proxy manager. Le modèle redevient fluide.' }
];
I18N_PLUGINS.es.impact_object = I18N_PLUGINS.es.impact_object || {};
I18N_PLUGINS.es.impact_object.intro = [
  'robo impact object es una tabla que muestra cuánto pesa cada componente del modelo, teniendo en cuenta también cuántas veces se repite. En la práctica te dice quién está ralentizando SketchUp.',
  'Sirve cuando el modelo va lento y no sabes por dónde empezar: árboles, mobiliario muy detallado u objetos pequeños repetidos cientos de veces se hacen visibles de inmediato, y sabes dónde intervenir.'
];
I18N_PLUGINS.es.impact_object.main = [
  { t: 'Clasificación por peso', d: 'Ordenas la tabla y encuentras en pocos segundos los objetos más pesados.' },
  { t: 'Cuenta también las repeticiones', d: 'Un objeto pequeño copiado mil veces puede pesar más que uno grande y único: la tabla lo muestra.' },
  { t: 'Niveles anidados', d: 'Los componentes dentro de otros componentes se abren como un árbol, un nivel cada vez.' },
  { t: 'Acciones desde la misma fila', d: 'Seleccionas el objeto en el modelo, lo aíslas, haces zoom o limpias los componentes sin usar.' },
  { t: 'Tamaño en MB a petición', d: 'El peso en MB se calcula solo cuando lo pides, así los modelos grandes no se ralentizan.' }
];
I18N_PLUGINS.es.impact_object.how = [
  { t: 'El problema que resuelve', d: 'Un modelo lento es difícil de diagnosticar: no se ve qué objeto lo recarga. A menudo el culpable no es el objeto más grande, sino uno pequeño copiado cientos de veces, como un árbol, un mueble o un detalle. robo impact object clasifica todos los componentes por su peso real.' },
  { t: 'Paso 1 · Abre la tabla', d: 'Desde el menú abre robo impact object: aparece una tabla con una fila por cada definición del modelo y las columnas Nivel, Entidades, Instancias, Total y MB. Los componentes contenidos en otros componentes se expanden como un árbol: al abrir solo ves los niveles principales, un clic abre los hijos.' },
  { t: 'Cómo se calcula el peso', d: 'Para cada definición se cuenta el número de entidades (caras, aristas, grupos…) y cuántas veces aparece en el modelo. El producto, entidades × instancias, es el impacto real en el programa, y se lee en la columna Total.' },
  { t: 'Paso 2 · Ordena y localiza', d: 'Ordena la tabla por Total y en pocos segundos ves las filas más pesadas. Un objeto pequeño pero muy repetido puede pesar más que uno grande y único: la tabla hace visible este efecto.' },
  { t: 'Paso 3 · Actúa desde la fila', d: 'Para cada fila puedes seleccionar el objeto en el modelo, aislarlo y hacer zoom, o limpiar los componentes sin usar. La selección está sincronizada en los dos sentidos: seleccionas en el modelo y se resalta la fila, y viceversa. Tras el zoom, se restablece el estado del modelo.' },
  { t: 'Tamaño en MB a petición', d: 'El peso en MB se calcula solo cuando lo pides, así los modelos muy grandes no se ralentizan al abrir la tabla.' },
  { t: 'Un ejemplo concreto', d: 'Tu modelo de jardín va lentísimo. Abres robo impact object y ordenas por Total: arriba está «Seto», un pequeño componente de 800 entidades copiado 300 veces. Lo seleccionas, ves dónde está en el modelo y decides sustituirlo por un proxy ligero, quizá con robo proxy manager. El modelo vuelve a ir fluido.' }
];
I18N_PLUGINS.en.library_explorer = I18N_PLUGINS.en.library_explorer || {};
I18N_PLUGINS.en.library_explorer.intro = [
  'robo library explorer is a panel for browsing your libraries of components and materials with real previews, like a gallery. You point to the folders where you keep your files and find them all in one place.',
  'It is useful when you have hundreds of .skp and .skm files and don\'t want to open them one by one to see what they contain. You search by name or tag, find the object you need and insert it into the model with a click.'
];
I18N_PLUGINS.en.library_explorer.main = [
  { t: 'Real previews', d: 'You see the real image of each component and each material, not just the file name.' },
  { t: 'One-click insertion', d: 'Click a component and you insert it into the model, click a material and you apply it to the selection.' },
  { t: 'Search, filter and organize', d: 'Search by name, tags to classify objects, and a heart for favorites.' },
  { t: 'One list per folder', d: 'Each folder you add becomes a list with its subfolders. The files on disk are not touched.' },
  { t: 'Views of your choice', d: 'Switch from a detailed list to small, medium or large icons, depending on how you like to work.' },
  { t: 'Smart tools', d: 'See which library items are in the model, find duplicate files even under other names and the files to check (heavy, many faces).' },
  { t: 'Measures and similar objects', d: 'The plugin reads the measures and faces of every file: filter by width, depth and height and find similar objects.' },
  { t: 'Many cards at once, coloured tags', d: 'Ctrl or Shift + click to give tags and favorites to many files at once; coloured tags and tags suggested from the name and materials.' },
  { t: 'Place on faces, 3D preview, team', d: 'Alt + click places the object on faces and lines; rotating 3D preview; team folder with shared tags and favorites.' }
];
I18N_PLUGINS.en.library_explorer.how = [
  { t: 'The problem it solves', d: 'Anyone who has worked for years has hundreds of components and materials scattered across many folders. Finding one means opening files one by one or remembering the exact name. robo library explorer gathers them in a single panel, with real previews, and inserts them into the model with a click.' },
  { t: 'Step 1 · Add your folders', d: 'Press "Folder" and choose your library folder. Each folder you add becomes a list of its own, with its subfolders. You can also rename the displayed name (right-click › Edit Name) without touching the folder on disk: your files are never modified.' },
  { t: 'Real previews', d: 'For .skp files the preview is the image SketchUp saved inside the file; for .skm materials it is obtained by loading them into the model for an instant. Missing previews are created in the background. For many files the image is read straight from the start of the .skp, without opening it, and the scan explores each folder only once: refreshing is quick.' },
  { t: 'Step 2 · Browse, filter, search', d: 'Choose the detail view or small, medium or large icons. Search by name, label objects with tags and mark favorites with the heart to find them again right away.' },
  { t: 'Step 3 · Insert with a click', d: 'Click a component and it is inserted into the model; click a material and it is applied to the selection. If a component was saved with a SketchUp version newer than yours, it is inserted as with File › Import (SketchUp warns you) instead of failing. Empty files are not listed.' },
  { t: 'Proxy, 3D Warehouse and cloud', d: 'For objects created with robo proxy manager it also shows the proxy. A button opens the 3D Warehouse to download models into the library. Cloud backup saves the list in a OneDrive or Google Drive folder: your password never goes through the plugin.' },
  { t: 'Safety', d: 'The plugin deletes files only inside the library folders, and only after your confirmation.' },
  { t: 'A concrete example', d: 'You are furnishing a bathroom and remember having a "white, round" sink somewhere among 400 files. You open robo library explorer, type "sink" in the search and see three previews. You click the right one and the component enters the model. You mark it with the heart: next time you find it among the favorites.' },
  { t: 'What is new in version 1.7', d: 'Tools button (In the model, Duplicates, Files to check, Filter by measures); the measures and faces of every file; a green mark on the cards of the objects that are in the model and an orange arrow when the library file is newer, with Update in the model (a single Undo); Recent and Most used lists; selection of several cards; coloured and suggested tags; place on faces and lines with Alt + click; 3D preview; similar objects; team folder. When it opens, the plugin only checks whether something was added and works only on the new files, with a bar that shows what it is doing. The plugin never changes the files of the library.' }
];
I18N_PLUGINS.de.library_explorer = I18N_PLUGINS.de.library_explorer || {};
I18N_PLUGINS.de.library_explorer.intro = [
  'robo library explorer ist ein Fenster, um Ihre Bibliotheken von Komponenten und Materialien mit echten Vorschaubildern wie in einer Galerie zu durchsuchen. Sie geben die Ordner an, in denen Sie Ihre Dateien aufbewahren, und finden alles an einem Ort.',
  'Es ist nützlich, wenn Sie Hunderte .skp- und .skm-Dateien haben und nicht jede einzeln öffnen wollen, um zu sehen, was sie enthält. Sie suchen nach Name oder Tag, finden das gewünschte Objekt und fügen es mit einem Klick ins Modell ein.'
];
I18N_PLUGINS.de.library_explorer.main = [
  { t: 'Echte Vorschaubilder', d: 'Sie sehen das echte Bild jeder Komponente und jedes Materials, nicht nur den Dateinamen.' },
  { t: 'Einfügen mit einem Klick', d: 'Klicken Sie auf eine Komponente, und sie wird ins Modell eingefügt; klicken Sie auf ein Material, und es wird auf die Auswahl angewendet.' },
  { t: 'Suchen, filtern und ordnen', d: 'Suche nach Name, Tags zur Klassifizierung der Objekte und ein Herz für Favoriten.' },
  { t: 'Eine Liste je Ordner', d: 'Jeder hinzugefügte Ordner wird zu einer Liste mit seinen Unterordnern. Die Dateien auf der Festplatte werden nicht angetastet.' },
  { t: 'Ansichten nach Wahl', d: 'Wechseln Sie von der Detailliste zu kleinen, mittleren oder großen Symbolen, je nachdem, wie Sie gern arbeiten.' },
  { t: 'Clevere Werkzeuge', d: 'Sieh, welche Elemente der Bibliothek im Modell sind, finde doppelte Dateien auch unter anderem Namen und zu prüfende Dateien (schwer, viele Flächen).' },
  { t: 'Maße und ähnliche Objekte', d: 'Das Plugin liest Maße und Flächen jeder Datei: filtere nach Breite, Tiefe und Höhe und finde ähnliche Objekte.' },
  { t: 'Viele Karten auf einmal, farbige Tags', d: 'Strg oder Umschalt + Klick, um vielen Dateien gleichzeitig Tags und Favoriten zu geben; farbige Tags und Vorschläge aus Name und Materialien.' },
  { t: 'Auf Flächen setzen, 3D-Vorschau, Team', d: 'Alt + Klick setzt das Objekt auf Flächen und Linien; drehbare 3D-Vorschau; Teamordner mit geteilten Tags und Favoriten.' }
];
I18N_PLUGINS.de.library_explorer.how = [
  { t: 'Das Problem, das es löst', d: 'Wer seit Jahren arbeitet, hat Hunderte Komponenten und Materialien in vielen Ordnern verstreut. Eine zu finden bedeutet, Dateien einzeln zu öffnen oder sich den genauen Namen zu merken. robo library explorer sammelt sie in einem Fenster, mit echten Vorschaubildern, und fügt sie mit einem Klick ins Modell ein.' },
  { t: 'Schritt 1 · Ihre Ordner hinzufügen', d: 'Klicken Sie auf „Ordner“ und wählen Sie Ihren Bibliotheksordner. Jeder hinzugefügte Ordner wird zu einer eigenen Liste mit seinen Unterordnern. Sie können den angezeigten Namen auch umbenennen (Rechtsklick › Edit Name), ohne den Ordner auf der Festplatte anzutasten: Ihre Dateien werden nie verändert.' },
  { t: 'Echte Vorschaubilder', d: 'Bei .skp-Dateien ist die Vorschau das Bild, das SketchUp in der Datei gespeichert hat; bei .skm-Materialien wird es gewonnen, indem sie kurz ins Modell geladen werden. Fehlende Vorschauen werden im Hintergrund erstellt. Bei vielen Dateien wird das Bild direkt vom Anfang der .skp gelesen, ohne sie zu öffnen, und der Scan durchsucht jeden Ordner nur einmal: Das Aktualisieren geht schnell.' },
  { t: 'Schritt 2 · Durchsuchen, filtern, suchen', d: 'Wählen Sie die Detailansicht oder kleine, mittlere oder große Symbole. Suchen Sie nach Name, versehen Sie Objekte mit Tags und markieren Sie Favoriten mit dem Herz, um sie sofort wiederzufinden.' },
  { t: 'Schritt 3 · Mit einem Klick einfügen', d: 'Klicken Sie auf eine Komponente, und sie wird ins Modell eingefügt; klicken Sie auf ein Material, und es wird auf die Auswahl angewendet. Wurde eine Komponente mit einer neueren SketchUp-Version als Ihrer gespeichert, wird sie wie bei Datei › Importieren eingefügt (SketchUp warnt Sie), statt zu scheitern. Leere Dateien werden nicht aufgelistet.' },
  { t: 'Proxy, 3D Warehouse und Cloud', d: 'Bei mit robo proxy manager erstellten Objekten zeigt es auch den Proxy an. Eine Schaltfläche öffnet das 3D Warehouse, um Modelle in die Bibliothek herunterzuladen. Das Cloud-Backup speichert die Liste in einem OneDrive- oder Google-Drive-Ordner: Ihr Passwort läuft nie über das Plugin.' },
  { t: 'Sicherheit', d: 'Das Plugin löscht Dateien nur innerhalb der Bibliotheksordner, und nur nach Ihrer Bestätigung.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie richten ein Bad ein und erinnern sich, irgendwo unter 400 Dateien ein „weißes, rundes“ Waschbecken zu haben. Sie öffnen robo library explorer, geben „Waschbecken“ in die Suche ein und sehen drei Vorschauen. Sie klicken auf die richtige, und die Komponente kommt ins Modell. Sie markieren sie mit dem Herz: Beim nächsten Mal finden Sie sie bei den Favoriten.' },
  { t: 'Neu in Version 1.7', d: 'Knopf Werkzeuge (Im Modell, Duplikate, Zu prüfende Dateien, Nach Maßen filtern); Maße und Flächen jeder Datei; grünes Zeichen auf den Karten der Objekte im Modell und oranger Pfeil, wenn die Datei der Bibliothek neuer ist, mit Im Modell aktualisieren (ein Rückgängig); Listen Zuletzt und Meistgenutzt; Auswahl mehrerer Karten; farbige und vorgeschlagene Tags; auf Flächen und Linien setzen mit Alt + Klick; 3D-Vorschau; ähnliche Objekte; Teamordner. Beim Öffnen prüft das Plugin nur, ob etwas hinzugekommen ist, und arbeitet nur an den neuen Dateien, mit einem Balken, der zeigt, was es tut. Das Plugin ändert die Dateien der Bibliothek nie.' }
];
I18N_PLUGINS.fr.library_explorer = I18N_PLUGINS.fr.library_explorer || {};
I18N_PLUGINS.fr.library_explorer.intro = [
  'robo library explorer est un panneau pour parcourir vos bibliothèques de composants et de matériaux avec de vraies miniatures, comme dans une galerie. Vous indiquez les dossiers où vous rangez vos fichiers et les retrouvez tous au même endroit.',
  'Il sert quand vous avez des centaines de fichiers .skp et .skm et ne voulez pas les ouvrir un par un pour voir ce qu\'ils contiennent. Vous cherchez par nom ou par tag, trouvez l\'objet voulu et l\'insérez dans le modèle d\'un clic.'
];
I18N_PLUGINS.fr.library_explorer.main = [
  { t: 'Vraies miniatures', d: 'Vous voyez l\'image réelle de chaque composant et de chaque matériau, pas seulement le nom du fichier.' },
  { t: 'Insertion en un clic', d: 'Cliquez sur un composant pour l\'insérer dans le modèle, sur un matériau pour l\'appliquer à la sélection.' },
  { t: 'Rechercher, filtrer, organiser', d: 'Recherche par nom, tags pour classer les objets et cœur pour les favoris.' },
  { t: 'Une liste par dossier', d: 'Chaque dossier ajouté devient une liste avec ses sous-dossiers. Les fichiers sur le disque ne sont pas touchés.' },
  { t: 'Vues au choix', d: 'Passez de la liste détaillée aux petites, moyennes ou grandes icônes, selon votre façon de travailler.' },
  { t: 'Outils intelligents', d: 'Voyez quels éléments de la bibliothèque sont dans le modèle, trouvez les doublons même sous d’autres noms et les fichiers à vérifier (lourds, beaucoup de faces).' },
  { t: 'Mesures et objets semblables', d: 'Le plugin lit les mesures et les faces de chaque fichier : filtrez par largeur, profondeur et hauteur et trouvez les objets semblables.' },
  { t: 'Plusieurs fiches à la fois, tags colorés', d: 'Ctrl ou Maj + clic pour donner tags et favoris à beaucoup de fichiers à la fois ; tags colorés et tags suggérés par le nom et les matériaux.' },
  { t: 'Pose sur les faces, aperçu 3D, équipe', d: 'Alt + clic pose l’objet sur les faces et les lignes ; aperçu 3D orientable ; dossier d’équipe avec tags et favoris partagés.' }
];
I18N_PLUGINS.fr.library_explorer.how = [
  { t: 'Le problème qu\'il résout', d: 'Quand on travaille depuis des années, on a des centaines de composants et de matériaux éparpillés dans de nombreux dossiers. En trouver un oblige à ouvrir les fichiers un par un ou à se souvenir du nom exact. robo library explorer les réunit dans un seul panneau, avec de vraies miniatures, et les insère dans le modèle d\'un clic.' },
  { t: 'Étape 1 · Ajoutez vos dossiers', d: 'Appuyez sur « Dossier » et choisissez le dossier de votre bibliothèque. Chaque dossier ajouté devient une liste à part, avec ses sous-dossiers. Vous pouvez aussi renommer le nom affiché (clic droit › Edit Name) sans toucher au dossier sur le disque : vos fichiers ne sont jamais modifiés.' },
  { t: 'Vraies miniatures', d: 'Pour les fichiers .skp, la miniature est l\'image que SketchUp a enregistrée dans le fichier ; pour les matériaux .skm, elle est obtenue en les chargeant un instant dans le modèle. Les miniatures manquantes sont créées en arrière-plan. Pour de nombreux fichiers, l\'image est lue directement au début du .skp, sans l\'ouvrir, et l\'analyse n\'explore chaque dossier qu\'une fois : l\'actualisation est rapide.' },
  { t: 'Étape 2 · Parcourez, filtrez, cherchez', d: 'Choisissez la vue détaillée ou les petites, moyennes ou grandes icônes. Cherchez par nom, étiquetez les objets avec des tags et marquez les favoris avec le cœur pour les retrouver tout de suite.' },
  { t: 'Étape 3 · Insérez d\'un clic', d: 'Cliquez sur un composant et il est inséré dans le modèle ; cliquez sur un matériau et il est appliqué à la sélection. Si un composant a été enregistré avec une version de SketchUp plus récente que la vôtre, il est inséré comme avec Fichier › Importer (SketchUp vous avertit) au lieu d\'échouer. Les fichiers vides ne sont pas listés.' },
  { t: 'Proxy, 3D Warehouse et cloud', d: 'Pour les objets créés avec robo proxy manager, il affiche aussi le proxy. Un bouton ouvre le 3D Warehouse pour télécharger des modèles dans la bibliothèque. La sauvegarde dans le cloud enregistre la liste dans un dossier OneDrive ou Google Drive : votre mot de passe ne passe jamais par le plugin.' },
  { t: 'Sécurité', d: 'Le plugin ne supprime des fichiers que dans les dossiers de bibliothèque, et seulement après votre confirmation.' },
  { t: 'Un exemple concret', d: 'Vous aménagez une salle de bains et vous vous souvenez d\'avoir un lavabo « blanc, rond » quelque part parmi 400 fichiers. Vous ouvrez robo library explorer, saisissez « lavabo » dans la recherche et voyez trois miniatures. Vous cliquez sur la bonne et le composant entre dans le modèle. Vous le marquez avec le cœur : la prochaine fois, vous le trouvez parmi les favoris.' },
  { t: 'Nouveautés de la version 1.7', d: 'Bouton Outils (Dans le modèle, Doublons, Fichiers à vérifier, Filtrer par mesures) ; les mesures et les faces de chaque fichier ; une marque verte sur les fiches des objets présents dans le modèle et une flèche orange quand le fichier de la bibliothèque est plus récent, avec Mettre à jour dans le modèle (une seule annulation) ; listes Récents et Plus utilisés ; sélection de plusieurs fiches ; tags colorés et suggérés ; pose sur faces et lignes avec Alt + clic ; aperçu 3D ; objets semblables ; dossier d’équipe. À l’ouverture, le plugin vérifie seulement si quelque chose a été ajouté et ne travaille que sur les nouveaux fichiers, avec une barre qui montre ce qu’il fait. Le plugin ne modifie jamais les fichiers de la bibliothèque.' }
];
I18N_PLUGINS.es.library_explorer = I18N_PLUGINS.es.library_explorer || {};
I18N_PLUGINS.es.library_explorer.intro = [
  'robo library explorer es un panel para explorar tus bibliotecas de componentes y materiales con miniaturas reales, como en una galería. Indicas las carpetas donde guardas tus archivos y los encuentras todos en un mismo lugar.',
  'Sirve cuando tienes cientos de archivos .skp y .skm y no quieres abrirlos uno a uno para ver qué contienen. Buscas por nombre o etiqueta, encuentras el objeto que necesitas y lo insertas en el modelo con un clic.'
];
I18N_PLUGINS.es.library_explorer.main = [
  { t: 'Miniaturas reales', d: 'Ves la imagen real de cada componente y de cada material, no solo el nombre del archivo.' },
  { t: 'Inserción con un clic', d: 'Haz clic en un componente y lo insertas en el modelo, haz clic en un material y lo aplicas a la selección.' },
  { t: 'Buscar, filtrar y organizar', d: 'Búsqueda por nombre, etiquetas para clasificar los objetos y corazón para los favoritos.' },
  { t: 'Una lista por carpeta', d: 'Cada carpeta añadida se convierte en una lista con sus subcarpetas. Los archivos del disco no se tocan.' },
  { t: 'Vistas a elegir', d: 'Pasa de la lista con detalles a iconos pequeños, medianos o grandes, según cómo prefieras trabajar.' },
  { t: 'Herramientas inteligentes', d: 'Ves qué elementos de la biblioteca están en el modelo, encuentras archivos duplicados aunque tengan otro nombre y los archivos que revisar (pesados, muchas caras).' },
  { t: 'Medidas y objetos parecidos', d: 'El plugin lee las medidas y caras de cada archivo: filtras por ancho, profundidad y alto y encuentras objetos parecidos.' },
  { t: 'Varias fichas a la vez, etiquetas de color', d: 'Ctrl o Mayús + clic para dar etiquetas y favoritos a muchos archivos a la vez; etiquetas de color y sugeridas por el nombre y los materiales.' },
  { t: 'Colocar en caras, vista 3D, equipo', d: 'Alt + clic coloca el objeto en caras y líneas; vista previa 3D giratoria; carpeta de equipo con etiquetas y favoritos compartidos.' }
];
I18N_PLUGINS.es.library_explorer.how = [
  { t: 'El problema que resuelve', d: 'Quien trabaja desde hace años tiene cientos de componentes y materiales repartidos en muchas carpetas. Encontrar uno obliga a abrir archivos uno a uno o a recordar el nombre exacto. robo library explorer los reúne en un solo panel, con miniaturas reales, y los inserta en el modelo con un clic.' },
  { t: 'Paso 1 · Añade tus carpetas', d: 'Pulsa «Carpeta» y elige la carpeta de tu biblioteca. Cada carpeta añadida se convierte en una lista propia, con sus subcarpetas. También puedes renombrar el nombre mostrado (clic derecho › Edit Name) sin tocar la carpeta del disco: tus archivos nunca se modifican.' },
  { t: 'Miniaturas reales', d: 'Para los archivos .skp la miniatura es la imagen que SketchUp guardó dentro del archivo; para los materiales .skm se obtiene cargándolos un instante en el modelo. Las miniaturas que faltan se crean en segundo plano. Para muchos archivos la imagen se lee directamente del inicio del .skp, sin abrirlo, y el escaneo explora cada carpeta una sola vez: la actualización es rápida.' },
  { t: 'Paso 2 · Explora, filtra, busca', d: 'Elige la vista con detalles o iconos pequeños, medianos o grandes. Busca por nombre, etiqueta los objetos con tags y marca los favoritos con el corazón para encontrarlos enseguida.' },
  { t: 'Paso 3 · Inserta con un clic', d: 'Haz clic en un componente y se inserta en el modelo; haz clic en un material y se aplica a la selección. Si un componente se guardó con una versión de SketchUp más reciente que la tuya, se inserta como con Archivo › Importar (SketchUp te avisa) en lugar de fallar. Los archivos vacíos no se listan.' },
  { t: 'Proxy, 3D Warehouse y nube', d: 'Para los objetos creados con robo proxy manager muestra también el proxy. Un botón abre el 3D Warehouse para descargar modelos a la biblioteca. La copia de seguridad en la nube guarda la lista en una carpeta de OneDrive o Google Drive: tu contraseña nunca pasa por el plugin.' },
  { t: 'Seguridad', d: 'El plugin elimina archivos solo dentro de las carpetas de la biblioteca, y solo tras tu confirmación.' },
  { t: 'Un ejemplo concreto', d: 'Estás amueblando un baño y recuerdas tener un lavabo «blanco, redondo» en algún lugar entre 400 archivos. Abres robo library explorer, escribes «lavabo» en la búsqueda y ves tres miniaturas. Haces clic en la correcta y el componente entra en el modelo. Lo marcas con el corazón: la próxima vez lo encuentras entre los favoritos.' },
  { t: 'Novedades de la versión 1.7', d: 'Botón Herramientas (En el modelo, Duplicados, Archivos que revisar, Filtrar por medidas); las medidas y caras de cada archivo; marca verde en las fichas de los objetos que están en el modelo y flecha naranja cuando el archivo de la biblioteca es más nuevo, con Actualizar en el modelo (un solo Deshacer); listas Recientes y Más usados; selección de varias fichas; etiquetas de color y sugeridas; colocar en caras y líneas con Alt + clic; vista previa 3D; objetos parecidos; carpeta de equipo. Al abrirse, el plugin solo comprueba si se añadió algo y trabaja solo con los archivos nuevos, con una barra que muestra lo que hace. El plugin nunca modifica los archivos de la biblioteca.' }
];
I18N_PLUGINS.en.proxy_manager = I18N_PLUGINS.en.proxy_manager || {};
I18N_PLUGINS.en.proxy_manager.intro = [
  'robo proxy manager replaces very heavy objects, such as trees, people and detailed furniture, with light placeholders called proxies. The original is saved in a file and always stays recoverable.',
  'It is useful for working smoothly in large scenes: you orbit, zoom and draw without stutter. When you need the detail, for example for rendering, you restore the originals with a click.'
];
I18N_PLUGINS.en.proxy_manager.main = [
  { t: 'Two proxy types', d: 'A simple box, the lightest, or a simplified version that still resembles the real shape.' },
  { t: 'The original is safe', d: 'It is saved on disk in a dedicated folder: the model gets lighter without losing anything.' },
  { t: 'Restore when needed', d: 'You go back to the real object from the panel or with a right-click.' },
  { t: 'List of all proxies', d: 'The Manager shows the model\'s proxies and flags those with missing or damaged files, helping you relink them.' }
];
I18N_PLUGINS.en.proxy_manager.how = [
  { t: 'The problem it solves', d: 'Trees, people and detailed furniture can each have hundreds of thousands of faces. In a scene with many such objects, orbiting or zooming becomes impossible. Deleting them to lighten the model loses the work. robo proxy manager replaces them with light placeholders and keeps the originals, which you can get back at any time.' },
  { t: 'Step 1 · Select and choose the type', d: 'Select the heavy objects and choose the proxy type. The Bounding Box proxy is the lightest: a simple box of the same size. The Low Resolution proxy keeps a simplified version of the real shape, so you can still recognize the object.' },
  { t: 'Step 2 · The original is put in a safe place', d: 'The plugin saves the original geometry as a .skp file in the Robo_ProxyAssets folder, along with the information to find it again, and puts the proxy in its place. The model gets lighter without losing anything.' },
  { t: 'Step 3 · Restore when needed', d: 'With "Restore Proxy", from the panel or the right-click on the object, you go back to the original. In the settings you choose, among other things, whether to delete the external file after restoring.' },
  { t: 'The control panel', d: 'The Manager lists all the proxies in the model. If you move or rename files, it flags proxies with status ok, missing or damaged and relinks them.' },
  { t: 'A concrete example', d: 'You have a garden scene with 200 detailed trees and SketchUp stutters at every move. You select the trees and create bounding-box proxies: the scene now runs smoothly and you can work on the project. Before rendering you restore the originals with a click, or leave the Low Resolution proxies for an intermediate result.' }
];
I18N_PLUGINS.de.proxy_manager = I18N_PLUGINS.de.proxy_manager || {};
I18N_PLUGINS.de.proxy_manager.intro = [
  'robo proxy manager ersetzt sehr schwere Objekte, wie Bäume, Personen und detaillierte Möbel, durch leichte Platzhalter, sogenannte Proxys. Das Original wird in einer Datei gespeichert und bleibt immer wiederherstellbar.',
  'Es ist nützlich, um in großen Szenen flüssig zu arbeiten: Sie orbitieren, zoomen und zeichnen ohne Ruckeln. Brauchen Sie das Detail, etwa für das Rendering, stellen Sie die Originale mit einem Klick wieder her.'
];
I18N_PLUGINS.de.proxy_manager.main = [
  { t: 'Zwei Proxy-Typen', d: 'Eine einfache Box, die leichteste, oder eine vereinfachte Version, die der echten Form noch ähnelt.' },
  { t: 'Das Original ist sicher', d: 'Es wird in einem eigenen Ordner auf der Festplatte gespeichert: Das Modell wird leichter, ohne etwas zu verlieren.' },
  { t: 'Wiederherstellen, wenn nötig', d: 'Sie gehen über das Fenster oder per Rechtsklick zum echten Objekt zurück.' },
  { t: 'Liste aller Proxys', d: 'Der Manager zeigt die Proxys des Modells und markiert solche mit fehlenden oder beschädigten Dateien, damit Sie sie neu verknüpfen können.' }
];
I18N_PLUGINS.de.proxy_manager.how = [
  { t: 'Das Problem, das es löst', d: 'Bäume, Personen und detaillierte Möbel können jeweils Hunderttausende Flächen haben. In einer Szene mit vielen solchen Objekten wird Orbitieren oder Zoomen unmöglich. Sie zu löschen, um das Modell zu erleichtern, vernichtet Arbeit. robo proxy manager ersetzt sie durch leichte Platzhalter und behält die Originale, die Sie jederzeit zurückholen können.' },
  { t: 'Schritt 1 · Auswählen und Typ wählen', d: 'Wählen Sie die schweren Objekte aus und den Proxy-Typ. Der Bounding-Box-Proxy ist der leichteste: eine einfache Box gleicher Größe. Der Low-Resolution-Proxy behält eine vereinfachte Version der echten Form, sodass Sie das Objekt noch erkennen.' },
  { t: 'Schritt 2 · Das Original wird sicher abgelegt', d: 'Das Plugin speichert die ursprüngliche Geometrie als .skp-Datei im Ordner Robo_ProxyAssets, samt den Informationen zum Wiederfinden, und setzt den Proxy an ihre Stelle. Das Modell wird leichter, ohne etwas zu verlieren.' },
  { t: 'Schritt 3 · Bei Bedarf wiederherstellen', d: 'Mit „Restore Proxy“, über das Fenster oder per Rechtsklick auf das Objekt, kehren Sie zum Original zurück. In den Einstellungen legen Sie unter anderem fest, ob die externe Datei nach der Wiederherstellung gelöscht wird.' },
  { t: 'Das Kontrollfenster', d: 'Der Manager listet alle Proxys im Modell auf. Verschieben oder benennen Sie Dateien um, markiert er Proxys mit dem Status ok, fehlend oder beschädigt und verknüpft sie neu.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie haben eine Gartenszene mit 200 detaillierten Bäumen, und SketchUp ruckelt bei jeder Bewegung. Sie wählen die Bäume aus und erstellen Bounding-Box-Proxys: Die Szene läuft jetzt flüssig, und Sie können am Projekt arbeiten. Vor dem Rendern stellen Sie die Originale mit einem Klick wieder her oder lassen die Low-Resolution-Proxys für ein mittleres Ergebnis.' }
];
I18N_PLUGINS.fr.proxy_manager = I18N_PLUGINS.fr.proxy_manager || {};
I18N_PLUGINS.fr.proxy_manager.intro = [
  'robo proxy manager remplace les objets très lourds, comme les arbres, les personnages et le mobilier détaillé, par des substituts légers appelés proxys. L\'original est enregistré dans un fichier et reste toujours récupérable.',
  'Il sert à travailler avec fluidité dans de grandes scènes : vous orbitez, zoomez et dessinez sans saccades. Quand vous avez besoin du détail, par exemple pour le rendu, vous restaurez les originaux d\'un clic.'
];
I18N_PLUGINS.fr.proxy_manager.main = [
  { t: 'Deux types de proxy', d: 'Une simple boîte, la plus légère, ou une version simplifiée qui ressemble encore à la forme réelle.' },
  { t: 'L\'original est en sécurité', d: 'Il est enregistré sur le disque dans un dossier dédié : le modèle s\'allège sans rien perdre.' },
  { t: 'Restauration en cas de besoin', d: 'Vous revenez à l\'objet réel depuis le panneau ou par clic droit.' },
  { t: 'Liste de tous les proxys', d: 'Le Manager montre les proxys du modèle et signale ceux dont les fichiers sont manquants ou endommagés, pour vous aider à les relier à nouveau.' }
];
I18N_PLUGINS.fr.proxy_manager.how = [
  { t: 'Le problème qu\'il résout', d: 'Arbres, personnages et mobilier détaillé peuvent avoir chacun des centaines de milliers de faces. Dans une scène avec beaucoup de tels objets, orbiter ou zoomer devient impossible. Les supprimer pour alléger fait perdre le travail. robo proxy manager les remplace par des substituts légers et conserve les originaux, que vous pouvez récupérer à tout moment.' },
  { t: 'Étape 1 · Sélectionnez et choisissez le type', d: 'Sélectionnez les objets lourds et choisissez le type de proxy. Le proxy Bounding Box est le plus léger : une simple boîte de mêmes dimensions. Le proxy Low Resolution garde une version simplifiée de la forme réelle, vous reconnaissez donc encore l\'objet.' },
  { t: 'Étape 2 · L\'original est mis en lieu sûr', d: 'Le plugin enregistre la géométrie d\'origine comme fichier .skp dans le dossier Robo_ProxyAssets, avec les informations pour la retrouver, et met le proxy à sa place. Le modèle s\'allège sans rien perdre.' },
  { t: 'Étape 3 · Restaurez quand il le faut', d: 'Avec « Restore Proxy », depuis le panneau ou le clic droit sur l\'objet, vous revenez à l\'original. Dans les réglages, vous choisissez notamment si le fichier externe est supprimé après la restauration.' },
  { t: 'Le panneau de contrôle', d: 'Le Manager liste tous les proxys du modèle. Si vous déplacez ou renommez des fichiers, il signale les proxys avec l\'état ok, manquant ou endommagé et les relie à nouveau.' },
  { t: 'Un exemple concret', d: 'Vous avez une scène de jardin avec 200 arbres détaillés et SketchUp saccade à chaque mouvement. Vous sélectionnez les arbres et créez des proxys boîte : la scène défile maintenant fluidement et vous pouvez travailler sur le projet. Avant le rendu, vous restaurez les originaux d\'un clic, ou vous laissez les proxys Low Resolution pour un rendu intermédiaire.' }
];
I18N_PLUGINS.es.proxy_manager = I18N_PLUGINS.es.proxy_manager || {};
I18N_PLUGINS.es.proxy_manager.intro = [
  'robo proxy manager sustituye los objetos muy pesados, como árboles, personas y mobiliario detallado, por marcadores ligeros llamados proxies. El original se guarda en un archivo y siempre se puede recuperar.',
  'Sirve para trabajar con fluidez en escenas grandes: orbitas, haces zoom y dibujas sin tirones. Cuando necesitas el detalle, por ejemplo para el renderizado, restauras los originales con un clic.'
];
I18N_PLUGINS.es.proxy_manager.main = [
  { t: 'Dos tipos de proxy', d: 'Una simple caja, la más ligera, o una versión simplificada que aún se parece a la forma real.' },
  { t: 'El original está a salvo', d: 'Se guarda en disco en una carpeta dedicada: el modelo se aligera sin perder nada.' },
  { t: 'Restaurar cuando haga falta', d: 'Vuelves al objeto real desde el panel o con el clic derecho.' },
  { t: 'Lista de todos los proxies', d: 'El Manager muestra los proxies del modelo y señala los que tienen archivos que faltan o están dañados, ayudándote a reenlazarlos.' }
];
I18N_PLUGINS.es.proxy_manager.how = [
  { t: 'El problema que resuelve', d: 'Árboles, personas y mobiliario detallado pueden tener cada uno cientos de miles de caras. En una escena con muchos objetos así, orbitar o hacer zoom resulta imposible. Borrarlos para aligerar hace perder el trabajo. robo proxy manager los sustituye por marcadores ligeros y conserva los originales, que puedes recuperar en cualquier momento.' },
  { t: 'Paso 1 · Selecciona y elige el tipo', d: 'Selecciona los objetos pesados y elige el tipo de proxy. El proxy Bounding Box es el más ligero: una simple caja del mismo tamaño. El proxy Low Resolution conserva una versión simplificada de la forma real, así que aún reconoces el objeto.' },
  { t: 'Paso 2 · El original se pone a salvo', d: 'El plugin guarda la geometría original como archivo .skp en la carpeta Robo_ProxyAssets, junto con la información para encontrarla, y pone el proxy en su lugar. El modelo se aligera sin perder nada.' },
  { t: 'Paso 3 · Restaura cuando haga falta', d: 'Con «Restore Proxy», desde el panel o con el clic derecho sobre el objeto, vuelves al original. En los ajustes eliges, entre otras cosas, si se borra el archivo externo tras la restauración.' },
  { t: 'El panel de control', d: 'El Manager lista todos los proxies del modelo. Si mueves o renombras archivos, señala los proxies con estado ok, falta o dañado y los reenlaza.' },
  { t: 'Un ejemplo concreto', d: 'Tienes una escena de jardín con 200 árboles detallados y SketchUp va a tirones a cada movimiento. Seleccionas los árboles y creas proxies de caja: la escena ahora fluye y puedes trabajar en el proyecto. Antes del render restauras los originales con un clic, o dejas los proxies Low Resolution para un resultado intermedio.' }
];
I18N_PLUGINS.en.scale_definition = I18N_PLUGINS.en.scale_definition || {};
I18N_PLUGINS.en.scale_definition.intro = [
  'When you enlarge or shrink a group or component, SketchUp doesn\'t change its geometry: it remembers a scale factor on the side. robo scale definition builds that factor into the geometry and brings the scale back to 1.0.',
  'It is useful for having objects with true dimensions and correct materials, especially before rendering or exporting. Textures no longer look stretched or out of size, and the work is done on the whole selection at once.'
];
I18N_PLUGINS.en.scale_definition.main = [
  { t: 'Scale brought back to 1.0', d: 'The size becomes part of the shape, even if the scale was different on the three axes.' },
  { t: 'Correct textures', d: 'You can have textures recalculated so they don\'t look distorted after the change.' },
  { t: 'Several objects at once', d: 'You select many groups or components and fix them in a single operation, even nested ones.' },
  { t: 'Other copies don\'t change', d: 'Each object is made unique before the change, so copies sharing the same definition stay intact.' },
  { t: 'Final summary', d: 'At the end you see what was done and what was skipped, with the reason.' }
];
I18N_PLUGINS.en.scale_definition.how = [
  { t: 'The problem it solves', d: 'When you enlarge or shrink a group or component, SketchUp doesn\'t modify its geometry: it remembers a scale factor on the side. Dimensions look right, but textures, measurements and some renders come out wrong. The native "Reset scale" is limited and doesn\'t handle textures. robo scale definition builds the scale into the geometry and brings it back to 1.0.' },
  { t: 'Step 1 · Select', d: 'Select one or more groups or components, even many together and even nested. Nested elements are processed from the innermost to the outermost, so each level is fixed only once.' },
  { t: 'Step 2 · Choose the mode', d: 'Open robo scale definition and choose among three modes. "Scale only" changes the geometry and nothing else. "Scale + Tri-Planar World" reprojects textures in global coordinates. "Scale + Tri-Planar Fit" reprojects them in local coordinates, so the texture follows the object.' },
  { t: 'What happens to the geometry', d: 'The visual scale of each instance, even non-uniform, is applied to the points of the definition and the transformation goes back to 1.0. Before doing so the instances are made unique, so other copies of the same definition are not touched.' },
  { t: 'Step 3 · Apply and read the summary', d: 'Press Apply: the work happens in bulk on the whole selection and a single Ctrl+Z undoes everything. At the end you read a summary of what was done.' },
  { t: 'Special cases', d: 'Dynamic components, locked objects and mirrored or distorted references are not modified: they are listed at the end of the operation with the reason, so you know what was skipped and why.' },
  { t: 'A concrete example', d: 'You downloaded a table and resized it to 180 cm by dragging the scale handles. In the render the wood looks stretched. You select the table, choose "Scale + Tri-Planar Fit" and press Apply: the table now has scale 1.0, its measurements are true and the wood texture has the right proportion.' }
];
I18N_PLUGINS.de.scale_definition = I18N_PLUGINS.de.scale_definition || {};
I18N_PLUGINS.de.scale_definition.intro = [
  'Wenn Sie eine Gruppe oder Komponente vergrößern oder verkleinern, ändert SketchUp ihre Geometrie nicht: Es merkt sich nebenbei einen Skalierungsfaktor. robo scale definition baut diesen Faktor in die Geometrie ein und setzt die Skalierung auf 1,0 zurück.',
  'Es ist nützlich, um Objekte mit echten Maßen und korrekten Materialien zu haben, besonders vor dem Rendern oder Exportieren. Texturen wirken nicht mehr gestreckt oder falsch dimensioniert, und die Arbeit erfolgt an der ganzen Auswahl auf einmal.'
];
I18N_PLUGINS.de.scale_definition.main = [
  { t: 'Skalierung auf 1,0 zurückgesetzt', d: 'Die Größe wird Teil der Form, auch wenn die Skalierung auf den drei Achsen verschieden war.' },
  { t: 'Korrekte Texturen', d: 'Sie können Texturen neu berechnen lassen, damit sie nach der Änderung nicht verzerrt wirken.' },
  { t: 'Mehrere Objekte gleichzeitig', d: 'Sie wählen viele Gruppen oder Komponenten aus und bearbeiten sie in einem Vorgang, auch verschachtelte.' },
  { t: 'Andere Kopien bleiben unverändert', d: 'Jedes Objekt wird vor der Änderung einzigartig gemacht, sodass Kopien mit derselben Definition intakt bleiben.' },
  { t: 'Abschließende Zusammenfassung', d: 'Am Ende sehen Sie, was getan und was übersprungen wurde, mit Begründung.' }
];
I18N_PLUGINS.de.scale_definition.how = [
  { t: 'Das Problem, das es löst', d: 'Wenn Sie eine Gruppe oder Komponente vergrößern oder verkleinern, ändert SketchUp ihre Geometrie nicht: Es merkt sich nebenbei einen Skalierungsfaktor. Die Maße wirken richtig, aber Texturen, Messungen und manche Renderings werden falsch. Das native „Skalierung zurücksetzen“ ist eingeschränkt und behandelt Texturen nicht. robo scale definition baut die Skalierung in die Geometrie ein und setzt sie auf 1,0 zurück.' },
  { t: 'Schritt 1 · Auswählen', d: 'Wählen Sie eine oder mehrere Gruppen oder Komponenten aus, auch viele zusammen und auch verschachtelte. Verschachtelte Elemente werden von innen nach außen bearbeitet, sodass jede Ebene nur einmal korrigiert wird.' },
  { t: 'Schritt 2 · Modus wählen', d: 'Öffnen Sie robo scale definition und wählen Sie unter drei Modi. „Nur Skalierung“ ändert nur die Geometrie. „Skalierung + Tri-Planar World“ projiziert Texturen in globalen Koordinaten neu. „Skalierung + Tri-Planar Fit“ projiziert sie in lokalen Koordinaten neu, sodass die Textur dem Objekt folgt.' },
  { t: 'Was mit der Geometrie geschieht', d: 'Die visuelle Skalierung jeder Instanz, auch nicht gleichmäßige, wird auf die Punkte der Definition angewendet, und die Transformation geht auf 1,0 zurück. Zuvor werden die Instanzen einzigartig gemacht, sodass andere Kopien derselben Definition nicht berührt werden.' },
  { t: 'Schritt 3 · Anwenden und Zusammenfassung lesen', d: 'Klicken Sie auf Anwenden: Die Arbeit erfolgt gebündelt an der ganzen Auswahl, und ein einziges Strg+Z macht alles rückgängig. Am Ende lesen Sie eine Zusammenfassung dessen, was getan wurde.' },
  { t: 'Sonderfälle', d: 'Dynamische Komponenten, gesperrte Objekte und gespiegelte oder verzerrte Referenzen werden nicht verändert: Sie werden am Ende des Vorgangs mit dem Grund aufgelistet, sodass Sie wissen, was übersprungen wurde und warum.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie haben einen Tisch heruntergeladen und ihn durch Ziehen an den Skalierungsgriffen auf 180 cm verändert. Im Rendering wirkt das Holz gestreckt. Sie wählen den Tisch, wählen „Skalierung + Tri-Planar Fit“ und klicken auf Anwenden: Der Tisch hat jetzt Skalierung 1,0, seine Maße sind echt, und die Holztextur hat das richtige Verhältnis.' }
];
I18N_PLUGINS.fr.scale_definition = I18N_PLUGINS.fr.scale_definition || {};
I18N_PLUGINS.fr.scale_definition.intro = [
  'Quand vous agrandissez ou réduisez un groupe ou un composant, SketchUp ne change pas sa géométrie : il mémorise à part un facteur d\'échelle. robo scale definition intègre ce facteur dans la géométrie et ramène l\'échelle à 1,0.',
  'Il sert à avoir des objets aux dimensions vraies et aux matériaux corrects, surtout avant le rendu ou l\'export. Les textures ne paraissent plus étirées ou à la mauvaise taille, et le travail se fait sur toute la sélection d\'un coup.'
];
I18N_PLUGINS.fr.scale_definition.main = [
  { t: 'Échelle ramenée à 1,0', d: 'La taille devient partie intégrante de la forme, même si l\'échelle était différente sur les trois axes.' },
  { t: 'Textures correctes', d: 'Vous pouvez faire recalculer les textures pour qu\'elles ne soient pas déformées après la modification.' },
  { t: 'Plusieurs objets à la fois', d: 'Vous sélectionnez de nombreux groupes ou composants et les corrigez en une seule opération, même imbriqués.' },
  { t: 'Les autres copies ne changent pas', d: 'Chaque objet est rendu unique avant la modification, les copies partageant la même définition restent donc intactes.' },
  { t: 'Résumé final', d: 'À la fin, vous voyez ce qui a été fait et ce qui a été ignoré, avec la raison.' }
];
I18N_PLUGINS.fr.scale_definition.how = [
  { t: 'Le problème qu\'il résout', d: 'Quand vous agrandissez ou réduisez un groupe ou un composant, SketchUp ne modifie pas sa géométrie : il mémorise à part un facteur d\'échelle. Les dimensions semblent justes, mais les textures, les mesures et certains rendus sont faux. La « Réinitialisation d\'échelle » native est limitée et ne gère pas les textures. robo scale definition intègre l\'échelle dans la géométrie et la ramène à 1,0.' },
  { t: 'Étape 1 · Sélectionnez', d: 'Sélectionnez un ou plusieurs groupes ou composants, même nombreux et même imbriqués. Les éléments imbriqués sont traités du plus interne au plus externe, chaque niveau n\'est donc corrigé qu\'une fois.' },
  { t: 'Étape 2 · Choisissez le mode', d: 'Ouvrez robo scale definition et choisissez parmi trois modes. « Échelle seule » change la géométrie et rien d\'autre. « Échelle + Tri-Planar World » reprojette les textures en coordonnées globales. « Échelle + Tri-Planar Fit » les reprojette en coordonnées locales, la texture suit donc l\'objet.' },
  { t: 'Ce qui arrive à la géométrie', d: 'L\'échelle visuelle de chaque instance, même non uniforme, est appliquée aux points de la définition et la transformation revient à 1,0. Avant cela, les instances sont rendues uniques, les autres copies de la même définition ne sont donc pas touchées.' },
  { t: 'Étape 3 · Appliquez et lisez le résumé', d: 'Appuyez sur Appliquer : le travail se fait en bloc sur toute la sélection et un seul Ctrl+Z annule tout. À la fin, vous lisez un résumé de ce qui a été fait.' },
  { t: 'Cas particuliers', d: 'Les composants dynamiques, objets verrouillés et références en miroir ou déformées ne sont pas modifiés : ils sont listés à la fin de l\'opération avec la raison, pour que vous sachiez ce qui a été ignoré et pourquoi.' },
  { t: 'Un exemple concret', d: 'Vous avez téléchargé une table et l\'avez redimensionnée à 180 cm en faisant glisser les poignées d\'échelle. Dans le rendu, le bois paraît étiré. Vous sélectionnez la table, choisissez « Échelle + Tri-Planar Fit » et appuyez sur Appliquer : la table a maintenant une échelle de 1,0, ses mesures sont vraies et la texture du bois a la bonne proportion.' }
];
I18N_PLUGINS.es.scale_definition = I18N_PLUGINS.es.scale_definition || {};
I18N_PLUGINS.es.scale_definition.intro = [
  'Cuando agrandas o reduces un grupo o componente, SketchUp no cambia su geometría: recuerda aparte un factor de escala. robo scale definition incorpora ese factor en la geometría y devuelve la escala a 1.0.',
  'Sirve para tener objetos con dimensiones reales y materiales correctos, sobre todo antes del renderizado o la exportación. Las texturas ya no se ven estiradas ni fuera de tamaño, y el trabajo se hace sobre toda la selección de una vez.'
];
I18N_PLUGINS.es.scale_definition.main = [
  { t: 'Escala devuelta a 1.0', d: 'El tamaño pasa a formar parte de la forma, aunque la escala fuera distinta en los tres ejes.' },
  { t: 'Texturas correctas', d: 'Puedes hacer que se recalculen las texturas para que no queden deformadas tras el cambio.' },
  { t: 'Varios objetos a la vez', d: 'Seleccionas muchos grupos o componentes y los arreglas en una sola operación, incluso anidados.' },
  { t: 'Las otras copias no cambian', d: 'Cada objeto se hace único antes del cambio, así las copias con la misma definición quedan intactas.' },
  { t: 'Resumen final', d: 'Al final ves qué se hizo y qué se omitió, con el motivo.' }
];
I18N_PLUGINS.es.scale_definition.how = [
  { t: 'El problema que resuelve', d: 'Cuando agrandas o reduces un grupo o componente, SketchUp no modifica su geometría: recuerda aparte un factor de escala. Las dimensiones parecen correctas, pero las texturas, las medidas y algunos renders salen mal. El «Restablecer escala» nativo es limitado y no gestiona las texturas. robo scale definition incorpora la escala en la geometría y la devuelve a 1.0.' },
  { t: 'Paso 1 · Selecciona', d: 'Selecciona uno o más grupos o componentes, incluso muchos juntos e incluso anidados. Los elementos anidados se procesan del más interno al más externo, así cada nivel se arregla una sola vez.' },
  { t: 'Paso 2 · Elige el modo', d: 'Abre robo scale definition y elige entre tres modos. «Solo escala» cambia la geometría y nada más. «Escala + Tri-Planar World» reproyecta las texturas en coordenadas globales. «Escala + Tri-Planar Fit» las reproyecta en coordenadas locales, así la textura sigue al objeto.' },
  { t: 'Qué pasa con la geometría', d: 'La escala visual de cada instancia, incluso no uniforme, se aplica a los puntos de la definición y la transformación vuelve a 1.0. Antes de hacerlo, las instancias se hacen únicas, así las otras copias de la misma definición no se tocan.' },
  { t: 'Paso 3 · Aplica y lee el resumen', d: 'Pulsa Aplicar: el trabajo se hace en bloque sobre toda la selección y un solo Ctrl+Z lo deshace todo. Al final lees un resumen de lo que se hizo.' },
  { t: 'Casos especiales', d: 'Los componentes dinámicos, objetos bloqueados y referencias reflejadas o deformadas no se modifican: se listan al final de la operación con el motivo, para que sepas qué se omitió y por qué.' },
  { t: 'Un ejemplo concreto', d: 'Has descargado una mesa y la has redimensionado a 180 cm arrastrando los tiradores de escala. En el render la madera se ve estirada. Seleccionas la mesa, eliges «Escala + Tri-Planar Fit» y pulsas Aplicar: la mesa tiene ahora escala 1.0, sus medidas son reales y la textura de la madera tiene la proporción correcta.' }
];
I18N_PLUGINS.en.section = I18N_PLUGINS.en.section || {};
I18N_PLUGINS.en.section.intro = [
  'robo section is a panel that gathers all the model\'s section planes in a list, even those hidden inside groups and components. From here you manage them without having to hunt for them.',
  'It is useful for preparing cuts, elevations and section views in complex projects, where the planes are many and scattered. You activate, rename and move planes, and link them to scenes so every view has its own section.'
];
I18N_PLUGINS.en.section.main = [
  { t: 'All the planes in one list', d: 'Each plane appears with its name and the group or component where it sits.' },
  { t: 'Selection both ways', d: 'You select a row and the plane is selected in the model, and vice versa.' },
  { t: 'Activate and rename', d: 'Turn planes on or off and give them clear names, without entering groups.' },
  { t: 'Link to scenes', d: 'You save the state of the sections in scenes, copy it from one to another or apply it to all.' },
  { t: 'Isolate in a sectionable group', d: 'You wrap objects in a group you can cut without touching the rest.' }
];
I18N_PLUGINS.en.section.how = [
  { t: 'The problem it solves', d: 'In complex models the section planes are scattered inside nested groups and components. Finding, activating or turning them off means entering groups one by one, and it is easy to forget one left on. Repeating the same section in several scenes is laborious. robo section gathers them all in a single panel.' },
  { t: 'Step 1 · Open the panel', d: 'Open robo section: the plugin walks through the model and all nested groups and components, and collects every section plane with its name, the context it is in and its active state. A complete list appears, without you having to enter any group.' },
  { t: 'Step 2 · Manage the planes', d: 'From the list you activate, rename and select planes. Selection works both ways: choose a row and the plane is selected in the model, choose a plane in the model and the row is highlighted.' },
  { t: 'Move and isolate', d: 'You can move planes to another context while keeping position and orientation. Or wrap the selection in a sectionable group: the objects are isolated in a group you can cut without touching the rest of the model.' },
  { t: 'Link to scenes', d: 'The state of the planes can be saved in scenes, copied from one scene to another or applied to all, so each view has its own section and you don\'t have to reactivate planes by hand each time.' },
  { t: 'A concrete example', d: 'You have a building with 12 section planes scattered in the groups of the various floors, and you must prepare three scenes: plan, section A and section B. You open robo section and see all the planes with their names. You activate only those of section A, save the state in the scene "Section A", then do the same for B. The scenes recall with a click, without entering groups anymore.' }
];
I18N_PLUGINS.de.section = I18N_PLUGINS.de.section || {};
I18N_PLUGINS.de.section.intro = [
  'robo section ist ein Fenster, das alle Schnittebenen des Modells in einer Liste sammelt, auch solche, die in Gruppen und Komponenten versteckt sind. Von hier aus verwalten Sie sie, ohne sie suchen zu müssen.',
  'Es ist nützlich, um in komplexen Projekten Schnitte, Ansichten und Schnittdarstellungen vorzubereiten, wo die Ebenen zahlreich und verstreut sind. Sie aktivieren, benennen und verschieben Ebenen und verknüpfen sie mit Szenen, damit jede Ansicht ihren eigenen Schnitt hat.'
];
I18N_PLUGINS.de.section.main = [
  { t: 'Alle Ebenen in einer Liste', d: 'Jede Ebene erscheint mit ihrem Namen und der Gruppe oder Komponente, in der sie liegt.' },
  { t: 'Auswahl in beide Richtungen', d: 'Sie wählen eine Zeile, und die Ebene wird im Modell ausgewählt, und umgekehrt.' },
  { t: 'Aktivieren und umbenennen', d: 'Schalten Sie Ebenen ein oder aus und geben Sie ihnen klare Namen, ohne Gruppen zu betreten.' },
  { t: 'Verknüpfung mit Szenen', d: 'Sie speichern den Zustand der Schnitte in Szenen, kopieren ihn von einer zur anderen oder wenden ihn auf alle an.' },
  { t: 'In einer schneidbaren Gruppe isolieren', d: 'Sie fassen Objekte in einer Gruppe zusammen, die Sie schneiden können, ohne den Rest zu berühren.' }
];
I18N_PLUGINS.de.section.how = [
  { t: 'Das Problem, das es löst', d: 'In komplexen Modellen sind die Schnittebenen in verschachtelten Gruppen und Komponenten verstreut. Sie zu finden, zu aktivieren oder auszuschalten heißt, Gruppen einzeln zu betreten, und leicht vergisst man eine eingeschaltete. Denselben Schnitt in mehreren Szenen zu wiederholen ist mühsam. robo section sammelt alle in einem Fenster.' },
  { t: 'Schritt 1 · Fenster öffnen', d: 'Öffnen Sie robo section: Das Plugin durchläuft das Modell und alle verschachtelten Gruppen und Komponenten und sammelt jede Schnittebene mit Namen, Kontext und aktivem Zustand. Eine vollständige Liste erscheint, ohne dass Sie eine Gruppe betreten müssen.' },
  { t: 'Schritt 2 · Ebenen verwalten', d: 'Aus der Liste aktivieren, benennen und wählen Sie Ebenen aus. Die Auswahl funktioniert in beide Richtungen: Wählen Sie eine Zeile, wird die Ebene im Modell ausgewählt; wählen Sie eine Ebene im Modell, wird die Zeile hervorgehoben.' },
  { t: 'Verschieben und isolieren', d: 'Sie können Ebenen in einen anderen Kontext verschieben und dabei Position und Ausrichtung beibehalten. Oder Sie fassen die Auswahl in einer schneidbaren Gruppe zusammen: Die Objekte werden in einer Gruppe isoliert, die Sie schneiden können, ohne den Rest des Modells zu berühren.' },
  { t: 'Verknüpfung mit Szenen', d: 'Der Zustand der Ebenen kann in Szenen gespeichert, von einer Szene in eine andere kopiert oder auf alle angewendet werden, sodass jede Ansicht ihren eigenen Schnitt hat und Sie die Ebenen nicht jedes Mal von Hand aktivieren müssen.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie haben ein Gebäude mit 12 Schnittebenen, verstreut in den Gruppen der einzelnen Geschosse, und müssen drei Szenen vorbereiten: Grundriss, Schnitt A und Schnitt B. Sie öffnen robo section und sehen alle Ebenen mit ihren Namen. Sie aktivieren nur die von Schnitt A, speichern den Zustand in der Szene „Schnitt A“ und tun dasselbe für B. Die Szenen rufen Sie mit einem Klick auf, ohne noch Gruppen zu betreten.' }
];
I18N_PLUGINS.fr.section = I18N_PLUGINS.fr.section || {};
I18N_PLUGINS.fr.section.intro = [
  'robo section est un panneau qui réunit tous les plans de coupe du modèle dans une liste, même ceux cachés dans des groupes et composants. Vous les gérez d\'ici sans avoir à les chercher.',
  'Il sert à préparer coupes, élévations et vues en coupe dans des projets complexes, où les plans sont nombreux et éparpillés. Vous activez, renommez et déplacez les plans, et les liez aux scènes pour que chaque vue ait sa propre coupe.'
];
I18N_PLUGINS.fr.section.main = [
  { t: 'Tous les plans dans une liste', d: 'Chaque plan apparaît avec son nom et le groupe ou composant où il se trouve.' },
  { t: 'Sélection dans les deux sens', d: 'Vous sélectionnez une ligne et le plan est sélectionné dans le modèle, et inversement.' },
  { t: 'Activer et renommer', d: 'Allumez ou éteignez les plans et donnez-leur des noms clairs, sans entrer dans les groupes.' },
  { t: 'Lien avec les scènes', d: 'Vous enregistrez l\'état des coupes dans les scènes, le copiez de l\'une à l\'autre ou l\'appliquez à toutes.' },
  { t: 'Isoler dans un groupe sectionnable', d: 'Vous enveloppez des objets dans un groupe que vous pouvez couper sans toucher au reste.' }
];
I18N_PLUGINS.fr.section.how = [
  { t: 'Le problème qu\'il résout', d: 'Dans les modèles complexes, les plans de coupe sont éparpillés dans des groupes et composants imbriqués. Les trouver, les activer ou les éteindre oblige à entrer dans les groupes un par un, et il est facile d\'en oublier un allumé. Répéter la même coupe dans plusieurs scènes est laborieux. robo section les réunit tous dans un seul panneau.' },
  { t: 'Étape 1 · Ouvrez le panneau', d: 'Ouvrez robo section : le plugin parcourt le modèle et tous les groupes et composants imbriqués, et collecte chaque plan de coupe avec son nom, son contexte et son état actif. Une liste complète apparaît, sans que vous ayez à entrer dans un groupe.' },
  { t: 'Étape 2 · Gérez les plans', d: 'Depuis la liste, vous activez, renommez et sélectionnez les plans. La sélection fonctionne dans les deux sens : choisissez une ligne et le plan est sélectionné dans le modèle, choisissez un plan dans le modèle et la ligne est surlignée.' },
  { t: 'Déplacer et isoler', d: 'Vous pouvez déplacer des plans dans un autre contexte en conservant position et orientation. Ou envelopper la sélection dans un groupe sectionnable : les objets sont isolés dans un groupe que vous pouvez couper sans toucher au reste du modèle.' },
  { t: 'Lien avec les scènes', d: 'L\'état des plans peut être enregistré dans les scènes, copié d\'une scène à l\'autre ou appliqué à toutes, pour que chaque vue ait sa propre coupe et que vous n\'ayez pas à réactiver les plans à la main à chaque fois.' },
  { t: 'Un exemple concret', d: 'Vous avez un bâtiment avec 12 plans de coupe éparpillés dans les groupes des différents étages, et devez préparer trois scènes : plan, coupe A et coupe B. Vous ouvrez robo section et voyez tous les plans avec leurs noms. Vous n\'activez que ceux de la coupe A, enregistrez l\'état dans la scène « Coupe A », puis faites de même pour B. Les scènes se rappellent d\'un clic, sans plus entrer dans les groupes.' }
];
I18N_PLUGINS.es.section = I18N_PLUGINS.es.section || {};
I18N_PLUGINS.es.section.intro = [
  'robo section es un panel que reúne todos los planos de sección del modelo en una lista, incluso los ocultos dentro de grupos y componentes. Desde aquí los gestionas sin tener que buscarlos.',
  'Sirve para preparar cortes, alzados y vistas de sección en proyectos complejos, donde los planos son muchos y están dispersos. Activas, renombras y mueves planos, y los enlazas a las escenas para que cada vista tenga su propia sección.'
];
I18N_PLUGINS.es.section.main = [
  { t: 'Todos los planos en una lista', d: 'Cada plano aparece con su nombre y el grupo o componente donde está.' },
  { t: 'Selección en los dos sentidos', d: 'Seleccionas una fila y el plano se selecciona en el modelo, y viceversa.' },
  { t: 'Activar y renombrar', d: 'Enciende o apaga planos y ponles nombres claros, sin entrar en los grupos.' },
  { t: 'Enlace con las escenas', d: 'Guardas el estado de las secciones en las escenas, lo copias de una a otra o lo aplicas a todas.' },
  { t: 'Aislar en un grupo seccionable', d: 'Envuelves objetos en un grupo que puedes cortar sin tocar el resto.' }
];
I18N_PLUGINS.es.section.how = [
  { t: 'El problema que resuelve', d: 'En los modelos complejos los planos de sección están dispersos dentro de grupos y componentes anidados. Encontrarlos, activarlos o apagarlos obliga a entrar en los grupos uno a uno, y es fácil dejar alguno encendido. Repetir la misma sección en varias escenas es laborioso. robo section los reúne todos en un solo panel.' },
  { t: 'Paso 1 · Abre el panel', d: 'Abre robo section: el plugin recorre el modelo y todos los grupos y componentes anidados, y recoge cada plano de sección con su nombre, el contexto en el que está y su estado activo. Aparece una lista completa, sin que tengas que entrar en ningún grupo.' },
  { t: 'Paso 2 · Gestiona los planos', d: 'Desde la lista activas, renombras y seleccionas planos. La selección funciona en los dos sentidos: eliges una fila y el plano se selecciona en el modelo, eliges un plano en el modelo y la fila se resalta.' },
  { t: 'Mover y aislar', d: 'Puedes mover planos a otro contexto manteniendo posición y orientación. O envolver la selección en un grupo seccionable: los objetos se aíslan en un grupo que puedes cortar sin tocar el resto del modelo.' },
  { t: 'Enlace con las escenas', d: 'El estado de los planos puede guardarse en las escenas, copiarse de una escena a otra o aplicarse a todas, así cada vista tiene su propia sección y no tienes que reactivar los planos a mano cada vez.' },
  { t: 'Un ejemplo concreto', d: 'Tienes un edificio con 12 planos de sección dispersos en los grupos de las distintas plantas, y debes preparar tres escenas: planta, sección A y sección B. Abres robo section y ves todos los planos con sus nombres. Activas solo los de la sección A, guardas el estado en la escena «Sección A» y haces lo mismo con la B. Las escenas se recuperan con un clic, sin volver a entrar en los grupos.' }
];
I18N_PLUGINS.en.spacing_tool = I18N_PLUGINS.en.spacing_tool || {};
I18N_PLUGINS.en.spacing_tool.intro = [
  'robo spacing tool creates copies of an object along a line, an arc or a curve, at regular distance. You choose the object and the path and the copies arrange themselves, without measuring or copying by hand.',
  'It is useful for anything that repeats in an orderly way: street lamps along a road, fence posts, trees along an avenue, chairs around a table. If you change your mind about the number or distance, you update the value and see the result right away.'
];
I18N_PLUGINS.en.spacing_tool.main = [
  { t: 'Non-destructive: change it afterwards', d: 'The distribution stays editable: the group remembers settings, path and object. Select it and open the plugin again: in Edit mode you change number, spacing or rotations and press Update. Or enter the path, move its nodes and segments or redraw it with the SketchUp tools: the boxes show the copies on the new line and, when you leave, every box gets its object.' },
  { t: 'Number or distance', d: 'Choose how many copies you want, equally spaced, or a fixed step, for example one every meter.' },
  { t: 'Lines, curves and loops', d: 'The path can be a segment, a curve or a closed shape like a circle.' },
  { t: 'Rotation and scale', d: 'Copies can rotate and change size, randomly or increasing along the path.' },
  { t: 'Preview before confirming', d: 'You see where the copies will go and in what direction, and change the values until you get the result you want.' },
  { t: 'Choosing the path with the mouse, and Full line', d: 'With “Pick segments” you pick the path with the mouse, also inside groups and components. The first segment is the start: Shift + click always takes the stretch from the start to the clicked segment, further on it lengthens it, on a segment already chosen it shortens it, on the other side it turns it. The chosen path is green, the segment under the cursor orange. Ticking Full line takes the whole line at once.' },
  { t: 'Free view, steady preview', d: 'Once object and path are chosen, the selection tools stop: Orbit, Pan, the zooms and Previous view remain, and the preview is not lost. Reverse start-end turns the path and the start too.' }
];
I18N_PLUGINS.en.spacing_tool.how = [
  { t: 'The problem it solves', d: 'Copying and placing objects along a curve by hand gives irregular distances, and if you change your mind about the number of copies you have to start over. robo spacing tool calculates the points along the path precisely, and if you change a value the preview updates right away.' },
  { t: 'Editing afterwards · settings and number of copies', d: 'After Apply the group «robo Spacing Result» remembers the settings, the path (on the hidden tag «Robo Path») and a copy of the object. Select the group and open robo spacing tool: the window switches to «--- Edit Mode ---» (blinking green text) with the values used then, the copies are hidden and you see only the preview with the path in green. Change number, spacing, offsets, rotation or scale and press the green Update button: the copies go back on the path, one for every box of the preview. In this mode «Pick segments» and «Full line» are off: the path cannot be swapped for another. If you open the plugin with no distribution selected, it works as usual on a new one.' },
  { t: 'Editing afterwards · the path', d: 'Double-click the group and then the path: the line appears and the robo Path tool starts. Drag a node and only that point moves; click a segment to select it (Shift + click adds or removes others), drag it to move it, Delete erases it. With SketchUp’s Select tool (the arrow or the space bar) you leave the node mode and edit the line with any tool: arcs, lines, Move… At every step the boxes show the copies on the new line. When you leave the path (click outside or ESC) the group closes by itself too and the copies go straight to where the boxes were.' },
  { t: 'Editing afterwards · keys and changes by hand', d: 'While you edit the path, with robo Path and (on Windows) also with the SketchUp tools: TAB turns the preview boxes on and off, J shows the preview of the real object, ESC leaves. A line at the bottom of the view recalls the keys. Copies moved, turned or scaled by hand keep their change at their new place; a copy erased by hand stays erased as long as path and settings do not change. Every update is undone with a single Ctrl+Z. When you select it, a distribution that can be changed has a green dashed box around it, so you recognise it at once (an overlay of SketchUp, since SketchUp 2023: it can be switched off in the Overlays panel).' },
  { t: 'Step 1 · Choose object and path', d: 'Select the object to copy and the path. The path can be a segment, an arc, a curve, even closed as a loop. With Pick segments the first segment clicked is the start and Shift + click lengthens, shortens or turns the path; with “Whole line” the choice extends to the whole chain of connected segments.' },
  { t: 'Step 2 · Number or distance', d: 'With "Number" you get N equally spaced copies along the path. With "Distance" you get a fixed step, for example 100 cm between one copy and the next. You can also set a start and end offset.' },
  { t: 'Rotation and scale', d: 'Rotation and scale can be random or progressive, meaning they grow or shrink gradually along the path. You can choose the insertion axis and keep the vertical relative to the world.' },
  { t: 'Step 3 · Preview and confirm', d: 'The preview shows the outlines of the objects and direction arrows. To avoid slowing down, it automatically limits the number of copies drawn. The window is not modal: it stays open while you work. A single Ctrl+Z undoes everything.' },
  { t: 'A concrete example', d: 'You need to put a street lamp every 12 meters along a curved road. You select the lamp and the road\'s axis line, choose "Distance" and type 12 m. You see the preview with direction arrows, rotate the lamps toward the road and confirm. If the client then asks for 15 meters, you select the group, open the plugin again, type 15 m and press Update.' }
];
I18N_PLUGINS.de.spacing_tool = I18N_PLUGINS.de.spacing_tool || {};
I18N_PLUGINS.de.spacing_tool.intro = [
  'robo spacing tool erstellt Kopien eines Objekts entlang einer Linie, eines Bogens oder einer Kurve, in regelmäßigem Abstand. Sie wählen Objekt und Pfad, und die Kopien ordnen sich von selbst an, ohne Messen oder Kopieren von Hand.',
  'Es ist nützlich für alles, was sich geordnet wiederholt: Straßenlaternen entlang einer Straße, Zaunpfosten, Bäume an einer Allee, Stühle um einen Tisch. Ändern Sie Ihre Meinung über Anzahl oder Abstand, passen Sie den Wert an und sehen sofort das Ergebnis.'
];
I18N_PLUGINS.de.spacing_tool.main = [
  { t: 'Nicht destruktiv: auch nachträglich änderbar', d: 'Die Verteilung bleibt bearbeitbar: die Gruppe merkt sich Einstellungen, Pfad und Objekt. Wähle sie und öffne das Plugin erneut: im Bearbeitungsmodus änderst du Anzahl, Abstand oder Drehungen und drückst Aktualisieren. Oder öffne den Pfad, verschiebe Knoten und Segmente oder zeichne ihn mit den SketchUp-Werkzeugen neu: die Kästen zeigen die Kopien auf der neuen Linie, und beim Verlassen bekommt jeder Kasten sein Objekt.' },
  { t: 'Anzahl oder Abstand', d: 'Wählen Sie, wie viele Kopien Sie wollen, gleichmäßig verteilt, oder eine feste Schrittweite, zum Beispiel eine pro Meter.' },
  { t: 'Linien, Kurven und Ringe', d: 'Der Pfad kann ein Segment, eine Kurve oder eine geschlossene Form wie ein Kreis sein.' },
  { t: 'Drehung und Skalierung', d: 'Kopien können sich drehen und die Größe ändern, zufällig oder zunehmend entlang des Pfads.' },
  { t: 'Vorschau vor der Bestätigung', d: 'Sie sehen, wohin die Kopien kommen und in welche Richtung, und ändern die Werte, bis das Ergebnis passt.' },
  { t: 'Pfad mit der Maus wählen und Ganze Linie', d: 'Mit „Segmente wählen“ wählst du den Pfad mit der Maus, auch in Gruppen und Komponenten. Das erste Segment ist der Start: Umschalt + Klick nimmt immer das Stück vom Start bis zum angeklickten Segment, weiter vorne verlängert es, auf einem schon gewählten Segment verkürzt es, auf der anderen Seite dreht es ihn. Der gewählte Pfad ist grün, das Segment unter dem Cursor orange. Mit Full line wird sofort die ganze Linie genommen.' },
  { t: 'Freie Ansicht, stabile Vorschau', d: 'Sind Objekt und Pfad gewählt, stoppen die Auswahlwerkzeuge: Orbit, Schwenken, die Zooms und Vorherige Ansicht bleiben, und die Vorschau geht nicht verloren. Anfang-Ende umkehren dreht den Pfad und auch den Start.' }
];
I18N_PLUGINS.de.spacing_tool.how = [
  { t: 'Das Problem, das es löst', d: 'Objekte von Hand entlang einer Kurve zu kopieren und zu platzieren ergibt unregelmäßige Abstände, und wenn Sie Ihre Meinung über die Anzahl der Kopien ändern, müssen Sie von vorn beginnen. robo spacing tool berechnet die Punkte entlang des Pfads präzise, und ändern Sie einen Wert, aktualisiert sich die Vorschau sofort.' },
  { t: 'Nachträglich bearbeiten · Einstellungen und Anzahl', d: 'Nach Anwenden merkt sich die Gruppe «robo Spacing Result» die Einstellungen, den Pfad (auf dem ausgeblendeten Tag «Robo Path») und eine Kopie des Objekts. Wähle die Gruppe und öffne robo spacing tool: das Fenster wechselt in den «--- Bearbeitungsmodus ---» (grün blinkende Schrift) mit den damaligen Werten, die Kopien werden ausgeblendet und du siehst nur die Vorschau mit dem Pfad in Grün. Ändere Anzahl, Abstand, Versätze, Drehung oder Skalierung und drücke die grüne Schaltfläche Aktualisieren: die Kopien kommen zurück auf den Pfad, eine für jeden Kasten der Vorschau. In diesem Modus sind «Segmente wählen» und «Ganze Linie» aus: der Pfad lässt sich nicht gegen einen anderen tauschen. Öffnest du das Plugin ohne gewählte Verteilung, arbeitet es wie immer an einer neuen.' },
  { t: 'Nachträglich bearbeiten · der Pfad', d: 'Doppelklick auf die Gruppe und dann auf den Pfad: die Linie erscheint und das Werkzeug robo Path startet. Ziehst du einen Knoten, bewegt sich nur dieser Punkt; ein Klick auf ein Segment wählt es (Umschalt + Klick fügt weitere hinzu oder entfernt sie), Ziehen verschiebt es, Entf löscht es. Mit dem Auswahlwerkzeug von SketchUp (Pfeil oder Leertaste) verlässt du den Knotenmodus und bearbeitest die Linie mit jedem Werkzeug: Bögen, Linien, Verschieben… Bei jedem Schritt zeigen die Kästen die Kopien auf der neuen Linie. Verlässt du den Pfad (Klick außerhalb oder ESC), schließt sich auch die Gruppe von selbst und die Kopien gehen sofort dorthin, wo die Kästen waren.' },
  { t: 'Nachträglich bearbeiten · Tasten und Änderungen von Hand', d: 'Während du den Pfad bearbeitest, mit robo Path und (unter Windows) auch mit den SketchUp-Werkzeugen: TAB schaltet die Vorschaukästen ein und aus, J zeigt die Vorschau des echten Objekts, ESC beendet. Eine Zeile unten in der Ansicht erinnert an die Tasten. Von Hand verschobene, gedrehte oder skalierte Kopien behalten die Änderung an ihrem neuen Platz; eine von Hand gelöschte Kopie bleibt gelöscht, solange Pfad und Einstellungen gleich bleiben. Jede Aktualisierung wird mit einem einzigen Strg+Z rückgängig gemacht. Ausgewählt hat eine änderbare Verteilung einen grün gestrichelten Kasten, so erkennst du sie sofort (ein Overlay von SketchUp, ab SketchUp 2023: abschaltbar im Overlay-Bedienfeld).' },
  { t: 'Schritt 1 · Objekt und Pfad wählen', d: 'Wähle das zu kopierende Objekt und den Pfad. Der Pfad kann ein Segment, ein Bogen oder eine Kurve sein, auch als geschlossener Ring. Bei Segmente wählen ist das erste angeklickte Segment der Start, und Umschalt + Klick verlängert, verkürzt oder dreht den Pfad; mit „Ganze Linie“ wird die ganze Kette verbundener Segmente gewählt.' },
  { t: 'Schritt 2 · Anzahl oder Abstand', d: 'Mit „Anzahl“ erhalten Sie N gleichmäßig verteilte Kopien entlang des Pfads. Mit „Abstand“ erhalten Sie eine feste Schrittweite, zum Beispiel 100 cm zwischen den Kopien. Sie können auch einen Anfangs- und Endversatz einstellen.' },
  { t: 'Drehung und Skalierung', d: 'Drehung und Skalierung können zufällig oder progressiv sein, also entlang des Pfads allmählich wachsen oder schrumpfen. Sie können die Einfügeachse wählen und die Vertikale relativ zur Welt beibehalten.' },
  { t: 'Schritt 3 · Vorschau und bestätigen', d: 'Die Vorschau zeigt die Umrisse der Objekte und Richtungspfeile. Um nicht zu bremsen, begrenzt sie automatisch die Zahl der gezeichneten Kopien. Das Fenster ist nicht modal: Es bleibt offen, während Sie arbeiten. Ein einziges Strg+Z macht alles rückgängig.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie müssen entlang einer kurvigen Straße alle 12 Meter eine Straßenlaterne setzen. Sie wählen die Laterne und die Achslinie der Straße, wählen „Abstand“ und geben 12 m ein. Sie sehen die Vorschau mit Richtungspfeilen, drehen die Laternen zur Straße hin und bestätigen. Verlangt der Auftraggeber danach 15 Meter, wählen Sie die Gruppe, öffnen das Plugin erneut, geben 15 m ein und drücken Aktualisieren.' }
];
I18N_PLUGINS.fr.spacing_tool = I18N_PLUGINS.fr.spacing_tool || {};
I18N_PLUGINS.fr.spacing_tool.intro = [
  'robo spacing tool crée des copies d\'un objet le long d\'une ligne, d\'un arc ou d\'une courbe, à distance régulière. Vous choisissez l\'objet et le chemin et les copies se disposent toutes seules, sans mesurer ni copier à la main.',
  'Il sert pour tout ce qui se répète avec ordre : réverbères le long d\'une route, poteaux d\'une clôture, arbres d\'une avenue, chaises autour d\'une table. Si vous changez d\'avis sur le nombre ou la distance, vous modifiez la valeur et voyez tout de suite le résultat.'
];
I18N_PLUGINS.fr.spacing_tool.main = [
  { t: 'Non destructif : modifiable après coup', d: 'La distribution reste modifiable : le groupe garde réglages, chemin et objet. Sélectionnez-le et rouvrez le plugin : en Mode Modification vous changez le nombre, l’espacement ou les rotations et appuyez sur Mettre à jour. Ou entrez dans le chemin, déplacez nœuds et segments ou redessinez-le avec les outils de SketchUp : les boîtes montrent les copies sur la nouvelle ligne et, en sortant, chaque boîte reçoit son objet.' },
  { t: 'Nombre ou distance', d: 'Choisissez combien de copies vous voulez, équidistantes, ou un pas fixe, par exemple une par mètre.' },
  { t: 'Lignes, courbes et anneaux', d: 'Le chemin peut être un segment, une courbe ou une forme fermée comme un cercle.' },
  { t: 'Rotation et échelle', d: 'Les copies peuvent pivoter et changer de taille, de façon aléatoire ou croissante le long du chemin.' },
  { t: 'Aperçu avant de confirmer', d: 'Vous voyez où iront les copies et dans quelle direction, et modifiez les valeurs jusqu\'au résultat voulu.' },
  { t: 'Choix du chemin à la souris et Ligne entière', d: 'Avec « Choisir des segments » vous choisissez le chemin à la souris, même dans des groupes et composants. Le premier segment est le départ : Maj + clic prend toujours le tronçon du départ au segment cliqué, plus loin il l’allonge, sur un segment déjà choisi il le raccourcit, de l’autre côté il le retourne. Le chemin choisi est vert, le segment sous le curseur orange. En cochant Full line toute la ligne est prise aussitôt.' },
  { t: 'Vue libre, aperçu stable', d: 'Une fois l’objet et le chemin choisis, les outils de sélection s’arrêtent : restent Orbite, Panoramique, les zooms et Vue précédente, et l’aperçu n’est pas perdu. Inverser début-fin retourne le chemin et aussi le départ.' }
];
I18N_PLUGINS.fr.spacing_tool.how = [
  { t: 'Le problème qu\'il résout', d: 'Copier et placer à la main des objets le long d\'une courbe donne des distances irrégulières, et si vous changez d\'avis sur le nombre de copies, il faut tout refaire. robo spacing tool calcule précisément les points le long du chemin, et si vous modifiez une valeur, l\'aperçu se met à jour tout de suite.' },
  { t: 'Modifier après coup · réglages et nombre de copies', d: 'Après Appliquer, le groupe « robo Spacing Result » garde les réglages, le chemin (sur la balise masquée « Robo Path ») et une copie de l’objet. Sélectionnez le groupe et ouvrez robo spacing tool : la fenêtre passe en « --- Mode modification --- » (texte vert clignotant) avec les valeurs d’origine, les copies sont masquées et vous ne voyez que l’aperçu avec le chemin en vert. Changez nombre, espacement, décalages, rotation ou échelle et appuyez sur le bouton vert Mettre à jour : les copies reviennent sur le chemin, une pour chaque boîte de l’aperçu. Dans ce mode « Choisir segments » et « Ligne entière » sont désactivés : le chemin ne peut pas être remplacé par un autre. Si vous ouvrez le plugin sans distribution sélectionnée, il travaille comme d’habitude sur une nouvelle.' },
  { t: 'Modifier après coup · le chemin', d: 'Double-cliquez sur le groupe puis sur le chemin : la ligne apparaît et l’outil robo Path démarre. Faites glisser un nœud et seul ce point bouge ; cliquez sur un segment pour le sélectionner (Maj + clic en ajoute ou en retire d’autres), faites-le glisser pour le déplacer, Suppr l’efface. Avec l’outil Sélectionner de SketchUp (la flèche ou la barre d’espace) vous quittez le mode nœuds et modifiez la ligne avec n’importe quel outil : arcs, lignes, Déplacer… À chaque étape les boîtes montrent les copies sur la nouvelle ligne. Quand vous sortez du chemin (clic dehors ou ÉCHAP) le groupe se ferme aussi tout seul et les copies vont aussitôt là où étaient les boîtes.' },
  { t: 'Modifier après coup · touches et retouches à la main', d: 'Pendant que vous modifiez le chemin, avec robo Path et (sous Windows) aussi avec les outils de SketchUp : TAB allume et éteint les boîtes de l’aperçu, J montre l’aperçu de l’objet réel, ÉCHAP sort. Une ligne en bas de la vue rappelle les touches. Les copies déplacées, tournées ou mises à l’échelle à la main gardent leur retouche à leur nouvelle place ; une copie effacée à la main reste effacée tant que le chemin et les réglages ne changent pas. Chaque mise à jour s’annule d’un seul Ctrl+Z. Sélectionnée, une distribution modifiable a une boîte verte en pointillés, pour la reconnaître tout de suite (un overlay de SketchUp, depuis SketchUp 2023 : il se désactive dans le panneau Overlays).' },
  { t: 'Étape 1 · Choisissez objet et chemin', d: 'Sélectionnez l’objet à copier et le chemin. Le chemin peut être un segment, un arc, une courbe, même fermée en anneau. Avec Choisir des segments le premier segment cliqué est le départ et Maj + clic allonge, raccourcit ou retourne le chemin ; avec « Ligne entière » le choix s’étend à toute la chaîne de segments reliés.' },
  { t: 'Étape 2 · Nombre ou distance', d: 'Avec « Nombre », vous obtenez N copies équidistantes le long du chemin. Avec « Distance », vous obtenez un pas fixe, par exemple 100 cm entre une copie et la suivante. Vous pouvez aussi régler un décalage de début et de fin.' },
  { t: 'Rotation et échelle', d: 'Rotation et échelle peuvent être aléatoires ou progressives, c\'est-à-dire croître ou diminuer graduellement le long du chemin. Vous pouvez choisir l\'axe d\'insertion et garder la verticale par rapport au monde.' },
  { t: 'Étape 3 · Aperçu et confirmation', d: 'L\'aperçu montre les contours des objets et des flèches de direction. Pour ne pas ralentir, il limite automatiquement le nombre de copies dessinées. La fenêtre n\'est pas modale : elle reste ouverte pendant que vous travaillez. Un seul Ctrl+Z annule tout.' },
  { t: 'Un exemple concret', d: 'Vous devez placer un réverbère tous les 12 mètres le long d\'une route courbe. Vous sélectionnez le réverbère et la ligne d\'axe de la route, choisissez « Distance » et saisissez 12 m. Vous voyez l\'aperçu avec les flèches de direction, faites pivoter les réverbères vers la route et confirmez. Si le maître d\'ouvrage demande ensuite 15 mètres, vous sélectionnez le groupe, rouvrez le plugin, tapez 15 m et appuyez sur Mettre à jour.' }
];
I18N_PLUGINS.es.spacing_tool = I18N_PLUGINS.es.spacing_tool || {};
I18N_PLUGINS.es.spacing_tool.intro = [
  'robo spacing tool crea copias de un objeto a lo largo de una línea, un arco o una curva, a distancia regular. Eliges el objeto y el recorrido y las copias se disponen solas, sin medir ni copiar a mano.',
  'Sirve para todo lo que se repite con orden: farolas a lo largo de una calle, postes de una valla, árboles de una avenida, sillas alrededor de una mesa. Si cambias de idea sobre el número o la distancia, modificas el valor y ves enseguida el resultado.'
];
I18N_PLUGINS.es.spacing_tool.main = [
  { t: 'No destructivo: se cambia también después', d: 'La distribución sigue siendo editable: el grupo recuerda ajustes, ruta y objeto. Selecciónalo y vuelve a abrir el plugin: en Modo Edición cambias número, distancia o rotaciones y pulsas Actualizar. O entra en la ruta, mueve nodos y segmentos o redibújala con las herramientas de SketchUp: las cajas muestran las copias en la línea nueva y, al salir, cada caja recibe su objeto.' },
  { t: 'Número o distancia', d: 'Elige cuántas copias quieres, equidistantes, o un paso fijo, por ejemplo una cada metro.' },
  { t: 'Líneas, curvas y anillos', d: 'El recorrido puede ser un segmento, una curva o una forma cerrada como un círculo.' },
  { t: 'Rotación y escala', d: 'Las copias pueden girar y cambiar de tamaño, de forma aleatoria o creciente a lo largo del recorrido.' },
  { t: 'Vista previa antes de confirmar', d: 'Ves dónde irán las copias y en qué dirección, y cambias los valores hasta el resultado deseado.' },
  { t: 'Elegir la trayectoria con el ratón y Línea completa', d: 'Con “Elegir segmentos” eliges la trayectoria con el ratón, también dentro de grupos y componentes. El primer segmento es la salida: Mayús + clic toma siempre el tramo de la salida al segmento pulsado, más adelante lo alarga, en un segmento ya elegido lo acorta, al otro lado lo gira. La trayectoria elegida es verde, el segmento bajo el cursor naranja. Marcando Full line se toma enseguida toda la línea.' },
  { t: 'Vista libre, vista previa estable', d: 'Elegidos objeto y trayectoria, las herramientas de selección se detienen: quedan Orbitar, Desplazar, los zooms y Vista anterior, y la vista previa no se pierde. Invertir inicio-fin gira la trayectoria y también la salida.' }
];
I18N_PLUGINS.es.spacing_tool.how = [
  { t: 'El problema que resuelve', d: 'Copiar y colocar a mano objetos a lo largo de una curva da distancias irregulares, y si cambias de idea sobre el número de copias tienes que rehacerlo todo. robo spacing tool calcula con precisión los puntos a lo largo del recorrido, y si modificas un valor la vista previa se actualiza enseguida.' },
  { t: 'Editar después · ajustes y número de copias', d: 'Tras Aplicar, el grupo «robo Spacing Result» recuerda los ajustes, la ruta (en la etiqueta oculta «Robo Path») y una copia del objeto. Seleccionas el grupo y abres robo spacing tool: la ventana pasa a «--- Modo edición ---» (texto verde parpadeante) con los valores de entonces, las copias se ocultan y solo ves la vista previa con la ruta en verde. Cambias número, distancia, márgenes, rotación o escala y pulsas el botón verde Actualizar: las copias vuelven a la ruta, una por cada caja de la vista previa. En este modo «Elegir segmentos» y «Línea entera» están apagados: la ruta no se puede cambiar por otra. Si abres el plugin sin una distribución seleccionada, trabaja como siempre sobre una nueva.' },
  { t: 'Editar después · la ruta', d: 'Doble clic en el grupo y luego en la ruta: aparece la línea y se activa la herramienta robo Path. Arrastras un nodo y solo se mueve ese punto; haces clic en un segmento para seleccionarlo (Mayús + clic añade o quita otros), lo arrastras para moverlo, Supr lo borra. Con la herramienta Seleccionar de SketchUp (la flecha o la barra espaciadora) dejas el modo nodos y editas la línea con cualquier herramienta: arcos, líneas, Mover… En cada paso las cajas muestran las copias en la línea nueva. Al salir de la ruta (clic fuera o ESC) también el grupo se cierra solo y las copias van enseguida donde estaban las cajas.' },
  { t: 'Editar después · teclas y retoques a mano', d: 'Mientras editas la ruta, con robo Path y (en Windows) también con las herramientas de SketchUp: TAB enciende y apaga las cajas de la vista previa, J muestra la vista previa del objeto real, ESC sale. Una línea al pie de la vista recuerda las teclas. Las copias movidas, giradas o escaladas a mano conservan el retoque en su nuevo sitio; una copia borrada a mano sigue borrada mientras la ruta y los ajustes no cambien. Cada actualización se deshace con un solo Ctrl+Z. Seleccionada, una distribución editable tiene una caja verde discontinua, para reconocerla enseguida (un overlay de SketchUp, desde SketchUp 2023: se apaga en el panel Overlays).' },
  { t: 'Paso 1 · Elige objeto y recorrido', d: 'Selecciona el objeto que copiar y el recorrido. El recorrido puede ser un segmento, un arco, una curva, también cerrada en anillo. Con Elegir segmentos el primer segmento pulsado es la salida y Mayús + clic alarga, acorta o gira el recorrido; con “Línea completa” la elección se extiende a toda la cadena de segmentos conectados.' },
  { t: 'Paso 2 · Número o distancia', d: 'Con «Número» obtienes N copias equidistantes a lo largo del recorrido. Con «Distancia» obtienes un paso fijo, por ejemplo 100 cm entre una copia y la siguiente. También puedes fijar un desfase inicial y final.' },
  { t: 'Rotación y escala', d: 'Rotación y escala pueden ser aleatorias o progresivas, es decir, crecer o disminuir gradualmente a lo largo del recorrido. Puedes elegir el eje de inserción y mantener la vertical respecto al mundo.' },
  { t: 'Paso 3 · Vista previa y confirmación', d: 'La vista previa muestra los contornos de los objetos y flechas de dirección. Para no ralentizar, limita automáticamente el número de copias dibujadas. La ventana no es modal: permanece abierta mientras trabajas. Un solo Ctrl+Z lo deshace todo.' },
  { t: 'Un ejemplo concreto', d: 'Tienes que poner una farola cada 12 metros a lo largo de una calle curva. Seleccionas la farola y la línea del eje de la calle, eliges «Distancia» y escribes 12 m. Ves la vista previa con las flechas de dirección, giras las farolas hacia la calle y confirmas. Si luego el cliente pide 15 metros, seleccionas el grupo, vuelves a abrir el plugin, escribes 15 m y pulsas Actualizar.' }
];
I18N_PLUGINS.en.standard = I18N_PLUGINS.en.standard || {};
I18N_PLUGINS.en.standard.intro = [
  'robo standard is a toolbar with the commands you use most: New, Open, Save, Cut, Copy, Paste, Undo and Redo. They have clear icons, in the same style as the other Robo plugins.',
  'It saves you from hunting for basic commands in the menus. It also includes two useful functions, Paste in place (what you copied or cut with this toolbar goes back exactly where it was) and Delete, each in a single button.'
];
I18N_PLUGINS.en.standard.main = [
  { t: 'Basic commands one click away', d: 'File, clipboard and edit, gathered in a single toolbar and divided into groups.' },
  { t: 'Paste in place', d: 'Pastes objects exactly at their original position, on Windows and macOS, in a single undoable operation. It works with what you copied or cut with the Copy and Cut buttons of this toolbar (not with SketchUp’s Ctrl+C), in the same file: useful to put objects into a group or take them out without losing their position.' },
  { t: 'Delete the selection', d: 'Deletes the selected objects with one button.' },
  { t: 'Also in the menu', d: 'The same commands are in Extensions › Robo Tool, with their icon.' }
];
I18N_PLUGINS.en.standard.how = [
  { t: 'The problem it solves', d: 'The most used SketchUp commands, such as New, Open, Save or Paste, are scattered across different menus and toolbars, and some useful actions, like pasting in the original position, require finding the right entry each time. robo standard gathers them in a single toolbar, with clear icons in the Robo style.' },
  { t: 'Step 1 · Turn on the toolbar', d: 'From the View › Toolbars menu turn on "robo standard". The same commands are also in Extensions › Robo Tool › robo standard, each with its icon.' },
  { t: 'Step 2 · Use the buttons', d: 'The buttons are divided into four groups, File, Clipboard, Edit and others, and the status bar shows the usual shortcut for each command. New, Open, Cut, Copy and Paste call SketchUp\'s actions; Save and Save as use the standard windows.' },
  { t: 'Paste in place', d: 'Pastes objects exactly at their original position, on Windows and macOS, in a single undoable operation. It works with what you copied or cut with the Copy and Cut buttons of this toolbar (not with SketchUp’s Ctrl+C), in the same file: useful to put objects into a group or take them out without losing their position.' },
  { t: 'Delete the selection', d: 'Deletes the selected objects in a single step, undoable with one Ctrl+Z.' },
  { t: 'A concrete example', d: 'You need to put a piece of furniture inside a group without moving it. You select the object and press Cut on the toolbar; you open the group with a double-click and press Paste in place: the object is inside the group, exactly where it was.' }
];
I18N_PLUGINS.de.standard = I18N_PLUGINS.de.standard || {};
I18N_PLUGINS.de.standard.intro = [
  'robo standard ist eine Symbolleiste mit den am häufigsten benutzten Befehlen: Neu, Öffnen, Speichern, Ausschneiden, Kopieren, Einfügen, Rückgängig und Wiederherstellen. Sie haben klare Symbole im selben Stil wie die anderen Robo-Plugins.',
  'Es erspart Ihnen die Suche nach Grundbefehlen in den Menüs. Dazu kommen zwei nützliche Funktionen, An Originalposition einfügen (was Sie mit dieser Leiste kopiert oder ausgeschnitten haben, kommt genau an seine Stelle zurück) und Löschen, jeweils in einer einzigen Schaltfläche.'
];
I18N_PLUGINS.de.standard.main = [
  { t: 'Grundbefehle einen Klick entfernt', d: 'Datei, Zwischenablage und Bearbeiten, in einer Symbolleiste vereint und in Gruppen unterteilt.' },
  { t: 'An Originalposition einfügen', d: 'Fügt Objekte genau an ihrer ursprünglichen Position ein, unter Windows und macOS, in einem einzigen rückgängig zu machenden Vorgang. Es funktioniert mit dem, was Sie mit den Schaltflächen Kopieren und Ausschneiden dieser Leiste kopiert oder ausgeschnitten haben (nicht mit Strg+C von SketchUp), in derselben Datei: nützlich, um Objekte in eine Gruppe zu bringen oder herauszuholen, ohne ihre Position zu verlieren.' },
  { t: 'Auswahl löschen', d: 'Löscht die ausgewählten Objekte mit einer Schaltfläche.' },
  { t: 'Auch im Menü', d: 'Dieselben Befehle finden Sie unter Erweiterungen › Robo Tool, mit ihrem Symbol.' }
];
I18N_PLUGINS.de.standard.how = [
  { t: 'Das Problem, das es löst', d: 'Die am häufigsten benutzten SketchUp-Befehle, wie Neu, Öffnen, Speichern oder Einfügen, sind über verschiedene Menüs und Symbolleisten verstreut, und manche nützlichen Aktionen, wie das Einfügen an der Originalposition, erfordern jedes Mal die Suche nach dem richtigen Eintrag. robo standard vereint sie in einer Symbolleiste, mit klaren Symbolen im Robo-Stil.' },
  { t: 'Schritt 1 · Symbolleiste einschalten', d: 'Schalten Sie über das Menü Ansicht › Symbolleisten „robo standard“ ein. Dieselben Befehle finden Sie auch unter Erweiterungen › Robo Tool › robo standard, jeweils mit ihrem Symbol.' },
  { t: 'Schritt 2 · Schaltflächen benutzen', d: 'Die Schaltflächen sind in vier Gruppen unterteilt, Datei, Zwischenablage, Bearbeiten und weitere, und die Statusleiste zeigt die übliche Tastenkombination jedes Befehls. Neu, Öffnen, Ausschneiden, Kopieren und Einfügen rufen die Aktionen von SketchUp auf; Speichern und Speichern unter nutzen die Standardfenster.' },
  { t: 'An Originalposition einfügen', d: 'Fügt Objekte genau an ihrer ursprünglichen Position ein, unter Windows und macOS, in einem einzigen rückgängig zu machenden Vorgang. Es funktioniert mit dem, was Sie mit den Schaltflächen Kopieren und Ausschneiden dieser Leiste kopiert oder ausgeschnitten haben (nicht mit Strg+C von SketchUp), in derselben Datei: nützlich, um Objekte in eine Gruppe zu bringen oder herauszuholen, ohne ihre Position zu verlieren.' },
  { t: 'Auswahl löschen', d: 'Löscht die ausgewählten Objekte in einem Schritt, mit einem Strg+Z rückgängig zu machen.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie müssen ein Möbelstück in eine Gruppe bringen, ohne es zu verschieben. Sie wählen das Objekt aus und klicken in der Leiste auf Ausschneiden; Sie öffnen die Gruppe mit einem Doppelklick und klicken auf An Originalposition einfügen: Das Objekt ist in der Gruppe, genau dort, wo es war.' }
];
I18N_PLUGINS.fr.standard = I18N_PLUGINS.fr.standard || {};
I18N_PLUGINS.fr.standard.intro = [
  'robo standard est une barre d\'outils avec les commandes que vous utilisez le plus : Nouveau, Ouvrir, Enregistrer, Couper, Copier, Coller, Annuler et Rétablir. Elles ont des icônes claires, dans le même style que les autres plugins Robo.',
  'Elle vous évite de chercher les commandes de base dans les menus. Elle inclut aussi deux fonctions utiles, Coller sur place (ce que vous avez copié ou coupé avec cette barre revient exactement à sa place) et Supprimer, chacune dans un seul bouton.'
];
I18N_PLUGINS.fr.standard.main = [
  { t: 'Commandes de base à un clic', d: 'Fichier, presse-papiers et modifier, réunis dans une seule barre et répartis en groupes.' },
  { t: 'Coller sur place', d: 'Colle les objets exactement à leur position d’origine, sous Windows comme sous macOS, en une seule opération annulable. Cela fonctionne avec ce que vous avez copié ou coupé avec les boutons Copier et Couper de cette barre (pas avec Ctrl+C de SketchUp), dans le même fichier : utile pour mettre des objets dans un groupe ou les en sortir sans perdre leur position.' },
  { t: 'Supprimer la sélection', d: 'Supprime les objets sélectionnés avec un bouton.' },
  { t: 'Aussi dans le menu', d: 'Les mêmes commandes se trouvent dans Extensions › Robo Tool, avec leur icône.' }
];
I18N_PLUGINS.fr.standard.how = [
  { t: 'Le problème qu\'il résout', d: 'Les commandes les plus utilisées de SketchUp, comme Nouveau, Ouvrir, Enregistrer ou Coller, sont éparpillées entre différents menus et barres, et certaines actions utiles, comme coller à la position d\'origine, demandent de chercher la bonne entrée à chaque fois. robo standard les réunit dans une seule barre, avec des icônes claires au style Robo.' },
  { t: 'Étape 1 · Activez la barre', d: 'Dans le menu Affichage › Barres d\'outils, activez « robo standard ». Les mêmes commandes se trouvent aussi dans Extensions › Robo Tool › robo standard, chacune avec son icône.' },
  { t: 'Étape 2 · Utilisez les boutons', d: 'Les boutons sont répartis en quatre groupes, Fichier, Presse-papiers, Modifier et autres, et la barre d\'état affiche le raccourci habituel de chaque commande. Nouveau, Ouvrir, Couper, Copier et Coller appellent les actions de SketchUp ; Enregistrer et Enregistrer sous utilisent les fenêtres standard.' },
  { t: 'Coller sur place', d: 'Colle les objets exactement à leur position d’origine, sous Windows comme sous macOS, en une seule opération annulable. Cela fonctionne avec ce que vous avez copié ou coupé avec les boutons Copier et Couper de cette barre (pas avec Ctrl+C de SketchUp), dans le même fichier : utile pour mettre des objets dans un groupe ou les en sortir sans perdre leur position.' },
  { t: 'Supprimer la sélection', d: 'Supprime les objets sélectionnés en une seule étape, annulable avec un Ctrl+Z.' },
  { t: 'Un exemple concret', d: 'Vous devez mettre un meuble dans un groupe sans le déplacer. Vous sélectionnez l’objet et appuyez sur Couper dans la barre ; vous ouvrez le groupe par un double-clic et appuyez sur Coller sur place : l’objet est dans le groupe, exactement là où il était.' }
];
I18N_PLUGINS.es.standard = I18N_PLUGINS.es.standard || {};
I18N_PLUGINS.es.standard.intro = [
  'robo standard es una barra de herramientas con los comandos que más usas: Nuevo, Abrir, Guardar, Cortar, Copiar, Pegar, Deshacer y Rehacer. Tienen iconos claros, con el mismo estilo que los demás plugins Robo.',
  'Te ahorra buscar los comandos básicos en los menús. Incluye además dos funciones útiles, Pegar en el sitio (lo que copiaste o cortaste con esta barra vuelve exactamente a su lugar) y Eliminar, cada una en un solo botón.'
];
I18N_PLUGINS.es.standard.main = [
  { t: 'Comandos básicos a un clic', d: 'Archivo, portapapeles y edición, reunidos en una sola barra y divididos en grupos.' },
  { t: 'Pegar en el sitio', d: 'Pega los objetos exactamente en su posición original, en Windows y en macOS, en una única operación que se puede deshacer. Funciona con lo que copiaste o cortaste con los botones Copiar y Cortar de esta barra (no con Ctrl+C de SketchUp), en el mismo archivo: útil para meter objetos en un grupo o sacarlos sin perder su posición.' },
  { t: 'Eliminar la selección', d: 'Borra los objetos seleccionados con un botón.' },
  { t: 'También en el menú', d: 'Los mismos comandos están en Extensiones › Robo Tool, con su icono.' }
];
I18N_PLUGINS.es.standard.how = [
  { t: 'El problema que resuelve', d: 'Los comandos más usados de SketchUp, como Nuevo, Abrir, Guardar o Pegar, están repartidos entre distintos menús y barras, y algunas acciones útiles, como pegar en la posición original, obligan a buscar la entrada correcta cada vez. robo standard los reúne en una sola barra, con iconos claros al estilo Robo.' },
  { t: 'Paso 1 · Activa la barra', d: 'En el menú Ver › Barras de herramientas activa «robo standard». Los mismos comandos están también en Extensiones › Robo Tool › robo standard, cada uno con su icono.' },
  { t: 'Paso 2 · Usa los botones', d: 'Los botones se dividen en cuatro grupos, Archivo, Portapapeles, Edición y otros, y en la barra de estado aparece el atajo habitual de cada comando. Nuevo, Abrir, Cortar, Copiar y Pegar llaman a las acciones de SketchUp; Guardar y Guardar como usan las ventanas estándar.' },
  { t: 'Pegar en el sitio', d: 'Pega los objetos exactamente en su posición original, en Windows y en macOS, en una única operación que se puede deshacer. Funciona con lo que copiaste o cortaste con los botones Copiar y Cortar de esta barra (no con Ctrl+C de SketchUp), en el mismo archivo: útil para meter objetos en un grupo o sacarlos sin perder su posición.' },
  { t: 'Eliminar la selección', d: 'Borra los objetos seleccionados en un solo paso, que se deshace con un Ctrl+Z.' },
  { t: 'Un ejemplo concreto', d: 'Tienes que meter un mueble en un grupo sin moverlo. Seleccionas el objeto y pulsas Cortar en la barra; abres el grupo con doble clic y pulsas Pegar en el sitio: el objeto está dentro del grupo, exactamente donde estaba.' }
];
I18N_PLUGINS.en.start = I18N_PLUGINS.en.start || {};
I18N_PLUGINS.en.start.intro = [
  'robo start is a toolbar with over twenty quick commands for everyday operations: create groups and components, explode, select, hide, remove guides and dimensions, zoom. Each button has its own icon and a keyboard shortcut.',
  'It speeds up the gestures you repeat constantly, avoiding menus and right-click. If a part of the bar is not useful to you, in Settings you hide the buttons you don\'t use.'
];
I18N_PLUGINS.en.start.main = [
  { t: 'Twenty commands in one bar', d: 'Groups and components, selection, visibility, guides and dimensions, zoom and more, divided by type.' },
  { t: 'Keyboard shortcuts', d: 'Each command has its own shortcut, and the full list opens with a button.' },
  { t: 'A bar of your own', d: 'Choose in Settings which buttons to show: the choice is remembered.' },
  { t: 'Undoable with Ctrl+Z', d: 'Each action on the model is a single operation, so you can go back in one step.' }
];
I18N_PLUGINS.en.start.how = [
  { t: 'The problem it solves', d: 'Many everyday operations, like creating a group, exploding, hiding, deleting guides and dimensions, need menus or a right-click every time. Removing guides or dimensions scattered through the model is tedious. robo start puts them in a single bar, with a button and a shortcut for each.' },
  { t: 'Step 1 · Turn on the toolbar', d: 'From the View › Toolbars menu turn on "robo start". The bar contains over twenty commands, each with its own icon.' },
  { t: 'The commands, grouped', d: 'Groups and components, explode, selection (all, invert, deselect), visibility, guides and dimensions, zoom and find the center: each function is a button. A single button removes all guides, another all dimensions.' },
  { t: 'Step 2 · Use the buttons or the shortcuts', d: 'Each command has a keyboard shortcut. The Shortcut List shows them all in a window with the list of commands, and in the code you can change them.' },
  { t: 'Step 3 · Customize the bar', d: 'From Settings choose which buttons to show and hide those you don\'t use. The choice is remembered the next time you open it.' },
  { t: 'Safe operations', d: 'Each action on the model is a single operation: if you don\'t like something, one Ctrl+Z undoes it.' },
  { t: 'A concrete example', d: 'You imported a plan full of guides and dimensions that bother you. Instead of looking for them one by one, you press the button that removes them all. Then you select some profiles, press the Create group button and keep working without opening a single menu. If you don\'t use dimensions, in Settings you hide the related buttons and the bar stays shorter.' }
];
I18N_PLUGINS.de.start = I18N_PLUGINS.de.start || {};
I18N_PLUGINS.de.start.intro = [
  'robo start ist eine Symbolleiste mit über zwanzig Schnellbefehlen für alltägliche Vorgänge: Gruppen und Komponenten erstellen, auflösen, auswählen, ausblenden, Hilfslinien und Bemaßungen entfernen, zoomen. Jede Schaltfläche hat ihr eigenes Symbol und eine Tastenkombination.',
  'Es beschleunigt die Handgriffe, die Sie ständig wiederholen, und erspart Menüs und Rechtsklick. Ist ein Teil der Leiste für Sie nicht nützlich, blenden Sie in den Einstellungen die nicht benutzten Schaltflächen aus.'
];
I18N_PLUGINS.de.start.main = [
  { t: 'Zwanzig Befehle in einer Leiste', d: 'Gruppen und Komponenten, Auswahl, Sichtbarkeit, Hilfslinien und Bemaßungen, Zoom und mehr, nach Typ gegliedert.' },
  { t: 'Tastenkombinationen', d: 'Jeder Befehl hat seine eigene Tastenkombination, und die vollständige Liste öffnet sich mit einer Schaltfläche.' },
  { t: 'Eine Leiste nach Maß', d: 'Wählen Sie in den Einstellungen, welche Schaltflächen angezeigt werden: Die Wahl wird gespeichert.' },
  { t: 'Mit Strg+Z rückgängig zu machen', d: 'Jede Aktion am Modell ist ein einziger Vorgang, sodass Sie in einem Schritt zurückgehen können.' }
];
I18N_PLUGINS.de.start.how = [
  { t: 'Das Problem, das es löst', d: 'Viele alltägliche Vorgänge, wie eine Gruppe erstellen, auflösen, ausblenden, Hilfslinien und Bemaßungen löschen, brauchen jedes Mal Menüs oder einen Rechtsklick. Im Modell verstreute Hilfslinien oder Bemaßungen zu entfernen ist lästig. robo start fasst sie in einer Leiste zusammen, mit einer Schaltfläche und einer Tastenkombination für jede.' },
  { t: 'Schritt 1 · Symbolleiste einschalten', d: 'Schalten Sie über das Menü Ansicht › Symbolleisten „robo start“ ein. Die Leiste enthält über zwanzig Befehle, jeder mit eigenem Symbol.' },
  { t: 'Die Befehle, gruppiert', d: 'Gruppen und Komponenten, Auflösen, Auswahl (alles, umkehren, abwählen), Sichtbarkeit, Hilfslinien und Bemaßungen, Zoom und Mittelpunkt finden: Jede Funktion ist eine Schaltfläche. Eine einzige Schaltfläche entfernt alle Hilfslinien, eine andere alle Bemaßungen.' },
  { t: 'Schritt 2 · Schaltflächen oder Tastenkombinationen nutzen', d: 'Jeder Befehl hat eine Tastenkombination. Die Shortcut List zeigt sie alle in einem Fenster mit der Liste der Befehle, und im Code können Sie sie ändern.' },
  { t: 'Schritt 3 · Leiste anpassen', d: 'Wählen Sie in den Einstellungen, welche Schaltflächen angezeigt werden, und blenden Sie die nicht benutzten aus. Die Wahl wird beim nächsten Öffnen wiederhergestellt.' },
  { t: 'Sichere Vorgänge', d: 'Jede Aktion am Modell ist ein einziger Vorgang: Gefällt Ihnen etwas nicht, macht ein Strg+Z es rückgängig.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie haben einen Plan importiert, voller Hilfslinien und Bemaßungen, die stören. Statt sie einzeln zu suchen, klicken Sie auf die Schaltfläche, die alle entfernt. Dann wählen Sie einige Profile aus, klicken auf Gruppe erstellen und arbeiten weiter, ohne ein einziges Menü zu öffnen. Nutzen Sie keine Bemaßungen, blenden Sie in den Einstellungen die zugehörigen Schaltflächen aus, und die Leiste bleibt kürzer.' }
];
I18N_PLUGINS.fr.start = I18N_PLUGINS.fr.start || {};
I18N_PLUGINS.fr.start.intro = [
  'robo start est une barre avec plus de vingt commandes rapides pour les opérations de tous les jours : créer des groupes et composants, exploser, sélectionner, masquer, supprimer guides et cotes, zoomer. Chaque bouton a son icône et un raccourci clavier.',
  'Elle accélère les gestes que vous répétez en permanence, en évitant menus et clic droit. Si une partie de la barre ne vous sert pas, dans les Réglages vous masquez les boutons que vous n\'utilisez pas.'
];
I18N_PLUGINS.fr.start.main = [
  { t: 'Vingt commandes dans une barre', d: 'Groupes et composants, sélection, visibilité, guides et cotes, zoom et plus encore, répartis par type.' },
  { t: 'Raccourcis clavier', d: 'Chaque commande a son raccourci, et la liste complète s\'ouvre avec un bouton.' },
  { t: 'Une barre sur mesure', d: 'Choisissez dans les Réglages les boutons à afficher : le choix est mémorisé.' },
  { t: 'Annulable avec Ctrl+Z', d: 'Chaque action sur le modèle est une seule opération, vous pouvez donc revenir en arrière en une étape.' }
];
I18N_PLUGINS.fr.start.how = [
  { t: 'Le problème qu\'il résout', d: 'De nombreuses opérations quotidiennes, comme créer un groupe, exploser, masquer, supprimer guides et cotes, demandent des menus ou un clic droit à chaque fois. Supprimer les guides ou cotes éparpillés dans le modèle est fastidieux. robo start les réunit dans une seule barre, avec un bouton et un raccourci pour chacune.' },
  { t: 'Étape 1 · Activez la barre', d: 'Dans le menu Affichage › Barres d\'outils, activez « robo start ». La barre contient plus de vingt commandes, chacune avec son icône.' },
  { t: 'Les commandes, regroupées', d: 'Groupes et composants, explosion, sélection (tout, inverser, désélectionner), visibilité, guides et cotes, zoom et recherche du centre : chaque fonction est un bouton. Un seul bouton supprime tous les guides, un autre toutes les cotes.' },
  { t: 'Étape 2 · Utilisez les boutons ou les raccourcis', d: 'Chaque commande a un raccourci clavier. La Shortcut List les montre tous dans une fenêtre avec la liste des commandes, et dans le code vous pouvez les changer.' },
  { t: 'Étape 3 · Personnalisez la barre', d: 'Dans les Réglages, choisissez les boutons à afficher et masquez ceux que vous n\'utilisez pas. Le choix est mémorisé à la prochaine ouverture.' },
  { t: 'Opérations sûres', d: 'Chaque action sur le modèle est une seule opération : si quelque chose ne vous plaît pas, un Ctrl+Z l\'annule.' },
  { t: 'Un exemple concret', d: 'Vous avez importé un plan plein de guides et de cotes qui vous gênent. Au lieu de les chercher une à une, vous appuyez sur le bouton qui les supprime toutes. Puis vous sélectionnez des profils, appuyez sur le bouton Créer un groupe et continuez à travailler sans ouvrir un seul menu. Si vous n\'utilisez pas les cotes, dans les Réglages vous masquez les boutons correspondants et la barre reste plus courte.' }
];
I18N_PLUGINS.es.start = I18N_PLUGINS.es.start || {};
I18N_PLUGINS.es.start.intro = [
  'robo start es una barra con más de veinte comandos rápidos para las operaciones de cada día: crear grupos y componentes, explotar, seleccionar, ocultar, borrar guías y cotas, hacer zoom. Cada botón tiene su icono y un atajo de teclado.',
  'Acelera los gestos que repites continuamente, evitando menús y clic derecho. Si una parte de la barra no te sirve, en Ajustes ocultas los botones que no usas.'
];
I18N_PLUGINS.es.start.main = [
  { t: 'Veinte comandos en una barra', d: 'Grupos y componentes, selección, visibilidad, guías y cotas, zoom y más, divididos por tipo.' },
  { t: 'Atajos de teclado', d: 'Cada comando tiene su atajo, y la lista completa se abre con un botón.' },
  { t: 'Una barra a tu medida', d: 'Elige en Ajustes qué botones mostrar: la elección se recuerda.' },
  { t: 'Anulable con Ctrl+Z', d: 'Cada acción sobre el modelo es una sola operación, así puedes volver atrás en un paso.' }
];
I18N_PLUGINS.es.start.how = [
  { t: 'El problema que resuelve', d: 'Muchas operaciones de cada día, como crear un grupo, explotar, ocultar, borrar guías y cotas, requieren menús o clic derecho cada vez. Quitar las guías o cotas dispersas por el modelo es tedioso. robo start las reúne en una sola barra, con un botón y un atajo para cada una.' },
  { t: 'Paso 1 · Activa la barra', d: 'En el menú Ver › Barras de herramientas activa «robo start». La barra contiene más de veinte comandos, cada uno con su icono.' },
  { t: 'Los comandos, agrupados', d: 'Grupos y componentes, explosión, selección (todo, invertir, deseleccionar), visibilidad, guías y cotas, zoom y búsqueda del centro: cada función es un botón. Un solo botón quita todas las guías, otro todas las cotas.' },
  { t: 'Paso 2 · Usa los botones o los atajos', d: 'Cada comando tiene un atajo de teclado. La Shortcut List los muestra todos en una ventana con la lista de comandos, y en el código puedes cambiarlos.' },
  { t: 'Paso 3 · Personaliza la barra', d: 'En Ajustes elige qué botones mostrar y oculta los que no usas. La elección se recuerda la próxima vez que abras.' },
  { t: 'Operaciones seguras', d: 'Cada acción sobre el modelo es una sola operación: si algo no te gusta, un Ctrl+Z lo deshace.' },
  { t: 'Un ejemplo concreto', d: 'Has importado una planta llena de guías y cotas que te molestan. En lugar de buscarlas una a una, pulsas el botón que las quita todas. Luego seleccionas unos perfiles, pulsas el botón Crear grupo y sigues trabajando sin abrir un solo menú. Si no usas cotas, en Ajustes ocultas los botones relacionados y la barra queda más corta.' }
];
I18N_PLUGINS.en.tangent = I18N_PLUGINS.en.tangent || {};
I18N_PLUGINS.en.tangent.intro = [
  'robo tangent draws the tangent line between two circles or arcs, or between a circle and a line. A tangent is the line that grazes the curve at a single point, without crossing it.',
  'It is useful when drawing profiles, gears, pulleys, belts, road layouts and any shape where a line must join a curve precisely. With SketchUp\'s tools alone, finding that exact point is not possible.'
];
I18N_PLUGINS.en.tangent.main = [
  { t: 'Exact calculation', d: 'The contact point is calculated with geometry, not by eye.' },
  { t: 'All solutions in preview', d: 'Between two circles up to four tangents exist: you see them and choose the right one by moving the mouse.' },
  { t: 'Protection from errors', d: 'If the two elements are not on the same plane, the tool warns you instead of drawing a wrong line.' },
  { t: 'Precision of your choice', d: 'You can use the exact point or snap to the real vertex of the curve, useful when the circle is made of segments.' }
];
I18N_PLUGINS.en.tangent.how = [
  { t: 'The problem it solves', d: 'A tangent is the line that grazes a curve at a single point, without crossing it. With SketchUp\'s inferences alone it is impossible to find it exactly between two circles. Also, SketchUp\'s curves are polygons: an "exact" tangent may never touch the curve. robo tangent calculates the tangent point for you.' },
  { t: 'Step 1 · Choose the two elements', d: 'Start robo tangent and move over the elements: they light up yellow. Click the first (it turns red) and the second (it turns blue). They can be two circles, two arcs, or a circle and a segment.' },
  { t: 'Calculation with geometry', d: 'Tangents are calculated analytically, not "by eye". For two circles up to four solutions exist: two external and two internal. For a circle and a segment, two are found for each end.' },
  { t: 'Step 2 · Choose the tangent in the preview', d: 'The possible solutions appear in preview: the one closest to the cursor is green, the others stay gray and dashed. By moving the mouse you choose the one you need.' },
  { t: 'Step 3 · Click to draw', d: 'A click draws the line and the tool starts again, ready for the next pair. ESC cancels the current choice; Ctrl+Z removes the last line drawn.' },
  { t: 'Protection from impossible cases', d: 'If the two elements are not on the same plane, the pair is rejected instead of producing a wrong line.' },
  { t: 'Precision of your choice', d: 'From Settings choose between "Exact", the mathematical point, and "Rounded", in which the line touches the real vertex of the polygonal curve: useful with circles made of segments, because the line really touches the curve.' },
  { t: 'A concrete example', d: 'You need to draw the belt connecting two pulleys of different diameter. You start robo tangent, click the first pulley and then the second: the four possible tangents appear. You move the mouse toward the upper external one, which turns green, and click. Repeat for the lower tangent: the belt is complete and the lines really touch the circles.' }
];
I18N_PLUGINS.de.tangent = I18N_PLUGINS.de.tangent || {};
I18N_PLUGINS.de.tangent.intro = [
  'robo tangent zeichnet die Tangente zwischen zwei Kreisen oder Bögen oder zwischen einem Kreis und einer Linie. Eine Tangente ist die Linie, die die Kurve in einem einzigen Punkt berührt, ohne sie zu kreuzen.',
  'Es ist nützlich beim Zeichnen von Profilen, Zahnrädern, Riemenscheiben, Riemen, Straßenverläufen und jeder Form, in der eine Linie präzise an eine Kurve anschließen muss. Mit den Werkzeugen von SketchUp allein lässt sich dieser exakte Punkt nicht finden.'
];
I18N_PLUGINS.de.tangent.main = [
  { t: 'Exakte Berechnung', d: 'Der Berührpunkt wird mit Geometrie berechnet, nicht nach Augenmaß.' },
  { t: 'Alle Lösungen in der Vorschau', d: 'Zwischen zwei Kreisen gibt es bis zu vier Tangenten: Sie sehen sie und wählen durch Bewegen der Maus die richtige.' },
  { t: 'Schutz vor Fehlern', d: 'Liegen die beiden Elemente nicht in derselben Ebene, warnt das Werkzeug, statt eine falsche Linie zu zeichnen.' },
  { t: 'Genauigkeit nach Wahl', d: 'Sie können den exakten Punkt verwenden oder am echten Eckpunkt der Kurve einrasten, nützlich, wenn der Kreis aus Segmenten besteht.' }
];
I18N_PLUGINS.de.tangent.how = [
  { t: 'Das Problem, das es löst', d: 'Eine Tangente ist die Linie, die eine Kurve in einem einzigen Punkt berührt, ohne sie zu kreuzen. Mit den Inferenzen von SketchUp allein ist es unmöglich, sie zwischen zwei Kreisen exakt zu finden. Außerdem sind SketchUp-Kurven Polygone: Eine „exakte“ Tangente berührt die Kurve womöglich nie. robo tangent berechnet den Tangentenpunkt für Sie.' },
  { t: 'Schritt 1 · Die zwei Elemente wählen', d: 'Starten Sie robo tangent und fahren Sie über die Elemente: Sie leuchten gelb auf. Klicken Sie das erste an (es wird rot) und das zweite (es wird blau). Es können zwei Kreise, zwei Bögen oder ein Kreis und ein Segment sein.' },
  { t: 'Berechnung mit Geometrie', d: 'Die Tangenten werden analytisch berechnet, nicht „nach Augenmaß“. Für zwei Kreise gibt es bis zu vier Lösungen: zwei äußere und zwei innere. Für einen Kreis und ein Segment gibt es zwei je Ende.' },
  { t: 'Schritt 2 · Tangente in der Vorschau wählen', d: 'Die möglichen Lösungen erscheinen in der Vorschau: Die dem Cursor nächste ist grün, die anderen bleiben grau und gestrichelt. Durch Bewegen der Maus wählen Sie die passende.' },
  { t: 'Schritt 3 · Zum Zeichnen klicken', d: 'Ein Klick zeichnet die Linie, und das Werkzeug beginnt von vorn, bereit für das nächste Paar. ESC bricht die laufende Wahl ab; Strg+Z entfernt die zuletzt gezeichnete Linie.' },
  { t: 'Schutz vor unmöglichen Fällen', d: 'Liegen die beiden Elemente nicht in derselben Ebene, wird das Paar abgelehnt, statt eine falsche Linie zu erzeugen.' },
  { t: 'Genauigkeit nach Wahl', d: 'Wählen Sie in den Einstellungen zwischen „Exakt“, dem mathematischen Punkt, und „Gerundet“, bei der die Linie den echten Eckpunkt der polygonalen Kurve berührt: nützlich bei Kreisen aus Segmenten, weil die Linie die Kurve wirklich berührt.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie müssen den Riemen zeichnen, der zwei Riemenscheiben mit unterschiedlichem Durchmesser verbindet. Sie starten robo tangent, klicken die erste Scheibe an und dann die zweite: Die vier möglichen Tangenten erscheinen. Sie bewegen die Maus zur oberen äußeren, die grün wird, und klicken. Wiederholen Sie es für die untere Tangente: Der Riemen ist fertig, und die Linien berühren die Kreise wirklich.' }
];
I18N_PLUGINS.fr.tangent = I18N_PLUGINS.fr.tangent || {};
I18N_PLUGINS.fr.tangent.intro = [
  'robo tangent dessine la tangente entre deux cercles ou arcs, ou entre un cercle et une ligne. Une tangente est la ligne qui effleure la courbe en un seul point, sans la traverser.',
  'Il sert pour le dessin de profils, d\'engrenages, de poulies, de courroies, de tracés de routes et de toute forme où une ligne doit se raccorder précisément à une courbe. Avec les seuls outils de SketchUp, trouver ce point exact n\'est pas possible.'
];
I18N_PLUGINS.fr.tangent.main = [
  { t: 'Calcul exact', d: 'Le point de contact est calculé avec la géométrie, pas à l\'œil.' },
  { t: 'Toutes les solutions en aperçu', d: 'Entre deux cercles, il existe jusqu\'à quatre tangentes : vous les voyez et choisissez la bonne en déplaçant la souris.' },
  { t: 'Protection contre les erreurs', d: 'Si les deux éléments ne sont pas dans le même plan, l\'outil vous prévient au lieu de dessiner une mauvaise ligne.' },
  { t: 'Précision au choix', d: 'Vous pouvez utiliser le point exact ou accrocher le vrai sommet de la courbe, utile quand le cercle est fait de segments.' }
];
I18N_PLUGINS.fr.tangent.how = [
  { t: 'Le problème qu\'il résout', d: 'Une tangente est la ligne qui effleure une courbe en un seul point, sans la traverser. Avec les seules inférences de SketchUp, il est impossible de la trouver exactement entre deux cercles. De plus, les courbes de SketchUp sont des polygones : une tangente « exacte » peut ne jamais toucher la courbe. robo tangent calcule le point de tangence pour vous.' },
  { t: 'Étape 1 · Choisissez les deux éléments', d: 'Activez robo tangent et passez sur les éléments : ils s\'allument en jaune. Cliquez sur le premier (il devient rouge) et sur le second (il devient bleu). Ce peuvent être deux cercles, deux arcs, ou un cercle et un segment.' },
  { t: 'Calcul avec la géométrie', d: 'Les tangentes sont calculées analytiquement, pas « à l\'œil ». Pour deux cercles, il existe jusqu\'à quatre solutions : deux extérieures et deux intérieures. Pour un cercle et un segment, on en trouve deux par extrémité.' },
  { t: 'Étape 2 · Choisissez la tangente en aperçu', d: 'Les solutions possibles apparaissent en aperçu : celle la plus proche du curseur est verte, les autres restent grises et en pointillés. En déplaçant la souris, vous choisissez celle qu\'il vous faut.' },
  { t: 'Étape 3 · Cliquez pour dessiner', d: 'Un clic dessine la ligne et l\'outil repart de zéro, prêt pour la paire suivante. ÉCHAP annule le choix en cours ; Ctrl+Z retire la dernière ligne dessinée.' },
  { t: 'Protection contre les cas impossibles', d: 'Si les deux éléments ne sont pas dans le même plan, la paire est rejetée au lieu de produire une ligne fausse.' },
  { t: 'Précision au choix', d: 'Dans les Réglages, choisissez entre « Exacte », le point mathématique, et « Arrondie », où la ligne touche le vrai sommet de la courbe polygonale : utile avec des cercles faits de segments, car la ligne touche vraiment la courbe.' },
  { t: 'Un exemple concret', d: 'Vous devez dessiner la courroie qui relie deux poulies de diamètres différents. Vous activez robo tangent, cliquez sur la première poulie puis sur la seconde : les quatre tangentes possibles apparaissent. Vous déplacez la souris vers l\'extérieure supérieure, qui devient verte, et cliquez. Répétez pour la tangente inférieure : la courroie est complète et les lignes touchent vraiment les cercles.' }
];
I18N_PLUGINS.es.tangent = I18N_PLUGINS.es.tangent || {};
I18N_PLUGINS.es.tangent.intro = [
  'robo tangent dibuja la tangente entre dos círculos o arcos, o entre un círculo y una línea. Una tangente es la línea que roza la curva en un solo punto, sin atravesarla.',
  'Sirve al dibujar perfiles, engranajes, poleas, correas, trazados de carreteras y cualquier forma donde una línea deba enlazar con precisión con una curva. Solo con las herramientas de SketchUp no es posible encontrar ese punto exacto.'
];
I18N_PLUGINS.es.tangent.main = [
  { t: 'Cálculo exacto', d: 'El punto de contacto se calcula con geometría, no a ojo.' },
  { t: 'Todas las soluciones en vista previa', d: 'Entre dos círculos existen hasta cuatro tangentes: las ves y eliges la correcta moviendo el ratón.' },
  { t: 'Protección contra errores', d: 'Si los dos elementos no están en el mismo plano, la herramienta avisa en lugar de dibujar una línea equivocada.' },
  { t: 'Precisión a elegir', d: 'Puedes usar el punto exacto o enganchar el vértice real de la curva, útil cuando el círculo está hecho de segmentos.' }
];
I18N_PLUGINS.es.tangent.how = [
  { t: 'El problema que resuelve', d: 'Una tangente es la línea que roza una curva en un solo punto, sin atravesarla. Solo con las inferencias de SketchUp es imposible encontrarla exactamente entre dos círculos. Además, las curvas de SketchUp son polígonos: una tangente «exacta» puede no tocar nunca la curva. robo tangent calcula el punto de tangencia por ti.' },
  { t: 'Paso 1 · Elige los dos elementos', d: 'Activa robo tangent y pasa sobre los elementos: se iluminan en amarillo. Haz clic en el primero (se vuelve rojo) y en el segundo (se vuelve azul). Pueden ser dos círculos, dos arcos, o un círculo y un segmento.' },
  { t: 'Cálculo con la geometría', d: 'Las tangentes se calculan analíticamente, no «a ojo». Para dos círculos existen hasta cuatro soluciones: dos externas y dos internas. Para un círculo y un segmento se encuentran dos por cada extremo.' },
  { t: 'Paso 2 · Elige la tangente en la vista previa', d: 'Las soluciones posibles aparecen en vista previa: la más cercana al cursor es verde, las demás quedan grises y discontinuas. Moviendo el ratón eliges la que necesitas.' },
  { t: 'Paso 3 · Haz clic para dibujar', d: 'Un clic dibuja la línea y la herramienta vuelve a empezar, lista para la pareja siguiente. ESC cancela la elección en curso; Ctrl+Z quita la última línea dibujada.' },
  { t: 'Protección contra casos imposibles', d: 'Si los dos elementos no están en el mismo plano, la pareja se rechaza en lugar de producir una línea errónea.' },
  { t: 'Precisión a elegir', d: 'En Ajustes elige entre «Exacta», el punto matemático, y «Redondeada», en la que la línea toca el vértice real de la curva poligonal: útil con círculos hechos de segmentos, porque la línea toca de verdad la curva.' },
  { t: 'Un ejemplo concreto', d: 'Tienes que dibujar la correa que une dos poleas de diámetro distinto. Activas robo tangent, haces clic en la primera polea y luego en la segunda: aparecen las cuatro tangentes posibles. Mueves el ratón hacia la externa superior, que se vuelve verde, y haces clic. Repite para la tangente inferior: la correa está completa y las líneas tocan de verdad los círculos.' }
];
I18N_PLUGINS.en.uplevel = I18N_PLUGINS.en.uplevel || {};
I18N_PLUGINS.en.uplevel.intro = [
  'robo uplevel takes objects out of the group or component they are in, one level up, without moving them in space. They stay exactly where they are: only their position in the hierarchy changes.',
  'It is useful when, working inside a group, you realize some elements should be outside. The normal method, cut and paste in place, takes more steps and can pick the wrong level in nested groups.'
];
I18N_PLUGINS.en.uplevel.main = [
  { t: 'One click, one level up', d: 'You select the objects inside the group, press the button and they move to the parent container.' },
  { t: 'No movement', d: 'Position, rotation and scale of the objects stay identical.' },
  { t: 'Works in nested groups too', d: 'You always know where objects end up: one level at a time.' },
  { t: 'A single Ctrl+Z', d: 'If something goes wrong, you undo everything in one step.' }
];
I18N_PLUGINS.en.uplevel.how = [
  { t: 'The problem it solves', d: 'When you are inside a group and realize some elements should be outside, the normal method is cut, exit and "paste in place". It takes more steps, and with several nested levels it is easy to pick the wrong level or move the objects. robo uplevel takes them to the upper level with a click, staying exactly where they are.' },
  { t: 'Step 1 · Enter and select', d: 'Enter the group or component for editing and select the objects to take out. If you are not inside a group, or have selected nothing, a message explains it.' },
  { t: 'Step 2 · Press the button', d: 'Press robo uplevel (also available in robo start). The command starts from the open group or component and takes the objects to the container that holds it or, if it is the top level, to the model.' },
  { t: 'How it keeps the position', d: 'The objects pass through a temporary container that composes the transformation of the inner level with that of the outer level. The container is then exploded: no geometry moves, in position, rotation or scale.' },
  { t: 'One level at a time', d: 'Objects always go up exactly one level. With several nested levels you therefore know where they end up, and you can repeat the command to go up again.' },
  { t: 'A single undo', d: 'The whole operation is enclosed in a single step: one Ctrl+Z undoes it and, in case of error, everything goes back as before.' },
  { t: 'A concrete example', d: 'You are working inside the "Kitchen" group and notice that the sink, modeled in there, should actually be kept as a separate object in the "House" group. You select it, press robo uplevel: the sink comes out one level, staying at the exact same position. Before, you needed cut, exit and paste in place, with the risk of getting it wrong.' }
];
I18N_PLUGINS.de.uplevel = I18N_PLUGINS.de.uplevel || {};
I18N_PLUGINS.de.uplevel.intro = [
  'robo uplevel bringt Objekte aus der Gruppe oder Komponente, in der sie liegen, eine Ebene nach oben, ohne sie im Raum zu verschieben. Sie bleiben genau dort, wo sie sind: Nur ihre Position in der Hierarchie ändert sich.',
  'Es ist nützlich, wenn Sie beim Arbeiten in einer Gruppe merken, dass einige Elemente draußen sein sollten. Die normale Methode, Ausschneiden und an Originalposition einfügen, braucht mehr Schritte und kann in verschachtelten Gruppen die falsche Ebene treffen.'
];
I18N_PLUGINS.de.uplevel.main = [
  { t: 'Ein Klick, eine Ebene höher', d: 'Sie wählen die Objekte in der Gruppe aus, klicken auf die Schaltfläche, und sie wandern in den übergeordneten Container.' },
  { t: 'Keine Verschiebung', d: 'Position, Drehung und Skalierung der Objekte bleiben identisch.' },
  { t: 'Funktioniert auch in verschachtelten Gruppen', d: 'Sie wissen immer, wo die Objekte landen: eine Ebene nach der anderen.' },
  { t: 'Ein einziges Strg+Z', d: 'Geht etwas schief, machen Sie alles in einem Schritt rückgängig.' }
];
I18N_PLUGINS.de.uplevel.how = [
  { t: 'Das Problem, das es löst', d: 'Wenn Sie in einer Gruppe sind und merken, dass einige Elemente draußen sein sollten, ist die normale Methode Ausschneiden, verlassen und „an Originalposition einfügen“. Das braucht mehr Schritte, und bei mehreren verschachtelten Ebenen erwischt man leicht die falsche Ebene oder verschiebt die Objekte. robo uplevel bringt sie mit einem Klick auf die obere Ebene, genau dort bleibend, wo sie sind.' },
  { t: 'Schritt 1 · Betreten und auswählen', d: 'Betreten Sie die Gruppe oder Komponente zum Bearbeiten und wählen Sie die herauszunehmenden Objekte aus. Sind Sie nicht in einer Gruppe oder haben nichts ausgewählt, erklärt es eine Meldung.' },
  { t: 'Schritt 2 · Schaltfläche drücken', d: 'Drücken Sie robo uplevel (auch in robo start verfügbar). Der Befehl geht von der geöffneten Gruppe oder Komponente aus und bringt die Objekte in den Container, der sie enthält, oder, auf der obersten Ebene, ins Modell.' },
  { t: 'Wie die Position erhalten bleibt', d: 'Die Objekte durchlaufen einen temporären Container, der die Transformation der inneren Ebene mit der der äußeren Ebene verrechnet. Der Container wird anschließend aufgelöst: Keine Geometrie verschiebt sich, weder in Position noch Drehung noch Skalierung.' },
  { t: 'Eine Ebene nach der anderen', d: 'Die Objekte steigen immer genau eine Ebene auf. Bei mehreren verschachtelten Ebenen wissen Sie so, wo sie landen, und können den Befehl wiederholen, um weiter aufzusteigen.' },
  { t: 'Ein einziges Rückgängig', d: 'Der gesamte Vorgang ist in einem einzigen Schritt gekapselt: Ein Strg+Z macht ihn rückgängig, und bei einem Fehler ist alles wie zuvor.' },
  { t: 'Ein konkretes Beispiel', d: 'Sie arbeiten in der Gruppe „Küche“ und merken, dass die Spüle, die dort modelliert wurde, eigentlich als eigenes Objekt in der Gruppe „Haus“ bleiben soll. Sie wählen sie aus und drücken robo uplevel: Die Spüle kommt eine Ebene heraus und bleibt an exakt derselben Position. Früher brauchten Sie Ausschneiden, verlassen und an Originalposition einfügen, mit dem Risiko, es falsch zu machen.' }
];
I18N_PLUGINS.fr.uplevel = I18N_PLUGINS.fr.uplevel || {};
I18N_PLUGINS.fr.uplevel.intro = [
  'robo uplevel fait sortir des objets du groupe ou composant où ils se trouvent, d\'un niveau vers le haut, sans les déplacer dans l\'espace. Ils restent exactement où ils sont : seule leur position dans la hiérarchie change.',
  'Il sert quand, en travaillant dans un groupe, vous vous apercevez que certains éléments devraient être à l\'extérieur. La méthode normale, couper puis coller sur place, demande plus d\'étapes et peut se tromper de niveau dans des groupes imbriqués.'
];
I18N_PLUGINS.fr.uplevel.main = [
  { t: 'Un clic, un niveau plus haut', d: 'Vous sélectionnez les objets dans le groupe, appuyez sur le bouton et ils passent au conteneur parent.' },
  { t: 'Aucun déplacement', d: 'Position, rotation et échelle des objets restent identiques.' },
  { t: 'Fonctionne aussi dans les groupes imbriqués', d: 'Vous savez toujours où finissent les objets : un niveau à la fois.' },
  { t: 'Un seul Ctrl+Z', d: 'Si quelque chose ne va pas, vous annulez tout en une étape.' }
];
I18N_PLUGINS.fr.uplevel.how = [
  { t: 'Le problème qu\'il résout', d: 'Quand vous êtes dans un groupe et vous apercevez que certains éléments devraient être à l\'extérieur, la méthode normale est couper, sortir puis « coller sur place ». Cela demande plus d\'étapes, et avec plusieurs niveaux imbriqués, il est facile de se tromper de niveau ou de déplacer les objets. robo uplevel les amène au niveau supérieur d\'un clic, en restant exactement où ils sont.' },
  { t: 'Étape 1 · Entrez et sélectionnez', d: 'Entrez dans le groupe ou composant pour l\'éditer et sélectionnez les objets à sortir. Si vous n\'êtes pas dans un groupe ou n\'avez rien sélectionné, un message vous l\'explique.' },
  { t: 'Étape 2 · Appuyez sur le bouton', d: 'Appuyez sur robo uplevel (aussi disponible dans robo start). La commande part du groupe ou composant ouvert et amène les objets dans le conteneur qui le contient ou, au niveau le plus haut, dans le modèle.' },
  { t: 'Comment il conserve la position', d: 'Les objets passent par un conteneur temporaire qui compose la transformation du niveau interne avec celle du niveau externe. Le conteneur est ensuite explosé : aucune géométrie ne bouge, ni en position, ni en rotation, ni en échelle.' },
  { t: 'Un niveau à la fois', d: 'Les objets montent toujours d\'exactement un niveau. Avec plusieurs niveaux imbriqués, vous savez ainsi où ils finissent, et pouvez répéter la commande pour monter encore.' },
  { t: 'Une seule annulation', d: 'Toute l\'opération est enfermée en une seule étape : un Ctrl+Z l\'annule et, en cas d\'erreur, tout revient comme avant.' },
  { t: 'Un exemple concret', d: 'Vous travaillez dans le groupe « Cuisine » et remarquez que l\'évier, modélisé là-dedans, doit en fait rester un objet à part dans le groupe « Maison ». Vous le sélectionnez, appuyez sur robo uplevel : l\'évier sort d\'un niveau, en restant exactement à la même position. Avant, il fallait couper, sortir et coller sur place, au risque de se tromper.' }
];
I18N_PLUGINS.es.uplevel = I18N_PLUGINS.es.uplevel || {};
I18N_PLUGINS.es.uplevel.intro = [
  'robo uplevel saca objetos del grupo o componente en el que están, un nivel hacia arriba, sin moverlos en el espacio. Se quedan exactamente donde están: solo cambia su posición en la jerarquía.',
  'Sirve cuando, trabajando dentro de un grupo, te das cuenta de que algunos elementos deberían estar fuera. El método normal, cortar y pegar en el sitio, requiere más pasos y puede equivocarse de nivel en grupos anidados.'
];
I18N_PLUGINS.es.uplevel.main = [
  { t: 'Un clic, un nivel más arriba', d: 'Seleccionas los objetos dentro del grupo, pulsas el botón y pasan al contenedor superior.' },
  { t: 'Sin desplazamiento', d: 'Posición, rotación y escala de los objetos permanecen idénticas.' },
  { t: 'Funciona también en grupos anidados', d: 'Sabes siempre dónde acaban los objetos: un nivel cada vez.' },
  { t: 'Un solo Ctrl+Z', d: 'Si algo sale mal, lo deshaces todo en un paso.' }
];
I18N_PLUGINS.es.uplevel.how = [
  { t: 'El problema que resuelve', d: 'Cuando estás dentro de un grupo y te das cuenta de que algunos elementos deberían estar fuera, el método normal es cortar, salir y «pegar en el sitio». Son más pasos, y con varios niveles anidados es fácil equivocarse de nivel o mover los objetos. robo uplevel los lleva al nivel superior con un clic, quedándose exactamente donde están.' },
  { t: 'Paso 1 · Entra y selecciona', d: 'Entra en el grupo o componente para editarlo y selecciona los objetos a sacar. Si no estás dentro de un grupo, o no has seleccionado nada, un mensaje te lo explica.' },
  { t: 'Paso 2 · Pulsa el botón', d: 'Pulsa robo uplevel (disponible también en robo start). El comando parte del grupo o componente abierto y lleva los objetos al contenedor que lo contiene o, si es el nivel más alto, al modelo.' },
  { t: 'Cómo mantiene la posición', d: 'Los objetos pasan por un contenedor temporal que compone la transformación del nivel interno con la del nivel externo. El contenedor se explota después: ninguna geometría se mueve, ni en posición, ni en rotación, ni en escala.' },
  { t: 'Un nivel cada vez', d: 'Los objetos suben siempre exactamente un nivel. Con varios niveles anidados sabes así dónde acaban, y puedes repetir el comando para subir más.' },
  { t: 'Un solo deshacer', d: 'Toda la operación está encerrada en un único paso: un Ctrl+Z la deshace y, en caso de error, todo vuelve a como estaba.' },
  { t: 'Un ejemplo concreto', d: 'Estás trabajando dentro del grupo «Cocina» y notas que el fregadero, modelado allí dentro, en realidad debe mantenerse como objeto aparte en el grupo «Casa». Lo seleccionas, pulsas robo uplevel: el fregadero sale un nivel, quedándose en exactamente la misma posición. Antes hacía falta cortar, salir y pegar en el sitio, con el riesgo de equivocarse.' }
];

/* ------------------------------------------------------------------ robo toolbar */
I18N_PLUGINS.en.toolbar = {
  tagline: 'Toolbars of your own, with the commands you use most and buttons for key combinations.',
  simple: 'Pick the commands you use most — SketchUp tools and the commands of plugins, Robo and others — and drag them into a toolbar of your own. Give the toolbar a name, save it and you find it in SketchUp, always ready. You can also make buttons of your own, with the name and icon you want, that press a key combination.',
  spotlight: {
    badge: 'New in 1.9', h2: 'Safer and handier',
    text: ['robo toolbar 1.9 no longer loses your toolbars because of damaged data, works better with long toolbars and has a more compact guide.'],
    items: [
      { t: 'Toolbars kept safe', c: '#0f6f6b', d: 'If the saved toolbars, icons or names cannot be read, robo toolbar tells you once and writes nothing over them: you do not lose what you had.' },
      { t: 'A preview that scrolls', c: '#28a745', d: 'When the toolbar has many buttons, the preview gets its own scroll bar and stays inside the window: you see and reorder them all.' },
      { t: 'A more compact guide', c: '#0078d7', d: 'The guide is shorter and the Reset button is gone: New already empties the editor.' },
      { t: 'Messages in 5 languages', c: '#7b3fc4', d: 'Every message, error messages too, is in Italian, English, German, French and Spanish, and when you change the language the line at the bottom changes too.' }
    ]
  },
  intro: [
    'robo toolbar lets you create your own SketchUp toolbars. Open the window, drag the commands you need into the toolbar preview, reorder them, type a name and save: the toolbar appears in SketchUp right away.',
    'It is useful when the buttons you use every day are scattered across many toolbars and menus. With robo toolbar you gather them in one place, in the order you prefer, and you can create as many toolbars as you like, one for each kind of work.'
  ],
  main: [
    { t: 'Drag and reorder', d: 'Drag commands into the toolbar preview, move them to change the order and remove them with the red x. Or just click the + next to a command.' },
    { t: 'Every command in one list', d: 'SketchUp tools and plugin commands are in a single list, with a plugin filter, a search field and keyboard shortcuts.' },
    { t: 'Items without an icon too', d: 'Commands that have no icon appear with a generic icon. You can replace it with your own: two PNG images of 16 and 24 pixels, or a single SVG file.' },
    { t: 'Separator lines', d: 'With “Insert separator” you add a vertical line between buttons, to group them as in SketchUp’s own toolbars.' },
    { t: 'Keys buttons', d: 'A button of your own, with the title and icon you choose, that presses a combination like the keyboard and runs the command that has it in the SketchUp shortcuts.' },
    { t: 'Rename the buttons', d: 'Right click on a button of the preview › Rename: give the buttons the name you want. For the commands of other plugins the tip shown under the mouse changes.' },
    { t: 'Preview with a scroll bar', d: 'With many buttons the preview scrolls inside the window, so long toolbars stay easy to build.' },
    { t: 'List in alphabetical order', d: 'A box puts the commands of the list in alphabetical order, and the list column gets wider or narrower when you drag its edge.' },
    { t: 'Saved toolbars, editable', d: 'In the “My toolbars” list you can edit, show or delete each toolbar. If you have unsaved changes, the plugin reminds you before you switch to another toolbar.' },
    { t: 'Warning for vanished commands', d: 'If the plugin behind a button is deleted, the button turns red with a white cross and a message explains what happened; you remove it whenever you like.' },
    { t: 'In five languages', d: 'Window, messages and help are in Italian, English, German, French and Spanish.' },
    { t: 'Toolbar backup', d: 'Export backup saves all the toolbars in a file, with icons, Keys buttons and names; Import backup makes them again, also on another computer. No code is imported from the file.' },
    { t: 'Data kept safe', d: 'If something saved cannot be read, robo toolbar tells you and does not write over it: your toolbars do not disappear.' }
  ],
  steps: ['Open robo toolbar from Extensions › Robo Tool.', 'Drag the commands into the toolbar preview and reorder them.', 'Type the toolbar name and press Save toolbar: it appears in SketchUp right away.'],
  how: [
    { t: 'The problem it solves', d: 'In SketchUp the commands you use all the time are scattered across many toolbars and nested menus, and the standard toolbars cannot be recomposed freely. robo toolbar gives you a custom toolbar with only what you need.' },
    { t: 'Step 1 · Choose the commands', d: 'On the left is the list of all available commands. Use the menu on top to filter by plugin, or pick “Only plugins without icons” or “Only plugins with icons”; the Alphabetical order box sorts the commands, and dragging the edge of the column makes it wider or narrower. The search box looks up by name.' },
    { t: 'Step 2 · Build the toolbar', d: 'Drag commands into the preview, or click the + next to a command. To change the order drag the icons already placed; to remove one click the red x that appears when you hover it. “Insert separator” adds a vertical line to the right of the last icon; you can also drag it between two icons.' },
    { t: 'Step 3 · Save', d: 'Type the toolbar name and press Save toolbar. A new toolbar appears in SketchUp right away. If you change a toolbar that already exists, SketchUp cannot modify it while it is open: a new one with your changes appears at once and the old one is hidden (the position has to be set again, by dragging it where you want). If you have unsaved changes, the plugin asks whether to save.' },
    { t: 'Generic icons: how to change them', d: 'Commands with no icon have a generic icon with a red cross. Hover it in the preview: a red outline and a pencil appear — click it. First choose a 16 × 16 pixel image, then a 24 × 24 one (PNG, JPG or BMP), or a single SVG file, in which case the second is not needed. If the image has the wrong size, a message tells you how big it is and how big it must be, and you can try again. The icon stays tied to that command in every toolbar.' },
    { t: 'Keys buttons', d: 'In the purple region “Add to the toolbar” drag Keys into the preview, or click its +. Then click the symbol at the bottom left of the button: type the title, click the field and press the key combination. With the pencil at the top left you give the button an icon of your own (PNG of 16 and 24 pixels, or an SVG). On Mac SketchUp must be allowed in Accessibility.' },
    { t: 'Rename', d: 'Right click on a button of the preview › Rename. Keys buttons, SketchUp tools and commands without an icon take the new name; for the commands of other plugins the tip changes. Emptying the name brings the old one back.' },
    { t: 'My toolbars and unsaved changes', d: 'Below you find the saved toolbars, with the Edit, Show and Delete buttons (click twice to delete). If you press Edit on another toolbar while you have unsaved changes, a window asks whether to save them: Yes saves them and opens the other toolbar, No discards them, Cancel leaves you where you are.' },
    { t: 'The generic and the red icon', d: 'The generic icon with a red cross marks a command without an icon of its own, which you can replace with yours. The red icon with a white cross marks a command that is no longer available, because its plugin was deleted or is not installed: the check runs at every SketchUp start and every time you open the window. In the SketchUp toolbar the red button shows a message; in the window you remove it with the red x.' },
    { t: 'Export and Import backup', d: 'At the top right of “My toolbars” you find Export backup and Import backup. Export saves all the toolbars in a .json file, with the chosen icons, the Keys buttons and the names given with Rename. Import makes the toolbars again from that file, also on another computer, and shows them in SketchUp at once: if a toolbar has the same name as one of yours, Yes replaces it, No keeps yours, Cancel stops. The file is checked (format, sizes, PNG icons of 16 and 24 pixels or SVG) and no code is imported.' },
    { t: 'A concrete example', d: 'You often work with line, rectangle, move, rotate and scale, and you have two Robo plugins you use all the time. Open robo toolbar, drag them into a toolbar called “Modeling”, put a separator between the SketchUp tools and the plugin ones, and save. From then on everything is at hand in a single toolbar, in the order you decided.' }
  ],
  pros: ['Custom toolbars, as many as you like', 'Buttons that press a key combination, with your own name and icon', 'Rename every button', 'SketchUp tools and plugin commands in the same list', 'Saved toolbars are not lost because of damaged data', 'Custom icons (PNG or SVG)', 'Warning if you have unsaved changes', 'Backup of all the toolbars in one file, to restore also on another computer'],
  solves: [
    { p: 'The commands you use most are scattered across many toolbars and menus.', s: 'You gather them in a single toolbar, in the order you prefer.' },
    { p: 'Some plugin commands have no icon to put in a toolbar.', s: 'They get a generic icon that you can replace with your own.' },
    { p: 'A command you use often only has a keyboard shortcut.', s: 'A Keys button presses it for you with one click, with the name and icon you want.' },
    { p: 'You change computer or reinstall SketchUp and lose the toolbars you built.', s: 'Export backup saves them in a file, Import backup makes them again in a moment.' }
  ],
  specs: [['Window', '900 × 600 px, resizable'], ['Menu', 'Robo Tool › robo toolbar'], ['Custom icons', 'PNG 16 and 24 px, or SVG'], ['Languages', 'Italiano, English, Deutsch, Français, Español'], ['Backup', '.json file (Export / Import)']]
};
I18N_PLUGINS.de.toolbar = {
  tagline: 'Eigene Symbolleisten mit den Befehlen, die Sie am meisten nutzen, und Schaltflächen für Tastenkombinationen.',
  simple: 'Wählen Sie die Befehle, die Sie am meisten nutzen — SketchUp-Werkzeuge und Befehle von Plugins, Robo und andere — und ziehen Sie sie in eine eigene Leiste. Geben Sie der Leiste einen Namen, speichern Sie sie und Sie finden sie in SketchUp, immer bereit. Außerdem erstellen Sie eigene Schaltflächen mit Namen und Symbol nach Wahl, die eine Tastenkombination drücken.',
  spotlight: {
    badge: 'Neu in 1.9', h2: 'Sicherer und bequemer',
    text: ['robo toolbar 1.9 verliert Ihre Leisten nicht mehr wegen beschädigter Daten, ist mit langen Leisten bequemer und hat eine kompaktere Hilfe.'],
    items: [
      { t: 'Leisten in Sicherheit', c: '#0f6f6b', d: 'Wenn die gespeicherten Leisten, Symbole oder Namen nicht gelesen werden können, sagt robo toolbar es Ihnen einmal und schreibt nichts darüber: Sie verlieren nichts.' },
      { t: 'Vorschau mit Bildlauf', c: '#28a745', d: 'Hat die Leiste viele Schaltflächen, bekommt die Vorschau eine eigene Bildlaufleiste und bleibt im Fenster: Sie sehen und ordnen alle.' },
      { t: 'Kompaktere Hilfe', c: '#0078d7', d: 'Die Hilfe ist kürzer und die Schaltfläche Zurücksetzen gibt es nicht mehr: Neu leert den Editor schon.' },
      { t: 'Meldungen in 5 Sprachen', c: '#7b3fc4', d: 'Jede Meldung, auch Fehlermeldungen, ist auf Italienisch, Englisch, Deutsch, Französisch und Spanisch, und beim Wechsel der Sprache ändert sich auch die Zeile unten.' }
    ]
  },
  intro: [
    'Mit robo toolbar erstellen Sie eigene SketchUp-Symbolleisten. Fenster öffnen, die benötigten Befehle in die Leistenvorschau ziehen, ordnen, einen Namen eingeben und speichern: Die Leiste erscheint sofort in SketchUp.',
    'Das lohnt sich, wenn die täglich benutzten Schaltflächen über viele Leisten und Menüs verteilt sind. Mit robo toolbar sammeln Sie sie an einem Ort, in der gewünschten Reihenfolge, und Sie können beliebig viele Leisten anlegen, eine für jede Art von Arbeit.'
  ],
  main: [
    { t: 'Ziehen und ordnen', d: 'Ziehen Sie Befehle in die Leistenvorschau, verschieben Sie sie, um die Reihenfolge zu ändern, und entfernen Sie sie mit dem roten x. Oder klicken Sie einfach auf das + neben dem Befehl.' },
    { t: 'Alle Befehle in einer Liste', d: 'SketchUp-Werkzeuge und Befehle der Plugins stehen in einer einzigen Liste, mit Plugin-Filter, Suchfeld und Tastenkürzeln.' },
    { t: 'Auch Einträge ohne Symbol', d: 'Befehle ohne Symbol erscheinen mit einem generischen Symbol. Sie können es durch ein eigenes ersetzen: zwei PNG-Bilder mit 16 und 24 Pixel oder eine einzelne SVG-Datei.' },
    { t: 'Trennlinien', d: 'Mit „Trennlinie einfügen“ setzen Sie eine senkrechte Linie zwischen Schaltflächen, um sie wie in den Leisten von SketchUp zu gruppieren.' },
    { t: 'Schaltflächen Tasten', d: 'Eine eigene Schaltfläche mit Titel und Symbol nach Wahl, die eine Kombination wie die Tastatur drückt und den Befehl ausführt, der sie in den SketchUp-Tastenkürzeln hat.' },
    { t: 'Schaltflächen umbenennen', d: 'Rechtsklick auf eine Schaltfläche der Vorschau › Umbenennen: geben Sie den Schaltflächen den Namen, den Sie wollen. Bei Befehlen anderer Plugins ändert sich der Hinweis unter der Maus.' },
    { t: 'Vorschau mit Bildlaufleiste', d: 'Mit vielen Schaltflächen läuft die Vorschau im Fenster, so bleiben lange Leisten bequem zu bauen.' },
    { t: 'Liste in alphabetischer Reihenfolge', d: 'Ein Kästchen ordnet die Befehle der Liste alphabetisch, und die Spalte der Liste wird breiter oder schmaler, wenn Sie ihren Rand ziehen.' },
    { t: 'Gespeicherte Leisten, bearbeitbar', d: 'In der Liste „Meine Leisten“ können Sie jede Leiste bearbeiten, anzeigen oder löschen. Bei ungespeicherten Änderungen erinnert Sie das Plugin, bevor Sie zu einer anderen Leiste wechseln.' },
    { t: 'Hinweis auf verschwundene Befehle', d: 'Wird das Plugin hinter einer Schaltfläche gelöscht, wird sie rot mit weißem Kreuz, und eine Meldung erklärt, was passiert ist; Sie entfernen sie, wann Sie möchten.' },
    { t: 'In fünf Sprachen', d: 'Fenster, Meldungen und Hilfe gibt es auf Italienisch, Englisch, Deutsch, Französisch und Spanisch.' },
    { t: 'Backup der Leisten', d: 'Backup exportieren speichert alle Leisten in einer Datei, mit Symbolen, Tasten-Schaltflächen und Namen; Backup importieren legt sie wieder an, auch auf einem anderen Computer. Aus der Datei wird kein Code importiert.' },
    { t: 'Daten in Sicherheit', d: 'Kann etwas Gespeichertes nicht gelesen werden, sagt robo toolbar es Ihnen und schreibt nicht darüber: Ihre Leisten verschwinden nicht.' }
  ],
  steps: ['Öffnen Sie robo toolbar über Erweiterungen › Robo Tool.', 'Ziehen Sie die Befehle in die Leistenvorschau und ordnen Sie sie.', 'Geben Sie den Namen der Leiste ein und klicken Sie auf Leiste speichern: Sie erscheint sofort in SketchUp.'],
  how: [
    { t: 'Das Problem, das es löst', d: 'In SketchUp sind die ständig genutzten Befehle über viele Leisten und verschachtelte Menüs verteilt, und die Standardleisten lassen sich nicht frei zusammenstellen. robo toolbar gibt Ihnen eine maßgeschneiderte Leiste mit nur dem, was Sie brauchen.' },
    { t: 'Schritt 1 · Befehle wählen', d: 'Links steht die Liste aller verfügbaren Befehle. Mit dem Menü oben filtern Sie nach Plugin oder wählen „Nur Plugins ohne Symbole“ bzw. „Nur Plugins mit Symbolen“; das Kästchen Alphabetische Reihenfolge ordnet die Befehle, und durch Ziehen des Spaltenrands wird die Spalte breiter oder schmaler. Das Suchfeld sucht nach dem Namen.' },
    { t: 'Schritt 2 · Leiste zusammenstellen', d: 'Ziehen Sie Befehle in die Vorschau oder klicken Sie auf das + neben dem Befehl. Zum Umordnen ziehen Sie die bereits gesetzten Symbole; zum Entfernen klicken Sie auf das rote x, das beim Darüberfahren erscheint. „Trennlinie einfügen“ setzt eine senkrechte Linie rechts vom letzten Symbol; Sie können sie auch zwischen zwei Symbole ziehen.' },
    { t: 'Schritt 3 · Speichern', d: 'Namen eingeben und auf Leiste speichern klicken. Eine neue Leiste erscheint sofort in SketchUp. Änderst du eine bestehende Leiste, kann SketchUp sie nicht ändern, solange sie geöffnet ist: eine neue mit deinen Änderungen erscheint sofort und die alte wird ausgeblendet (die Position muss neu gesetzt werden, indem du sie an die gewünschte Stelle ziehst). Bei nicht gespeicherten Änderungen fragt das Plugin, ob gespeichert werden soll.' },
    { t: 'Generische Symbole ändern', d: 'Befehle ohne Symbol haben ein generisches Symbol mit rotem Kreuz. Fahren Sie in der Vorschau darüber: Ein roter Rahmen mit Stift erscheint — klicken Sie darauf. Wählen Sie zuerst ein Bild mit 16 × 16 Pixel, dann eines mit 24 × 24 (PNG, JPG oder BMP) oder eine einzelne SVG-Datei, dann entfällt das zweite. Hat das Bild die falsche Größe, nennt eine Meldung die tatsächliche und die benötigte Größe, und Sie können es erneut versuchen. Das Symbol bleibt in jeder Leiste an diesen Befehl gebunden.' },
    { t: 'Schaltflächen Tasten', d: 'Ziehen Sie im violetten Bereich „Zur Leiste hinzufügen“ Tasten in die Vorschau oder klicken Sie ihr +. Klicken Sie dann das Symbol unten links an der Schaltfläche: schreiben Sie den Titel, klicken Sie in das Feld und drücken Sie die Tastenkombination. Mit dem Stift oben links geben Sie der Schaltfläche ein eigenes Symbol (PNG mit 16 und 24 Pixel oder eine SVG). Auf dem Mac muss SketchUp unter Bedienungshilfen erlaubt sein.' },
    { t: 'Umbenennen', d: 'Rechtsklick auf eine Schaltfläche der Vorschau › Umbenennen. Tasten-Schaltflächen, SketchUp-Werkzeuge und Befehle ohne Symbol bekommen den neuen Namen; bei Befehlen anderer Plugins ändert sich der Hinweis. Ein leerer Name bringt den alten zurück.' },
    { t: 'Meine Leisten und ungespeicherte Änderungen', d: 'Unten stehen die gespeicherten Leisten mit den Schaltflächen Bearbeiten, Anzeigen und Löschen (zum Löschen zweimal klicken). Wenn Sie bei ungespeicherten Änderungen auf Bearbeiten einer anderen Leiste klicken, fragt ein Fenster, ob gespeichert werden soll: Ja speichert und öffnet die andere Leiste, Nein verwirft die Änderungen, Abbrechen lässt alles, wie es ist.' },
    { t: 'Das generische und das rote Symbol', d: 'Das generische Symbol mit rotem Kreuz kennzeichnet einen Befehl ohne eigenes Symbol, das Sie durch ein eigenes ersetzen können. Das rote Symbol mit weißem Kreuz kennzeichnet einen nicht mehr verfügbaren Befehl, weil sein Plugin gelöscht oder nicht installiert ist: Die Prüfung läuft bei jedem Start von SketchUp und jedes Mal, wenn Sie das Fenster öffnen. In der SketchUp-Leiste zeigt die rote Schaltfläche eine Meldung; im Fenster entfernen Sie sie mit dem roten x.' },
    { t: 'Backup exportieren und importieren', d: 'Oben rechts in „Meine Leisten“ finden Sie Backup exportieren und Backup importieren. Exportieren speichert alle Leisten in einer .json-Datei, mit den gewählten Symbolen, den Tasten-Schaltflächen und den mit Umbenennen gegebenen Namen. Importieren legt die Leisten aus dieser Datei wieder an, auch auf einem anderen Computer, und zeigt sie sofort in SketchUp: hat eine Leiste denselben Namen wie eine Ihrer, ersetzt Ja sie, Nein behält Ihre, Abbrechen hört auf. Die Datei wird geprüft (Format, Größen, PNG-Symbole mit 16 und 24 Pixel oder SVG) und es wird kein Code importiert.' },
    { t: 'Ein konkretes Beispiel', d: 'Sie arbeiten oft mit Linie, Rechteck, Verschieben, Drehen und Skalieren und haben zwei Robo-Plugins, die Sie ständig brauchen. Sie öffnen robo toolbar, ziehen sie in eine Leiste namens „Modellierung“, setzen eine Trennlinie zwischen SketchUp-Werkzeuge und Plugin-Befehle und speichern. Ab jetzt ist alles in einer Leiste griffbereit, in der von Ihnen bestimmten Reihenfolge.' }
  ],
  pros: ['Leisten nach Maß, so viele Sie wollen', 'Schaltflächen, die eine Tastenkombination drücken, mit eigenem Namen und Symbol', 'Jede Schaltfläche umbenennen', 'SketchUp-Werkzeuge und Plugin-Befehle in derselben Liste', 'Gespeicherte Leisten gehen durch beschädigte Daten nicht verloren', 'Eigene Symbole (PNG oder SVG)', 'Warnung bei ungespeicherten Änderungen', 'Backup aller Leisten in einer Datei, auch auf einem anderen Computer wiederherstellbar'],
  solves: [
    { p: 'Die am häufigsten genutzten Befehle sind über viele Leisten und Menüs verteilt.', s: 'Sie sammeln sie in einer Leiste, in der gewünschten Reihenfolge.' },
    { p: 'Manche Plugin-Befehle haben kein Symbol für eine Leiste.', s: 'Sie erhalten ein generisches Symbol, das Sie durch ein eigenes ersetzen können.' },
    { p: 'Ein Befehl, den Sie oft nutzen, hat nur ein Tastenkürzel.', s: 'Eine Tasten-Schaltfläche drückt es für Sie mit einem Klick, mit Namen und Symbol nach Wahl.' },
    { p: 'Sie wechseln den Computer oder installieren SketchUp neu und verlieren die Leisten, die Sie gebaut hatten.', s: 'Backup exportieren speichert sie in einer Datei, Backup importieren legt sie im Nu wieder an.' }
  ],
  specs: [['Fenster', '900 × 600 px, skalierbar'], ['Menü', 'Robo Tool › robo toolbar'], ['Eigene Symbole', 'PNG 16 und 24 px oder SVG'], ['Sprachen', 'Italiano, English, Deutsch, Français, Español'], ['Backup', '.json-Datei (Exportieren / Importieren)']]
};
I18N_PLUGINS.fr.toolbar = {
  tagline: 'Vos propres barres d’outils, avec les commandes que vous utilisez le plus et des boutons pour les combinaisons de touches.',
  simple: 'Choisissez les commandes que vous utilisez le plus — les outils de SketchUp et les commandes des plugins, Robo et autres — et faites-les glisser dans une barre à vous. Donnez un nom à la barre, enregistrez-la et vous la retrouvez dans SketchUp, toujours prête. Vous créez aussi vos propres boutons, avec le nom et l’icône que vous voulez, qui appuient sur une combinaison de touches.',
  spotlight: {
    badge: 'Nouveau dans 1.9', h2: 'Plus sûre et plus pratique',
    text: ['robo toolbar 1.9 ne perd plus vos barres à cause de données abîmées, est plus pratique avec les barres longues et a un guide plus compact.'],
    items: [
      { t: 'Barres en sécurité', c: '#0f6f6b', d: 'Si les barres, les icônes ou les noms enregistrés ne peuvent pas être lus, robo toolbar vous le dit une fois et n’écrit rien dessus : vous ne perdez pas ce que vous aviez.' },
      { t: 'Un aperçu qui défile', c: '#28a745', d: 'Quand la barre a beaucoup de boutons, l’aperçu a sa propre barre de défilement et reste dans la fenêtre : vous les voyez et les réorganisez tous.' },
      { t: 'Un guide plus compact', c: '#0078d7', d: 'Le guide est plus court et le bouton Réinitialiser n’existe plus : Nouvelle vide déjà l’éditeur.' },
      { t: 'Messages en 5 langues', c: '#7b3fc4', d: 'Chaque message, même d’erreur, est en italien, anglais, allemand, français et espagnol, et en changeant de langue la ligne du bas change aussi.' }
    ]
  },
  intro: [
    'robo toolbar vous permet de créer vos propres barres d’outils SketchUp. Ouvrez la fenêtre, faites glisser les commandes dont vous avez besoin dans l’aperçu de la barre, réorganisez-les, saisissez un nom et enregistrez : la barre apparaît tout de suite dans SketchUp.',
    'C’est utile quand les boutons que vous utilisez chaque jour sont dispersés dans de nombreuses barres et menus. Avec robo toolbar, vous les réunissez à un seul endroit, dans l’ordre que vous préférez, et vous pouvez créer autant de barres que vous voulez, une pour chaque type de travail.'
  ],
  main: [
    { t: 'Glisser et réorganiser', d: 'Faites glisser les commandes dans l’aperçu de la barre, déplacez-les pour changer l’ordre et retirez-les avec le x rouge. Ou cliquez simplement sur le + à côté de la commande.' },
    { t: 'Toutes les commandes dans une liste', d: 'Les outils de SketchUp et les commandes des plugins sont dans une seule liste, avec filtre par plugin, champ de recherche et raccourcis clavier.' },
    { t: 'Même les éléments sans icône', d: 'Les commandes sans icône apparaissent avec une icône générique. Vous pouvez la remplacer par la vôtre : deux images PNG de 16 et 24 pixels, ou un seul fichier SVG.' },
    { t: 'Lignes de séparation', d: 'Avec « Insérer un séparateur », vous ajoutez une ligne verticale entre les boutons, pour les regrouper comme dans les barres de SketchUp.' },
    { t: 'Boutons Touches', d: 'Un bouton à vous, avec le titre et l’icône de votre choix, qui appuie sur une combinaison comme le clavier et exécute la commande qui l’a dans les raccourcis de SketchUp.' },
    { t: 'Renommer les boutons', d: 'Clic droit sur un bouton de l’aperçu › Renommer : donnez aux boutons le nom que vous voulez. Pour les commandes des autres plugins, c’est l’info-bulle sous la souris qui change.' },
    { t: 'Aperçu avec barre de défilement', d: 'Avec beaucoup de boutons l’aperçu défile dans la fenêtre : les barres longues restent faciles à composer.' },
    { t: 'Liste par ordre alphabétique', d: 'Une case met les commandes de la liste par ordre alphabétique, et la colonne de la liste s’élargit ou se rétrécit en faisant glisser son bord.' },
    { t: 'Barres enregistrées, modifiables', d: 'Dans la liste « Mes barres », vous pouvez modifier, afficher ou supprimer chaque barre. En cas de modifications non enregistrées, le plugin vous le rappelle avant de passer à une autre barre.' },
    { t: 'Alerte sur les commandes disparues', d: 'Si le plugin d’un bouton est supprimé, le bouton devient rouge avec une croix blanche et un message explique ce qui s’est passé ; vous le retirez quand vous voulez.' },
    { t: 'En cinq langues', d: 'Fenêtre, messages et aide sont en italien, anglais, allemand, français et espagnol.' },
    { t: 'Sauvegarde des barres', d: 'Exporter la sauvegarde enregistre toutes les barres dans un fichier, avec icônes, boutons Touches et noms ; Importer la sauvegarde les recrée, même sur un autre ordinateur. Aucun code n’est importé du fichier.' },
    { t: 'Données en sécurité', d: 'Si quelque chose d’enregistré ne peut pas être lu, robo toolbar vous le dit et n’écrit pas dessus : vos barres ne disparaissent pas.' }
  ],
  steps: ['Ouvrez robo toolbar depuis Extensions › Robo Tool.', 'Faites glisser les commandes dans l’aperçu de la barre et réorganisez-les.', 'Saisissez le nom de la barre et cliquez sur Enregistrer la barre : elle apparaît tout de suite dans SketchUp.'],
  how: [
    { t: 'Le problème résolu', d: 'Dans SketchUp, les commandes que vous utilisez en permanence sont dispersées dans de nombreuses barres et menus imbriqués, et les barres standard ne se recomposent pas librement. robo toolbar vous offre une barre sur mesure, avec seulement ce dont vous avez besoin.' },
    { t: 'Étape 1 · Choisissez les commandes', d: 'À gauche se trouve la liste de toutes les commandes disponibles. Avec le menu du haut, filtrez par plugin ou choisissez « Seulement plugins sans icônes » ou « Seulement plugins avec icônes » ; la case Ordre alphabétique trie les commandes, et en faisant glisser le bord de la colonne vous l’élargissez ou la rétrécissez. Le champ de recherche cherche par nom.' },
    { t: 'Étape 2 · Composez la barre', d: 'Faites glisser les commandes dans l’aperçu, ou cliquez sur le + à côté de la commande. Pour changer l’ordre, faites glisser les icônes déjà placées ; pour en retirer une, cliquez sur le x rouge qui apparaît au survol. « Insérer un séparateur » ajoute une ligne verticale à droite de la dernière icône ; vous pouvez aussi la faire glisser entre deux icônes.' },
    { t: 'Étape 3 · Enregistrez', d: 'Saisissez le nom de la barre et cliquez sur Enregistrer la barre. Une nouvelle barre apparaît tout de suite dans SketchUp. Si vous modifiez une barre existante, SketchUp ne peut pas la changer tant qu’elle est ouverte : une nouvelle barre avec vos changements apparaît aussitôt et l’ancienne est masquée (la position est à redéfinir, en la faisant glisser où vous voulez). S’il y a des modifications non enregistrées, le plugin demande s’il faut enregistrer.' },
    { t: 'Icônes génériques : comment les changer', d: 'Les commandes sans icône ont une icône générique avec une croix rouge. Survolez-la dans l’aperçu : un contour rouge avec un crayon apparaît — cliquez dessus. Choisissez d’abord une image de 16 × 16 pixels, puis une de 24 × 24 (PNG, JPG ou BMP), ou un seul fichier SVG, auquel cas la seconde n’est pas nécessaire. Si l’image n’a pas la bonne taille, un message indique sa taille réelle et celle qu’il faut, et vous pouvez réessayer. L’icône reste liée à cette commande dans toutes les barres.' },
    { t: 'Boutons Touches', d: 'Dans la zone violette « Ajouter à la barre », faites glisser Touches dans l’aperçu, ou cliquez son +. Puis cliquez le symbole en bas à gauche du bouton : écrivez le titre, cliquez le champ et appuyez sur la combinaison de touches. Avec le crayon en haut à gauche vous donnez au bouton votre icône (PNG de 16 et 24 pixels, ou un SVG). Sur Mac, SketchUp doit être autorisé dans Accessibilité.' },
    { t: 'Renommer', d: 'Clic droit sur un bouton de l’aperçu › Renommer. Les boutons Touches, les outils de SketchUp et les commandes sans icône prennent le nouveau nom ; pour les commandes des autres plugins, l’info-bulle change. En vidant le nom, l’ancien revient.' },
    { t: 'Mes barres et modifications non enregistrées', d: 'En bas se trouvent les barres enregistrées, avec les boutons Modifier, Afficher et Supprimer (cliquez deux fois pour supprimer). Si vous cliquez sur Modifier pour une autre barre alors que vous avez des modifications non enregistrées, une fenêtre demande s’il faut les enregistrer : Oui les enregistre et ouvre l’autre barre, Non les abandonne, Annuler vous laisse où vous êtes.' },
    { t: 'L’icône générique et l’icône rouge', d: 'L’icône générique avec une croix rouge signale une commande sans icône propre, que vous pouvez remplacer par la vôtre. L’icône rouge avec une croix blanche signale une commande qui n’est plus disponible, car son plugin a été supprimé ou n’est pas installé : la vérification a lieu à chaque démarrage de SketchUp et chaque fois que vous ouvrez la fenêtre. Dans la barre SketchUp, le bouton rouge affiche un message ; dans la fenêtre, vous le retirez avec le x rouge.' },
    { t: 'Exporter et importer la sauvegarde', d: 'En haut à droite de « Mes barres » se trouvent Exporter la sauvegarde et Importer la sauvegarde. Exporter enregistre toutes les barres dans un fichier .json, avec les icônes choisies, les boutons Touches et les noms donnés avec Renommer. Importer recrée les barres depuis ce fichier, même sur un autre ordinateur, et les affiche tout de suite dans SketchUp : si une barre a le même nom qu’une des vôtres, Oui la remplace, Non garde la vôtre, Annuler arrête. Le fichier est contrôlé (format, tailles, icônes PNG de 16 et 24 pixels ou SVG) et aucun code n’est importé.' },
    { t: 'Un exemple concret', d: 'Vous travaillez souvent avec ligne, rectangle, déplacer, pivoter et échelle, et vous avez deux plugins Robo que vous utilisez en permanence. Vous ouvrez robo toolbar, vous les faites glisser dans une barre appelée « Modélisation », vous mettez un séparateur entre les outils SketchUp et ceux des plugins, puis vous enregistrez. Dès lors, tout est à portée de main dans une seule barre, dans l’ordre que vous avez décidé.' }
  ],
  pros: ['Des barres sur mesure, autant que vous voulez', 'Des boutons qui appuient sur une combinaison de touches, avec votre nom et votre icône', 'Renommer chaque bouton', 'Outils SketchUp et commandes des plugins dans la même liste', 'Les barres enregistrées ne se perdent pas à cause de données abîmées', 'Icônes personnalisées (PNG ou SVG)', 'Avertissement en cas de modifications non enregistrées', 'Sauvegarde de toutes les barres dans un fichier, à restaurer même sur un autre ordinateur'],
  solves: [
    { p: 'Les commandes les plus utilisées sont dispersées dans de nombreuses barres et menus.', s: 'Vous les réunissez dans une seule barre, dans l’ordre que vous préférez.' },
    { p: 'Certaines commandes de plugins n’ont pas d’icône à placer dans une barre.', s: 'Elles reçoivent une icône générique que vous pouvez remplacer par la vôtre.' },
    { p: 'Une commande que vous utilisez souvent n’a qu’un raccourci clavier.', s: 'Un bouton Touches l’appuie pour vous en un clic, avec le nom et l’icône que vous voulez.' },
    { p: 'Vous changez d’ordinateur ou réinstallez SketchUp et perdez les barres que vous aviez construites.', s: 'Exporter la sauvegarde les enregistre dans un fichier, Importer la sauvegarde les recrée en un instant.' }
  ],
  specs: [['Fenêtre', '900 × 600 px, redimensionnable'], ['Menu', 'Robo Tool › robo toolbar'], ['Icônes personnalisées', 'PNG 16 et 24 px, ou SVG'], ['Langues', 'Italiano, English, Deutsch, Français, Español'], ['Sauvegarde', 'fichier .json (Exporter / Importer)']]
};
I18N_PLUGINS.es.toolbar = {
  tagline: 'Barras de herramientas propias, con los comandos que más usas y botones para combinaciones de teclas.',
  simple: 'Elige los comandos que más usas — las herramientas de SketchUp y los comandos de los plugins, Robo y otros — y arrástralos a una barra tuya. Ponle un nombre a la barra, guárdala y la encuentras en SketchUp, siempre lista. Además creas botones propios, con el nombre y el icono que quieras, que pulsan una combinación de teclas.',
  spotlight: {
    badge: 'Novedad 1.9', h2: 'Más segura y más cómoda',
    text: ['robo toolbar 1.9 ya no pierde tus barras por datos dañados, es más cómoda con barras largas y tiene una guía más compacta.'],
    items: [
      { t: 'Barras a salvo', c: '#0f6f6b', d: 'Si las barras, los iconos o los nombres guardados no se pueden leer, robo toolbar te lo dice una vez y no escribe nada encima: no pierdes lo que tenías.' },
      { t: 'Vista previa que se desplaza', c: '#28a745', d: 'Cuando la barra tiene muchos botones, la vista previa tiene su propia barra de desplazamiento y se queda dentro de la ventana: los ves y los reordenas todos.' },
      { t: 'Guía más compacta', c: '#0078d7', d: 'La guía es más corta y el botón Restablecer ya no está: Nueva ya vacía el editor.' },
      { t: 'Mensajes en 5 idiomas', c: '#7b3fc4', d: 'Cada mensaje, también los de error, está en italiano, inglés, alemán, francés y español, y al cambiar el idioma cambia también la línea de abajo.' }
    ]
  },
  intro: [
    'robo toolbar te permite crear tus propias barras de herramientas de SketchUp. Abres la ventana, arrastras los comandos que necesitas a la vista previa de la barra, los reordenas, escribes un nombre y guardas: la barra aparece enseguida en SketchUp.',
    'Resulta útil cuando los botones que usas cada día están repartidos entre muchas barras y menús. Con robo toolbar los reúnes en un solo lugar, en el orden que prefieras, y puedes crear tantas barras como quieras, una para cada tipo de trabajo.'
  ],
  main: [
    { t: 'Arrastra y reordena', d: 'Arrastra los comandos a la vista previa de la barra, muévelos para cambiar el orden y quítalos con la x roja. O simplemente haz clic en el + junto al comando.' },
    { t: 'Todos los comandos en una lista', d: 'Las herramientas de SketchUp y los comandos de los plugins están en una sola lista, con filtro por plugin, campo de búsqueda y atajos de teclado.' },
    { t: 'También los elementos sin icono', d: 'Los comandos sin icono aparecen con un icono genérico. Puedes sustituirlo por el tuyo: dos imágenes PNG de 16 y 24 píxeles, o un solo archivo SVG.' },
    { t: 'Líneas de separación', d: 'Con «Insertar separador» añades una línea vertical entre botones, para agruparlos como en las barras de SketchUp.' },
    { t: 'Botones Teclas', d: 'Un botón propio, con el título y el icono que elijas, que pulsa una combinación como el teclado y ejecuta el comando que la tiene en los atajos de SketchUp.' },
    { t: 'Cambiar el nombre de los botones', d: 'Clic derecho en un botón de la vista previa › Cambiar nombre: da a los botones el nombre que quieras. En los comandos de otros plugins cambia la sugerencia bajo el ratón.' },
    { t: 'Vista previa con barra de desplazamiento', d: 'Con muchos botones la vista previa se desplaza dentro de la ventana, así las barras largas siguen siendo cómodas de componer.' },
    { t: 'Lista en orden alfabético', d: 'Una casilla pone en orden alfabético los comandos de la lista, y la columna de la lista se ensancha o se estrecha arrastrando su borde.' },
    { t: 'Barras guardadas, editables', d: 'En la lista «Mis barras» puedes editar, mostrar o eliminar cada barra. Si tienes cambios sin guardar, el plugin te lo recuerda antes de pasar a otra barra.' },
    { t: 'Aviso de comandos desaparecidos', d: 'Si se elimina el plugin de un botón, el botón se vuelve rojo con una cruz blanca y un mensaje explica lo ocurrido; lo quitas cuando quieras.' },
    { t: 'En cinco idiomas', d: 'La ventana, los mensajes y la ayuda están en italiano, inglés, alemán, francés y español.' },
    { t: 'Copia de las barras', d: 'Exportar copia guarda todas las barras en un archivo, con iconos, botones Teclas y nombres; Importar copia las vuelve a crear, también en otro ordenador. Del archivo no se importa ningún código.' },
    { t: 'Datos a salvo', d: 'Si algo guardado no se puede leer, robo toolbar te lo dice y no escribe encima: tus barras no desaparecen.' }
  ],
  steps: ['Abre robo toolbar desde Extensiones › Robo Tool.', 'Arrastra los comandos a la vista previa de la barra y reordénalos.', 'Escribe el nombre de la barra y pulsa Guardar barra: aparece enseguida en SketchUp.'],
  how: [
    { t: 'El problema que resuelve', d: 'En SketchUp, los comandos que usas continuamente están repartidos entre muchas barras y menús anidados, y las barras estándar no se pueden recomponer a voluntad. robo toolbar te da una barra a medida, con solo lo que necesitas.' },
    { t: 'Paso 1 · Elige los comandos', d: 'A la izquierda está la lista de todos los comandos disponibles. Con el menú superior filtras por plugin, o eliges «Solo plugins sin iconos» o «Solo plugins con iconos»; la casilla Orden alfabético ordena los comandos, y arrastrando el borde de la columna la ensanchas o la estrechas. El campo de búsqueda busca por nombre.' },
    { t: 'Paso 2 · Compón la barra', d: 'Arrastra los comandos a la vista previa, o haz clic en el + junto al comando. Para cambiar el orden arrastra los iconos ya colocados; para quitar uno haz clic en la x roja que aparece al pasar el ratón. «Insertar separador» añade una línea vertical a la derecha del último icono; también puedes arrastrarla entre dos iconos.' },
    { t: 'Paso 3 · Guarda', d: 'Escribe el nombre de la barra y pulsa Guardar barra. Una barra nueva aparece enseguida en SketchUp. Si cambias una barra existente, SketchUp no puede modificarla mientras está abierta: aparece al instante una nueva con tus cambios y la antigua se oculta (la posición hay que fijarla de nuevo, arrastrándola adonde quieras). Si hay cambios sin guardar, el plugin pregunta si guardar.' },
    { t: 'Iconos genéricos: cómo cambiarlos', d: 'Los comandos sin icono tienen un icono genérico con una cruz roja. Pasa el ratón por encima en la vista previa: aparece un contorno rojo con un lápiz — haz clic. Elige primero una imagen de 16 × 16 píxeles y luego una de 24 × 24 (PNG, JPG o BMP), o un solo archivo SVG, en cuyo caso no hace falta la segunda. Si la imagen no tiene el tamaño correcto, un mensaje indica cuánto mide y cuánto debe medir, y puedes volver a intentarlo. El icono queda asociado a ese comando en todas las barras.' },
    { t: 'Botones Teclas', d: 'En la zona morada «Añadir a la barra» arrastra Teclas a la vista previa, o haz clic en su +. Luego haz clic en el símbolo abajo a la izquierda del botón: escribe el título, haz clic en el campo y pulsa la combinación de teclas. Con el lápiz arriba a la izquierda das al botón un icono propio (PNG de 16 y 24 píxeles, o un SVG). En Mac hay que permitir SketchUp en Accesibilidad.' },
    { t: 'Cambiar nombre', d: 'Clic derecho en un botón de la vista previa › Cambiar nombre. Los botones Teclas, las herramientas de SketchUp y los comandos sin icono toman el nombre nuevo; en los comandos de otros plugins cambia la sugerencia. Vaciando el nombre vuelve el anterior.' },
    { t: 'Mis barras y cambios sin guardar', d: 'Abajo están las barras guardadas, con los botones Editar, Mostrar y Eliminar (haz clic dos veces para eliminar). Si pulsas Editar en otra barra mientras tienes cambios sin guardar, una ventana pregunta si quieres guardarlos: Sí los guarda y abre la otra barra, No los descarta, Cancelar te deja donde estás.' },
    { t: 'El icono genérico y el icono rojo', d: 'El icono genérico con una cruz roja señala un comando sin icono propio, que puedes sustituir por el tuyo. El icono rojo con una cruz blanca señala un comando que ya no está disponible, porque su plugin se eliminó o no está instalado: la comprobación se hace en cada inicio de SketchUp y cada vez que abres la ventana. En la barra de SketchUp el botón rojo muestra un mensaje; en la ventana lo quitas con la x roja.' },
    { t: 'Exportar e importar copia', d: 'Arriba a la derecha en «Mis barras» encuentras Exportar copia e Importar copia. Exportar guarda todas las barras en un archivo .json, con los iconos elegidos, los botones Teclas y los nombres dados con Cambiar nombre. Importar vuelve a crear las barras desde ese archivo, también en otro ordenador, y las muestra enseguida en SketchUp: si una barra tiene el mismo nombre que una tuya, Sí la sustituye, No mantiene la tuya, Cancelar se detiene. El archivo se comprueba (formato, tamaños, iconos PNG de 16 y 24 píxeles o SVG) y no se importa ningún código.' },
    { t: 'Un ejemplo concreto', d: 'Trabajas a menudo con línea, rectángulo, mover, rotar y escalar, y tienes dos plugins Robo que usas continuamente. Abres robo toolbar, los arrastras a una barra llamada «Modelado», pones un separador entre las herramientas de SketchUp y las de los plugins y guardas. Desde ese momento tienes todo a mano en una sola barra, en el orden que decidiste.' }
  ],
  pros: ['Barras a medida, todas las que quieras', 'Botones que pulsan una combinación de teclas, con nombre e icono propios', 'Cambiar el nombre de cada botón', 'Herramientas de SketchUp y comandos de plugins en la misma lista', 'Las barras guardadas no se pierden por datos dañados', 'Iconos personalizados (PNG o SVG)', 'Aviso si tienes cambios sin guardar', 'Copia de todas las barras en un archivo, para restaurar también en otro ordenador'],
  solves: [
    { p: 'Los comandos que más usas están repartidos entre muchas barras y menús.', s: 'Los reúnes en una sola barra, en el orden que prefieras.' },
    { p: 'Algunos comandos de plugins no tienen un icono para poner en una barra.', s: 'Reciben un icono genérico que puedes sustituir por el tuyo.' },
    { p: 'Un comando que usas a menudo solo tiene un atajo de teclado.', s: 'Un botón Teclas lo pulsa por ti con un clic, con el nombre y el icono que quieras.' },
    { p: 'Cambias de ordenador o reinstalas SketchUp y pierdes las barras que habías construido.', s: 'Exportar copia las guarda en un archivo, Importar copia las vuelve a crear en un momento.' }
  ],
  specs: [['Ventana', '900 × 600 px, redimensionable'], ['Menú', 'Robo Tool › robo toolbar'], ['Iconos personalizados', 'PNG 16 y 24 px, o SVG'], ['Idiomas', 'Italiano, English, Deutsch, Français, Español'], ['Copia', 'archivo .json (Exportar / Importar)']]
};
I18N_PLUGINS.en.exporter = {
  tagline: "Export to DWG, DXF, OBJ, GLB, FBX and SKP: true arcs, layers, blocks and textures in place.",
  simple: "Choose the format and press Export. For AutoCAD, arcs and circles arrive as true arcs, also those made of segments, plans at height zero, tags as layers and components as blocks. For 3D programs the textures are not lost. And you can save only the selected objects to a new SketchUp file.",
  intro: ["robo exporter takes the SketchUp model into other programs without the usual export problems: in AutoCAD it arrives as a real technical drawing, not as a mesh of segments and triangles.", "With the SKP format you save only the selection to a new file, in the SketchUp version you want, without touching the open model."],
  main: [
    { t: "True arcs and circles in DWG and DXF", d: "SketchUp arcs and circles become ARC and CIRCLE: in AutoCAD they are dimensioned, filleted and measured exactly. Free curves become one polyline." },
    { t: "Rebuilt from arcs made of segments", d: "Imported drawings or exploded arcs are only segments: robo exporter finds where the points lie on a circle and rebuilds the arc or circle; segments in line become one line. Real corners stay corners." },
    { t: "Clean plans", d: "With «Flatten to Z = 0» every line goes to the same height and Trim and Extend work; the diagonals of triangles are not written." },
    { t: "Layers, blocks and units", d: "Every tag becomes a layer with its colour, every component a block; sizes arrive in mm, cm, m, inches or feet." },
    { t: "OBJ, GLB and FBX with textures", d: "Textures are copied next to the file (OBJ) or put inside the file (GLB): they are not lost on the way to Blender, the web or augmented reality." },
    { t: "SKP: only the selection", d: "The selected objects in a new SketchUp file, in their place and in the version you choose; the open model stays as it is." },
    { t: "SKP for older SketchUp versions too", d: "The selected objects, or the whole model, can also be saved for SketchUp 2021, 2020, 2019 down to 8: so people with an older SketchUp can open them too. The open model stays in its own version." }
  ],
  steps: ["Select what to export (or nothing: the whole model).", "Open robo exporter and choose the format: DWG, DXF, OBJ, GLB, FBX or SKP.", "Set the options and press Export: at the end the window tells what it wrote."],
  how: [
    { t: "The problem it solves", d: "SketchUp exports arcs as many segments, puts lines at different heights, fills the drawing with diagonals of triangles and reaches AutoCAD at the wrong scale. robo exporter writes a drawing that is edited like a CAD drawing." },
    { t: "DWG and DXF", d: "robo exporter writes the DXF itself, in the version every CAD program reads. The DWG, from AutoCAD 2000 to 2018, is made by ODA File Converter: a free program of the Open Design Alliance, installed apart once (it is not in the plugin). If it is missing the window says so and offers the link; meanwhile DXF always works." },
    { t: "Rebuilding arcs, circles and curves", d: "Before exporting it reads every chain of segments: where the points lie on a circle, in one plane and always turning the same way, an ARC is made (a CIRCLE if closed). Tolerance, largest angle per segment and fewest segments can be set; with «Regular segments only» an arc is made only of equal segments, as true arcs are. The centre is refined with the circle that best passes through all the points." },
    { t: "Layers, blocks, units", d: "Tags become layers (colour, on or off, folders in the name), components blocks inserted where needed, with rotation, scale and mirror; groups are exploded. Sizes in the chosen unit, also written in the file." },
    { t: "OBJ, GLB, FBX", d: "OBJ with materials and textures copied into the folder next to the file, with relative paths; GLB with mesh, materials and textures in one file, in metres and Y up; FBX through SketchUp Pro’s exporter." },
    { t: "SKP: only the selected objects", d: "The selection is saved to a new SketchUp file, in its place, also for an older version (from SketchUp 2022). The open model is not closed, saved or changed." },
    { t: "A concrete example", d: "You have a kitchen made in SketchUp and the technical office wants the plan in AutoCAD. Select the kitchen, choose DWG, «Flatten to Z = 0» and mm: in AutoCAD the curved tops and the handles are true arcs, the cabinets are blocks and every tag is a layer." }
  ],
  pros: ["Saves SKP for older SketchUp versions too (down to 8)", "True arcs and circles, also rebuilt from segments", "Plans at height zero, no diagonals", "Tags as layers and components as blocks", "Textures that are not lost in OBJ and GLB", "Only the selection in a new SKP", "The open model is not touched"],
  solves: [
    { p: "In AutoCAD SketchUp arcs arrive broken into many segments.", s: "They arrive as true arcs and circles, also those drawn as segments." },
    { p: "The lines of a plan are at different heights and Trim does not work.", s: "An option puts them all at Z = 0." },
    { p: "Exporting to OBJ or FBX the textures disappear.", s: "They are copied next to the file or put inside the GLB." },
    { p: "To send one part you copy, open a new file and paste.", s: "With SKP you select and export." },
    { p: "Someone with an older SketchUp cannot open the file.", s: "Choose the save version, from 2021 down to 8." }
  ],
  specs: [["Menu", "Robo Tool › robo exporter"], ["Toolbar", "1 button"], ["Formats", "DWG, DXF, OBJ, GLB, FBX, SKP"], ["DWG", "With ODA File Converter (free, installed apart)"], ["SKP versions", "The current one and older ones, 2021 to 8 (choice from SketchUp 2022)"], ["FBX", "SketchUp Pro’s exporter"], ["Undo", "The model is not changed"]],
  installNote: "robo exporter is not available for download.",
  unavailableNote: "robo exporter is not available for download."
};
I18N_TOOLBARS.en.exporter = { 'export.png': "Export to DWG, DXF, OBJ, GLB, FBX or SKP" };
I18N_PLUGINS.de.exporter = {
  tagline: "Export nach DWG, DXF, OBJ, GLB, FBX und SKP: echte Bögen, Layer, Blöcke und Texturen am richtigen Platz.",
  simple: "Wähle das Format und drücke Exportieren. Für AutoCAD kommen Bögen und Kreise als echte Bögen an, auch die aus Segmenten, Grundrisse auf Höhe null, Tags als Layer und Komponenten als Blöcke. Für 3D-Programme gehen die Texturen nicht verloren. Und du kannst nur die ausgewählten Objekte in eine neue SketchUp-Datei speichern.",
  intro: ["robo exporter bringt das SketchUp-Modell in andere Programme ohne die üblichen Exportprobleme: in AutoCAD kommt es als echte technische Zeichnung an, nicht als Netz aus Segmenten und Dreiecken.", "Mit dem Format SKP speicherst du nur die Auswahl in einer neuen Datei, in der gewünschten SketchUp-Version, ohne das offene Modell zu berühren."],
  main: [
    { t: "Echte Bögen und Kreise in DWG und DXF", d: "Bögen und Kreise von SketchUp werden ARC und CIRCLE: in AutoCAD werden sie exakt bemaßt, verrundet und gemessen. Freie Kurven werden eine Polylinie." },
    { t: "Wiederhergestellt aus Bögen aus Segmenten", d: "Importierte Zeichnungen oder aufgelöste Bögen sind nur Segmente: robo exporter erkennt, wo die Punkte auf einem Kreis liegen, und stellt Bogen oder Kreis wieder her; fluchtende Segmente werden eine Linie. Echte Ecken bleiben Ecken." },
    { t: "Saubere Grundrisse", d: "Mit «Auf Z = 0 abflachen» liegen alle Linien auf gleicher Höhe und Stutzen und Dehnen funktionieren; Dreiecksdiagonalen werden nicht geschrieben." },
    { t: "Layer, Blöcke und Einheiten", d: "Jedes Tag wird ein Layer mit seiner Farbe, jede Komponente ein Block; die Maße kommen in mm, cm, m, Zoll oder Fuß an." },
    { t: "OBJ, GLB und FBX mit Texturen", d: "Texturen werden neben die Datei kopiert (OBJ) oder in die Datei gelegt (GLB): sie gehen auf dem Weg zu Blender, ins Web oder in die Augmented Reality nicht verloren." },
    { t: "SKP: nur die Auswahl", d: "Die ausgewählten Objekte in einer neuen SketchUp-Datei, an ihrem Platz und in der gewählten Version; das offene Modell bleibt, wie es ist." },
    { t: "SKP auch für ältere SketchUp-Versionen", d: "Die ausgewählten Objekte oder das ganze Modell lassen sich auch für SketchUp 2021, 2020, 2019 bis 8 speichern: so öffnet sie auch, wer ein älteres SketchUp hat. Das offene Modell bleibt in seiner Version." }
  ],
  steps: ["Wähle aus, was exportiert wird (oder nichts: das ganze Modell).", "Öffne robo exporter und wähle das Format: DWG, DXF, OBJ, GLB, FBX oder SKP.", "Stelle die Optionen ein und drücke Exportieren: am Ende sagt das Fenster, was geschrieben wurde."],
  how: [
    { t: "Das gelöste Problem", d: "SketchUp exportiert Bögen als viele Segmente, legt Linien auf verschiedene Höhen, füllt die Zeichnung mit Dreiecksdiagonalen und kommt in AutoCAD im falschen Maßstab an. robo exporter schreibt eine Zeichnung, die sich wie eine CAD-Zeichnung bearbeiten lässt." },
    { t: "DWG und DXF", d: "Die DXF schreibt robo exporter selbst, in der Version, die jedes CAD-Programm liest. Die DWG, von AutoCAD 2000 bis 2018, erstellt ODA File Converter: ein kostenloses Programm der Open Design Alliance, einmal separat installiert (es ist nicht im Plugin). Fehlt es, sagt es das Fenster und bietet den Link; DXF funktioniert immer." },
    { t: "Bögen, Kreise und Kurven wiederherstellen", d: "Vor dem Export liest es jede Segmentkette: wo die Punkte auf einem Kreis liegen, in einer Ebene und immer in dieselbe Richtung drehend, entsteht ein ARC (ein CIRCLE, wenn geschlossen). Einstellbar sind Toleranz, größter Winkel je Segment und Mindestzahl Segmente; mit «Nur regelmäßige Segmente» entsteht ein Bogen nur aus gleichen Segmenten, wie echte Bögen. Der Mittelpunkt wird mit dem Kreis verfeinert, der am besten durch alle Punkte geht." },
    { t: "Layer, Blöcke, Einheiten", d: "Tags werden Layer (Farbe, ein oder aus, Ordner im Namen), Komponenten Blöcke, wo nötig eingefügt, mit Drehung, Skalierung und Spiegelung; Gruppen werden aufgelöst. Maße in der gewählten Einheit, auch in der Datei vermerkt." },
    { t: "OBJ, GLB, FBX", d: "OBJ mit Materialien und Texturen im Ordner neben der Datei, mit relativen Pfaden; GLB mit Netz, Materialien und Texturen in einer Datei, in Metern und Y oben; FBX über den Exporter von SketchUp Pro." },
    { t: "SKP: nur die ausgewählten Objekte", d: "Die Auswahl wird in einer neuen SketchUp-Datei gespeichert, an ihrem Platz, auch für eine ältere Version (ab SketchUp 2022). Das offene Modell wird nicht geschlossen, gespeichert oder verändert." },
    { t: "Ein konkretes Beispiel", d: "Du hast eine Küche in SketchUp und das technische Büro will den Grundriss in AutoCAD. Wähle die Küche, DWG, «Auf Z = 0 abflachen» und mm: in AutoCAD sind gebogene Platten und Griffe echte Bögen, die Schränke Blöcke und jedes Tag ein Layer." }
  ],
  pros: ["Speichert SKP auch für ältere SketchUp-Versionen (bis 8)", "Echte Bögen und Kreise, auch aus Segmenten wiederhergestellt", "Grundrisse auf Höhe null, ohne Diagonalen", "Tags als Layer und Komponenten als Blöcke", "Texturen, die in OBJ und GLB nicht verloren gehen", "Nur die Auswahl in einer neuen SKP", "Das offene Modell bleibt unberührt"],
  solves: [
    { p: "In AutoCAD kommen SketchUp-Bögen in viele Segmente zerteilt an.", s: "Sie kommen als echte Bögen und Kreise an, auch die als Segmente gezeichneten." },
    { p: "Die Linien eines Grundrisses liegen auf verschiedenen Höhen und Stutzen funktioniert nicht.", s: "Eine Option legt sie alle auf Z = 0." },
    { p: "Beim Export nach OBJ oder FBX verschwinden die Texturen.", s: "Sie werden neben die Datei kopiert oder in die GLB gelegt." },
    { p: "Um ein Teil zu schicken, kopiert man, öffnet eine neue Datei und fügt ein.", s: "Mit SKP wählst du aus und exportierst." },
    { p: "Wer ein älteres SketchUp hat, kann die Datei nicht öffnen.", s: "Wähle die Speicherversion, von 2021 bis 8." }
  ],
  specs: [["Menü", "Robo Tool › robo exporter"], ["Symbolleiste", "1 Schaltfläche"], ["Formate", "DWG, DXF, OBJ, GLB, FBX, SKP"], ["DWG", "Mit ODA File Converter (kostenlos, separat installiert)"], ["SKP-Versionen", "Die aktuelle und ältere, 2021 bis 8 (Wahl ab SketchUp 2022)"], ["FBX", "Exporter von SketchUp Pro"], ["Rückgängig", "Das Modell wird nicht verändert"]],
  installNote: "robo exporter steht nicht zum Download bereit.",
  unavailableNote: "robo exporter steht nicht zum Download bereit."
};
I18N_TOOLBARS.de.exporter = { 'export.png': "Export nach DWG, DXF, OBJ, GLB, FBX oder SKP" };
I18N_PLUGINS.fr.exporter = {
  tagline: "Export en DWG, DXF, OBJ, GLB, FBX et SKP : vrais arcs, calques, blocs et textures à leur place.",
  simple: "Choisissez le format et appuyez sur Exporter. Pour AutoCAD, arcs et cercles arrivent en vrais arcs, même ceux faits de segments, les plans à la hauteur zéro, les balises en calques et les composants en blocs. Pour les programmes 3D les textures ne se perdent pas. Et vous pouvez enregistrer seulement les objets sélectionnés dans un nouveau fichier SketchUp.",
  intro: ["robo exporter amène le modèle SketchUp dans les autres programmes sans les problèmes habituels de l’export : dans AutoCAD il arrive comme un vrai dessin technique, pas comme un maillage de segments et de triangles.", "Avec le format SKP vous enregistrez seulement la sélection dans un nouveau fichier, dans la version de SketchUp voulue, sans toucher au modèle ouvert."],
  main: [
    { t: "Vrais arcs et cercles en DWG et DXF", d: "Les arcs et cercles de SketchUp deviennent ARC et CIRCLE : dans AutoCAD ils se cotent, se raccordent et se mesurent exactement. Les courbes libres deviennent une seule polyligne." },
    { t: "Reconstruits depuis les arcs faits de segments", d: "Les dessins importés ou les arcs éclatés ne sont que des segments : robo exporter trouve où les points sont sur un cercle et reconstruit l’arc ou le cercle ; les segments alignés deviennent une seule ligne. Les vrais angles restent des angles." },
    { t: "Plans propres", d: "Avec « Aplatir à Z = 0 » toutes les lignes vont à la même hauteur et Ajuster et Prolonger fonctionnent ; les diagonales des triangles ne sont pas écrites." },
    { t: "Calques, blocs et unités", d: "Chaque balise devient un calque avec sa couleur, chaque composant un bloc ; les mesures arrivent en mm, cm, m, pouces ou pieds." },
    { t: "OBJ, GLB et FBX avec les textures", d: "Les textures sont copiées à côté du fichier (OBJ) ou mises dans le fichier (GLB) : elles ne se perdent pas vers Blender, le web ou la réalité augmentée." },
    { t: "SKP : seulement la sélection", d: "Les objets sélectionnés dans un nouveau fichier SketchUp, à leur place et dans la version choisie ; le modèle ouvert reste tel quel." },
    { t: "SKP aussi pour les versions précédentes de SketchUp", d: "Les objets sélectionnés, ou tout le modèle, s’enregistrent aussi pour SketchUp 2021, 2020, 2019 jusqu’à 8 : ainsi les ouvre aussi qui a un SketchUp plus ancien. Le modèle ouvert reste dans sa version." }
  ],
  steps: ["Sélectionnez ce qu’il faut exporter (ou rien : tout le modèle).", "Ouvrez robo exporter et choisissez le format : DWG, DXF, OBJ, GLB, FBX ou SKP.", "Réglez les options et appuyez sur Exporter : à la fin la fenêtre dit ce qu’elle a écrit."],
  how: [
    { t: "Le problème qu’il résout", d: "SketchUp exporte les arcs en nombreux segments, met les lignes à des hauteurs différentes, remplit le dessin de diagonales de triangles et arrive dans AutoCAD à la mauvaise échelle. robo exporter écrit un dessin qui se modifie comme un dessin CAO." },
    { t: "DWG et DXF", d: "robo exporter écrit le DXF lui-même, dans la version que lit tout programme CAO. Le DWG, d’AutoCAD 2000 à 2018, est créé par ODA File Converter : un programme gratuit de l’Open Design Alliance, installé à part une seule fois (il n’est pas dans le plugin). S’il manque, la fenêtre le dit et propose le lien ; en attendant le DXF marche toujours." },
    { t: "Reconstruction des arcs, cercles et courbes", d: "Avant l’export il lit chaque chaîne de segments : là où les points sont sur un cercle, dans un plan et en tournant toujours du même côté, naît un ARC (un CIRCLE si elle est fermée). Tolérance, angle maximal par segment et nombre minimal de segments se règlent ; avec « Segments réguliers seuls » un arc ne naît que de segments égaux, comme les vrais arcs. Le centre est affiné avec le cercle qui passe le mieux par tous les points." },
    { t: "Calques, blocs, unités", d: "Les balises deviennent des calques (couleur, allumé ou éteint, dossiers dans le nom), les composants des blocs insérés là où il faut, avec rotation, échelle et miroir ; les groupes sont éclatés. Les mesures dans l’unité choisie, aussi écrite dans le fichier." },
    { t: "OBJ, GLB, FBX", d: "OBJ avec les matériaux et les textures copiées dans le dossier à côté du fichier, avec des chemins relatifs ; GLB avec maillage, matériaux et textures dans un seul fichier, en mètres et Y en haut ; FBX par l’exportateur de SketchUp Pro." },
    { t: "SKP : seulement les objets sélectionnés", d: "La sélection est enregistrée dans un nouveau fichier SketchUp, à sa place, aussi pour une version plus ancienne (à partir de SketchUp 2022). Le modèle ouvert n’est ni fermé, ni enregistré, ni modifié." },
    { t: "Un exemple concret", d: "Vous avez une cuisine faite dans SketchUp et le bureau technique veut le plan dans AutoCAD. Sélectionnez la cuisine, choisissez DWG, « Aplatir à Z = 0 » et mm : dans AutoCAD les plans courbes et les poignées sont de vrais arcs, les meubles des blocs et chaque balise un calque." }
  ],
  pros: ["Enregistre en SKP aussi pour des versions précédentes de SketchUp (jusqu’à 8)", "Vrais arcs et cercles, même reconstruits depuis les segments", "Plans à hauteur zéro, sans diagonales", "Balises en calques et composants en blocs", "Textures qui ne se perdent pas en OBJ et GLB", "Seulement la sélection dans un nouveau SKP", "Le modèle ouvert n’est pas touché"],
  solves: [
    { p: "Dans AutoCAD les arcs de SketchUp arrivent coupés en nombreux segments.", s: "Ils arrivent en vrais arcs et cercles, même ceux dessinés en segments." },
    { p: "Les lignes d’un plan sont à des hauteurs différentes et Ajuster ne marche pas.", s: "Une option les met toutes à Z = 0." },
    { p: "En exportant en OBJ ou FBX les textures disparaissent.", s: "Elles sont copiées à côté du fichier ou mises dans le GLB." },
    { p: "Pour envoyer une pièce on copie, on ouvre un nouveau fichier et on colle.", s: "Avec SKP vous sélectionnez et exportez." },
    { p: "Qui a un SketchUp plus ancien ne peut pas ouvrir le fichier.", s: "Choisissez la version d’enregistrement, de 2021 jusqu’à 8." }
  ],
  specs: [["Menu", "Robo Tool › robo exporter"], ["Barre d’outils", "1 bouton"], ["Formats", "DWG, DXF, OBJ, GLB, FBX, SKP"], ["DWG", "Avec ODA File Converter (gratuit, installé à part)"], ["Versions SKP", "L’actuelle et les précédentes, de 2021 à 8 (choix à partir de SketchUp 2022)"], ["FBX", "Exportateur de SketchUp Pro"], ["Annulation", "Le modèle n’est pas modifié"]],
  installNote: "robo exporter n’est pas disponible au téléchargement.",
  unavailableNote: "robo exporter n’est pas disponible au téléchargement."
};
I18N_TOOLBARS.fr.exporter = { 'export.png': "Exporter en DWG, DXF, OBJ, GLB, FBX ou SKP" };
I18N_PLUGINS.es.exporter = {
  tagline: "Exporta a DWG, DXF, OBJ, GLB, FBX y SKP: arcos verdaderos, capas, bloques y texturas en su sitio.",
  simple: "Elige el formato y pulsa Exportar. Para AutoCAD los arcos y círculos llegan como arcos verdaderos, también los hechos de segmentos, las plantas a altura cero, las etiquetas como capas y los componentes como bloques. Para los programas 3D las texturas no se pierden. Y puedes guardar solo los objetos seleccionados en un nuevo archivo SketchUp.",
  intro: ["robo exporter lleva el modelo de SketchUp a otros programas sin los problemas de la exportación de siempre: en AutoCAD llega como un verdadero dibujo técnico, no como una malla de segmentos y triángulos.", "Con el formato SKP guardas solo la selección en un archivo nuevo, en la versión de SketchUp que quieras, sin tocar el modelo abierto."],
  main: [
    { t: "Arcos y círculos verdaderos en DWG y DXF", d: "Los arcos y círculos de SketchUp se vuelven ARC y CIRCLE: en AutoCAD se acotan, empalman y miden exactos. Las curvas libres se vuelven una sola polilínea." },
    { t: "Reconstruidos a partir de arcos hechos de segmentos", d: "Los dibujos importados o los arcos descompuestos son solo segmentos: robo exporter encuentra dónde los puntos están en un círculo y reconstruye el arco o el círculo; los segmentos alineados se vuelven una sola línea. Las esquinas verdaderas siguen siendo esquinas." },
    { t: "Plantas limpias", d: "Con «Aplanar a Z = 0» todas las líneas van a la misma altura y Recortar y Alargar funcionan; las diagonales de los triángulos no se escriben." },
    { t: "Capas, bloques y unidades", d: "Cada etiqueta se vuelve una capa con su color, cada componente un bloque; las medidas llegan en mm, cm, m, pulgadas o pies." },
    { t: "OBJ, GLB y FBX con texturas", d: "Las texturas se copian junto al archivo (OBJ) o se meten dentro del archivo (GLB): no se pierden camino de Blender, la web o la realidad aumentada." },
    { t: "SKP: solo la selección", d: "Los objetos seleccionados en un nuevo archivo SketchUp, en su sitio y en la versión que elijas; el modelo abierto queda como está." },
    { t: "SKP también para versiones anteriores de SketchUp", d: "Los objetos seleccionados, o todo el modelo, se guardan también para SketchUp 2021, 2020, 2019 hasta 8: así los abre también quien tiene un SketchUp más antiguo. El modelo abierto sigue en su versión." }
  ],
  steps: ["Selecciona qué exportar (o nada: todo el modelo).", "Abre robo exporter y elige el formato: DWG, DXF, OBJ, GLB, FBX o SKP.", "Ajusta las opciones y pulsa Exportar: al final la ventana dice qué escribió."],
  how: [
    { t: "El problema que resuelve", d: "SketchUp exporta los arcos como muchos segmentos, pone las líneas a alturas distintas, llena el dibujo de diagonales de triángulos y llega a AutoCAD a una escala equivocada. robo exporter escribe un dibujo que se edita como un dibujo CAD." },
    { t: "DWG y DXF", d: "El DXF lo escribe robo exporter mismo, en la versión que lee cualquier programa CAD. El DWG, de AutoCAD 2000 a 2018, lo crea ODA File Converter: un programa gratuito de la Open Design Alliance, que se instala aparte una sola vez (no está en el plugin). Si falta, la ventana lo dice y ofrece el enlace; mientras tanto el DXF siempre funciona." },
    { t: "Reconstrucción de arcos, círculos y curvas", d: "Antes de exportar lee cada cadena de segmentos: donde los puntos están en un círculo, en un plano y girando siempre hacia el mismo lado, nace un ARC (un CIRCLE si es cerrada). Se ajustan tolerancia, ángulo máximo por segmento y número mínimo de segmentos; con «Solo segmentos regulares» un arco nace solo de segmentos iguales, como los arcos verdaderos. El centro se afina con el círculo que mejor pasa por todos los puntos." },
    { t: "Capas, bloques, unidades", d: "Las etiquetas se vuelven capas (color, encendidas o apagadas, carpetas en el nombre), los componentes bloques insertados donde hacen falta, con rotación, escala y espejo; los grupos se descomponen. Las medidas en la unidad elegida, también escrita en el archivo." },
    { t: "OBJ, GLB, FBX", d: "OBJ con los materiales y las texturas copiadas en la carpeta junto al archivo, con rutas relativas; GLB con malla, materiales y texturas en un solo archivo, en metros e Y arriba; FBX con el exportador de SketchUp Pro." },
    { t: "SKP: solo los objetos seleccionados", d: "La selección se guarda en un nuevo archivo SketchUp, en su sitio, también para una versión más antigua (desde SketchUp 2022). El modelo abierto no se cierra, guarda ni cambia." },
    { t: "Un ejemplo concreto", d: "Tienes una cocina hecha en SketchUp y la oficina técnica quiere la planta en AutoCAD. Selecciona la cocina, elige DWG, «Aplanar a Z = 0» y mm: en AutoCAD las encimeras curvas y los tiradores son arcos verdaderos, los muebles bloques y cada etiqueta una capa." }
  ],
  pros: ["Guarda en SKP también para versiones anteriores de SketchUp (hasta 8)", "Arcos y círculos verdaderos, también reconstruidos desde segmentos", "Plantas a altura cero, sin diagonales", "Etiquetas como capas y componentes como bloques", "Texturas que no se pierden en OBJ y GLB", "Solo la selección en un nuevo SKP", "El modelo abierto no se toca"],
  solves: [
    { p: "En AutoCAD los arcos de SketchUp llegan rotos en muchos segmentos.", s: "Llegan como arcos y círculos verdaderos, también los dibujados con segmentos." },
    { p: "Las líneas de una planta están a alturas distintas y Recortar no funciona.", s: "Una opción las pone todas a Z = 0." },
    { p: "Al exportar a OBJ o FBX las texturas desaparecen.", s: "Se copian junto al archivo o se meten dentro del GLB." },
    { p: "Para enviar una pieza se copia, se abre un archivo nuevo y se pega.", s: "Con SKP seleccionas y exportas." },
    { p: "Quien tiene un SketchUp más antiguo no puede abrir el archivo.", s: "Elige la versión de guardado, de 2021 hasta 8." }
  ],
  specs: [["Menú", "Robo Tool › robo exporter"], ["Barra de herramientas", "1 botón"], ["Formatos", "DWG, DXF, OBJ, GLB, FBX, SKP"], ["DWG", "Con ODA File Converter (gratuito, se instala aparte)"], ["Versiones SKP", "La actual y las anteriores, de 2021 a 8 (elección desde SketchUp 2022)"], ["FBX", "Exportador de SketchUp Pro"], ["Deshacer", "El modelo no se modifica"]],
  installNote: "robo exporter no está disponible para descargar.",
  unavailableNote: "robo exporter no está disponible para descargar."
};
I18N_TOOLBARS.es.exporter = { 'export.png': "Exportar a DWG, DXF, OBJ, GLB, FBX o SKP" };
I18N_TOOLBARS.en.toolbar = { 'toolbar.png': 'robo toolbar: build your own toolbars' };
I18N_TOOLBARS.de.toolbar = { 'toolbar.png': 'robo toolbar: eigene Symbolleisten bauen' };
I18N_TOOLBARS.fr.toolbar = { 'toolbar.png': 'robo toolbar : créez vos propres barres d’outils' };
I18N_TOOLBARS.es.toolbar = { 'toolbar.png': 'robo toolbar: crea tus propias barras de herramientas' };

/* ------------------------------------------------------------------ robo quick align */
I18N_PLUGINS.en.quick_align = {
  tagline: 'Align groups and components on the axes, in one click.',
  simple: 'Select two or more groups or components and align them left, center or right — or bottom, center and top, or front and back. You choose whether to use the general axes of the model or those of the group or component you are working in.',
  intro: [
    'robo quick align lines up the selected groups and components along one of SketchUp’s three axes: red (X), blue (Z, height) or green (Y). Every axis has three alignments: to the minimum side, to the center and to the maximum side, for a total of nine commands.',
    'It is useful when you have to put objects in a row: doors and windows at the same height, furniture on the same line, pillars on the same alignment. Instead of measuring and moving each object by hand, you select, press a button and everything goes in place.'
  ],
  main: [
    { t: 'Nine alignments on three axes', d: 'Red axis: left, center, right. Blue axis (height): bottom, center, top. Green axis: front, center, back.' },
    { t: 'General axes or group axes', d: 'As the base of the alignment you can use the general axes of the model or those of the group or component you have opened for editing. Useful when the group is rotated or tilted.' },
    { t: 'Axes button', d: 'The last button of the toolbar switches from the axes of the open group to the absolute axes of the model. It stays pressed while it is on and a light violet label at the bottom left of the view reminds you; every time SketchUp starts it is off.' },
    { t: 'A single Ctrl+Z', d: 'The whole alignment is one operation: if you do not like it, a single command undoes it.' },
    { t: 'Toolbar and menu', d: 'Nine buttons in three groups, one per colour, and the same entries in the Extensions menu, with the icon in front.' },
    { t: 'Help in five languages', d: 'A help window explains every alignment with the icons, and the language can also be chosen from the menu robo quick align › Language: Help, messages and the label in the view change at once.' },
    { t: 'Equal spaces', d: 'The Automatic distribution button stays on: while it is on, every alignment also spaces the objects equally between their axes. Then type a distance in the Measurements box and press Enter to spread them with that value.' }
  ],
  steps: ['Select two or more groups or components.', 'Choose the axes with the Axes button (open group or absolute axes of the model); for equal spaces also switch on Automatic distribution.', 'Click one of the nine buttons: the objects line up, and a single Ctrl+Z undoes everything.'],
  how: [
    { t: 'The problem it solves', d: 'Aligning objects in SketchUp means measuring positions and moving them one at a time, or trusting your eye. With many objects, or objects of different sizes, it is slow and imprecise: robo quick align does it in one click.' },
    { t: 'Step 1 · Select', d: 'Select two or more groups or components. Loose faces and edges, and locked objects, are ignored: at least two objects are needed.' },
    { t: 'Step 2 · Choose the axis and the side', d: 'The nine buttons are split into three groups: red (left, center, right), blue (bottom, center, top) and green (front, center, back). “Minimum side” brings all the objects to the edge of the most extreme object on that side; “center” brings them with their centers on the same line, the center of the whole selection.' },
    { t: 'General axes or group axes', d: 'Alignments are always calculated against a set of axes, and you can choose which. With the general axes of the model, left and right, top and bottom, front and back are SketchUp’s absolute ones. With the axes of the group or component, the axes of the container you opened for editing apply instead: if that group is rotated by 30 degrees, “left” means left according to the group, not according to the model. The two checked entries are at the bottom of the robo quick align menu; outside any group the two systems coincide.' },
    { t: 'How it is calculated', d: 'For every object the bounding box is taken and its minimum and maximum along the chosen axis are derived. From all the objects the minimum, the maximum and the center of the whole selection are found, and every object is moved by the distance it lacks to reach the reference. The box of a rotated object can be a little larger than the real geometry.' },
    { t: 'A single undo', d: 'All the moves are enclosed in one operation: a single Ctrl+Z puts the objects back where they were. If something fails, the plugin cancels everything and tells you, without leaving the model half done.' },
    { t: 'A concrete example', d: 'You have five windows of different heights on a facade and you want them all to have the same lintel. You select them, press “Align top” (blue axis) and the tops go to the same level. Then press “Align center” on the red axis to put them on a single vertical line. If the facade group is tilted, open the group and leave the group axes: the alignments follow the tilt of the facade.' },
    { t: 'Automatic distribution', d: 'With the Automatic distribution button on, every alignment also spreads the objects along the axis on which they are most spread out: the first and the last stay where they are and the centres of the ones in between go to the same distance, whatever their size. At least three objects are needed. Then the Measurements box at the bottom right shows the distance between the axes: type another value and press Enter, and the objects are spread again with the first one fixed. A single Ctrl+Z undoes the alignment and the distribution together.' }
  ],
  pros: ['Nine alignments in one click', 'Model or group axes, your choice', 'A single Ctrl+Z undoes everything', 'Help with icons in five languages', 'Equal spaces, also with a typed distance'],
  solves: [
    { p: 'Aligning objects of different sizes by hand is slow and imprecise.', s: 'One click brings all the objects to the same side or to the same center line.' },
    { p: 'Inside a rotated group the axes of the model do not match those of the drawing.', s: 'You can align along the axes of the open group, or along the general ones.' }
  ],
  specs: [['Menu', 'Robo Tool › robo quick align'], ['Toolbar', '11 buttons: 9 alignments in 3 groups (red, blue, green), Automatic distribution, Axes'], ['Reference axes', 'Of the model, or of the open group or component'], ['Undo', 'A single Ctrl+Z'], ['Languages', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_PLUGINS.de.quick_align = {
  tagline: 'Gruppen und Komponenten mit einem Klick an den Achsen ausrichten.',
  simple: 'Wählen Sie zwei oder mehr Gruppen oder Komponenten und richten Sie sie links, zentriert oder rechts aus — oder unten, zentriert und oben, oder vorne und hinten. Sie entscheiden, ob die allgemeinen Achsen des Modells oder die der Gruppe oder Komponente gelten, in der Sie arbeiten.',
  intro: [
    'robo quick align richtet die ausgewählten Gruppen und Komponenten entlang einer der drei Achsen von SketchUp aus: rot (X), blau (Z, Höhe) oder grün (Y). Jede Achse hat drei Ausrichtungen: an der Minimumseite, zentriert und an der Maximumseite, insgesamt neun Befehle.',
    'Das ist nützlich, wenn Objekte in eine Reihe gebracht werden müssen: Türen und Fenster auf gleicher Höhe, Möbel auf einer Linie, Pfeiler in einer Flucht. Statt jedes Objekt von Hand zu messen und zu verschieben, wählen Sie aus, drücken eine Schaltfläche, und alles sitzt.'
  ],
  main: [
    { t: 'Neun Ausrichtungen auf drei Achsen', d: 'Rote Achse: links, zentriert, rechts. Blaue Achse (Höhe): unten, zentriert, oben. Grüne Achse: vorne, zentriert, hinten.' },
    { t: 'Allgemeine Achsen oder Gruppenachsen', d: 'Als Grundlage der Ausrichtung können Sie die allgemeinen Achsen des Modells oder die der Gruppe oder Komponente verwenden, die Sie zum Bearbeiten geöffnet haben. Nützlich, wenn die Gruppe gedreht oder geneigt ist.' },
    { t: 'Achsen-Schaltfläche', d: 'Die letzte Schaltfläche der Leiste wechselt von den Achsen der geöffneten Gruppe zu den absoluten Achsen des Modells. Sie bleibt gedrückt, solange sie an ist, und eine hellviolette Beschriftung unten links in der Ansicht erinnert daran; bei jedem Start von SketchUp ist sie aus.' },
    { t: 'Ein einziges Strg+Z', d: 'Die gesamte Ausrichtung ist eine einzige Operation: Gefällt sie nicht, macht ein einziger Befehl sie rückgängig.' },
    { t: 'Leiste und Menü', d: 'Neun Schaltflächen in drei Gruppen, eine pro Farbe, und dieselben Einträge im Menü Erweiterungen, mit dem Symbol davor.' },
    { t: 'Hilfe in fünf Sprachen', d: 'Ein Hilfefenster erklärt jede Ausrichtung mit den Symbolen, und die Sprache lässt sich auch im Menü robo quick align › Sprache wählen: Hilfe, Meldungen und die Beschriftung in der Ansicht ändern sich sofort.' },
    { t: 'Gleiche Abstände', d: 'Die Schaltfläche Automatische Verteilung bleibt an: Solange sie an ist, verteilt jedes Ausrichten die Objekte auch mit gleichen Abständen zwischen ihren Achsen. Danach einen Abstand in das Feld Maße eingeben und Enter drücken, um sie mit diesem Wert zu verteilen.' }
  ],
  steps: ['Wählen Sie zwei oder mehr Gruppen oder Komponenten.', 'Wählen Sie die Achsen mit der Achsen-Schaltfläche (geöffnete Gruppe oder absolute Achsen des Modells); für gleiche Abstände schalten Sie auch Automatische Verteilung ein.', 'Klicken Sie auf eine der neun Schaltflächen: Die Objekte richten sich aus, und ein einziges Strg+Z macht alles rückgängig.'],
  how: [
    { t: 'Das Problem, das es löst', d: 'Objekte in SketchUp auszurichten bedeutet, Positionen zu messen und die Objekte einzeln zu verschieben, oder sich auf das Auge zu verlassen. Bei vielen oder unterschiedlich großen Objekten ist das langsam und ungenau: robo quick align erledigt es mit einem Klick.' },
    { t: 'Schritt 1 · Auswählen', d: 'Wählen Sie zwei oder mehr Gruppen oder Komponenten. Lose Flächen und Kanten sowie gesperrte Objekte werden ignoriert: Es sind mindestens zwei Objekte nötig.' },
    { t: 'Schritt 2 · Achse und Seite wählen', d: 'Die neun Schaltflächen sind in drei Gruppen geteilt: rot (links, zentriert, rechts), blau (unten, zentriert, oben) und grün (vorne, zentriert, hinten). „Minimumseite“ bringt alle Objekte an die Kante des auf dieser Seite äußersten Objekts; „zentriert“ bringt sie mit den Mittelpunkten auf dieselbe Linie, die Mitte der gesamten Auswahl.' },
    { t: 'Allgemeine Achsen oder Gruppenachsen', d: 'Ausrichtungen werden immer gegen ein Achsensystem berechnet, und Sie können wählen, gegen welches. Mit den allgemeinen Achsen des Modells sind links und rechts, oben und unten, vorne und hinten die absoluten von SketchUp. Mit den Achsen der Gruppe oder Komponente gelten stattdessen die Achsen des Containers, den Sie zum Bearbeiten geöffnet haben: Ist diese Gruppe um 30 Grad gedreht, bedeutet „links“ links gemäß der Gruppe, nicht gemäß dem Modell. Die beiden Einträge mit Häkchen stehen am Ende des Menüs robo quick align; außerhalb jeder Gruppe sind beide Systeme gleich.' },
    { t: 'So wird berechnet', d: 'Für jedes Objekt wird der Begrenzungsrahmen genommen und daraus Minimum und Maximum entlang der gewählten Achse abgeleitet. Aus allen Objekten ergeben sich Minimum, Maximum und Mitte der gesamten Auswahl, und jedes Objekt wird um die Strecke verschoben, die ihm bis zur Referenz fehlt. Der Rahmen eines gedrehten Objekts kann etwas größer sein als die tatsächliche Geometrie.' },
    { t: 'Ein einziges Rückgängig', d: 'Alle Verschiebungen sind in einer Operation zusammengefasst: Ein einziges Strg+Z stellt die Objekte wieder her. Schlägt etwas fehl, bricht das Plugin alles ab und sagt es Ihnen, ohne das Modell halb fertig zu lassen.' },
    { t: 'Ein konkretes Beispiel', d: 'Sie haben fünf Fenster unterschiedlicher Höhe an einer Fassade und alle sollen denselben Sturz haben. Sie wählen sie aus, drücken „Oben ausrichten“ (blaue Achse), und die Oberkanten gehen auf dieselbe Höhe. Dann „Zentriert ausrichten“ auf der roten Achse, um sie auf eine senkrechte Linie zu bringen. Ist die Fassadengruppe geneigt, öffnen Sie die Gruppe und lassen die Gruppenachsen: Die Ausrichtungen folgen der Neigung der Fassade.' },
    { t: 'Automatische Verteilung', d: 'Mit eingeschalteter Automatischer Verteilung verteilt jedes Ausrichten die Objekte auch entlang der Achse, auf der sie am weitesten gestreut sind: Das erste und das letzte bleiben stehen, die Mittelpunkte der Objekte dazwischen bekommen denselben Abstand, egal wie groß sie sind. Es braucht mindestens drei Objekte. Danach zeigt das Feld Maße unten rechts den Abstand zwischen den Achsen: einen anderen Wert eingeben und Enter drücken, und die Objekte werden neu verteilt, das erste bleibt stehen. Ein einziges Strg+Z macht Ausrichten und Verteilen zusammen rückgängig.' }
  ],
  pros: ['Neun Ausrichtungen mit einem Klick', 'Achsen des Modells oder der Gruppe, nach Wahl', 'Ein einziges Strg+Z macht alles rückgängig', 'Hilfe mit Symbolen in fünf Sprachen', 'Gleiche Abstände, auch mit eingegebenem Abstand'],
  solves: [
    { p: 'Objekte unterschiedlicher Größe von Hand auszurichten ist langsam und ungenau.', s: 'Ein Klick bringt alle Objekte an dieselbe Seite oder auf dieselbe Mittellinie.' },
    { p: 'In einer gedrehten Gruppe stimmen die Achsen des Modells nicht mit denen der Zeichnung überein.', s: 'Sie können nach den Achsen der geöffneten Gruppe oder nach den allgemeinen ausrichten.' }
  ],
  specs: [['Menü', 'Robo Tool › robo quick align'], ['Symbolleiste', '11 Schaltflächen: 9 Ausrichtungen in 3 Gruppen (rot, blau, grün), Automatische Verteilung, Achsen'], ['Bezugsachsen', 'Des Modells oder der geöffneten Gruppe bzw. Komponente'], ['Rückgängig', 'Ein einziges Strg+Z'], ['Sprachen', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_PLUGINS.fr.quick_align = {
  tagline: 'Alignez groupes et composants sur les axes, en un clic.',
  simple: 'Sélectionnez deux groupes ou composants ou plus et alignez-les à gauche, au centre ou à droite — ou en bas, au centre et en haut, ou devant et derrière. Vous choisissez d’utiliser les axes généraux du modèle ou ceux du groupe ou composant dans lequel vous travaillez.',
  intro: [
    'robo quick align aligne les groupes et composants sélectionnés le long de l’un des trois axes de SketchUp : rouge (X), bleu (Z, hauteur) ou vert (Y). Chaque axe a trois alignements : sur le côté minimum, au centre et sur le côté maximum, soit neuf commandes au total.',
    'C’est utile quand il faut mettre des objets en ligne : portes et fenêtres à la même hauteur, meubles sur le même alignement, poteaux sur la même ligne. Au lieu de mesurer et déplacer chaque objet à la main, vous sélectionnez, appuyez sur un bouton et tout se place.'
  ],
  main: [
    { t: 'Neuf alignements sur trois axes', d: 'Axe rouge : gauche, centre, droite. Axe bleu (hauteur) : bas, centre, haut. Axe vert : devant, centre, derrière.' },
    { t: 'Axes généraux ou axes du groupe', d: 'Comme base de l’alignement, vous pouvez utiliser les axes généraux du modèle ou ceux du groupe ou composant que vous avez ouvert pour le modifier. Utile quand le groupe est pivoté ou incliné.' },
    { t: 'Bouton Axes', d: 'Le dernier bouton de la barre passe des axes du groupe ouvert aux axes absolus du modèle. Il reste enfoncé tant qu’il est actif et une étiquette violet clair en bas à gauche de la vue le rappelle ; à chaque démarrage de SketchUp il est désactivé.' },
    { t: 'Un seul Ctrl+Z', d: 'Tout l’alignement est une seule opération : s’il ne vous plaît pas, une seule commande l’annule.' },
    { t: 'Barre et menu', d: 'Neuf boutons en trois groupes, un par couleur, et les mêmes entrées dans le menu Extensions, avec l’icône devant.' },
    { t: 'Aide en cinq langues', d: 'Une fenêtre d’aide explique chaque alignement avec les icônes, et la langue se choisit aussi dans le menu robo quick align › Langue : aide, messages et étiquette dans la vue changent tout de suite.' },
    { t: 'Espaces égaux', d: 'Le bouton Répartition automatique reste actif : tant qu’il l’est, chaque alignement répartit aussi les objets à espaces égaux entre leurs axes. Tapez ensuite une distance dans la boîte Mesures et appuyez sur Entrée pour les répartir avec cette valeur.' }
  ],
  steps: ['Sélectionnez deux groupes ou composants ou plus.', 'Choisissez les axes avec le bouton Axes (groupe ouvert ou axes absolus du modèle) ; pour des espaces égaux, activez aussi la Répartition automatique.', 'Cliquez sur l’un des neuf boutons : les objets s’alignent, et un seul Ctrl+Z annule tout.'],
  how: [
    { t: 'Le problème résolu', d: 'Aligner des objets dans SketchUp, c’est mesurer des positions et les déplacer un par un, ou se fier à l’œil. Avec beaucoup d’objets, ou d’objets de tailles différentes, c’est long et imprécis : robo quick align le fait en un clic.' },
    { t: 'Étape 1 · Sélectionnez', d: 'Sélectionnez deux groupes ou composants ou plus. Les faces et arêtes isolées, ainsi que les objets verrouillés, sont ignorés : il faut au moins deux objets.' },
    { t: 'Étape 2 · Choisissez l’axe et le côté', d: 'Les neuf boutons sont répartis en trois groupes : rouge (gauche, centre, droite), bleu (bas, centre, haut) et vert (devant, centre, derrière). « Côté minimum » amène tous les objets au bord de l’objet le plus extrême de ce côté ; « centre » les amène avec leurs centres sur la même ligne, celle du centre de toute la sélection.' },
    { t: 'Axes généraux ou axes du groupe', d: 'Les alignements sont toujours calculés par rapport à un système d’axes, et vous pouvez choisir lequel. Avec les axes généraux du modèle, gauche et droite, haut et bas, devant et derrière sont ceux, absolus, de SketchUp. Avec les axes du groupe ou composant, ce sont les axes du conteneur que vous avez ouvert pour le modifier : si ce groupe est pivoté de 30 degrés, « à gauche » signifie à gauche selon le groupe, pas selon le modèle. Les deux entrées cochées sont en bas du menu robo quick align ; en dehors de tout groupe, les deux systèmes coïncident.' },
    { t: 'Comment c’est calculé', d: 'Pour chaque objet, on prend la boîte englobante et on en tire le minimum et le maximum le long de l’axe choisi. De tous les objets, on tire le minimum, le maximum et le centre de toute la sélection, et chaque objet est déplacé de la distance qui lui manque pour atteindre la référence. La boîte d’un objet pivoté peut être un peu plus grande que la géométrie réelle.' },
    { t: 'Une seule annulation', d: 'Tous les déplacements sont réunis en une seule opération : un seul Ctrl+Z remet les objets où ils étaient. Si quelque chose échoue, le plugin annule tout et vous le dit, sans laisser le modèle à moitié fait.' },
    { t: 'Un exemple concret', d: 'Vous avez cinq fenêtres de hauteurs différentes sur une façade et vous voulez qu’elles aient toutes le même linteau. Vous les sélectionnez, appuyez sur « Aligner en haut » (axe bleu) et les sommets vont au même niveau. Puis « Aligner au centre » sur l’axe rouge pour les mettre sur une seule ligne verticale. Si le groupe de la façade est incliné, ouvrez le groupe et gardez les axes du groupe : les alignements suivent l’inclinaison de la façade.' },
    { t: 'Répartition automatique', d: 'Avec le bouton Répartition automatique actif, chaque alignement répartit aussi les objets le long de l’axe sur lequel ils sont le plus dispersés : le premier et le dernier ne bougent pas, et les centres de ceux du milieu se placent à la même distance, quelle que soit leur taille. Il faut au moins trois objets. Ensuite la boîte Mesures en bas à droite montre la distance entre les axes : tapez une autre valeur et appuyez sur Entrée, et les objets sont répartis de nouveau, le premier restant fixe. Un seul Ctrl+Z annule l’alignement et la répartition ensemble.' }
  ],
  pros: ['Neuf alignements en un clic', 'Axes du modèle ou du groupe, au choix', 'Un seul Ctrl+Z annule tout', 'Aide avec icônes en cinq langues', 'Espaces égaux, aussi avec une distance tapée'],
  solves: [
    { p: 'Aligner à la main des objets de tailles différentes est long et imprécis.', s: 'Un clic amène tous les objets sur le même côté ou sur la même ligne de centre.' },
    { p: 'Dans un groupe pivoté, les axes du modèle ne correspondent pas à ceux du dessin.', s: 'Vous pouvez aligner selon les axes du groupe ouvert, ou selon les axes généraux.' }
  ],
  specs: [['Menu', 'Robo Tool › robo quick align'], ['Barre d’outils', '11 boutons : 9 alignements en 3 groupes (rouge, bleu, vert), Répartition automatique, Axes'], ['Axes de référence', 'Du modèle, ou du groupe ou composant ouvert'], ['Annulation', 'Un seul Ctrl+Z'], ['Langues', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_PLUGINS.es.quick_align = {
  tagline: 'Alinea grupos y componentes en los ejes, con un clic.',
  simple: 'Selecciona dos o más grupos o componentes y alinéalos a la izquierda, al centro o a la derecha — o abajo, al centro y arriba, o al frente y atrás. Tú eliges si usar los ejes generales del modelo o los del grupo o componente en el que trabajas.',
  intro: [
    'robo quick align alinea los grupos y componentes seleccionados a lo largo de uno de los tres ejes de SketchUp: rojo (X), azul (Z, altura) o verde (Y). Cada eje tiene tres alineaciones: en el lado mínimo, al centro y en el lado máximo, nueve comandos en total.',
    'Resulta útil cuando hay que poner objetos en fila: puertas y ventanas a la misma altura, muebles en la misma línea, pilares en la misma alineación. En lugar de medir y mover cada objeto a mano, seleccionas, pulsas un botón y todo queda en su sitio.'
  ],
  main: [
    { t: 'Nueve alineaciones en tres ejes', d: 'Eje rojo: izquierda, centro, derecha. Eje azul (altura): abajo, centro, arriba. Eje verde: frente, centro, atrás.' },
    { t: 'Ejes generales o ejes del grupo', d: 'Como base de la alineación puedes usar los ejes generales del modelo o los del grupo o componente que has abierto para editarlo. Útil cuando el grupo está girado o inclinado.' },
    { t: 'Botón Ejes', d: 'El último botón de la barra pasa de los ejes del grupo abierto a los ejes absolutos del modelo. Queda pulsado mientras está activo y una etiqueta violeta claro abajo a la izquierda de la vista lo recuerda; cada vez que se inicia SketchUp está apagado.' },
    { t: 'Un solo Ctrl+Z', d: 'Toda la alineación es una sola operación: si no te gusta, un solo comando la deshace.' },
    { t: 'Barra y menú', d: 'Nueve botones en tres grupos, uno por color, y las mismas entradas en el menú Extensiones, con el icono delante.' },
    { t: 'Ayuda en cinco idiomas', d: 'Una ventana de ayuda explica cada alineación con los iconos, y el idioma también se elige en el menú robo quick align › Idioma: la ayuda, los mensajes y la etiqueta en la vista cambian enseguida.' },
    { t: 'Espacios iguales', d: 'El botón Distribución automática queda activo: mientras lo está, cada alineación también reparte los objetos con espacios iguales entre sus ejes. Luego escribe una distancia en la casilla Medidas y pulsa Intro para repartirlos con ese valor.' }
  ],
  steps: ['Selecciona dos o más grupos o componentes.', 'Elige los ejes con el botón Ejes (grupo abierto o ejes absolutos del modelo); para espacios iguales activa también la Distribución automática.', 'Haz clic en uno de los nueve botones: los objetos se alinean, y un solo Ctrl+Z lo deshace todo.'],
  how: [
    { t: 'El problema que resuelve', d: 'Alinear objetos en SketchUp significa medir posiciones y moverlos uno a uno, o fiarse del ojo. Con muchos objetos, o de tamaños distintos, es lento e impreciso: robo quick align lo hace con un clic.' },
    { t: 'Paso 1 · Selecciona', d: 'Selecciona dos o más grupos o componentes. Las caras y aristas sueltas, y los objetos bloqueados, se ignoran: se necesitan al menos dos objetos.' },
    { t: 'Paso 2 · Elige el eje y el lado', d: 'Los nueve botones se dividen en tres grupos: rojo (izquierda, centro, derecha), azul (abajo, centro, arriba) y verde (frente, centro, atrás). «Lado mínimo» lleva todos los objetos al borde del objeto más extremo de ese lado; «centro» los lleva con los centros en la misma línea, la del centro de toda la selección.' },
    { t: 'Ejes generales o ejes del grupo', d: 'Las alineaciones se calculan siempre respecto a un sistema de ejes, y puedes elegir cuál. Con los ejes generales del modelo, izquierda y derecha, arriba y abajo, frente y atrás son los absolutos de SketchUp. Con los ejes del grupo o componente, valen en cambio los ejes del contenedor que has abierto para editarlo: si ese grupo está girado 30 grados, «a la izquierda» significa a la izquierda según el grupo, no según el modelo. Las dos entradas con marca están al final del menú robo quick align; fuera de cualquier grupo los dos sistemas coinciden.' },
    { t: 'Cómo se calcula', d: 'De cada objeto se toma la caja delimitadora y se obtiene su mínimo y máximo a lo largo del eje elegido. De todos los objetos se obtienen el mínimo, el máximo y el centro de toda la selección, y cada objeto se mueve la distancia que le falta para llegar a la referencia. La caja de un objeto girado puede ser algo mayor que la geometría real.' },
    { t: 'Un solo deshacer', d: 'Todos los movimientos están reunidos en una operación: un solo Ctrl+Z devuelve los objetos a su sitio. Si algo falla, el plugin lo cancela todo y te lo dice, sin dejar el modelo a medias.' },
    { t: 'Un ejemplo concreto', d: 'Tienes cinco ventanas de alturas distintas en una fachada y quieres que todas tengan el mismo dintel. Las seleccionas, pulsas «Alinear arriba» (eje azul) y las partes superiores van al mismo nivel. Luego «Alinear al centro» en el eje rojo para ponerlas en una sola línea vertical. Si el grupo de la fachada está inclinado, abre el grupo y deja los ejes del grupo: las alineaciones siguen la inclinación de la fachada.' },
    { t: 'Distribución automática', d: 'Con el botón Distribución automática activo, cada alineación también reparte los objetos a lo largo del eje en el que están más dispersos: el primero y el último no se mueven y los centros de los del medio quedan a la misma distancia, sea cual sea su tamaño. Se necesitan al menos tres objetos. Después la casilla Medidas abajo a la derecha muestra la distancia entre los ejes: escribe otro valor y pulsa Intro, y los objetos se reparten de nuevo con el primero fijo. Un solo Ctrl+Z deshace la alineación y la distribución juntas.' }
  ],
  pros: ['Nueve alineaciones con un clic', 'Ejes del modelo o del grupo, a elegir', 'Un solo Ctrl+Z lo deshace todo', 'Ayuda con iconos en cinco idiomas', 'Espacios iguales, también con una distancia escrita'],
  solves: [
    { p: 'Alinear a mano objetos de distintos tamaños es lento e impreciso.', s: 'Un clic lleva todos los objetos al mismo lado o a la misma línea central.' },
    { p: 'Dentro de un grupo girado, los ejes del modelo no coinciden con los del dibujo.', s: 'Puedes alinear según los ejes del grupo abierto, o según los generales.' }
  ],
  specs: [['Menú', 'Robo Tool › robo quick align'], ['Barra de herramientas', '11 botones: 9 alineaciones en 3 grupos (rojo, azul, verde), Distribución automática, Ejes'], ['Ejes de referencia', 'Del modelo, o del grupo o componente abierto'], ['Deshacer', 'Un solo Ctrl+Z'], ['Idiomas', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_TOOLBARS.en.quick_align = { 'x_min.png': 'Align left (red axis X)', 'x_center.png': 'Align center (red axis X)', 'x_max.png': 'Align right (red axis X)', 'z_min.png': 'Align bottom (blue axis Z)', 'z_center.png': 'Align center (blue axis Z)', 'z_max.png': 'Align top (blue axis Z)', 'y_min.png': 'Align front (green axis Y)', 'y_center.png': 'Align center (green axis Y)', 'y_max.png': 'Align back (green axis Y)', 'dist_auto.png': 'Automatic distribution with every alignment', 'axes.png': 'Absolute axes of the model (off: axes of the open group)' };
I18N_TOOLBARS.de.quick_align = { 'x_min.png': 'Links ausrichten (rote Achse X)', 'x_center.png': 'Zentriert ausrichten (rote Achse X)', 'x_max.png': 'Rechts ausrichten (rote Achse X)', 'z_min.png': 'Unten ausrichten (blaue Achse Z)', 'z_center.png': 'Zentriert ausrichten (blaue Achse Z)', 'z_max.png': 'Oben ausrichten (blaue Achse Z)', 'y_min.png': 'Vorne ausrichten (grüne Achse Y)', 'y_center.png': 'Zentriert ausrichten (grüne Achse Y)', 'y_max.png': 'Hinten ausrichten (grüne Achse Y)', 'dist_auto.png': 'Automatische Verteilung bei jedem Ausrichten', 'axes.png': 'Absolute Achsen des Modells (aus: Achsen der geöffneten Gruppe)' };
I18N_TOOLBARS.fr.quick_align = { 'x_min.png': 'Aligner à gauche (axe rouge X)', 'x_center.png': 'Aligner au centre (axe rouge X)', 'x_max.png': 'Aligner à droite (axe rouge X)', 'z_min.png': 'Aligner en bas (axe bleu Z)', 'z_center.png': 'Aligner au centre (axe bleu Z)', 'z_max.png': 'Aligner en haut (axe bleu Z)', 'y_min.png': 'Aligner devant (axe vert Y)', 'y_center.png': 'Aligner au centre (axe vert Y)', 'y_max.png': 'Aligner derrière (axe vert Y)', 'dist_auto.png': 'Répartition automatique à chaque alignement', 'axes.png': 'Axes absolus du modèle (désactivé : axes du groupe ouvert)' };
I18N_TOOLBARS.es.quick_align = { 'x_min.png': 'Alinear a la izquierda (eje rojo X)', 'x_center.png': 'Alinear al centro (eje rojo X)', 'x_max.png': 'Alinear a la derecha (eje rojo X)', 'z_min.png': 'Alinear abajo (eje azul Z)', 'z_center.png': 'Alinear al centro (eje azul Z)', 'z_max.png': 'Alinear arriba (eje azul Z)', 'y_min.png': 'Alinear al frente (eje verde Y)', 'y_center.png': 'Alinear al centro (eje verde Y)', 'y_max.png': 'Alinear atrás (eje verde Y)', 'dist_auto.png': 'Distribución automática con cada alineación', 'axes.png': 'Ejes absolutos del modelo (apagado: ejes del grupo abierto)' };

/* ==================================================================== SMOOTH */
I18N_PLUGINS.en.smooth = {
  tagline: 'Soften and smooth edges in one click: six commands, no other plugin.',
  simple: 'Select an object and press a button: the edges between faces that bend a little disappear and the surface becomes smooth, or they all become visible again. In the window you choose the angle with a slider and see the result at once.',
  intro: [
    'robo smooth softens and smooths the edges of your models. A soft edge is not seen, and if it is also smooth the light runs over its two faces as over a single piece: this is how cylinders, spheres, terrains and imported objects look curved instead of faceted.',
    'Six commands, the same that SketchUp users know from JHS PowerBar with AMS Soften Edges and Smooze, rebuilt in robo Tools: no other plugin is needed, and a single Ctrl+Z undoes every command.'
  ],
  main: [
    { t: 'A window with an angle slider', d: 'Choose up to which bend the edges become soft (from 0 to 180 degrees) and five options: smooth, faces on the same plane, curves and arcs, different materials, nested groups. The selection changes as soon as you let go of the slider.' },
    { t: 'Soften now', d: 'One button applies the angle and the options of last time, without opening the window.' },
    { t: 'Light, all, show all', d: 'Three quick commands: soften only the edges under 25 degrees without touching the others, soften every edge between two faces, or make every edge visible again.' },
    { t: 'Quads', d: 'In meshes made of triangles it hides only the diagonals: the surface is seen as squares, easy to read and to edit.' },
    { t: 'Reversed faces too', d: 'Two faces on the same plane, with one turned the wrong way, are recognised as flat: the edge between them is softened as it should be.' },
    { t: 'Toolbar, menu and Help', d: 'Six buttons in three groups, the same entries in the Extensions menu, and a Help in five languages that shows the icons of the buttons.' }
  ],
  steps: ['Select faces, groups or components.', 'Press a button of the robo smooth toolbar, or open the window and move the angle slider.', 'Look at the result: if you do not like it, a single Ctrl+Z undoes everything.'],
  how: [
    { t: 'The problem it solves', d: 'In SketchUp curved surfaces are made of many flat faces. If the edges between those faces stay visible, a cylinder looks like a prism and a terrain like a mosaic. Hiding them one by one is impossible, and the SketchUp command only works on what is selected, without going into groups. robo smooth does it on the whole selection, inside groups and components, in one click.' },
    { t: 'Soft and smooth', d: 'They are two different things. A soft edge is hidden: you do not see it, but the faces stay faceted. An edge that is also smooth joins the shading of the two faces: the light runs as over a curved surface. With the Smooth option on, edges become soft and smooth together.' },
    { t: 'The angle', d: 'Every edge lies between two faces that bend by some angle. Edges that bend less than the chosen angle become soft, the others become visible again: at 0 every edge is seen, at 180 every edge is soft. For most curved surfaces 20-40 degrees is right: the real corners stay, the facets disappear.' },
    { t: 'The quick commands', d: 'Light softens only the edges under 25 degrees and does not touch the others, not even those already soft. All softens every edge between two faces. Show all makes them visible again. These three always work in nested groups and components too, as in JHS PowerBar.' },
    { t: 'Quads', d: 'Many imported objects, or objects made with organic modelling plugins, are made of triangles that pair up into quadrilaterals. Quads hides the edge the two triangles share, which is the longest side of both, and keeps the others visible: the surface is seen as squares, as in QuadFace Tools.' },
    { t: 'With nothing selected', d: 'If nothing is selected, the toolbar commands ask whether to work on the whole model, or on the group you have opened. The window, instead, only works on the selection, so moving the slider never changes the whole model by mistake.' },
    { t: 'Faster and safer', d: 'A component with a hundred copies is done once, because the copies are the same object. An edge is written only when it really changes. Locked objects are not touched. If something goes wrong halfway, the operation cancels itself and the plugin tells you.' }
  ],
  pros: ['Six commands in one toolbar, no other plugin', 'The result appears as soon as you let go of the slider', 'Reversed faces are recognised too', 'A single Ctrl+Z undoes every command'],
  solves: [
    { p: 'Curved surfaces look faceted, with every edge visible.', s: 'One click softens and smooths the edges: the surface becomes smooth.' },
    { p: 'These commands needed JHS PowerBar and AMS Soften Edges together.', s: 'robo smooth gathers them in one plugin, with a window and a Help in five languages.' },
    { p: 'A model made of triangles is hard to read.', s: 'Quads hides the diagonals and shows it as squares.' }
  ],
  specs: [['Menu', 'Robo Tool › robo smooth'], ['Toolbar', '6 buttons in 3 groups'], ['Window', '360 px, the height follows the content'], ['Angle', 'From 0 to 180 degrees'], ['Undo', 'A single Ctrl+Z per command'], ['Languages', 'Italiano, English, Deutsch, Français, Español']]
};

I18N_PLUGINS.de.smooth = {
  tagline: 'Kanten mit einem Klick abmildern und glätten: sechs Befehle, kein anderes Plugin.',
  simple: 'Wähle ein Objekt und drücke eine Schaltfläche: die Kanten zwischen leicht geknickten Flächen verschwinden und die Fläche wird glatt, oder alle werden wieder sichtbar. Im Fenster wählst du den Winkel mit einem Schieberegler und siehst das Ergebnis sofort.',
  intro: [
    'robo smooth mildert und glättet die Kanten deiner Modelle. Eine abgemilderte Kante ist unsichtbar, und ist sie auch geglättet, läuft das Licht über ihre beiden Flächen wie über ein einziges Stück: so wirken Zylinder, Kugeln, Gelände und importierte Objekte rund statt facettiert.',
    'Sechs Befehle, dieselben, die SketchUp-Nutzer aus JHS PowerBar mit AMS Soften Edges und Smooze kennen, in robo Tools neu gebaut: kein anderes Plugin nötig, und ein einziges Strg+Z macht jeden Befehl rückgängig.'
  ],
  main: [
    { t: 'Ein Fenster mit Winkelregler', d: 'Wähle, bis zu welchem Knick die Kanten abgemildert werden (0 bis 180 Grad), und fünf Optionen: glätten, Flächen in einer Ebene, Kurven und Bögen, verschiedene Materialien, verschachtelte Gruppen. Die Auswahl ändert sich, sobald du den Regler loslässt.' },
    { t: 'Sofort abmildern', d: 'Eine Schaltfläche wendet Winkel und Optionen vom letzten Mal an, ohne das Fenster zu öffnen.' },
    { t: 'Leicht, alles, alle zeigen', d: 'Drei Schnellbefehle: nur die Kanten unter 25 Grad abmildern, ohne die anderen zu berühren, jede Kante zwischen zwei Flächen abmildern oder alle Kanten wieder sichtbar machen.' },
    { t: 'Vierecke', d: 'In Netzen aus Dreiecken blendet es nur die Diagonalen aus: die Fläche erscheint in Vierecken, leicht zu lesen und zu bearbeiten.' },
    { t: 'Auch umgedrehte Flächen', d: 'Zwei Flächen in einer Ebene, eine davon falsch herum, werden als eben erkannt: die Kante zwischen ihnen wird abgemildert, wie es sein soll.' },
    { t: 'Symbolleiste, Menü und Hilfe', d: 'Sechs Schaltflächen in drei Gruppen, dieselben Einträge im Menü Erweiterungen und eine Hilfe in fünf Sprachen mit den Symbolen der Schaltflächen.' }
  ],
  steps: ['Wähle Flächen, Gruppen oder Komponenten.', 'Drücke eine Schaltfläche der Symbolleiste robo smooth oder öffne das Fenster und bewege den Winkelregler.', 'Sieh dir das Ergebnis an: gefällt es nicht, macht ein einziges Strg+Z alles rückgängig.'],
  how: [
    { t: 'Das Problem, das es löst', d: 'In SketchUp bestehen runde Flächen aus vielen ebenen Flächen. Bleiben die Kanten dazwischen sichtbar, wirkt ein Zylinder wie ein Prisma und ein Gelände wie ein Mosaik. Sie einzeln auszublenden ist unmöglich, und der SketchUp-Befehl arbeitet nur an der Auswahl, ohne in Gruppen zu gehen. robo smooth macht es an der ganzen Auswahl, in Gruppen und Komponenten, mit einem Klick.' },
    { t: 'Abgemildert und geglättet', d: 'Das sind zwei verschiedene Dinge. Eine abgemilderte Kante ist versteckt: du siehst sie nicht, aber die Flächen bleiben facettiert. Eine auch geglättete Kante verbindet die Schattierung der beiden Flächen: das Licht läuft wie über eine runde Fläche. Mit der Option Glätten werden Kanten zugleich abgemildert und geglättet.' },
    { t: 'Der Winkel', d: 'Jede Kante liegt zwischen zwei Flächen, die um einen Winkel knicken. Kanten, die weniger als der gewählte Winkel knicken, werden abgemildert, die anderen wieder sichtbar: bei 0 sind alle sichtbar, bei 180 alle abgemildert. Für die meisten runden Flächen passen 20-40 Grad: echte Ecken bleiben, Facetten verschwinden.' },
    { t: 'Die Schnellbefehle', d: 'Leicht mildert nur die Kanten unter 25 Grad ab und berührt die anderen nicht, auch nicht die schon abgemilderten. Alles mildert jede Kante zwischen zwei Flächen ab. Alle zeigen macht sie wieder sichtbar. Diese drei arbeiten immer auch in verschachtelten Gruppen und Komponenten, wie in JHS PowerBar.' },
    { t: 'Vierecke', d: 'Viele importierte Objekte oder solche aus Plugins für organisches Modellieren bestehen aus Dreiecken, die paarweise ein Viereck bilden. Vierecke blendet die gemeinsame Kante der beiden Dreiecke aus, also die längste Seite beider, und lässt die anderen sichtbar: die Fläche erscheint in Vierecken, wie in QuadFace Tools.' },
    { t: 'Ohne Auswahl', d: 'Ist nichts ausgewählt, fragen die Befehle der Symbolleiste, ob am ganzen Modell oder an der geöffneten Gruppe gearbeitet werden soll. Das Fenster arbeitet dagegen nur an der Auswahl, so ändert der Regler nie versehentlich das ganze Modell.' },
    { t: 'Schneller und sicherer', d: 'Eine Komponente mit hundert Kopien wird einmal bearbeitet, denn die Kopien sind dasselbe Objekt. Eine Kante wird nur geschrieben, wenn sie sich wirklich ändert. Gesperrte Objekte werden nicht berührt. Geht unterwegs etwas schief, wird der Vorgang von selbst zurückgenommen und das Plugin sagt es dir.' }
  ],
  pros: ['Sechs Befehle in einer Symbolleiste, kein anderes Plugin', 'Das Ergebnis erscheint, sobald du den Regler loslässt', 'Auch umgedrehte Flächen werden erkannt', 'Ein einziges Strg+Z nimmt jeden Befehl zurück'],
  solves: [
    { p: 'Runde Flächen wirken facettiert, mit allen Kanten sichtbar.', s: 'Ein Klick mildert und glättet die Kanten: die Fläche wird glatt.' },
    { p: 'Für diese Befehle brauchte man JHS PowerBar und AMS Soften Edges zusammen.', s: 'robo smooth vereint sie in einem Plugin, mit Fenster und Hilfe in fünf Sprachen.' },
    { p: 'Ein Modell aus Dreiecken ist schwer zu lesen.', s: 'Vierecke blendet die Diagonalen aus und zeigt es in Vierecken.' }
  ],
  specs: [['Menü', 'Robo Tool › robo smooth'], ['Symbolleiste', '6 Schaltflächen in 3 Gruppen'], ['Fenster', '360 px, die Höhe folgt dem Inhalt'], ['Winkel', '0 bis 180 Grad'], ['Rückgängig', 'Ein Strg+Z pro Befehl'], ['Sprachen', 'Italiano, English, Deutsch, Français, Español']]
};

I18N_PLUGINS.fr.smooth = {
  tagline: 'Adoucissez et lissez les arêtes en un clic : six commandes, aucun autre plugin.',
  simple: 'Sélectionnez un objet et appuyez sur un bouton : les arêtes entre les faces qui plient peu disparaissent et la surface devient lisse, ou elles redeviennent toutes visibles. Dans la fenêtre, vous choisissez l’angle avec un curseur et voyez le résultat aussitôt.',
  intro: [
    'robo smooth adoucit et lisse les arêtes de vos modèles. Une arête adoucie ne se voit pas, et si elle est aussi lissée la lumière glisse sur ses deux faces comme sur une seule pièce : c’est ainsi que cylindres, sphères, terrains et objets importés paraissent courbes au lieu d’être à facettes.',
    'Six commandes, les mêmes que les utilisateurs de SketchUp connaissent dans JHS PowerBar avec AMS Soften Edges et Smooze, refaites dans robo Tools : aucun autre plugin n’est nécessaire, et un seul Ctrl+Z annule chaque commande.'
  ],
  main: [
    { t: 'Une fenêtre avec un curseur d’angle', d: 'Choisissez jusqu’à quelle pliure les arêtes sont adoucies (de 0 à 180 degrés) et cinq options : lisser, faces dans le même plan, courbes et arcs, matériaux différents, groupes imbriqués. La sélection change dès que vous relâchez le curseur.' },
    { t: 'Adoucir tout de suite', d: 'Un bouton applique l’angle et les options de la dernière fois, sans ouvrir la fenêtre.' },
    { t: 'Léger, tout, tout montrer', d: 'Trois commandes rapides : adoucir seulement les arêtes sous 25 degrés sans toucher les autres, adoucir toute arête entre deux faces, ou rendre de nouveau visibles toutes les arêtes.' },
    { t: 'Quadrilatères', d: 'Dans les maillages faits de triangles, cache seulement les diagonales : la surface se voit en carrés, facile à lire et à modifier.' },
    { t: 'Même les faces retournées', d: 'Deux faces dans le même plan, dont une à l’envers, sont reconnues comme planes : l’arête entre elles est adoucie comme il se doit.' },
    { t: 'Barre, menu et aide', d: 'Six boutons en trois groupes, les mêmes entrées dans le menu Extensions, et une aide en cinq langues qui montre les icônes des boutons.' }
  ],
  steps: ['Sélectionnez des faces, des groupes ou des composants.', 'Appuyez sur un bouton de la barre robo smooth, ou ouvrez la fenêtre et déplacez le curseur de l’angle.', 'Regardez le résultat : s’il ne vous plaît pas, un seul Ctrl+Z annule tout.'],
  how: [
    { t: 'Le problème qu’il résout', d: 'Dans SketchUp, les surfaces courbes sont faites de nombreuses faces planes. Si les arêtes entre ces faces restent visibles, un cylindre ressemble à un prisme et un terrain à une mosaïque. Les cacher une à une est impossible, et la commande de SketchUp ne travaille que sur la sélection, sans entrer dans les groupes. robo smooth le fait sur toute la sélection, dans les groupes et composants, en un clic.' },
    { t: 'Adouci et lissé', d: 'Ce sont deux choses différentes. Une arête adoucie est cachée : vous ne la voyez pas, mais les faces restent à facettes. Une arête aussi lissée unit l’ombrage des deux faces : la lumière glisse comme sur une surface courbe. Avec l’option Lisser activée, les arêtes deviennent adoucies et lissées ensemble.' },
    { t: 'L’angle', d: 'Chaque arête est entre deux faces qui plient d’un certain angle. Les arêtes qui plient de moins que l’angle choisi sont adoucies, les autres redeviennent visibles : à 0 toutes se voient, à 180 toutes sont adoucies. Pour la plupart des surfaces courbes, 20-40 degrés conviennent : les vrais angles restent, les facettes disparaissent.' },
    { t: 'Les commandes rapides', d: 'Léger adoucit seulement les arêtes sous 25 degrés et ne touche pas les autres, pas même celles déjà adoucies. Tout adoucit toute arête entre deux faces. Tout montrer les rend de nouveau visibles. Ces trois-là travaillent toujours aussi dans les groupes et composants imbriqués, comme dans JHS PowerBar.' },
    { t: 'Quadrilatères', d: 'Beaucoup d’objets importés, ou faits avec des plugins de modélisation organique, sont faits de triangles qui, deux à deux, forment un quadrilatère. Quadrilatères cache l’arête commune aux deux triangles, c’est-à-dire le côté le plus long des deux, et garde les autres visibles : la surface se voit en carrés, comme dans QuadFace Tools.' },
    { t: 'Sans sélection', d: 'Si rien n’est sélectionné, les commandes de la barre demandent s’il faut travailler sur tout le modèle, ou sur le groupe ouvert. La fenêtre, elle, ne travaille que sur la sélection : déplacer le curseur ne change jamais tout le modèle par erreur.' },
    { t: 'Plus rapide et plus sûr', d: 'Un composant avec cent copies est traité une seule fois, car les copies sont le même objet. Une arête n’est écrite que si elle change vraiment. Les objets verrouillés ne sont pas touchés. Si quelque chose tourne mal en cours de route, l’opération s’annule d’elle-même et le plugin vous le dit.' }
  ],
  pros: ['Six commandes dans une barre, aucun autre plugin', 'Le résultat apparaît dès que vous relâchez le curseur', 'Les faces retournées sont reconnues aussi', 'Un seul Ctrl+Z annule chaque commande'],
  solves: [
    { p: 'Les surfaces courbes paraissent à facettes, avec toutes les arêtes visibles.', s: 'Un clic adoucit et lisse les arêtes : la surface devient lisse.' },
    { p: 'Ces commandes demandaient JHS PowerBar et AMS Soften Edges ensemble.', s: 'robo smooth les réunit en un seul plugin, avec une fenêtre et une aide en cinq langues.' },
    { p: 'Un modèle fait de triangles est difficile à lire.', s: 'Quadrilatères cache les diagonales et le montre en carrés.' }
  ],
  specs: [['Menu', 'Robo Tool › robo smooth'], ['Barre d’outils', '6 boutons en 3 groupes'], ['Fenêtre', '360 px, la hauteur suit le contenu'], ['Angle', 'De 0 à 180 degrés'], ['Annulation', 'Un seul Ctrl+Z par commande'], ['Langues', 'Italiano, English, Deutsch, Français, Español']]
};

I18N_PLUGINS.es.smooth = {
  tagline: 'Suaviza y alisa las aristas en un clic: seis comandos, ningún otro plugin.',
  simple: 'Selecciona un objeto y pulsa un botón: las aristas entre caras que se doblan poco desaparecen y la superficie se vuelve lisa, o vuelven a ser visibles todas. En la ventana eliges el ángulo con un cursor y ves el resultado enseguida.',
  intro: [
    'robo smooth suaviza y alisa las aristas de tus modelos. Una arista suavizada no se ve, y si además está alisada la luz recorre sus dos caras como si fueran una sola pieza: así cilindros, esferas, terrenos y objetos importados parecen curvos en vez de facetados.',
    'Son seis comandos, los mismos que los usuarios de SketchUp conocen de JHS PowerBar con AMS Soften Edges y Smooze, rehechos en robo Tools: no hace falta ningún otro plugin, y un solo Ctrl+Z deshace cada comando.'
  ],
  main: [
    { t: 'Una ventana con el cursor del ángulo', d: 'Elige hasta qué doblez las aristas se suavizan (de 0 a 180 grados) y cinco opciones: alisar, caras en el mismo plano, curvas y arcos, materiales distintos, grupos anidados. La selección cambia en cuanto sueltas el cursor.' },
    { t: 'Suavizar ahora', d: 'Un botón aplica el ángulo y las opciones de la última vez, sin abrir la ventana.' },
    { t: 'Ligero, todo, mostrar todas', d: 'Tres comandos rápidos: suavizar solo las aristas por debajo de 25 grados sin tocar las demás, suavizar toda arista entre dos caras, o volver a hacer visibles todas las aristas.' },
    { t: 'Cuadriláteros', d: 'En las mallas hechas de triángulos oculta solo las diagonales: la superficie se ve en cuadrados, fácil de leer y de editar.' },
    { t: 'También las caras invertidas', d: 'Dos caras en el mismo plano, con una girada al revés, se reconocen como planas: la arista entre ellas se suaviza como debe.' },
    { t: 'Barra, menú y ayuda', d: 'Seis botones en tres grupos, las mismas entradas en el menú Extensiones, y una ayuda en cinco idiomas que muestra los iconos de los botones.' }
  ],
  steps: ['Selecciona caras, grupos o componentes.', 'Pulsa un botón de la barra robo smooth, o abre la ventana y mueve el cursor del ángulo.', 'Mira el resultado: si no te gusta, un solo Ctrl+Z lo deshace todo.'],
  how: [
    { t: 'El problema que resuelve', d: 'En SketchUp las superficies curvas están hechas de muchas caras planas. Si las aristas entre esas caras quedan visibles, un cilindro parece un prisma y un terreno un mosaico. Ocultarlas una a una es imposible, y el comando de SketchUp solo trabaja sobre lo seleccionado, sin entrar en los grupos. robo smooth lo hace en toda la selección, dentro de grupos y componentes, con un clic.' },
    { t: 'Suavizado y alisado', d: 'Son dos cosas distintas. Una arista suavizada está oculta: no la ves, pero las caras siguen facetadas. Una arista también alisada une el sombreado de las dos caras: la luz recorre la superficie como si fuera curva. Con la opción Alisar encendida, las aristas quedan suavizadas y alisadas a la vez.' },
    { t: 'El ángulo', d: 'Cada arista está entre dos caras que se doblan cierto ángulo. Las aristas que se doblan menos que el ángulo elegido se suavizan, las demás vuelven a ser visibles: con 0 se ven todas, con 180 todas se suavizan. Para la mayoría de las superficies curvas van bien 20-40 grados: las esquinas reales quedan, las facetas desaparecen.' },
    { t: 'Los comandos rápidos', d: 'Ligero suaviza solo las aristas por debajo de 25 grados y no toca las demás, ni siquiera las ya suavizadas. Todo suaviza toda arista entre dos caras. Mostrar todas las vuelve a hacer visibles. Estos tres trabajan siempre también en grupos y componentes anidados, como en JHS PowerBar.' },
    { t: 'Cuadriláteros', d: 'Muchos objetos importados, o hechos con plugins de modelado orgánico, están hechos de triángulos que de dos en dos forman un cuadrilátero. Cuadriláteros oculta la arista común de los dos triángulos, que es el lado más largo de ambos, y deja visibles las demás: la superficie se ve en cuadrados, como en QuadFace Tools.' },
    { t: 'Sin selección', d: 'Si no hay nada seleccionado, los comandos de la barra preguntan si trabajar sobre todo el modelo, o sobre el grupo que has abierto. La ventana, en cambio, solo trabaja sobre la selección, así mover el cursor nunca cambia el modelo entero por error.' },
    { t: 'Más rápido y más seguro', d: 'Un componente con cien copias se procesa una sola vez, porque las copias son el mismo objeto. Una arista solo se escribe si cambia de verdad. Los objetos bloqueados no se tocan. Si algo sale mal a medio camino, la operación se anula sola y el plugin te lo dice.' }
  ],
  pros: ['Seis comandos en una barra, ningún otro plugin', 'El resultado aparece en cuanto sueltas el cursor', 'También reconoce las caras invertidas', 'Un solo Ctrl+Z deshace cada comando'],
  solves: [
    { p: 'Las superficies curvas parecen facetadas, con todas las aristas visibles.', s: 'Un clic suaviza y alisa las aristas: la superficie se vuelve lisa.' },
    { p: 'Para estos comandos hacían falta JHS PowerBar y AMS Soften Edges juntos.', s: 'robo smooth los reúne en un solo plugin, con ventana y ayuda en cinco idiomas.' },
    { p: 'Un modelo hecho de triángulos es difícil de leer.', s: 'Cuadriláteros oculta las diagonales y lo muestra en cuadrados.' }
  ],
  specs: [['Menú', 'Robo Tool › robo smooth'], ['Barra de herramientas', '6 botones en 3 grupos'], ['Ventana', '360 px, la altura sigue el contenido'], ['Ángulo', 'De 0 a 180 grados'], ['Deshacer', 'Un solo Ctrl+Z por comando'], ['Idiomas', 'Italiano, English, Deutsch, Français, Español']]
};

I18N_TOOLBARS.en.smooth = { 'dialog.png': 'Soften… (window with angle and options)', 'run.png': 'Soften now (settings of last time)', 'lite.png': 'Soften light (under 25°)', 'hard.png': 'Soften all', 'show.png': 'Show all edges', 'quads.png': 'Quads (hide the diagonals)' };
I18N_TOOLBARS.de.smooth = { 'dialog.png': 'Abmildern… (Fenster mit Winkel und Optionen)', 'run.png': 'Sofort abmildern (Einstellungen vom letzten Mal)', 'lite.png': 'Leicht abmildern (unter 25°)', 'hard.png': 'Alles abmildern', 'show.png': 'Alle Kanten zeigen', 'quads.png': 'Vierecke (Diagonalen ausblenden)' };
I18N_TOOLBARS.fr.smooth = { 'dialog.png': 'Adoucir… (fenêtre avec angle et options)', 'run.png': 'Adoucir tout de suite (réglages de la dernière fois)', 'lite.png': 'Adoucir léger (sous 25°)', 'hard.png': 'Tout adoucir', 'show.png': 'Montrer toutes les arêtes', 'quads.png': 'Quadrilatères (cacher les diagonales)' };
I18N_TOOLBARS.es.smooth = { 'dialog.png': 'Suavizar… (ventana con ángulo y opciones)', 'run.png': 'Suavizar ahora (ajustes de la última vez)', 'lite.png': 'Suavizar ligero (por debajo de 25°)', 'hard.png': 'Suavizar todo', 'show.png': 'Mostrar todas las aristas', 'quads.png': 'Cuadriláteros (ocultar las diagonales)' };

I18N_PLUGINS.en.fillet_3d = {
  tagline: 'Rounds or chamfers the edges of groups and components, with quads ready for subdivision.',
  simple: 'Select a group or component and choose Rounding or Chamfer 45°: the sharp edges become soft curves made of quads. You can also pick just some edges or faces with the mouse, even inside nested objects.',
  intro: [
    'robo fillet 3d rounds or chamfers the edges and corners of groups and components, in the way of Fredo6’s RoundCorner. The result is made of regular quads with the diagonals hidden.',
    'It is useful when an angular solid has to become soft: furniture, mechanical parts, objects to model. You choose the offset (which is the radius) and see the preview on the model before applying.'
  ],
  main: [
    { t: 'Editable', d: 'With Editable on, the rounded object and the original become one group, with the original hidden and untouched inside. Select it and its values come back into the window, and Apply redoes the rounding with the new choices. Back to the original removes the rounding, Make normal keeps the result as an ordinary group.' },
    { t: 'Two modes', d: 'Rounding (green) with 2 to 30 segments, or Chamfer 45° (purple) with a single flat strip. The Line selection box lets you choose with the mouse the lines they are applied to.' },
    { t: 'The offset is the radius', d: 'The plugin never changes it. If the object cannot hold it, nothing is done: the parts that stop it are drawn in red and a flashing message gives the biggest offset. The padlock lets you go past the limit.' },
    { t: 'Green or purple preview, and transparency', d: 'The guide lines show where the rounding (green) or the chamfer (purple) starts and follow every change, also when you change the selection. The Transparency box shows the model in X-ray so you can see them behind the object too.' },
    { t: 'Edges picked with the mouse', d: 'Point at a line or a face and click: also from outside, at any level of nested groups and components. Shift adds or removes. If the group contains others, choose with the mouse the one to round.' },
    { t: 'Regular quads', d: 'Every non-flat quad is built with its diagonal hidden, soft and smooth. Faces with holes and concave corners are handled, and the joins between two edges are clean mitres.' },
    { t: 'A clear window, in five languages', d: 'Fields with SketchUp’s units and decimals, up and down arrows, an icon for every option, built-in help and messages in SketchUp’s language. After Apply the window closes and a single Ctrl+Z undoes everything.' },
    { t: 'Remembers your choices', d: 'After the first use the window opens with every option you changed the last time, the Tri-Planar projection (World or Fit) too; only the edges picked with the mouse are not kept.' }
  ],
  steps: ['Select one or more groups or components and open robo fillet 3d.', 'Choose Rounding or Chamfer 45°, type the offset and watch the preview (green for the rounding, purple for the chamfer).', 'Press Apply: the new rounded group is made, and a single Ctrl+Z undoes everything.'],
  how: [
    { t: 'The problem it solves', d: 'In SketchUp the edges of a solid are sharp. Rounding them by hand takes many steps and the result is often made of untidy triangles that are hard to subdivide. robo fillet 3d does it in one step and builds regular quads.' },
    { t: 'Step 1 · Choose what to round', d: 'Select the groups or components: with “All the edges” every edge sharper than the angle you set (30° by default) is rounded, hollows included. With “Only the chosen edges” you pick lines or faces with the mouse.' },
    { t: 'Step 2 · Offset and segments', d: 'The offset is the distance from the edge where the rounding starts: it is the radius. The segments split the arc into quads (2 to 30, always even with quad topology). The chamfer uses a single 45° strip.' },
    { t: 'Step 3 · Preview and offset limit', d: 'The guide lines (green or purple) follow the values in real time. If the offset does not fit the object, the parts that stop it appear in red, a flashing message explains why and gives the maximum; unticking the padlock rounds anyway.' },
    { t: 'Edges and faces with the mouse', d: 'With “Only the chosen edges” you move over a line (it lights up) or a face (its outline lights up, holes included) and click. Shift adds or removes, Esc clears the choice. It also works from outside and inside nested groups.' },
    { t: 'Nested groups and components', d: 'If the selected group contains others, “All the edges” cannot work on it: move the mouse over the group or component you want, a light blue transparent box shows it, click or press Enter and only that one is rounded.' },
    { t: 'Line selection', d: 'Ctrl + click (Option on a Mac) adds or takes away only the line under the cursor, also apart from the others: so you choose separate lines without the ones in between. The “Line selection” box gives the rounding and the chamfer a quick way of choosing: you move over lines and faces, click chooses, Shift + click adds or removes. With Shift on a segment far from the last one chosen, the plugin chooses all the segments in between. The rounding or the chamfer is applied only to those lines.' },
    { t: 'The result', d: 'The rounded copy is a new group next to the object, which stays hidden (or is erased, if you want). You can turn on the regular grid on the flat faces, with the cell size you choose.' }
  ],
  pros: ['Editable later, original kept safe', 'Rounding and chamfer with quads', 'Regular quads with hidden diagonals', 'Edges and faces picked with the mouse, even nested', 'The offset is the radius, never changed', 'Real-time preview, a single Ctrl+Z'],
  solves: [
    { p: 'Rounding edges by hand is slow and gives untidy triangles.', s: 'A single step, with regular quads and hidden diagonals.' },
    { p: 'With groups inside other groups it is hard to round just one part.', s: 'You choose the group, the line or the face with the mouse, at any level.' }
  ],
  specs: [['Menu', 'Robo Tool › robo fillet 3d'], ['Toolbar', '1 button'], ['Requires', 'SketchUp 2023 or later'], ['Languages', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_TOOLBARS.en.fillet_3d = { 'fillet_3d.png': 'robo fillet 3d: round or chamfer the edges' };

I18N_PLUGINS.de.fillet_3d = {
  tagline: 'Rundet oder fast die Kanten von Gruppen und Komponenten, mit Vierecken, bereit zur Unterteilung.',
  simple: 'Wählen Sie eine Gruppe oder Komponente und wählen Sie Rundung oder Fase 45°: die scharfen Kanten werden zu weichen Kurven aus Vierecken. Sie können auch nur einzelne Kanten oder Flächen mit der Maus wählen, selbst in verschachtelten Objekten.',
  intro: [
    'robo fillet 3d rundet oder fast die Kanten und Ecken von Gruppen und Komponenten, nach dem Vorbild von Fredo6s RoundCorner. Das Ergebnis besteht aus regelmäßigen Vierecken mit versteckten Diagonalen.',
    'Es hilft, wenn ein kantiger Körper weich werden soll: Möbel, mechanische Teile, Objekte zum Modellieren. Sie wählen den Abstand (er ist der Radius) und sehen die Vorschau am Modell, bevor Sie anwenden.'
  ],
  main: [
    { t: 'Änderbar', d: 'Bei eingeschaltetem Änderbar werden das abgerundete Objekt und das Original zu einer Gruppe, das Original bleibt versteckt und unverändert darin. Wählt man sie aus, kommen die Werte zurück ins Fenster, und Anwenden macht die Rundung mit den neuen Einstellungen neu. Zurück zum Original entfernt die Rundung, Normal machen behält das Ergebnis als gewöhnliche Gruppe.' },
    { t: 'Zwei Modi', d: 'Rundung (grün) mit 2 bis 30 Segmenten oder Fase 45° (violett) mit einem einzigen flachen Streifen. Mit dem Feld Linienauswahl wählen Sie mit der Maus die Linien, auf die sie angewendet werden.' },
    { t: 'Der Abstand ist der Radius', d: 'Das Plugin ändert ihn nie. Kann das Objekt ihn nicht aufnehmen, geschieht nichts: die Stellen, die ihn verhindern, werden rot gezeichnet und eine blinkende Meldung nennt den größten Abstand. Mit dem Schloss lässt sich die Grenze überschreiten.' },
    { t: 'Grüne oder violette Vorschau und Transparenz', d: 'Die Hilfslinien zeigen, wo die Rundung (grün) oder die Fase (violett) beginnt, und folgen jeder Änderung, auch beim Wechsel der Auswahl. Das Feld Transparenz zeigt das Modell als X-Ray, damit man sie auch hinter dem Objekt sieht.' },
    { t: 'Kanten mit der Maus gewählt', d: 'Zeigen Sie auf eine Linie oder Fläche und klicken Sie: auch von außen, auf jeder Ebene verschachtelter Gruppen und Komponenten. Mit Umschalt fügen Sie hinzu oder entfernen. Enthält die Gruppe weitere, wählen Sie mit der Maus die zu rundende.' },
    { t: 'Regelmäßige Vierecke', d: 'Jedes nicht ebene Viereck wird mit versteckter, weicher und geglätteter Diagonale gebaut. Flächen mit Löchern und konkave Ecken werden berücksichtigt, und die Verbindungen zweier Kanten sind saubere Gehrungen.' },
    { t: 'Klares Fenster, in fünf Sprachen', d: 'Felder mit den Einheiten und Dezimalstellen von SketchUp, Pfeile auf und ab, ein Symbol für jede Option, integrierte Hilfe und Meldungen in der Sprache von SketchUp. Nach Anwenden schließt sich das Fenster, ein einziges Strg+Z macht alles rückgängig.' },
    { t: 'Merkt sich Ihre Wahl', d: 'Nach der ersten Nutzung öffnet sich das Fenster mit allen Optionen, die Sie zuletzt geändert haben, auch der Tri-Planar-Projektion (World oder Fit); nur die mit der Maus gewählten Kanten werden nicht behalten.' }
  ],
  steps: ['Wählen Sie eine oder mehrere Gruppen oder Komponenten und öffnen Sie robo fillet 3d.', 'Wählen Sie Rundung oder Fase 45°, geben Sie den Abstand ein und sehen Sie die Vorschau (grün bei der Rundung, violett bei der Fase).', 'Klicken Sie auf Anwenden: die neue gerundete Gruppe entsteht, ein einziges Strg+Z macht alles rückgängig.'],
  how: [
    { t: 'Das Problem, das es löst', d: 'In SketchUp sind die Kanten eines Körpers scharf. Von Hand zu runden braucht viele Schritte, und das Ergebnis besteht oft aus unordentlichen Dreiecken, die sich schlecht unterteilen lassen. robo fillet 3d erledigt es in einem Schritt und baut regelmäßige Vierecke.' },
    { t: 'Schritt 1 · Wählen, was gerundet wird', d: 'Wählen Sie die Gruppen oder Komponenten: mit „Alle Kanten“ wird jede Kante gerundet, die schärfer ist als der eingestellte Winkel (standardmäßig 30°), auch Vertiefungen. Mit „Nur die gewählten Kanten“ wählen Sie Linien oder Flächen mit der Maus.' },
    { t: 'Schritt 2 · Abstand und Segmente', d: 'Der Abstand ist die Entfernung von der Kante, wo die Rundung beginnt: er ist der Radius. Die Segmente teilen den Bogen in Vierecke (2 bis 30, mit Vierecks-Topologie immer gerade). Die Fase nutzt einen einzigen 45°-Streifen.' },
    { t: 'Schritt 3 · Vorschau und Abstandsblock', d: 'Die Hilfslinien (grün oder violett) folgen den Werten in Echtzeit. Passt der Abstand nicht auf das Objekt, erscheinen die Stellen, die ihn verhindern, rot, eine blinkende Meldung nennt den Grund und das Maximum; ohne Häkchen am Schloss wird trotzdem gerundet.' },
    { t: 'Kanten und Flächen mit der Maus', d: 'Mit „Nur die gewählten Kanten“ fahren Sie über eine Linie (sie leuchtet) oder eine Fläche (ihre Kontur leuchtet, Löcher eingeschlossen) und klicken. Umschalt fügt hinzu oder entfernt, Esc leert die Auswahl. Es funktioniert auch von außen und in verschachtelten Gruppen.' },
    { t: 'Verschachtelte Gruppen und Komponenten', d: 'Enthält die gewählte Gruppe weitere, kann „Alle Kanten“ nicht damit arbeiten: fahren Sie mit der Maus über die gewünschte Gruppe oder Komponente, eine hellblaue transparente Box zeigt sie, klicken Sie oder drücken Sie die Eingabetaste, und nur diese wird gerundet.' },
    { t: 'Linienauswahl', d: 'Strg + Klick (Option auf dem Mac) fügt nur die Linie unter dem Cursor hinzu oder entfernt sie, auch getrennt von den anderen: so wählen Sie getrennte Linien ohne die dazwischen. Das Feld „Linienauswahl“ gibt Rundung und Fase eine schnelle Art der Wahl: Sie fahren über Linien und Flächen, Klick wählt, Umschalt + Klick fügt hinzu oder entfernt. Mit Umschalt auf ein Segment weit vom zuletzt gewählten wählt das Plugin alle Segmente dazwischen. Rundung oder Fase wirken nur auf diese Linien.' },
    { t: 'Das Ergebnis', d: 'Die gerundete Kopie ist eine neue Gruppe neben dem Objekt, das ausgeblendet bleibt (oder gelöscht wird, wenn Sie möchten). Auf ebenen Flächen können Sie das regelmäßige Raster mit der gewählten Zellgröße einschalten.' }
  ],
  pros: ['Später änderbar, Original bleibt erhalten', 'Rundung und Fase mit Vierecken', 'Regelmäßige Vierecke mit versteckten Diagonalen', 'Kanten und Flächen mit der Maus gewählt, auch verschachtelt', 'Der Abstand ist der Radius, nie verändert', 'Echtzeit-Vorschau, ein einziges Strg+Z'],
  solves: [
    { p: 'Kanten von Hand zu runden ist langsam und ergibt unordentliche Dreiecke.', s: 'Ein einziger Schritt, mit regelmäßigen Vierecken und versteckten Diagonalen.' },
    { p: 'Bei Gruppen in anderen Gruppen ist es schwer, nur einen Teil zu runden.', s: 'Sie wählen Gruppe, Linie oder Fläche mit der Maus, auf jeder Ebene.' }
  ],
  specs: [['Menü', 'Robo Tool › robo fillet 3d'], ['Symbolleiste', '1 Schaltfläche'], ['Erfordert', 'SketchUp 2023 oder neuer'], ['Sprachen', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_TOOLBARS.de.fillet_3d = { 'fillet_3d.png': 'robo fillet 3d: Kanten runden oder anfasen' };

I18N_PLUGINS.fr.fillet_3d = {
  tagline: 'Arrondit ou chanfreine les arêtes des groupes et composants, avec des quadrilatères prêts pour la subdivision.',
  simple: 'Sélectionnez un groupe ou un composant et choisissez Arrondi ou Chanfrein 45° : les arêtes vives deviennent des courbes douces faites de quadrilatères. Vous pouvez aussi choisir à la souris seulement certaines arêtes ou faces, même dans des objets imbriqués.',
  intro: [
    'robo fillet 3d arrondit ou chanfreine les arêtes et les coins des groupes et composants, à la manière de RoundCorner de Fredo6. Le résultat est fait de quadrilatères réguliers aux diagonales masquées.',
    'C’est utile quand un solide anguleux doit devenir doux : meubles, pièces mécaniques, objets à modéliser. Vous choisissez le décalage (qui est le rayon) et voyez l’aperçu sur le modèle avant d’appliquer.'
  ],
  main: [
    { t: 'Modifiable', d: 'Avec Modifiable activé, l’objet arrondi et l’original forment un seul groupe, l’original restant caché et intact à l’intérieur. Sélectionné, ses valeurs reviennent dans la fenêtre et Appliquer refait l’arrondi avec les nouveaux choix. Retour à l’original supprime l’arrondi, Rendre normal garde le résultat comme groupe ordinaire.' },
    { t: 'Deux modes', d: 'Arrondi (vert) de 2 à 30 segments, ou Chanfrein 45° (violet) avec une seule bande plane. La case Sélection de lignes permet de choisir à la souris les lignes auxquelles ils s’appliquent.' },
    { t: 'Le décalage est le rayon', d: 'Le plugin ne le modifie jamais. Si l’objet ne peut pas le contenir, rien n’est fait : les parties qui l’empêchent sont dessinées en rouge et un message clignotant donne le décalage maximal. Le cadenas permet de dépasser la limite.' },
    { t: 'Aperçu vert ou violet, et transparence', d: 'Les lignes guides montrent où commence l’arrondi (vert) ou le chanfrein (violet) et suivent chaque changement, même quand vous changez la sélection. La case Transparence affiche le modèle en X-ray pour les voir aussi derrière l’objet.' },
    { t: 'Arêtes choisies à la souris', d: 'Pointez une ligne ou une face et cliquez : même de l’extérieur, à tout niveau de groupes et composants imbriqués. Maj ajoute ou retire. Si le groupe en contient d’autres, choisissez à la souris celui à arrondir.' },
    { t: 'Quadrilatères réguliers', d: 'Chaque quadrilatère non plan est construit avec sa diagonale masquée, adoucie et lissée. Les faces avec trous et les coins concaves sont gérés, et les jonctions entre deux arêtes sont de onglets propres.' },
    { t: 'Une fenêtre claire, en cinq langues', d: 'Champs avec les unités et décimales de SketchUp, flèches haut et bas, une icône pour chaque option, aide intégrée et messages dans la langue de SketchUp. Après Appliquer la fenêtre se ferme et un seul Ctrl+Z annule tout.' },
    { t: 'Mémorise vos choix', d: 'Après la première utilisation, la fenêtre s’ouvre avec toutes les options modifiées la dernière fois, y compris la projection Tri-Planaire (World ou Fit) ; seules les arêtes choisies à la souris ne sont pas gardées.' }
  ],
  steps: ['Sélectionnez un ou plusieurs groupes ou composants et ouvrez robo fillet 3d.', 'Choisissez Arrondi ou Chanfrein 45°, saisissez le décalage et regardez l’aperçu (vert pour l’arrondi, violet pour le chanfrein).', 'Cliquez sur Appliquer : le nouveau groupe arrondi est créé, et un seul Ctrl+Z annule tout.'],
  how: [
    { t: 'Le problème qu’il résout', d: 'Dans SketchUp les arêtes d’un solide sont vives. Les arrondir à la main demande beaucoup d’étapes et le résultat est souvent fait de triangles désordonnés, difficiles à subdiviser. robo fillet 3d le fait en une seule étape et construit des quadrilatères réguliers.' },
    { t: 'Étape 1 · Choisissez quoi arrondir', d: 'Sélectionnez les groupes ou composants : avec « Toutes les arêtes » toute arête plus aiguë que l’angle réglé (30° par défaut) est arrondie, creux compris. Avec « Seulement les arêtes choisies » vous choisissez lignes ou faces à la souris.' },
    { t: 'Étape 2 · Décalage et segments', d: 'Le décalage est la distance à partir de l’arête où commence l’arrondi : c’est le rayon. Les segments divisent l’arc en quadrilatères (de 2 à 30, toujours pair avec la topologie en quadrilatères). Le chanfrein utilise une seule bande à 45°.' },
    { t: 'Étape 3 · Aperçu et blocage du décalage', d: 'Les lignes guides (vertes ou violettes) suivent les valeurs en temps réel. Si le décalage ne tient pas sur l’objet, les parties qui l’empêchent apparaissent en rouge, un message clignotant en explique la raison et donne le maximum ; en décochant le cadenas on arrondit quand même.' },
    { t: 'Arêtes et faces à la souris', d: 'Avec « Seulement les arêtes choisies » vous survolez une ligne (elle s’éclaire) ou une face (son contour s’éclaire, trous compris) et cliquez. Maj ajoute ou retire, Échap vide le choix. Cela marche aussi de l’extérieur et dans des groupes imbriqués.' },
    { t: 'Groupes et composants imbriqués', d: 'Si le groupe sélectionné en contient d’autres, « Toutes les arêtes » ne peut pas travailler dessus : passez la souris sur le groupe ou composant voulu, une boîte bleu clair transparente le montre, cliquez ou appuyez sur Entrée et seul celui-ci est arrondi.' },
    { t: 'Sélection de lignes', d: 'Ctrl + clic (Option sur Mac) ajoute ou retire seulement la ligne sous le curseur, même séparée des autres : vous choisissez ainsi des lignes séparées sans celles entre les deux. La case « Sélection de lignes » donne à l’arrondi et au chanfrein une manière rapide de choisir : vous passez sur les lignes et les faces, le clic choisit, Maj + clic ajoute ou retire. Avec Maj sur un segment éloigné du dernier choisi, le plugin choisit tous les segments entre les deux. L’arrondi ou le chanfrein ne s’applique qu’à ces lignes.' },
    { t: 'Le résultat', d: 'La copie arrondie est un nouveau groupe à côté de l’objet, qui reste masqué (ou est effacé, si vous le voulez). Vous pouvez activer la grille régulière sur les faces planes, avec la taille de cellule que vous choisissez.' }
  ],
  pros: ['Modifiable ensuite, original conservé', 'Arrondi et chanfrein avec quadrilatères', 'Quadrilatères réguliers aux diagonales masquées', 'Arêtes et faces choisies à la souris, même imbriquées', 'Le décalage est le rayon, jamais modifié', 'Aperçu en temps réel, un seul Ctrl+Z'],
  solves: [
    { p: 'Arrondir les arêtes à la main est long et donne des triangles désordonnés.', s: 'Une seule étape, avec des quadrilatères réguliers et des diagonales masquées.' },
    { p: 'Avec des groupes dans d’autres groupes, il est difficile d’arrondir une seule partie.', s: 'Vous choisissez à la souris le groupe, la ligne ou la face, à tout niveau.' }
  ],
  specs: [['Menu', 'Robo Tool › robo fillet 3d'], ['Barre d\'outils', '1 bouton'], ['Nécessite', 'SketchUp 2023 ou plus récent'], ['Langues', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_TOOLBARS.fr.fillet_3d = { 'fillet_3d.png': 'robo fillet 3d : arrondit ou chanfreine les arêtes' };

I18N_PLUGINS.es.fillet_3d = {
  tagline: 'Redondea o biseliza los bordes de grupos y componentes, con cuadriláteros listos para la subdivisión.',
  simple: 'Selecciona un grupo o componente y elige Redondeo o Bisel 45°: los bordes vivos se convierten en curvas suaves hechas de cuadriláteros. También puedes elegir con el ratón solo algunos bordes o caras, incluso dentro de objetos anidados.',
  intro: [
    'robo fillet 3d redondea o biseliza los bordes y las esquinas de grupos y componentes, al estilo de RoundCorner de Fredo6. El resultado está hecho de cuadriláteros regulares con las diagonales ocultas.',
    'Sirve cuando un sólido anguloso debe volverse suave: muebles, piezas mecánicas, objetos para modelar. Eliges el desplazamiento (que es el radio) y ves la vista previa en el modelo antes de aplicar.'
  ],
  main: [
    { t: 'Editable', d: 'Con Editable activado, el objeto redondeado y el original forman un solo grupo, con el original oculto e intacto dentro. Al seleccionarlo, sus valores vuelven a la ventana y Aplicar rehace el redondeo con las nuevas opciones. Volver al original quita el redondeo, Hacer normal conserva el resultado como grupo normal.' },
    { t: 'Dos modos', d: 'Redondeo (verde) de 2 a 30 segmentos, o Bisel 45° (violeta) con una sola tira plana. La casilla Selección de líneas permite elegir con el ratón las líneas a las que se aplican.' },
    { t: 'El desplazamiento es el radio', d: 'El plugin nunca lo modifica. Si el objeto no lo admite, no hace nada: las partes que lo impiden se dibujan en rojo y un mensaje parpadeante indica el desplazamiento máximo. El candado permite superar el límite.' },
    { t: 'Vista previa verde o violeta, y transparencia', d: 'Las líneas guía muestran dónde empieza el redondeo (verde) o el bisel (violeta) y siguen cada cambio, también al cambiar la selección. La casilla Transparencia muestra el modelo en X-ray para verlas también detrás del objeto.' },
    { t: 'Bordes elegidos con el ratón', d: 'Apunta a una línea o una cara y haz clic: también desde fuera, en cualquier nivel de grupos y componentes anidados. Con Mayús añades o quitas. Si el grupo contiene otros, eliges con el ratón el que redondear.' },
    { t: 'Cuadriláteros regulares', d: 'Cada cuadrilátero no plano se construye con la diagonal oculta, suave y alisada. Se gestionan caras con agujeros y esquinas cóncavas, y las uniones entre dos bordes son ingletas limpias.' },
    { t: 'Ventana clara, en cinco idiomas', d: 'Campos con las unidades y decimales de SketchUp, flechas arriba y abajo, un icono para cada opción, ayuda integrada y mensajes en el idioma de SketchUp. Tras Aplicar la ventana se cierra y un solo Ctrl+Z lo deshace todo.' },
    { t: 'Recuerda tus elecciones', d: 'Tras el primer uso la ventana se abre con todas las opciones que cambiaste la última vez, también la proyección Tri-Planar (World o Fit); solo los bordes elegidos con el ratón no se guardan.' }
  ],
  steps: ['Selecciona uno o más grupos o componentes y abre robo fillet 3d.', 'Elige Redondeo o Bisel 45°, escribe el desplazamiento y mira la vista previa (verde para el redondeo, violeta para el bisel).', 'Pulsa Aplicar: se crea el nuevo grupo redondeado, y un solo Ctrl+Z lo deshace todo.'],
  how: [
    { t: 'El problema que resuelve', d: 'En SketchUp los bordes de un sólido son vivos. Redondearlos a mano requiere muchos pasos y el resultado suele estar hecho de triángulos desordenados, difíciles de subdividir. robo fillet 3d lo hace en un solo paso y construye cuadriláteros regulares.' },
    { t: 'Paso 1 · Elige qué redondear', d: 'Selecciona los grupos o componentes: con «Todos los bordes» se redondea cada borde más agudo que el ángulo fijado (30° por defecto), también los huecos. Con «Solo los bordes elegidos» eliges líneas o caras con el ratón.' },
    { t: 'Paso 2 · Desplazamiento y segmentos', d: 'El desplazamiento es la distancia desde el borde donde empieza el redondeo: es el radio. Los segmentos dividen el arco en cuadriláteros (de 2 a 30, siempre par con la topología de cuadriláteros). El bisel usa una sola tira a 45°.' },
    { t: 'Paso 3 · Vista previa y bloqueo del desplazamiento', d: 'Las líneas guía (verdes o violeta) siguen los valores en tiempo real. Si el desplazamiento no cabe en el objeto, las partes que lo impiden aparecen en rojo, un mensaje parpadeante explica el motivo e indica el máximo; quitando la marca del candado se redondea igualmente.' },
    { t: 'Bordes y caras con el ratón', d: 'Con «Solo los bordes elegidos» pasas sobre una línea (se ilumina) o una cara (se ilumina su contorno, agujeros incluidos) y haces clic. Mayús añade o quita, Esc vacía la elección. Funciona también desde fuera y dentro de grupos anidados.' },
    { t: 'Grupos y componentes anidados', d: 'Si el grupo seleccionado contiene otros, «Todos los bordes» no puede trabajar con él: pasa el ratón sobre el grupo o componente que quieras, una caja azul claro transparente lo muestra, haz clic o pulsa Intro y se redondea solo ese.' },
    { t: 'Selección de líneas', d: 'Ctrl + clic (Option en Mac) añade o quita solo la línea bajo el cursor, también separada de las otras: así eliges líneas separadas sin las intermedias. La casilla «Selección de líneas» da al redondeo y al bisel una forma rápida de elegir: pasas sobre líneas y caras, el clic elige, Mayús + clic añade o quita. Con Mayús sobre un segmento lejano al último elegido, el plugin elige todos los segmentos intermedios. El redondeo o el bisel se aplica solo a esas líneas.' },
    { t: 'El resultado', d: 'La copia redondeada es un grupo nuevo junto al objeto, que queda oculto (o se borra, si quieres). Puedes activar la rejilla regular en las caras planas, con el tamaño de celda que elijas.' }
  ],
  pros: ['Editable después, original a salvo', 'Redondeo y bisel con cuadriláteros', 'Cuadriláteros regulares con diagonales ocultas', 'Bordes y caras elegidos con el ratón, incluso anidados', 'El desplazamiento es el radio, nunca modificado', 'Vista previa en tiempo real, un solo Ctrl+Z'],
  solves: [
    { p: 'Redondear bordes a mano es lento y da triángulos desordenados.', s: 'Un solo paso, con cuadriláteros regulares y diagonales ocultas.' },
    { p: 'Con grupos dentro de otros grupos es difícil redondear solo una parte.', s: 'Eliges con el ratón el grupo, la línea o la cara, en cualquier nivel.' }
  ],
  specs: [['Menú', 'Robo Tool › robo fillet 3d'], ['Barra de herramientas', '1 botón'], ['Requiere', 'SketchUp 2023 o posterior'], ['Idiomas', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_TOOLBARS.es.fillet_3d = { 'fillet_3d.png': 'robo fillet 3d: redondea o biseliza los bordes' };
I18N_PLUGINS.en.doctor = {
tagline: 'Checks that groups and components are solid, shows where the holes and errors are and repairs them with quads.',
simple: 'Select a group or component: robo doctor tells you whether it is solid (closed, without holes, with the faces pointing outward) and draws in the model, in different colours, the points to fix. Then you close the holes one by one or all together.',
intro: [
  'robo doctor checks groups and components, nested ones too, with a simple question: is the object a solid? If it is not, it shows you where and why, and helps you repair it.',
      'It is useful before 3D printing, exporting or subdividing a model: a solid with holes, flipped faces or extra lines gives trouble to almost every program. The plugin changes nothing until you decide.'
],
main: [
    { t: 'Solid check', d: 'For every object it says whether it is Solid, Open or Empty (a container of other groups) and lists the errors found: open edges, more than two faces on an edge, mixed normals, almost coincident vertices, stray lines, inward normals.' },
    { t: 'Errors in their colours', d: 'The errors appear in the model by themselves as soon as you choose the object: red for the holes, orange for the ones that need triangles, violet, green, blue, yellow and brown for the others. The lines show through the object, and the rest of the model is hidden while you look at the errors.' },
    { t: 'List of errors, with the lens', d: 'Make solid opens the window with all the errors, changing nothing. Every row has the lens to zoom and a click draws it in red in the model; Solve closes a hole and the buttons at the bottom close all the red ones, all the orange ones or everything.' },
    { t: 'Suggestions, as the solid tools do', d: 'The errors that are not holes (edges with more than two faces, open edges that do not close a hole, turned normals, stray lines) have the light bulb: their Solve removes inner or sticking-out faces, joins near ends, turns faces or erases lines. They are suggestions because they may change the drawing; Solve all tries these too.' },
    { t: 'List of solids and non-solids', d: 'A button opens the list of all the objects checked, nested ones too: a click shows the object alone and zoomed, Analyze checks only that one.' },
    { t: 'Quads first', d: 'Holes close with flat quads, one single face each. Triangles, which can flatten or deform the object where the surface is curved, are used only when you decide, and you can go back with Undo or Ctrl+Z.' },
    { t: 'Cleaning useless lines', d: 'It joins coplanar faces, also only through hidden or soft lines, removes useless triangles and diagonals without opening holes and erases stray lines. The colours of the faces are respected, unless you choose to ignore them.' },
    { t: 'A clear window, in five languages', d: 'Buttons always visible at the bottom, built-in help with a topic for every subject, language choice with the globe and options that are remembered. Every operation can be undone with Ctrl+Z.' }
],
steps: ['Select a group or component (or pick the nested one with the mouse) and open robo doctor.', 'Look at the state, the errors in colour in the model and, if you like, the list of the objects; then press Make solid to open the list of the errors.', 'Close the holes and apply the suggestions with Solve, or use Close quads, Close triangles or Solve all; go back with Undo if needed.'],
how: [
    { t: 'The problem it solves', d: 'In SketchUp it is easy to make objects that look closed but are not: a small hole, a flipped face, two almost equal points. Finding them by eye takes long, and closing them by hand often makes untidy triangles. robo doctor looks for them and closes them with quads.' },
    { t: 'Step 1 · Choose the object', d: 'Select a group or component, or use “Choose a group or component (nested too)”: as you move the mouse a light blue box shows the object, the click opens the groups down to it. Nested objects are checked together.' },
    { t: 'The list of the objects', d: 'The List of solids and non-solids button shows one row for each object, with Solid, Open or Empty. Click on the row: the object stays alone in the model, with its light blue box, and the view zooms to it; another click goes back to all. Analyze selects only that object and checks it and the ones inside it.' },
    { t: 'Step 2 · Read the errors', d: 'Every kind of error has a colour and a box to show or hide it: open edges (red), more than two faces (violet), mixed normals (green), near vertices (blue), stray lines (yellow), inward normals (brown).' },
    { t: 'Step 3 · Make solid', d: 'It opens the holes and errors window: every row has the lens to go there and a click draws it in red. Every hole has the Solve button and the colour that tells how it will close. A hole opened by one single missing line closes by joining the two ends.' },
    { t: 'Red and orange', d: 'A red hole closes with flat quads. An orange one has a border that is not on a plane (rounded corners, curved surfaces): triangles are needed, and they are used only when you ask.' },
    { t: 'The suggestions (light bulb)', d: 'For the errors that are not holes the Solve button is dashed and has the light bulb: it removes one at a time the inner or sticking-out faces that give an edge more than two faces, joins the near ends of open edges (within the limit of Closing holes), turns faces, erases stray lines. They may change the drawing: look at the result and use Ctrl+Z if you do not like it.' },
    { t: 'Solve all', d: 'It closes all the holes and tries all the suggestions too: it joins near vertices, turns faces, removes inner or sticking-out faces and erases stray lines, then does the same cleaning as the Clean button. Close quads closes only the red ones, Close triangles only the orange ones.' },
    { t: 'Undo and Close', d: 'The green button with the arrow undoes the last operation, like Ctrl+Z, and more clicks go further back. Close leaves the window and does nothing.' }
],
pros: ['Solid check with errors in colour', 'Holes closed with flat quads', 'Triangles only when you decide', 'Suggestions for the errors that are not holes', 'Object list with isolated view', 'Help and interface in five languages'],
solves: [
  { p: 'An object looks closed but is not, and you cannot tell where.', s: 'The errors show in the model in their colour, also through the object.' },
  { p: 'Closing holes by hand makes messy triangles.', s: 'The plugin builds flat quads and leaves the choice of triangles to you.' },
  { p: 'Some errors are not holes and you do not know how to fix them.', s: 'The suggestions with the light bulb try to fix them, and Ctrl+Z goes back.' }
],
specs: [['Menu', 'Robo Tool › robo doctor'], ['Toolbar', '1 button'], ['Requires', 'SketchUp 2023 or later'], ['Undo', 'Every closing is one operation: Ctrl+Z or the Undo button'], ['Languages', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_TOOLBARS.en.doctor = { 'doctor.png': 'robo doctor: check and repair solids' };
I18N_PLUGINS.de.doctor = {
tagline: 'Prüft, ob Gruppen und Komponenten solide sind, zeigt, wo Löcher und Fehler sind, und repariert sie mit Vierecken.',
simple: 'Wähle eine Gruppe oder Komponente: robo doctor sagt dir, ob sie solide ist (geschlossen, ohne Löcher, mit nach außen gerichteten Flächen), und zeichnet die zu korrigierenden Stellen in verschiedenen Farben ins Modell. Dann schließt du die Löcher einzeln oder alle zusammen.',
intro: [
  'robo doctor prüft Gruppen und Komponenten, auch verschachtelte, mit einer einfachen Frage: Ist das Objekt ein Volumenkörper? Wenn nicht, zeigt es dir wo und warum und hilft bei der Reparatur.',
      'Das ist nützlich vor dem 3D-Druck, Export oder Unterteilen eines Modells: Ein Körper mit Löchern, gewendeten Flächen oder überflüssigen Linien macht fast jedem Programm Probleme. Das Plugin ändert nichts, bis du es entscheidest.'
],
main: [
    { t: 'Prüfung auf Volumenkörper', d: 'Für jedes Objekt sagt es, ob es Solide, Offen oder Leer ist (ein Behälter für andere Gruppen), und listet die gefundenen Fehler: offene Kanten, mehr als zwei Flächen an einer Kante, widersprüchliche Normalen, fast zusammenfallende Punkte, lose Linien, Normalen nach innen.' },
    { t: 'Fehler in ihren Farben', d: 'Die Fehler erscheinen im Modell von selbst, sobald du das Objekt wählst: Rot für Löcher, Orange für solche, die Dreiecke brauchen, Violett, Grün, Blau, Gelb und Braun für die übrigen. Die Linien sind auch durch das Objekt zu sehen, und der Rest des Modells wird ausgeblendet, solange du die Fehler ansiehst.' },
    { t: 'Fehlerliste mit Lupe', d: 'Solide machen öffnet das Fenster mit allen Fehlern, ohne etwas zu ändern. Jede Zeile hat die Lupe zum Zoomen, und ein Klick zeichnet sie rot im Modell; Lösen schließt ein Loch, und die Schaltflächen unten schließen alle roten, alle orangen oder alles.' },
    { t: 'Vorschläge wie bei den Volumenkörper-Werkzeugen', d: 'Fehler, die keine Löcher sind (Kanten mit mehr als zwei Flächen, offene Kanten, die kein Loch schließen, gedrehte Normalen, lose Linien), haben die Glühbirne: ihr Lösen entfernt innere oder abstehende Flächen, verbindet nahe Enden, wendet Flächen oder löscht Linien. Es sind Vorschläge, weil sie die Zeichnung ändern können; Alle lösen versucht auch diese.' },
    { t: 'Liste solider und nicht solider Objekte', d: 'Eine Schaltfläche öffnet die Liste aller geprüften Objekte, auch verschachtelter: ein Klick zeigt das Objekt allein und vergrößert, Analysieren prüft nur dieses.' },
    { t: 'Zuerst Vierecke', d: 'Löcher schließen sich mit ebenen Vierecken, je eine einzige Fläche. Dreiecke, die das Objekt bei gekrümmter Fläche abflachen oder verformen können, werden nur auf deinen Wunsch benutzt, und mit Rückgängig oder Strg+Z kommst du zurück.' },
    { t: 'Unnötige Linien bereinigen', d: 'Verbindet ebene Flächen, auch nur über versteckte oder weiche Linien, entfernt unnötige Dreiecke und Diagonalen, ohne Löcher zu öffnen, und löscht lose Linien. Die Farben der Flächen werden beachtet, außer du entscheidest, sie zu ignorieren.' },
    { t: 'Klares Fenster, in fünf Sprachen', d: 'Immer sichtbare Schaltflächen unten, eingebaute Hilfe mit einem Thema für jedes Thema, Sprachwahl mit dem Globus und gespeicherte Optionen. Jeder Vorgang lässt sich mit Strg+Z rückgängig machen.' }
],
steps: ['Wähle eine Gruppe oder Komponente (oder die verschachtelte mit der Maus) und öffne robo doctor.', 'Sieh dir den Status, die farbigen Fehler im Modell und bei Bedarf die Objektliste an; drücke dann Solide machen, um die Fehlerliste zu öffnen.', 'Schließe die Löcher und wende die Vorschläge mit Lösen an, oder nutze Vierecke schließen, Dreiecke schließen oder Alle lösen; mit Rückgängig gehst du zurück.'],
how: [
    { t: 'Das Problem, das es löst', d: 'In SketchUp entstehen leicht Objekte, die geschlossen aussehen, es aber nicht sind: ein kleines Loch, eine gewendete Fläche, zwei fast gleiche Punkte. Sie von Auge zu finden dauert, und sie von Hand zu schließen erzeugt oft unordentliche Dreiecke. robo doctor sucht sie für dich und schließt sie mit Vierecken.' },
    { t: 'Schritt 1 · Objekt wählen', d: 'Wähle eine Gruppe oder Komponente oder nutze „Gruppe oder Komponente wählen (auch verschachtelt)“: Beim Bewegen der Maus zeigt ein hellblauer Kasten das Objekt, der Klick öffnet die Gruppen bis dorthin. Verschachtelte Objekte werden zusammen geprüft.' },
    { t: 'Die Objektliste', d: 'Die Schaltfläche Liste solider und nicht solider Objekte zeigt eine Zeile pro Objekt, mit Solide, Offen oder Leer. Klick auf die Zeile: das Objekt bleibt allein im Modell, mit seiner hellblauen Box, und die Ansicht zoomt darauf; ein weiterer Klick zeigt wieder alle. Analysieren wählt nur dieses Objekt und prüft es und die darin.' },
    { t: 'Schritt 2 · Fehler lesen', d: 'Jede Fehlerart hat eine Farbe und ein Kästchen zum Zeigen oder Ausblenden: offene Kanten (Rot), mehr als zwei Flächen (Violett), widersprüchliche Normalen (Grün), nahe Punkte (Blau), lose Linien (Gelb), Normalen nach innen (Braun).' },
    { t: 'Schritt 3 · Solide machen', d: 'Öffnet das Fenster Löcher und Fehler: jede Zeile hat die Lupe, um hinzugehen, und ein Klick zeichnet sie rot. Jedes Loch hat die Schaltfläche Lösen und die Farbe, die sagt, wie es sich schließen wird. Ein Loch, dem nur eine Linie fehlt, schließt sich, indem die beiden Enden verbunden werden.' },
    { t: 'Rot und Orange', d: 'Ein rotes Loch schließt sich mit ebenen Vierecken. Ein oranges hat einen Rand, der nicht in einer Ebene liegt (gerundete Ecken, gekrümmte Flächen): Dafür braucht man Dreiecke, die nur auf deinen Wunsch benutzt werden.' },
    { t: 'Die Vorschläge (Glühbirne)', d: 'Bei Fehlern, die keine Löcher sind, ist die Schaltfläche Lösen gestrichelt und hat die Glühbirne: sie entfernt nacheinander innere oder abstehende Flächen, die einer Kante mehr als zwei Flächen geben, verbindet nahe Enden offener Kanten (innerhalb der Grenze von Löcher schließen), wendet Flächen und löscht lose Linien. Das kann die Zeichnung ändern: sieh dir das Ergebnis an und nutze Strg+Z, wenn es dir nicht gefällt.' },
    { t: 'Alle lösen', d: 'Schließt alle Löcher und versucht auch alle Vorschläge: verbindet nahe Punkte, wendet Flächen, entfernt innere oder abstehende Flächen und löscht lose Linien, dann folgt dieselbe Bereinigung wie bei Bereinigen. Vierecke schließen schließt nur die roten, Dreiecke schließen nur die orangen.' },
    { t: 'Rückgängig und Schließen', d: 'Die grüne Schaltfläche mit dem Pfeil macht den letzten Vorgang rückgängig, wie Strg+Z, weitere Klicks gehen weiter zurück. Schließen verlässt das Fenster, ohne etwas zu tun.' }
],
pros: ['Volumenkörper-Prüfung mit farbigen Fehlern', 'Löcher mit ebenen Vierecken geschlossen', 'Dreiecke nur, wenn du es willst', 'Vorschläge für Fehler, die keine Löcher sind', 'Objektliste mit isolierter Ansicht', 'Hilfe und Oberfläche in fünf Sprachen'],
solves: [
  { p: 'Ein Objekt sieht geschlossen aus, ist es aber nicht, und man sieht nicht wo.', s: 'Die Fehler erscheinen im Modell in ihrer Farbe, auch durch das Objekt hindurch.' },
  { p: 'Löcher von Hand zu schließen ergibt unordentliche Dreiecke.', s: 'Das Plugin baut ebene Vierecke und überlässt dir die Wahl der Dreiecke.' },
  { p: 'Manche Fehler sind keine Löcher, und man weiß nicht, wie man sie korrigiert.', s: 'Die Vorschläge mit der Glühbirne versuchen sie zu korrigieren, und Strg+Z geht zurück.' }
],
specs: [['Menü', 'Robo Tool › robo doctor'], ['Werkzeugleiste', '1 Schaltfläche'], ['Erfordert', 'SketchUp 2023 oder neuer'], ['Rückgängig', 'Jedes Schließen ist ein Vorgang: Strg+Z oder die Schaltfläche Rückgängig'], ['Sprachen', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_TOOLBARS.de.doctor = { 'doctor.png': 'robo doctor: Volumenkörper prüfen und reparieren' };
I18N_PLUGINS.fr.doctor = {
tagline: 'Vérifie que les groupes et composants sont solides, montre où sont les trous et les erreurs et les répare avec des quadrilatères.',
simple: 'Sélectionnez un groupe ou un composant : robo doctor vous dit s’il est solide (fermé, sans trous, avec les faces tournées vers l’extérieur) et dessine dans le modèle, en couleurs différentes, les points à corriger. Ensuite vous fermez les trous un par un ou tous ensemble.',
intro: [
  'robo doctor contrôle les groupes et composants, même imbriqués, avec une question simple : l’objet est-il un solide ? Sinon, il vous montre où et pourquoi, et vous aide à le réparer.',
      'C’est utile avant d’imprimer en 3D, d’exporter ou de subdiviser un modèle : un solide avec des trous, des faces retournées ou des lignes en trop pose problème à presque tous les programmes. Le plugin ne change rien tant que vous ne décidez pas.'
],
main: [
    { t: 'Contrôle du solide', d: 'Pour chaque objet il indique s’il est Solide, Ouvert ou Vide (un conteneur d’autres groupes) et liste les erreurs trouvées : arêtes ouvertes, plus de deux faces sur une arête, normales incohérentes, sommets presque confondus, lignes isolées, normales vers l’intérieur.' },
    { t: 'Erreurs dans leurs couleurs', d: 'Les erreurs apparaissent d’elles-mêmes dans le modèle dès que vous choisissez l’objet : rouge pour les trous, orange pour ceux qui demandent des triangles, violet, vert, bleu, jaune et marron pour les autres. Les lignes se voient aussi à travers l’objet, et le reste du modèle est masqué pendant que vous regardez les erreurs.' },
    { t: 'Liste des erreurs, avec la loupe', d: 'Rendre solide ouvre la fenêtre avec toutes les erreurs, sans rien changer. Chaque ligne a la loupe pour zoomer et un clic la dessine en rouge dans le modèle ; Résoudre ferme un trou et les boutons en bas ferment tous les rouges, tous les orange ou tout.' },
    { t: 'Suggestions, comme les outils de solides', d: 'Les erreurs qui ne sont pas des trous (arêtes avec plus de deux faces, arêtes ouvertes qui ne ferment pas un trou, normales retournées, lignes isolées) ont l’ampoule : leur Résoudre enlève les faces internes ou saillantes, joint les extrémités proches, retourne les faces ou efface les lignes. Ce sont des suggestions car elles peuvent changer le dessin ; Tout résoudre les essaie aussi.' },
    { t: 'Liste des solides et non solides', d: 'Un bouton ouvre la liste de tous les objets contrôlés, même imbriqués : un clic montre l’objet seul et agrandi, Analyser contrôle seulement celui-là.' },
    { t: 'D’abord les quadrilatères', d: 'Les trous se ferment avec des quadrilatères plans, une seule face chacun. Les triangles, qui peuvent aplatir ou déformer l’objet là où la surface est courbe, ne sont utilisés que si vous le décidez, et vous pouvez revenir avec Annuler ou Ctrl+Z.' },
    { t: 'Nettoyage des lignes inutiles', d: 'Fusionne les faces coplanaires, même seulement à travers les lignes masquées ou adoucies, retire les triangles et diagonales inutiles sans ouvrir de trous et efface les lignes isolées. Les couleurs des faces sont respectées, sauf si vous choisissez de les ignorer.' },
    { t: 'Fenêtre claire, en cinq langues', d: 'Boutons toujours visibles en bas, aide intégrée avec un sujet pour chaque thème, choix de la langue avec le globe et options mémorisées. Chaque opération s’annule avec Ctrl+Z.' }
],
steps: ['Sélectionnez un groupe ou un composant (ou choisissez l’imbriqué à la souris) et ouvrez robo doctor.', 'Regardez l’état, les erreurs en couleur dans le modèle et, si vous voulez, la liste des objets ; puis appuyez sur Rendre solide pour ouvrir la liste des erreurs.', 'Fermez les trous et appliquez les suggestions avec Résoudre, ou utilisez Fermer quads, Fermer triangles ou Tout résoudre ; revenez avec Annuler si besoin.'],
how: [
    { t: 'Le problème résolu', d: 'Dans SketchUp il est facile de créer des objets qui semblent fermés mais ne le sont pas : un petit trou, une face retournée, deux points presque égaux. Les trouver à l’œil prend du temps, et les fermer à la main crée souvent des triangles en désordre. robo doctor les cherche pour vous et les ferme avec des quadrilatères.' },
    { t: 'Étape 1 · Choisir l’objet', d: 'Sélectionnez un groupe ou composant, ou utilisez « Choisir un groupe ou composant (même imbriqué) » : en passant la souris, une boîte bleu clair montre l’objet, le clic ouvre les groupes jusqu’à lui. Les objets imbriqués sont contrôlés ensemble.' },
    { t: 'La liste des objets', d: 'Le bouton Liste des solides et non solides montre une ligne par objet, avec Solide, Ouvert ou Vide. Clic sur la ligne : l’objet reste seul dans le modèle, avec sa boîte bleu clair, et la vue l’agrandit ; un autre clic revient à tous. Analyser sélectionne seulement cet objet et le contrôle avec ceux qu’il contient.' },
    { t: 'Étape 2 · Lire les erreurs', d: 'Chaque type d’erreur a une couleur et une case pour l’afficher ou le masquer : arêtes ouvertes (rouge), plus de deux faces (violet), normales incohérentes (vert), sommets proches (bleu), lignes isolées (jaune), normales vers l’intérieur (marron).' },
    { t: 'Étape 3 · Rendre solide', d: 'Ouvre la fenêtre trous et erreurs : chaque ligne a la loupe pour y aller et un clic la dessine en rouge. Chaque trou a le bouton Résoudre et la couleur qui dit comment il se fermera. Un trou ouvert par une seule ligne manquante se ferme en joignant les deux extrémités.' },
    { t: 'Rouges et orange', d: 'Un trou rouge se ferme avec des quadrilatères plans. Un orange a un bord qui n’est pas dans un plan (angles arrondis, surfaces courbes) : il faut des triangles, utilisés seulement quand vous le demandez.' },
    { t: 'Les suggestions (ampoule)', d: 'Pour les erreurs qui ne sont pas des trous le bouton Résoudre est en pointillé et porte l’ampoule : il enlève une à une les faces internes ou saillantes qui donnent à une arête plus de deux faces, joint les extrémités proches des arêtes ouvertes (dans la limite de Fermeture des trous), retourne les faces, efface les lignes isolées. Cela peut changer le dessin : regardez le résultat et utilisez Ctrl+Z s’il ne vous plaît pas.' },
    { t: 'Tout résoudre', d: 'Ferme tous les trous et essaie aussi toutes les suggestions : joint les sommets proches, retourne les faces, enlève les faces internes ou saillantes et efface les lignes isolées, puis fait le même nettoyage que le bouton Nettoyer. Fermer quads ferme seulement les rouges, Fermer triangles seulement les orange.' },
    { t: 'Annuler et Fermer', d: 'Le bouton vert avec la flèche annule la dernière opération, comme Ctrl+Z, et plusieurs clics reviennent plus loin. Fermer quitte la fenêtre sans rien faire.' }
],
pros: ['Contrôle du solide avec erreurs en couleur', 'Trous fermés avec des quadrilatères plans', 'Triangles seulement quand vous le décidez', 'Suggestions pour les erreurs qui ne sont pas des trous', 'Liste des objets avec vue isolée', 'Aide et interface en cinq langues'],
solves: [
  { p: 'Un objet semble fermé mais ne l’est pas, et on ne voit pas où.', s: 'Les erreurs apparaissent dans le modèle dans leur couleur, même à travers l’objet.' },
  { p: 'Fermer les trous à la main crée des triangles désordonnés.', s: 'Le plugin construit des quadrilatères plans et vous laisse le choix des triangles.' },
  { p: 'Certaines erreurs ne sont pas des trous et on ne sait pas les corriger.', s: 'Les suggestions avec l’ampoule essaient de les corriger, et Ctrl+Z revient en arrière.' }
],
specs: [['Menu', 'Robo Tool › robo doctor'], ['Barre d’outils', '1 bouton'], ['Requiert', 'SketchUp 2023 ou ultérieur'], ['Annulation', 'Chaque fermeture est une opération : Ctrl+Z ou le bouton Annuler'], ['Langues', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_TOOLBARS.fr.doctor = { 'doctor.png': 'robo doctor : contrôle et répare les solides' };
I18N_PLUGINS.es.doctor = {
tagline: 'Comprueba si los grupos y componentes son sólidos, muestra dónde están los agujeros y errores y los repara con cuadriláteros.',
simple: 'Selecciona un grupo o componente: robo doctor te dice si es sólido (cerrado, sin agujeros, con las caras hacia fuera) y dibuja en el modelo, con colores distintos, los puntos por corregir. Luego cierras los agujeros uno a uno o todos juntos.',
intro: [
  'robo doctor revisa grupos y componentes, también anidados, con una pregunta sencilla: ¿el objeto es un sólido? Si no lo es, te muestra dónde y por qué, y te ayuda a repararlo.',
      'Sirve antes de imprimir en 3D, exportar o subdividir un modelo: un sólido con agujeros, caras giradas o líneas de más da problemas a casi todos los programas. El plugin no cambia nada hasta que tú lo decides.'
],
main: [
    { t: 'Comprobación del sólido', d: 'Para cada objeto dice si es Sólido, Abierto o Vacío (un contenedor de otros grupos) y lista los errores encontrados: aristas abiertas, más de dos caras en una arista, normales incoherentes, vértices casi coincidentes, líneas sueltas, normales hacia dentro.' },
    { t: 'Errores con sus colores', d: 'Los errores aparecen en el modelo solos en cuanto eliges el objeto: rojo para los agujeros, naranja para los que necesitan triángulos, violeta, verde, azul, amarillo y marrón para los demás. Las líneas se ven también a través del objeto, y el resto del modelo se oculta mientras miras los errores.' },
    { t: 'Lista de errores, con la lupa', d: 'Hacer sólido abre la ventana con todos los errores, sin cambiar nada. Cada fila tiene la lupa para el zoom y un clic la dibuja en rojo en el modelo; Resolver cierra un agujero y los botones de abajo cierran todos los rojos, todos los naranjas o todo.' },
    { t: 'Sugerencias, como las herramientas de sólidos', d: 'Los errores que no son agujeros (aristas con más de dos caras, aristas abiertas que no cierran un agujero, normales giradas, líneas sueltas) tienen la bombilla: su Resolver quita caras internas o salientes, une extremos cercanos, gira caras o borra líneas. Son sugerencias porque pueden cambiar el dibujo; Resolver todos también las intenta.' },
    { t: 'Lista de sólidos y no sólidos', d: 'Un botón abre la lista de todos los objetos comprobados, también anidados: un clic muestra el objeto solo y ampliado, Analizar comprueba solo ese.' },
    { t: 'Primero los cuadriláteros', d: 'Los agujeros se cierran con cuadriláteros planos, una sola cara cada uno. Los triángulos, que pueden aplanar o deformar el objeto donde la superficie es curva, se usan solo cuando tú lo decides, y puedes volver con Deshacer o Ctrl+Z.' },
    { t: 'Limpieza de líneas inútiles', d: 'Une caras coplanares, también solo a través de líneas ocultas o suaves, quita triángulos y diagonales inútiles sin abrir agujeros y borra las líneas sueltas. Se respetan los colores de las caras, salvo que elijas ignorarlos.' },
    { t: 'Ventana clara, en cinco idiomas', d: 'Botones siempre visibles abajo, ayuda integrada con un tema para cada asunto, elección del idioma con el globo y opciones que se recuerdan. Toda operación se deshace con Ctrl+Z.' }
],
steps: ['Selecciona un grupo o componente (o elige el anidado con el ratón) y abre robo doctor.', 'Mira el estado, los errores en color en el modelo y, si quieres, la lista de objetos; luego pulsa Hacer sólido para abrir la lista de errores.', 'Cierra los agujeros y aplica las sugerencias con Resolver, o usa Cerrar cuadriláteros, Cerrar triángulos o Resolver todos; vuelve atrás con Deshacer si hace falta.'],
how: [
    { t: 'El problema que resuelve', d: 'En SketchUp es fácil crear objetos que parecen cerrados pero no lo son: un agujero pequeño, una cara girada, dos puntos casi iguales. Encontrarlos a ojo lleva tiempo, y cerrarlos a mano suele dar triángulos desordenados. robo doctor los busca por ti y los cierra con cuadriláteros.' },
    { t: 'Paso 1 · Elige el objeto', d: 'Selecciona un grupo o componente, o usa «Elegir un grupo o componente (también anidado)»: al pasar el ratón una caja azul clara muestra el objeto, el clic abre los grupos hasta él. Los objetos anidados se revisan juntos.' },
    { t: 'La lista de objetos', d: 'El botón Lista de sólidos y no sólidos muestra una fila por objeto, con Sólido, Abierto o Vacío. Clic en la fila: el objeto queda solo en el modelo, con su caja azul claro, y la vista lo amplía; otro clic vuelve a todos. Analizar selecciona solo ese objeto y lo comprueba junto con los que contiene.' },
    { t: 'Paso 2 · Lee los errores', d: 'Cada tipo de error tiene un color y una casilla para mostrarlo u ocultarlo: aristas abiertas (rojo), más de dos caras (violeta), normales incoherentes (verde), vértices cercanos (azul), líneas sueltas (amarillo), normales hacia dentro (marrón).' },
    { t: 'Paso 3 · Hacer sólido', d: 'Abre la ventana agujeros y errores: cada fila tiene la lupa para ir allí y un clic la dibuja en rojo. Cada agujero tiene el botón Resolver y el color que dice cómo se cerrará. Un agujero abierto por una sola línea que falta se cierra uniendo los dos extremos.' },
    { t: 'Rojos y naranjas', d: 'Un agujero rojo se cierra con cuadriláteros planos. Uno naranja tiene el borde fuera de un plano (esquinas redondeadas, superficies curvas): hacen falta triángulos, que se usan solo cuando lo pides.' },
    { t: 'Las sugerencias (bombilla)', d: 'Para los errores que no son agujeros el botón Resolver es discontinuo y tiene la bombilla: quita una a una las caras internas o salientes que dan a una arista más de dos caras, une los extremos cercanos de las aristas abiertas (dentro del límite de Cierre de agujeros), gira caras, borra líneas sueltas. Pueden cambiar el dibujo: mira el resultado y usa Ctrl+Z si no te gusta.' },
    { t: 'Resolver todos', d: 'Cierra todos los agujeros y prueba también todas las sugerencias: une vértices cercanos, gira caras, quita caras internas o salientes y borra líneas sueltas, luego hace la misma limpieza que el botón Limpiar. Cerrar cuadriláteros cierra solo los rojos, Cerrar triángulos solo los naranjas.' },
    { t: 'Deshacer y Cerrar', d: 'El botón verde con la flecha deshace la última operación, como Ctrl+Z, y más clics vuelven más atrás. Cerrar sale de la ventana sin hacer nada.' }
],
pros: ['Comprobación del sólido con errores en color', 'Agujeros cerrados con cuadriláteros planos', 'Triángulos solo cuando lo decides tú', 'Sugerencias para los errores que no son agujeros', 'Lista de objetos con vista aislada', 'Ayuda e interfaz en cinco idiomas'],
solves: [
  { p: 'Un objeto parece cerrado pero no lo está, y no se ve dónde.', s: 'Los errores aparecen en el modelo con su color, también a través del objeto.' },
  { p: 'Cerrar agujeros a mano crea triángulos desordenados.', s: 'El plugin construye cuadriláteros planos y te deja a ti la elección de los triángulos.' },
  { p: 'Algunos errores no son agujeros y no se sabe cómo corregirlos.', s: 'Las sugerencias con la bombilla intentan corregirlos, y Ctrl+Z vuelve atrás.' }
],
specs: [['Menú', 'Robo Tool › robo doctor'], ['Barra de herramientas', '1 botón'], ['Requiere', 'SketchUp 2023 o posterior'], ['Deshacer', 'Cada cierre es una operación: Ctrl+Z o el botón Deshacer'], ['Idiomas', 'Italiano, English, Deutsch, Français, Español']]
};
I18N_TOOLBARS.es.doctor = { 'doctor.png': 'robo doctor: comprueba y repara los sólidos' };

/* ================================================================== IMPORTER */
I18N_PLUGINS.en.importer = {
tagline: 'Imports STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF and PLY files and DXF and DWG drawings (2D and 3D) into SketchUp, with a preview, and lets you place them where you want.',
simple: 'Choose a STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY, DXF or DWG file, check the preview, set resolution, unit and orientation and press Import: the model hangs on the cursor, as when you insert a SKP file.',
intro: [
  'robo importer brings into SketchUp the models of other programs: STEP (.stp, .step), IGES (.igs, .iges), 3ds Max (.max), SolidWorks (.sldprt), FBX, glTF (.gltf, .glb), OBJ, 3MF, PLY and AutoCAD DXF and DWG drawings, in 2D and 3D. You can see a preview in a window before importing (eye button). The reading is done by an engine that runs on your computer (OpenCascade for STEP and IGES, Assimp for FBX, glTF, OBJ, 3MF and PLY, a reader of its own for .max and .sldprt); DXF files are read by the plugin itself and DWG files go first through the free ODA File Converter: no file goes to the internet.',
  'The model arrives as a component named after the file, with the groups of the assembly and the colors of the file. It is built in one undoable step and you place it with the mouse.'
],
main: [
    { t: 'STEP and IGES with OpenCascade', d: 'It reads .stp, .step, .igs and .iges with the OpenCascade engine (an external program written in Rust). IGES keeps less information than STEP: names and assemblies are often lost.' },
    { t: '3ds Max files (.max)', d: 'It also reads .max files without 3ds Max: Editable Mesh and Editable Poly objects with names, groups and positions. Modifiers, splines, lights and cameras are not imported; of V-Ray, Corona and Standard materials it reads the diffuse colour and the first image, and a Multi/Sub-Object gives each sub-material its colour according to the faces: with the Materials menu choose None, Colours or Textures (UV), the images found in the folder of the .max file with their mapping.' },
    { t: 'SolidWorks files (.sldprt)', d: 'It also reads .sldprt files (SolidWorks 2015 or later) without SolidWorks: the display mesh saved in the file is imported, in millimeters.' },
    { t: 'FBX, glTF, OBJ, 3MF and PLY', d: 'With the free Assimp library: the meshes of the nodes with names and positions, the colours of the materials and, with Textures (UV), the images (also the ones inside FBX and GLB files, and those of the .mtl of OBJ files); repeated meshes become components. Each format has its own options: the unit written in the file (FBX, 3MF) or of the format (glTF: metres) or chosen by you (OBJ, PLY), the axes of the file turned to SketchUp’s Z up, the vertex colours of PLY scans. Point clouds and Draco-compressed glTF files are not imported.' },
    { t: 'DXF and DWG drawings, 2D and 3D', d: 'Lines, polylines, arcs, circles, ellipses, splines, texts, dimensions and leaders; blocks as components and layers as tags. In 3D: 3D faces, ACIS solids (3DSOLID, REGION, surfaces) and meshes (MESH) become faces, with the colours of the drawing. DWG files need ODA File Converter (free, from opendesign.com), which the plugin runs hidden. The drawing arrives in the unit of the file, which you can change among the units of SketchUp\'s system; polylines are built all together, so drawings with tens of thousands of them arrive in a few seconds.' },
    { t: 'Assemblies and colors', d: 'Assemblies become groups inside groups, with the names of the file; colors become materials named “STEP RRGGBB”. Repeated parts are numbered.' },
    { t: 'Resolution of your choice', d: 'The red Detail button shows the resolution in use (Draft, Normal, High…) and opens the Resolution window, even with no file: a slider with the arrows of Draft, Normal and High, a field with the value and its unit (tolerance for STEP and IGES, triangles for the mesh formats, segments per circle for DXF and DWG) and below the expected faces, lines, memory and import time, explaining which values are estimates.' },
    { t: 'Clean surfaces', d: 'The triangulation edges between flat faces are hidden, and curved surfaces are smoothed up to the angle you choose.' },
    { t: 'Bar in the drawing, with symbols', d: 'The menu is a fixed bar at the top left of the view, with the areas File, Detail, Orientation, Options and Actions. The symbols: folder to choose the file, eye for the preview, arrow pointing down to import, X to close, ? for Help and globe for the language. Numbers (soften, scale) are typed right in the field.' },
    { t: 'Preview window and Help in five languages', d: 'The eye opens a window with the preview that you can rotate, zoom and pan; under the bar a strip shows the progress. Italian, English, German, French and Spanish, with the globe to change language.' }
],
steps: ['Open robo importer from the Robo Tool menu or the toolbar.', 'Press the folder in the bar and choose the file: press the eye to see the preview in a window. Adjust detail, orientation and options.', 'Press the arrow pointing down (Import) and click in the drawing where you want to place the model.'],
how: [
    { t: 'Before you start', d: 'The plugin needs the external engine (robo_stp_engine, with OpenCascade): it does not work without it. The installer copies it together with the plugin.' },
    { t: 'Step 1 · Choose the file', d: 'Press the folder symbol (or the box with the name) and choose a .stp, .step, .igs, .iges, .max, .sldprt, .fbx, .gltf, .glb, .obj, .3mf, .ply, .dxf or .dwg file. The options of that format appear in the bar (unit, axes, components). The original is not touched.' },
    { t: 'Step 2 · Choose the resolution', d: 'Press Res.: Draft is the fastest, High has more triangles and smoother curves, or move the slider or type the value. Expected faces, lines, memory and time change at once, before importing. If you change file the window closes.' },
    { t: 'Units of DXF and DWG', d: 'The drawing arrives in the unit written in the file (if missing, SketchUp\'s). You can change it among the units of SketchUp\'s system, metric or imperial, and the drawing is really rescaled. STEP files already have their own unit.' },
    { t: 'Step 3 · Import and place', d: 'Press the square with the arrow pointing down: a strip under the bar shows the progress. At the end the model hangs on the cursor: click where you want, or press Esc to cancel.' },
    { t: 'The options', d: 'One group per part, as in the assembly; the colors of the file; the angle up to which the edges between faces are hidden and smoothed (0 = only between flat faces).' },
    { t: 'If something goes wrong', d: 'A damaged file or one in an unrecognized format gives a message with the reason. Very large files take time: SketchUp does not respond while it creates the groups.' }
],
pros: ['STEP and IGES with a free CAD engine', 'FBX, glTF, OBJ, 3MF and PLY with Assimp', 'DXF and DWG drawings, 2D and 3D', 'Assemblies, colors and textures kept', 'Free placement with the mouse', 'No file goes to the internet'],
solves: [
    { p: 'The files of CAD programs do not open directly in SketchUp.', s: 'The plugin reads them with OpenCascade and brings them into the model as a component.' },
    { p: 'An imported model always ends up at the origin.', s: 'The model hangs on the cursor and you place it where you want.' }
],
specs: [['Menu', 'Robo Tool › robo importer'], ['Toolbar', '1 button'], ['Requires', 'SketchUp 2023 or later, Windows or macOS'], ['Engine', 'OpenCascade 7.9.3 (LGPL 2.1 with the OCCT exception) and Assimp 6.0.2 (BSD 3-Clause), external program included in the installer'], ['DWG', 'ODA File Converter (free, installed separately)'], ['Undo', 'The build is one operation: Ctrl+Z']],
installNote: 'robo importer is not available for download.',
unavailableNote: 'robo importer is not available for download.'
};
I18N_TOOLBARS.en.importer = { 'importer.png': 'robo importer: import STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY, DXF and DWG files' };

/* ================================================================== IMPORTER */
I18N_PLUGINS.de.importer = {
tagline: 'Importiert STEP-, IGES-, 3ds-Max-, SolidWorks-, FBX-, glTF-, OBJ-, 3MF- und PLY-Dateien sowie DXF- und DWG-Zeichnungen (2D und 3D) in SketchUp, mit Vorschau, und du platzierst sie, wo du willst.',
simple: 'Wähle eine STEP-, IGES-, 3ds-Max-, SolidWorks-, FBX-, glTF-, OBJ-, 3MF-, PLY-, DXF- oder DWG-Datei, prüfe die Vorschau, stelle Auflösung, Einheit und Ausrichtung ein und drücke Importieren: das Modell hängt am Cursor, wie beim Einfügen einer SKP-Datei.',
intro: [
  'robo importer bringt die Modelle anderer Programme in SketchUp: STEP (.stp, .step), IGES (.igs, .iges), 3ds Max (.max), SolidWorks (.sldprt), FBX, glTF (.gltf, .glb), OBJ, 3MF, PLY und AutoCAD-Zeichnungen DXF und DWG, in 2D und 3D. Vor dem Import siehst du eine Vorschau in einem Fenster (Schaltfläche mit dem Auge). Das Lesen übernimmt ein Programm auf deinem Computer (OpenCascade für STEP und IGES, Assimp für FBX, glTF, OBJ, 3MF und PLY, ein eigener Leser für .max und .sldprt); DXF liest das Plugin selbst, DWG geht zuerst durch den kostenlosen ODA File Converter: keine Datei geht ins Internet.',
  'Das Modell kommt als Komponente mit dem Namen der Datei, mit den Gruppen der Baugruppe und den Farben der Datei. Es entsteht in einem rückgängig machbaren Schritt, und du platzierst es mit der Maus.'
],
main: [
    { t: 'STEP und IGES mit OpenCascade', d: 'Liest .stp, .step, .igs und .iges mit der OpenCascade-Engine (ein externes, in Rust geschriebenes Programm). IGES enthält weniger Informationen als STEP: Namen und Baugruppen gehen oft verloren.' },
    { t: '3ds-Max-Dateien (.max)', d: 'Liest auch .max-Dateien ohne 3ds Max: Objekte Editable Mesh und Editable Poly mit Namen, Gruppen und Positionen. Modifikatoren, Splines, Lichter und Kameras werden nicht importiert; von V-Ray-, Corona- und Standard-Materialien werden die diffuse Farbe und das erste Bild gelesen, und ein Multi/Sub-Object gibt jedem Untermaterial seine Farbe nach den Flächen: im Menü Materialien wählst du Keine, Farben oder Texturen (UV), also die Bilder im Ordner der .max-Datei mit ihrer Projektion.' },
    { t: 'SolidWorks-Dateien (.sldprt)', d: 'Liest auch .sldprt-Dateien (SolidWorks 2015 oder neuer) ohne SolidWorks: importiert wird das in der Datei gespeicherte Anzeigenetz, in Millimetern.' },
    { t: 'FBX, glTF, OBJ, 3MF und PLY', d: 'Mit der freien Bibliothek Assimp: die Netze der Knoten mit Namen und Positionen, die Farben der Materialien und mit Texturen (UV) die Bilder (auch die in FBX- und GLB-Dateien eingebetteten und die der .mtl von OBJ-Dateien); wiederholte Netze werden Komponenten. Jedes Format hat seine Optionen: die in der Datei geschriebene Einheit (FBX, 3MF), die des Formats (glTF: Meter) oder eine gewählte (OBJ, PLY), die Achsen der Datei werden zum Z oben von SketchUp, die Punktfarben von PLY-Scans. Punktwolken und mit Draco komprimierte glTF werden nicht importiert.' },
    { t: 'DXF- und DWG-Zeichnungen, 2D und 3D', d: 'Linien, Polylinien, Bögen, Kreise, Ellipsen, Splines, Texte, Bemaßungen und Hinweislinien; Blöcke als Komponenten und Layer als Tags. In 3D: 3D-Flächen, ACIS-Körper (3DSOLID, REGION, Oberflächen) und Netze (MESH) werden zu Flächen, mit den Farben der Zeichnung. Für DWG braucht man ODA File Converter (kostenlos, von opendesign.com), den das Plugin unsichtbar startet. Die Zeichnung kommt in der Einheit der Datei, die du innerhalb der Einheiten des SketchUp-Systems ändern kannst; Polylinien werden alle zusammen gebaut, so kommen auch Zeichnungen mit Zehntausenden in wenigen Sekunden an.' },
    { t: 'Baugruppen und Farben', d: 'Baugruppen werden zu verschachtelten Gruppen mit den Namen der Datei; Farben werden zu Materialien namens „STEP RRGGBB“. Wiederholte Teile werden nummeriert.' },
    { t: 'Auflösung nach Wahl', d: 'Die rote Detail-Schaltfläche zeigt die aktuelle Auflösung (Entwurf, Normal, Hoch…) und öffnet das Fenster Auflösung, auch ohne Datei: ein Schieberegler mit den Pfeilen für Entwurf, Normal und Hoch, ein Feld mit dem Wert und seiner Einheit (Toleranz für STEP und IGES, Dreiecke für die Netzformate, Segmente pro Kreis für DXF und DWG) und darunter die erwarteten Flächen, Linien, Speicher und Importzeit, mit der Erklärung, welche Werte Schätzungen sind.' },
    { t: 'Saubere Flächen', d: 'Die Triangulationskanten zwischen ebenen Flächen werden ausgeblendet, gekrümmte Flächen bis zum gewählten Winkel geglättet.' },
    { t: 'Leiste in der Zeichnung, mit Symbolen', d: 'Das Menü ist eine feste Leiste oben links in der Ansicht, mit den Bereichen Datei, Detail, Ausrichtung, Optionen und Aktionen. Die Symbole: Ordner zum Wählen der Datei, Auge für die Vorschau, Pfeil nach unten zum Importieren, X zum Schließen, ? für die Hilfe und Globus für die Sprache. Zahlen (Glätten, Skala) tippst du direkt ins Feld.' },
    { t: 'Vorschaufenster und Hilfe in fünf Sprachen', d: 'Das Auge öffnet ein Fenster mit der Vorschau, die du drehen, zoomen und verschieben kannst; unter der Leiste zeigt ein Streifen den Fortschritt. Italienisch, Englisch, Deutsch, Französisch und Spanisch, mit dem Globus zum Wechseln der Sprache.' }
],
steps: ['Öffne robo importer im Menü Robo Tool oder in der Symbolleiste.', 'Drücke den Ordner in der Leiste und wähle die Datei: drücke das Auge, um die Vorschau in einem Fenster zu sehen. Stelle Detail, Ausrichtung und Optionen ein.', 'Drücke den Pfeil nach unten (Importieren) und klicke in die Zeichnung, wohin du das Modell setzen willst.'],
how: [
    { t: 'Bevor du anfängst', d: 'Das Plugin braucht die externe Engine (robo_stp_engine, mit OpenCascade): Ohne sie funktioniert es nicht. Das Installationsprogramm kopiert sie zusammen mit dem Plugin.' },
    { t: 'Schritt 1 · Datei wählen', d: 'Drücke das Ordnersymbol (oder das Feld mit dem Namen) und wähle eine Datei .stp, .step, .igs, .iges, .max, .sldprt, .fbx, .gltf, .glb, .obj, .3mf, .ply, .dxf oder .dwg. In der Leiste erscheinen die Optionen dieses Formats (Einheit, Achsen, Komponenten). Das Original bleibt unberührt.' },
    { t: 'Schritt 2 · Auflösung wählen', d: 'Drücke Aufl.: Entwurf ist am schnellsten, Hoch hat mehr Dreiecke und glattere Kurven, oder verschiebe den Regler bzw. schreibe den Wert. Erwartete Flächen, Linien, Speicher und Zeit ändern sich sofort, vor dem Import. Wechselst du die Datei, schließt sich das Fenster.' },
    { t: 'Einheiten von DXF und DWG', d: 'Die Zeichnung kommt in der Einheit, die in der Datei steht (fehlt sie, in der von SketchUp). Du kannst sie innerhalb der Einheiten des SketchUp-Systems ändern, metrisch oder imperial, und die Zeichnung wird wirklich skaliert. STEP-Dateien haben schon ihre eigene Einheit.' },
    { t: 'Schritt 3 · Importieren und platzieren', d: 'Drücke das Quadrat mit dem Pfeil nach unten: Ein Streifen unter der Leiste zeigt den Fortschritt. Am Ende hängt das Modell am Cursor: Klicke, wohin du es haben willst, oder drücke Esc zum Abbrechen.' },
    { t: 'Die Optionen', d: 'Eine Gruppe pro Teil, wie in der Baugruppe; die Farben der Datei; der Winkel, bis zu dem Kanten zwischen Flächen ausgeblendet und geglättet werden (0 = nur zwischen ebenen Flächen).' },
    { t: 'Wenn etwas nicht klappt', d: 'Eine beschädigte Datei oder ein nicht erkanntes Format ergibt eine Meldung mit dem Grund. Sehr große Dateien brauchen Zeit: SketchUp reagiert nicht, während die Gruppen erstellt werden.' }
],
pros: ['STEP und IGES mit einem freien CAD-Programm', 'FBX, glTF, OBJ, 3MF und PLY mit Assimp', 'DXF- und DWG-Zeichnungen, 2D und 3D', 'Baugruppen, Farben und Texturen bleiben erhalten', 'Freie Platzierung mit der Maus', 'Keine Datei geht ins Internet'],
solves: [
    { p: 'Dateien von CAD-Programmen lassen sich nicht direkt in SketchUp öffnen.', s: 'Das Plugin liest sie mit OpenCascade und bringt sie als Komponente ins Modell.' },
    { p: 'Ein importiertes Modell landet immer im Ursprung.', s: 'Das Modell hängt am Cursor und du platzierst es, wo du willst.' }
],
specs: [['Menü', 'Robo Tool › robo importer'], ['Symbolleiste', '1 Schaltfläche'], ['Voraussetzung', 'SketchUp 2023 oder neuer, Windows oder macOS'], ['Programm', 'OpenCascade 7.9.3 (LGPL 2.1 mit OCCT-Ausnahme) und Assimp 6.0.2 (BSD 3-Clause), externes Programm im Installationsprogramm enthalten'], ['DWG', 'ODA File Converter (kostenlos, separat zu installieren)'], ['Rückgängig', 'Der Aufbau ist ein Vorgang: Strg+Z']],
installNote: 'robo importer steht nicht zum Download bereit.',
unavailableNote: 'robo importer steht nicht zum Download bereit.'
};
I18N_TOOLBARS.de.importer = { 'importer.png': 'robo importer: STEP-, IGES-, 3ds-Max-, SolidWorks-, FBX-, glTF-, OBJ-, 3MF-, PLY-, DXF- und DWG-Dateien importieren' };

/* ================================================================== IMPORTER */
I18N_PLUGINS.fr.importer = {
tagline: 'Importe dans SketchUp les fichiers STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY et les dessins DXF et DWG (2D et 3D), avec aperçu, et vous les placez où vous voulez.',
simple: 'Choisissez un fichier STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY, DXF ou DWG, vérifiez l’aperçu, réglez résolution, unité et orientation et appuyez sur Importer : le modèle s’accroche au curseur, comme quand vous insérez un fichier SKP.',
intro: [
  'robo importer apporte dans SketchUp les modèles d’autres programmes : STEP (.stp, .step), IGES (.igs, .iges), 3ds Max (.max), SolidWorks (.sldprt), FBX, glTF (.gltf, .glb), OBJ, 3MF, PLY et les dessins AutoCAD DXF et DWG, en 2D et en 3D. Avant d’importer vous voyez un aperçu dans une fenêtre (bouton avec l’œil). La lecture est faite par un moteur qui tourne sur votre ordinateur (OpenCascade pour STEP et IGES, Assimp pour FBX, glTF, OBJ, 3MF et PLY, un lecteur propre pour .max et .sldprt) ; les DXF sont lus par le plugin lui-même et les DWG passent d’abord par ODA File Converter, gratuit : aucun fichier ne va sur internet.',
  'Le modèle arrive comme un composant au nom du fichier, avec les groupes de l’assemblage et les couleurs du fichier. Il est construit en une seule étape annulable et vous le placez à la souris.'
],
main: [
    { t: 'STEP et IGES avec OpenCascade', d: 'Lit .stp, .step, .igs et .iges avec le moteur OpenCascade (un programme externe écrit en Rust). IGES garde moins d’informations que STEP : noms et assemblages se perdent souvent.' },
    { t: 'Fichiers 3ds Max (.max)', d: 'Lit aussi les fichiers .max sans 3ds Max : objets Editable Mesh et Editable Poly avec noms, groupes et positions. Modificateurs, splines, lumières et caméras ne sont pas importés ; des matières V-Ray, Corona et Standard on lit la couleur diffuse et la première image, et un Multi/Sub-Object donne à chaque sous-matière sa couleur selon les faces : avec le menu Matières choisissez Aucune, Couleurs ou Textures (UV), c’est-à-dire les images trouvées dans le dossier du fichier .max avec leur projection.' },
    { t: 'Fichiers SolidWorks (.sldprt)', d: 'Lit aussi les fichiers .sldprt (SolidWorks 2015 ou ultérieur) sans SolidWorks : on importe le maillage d’affichage enregistré dans le fichier, en millimètres.' },
    { t: 'FBX, glTF, OBJ, 3MF et PLY', d: 'Avec la bibliothèque libre Assimp : les maillages des nœuds avec noms et positions, les couleurs des matériaux et, avec Textures (UV), les images (même celles incorporées aux FBX et GLB, et celles du .mtl des OBJ) ; les maillages répétés deviennent des composants. Chaque format a ses options : l’unité écrite dans le fichier (FBX, 3MF), celle du format (glTF : mètres) ou choisie par vous (OBJ, PLY), les axes du fichier ramenés au Z en haut de SketchUp, les couleurs des sommets des scans PLY. Les nuages de points et les glTF compressés avec Draco ne sont pas importés.' },
    { t: 'Dessins DXF et DWG, 2D et 3D', d: 'Lignes, polylignes, arcs, cercles, ellipses, splines, textes, cotes et repères ; blocs comme composants et calques comme balises. En 3D : faces 3D, solides ACIS (3DSOLID, REGION, surfaces) et maillages (MESH) deviennent des faces, avec les couleurs du dessin. Pour les DWG il faut ODA File Converter (gratuit, sur opendesign.com), que le plugin lance en caché. Le dessin arrive dans l’unité du fichier, modifiable parmi les unités du système de SketchUp ; les polylignes sont construites toutes ensemble, donc même les dessins qui en ont des dizaines de milliers arrivent en quelques secondes.' },
    { t: 'Assemblages et couleurs', d: 'Les assemblages deviennent des groupes dans des groupes, avec les noms du fichier ; les couleurs deviennent des matériaux nommés « STEP RRGGBB ». Les pièces répétées sont numérotées.' },
    { t: 'Résolution au choix', d: 'Le bouton rouge du Détail montre la résolution en cours (Brouillon, Normal, Élevé…) et ouvre la fenêtre Résolution, même sans fichier : une barre de réglage avec les flèches de Brouillon, Normal et Élevé, un champ avec la valeur et son unité (tolérance pour STEP et IGES, triangles pour les formats maillés, segments par cercle pour DXF et DWG) et dessous les faces, lignes, mémoire et temps d’importation prévus, en expliquant quelles valeurs sont des estimations.' },
    { t: 'Surfaces propres', d: 'Les arêtes de triangulation entre faces planes sont masquées, et les surfaces courbes adoucies jusqu’à l’angle choisi.' },
    { t: 'Barre dans le dessin, avec symboles', d: 'Le menu est une barre fixe en haut à gauche de la vue, avec les zones Fichier, Détail, Orientation, Options et Actions. Les symboles : dossier pour choisir le fichier, œil pour l’aperçu, flèche vers le bas pour importer, X pour fermer, ? pour l’Aide et globe pour la langue. Les nombres (adoucissement, échelle) se saisissent directement dans le champ.' },
    { t: 'Fenêtre d’aperçu et Aide en cinq langues', d: 'L’œil ouvre une fenêtre avec l’aperçu que vous pouvez tourner, zoomer et déplacer ; sous la barre, une bande montre l’avancement. Italien, anglais, allemand, français et espagnol, avec le globe pour changer de langue.' }
],
steps: ['Ouvrez robo importer depuis le menu Robo Tool ou la barre d’outils.', 'Appuyez sur le dossier dans la barre et choisissez le fichier : appuyez sur l’œil pour voir l’aperçu dans une fenêtre. Réglez détail, orientation et options.', 'Appuyez sur la flèche vers le bas (Importer) puis cliquez dans le dessin à l’endroit où placer le modèle.'],
how: [
    { t: 'Avant de commencer', d: 'Le plugin a besoin du moteur externe (robo_stp_engine, avec OpenCascade) : sans lui, il ne fonctionne pas. Le programme d’installation le copie avec le plugin.' },
    { t: 'Étape 1 · Choisir le fichier', d: 'Appuyez sur le symbole du dossier (ou la case avec le nom) et choisissez un fichier .stp, .step, .igs, .iges, .max, .sldprt, .fbx, .gltf, .glb, .obj, .3mf, .ply, .dxf ou .dwg. Les options de ce format apparaissent dans la barre (unité, axes, composants). L’original n’est pas touché.' },
    { t: 'Étape 2 · Choisir la résolution', d: 'Appuyez sur Résol. : Brouillon est la plus rapide, Haute a plus de triangles et des courbes plus lisses, ou déplacez la barre ou écrivez la valeur. Faces, lignes, mémoire et temps prévus changent aussitôt, avant l’importation. Si vous changez de fichier la fenêtre se ferme.' },
    { t: 'Unités des DXF et DWG', d: 'Le dessin arrive dans l’unité écrite dans le fichier (si elle manque, celle de SketchUp). Vous pouvez la changer parmi les unités du système de SketchUp, métrique ou impérial, et le dessin est vraiment remis à l’échelle. Les fichiers STEP ont déjà leur unité.' },
    { t: 'Étape 3 · Importer et placer', d: 'Appuyez sur le carré avec la flèche vers le bas : une bande sous la barre montre l’avancement. À la fin le modèle s’accroche au curseur : cliquez où vous voulez, ou appuyez sur Échap pour annuler.' },
    { t: 'Les options', d: 'Un groupe par pièce, comme dans l’assemblage ; les couleurs du fichier ; l’angle jusqu’auquel les arêtes entre faces sont masquées et adoucies (0 = seulement entre faces planes).' },
    { t: 'Si quelque chose ne va pas', d: 'Un fichier endommagé ou d’un format non reconnu donne un message avec la raison. Les très gros fichiers demandent du temps : SketchUp ne répond pas pendant la création des groupes.' }
],
pros: ['STEP et IGES avec un moteur CAO libre', 'FBX, glTF, OBJ, 3MF et PLY avec Assimp', 'Dessins DXF et DWG, 2D et 3D', 'Assemblages, couleurs et textures conservés', 'Placement libre à la souris', 'Aucun fichier ne va sur internet'],
solves: [
    { p: 'Les fichiers des logiciels de CAO ne s’ouvrent pas directement dans SketchUp.', s: 'Le plugin les lit avec OpenCascade et les amène dans le modèle comme composant.' },
    { p: 'Un modèle importé finit toujours à l’origine.', s: 'Le modèle se fixe au curseur et vous le placez où vous voulez.' }
],
specs: [['Menu', 'Robo Tool › robo importer'], ['Barre d’outils', '1 bouton'], ['Nécessite', 'SketchUp 2023 ou ultérieur, Windows ou macOS'], ['Moteur', 'OpenCascade 7.9.3 (LGPL 2.1 avec l’exception OCCT) et Assimp 6.0.2 (BSD 3-Clause), programme externe inclus dans l’installateur'], ['DWG', 'ODA File Converter (gratuit, à installer à part)'], ['Annulation', 'La construction est une opération : Ctrl+Z']],
installNote: 'robo importer n’est pas disponible au téléchargement.',
unavailableNote: 'robo importer n’est pas disponible au téléchargement.'
};
I18N_TOOLBARS.fr.importer = { 'importer.png': 'robo importer : importer des fichiers STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY, DXF et DWG' };

/* ================================================================== IMPORTER */
I18N_PLUGINS.es.importer = {
tagline: 'Importa en SketchUp archivos STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY y dibujos DXF y DWG (2D y 3D), con vista previa, y los colocas donde quieras.',
simple: 'Elige un archivo STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY, DXF o DWG, revisa la vista previa, ajusta resolución, unidad y orientación y pulsa Importar: el modelo se engancha al cursor, como cuando insertas un archivo SKP.',
intro: [
  'robo importer lleva a SketchUp los modelos de otros programas: STEP (.stp, .step), IGES (.igs, .iges), 3ds Max (.max), SolidWorks (.sldprt), FBX, glTF (.gltf, .glb), OBJ, 3MF, PLY y los dibujos de AutoCAD DXF y DWG, en 2D y 3D. Antes de importar ves una vista previa en una ventana (botón con el ojo). La lectura la hace un motor que funciona en tu ordenador (OpenCascade para STEP e IGES, Assimp para FBX, glTF, OBJ, 3MF y PLY, un lector propio para .max y .sldprt); los DXF los lee el propio plugin y los DWG pasan antes por ODA File Converter, gratuito: ningún archivo va a internet.',
  'El modelo llega como un componente con el nombre del archivo, con los grupos del ensamblaje y los colores del archivo. Se construye en un solo paso que se puede deshacer y lo colocas con el ratón.'
],
main: [
    { t: 'STEP e IGES con OpenCascade', d: 'Lee .stp, .step, .igs y .iges con el motor OpenCascade (un programa externo escrito en Rust). IGES guarda menos información que STEP: los nombres y ensamblajes suelen perderse.' },
    { t: 'Archivos 3ds Max (.max)', d: 'Lee también archivos .max sin 3ds Max: objetos Editable Mesh y Editable Poly con nombres, grupos y posiciones. Modificadores, splines, luces y cámaras no se importan; de los materiales V-Ray, Corona y Standard se leen el color difuso y la primera imagen, y un Multi/Sub-Object da a cada submaterial su color según las caras: con el menú Materiales eliges Ninguno, Colores o Texturas (UV), es decir las imágenes de la carpeta del archivo .max con su mapeado.' },
    { t: 'Archivos SolidWorks (.sldprt)', d: 'Lee también archivos .sldprt (SolidWorks 2015 o posterior) sin SolidWorks: se importa la malla de visualización guardada en el archivo, en milímetros.' },
    { t: 'FBX, glTF, OBJ, 3MF y PLY', d: 'Con la biblioteca libre Assimp: las mallas de los nodos con nombres y posiciones, los colores de los materiales y, con Texturas (UV), las imágenes (también las incorporadas en los FBX y GLB, y las del .mtl de los OBJ); las mallas repetidas se convierten en componentes. Cada formato tiene sus opciones: la unidad escrita en el archivo (FBX, 3MF), la del formato (glTF: metros) o elegida por ti (OBJ, PLY), los ejes del archivo llevados a la Z arriba de SketchUp, los colores de los vértices de los escaneos PLY. Las nubes de puntos y los glTF comprimidos con Draco no se importan.' },
    { t: 'Dibujos DXF y DWG, 2D y 3D', d: 'Líneas, polilíneas, arcos, círculos, elipses, splines, textos, cotas y directrices; bloques como componentes y capas como etiquetas. En 3D: caras 3D, sólidos ACIS (3DSOLID, REGION, superficies) y mallas (MESH) se convierten en caras, con los colores del dibujo. Para los DWG hace falta ODA File Converter (gratuito, de opendesign.com), que el plugin abre oculto. El dibujo llega en la unidad del archivo, que puedes cambiar entre las unidades del sistema de SketchUp; las polilíneas se construyen todas juntas, así que incluso dibujos con decenas de miles llegan en pocos segundos.' },
    { t: 'Ensamblajes y colores', d: 'Los ensamblajes se convierten en grupos dentro de grupos, con los nombres del archivo; los colores, en materiales llamados «STEP RRGGBB». Las piezas repetidas se numeran.' },
    { t: 'Resolución a tu elección', d: 'El botón rojo del Detalle muestra la resolución en uso (Borrador, Normal, Alta…) y abre la ventana Resolución, también sin archivo: una barra de ajuste con las flechas de Borrador, Normal y Alta, un campo con el valor y su unidad (tolerancia para STEP e IGES, triángulos para los formatos de malla, segmentos por círculo para DXF y DWG) y debajo las caras, líneas, memoria y tiempo de importación previstos, explicando qué valores son estimaciones.' },
    { t: 'Superficies limpias', d: 'Las aristas de triangulación entre caras planas se ocultan, y las superficies curvas se suavizan hasta el ángulo que elijas.' },
    { t: 'Barra en el dibujo, con símbolos', d: 'El menú es una barra fija arriba a la izquierda de la vista, con las áreas Archivo, Detalle, Orientación, Opciones y Acciones. Los símbolos: carpeta para elegir el archivo, ojo para la vista previa, flecha hacia abajo para importar, X para cerrar, ? para la Ayuda y globo para el idioma. Los números (suavizado, escala) se escriben directamente en el campo.' },
    { t: 'Ventana de vista previa y Ayuda en cinco idiomas', d: 'El ojo abre una ventana con la vista previa que puedes girar, acercar y desplazar; bajo la barra una franja muestra el avance. Italiano, inglés, alemán, francés y español, con el globo para cambiar de idioma.' }
],
steps: ['Abre robo importer desde el menú Robo Tool o la barra de herramientas.', 'Pulsa la carpeta en la barra y elige el archivo: pulsa el ojo para ver la vista previa en una ventana. Ajusta detalle, orientación y opciones.', 'Pulsa la flecha hacia abajo (Importar) y haz clic en el dibujo donde quieras colocar el modelo.'],
how: [
    { t: 'Antes de empezar', d: 'El plugin necesita el motor externo (robo_stp_engine, con OpenCascade): sin él no funciona. El instalador lo copia junto con el plugin.' },
    { t: 'Paso 1 · Elige el archivo', d: 'Pulsa el símbolo de la carpeta (o la casilla con el nombre) y elige un archivo .stp, .step, .igs, .iges, .max, .sldprt, .fbx, .gltf, .glb, .obj, .3mf, .ply, .dxf o .dwg. En la barra aparecen las opciones de ese formato (unidad, ejes, componentes). El original no se toca.' },
    { t: 'Paso 2 · Elige la resolución', d: 'Pulsa Resol.: Borrador es la más rápida, Alta tiene más triángulos y curvas más suaves, o mueve la barra o escribe el valor. Caras, líneas, memoria y tiempo previstos cambian enseguida, antes de importar. Si cambias de archivo la ventana se cierra.' },
    { t: 'Unidades de DXF y DWG', d: 'El dibujo llega en la unidad escrita en el archivo (si falta, la de SketchUp). Puedes cambiarla entre las unidades del sistema de SketchUp, métrico o imperial, y el dibujo se reescala de verdad. Los archivos STEP ya tienen su unidad.' },
    { t: 'Paso 3 · Importa y coloca', d: 'Pulsa el cuadrado con la flecha hacia abajo: una franja bajo la barra muestra el avance. Al final el modelo se engancha al cursor: haz clic donde quieras, o pulsa Esc para cancelar.' },
    { t: 'Las opciones', d: 'Un grupo por pieza, como en el ensamblaje; los colores del archivo; el ángulo hasta el cual las aristas entre caras se ocultan y suavizan (0 = solo entre caras planas).' },
    { t: 'Si algo no va bien', d: 'Un archivo dañado o de un formato no reconocido da un mensaje con el motivo. Los archivos muy grandes tardan: SketchUp no responde mientras crea los grupos.' }
],
pros: ['STEP e IGES con un motor CAD libre', 'FBX, glTF, OBJ, 3MF y PLY con Assimp', 'Dibujos DXF y DWG, 2D y 3D', 'Ensamblajes, colores y texturas conservados', 'Colocación libre con el ratón', 'Ningún archivo va a internet'],
solves: [
    { p: 'Los archivos de los programas CAD no se abren directamente en SketchUp.', s: 'El plugin los lee con OpenCascade y los lleva al modelo como componente.' },
    { p: 'Un modelo importado acaba siempre en el origen.', s: 'El modelo se pega al cursor y lo colocas donde quieras.' }
],
specs: [['Menú', 'Robo Tool › robo importer'], ['Barra de herramientas', '1 botón'], ['Requiere', 'SketchUp 2023 o posterior, Windows o macOS'], ['Motor', 'OpenCascade 7.9.3 (LGPL 2.1 con la excepción OCCT) y Assimp 6.0.2 (BSD 3-Clause), programa externo incluido en el instalador'], ['DWG', 'ODA File Converter (gratuito, se instala aparte)'], ['Deshacer', 'La construcción es una operación: Ctrl+Z']],
installNote: 'robo importer no está disponible para descargar.',
unavailableNote: 'robo importer no está disponible para descargar.'
};
I18N_TOOLBARS.es.importer = { 'importer.png': 'robo importer: importar archivos STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY, DXF y DWG' };

/* =================================================================== BOOLEAN */
I18N_PLUGINS.en.boolean = {
  tagline: 'Union, subtract, intersect, trim, split: boolean operations in two clicks, even on objects that are not solids.',
  simple: 'Press an operation in the toolbar, click the first object (green box) and then the second (orange box): the operation starts at once. With the robo engine installed the computation happens outside SketchUp, fast and with no risk of crashes; a single Ctrl+Z undoes everything.',
  intro: [
    'robo boolean joins, subtracts, intersects, trims and splits groups and components, like the Solid Tools of SketchUp. On top of that there is single object union: a group that holds several overlapping solids becomes one solid.',
    'Its strength: it works on non-solid elements too. Holes, extra faces, open surfaces, groups inside groups: the operation is done anyway, where SketchUp’s Solid Tools refuse. You decide whether the result must be closed into a solid or the openings must stay as they are.'
  ],
  main: [
    { t: 'Six operations in one toolbar', d: 'Union, subtract, intersect, trim (the cutting objects stay, like a mould), split (all the possible pieces) and single object union. The last icon on the right opens the options.' },
    { t: 'Two clicks, no questions', d: 'The object under the mouse already shows its box: green for the first, orange for the second. Over each box a pill with the number and the role: 1 Recipient, 2 Acts on 1. At the second click the operation starts, with no Enter and no window.' },
    { t: 'Open surfaces cut by SketchUp', d: 'Inside a group, the parts that are not a closed volume (loose surfaces, faces with open edges) do not go to the engine, which would need a solid: SketchUp cuts them with its own intersection and keeps only what stays outside. No lost faces, no invented closures.' },
    { t: 'robo engine, outside SketchUp', d: 'With the robo engine installed (a separate program, written in Rust) the computation runs in a separate process: SketchUp stays free and, if the computation fails, the model does not change. Without the engine SketchUp’s solid engine does the work, with safeguards on heavy objects.' },
    { t: 'Objects that are not solids too', d: 'Holes, edges with more than two faces, groups inside groups: the operation is done anyway. With “Close into a solid” off the openings of the objects stay open; on, the plugin tries in every way to close the result.' },
    { t: 'Materials and textures in place', d: 'The colour given to a whole group goes onto its faces, textures stay where they were and faces on the same plane become one face again.' },
    { t: 'Options and Help in five languages', d: 'Before and after the operation, originals to keep or hide, result as a component, softened edges. Every option has its explanation when you hover over it.' }
  ],
  steps: ['Press an operation in the robo boolean toolbar (or in the menu Extensions › Robo Tool › robo boolean).', 'Click the first object: green box. For single object union this click is enough.', 'Click the second object: orange box, and the operation starts at once. A single Ctrl+Z undoes it.'],
  how: [
    { t: 'The problem it solves', d: 'SketchUp’s Solid Tools only work on perfect solids and on complex models they can close SketchUp. robo boolean computes outside SketchUp with the robo engine, works on objects with holes too and lets you choose whether to close them.' },
    { t: 'The six operations', d: 'Union: all the objects become one solid, with no faces inside. Subtract: the other objects carve the first and disappear. Intersect: only the shared volume stays. Trim: like subtract, but the cutting objects stay. Split: two objects become three pieces, the first, the shared part and the second. Single object union: the overlapping solids inside a group become one.' },
    { t: 'Choosing the objects', d: 'When you press the operation the selection is cleared: the objects are always chosen with the mouse. The one under the cursor already shows the box it will get, green for the first and orange for the second, with a pill: “1 Recipient” (the result takes its name, tag and material) and “2 Acts on 1”. The SketchUp status bar says which object to enter. Esc closes the tool.' },
    { t: 'Close into a solid', d: 'Off, the plugin does only the boolean operation: the holes the objects had stay open in the result too. On, it tries in every way to close: first the open objects, then the result, filling every hole with faces turned like those next to it.' },
    { t: 'The other options', d: 'Before the operation: heal solids by removing loose edges, propagate materials, optimize small models, robust mode that tries again at a bigger scale. After: merge faces on the same plane, soften edges, result as a component. Originals: keep the main object or those that join and cut, and hide them. Every change holds at once; Cancel puts the options back as they were.' },
    { t: 'The robo engine', d: 'It is a separate program, installed by the installer outside the plugin folders. It receives the triangles of the objects, computes with manifold-rust and gives back the result, which SketchUp rebuilds with the faces, materials and textures of the originals. Two spheres of 32,000 triangles are joined in about a tenth of a second.' },
    { t: 'A concrete example', d: 'You have a wooden block with a hole underneath and want to carve a cylinder into it. Press Subtract, click the block and then the cylinder: in a tenth of a second the cylinder becomes a hollow, with the wood grain in place. With “Close into a solid” off the hole underneath stays open; on, it is closed and the block becomes a solid.' }
  ],
  pros: ['Works on non-solid elements too: the strength', 'Six boolean operations in one toolbar', 'Open surfaces cut precisely, no lost faces', 'Computation outside SketchUp, no risk of crashes', 'Materials and textures kept', 'A single Ctrl+Z per operation', 'Help and options in five languages'],
  solves: [
    { p: 'SketchUp’s Solid Tools refuse objects that are not perfect solids.', s: 'robo boolean does the operation anyway, and closes the result only if you ask.' },
    { p: 'On complex models a boolean operation can close SketchUp.', s: 'With the robo engine the computation runs in a separate process: if it fails, the model does not change.' },
    { p: 'A downloaded model is made of many overlapping pieces inside a group.', s: 'Single object union merges them into one solid with one click.' }
  ],
  specs: [['Menu', 'Robo Tool › robo boolean'], ['Toolbar', '6 operations and Options'], ['Requires', 'SketchUp 2023 or later, Pro; robo engine for Windows and macOS (optional)'], ['Engine', 'robo_bool_engine (Rust + manifold-rust), included in the installer'], ['Undo', 'A single Ctrl+Z per operation'], ['Languages', 'Italiano, English, Deutsch, Français, Español']],
  installNote: 'robo boolean is not available for download.',
  unavailableNote: 'robo boolean is not available for download.'
};
I18N_TOOLBARS.en.boolean = { 'union.png': 'Union', 'subtract.png': 'Subtract', 'intersect.png': 'Intersect', 'trim.png': 'Trim', 'split.png': 'Split', 'single.png': 'Single object union', 'options.png': 'Options' };

I18N_PLUGINS.de.boolean = {
  tagline: 'Vereinigung, Subtraktion, Schnittmenge, Abschneiden, Teilen: boolesche Operationen mit zwei Klicks, auch bei Objekten, die keine Volumenkörper sind.',
  simple: 'Drücke eine Operation in der Symbolleiste, klicke das erste Objekt (grüner Rahmen) und dann das zweite (oranger Rahmen): Die Operation startet sofort. Mit installierter robo-Engine läuft die Berechnung außerhalb von SketchUp, schnell und ohne Absturzgefahr; ein einziges Strg+Z macht alles rückgängig.',
  intro: [
    'robo boolean vereinigt, subtrahiert, schneidet, schneidet ab und teilt Gruppen und Komponenten, wie die Volumenkörper-Werkzeuge von SketchUp. Dazu kommt die Vereinigung eines Objekts: Eine Gruppe mit mehreren überlappenden Volumenkörpern wird ein einziger Volumenkörper.',
    'Seine Stärke: Es funktioniert auch bei nicht massiven Elementen. Löcher, überzählige Flächen, offene Flächen, Gruppen in Gruppen: Die Operation wird trotzdem ausgeführt, wo die Volumenkörper-Werkzeuge von SketchUp ablehnen. Du entscheidest, ob das Ergebnis zu einem Volumenkörper geschlossen wird oder die Öffnungen bleiben, wie sie sind.'
  ],
  main: [
    { t: 'Sechs Operationen in einer Leiste', d: 'Vereinigung, Subtraktion, Schnittmenge, Abschneiden (die schneidenden Objekte bleiben, wie eine Form), Teilen (alle möglichen Teile) und Vereinigung eines Objekts. Das letzte Symbol rechts öffnet die Optionen.' },
    { t: 'Zwei Klicks, keine Fragen', d: 'Das Objekt unter der Maus zeigt schon seinen Rahmen: grün für das erste, orange für das zweite. Über jedem Rahmen eine Pille mit Nummer und Rolle: 1 Zielobjekt, 2 Wirkt auf 1. Beim zweiten Klick startet die Operation, ohne Eingabetaste und ohne Fenster.' },
    { t: 'Offene Flächen von SketchUp geschnitten', d: 'In einer Gruppe gehen die Teile, die kein geschlossenes Volumen sind (lose Flächen, Flächen mit offenen Kanten), nicht an die Engine, die einen Volumenkörper bräuchte: SketchUp schneidet sie mit seiner eigenen Verschneidung und behält nur, was außen bleibt. Keine verlorenen Flächen, keine erfundenen Abschlüsse.' },
    { t: 'robo-Engine, außerhalb von SketchUp', d: 'Mit installierter robo-Engine (ein eigenes, in Rust geschriebenes Programm) läuft die Berechnung in einem separaten Prozess: SketchUp bleibt frei, und wenn die Berechnung scheitert, ändert sich das Modell nicht. Ohne Engine arbeitet die Volumenkörper-Engine von SketchUp, mit Schutz bei schweren Objekten.' },
    { t: 'Auch Objekte, die keine Volumenkörper sind', d: 'Löcher, Kanten mit mehr als zwei Flächen, Gruppen in Gruppen: Die Operation wird trotzdem ausgeführt. Mit ausgeschaltetem „Zum Volumenkörper schließen“ bleiben die Öffnungen der Objekte offen; eingeschaltet versucht das Plugin auf jede Weise, das Ergebnis zu schließen.' },
    { t: 'Materialien und Texturen an ihrem Platz', d: 'Die Farbe einer ganzen Gruppe geht auf ihre Flächen über, Texturen bleiben, wo sie waren, und Flächen in einer Ebene werden wieder eine Fläche.' },
    { t: 'Optionen und Hilfe in fünf Sprachen', d: 'Vor und nach der Operation, Originale behalten oder ausblenden, Ergebnis als Komponente, abgemilderte Kanten. Jede Option hat ihre Erklärung, wenn du mit der Maus darüberfährst.' }
  ],
  steps: ['Drücke eine Operation in der Symbolleiste robo boolean (oder im Menü Erweiterungen › Robo Tool › robo boolean).', 'Klicke das erste Objekt: grüner Rahmen. Für die Vereinigung eines Objekts genügt dieser Klick.', 'Klicke das zweite Objekt: oranger Rahmen, und die Operation startet sofort. Ein einziges Strg+Z macht sie rückgängig.'],
  how: [
    { t: 'Das Problem, das es löst', d: 'Die Volumenkörper-Werkzeuge von SketchUp arbeiten nur mit perfekten Volumenkörpern und können bei komplexen Modellen SketchUp schließen. robo boolean rechnet mit der robo-Engine außerhalb von SketchUp, arbeitet auch mit Objekten mit Löchern und lässt dich wählen, ob sie geschlossen werden.' },
    { t: 'Die sechs Operationen', d: 'Vereinigung: Alle Objekte werden ein Volumenkörper, ohne Flächen im Inneren. Subtraktion: Die anderen Objekte höhlen das erste aus und verschwinden. Schnittmenge: Nur das gemeinsame Volumen bleibt. Abschneiden: wie die Subtraktion, aber die schneidenden Objekte bleiben. Teilen: Zwei Objekte werden drei Teile, das erste, der gemeinsame Teil und das zweite. Vereinigung eines Objekts: Die überlappenden Volumenkörper in einer Gruppe werden einer.' },
    { t: 'Die Objekte wählen', d: 'Wenn du die Operation drückst, wird die Auswahl geleert: Die Objekte werden immer mit der Maus gewählt. Das Objekt unter dem Cursor zeigt schon den Rahmen, den es bekommt, grün für das erste und orange für das zweite, mit einer Pille: „1 Zielobjekt“ (das Ergebnis übernimmt seinen Namen, Tag und sein Material) und „2 Wirkt auf 1“. Die SketchUp-Statusleiste sagt, welches Objekt anzugeben ist. Esc schließt das Werkzeug.' },
    { t: 'Zum Volumenkörper schließen', d: 'Ausgeschaltet führt das Plugin nur die boolesche Operation aus: Die Löcher der Objekte bleiben auch im Ergebnis offen. Eingeschaltet versucht es auf jede Weise zu schließen: erst die offenen Objekte, dann das Ergebnis, wobei jedes Loch mit Flächen gefüllt wird, die wie die benachbarten ausgerichtet sind.' },
    { t: 'Die anderen Optionen', d: 'Vor der Operation: Volumenkörper reparieren durch Entfernen loser Kanten, Materialien übertragen, kleine Modelle optimieren, robuster Modus, der es in größerem Maßstab noch einmal versucht. Danach: Flächen in einer Ebene zusammenfügen, Kanten abmildern, Ergebnis als Komponente. Originale: das Hauptobjekt oder die vereinigenden und schneidenden Objekte behalten und ausblenden. Jede Änderung gilt sofort; Abbrechen stellt die Optionen wieder her.' },
    { t: 'Die robo-Engine', d: 'Ein eigenes Programm, vom Installationsprogramm außerhalb der Plugin-Ordner installiert. Es erhält die Dreiecke der Objekte, rechnet mit manifold-rust und gibt das Ergebnis zurück, das SketchUp mit den Flächen, Materialien und Texturen der Originale wieder aufbaut. Zwei Kugeln mit je 32.000 Dreiecken werden in etwa einer Zehntelsekunde vereinigt.' },
    { t: 'Ein konkretes Beispiel', d: 'Du hast einen Holzblock mit einem Loch an der Unterseite und willst einen Zylinder hineinfräsen. Drücke Subtraktion, klicke den Block und dann den Zylinder: In einer Zehntelsekunde wird der Zylinder zu einer Vertiefung, mit der Holzmaserung an ihrem Platz. Mit ausgeschaltetem „Zum Volumenkörper schließen“ bleibt das Loch unten offen; eingeschaltet wird es geschlossen und der Block wird ein Volumenkörper.' }
  ],
  pros: ['Funktioniert auch bei nicht massiven Elementen: die Stärke', 'Sechs boolesche Operationen in einer Leiste', 'Offene Flächen präzise geschnitten, ohne verlorene Flächen', 'Berechnung außerhalb von SketchUp, ohne Absturzgefahr', 'Materialien und Texturen bleiben erhalten', 'Ein einziges Strg+Z pro Operation', 'Hilfe und Optionen in fünf Sprachen'],
  solves: [
    { p: 'Die Volumenkörper-Werkzeuge von SketchUp lehnen Objekte ab, die keine perfekten Volumenkörper sind.', s: 'robo boolean führt die Operation trotzdem aus und schließt das Ergebnis nur, wenn du es willst.' },
    { p: 'Bei komplexen Modellen kann eine boolesche Operation SketchUp schließen.', s: 'Mit der robo-Engine läuft die Berechnung in einem separaten Prozess: Scheitert sie, ändert sich das Modell nicht.' },
    { p: 'Ein heruntergeladenes Modell besteht aus vielen überlappenden Teilen in einer Gruppe.', s: 'Die Vereinigung eines Objekts verschmilzt sie mit einem Klick zu einem Volumenkörper.' }
  ],
  specs: [['Menü', 'Robo Tool › robo boolean'], ['Symbolleiste', '6 Operationen und Optionen'], ['Voraussetzung', 'SketchUp 2023 oder neuer, Pro; robo-Engine für Windows und macOS (optional)'], ['Engine', 'robo_bool_engine (Rust + manifold-rust), im Installationsprogramm enthalten'], ['Rückgängig', 'Ein einziges Strg+Z pro Operation'], ['Sprachen', 'Italiano, English, Deutsch, Français, Español']],
  installNote: 'robo boolean steht nicht zum Download bereit.',
  unavailableNote: 'robo boolean steht nicht zum Download bereit.'
};
I18N_TOOLBARS.de.boolean = { 'union.png': 'Vereinigung', 'subtract.png': 'Subtraktion', 'intersect.png': 'Schnittmenge', 'trim.png': 'Abschneiden', 'split.png': 'Teilen', 'single.png': 'Vereinigung eines Objekts', 'options.png': 'Optionen' };

I18N_PLUGINS.fr.boolean = {
  tagline: 'Union, soustraction, intersection, couper, diviser : des opérations booléennes en deux clics, même sur des objets qui ne sont pas des solides.',
  simple: 'Appuyez sur une opération dans la barre, cliquez le premier objet (cadre vert) puis le second (cadre orange) : l’opération démarre tout de suite. Avec le moteur robo installé, le calcul se fait hors de SketchUp, rapide et sans risque de plantage ; un seul Ctrl+Z annule tout.',
  intro: [
    'robo boolean unit, soustrait, intersecte, coupe et divise groupes et composants, comme les outils Solides de SketchUp. En plus, il y a l’union d’un objet : un groupe qui contient plusieurs solides superposés devient un seul solide.',
    'Sa force : il fonctionne aussi sur des éléments non solides. Trous, faces en trop, surfaces ouvertes, groupes dans des groupes : l’opération se fait quand même, là où les outils Solides de SketchUp refusent. Vous décidez si le résultat doit être fermé en solide ou si les ouvertures doivent rester telles quelles.'
  ],
  main: [
    { t: 'Six opérations dans une barre', d: 'Union, soustraction, intersection, couper (les objets qui coupent restent, comme un moule), diviser (toutes les pièces possibles) et union d’un objet. La dernière icône à droite ouvre les options.' },
    { t: 'Deux clics, aucune question', d: 'L’objet sous la souris montre déjà son cadre : vert pour le premier, orange pour le second. Sur chaque cadre, une pastille avec le numéro et le rôle : 1 Destinataire, 2 Agit sur 1. Au deuxième clic l’opération démarre, sans Entrée et sans fenêtre.' },
    { t: 'Surfaces ouvertes coupées par SketchUp', d: 'Dans un groupe, les parties qui ne sont pas un volume fermé (surfaces libres, faces aux arêtes ouvertes) ne vont pas au moteur, qui aurait besoin d’un solide : SketchUp les coupe avec sa propre intersection et ne garde que ce qui reste dehors. Aucune face perdue, aucune fermeture inventée.' },
    { t: 'Moteur robo, hors de SketchUp', d: 'Avec le moteur robo installé (un programme à part, écrit en Rust), le calcul tourne dans un processus séparé : SketchUp reste libre et, si le calcul échoue, le modèle ne change pas. Sans le moteur, c’est le moteur des solides de SketchUp qui travaille, avec des protections sur les objets lourds.' },
    { t: 'Aussi sur des objets non solides', d: 'Trous, arêtes avec plus de deux faces, groupes dans des groupes : l’opération se fait quand même. Avec « Fermer en solide » désactivé, les ouvertures des objets restent ouvertes ; activé, le plugin essaie par tous les moyens de fermer le résultat.' },
    { t: 'Matériaux et textures à leur place', d: 'La couleur donnée à tout un groupe passe sur ses faces, les textures restent où elles étaient et les faces dans le même plan redeviennent une seule face.' },
    { t: 'Options et Aide en cinq langues', d: 'Avant et après l’opération, originaux à garder ou à cacher, résultat en composant, arêtes adoucies. Chaque option a son explication au survol de la souris.' }
  ],
  steps: ['Appuyez sur une opération dans la barre robo boolean (ou dans le menu Extensions › Robo Tool › robo boolean).', 'Cliquez le premier objet : cadre vert. Pour l’union d’un objet, ce clic suffit.', 'Cliquez le second objet : cadre orange, et l’opération démarre tout de suite. Un seul Ctrl+Z l’annule.'],
  how: [
    { t: 'Le problème qu’il résout', d: 'Les outils Solides de SketchUp ne travaillent que sur des solides parfaits et, sur des modèles complexes, ils peuvent fermer SketchUp. robo boolean calcule hors de SketchUp avec le moteur robo, travaille aussi sur des objets troués et vous laisse choisir de les fermer ou non.' },
    { t: 'Les six opérations', d: 'Union : tous les objets deviennent un solide, sans faces à l’intérieur. Soustraction : les autres objets creusent le premier et disparaissent. Intersection : seul le volume commun reste. Couper : comme la soustraction, mais les objets qui coupent restent. Diviser : deux objets deviennent trois pièces, le premier, la partie commune et le second. Union d’un objet : les solides superposés dans un groupe n’en font plus qu’un.' },
    { t: 'Choisir les objets', d: 'Quand vous appuyez sur l’opération, la sélection est vidée : les objets se choisissent toujours à la souris. Celui sous le curseur montre déjà le cadre qu’il aura, vert pour le premier et orange pour le second, avec une pastille : « 1 Destinataire » (le résultat prend son nom, son tag et sa matière) et « 2 Agit sur 1 ». La barre de SketchUp dit quel objet indiquer. Échap ferme l’outil.' },
    { t: 'Fermer en solide', d: 'Désactivé, le plugin fait seulement l’opération booléenne : les trous des objets restent ouverts dans le résultat aussi. Activé, il essaie par tous les moyens de fermer : d’abord les objets ouverts, puis le résultat, en remplissant chaque trou de faces tournées comme leurs voisines.' },
    { t: 'Les autres options', d: 'Avant l’opération : réparer les solides en supprimant les arêtes isolées, propager les matériaux, optimiser les petits modèles, mode robuste qui réessaie à plus grande échelle. Après : réunir les faces dans le même plan, adoucir les arêtes, résultat en composant. Originaux : garder l’objet principal ou ceux qui unissent et coupent, et les cacher. Chaque modification vaut tout de suite ; Annuler remet les options comme avant.' },
    { t: 'Le moteur robo', d: 'C’est un programme à part, installé par l’installateur hors des dossiers des plugins. Il reçoit les triangles des objets, calcule avec manifold-rust et rend le résultat, que SketchUp reconstruit avec les faces, les matériaux et les textures des originaux. Deux sphères de 32 000 triangles s’unissent en un dixième de seconde environ.' },
    { t: 'Un exemple concret', d: 'Vous avez un bloc de bois avec un trou dessous et vous voulez y creuser un cylindre. Appuyez sur Soustraction, cliquez le bloc puis le cylindre : en un dixième de seconde le cylindre devient un creux, avec le veinage du bois à sa place. Avec « Fermer en solide » désactivé le trou du dessous reste ouvert ; activé, il est fermé et le bloc devient un solide.' }
  ],
  pros: ['Fonctionne aussi sur des éléments non solides : la force', 'Six opérations booléennes dans une barre', 'Surfaces ouvertes coupées avec précision, sans faces perdues', 'Calcul hors de SketchUp, sans risque de plantage', 'Matériaux et textures conservés', 'Un seul Ctrl+Z par opération', 'Aide et options en cinq langues'],
  solves: [
    { p: 'Les outils Solides de SketchUp refusent les objets qui ne sont pas des solides parfaits.', s: 'robo boolean fait l’opération quand même, et ne ferme le résultat que si vous le demandez.' },
    { p: 'Sur des modèles complexes, une opération booléenne peut fermer SketchUp.', s: 'Avec le moteur robo, le calcul tourne dans un processus séparé : s’il échoue, le modèle ne change pas.' },
    { p: 'Un modèle téléchargé est fait de nombreuses pièces superposées dans un groupe.', s: 'L’union d’un objet les fond en un seul solide d’un clic.' }
  ],
  specs: [['Menu', 'Robo Tool › robo boolean'], ['Barre d’outils', '6 opérations et Options'], ['Nécessite', 'SketchUp 2023 ou plus récent, Pro ; moteur robo pour Windows et macOS (facultatif)'], ['Moteur', 'robo_bool_engine (Rust + manifold-rust), inclus dans l’installateur'], ['Annulation', 'Un seul Ctrl+Z par opération'], ['Langues', 'Italiano, English, Deutsch, Français, Español']],
  installNote: 'robo boolean n’est pas disponible au téléchargement.',
  unavailableNote: 'robo boolean n’est pas disponible au téléchargement.'
};
I18N_TOOLBARS.fr.boolean = { 'union.png': 'Union', 'subtract.png': 'Soustraction', 'intersect.png': 'Intersection', 'trim.png': 'Couper', 'split.png': 'Diviser', 'single.png': 'Union d’un objet', 'options.png': 'Options' };

I18N_PLUGINS.es.boolean = {
  tagline: 'Unión, resta, intersección, recortar, dividir: operaciones booleanas en dos clics, incluso en objetos que no son sólidos.',
  simple: 'Pulsa una operación en la barra, haz clic en el primer objeto (recuadro verde) y luego en el segundo (recuadro naranja): la operación empieza enseguida. Con el motor robo instalado el cálculo se hace fuera de SketchUp, rápido y sin riesgo de cierres; un solo Ctrl+Z lo deshace todo.',
  intro: [
    'robo boolean une, resta, interseca, recorta y divide grupos y componentes, como las herramientas Sólidos de SketchUp. Además está la unión de un objeto: un grupo que contiene varios sólidos superpuestos se convierte en un solo sólido.',
    'Su punto fuerte: funciona también en elementos no sólidos. Agujeros, caras de más, superficies abiertas, grupos dentro de grupos: la operación se hace igualmente, donde las herramientas Sólidos de SketchUp se niegan. Tú decides si el resultado debe cerrarse en sólido o si las aberturas deben quedar como están.'
  ],
  main: [
    { t: 'Seis operaciones en una barra', d: 'Unión, resta, intersección, recortar (los objetos que cortan se quedan, como un molde), dividir (todas las piezas posibles) y unión de un objeto. El último icono a la derecha abre las opciones.' },
    { t: 'Dos clics, ninguna pregunta', d: 'El objeto bajo el ratón ya muestra su recuadro: verde para el primero, naranja para el segundo. Sobre cada recuadro una píldora con el número y el papel: 1 Destinatario, 2 Actúa sobre 1. Al segundo clic empieza la operación, sin Intro y sin ventanas.' },
    { t: 'Superficies abiertas cortadas por SketchUp', d: 'Dentro de un grupo, las partes que no son un volumen cerrado (superficies sueltas, caras con aristas abiertas) no van al motor, que necesitaría un sólido: SketchUp las corta con su propia intersección y conserva solo lo que queda fuera. Ninguna cara perdida, ningún cierre inventado.' },
    { t: 'Motor robo, fuera de SketchUp', d: 'Con el motor robo instalado (un programa aparte, escrito en Rust) el cálculo se hace en un proceso separado: SketchUp queda libre y, si el cálculo falla, el modelo no cambia. Sin el motor trabaja el motor de sólidos de SketchUp, con protecciones en los objetos pesados.' },
    { t: 'También en objetos que no son sólidos', d: 'Agujeros, aristas con más de dos caras, grupos dentro de grupos: la operación se hace igualmente. Con «Cerrar en sólido» desactivado las aberturas de los objetos quedan abiertas; activado, el plugin intenta de todas las formas cerrar el resultado.' },
    { t: 'Materiales y texturas en su sitio', d: 'El color dado a un grupo entero pasa a sus caras, las texturas se quedan donde estaban y las caras en el mismo plano vuelven a ser una sola.' },
    { t: 'Opciones y Ayuda en cinco idiomas', d: 'Antes y después de la operación, originales que mantener u ocultar, resultado como componente, aristas suavizadas. Cada opción tiene su explicación al pasar el ratón.' }
  ],
  steps: ['Pulsa una operación en la barra robo boolean (o en el menú Extensiones › Robo Tool › robo boolean).', 'Haz clic en el primer objeto: recuadro verde. Para la unión de un objeto basta este clic.', 'Haz clic en el segundo objeto: recuadro naranja, y la operación empieza enseguida. Un solo Ctrl+Z la deshace.'],
  how: [
    { t: 'El problema que resuelve', d: 'Las herramientas Sólidos de SketchUp solo trabajan con sólidos perfectos y en modelos complejos pueden cerrar SketchUp. robo boolean calcula fuera de SketchUp con el motor robo, trabaja también con objetos con agujeros y te deja elegir si cerrarlos.' },
    { t: 'Las seis operaciones', d: 'Unión: todos los objetos se convierten en un sólido, sin caras dentro. Resta: los demás objetos vacían el primero y desaparecen. Intersección: solo queda el volumen común. Recortar: como la resta, pero los objetos que cortan se quedan. Dividir: dos objetos se convierten en tres piezas, el primero, la parte común y el segundo. Unión de un objeto: los sólidos superpuestos dentro de un grupo se convierten en uno.' },
    { t: 'Elegir los objetos', d: 'Al pulsar la operación la selección se vacía: los objetos se eligen siempre con el ratón. El que está bajo el cursor ya muestra el recuadro que tendrá, verde para el primero y naranja para el segundo, con una píldora: «1 Destinatario» (el resultado toma su nombre, etiqueta y material) y «2 Actúa sobre 1». La barra de SketchUp dice qué objeto indicar. Esc cierra la herramienta.' },
    { t: 'Cerrar en sólido', d: 'Desactivado, el plugin hace solo la operación booleana: los agujeros que tenían los objetos quedan abiertos también en el resultado. Activado, intenta de todas las formas cerrar: primero los objetos abiertos, luego el resultado, rellenando cada agujero con caras giradas como las vecinas.' },
    { t: 'Las demás opciones', d: 'Antes de la operación: reparar los sólidos quitando las aristas sueltas, propagar los materiales, optimizar los modelos pequeños, modo robusto que vuelve a intentarlo a mayor escala. Después: unir las caras en el mismo plano, suavizar las aristas, resultado como componente. Originales: mantener el objeto principal o los que unen y cortan, y ocultarlos. Cada cambio vale al momento; Cancelar deja las opciones como estaban.' },
    { t: 'El motor robo', d: 'Es un programa aparte, instalado por el instalador fuera de las carpetas de los plugins. Recibe los triángulos de los objetos, calcula con manifold-rust y devuelve el resultado, que SketchUp reconstruye con las caras, los materiales y las texturas de los originales. Dos esferas de 32.000 triángulos se unen en una décima de segundo, más o menos.' },
    { t: 'Un ejemplo concreto', d: 'Tienes un bloque de madera con un agujero debajo y quieres vaciar en él un cilindro. Pulsa Resta, haz clic en el bloque y luego en el cilindro: en una décima de segundo el cilindro se convierte en un hueco, con la veta de la madera en su sitio. Con «Cerrar en sólido» desactivado el agujero de abajo queda abierto; activado, se cierra y el bloque se convierte en un sólido.' }
  ],
  pros: ['Funciona también en elementos no sólidos: el punto fuerte', 'Seis operaciones booleanas en una barra', 'Superficies abiertas cortadas con precisión, sin caras perdidas', 'Cálculo fuera de SketchUp, sin riesgo de cierres', 'Materiales y texturas conservados', 'Un solo Ctrl+Z por operación', 'Ayuda y opciones en cinco idiomas'],
  solves: [
    { p: 'Las herramientas Sólidos de SketchUp rechazan los objetos que no son sólidos perfectos.', s: 'robo boolean hace la operación igualmente, y cierra el resultado solo si lo pides.' },
    { p: 'En modelos complejos una operación booleana puede cerrar SketchUp.', s: 'Con el motor robo el cálculo se hace en un proceso separado: si falla, el modelo no cambia.' },
    { p: 'Un modelo descargado está hecho de muchas piezas superpuestas dentro de un grupo.', s: 'La unión de un objeto las funde en un solo sólido con un clic.' }
  ],
  specs: [['Menú', 'Robo Tool › robo boolean'], ['Barra de herramientas', '6 operaciones y Opciones'], ['Requiere', 'SketchUp 2023 o posterior, Pro; motor robo para Windows y macOS (opcional)'], ['Motor', 'robo_bool_engine (Rust + manifold-rust), incluido en el instalador'], ['Deshacer', 'Un solo Ctrl+Z por operación'], ['Idiomas', 'Italiano, English, Deutsch, Français, Español']],
  installNote: 'robo boolean no está disponible para descargar.',
  unavailableNote: 'robo boolean no está disponible para descargar.'
};
I18N_TOOLBARS.es.boolean = { 'union.png': 'Unión', 'subtract.png': 'Resta', 'intersect.png': 'Intersección', 'trim.png': 'Recortar', 'split.png': 'Dividir', 'single.png': 'Unión de un objeto', 'options.png': 'Opciones' };

/* robo baseform 2.0: the button of the toolbar and the list of the shapes */
I18N_TOOLBARS.en.baseform = {"cube.png": "robo baseform: 2D and 3D shapes", "shapesTitle": "The shapes of the bar", "shape_family.svg": "2D / 3D", "shape_family.svg.d": "The first button switches between the 3D and 2D shapes; the Shape section changes colour.", "h3d": "3D shapes", "shape_cube.svg": "Cube", "shape_cube.svg.d": "Cube or box: sides linkable with the chain.", "shape_cylinder.svg": "Cylinder", "shape_cylinder.svg.d": "Radius, height and segments.", "shape_cone.svg": "Cone", "shape_cone.svg.d": "Round base ending in a point.", "shape_frustum.svg": "Frustum", "shape_frustum.svg.d": "Truncated cone: base radius and top radius.", "shape_uvsphere.svg": "UV Sphere", "shape_uvsphere.svg.d": "Sphere of meridians and parallels.", "shape_icosphere.svg": "Icosphere", "shape_icosphere.svg.d": "Sphere of triangles, subdivisions 0 to 4.", "shape_torus.svg": "Torus", "shape_torus.svg.d": "Ring with ring radius and tube radius.", "shape_helix.svg": "Helix", "shape_helix.svg.d": "3D curve: two diameters with chain, height, turns, segments.", "h2d": "2D shapes", "shape_square.svg": "Square", "shape_square.svg.d": "Rectangular face: sides linkable with the chain.", "shape_circle.svg": "Circle", "shape_circle.svg.d": "Round face: radius and segments.", "shape_spiral.svg": "Spiral", "shape_spiral.svg.d": "Flat curve: two diameters, turns, segments; it can start from the center.", "hobj": "Existing objects", "shape_object.svg": "Object", "shape_object.svg.d": "Moves or copies a group or component onto faces and lines."};
I18N_TOOLBARS.de.baseform = {"cube.png": "robo baseform: 2D- und 3D-Formen", "shapesTitle": "Die Formen der Leiste", "shape_family.svg": "2D / 3D", "shape_family.svg.d": "Der erste Knopf wechselt zwischen 3D- und 2D-Formen; der Bereich Form ändert die Farbe.", "h3d": "3D-Formen", "shape_cube.svg": "Würfel", "shape_cube.svg.d": "Würfel oder Quader: Seiten mit der Kette verbindbar.", "shape_cylinder.svg": "Zylinder", "shape_cylinder.svg.d": "Radius, Höhe und Segmente.", "shape_cone.svg": "Kegel", "shape_cone.svg.d": "Runde Basis, die in einer Spitze endet.", "shape_frustum.svg": "Kegelstumpf", "shape_frustum.svg.d": "Basisradius und oberer Radius.", "shape_uvsphere.svg": "UV-Kugel", "shape_uvsphere.svg.d": "Kugel aus Meridianen und Breitenkreisen.", "shape_icosphere.svg": "Ikosphäre", "shape_icosphere.svg.d": "Kugel aus Dreiecken, Unterteilung 0 bis 4.", "shape_torus.svg": "Torus", "shape_torus.svg.d": "Ring mit Ring- und Röhrenradius.", "shape_helix.svg": "Helix", "shape_helix.svg.d": "3D-Kurve: zwei Durchmesser mit Kette, Höhe, Windungen, Segmente.", "h2d": "2D-Formen", "shape_square.svg": "Quadrat", "shape_square.svg.d": "Rechteckige Fläche: Seiten mit der Kette verbindbar.", "shape_circle.svg": "Kreis", "shape_circle.svg.d": "Runde Fläche: Radius und Segmente.", "shape_spiral.svg": "Spirale", "shape_spiral.svg.d": "Flache Kurve: zwei Durchmesser, Windungen, Segmente; kann in der Mitte beginnen.", "hobj": "Vorhandene Objekte", "shape_object.svg": "Objekt", "shape_object.svg.d": "Verschiebt oder kopiert eine Gruppe oder Komponente auf Flächen und Linien."};
I18N_TOOLBARS.fr.baseform = {"cube.png": "robo baseform : formes 2D et 3D", "shapesTitle": "Les formes de la barre", "shape_family.svg": "2D / 3D", "shape_family.svg.d": "Le premier bouton passe des formes 3D aux formes 2D ; la section Forme change de couleur.", "h3d": "Formes 3D", "shape_cube.svg": "Cube", "shape_cube.svg.d": "Cube ou pavé : côtés reliables avec la chaîne.", "shape_cylinder.svg": "Cylindre", "shape_cylinder.svg.d": "Rayon, hauteur et segments.", "shape_cone.svg": "Cône", "shape_cone.svg.d": "Base ronde qui finit en pointe.", "shape_frustum.svg": "Tronc", "shape_frustum.svg.d": "Tronc de cône : rayon de base et rayon haut.", "shape_uvsphere.svg": "Sphère UV", "shape_uvsphere.svg.d": "Sphère de méridiens et de parallèles.", "shape_icosphere.svg": "Icosphère", "shape_icosphere.svg.d": "Sphère de triangles, subdivisions de 0 à 4.", "shape_torus.svg": "Tore", "shape_torus.svg.d": "Anneau avec rayon d’anneau et de tube.", "shape_helix.svg": "Hélice", "shape_helix.svg.d": "Courbe 3D : deux diamètres avec chaîne, hauteur, spires, segments.", "h2d": "Formes 2D", "shape_square.svg": "Carré", "shape_square.svg.d": "Face rectangulaire : côtés reliables avec la chaîne.", "shape_circle.svg": "Cercle", "shape_circle.svg.d": "Face ronde : rayon et segments.", "shape_spiral.svg": "Spirale", "shape_spiral.svg.d": "Courbe plate : deux diamètres, spires, segments ; peut partir du centre.", "hobj": "Objets existants", "shape_object.svg": "Objet", "shape_object.svg.d": "Déplace ou copie un groupe ou un composant sur les faces et les lignes."};
I18N_TOOLBARS.es.baseform = {"cube.png": "robo baseform: formas 2D y 3D", "shapesTitle": "Las formas de la barra", "shape_family.svg": "2D / 3D", "shape_family.svg.d": "El primer botón cambia entre las formas 3D y 2D; la sección Forma cambia de color.", "h3d": "Formas 3D", "shape_cube.svg": "Cubo", "shape_cube.svg.d": "Cubo o caja: lados enlazables con la cadena.", "shape_cylinder.svg": "Cilindro", "shape_cylinder.svg.d": "Radio, altura y segmentos.", "shape_cone.svg": "Cono", "shape_cone.svg.d": "Base redonda que termina en un punto.", "shape_frustum.svg": "Tronco", "shape_frustum.svg.d": "Tronco de cono: radio de base y radio superior.", "shape_uvsphere.svg": "Esfera UV", "shape_uvsphere.svg.d": "Esfera de meridianos y paralelos.", "shape_icosphere.svg": "Icosfera", "shape_icosphere.svg.d": "Esfera de triángulos, subdivisiones de 0 a 4.", "shape_torus.svg": "Toro", "shape_torus.svg.d": "Anillo con radio de anillo y de tubo.", "shape_helix.svg": "Hélice", "shape_helix.svg.d": "Curva 3D: dos diámetros con cadena, altura, espiras, segmentos.", "h2d": "Formas 2D", "shape_square.svg": "Cuadrado", "shape_square.svg.d": "Cara rectangular: lados enlazables con la cadena.", "shape_circle.svg": "Círculo", "shape_circle.svg.d": "Cara redonda: radio y segmentos.", "shape_spiral.svg": "Espiral", "shape_spiral.svg.d": "Curva plana: dos diámetros, espiras, segmentos; puede empezar en el centro.", "hobj": "Objetos existentes", "shape_object.svg": "Objeto", "shape_object.svg.d": "Mueve o copia un grupo o componente sobre caras y líneas."};

/* ======================================================================= CUT */
I18N_PLUGINS.en.cut = {
  tagline: "Cut groups and components with a plane: real geometry, in two pieces or just the section.",
  simple: "Select a group or a component, choose the plane and click: the object is really cut, not only hidden as with a section plane. Keep both pieces, delete the top or the bottom, or get only the section.",
  intro: ["robo cut cuts groups and components with a plane and makes real geometry: the pieces are new objects you can move, export or edit. A SketchUp section plane only hides part of the model.", "A closed object gets a cut face only where there is material: a tube becomes a ring, not a disc. Organic shapes and open surfaces get their full section line too."],
  main: [{"t": "Four cutting planes", "d": "Horizontal (blue), vertical red, vertical green or free hand: two clicks draw a line on the screen and the cut is square to the view. The arrow keys change the plane while you work."}, {"t": "What to get", "d": "Split in two, delete top, delete bottom or section only: a flat group with the cut faces and lines. With delete top or bottom an orange line shows the part that stays."}, {"t": "Editable cut", "d": "The original stays hidden in the cut group, with the plane and the choices: move the plane, invert the side, copy the section or remove the cut, from the right-click menu or the window."}, {"t": "Materials and solids", "d": "The cut faces take the material of the faces next to them. With Make solid a piece that is not closed after the cut is closed where possible."}, {"t": "Groups inside groups", "d": "The cut goes into every level of nested groups and components. The cut copies are made unique, so the other copies in the model do not change."}, {"t": "Whole project", "d": "With nothing selected, the plane cuts every visible group and component it meets."}],
  steps: ["Select one or more groups or components, or turn on Whole project.", "Press robo cut: the window opens and the plane follows the mouse. Choose the plane and what to get.", "Click: the cut is made, the window closes and a single Ctrl+Z undoes it."],
  how: [{"t": "Real geometry, not a section plane", "d": "Each piece is a copy of the original, made unique and cut by the plane: the faces on the other side are erased and the cut is closed with a face."}, {"t": "Only where there is material", "d": "On a closed object a ray test checks where the plane crosses the material: a tube gets a ring, an empty box only its walls."}, {"t": "Organic shapes", "d": "On open or unclosed surfaces the cut makes no loops and no face can be made: the section still holds every cut line."}, {"t": "One operation", "d": "Every cut and every change is one operation: Ctrl+Z undoes it entirely. The choices of the window stay for next time."}],
  pros: ["Real pieces, to move and export", "Cut editable afterwards too", "Sections of organic shapes too", "No external engine, Windows and macOS"],
  solves: [{"p": "A section plane only hides a part: the pieces cannot be moved or exported.", "s": "robo cut really cuts: the pieces are new objects."}, {"p": "Cutting a complex object by hand with Intersect and erasing faces takes a long time.", "s": "One click cuts everything, also inside nested groups and components."}, {"p": "You need the section of a piece of furniture or an object for a drawing.", "s": "Section only makes a flat group with the cut faces and lines."}],
  specs: [["Menu", "Robo Tool › robo cut"], ["Toolbar", "1 button"], ["Planes", "Horizontal, vertical red, vertical green, free hand"], ["Undo", "Each cut is one operation: Ctrl+Z"], ["Requires", "SketchUp 2023 or later"], ["Languages", "Italiano, English, Deutsch, Français, Español"], ["Editable", "The cut stays editable: the original is hidden in the group, so you can move the plane, invert or remove the cut"]]
};
I18N_PLUGINS.de.cut = {
  tagline: "Gruppen und Komponenten mit einer Ebene schneiden: echte Geometrie, in zwei Teilen oder nur der Schnitt.",
  simple: "Wählen Sie eine Gruppe oder Komponente, wählen Sie die Ebene und klicken Sie: Das Objekt wird wirklich geschnitten, nicht nur ausgeblendet wie mit einer Schnittebene. Behalten Sie beide Teile, löschen Sie oben oder unten, oder erhalten Sie nur den Schnitt.",
  intro: ["robo cut schneidet Gruppen und Komponenten mit einer Ebene und erzeugt echte Geometrie: Die Teile sind neue Objekte, die Sie verschieben, exportieren oder bearbeiten können. Eine Schnittebene von SketchUp blendet nur einen Teil des Modells aus.", "Ein geschlossenes Objekt erhält eine Schnittfläche nur dort, wo Material ist: Ein Rohr wird ein Ring, keine Scheibe. Auch organische Formen und offene Flächen erhalten ihre vollständige Schnittlinie."],
  main: [{"t": "Vier Schnittebenen", "d": "Horizontal (blau), vertikal rot, vertikal grün oder freihand: Zwei Klicks zeichnen eine Linie auf dem Bildschirm, und der Schnitt steht senkrecht zur Ansicht. Mit den Pfeiltasten wechseln Sie die Ebene beim Arbeiten."}, {"t": "Was Sie erhalten", "d": "In zwei teilen, oben löschen, unten löschen oder nur Schnitt: eine flache Gruppe mit den Schnittflächen und -linien. Bei oben oder unten löschen zeigt eine orange Linie den Teil, der bleibt."}, {"t": "Bearbeitbarer Schnitt", "d": "Das Original bleibt ausgeblendet in der Gruppe des Schnitts, mit Ebene und Einstellungen: Ebene verschieben, Seite umkehren, Schnitt kopieren oder den Schnitt entfernen, im Kontextmenü oder im Fenster."}, {"t": "Materialien und Volumenkörper", "d": "Die Schnittflächen übernehmen das Material der benachbarten Flächen. Mit Volumenkörper machen wird ein Teil, das nach dem Schnitt nicht geschlossen ist, wo möglich geschlossen."}, {"t": "Gruppen in Gruppen", "d": "Der Schnitt geht in jede Ebene verschachtelter Gruppen und Komponenten. Die geschnittenen Kopien werden eindeutig, die anderen Kopien im Modell ändern sich nicht."}, {"t": "Ganzes Projekt", "d": "Ohne Auswahl schneidet die Ebene jede sichtbare Gruppe und Komponente, die sie trifft."}],
  steps: ["Wählen Sie eine oder mehrere Gruppen oder Komponenten aus, oder schalten Sie Ganzes Projekt ein.", "Drücken Sie robo cut: Das Fenster öffnet sich und die Ebene folgt der Maus. Wählen Sie die Ebene und was Sie erhalten möchten.", "Klicken Sie: Der Schnitt ist fertig, das Fenster schließt sich, und ein einziges Strg+Z macht ihn rückgängig."],
  how: [{"t": "Echte Geometrie, keine Schnittebene", "d": "Jedes Teil ist eine eindeutige Kopie des Originals, von der Ebene geschnitten: Die Flächen auf der anderen Seite werden gelöscht, und der Schnitt wird mit einer Fläche geschlossen."}, {"t": "Nur wo Material ist", "d": "Bei einem geschlossenen Objekt prüft ein Strahltest, wo die Ebene das Material durchquert: Ein Rohr erhält einen Ring, ein leerer Kasten nur seine Wände."}, {"t": "Organische Formen", "d": "Auf offenen oder nicht geschlossenen Flächen bildet der Schnitt keine Schleifen, und es entsteht keine Fläche: Der Schnitt enthält trotzdem alle Schnittlinien."}, {"t": "Ein einziger Vorgang", "d": "Jeder Schnitt und jede Änderung ist ein Vorgang: Strg+Z macht ihn ganz rückgängig. Die Einstellungen des Fensters bleiben für das nächste Mal."}],
  pros: ["Echte Teile zum Verschieben und Exportieren", "Schnitt auch nachher bearbeitbar", "Schnitte auch organischer Formen", "Kein externes Programm, Windows und macOS"],
  solves: [{"p": "Eine Schnittebene blendet nur einen Teil aus: Die Teile lassen sich weder verschieben noch exportieren.", "s": "robo cut schneidet wirklich: Die Teile sind neue Objekte."}, {"p": "Ein komplexes Objekt von Hand mit Verschneiden zu schneiden und Flächen zu löschen dauert lange.", "s": "Ein Klick schneidet alles, auch in verschachtelten Gruppen und Komponenten."}, {"p": "Sie brauchen den Schnitt eines Möbels oder Objekts für eine Zeichnung.", "s": "Nur Schnitt erzeugt eine flache Gruppe mit den Schnittflächen und -linien."}],
  specs: [["Menü", "Robo Tool › robo cut"], ["Symbolleiste", "1 Schaltfläche"], ["Ebenen", "Horizontal, vertikal rot, vertikal grün, freihand"], ["Rückgängig", "Jeder Schnitt ist ein Vorgang: Strg+Z"], ["Voraussetzung", "SketchUp 2023 oder neuer"], ["Sprachen", "Italiano, English, Deutsch, Français, Español"], ["Änderbar", "Der Schnitt bleibt änderbar: das Original ist in der Gruppe versteckt, Ebene verschieben, Schnitt umkehren oder entfernen"]]
};
I18N_PLUGINS.fr.cut = {
  tagline: "Coupez groupes et composants avec un plan : de la vraie géométrie, en deux morceaux ou seulement la section.",
  simple: "Sélectionnez un groupe ou un composant, choisissez le plan et cliquez : l’objet est vraiment coupé, pas seulement caché comme avec un plan de section. Gardez les deux morceaux, supprimez le haut ou le bas, ou obtenez seulement la section.",
  intro: ["robo cut coupe les groupes et composants avec un plan et crée de la vraie géométrie : les morceaux sont de nouveaux objets à déplacer, exporter ou modifier. Un plan de section de SketchUp ne fait que cacher une partie du modèle.", "Un objet fermé reçoit une face de coupe seulement là où il y a de la matière : un tube devient un anneau, pas un disque. Les formes organiques et les surfaces ouvertes ont aussi leur ligne de section complète."],
  main: [{"t": "Quatre plans de coupe", "d": "Horizontal (bleu), vertical rouge, vertical vert ou à main levée : deux clics tracent une ligne à l’écran et la coupe est perpendiculaire à la vue. Les flèches changent le plan pendant le travail."}, {"t": "Ce que vous obtenez", "d": "Couper en deux, supprimer le haut, supprimer le bas ou section seule : un groupe plat avec les faces et les lignes de coupe. Avec supprimer le haut ou le bas, une ligne orange montre la partie qui reste."}, {"t": "Coupe modifiable", "d": "L’original reste caché dans le groupe de la coupe, avec le plan et les choix : déplacez le plan, inversez le côté, copiez la section ou supprimez la coupe, depuis le clic droit ou la fenêtre."}, {"t": "Matériaux et solides", "d": "Les faces de coupe prennent le matériau des faces voisines. Avec Rendre solide, un morceau qui n’est pas fermé après la coupe est fermé là où c’est possible."}, {"t": "Groupes dans les groupes", "d": "La coupe entre dans chaque niveau de groupes et composants imbriqués. Les copies coupées deviennent uniques, les autres copies du modèle ne changent pas."}, {"t": "Tout le projet", "d": "Sans rien sélectionner, le plan coupe tous les groupes et composants visibles qu’il rencontre."}],
  steps: ["Sélectionnez un ou plusieurs groupes ou composants, ou activez Tout le projet.", "Appuyez sur robo cut : la fenêtre s’ouvre et le plan suit la souris. Choisissez le plan et ce que vous voulez obtenir.", "Cliquez : la coupe est faite, la fenêtre se ferme et un seul Ctrl+Z l’annule."],
  how: [{"t": "De la vraie géométrie, pas un plan de section", "d": "Chaque morceau est une copie unique de l’original coupée par le plan : les faces de l’autre côté sont effacées et la coupe est fermée par une face."}, {"t": "Seulement là où il y a de la matière", "d": "Sur un objet fermé, un test de rayon vérifie où le plan traverse la matière : un tube reçoit un anneau, une boîte vide seulement ses parois."}, {"t": "Formes organiques", "d": "Sur des surfaces ouvertes ou non fermées, la coupe ne forme pas de boucles et aucune face n’est possible : la section contient quand même toutes les lignes de coupe."}, {"t": "Une seule opération", "d": "Chaque coupe et chaque modification est une opération : Ctrl+Z l’annule entièrement. Les choix de la fenêtre restent pour la fois suivante."}],
  pros: ["De vrais morceaux, à déplacer et exporter", "Coupe modifiable même après", "Sections aussi des formes organiques", "Aucun moteur externe, Windows et macOS"],
  solves: [{"p": "Un plan de section ne fait que cacher une partie : les morceaux ne se déplacent ni ne s’exportent.", "s": "robo cut coupe vraiment : les morceaux sont de nouveaux objets."}, {"p": "Couper à la main un objet complexe avec Intersecter et effacer les faces prend beaucoup de temps.", "s": "Un clic coupe tout, même dans les groupes et composants imbriqués."}, {"p": "Il vous faut la section d’un meuble ou d’un objet pour un dessin.", "s": "Section seule crée un groupe plat avec les faces et les lignes de coupe."}],
  specs: [["Menu", "Robo Tool › robo cut"], ["Barre d’outils", "1 bouton"], ["Plans", "Horizontal, vertical rouge, vertical vert, main levée"], ["Annulation", "Chaque coupe est une opération : Ctrl+Z"], ["Nécessite", "SketchUp 2023 ou ultérieur"], ["Langues", "Italiano, English, Deutsch, Français, Español"], ["Modifiable", "La coupe reste modifiable : l’original est caché dans le groupe, on peut déplacer le plan, inverser ou retirer la coupe"]]
};
I18N_PLUGINS.es.cut = {
  tagline: "Corta grupos y componentes con un plano: geometría real, en dos piezas o solo la sección.",
  simple: "Selecciona un grupo o un componente, elige el plano y haz clic: el objeto se corta de verdad, no solo se oculta como con un plano de sección. Conserva las dos piezas, borra la parte de arriba o de abajo, u obtén solo la sección.",
  intro: ["robo cut corta grupos y componentes con un plano y crea geometría real: las piezas son objetos nuevos que puedes mover, exportar o modificar. Un plano de sección de SketchUp solo oculta una parte del modelo.", "Un objeto cerrado recibe cara de corte solo donde hay material: un tubo se convierte en un anillo, no en un disco. Las formas orgánicas y las superficies abiertas también tienen su línea de sección completa."],
  main: [{"t": "Cuatro planos de corte", "d": "Horizontal (azul), vertical rojo, vertical verde o a mano alzada: dos clics dibujan una línea en la pantalla y el corte es perpendicular a la vista. Con las flechas cambias de plano mientras trabajas."}, {"t": "Qué obtener", "d": "Dividir en dos, borrar arriba, borrar abajo o solo sección: un grupo plano con las caras y las líneas de corte. Con borrar arriba o abajo una línea naranja muestra la parte que queda."}, {"t": "Corte editable", "d": "El original queda oculto en el grupo del corte, con el plano y las opciones: mueve el plano, invierte el lado, copia la sección o quita el corte, desde el clic derecho o la ventana."}, {"t": "Materiales y sólidos", "d": "Las caras de corte toman el material de las caras vecinas. Con Hacer sólido, una pieza que no queda cerrada después del corte se cierra donde se puede."}, {"t": "Grupos dentro de grupos", "d": "El corte entra en cada nivel de grupos y componentes anidados. Las copias cortadas se vuelven únicas, así las demás copias del modelo no cambian."}, {"t": "Todo el proyecto", "d": "Sin seleccionar nada, el plano corta todos los grupos y componentes visibles que encuentra."}],
  steps: ["Selecciona uno o varios grupos o componentes, o enciende Todo el proyecto.", "Pulsa robo cut: se abre la ventana y el plano sigue al ratón. Elige el plano y qué obtener.", "Haz clic: el corte está hecho, la ventana se cierra y un solo Ctrl+Z lo deshace."],
  how: [{"t": "Geometría real, no un plano de sección", "d": "Cada pieza es una copia única del original cortada por el plano: las caras del otro lado se borran y el corte se cierra con una cara."}, {"t": "Solo donde hay material", "d": "En un objeto cerrado una prueba con un rayo comprueba dónde el plano atraviesa el material: un tubo recibe un anillo, una caja vacía solo sus paredes."}, {"t": "Formas orgánicas", "d": "En superficies abiertas o no cerradas el corte no forma anillos y no se puede hacer una cara: la sección contiene igualmente todas las líneas de corte."}, {"t": "Una sola operación", "d": "Cada corte y cada cambio es una operación: Ctrl+Z la deshace por completo. Las opciones de la ventana quedan para la próxima vez."}],
  pros: ["Piezas reales, para mover y exportar", "Corte editable también después", "Secciones también de formas orgánicas", "Sin motor externo, Windows y macOS"],
  solves: [{"p": "Un plano de sección solo oculta una parte: las piezas no se pueden mover ni exportar.", "s": "robo cut corta de verdad: las piezas son objetos nuevos."}, {"p": "Cortar a mano un objeto complejo con Intersecar y borrar caras lleva mucho tiempo.", "s": "Un clic lo corta todo, también dentro de grupos y componentes anidados."}, {"p": "Necesitas la sección de un mueble o de un objeto para un dibujo.", "s": "Solo sección crea un grupo plano con las caras y las líneas de corte."}],
  specs: [["Menú", "Robo Tool › robo cut"], ["Barra de herramientas", "1 botón"], ["Planos", "Horizontal, vertical rojo, vertical verde, mano alzada"], ["Deshacer", "Cada corte es una operación: Ctrl+Z"], ["Requiere", "SketchUp 2023 o posterior"], ["Idiomas", "Italiano, English, Deutsch, Français, Español"], ["Editable", "El corte sigue siendo editable: el original queda oculto en el grupo, se puede mover el plano, invertir o quitar el corte"]]
};
I18N_TOOLBARS.en.cut = { 'cut.png': "robo cut: cut with a plane" };
I18N_TOOLBARS.de.cut = { 'cut.png': "robo cut: mit einer Ebene schneiden" };
I18N_TOOLBARS.fr.cut = { 'cut.png': "robo cut : couper avec un plan" };
I18N_TOOLBARS.es.cut = { 'cut.png': "robo cut: cortar con un plano" };

/* ================================================================ EXTRUDEBOT */
I18N_PLUGINS.en.extrudebot = {
  tagline: "Extrudes a face along a path, like Follow Me, but with flat quads, a live preview and an editable path.",
  simple: "Click the face of the profile and the path: the preview shows the extrusion at once. Choose whether the profile follows the path or stays upright and press Enter. With Editable the path stays in the group: double click and move its points, and the extrusion is made again.",
  intro: ["robo extrudeBot extrudes a face (the profile) along a path of edges, like SketchUp’s Follow Me tool. The menu is a bar in the view, as in robo baseform: choose the face and the path with the mouse and see the extrusion as a preview before building it.", "With Follows the path, the normal choice, the sides are made only of flat quads, with no triangles: ready for SubD and QuadFace Tools. With Stays upright the profile never tilts, for railings, roads, rails and low walls on sloping ground."],
  main: [{"t": "Two extrusion modes", "d": "Follows the path: the profile stays square to the path and follows it without twisting, with flat quads. Stays upright: the profile stays upright along the blue, red or green axis or a custom direction, also taken from an edge."}, {"t": "Live preview", "d": "The extrusion is drawn in blue in the model without building it and changes with every choice. Under the bar: the points of the path, how many faces will be made and whether all the quads are flat."}, {"t": "Path as in robo spacing tool", "d": "A click takes a segment (a curve whole), Shift + click lengthens or shortens the path up to the segment clicked, Full line takes the whole line. Face and path also inside groups and components."}, {"t": "Editable path", "d": "With Editable the extrusion is a group that keeps its path: double click, drag a point or a whole line and the shape is made again. Right click: delete or insert a point. Ctrl+Z undoes it all together."}, {"t": "V key: only the path", "d": "While you edit the path, V hides the extrusion and shows only the path; the Space bar switches from the points to the direct editing of lines and curves. Leaving the group shows the extrusion again."}, {"t": "Rotation and options", "d": "The profile can turn from start to end (twisted ribbons and columns). Parallel sides, soft curves, end faces, group and profile square to the path."}],
  steps: ["Draw the profile as a face at the start of the path and press robo extrudeBot: the bar appears at the top of the view.", "Click the face, then the path (Shift + click to lengthen it, Full line for the whole line): the extrusion appears as a preview.", "Choose the mode and the options and press Enter or the ✓ button: the extrusion is built, a single Ctrl+Z undoes it."],
  how: [{"t": "Flat quads", "d": "Every strip is the profile of its segment moved along it, and at the corners the profiles meet on the plane halfway between the two segments: so all the quads of the sides are flat, with no triangles."}, {"t": "The profile where it is needed", "d": "An open path starts at the end nearest to the profile; with Square to path the profile is straightened and brought to the first point of the path."}, {"t": "Editing later", "d": "The Editable group keeps the path and the recipe inside (profile, mode, options): moving a point makes the shape again with the same choices."}, {"t": "One operation", "d": "Every extrusion and every change of the path is one operation: Ctrl+Z undoes it all. The choices of the bar stay for the next time."}],
  pros: ["Only flat quads, ready for SubD", "Preview before building", "Path editable afterwards", "Bar in the view, Windows and macOS"],
  solves: [{"p": "Follow Me tilts the profile and leaves triangles and twisted faces.", "s": "Follows the path builds only flat quads; Stays upright never tilts the profile."}, {"p": "To change the path of an extrusion you have to make it again from scratch.", "s": "With Editable you move the points or the lines and the shape is made again by itself."}, {"p": "You cannot see the result until it is built.", "s": "The live preview shows it at every choice."}],
  specs: [["Menu", "Robo Tool › robo extrudeBot"], ["Toolbar", "1 button"], ["Modes", "Follows the path, Stays upright"], ["Undo", "Each extrusion is one operation: Ctrl+Z"], ["Requires", "SketchUp 2023 or later"], ["Languages", "Italiano, English, Deutsch, Français, Español"], ["Editable", "The extrusion keeps its path and recipe: move a point and the shape is rebuilt by itself"]]
};

I18N_PLUGINS.de.extrudebot = {
  tagline: "Extrudiert eine Fläche entlang eines Pfads, wie Folge mir, aber mit ebenen Vierecken, Live-Vorschau und änderbarem Pfad.",
  simple: "Klicken Sie die Fläche des Profils und den Pfad: Die Vorschau zeigt die Extrusion sofort. Wählen Sie, ob das Profil dem Pfad folgt oder aufrecht bleibt, und drücken Sie Eingabe. Mit Änderbar bleibt der Pfad in der Gruppe: Doppelklick, Punkte verschieben, und die Extrusion wird neu gebaut.",
  intro: ["robo extrudeBot extrudiert eine Fläche (das Profil) entlang eines Pfads aus Kanten, wie das Werkzeug Folge mir von SketchUp. Das Menü ist eine Leiste in der Ansicht, wie bei robo baseform: Fläche und Pfad wählen Sie mit der Maus und sehen die Extrusion als Vorschau, bevor sie gebaut wird.", "Mit Folgt dem Pfad, der normalen Wahl, bestehen die Seiten nur aus ebenen Vierecken ohne Dreiecke: bereit für SubD und QuadFace Tools. Mit Bleibt aufrecht kippt das Profil nie, für Geländer, Straßen, Schienen und Mäuerchen auf geneigtem Gelände."],
  main: [{"t": "Zwei Extrusionsarten", "d": "Folgt dem Pfad: Das Profil bleibt rechtwinklig zum Pfad und folgt ihm ohne Verdrehen, mit ebenen Vierecken. Bleibt aufrecht: Das Profil bleibt aufrecht entlang der blauen, roten oder grünen Achse oder einer eigenen Richtung, auch von einer Kante."}, {"t": "Live-Vorschau", "d": "Die Extrusion wird blau im Modell gezeichnet, ohne sie zu bauen, und ändert sich bei jeder Wahl. Unter der Leiste: die Punkte des Pfads, wie viele Flächen entstehen und ob alle Vierecke eben sind."}, {"t": "Pfad wie in robo spacing tool", "d": "Ein Klick nimmt einen Abschnitt (eine Kurve ganz), Umschalt + Klick verlängert oder kürzt den Pfad bis zum geklickten Abschnitt, Ganze Linie nimmt die ganze Linie. Fläche und Pfad auch in Gruppen und Komponenten."}, {"t": "Änderbarer Pfad", "d": "Mit Änderbar ist die Extrusion eine Gruppe, die ihren Pfad behält: Doppelklick, einen Punkt oder eine ganze Linie ziehen, und die Form wird neu gebaut. Rechtsklick: Punkt löschen oder einfügen. Strg+Z macht alles zusammen rückgängig."}, {"t": "Taste V: nur der Pfad", "d": "Beim Ändern des Pfads blendet V die Extrusion aus und zeigt nur den Pfad; die Leertaste wechselt von den Punkten zum direkten Ändern von Linien und Kurven. Beim Verlassen der Gruppe ist die Extrusion wieder sichtbar."}, {"t": "Drehung und Optionen", "d": "Das Profil kann sich vom Anfang bis zum Ende drehen (gedrehte Bänder und Säulen). Parallele Seiten, weiche Kurven, Endflächen, Gruppe und Profil rechtwinklig zum Pfad."}],
  steps: ["Zeichnen Sie das Profil als Fläche am Anfang des Pfads und drücken Sie robo extrudeBot: Die Leiste erscheint oben in der Ansicht.", "Klicken Sie die Fläche, dann den Pfad (Umschalt + Klick zum Verlängern, Ganze Linie für die ganze Linie): Die Extrusion erscheint als Vorschau.", "Wählen Sie Art und Optionen und drücken Sie Eingabe oder den Knopf ✓: Die Extrusion wird gebaut, ein einziges Strg+Z macht sie rückgängig."],
  how: [{"t": "Ebene Vierecke", "d": "Jeder Streifen ist das Profil seines Abschnitts, entlang verschoben, und an den Ecken treffen sich die Profile auf der Ebene in der Mitte zwischen den beiden Abschnitten: So sind alle Vierecke der Seiten eben, ohne Dreiecke."}, {"t": "Das Profil, wo es gebraucht wird", "d": "Ein offener Pfad beginnt am Ende, das dem Profil am nächsten ist; mit Rechtwinklig wird das Profil aufgerichtet und an den ersten Punkt des Pfads gebracht."}, {"t": "Später ändern", "d": "Die Gruppe Änderbar enthält den Pfad und das Rezept (Profil, Art, Optionen): Wird ein Punkt verschoben, wird die Form mit denselben Einstellungen neu gebaut."}, {"t": "Ein einziger Vorgang", "d": "Jede Extrusion und jede Änderung des Pfads ist ein Vorgang: Strg+Z macht ihn ganz rückgängig. Die Wahl in der Leiste bleibt für das nächste Mal."}],
  pros: ["Nur ebene Vierecke, bereit für SubD", "Vorschau vor dem Bauen", "Pfad auch danach änderbar", "Leiste in der Ansicht, Windows und macOS"],
  solves: [{"p": "Folge mir kippt das Profil und hinterlässt Dreiecke und verdrehte Flächen.", "s": "Folgt dem Pfad baut nur ebene Vierecke; Bleibt aufrecht kippt das Profil nie."}, {"p": "Um den Pfad einer Extrusion zu ändern, muss man sie neu machen.", "s": "Mit Änderbar verschieben Sie Punkte oder Linien, und die Form wird von selbst neu gebaut."}, {"p": "Das Ergebnis ist erst nach dem Bauen zu sehen.", "s": "Die Live-Vorschau zeigt es bei jeder Wahl."}],
  specs: [["Menü", "Robo Tool › robo extrudeBot"], ["Symbolleiste", "1 Schaltfläche"], ["Arten", "Folgt dem Pfad, Bleibt aufrecht"], ["Rückgängig", "Jede Extrusion ist ein Vorgang: Strg+Z"], ["Voraussetzung", "SketchUp 2023 oder neuer"], ["Sprachen", "Italiano, English, Deutsch, Français, Español"], ["Änderbar", "Die Extrusion behält Pfad und Rezept: Punkt verschieben und die Form baut sich neu auf"]]
};

I18N_PLUGINS.fr.extrudebot = {
  tagline: "Extrude une face le long d’un chemin, comme Suivez-moi, mais avec des quadrilatères plans, un aperçu en direct et un chemin modifiable.",
  simple: "Cliquez la face du profil et le chemin : l’aperçu montre l’extrusion tout de suite. Choisissez si le profil suit le chemin ou reste vertical et appuyez sur Entrée. Avec Modifiable le chemin reste dans le groupe : double-clic, déplacez ses points, et l’extrusion est refaite.",
  intro: ["robo extrudeBot extrude une face (le profil) le long d’un chemin d’arêtes, comme l’outil Suivez-moi de SketchUp. Le menu est une barre dans la vue, comme dans robo baseform : choisissez la face et le chemin à la souris et voyez l’extrusion en aperçu avant de la construire.", "Avec Suit le chemin, le choix normal, les côtés ne sont faits que de quadrilatères plans, sans triangles : prêts pour SubD et QuadFace Tools. Avec Reste vertical le profil ne s’incline jamais, pour les rampes, routes, rails et murets sur un terrain en pente."],
  main: [{"t": "Deux modes d’extrusion", "d": "Suit le chemin : le profil reste perpendiculaire au chemin et le suit sans se vriller, avec des quadrilatères plans. Reste vertical : le profil reste droit le long de l’axe bleu, rouge, vert ou d’une direction libre, prise aussi d’une arête."}, {"t": "Aperçu en direct", "d": "L’extrusion est dessinée en bleu dans le modèle sans la construire et change à chaque choix. Sous la barre : les points du chemin, combien de faces vont naître et si tous les quadrilatères sont plans."}, {"t": "Chemin comme dans robo spacing tool", "d": "Un clic prend un segment (une courbe entière), Maj + clic allonge ou raccourcit le chemin jusqu’au segment cliqué, Ligne entière prend toute la ligne. Face et chemin aussi dans des groupes et composants."}, {"t": "Chemin modifiable", "d": "Avec Modifiable l’extrusion est un groupe qui garde son chemin : double-clic, faites glisser un point ou une ligne entière et la forme est refaite. Clic droit : supprimer ou insérer un point. Ctrl+Z annule tout ensemble."}, {"t": "Touche V : seulement le chemin", "d": "Pendant la modification du chemin, V masque l’extrusion et ne montre que le chemin ; la barre d’espace passe des points à la modification directe des lignes et courbes. En quittant le groupe l’extrusion redevient visible."}, {"t": "Rotation et options", "d": "Le profil peut tourner du début à la fin (rubans et colonnes torses). Côtés parallèles, courbes douces, faces de bout, groupe et profil perpendiculaire au chemin."}],
  steps: ["Dessinez le profil comme une face au début du chemin et appuyez sur robo extrudeBot : la barre apparaît en haut de la vue.", "Cliquez la face, puis le chemin (Maj + clic pour l’allonger, Ligne entière pour toute la ligne) : l’extrusion apparaît en aperçu.", "Choisissez le mode et les options et appuyez sur Entrée ou le bouton ✓ : l’extrusion est construite, un seul Ctrl+Z l’annule."],
  how: [{"t": "Quadrilatères plans", "d": "Chaque bande est le profil de son tronçon déplacé le long de celui-ci, et aux angles les profils se rencontrent sur le plan à mi-chemin entre les deux tronçons : ainsi tous les quadrilatères des côtés sont plans, sans triangles."}, {"t": "Le profil là où il faut", "d": "Un chemin ouvert part de l’extrémité la plus proche du profil ; avec Perpendiculaire le profil est redressé et amené sur le premier point du chemin."}, {"t": "Modifier ensuite", "d": "Le groupe Modifiable garde le chemin et la recette (profil, mode, options) : en déplaçant un point la forme est refaite avec les mêmes choix."}, {"t": "Une seule opération", "d": "Chaque extrusion et chaque modification du chemin est une seule opération : Ctrl+Z l’annule entièrement. Les choix de la barre restent pour la fois suivante."}],
  pros: ["Seulement des quadrilatères plans, prêts pour SubD", "Aperçu avant de construire", "Chemin modifiable ensuite", "Barre dans la vue, Windows et macOS"],
  solves: [{"p": "Suivez-moi incline le profil et laisse des triangles et des faces tordues.", "s": "Suit le chemin construit seulement des quadrilatères plans ; Reste vertical n’incline jamais le profil."}, {"p": "Pour changer le chemin d’une extrusion il faut la refaire depuis le début.", "s": "Avec Modifiable vous déplacez les points ou les lignes et la forme se refait toute seule."}, {"p": "On ne voit pas le résultat avant de le construire.", "s": "L’aperçu en direct le montre à chaque choix."}],
  specs: [["Menu", "Robo Tool › robo extrudeBot"], ["Barre d'outils", "1 bouton"], ["Modes", "Suit le chemin, Reste vertical"], ["Annulation", "Chaque extrusion est une opération : Ctrl+Z"], ["Requis", "SketchUp 2023 ou ultérieur"], ["Langues", "Italiano, English, Deutsch, Français, Español"], ["Modifiable", "L’extrusion garde son chemin et sa recette : déplacez un point et la forme se refait toute seule"]]
};

I18N_PLUGINS.es.extrudebot = {
  tagline: "Extruye una cara a lo largo de un camino, como Sígueme, pero con cuadriláteros planos, vista previa en vivo y camino editable.",
  simple: "Haz clic en la cara del perfil y en el camino: la vista previa muestra la extrusión enseguida. Elige si el perfil sigue el camino o queda vertical y pulsa Intro. Con Editable el camino se queda en el grupo: doble clic, mueves sus puntos y la extrusión se rehace.",
  intro: ["robo extrudeBot extruye una cara (el perfil) a lo largo de un camino de aristas, como la herramienta Sígueme de SketchUp. El menú es una barra en la vista, como en robo baseform: eliges la cara y el camino con el ratón y ves la extrusión en vista previa antes de construirla.", "Con Sigue el camino, la elección normal, los lados se hacen solo de cuadriláteros planos, sin triángulos: listos para SubD y QuadFace Tools. Con Queda vertical el perfil nunca se inclina, para barandillas, carreteras, vías y muretes en un terreno inclinado."],
  main: [{"t": "Dos modos de extrusión", "d": "Sigue el camino: el perfil queda perpendicular al camino y lo sigue sin retorcerse, con cuadriláteros planos. Queda vertical: el perfil queda recto a lo largo del eje azul, rojo, verde o de una dirección libre, tomada también de una arista."}, {"t": "Vista previa en vivo", "d": "La extrusión se dibuja en azul en el modelo sin construirla y cambia con cada elección. Bajo la barra: los puntos del camino, cuántas caras nacerán y si todos los cuadriláteros son planos."}, {"t": "Camino como en robo spacing tool", "d": "Un clic toma un tramo (una curva entera), Mayús + clic alarga o acorta el camino hasta el tramo pulsado, Línea entera toma toda la línea. Cara y camino también dentro de grupos y componentes."}, {"t": "Camino editable", "d": "Con Editable la extrusión es un grupo que conserva su camino: doble clic, arrastras un nodo o una línea entera y la forma se rehace. Botón derecho: eliminar o insertar un nodo. Ctrl+Z lo deshace todo junto."}, {"t": "Tecla V: solo el camino", "d": "Mientras editas el camino, V oculta la extrusión y muestra solo el camino; la barra espaciadora pasa de los nodos a la edición directa de líneas y curvas. Al salir del grupo la extrusión vuelve a verse."}, {"t": "Rotación y opciones", "d": "El perfil puede girar del inicio al final (cintas y columnas salomónicas). Lados paralelos, curvas suaves, caras finales, grupo y perfil perpendicular al camino."}],
  steps: ["Dibuja el perfil como cara al principio del camino y pulsa robo extrudeBot: la barra aparece arriba en la vista.", "Haz clic en la cara y luego en el camino (Mayús + clic para alargarlo, Línea entera para toda la línea): la extrusión aparece en vista previa.", "Elige el modo y las opciones y pulsa Intro o el botón ✓: la extrusión se construye, un solo Ctrl+Z la deshace."],
  how: [{"t": "Cuadriláteros planos", "d": "Cada franja es el perfil de su tramo desplazado a lo largo de él, y en las esquinas los perfiles se encuentran en el plano a medio camino entre los dos tramos: así todos los cuadriláteros de los lados son planos, sin triángulos."}, {"t": "El perfil donde hace falta", "d": "Un camino abierto empieza en el extremo más cercano al perfil; con Perpendicular el perfil se endereza y se lleva al primer punto del camino."}, {"t": "Editar después", "d": "El grupo Editable guarda dentro el camino y la receta (perfil, modo, opciones): al mover un punto la forma se rehace con las mismas elecciones."}, {"t": "Una sola operación", "d": "Cada extrusión y cada cambio del camino es una sola operación: Ctrl+Z la deshace entera. Las elecciones de la barra se mantienen para la próxima vez."}],
  pros: ["Solo cuadriláteros planos, listos para SubD", "Vista previa antes de construir", "Camino editable después", "Barra en la vista, Windows y macOS"],
  solves: [{"p": "Sígueme inclina el perfil y deja triángulos y caras torcidas.", "s": "Sigue el camino construye solo cuadriláteros planos; Queda vertical nunca inclina el perfil."}, {"p": "Para cambiar el camino de una extrusión hay que rehacerla desde cero.", "s": "Con Editable mueves los puntos o las líneas y la forma se rehace sola."}, {"p": "No se ve el resultado hasta construirlo.", "s": "La vista previa en vivo lo muestra con cada elección."}],
  specs: [["Menú", "Robo Tool › robo extrudeBot"], ["Barra de herramientas", "1 botón"], ["Modos", "Sigue el camino, Queda vertical"], ["Deshacer", "Cada extrusión es una operación: Ctrl+Z"], ["Requiere", "SketchUp 2023 o posterior"], ["Idiomas", "Italiano, English, Deutsch, Français, Español"], ["Editable", "La extrusión conserva su ruta y receta: mueves un punto y la forma se rehace sola"]]
};
I18N_TOOLBARS.en.extrudebot = { 'extrudebot.png': "robo extrudeBot: extrude along a path" };
I18N_TOOLBARS.de.extrudebot = { 'extrudebot.png': "robo extrudeBot: entlang eines Pfads extrudieren" };
I18N_TOOLBARS.fr.extrudebot = { 'extrudebot.png': "robo extrudeBot : extruder le long d’un chemin" };
I18N_TOOLBARS.es.extrudebot = { 'extrudebot.png': "robo extrudeBot: extruir a lo largo de un camino" };

/* ==================================================================== REAXIS */
I18N_PLUGINS.en.reaxis = {
  tagline: "Moves and aligns the axes of groups and components: the geometry stays exactly where it is.",
  simple: "Select groups or components, click on the cube the point where the origin goes (a corner, the middle of an edge, the center of a face or of the object), choose the orientation and press Apply. Only the axes change: the object does not move.",
  intro: ["robo reaxis changes the axes of groups and components without moving the geometry. It helps before rotating, scaling or aligning an object, or to have the origin of a component at a handy point for inserting it.", "If a component has several copies, they all change together and none of them moves. One Ctrl+Z undoes everything."],
  main: [{"t": "Origin on the cube", "d": "The cube of the window is the box of the object: click one of the 27 nodes (corners, middles of the edges, centers of the faces, center) and the origin goes there. Moving over the nodes shows where they are: front, middle or back."}, {"t": "Three orientations", "d": "Keep: the directions do not change. Model: the axes become parallel to those of the model. Fit: the axes follow the geometry, with Z square to the largest face."}, {"t": "All the copies together", "d": "On a component the axes of the definition change: all the copies stay in their place and take the new axes."}, {"t": "Several objects at once", "d": "Works on all the selected groups and components; locked objects are skipped."}, {"t": "Settings", "d": "From the Settings (gear or menu) the command can apply the last choices at once without opening the window, and the window can close after Apply."}],
  steps: ["Select one or more groups or components.", "Press robo reaxis, click the node of the origin on the cube and choose the orientation.", "Press Apply: the axes change, the geometry stays where it is. One Ctrl+Z undoes everything."],
  how: [{"t": "Only the axes", "d": "The geometry inside the group or the definition is moved the opposite way of the axes: in the model nothing moves."}, {"t": "Good to know", "d": "With several copies of the same component selected, the first one decides. With different scales on the axes only the origin moves; with mirrored objects Model does not change the direction."}],
  pros: ["The geometry does not move", "Origin at 27 points with one click", "All the copies of a component together", "Windows and macOS"],
  solves: [{"p": "The axes of a group or component are at an awkward point or crooked.", "s": "One click on the cube and Apply put them where they are needed, without moving anything."}, {"p": "Changing the axes by hand with Change Axes means entering the object and clicking three points.", "s": "robo reaxis does it for all the selected objects at once."}],
  specs: [["Menu", "Robo Tool › robo reaxis (with the Settings)"], ["Toolbar", "1 button"], ["Undo", "One operation: Ctrl+Z"], ["Requires", "SketchUp 2023 or later"], ["Languages", "Italiano, English, Deutsch, Français, Español"]]
};

I18N_PLUGINS.de.reaxis = {
  tagline: "Verschiebt und richtet die Achsen von Gruppen und Komponenten aus: Die Geometrie bleibt genau, wo sie ist.",
  simple: "Wählen Sie Gruppen oder Komponenten, klicken Sie auf dem Würfel den Punkt für den Ursprung (eine Ecke, die Mitte einer Kante, die Mitte einer Fläche oder des Objekts), wählen Sie die Ausrichtung und drücken Sie Anwenden. Nur die Achsen ändern sich: Das Objekt bewegt sich nicht.",
  intro: ["robo reaxis ändert die Achsen von Gruppen und Komponenten, ohne die Geometrie zu verschieben. Das hilft vor dem Drehen, Skalieren oder Ausrichten eines Objekts oder um den Ursprung einer Komponente an einen praktischen Punkt zum Einfügen zu legen.", "Hat eine Komponente mehrere Kopien, ändern sich alle zusammen und keine bewegt sich. Ein einziges Strg+Z macht alles rückgängig."],
  main: [{"t": "Ursprung auf dem Würfel", "d": "Der Würfel des Fensters ist der Rahmen des Objekts: Klicken Sie einen der 27 Knoten (Ecken, Kantenmitten, Flächenmitten, Mitte) an, und der Ursprung kommt dorthin. Über den Knoten sehen Sie, wo sie liegen: vorn, in der Mitte oder hinten."}, {"t": "Drei Ausrichtungen", "d": "Behalten: Die Richtungen ändern sich nicht. Modell: Die Achsen werden parallel zu denen des Modells. Anpassen: Die Achsen folgen der Geometrie, mit Z senkrecht zur größten Fläche."}, {"t": "Alle Kopien zusammen", "d": "Bei einer Komponente ändern sich die Achsen der Definition: Alle Kopien bleiben an ihrem Platz und erhalten die neuen Achsen."}, {"t": "Mehrere Objekte auf einmal", "d": "Gilt für alle ausgewählten Gruppen und Komponenten; gesperrte Objekte werden übersprungen."}, {"t": "Einstellungen", "d": "In den Einstellungen (Zahnrad oder Menü) kann der Befehl die letzten Einstellungen sofort ohne Fenster anwenden, und das Fenster kann sich nach Anwenden schließen."}],
  steps: ["Wählen Sie eine oder mehrere Gruppen oder Komponenten aus.", "Drücken Sie robo reaxis, klicken Sie auf dem Würfel den Knoten des Ursprungs an und wählen Sie die Ausrichtung.", "Drücken Sie Anwenden: Die Achsen ändern sich, die Geometrie bleibt, wo sie ist. Ein einziges Strg+Z macht alles rückgängig."],
  how: [{"t": "Nur die Achsen", "d": "Die Geometrie in der Gruppe oder Definition wird entgegengesetzt zu den Achsen verschoben: Im Modell bewegt sich nichts."}, {"t": "Gut zu wissen", "d": "Sind mehrere Kopien derselben Komponente ausgewählt, entscheidet die erste. Bei unterschiedlicher Skalierung der Achsen ändert sich nur der Ursprung; bei gespiegelten Objekten ändert Modell die Richtung nicht."}],
  pros: ["Die Geometrie bewegt sich nicht", "Ursprung an 27 Punkten mit einem Klick", "Alle Kopien einer Komponente zusammen", "Windows und macOS"],
  solves: [{"p": "Die Achsen einer Gruppe oder Komponente liegen ungünstig oder schief.", "s": "Ein Klick auf den Würfel und Anwenden legen sie dorthin, wo sie gebraucht werden, ohne etwas zu verschieben."}, {"p": "Achsen von Hand mit Achsen ändern zu setzen heißt, das Objekt zu öffnen und drei Punkte zu klicken.", "s": "robo reaxis macht es für alle ausgewählten Objekte auf einmal."}],
  specs: [["Menü", "Robo Tool › robo reaxis (mit den Einstellungen)"], ["Symbolleiste", "1 Schaltfläche"], ["Rückgängig", "Ein Vorgang: Strg+Z"], ["Voraussetzung", "SketchUp 2023 oder neuer"], ["Sprachen", "Italiano, English, Deutsch, Français, Español"]]
};

I18N_PLUGINS.fr.reaxis = {
  tagline: "Déplace et aligne les axes des groupes et composants : la géométrie reste exactement où elle est.",
  simple: "Sélectionnez des groupes ou composants, cliquez sur le cube le point où va l’origine (un coin, le milieu d’une arête, le centre d’une face ou de l’objet), choisissez l’orientation et appuyez sur Appliquer. Seuls les axes changent : l’objet ne bouge pas.",
  intro: ["robo reaxis change les axes des groupes et composants sans déplacer la géométrie. C’est utile avant de tourner, mettre à l’échelle ou aligner un objet, ou pour avoir l’origine d’un composant à un point pratique pour l’insérer.", "Si un composant a plusieurs copies, elles changent toutes ensemble et aucune ne bouge. Un seul Ctrl+Z annule tout."],
  main: [{"t": "Origine sur le cube", "d": "Le cube de la fenêtre est la boîte de l’objet : cliquez l’un des 27 nœuds (coins, milieux des arêtes, centres des faces, centre) et l’origine va là. En passant sur les nœuds vous voyez où ils sont : devant, au centre ou derrière."}, {"t": "Trois orientations", "d": "Garder : les directions ne changent pas. Modèle : les axes deviennent parallèles à ceux du modèle. Ajuster : les axes suivent la géométrie, avec Z perpendiculaire à la plus grande face."}, {"t": "Toutes les copies ensemble", "d": "Sur un composant les axes de la définition changent : toutes les copies restent à leur place et prennent les nouveaux axes."}, {"t": "Plusieurs objets à la fois", "d": "Vaut pour tous les groupes et composants sélectionnés ; les objets verrouillés sont ignorés."}, {"t": "Réglages", "d": "Dans les Réglages (engrenage ou menu) la commande peut appliquer aussitôt les derniers choix sans ouvrir la fenêtre, et la fenêtre peut se fermer après Appliquer."}],
  steps: ["Sélectionnez un ou plusieurs groupes ou composants.", "Appuyez sur robo reaxis, cliquez sur le cube le nœud de l’origine et choisissez l’orientation.", "Appuyez sur Appliquer : les axes changent, la géométrie reste où elle est. Un seul Ctrl+Z annule tout."],
  how: [{"t": "Seulement les axes", "d": "La géométrie dans le groupe ou la définition est déplacée dans le sens contraire des axes : dans le modèle rien ne bouge."}, {"t": "Bon à savoir", "d": "Avec plusieurs copies du même composant sélectionnées, la première décide. Avec des échelles différentes sur les axes seule l’origine change ; avec des objets en miroir Modèle ne change pas la direction."}],
  pros: ["La géométrie ne bouge pas", "Origine en 27 points d’un clic", "Toutes les copies d’un composant ensemble", "Windows et macOS"],
  solves: [{"p": "Les axes d’un groupe ou d’un composant sont à un endroit peu pratique ou de travers.", "s": "Un clic sur le cube et Appliquer les mettent où il faut, sans rien déplacer."}, {"p": "Changer les axes à la main avec Modifier les axes oblige à entrer dans l’objet et cliquer trois points.", "s": "robo reaxis le fait pour tous les objets sélectionnés à la fois."}],
  specs: [["Menu", "Robo Tool › robo reaxis (avec les Réglages)"], ["Barre d'outils", "1 bouton"], ["Annulation", "Une opération : Ctrl+Z"], ["Requis", "SketchUp 2023 ou ultérieur"], ["Langues", "Italiano, English, Deutsch, Français, Español"]]
};

I18N_PLUGINS.es.reaxis = {
  tagline: "Mueve y alinea los ejes de grupos y componentes: la geometría se queda exactamente donde está.",
  simple: "Selecciona grupos o componentes, haz clic en el cubo en el punto donde va el origen (una esquina, la mitad de una arista, el centro de una cara o del objeto), elige la orientación y pulsa Aplicar. Solo cambian los ejes: el objeto no se mueve.",
  intro: ["robo reaxis cambia los ejes de grupos y componentes sin mover la geometría. Es útil antes de girar, escalar o alinear un objeto, o para tener el origen de un componente en un punto cómodo para insertarlo.", "Si un componente tiene varias copias, cambian todas juntas y ninguna se mueve. Un solo Ctrl+Z lo deshace todo."],
  main: [{"t": "Origen en el cubo", "d": "El cubo de la ventana es la caja del objeto: haces clic en uno de los 27 nodos (esquinas, mitades de las aristas, centros de las caras, centro) y el origen va allí. Al pasar sobre los nodos ves dónde están: delante, en el centro o detrás."}, {"t": "Tres orientaciones", "d": "Mantener: las direcciones no cambian. Modelo: los ejes quedan paralelos a los del modelo. Ajustar: los ejes siguen la geometría, con Z perpendicular a la cara más grande."}, {"t": "Todas las copias juntas", "d": "En un componente cambian los ejes de la definición: todas las copias se quedan en su sitio y toman los nuevos ejes."}, {"t": "Varios objetos a la vez", "d": "Vale para todos los grupos y componentes seleccionados; los objetos bloqueados se omiten."}, {"t": "Ajustes", "d": "En los Ajustes (engranaje o menú) el comando puede aplicar enseguida las últimas opciones sin abrir la ventana, y la ventana puede cerrarse después de Aplicar."}],
  steps: ["Selecciona uno o varios grupos o componentes.", "Pulsa robo reaxis, haz clic en el cubo en el nodo del origen y elige la orientación.", "Pulsa Aplicar: cambian los ejes, la geometría se queda donde está. Un solo Ctrl+Z lo deshace todo."],
  how: [{"t": "Solo los ejes", "d": "La geometría dentro del grupo o de la definición se mueve al revés que los ejes: en el modelo nada se mueve."}, {"t": "Conviene saber", "d": "Con varias copias del mismo componente seleccionadas, decide la primera. Con escalas distintas en los ejes solo se mueve el origen; con objetos reflejados Modelo no cambia la dirección."}],
  pros: ["La geometría no se mueve", "Origen en 27 puntos con un clic", "Todas las copias de un componente juntas", "Windows y macOS"],
  solves: [{"p": "Los ejes de un grupo o componente están en un punto incómodo o torcidos.", "s": "Un clic en el cubo y Aplicar los ponen donde hacen falta, sin mover nada."}, {"p": "Cambiar los ejes a mano con Cambiar ejes obliga a entrar en el objeto y pulsar tres puntos.", "s": "robo reaxis lo hace para todos los objetos seleccionados a la vez."}],
  specs: [["Menú", "Robo Tool › robo reaxis (con los Ajustes)"], ["Barra de herramientas", "1 botón"], ["Deshacer", "Una operación: Ctrl+Z"], ["Requiere", "SketchUp 2023 o posterior"], ["Idiomas", "Italiano, English, Deutsch, Français, Español"]]
};

I18N_TOOLBARS.en.reaxis = { 'reaxis.png': "robo reaxis: axes of groups and components" };
I18N_TOOLBARS.de.reaxis = { 'reaxis.png': "robo reaxis: Achsen von Gruppen und Komponenten" };
I18N_TOOLBARS.fr.reaxis = { 'reaxis.png': "robo reaxis : axes des groupes et composants" };
I18N_TOOLBARS.es.reaxis = { 'reaxis.png': "robo reaxis: ejes de grupos y componentes" };

/* ================================================================== OPENING */
I18N_PLUGINS.en.opening = {
  tagline: "Doors and windows that cut the wall: margins, closed jambs and a hole that follows the object.",
  simple: "Put the door or the window in the wall, open robo opening and click the door, then the wall: the hole is shown in red. Choose the Outline and press Cut. With Place object the door goes straight onto the wall with one click and the hole is made at once.",
  intro: ["robo opening lets an object cut a wall: a door, a window or any group or component. The hole has the form of the object (round, rounded, arched or rectangular) and is as big as the object, wider or narrower by the Outline; it goes through the whole wall the object rests on or goes into and the jambs are closed with the material of the wall.","The hole stays linked to the object: if you move, turn or scale the door, the hole follows it. One Ctrl+Z undoes everything."],
  main: [{"t":"Two clicks: door and wall","d":"When it opens, the box to choose blinks: one click on the door (Shift+click for more objects), one click on the wall. The hole goes only into the chosen wall: moving the door in front of other objects never cuts them."},{"t":"Going back","d":"Remove opening leaves the hole and makes the object normal; Close hole + opening closes the hole and the wall is as it was. Also on several objects at once and from the right click."},{"t":"Red preview","d":"With the window open the hole is drawn in the view before it is made, with the margins chosen."},{"t":"A hole in the form of the object","d":"A pipe makes a round hole, a rounded object a rounded hole, a door or a window a rectangle as big as it is. Only the wall the object rests on or goes into is cut, never the objects glued next to it."},{"t":"Outline and depth","d":"One measure all around, positive or negative, that never bends the form of the hole. With “Keep the bottom Z=0 (door)” the bottom stays and only the top and the sides change, so a door gets no step; off, the hole changes from the centre. The depth is the thickness of the wall (automatic) or fixed, for a niche."},{"t":"Place object","d":"The door follows the mouse on the wall and goes in straight (axis Auto), on the floor or at the height of the sill; type a length to put it that far from the edge. The hole is made at the click."},{"t":"The hole follows the object","d":"Move, turn or scale the object and the hole is made again in the new place; copied or pasted, the object cuts the wall by itself."},{"t":"Remove opening","d":"The object loses the function: the holes already made stay as they are and no longer follow it."}],
  steps: ["Put the door or the window inside the wall (or use Place object).","Open robo opening: 1 “Object that cuts” blinks, click the door; then 2 “Object to cut” blinks, click the wall. The hole is shown in red.","Choose the Outline and press Cut. One Ctrl+Z undoes everything."],
  how: [{"t":"The hidden copy of the wall","d":"The wall keeps inside a hidden copy of how it was before the hole: it is used to make the hole again when the object moves or the margins change."},{"t":"Good to know","d":"The wall must be a group or a component in the same context as the object; locked walls are skipped."},{"t": "Walls changed by hand", "d": "If you change the wall by hand, the wall as it is becomes the new base of its holes: a linked hole keeps following its object, and a hole closed by hand stays closed. Every level of a wall inside a group (the wall, the frames, the inner groups) keeps its own hidden copy, so doors, frames and inner walls stay the same objects and stay linked."}],
  pros: ["Hole and jambs with one click","The hole follows the object","Door straight on the wall with one click","Windows and macOS"],
  solves: [{"p":"Cutting the wall by hand for every door and window takes time, and the hole does not follow the object.","s":"robo opening makes the hole in the form of the object and makes it again when you move it."},{"p":"Putting a door straight into the wall means turning and aligning it.","s":"With Place object and axis Auto the door goes in straight with one click, on the floor and at the distance typed."}],
  specs: [["Menu","Robo Tool › robo opening (with the Settings)"],["Toolbar","2 buttons"],["Undo","One operation: Ctrl+Z"],["Requires","SketchUp 2023 or later"],["Languages","Italiano, English, Deutsch, Français, Español"]],
  installNote: "robo opening is not available for download from the site.",
  unavailableNote: "robo opening is not available for download from the site."
};
I18N_PLUGINS.de.opening = {
  tagline: "Türen und Fenster, die die Wand durchbrechen: Ränder, geschlossene Laibungen und ein Loch, das dem Objekt folgt.",
  simple: "Setze die Tür oder das Fenster in die Wand, öffne robo opening und klicke auf die Tür, dann auf die Wand: das Loch erscheint rot. Wähle den Umriss und drücke Schneiden. Mit Objekt platzieren kommt die Tür mit einem Klick gerade an die Wand und das Loch entsteht sofort.",
  intro: ["robo opening lässt ein Objekt eine Wand schneiden: eine Tür, ein Fenster oder jede Gruppe oder Komponente. Das Loch hat die Form des Objekts (rund, gerundet, gewölbt oder rechteckig) und ist so groß wie das Objekt, breiter oder schmaler um den Umriss; es geht durch die ganze Wand, an der das Objekt anliegt oder in die es hineingeht und die Laibungen werden mit dem Material der Wand geschlossen.","Das Loch bleibt mit dem Objekt verbunden: verschiebst, drehst oder skalierst du die Tür, folgt ihr das Loch. Ein Strg+Z macht alles rückgängig."],
  main: [{"t":"Zwei Klicks: Tür und Wand","d":"Beim Öffnen blinkt das zu wählende Feld: ein Klick auf die Tür (Umschalt+Klick für mehrere Objekte), ein Klick auf die Wand. Das Loch kommt nur in die gewählte Wand: eine vor andere Objekte verschobene Tür schneidet sie nie."},{"t":"Zurück","d":"Opening entfernen lässt das Loch und macht das Objekt normal; Loch + Opening weg schließt das Loch und die Wand ist wie vorher. Auch für mehrere Objekte zugleich und per Rechtsklick."},{"t":"Rote Vorschau","d":"Bei offenem Fenster wird das Loch vor dem Schneiden in der Ansicht gezeigt, mit den gewählten Rändern."},{"t":"Ein Loch in der Form des Objekts","d":"Ein Rohr macht ein rundes Loch, ein gerundetes Objekt ein gerundetes, eine Tür oder ein Fenster ein Rechteck so groß wie sie. Geschnitten wird nur die Wand, an der das Objekt anliegt oder in die es hineingeht, nie die Objekte, die daneben kleben."},{"t":"Umriss und Tiefe","d":"Ein Maß rundum, positiv oder negativ, das die Form des Lochs nie verzieht. Mit „Unterkante Z=0 halten (Tür)“ bleibt die Unterkante und nur oben und die Seiten ändern sich, so bekommt eine Tür keine Stufe; aus, ändert sich das Loch von der Mitte aus. Die Tiefe ist die Wanddicke (automatisch) oder fest, für eine Nische."},{"t":"Objekt platzieren","d":"Die Tür folgt der Maus an der Wand und geht gerade hinein (Achse Auto), auf dem Boden oder in Brüstungshöhe; tippe ein Maß für den Abstand zur Kante. Das Loch entsteht beim Klick."},{"t":"Das Loch folgt dem Objekt","d":"Verschiebe, drehe oder skaliere das Objekt und das Loch wird am neuen Ort neu gemacht; kopiert oder eingefügt schneidet das Objekt die Wand von selbst."},{"t":"Opening entfernen","d":"Das Objekt verliert die Funktion: die Löcher bleiben, folgen ihm aber nicht mehr."}],
  steps: ["Setze die Tür oder das Fenster in die Wand (oder nutze Objekt platzieren).","Öffne robo opening: 1 „Schneidendes Objekt“ blinkt, klicke auf die Tür; dann blinkt 2 „Zu schneidendes Objekt“, klicke auf die Wand. Das Loch erscheint rot.","Wähle den Umriss und drücke Schneiden. Ein Strg+Z macht alles rückgängig."],
  how: [{"t":"Die verborgene Kopie der Wand","d":"Die Wand behält eine verborgene Kopie ihres Zustands vor dem Loch: damit wird das Loch neu gemacht, wenn sich das Objekt bewegt oder die Ränder ändern."},{"t":"Gut zu wissen","d":"Die Wand muss eine Gruppe oder Komponente im selben Kontext wie das Objekt sein; gesperrte Wände werden übersprungen."},{"t": "Von Hand geänderte Wände", "d": "Ändern Sie die Wand von Hand, wird die Wand so, wie sie ist, die neue Grundlage ihrer Öffnungen: Eine verknüpfte Öffnung folgt weiter ihrem Objekt, und eine von Hand geschlossene Öffnung bleibt geschlossen. Jede Ebene einer Wand in einer Gruppe (die Wand, die Rahmen, die inneren Gruppen) behält ihre eigene verborgene Kopie, so bleiben Türen, Rahmen und innere Wände dieselben Objekte und bleiben verknüpft."}],
  pros: ["Loch und Laibungen mit einem Klick","Das Loch folgt dem Objekt","Tür mit einem Klick gerade an der Wand","Windows und macOS"],
  solves: [{"p":"Die Wand für jede Tür und jedes Fenster von Hand zu öffnen kostet Zeit, und das Loch folgt dem Objekt nicht.","s":"robo opening macht das Loch in der Form des Objekts und macht es neu, wenn du es verschiebst."},{"p":"Eine Tür gerade in die Wand zu setzen heißt, sie zu drehen und auszurichten.","s":"Mit Objekt platzieren und Achse Auto geht die Tür mit einem Klick gerade hinein, auf dem Boden und im getippten Abstand."}],
  specs: [["Menü","Robo Tool › robo opening (mit den Einstellungen)"],["Symbolleiste","2 Schaltflächen"],["Rückgängig","Ein Vorgang: Strg+Z"],["Benötigt","SketchUp 2023 oder neuer"],["Sprachen","Italiano, English, Deutsch, Français, Español"]],
  installNote: "robo opening steht auf der Website nicht zum Download bereit.",
  unavailableNote: "robo opening steht auf der Website nicht zum Download bereit."
};
I18N_PLUGINS.fr.opening = {
  tagline: "Des portes et des fenêtres qui percent le mur : marges, tableaux fermés et un trou qui suit l’objet.",
  simple: "Placez la porte ou la fenêtre dans le mur, ouvrez robo opening et cliquez sur la porte, puis sur le mur : le trou apparaît en rouge. Choisissez le Contour et appuyez sur Percer. Avec Placer l’objet la porte va droite sur le mur d’un clic et le trou se fait tout de suite.",
  intro: ["robo opening fait percer un mur par un objet : une porte, une fenêtre ou n’importe quel groupe ou composant. Le trou a la forme de l’objet (rond, arrondi, en arc ou rectangulaire) et il est aussi grand que lui, plus large ou plus étroit selon le Contour ; il traverse tout le mur contre lequel l’objet est posé ou dans lequel il entre et les tableaux sont fermés avec le matériau du mur.","Le trou reste lié à l’objet : si vous déplacez, tournez ou mettez à l’échelle la porte, le trou la suit. Un seul Ctrl+Z annule tout."],
  main: [{"t":"Deux clics : porte et mur","d":"À l’ouverture, la case à choisir clignote : un clic sur la porte (Maj+clic pour plusieurs objets), un clic sur le mur. Le trou va seulement dans le mur choisi : une porte déplacée devant d’autres objets ne les perce jamais."},{"t":"Revenir en arrière","d":"Retirer opening laisse le trou et rend l’objet normal ; Fermer trou+opening ferme le trou et le mur redevient comme avant. Aussi sur plusieurs objets à la fois et par le clic droit."},{"t":"Aperçu en rouge","d":"Fenêtre ouverte, le trou est dessiné dans la vue avant d’être fait, avec les marges choisies."},{"t":"Un trou à la forme de l’objet","d":"Un tuyau fait un trou rond, un objet arrondi un trou arrondi, une porte ou une fenêtre un rectangle aussi grand qu’elle. Seul le mur contre lequel l’objet est posé ou dans lequel il entre est percé, jamais les objets collés à côté."},{"t":"Contour et profondeur","d":"Une seule mesure tout autour, positive ou négative, qui ne déforme jamais le trou. Avec « Garder le bas Z=0 (porte) » le bas reste et seuls le haut et les côtés changent, ainsi une porte n’a pas de marche ; désactivé, le trou change depuis le centre. La profondeur est l’épaisseur du mur (automatique) ou fixe, pour une niche."},{"t":"Placer l’objet","d":"La porte suit la souris sur le mur et entre droite (axe Auto), au sol ou à la hauteur de l’allège ; tapez une longueur pour la mettre à cette distance de l’arête. Le trou se fait au clic."},{"t":"Le trou suit l’objet","d":"Déplacez, tournez ou mettez l’objet à l’échelle et le trou est refait au nouvel endroit ; copié ou collé, l’objet perce le mur tout seul."},{"t":"Retirer opening","d":"L’objet perd la fonction : les trous déjà faits restent tels quels et ne le suivent plus."}],
  steps: ["Placez la porte ou la fenêtre dans le mur (ou utilisez Placer l’objet).","Ouvrez robo opening : 1 « Objet qui perce » clignote, cliquez sur la porte ; puis 2 « Objet à percer » clignote, cliquez sur le mur. Le trou apparaît en rouge.","Choisissez le Contour et appuyez sur Percer. Un seul Ctrl+Z annule tout."],
  how: [{"t":"La copie cachée du mur","d":"Le mur garde en lui une copie cachée de son état avant le trou : elle sert à refaire le trou quand l’objet bouge ou que les marges changent."},{"t":"Bon à savoir","d":"Le mur doit être un groupe ou un composant dans le même contexte que l’objet ; les murs verrouillés sont ignorés."},{"t": "Murs modifiés à la main", "d": "Si vous modifiez le mur à la main, le mur tel qu’il est devient la nouvelle base de ses trous : un trou lié continue de suivre son objet, et un trou fermé à la main reste fermé. Chaque niveau d’un mur dans un groupe (le mur, les cadres, les groupes intérieurs) garde sa propre copie cachée : portes, cadres et murs intérieurs restent les mêmes objets et restent liés."}],
  pros: ["Trou et tableaux en un clic","Le trou suit l’objet","Porte droite sur le mur en un clic","Windows et macOS"],
  solves: [{"p":"Percer le mur à la main pour chaque porte et fenêtre prend du temps, et le trou ne suit pas l’objet.","s":"robo opening fait le trou à la forme de l’objet et le refait quand vous le déplacez."},{"p":"Mettre une porte droite dans le mur oblige à la tourner et à l’aligner.","s":"Avec Placer l’objet et l’axe Auto la porte entre droite d’un clic, au sol et à la distance tapée."}],
  specs: [["Menu","Robo Tool › robo opening (avec les Réglages)"],["Barre d’outils","2 boutons"],["Annulation","Une opération : Ctrl+Z"],["Nécessite","SketchUp 2023 ou plus récent"],["Langues","Italiano, English, Deutsch, Français, Español"]],
  installNote: "robo opening n’est pas disponible au téléchargement sur le site.",
  unavailableNote: "robo opening n’est pas disponible au téléchargement sur le site."
};
I18N_PLUGINS.es.opening = {
  tagline: "Puertas y ventanas que perforan la pared: márgenes, jambas cerradas y un hueco que sigue al objeto.",
  simple: "Pon la puerta o la ventana en la pared, abre robo opening y haz clic en la puerta y luego en el muro: el hueco se ve en rojo. Elige el Contorno y pulsa Perforar. Con Colocar objeto la puerta va recta a la pared con un clic y el hueco se hace enseguida.",
  intro: ["robo opening hace que un objeto perfore una pared: una puerta, una ventana o cualquier grupo o componente. El hueco tiene la forma del objeto (redondo, redondeado, en arco o rectangular) y es tan grande como él, más ancho o más estrecho según el Contorno; atraviesa toda la pared en la que el objeto se apoya o en la que entra y las jambas se cierran con el material de la pared.","El hueco queda vinculado al objeto: si mueves, giras o escalas la puerta, el hueco la sigue. Un solo Ctrl+Z lo deshace todo."],
  main: [{"t":"Dos clics: puerta y muro","d":"Al abrir parpadea la casilla que hay que elegir: un clic en la puerta (Mayús+clic para varios objetos), un clic en el muro. El hueco va solo en el muro elegido: una puerta movida delante de otros objetos nunca los perfora."},{"t":"Volver atrás","d":"Quitar opening deja el hueco y vuelve normal el objeto; Sin hueco ni opening cierra el hueco y el muro vuelve a estar como antes. También en varios objetos a la vez y con el clic derecho."},{"t":"Vista previa en rojo","d":"Con la ventana abierta el hueco se dibuja en la vista antes de hacerlo, con los márgenes elegidos."},{"t":"Un hueco con la forma del objeto","d":"Un tubo hace un hueco redondo, un objeto redondeado un hueco redondeado, una puerta o una ventana un rectángulo tan grande como ella. Solo se perfora la pared en la que el objeto se apoya o en la que entra, nunca los objetos pegados al lado."},{"t":"Contorno y profundidad","d":"Una sola medida alrededor, positiva o negativa, que nunca deforma el hueco. Con «Mantener la base Z=0 (puerta)» la base se queda y solo cambian arriba y los lados, así una puerta no tiene escalón; apagado, el hueco cambia desde el centro. La profundidad es el espesor de la pared (automática) o fija, para un nicho."},{"t":"Colocar objeto","d":"La puerta sigue al ratón en la pared y entra recta (eje Auto), en el suelo o a la altura del alféizar; escribe una medida para ponerla a esa distancia de la arista. El hueco se hace al clic."},{"t":"El hueco sigue al objeto","d":"Mueve, gira o escala el objeto y el hueco se rehace en el sitio nuevo; copiado o pegado, el objeto perfora la pared solo."},{"t":"Quitar opening","d":"El objeto pierde la función: los huecos ya hechos se quedan como están y ya no lo siguen."}],
  steps: ["Pon la puerta o la ventana dentro de la pared (o usa Colocar objeto).","Abre robo opening: parpadea 1 «Objeto que perfora», clic en la puerta; luego parpadea 2 «Objeto a perforar», clic en el muro. El hueco se ve en rojo.","Elige el Contorno y pulsa Perforar. Un solo Ctrl+Z lo deshace todo."],
  how: [{"t":"La copia oculta de la pared","d":"La pared guarda dentro una copia oculta de cómo era antes del hueco: sirve para rehacerlo cuando el objeto se mueve o cambian los márgenes."},{"t":"Conviene saber","d":"La pared debe ser un grupo o un componente en el mismo contexto que el objeto; las paredes bloqueadas se omiten."},{"t": "Muros cambiados a mano", "d": "Si cambias el muro a mano, el muro tal como está pasa a ser la nueva base de sus huecos: un hueco vinculado sigue a su objeto, y un hueco cerrado a mano sigue cerrado. Cada nivel de un muro dentro de un grupo (el muro, los marcos, los grupos interiores) guarda su propia copia oculta, así puertas, marcos y muros interiores siguen siendo los mismos objetos y siguen vinculados."}],
  pros: ["Hueco y jambas con un clic","El hueco sigue al objeto","Puerta recta en la pared con un clic","Windows y macOS"],
  solves: [{"p":"Perforar la pared a mano para cada puerta y ventana lleva tiempo, y el hueco no sigue al objeto.","s":"robo opening hace el hueco con la forma del objeto y lo rehace cuando lo mueves."},{"p":"Poner una puerta recta en la pared obliga a girarla y alinearla.","s":"Con Colocar objeto y eje Auto la puerta entra recta con un clic, en el suelo y a la distancia escrita."}],
  specs: [["Menú","Robo Tool › robo opening (con los Ajustes)"],["Barra de herramientas","2 botones"],["Deshacer","Una operación: Ctrl+Z"],["Requiere","SketchUp 2023 o posterior"],["Idiomas","Italiano, English, Deutsch, Français, Español"]],
  installNote: "robo opening no está disponible para descargar desde el sitio.",
  unavailableNote: "robo opening no está disponible para descargar desde el sitio."
};
I18N_TOOLBARS.en.opening = { 'opening2.png': "robo opening: cut the wall with doors and windows", 'settings.png': "robo opening Settings" };
I18N_TOOLBARS.de.opening = { 'opening2.png': "robo opening: Wände mit Türen und Fenstern schneiden", 'settings.png': "Einstellungen von robo opening" };
I18N_TOOLBARS.fr.opening = { 'opening2.png': "robo opening : percer le mur avec portes et fenêtres", 'settings.png': "Réglages de robo opening" };
I18N_TOOLBARS.es.opening = { 'opening2.png': "robo opening: perforar la pared con puertas y ventanas", 'settings.png': "Ajustes de robo opening" };

/* ============================================================= PLACEMENT */  
I18N_PLUGINS.en.placement = {
  tagline: "Scatters several objects at once on organic surfaces: weights, collisions up to contact and a locked Z axis for plants.",
  simple: "Select one or more groups or components (trees, stones, bushes) and open robo placement: they become the objects to scatter. Then click the surface, also inside groups and components: the preview shows the copies at once. Set spacing, scale, rotation and collisions and press Apply.",
  intro: ["robo placement scatters many copies of several objects at once on a surface, also an organic one: terrain, a hill, a curved roof. The copies sit on the surface, follow its slope or stay upright, with scale and rotation that change a little from one to the next.", "It is the new version of robo placement: several objects at once with their weight, a two-column window, box collisions that fill up to contact and a preview with the real lines of the objects."],
  main: [{"t": "Several objects at once, with their weight", "d": "Choose as many groups and components as you want: in the “Weight of each object” list you decide how often each one appears, with the percentage beside it."}, {"t": "Surface with one click", "d": "Right after the objects, a click on a group or component takes all of it as surface. With “Click the surface” you choose a single face, also inside nested groups; Shift + click adds more."}, {"t": "Collisions up to contact", "d": "With “Avoid collisions” the copies do not go into each other: the distance is measured between the turned boxes. 0 makes them touch, a positive value keeps them apart, a negative one lets them overlap."}, {"t": "Lock Z axis", "d": "The copies always stay upright, also on a slope: right for plants and trees. Or they follow the surface, perpendicular to the face or aligned as much as you want."}, {"t": "Live preview", "d": "The copies show on the model while you change the values, as boxes or with the lines of the object. The model changes only with Apply, and one Ctrl+Z undoes everything."}, {"t": "Handy fields", "d": "Measures use the units and decimals of SketchUp, with − and +, the mouse wheel or typed by hand. The window stays open even when you choose another SketchUp tool."}],
  steps: ["Select one or more groups or components and open robo placement: they become the objects to scatter.", "Click the surface: a group or component is taken whole; with “Click the surface” you choose single faces.", "Set spacing, scale, rotation, collisions and weights while watching the preview, then press Apply."],
  how: [{"t": "The problem it solves", "d": "Filling a terrain with different trees, bushes and stones takes many copies placed by hand, which go into each other or look too regular. robo placement scatters them all in one operation, mixing the objects in the proportion you want."}, {"t": "Step 1 · The objects", "d": "When it opens, the window asks you to choose the objects, with a blinking message. Click the groups or components in the model (Ctrl adds, Shift removes) and press “As objects”. If you had already selected them, they are taken at once."}, {"t": "Step 2 · The surface", "d": "After the objects, choosing the surface starts by itself. A click on a group or component takes all of it. With “Click the surface” you take a single face instead, up to its edges, also inside nested groups or a loose face; Shift + click adds more faces. “As surface” uses the selection."}, {"t": "Distribution", "d": "Random scatters the copies in a natural way, with the spacing as the typical distance; Grid puts them in regular rows. Max instances is the limit, the seed changes the layout and the maximum slope leaves the steep parts empty."}, {"t": "Collisions", "d": "Each copy has its own box, turned like the copy. With “Avoid collisions” the copies that touch beyond the minimum distance are removed and, in random mode, closer ones are tried: the surface fills up to contact. The distance can be 0, positive or negative."}, {"t": "Orientation, scale and offset", "d": "Side chooses on which side of the face the copies sit. Align turns the Z axis of the copies towards the normal of the surface; Perpendicular to the face does it fully; Lock Z axis keeps them upright. Rotations, random tilt, minimum and maximum scale and the offset from the surface complete the variation."}, {"t": "Options", "d": "Anchor chooses the point of the object that touches the surface (base centre, centre or origin). Order takes the objects at random by weight or in sequence. Group puts all copies in one group, Hide hides the originals, Live updates the preview on every change."}, {"t": "A concrete example", "d": "You have a hill and five different plants. You select them, open robo placement and click the hill. You turn on Lock Z axis, set spacing to 3 m, scale from 80% to 120% and random rotation. You give weight 3 to the pine and 1 to the others, turn on Avoid collisions with distance 0 and press Apply: a mixed wood, upright, with no plant inside another."}],
  pros: ["Several objects at once, with their weight", "Surface also inside nested groups", "Collisions between turned boxes, up to contact", "Lock Z axis for plants and trees", "Preview with the lines of the objects", "A single Ctrl+Z"],
  solves: [{"p": "Mixing different objects on a terrain takes many steps.", "s": "Choose all the objects together and decide with the weights how often each one appears."}, {"p": "The copies go into each other and spoil the render.", "s": "Avoid collisions keeps them apart on the turned boxes, or lets them touch or overlap as much as you want."}, {"p": "On a slope the trees come out crooked.", "s": "Lock Z axis keeps them always upright."}, {"p": "The surface is inside a group or component.", "s": "One click takes it, at any depth."}],
  specs: [["Window", "475 × 572 px, two columns"], ["Menu", "Robo Tool › robo placement"], ["Toolbar", "1 button"], ["Quantity", "Up to 50,000 copies (Max instances, 2000 when opened)"], ["Distribution", "Random or grid"], ["Collision", "Turned boxes, minimum distance also 0 or negative"], ["Languages", "Italiano, English, Deutsch, Français, Español"], ["Undo", "A single Ctrl+Z"]]
};

I18N_PLUGINS.de.placement = {
  tagline: "Verteilt mehrere Objekte zugleich auf organischen Flächen: Gewichte, Kollisionen bis zur Berührung und gesperrte Z-Achse für Pflanzen.",
  simple: "Wähle eine oder mehrere Gruppen oder Komponenten (Bäume, Steine, Büsche) und öffne robo placement: Sie werden die Objekte zum Verteilen. Klicke dann die Fläche an, auch in Gruppen und Komponenten: Die Vorschau zeigt die Kopien sofort. Stelle Abstand, Skalierung, Drehung und Kollisionen ein und drücke Anwenden.",
  intro: ["robo placement verteilt viele Kopien mehrerer Objekte zugleich auf einer Fläche, auch einer organischen: Gelände, ein Hügel, ein gewölbtes Dach. Die Kopien liegen auf der Fläche, folgen ihrer Neigung oder bleiben senkrecht, mit Skalierung und Drehung, die sich von einer zur anderen etwas ändern.", "Es ist die neue Version von robo placement: mehrere Objekte zugleich mit ihrem Gewicht, ein zweispaltiges Fenster, Box-Kollisionen, die bis zur Berührung füllen, und eine Vorschau mit den echten Linien der Objekte."],
  main: [{"t": "Mehrere Objekte zugleich, mit Gewicht", "d": "Wähle so viele Gruppen und Komponenten, wie du willst: In der Liste „Gewicht jedes Objekts“ bestimmst du, wie oft jedes erscheint, mit dem Prozentsatz daneben."}, {"t": "Fläche mit einem Klick", "d": "Gleich nach den Objekten nimmt ein Klick auf eine Gruppe oder Komponente sie ganz als Fläche. Mit „Fläche anklicken“ wählst du eine einzelne Fläche, auch in verschachtelten Gruppen; Umschalt + Klick fügt weitere hinzu."}, {"t": "Kollisionen bis zur Berührung", "d": "Mit „Kollisionen vermeiden“ dringen die Kopien nicht ineinander: Der Abstand wird zwischen den gedrehten Boxen gemessen. 0 lässt sie sich berühren, ein positiver Wert hält sie auseinander, ein negativer lässt sie überlappen."}, {"t": "Z-Achse sperren", "d": "Die Kopien bleiben immer senkrecht, auch am Hang: richtig für Pflanzen und Bäume. Oder sie folgen der Fläche, senkrecht zur Fläche oder so weit ausgerichtet, wie du willst."}, {"t": "Live-Vorschau", "d": "Die Kopien erscheinen im Modell, während du die Werte änderst, als Boxen oder mit den Linien des Objekts. Das Modell ändert sich erst mit Anwenden, und ein Strg+Z macht alles rückgängig."}, {"t": "Bequeme Felder", "d": "Maße nutzen die Einheiten und Dezimalstellen von SketchUp, mit − und +, mit dem Mausrad oder getippt. Das Fenster bleibt offen, auch wenn du ein anderes SketchUp-Werkzeug wählst."}],
  steps: ["Wähle eine oder mehrere Gruppen oder Komponenten und öffne robo placement: Sie werden die Objekte zum Verteilen.", "Klicke die Fläche an: Eine Gruppe oder Komponente wird ganz genommen; mit „Fläche anklicken“ wählst du einzelne Flächen.", "Stelle Abstand, Skalierung, Drehung, Kollisionen und Gewichte mit Blick auf die Vorschau ein und drücke Anwenden."],
  how: [{"t": "Das Problem, das es löst", "d": "Ein Gelände mit verschiedenen Bäumen, Büschen und Steinen zu füllen braucht viele Kopien von Hand, die ineinander stecken oder zu regelmäßig wirken. robo placement verteilt sie alle in einem Schritt und mischt die Objekte im gewünschten Verhältnis."}, {"t": "Schritt 1 · Die Objekte", "d": "Beim Öffnen bittet das Fenster mit einer blinkenden Meldung um die Objekte. Klicke die Gruppen oder Komponenten im Modell an (Strg fügt hinzu, Umschalt entfernt) und drücke „Als Objekte“. Waren sie schon ausgewählt, werden sie sofort genommen."}, {"t": "Schritt 2 · Die Fläche", "d": "Nach den Objekten startet die Wahl der Fläche von selbst. Ein Klick auf eine Gruppe oder Komponente nimmt sie ganz. Mit „Fläche anklicken“ nimmst du dagegen eine einzelne Fläche bis zu ihren Kanten, auch in verschachtelten Gruppen oder eine lose Fläche; Umschalt + Klick fügt weitere hinzu. „Als Fläche“ nutzt die Auswahl."}, {"t": "Verteilung", "d": "Zufällig verteilt die Kopien natürlich, mit dem Abstand als typischer Entfernung; Raster setzt sie in regelmäßige Reihen. Max. Instanzen ist die Grenze, der Seed ändert die Anordnung und die maximale Neigung lässt steile Teile frei."}, {"t": "Kollisionen", "d": "Jede Kopie hat ihre eigene Box, gedreht wie sie. Mit „Kollisionen vermeiden“ werden Kopien, die sich über den Mindestabstand hinaus berühren, entfernt, und im Zufallsmodus werden nähere versucht: Die Fläche füllt sich bis zur Berührung. Der Abstand kann 0, positiv oder negativ sein."}, {"t": "Ausrichtung, Skalierung und Versatz", "d": "Seite wählt, auf welcher Seite der Fläche die Kopien liegen. Ausrichten dreht die Z-Achse der Kopien zur Normalen der Fläche; Senkrecht zur Fläche tut es ganz; Z-Achse sperren hält sie senkrecht. Drehungen, zufällige Neigung, minimale und maximale Skalierung und der Versatz von der Fläche vervollständigen die Variation."}, {"t": "Optionen", "d": "Anker wählt den Punkt des Objekts, der die Fläche berührt (Basismitte, Mitte oder Ursprung). Reihenfolge nimmt die Objekte zufällig nach Gewicht oder der Reihe nach. Gruppe legt alle Kopien in eine Gruppe, Ausblenden blendet die Originale aus, Live aktualisiert die Vorschau bei jeder Änderung."}, {"t": "Ein konkretes Beispiel", "d": "Du hast einen Hügel und fünf verschiedene Pflanzen. Du wählst sie, öffnest robo placement und klickst den Hügel an. Du schaltest Z-Achse sperren ein, setzt den Abstand auf 3 m, die Skalierung von 80 % bis 120 % und zufällige Drehung. Du gibst der Kiefer Gewicht 3 und den anderen 1, schaltest Kollisionen vermeiden mit Abstand 0 ein und drückst Anwenden: ein gemischter Wald, senkrecht, ohne Pflanzen ineinander."}],
  pros: ["Mehrere Objekte zugleich, mit Gewicht", "Fläche auch in verschachtelten Gruppen", "Kollisionen zwischen gedrehten Boxen, bis zur Berührung", "Z-Achse sperren für Pflanzen und Bäume", "Vorschau mit den Linien der Objekte", "Ein einziges Strg+Z"],
  solves: [{"p": "Verschiedene Objekte auf einem Gelände zu mischen braucht viele Schritte.", "s": "Wähle alle Objekte zusammen und bestimme mit den Gewichten, wie oft jedes erscheint."}, {"p": "Die Kopien stecken ineinander und verderben das Rendering.", "s": "Kollisionen vermeiden hält sie auf den gedrehten Boxen getrennt oder lässt sie sich berühren oder überlappen, so viel du willst."}, {"p": "Am Hang stehen die Bäume schief.", "s": "Z-Achse sperren hält sie immer senkrecht."}, {"p": "Die Fläche liegt in einer Gruppe oder Komponente.", "s": "Ein Klick nimmt sie, in jeder Tiefe."}],
  specs: [["Fenster", "475 × 572 px, zweispaltig"], ["Menü", "Robo Tool › robo placement"], ["Symbolleiste", "1 Schaltfläche"], ["Menge", "Bis zu 50.000 Kopien (Max. Instanzen, 2000 beim Öffnen)"], ["Verteilung", "Zufällig oder Raster"], ["Kollision", "Gedrehte Boxen, Mindestabstand auch 0 oder negativ"], ["Sprachen", "Italiano, English, Deutsch, Français, Español"], ["Rückgängig", "Ein einziges Strg+Z"]]
};

I18N_PLUGINS.fr.placement = {
  tagline: "Disperse plusieurs objets à la fois sur des surfaces organiques : poids, collisions jusqu’au contact et axe Z bloqué pour les plantes.",
  simple: "Sélectionnez un ou plusieurs groupes ou composants (arbres, pierres, buissons) et ouvrez robo placement : ils deviennent les objets à disperser. Cliquez ensuite la surface, aussi dans les groupes et composants : l’aperçu montre aussitôt les copies. Réglez espacement, échelle, rotation et collisions et appuyez sur Appliquer.",
  intro: ["robo placement disperse de nombreuses copies de plusieurs objets à la fois sur une surface, même organique : un terrain, une colline, un toit courbe. Les copies se posent sur la surface, suivent sa pente ou restent droites, avec une échelle et une rotation qui changent un peu de l’une à l’autre.", "C’est la nouvelle version de robo placement : plusieurs objets à la fois avec leur poids, une fenêtre à deux colonnes, des collisions entre boîtes qui remplissent jusqu’au contact et un aperçu avec les vraies lignes des objets."],
  main: [{"t": "Plusieurs objets à la fois, avec leur poids", "d": "Choisissez autant de groupes et composants que vous voulez : dans la liste « Poids de chaque objet » vous décidez à quelle fréquence chacun apparaît, avec le pourcentage à côté."}, {"t": "Surface en un clic", "d": "Juste après les objets, un clic sur un groupe ou composant le prend en entier comme surface. Avec « Cliquer la surface » vous choisissez une seule face, aussi dans des groupes imbriqués ; Maj + clic en ajoute d’autres."}, {"t": "Collisions jusqu’au contact", "d": "Avec « Éviter les collisions » les copies ne s’interpénètrent pas : la distance est mesurée entre les boîtes tournées. 0 les fait se toucher, une valeur positive les éloigne, une valeur négative les fait se chevaucher."}, {"t": "Bloquer l’axe Z", "d": "Les copies restent toujours verticales, même sur une pente : idéal pour les plantes et les arbres. Ou elles suivent la surface, perpendiculaires à la face ou alignées autant que vous voulez."}, {"t": "Aperçu en direct", "d": "Les copies apparaissent sur le modèle pendant que vous changez les valeurs, en boîtes ou avec les lignes de l’objet. Le modèle ne change qu’avec Appliquer, et un seul Ctrl+Z annule tout."}, {"t": "Champs pratiques", "d": "Les mesures utilisent les unités et les décimales de SketchUp, avec − et +, la molette de la souris ou saisies à la main. La fenêtre reste ouverte même si vous choisissez un autre outil de SketchUp."}],
  steps: ["Sélectionnez un ou plusieurs groupes ou composants et ouvrez robo placement : ils deviennent les objets à disperser.", "Cliquez la surface : un groupe ou composant est pris en entier ; avec « Cliquer la surface » vous choisissez des faces seules.", "Réglez espacement, échelle, rotation, collisions et poids en regardant l’aperçu, puis appuyez sur Appliquer."],
  how: [{"t": "Le problème qu’il résout", "d": "Remplir un terrain d’arbres, de buissons et de pierres différents demande de nombreuses copies placées à la main, qui s’interpénètrent ou paraissent trop régulières. robo placement les disperse toutes en une opération, en mélangeant les objets dans la proportion voulue."}, {"t": "Étape 1 · Les objets", "d": "À l’ouverture, la fenêtre demande de choisir les objets, avec un message qui clignote. Cliquez les groupes ou composants dans le modèle (Ctrl ajoute, Maj retire) et appuyez sur « Comme objets ». S’ils étaient déjà sélectionnés, ils sont pris aussitôt."}, {"t": "Étape 2 · La surface", "d": "Après les objets, le choix de la surface démarre tout seul. Un clic sur un groupe ou composant le prend en entier. Avec « Cliquer la surface » vous prenez au contraire une seule face, jusqu’à ses arêtes, aussi dans des groupes imbriqués ou une face libre ; Maj + clic ajoute d’autres faces. « Comme surface » utilise la sélection."}, {"t": "Distribution", "d": "Aléatoire disperse les copies de façon naturelle, avec l’espacement comme distance typique ; Grille les met en rangées régulières. Instances max est la limite, la graine change la disposition et la pente maximale laisse vides les parties trop raides."}, {"t": "Collisions", "d": "Chaque copie a sa boîte, tournée comme elle. Avec « Éviter les collisions » les copies qui se touchent au-delà de la distance minimale sont retirées et, en mode aléatoire, d’autres plus proches sont essayées : la surface se remplit jusqu’au contact. La distance peut être 0, positive ou négative."}, {"t": "Orientation, échelle et décalage", "d": "Côté choisit sur quel côté de la face se posent les copies. Aligner tourne l’axe Z des copies vers la normale de la surface ; Perpendiculaire à la face le fait entièrement ; Bloquer l’axe Z les garde verticales. Rotations, inclinaison aléatoire, échelle minimale et maximale et décalage depuis la surface complètent la variation."}, {"t": "Options", "d": "Ancrage choisit le point de l’objet qui touche la surface (centre de la base, centre ou origine). Ordre prend les objets au hasard selon le poids ou à la suite. Groupe met toutes les copies dans un groupe, Masquer masque les originaux, En direct met à jour l’aperçu à chaque changement."}, {"t": "Un exemple concret", "d": "Vous avez une colline et cinq plantes différentes. Vous les sélectionnez, ouvrez robo placement et cliquez la colline. Vous activez Bloquer l’axe Z, mettez l’espacement à 3 m, l’échelle de 80 % à 120 % et une rotation aléatoire. Vous donnez le poids 3 au pin et 1 aux autres, activez Éviter les collisions avec une distance de 0 et appuyez sur Appliquer : un bois mixte, droit, sans plantes les unes dans les autres."}],
  pros: ["Plusieurs objets à la fois, avec leur poids", "Surface aussi dans des groupes imbriqués", "Collisions entre boîtes tournées, jusqu’au contact", "Bloquer l’axe Z pour plantes et arbres", "Aperçu avec les lignes des objets", "Un seul Ctrl+Z"],
  solves: [{"p": "Mélanger des objets différents sur un terrain demande de nombreuses étapes.", "s": "Choisissez tous les objets ensemble et décidez avec les poids à quelle fréquence chacun apparaît."}, {"p": "Les copies s’interpénètrent et gâchent le rendu.", "s": "Éviter les collisions les garde séparées sur les boîtes tournées, ou les fait se toucher ou se chevaucher autant que vous voulez."}, {"p": "Sur une pente, les arbres sont de travers.", "s": "Bloquer l’axe Z les garde toujours verticaux."}, {"p": "La surface est dans un groupe ou un composant.", "s": "Un clic la prend, à n’importe quelle profondeur."}],
  specs: [["Fenêtre", "475 × 572 px, deux colonnes"], ["Menu", "Robo Tool › robo placement"], ["Barre d’outils", "1 bouton"], ["Quantité", "Jusqu’à 50 000 copies (Instances max, 2000 à l’ouverture)"], ["Distribution", "Aléatoire ou en grille"], ["Collision", "Boîtes tournées, distance minimale aussi 0 ou négative"], ["Langues", "Italiano, English, Deutsch, Français, Español"], ["Annulation", "Un seul Ctrl+Z"]]
};

I18N_PLUGINS.es.placement = {
  tagline: "Esparce varios objetos a la vez sobre superficies orgánicas: pesos, colisiones hasta el contacto y eje Z bloqueado para las plantas.",
  simple: "Selecciona uno o varios grupos o componentes (árboles, piedras, arbustos) y abre robo placement: se convierten en los objetos a esparcir. Luego haz clic en la superficie, también dentro de grupos y componentes: la vista previa muestra las copias al instante. Ajusta espaciado, escala, rotación y colisiones y pulsa Aplicar.",
  intro: ["robo placement esparce muchas copias de varios objetos a la vez sobre una superficie, también orgánica: un terreno, una colina, un techo curvo. Las copias se apoyan en la superficie, siguen su pendiente o quedan rectas, con una escala y una rotación que cambian un poco de una a otra.", "Es la nueva versión de robo placement: varios objetos a la vez con su peso, una ventana de dos columnas, colisiones entre cajas que llenan hasta el contacto y una vista previa con las líneas reales de los objetos."],
  main: [{"t": "Varios objetos a la vez, con su peso", "d": "Elige tantos grupos y componentes como quieras: en la lista «Peso de cada objeto» decides con qué frecuencia aparece cada uno, con el porcentaje al lado."}, {"t": "Superficie con un clic", "d": "Justo después de los objetos, un clic en un grupo o componente lo toma entero como superficie. Con «Clic en la superficie» eliges una sola cara, también dentro de grupos anidados; Mayús + clic añade más."}, {"t": "Colisiones hasta el contacto", "d": "Con «Evitar colisiones» las copias no se interpenetran: la distancia se mide entre las cajas giradas. 0 las hace tocarse, un valor positivo las separa, uno negativo las hace solaparse."}, {"t": "Bloquear eje Z", "d": "Las copias quedan siempre verticales, también en una pendiente: ideal para plantas y árboles. O siguen la superficie, perpendiculares a la cara o alineadas tanto como quieras."}, {"t": "Vista previa en directo", "d": "Las copias se ven en el modelo mientras cambias los valores, como cajas o con las líneas del objeto. El modelo cambia solo con Aplicar, y un solo Ctrl+Z lo deshace todo."}, {"t": "Campos cómodos", "d": "Las medidas usan las unidades y los decimales de SketchUp, con − y +, con la rueda del ratón o escritas a mano. La ventana queda abierta aunque elijas otra herramienta de SketchUp."}],
  steps: ["Selecciona uno o varios grupos o componentes y abre robo placement: se convierten en los objetos a esparcir.", "Haz clic en la superficie: un grupo o componente se toma entero; con «Clic en la superficie» eliges caras sueltas.", "Ajusta espaciado, escala, rotación, colisiones y pesos mirando la vista previa, luego pulsa Aplicar."],
  how: [{"t": "El problema que resuelve", "d": "Llenar un terreno de árboles, arbustos y piedras distintos requiere muchas copias puestas a mano, que se interpenetran o quedan demasiado regulares. robo placement las esparce todas en una operación, mezclando los objetos en la proporción que quieras."}, {"t": "Paso 1 · Los objetos", "d": "Al abrirse, la ventana pide elegir los objetos, con un aviso que parpadea. Haz clic en los grupos o componentes del modelo (Ctrl añade, Mayús quita) y pulsa «Como objetos». Si ya estaban seleccionados, se toman al instante."}, {"t": "Paso 2 · La superficie", "d": "Después de los objetos, la elección de la superficie empieza sola. Un clic en un grupo o componente lo toma entero. Con «Clic en la superficie» tomas en cambio una sola cara, hasta sus aristas, también dentro de grupos anidados o una cara suelta; Mayús + clic añade más caras. «Como superficie» usa la selección."}, {"t": "Distribución", "d": "Aleatoria esparce las copias de forma natural, con el espaciado como distancia típica; Cuadrícula las pone en filas regulares. Máx. instancias es el límite, la semilla cambia la disposición y la pendiente máxima deja vacías las partes demasiado empinadas."}, {"t": "Colisiones", "d": "Cada copia tiene su caja, girada como ella. Con «Evitar colisiones» las copias que se tocan más allá de la distancia mínima se quitan y, en modo aleatorio, se prueban otras más cercanas: la superficie se llena hasta el contacto. La distancia puede ser 0, positiva o negativa."}, {"t": "Orientación, escala y desfase", "d": "Lado elige en qué lado de la cara se apoyan las copias. Alinear gira el eje Z de las copias hacia la normal de la superficie; Perpendicular a la cara lo hace del todo; Bloquear eje Z las mantiene verticales. Rotaciones, inclinación aleatoria, escala mínima y máxima y el desfase desde la superficie completan la variación."}, {"t": "Opciones", "d": "Anclaje elige el punto del objeto que toca la superficie (centro de la base, centro u origen). Orden toma los objetos al azar según el peso o en secuencia. Grupo pone todas las copias en un grupo, Ocultar oculta los originales, En directo actualiza la vista previa con cada cambio."}, {"t": "Un ejemplo concreto", "d": "Tienes una colina y cinco plantas distintas. Las seleccionas, abres robo placement y haces clic en la colina. Activas Bloquear eje Z, pones el espaciado en 3 m, la escala del 80 % al 120 % y rotación aleatoria. Das peso 3 al pino y 1 a las demás, activas Evitar colisiones con distancia 0 y pulsas Aplicar: un bosque mixto, recto y sin plantas unas dentro de otras."}],
  pros: ["Varios objetos a la vez, con su peso", "Superficie también dentro de grupos anidados", "Colisiones entre cajas giradas, hasta el contacto", "Bloquear eje Z para plantas y árboles", "Vista previa con las líneas de los objetos", "Un solo Ctrl+Z"],
  solves: [{"p": "Mezclar objetos distintos en un terreno requiere muchos pasos.", "s": "Elige todos los objetos juntos y decide con los pesos con qué frecuencia aparece cada uno."}, {"p": "Las copias se interpenetran y estropean el render.", "s": "Evitar colisiones las mantiene separadas sobre las cajas giradas, o las hace tocarse o solaparse tanto como quieras."}, {"p": "En una pendiente los árboles salen torcidos.", "s": "Bloquear eje Z los mantiene siempre verticales."}, {"p": "La superficie está dentro de un grupo o componente.", "s": "Un clic la toma, a cualquier profundidad."}],
  specs: [["Ventana", "475 × 572 px, dos columnas"], ["Menú", "Robo Tool › robo placement"], ["Barra de herramientas", "1 botón"], ["Cantidad", "Hasta 50.000 copias (Máx. instancias, 2000 al abrir)"], ["Distribución", "Aleatoria o en cuadrícula"], ["Colisión", "Cajas giradas, distancia mínima también 0 o negativa"], ["Idiomas", "Italiano, English, Deutsch, Français, Español"], ["Deshacer", "Un solo Ctrl+Z"]]
};

I18N_TOOLBARS.en.placement = { 'placement13.png': "robo placement: scatter several objects on a surface" };
I18N_TOOLBARS.de.placement = { 'placement13.png': "robo placement: mehrere Objekte auf einer Fläche verteilen" };
I18N_TOOLBARS.fr.placement = { 'placement13.png': "robo placement : disperser plusieurs objets sur une surface" };
I18N_TOOLBARS.es.placement = { 'placement13.png': "robo placement: esparcir varios objetos en una superficie" };

/* ==================================================================== MOLD */
I18N_PLUGINS.en.mold = {
  tagline: "Project an object onto an organic surface, wrap it on the shape or bend it along a path.",
  simple: "Draw the object flat, on the ground, select it and open robo mold. Choose the surface and move the mouse over it: a simplified version of the object bends under the cursor, live. Click and the whole object is bent onto the shape; Ctrl+Z undoes.",
  intro: ["robo mold lays an object on an organic shape and bends it to follow it: its footprint (X, Y) goes on the surface and its height (Z) along the normal. It is for raised lettering on a dome, a pattern on a vase, a grid on a terrain or a cladding on a sculpture.", "There is no grid to draw: the shape is measured by itself by the robo engine, an external program that stays on while you work, so the preview follows the mouse without blocking SketchUp.", "Instead of a surface you can choose a line or a curve: the object bends along it from start to end, its red axis along the line, the green one to the side and the blue one perpendicular to the plane of the curve."],
  main: [{"t": "Projection onto organic surfaces", "d": "Your object, just as it is, is projected onto the shape and sticks to its curves. Choose the direction: Z from above, X or Y from the side. The green trace shows first where it will fall; the object axes start at 0 and you can change them as you like.", "img": "assets/img/mold/function-projection.svg"}, {"t": "Function 1 · On organic surfaces", "d": "The object bends onto the shape you choose: lettering on a dome, patterns on a vase, cladding on a sculpture or a terrain. Move the mouse, watch the live preview and click.", "img": "assets/img/mold/function-surface.svg"}, {"t": "Function 2 · Along a path (line or curve)", "d": "Click a segment: it is the start; every further click adds the contiguous segments, as in robo spacing tool, also on the edges of groups and components. The object fills the line from Distance from start to Distance from end; Swap start and end (Tab), alignment left, centre, right or on the object’s own axes. With 1:1 scale it keeps its length and slides along the line with the mouse.", "img": "assets/img/mold/function-path.svg"}, {"t": "Fit to surface", "d": "On a surface with 4 sides (curved panel, vault, band) the object stretches from border to border: the 4 corners are found by themselves and shown in the view. Choose Width, Length or Whole, the margin from the borders and how many copies side by side; Rotation in 90° steps decides which side is the width and the height stays yours.", "img": "assets/img/mold/function-fit.svg"}, {"t": "Editable later", "d": "The placed object is not final: select it and its values come back into the window, and every change updates it. Place again puts it at another point of the same shape, Bring back returns the original, not bent, Make normal turns it into an ordinary group. A click on the result opens a second window with its commands, Place and Apply (Enter too), and shows the choices it was made with. Updating a solid result keeps the groups you added inside.", "img": "assets/img/mold/function-editable.svg"}, {"t": "Live preview", "d": "Moving the mouse over the shape, the object bends under the cursor as lines of the object or as a box. Left and right arrows turn it, up and down scale it, Tab changes side.", "img": "assets/img/mold/function-preview-live.svg"}, {"t": "Two methods", "d": "Wrap (no stretching) lays the object along the surface without stretching it; Project Z, X or Y sends it straight onto the shape along the chosen axis.", "img": "assets/img/mold/function-methods.svg"}, {"t": "Surface with one click", "d": "Use the selection as surface, or click the surface: the face under the mouse lights up in orange, also inside groups and components, and the click takes that whole face, up to its edges.", "img": "assets/img/mold/function-click.svg"}, {"t": "Position and axes", "d": "Reference point in the middle or at one of the 4 corners (Tab), or Original axes: one box, on a surface and along a line. Rotation, scale, height, distance from the surface and sideways shift, on the other side too; the object turns about X and Y by any angle and its Z axis can be flipped.", "img": "assets/img/mold/function-position.svg"}, {"t": "Lock Z axis", "d": "The object stays bent on the surface but does not turn as you move it: the Z axis of the model sets its direction. On the sides (beyond about 37°) its green axis climbs upwards, on nearly flat parts (under about 26°) its red axis stays along the red axis: lettering stays straight around vases, columns and spheres.", "img": "assets/img/mold/function-lock-z.svg"}, {"t": "Kinds of preview", "d": "Wireframe, Box with a grid or Realistic, with the colours of the materials, shading and edges. A click fixes the preview in green: values can still change, Apply or Enter bend the object. For heavy objects there is Light realistic.", "img": "assets/img/mold/function-preview-modes.svg"}, {"t": "Detail and quad grid", "d": "With Quad grid the object is divided into squares and then bent, ready for SubD and QuadFace Tools (with the grid the lowest detail is Medium).", "list": ["Essential: cuts the object only on the edges of the surface, where it really bends (along a line only at its vertices). Every piece lies flat on one face and follows it exactly. Few faces when the surface has few or has flat parts; on dense surfaces the number gets close to Medium. The triangles are irregular, sometimes long and thin, and may leave faint shadows. No quad grid.", "Medium: divides the object at a regular step: lines are at most 1/24 of the diagonal of the object long, or as long as the average side of the surface faces if that is longer. More regular triangles, a good balance of quality and time; a line may however skip over a bend.", "High: as Medium but finer: 1/64 of the diagonal, or 0.35 times the average side. Softer curves, a closer fit and a mesh ready for further work; more faces and more time."], "img": "assets/img/mold/function-detail.svg?v=20261205c"}, {"t": "A careful result", "d": "Editable (dashed green box: change the values and the result updates), keep the original in place or hide it, Smooth surface and Keep it a solid: a solid object stays solid, with a more careful computation.", "img": "assets/img/mold/function-result.svg?v=20261205c"}, {"t": "Materials and textures", "d": "Every bent face keeps its material and the texture is placed again on the new pieces.", "img": "assets/img/mold/function-materials.svg"}],
  steps: ["Draw the object flat, on the ground, select it and open robo mold.", "Choose the surface or the line: “Use selection as surface or line” or click it in the view.", "Move the mouse over the shape, set rotation, scale and options and click (or press Place): the object is bent. Ctrl+Z undoes."],
  how: [{"t": "The problem it solves", "d": "Bending lettering or a pattern onto a curved surface in SketchUp means drawing grids, projecting by hand and stitching faces. robo mold does it with one click and shows the result before doing it."}, {"t": "Step 1 · The object", "d": "Draw the object flat, on the ground plane: its footprint (X, Y) will go on the surface and its height (Z) along the normal. Select it and press “Use selection as object”."}, {"t": "Step 2 · The surface", "d": "Select the faces, groups or components of the shape (nested ones too) and press “Use selection as surface”, or press “Click the surface”: the face under the mouse lights up in orange and the click takes that whole face, with the faces joined by soft lines, up to the hard edges."}, {"t": "Step 2 · Or a line", "d": "Click a segment of a line or a curve: it becomes the start (green) and every further click lengthens the line up to the clicked segment. The object bends along it at once: the end is red, small blue squares mark where the object starts and ends."}, {"t": "Step 3 · Place", "d": "Move the mouse over the shape: the preview follows the cursor. Arrows to turn and scale, Tab for the other side, then click or Place. After applying, the window is reset for the next object."}, {"t": "The robo engine", "d": "The computation is done by an external program (Windows and macOS), linked to SketchUp locally: nothing goes to the internet. Smooth surface rounds the shape between the triangles, sharp edges stay sharp."}, {"t": "Editable results", "d": "With Editable the result has a dashed green box: selecting it brings its values back into the window and every change updates it. robo impact object recognises it as a special object."}, {"t": "A concrete example", "d": "You want the word “ROBO” raised on a dome. You write the 3D text on the ground, select it, open robo mold and click the dome. You choose Wrap and High detail, turn the text with the arrows and click: the text follows the dome, without stretching."}, {"t": "An example along a curve", "d": "You want a decorative moulding along an arc. You draw the profile straight, along the red axis, select it, open robo mold and click the arc: the moulding bends from one end to the other. With 1:1 scale it keeps its length and you slide it to the right spot."}],
  pros: ["Projection onto organic surfaces along X, Y or Z", "Objects stay editable, to place them elsewhere", "Bends onto organic shapes with one click", "Bends along lines and curves too", "Live preview under the mouse", "Surface also inside groups", "Quad grid for SubD", "Editable results", "A single Ctrl+Z", "Lock Z axis: lettering always straight", "Materials and textures kept"],
  solves: [{"p": "Putting lettering or a pattern on a curved surface takes grids and work by hand.", "s": "robo mold bends the object onto the shape with one click."}, {"p": "You can't see the result until it is done.", "s": "The preview shows the bent object under the mouse, before the click."}, {"p": "A bent solid opens and is no longer solid.", "s": "Keep it a solid closes it with a more careful computation."}, {"p": "Once placed, the object cannot be moved to another position.", "s": "With Editable the object stays editable: select it and place it again later."}, {"p": "Bending an object along a curve takes another plugin and a reference line to draw.", "s": "robo mold bends it along the clicked line, in the same tool."}, {"p": "On a curved shape lettering tilts and turns at every move.", "s": "Lock Z axis keeps it straight, set by the model’s Z axis."}],
  specs: [["Fit to surface", "Surfaces with 4 sides: Width, Length or Whole, margin and repetitions"], ["Menu", "Robo Tool › robo mold (with the Help)"], ["Toolbar", "1 button"], ["Methods", "Wrap (no stretching), Project Z, Project X, Project Y"], ["Shapes", "Organic surfaces, lines and curves"], ["Preview", "Wireframe, Box, Realistic, Light realistic"], ["Detail", "Essential, Medium, High"], ["Engine", "External robo program (Windows and macOS), local"], ["Languages", "Italiano, English, Deutsch, Français, Español"], ["Undo", "A single Ctrl+Z"], ["Editable", "Place again, Update, Restore, Make normal"]],
  installNote: "robo mold is not available for download.",
  unavailableNote: "robo mold is not available for download."
};

I18N_PLUGINS.de.mold = {
  tagline: "Ein Objekt auf eine organische Fläche projizieren, um die Form legen oder entlang eines Pfads biegen.",
  simple: "Zeichne das Objekt flach auf dem Boden, wähle es aus und öffne robo mold. Wähle die Fläche und bewege die Maus darüber: Eine vereinfachte Version des Objekts biegt sich live unter dem Cursor. Klicke, und das ganze Objekt wird auf die Form gebogen; Strg+Z macht es rückgängig.",
  intro: ["robo mold legt ein Objekt auf eine organische Form und biegt es, damit es ihr folgt: Sein Grundriss (X, Y) kommt auf die Fläche, seine Höhe (Z) entlang der Normalen. Für erhabene Schrift auf einer Kuppel, ein Muster auf einer Vase, ein Raster auf Gelände oder eine Verkleidung auf einer Skulptur.", "Es gibt kein Raster zu zeichnen: Die Form misst die robo-Engine selbst, ein externes Programm, das beim Arbeiten läuft, so folgt die Vorschau der Maus, ohne SketchUp zu blockieren.", "Statt einer Fläche kannst du eine Linie oder Kurve wählen: Das Objekt biegt sich vom Anfang bis zum Ende an ihr entlang, die rote Achse entlang der Linie, die grüne seitlich, die blaue senkrecht zur Ebene der Kurve."],
  main: [{"t": "Projektion auf organische Flächen", "d": "Das Objekt wird so, wie es ist, auf die Form projiziert und schmiegt sich an ihre Rundungen. Die Richtung wählen Sie: Z von oben, X oder Y von der Seite. Die grüne Spur zeigt vorher, wohin es fällt; die Achsen des Objekts beginnen bei 0 und lassen sich frei ändern.", "img": "assets/img/mold/function-projection.svg"}, {"t": "Funktion 1 · Auf organischen Flächen", "d": "Das Objekt biegt sich auf die gewählte Form: Schrift auf einer Kuppel, Muster auf einer Vase, Verkleidungen auf einer Skulptur oder einem Gelände. Maus bewegen, Live-Vorschau ansehen und klicken.", "img": "assets/img/mold/function-surface.svg"}, {"t": "Funktion 2 · Entlang eines Pfads (Linie oder Kurve)", "d": "Klicke ein Segment an: Es ist der Anfang; jeder weitere Klick fügt die anschließenden Segmente hinzu, wie in robo spacing tool, auch an Kanten von Gruppen und Komponenten. Das Objekt füllt die Linie von Abstand zum Anfang bis Abstand zum Ende; Anfang und Ende tauschen (Tab), Ausrichtung links, mittig, rechts oder an den eigenen Achsen. Mit Maßstab 1:1 behält es seine Länge und gleitet mit der Maus entlang der Linie.", "img": "assets/img/mold/function-path.svg"}, {"t": "An Fläche anpassen", "d": "Auf einer Fläche mit 4 Seiten (gewölbte Platte, Gewölbe, Band) streckt sich das Objekt von Rand zu Rand: die 4 Ecken werden selbst gefunden und in der Ansicht gezeigt. Wähle Breite, Länge oder Ganz, den Abstand zu den Rändern und die Zahl der Kopien; die Drehung in 90°-Schritten bestimmt die Breite, die Höhe bleibt deine.", "img": "assets/img/mold/function-fit.svg"}, {"t": "Später bearbeitbar", "d": "Das platzierte Objekt ist nicht endgültig: Wählt man es aus, kommen seine Werte zurück ins Fenster, und jede Änderung aktualisiert es. Mit Neu platzieren setzt man es an eine andere Stelle derselben Form, mit Zurückholen kommt das ungebogene Original zurück, mit Normal machen wird es eine gewöhnliche Gruppe. Ein Klick auf das Ergebnis öffnet ein zweites Fenster mit seinen Befehlen, Platzieren und Anwenden (auch mit Enter), und zeigt die Einstellungen, mit denen es gemacht wurde. Beim Aktualisieren eines Volumenkörpers bleiben die darin hinzugefügten Gruppen erhalten.", "img": "assets/img/mold/function-editable.svg"}, {"t": "Live-Vorschau", "d": "Beim Bewegen der Maus über die Form biegt sich das Objekt unter dem Cursor, als Linien des Objekts oder als Box. Pfeile links und rechts drehen es, auf und ab skalieren es, Tab wechselt die Seite.", "img": "assets/img/mold/function-preview-live.svg"}, {"t": "Zwei Methoden", "d": "Umhüllen (ohne Dehnen) legt das Objekt entlang der Fläche, ohne es zu dehnen; Projizieren Z, X oder Y bringt es entlang der gewählten Achse gerade auf die Form.", "img": "assets/img/mold/function-methods.svg"}, {"t": "Fläche mit einem Klick", "d": "Auswahl als Fläche verwenden oder die Fläche anklicken: Die Fläche unter der Maus leuchtet orange, auch in Gruppen und Komponenten, und der Klick nimmt diese ganze Fläche bis zu ihren Kanten.", "img": "assets/img/mold/function-click.svg"}, {"t": "Position und Achsen", "d": "Bezugspunkt in der Mitte oder an einer der 4 Ecken (Tab) oder Originalachsen: ein einziges Kästchen, auf der Fläche und entlang der Linie. Drehung, Skalierung, Höhe, Abstand zur Fläche und seitliche Verschiebung, auch auf der anderen Seite; das Objekt dreht sich um X und Y in jedem Winkel, die Z-Achse lässt sich umkehren.", "img": "assets/img/mold/function-position.svg"}, {"t": "Z-Achse sperren", "d": "Das Objekt bleibt auf die Fläche gebogen, dreht sich beim Bewegen aber nicht: Die Z-Achse des Modells bestimmt seine Richtung. An steilen Seiten (über etwa 37°) steigt die grüne Achse nach oben, auf fast flachen Stellen (unter etwa 26°) bleibt die rote entlang der roten Achse: Schrift bleibt gerade um Vasen, Säulen und Kugeln.", "img": "assets/img/mold/function-lock-z.svg"}, {"t": "Vorschauarten", "d": "Drahtmodell, Rahmen mit Raster oder Realistisch, mit Materialfarben, Schattierung und Kanten. Ein Klick fixiert die Vorschau in Grün: Werte lassen sich noch ändern, Anwenden oder Enter biegen das Objekt. Für schwere Objekte gibt es Leicht realistisch.", "img": "assets/img/mold/function-preview-modes.svg"}, {"t": "Detail und Quad-Raster", "d": "Mit Quad-Raster wird das Objekt in Quadrate geteilt und dann gebogen, bereit für SubD und QuadFace Tools (mit Raster ist Mittel das kleinste Detail).", "list": ["Wesentlich: schneidet das Objekt nur an den Kanten der Fläche, wo sie wirklich knickt (entlang einer Linie nur an ihren Eckpunkten). Jedes Stück liegt flach auf einer Fläche und folgt ihr genau. Wenige Flächen, wenn die Fläche wenige oder ebene Bereiche hat; bei dichten Flächen nähert sich die Zahl der Stufe Mittel. Die Dreiecke sind unregelmäßig, teils lang und dünn, und können leichte Schatten hinterlassen. Ohne Quad-Raster.", "Mittel: teilt das Objekt in regelmäßigen Schritten: Linien sind höchstens 1/24 der Diagonale des Objekts lang oder so lang wie die mittlere Seite der Flächen, wenn diese länger ist. Regelmäßigere Dreiecke, guter Kompromiss aus Qualität und Zeit; eine Linie kann aber einen Knick überspringen.", "Hoch: wie Mittel, aber feiner: 1/64 der Diagonale oder das 0,35-Fache der mittleren Seite. Weichere Kurven, genauere Anpassung und ein Netz für weitere Bearbeitung; mehr Flächen und mehr Zeit."], "img": "assets/img/mold/function-detail.svg?v=20261205c"}, {"t": "Sorgfältiges Ergebnis", "d": "Bearbeitbar (grün gestrichelte Box: Werte ändern, das Ergebnis aktualisiert sich), Original an seinem Platz lassen oder ausblenden, Glatte Fläche und Volumenkörper behalten: Ein Volumenkörper bleibt einer, mit einer genaueren Berechnung, bei jedem Detail und auch mit Quad-Raster; die Volumen-Schwelle ist einstellbar.", "img": "assets/img/mold/function-result.svg?v=20261205c"}, {"t": "Materialien und Texturen", "d": "Jede gebogene Fläche behält ihr Material, die Textur wird auf den neuen Teilen neu platziert.", "img": "assets/img/mold/function-materials.svg"}],
  steps: ["Zeichne das Objekt flach auf dem Boden, wähle es aus und öffne robo mold.", "Wähle die Fläche oder die Linie: „Auswahl als Fläche oder Linie verwenden“ oder klicke sie in der Ansicht an.", "Bewege die Maus über die Form, stelle Drehung, Skalierung und Optionen ein und klicke (oder drücke Platzieren): Das Objekt wird gebogen. Strg+Z macht es rückgängig."],
  how: [{"t": "Das Problem, das es löst", "d": "Schrift oder ein Muster in SketchUp auf eine gekrümmte Fläche zu biegen heißt Raster zeichnen, von Hand projizieren und Flächen zusammennähen. robo mold macht es mit einem Klick und zeigt das Ergebnis vorher."}, {"t": "Schritt 1 · Das Objekt", "d": "Zeichne das Objekt flach auf der Bodenebene: Sein Grundriss (X, Y) kommt auf die Fläche, seine Höhe (Z) entlang der Normalen. Wähle es aus und drücke „Auswahl als Objekt verwenden“."}, {"t": "Schritt 2 · Die Fläche", "d": "Wähle Flächen, Gruppen oder Komponenten der Form (auch verschachtelte) und drücke „Auswahl als Fläche verwenden“, oder drücke „Fläche anklicken“: Die Fläche unter der Maus leuchtet orange, und der Klick nimmt diese ganze Fläche mit den durch weiche Linien verbundenen Flächen bis zu den harten Kanten."}, {"t": "Schritt 2 · Oder eine Linie", "d": "Klicke ein Segment einer Linie oder Kurve an: Es wird der Anfang (grün), jeder weitere Klick verlängert die Linie bis zum angeklickten Segment. Das Objekt biegt sich sofort an ihr entlang: Das Ende ist rot, kleine blaue Quadrate zeigen, wo das Objekt beginnt und endet."}, {"t": "Schritt 3 · Platzieren", "d": "Bewege die Maus über die Form: Die Vorschau folgt dem Cursor. Pfeile zum Drehen und Skalieren, Tab für die andere Seite, dann Klick oder Platzieren. Nach dem Anwenden ist das Fenster für das nächste Objekt zurückgesetzt."}, {"t": "Die robo-Engine", "d": "Die Berechnung macht ein externes Programm (Windows und macOS), lokal mit SketchUp verbunden: Nichts geht ins Internet. Glatte Fläche rundet die Form zwischen den Dreiecken, scharfe Kanten bleiben scharf."}, {"t": "Bearbeitbare Ergebnisse", "d": "Mit Bearbeitbar hat das Ergebnis eine grün gestrichelte Box: Ausgewählt kommen seine Werte zurück ins Fenster, und jede Änderung aktualisiert es. robo impact object erkennt es als besonderes Objekt."}, {"t": "Ein konkretes Beispiel", "d": "Du willst das Wort „ROBO“ erhaben auf einer Kuppel. Du schreibst den 3D-Text auf den Boden, wählst ihn aus, öffnest robo mold und klickst die Kuppel an. Du wählst Umhüllen und Detail Hoch, drehst den Text mit den Pfeilen und klickst: Der Text folgt der Kuppel, ohne sich zu dehnen."}, {"t": "Ein Beispiel entlang einer Kurve", "d": "Du willst ein Zierprofil entlang eines Bogens. Du zeichnest das Profil gerade entlang der roten Achse, wählst es aus, öffnest robo mold und klickst den Bogen an: Das Profil biegt sich von einem Ende zum anderen. Mit Maßstab 1:1 behält es seine Länge, und du schiebst es an die richtige Stelle."}],
  pros: ["Projektion auf organische Flächen entlang X, Y oder Z", "Objekte bleiben bearbeitbar, auch für andere Stellen", "Biegt mit einem Klick auf organische Formen", "Biegt auch entlang von Linien und Kurven", "Live-Vorschau unter der Maus", "Fläche auch in Gruppen", "Quad-Raster für SubD", "Bearbeitbare Ergebnisse", "Ein einziges Strg+Z", "Z-Achse sperren: Schrift immer gerade", "Materialien und Texturen bleiben erhalten"],
  solves: [{"p": "Schrift oder ein Muster auf eine gekrümmte Fläche zu bringen braucht Raster und Handarbeit.", "s": "robo mold biegt das Objekt mit einem Klick auf die Form."}, {"p": "Man sieht das Ergebnis erst, wenn es fertig ist.", "s": "Die Vorschau zeigt das gebogene Objekt unter der Maus, vor dem Klick."}, {"p": "Ein gebogener Volumenkörper öffnet sich und ist keiner mehr.", "s": "Volumenkörper behalten schließt ihn mit einer genaueren Berechnung."}, {"p": "Einmal platziert, lässt sich das Objekt nicht mehr an eine andere Stelle setzen.", "s": "Mit Bearbeitbar bleibt das Objekt änderbar: auswählen und später neu platzieren."}, {"p": "Ein Objekt entlang einer Kurve zu biegen braucht ein weiteres Plugin und eine Referenzlinie.", "s": "robo mold biegt es entlang der angeklickten Linie, im selben Werkzeug."}, {"p": "Auf einer gekrümmten Form kippt und dreht sich Schrift bei jeder Bewegung.", "s": "Z-Achse sperren hält sie gerade, bestimmt von der Z-Achse des Modells."}],
  specs: [["An Fläche anpassen", "Flächen mit 4 Seiten: Breite, Länge oder Ganz, Rand und Wiederholungen"], ["Menü", "Robo Tool › robo mold (mit der Hilfe)"], ["Symbolleiste", "1 Schaltfläche"], ["Methoden", "Umhüllen (ohne Dehnen), Projizieren Z, Projizieren X, Projizieren Y"], ["Formen", "Organische Flächen, Linien und Kurven"], ["Vorschau", "Drahtmodell, Rahmen, Realistisch, Leicht realistisch"], ["Detail", "Wesentlich, Mittel, Hoch"], ["Engine", "Externes robo-Programm (Windows und macOS), lokal"], ["Sprachen", "Italiano, English, Deutsch, Français, Español"], ["Rückgängig", "Ein einziges Strg+Z"], ["Bearbeitbar", "Neu platzieren, Aktualisieren, Wiederherstellen, Normal machen"]],
  installNote: "robo mold steht nicht zum Download bereit.",
  unavailableNote: "robo mold steht nicht zum Download bereit."
};

I18N_PLUGINS.fr.mold = {
  tagline: "Projetez un objet sur une surface organique, enveloppez-le sur la forme ou pliez-le le long d’un tracé.",
  simple: "Dessinez l’objet à plat, au sol, sélectionnez-le et ouvrez robo mold. Choisissez la surface et passez la souris dessus : une version simplifiée de l’objet se plie sous le curseur, en direct. Cliquez et l’objet entier est plié sur la forme ; Ctrl+Z annule.",
  intro: ["robo mold pose un objet sur une forme organique et le plie pour la suivre : son empreinte (X, Y) va sur la surface et sa hauteur (Z) le long de la normale. Pour des lettres en relief sur un dôme, un motif sur un vase, une grille sur un terrain ou un revêtement sur une sculpture.", "Aucune grille à dessiner : la forme est mesurée toute seule par le moteur robo, un programme externe qui reste actif pendant que vous travaillez, ainsi l’aperçu suit la souris sans bloquer SketchUp.", "À la place d’une surface, vous pouvez choisir une ligne ou une courbe : l’objet se plie le long de celle-ci du début à la fin, l’axe rouge le long de la ligne, le vert sur le côté et le bleu perpendiculaire au plan de la courbe."],
  main: [{"t": "Projection sur des surfaces organiques", "d": "Votre objet, tel qu’il est, est projeté sur la forme et épouse ses courbes. Choisissez la direction : Z du dessus, X ou Y de côté. La trace verte montre d’abord où il tombera ; les axes de l’objet partent de 0 et se règlent comme vous voulez.", "img": "assets/img/mold/function-projection.svg"}, {"t": "Fonction 1 · Sur des surfaces organiques", "d": "L’objet se plie sur la forme choisie : un texte sur une coupole, des motifs sur un vase, un habillage sur une sculpture ou un terrain. Déplacez la souris, regardez l’aperçu en direct et cliquez.", "img": "assets/img/mold/function-surface.svg"}, {"t": "Fonction 2 · Le long d’un tracé (ligne ou courbe)", "d": "Cliquez un segment : c’est le début ; chaque clic suivant ajoute les segments contigus, comme dans robo spacing tool, aussi sur les arêtes des groupes et des composants. L’objet remplit la ligne de Distance du début à Distance de la fin ; Inverser début et fin (Tab), alignement à gauche, au centre, à droite ou sur les axes propres. Avec l’échelle 1:1, il garde sa longueur et glisse le long de la ligne avec la souris.", "img": "assets/img/mold/function-path.svg"}, {"t": "Ajuster à la surface", "d": "Sur une surface à 4 côtés (panneau courbe, voûte, bande) l’objet s’étire d’un bord à l’autre : les 4 angles sont trouvés seuls et montrés dans la vue. Choisissez Largeur, Longueur ou Entière, la marge des bords et le nombre de copies côte à côte ; la Rotation par pas de 90° décide la largeur et la hauteur reste la vôtre.", "img": "assets/img/mold/function-fit.svg"}, {"t": "Modifiable plus tard", "d": "L’objet placé n’est pas définitif : sélectionné, ses valeurs reviennent dans la fenêtre et chaque changement le met à jour. Avec Replacer, vous le remettez à un autre endroit de la même forme, avec Remettre l’original non plié revient, avec Rendre normal il devient un groupe ordinaire. Un clic sur le résultat ouvre une seconde fenêtre avec ses commandes, Placer et Appliquer (aussi avec Entrée), et montre les choix avec lesquels il a été fait. La mise à jour d’un résultat solide garde les groupes ajoutés à l’intérieur.", "img": "assets/img/mold/function-editable.svg"}, {"t": "Aperçu en direct", "d": "En déplaçant la souris sur la forme, l’objet se plie sous le curseur, en lignes de l’objet ou en boîte. Les flèches gauche et droite le tournent, haut et bas le mettent à l’échelle, Tab change de côté.", "img": "assets/img/mold/function-preview-live.svg"}, {"t": "Deux méthodes", "d": "Envelopper (sans étirer) pose l’objet le long de la surface sans l’étirer ; Projeter Z, X ou Y l’envoie droit sur la forme selon l’axe choisi.", "img": "assets/img/mold/function-methods.svg"}, {"t": "Surface en un clic", "d": "Utilisez la sélection comme surface, ou cliquez la surface : la face sous la souris s’allume en orange, aussi dans les groupes et composants, et le clic prend cette face entière, jusqu’à ses arêtes.", "img": "assets/img/mold/function-click.svg"}, {"t": "Position et axes", "d": "Point de référence au centre ou à l’un des 4 coins (Tab), ou Axes d’origine : une seule case, sur une surface et le long d’une ligne. Rotation, échelle, hauteur, distance à la surface et décalage latéral, aussi de l’autre côté ; l’objet tourne autour de X et de Y de n’importe quel angle et son axe Z peut être inversé.", "img": "assets/img/mold/function-position.svg"}, {"t": "Bloquer l’axe Z", "d": "L’objet reste plié sur la surface mais ne tourne pas quand vous le déplacez : l’axe Z du modèle décide de sa direction. Sur les flancs (au-delà d’environ 37°) l’axe vert monte, sur les zones presque planes (sous environ 26°) le rouge reste le long de l’axe rouge : un texte reste droit autour d’un vase, d’une colonne ou d’une sphère.", "img": "assets/img/mold/function-lock-z.svg"}, {"t": "Les types d’aperçu", "d": "Filaire, Cadre avec grille ou Réaliste, avec les couleurs des matériaux, les ombres et les arêtes. Un clic fixe l’aperçu en vert : les valeurs se changent encore, Appliquer ou Entrée plient l’objet. Pour les objets lourds, il y a Réaliste légère.", "img": "assets/img/mold/function-preview-modes.svg"}, {"t": "Détail et grille quad", "d": "Avec Grille quad, l’objet est divisé en carrés puis plié, prêt pour SubD et QuadFace Tools (avec la grille, le détail le plus bas est Moyen).", "list": ["Essentiel: découpe l’objet seulement sur les arêtes de la surface, là où elle se plie vraiment (le long d’une ligne seulement à ses sommets). Chaque morceau est à plat sur une face et la suit exactement. Peu de faces si la surface en a peu ou a des zones planes ; sur les surfaces denses le nombre se rapproche de Moyen. Les triangles sont irréguliers, parfois longs et fins, et peuvent laisser de légères ombres. Sans grille de quads.", "Moyen: divise l’objet à pas régulier : les lignes mesurent au plus 1/24 de la diagonale de l’objet, ou le côté moyen des faces de la surface s’il est plus long. Triangles plus réguliers, bon compromis entre qualité et temps ; une ligne peut cependant sauter un pli.", "Élevé: comme Moyen mais plus fin : 1/64 de la diagonale, ou 0,35 fois le côté moyen. Courbes plus douces, ajustement plus proche et un maillage prêt à être retravaillé ; plus de faces et plus de temps."], "img": "assets/img/mold/function-detail.svg?v=20261205c"}, {"t": "Un résultat soigné", "d": "Modifiable (boîte verte en pointillés : changez les valeurs et le résultat se met à jour), laisser l’original en place ou le masquer, Surface lisse et Garder un solide : un objet solide reste solide, avec un calcul plus soigné, à chaque détail et aussi avec la grille quad ; le Seuil du solide est réglable.", "img": "assets/img/mold/function-result.svg?v=20261205c"}, {"t": "Matériaux et textures", "d": "Chaque face pliée garde son matériau et la texture est replacée sur les nouveaux morceaux.", "img": "assets/img/mold/function-materials.svg"}],
  steps: ["Dessinez l’objet à plat, au sol, sélectionnez-le et ouvrez robo mold.", "Choisissez la surface ou la ligne : « Utiliser la sélection comme surface ou ligne » ou cliquez-la dans la vue.", "Passez la souris sur la forme, réglez rotation, échelle et options et cliquez (ou appuyez sur Placer) : l’objet est plié. Ctrl+Z annule."],
  how: [{"t": "Le problème qu’il résout", "d": "Plier des lettres ou un motif sur une surface courbe dans SketchUp, c’est dessiner des grilles, projeter à la main et recoudre les faces. robo mold le fait en un clic et montre le résultat avant."}, {"t": "Étape 1 · L’objet", "d": "Dessinez l’objet à plat, sur le plan du sol : son empreinte (X, Y) ira sur la surface et sa hauteur (Z) le long de la normale. Sélectionnez-le et appuyez sur « Utiliser la sélection comme objet »."}, {"t": "Étape 2 · La surface", "d": "Sélectionnez les faces, groupes ou composants de la forme (imbriqués aussi) et appuyez sur « Utiliser la sélection comme surface », ou appuyez sur « Cliquer la surface » : la face sous la souris s’allume en orange et le clic prend cette face entière, avec les faces jointes par des lignes douces, jusqu’aux arêtes vives."}, {"t": "Étape 2 · Ou une ligne", "d": "Cliquez un segment d’une ligne ou d’une courbe : il devient le début (vert) et chaque clic suivant allonge la ligne jusqu’au segment cliqué. L’objet se plie aussitôt le long de celle-ci : la fin est rouge, de petits carrés bleus marquent où l’objet commence et finit."}, {"t": "Étape 3 · Placer", "d": "Passez la souris sur la forme : l’aperçu suit le curseur. Flèches pour tourner et mettre à l’échelle, Tab pour l’autre côté, puis clic ou Placer. Après l’application, la fenêtre est remise à zéro pour l’objet suivant."}, {"t": "Le moteur robo", "d": "Le calcul est fait par un programme externe (Windows et macOS), relié à SketchUp en local : rien ne part sur internet. Surface lisse arrondit la forme entre les triangles, les arêtes vives restent vives."}, {"t": "Résultats modifiables", "d": "Avec Modifiable le résultat a une boîte verte en pointillés : sélectionné, ses valeurs reviennent dans la fenêtre et chaque changement le met à jour. robo impact object le reconnaît comme objet spécial."}, {"t": "Un exemple concret", "d": "Vous voulez le mot « ROBO » en relief sur un dôme. Vous écrivez le texte 3D au sol, le sélectionnez, ouvrez robo mold et cliquez le dôme. Vous choisissez Envelopper et le détail Élevé, tournez le texte avec les flèches et cliquez : le texte suit le dôme, sans s’étirer."}, {"t": "Un exemple le long d’une courbe", "d": "Vous voulez une moulure décorative le long d’un arc. Vous dessinez le profil droit, le long de l’axe rouge, le sélectionnez, ouvrez robo mold et cliquez l’arc : la moulure se plie d’un bout à l’autre. Avec l’échelle 1:1, elle garde sa longueur et vous la faites glisser au bon endroit."}],
  pros: ["Projection sur des surfaces organiques selon X, Y ou Z", "Objets modifiables ensuite, pour d’autres positions", "Plie sur des formes organiques en un clic", "Plie aussi le long de lignes et de courbes", "Aperçu en direct sous la souris", "Surface aussi dans les groupes", "Grille quad pour SubD", "Résultats modifiables", "Un seul Ctrl+Z", "Bloquer l’axe Z : un texte toujours droit", "Matériaux et textures conservés"],
  solves: [{"p": "Mettre des lettres ou un motif sur une surface courbe demande des grilles et du travail à la main.", "s": "robo mold plie l’objet sur la forme en un clic."}, {"p": "On ne voit le résultat qu’une fois fait.", "s": "L’aperçu montre l’objet plié sous la souris, avant le clic."}, {"p": "Un solide plié s’ouvre et n’est plus solide.", "s": "Garder un solide le referme avec un calcul plus soigné."}, {"p": "Une fois posé, l’objet ne peut plus être déplacé ailleurs.", "s": "Avec Modifiable l’objet reste modifiable : sélectionnez-le et replacez-le plus tard."}, {"p": "Plier un objet le long d’une courbe demande un autre plugin et une ligne de référence à dessiner.", "s": "robo mold le plie le long de la ligne cliquée, dans le même outil."}, {"p": "Sur une forme courbe, un texte s’incline et tourne à chaque déplacement.", "s": "Bloquer l’axe Z le garde droit, selon l’axe Z du modèle."}],
  specs: [["Ajuster à la surface", "Surfaces à 4 côtés : Largeur, Longueur ou Entière, marge et répétitions"], ["Menu", "Robo Tool › robo mold (avec l’Aide)"], ["Barre d’outils", "1 bouton"], ["Méthodes", "Envelopper (sans étirer), Projeter Z, Projeter X, Projeter Y"], ["Formes", "Surfaces organiques, lignes et courbes"], ["Aperçu", "Filaire, Cadre, Réaliste, Réaliste légère"], ["Détail", "Essentiel, Moyen, Élevé"], ["Moteur", "Programme externe robo (Windows et macOS), en local"], ["Langues", "Italiano, English, Deutsch, Français, Español"], ["Annulation", "Un seul Ctrl+Z"], ["Modifiable", "Replacer, Mettre à jour, Restaurer, Rendre normal"]],
  installNote: "robo mold n’est pas disponible au téléchargement.",
  unavailableNote: "robo mold n’est pas disponible au téléchargement."
};

I18N_PLUGINS.es.mold = {
  tagline: "Proyecta un objeto sobre una superficie orgánica, envuélvelo en la forma o dóblalo a lo largo de un recorrido.",
  simple: "Dibuja el objeto plano, en el suelo, selecciónalo y abre robo mold. Elige la superficie y mueve el ratón sobre ella: una versión simplificada del objeto se dobla bajo el cursor, en directo. Haz clic y el objeto entero se dobla sobre la forma; Ctrl+Z deshace.",
  intro: ["robo mold apoya un objeto sobre una forma orgánica y lo dobla para seguirla: su huella (X, Y) va sobre la superficie y su altura (Z) a lo largo de la normal. Sirve para letras en relieve en una cúpula, un motivo en un jarrón, una cuadrícula en un terreno o un revestimiento en una escultura.", "No hay ninguna cuadrícula que dibujar: la forma la mide solo el motor robo, un programa externo que queda encendido mientras trabajas, así la vista previa sigue al ratón sin bloquear SketchUp.", "En lugar de una superficie puedes elegir una línea o una curva: el objeto se dobla a lo largo de ella del inicio al final, con el eje rojo a lo largo de la línea, el verde a un lado y el azul perpendicular al plano de la curva."],
  main: [{"t": "Proyección sobre superficies orgánicas", "d": "Tu objeto, tal como es, se proyecta sobre la forma y se adapta a sus curvas. Elige la dirección: Z desde arriba, X o Y de lado. La traza verde muestra antes dónde caerá; los ejes del objeto parten de 0 y los cambias como quieras.", "img": "assets/img/mold/function-projection.svg"}, {"t": "Función 1 · Sobre superficies orgánicas", "d": "El objeto se dobla sobre la forma elegida: letras sobre una cúpula, motivos sobre un jarrón, revestimientos sobre una escultura o un terreno. Mueve el ratón, mira la vista previa en directo y haz clic.", "img": "assets/img/mold/function-surface.svg"}, {"t": "Función 2 · A lo largo de un recorrido (línea o curva)", "d": "Haz clic en un segmento: es el inicio; cada clic siguiente añade los segmentos contiguos, como en robo spacing tool, también en las aristas de grupos y componentes. El objeto llena la línea desde Distancia al inicio hasta Distancia al final; Invertir inicio y final (Tab), alineación a la izquierda, al centro, a la derecha o en los ejes propios. Con escala 1:1 mantiene su longitud y se desliza por la línea siguiendo el ratón.", "img": "assets/img/mold/function-path.svg"}, {"t": "Ajustar a la superficie", "d": "En una superficie de 4 lados (panel curvo, bóveda, franja) el objeto se estira de borde a borde: las 4 esquinas se encuentran solas y se muestran en la vista. Elige Ancho, Largo o Toda, el margen desde los bordes y cuántas copias una al lado de otra; la Rotación en pasos de 90° decide el ancho y la altura sigue siendo tuya.", "img": "assets/img/mold/function-fit.svg"}, {"t": "Editable más adelante", "d": "El objeto colocado no es definitivo: al seleccionarlo sus valores vuelven a la ventana y cada cambio lo actualiza. Con Recolocar lo pones en otro punto de la misma forma, con Recuperar vuelve el original sin doblar, con Hacer normal pasa a ser un grupo normal. Un clic en el resultado abre una segunda ventana con sus órdenes, Colocar y Aplicar (también con Intro), y muestra las opciones con las que se hizo. Al actualizar un resultado sólido se conservan los grupos que añadiste dentro.", "img": "assets/img/mold/function-editable.svg"}, {"t": "Vista previa en directo", "d": "Al mover el ratón sobre la forma, el objeto se dobla bajo el cursor como líneas del objeto o como caja. Las flechas izquierda y derecha lo giran, arriba y abajo lo escalan, Tab cambia de lado.", "img": "assets/img/mold/function-preview-live.svg"}, {"t": "Dos métodos", "d": "Envolver (sin estirar) extiende el objeto a lo largo de la superficie sin estirarlo; Proyectar Z, X o Y lo lleva recto sobre la forma según el eje elegido.", "img": "assets/img/mold/function-methods.svg"}, {"t": "Superficie con un clic", "d": "Usa la selección como superficie, o haz clic en la superficie: la cara bajo el ratón se ilumina en naranja, también dentro de grupos y componentes, y el clic toma esa cara entera, hasta sus aristas.", "img": "assets/img/mold/function-click.svg"}, {"t": "Posición y ejes", "d": "Punto de referencia en el centro o en una de las 4 esquinas (Tab), o Ejes originales: una sola casilla, sobre superficie y a lo largo de la línea. Rotación, escala, altura, distancia a la superficie y desplazamiento lateral, también por el otro lado; el objeto gira sobre X y sobre Y en cualquier ángulo y su eje Z se puede invertir.", "img": "assets/img/mold/function-position.svg"}, {"t": "Bloquear eje Z", "d": "El objeto sigue doblado sobre la superficie pero no gira al moverlo: el eje Z del modelo decide su dirección. En los costados (más de unos 37°) el eje verde sube, en las zonas casi planas (menos de unos 26°) el rojo sigue a lo largo del eje rojo: un texto queda recto alrededor de jarrones, columnas y esferas.", "img": "assets/img/mold/function-lock-z.svg"}, {"t": "Los tipos de vista previa", "d": "Alámbrica, Marco con cuadrícula o Realista, con los colores de los materiales, las sombras y las aristas. Un clic fija la vista previa en verde: los valores aún se cambian, Aplicar o Intro doblan el objeto. Para objetos pesados está la Realista ligera.", "img": "assets/img/mold/function-preview-modes.svg"}, {"t": "Detalle y cuadrícula quad", "d": "Con Cuadrícula quad el objeto se divide en cuadrados y luego se dobla, listo para SubD y QuadFace Tools (con la cuadrícula el detalle mínimo es Medio).", "list": ["Esencial: corta el objeto solo en las aristas de la superficie, donde se dobla de verdad (a lo largo de una línea solo en sus vértices). Cada pieza queda plana sobre una cara y la sigue exactamente. Pocas caras si la superficie tiene pocas o tiene zonas planas; en superficies densas el número se acerca a Medio. Los triángulos son irregulares, a veces largos y finos, y pueden dejar sombras leves. Sin malla de quads.", "Medio: divide el objeto a paso regular: las líneas miden como máximo 1/24 de la diagonal del objeto, o el lado medio de las caras de la superficie si es más largo. Triángulos más regulares, buen equilibrio entre calidad y tiempo; una línea puede, sin embargo, saltarse un pliegue.", "Alto: como Medio pero más fino: 1/64 de la diagonal, o 0,35 veces el lado medio. Curvas más suaves, ajuste más cercano y una malla lista para seguir trabajando; más caras y más tiempo."], "img": "assets/img/mold/function-detail.svg?v=20261205c"}, {"t": "Un resultado cuidado", "d": "Editable (caja verde discontinua: cambias los valores y el resultado se actualiza), dejar el original en su sitio u ocultarlo, Superficie lisa y Mantener sólido: un objeto sólido sigue sólido, con un cálculo más cuidadoso, con cualquier detalle y también con la cuadrícula quad; el Umbral del sólido se puede ajustar.", "img": "assets/img/mold/function-result.svg?v=20261205c"}, {"t": "Materiales y texturas", "d": "Cada cara doblada conserva su material y la textura se recoloca en las nuevas piezas.", "img": "assets/img/mold/function-materials.svg"}],
  steps: ["Dibuja el objeto plano, en el suelo, selecciónalo y abre robo mold.", "Elige la superficie o la línea: «Usar la selección como superficie o línea» o haz clic en ella en la vista.", "Mueve el ratón sobre la forma, ajusta rotación, escala y opciones y haz clic (o pulsa Colocar): el objeto se dobla. Ctrl+Z deshace."],
  how: [{"t": "El problema que resuelve", "d": "Doblar unas letras o un motivo sobre una superficie curva en SketchUp significa dibujar cuadrículas, proyectar a mano y coser las caras. robo mold lo hace con un clic y muestra el resultado antes de hacerlo."}, {"t": "Paso 1 · El objeto", "d": "Dibuja el objeto plano, sobre el plano del suelo: su huella (X, Y) irá sobre la superficie y su altura (Z) a lo largo de la normal. Selecciónalo y pulsa «Usar la selección como objeto»."}, {"t": "Paso 2 · La superficie", "d": "Selecciona las caras, grupos o componentes de la forma (también anidados) y pulsa «Usar la selección como superficie», o pulsa «Clic en la superficie»: la cara bajo el ratón se ilumina en naranja y el clic toma esa cara entera, con las caras unidas por líneas suaves, hasta las aristas duras."}, {"t": "Paso 2 · O una línea", "d": "Haz clic en un segmento de una línea o curva: se convierte en el inicio (verde) y cada clic siguiente alarga la línea hasta el segmento pulsado. El objeto se dobla enseguida a lo largo de ella: el final es rojo, unos cuadraditos azules marcan dónde empieza y termina el objeto."}, {"t": "Paso 3 · Colocar", "d": "Mueve el ratón sobre la forma: la vista previa sigue al cursor. Flechas para girar y escalar, Tab para el otro lado, luego clic o Colocar. Después de aplicar, la ventana se vacía para el siguiente objeto."}, {"t": "El motor robo", "d": "El cálculo lo hace un programa externo (Windows y macOS), conectado a SketchUp en local: nada va a internet. Superficie lisa redondea la forma entre los triángulos, las aristas vivas siguen vivas."}, {"t": "Resultados editables", "d": "Con Editable el resultado tiene una caja verde discontinua: al seleccionarlo sus valores vuelven a la ventana y cada cambio lo actualiza. robo impact object lo reconoce como objeto especial."}, {"t": "Un ejemplo concreto", "d": "Quieres la palabra «ROBO» en relieve sobre una cúpula. Escribes el texto 3D en el suelo, lo seleccionas, abres robo mold y haces clic en la cúpula. Eliges Envolver y detalle Alto, giras el texto con las flechas y haces clic: el texto sigue la cúpula, sin estirarse."}, {"t": "Un ejemplo a lo largo de una curva", "d": "Quieres una moldura decorativa a lo largo de un arco. Dibujas el perfil recto, a lo largo del eje rojo, lo seleccionas, abres robo mold y haces clic en el arco: la moldura se dobla de un extremo a otro. Con escala 1:1 mantiene su longitud y la deslizas hasta el punto justo."}],
  pros: ["Proyección sobre superficies orgánicas según X, Y o Z", "Objetos editables después, para otras posiciones", "Dobla sobre formas orgánicas con un clic", "Dobla también a lo largo de líneas y curvas", "Vista previa en directo bajo el ratón", "Superficie también dentro de grupos", "Cuadrícula quad para SubD", "Resultados editables", "Un solo Ctrl+Z", "Bloquear eje Z: textos siempre rectos", "Materiales y texturas conservados"],
  solves: [{"p": "Poner letras o un motivo sobre una superficie curva requiere cuadrículas y trabajo a mano.", "s": "robo mold dobla el objeto sobre la forma con un clic."}, {"p": "No se ve el resultado hasta que está hecho.", "s": "La vista previa muestra el objeto doblado bajo el ratón, antes del clic."}, {"p": "Un sólido doblado se abre y deja de ser sólido.", "s": "Mantener sólido lo cierra con un cálculo más cuidadoso."}, {"p": "Una vez colocado, el objeto no se puede mover a otra posición.", "s": "Con Editable el objeto sigue siendo editable: selecciónalo y recolócalo más adelante."}, {"p": "Doblar un objeto a lo largo de una curva requiere otro plugin y una línea de referencia que dibujar.", "s": "robo mold lo dobla a lo largo de la línea pulsada, en la misma herramienta."}, {"p": "Sobre una forma curva un texto se inclina y gira a cada movimiento.", "s": "Bloquear eje Z lo mantiene recto, según el eje Z del modelo."}],
  specs: [["Ajustar a la superficie", "Superficies de 4 lados: Ancho, Largo o Toda, margen y repeticiones"], ["Menú", "Robo Tool › robo mold (con la Ayuda)"], ["Barra de herramientas", "1 botón"], ["Métodos", "Envolver (sin estirar), Proyectar Z, Proyectar X, Proyectar Y"], ["Formas", "Superficies orgánicas, líneas y curvas"], ["Vista previa", "Alámbrica, Marco, Realista, Realista ligera"], ["Detalle", "Esencial, Medio, Alto"], ["Motor", "Programa externo robo (Windows y macOS), en local"], ["Idiomas", "Italiano, English, Deutsch, Français, Español"], ["Deshacer", "Un solo Ctrl+Z"], ["Editable", "Recolocar, Actualizar, Restaurar, Hacer normal"]],
  installNote: "robo mold no está disponible para descargar.",
  unavailableNote: "robo mold no está disponible para descargar."
};

I18N_TOOLBARS.en.mold = { 'mold2.png': "robo mold: bend an object onto a surface" };
I18N_TOOLBARS.de.mold = { 'mold2.png': "robo mold: ein Objekt auf eine Fläche biegen" };
I18N_TOOLBARS.fr.mold = { 'mold2.png': "robo mold : plier un objet sur une surface" };
I18N_TOOLBARS.es.mold = { 'mold2.png': "robo mold: doblar un objeto sobre una superficie" };

/* ================================================================ CONVERSION (programma, vedi PROGRAMS in data.js) */
I18N_PLUGINS.en.conversion = {
  compat: "Windows 10 and 11, with SketchUp 2021 – 2027 installed",
  tagline: "Saves SketchUp files (.skp) in the format of an older version, from SketchUp 2027 down to SketchUp 2017: single files, whole folders or automatically.",
  simple: "Choose the output version, choose a folder or drop the files on the window, and press Convert the folder / files. The converted copies go to a folder named after the source folder and the version (e.g. Work3D/Work3D_2017); the original files are never touched. It is not a plugin: it is a Windows program that opens on its own and uses the SketchUp already installed on the computer.",
  installNote: "Windows only (10 and 11): it does not work on macOS. SketchUp 2021 or newer must already be installed: robo_conversion uses the engine (the SketchUp SDK) of the installed SketchUp. Nothing to install: download the .exe file and open it. Windows may warn that the program is not signed: choose “More info” and then “Run anyway”.",
  spotlight: {
    badge: 'Before you start', h2: 'Recommendations',
    text: ["Read them before converting: going to an older version is not a plain copy."],
    items: [
      { t: 'Windows only', d: "robo_conversion is a program for Windows 10 and 11: there is no macOS version.", c: '#16171a' },
      { t: 'SketchUp must be installed', d: "robo_conversion does not contain the SketchUp engine: it uses the one of the SketchUp 2021 – 2027 installed on the computer (the newest, when there are several). Without SketchUp, an alarm message at start says the program cannot be used.", c: '#0064be' },
      { t: 'The newest version it reads', d: "It is the one of the installed SketchUp: a file saved with a newer SketchUp may not open. Update SketchUp to read newer files.", c: '#1c8a3a' },
      { t: 'What is lost', d: "What SketchUp added after the chosen version is lost or simplified: for example tag folders (from SketchUp 2021), dashed tag lines (from SketchUp 2019), the photoreal materials and the environments of SketchUp 2025. Geometry, groups, components, plain materials, tags and scenes usually stay.", c: '#e08a00' },
      { t: 'Keep the originals', d: "Opening the converted file in a new SketchUp does not bring back what was lost. This is why the program never touches the original: keep it and go on working on it.", c: '#e02424' },
      { t: 'Check before you hand it over', d: "Open the converted file in the SketchUp version it is meant for and check that it is as you need it, above all with the oldest versions (SketchUp 2017).", c: '#7a4fc4' }
    ]
  },
  intro: ["robo_conversion converts SketchUp models to the format of an older version, so they open in SketchUp 2017, 2014, 8 or earlier too. It works on single files, on whole folders with their sub-folders, or it watches a folder and converts every new file by itself.", "The conversion is made by Trimble’s SketchUp SDK, the same engine as SketchUp: robo_conversion uses the one of the SketchUp already installed on the computer. This is why it works only when SketchUp 2021 or newer is installed, and the newest version it can read is the one of the installed SketchUp."],
  main: [
    { t: 'Output version', d: "From SketchUp 2027 down to SketchUp 2017, chosen from a list. From 2027 to 2021 the file carries the internal signature of the chosen version." },
    { t: 'Whole folders', d: "Convert a folder with one click, sub-folders too, which keep their structure inside <folder>_<year>." },
    { t: 'Drop or browse', d: "Drop .skp files or folders on the window, or choose them with Browse files." },
    { t: 'Automatically', d: "The chosen folder is watched: every new or changed .skp file is converted as soon as it stops changing." },
    { t: 'Text after the name', d: "With Add to the name the file becomes model_2017.skp; the text is the year of the version, or the one you write." },
    { t: 'Warning and end of the conversion', d: "Before a folder is converted, a warning explains what is lost; at the end a beep and the message Conversion finished with done, skipped and errors." }
  ],
  steps: ["Check that SketchUp 2021 or newer is installed, download robo_conversion.exe and open it: the line under the title says which SketchUp engine it uses; choose the language with the globe button.", "In the light blue box choose the output version, what to do when the converted file is already there and, if you like, a text to add to the name.", "In the light green box choose the folder with the green Browse folder button, which blinks at start; then the blue Convert the folder / files button blinks: press it, read the warning and confirm with Convert. Or drop the files in the light orange box.", "Follow the files in the violet list; at the end you hear a beep and Conversion finished appears. Open the folder shows the converted files."],
  how: [
    { t: 'The problem it solves', d: "A file saved with a recent SketchUp does not open in an older version: “The file was created in a newer version of SketchUp” appears. Opening and saving many files by hand, one by one, takes time." },
    { t: 'The engine', d: "robo_conversion loads the SketchUp SDK (SketchUpAPI.dll) of the installed SketchUp, the newest when there are several, or the one put in the sdk folder next to the program. It opens each file and saves it in the chosen version, as SketchUp does." },
    { t: 'The version signature (2027 – 2021)', d: "These SketchUp versions use the same file format. robo_conversion saves the file in that format and writes into its header the signature of the chosen version: 27.0.277, 26.2.243, 25.0.660, 24.0.594, 23.1.340, 22.0.354 or 21.1.332. The content of the model does not change; an older SketchUp ignores the features it does not know." },
    { t: 'One file at a time, no half files', d: "The files are converted one after the other. Each one is first written under a temporary name and renamed only at the end, so a half-written file never has the final name." },
    { t: 'Where the files go', d: "To the folder <folder>_<year>, named after the source folder, inside the chosen folder or next to each single file (e.g. Work3D/Work3D_2017). The output folders are never converted again. When the file is already there: Skip, Overwrite or Rename (name_1.skp)." },
    { t: 'The automatic conversion', d: "With Convert automatically the folder is watched: first the files already there are converted, then every new or changed file, when its size has not changed for 2 seconds." },
    { t: 'Command line', d: "robo_conversion --to 2017 -r --suffix 2017 \"D:\\Projects\" converts without opening the window and prints one line per file." }
  ],
  pros: ["From SketchUp 2027 down to SketchUp 2017", "Whole folders, sub-folders, drop and browse", "Automatic conversion of a folder", "The originals are never touched", "Nothing to install: one .exe file", "Warning about what is lost, beep and Conversion finished", "Window and Help in 5 languages", "Blinking buttons show the next step"],
  solves: [
    { p: 'A client with an old SketchUp cannot open your files.', s: 'Convert the file to their version in a few seconds.' },
    { p: 'A library of models to take back to an old version, file by file.', s: 'A whole folder, with its sub-folders, in one click.' },
    { p: 'New files have to be converted by hand every time.', s: 'The automatic conversion converts them as soon as they reach the folder.' },
    { p: 'The risk of spoiling the original.', s: 'The converted copies go to a separate folder; the original stays as it is.' }
  ],
  specs: [["Type", "Windows program (not a plugin)"], ["Requires", "SketchUp 2021 or newer installed"], ["Output versions", "2027, 2026, 2025 … 2017"], ["Installation", "None: one .exe file"], ["Window languages", "Italian, English, German, French, Spanish"], ["Command line", "robo_conversion --to <year> [-r] [--overwrite | --rename] [--suffix <text>]"], ["Trademarks", "SketchUp and Trimble are trademarks of Trimble Inc.; robo_conversion is not made or endorsed by Trimble"]]
};
I18N_PLUGINS.de.conversion = {
  compat: "Windows 10 und 11, mit installiertem SketchUp 2021 – 2027",
  tagline: "Speichert SketchUp-Dateien (.skp) im Format einer älteren Version, von SketchUp 2027 bis SketchUp 2017: einzelne Dateien, ganze Ordner oder automatisch.",
  simple: "Wählen Sie die Ausgabeversion, wählen Sie einen Ordner oder ziehen Sie die Dateien auf das Fenster, und drücken Sie „Ordner / Dateien umwandeln“. Die umgewandelten Kopien kommen in einen Ordner mit dem Namen des Quellordners und der Version (z. B. Work3D/Work3D_2017); die Originaldateien werden nie verändert. Es ist kein Plugin: Es ist ein Windows-Programm, das sich selbst öffnet und das bereits auf dem Computer installierte SketchUp verwendet.",
  installNote: "Nur für Windows (10 und 11): Es funktioniert nicht unter macOS. SketchUp 2021 oder neuer muss bereits installiert sein: robo_conversion verwendet die Engine (das SketchUp SDK) des installierten SketchUp. Keine Installation nötig: Laden Sie die .exe-Datei herunter und öffnen Sie sie. Windows kann warnen, dass das Programm nicht signiert ist: Wählen Sie „Weitere Informationen“ und dann „Trotzdem ausführen“.",
  spotlight: {
    badge: 'Bevor Sie beginnen', h2: 'Empfehlungen',
    text: ["Lesen Sie sie vor dem Umwandeln: Der Wechsel zu einer älteren Version ist keine einfache Kopie."],
    items: [
      { t: 'Nur für Windows', d: "robo_conversion ist ein Programm für Windows 10 und 11: Es gibt keine Version für macOS.", c: '#16171a' },
      { t: 'SketchUp muss installiert sein', d: "robo_conversion enthält die SketchUp-Engine nicht: Es verwendet die des auf dem Computer installierten SketchUp 2021 – 2027 (die neueste, wenn mehrere vorhanden sind). Ohne SketchUp meldet beim Start eine Warnung, dass das Programm nicht verwendet werden kann.", c: '#0064be' },
      { t: 'Die neueste Version, die es liest', d: "Es ist die des installierten SketchUp: Eine mit einem neueren SketchUp gespeicherte Datei lässt sich eventuell nicht öffnen. Aktualisieren Sie SketchUp, um neuere Dateien zu lesen.", c: '#1c8a3a' },
      { t: 'Was verloren geht', d: "Was SketchUp nach der gewählten Version hinzugefügt hat, geht verloren oder wird vereinfacht: zum Beispiel Tag-Ordner (ab SketchUp 2021), gestrichelte Tag-Linien (ab SketchUp 2019), die fotorealistischen Materialien und die Umgebungen von SketchUp 2025. Geometrie, Gruppen, Komponenten, einfache Materialien, Tags und Szenen bleiben in der Regel erhalten.", c: '#e08a00' },
      { t: 'Behalten Sie die Originale', d: "Das Öffnen der umgewandelten Datei in einem neuen SketchUp holt das Verlorene nicht zurück. Deshalb verändert das Programm das Original nie: Bewahren Sie es auf und arbeiten Sie damit weiter.", c: '#e02424' },
      { t: 'Prüfen Sie vor der Weitergabe', d: "Öffnen Sie die umgewandelte Datei in der SketchUp-Version, für die sie bestimmt ist, und prüfen Sie, ob sie Ihren Anforderungen entspricht, vor allem bei den ältesten Versionen (SketchUp 2017).", c: '#7a4fc4' }
    ]
  },
  intro: ["robo_conversion wandelt SketchUp-Modelle in das Format einer älteren Version um, sodass sie sich auch in SketchUp 2017, 2014, 8 oder früher öffnen lassen. Es arbeitet mit einzelnen Dateien, mit ganzen Ordnern samt Unterordnern, oder es überwacht einen Ordner und wandelt jede neue Datei selbst um.", "Die Umwandlung übernimmt das SketchUp SDK von Trimble, dieselbe Engine wie SketchUp: robo_conversion verwendet die des bereits auf dem Computer installierten SketchUp. Deshalb funktioniert es nur, wenn SketchUp 2021 oder neuer installiert ist, und die neueste lesbare Version ist die des installierten SketchUp."],
  main: [
    { t: 'Ausgabeversion', d: "Von SketchUp 2027 bis SketchUp 2017, aus einer Liste gewählt. Von 2027 bis 2021 trägt die Datei die interne Signatur der gewählten Version." },
    { t: 'Ganze Ordner', d: "Wandeln Sie einen Ordner mit einem Klick um, auch mit Unterordnern, die ihre Struktur in <Ordner>_<Jahr> behalten." },
    { t: 'Ziehen oder durchsuchen', d: "Ziehen Sie .skp-Dateien oder Ordner auf das Fenster, oder wählen Sie sie mit „Dateien wählen“." },
    { t: 'Automatisch', d: "Der gewählte Ordner wird überwacht: Jede neue oder geänderte .skp-Datei wird umgewandelt, sobald sie sich nicht mehr ändert." },
    { t: 'Text nach dem Namen', d: "Mit „An den Namen anhängen“ wird die Datei zu modell_2017.skp; der Text ist das Jahr der Version oder der, den Sie schreiben." },
    { t: 'Warnung und Ende der Umwandlung', d: "Vor der Umwandlung eines Ordners erklärt eine Warnung, was verloren geht; am Ende ein Piepton und die Meldung „Umwandlung beendet“ mit erledigten, übersprungenen und fehlerhaften Dateien." }
  ],
  steps: ["Prüfen Sie, dass SketchUp 2021 oder neuer installiert ist, laden Sie robo_conversion.exe herunter und öffnen Sie es: Die Zeile unter dem Titel zeigt, welche SketchUp-Engine verwendet wird; die Sprache wählen Sie mit der Weltkugel.", "Im hellblauen Feld wählen Sie die Ausgabeversion, was geschehen soll, wenn die umgewandelte Datei schon existiert, und auf Wunsch einen Text für den Namen.", "Im hellgrünen Feld wählen Sie den Ordner mit der grünen Schaltfläche „Ordner wählen“, die beim Start blinkt; dann blinkt die blaue Schaltfläche „Ordner / Dateien umwandeln“: Drücken Sie sie, lesen Sie die Warnung und bestätigen Sie mit „Umwandeln“. Oder ziehen Sie die Dateien in das hellorange Feld.", "Verfolgen Sie die Dateien in der violetten Liste; am Ende hören Sie einen Piepton und „Umwandlung beendet“ erscheint. „Ordner öffnen“ zeigt die umgewandelten Dateien."],
  how: [
    { t: 'Das Problem, das es löst', d: "Eine mit einem aktuellen SketchUp gespeicherte Datei öffnet sich nicht in einer älteren Version: „The file was created in a newer version of SketchUp“ erscheint. Viele Dateien einzeln von Hand zu öffnen und zu speichern kostet Zeit." },
    { t: 'Die Engine', d: "robo_conversion lädt das SketchUp SDK (SketchUpAPI.dll) des installierten SketchUp, das neueste bei mehreren, oder das im Ordner sdk neben dem Programm. Es öffnet jede Datei und speichert sie in der gewählten Version, wie SketchUp." },
    { t: 'Die Versionssignatur (2027 – 2021)', d: "Diese SketchUp-Versionen verwenden dasselbe Dateiformat. robo_conversion speichert die Datei in diesem Format und schreibt in den Dateikopf die Signatur der gewählten Version: 27.0.277, 26.2.243, 25.0.660, 24.0.594, 23.1.340, 22.0.354 oder 21.1.332. Der Inhalt des Modells ändert sich nicht; ein älteres SketchUp ignoriert die Funktionen, die es nicht kennt." },
    { t: 'Eine Datei nach der anderen, keine halben Dateien', d: "Die Dateien werden nacheinander umgewandelt. Jede wird zuerst unter einem temporären Namen geschrieben und erst am Ende umbenannt, sodass eine halb geschriebene Datei nie den endgültigen Namen hat." },
    { t: 'Wohin die Dateien kommen', d: "In den Ordner <Ordner>_<Jahr> mit dem Namen des Quellordners, im gewählten Ordner oder neben jeder einzelnen Datei (z. B. Work3D/Work3D_2017). Die Ausgabeordner werden nie erneut umgewandelt. Wenn die Datei schon existiert: Überspringen, Überschreiben oder Umbenennen (name_1.skp)." },
    { t: 'Die automatische Umwandlung', d: "Mit „Automatisch umwandeln“ wird der Ordner überwacht: Zuerst werden die vorhandenen Dateien umgewandelt, dann jede neue oder geänderte Datei, wenn sich ihre Größe 2 Sekunden lang nicht ändert." },
    { t: 'Befehlszeile', d: "robo_conversion --to 2017 -r --suffix 2017 \"D:\\Projekte\" wandelt um, ohne das Fenster zu öffnen, und gibt eine Zeile pro Datei aus." }
  ],
  pros: ["Von SketchUp 2027 bis SketchUp 2017", "Ganze Ordner, Unterordner, Ziehen und Durchsuchen", "Automatische Umwandlung eines Ordners", "Die Originale werden nie verändert", "Keine Installation: eine einzige .exe-Datei", "Warnung, was verloren geht, Piepton und „Umwandlung beendet“", "Fenster und Hilfe in 5 Sprachen", "Blinkende Schaltflächen zeigen den nächsten Schritt"],
  solves: [
    { p: 'Ein Kunde mit einem alten SketchUp kann Ihre Dateien nicht öffnen.', s: 'Wandeln Sie die Datei in wenigen Sekunden in seine Version um.' },
    { p: 'Eine Modellbibliothek muss Datei für Datei auf eine alte Version gebracht werden.', s: 'Ein ganzer Ordner samt Unterordnern mit einem Klick.' },
    { p: 'Neue Dateien müssen jedes Mal von Hand umgewandelt werden.', s: 'Die automatische Umwandlung wandelt sie um, sobald sie im Ordner ankommen.' },
    { p: 'Das Risiko, das Original zu beschädigen.', s: 'Die umgewandelten Kopien kommen in einen eigenen Ordner; das Original bleibt unverändert.' }
  ],
  specs: [["Typ", "Windows-Programm (kein Plugin)"], ["Voraussetzung", "Installiertes SketchUp 2021 oder neuer"], ["Ausgabeversionen", "2027, 2026, 2025 … 2017"], ["Installation", "Keine: eine einzige .exe-Datei"], ["Sprachen des Fensters", "Italienisch, Englisch, Deutsch, Französisch, Spanisch"], ["Befehlszeile", "robo_conversion --to <Jahr> [-r] [--overwrite | --rename] [--suffix <Text>]"], ["Marken", "SketchUp und Trimble sind Marken von Trimble Inc.; robo_conversion wird nicht von Trimble hergestellt oder unterstützt"]]
};
I18N_PLUGINS.fr.conversion = {
  compat: "Windows 10 et 11, avec SketchUp 2021 – 2027 installé",
  tagline: "Enregistre les fichiers SketchUp (.skp) au format d’une version plus ancienne, de SketchUp 2027 jusqu’à SketchUp 2017 : fichiers seuls, dossiers entiers ou automatiquement.",
  simple: "Choisissez la version de sortie, choisissez un dossier ou glissez les fichiers sur la fenêtre, puis appuyez sur « Convertir dossier / fichiers ». Les copies converties vont dans un dossier portant le nom du dossier d’origine et la version (ex. Work3D/Work3D_2017) ; les fichiers originaux ne sont jamais modifiés. Ce n’est pas un plugin : c’est un programme Windows qui s’ouvre seul et utilise le SketchUp déjà installé sur l’ordinateur.",
  installNote: "Uniquement pour Windows (10 et 11) : il ne fonctionne pas sous macOS. SketchUp 2021 ou plus récent doit déjà être installé : robo_conversion utilise le moteur (le SketchUp SDK) du SketchUp installé. Rien à installer : téléchargez le fichier .exe et ouvrez-le. Windows peut avertir que le programme n’est pas signé : choisissez « Informations complémentaires » puis « Exécuter quand même ».",
  spotlight: {
    badge: 'Avant de commencer', h2: 'Recommandations',
    text: ["Lisez-les avant de convertir : passer à une version plus ancienne n’est pas une simple copie."],
    items: [
      { t: 'Uniquement pour Windows', d: "robo_conversion est un programme pour Windows 10 et 11 : il n’existe pas de version pour macOS.", c: '#16171a' },
      { t: 'SketchUp doit être installé', d: "robo_conversion ne contient pas le moteur de SketchUp : il utilise celui du SketchUp 2021 – 2027 installé sur l’ordinateur (le plus récent s’il y en a plusieurs). Sans SketchUp, un message d’alarme au démarrage indique que le programme ne peut pas être utilisé.", c: '#0064be' },
      { t: 'La version la plus récente qu’il lit', d: "C’est celle du SketchUp installé : un fichier enregistré avec un SketchUp plus récent peut ne pas s’ouvrir. Mettez SketchUp à jour pour lire les fichiers plus récents.", c: '#1c8a3a' },
      { t: 'Ce qui est perdu', d: "Ce que SketchUp a ajouté après la version choisie est perdu ou simplifié : par exemple les dossiers de balises (depuis SketchUp 2021), les tirets des lignes des balises (depuis SketchUp 2019), les matériaux photoréalistes et les environnements de SketchUp 2025. La géométrie, les groupes, les composants, les matériaux simples, les balises et les scènes restent en général.", c: '#e08a00' },
      { t: 'Gardez les originaux', d: "Rouvrir le fichier converti dans un SketchUp récent ne récupère pas ce qui a été perdu. C’est pourquoi le programme ne touche jamais l’original : conservez-le et continuez à travailler dessus.", c: '#e02424' },
      { t: 'Vérifiez avant de livrer', d: "Ouvrez le fichier converti dans la version de SketchUp à laquelle il est destiné et vérifiez qu’il correspond à vos besoins, surtout avec les versions les plus anciennes (SketchUp 2017).", c: '#7a4fc4' }
    ]
  },
  intro: ["robo_conversion convertit les modèles SketchUp au format d’une version plus ancienne, pour qu’ils s’ouvrent aussi dans SketchUp 2017, 2014, 8 ou antérieur. Il travaille sur des fichiers seuls, sur des dossiers entiers avec leurs sous-dossiers, ou il surveille un dossier et convertit tout seul chaque nouveau fichier.", "La conversion est faite par le SketchUp SDK de Trimble, le même moteur que SketchUp : robo_conversion utilise celui du SketchUp déjà installé sur l’ordinateur. C’est pourquoi il ne fonctionne que si SketchUp 2021 ou plus récent est installé, et la version la plus récente qu’il sait lire est celle du SketchUp installé."],
  main: [
    { t: 'Version de sortie', d: "De SketchUp 2027 jusqu’à SketchUp 2017, choisie dans une liste. De 2027 à 2021, le fichier porte la signature interne de la version choisie." },
    { t: 'Dossiers entiers', d: "Convertissez un dossier en un clic, sous-dossiers compris, qui gardent leur structure dans <dossier>_<année>." },
    { t: 'Glisser ou parcourir', d: "Glissez des fichiers .skp ou des dossiers sur la fenêtre, ou choisissez-les avec « Choisir des fichiers »." },
    { t: 'Automatiquement', d: "Le dossier choisi est surveillé : chaque fichier .skp nouveau ou modifié est converti dès qu’il cesse de changer." },
    { t: 'Texte après le nom', d: "Avec « Ajouter au nom » le fichier devient modele_2017.skp ; le texte est l’année de la version, ou celui que vous écrivez." },
    { t: 'Avertissement et fin de conversion', d: "Avant de convertir un dossier, un avertissement explique ce qui est perdu ; à la fin un bip et le message « Conversion terminée » avec les fichiers faits, ignorés et en erreur." }
  ],
  steps: ["Vérifiez que SketchUp 2021 ou plus récent est installé, téléchargez robo_conversion.exe et ouvrez-le : la ligne sous le titre indique quel moteur SketchUp il utilise ; le bouton avec le globe permet de choisir la langue.", "Dans le cadre bleu clair, choisissez la version de sortie, ce qu’il faut faire si le fichier converti existe déjà et, si vous le souhaitez, un texte à ajouter au nom.", "Dans le cadre vert clair, choisissez le dossier avec le bouton vert « Choisir un dossier », qui clignote au démarrage ; puis le bouton bleu « Convertir dossier / fichiers » clignote : appuyez dessus, lisez l’avertissement et confirmez avec « Convertir ». Ou glissez les fichiers dans le cadre orange clair.", "Suivez les fichiers dans la liste violette ; à la fin vous entendez un bip et « Conversion terminée » apparaît. « Ouvrir le dossier » montre les fichiers convertis."],
  how: [
    { t: 'Le problème qu’il résout', d: "Un fichier enregistré avec un SketchUp récent ne s’ouvre pas dans une version plus ancienne : « The file was created in a newer version of SketchUp » apparaît. Rouvrir et enregistrer beaucoup de fichiers à la main, un par un, prend du temps." },
    { t: 'Le moteur', d: "robo_conversion charge le SketchUp SDK (SketchUpAPI.dll) du SketchUp installé, le plus récent s’il y en a plusieurs, ou celui placé dans le dossier sdk à côté du programme. Il ouvre chaque fichier et l’enregistre dans la version choisie, comme le fait SketchUp." },
    { t: 'La signature de version (2027 – 2021)', d: "Ces versions de SketchUp utilisent le même format de fichier. robo_conversion enregistre le fichier dans ce format et écrit dans son en-tête la signature de la version choisie : 27.0.277, 26.2.243, 25.0.660, 24.0.594, 23.1.340, 22.0.354 ou 21.1.332. Le contenu du modèle ne change pas ; un SketchUp plus ancien ignore les fonctions qu’il ne connaît pas." },
    { t: 'Un fichier à la fois, pas de fichier à moitié', d: "Les fichiers sont convertis l’un après l’autre. Chacun est d’abord écrit sous un nom temporaire et renommé seulement à la fin : un fichier à moitié écrit n’a jamais le nom final." },
    { t: 'Où vont les fichiers', d: "Dans le dossier <dossier>_<année>, au nom du dossier d’origine, à l’intérieur du dossier choisi ou à côté de chaque fichier seul (ex. Work3D/Work3D_2017). Les dossiers de sortie ne sont jamais reconvertis. Si le fichier existe déjà : Ignorer, Écraser ou Renommer (nom_1.skp)." },
    { t: 'La conversion automatique', d: "Avec « Convertir automatiquement » le dossier est surveillé : d’abord les fichiers déjà présents sont convertis, puis chaque fichier nouveau ou modifié, quand sa taille ne change plus pendant 2 secondes." },
    { t: 'Ligne de commande', d: "robo_conversion --to 2017 -r --suffix 2017 \"D:\\Projets\" convertit sans ouvrir la fenêtre et écrit une ligne par fichier." }
  ],
  pros: ["De SketchUp 2027 jusqu’à SketchUp 2017", "Dossiers entiers, sous-dossiers, glisser et parcourir", "Conversion automatique d’un dossier", "Les originaux ne sont jamais modifiés", "Rien à installer : un seul fichier .exe", "Avertissement sur ce qui est perdu, bip et « Conversion terminée »", "Fenêtre et Aide en 5 langues", "Des boutons clignotants indiquent l’étape suivante"],
  solves: [
    { p: 'Un client avec un ancien SketchUp ne peut pas ouvrir vos fichiers.', s: 'Convertissez le fichier dans sa version en quelques secondes.' },
    { p: 'Une bibliothèque de modèles à ramener à une ancienne version, fichier par fichier.', s: 'Un dossier entier, avec ses sous-dossiers, en un clic.' },
    { p: 'Les nouveaux fichiers doivent être convertis à la main à chaque fois.', s: 'La conversion automatique les convertit dès qu’ils arrivent dans le dossier.' },
    { p: 'Le risque d’abîmer l’original.', s: 'Les copies converties vont dans un dossier à part ; l’original reste tel quel.' }
  ],
  specs: [["Type", "Programme Windows (pas un plugin)"], ["Nécessite", "SketchUp 2021 ou plus récent installé"], ["Versions de sortie", "2027, 2026, 2025 … 2017"], ["Installation", "Aucune : un seul fichier .exe"], ["Langues de la fenêtre", "Italien, anglais, allemand, français, espagnol"], ["Ligne de commande", "robo_conversion --to <année> [-r] [--overwrite | --rename] [--suffix <texte>]"], ["Marques", "SketchUp et Trimble sont des marques de Trimble Inc. ; robo_conversion n’est ni réalisé ni approuvé par Trimble"]]
};
I18N_PLUGINS.es.conversion = {
  compat: "Windows 10 y 11, con SketchUp 2021 – 2027 instalado",
  tagline: "Guarda los archivos de SketchUp (.skp) en el formato de una versión más antigua, de SketchUp 2027 hasta SketchUp 2017: archivos sueltos, carpetas enteras o en automático.",
  simple: "Elige la versión de salida, elige una carpeta o arrastra los archivos a la ventana, y pulsa «Convertir carpeta / archivos». Las copias convertidas van a una carpeta con el nombre de la carpeta de origen y la versión (ej. Work3D/Work3D_2017); los archivos originales nunca se tocan. No es un plugin: es un programa para Windows que se abre solo y usa el SketchUp ya instalado en el ordenador.",
  installNote: "Solo para Windows (10 y 11): no funciona en macOS. Debe estar instalado SketchUp 2021 o más reciente: robo_conversion usa el motor (el SketchUp SDK) del SketchUp instalado. No se instala: descarga el archivo .exe y ábrelo. Windows puede avisar de que el programa no está firmado: elige «Más información» y luego «Ejecutar de todas formas».",
  spotlight: {
    badge: 'Antes de empezar', h2: 'Recomendaciones',
    text: ["Léelas antes de convertir: pasar a una versión más antigua no es una simple copia."],
    items: [
      { t: 'Solo para Windows', d: "robo_conversion es un programa para Windows 10 y 11: no hay versión para macOS.", c: '#16171a' },
      { t: 'SketchUp debe estar instalado', d: "robo_conversion no contiene el motor de SketchUp: usa el del SketchUp 2021 – 2027 instalado en el ordenador (el más reciente, si hay varios). Sin SketchUp, al arrancar un mensaje de alarma dice que el programa no se puede usar.", c: '#0064be' },
      { t: 'La versión más reciente que lee', d: "Es la del SketchUp instalado: un archivo guardado con un SketchUp más nuevo puede no abrirse. Para leer archivos más nuevos, actualiza SketchUp.", c: '#1c8a3a' },
      { t: 'Qué se pierde', d: "Lo que SketchUp añadió después de la versión elegida se pierde o se simplifica: por ejemplo las carpetas de etiquetas (desde SketchUp 2021), los trazos discontinuos de las líneas de las etiquetas (desde SketchUp 2019), los materiales fotorrealistas y los entornos de SketchUp 2025. La geometría, los grupos, los componentes, los materiales sencillos, las etiquetas y las escenas suelen mantenerse.", c: '#e08a00' },
      { t: 'Conserva los originales', d: "Abrir el archivo convertido en un SketchUp nuevo no recupera lo que se ha perdido. Por eso el programa nunca toca el original: consérvalo y sigue trabajando sobre él.", c: '#e02424' },
      { t: 'Comprueba antes de entregar', d: "Abre el archivo convertido en la versión de SketchUp a la que va destinado y comprueba que está como lo necesitas, sobre todo con las versiones más antiguas (SketchUp 2017).", c: '#7a4fc4' }
    ]
  },
  intro: ["robo_conversion convierte los modelos de SketchUp al formato de una versión más antigua, para que se abran también en SketchUp 2017, 2014, 8 o anteriores. Trabaja con archivos sueltos, con carpetas enteras y sus subcarpetas, o vigila una carpeta y convierte solo cada archivo nuevo.", "La conversión la hace el SketchUp SDK de Trimble, el mismo motor que SketchUp: robo_conversion usa el del SketchUp ya instalado en el ordenador. Por eso solo funciona si está instalado SketchUp 2021 o más reciente, y la versión más reciente que sabe leer es la del SketchUp instalado."],
  main: [
    { t: 'Versión de salida', d: "De SketchUp 2027 hasta SketchUp 2017, elegida en una lista. De 2027 a 2021 el archivo lleva la firma interna de la versión elegida." },
    { t: 'Carpetas enteras', d: "Convierte una carpeta con un clic, también con subcarpetas, que mantienen su estructura dentro de <carpeta>_<año>." },
    { t: 'Arrastrar o examinar', d: "Arrastra archivos .skp o carpetas a la ventana, o elígelos con «Elegir archivos»." },
    { t: 'En automático', d: "La carpeta elegida se vigila: cada archivo .skp nuevo o modificado se convierte en cuanto deja de cambiar." },
    { t: 'Texto después del nombre', d: "Con «Añadir al nombre» el archivo pasa a ser modelo_2017.skp; el texto es el año de la versión, o el que escribas." },
    { t: 'Aviso y fin de la conversión', d: "Antes de convertir una carpeta, un aviso explica qué se pierde; al final, un pitido y el mensaje «Conversión terminada» con los archivos hechos, omitidos y con error." }
  ],
  steps: ["Comprueba que SketchUp 2021 o más reciente está instalado, descarga robo_conversion.exe y ábrelo: la línea bajo el título indica qué motor de SketchUp usa; con el botón del globo eliges el idioma.", "En el recuadro azul claro elige la versión de salida, qué hacer si el archivo convertido ya existe y, si quieres, un texto para añadir al nombre.", "En el recuadro verde claro elige la carpeta con el botón verde «Elegir carpeta», que parpadea al arrancar; luego parpadea el botón azul «Convertir carpeta / archivos»: púlsalo, lee el aviso y confirma con «Convertir». O arrastra los archivos al recuadro naranja claro.", "Sigue los archivos en la lista violeta; al final oyes un pitido y aparece «Conversión terminada». «Abrir la carpeta» muestra los archivos convertidos."],
  how: [
    { t: 'El problema que resuelve', d: "Un archivo guardado con un SketchUp reciente no se abre en una versión más antigua: aparece «The file was created in a newer version of SketchUp». Abrir y guardar a mano muchos archivos, uno por uno, lleva tiempo." },
    { t: 'El motor', d: "robo_conversion carga el SketchUp SDK (SketchUpAPI.dll) del SketchUp instalado, el más reciente si hay varios, o el que se pone en la carpeta sdk junto al programa. Abre cada archivo y lo guarda en la versión elegida, como hace SketchUp." },
    { t: 'La firma de la versión (2027 – 2021)', d: "Estas versiones de SketchUp usan el mismo formato de archivo. robo_conversion guarda el archivo en ese formato y escribe en su cabecera la firma de la versión elegida: 27.0.277, 26.2.243, 25.0.660, 24.0.594, 23.1.340, 22.0.354 o 21.1.332. El contenido del modelo no cambia; un SketchUp más antiguo ignora las funciones que no conoce." },
    { t: 'Un archivo cada vez, sin archivos a medias', d: "Los archivos se convierten uno tras otro. Cada uno se escribe primero con un nombre temporal y se renombra solo al final, así un archivo a medio escribir nunca tiene el nombre final." },
    { t: 'Dónde van los archivos', d: "A la carpeta <carpeta>_<año>, con el nombre de la carpeta de origen, dentro de la carpeta elegida o junto a cada archivo suelto (ej. Work3D/Work3D_2017). Las carpetas de salida nunca se vuelven a convertir. Si el archivo ya existe: Omitir, Sobrescribir o Renombrar (nombre_1.skp)." },
    { t: 'La conversión automática', d: "Con «Convertir en automático» la carpeta se vigila: primero se convierten los archivos que ya están, luego cada archivo nuevo o modificado, cuando su tamaño no cambia durante 2 segundos." },
    { t: 'Línea de comandos', d: "robo_conversion --to 2017 -r --suffix 2017 \"D:\\Proyectos\" convierte sin abrir la ventana y escribe una línea por archivo." }
  ],
  pros: ["De SketchUp 2027 hasta SketchUp 2017", "Carpetas enteras, subcarpetas, arrastrar y examinar", "Conversión automática de una carpeta", "Los originales nunca se tocan", "Sin instalación: un solo archivo .exe", "Aviso de lo que se pierde, pitido y «Conversión terminada»", "Ventana y Ayuda en 5 idiomas", "Botones parpadeantes indican el siguiente paso"],
  solves: [
    { p: 'Un cliente con un SketchUp antiguo no puede abrir tus archivos.', s: 'Convierte el archivo a su versión en pocos segundos.' },
    { p: 'Una biblioteca de modelos que hay que llevar a una versión antigua, archivo por archivo.', s: 'Una carpeta entera, con sus subcarpetas, en un clic.' },
    { p: 'Los archivos nuevos hay que convertirlos a mano cada vez.', s: 'La conversión automática los convierte en cuanto llegan a la carpeta.' },
    { p: 'El riesgo de estropear el original.', s: 'Las copias convertidas van a una carpeta aparte; el original queda como está.' }
  ],
  specs: [["Tipo", "Programa para Windows (no un plugin)"], ["Requiere", "SketchUp 2021 o más reciente instalado"], ["Versiones de salida", "2027, 2026, 2025 … 2017"], ["Instalación", "Ninguna: un solo archivo .exe"], ["Idiomas de la ventana", "Italiano, inglés, alemán, francés, español"], ["Línea de comandos", "robo_conversion --to <año> [-r] [--overwrite | --rename] [--suffix <texto>]"], ["Marcas", "SketchUp y Trimble son marcas de Trimble Inc.; robo_conversion no está hecho ni aprobado por Trimble"]]
};
