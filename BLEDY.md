# Błędy w kodzie startowym

Każdy błąd, który znajdziesz, opisz tu jako osobny punkt w formacie Conventional Comments (CONVENTIONS §7): gdzie jest (plik i linia w kodzie startowym), co jest nie tak i dlaczego. Pod spodem podaj commit z poprawką albo napisz, dlaczego jej nie robisz. Możesz pisać po polsku albo po angielsku.

Przykład:

```
issue (blocking): `src/app/przyklad/page.tsx:12` The list drops its last item because the loop stops one step early.

Poprawka: fix(przyklad): include the last item
```

## Znalezione błędy

issue (blocking): `src/lib/session/role.ts:18` Użytkownik bez prawidłowego pliku cookie otrzymuje rolę Obserwatora zamiast Gościa.

issue (non-blocking): `src/lib/session/actions.ts:8` Brak walidacji pozwala zapisać nieprawidłową rolę w pliku cookie.

Poprawka: fix(session): validate role updates and default to guest

issue (blocking): `src/lib/api.ts:23` Kilka wartości filtra jest wysyłanych jako jedna, co powoduje błąd 422.

Poprawka: fix(api): handle multiple query values

issue (non-blocking): `src/components/Header.tsx:12` Nagłówek powoduje poziome przewijanie strony na ekranach o szerokości 360 px.

Poprawka: fix(header): make navigation responsive

issue (blocking): `src/app/kolekcja/RarityFilter.tsx:11` Zmiana filtra aktualizuje URL, ale nie odświeża listy chmurek.

issue (non-blocking): `src/app/kolekcja/search-params.ts:4` Nieprawidłowa wartość parametru rzadkosc powoduje błąd 422.

Poprawka: fix(collection): validate and apply rarity filter

issue (non-blocking): `src/components/ui/dialog.tsx:28` Przycisk zamknięcia dialogu nie ma dostępnej nazwy dla czytników ekranu.

Poprawka: fix(dialog): add accessible label to close button

issue (non-blocking): `src/components/CloudCard.tsx:18` Tekst alternatywny obrazka powtarza imię chmurki z nagłówka, przez co imię pojawia się dwukrotnie w dostępnej nazwie linku.

Poprawka: fix(a11y): avoid repeating cloud names on cards
