# AlgoLab

An interactive array visualizer for learning how sorting and searching work.

![AlgoLab showing the starting array, indices and playback controls](preview.png)

## Run locally

Open `index.html` in a modern browser. No dependencies, server or build step. Run `node test.js` for the algorithm checks with a recent Node.js version.

## Try an experiment

Enter `2, 4, 6, 8, 10, 12, 14` and search for 12. Linear search takes six comparisons. Binary search checks 8 and then 12. Use **Step** to inspect each probe or **Play** to run continuously. **Reset** returns to the original input.

| Algorithm | Worst time | What to watch |
| --- | --- | --- |
| Insertion sort | O(n²) | Adjacent swaps extend a sorted prefix |
| Selection sort | O(n²) | Each pass selects the smallest remaining value |
| Linear search | O(n) | Stops at the first match |
| Binary search | O(log n) | Halves an ascending range and returns any match |

Binary search requires sorted input. **Sort input** changes the array and its indices. Generation automatically sorts in binary mode. Preparation and validation are excluded from the counters. Each search probe counts as one three-way comparison. Steps also include swaps and completion messages.

## Design and limits

`algorithms.js` records snapshots. `app.js` validates input and displays one snapshot at a time. `style.css` controls the layout. The table describes the algorithms alone. Storing s snapshots of n values costs O(ns) time and space, so the interface limits arrays to 12 integers from 1 to 99.

[Guide en français et défis](GUIDE.md)
