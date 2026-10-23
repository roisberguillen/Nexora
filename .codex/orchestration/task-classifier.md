# Task classifier

1. Read `.codex/state/current-task.md`, `roadmap-progress.md` and `repository-map.md` first.
2. Match the task text and declared files against `routing-policy.yaml` keywords.
3. Raise the result for data-loss, cryptography, network, migration or multi-package risk.
4. Raise one profile after two consecutive failed attempts or unexpected scope growth.
5. Never lower a route below an explicit risk rule.
6. Print the compact routing header before planning or editing.

For route selection only, clearly negated scope terms may be removed when they
are preceded by an explicit Italian or English action verb. Expressions such
as `no backup` or `non sincronizzazione` are ambiguous and must not be removed.
The risk calculation always uses the original task text and original file
paths. Data-loss terms and file-derived risk terms are never neutralized.

The router classifies work profiles; it does not claim to change the runtime model. A manual switch
is requested only when the current runtime cannot provide the required capability.

Required header:

```text
Task:
Fase roadmap:
Categoria:
Profilo:
Rischio dati:
File iniziali:
Test mirati:
Condizioni di escalation:
Modello raccomandato:
Switch necessario: sì/no
```
