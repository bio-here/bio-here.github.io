---
editLink: true
footer: true
---

# <img class="project-symbol" src="/brand/seq-here-avatar.svg" alt="" width="48" height="48"> seq-here

`seq-here` 提供本地文件报告、合并和提取功能。命令行名称为 `seq-here`，Rust 库导入名为 `seq_here`。

[下载 0.2.0](https://github.com/bio-here/seq-here/releases/tag/v0.2.0) · [源码](https://github.com/bio-here/seq-here/tree/v0.2.0) · [Rust API 0.2.0](https://docs.rs/seq-here/0.2.0/seq_here/) · [反馈问题](https://github.com/bio-here/seq-here/issues)

::: danger 已知问题：GFF3 多值属性可能丢失
`seq-here 0.2.0` 的 `extract segment` 处理 GFF3 时，即使只有一个输入文件，也可能只写出多值属性的首值，且不报告错误。

按格式分开输出不能解决此问题。请保留原始文件，并直接与原始记录核对全部属性值。核验前，请勿将提取文件作为这些属性的唯一依据。

`info gff`、`extract explain` 和 `process combine` 不受此属性写出问题影响。
:::

::: danger 0.2.0 已知问题：混合格式输出
`extract segment` 将不同格式的输入写入同一个文件时，可能损坏记录。即使发生损坏，程序也可能正常退出且不报错。

请为不同格式分别指定输出文件。如果以前生成过混合格式的输出，请按格式分别生成结果，重新核验旧文件。

此问题不影响 `process combine`。计划在下一版本中修复。
:::

::: warning 从 0.1.0 迁移到 0.2.0
0.1.0 不具备下述完整的文件保护、CSV 格式和 `try_*` 接口。旧版操作前请保留输入副本。不要把旧版带 `.csv` 扩展名的文本当作新版表格。
:::

## 安装与检查

从 [crates.io](https://crates.io/crates/seq-here/0.2.0) 安装正式版，并确认版本号为 `0.2.0`：

```sh
cargo install --locked --version '=0.2.0' seq-here
seq-here --version
```

也可从上方发行页下载 Linux x86_64、Windows x86_64 或 macOS（Apple Silicon）的压缩包，用同页的 `SHA256SUMS` 核对文件。若从源码构建，请在 `v0.2.0` 标签下运行 `cargo build --locked`。程序位于 `target/debug/`，Windows 文件名为 `seq-here.exe`。

```sh
seq-here --help
seq-here process combine --help
seq-here info gff --help
```

## 文件合并

准备两个普通文本文件 `first.txt` 和 `second.txt`，选择还不存在的输出名：

```sh
seq-here process combine first.txt,second.txt -o combined.txt
```

结果逐字节保留两个文件的内容。如果第一个文件末尾没有换行，第二个文件就从同一行接着写。命令不会插入分隔符。

- 显式文件按传入顺序读取，重复输入会重复写入。输入列表用空格或逗号分隔，给参数加引号也不会保留文件名中的逗号。遇到这种文件名，请传入所在目录或使用库的路径列表。
- 目录在参数所在位置展开，只包含当前层的普通文件，按文件名排序，不按数值排序。
- 将旧结果放到输入目录之外。程序不会猜测其他文件名是否属于旧结果。
- 合并必须至少有一个输入文件。空文件是有效输入。库的合并入口接收文件列表，不自动展开目录。

## 输出路径和失败状态

| 命令 | 输出约定 |
| --- | --- |
| `process combine` | `-o` 接受新文件名或已有目录。默认文件名 `combined`。 |
| `extract segment` | `-o` 同上。默认文件名 `id_extracted_segment`。 |
| `extract explain` | `-o` 指定目录，默认为 `anno_extracted_segment`。同批输出不能重名。 |
| `info` | `-o` 或 `--output-type` 选择 `println`、`file`、`csv`。默认显示在终端。文件名固定为当前目录中的 `info_fetch.txt` 或 `info_fetch.csv`。 |

已有目标不会被覆盖。单文件命令把尚不存在的无扩展名路径当作新文件，父目录必须存在。遇到错误先检查退出状态和标准错误。批量输出会先检查冲突，再逐个发布完整文件。若最后一步出现并发冲突，前面已经完成的文件可能保留。

## CSV 字段

0.2.0 将表头写入第一行。表格使用 UTF-8 和逗号分隔，不附终端标题和小计。每个输入文件的行都带有 `file` 字段。用 CSV 读取器解析引号和字段内换行，不要按逗号直接切割。

| 子命令 | 列名，按文件顺序 | 每行表示 |
| --- | --- | --- |
| `info fa` | `file,id,seq_type,description,length,gc_content` | 一条记录。缺失说明为空字段。 |
| `info fq` | `file,id,description,length,quality_length` | 一条记录。`quality_length` 是长度，不是平均分。 |
| `info gff` | `file,field,value,count` | 一个文件中某字段的一个取值及其计数。按字段分别统计，不能跨字段求和。 |

`file` 是输入路径。空文件不产生数据行。`gc_content` 以两位小数显示，不是百分数。分类表按 `seq_id`、`source`、`feature_type`、`score`、`strand` 的顺序输出。当前 `score` 列只汇总可表示为无符号整数的值，其余与缺失值合并为空字段，不能用这份报告还原原始分数。

`info gff --type` 接受 `gff3`（默认）和 `gtf`，不接受 `gff2`。这里的文件格式选项与 `extract explain --type` 的筛选选项不同。

## 在 Rust 中处理失败

在依赖 `seq-here` 0.2.0 的项目里，优先调用返回 `std::io::Result` 的 `try_*` 文件接口。以下示例与命令行示例使用相同的输入，输出到另一个新文件。

```rust
use seq_here::process::ConvertCombine;
use std::io;

fn main() -> io::Result<()> {
    let files = vec!["first.txt".into(), "second.txt".into()];
    ConvertCombine::try_combine_all(files, "via-library.txt".into())
}
```

`AlreadyExists` 表示目标已存在。换用新路径后重试。旧的无返回值入口不能让调用者可靠判断失败。用 `cargo doc --no-deps` 查阅当前源码对应的 API。

## 许可与反馈

[引用 seq-here 0.2.0](../citation.md#seq-here) · <a href="/citations/seq-here-0.2.0.bib" download>下载 BibTeX</a>

软件使用 [MIT 许可](https://github.com/bio-here/seq-here/blob/v0.2.0/LICENSE)。反馈时请附程序版本或提交、操作系统、已脱敏的命令与错误信息。文件合并问题可以用普通编号文本复现，不必上传原始研究文件。

参考文献：Köster，2016。[Rust-Bio 论文](https://academic.oup.com/bioinformatics/article/32/3/444/1743419)，*Bioinformatics* 32(3):444–446。
