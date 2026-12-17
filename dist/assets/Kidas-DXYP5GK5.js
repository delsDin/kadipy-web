import{u,r as m,j as e}from"./index-CGE08Anh.js";import{C as r}from"./CodeBlock-DOUTC_HC.js";/* empty css                   */function h(){const{t:s}=u(),[i,o]=m.useState("pipeline"),d=[{id:"pipeline",label:"Pipeline"},{id:"sources",label:s("kidas.tab_sources")},{id:"cleaning",label:s("kidas.tab_cleaning")},{id:"validation",label:s("kidas.tab_validation")},{id:"normalization",label:s("kidas.tab_normalization")},{id:"infrastructure",label:s("kidas.tab_infrastructure")}],t=[{code:"maize",fr:"Maïs",variants:["mais","corn","MAIS"]},{code:"cowpea",fr:"Niébé",variants:["niébé","black-eyed peas"]},{code:"yam",fr:"Igname",variants:["igname","yam"]},{code:"cassava",fr:"Manioc",variants:["manioc","maniok","mandioc"]},{code:"sorghum",fr:"Sorgho",variants:["sorgho","sorgo"]},{code:"millet",fr:"Mil",variants:["mil","fonio"]},{code:"cotton",fr:"Coton",variants:["coton","cotton"]},{code:"tomato",fr:"Tomate",variants:["tomate","tomato"]},{code:"rice",fr:"Riz",variants:["riz","rice"]},{code:"onion",fr:"Oignon",variants:["oignon","onion"]}],n=[{unit:"tiya",equiv:"2.5 kg",context:"Mesure volumétrique Bénin/Togo"},{unit:"sac",equiv:"80 kg",context:"Sac standard de céréales"},{unit:"botte",equiv:"0.5 kg",context:"Légumes feuilles"},{unit:"cuvette",equiv:"10 kg",context:"Tomate, piment"},{unit:"calebasse",equiv:"3 kg",context:"Mesure traditionnelle"}];return e.jsxDEV("div",{className:"page-module",children:[e.jsxDEV("div",{className:"page-header",children:e.jsxDEV("div",{className:"container",children:[e.jsxDEV("span",{className:"page-header__module page-header__module--kidas",children:"Module"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:49,columnNumber:11},this),e.jsxDEV("h1",{className:"page-header__title",children:s("kidas.title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:50,columnNumber:11},this),e.jsxDEV("p",{className:"page-header__sub",children:s("kidas.desc")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:51,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:48,columnNumber:9},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:47,columnNumber:7},this),e.jsxDEV("div",{className:"container page-content",children:[e.jsxDEV("section",{className:"content-section",id:"architecture",children:[e.jsxDEV("h2",{children:s("kidas.arch_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:59,columnNumber:11},this),e.jsxDEV("div",{className:"arch-diagram",children:`kadi.kidas
├── Sources
│   ├── CSVDataSource(file_path, sep?, encoding?)
│   ├── ExcelDataSource(file_path, sheet_name?)
│   ├── APIDataSource(url, params?, auth_token?, rate_limit?)
│   └── NetCDFDataSource(file_path, variable, lat, lon, time_range?)
├── DataCleaner(df)
│   ├── .remove_duplicates(subset?)
│   ├── .handle_missing_values(strategy, columns?)
│   ├── .detect_outliers(method, threshold?)
│   └── .fix_dates(column, format?)
├── DataValidator(df)
│   ├── .validate_schema(schema)
│   ├── .check_gps_coords(lat_col, lon_col)
│   └── .quality_score()        → dict {overall, completude, coherence}
├── DataNormalizer(df)
│   ├── .normalize_crop_names(column)
│   ├── .convert_local_units(column, unit_col)
│   └── .normalize_market_names(column)
├── DataCache(db_path?)
│   ├── .set(key, df, ttl_seconds?)
│   ├── .get(key)               → DataFrame | None
│   └── .invalidate(key)
└── DataPipeline()  ← Orchestrateur principal (API fluide)
    ├── .load_data(source)      → self
    ├── .add_cleaning_step(...) → self
    ├── .add_validation_step()  → self
    ├── .add_normalization_step(...) → self
    ├── .execute(cache?)        → (DataFrame, dict)
    └── load_and_clean(path)    [fonction rapide]`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:60,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:58,columnNumber:9},this),e.jsxDEV("section",{className:"content-section",children:e.jsxDEV("div",{className:"tabs",children:[e.jsxDEV("div",{className:"tabs__nav",role:"tablist",children:d.map(a=>e.jsxDEV("button",{className:`tab-btn ${i===a.id?"active":""}`,onClick:()=>o(a.id),role:"tab","aria-selected":i===a.id,children:a.label},a.id,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:99,columnNumber:17},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:97,columnNumber:13},this),i==="pipeline"&&e.jsxDEV("div",{className:"tab-content",children:[e.jsxDEV("h3",{children:"DataPipeline — API fluide et chaînable"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:113,columnNumber:17},this),e.jsxDEV("p",{className:"lead-text",children:"L'orchestrateur principal permet de chaîner toutes les étapes de traitement. Il gère le cache automatiquement et génère un rapport complet."},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:114,columnNumber:17},this),e.jsxDEV(r,{code:`import kadi.kidas as kidas
from kadi.kidas import DataPipeline, ExcelDataSource

# Traitement complet d'un fichier de récoltes MAEP
pipeline = DataPipeline()
df, rapport = (pipeline
    .load_data(ExcelDataSource("recoltes_maep_2024.xlsx"))
    .add_cleaning_step(
        remove_duplicates=True,
        handle_missing={"strategy": "mean", "columns": ["price", "qty"]},
        outlier_method="iqr"
    )
    .add_validation_step()
    .add_normalization_step(
        normalize_crops=True,
        convert_units=True,
        normalize_markets=True
    )
    .execute(cache=True)
)

print(f"Lignes en entrée    : {rapport['rows_input']}")
print(f"Lignes en sortie    : {rapport['rows_output']}")
print(f"Score qualité global: {rapport['quality_score']['overall']:.0%}")
print(f"Cultures normalisées: {rapport['normalization_report']['crop_names_normalized']}")`,language:"python",output:`{
  "rows_input": 1248,
  "rows_output": 1201,
  "rows_dropped": 47,
  "quality_score": {
    "overall": 0.87,
    "completude": 0.91,
    "coherence": 0.88,
    "precision": 1.0
  },
  "normalization_report": {
    "crop_names_normalized": {"mais": "maize", "niébé": "cowpea"}
  }
}`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:118,columnNumber:17},this),e.jsxDEV("h3",{children:"Fonction rapide load_and_clean()"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:160,columnNumber:17},this),e.jsxDEV(r,{code:`# Traitement express en une seule ligne
df, rapport = kidas.load_and_clean("recoltes_terrain.csv")
print(df.head())`,language:"python"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:161,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:112,columnNumber:15},this),i==="sources"&&e.jsxDEV("div",{id:"sources",className:"tab-content",children:[e.jsxDEV("h3",{children:"Sources de données supportées"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:172,columnNumber:17},this),e.jsxDEV("div",{className:"api-table-wrapper",children:e.jsxDEV("table",{className:"api-table",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{children:"Source"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:175,columnNumber:32},this),e.jsxDEV("th",{children:"Format"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:175,columnNumber:47},this),e.jsxDEV("th",{children:"Paramètres clés"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:175,columnNumber:62},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:175,columnNumber:28},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:175,columnNumber:21},this),e.jsxDEV("tbody",{children:[["CSVDataSource",".csv, .tsv","sep (auto-détecté), encoding, header"],["ExcelDataSource",".xls, .xlsx, .xlsm","sheet_name (défaut : 1er onglet), header"],["APIDataSource","JSON/REST","url, params, auth_token, rate_limit, backoff"],["NetCDFDataSource",".nc (CHIRPS, ERA5, TAMSAT)","variable, lat, lon, time_range"]].map(([a,l,c])=>e.jsxDEV("tr",{children:[e.jsxDEV("td",{children:e.jsxDEV("code",{children:a},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:183,columnNumber:41},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:183,columnNumber:37},this),e.jsxDEV("td",{children:l},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:183,columnNumber:62},this),e.jsxDEV("td",{children:c},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:183,columnNumber:74},this)]},a,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:183,columnNumber:25},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:176,columnNumber:21},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:174,columnNumber:19},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:173,columnNumber:17},this),e.jsxDEV(r,{code:`from kadi.kidas import NetCDFDataSource, DataPipeline

# Lecture de données CHIRPS sur le Bénin
source_chirps = NetCDFDataSource(
    file_path="chirps_benin_2024.nc",
    variable="precipitation",
    lat=9.33,
    lon=2.63,
    time_range=("2024-01-01", "2024-12-31")
)
df_chirps, _ = DataPipeline().load_data(source_chirps).execute()`,language:"python"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:188,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:171,columnNumber:15},this),i==="cleaning"&&e.jsxDEV("div",{id:"cleaning",className:"tab-content",children:[e.jsxDEV("h3",{children:"DataCleaner — Nettoyage des données"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:207,columnNumber:17},this),e.jsxDEV("div",{className:"api-table-wrapper",children:e.jsxDEV("table",{className:"api-table",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{children:"Méthode"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:210,columnNumber:32},this),e.jsxDEV("th",{children:"Stratégies"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:210,columnNumber:48},this),e.jsxDEV("th",{children:"Défaut"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:210,columnNumber:67},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:210,columnNumber:28},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:210,columnNumber:21},this),e.jsxDEV("tbody",{children:[["handle_missing_values","mean, median, mode, ffill, bfill, drop","mean"],["detect_outliers","iqr, zscore, mad","iqr"],["fix_dates","format auto-détecté, timezone","UTC"],["remove_duplicates","subset de colonnes","toutes colonnes"]].map(([a,l,c])=>e.jsxDEV("tr",{children:[e.jsxDEV("td",{children:e.jsxDEV("code",{children:[a,"()"]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:218,columnNumber:41},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:218,columnNumber:37},this),e.jsxDEV("td",{children:l},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:218,columnNumber:64},this),e.jsxDEV("td",{children:e.jsxDEV("code",{children:c},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:218,columnNumber:80},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:218,columnNumber:76},this)]},a,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:218,columnNumber:25},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:211,columnNumber:21},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:209,columnNumber:19},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:208,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:206,columnNumber:15},this),i==="validation"&&e.jsxDEV("div",{id:"validation",className:"tab-content",children:[e.jsxDEV("h3",{children:"DataValidator — Score qualité multicritère"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:228,columnNumber:17},this),e.jsxDEV("p",{children:"Le score est calculé sur 3 dimensions : complétude (40%), cohérence (35%), précision (25%)."},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:229,columnNumber:17},this),e.jsxDEV(r,{code:`from kadi.kidas import DataValidator
import pandas as pd

df = pd.read_csv("recoltes.csv")
validator = DataValidator(df)

# Validation de schéma
schema = {
    "culture": {"type": "str", "required": True},
    "prix_xof_kg": {"type": "float", "min": 0, "max": 5000},
    "date": {"type": "datetime"},
    "latitude": {"type": "float", "min": 6.0, "max": 12.5},
    "longitude": {"type": "float", "min": 0.8, "max": 3.9},
}
errors = validator.validate_schema(schema)
score = validator.quality_score()

print(f"Score global : {score['overall']:.0%}")
print(f"Complétude   : {score['completude']:.0%}")
print(f"Cohérence    : {score['coherence']:.0%}")`,language:"python"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:230,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:227,columnNumber:15},this),i==="normalization"&&e.jsxDEV("div",{id:"normalization",className:"tab-content",children:[e.jsxDEV("h3",{children:"DataNormalizer — Codes FAO et unités locales"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:258,columnNumber:17},this),e.jsxDEV("h4",{children:s("kidas.fao_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:260,columnNumber:17},this),e.jsxDEV("div",{className:"api-table-wrapper",children:e.jsxDEV("table",{className:"api-table",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{children:"Code FAO"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:263,columnNumber:32},this),e.jsxDEV("th",{children:"Nom FR"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:263,columnNumber:49},this),e.jsxDEV("th",{children:"Variantes reconnues"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:263,columnNumber:64},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:263,columnNumber:28},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:263,columnNumber:21},this),e.jsxDEV("tbody",{children:t.map(a=>e.jsxDEV("tr",{children:[e.jsxDEV("td",{children:e.jsxDEV("code",{children:a.code},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:267,columnNumber:31},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:267,columnNumber:27},this),e.jsxDEV("td",{children:a.fr},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:268,columnNumber:27},this),e.jsxDEV("td",{children:a.variants.join(", ")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:269,columnNumber:27},this)]},a.code,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:266,columnNumber:25},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:264,columnNumber:21},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:262,columnNumber:19},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:261,columnNumber:17},this),e.jsxDEV("h4",{style:{marginTop:"var(--space-8)"},children:s("kidas.units_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:276,columnNumber:17},this),e.jsxDEV("div",{className:"api-table-wrapper",children:e.jsxDEV("table",{className:"api-table",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{children:"Unité locale"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:279,columnNumber:32},this),e.jsxDEV("th",{children:"Équivalence"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:279,columnNumber:53},this),e.jsxDEV("th",{children:"Contexte"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:279,columnNumber:73},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:279,columnNumber:28},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:279,columnNumber:21},this),e.jsxDEV("tbody",{children:n.map(a=>e.jsxDEV("tr",{children:[e.jsxDEV("td",{children:e.jsxDEV("code",{children:a.unit},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:283,columnNumber:31},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:283,columnNumber:27},this),e.jsxDEV("td",{children:a.equiv},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:284,columnNumber:27},this),e.jsxDEV("td",{children:a.context},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:285,columnNumber:27},this)]},a.unit,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:282,columnNumber:25},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:280,columnNumber:21},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:278,columnNumber:19},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:277,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:257,columnNumber:15},this),i==="infrastructure"&&e.jsxDEV("div",{id:"infrastructure",className:"tab-content",children:[e.jsxDEV("h3",{children:"Cache SQLite — Stockage local"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:296,columnNumber:17},this),e.jsxDEV(r,{code:`from kadi.kidas import DataCache
import pandas as pd

cache = DataCache(db_path="~/.kadi/cache.db")

# Stocker un DataFrame avec TTL de 24h
df = pd.read_csv("prix_marche.csv")
cache.set("prix_parakou_maize", df, ttl_seconds=86400)

# Récupérer depuis le cache
df_cached = cache.get("prix_parakou_maize")
if df_cached is not None:
    print("Données depuis le cache local")
    print(f"Taille : {len(df_cached)} lignes")

# Invalider une entrée
cache.invalidate("prix_parakou_maize")`,language:"python"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:297,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:295,columnNumber:15},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:96,columnNumber:11},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:95,columnNumber:9},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:55,columnNumber:7},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Kidas.jsx",lineNumber:46,columnNumber:5},this)}export{h as default};
