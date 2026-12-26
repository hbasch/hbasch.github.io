// Ce qu'on lit à côté du jeu : les repères historiques, et les sources.
const C='https://commons.wikimedia.org/wiki/',W='https://fr.wikipedia.org/wiki/',M='https://maitron.fr/';
const l=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const jour=(quand,titre,texte,images=[],legende='')=>`<section class="jour"><time>${quand}</time><div><h3>${titre}</h3>${texte.map(t=>`<p>${t}</p>`).join('')}</div>${images.length?`<figure><div class="n${images.length}">${images.map(([n,a])=>`<img loading="lazy" src="img/${n}.webp" alt="${a}">`).join('')}</div>${legende?`<figcaption>${legende}</figcaption>`:''}</figure>`:'<div></div>'}</section>`;

export const reperes=`<div class="fil"><h2>Repères</h2>
<p>Ce qui se passe dehors pendant que tu photographies : une dizaine d'attentats, trois lois, et des centaines de gens fichés pour un seul mot.</p>
${jour('1879','Un commis qui s\'ennuie',["Alphonse Bertillon recopie des signalements à la préfecture de police de Paris. Tout le monde y a la même tête : taille moyenne, visage ordinaire. Il propose de mesurer les gens au lieu de les décrire.","On finit par lui laisser un essai. Le 20 février 1883, il reconnaît son premier récidiviste sous un faux nom. L'année suivante, il en reconnaît 241."],[['bertillon','La fiche de Bertillon, 14 mai 1891']],'La fiche de Bertillon, faite par son propre service')}
${jour('27 mai 1885','La relégation',["Une loi permet d'envoyer les récidivistes en Guyane pour la vie. Encore faut-il prouver qu'ils en sont. Ceux qu'on arrête ont tout intérêt à changer de nom, et la police a tout intérêt à savoir mesurer."])}
${jour('Mars 1892','Ravachol',["Deux immeubles sautent à Paris. Ils abritaient des magistrats qui avaient fait condamner des anarchistes. Un garçon de restaurant reconnaît le poseur, Bertillon prouve son identité. L'affaire lui vaut la Légion d'honneur, et fait connaître sa méthode partout.","Ravachol est guillotiné le 11 juillet. La presse parle d'ère des attentats."],[['h_ravachol_r','Ravachol, de face'],['h_ravachol_v','Le dos de sa fiche, une liste de crimes écrite à la main']],'Sa fiche. Au dos, le résumé de la police')}
${jour('9 décembre 1893','La bombe à la Chambre',["Auguste Vaillant jette une bombe remplie de clous sur les députés. Des dizaines de blessés, aucun mort. Il est guillotiné le 5 février, à trente-deux ans. Sa fille Sidonie avait écrit à la femme du président pour demander sa grâce."],[['rep_bombe','La Chambre des députés au moment de l\'explosion']],'Le Petit Journal, 23 décembre 1893')}
${jour('12 et 18 décembre 1893','Deux lois en une semaine',["La première punit ceux qui approuvent un attentat, même indirectement. Elle passe par 413 voix contre 63.","La deuxième vise l'entente : appartenir à un groupe, ou l'aider, peut suffire, sans avoir rien fait. Celui qui dénonce les autres avant les poursuites n'est pas puni."])}
${jour('1<sup>er</sup> janvier 1894','Quatre heures du matin',["Les commissaires ouvrent des enveloppes scellées. Dedans, des noms : plus de cinq cents rien qu'à Paris, sans compter les étrangers. 552 perquisitions ce jour-là, dans toute la France. On saisit quelques armes de poing et un vieil obus.","En janvier, 248 personnes sont arrêtées. 80 restent plus de deux mois en prison sans procès. Clotilde Adnet est photographiée le 7, sa sœur Jeanne le 8."],[['clotilde_r','Clotilde Adnet'],['jeanne_r','Jeanne Adnet']],'Clotilde, 19 ans, et Jeanne, 22 ans')}
${jour('12 février 1894','Le café Terminus',["Émile Henry, 21 ans, jette une bombe dans un café plein. Jusque-là on visait des juges, des députés. Lui vise n'importe qui. Même chez les anarchistes, beaucoup sont horrifiés.","Il est guillotiné le 21 mai. Le Petit Journal dessine la table des pièces à conviction : des morceaux de chaises, un panier, des paquets de linge."],[['rep_terminus','L\'arrestation d\'Émile Henry'],['rep_proces','Son procès, et la table des pièces à conviction']],'Presse illustrée, février et mai 1894')}
${jour('Mars 1894','Les rafles',["En dix jours, du 28 février au 9 mars, le service fait au moins 131 fiches. Des cordonniers, des ébénistes, des tailleurs, des mécaniciens. La plupart ont pour seul motif le mot « anarchiste ».","Le plus jeune, Auguste Bordes, a quinze ans. On l'arrête après une descente dans un cabaret, puis on le relâche. Il meurt de maladie deux ans plus tard."],[['bordes_r','Auguste Bordes'],['bordes_v','Le dos de sa fiche']],'Auguste Bordes, 9 mars 1894')}
${jour('24 juin 1894','Le président',["À Lyon, Sante Caserio poignarde le président Sadi Carnot, qui avait refusé la grâce de Vaillant. Il est guillotiné en août.","Le 2 juillet, 67 personnes sont photographiées en un jour. Le 28, une troisième loi interdit toute propagande anarchiste, et nomme les anarchistes dans son texte."],[['rep_carnot','L\'assassinat du président Carnot']],'Le Petit Journal, 2 juillet 1894')}
${jour('6 au 12 août 1894','Le procès des Trente',["Trente accusés, dont vingt-cinq dans la salle. Des écrivains, des journalistes, un critique d'art, un peintre suédois, et une bande de cambrioleurs, jugés ensemble comme une seule association de malfaiteurs.","Vingt-deux des présents sont acquittés. Trois sont condamnés : Ortiz et Chericotti, pour des vols, et Bertani, pour une arme. Les cinq en fuite doivent être jugés plus tard, sans eux. Vingt-sept des trente ont leur fiche dans ce jeu."],[['feneon_r','Félix Fénéon'],['h_grave_r','La fiche de Jean Grave']],'Félix Fénéon, critique d\'art. Jean Grave, typographe')}
${jour('13 octobre 1894','Bertillon se trompe',["On lui apporte une lettre trouvée dans la corbeille de l'attaché militaire allemand. Ce n'est pas son métier : il mesure des têtes, il n'est pas expert en écritures. Il désigne le capitaine Dreyfus le soir même.","Dreyfus est condamné, dégradé, déporté. Il n'est réhabilité qu'en 1906. Bertillon n'a jamais reconnu son erreur."],[['doc_bordereau','La lettre qu\'on appelle le bordereau']],'Le bordereau')}
${jour('1899','Les lois scélérates',["C'est le titre d'un petit livre écrit contre les trois lois par Francis de Pressensé, Léon Blum, qui signe « un juriste », et Émile Pouget. La fiche de Pouget est dans le mur. Le nom leur est resté.","La troisième, celle qui nomme les anarchistes, n'a été abrogée qu'en décembre 1992. Le délit d'association de malfaiteurs a été réécrit plusieurs fois. Il existe toujours."],[['h_pouget_r','La fiche d\'Émile Pouget']],'La fiche d\'Émile Pouget, 26 avril 1892')}
${jour('Aujourd\'hui','Les fiches',["417 sont à New York, au Metropolitan Museum. 462 autres sont restées à Paris, aux archives de la préfecture de police.","Le fichier de la police française s'appelle maintenant le TAJ. D'après le média Disclose, il contient environ 17 millions de personnes mises en cause, et jusqu'à 9 millions de photos de visages. Depuis 2022, policiers et gendarmes peuvent y chercher quelqu'un avec leur téléphone, à partir d'une photo."])}
</div>`;

export const sources=`<div class="lire"><h2>Sources</h2>
<h3>Les images</h3>
<p>Les 417 fiches viennent du fichier des anarchistes de la préfecture de police de Paris. Le Metropolitan Museum of Art de New York les a mises en accès libre (licence CC0). Les copies utilisées ici sont celles de ${l(C+'Category:Alphonse_Bertillon','Wikimedia Commons')}.</p>
<p>La fiche de Bertillon datée du 14 mai 1891 vient de ${l(C+'File:Alphonse_Bertillon_-_fiche_anthropom%C3%A9trique_(1891).jpg','Wikimedia Commons')}, d'après Criminocorpus, le musée en ligne de l'histoire de la justice.</p>
<p>La presse illustrée (Le Petit Journal, 1893 et 1894), la gravure de l'arrestation d'Émile Henry et le bordereau sont dans le domaine public, et viennent aussi de Commons.</p>
<h3>Ce qui est vrai</h3>
<ul>
<li>Les visages, les écritures, les dates, les mesures et les motifs. Aucun visage n'a été retouché. Les noms écrits en blanc sont ceux des vraies fiches, passés en négatif.</li>
<li>La réduction au septième : elle est imprimée au bas des fiches. Mesurer la tête de Bertillon sur sa photo redonne bien ses chiffres, à quelques millimètres près.</li>
<li>La fiche de Félix Fénéon est vide au dos. Celle d'Émile Henry aussi. Celle de Paul Reclus ne porte que son nom.</li>
<li>67 fiches sont datées du 2 juillet 1894.</li>
<li>L'évasion de Clotilde Adnet, l'arrestation d'Auguste Bordes, le procès des Trente.</li>
</ul>
<h3>Ce qui est reconstitué</h3>
<ul>
<li>Les gens qui bougent : c'est la photo entière qui se déplace derrière le verre.</li>
<li>Les deux cents « anarchiste » du mur : les vraies lignes des fiches, découpées et passées en négatif. Les 154 autres sont trop pâles ou de travers pour être découpées par un ordinateur.</li>
<li>Le voile, la poire, la cuvette, la plume, la règle et la chaise vide sont des objets en 3D.</li>
<li>Le carton de ta fiche, à la fin, est celui de Fénéon. Sa photo a été retirée, le papier refait.</li>
<li>Les lignes que tu remplis l'étaient déjà. Elles ont été cachées à l'écran, puis rendues.</li>
<li>La recherche dans le tiroir. On ignore ici qui a reconnu Placide Schouppe, et comment. Mais ses deux fiches, à 31 et à 35 ans, portent bien les mêmes mesures.</li>
<li>Que les mesures de « Ricken », arrêté à Bruxelles, soient passées par Paris.</li>
<li>L'ordre des scènes, et le photographe que tu joues.</li>
</ul>
<h3>Ce qui reste incertain</h3>
<ul>
<li>La barbe de Gustave Mathieu. Le musée parle d'une barbe postiche. Posées l'une sur l'autre, les deux photos coïncident jusqu'aux plis du col et de la cravate : la barbe semble avoir été ajoutée sur l'image.</li>
<li>La fiche de Jacques Barbichon est datée de 1891. Le numéro de sa photo la place plutôt en mars 1894.</li>
<li>Le dos de la fiche de Guillaume Bordes. Le musée y lit « pas de motif » et « 29 février 1894 », un jour qui n'existe pas. La copie en ligne montre un autre homme à cet endroit.</li>
<li>Le nombre d'accusés présents au procès des Trente : la liste nominative en donne vingt-cinq, d'autres textes vingt-six. Chericotti s'écrit aussi Chiericotti.</li>
<li>L'âge d'Antoinette Cazal : 28 ans sur la fiche, mais elle est née en mars 1862.</li>
<li>Les légendes des fiches sont celles du musée, avec leurs erreurs de lecture. La profession de Guelle, par exemple : malletier, et pas matelassier. Ou « Olguéni », qui est le peintre Ivan Aguéli.</li>
</ul>
<h3>Pour vérifier les faits</h3>
<ul>
<li>Clotilde et Jeanne Adnet : ${l(M+'adnet-clotilde-ernestine-dictionnaire-des-anarchistes/','le Maitron')}, le dictionnaire des anarchistes, et ${l('https://en.wikipedia.org/wiki/Clotilde_Adnet','Wikipédia')}.</li>
<li>Antoinette Cazal : ${l(M+'cazal-antoinette-blanche-dite-trognette-dictionnaire-des-anarchistes/','le Maitron')}. Auguste Bordes : ${l('https://en.wikipedia.org/wiki/Auguste_Bordes','Wikipédia')}.</li>
<li>Les perquisitions : ${l('https://en.wikipedia.org/wiki/Repression_of_January_and_February_1894','la répression de janvier et février 1894')}. Les trois lois : ${l(W+'Lois_sc%C3%A9l%C3%A9rates','Wikipédia')}.</li>
<li>Le procès des Trente : ${l('http://kropot.free.fr/Grave1.htm','les plaidoiries pour Jean Grave')}, et ${l('https://anarchiv.wordpress.com/2020/04/14/proces-des-trente-les-declarations-de-jean-grave-et-sebastien-faure/','le verdict du 12 août')}.</li>
<li>Les débuts de Bertillon et la relégation : ${l('https://halshs.archives-ouvertes.fr/halshs-01409128/file/Article%20Bertillon%20%281%29.pdf','Jean-Lucien Sanchez')}, historien.</li>
<li>L'expertise du 13 octobre 1894 : ${l('https://fr.wikisource.org/wiki/Acte_d%27accusation_contre_le_capitaine_Dreyfus','l\'acte d\'accusation contre Dreyfus')}, sur Wikisource.</li>
<li>Le fichier à New York : ${l('https://www.metmuseum.org/art/collection/search/286605','le Metropolitan Museum')}. À Paris et à New York : ${l('https://en.wikipedia.org/wiki/Anthropometric_File_of_Anarchists','Wikipédia')}.</li>
<li>Le TAJ : ${l('https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE14142.pdf','une question à l\'Assemblée nationale')} et ${l('https://disclose.ngo/fr/article/la-reconnaissance-faciale-deployee-a-grande-echelle-sur-les-telephones-des-forces-de-lordre','l\'enquête de Disclose')}.</li>
</ul>
<h3>Ta photo</h3>
<p>À la fin, si tu allumes ta caméra, l'image est calculée dans ton navigateur. Elle n'est ni envoyée, ni gardée.</p>
<h3>Le caractère</h3>
<p>Old Standard, d'Alexey Kryukov, sous licence libre OFL. Il ressemble à celui des formulaires de la police.</p>
<p>La plupart des sons sont de vrais enregistrements du domaine public (Kenney, rubberduck, fauxpress, et les cloches de Notre-Dame par Mxsmanic). Ils sont récents, pas d'époque. L'obturateur et les fiches qu'on feuillette sont générés avec ElevenLabs.</p></div>`;
