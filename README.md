[![make.fun](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/qw123gyj-dev/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/qw123gyj-dev/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

# A Dog's One-Line Yelp Review

> The bath stole my best mud smell, replaced it with strawberries, and dried me with a towel that tasted like laundry, so one star, I have already rolled in the garden to fix it.

One very annoyed dog rates his bath one star — then immediately heads outside to undo the damage the only way a dog knows how.

## Run

```bash
node main.ts
```

The script checks the review against every rule (one line, one sentence, at most 200 characters, no stray whitespace, ends with punctuation), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when that variable is unset), reads the file back, and re-checks the copy on disk before declaring success.
