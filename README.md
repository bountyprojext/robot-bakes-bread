# Robot Bakes Bread

![make.fun bounty](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706.svg)
![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706/bountyprojext/robot-bakes-bread/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706/bountyprojext/robot-bakes-bread/reward.svg)

Entry for the make.fun bounty [One Image: A Friendly Robot Trying to Bake Bread](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706).

## The image

One square picture, one joke: a tiny kitchen robot — flour piled on its head
like a crooked powdered wig, a flour handprint on its belly, one comically
oversized red oven mitt — stands on a step stool and lifts its sourdough loaf
overhead like a trophy. The loaf is hilariously lopsided: one half ballooned
up huge and round, the other half squashed flat like a pancake. The robot is
completely, earnestly proud of it.

`entry.png` is exactly 1024x1024 and under 1 MiB. It was generated from an
original prompt written for this bounty (below), then converted and
palette-quantized to PNG with Pillow to meet the size gate.

## Generation prompt

> Square 1:1 original Pixar-style 3D animated concept-art still, warm cozy
> kitchen, single clear focal point, clean uncluttered composition, no text,
> no letters, no signage. A tiny earnest kitchen robot, only as tall as a
> toaster, round cream-and-copper metal body, big glowing amber eyes shining
> with sincere pride, standing on a small wooden step stool. It is dusted all
> over with white flour: flour piled on its head like a crooked powdered wig,
> a flour handprint on its belly, flour footprints on the stool, a modest
> flour spill on the counter. Wearing one comically oversized red oven mitt,
> chest puffed out and chin raised, the robot lifts a small wooden board high
> beside its head like a trophy. On the board sits a hilariously lopsided
> sourdough loaf that is the visual punchline: the golden loaf leans a full
> 30 degrees to one side like a falling tower, its left half ballooned up
> huge and round with an oversized crusty ear, its right half squashed flat
> like a pancake, the whole loaf clearly tilted and unbalanced yet proudly
> presented, a wisp of steam curling from the tall side. The robot gazes up
> at its wonky loaf adoringly, completely oblivious to how crooked it is. Soft
> morning window light, simple warm kitchen background softly blurred,
> cinematic color, readable silhouette at thumbnail size, instant visual
> joke.

## Run

```sh
bun main.ts
# or: node main.ts
```

This validates `entry.png` (PNG signature, 1024x1024, at most 1 MiB) and
copies it to `/output/entry.png`, creating `/output` if needed.

## License

MIT — see [LICENSE](LICENSE).
