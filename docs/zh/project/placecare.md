---
editLink: true
footer: true
---

# <img class="project-symbol" src="/brand/placecare-avatar.svg" alt="" width="48" height="48"> placecare

`placecare` 可以在本地查阅 PLACE 植物顺式调控元件数据库，也提供模式匹配和 Rust 库。匹配记录只说明符合数据库中的模式，不能证明实际调控功能。

[下载 2.0.0](https://github.com/bio-here/placecare/releases/tag/v2.0.0) · [源码](https://github.com/bio-here/placecare/tree/v2.0.0) · [Rust API 2.0.0](https://docs.rs/placecare/2.0.0/placecare/) · [反馈问题](https://github.com/bio-here/placecare/issues)

::: warning 从 1.1.0 迁移到 2.0.0
1.1.0 与 2.0.0 的默认查询和输出行为不同。旧版请显式选择查询方式和输出方式，别依赖默认打印、双输出或防覆盖保护。先用 `placecare query --help` 核对本机选项。
:::

## 安装和首次查询

从 [crates.io](https://crates.io/crates/placecare/2.0.0) 安装正式版，并确认版本号为 `2.0.0`：

```sh
cargo install --locked --version '=2.0.0' placecare
placecare --version
```

也可从上方发行页下载 Linux x86_64、Windows x86_64 或 macOS（Apple Silicon）的压缩包，用同页的 `SHA256SUMS` 核对文件。若从源码构建，请在 `v2.0.0` 标签下运行 `cargo build --locked`。程序位于 `target/debug/`，Windows 文件名为 `placecare.exe`。

按 ID 和登录号（AC）分别查询同一条记录：

```sh
placecare query -q -s AS1CAMV -p
placecare query -a -s S000023 -p
```

两次都应看到 `ID: AS1CAMV` 和 `Accession: S000023`。`Description` 是条目说明。批量查询时用 `-i` 传入文本文件，每行一个键。`-s` 接受文字本身，不会打开同名文件。以连字符开头的键可以写成 `--input-text=-141NTG13`。

## 查询和输出约定

2.0.0 要求 `-i` 和 `-s` 二选一。`query` 默认按 ID 查询，`-q` 明确选 ID，`-a` 选 AC，两者互斥。

| 目的 | 选项 |
| --- | --- |
| 只在终端显示 | 不指定输出选项，或用 `-p` |
| 只保存到新文件 | `-w -o entry.txt` |
| 显示并保存同一份结果 | `-p -w -o entry.txt` |

```sh
placecare query -q -s AS1CAMV -p -w -o entry.txt
```

使用尚不存在的文件名。`-w` 不指定路径时，`query` 使用 `output_query.txt`，`search` 使用 `output.txt`。`-o` 必须和 `-w` 一起使用。`-o` 指向已有目录时，两条命令都写到该目录下的 `output.txt`。双输出时先写文件，若文件写入失败则不打印结果。诊断写入标准错误。未找到条目不等于读取失败；脚本应检查退出状态，不要用输出长度判断成功。

未命中提示 `No result found<No.0>` 中的序号从 0 开始。命令正常完成时退出码为 `0`，读写失败为 `1`，参数错误为 `2`。

## 读懂结果和旧格式

`query` 返回数据库记录。`search` 的结果另含每个输入的计数和明细。旧版本可能按输入重复表头，并在每行末尾多出一个制表符。2.0.0 在计数后共用一个九列表头，不再附加末尾空列。这是文本报告，不是单一的 CSV 表格。

| 明细字段 | 含义 |
| --- | --- |
| `Query ID` | 输入记录标识 |
| `Query Start`、`Query End` | 从 1 开始，包含起点，不包含终点。`[3, 6)` 表示 3、4、5，长度为 3。终点可为输入长度加一。 |
| `Query Direction` | `1` 表示正向，`0` 表示反向 |
| `Element ID`、`Element Accession` | PLACE 标识和登录号 |
| `Element Length`、`Element Sequence`、`Element Description` | 条目长度、模式原文和说明 |

## 使用 Rust 库

以下示例在已有 `placecare` 依赖的 Rust 项目中运行。`None` 表示对应键不存在，返回向量保留输入顺序。

```rust
use placecare::place_search::Search;

fn main() {
    let rows = Search::query_elements_by_id(&["AS1CAMV", "missing-key"]);
    assert_eq!(rows[0].as_ref().map(|r| r.ac.as_str()), Some("S000023"));
    assert!(rows[1].is_none());
}
```

需要处理读取失败时，使用 `placecare::io::RecordDesc::try_from_file` 等返回 `Result` 的入口。旧的 `from_*` 方法遇错可能 panic。线上 API 对应 2.0.0，也可在对应源码目录运行 `cargo doc --no-deps` 生成本地文档。

## 数据来源与许可

2.0.0 的 `placecare --data-info` 可离线查看署名、快照摘要和软件许可。摘要标识原始文本，统一换行后计算，不是可执行文件的校验值。

软件代码使用 [MIT 许可](https://github.com/bio-here/placecare/blob/v2.0.0/LICENSE)。原始文本取自 [PLACE 归档](https://dbarchive.biosciencedbc.jp/en/place/data-3.html) 的 `place.seq`。Bio-Here 整理文本、建立索引并将数据库嵌入程序。原文及派生数据适用 [CC BY-SA 2.1 Japan](https://dbarchive.biosciencedbc.jp/en/place/lic.html)。再分发数据时保留以下署名和许可链接，并说明改动。

> PLACE © National Institute of Agrobiological Sciences licensed under CC Attribution-Share Alike 2.1 Japan

同一署名和数据许可也适用于 `v0.1`、`v1.0.0` 和 `v1.1.0` 源码中嵌入的 PLACE 数据库。引用旧版本时，请勿套用 2.0.0 的快照摘要。

## 引用与反馈

[引用 placecare 2.0.0 与 PLACE 数据库](../citation.md#placecare) · <a href="/citations/placecare-2.0.0.bib" download>下载 BibTeX</a>

引用时记录程序版本、源码提交和数据摘要。反馈问题时附操作系统、命令、退出状态和已脱敏的错误信息。

- Higo 等，1999。[PLACE 数据库论文](https://doi.org/10.1093/nar/27.1.297)，*Nucleic Acids Research* 27(1):297–300。
- Köster，2016。[Rust-Bio 论文](https://academic.oup.com/bioinformatics/article/32/3/444/1743419)，*Bioinformatics* 32(3):444–446。
