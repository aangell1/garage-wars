# Garage Wars

[Launch Garage Wars ↗](https://aangell1.github.io/angell-labs/#garage-wars)

Tune a street car, optimize a budget build and race your rival over a quarter mile.

Open index.html in a recent browser. No install, server or network access is required.

![Interactive demo](preview.jpg)

## How it works

The simulator integrates acceleration in 20 ms steps. It limits wheel force by grip and power, then subtracts rolling resistance and quadratic drag. Gear changes briefly cut power. Optimize searches 9,009 combinations under the current chassis budget. The two chassis use published power and weight. Everything else is a game assumption.

[Power and weight · Car and Driver](https://www.caranddriver.com/reviews/comparison-test/a40642318/2022-toyota-gr86-vs-2022-mazda-mx-5-compared/)

## Why leave 200 credits unspent?

Select the MX-5 Club and keep the 42,000 budget. Press **Optimize**. Spending 41,800 produces an 11.12-second simulated run with 160 added horsepower, drag tires, stock mass and a 1.25 gearing multiplier. No affordable upgrade on this grid beats it. Race the stock GR86 or move the budget to see which upgrade becomes affordable next.

## Find the decisive split

After a race, drag the replay slider. The cars, speed traces and lead readout use the same recorded trajectory. Compare the first 60 feet with the eighth-mile split to distinguish acceleration off the line from performance later in the run.

Each trace stores cumulative distance every 20 ms. A binary search locates the first sample past each checkpoint and linear interpolation estimates crossing time within that step. Speed comes from successive distance differences. The replay freezes a finished car at the line. The gap column subtracts the rival's time from yours, so negative values indicate a lead.

Interpolated splits help compare runs within a simulation tick. The optimizer and race winner still use whole ticks. A difference in the interpolated times can coexist with a tie in the game.

## Search strategy

1. Evaluate 21 power levels × 13 mass reductions × 3 tire choices × 11 gear ratios. For equal costs, keep the fastest run.
2. Sort by cost and keep a build only when it strictly improves on all cheaper times. Each chassis has 70 such builds under the current assumptions.
3. Cache that frontier per chassis. Binary search returns the last affordable build. Equal times favor the cheaper choice.

For N setups, S integration steps, U distinct prices and F frontier entries, the first search takes O(NS + U log U) time and O(U) auxiliary space. Further budget queries take O(log F) before rendering. The test suite compares this lookup with a separate exhaustive ranking at 79 budgets per chassis. Both use the same physics, so this checks optimization correctness. Real-world drag times would require independent measurements.

## Model boundaries

The 20 ms step quantizes finish times. Power delivery, shift delays, tire grip and credit prices are game parameters. The simplified model can favor short gearing or aggressive tires more than a real drivetrain would.

## Development

The standalone page includes its styles, data and JavaScript. Look between the ENGINE START and ENGINE END comments in [index.html](index.html) for the calculation exercised by [the tests](engine.test.cjs). Run the following from the repository root with Node.js 22 or later.

```sh
node --test engine.test.cjs
```

GitHub Actions runs these tests on pushes and pull requests. The [portfolio browser suite](https://github.com/aangell1/angell-labs/blob/main/smoke.cjs) exercises the embedded version. The portfolio uses a published snapshot, so changing this repository alone does not update the live demo.
