# Your Dog's One-Line Yelp Review of Living With You

[![make.fun · u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/bintangjayamanukan-ui/makefun-dog-yelp-living-review/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/bintangjayamanukan-ui/makefun-dog-yelp-living-review/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

Entry for the [make.fun](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde) bounty **"Your Dog's One-Line Yelp Review of Living With You"** ($2).

## What it does

`main.ts` writes a single-line Yelp review, in the dog's own voice, to
`entry.txt` in `$MAKEFUN_OUTPUT_DIR` (or `/output` by default). The review
opens with a star rating and verdict, names one exact household complaint —
management eating half the dog's cheese "for quality control" — and ends with
why the dog renews the lease anyway: a blanket warmed in the dryer, nightly.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out bun main.ts
cat /tmp/out/entry.txt
```

No dependencies, no network access. The program validates that the entry is
exactly one line of at most 199 characters before writing it as UTF-8.

## License

MIT — see [LICENSE](LICENSE).
