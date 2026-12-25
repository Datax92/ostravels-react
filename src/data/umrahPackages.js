// ============================================================================
// O.S TRAVEL & TOURS — UMRAH PACKAGE RATES (PKR per person)
// Single source for the Umrah package pages, the package cards and the Umrah
// cost calculator. Update a sheet here and every page and the calculator follow.
//
// Source: supplier rate sheets "Umrah 1448-H", January 2027 departures
// (effective 3 December 2026; Islamabad Fly Jinnah 21 days and Multan
// Saudia 21 days effective 16 December 2026) and Ramadan / February 2027 departures
// (effective 22 December 2026).
// Every sheet uses the same 15 hotel combinations (COMBOS); only the nights
// and the prices change. Prices are in thousands: "272 278.5 290 312.5" =
// sharing, quad, triple, double. "-" = not offered.
// MARKUP is added to every adult price (PKR) — keep 0 to publish sheet rates.
// ============================================================================

export const UMRAH_UPDATED = "25 December 2026";
export const MARKUP = 0;

export const MAKKAH = {
  W: { name: "Wedam Six", dist: "Shuttle" },
  J: { name: "Jada Khalil / Diyar Matar / White Lion or similar", dist: "1,200 m" },
  L: { name: "Land Premium / Lolo Toheed or similar", dist: "1,100 m" },
  K: { name: "Masarat Khalil / Nada Hijra or similar", dist: "750 m" },
  G: { name: "Masarat Golden or similar", dist: "600 m" },
};
export const MADINAH = {
  Q: { name: "Qadat Al Dyafah / Hamouda Nebras Golden / Affaq Al Masi", dist: "Shuttle" },
  M: { name: "Hamouda Al Masi", dist: "650 m" },
  N: { name: "Hamouda Nebras 1 & 2 (Old Burj Hakeem)", dist: "450 m" },
  Z: { name: "Markazia (central) or similar", dist: "Markazia" },
};
// Package 1–15: Makkah hotel + Madinah hotel.
export const COMBOS = ["WQ", "WM", "WN", "JQ", "JM", "JN", "LQ", "LM", "LN", "KM", "GM", "KN", "GN", "KZ", "GZ"];
export const ROOMS = ["Sharing", "Quad", "Triple", "Double"];

export const CITIES = {
  islamabad: { name: "Islamabad", code: "ISB" },
  lahore: { name: "Lahore", code: "LHE" },
  peshawar: { name: "Peshawar", code: "PEW" },
  sialkot: { name: "Sialkot", code: "SKT" },
  faisalabad: { name: "Faisalabad", code: "LYP" },
  multan: { name: "Multan", code: "MUX" },
};

const BAG_PK = "20 kg out / 30 kg back";
const AIR = {
  fj: { name: "Fly Jinnah", bag: BAG_PK, meal: true },
  sial: { name: "AirSial", bag: BAG_PK },
  pia: { name: "PIA", bag: "30 kg out / 30 kg back" },
  sv: { name: "Saudia", bag: "23 kg out / 46 kg back" },
  xy: { name: "flynas", bag: BAG_PK },
};

// d = "DD Mon>DD Mon" date pairs (departure>return), 2027.
// n = [Makkah nights for Wedam Six, Makkah nights for the others,
//      Madinah nights for packages 1–3, Madinah nights for packages 4–15]
const RAW = [
  // ── January 2027 ──────────────────────────────────────────────────────
  { id: "isb-fj-21-jan", city: "islamabad", air: "fj", days: 21, season: "january",
    d: "01 Jan>21 Jan,03 Jan>23 Jan,06 Jan>25 Jan,08 Jan>28 Jan,10 Jan>30 Jan,13 Jan>01 Feb,15 Jan>04 Feb,17 Jan>06 Feb,20 Jan>08 Feb,21 Jan>10 Feb,23 Jan>12 Feb,24 Jan>13 Feb,25 Jan>14 Feb,27 Jan>15 Feb,28 Jan>17 Feb,30 Jan>19 Feb,31 Jan>20 Feb",
    n: [12, 10, 8, 10], child: 225000, infant: 80000,
    p: `278.5 287.5 302.5 332.5|291 299.5 318.5 357|298.5 308 330 373.5|284.5 295 312.5 347.5|300 310 332.5 378|309.5 320.5 346.5 399|294.5 306.5 328 370.5|310.5 321.5 348 401|319.5 332 362 422|323 330.5 360 418.5|333.5 345 379 447.5|332.5 341 373.5 439.5|342.5 355.5 393 468.5|- 402.5 456 563|- 417 475.5 592` },
  { id: "isb-fj-15-jan", city: "islamabad", air: "fj", days: 15, season: "january",
    d: "02 Jan>16 Jan,04 Jan>18 Jan,07 Jan>21 Jan,09 Jan>23 Jan,11 Jan>25 Jan,14 Jan>28 Jan,16 Jan>30 Jan,18 Jan>01 Feb",
    n: [6, 6, 8, 8], child: 220000,
    p: `266.5 272 281 299|276.5 281 293 317|286.5 292.5 308 340|269.5 276 286.5 307|280 285 298.5 325|289.5 296.5 313.5 348|273.5 280 291.5 315|284 289 303.5 333|293.5 300 318.5 355.5|293 295.5 312.5 346.5|299.5 306 326.5 367|302.5 307 328 369.5|309 317 341.5 389.5|- 357 394 469|- 367 408 489.5` },
  { id: "isb-sial-15-jan", city: "islamabad", air: "sial", days: 15, season: "january",
    d: "01 Jan>15 Jan,02 Jan>16 Jan,03 Jan>17 Jan,04 Jan>18 Jan,06 Jan>20 Jan",
    n: [6, 6, 8, 8], child: 220000,
    p: `272 277.5 286.5 304.5|282.5 286.5 298.5 322.5|292 298 313.5 345.5|275 281.5 292 312.5|285.5 290.5 304 330.5|295 302 319 353.5|279.5 285.5 297 320.5|289.5 294.5 309 338.5|299 306 324.5 361.5|298.5 301 318 352|305 311.5 332 372.5|308.5 312.5 333.5 375|314.5 322.5 347 395|- 362.5 400 474.5|- 372.5 413.5 495` },
  { id: "isb-sv-21-jan", city: "islamabad", air: "sv", days: 21, season: "january",
    d: "01 Jan>21 Jan,03 Jan>23 Jan,04 Jan>24 Jan,05 Jan>25 Jan,06 Jan>26 Jan,08 Jan>28 Jan,09 Jan>29 Jan,12 Jan>01 Feb,14 Jan>03 Feb,15 Jan>04 Feb,16 Jan>06 Feb,19 Jan>08 Feb,20 Jan>09 Feb,24 Jan>13 Feb,25 Jan>14 Feb,26 Jan>15 Feb,27 Jan>16 Feb,29 Jan>18 Feb,31 Jan>20 Feb",
    n: [12, 10, 8, 11], child: 220000,
    p: `283 289.5 301 323.5|293 299 313 342|303 310 328 364.5|292.5 301.5 317 347.5|306.5 314 333.5 372.5|320 329.5 354.5 403.5|299.5 308.5 326 361|313.5 321 342.5 386|326.5 336.5 363 417|328.5 332 357.5 408.5|339.5 349 380 442.5|342 347.5 378.5 439.5|352.5 364.5 401 473.5|- 416 469.5 576.5|- 433 492.5 610.5` },
  { id: "isb-sv-15-jan", city: "islamabad", air: "sv", days: 15, season: "january",
    d: "05 Jan>19 Jan,13 Jan>27 Jan,18 Jan>01 Feb,22 Jan>05 Feb,24 Jan>07 Feb,27 Jan>10 Feb,31 Jan>14 Feb",
    n: [6, 6, 8, 8], child: 220000,
    p: `277.5 283 292 310|287.5 292 304 328|297.5 303.5 319 351|280.5 287 297.5 318|291 296 309.5 336|300.5 307.5 324.5 359|284.5 291 302.5 326|295 300 314.5 344|304.5 311 329.5 366.5|304 306.5 323.5 357.5|310.5 317 337.5 378|313.5 318 339 380.5|320 328 352.5 400.5|- 368 405 480|- 378 419 500.5` },
  { id: "lhe-fj-21-jan", city: "lahore", air: "fj", days: 21, season: "january",
    d: "01 Jan>21 Jan,04 Jan>23 Jan,07 Jan>26 Jan,08 Jan>28 Jan,09 Jan>29 Jan,12 Jan>01 Feb,15 Jan>04 Feb,16 Jan>05 Feb,18 Jan>06 Feb,19 Jan>08 Feb,21 Jan>09 Feb,23 Jan>12 Feb,30 Jan>19 Feb",
    n: [12, 10, 8, 10], child: 220000,
    p: `272 278.5 290 312.5|282 288 302 331|292 299 317 353.5|279.5 288 302.5 331.5|292.5 299.5 317.5 354|304.5 313.5 336.5 382.5|286.5 295 311.5 345|299 306 326.5 367.5|311 320 345.5 395.5|314 317.5 341.5 390|325 334.5 364.5 424|326.5 331.5 360.5 418.5|337 348.5 383 452.5|- 394 443.5 543|- 411 466 577` },
  { id: "lhe-fj-15-jan", city: "lahore", air: "fj", days: 15, season: "january",
    d: "05 Jan>19 Jan,11 Jan>25 Jan,14 Jan>28 Jan,22 Jan>05 Feb,26 Jan>11 Feb,29 Jan>12 Feb",
    n: [6, 6, 8, 10], child: 220000,
    p: `266.5 272 281 299|276.5 281 293 317|286.5 292.5 308 340|273.5 281 293 317|286.5 292.5 308 340|298.5 306.5 327 368|278 285 298.5 325|290.5 296.5 313.5 348|302.5 310.5 332.5 376|299.5 303 322.5 361.5|306 313 336 382|312 317 341.5 389.5|318 327.5 355 410|- 379.5 424.5 514.5|- 389.5 438 534.5` },
  { id: "lhe-sial-15-jan", city: "lahore", air: "sial", days: 15, season: "january",
    d: "01 Jan>15 Jan,02 Jan>16 Jan,03 Jan>17 Jan,04 Jan>18 Jan,05 Jan>19 Jan,06 Jan>20 Jan,07 Jan>21 Jan,08 Jan>22 Jan,09 Jan>23 Jan,10 Jan>24 Jan,11 Jan>25 Jan,12 Jan>26 Jan,13 Jan>27 Jan,14 Jan>28 Jan,15 Jan>29 Jan",
    n: [6, 6, 8, 8], child: 220000,
    p: `272 277.5 286.5 304.5|282.5 286.5 298.5 322.5|292 298 313.5 345.5|275 281.5 292 312.5|285.5 290.5 304 330.5|295 302 319 353.5|279.5 285.5 297 320.5|289.5 294.5 309 338.5|299 306 324.5 361.5|298.5 301 318 352|305 311.5 332 372.5|308.5 312.5 333.5 375|314.5 322.5 347 395|- 362.5 400 474.5|- 372.5 413.5 495` },
  { id: "lhe-sv-21-jan", city: "lahore", air: "sv", days: 21, season: "january",
    d: "01 Jan>21 Jan,09 Jan>29 Jan,12 Jan>01 Feb,16 Jan>05 Feb,18 Jan>07 Feb,20 Jan>09 Feb,21 Jan>10 Feb,23 Jan>12 Feb,24 Jan>13 Feb,26 Jan>15 Feb,28 Jan>17 Feb,30 Jan>19 Feb",
    n: [12, 10, 8, 10], child: 220000,
    p: `283 289.5 301 323.5|293 299 313 342|303 310 328 364.5|290.5 299 313.5 342.5|303.5 310.5 328.5 365|315.5 324.5 347.5 393.5|297.5 306 322.5 356|310 317 337.5 378.5|322 331 356.5 406.5|325 328.5 352.5 401|336 345.5 375.5 435|337.5 342.5 371.5 429.5|348 359.5 394 463.5|- 405 454.5 554|- 422 477 588` },
  { id: "lhe-sv-15-jan", city: "lahore", air: "sv", days: 15, season: "january",
    d: "04 Jan>18 Jan,07 Jan>21 Jan,14 Jan>28 Jan",
    n: [6, 6, 8, 8], child: 220000,
    p: `277.5 283 292 310|287.5 292 304 328|297.5 303.5 319 351|280.5 287 297.5 318|291 296 309.5 336|300.5 307.5 324.5 359|284.5 291 302.5 326|295 300 314.5 344|304.5 311 329.5 366.5|304 306.5 323.5 357.5|310.5 317 337.5 378|313.5 318 339 380.5|320 328 352.5 400.5|- 368 405 480|- 378 419 500.5` },
  { id: "pew-pia-21-jan", city: "peshawar", air: "pia", days: 21, season: "january",
    d: "07 Jan>27 Jan,14 Jan>03 Feb,21 Jan>10 Feb,28 Jan>17 Feb",
    n: [12, 10, 8, 10], child: 220000,
    p: `277 283.5 295 317.5|287 293 307 336|297 304 322 358.5|284.5 293 307.5 336.5|297.5 304.5 322.5 359|309.5 318.5 341.5 387.5|291.5 300 316.5 350|304 311 331.5 372.5|316 325 350.5 400.5|319 322.5 346.5 395|330 339.5 369.5 429|331.5 336.5 365.5 423.5|342 353.5 388 457.5|- 399 448.5 548|- 416 471 582` },
  { id: "pew-sv-21-jan", city: "peshawar", air: "sv", days: 21, season: "january",
    d: "01 Jan>22 Jan,04 Jan>25 Jan,15 Jan>05 Feb,24 Jan>14 Feb,29 Jan>19 Feb",
    n: [12, 10, 8, 11], child: 220000,
    p: `283 289.5 301 323.5|293 299 313 342|303 310 328 364.5|292.5 301.5 317 347.5|306.5 314 333.5 372.5|320 329.5 354.5 403.5|299.5 308.5 326 361|313.5 321 342.5 386|326.5 336.5 363 417|328.5 332 357.5 408.5|339.5 349 380 442.5|342 347.5 378.5 439.5|352.5 364.5 401 473.5|- 416 469.5 576.5|- 433 492.5 610.5` },
  { id: "pew-sv-15-jan", city: "peshawar", air: "sv", days: 15, season: "january",
    d: "10 Jan>25 Jan",
    n: [6, 6, 8, 9], child: 220000,
    p: `277.5 283 292 310|287.5 292 304 328|297.5 303.5 319 351|282.5 289.5 300.5 323|294 299.5 314 343.5|305 312.5 331 369|287 293.5 306 331|298.5 303.5 319.5 351.5|309 316.5 336.5 377|307.5 310.5 328.5 365|314 320.5 342 385.5|318 323 345.5 390.5|324.5 333.5 359 411|- 379 420.5 502.5|- 389.5 434 523` },
  { id: "skt-pia-21-jan", city: "sialkot", air: "pia", days: 21, season: "january",
    d: "01 Jan>20 Jan,04 Jan>22 Jan,06 Jan>25 Jan,08 Jan>27 Jan,11 Jan>29 Jan,13 Jan>01 Feb,15 Jan>03 Feb,18 Jan>05 Feb,20 Jan>08 Feb,22 Jan>10 Feb,25 Jan>12 Feb,27 Jan>15 Feb,29 Jan>17 Feb",
    n: [12, 10, 8, 9], child: 220000,
    p: `272 278.5 290 312.5|282 288 302 331|292 299 317 353.5|277.5 285.5 299 326.5|289 296 313 347|300 308.5 330 372.5|284 292 308 339.5|296 302.5 321.5 360|306.5 315 338.5 385.5|311 313.5 336.5 382.5|321.5 330.5 359.5 416.5|321.5 326.5 353.5 408|332.5 343.5 376.5 442|- 382.5 428.5 520.5|- 399.5 451 554.5` },
  { id: "lyp-pia-21-jan", city: "faisalabad", air: "pia", days: 21, season: "january",
    d: "02 Jan>23 Jan,05 Jan>26 Jan,09 Jan>30 Jan,12 Jan>02 Feb,16 Jan>06 Feb,19 Jan>09 Feb,23 Jan>13 Feb,26 Jan>16 Feb,30 Jan>20 Feb",
    n: [12, 10, 8, 11], child: 220000,
    p: `277 283.5 295 317.5|287 293 307 336|297 304 322 358.5|286.5 295.5 311 341.5|300.5 308 327.5 366.5|314 323.5 348.5 397.5|293.5 302.5 320 355|307.5 315 336.5 380|320.5 330.5 357 411|322.5 326 351.5 402.5|333.5 343 374 436.5|336 341.5 372.5 433.5|346.5 358.5 395 467.5|- 410 463.5 570.5|- 427 486.5 604.5` },
  { id: "mux-sv-21-jan", city: "multan", air: "sv", days: 21, season: "january",
    d: "01 Jan>21 Jan,04 Jan>24 Jan,07 Jan>27 Jan,10 Jan>30 Jan,14 Jan>03 Feb,17 Jan>06 Feb,21 Jan>10 Feb,25 Jan>14 Feb,29 Jan>18 Feb",
    n: [12, 10, 8, 10], child: 225000, infant: 80000,
    p: `282.5 291 305 333|295.5 303 321 357|303 311.5 332.5 374|288 298 314 346.5|304 313 334.5 377|313.5 323.5 348.5 398|296.5 307 326 364.5|312.5 322 346.5 395|322 332.5 360.5 416|326.5 332.5 360 415.5|337 348 381 447|336 342.5 374 436|346.5 358.5 395 467.5|- 404.5 456 559.5|- 420 477 591` },

  // ── Ramadan / February 2027 ("lowest rates shown") ─────────────────────
  { id: "isb-fj-21-ramadan", city: "islamabad", air: "fj", days: 21, label: "19–21 days", season: "ramadan",
    d: "01 Feb>21 Feb,03 Feb>22 Feb,04 Feb>24 Feb,05 Feb>25 Feb,06 Feb>26 Feb,07 Feb>27 Feb,10 Feb>03 Mar,11 Feb>04 Mar,13 Feb>06 Mar,15 Feb>07 Mar,17 Feb>08 Mar,18 Feb>10 Mar,19 Feb>11 Mar,20 Feb>12 Mar,21 Feb>13 Mar,22 Feb>14 Mar,24 Feb>15 Mar,25 Feb>18 Mar,26 Feb>19 Mar,27 Feb>20 Mar,28 Feb>21 Mar",
    n: ["8–12", "8–10", "8–12", "9–12"], child: 220000,
    p: `295 305 322 355.5|308 317 338 380|313.5 323 346 392|302 313 332.5 371.5|318 327.5 352 401|323 335 361.5 415.5|312 326.5 350.5 398|328 341 370 427.5|336 349 380.5 444|339.5 349 380.5 443.5|346 356.5 390.5 458.5|347 357 391.5 459.5|354.5 366 403 477.5|- 412 465 570|- 424.5 481.5 595` },
  { id: "isb-fj-28-ramadan", city: "islamabad", air: "fj", days: 28, season: "ramadan",
    d: "10 Feb>10 Mar,11 Feb>11 Mar,12 Feb>12 Mar",
    n: [14, 14, 14, 14], child: 220000,
    p: `322 338 366 422|341 356.5 390 458|351.5 367.5 405 480.5|332.5 351.5 384 448.5|352 369.5 408 485|362 381 423 507|354 378.5 419.5 502|373.5 396.5 443.5 538.5|383.5 407.5 458.5 560.5|386.5 403 452.5 551.5|399.5 418 472.5 581|396.5 414.5 467.5 574|409.5 429 487 603.5|- 507.5 592 760.5|- 522.5 611.5 790` },
  { id: "lhe-fj-20-ramadan", city: "lahore", air: "fj", days: 20, label: "19–20 days", season: "ramadan",
    d: "05 Feb>25 Feb,11 Feb>02 Mar,19 Feb>11 Mar,23 Feb>15 Mar,27 Feb>19 Mar",
    n: ["8–12", "8–10", "8–12", "9–12"], child: 220000,
    p: `297.5 308.5 326.5 362.5|308 318 339.5 382|313.5 324 347 393.5|304.5 316.5 337 378.5|322 332.5 358 410|328.5 341.5 370.5 428.5|314.5 329 353.5 403|331.5 344.5 375 435|340.5 354.5 388 455|342 351.5 383.5 448|348 359 393.5 463|350.5 361.5 397 468|356.5 369 407 483.5|- 429 487 603|- 440 502 625.5` },
  { id: "lhe-sv-20-ramadan", city: "lahore", air: "sv", days: 20, season: "ramadan",
    d: "01 Feb>21 Feb,03 Feb>23 Feb,05 Feb>25 Feb,07 Feb>27 Feb,08 Feb>28 Feb,10 Feb>02 Mar,13 Feb>05 Mar,15 Feb>07 Mar,19 Feb>11 Mar,22 Feb>14 Mar,25 Feb>17 Mar,27 Feb>19 Mar",
    n: ["8–12", "8–10", "8–12", "10–12"], child: 206000,
    p: `305 315 332 366|318 328 349.5 392|323.5 333 356 402|313.5 325 345.5 386|328 338.5 363 412.5|334.5 346.5 373.5 428|325.5 340.5 366 416.5|340 353.5 383 442.5|346 359 390.5 454|353 361.5 394 458.5|361.5 373 409 481|358 367.5 401.5 470|368 381 420 498|- 428.5 483 592.5|- 442.5 501.5 620` },
  { id: "lhe-sv-14-ramadan", city: "lahore", air: "sv", days: 14, season: "ramadan",
    d: "11 Feb>25 Feb",
    n: [6, 6, 8, 8], child: 206000,
    p: `304 311 326 357|312.5 320 338.5 375.5|316.5 324.5 344.5 384.5|308.5 316.5 334 368.5|317 325.5 346 387|321 330.5 352 396|318 328 349 391.5|326 337 361.5 410|330 342 367.5 419|331.5 340 365 415.5|337.5 346.5 373.5 428|335.5 344.5 371.5 425|341.5 351 380 437.5|- 393.5 436.5 522.5|- 400 445 535.5` },
  { id: "mux-sv-20-ramadan", city: "multan", air: "sv", days: 20, season: "ramadan",
    d: "03 Feb>23 Feb,07 Feb>27 Feb,15 Feb>07 Mar,24 Feb>16 Mar",
    n: ["10–12", 10, "8–10", 10], child: 206000,
    p: `306.5 317.5 335 370|321.5 330.5 352.5 397|326 336.5 360.5 408.5|315.5 327.5 348.5 390.5|330 341 366.5 417.5|337.5 349.5 378 434.5|328 344 370.5 423.5|342.5 357.5 388 450|350.5 365.5 399.5 467|356.5 366.5 401 469|366.5 378 416 491.5|362 372.5 408.5 480.5|371.5 385 425 505.5|- 433.5 490 603|- 446 507 628` },
  { id: "mux-sv-27-ramadan", city: "multan", air: "sv", days: 27, season: "ramadan",
    d: "11 Feb>10 Mar",
    n: [14, 14, 13, 13], child: 206000,
    p: `331 346.5 374 429|349 363.5 396.5 463|358.5 374.5 411 484|341.5 360 392 455.5|360 377 414.5 489.5|369 387.5 428.5 511|363 387 427.5 509|381 404 450.5 543|390.5 414.5 464.5 564.5|394.5 410.5 459 556.5|407.5 425.5 479 586|403.5 421 473.5 578|417 436 493 607|- 511 593.5 758|- 526 613 787.5` },
  { id: "pew-sv-21-ramadan", city: "peshawar", air: "sv", days: 21, season: "ramadan",
    d: "03 Feb>24 Feb",
    n: [12, 10, 9, 11], child: 206000,
    p: `317 326.5 347 388.5|326 337 361 409|331 342 368 419.5|326 336.5 361 409|337 349.5 377.5 434|342.5 355.5 386 447|338.5 352 381.5 439.5|350 364.5 398 465|355.5 371 406.5 477.5|361 371.5 407 478.5|371 384 424 503.5|366.5 378 415.5 491|376.5 390.5 432.5 516|- 445 505.5 626|- 457.5 522 651` },
  { id: "pew-sv-28-ramadan", city: "peshawar", air: "sv", days: 28, season: "ramadan",
    d: "08 Feb>08 Mar",
    n: [14, 14, 14, 14], child: 206000,
    p: `349 365.5 399 466|364 382 421 499|372 390.5 432.5 516|367 388 429 511.5|382.5 404.5 451 544.5|390 413 462.5 561.5|394 421.5 474 578.5|409 438 496 611.5|417 446.5 507.5 628.5|449 461.5 527 658.5|465 489 563.5 713|457 470 538.5 675.5|473 497.5 575 730.5|- 557.5 655.5 850.5|- 585 692 905.5` },
  { id: "skt-xy-21-ramadan", city: "sialkot", air: "xy", days: 21, season: "ramadan",
    d: "02 Feb>23 Feb,07 Feb>28 Feb",
    n: [12, 10, 9, 11], child: 156000, infant: 35000,
    p: `305.5 315 335 375|315 325 348.5 395.5|319.5 330.5 355.5 406|314 324.5 348 395|325.5 337.5 365 420|331 343.5 373.5 433|326 339 367 423|337.5 351.5 384 448.5|343 358 392 461|349 359 393.5 463.5|359 372 411.5 490|354.5 365.5 402 476|364.5 378.5 420 502.5|- 432.5 492 610.5|- 446 509.5 637` },
  { id: "lyp-xy-21-ramadan", city: "faisalabad", air: "xy", days: 21, season: "ramadan",
    d: "01 Feb>22 Feb",
    n: [12, 10, 9, 11], child: 162000, infant: 35000,
    p: `304 313 332.5 371.5|313.5 323.5 346.5 392|318 328.5 353 402.5|312.5 322.5 345.5 391|324 335.5 362.5 416|329.5 341.5 370.5 428.5|323.5 335.5 362.5 416.5|335 348 379.5 442|340.5 354.5 388 454.5|347.5 356.5 390.5 458|357.5 370 409 486|353 362.5 398.5 471|363 376.5 417 498.5|- 430 488.5 605.5|- 444 507 633` },
];

const k = (v) => (v === "-" ? null : Math.round(Number(v) * 1000) + MARKUP);

export const umrahSheets = RAW.map((r) => {
  const air = AIR[r.air];
  const rows = r.p.split("|").map((line, i) => {
    const combo = COMBOS[i];
    const mk = combo[0] === "W" ? r.n[0] : r.n[1];
    const md = i < 3 ? r.n[2] : r.n[3];
    return {
      pkg: i + 1,
      makkah: { ...MAKKAH[combo[0]], code: combo[0], nights: mk },
      madinah: { ...MADINAH[combo[1]], code: combo[1], nights: md },
      prices: line.trim().split(/\s+/).map(k),
    };
  });
  const all = rows.flatMap((x) => x.prices).filter(Boolean);
  return {
    id: r.id,
    city: r.city,
    cityName: CITIES[r.city].name,
    route: `${CITIES[r.city].code}–JED–${CITIES[r.city].code}`,
    airline: air.name,
    baggage: air.bag,
    meal: !!air.meal,
    days: r.days,
    daysLabel: r.label || `${r.days} days`,
    season: r.season,
    seasonLabel: r.season === "ramadan" ? "Ramadan / February 2027" : "January 2027",
    dates: r.d.split(",").map((x) => x.split(">")),
    rows,
    infant: r.infant || 75000,
    child: r.child,
    from: Math.min(...all),
    to: Math.max(...all),
  };
});

// Duration groups used by the /{n}-days-umrah-package/ pages and the calculator.
export const DURATIONS = {
  15: { label: "15 days", match: (s) => s.days <= 15 },
  21: { label: "21 days", match: (s) => s.days >= 19 && s.days <= 21 },
  28: { label: "28 days", match: (s) => s.days >= 27 },
};
export const durationOf = (s) => Object.keys(DURATIONS).find((d) => DURATIONS[d].match(s));

export function sheetsFor({ city, duration, season } = {}) {
  return umrahSheets.filter((s) =>
    (!city || s.city === city) &&
    (!duration || DURATIONS[duration].match(s)) &&
    (!season || s.season === season));
}

export const rs = (v) => (v == null ? "—" : `Rs ${v.toLocaleString("en-US")}`);
export const lowest = (sheets) => Math.min(...sheets.map((s) => s.from));
export const highest = (sheets) => Math.max(...sheets.map((s) => s.to));
export const sheetTitle = (s) => `${s.cityName} · ${s.airline} · ${s.daysLabel}`;
export const nightsText = (n) => `${n} night${n === 1 ? "" : "s"}`;
export const datesText = (s) => s.dates.map(([a, b]) => `${a}–${b}`).join(", ");

export const INCLUDES = ["Umrah visa", "Return air ticket", "Hotels in Makkah & Madinah", "Transport", "Makkah & Madinah ziyarat"];
export const NOTES = [
  "Prices are per person in Pakistani rupees, for the room sharing shown.",
  "Hotels marked 'or similar' may be replaced by a hotel of the same class and distance.",
  "Hotels are confirmed when the visa is issued.",
  "Fares and rates can change before booking; the price is fixed once you pay.",
];

// Static HTML for crawlers (used by scripts/prerender.js via landingContent.js).
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function umrahSheetsHtml(filter) {
  return sheetsFor(filter).map((s) => {
    let h = `<h3>${esc(sheetTitle(s))} — ${esc(s.seasonLabel)}</h3>`;
    h += `<p>${esc(s.route)}, ${esc(s.airline)}, baggage ${esc(s.baggage)}${s.meal ? ", meal on board" : ""}. Departure and return dates: ${esc(datesText(s))}. From ${rs(s.from)} per person.</p>`;
    h += `<table><tr><th>Package</th><th>Makkah hotel</th><th>Madinah hotel</th>${ROOMS.map((r) => `<th>${r}</th>`).join("")}</tr>`;
    h += s.rows.map((r) => `<tr><td>${String(r.pkg).padStart(2, "0")}</td><td>${esc(r.makkah.name)} (${esc(r.makkah.dist)}, ${esc(nightsText(r.makkah.nights))})</td><td>${esc(r.madinah.name)} (${esc(r.madinah.dist)}, ${esc(nightsText(r.madinah.nights))})</td>${r.prices.map((p) => `<td>${rs(p)}</td>`).join("")}</tr>`).join("");
    h += `</table><p>Infant ${rs(s.infant)} · child without bed ${rs(s.child)} · child with bed same as adult.</p>`;
    return h;
  }).join("") + `<p>Included: ${esc(INCLUDES.join(", "))}.</p>`;
}
