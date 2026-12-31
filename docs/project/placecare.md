---
editLink: true
footer: true
---

# <img class="project-symbol" src="/brand/placecare-avatar.svg" alt="" width="48" height="48"> placecare

Look up plant regulatory element records in a local copy of PLACE. The tool also supports pattern matching and a Rust API. A pattern match alone does not establish a regulatory function.

[Download 2.0.0](https://github.com/bio-here/placecare/releases/tag/v2.0.0) · [Source](https://github.com/bio-here/placecare/tree/v2.0.0) · [Rust API 2.0.0](https://docs.rs/placecare/2.0.0/placecare/) · [Report a problem](https://github.com/bio-here/placecare/issues)

::: warning Migrating from 1.1.0 to 2.0.0
Version 1.1.0 has different lookup and output defaults than 2.0.0. On older builds, choose an explicit lookup mode and output mode. Do not rely on default printing, combined output or overwrite protection. Check `placecare query --help` on your machine.
:::

## Install and check one record

Install from [crates.io](https://crates.io/crates/placecare/2.0.0) and check that the reported version is `2.0.0`:

```sh
cargo install --locked --version '=2.0.0' placecare
placecare --version
```

Alternatively, download the archive for Linux x86_64, Windows x86_64 or macOS (Apple Silicon) and verify it against `SHA256SUMS` on the same release page. To build from source, run `cargo build --locked` at tag `v2.0.0`. The binary is in `target/debug/` (`placecare.exe` on Windows).

Look up the same record by ID and accession (AC):

```sh
placecare query -q -s AS1CAMV -p
placecare query -a -s S000023 -p
```

Both lookups should show `ID: AS1CAMV` and `Accession: S000023`. `Description` contains the entry text. Use `-i` for a file with one key per line. `-s` treats the argument as literal text, not a file path. For a key starting with a hyphen, use `--input-text=-141NTG13`.

## Choose a lookup and destination

Supply exactly one of `-i` and `-s`. In 2.0.0, `query` defaults to ID lookup. Use `-q` for an ID or `-a` for an accession, not both.

| Destination | Options |
| --- | --- |
| Terminal only | Omit output flags or use `-p` |
| New file only | `-w -o entry.txt` |
| Terminal and file, same contents | `-p -w -o entry.txt` |

```sh
placecare query -q -s AS1CAMV -p -w -o entry.txt
```

Choose an unused file name. With `-w` and no path, `query` uses `output_query.txt` and `search` uses `output.txt`. Use `-o` with `-w`. When `-o` names an existing directory, both commands write `output.txt` inside it. With both outputs selected, file errors stop the command before it prints results. Diagnostics go to standard error. An absent record is not a read error. In scripts, check the exit status rather than the length of the output.

The number in `No result found<No.0>` is a zero-based input index. Exit status `0` means completion, `1` a runtime error and `2` a usage error.

## Read reports and older output

`query` returns database records. A `search` report also gives per-input counts and detail rows. Older output may repeat the header for each input and include a trailing tab. Version 2.0.0 prints one nine-column header after the counts, without an extra empty column. This is a text report, not a single CSV table.

| Detail fields | Meaning |
| --- | --- |
| `Query ID` | Input record identifier |
| `Query Start`, `Query End` | One-based, start inclusive, end exclusive. `[3, 6)` covers positions 3, 4 and 5. The end can be one past the input length. |
| `Query Direction` | `1` for forward, `0` for reverse |
| `Element ID`, `Element Accession` | PLACE identifier and accession |
| `Element Length`, `Element Sequence`, `Element Description` | Entry length, pattern text and description |

## Use the Rust library

In a Rust project with the `placecare` dependency, the returned vector preserves input order. `None` marks an unknown key.

```rust
use placecare::place_search::Search;

fn main() {
    let rows = Search::query_elements_by_id(&["AS1CAMV", "missing-key"]);
    assert_eq!(rows[0].as_ref().map(|r| r.ac.as_str()), Some("S000023"));
    assert!(rows[1].is_none());
}
```

For recoverable reads use `placecare::io::RecordDesc::try_from_file` or another `try_from_*` method that returns a `Result`. Legacy `from_*` methods may panic on failure. Use `cargo doc --no-deps` for the API of your checkout. The online reference covers 2.0.0.

## Data source and license

Use `placecare --data-info` in 2.0.0 to view attribution, the snapshot digest and the software license offline. The digest identifies the source text after line-ending normalization, not the executable.

The [MIT license](https://github.com/bio-here/placecare/blob/v2.0.0/LICENSE) covers the software. Bio-Here formats the text from `place.seq` in the [PLACE archive](https://dbarchive.biosciencedbc.jp/en/place/data-3.html), builds indexes and embeds the database in the program. The source and adapted data are distributed under [CC BY-SA 2.1 Japan](https://dbarchive.biosciencedbc.jp/en/place/lic.html). Keep the credit and license link on redistribution and identify changes.

> PLACE © National Institute of Agrobiological Sciences licensed under CC Attribution-Share Alike 2.1 Japan

The same credit and data license apply to the PLACE database embedded in the source for `v0.1`, `v1.0.0` and `v1.1.0`. Do not cite the 2.0.0 snapshot digest for an older release.

## Citation and support

[Cite placecare 2.0.0 and the PLACE database](../citation.md#placecare) · <a href="/citations/placecare-2.0.0.bib" download>Download BibTeX</a>

Record the program version, source revision and data digest when citing a run. When filing an issue, include the operating system, command, exit status and a redacted error message.

- Higo et al., 1999. [PLACE database paper](https://doi.org/10.1093/nar/27.1.297). *Nucleic Acids Research* 27(1):297–300.
- Köster, 2016. [Rust-Bio paper](https://academic.oup.com/bioinformatics/article/32/3/444/1743419). *Bioinformatics* 32(3):444–446.
