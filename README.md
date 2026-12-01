# Tiny Robot Coffee Buddy

![Bounty badge](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)
![Rank badge](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/ZhangHaozhi001/tiny-robot-coffee-buddy/rank.svg)
![Reward badge](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/ZhangHaozhi001/tiny-robot-coffee-buddy/reward.svg)

An entry for the [Tiny Robot Coffee Buddy Art Jam](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f) on make.fun.

## The artwork

The picture shows a round, friendly little robot hugging a steaming cup of
coffee. With its chubby proportions, big curious eyes, and the warm curls of
steam rising from the cup, the robot looks like the perfect tiny companion
for a slow morning brew — a coffee buddy that is always happy to keep you
company while you sip.

The image is a square PNG (896 × 896 pixels, 865,009 bytes), comfortably
inside the competition limits of 1024 × 1024 pixels and 1 MiB.

## How the program works

This is a make.fun `program/v1` entry: `main.ts` in the repository root is
the entry point, and Node 22 runs the TypeScript directly with no build step
and no external dependencies.

When the program runs it:

1. Locates its own directory via `import.meta.url`, so it never depends on
   the current working directory.
2. Reads the bundled artwork, `art.png`, from that same directory.
3. Checks that the image stays within the 1 MiB size limit.
4. Creates `/output` if needed and writes the image bytes, unchanged, to
   `/output/entry.png`.

## Running it locally

```sh
node main.ts
```

After it finishes, the artwork is available at `/output/entry.png`.

## License

MIT — see [LICENSE](LICENSE).
