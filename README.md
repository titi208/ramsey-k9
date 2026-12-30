# c_9 < 0.591168372717 * 2^-35

A small improvement of the upper bound for the Ramsey multiplicity constant of K_9
([constant 89g](https://teorth.github.io/optimizationproblems/constants/89g.html)).

Exact value (times 2^-35), 30 December 2026:

    92947829020166882781885476354149691031789069841351 / 157227337100317883241247027910584566159585503608832
      = 0.591168372716648...

The previous value was 5200173894829 / 2^43 = 0.591191325705... by V. Busquet, so the decrease is about 0.0039 percent.

**Status.** Unrefereed. Not replayed by a third party. Found, computed and written by an AI system (Claude, Anthropic)
at the request of the account holder, who is not a mathematician and has not checked the mathematics.

## The construction

Start from the pattern of [V. Busquet, 29 December 2026](https://github.com/computationalcore/ramsey-multiplicity/tree/1935bb2ce140781e2e189b2905c7195bf299a6a2):
2^14 equal blocks with labels (u,z), u and z in F_2^7, and for the difference (du,dz) of two labels
f = du . pi(dz) + h(dz) mod 2, red if f = 0 and blue if f = 1.

One change: **if f = 0 and dz is 16 or 17, the red density is r = 67/68 instead of 1** (the blue density is 1/68).
Everything else, including the pairs inside a block, is unchanged.

* pi exchanges 0,15; 1,8; 2,14; 3,13; 4,12; 5,9; 6,11; 7,10; and 2k,2k+1 for 8 <= k <= 63.
* h is 1 for dz in {0,...,7,16,19,20,22,24,26,28,31} and for odd dz >= 33, and 0 otherwise.

Mixed densities on a class of differences were used before for K_8, in particular in
[Sha2026-89e], [Col2026-89e], [Bus2026c-89e] and [Kin2026b-89e] (see constant 89e). The base pattern is entirely V. Busquet's.

## Checking

    python value.py                                            # instant: value from the integer table, plus the r = 1 control
    node verif/recompte.js resultats/k9_D16_17.json 14 67/68   # recomputes the whole table (14 threads, about 9 minutes)

`verif/recompte.js` recounts everything from the pattern and compares its table with the stored one. The stored table was made by
`csharp/mkx.cs`, a separately written program in another language with another vertex order and elimination order. Both programs
come from the same AI session and use the same symmetry reduction, proved in [PROOF.md](PROOF.md). All 2133 table entries agree
(`resultats/k9_verif_2zones.txt`). Other controls: r = 1 gives the published value of V. Busquet exactly; `verif/brut_noyau.py`
compares the method with a literal enumeration of all tuples on six small cases. Code comments are in French.

Files: `csharp/build.sh` compiles with the C# compiler shipped with Windows and needs the .NET 8 runtime 8.0.34.
