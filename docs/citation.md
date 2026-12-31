# How to cite Bio-Here software

Cite the version you used. Check `placecare --version` or `seq-here --version` for the command line. For a Rust dependency, check your project's `Cargo.lock`. If you used both tools, cite both.

Zhixia Lau is the software author. Bio-Here maintains the projects. Both releases below were published on 31 December 2026. The entries link to those releases, not to a moving development branch.

## placecare {#placecare}

Lau, Z. (2026). *placecare* (Version 2.0.0) [Computer software]. Bio-Here. [Release v2.0.0](https://github.com/bio-here/placecare/releases/tag/v2.0.0).

<a href="/citations/placecare-2.0.0.bib" download>Download BibTeX</a> · [CITATION.cff](https://github.com/bio-here/placecare/blob/main/CITATION.cff) · [Source at d2ff6f5](https://github.com/bio-here/placecare/tree/d2ff6f550df806b0491c01204d43c057d44224e1)

<<< @/public/citations/placecare-2.0.0.bib{bibtex}

If you used the bundled database, also cite [PLACE](#place-data). Record the source digest printed by `placecare --data-info` with your methods.

## seq-here {#seq-here}

Lau, Z. (2026). *seq-here* (Version 0.2.0) [Computer software]. Bio-Here. [Release v0.2.0](https://github.com/bio-here/seq-here/releases/tag/v0.2.0).

<a href="/citations/seq-here-0.2.0.bib" download>Download BibTeX</a> · [CITATION.cff](https://github.com/bio-here/seq-here/blob/main/CITATION.cff) · [Source at 586ded3](https://github.com/bio-here/seq-here/tree/586ded372bc507ad44bafec613fe18ceb416ba26)

<<< @/public/citations/seq-here-0.2.0.bib{bibtex}

The command-line tool and the Rust library `seq_here` share this citation. If you used a source checkout instead of a release, include the full commit hash.

## PLACE data {#place-data}

Cite the database paper separately from the software:

Higo, K., Ugawa, Y., Iwamoto, M., & Korenaga, T. (1999). [Plant cis-acting regulatory DNA elements (PLACE) database: 1999](https://doi.org/10.1093/nar/27.1.297). *Nucleic Acids Research, 27*(1), 297–300.

The [2.0.0 data notice](https://github.com/bio-here/placecare/blob/v2.0.0/PLACE-DATA.md) identifies the source file and describes the changes made by Bio-Here. The SHA-256 below covers the uncompressed `place.seq` text with LF line endings. It is not a binary checksum. Do not reuse it for other versions without checking the data.

```text
cd20e1b930ec02708ed060c03c22609f5f15078445eea295cfa02034ce9c1836
```

A paper citation does not replace the [archive's attribution and redistribution terms](https://dbarchive.biosciencedbc.jp/en/place/lic.html). The software code is MIT licensed. The source and adapted data use [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/).

> PLACE © National Institute of Agrobiological Sciences licensed under CC Attribution-Share Alike 2.1 Japan

## Rust-Bio {#rust-bio}

If you discuss or use Rust-Bio itself, cite its paper separately. Its DOI identifies the paper, not either Bio-Here release.

Köster, J. (2016). [Rust-Bio: a fast and safe bioinformatics library](https://doi.org/10.1093/bioinformatics/btv573). *Bioinformatics, 32*(3), 444–446.
