# 如何引用 Bio-Here 软件

请引用实际使用的版本。命令行用户可运行 `placecare --version` 或 `seq-here --version`。在 Rust 项目中使用库时，请查看项目的 `Cargo.lock`。两款软件都用到了，就分别引用。

软件作者为 Zhixia Lau，维护组织为 Bio-Here。以下两版均发布于 2026 年 12 月 31 日。引用链接指向对应发行版，不随开发分支变化。

## placecare {#placecare}

Lau, Z. (2026). *placecare* (Version 2.0.0) [Computer software]. Bio-Here. [发行版 v2.0.0](https://github.com/bio-here/placecare/releases/tag/v2.0.0)。

<a href="/citations/placecare-2.0.0.bib" download>下载 BibTeX</a> · [CITATION.cff](https://github.com/bio-here/placecare/blob/main/CITATION.cff) · [源码 d2ff6f5](https://github.com/bio-here/placecare/tree/d2ff6f550df806b0491c01204d43c057d44224e1)

<<< @/public/citations/placecare-2.0.0.bib{bibtex}

如果使用了内嵌数据库，请另引 [PLACE 数据库论文](#place-data)，并在方法部分记录 `placecare --data-info` 输出的源文件摘要。

## seq-here {#seq-here}

Lau, Z. (2026). *seq-here* (Version 0.2.0) [Computer software]. Bio-Here. [发行版 v0.2.0](https://github.com/bio-here/seq-here/releases/tag/v0.2.0)。

<a href="/citations/seq-here-0.2.0.bib" download>下载 BibTeX</a> · [CITATION.cff](https://github.com/bio-here/seq-here/blob/main/CITATION.cff) · [源码 586ded3](https://github.com/bio-here/seq-here/tree/586ded372bc507ad44bafec613fe18ceb416ba26)

<<< @/public/citations/seq-here-0.2.0.bib{bibtex}

命令行工具和 Rust 库 `seq_here` 共用这条引用。若使用的是未发行的源码，请同时写明完整提交号。

## PLACE 数据 {#place-data}

数据库论文与软件分开引用：

Higo, K., Ugawa, Y., Iwamoto, M., & Korenaga, T. (1999). [Plant cis-acting regulatory DNA elements (PLACE) database: 1999](https://doi.org/10.1093/nar/27.1.297). *Nucleic Acids Research, 27*(1), 297–300.

[2.0.0 数据说明](https://github.com/bio-here/placecare/blob/v2.0.0/PLACE-DATA.md)列出归档来源和 Bio-Here 所做的改动。下面的 SHA-256 对应解压后统一为 LF 换行的 `place.seq` 原文，不是程序或压缩包的校验值。其他版本请单独核对。

```text
cd20e1b930ec02708ed060c03c22609f5f15078445eea295cfa02034ce9c1836
```

论文引用不能替代[数据再分发的署名和许可要求](https://dbarchive.biosciencedbc.jp/en/place/lic.html)。软件代码采用 MIT 许可，原始数据和派生数据库采用 [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/)。

> PLACE © National Institute of Agrobiological Sciences licensed under CC Attribution-Share Alike 2.1 Japan

## Rust-Bio 依赖 {#rust-bio}

如果直接使用或讨论 Rust-Bio，请另引下列论文。这里的 DOI 属于论文，不是两款 Bio-Here 软件的 DOI。

Köster, J. (2016). [Rust-Bio: a fast and safe bioinformatics library](https://doi.org/10.1093/bioinformatics/btv573). *Bioinformatics, 32*(3), 444–446.
