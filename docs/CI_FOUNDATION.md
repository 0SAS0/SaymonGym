# Kontrole CI dla SaymonGym

Workflow **Tests** uruchamia się po pushu na `SaymonGym`, dla PR-ów kierowanych do tej
gałęzi i na żądanie. Job `tests-ok` zbiera wynik całego workflow. Zmiany dokumentacji
mogą pominąć niepotrzebne zestawy testów. Błąd wykrywania zmian, pominięcie wybranego
zestawu, niepowodzenie lub anulowanie jego joba blokują zaliczenie.

## Wymagana kontrola na GitHub

1. Po publikacji workflow uruchom **Actions → Tests** na gałęzi zawierającej tę
   zmianę lub otwórz PR do `SaymonGym`. Poczekaj na pierwszy udany wynik joba
   `tests-ok` w tym repozytorium. GitHub rozpoznaje kontrole zakończone sukcesem
   w ostatnich siedmiu dniach.
2. W `0SAS0/SaymonGym` wybierz **Settings → Rules → Rulesets → New branch ruleset**.
   Wskaż dokładnie gałąź `SaymonGym`. Włącz wymaganie PR i **Require status checks to pass**.
3. Dodaj kontrolę o nazwie `tests-ok` z aplikacji **GitHub Actions**. Włącz wymaganie
   aktualności względem gałęzi docelowej, jeśli przed każdym scaleniem CI ma sprawdzać
   zmiany względem jej najnowszego stanu. Zapisz regułę jako **Active**.
4. Sprawdź w PR, że GitHub czeka na `tests-ok` i pozwala scalić dopiero po pozytywnym
   wyniku. Pozostaw merge queue wyłączoną do czasu dodania wyzwalacza `merge_group`.

[Reguły wymaganych kontroli](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
· [Rozwiązywanie problemów z wymaganymi kontrolami](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)

## Zakres workflow

- Tests obejmuje frontend, API, MCP, katalog, procedury treningowe, obrazy Docker
  i kompilację Androida do testów. Job obrazów sprawdza publiczny web bez
  `exercise-media`, konfigurację `deploy/public` oraz Caddy w obu trybach rejestracji.
- Release check raportuje wersje przy zmianach metadanych i sprawdza tagi
  `vX.Y.Z` względem `origin/SaymonGym`. iOS zachowuje kompilację testową.
- Weekly audit sprawdza lockfile’y przy zmianie zależności i w przebiegu cyklicznym.
  Raportuje problemy narzędzi deweloperskich i zwraca błąd dla wysokich lub krytycznych
  podatności w zależnościach produkcyjnych oraz przy niedostępnym audycie.
- Workflow publikacji obrazów, Pages, mirrorowania i CLA pozostają w repozytorium jako
  punkt odniesienia. Ich warunki pomijają wszystkie joby w forku. Proces podpisu,
  publikacji wydań i wdrożenia na VPS należy zaprojektować w oddzielnym etapie.
