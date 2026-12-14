# limit-bar

Ein Claude-Code-Mod, der über dem Eingabefeld einen Balken mit dem 5-Stunden-Limit und dem Wochenlimit zeigt: Prozent verbraucht und Zeit bis zum Reset. Bis 70 % grün, ab 70 % gelb, ab 90 % rot. Die Werte kommen direkt von Claude Code und erscheinen nach der ersten Antwort einer Sitzung (nur mit Claude-Abo).

## Installation

Im Eingabefeld einer Claude-Code-Sitzung im Terminal:

```
/plugin install limit-bar --marketplace michaeloblermantel/limit-bar
```

Dann `y`, um den Marketplace hinzuzufügen, und mit Enter den Bereich (user) wählen.

Aus einer Shell:

```
claude plugin install limit-bar --marketplace michaeloblermantel/limit-bar
```

In der Desktop-App, wo `/plugin` nicht läuft: auf + neben dem Eingabefeld klicken, dann Plugins, „Add marketplace“ mit `michaeloblermantel/limit-bar`, dann „Add plugin“.

Das Repository ist privat: Die Installation klappt nur auf einem Rechner, der schon einen Git-Zugang zu github.com hat (SSH-Schlüssel, oder `gh auth login` und danach `gh auth setup-git`).
