---
editLink: true
footer: true
---

# <img class="project-symbol" src="/brand/seq-here-avatar.svg" alt="" width="48" height="48"> seq-here

`seq-here` provides local file reports, concatenation and extraction. The executable is `seq-here`. Rust code imports the library as `seq_here`.

[Download a release](https://github.com/bio-here/seq-here/releases) · [Source](https://github.com/bio-here/seq-here) · [Published API](https://docs.rs/seq-here) · [Report a problem](https://github.com/bio-here/seq-here/issues)

::: warning Check your version
This guide describes the unreleased [seq-here 0.2.0 development build](https://github.com/bio-here/seq-here/tree/dev). Release 0.1.0 predates the file protections, CSV format and `try_*` interfaces below. Keep copies of your inputs when using older releases. Old text reports named `.csv` do not have the new table format.
:::

## Install and check your build

`cargo install seq-here` installs the published release. Run `cargo build --locked` in the source directory to try a development build instead. The examples use `seq-here` for the chosen executable. The local build is in `target/debug/`, named `seq-here.exe` on Windows.

```sh
seq-here --help
seq-here process combine --help
seq-here info gff --help
```

## Combine files

Prepare two ordinary text files named `first.txt` and `second.txt`. Choose an unused output name:

```sh
seq-here process combine first.txt,second.txt -o combined.txt
```

The result preserves every byte. If the first file has no final newline, the second file continues on the same line. The command inserts no separators.

- Explicit files keep their argument order, including repeats. Separate inputs with spaces or commas. Shell quoting does not stop the CLI from splitting on commas. For file names containing commas, pass the directory or use the library's list of paths.
- Each directory expands in place to its immediate regular files, sorted by name rather than numeric value.
- Keep previous results outside the input directory. The tool cannot identify unrelated files as old outputs.
- Supply at least one file. Empty files are valid. The library merge method accepts individual files and does not expand directories.

## Destinations and errors

| Command | Output rules |
| --- | --- |
| `process combine` | `-o` accepts a new file name or existing directory. Default name: `combined`. |
| `extract segment` | Same path rules. Default name: `id_extracted_segment`. |
| `extract explain` | `-o` names a directory, defaulting to `anno_extracted_segment`. Each output in the batch must have a distinct name. |
| `info` | `-o` or `--output-type` selects `println` (default), `file` or `csv`. Files use `info_fetch.txt` or `info_fetch.csv` in the current directory. |

Existing destinations are not replaced. Single-file commands treat a new path without an extension as a file. Its parent directory must exist. Check the exit status and standard error when something fails. Batch output checks for conflicts first, then publishes complete files one by one. A late conflict can leave earlier completed files in place.

## CSV reference

Development builds write one header row in UTF-8 comma-separated output, without terminal headings or summaries. Each row identifies its source in `file`. Use a CSV reader for quoted fields and embedded newlines rather than splitting on commas.

| Subcommand | Columns in order | Row meaning |
| --- | --- | --- |
| `info fa` | `file,id,seq_type,description,length,gc_content` | One record. Missing descriptions use an empty field. |
| `info fq` | `file,id,description,length,quality_length` | One record. `quality_length` is a length, not a mean score. |
| `info gff` | `file,field,value,count` | One value and its frequency per field and file. Do not sum across fields. |

`file` is the input path. Empty files contribute no data rows. `gc_content` uses two decimal places, not a percentage. The count table lists `seq_id`, `source`, `feature_type`, `score` and `strand` in that order. The current `score` summary groups values that cannot be represented as unsigned integers with missing values in the empty bucket. Do not use this report to reconstruct the original scores.

`info gff --type` accepts `gff3` (default) and `gtf`, not `gff2`. This format option differs from the filter named `--type` under `extract explain`.

## Handle failures in Rust

With the development version of `seq-here` as a dependency, use the fallible `try_*` file APIs that return `std::io::Result`. This example uses the same inputs as the command above but writes a different file.

```rust
use seq_here::process::ConvertCombine;
use std::io;

fn main() -> io::Result<()> {
    let files = vec!["first.txt".into(), "second.txt".into()];
    ConvertCombine::try_combine_all(files, "via-library.txt".into())
}
```

If the error kind is `AlreadyExists`, choose an unused path before retrying. Legacy methods that return `()` cannot reliably report failures to a caller. Run `cargo doc --no-deps` to read the API for your checkout.

## License and support

The software uses the [MIT license](https://github.com/bio-here/seq-here/blob/main/LICENSE). When filing an issue, include the release or commit, operating system and a redacted command and error message. Numbered text files are enough to demonstrate a merge issue. Keep your research files private.

Reference: Köster, 2016. [Rust-Bio paper](https://academic.oup.com/bioinformatics/article/32/3/444/1743419). *Bioinformatics* 32(3):444–446.
