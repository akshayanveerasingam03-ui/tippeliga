// ⚙️ Denne filen holder lenken til det delte "lageret" for tippeligaen.
// Begge sidene (nytt-prosjekt.html og resultater.html) bruker denne lenken
// for å lagre og hente tips, så du trenger bare å endre den ÉTT sted.
//
// Slik lager du din egen lenke:
// 1. Lag et nytt Google Regneark på sheets.google.com
// 2. Gå til Utvidelser (Extensions) → Apps Script
// 3. Lim inn koden fra apps-script.gs (som ligger i denne mappen)
// 4. Trykk "Deploy" → "New deployment" → velg type "Web app"
//    - Execute as: Me
//    - Who has access: Anyone
// 5. Kopier lenken du får, og lim den inn under i stedet for teksten i anførselstegn

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyYEfvaPtCw605Y6iICEX6nIOTLOUjo6CTHQVee6O_5dsO939X_689xk2-5UMppyrlo/exec";
