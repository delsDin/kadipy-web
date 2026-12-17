import{u as t,j as e}from"./index-CGE08Anh.js";import{C as r}from"./CodeBlock-DOUTC_HC.js";/* empty css                   */function u(){const{t:a}=t(),i=[{name:"pandas",version:"≥ 2.0",role:"Manipulation des DataFrames"},{name:"requests",version:"≥ 2.28",role:"Appels API WFP, Open-Meteo"},{name:"scikit-learn",version:"≥ 1.3",role:"Régression harmonique, modèles ML"},{name:"numpy",version:"≥ 1.24",role:"Calculs numériques (GDD, ET0)"},{name:"openpyxl",version:"≥ 3.1",role:"Lecture des fichiers Excel"},{name:"python-dotenv",version:"≥ 1.0",role:"Gestion des variables d'environnement"},{name:"xarray",version:"≥ 2024",role:"Lecture des fichiers NetCDF (CHIRPS, ERA5)"}],l=[{q:a("start.faq_token_q"),a:a("start.faq_token_a")},{q:a("start.faq_offline_q"),a:a("start.faq_offline_a")},{q:a("start.faq_python_q"),a:a("start.faq_python_a")},{q:"Comment contribuer ?",a:"Forkez le dépôt sur GitHub, créez une branche descriptive, et ouvrez une Pull Request. Les contributions sont documentées dans CONTRIBUTING.md."}];return e.jsxDEV("div",{className:"page-module",children:[e.jsxDEV("div",{className:"page-header",children:e.jsxDEV("div",{className:"container",children:[e.jsxDEV("span",{className:"page-header__eyebrow",children:"Guide"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:33,columnNumber:11},this),e.jsxDEV("h1",{className:"page-header__title",children:a("start.title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:34,columnNumber:11},this),e.jsxDEV("p",{className:"page-header__sub",children:a("start.sub")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:35,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:32,columnNumber:9},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:31,columnNumber:7},this),e.jsxDEV("div",{className:"container page-content",children:[e.jsxDEV("section",{className:"content-section",id:"installation",children:[e.jsxDEV("h2",{children:a("start.install_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:43,columnNumber:11},this),e.jsxDEV("p",{className:"lead-text",children:[a("start.install_sub"),e.jsxDEV("br",{},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:45,columnNumber:37},this),"Consultez la ",e.jsxDEV("a",{href:"https://delsdin.github.io/kadipy/",target:"_blank",rel:"noopener noreferrer",style:{color:"var(--color-primary)",fontWeight:"600",textDecoration:"none"},children:"documentation officielle"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:46,columnNumber:26},this)," pour une référence complète de l'API."]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:44,columnNumber:11},this),e.jsxDEV(r,{code:`# Installation depuis PyPI (recommandé)
pip install kadipy

# Ou depuis le code source (développement)
git clone https://github.com/delsDin/kadipy.git
cd kadipy
pip install -e .[dev]

# Vérification de l'installation
python -c "import kadi; print(kadi.__version__)"
# → 1.0.0`,language:"bash",fileName:"terminal"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:48,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:42,columnNumber:9},this),e.jsxDEV("section",{className:"content-section",id:"configuration",children:[e.jsxDEV("h2",{children:a("start.config_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:67,columnNumber:11},this),e.jsxDEV("p",{children:a("start.config_desc")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:68,columnNumber:11},this),e.jsxDEV(r,{code:`# Fichier .env à la racine de votre projet
WFP_API_TOKEN=votre_token_ici

# Sans token : le module utilise automatiquement les données
# de fallback locales (dictionnaire de prix pré-chargé).
# Aucune erreur n'est levée.`,language:"bash",fileName:".env"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:69,columnNumber:11},this),e.jsxDEV(r,{code:`# Vérification de la configuration
from kadi.market import Market
marche = Market(latitude=9.30, longitude=2.08, location="Parakou")

# Vérifie si le token WFP est configuré
cultures = marche.data_ingestion.get_available_crops()
print(f"Cultures disponibles : {len(cultures)}")
# Si token absent → fallback silencieux, résultat identique`,language:"python"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:79,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:66,columnNumber:9},this),e.jsxDEV("section",{className:"content-section",id:"premier-exemple",children:[e.jsxDEV("h2",{children:a("start.first_example_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:94,columnNumber:11},this),e.jsxDEV("p",{className:"lead-text",children:a("start.first_example_sub")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:95,columnNumber:11},this),e.jsxDEV(r,{code:`from kadi.weather import WeatherSession
from kadi.market import Market

# 1. Météo à Parakou (zone centre, algo Sivakumar)
session = WeatherSession(latitude=9.33, longitude=2.63, name="Parakou")

# 2. Prévisions pour les 3 prochains jours
previsions = session.forecast(days=3)
for j in previsions:
    print(f"{j['date']} : {j['precipitation_mm']}mm — P(pluie)={j['rain_probability']:.0%}")

# 3. Marché agricole
marche = Market(latitude=9.30, longitude=2.08,
                location="Parakou", weather_session=session)

# 4. Recommandation d'arbitrage avec prise en compte de la météo
decision = marche.decision_support.arbitrage_decision(
    crop="maize",
    origine="Parakou",
    destination="Cotonou",
    qty_tons=10.0,
)

# 5. Affichage du résultat
print("\\n" + "="*50)
print(decision["recommandation"])
print(f"Confiance : {decision['confidence_score']:.0%}")
print(f"Gain net  : {decision['gain_net_xof']:,} XOF")`,language:"python",title:"premier_exemple.py",output:`2026-07-15 : 12.5mm — P(pluie)=68%
2026-07-16 : 28.3mm — P(pluie)=87%
2026-07-17 : 5.1mm  — P(pluie)=41%

==================================================
VENDRE — Le transfert est rentable.
Confiance : 74%
Gain net  : 185 000 XOF`,showLines:!0},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:96,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:93,columnNumber:9},this),e.jsxDEV("section",{className:"content-section",id:"dependances",children:[e.jsxDEV("h2",{children:a("start.deps_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:141,columnNumber:11},this),e.jsxDEV("div",{className:"api-table-wrapper",children:e.jsxDEV("table",{className:"api-table",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{children:"Package"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:146,columnNumber:19},this),e.jsxDEV("th",{children:"Version"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:146,columnNumber:35},this),e.jsxDEV("th",{children:"Rôle"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:146,columnNumber:51},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:145,columnNumber:17},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:144,columnNumber:15},this),e.jsxDEV("tbody",{children:i.map(s=>e.jsxDEV("tr",{children:[e.jsxDEV("td",{children:e.jsxDEV("code",{children:s.name},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:152,columnNumber:25},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:152,columnNumber:21},this),e.jsxDEV("td",{children:e.jsxDEV("code",{children:s.version},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:153,columnNumber:25},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:153,columnNumber:21},this),e.jsxDEV("td",{children:s.role},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:154,columnNumber:21},this)]},s.name,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:151,columnNumber:19},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:149,columnNumber:15},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:143,columnNumber:13},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:142,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:140,columnNumber:9},this),e.jsxDEV("section",{className:"content-section",id:"faq",children:[e.jsxDEV("h2",{children:a("start.faq_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:164,columnNumber:11},this),e.jsxDEV("div",{className:"faq-list",children:l.map((s,o)=>e.jsxDEV("details",{className:"faq-item",children:[e.jsxDEV("summary",{className:"faq-question",children:s.q},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:168,columnNumber:17},this),e.jsxDEV("p",{className:"faq-answer",children:s.a},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:169,columnNumber:17},this)]},o,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:167,columnNumber:15},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:165,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:163,columnNumber:9},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:39,columnNumber:7},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Demarrage.jsx",lineNumber:30,columnNumber:5},this)}export{u as default};
