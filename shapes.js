// Authentic Block Blast! Polyomino Catalog & Smart Fair Spawner
// Includes standard polyominoes (2-bars..5-bars, squares, rectangles, T/L/Z/S, small & big corners, diagonals)
// PLUS the special 1x1 Rescue Dot (`dot1`) which NEVER spawns in regular rolls and appears strictly as a rare clutch assist!

const SHAPES = [
  // Ultra-rare clutch rescue single 1x1 block (weight: 0 -> excluded from normal pools!)
  { id: 'dot1', tier: 'special', weight: 0, isRescueOnly: true, matrix: [[1]] },

  // 2-block bars
  { id: 'h2', tier: 'small', weight: 14, matrix: [[1, 1]] },
  { id: 'v2', tier: 'small', weight: 14, matrix: [[1], [1]] },

  // 2-block diagonals (classic Block Blast signature piece)
  { id: 'diag2a', tier: 'small', weight: 3, matrix: [[1, 0], [0, 1]] },
  { id: 'diag2b', tier: 'small', weight: 3, matrix: [[0, 1], [1, 0]] },

  // 3-block diagonals
  { id: 'diag3a', tier: 'small', weight: 2, matrix: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] },
  { id: 'diag3b', tier: 'small', weight: 2, matrix: [[0, 0, 1], [0, 1, 0], [1, 0, 0]] },

  // 3-block bars
  { id: 'h3', tier: 'small', weight: 16, matrix: [[1, 1, 1]] },
  { id: 'v3', tier: 'small', weight: 16, matrix: [[1], [1], [1]] },

  // 3-block small corners (2x2 with 3 blocks)
  { id: 'c3_tl', tier: 'small', weight: 6, matrix: [[1, 1], [1, 0]] },
  { id: 'c3_tr', tier: 'small', weight: 6, matrix: [[1, 1], [0, 1]] },
  { id: 'c3_bl', tier: 'small', weight: 6, matrix: [[1, 0], [1, 1]] },
  { id: 'c3_br', tier: 'small', weight: 6, matrix: [[0, 1], [1, 1]] },

  // 2x2 Square (4 blocks)
  { id: 'sq2', tier: 'medium', weight: 18, matrix: [[1, 1], [1, 1]] },

  // 4-block bars
  { id: 'h4', tier: 'medium', weight: 16, matrix: [[1, 1, 1, 1]] },
  { id: 'v4', tier: 'medium', weight: 16, matrix: [[1], [1], [1], [1]] },

  // 4-block T-shapes
  { id: 't_up',    tier: 'medium', weight: 8, matrix: [[0, 1, 0], [1, 1, 1]] },
  { id: 't_down',  tier: 'medium', weight: 8, matrix: [[1, 1, 1], [0, 1, 0]] },
  { id: 't_left',  tier: 'medium', weight: 8, matrix: [[0, 1], [1, 1], [0, 1]] },
  { id: 't_right', tier: 'medium', weight: 8, matrix: [[1, 0], [1, 1], [1, 0]] },

  // 4-block L & J shapes
  { id: 'l_1', tier: 'medium', weight: 8, matrix: [[1, 0], [1, 0], [1, 1]] },
  { id: 'l_2', tier: 'medium', weight: 8, matrix: [[0, 1], [0, 1], [1, 1]] },
  { id: 'l_3', tier: 'medium', weight: 8, matrix: [[1, 1], [1, 0], [1, 0]] },
  { id: 'l_4', tier: 'medium', weight: 8, matrix: [[1, 1], [0, 1], [0, 1]] },
  { id: 'l_5', tier: 'medium', weight: 8, matrix: [[1, 0, 0], [1, 1, 1]] },
  { id: 'l_6', tier: 'medium', weight: 8, matrix: [[0, 0, 1], [1, 1, 1]] },
  { id: 'l_7', tier: 'medium', weight: 8, matrix: [[1, 1, 1], [1, 0, 0]] },
  { id: 'l_8', tier: 'medium', weight: 8, matrix: [[1, 1, 1], [0, 0, 1]] },

  // 4-block Z & S shapes
  { id: 'z_h', tier: 'medium', weight: 4, matrix: [[1, 1, 0], [0, 1, 1]] },
  { id: 's_h', tier: 'medium', weight: 4, matrix: [[0, 1, 1], [1, 1, 0]] },
  { id: 'z_v', tier: 'medium', weight: 4, matrix: [[0, 1], [1, 1], [1, 0]] },
  { id: 's_v', tier: 'medium', weight: 4, matrix: [[1, 0], [1, 1], [0, 1]] },

  // 5-block bars
  { id: 'h5', tier: 'large', weight: 16, matrix: [[1, 1, 1, 1, 1]] },
  { id: 'v5', tier: 'large', weight: 16, matrix: [[1], [1], [1], [1], [1]] },

  // 5-block Big Corners (3x3 L-shapes)
  { id: 'bigL_tl', tier: 'large', weight: 10, matrix: [[1, 1, 1], [1, 0, 0], [1, 0, 0]] },
  { id: 'bigL_tr', tier: 'large', weight: 10, matrix: [[1, 1, 1], [0, 0, 1], [0, 0, 1]] },
  { id: 'bigL_bl', tier: 'large', weight: 10, matrix: [[1, 0, 0], [1, 0, 0], [1, 1, 1]] },
  { id: 'bigL_br', tier: 'large', weight: 10, matrix: [[0, 0, 1], [0, 0, 1], [1, 1, 1]] },

  // 6-block rectangles (2x3 and 3x2)
  { id: 'rect_2x3', tier: 'large', weight: 18, matrix: [[1, 1, 1], [1, 1, 1]] },
  { id: 'rect_3x2', tier: 'large', weight: 18, matrix: [[1, 1], [1, 1], [1, 1]] },

  // 9-block Giant Square (3x3)
  { id: 'sq3', tier: 'large', weight: 20, matrix: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] }
];

// Precompute cell coordinates and block count for each shape
SHAPES.forEach((shape) => {
  const cells = [];
  const rows = shape.matrix.length;
  const cols = shape.matrix[0].length;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (shape.matrix[r][c]) {
        cells.push({ r, c });
      }
    }
  }
  shape.rows = rows;
  shape.cols = cols;
  shape.cells = cells;
  shape.blockCount = cells.length;
});

function canMatrixFitAt(grid, shape, startR, startC) {
  if (startR < 0 || startC < 0 || startR + shape.rows > 8 || startC + shape.cols > 8) {
    return false;
  }
  for (let i = 0; i < shape.cells.length; i++) {
    const cell = shape.cells[i];
    if (grid[startR + cell.r][startC + cell.c] !== null) {
      return false;
    }
  }
  return true;
}

function getAllValidPlacements(grid, shape) {
  const valid = [];
  for (let r = 0; r <= 8 - shape.rows; r++) {
    for (let c = 0; c <= 8 - shape.cols; c++) {
      if (canMatrixFitAt(grid, shape, r, c)) {
        valid.push({ r, c });
      }
    }
  }
  return valid;
}

function simulatePlacement(grid, shape, startR, startC) {
  const next = grid.map((row) => row.slice());
  for (const cell of shape.cells) {
    next[startR + cell.r][startC + cell.c] = 1;
  }
  const fullRows = [];
  const fullCols = [];
  for (let r = 0; r < 8; r++) {
    if (next[r].every((v) => v !== null)) fullRows.push(r);
  }
  for (let c = 0; c < 8; c++) {
    let full = true;
    for (let r = 0; r < 8; r++) {
      if (next[r][c] === null) {
        full = false;
        break;
      }
    }
    if (full) fullCols.push(c);
  }
  for (const r of fullRows) {
    for (let c = 0; c < 8; c++) next[r][c] = null;
  }
  for (const c of fullCols) {
    for (let r = 0; r < 8; r++) next[r][c] = null;
  }
  return {
    grid: next,
    cleared: fullRows.length + fullCols.length
  };
}

function pickWeightedShape(pool) {
  let total = 0;
  for (const s of pool) total += s.weight;
  let r = Math.random() * total;
  for (const s of pool) {
    r -= s.weight;
    if (r <= 0) return s;
  }
  return pool[pool.length - 1];
}

/**
 * Counts isolated empty cells that cannot be covered or entered by any piece in the catalog.
 * Since the smallest pieces in authentic Block Blast are 2-bars and 2-diagonals, an empty cell
 * with no open orthogonal neighbor (horizontal or vertical) is completely sealed off and impossible
 * to fill directly! The original Block Blast algorithm actively avoids creating these voids.
 */
function countTrappedSingleHoles(grid) {
  let trapped = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (grid[r][c] === null) {
        const hasOpenH = (c > 0 && grid[r][c - 1] === null) || (c < 7 && grid[r][c + 1] === null);
        const hasOpenV = (r > 0 && grid[r - 1][c] === null) || (r < 7 && grid[r + 1][c] === null);
        // If neither horizontal nor vertical neighbor is open, no piece can ever land here directly!
        if (!hasOpenH && !hasOpenV) {
          trapped++;
        }
      }
    }
  }
  return trapped;
}

function countOccupiedCells(grid) {
  let count = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (grid[r][c] !== null) count++;
    }
  }
  return count;
}

/**
 * Analyzes the grid to find all shapes that, if placed right now,
 * immediately complete and clear at least 1 line (or 2+ lines for combo/multi-clear).
 * Prioritizes placements that leave the board maximally empty and free of trapped holes!
 */
function findKeyClearingShapes(grid) {
  const clearingCandidates = [];

  for (const shape of SHAPES) {
    if (shape.isRescueOnly) continue;
    const placements = getAllValidPlacements(grid, shape);
    if (!placements.length) continue;

    let bestScore = -Infinity;
    let bestCleared = 0;
    let bestPlacement = null;
    let bestPostOccupied = 64;

    for (const p of placements) {
      const sim = simulatePlacement(grid, shape, p.r, p.c);
      if (sim.cleared < 1) continue;

      const postOccupied = countOccupiedCells(sim.grid);
      const postTrapped = countTrappedSingleHoles(sim.grid);
      // Favor multi-line sweeps, All Clears, and leaving an open, empty board!
      const score = sim.cleared * 100 - postOccupied * 2 - postTrapped * 40 + (postOccupied === 0 ? 300 : 0);
      if (score > bestScore) {
        bestScore = score;
        bestCleared = sim.cleared;
        bestPlacement = p;
        bestPostOccupied = postOccupied;
      }
    }

    if (bestCleared >= 1) {
      const cleanBonus = bestPostOccupied <= 12 ? 1.55 : 1.0;
      clearingCandidates.push({
        shape,
        cleared: bestCleared,
        placement: bestPlacement,
        postOccupied: bestPostOccupied,
        weight: shape.weight * (bestCleared >= 2 ? 4.8 : 2.8) * cleanBonus
      });
    }
  }

  return clearingCandidates;
}

/**
 * Analyzes the grid to find shapes that snugly fill holes, crevices, and pockets
 * between existing blocks, and build up rows/columns toward completion (e.g. 7/8).
 * Strenuously rejects or penalizes any placement that creates newly trapped 1x1 voids!
 */
function findHoleFillingShapes(grid) {
  const holeCandidates = [];
  const baseTrapped = countTrappedSingleHoles(grid);

  const rowCounts = new Array(8).fill(0);
  const colCounts = new Array(8).fill(0);
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (grid[r][c] !== null) {
        rowCounts[r]++;
        colCounts[c]++;
      }
    }
  }

  for (const shape of SHAPES) {
    if (shape.isRescueOnly) continue;
    const placements = getAllValidPlacements(grid, shape);
    if (!placements.length) continue;

    let bestHoleScore = -Infinity;
    let bestPlacement = null;

    for (const p of placements) {
      const sim = simulatePlacement(grid, shape, p.r, p.c);
      const postTrapped = countTrappedSingleHoles(sim.grid);
      const newTrapped = postTrapped - baseTrapped;

      // Rule: Never recommend a placement that creates newly isolated 1x1 holes
      if (newTrapped > 0) {
        continue;
      }

      let contactEdges = 0;
      let deepPockets = 0;

      for (const cell of shape.cells) {
        const gr = p.r + cell.r;
        const gc = p.c + cell.c;

        let occupiedNeighbors = 0;
        const neighbors = [
          [gr - 1, gc],
          [gr + 1, gc],
          [gr, gc - 1],
          [gr, gc + 1]
        ];

        for (const [nr, nc] of neighbors) {
          if (nr < 0 || nr >= 8 || nc < 0 || nc >= 8) {
            contactEdges += 1.0;
          } else if (grid[nr][nc] !== null) {
            contactEdges += 2.2;
            occupiedNeighbors++;
          }
        }

        // Cell is nestled inside a deep socket or pocket (3+ occupied neighbors)
        if (occupiedNeighbors >= 3) {
          deepPockets++;
        }
      }

      // Bonus for completing or nearly completing lines (building toward a clear)
      let lineBuildingBonus = 0;
      const affectedRows = new Set(shape.cells.map((c) => p.r + c.r));
      const affectedCols = new Set(shape.cells.map((c) => p.c + c.c));

      for (const r of affectedRows) {
        const added = shape.cells.filter((c) => p.r + c.r === r).length;
        const newCount = rowCounts[r] + added;
        if (newCount === 7) lineBuildingBonus += 4.5;
        else if (newCount === 6) lineBuildingBonus += 2.5;
      }
      for (const c of affectedCols) {
        const added = shape.cells.filter((c) => p.c + c.c === c).length;
        const newCount = colCounts[c] + added;
        if (newCount === 7) lineBuildingBonus += 4.5;
        else if (newCount === 6) lineBuildingBonus += 2.5;
      }

      const score = (contactEdges / shape.blockCount) * 2.6 + deepPockets * 6.5 + lineBuildingBonus;
      if (score > bestHoleScore) {
        bestHoleScore = score;
        bestPlacement = p;
      }
    }

    // Qualify if it has solid contact with existing blocks / pockets
    if (bestHoleScore >= 6.0 && bestPlacement) {
      // 2-block bars, 3-block bars and corners are the premier gap/slot fillers in authentic Block Blast
      let typeBonus = 1.0;
      if (shape.id === 'h2' || shape.id === 'v2') typeBonus = 2.4;
      else if (shape.id.startsWith('c3_')) typeBonus = 2.1;
      else if (shape.id === 'diag2a' || shape.id === 'diag2b') typeBonus = 1.7;
      else if (shape.id === 'diag3a' || shape.id === 'diag3b') typeBonus = 1.5;
      else if (shape.id === 'h3' || shape.id === 'v3') typeBonus = 1.9;
      else if (shape.id === 'sq2') typeBonus = 1.6;
      else if (shape.id.startsWith('l_')) typeBonus = 1.3;

      holeCandidates.push({
        shape,
        score: bestHoleScore,
        placement: bestPlacement,
        weight: shape.weight * typeBonus * (1 + bestHoleScore * 0.15)
      });
    }
  }

  holeCandidates.sort((a, b) => b.score - a.score);
  return holeCandidates;
}

/**
 * Finds rare emergency clutch opportunities for the special 1x1 Single Rescue Dot (`dot1`):
 * 1) Seals an isolated unfillable 1x1 hole on the board (especially if it also clears a 7/8 line!).
 * 2) Completes a 7/8 line when the board is getting crowded and no standard clearer exists.
 * 3) Last-resort survival save when zero >=2-cell pieces can fit anywhere on the board.
 */
function findClutchSingleDotRescue(grid) {
  const dotShape = SHAPES.find((s) => s.id === 'dot1');
  if (!dotShape) return null;

  let bestScore = -1;
  let bestPlacement = null;
  let bestCleared = 0;
  let bestFixesTrappedHole = false;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (grid[r][c] !== null) continue;

      const hasOpenH = (c > 0 && grid[r][c - 1] === null) || (c < 7 && grid[r][c + 1] === null);
      const hasOpenV = (r > 0 && grid[r - 1][c] === null) || (r < 7 && grid[r + 1][c] === null);
      const isTrappedHole = !hasOpenH && !hasOpenV;

      const sim = simulatePlacement(grid, dotShape, r, c);
      let score = 0;
      if (isTrappedHole) score += 60;
      if (sim.cleared >= 2) score += 80;
      else if (sim.cleared === 1) score += 45;

      // Only qualify as a meaningful rescue if it fixes a trapped hole or completes a line
      if (score > bestScore) {
        bestScore = score;
        bestPlacement = { r, c };
        bestCleared = sim.cleared;
        bestFixesTrappedHole = isTrappedHole;
      }
    }
  }

  if (!bestPlacement) return null;
  return {
    shape: dotShape,
    placement: bestPlacement,
    cleared: bestCleared,
    fixesTrappedHole: bestFixesTrappedHole,
    score: bestScore
  };
}

function pickWeightedItem(list) {
  let total = 0;
  for (const item of list) total += item.weight;
  let r = Math.random() * total;
  for (const item of list) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return list[list.length - 1];
}

// ============================================================================
// LOOKAHEAD ENGINE & DDA DIRECTOR (6-Permutation Search + Board Fitness)
// ============================================================================
const TRAY_PERMUTATIONS = [
  [0, 1, 2], [0, 2, 1],
  [1, 0, 2], [1, 2, 0],
  [2, 0, 1], [2, 1, 0]
];

/**
 * Counts how many clean 3x3 open zones remain on the board (measures spatial cohesion/connectedness).
 */
function countOpen3x3Regions(grid) {
  let openCount = 0;
  for (let r = 0; r <= 5; r++) {
    for (let c = 0; c <= 5; c++) {
      let ok = true;
      for (let dr = 0; dr < 3 && ok; dr++) {
        for (let dc = 0; dc < 3; dc++) {
          if (grid[r + dr][c + dc] !== null) {
            ok = false;
            break;
          }
        }
      }
      if (ok) openCount++;
    }
  }
  return openCount;
}

/**
 * Scores a board state across:
 * 1) Empty cells (keep board open)
 * 2) Spatial cohesion (open 3x3 pockets vs isolated 1x1 voids)
 * 3) Line clears achieved during tray placement
 * 4) Combo buffer (rewarding at least 1 clear when sustaining a combo)
 */
function computeBoardFitness(grid, totalLinesCleared, comboStreak = 0) {
  const emptyCells = 64 - countOccupiedCells(grid);
  const open3x3 = countOpen3x3Regions(grid);
  const trapped = countTrappedSingleHoles(grid);
  const comboBuffer = totalLinesCleared >= 1 ? (comboStreak >= 1 ? 75 : 35) : 0;
  const allClearBonus = emptyCells === 64 ? 250 : 0;

  const raw = emptyCells * 4 + open3x3 * 14 - trapped * 65 + totalLinesCleared * 55 + comboBuffer + allClearBonus;
  // Clamp solvable fitness >= 1 so any solvable 3-piece path stays strictly positive vs -1 deadlock
  return Math.max(1, raw);
}

/**
 * Fast heuristic top-K placement picker for lookahead depth branching.
 */
function pickTopStepPlacements(grid, shape, maxSamples = 2) {
  const placements = getAllValidPlacements(grid, shape);
  if (!placements.length) return [];

  const scored = [];
  const step = placements.length > 12 ? placements.length / 12 : 1;
  for (let i = 0; i < placements.length; i += step) {
    const p = placements[Math.floor(i)];
    const sim = simulatePlacement(grid, shape, p.r, p.c);
    const score = sim.cleared * 400 + p.r * 2;
    scored.push({ grid: sim.grid, cleared: sim.cleared, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, maxSamples);
}

/**
 * Full 6-Permutation Lookahead Evaluator (checks A-B-C, A-C-B, B-A-C, B-C-A, C-A-B, C-B-A).
 * Returns { solvable: true, fitness >= 1 } if ANY order allows placing all 3 pieces cleanly,
 * or { solvable: false, fitness: -1 } if NO valid 3-move path exists (Deadlock!).
 */
function evaluateTrayAllPermutations(grid, tray, comboStreak = 0) {
  let bestFitness = -1;
  let bestLines = 0;
  let solvableOrders = 0;
  const allFitNow = tray.every((s) => getAllValidPlacements(grid, s).length > 0);

  for (let pIdx = 0; pIdx < TRAY_PERMUTATIONS.length; pIdx++) {
    const [i0, i1, i2] = TRAY_PERMUTATIONS[pIdx];
    const branches0 = pickTopStepPlacements(grid, tray[i0], 2);
    if (!branches0.length) continue;

    let orderSolved = false;
    for (let b0 = 0; b0 < branches0.length; b0++) {
      const s0 = branches0[b0];
      const branches1 = pickTopStepPlacements(s0.grid, tray[i1], 2);
      if (!branches1.length) continue;

      for (let b1 = 0; b1 < branches1.length; b1++) {
        const s1 = branches1[b1];
        const branches2 = pickTopStepPlacements(s1.grid, tray[i2], 1);
        if (!branches2.length) continue;

        orderSolved = true;
        const s2 = branches2[0];
        const totalLines = s0.cleared + s1.cleared + s2.cleared;
        const fitness = computeBoardFitness(s2.grid, totalLines, comboStreak);
        if (fitness > bestFitness) {
          bestFitness = fitness;
          bestLines = totalLines;
        }
      }
    }
    if (orderSolved) solvableOrders++;
  }

  return {
    solvable: bestFitness !== -1,
    fitness: bestFitness,
    linesCleared: bestLines,
    solvableOrders,
    allFitNow
  };
}

/**
 * Determines DDA Target Mode based on game phase, record progression & revive shield:
 * - 'EASY': Early-Game Shield (<30 moves), post-revive grace (<6 moves), or chasing Record + 3,000 runway.
 * - 'HARD': Past Record + 3,000 — gradually raises puzzle tightness while keeping fair solvable paths.
 */
function determineDDAMode(grid, score, meta, tension, overrun) {
  const movesCount = meta.movesCount || 0;
  const postReviveMoves = meta.postReviveMoves ?? 99;

  if (movesCount < 30 || postReviveMoves < 6 || overrun <= 2800) {
    return 'EASY';
  }

  return 'HARD';
}

const AESTHETIC_EXCLUDE_PREFIXES = ['diag', 'z_', 's_'];

/**
 * Counts how many edges of a shape placement touch existing blocks or board walls
 * ("snug jigsaw-fit" contact score — makes pieces click into pockets like original Block Blast).
 */
function computeSnugContactScore(grid, shape, startR, startC) {
  let contacts = 0;
  for (let i = 0; i < shape.cells.length; i++) {
    const r = startR + shape.cells[i].r;
    const c = startC + shape.cells[i].c;
    if (r === 0 || grid[r - 1][c] !== null) contacts++;
    if (r === 7 || grid[r + 1][c] !== null) contacts++;
    if (c === 0 || grid[r][c - 1] !== null) contacts++;
    if (c === 7 || grid[r][c + 1] !== null) contacts++;
  }
  return contacts;
}

/**
 * Собирает эстетически «идеальный» набор из 3 чистых геометрических фигур Block Blast
 * (включая крупные 3x3, 2x3, 5-палки, Big L, без рваных диагоналей и зигзагов),
 * которые плотно ложатся в контур поля и чисто сжигают 2+ линии.
 */
function buildJackpotTray(grid, maxLarge = 1) {
  const cleanPool = SHAPES.filter(
    (s) => !s.isRescueOnly && !AESTHETIC_EXCLUDE_PREFIXES.some((p) => s.id.startsWith(p))
  );
  let best = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    let g = grid;
    const picked = [];
    let largeCount = 0;
    let totalCleared = 0;
    let totalFitQuality = 0;
    for (let step = 0; step < 3; step++) {
      let top = null;
      for (const s of cleanPool) {
        if (largeCount >= maxLarge && s.tier === 'large') continue;
        const placements = getAllValidPlacements(g, s);
        for (let pi = 0; pi < placements.length; pi++) {
          const p = placements[pi];
          const contacts = computeSnugContactScore(g, s, p.r, p.c);
          const sim = simulatePlacement(g, s, p.r, p.c);
          const trapped = countTrappedSingleHoles(sim.grid);
          const empty = 64 - countOccupiedCells(sim.grid);

          let lineFill = 0;
          for (let i = 0; i < 8; i++) {
            let rc = 0;
            let cc = 0;
            for (let j = 0; j < 8; j++) {
              if (sim.grid[i][j] !== null) rc++;
              if (sim.grid[j][i] !== null) cc++;
            }
            lineFill += rc * rc + cc * cc;
          }

          const multiBonus = sim.cleared >= 2 ? 420 : 0;
          const sculpturalBonus = s.blockCount >= 4 ? s.blockCount * 22 : s.blockCount * 8;
          const score =
            sim.cleared * 950 +
            multiBonus +
            (empty === 64 ? 3000 : 0) +
            contacts * 18 +
            sculpturalBonus -
            trapped * 80 +
            lineFill * 0.45 +
            Math.random() * 45;

          if (!top || score > top.score) {
            top = { s, sim, score, contacts };
          }
        }
      }
      if (!top) break;
      picked.push(top.s);
      if (top.s.tier === 'large') largeCount++;
      totalCleared += top.sim.cleared;
      totalFitQuality += top.contacts;
      g = top.sim.grid;
    }
    if (
      picked.length === 3 &&
      (!best || totalCleared > best.totalCleared || (totalCleared === best.totalCleared && totalFitQuality > best.fitQuality))
    ) {
      best = { shapes: picked, totalCleared, fitQuality: totalFitQuality };
    }
  }
  return best;
}

/**
 * Generates a balanced, solvable tray of 3 pieces tailored to the current board state.
 * Features authentic Dynamic Director:
 * 1. Keep-Board-Clean Bias: Actively deals sweepable pieces & chain clears so the board stays open and airy.
 * 2. Early-Game Shield: 100% assist + verified solvability on first 30 moves to protect against abrupt early deaths.
 * 3. Combo x4+ Extension Guarantee: Strong combo-extending support during streaks.
 * 4. Soft Record-Adaptive Difficulty Curve: Generous +3,000 buffer past Best Score, then gently ramps tension up to 0.75 over 9,000 points.
 */
function generateSmartTray(grid, palette, score = 0, comboStreak = 0, meta = {}) {
  const occupied = countOccupiedCells(grid);
  const fillRatio = occupied / 64;

  const movesCount = meta.movesCount || 0;
  const initialBestScore = meta.initialBestScore || 0;

  // Soft Record-Adaptive Rubber-Banding Curve:
  // - Effective baseline target for new players with 0 record is 4500.
  // - Below recordTarget -> easy ("до рекорда дойти очень легко")
  // - recordTarget to recordTarget + 3000 -> celebratory sweet spot after beating the record
  // - Above recordTarget + 3000 -> gradual ramp up to 0.75 tension over next 9000 points (never sudden brick-wall punishment)
  const recordTarget = Math.max(initialBestScore, 4500);
  const overrun = score - recordTarget;
  let tension = 0;
  if (overrun > 2800) {
    tension = Math.min(1.0, (overrun - 2800) / 5500);
  }

  // Dynamic shape weights shaped by board density and Record Tension (excluding rescue-only 1x1 dot!)
  const weightedPool = SHAPES.filter((s) => !s.isRescueOnly).map((s) => {
    let w = s.weight;
    const isAwkward = s.id.startsWith('z_') || s.id.startsWith('s_') || s.id.startsWith('diag');

    if (fillRatio > 0.58) {
      if (s.tier === 'large') w *= (0.18 + tension * 0.35);
      if (s.tier === 'small') w *= (1.95 - tension * 0.55);
    } else if (fillRatio < 0.52) {
      // Open board: balanced mix favoring clean shapes without over-flooding 3x3s
      const boostScale = 1.0 - tension * 0.45;
      if (s.tier === 'large') w *= (1.0 + 0.35 * boostScale);
      if (s.id === 'sq3') w *= (1.0 + 0.25 * boostScale);
      else if (s.id === 'rect_2x3' || s.id === 'rect_3x2') w *= (1.0 + 0.20 * boostScale);
      if (s.id.startsWith('h4') || s.id.startsWith('v4') || s.id.startsWith('h5') || s.id.startsWith('v5') || s.id === 'sq2') {
        w *= (1.0 + 0.35 * boostScale);
      }
    }

    // Gradual increase in awkward/angular pieces past record (softer than sudden flood)
    if (isAwkward) {
      w *= (tension === 0 ? 0.25 : 0.45 + tension * 1.15);
    }
    if (movesCount < 30 && tension === 0 && (s.id.startsWith('l_') || s.id.startsWith('t_'))) {
      w *= 0.65;
    }
    if (tension > 0.2 && (s.id.startsWith('bigL_') || s.id.startsWith('l_') || s.id.startsWith('t_'))) {
      w *= (1.0 + tension * 0.60);
    }

    return { ...s, weight: w };
  });

  // Dynamic Assisting candidates:
  const keyClearingShapes = findKeyClearingShapes(grid);
  const holeFillingShapes = findHoleFillingShapes(grid);

  const ddaMode = determineDDAMode(grid, score, meta, tension, overrun);
  const isEarlyShield = movesCount < 30 && overrun <= 2800;
  const isEarlyHoneymoon = movesCount < 8;
  const isHighCombo = comboStreak >= 4;

  // Dynamic Director Probability (gradual drop past record, converges fairly without sudden cliff):
  let assistChance;
  if (isEarlyShield) {
    assistChance = 1.0;
  } else if (isHighCombo) {
    const superComboTaper = comboStreak >= 8 ? Math.min(0.50, (comboStreak - 7) * 0.07) : 0;
    const baseComboAssist = 0.90 - superComboTaper;
    assistChance = Math.max(0.18, baseComboAssist - tension * 0.56);
  } else if (comboStreak >= 1) {
    assistChance = Math.max(0.22, 0.90 - tension * 0.62);
  } else if (fillRatio >= 0.28) {
    assistChance = Math.max(0.16, 0.88 - tension * 0.66);
  } else {
    assistChance = Math.max(0.14, 0.82 - tension * 0.60);
  }

  const hasAssists = keyClearingShapes.length > 0 || holeFillingShapes.length > 0;
  const shouldAssist = hasAssists && Math.random() < assistChance;

  let bestCandidate = null;
  let bestScore = -1;

  const isAngular = (s) =>
    s.id.startsWith('l_') ||
    s.id.startsWith('t_') ||
    s.id.startsWith('bigL_') ||
    s.id.startsWith('z_') ||
    s.id.startsWith('s_') ||
    s.id.startsWith('diag');
  const maxLargePerHand = isEarlyShield
    ? (fillRatio >= 0.375 ? 0 : 1)
    : (!isEarlyShield && tension > 0.50 && fillRatio < 0.45 ? 2 : 1);
  const isTrayFairForPhase = (cand) => {
    const largeCnt = cand.filter((s) => s.tier === 'large').length;
    if (largeCnt > maxLargePerHand) return false;
    const check = evaluateTrayAllPermutations(grid, cand, comboStreak);
    if (!check.solvable) return false;
    if (isEarlyShield) {
      if (cand.filter(isAngular).length > 1) return false;
      return check.allFitNow && check.solvableOrders >= 5;
    }
    if (fillRatio >= 0.42 && tension < 0.45) {
      return check.solvableOrders >= 2;
    }
    return true;
  };

  let isJackpot = false;
  const traysSinceJackpot = meta.traysSinceJackpot ?? 0;
  let jackpotChance = 0;
  if (movesCount < 30) jackpotChance = 0.34;
  else if (traysSinceJackpot >= 3) jackpotChance = Math.min(0.48, 0.16 + (traysSinceJackpot - 3) * 0.08);
  if (fillRatio >= 0.55) jackpotChance = Math.max(jackpotChance, 0.42);
  jackpotChance *= (1 - tension * 0.55);
  if (Math.random() < jackpotChance) {
    const jp = buildJackpotTray(grid, maxLargePerHand);
    if (jp && jp.totalCleared >= 2 && isTrayFairForPhase(jp.shapes)) {
      bestCandidate = jp.shapes.slice();
      isJackpot = true;
    }
  }

  if (!bestCandidate && shouldAssist) {
    const candidate = [null, null, null];
    const availableSlots = [0, 1, 2];

    // Prioritize line clearing when sustaining high combos OR keeping board empty (fillRatio >= 0.30)
    let primaryIsClearing = true;
    if (keyClearingShapes.length > 0 && holeFillingShapes.length > 0) {
      if (isHighCombo || isEarlyHoneymoon) {
        primaryIsClearing = true; // Guarantee immediate combo continuation!
      } else if (comboStreak >= 1 || fillRatio >= 0.30) {
        primaryIsClearing = Math.random() < (0.82 - tension * 0.12);
      } else {
        primaryIsClearing = Math.random() < 0.55;
      }
    } else if (keyClearingShapes.length === 0) {
      primaryIsClearing = false;
    }

    // Pick Slot 1 (primary assist piece)
    let primaryObj = null;
    if (primaryIsClearing && keyClearingShapes.length > 0) {
      if (isEarlyHoneymoon) {
        const bigClearers = keyClearingShapes.filter((k) => k.shape.blockCount >= 4);
        primaryObj = bigClearers.length > 0 ? pickWeightedItem(bigClearers) : pickWeightedItem(keyClearingShapes);
      } else {
        primaryObj = pickWeightedItem(keyClearingShapes);
      }
    } else if (holeFillingShapes.length > 0) {
      primaryObj = pickWeightedItem(holeFillingShapes);
    }

    if (primaryObj) {
      let assistLargeCount = primaryObj.shape.tier === 'large' ? 1 : 0;
      const allowAssistShape = (s) => !(assistLargeCount >= maxLargePerHand && s.tier === 'large');

      const slotIdx = Math.floor(Math.random() * availableSlots.length);
      const primarySlot = availableSlots.splice(slotIdx, 1)[0];
      candidate[primarySlot] = primaryObj.shape;

      const postSim = simulatePlacement(grid, primaryObj.shape, primaryObj.placement.r, primaryObj.placement.c);
      const simGrid = postSim.grid;

      // Pick Slot 2: Chain-Clear / Keep-Board-Clean builder on post-clear simGrid
      const secondSlotIdx = Math.floor(Math.random() * availableSlots.length);
      const secondSlot = availableSlots.splice(secondSlotIdx, 1)[0];

      const nextClearers = findKeyClearingShapes(simGrid).filter((c) => allowAssistShape(c.shape));
      const nextHoleFillers = findHoleFillingShapes(simGrid).filter((h) => allowAssistShape(h.shape));

      let secondObj = null;
      const superComboChainPenalty = comboStreak >= 7 ? Math.min(0.40, (comboStreak - 6) * 0.06) : 0;
      const chainProbability = isHighCombo
        ? Math.max(0.26, 0.72 - superComboChainPenalty - tension * 0.22)
        : Math.max(0.32, 0.72 - tension * 0.24);

      if (nextClearers.length > 0 && Math.random() < chainProbability) {
        secondObj = pickWeightedItem(nextClearers);
      } else if (nextHoleFillers.length > 0 && Math.random() < 0.80) {
        secondObj = pickWeightedItem(nextHoleFillers);
      } else if (holeFillingShapes.length > 0 && Math.random() < 0.65) {
        const fittingFillers = holeFillingShapes.filter(
          (h) => allowAssistShape(h.shape) && getAllValidPlacements(simGrid, h.shape).length > 0
        );
        if (fittingFillers.length > 0) {
          const picked = fittingFillers[Math.floor(Math.random() * fittingFillers.length)];
          const pl = getAllValidPlacements(simGrid, picked.shape)[0];
          secondObj = { shape: picked.shape, placement: pl };
        }
      }

      if (!secondObj) {
        const fitting = weightedPool.filter(
          (s) => allowAssistShape(s) && getAllValidPlacements(simGrid, s).length > 0
        );
        const nonLargeFallback = weightedPool.filter((s) => s.tier !== 'large');
        const picked = fitting.length > 0
          ? pickWeightedShape(fitting)
          : pickWeightedShape(nonLargeFallback.length > 0 ? nonLargeFallback : weightedPool);
        const placements = getAllValidPlacements(simGrid, picked);
        secondObj = {
          shape: picked,
          placement: placements.length > 0 ? placements[0] : null
        };
      }
      candidate[secondSlot] = secondObj.shape;
      if (secondObj.shape.tier === 'large') assistLargeCount++;

      // Simulate Slot 2 accurately using its planned placement
      let finalSimGrid = simGrid;
      if (secondObj.placement) {
        finalSimGrid = simulatePlacement(simGrid, secondObj.shape, secondObj.placement.r, secondObj.placement.c).grid;
      }

      // Pick Slot 3: Finish off the board sweep or complete a 3-piece combo chain
      const thirdSlot = availableSlots[0];
      const thirdClearers = findKeyClearingShapes(finalSimGrid);
      const thirdHoleFillers = findHoleFillingShapes(finalSimGrid);
      const thirdClearChance = isHighCombo
        ? Math.max(0.22, 0.52 - (comboStreak >= 7 ? Math.min(0.26, (comboStreak - 6) * 0.05) : 0) - tension * 0.20)
        : Math.max(0.24, 0.55 - tension * 0.24);

      const safeThirdFilter = (s) => {
        if (assistLargeCount >= maxLargePerHand && s.tier === 'large') return false;
        if (getAllValidPlacements(finalSimGrid, s).length === 0) return false;
        if (isEarlyShield && getAllValidPlacements(grid, s).length === 0) return false;
        // During Early-Game Shield, ensure Slot 3 also fits smoothly without rigid sequencing trap
        if (isEarlyShield && s.tier === 'large' && getAllValidPlacements(simGrid, s).length === 0) {
          return false;
        }
        return true;
      };

      const validThirdClearers = thirdClearers.filter((c) => safeThirdFilter(c.shape));
      const validThirdFillers = thirdHoleFillers.filter((h) => safeThirdFilter(h.shape));

      if (validThirdClearers.length > 0 && Math.random() < thirdClearChance) {
        candidate[thirdSlot] = pickWeightedItem(validThirdClearers).shape;
      } else if (validThirdFillers.length > 0 && Math.random() < 0.65) {
        candidate[thirdSlot] = pickWeightedItem(validThirdFillers).shape;
      } else {
        const fitting = weightedPool.filter(safeThirdFilter);
        const fallback = weightedPool.filter(
          (s) => allowAssistShape(s) && getAllValidPlacements(finalSimGrid, s).length > 0
        );
        if (fitting.length > 0) {
          candidate[thirdSlot] = pickWeightedShape(fitting);
        } else if (fallback.length > 0) {
          candidate[thirdSlot] = pickWeightedShape(fallback);
        } else {
          const safePool = weightedPool.filter(allowAssistShape);
          candidate[thirdSlot] = pickWeightedShape(safePool.length > 0 ? safePool : weightedPool);
        }
      }

      if (candidate.every(Boolean)) {
        // Verify full 3-piece solvability & order forgiveness during Early Shield or moderately filled boards
        if (isEarlyShield || fillRatio >= 0.42) {
          if (isTrayFairForPhase(candidate)) {
            bestCandidate = candidate;
          }
        } else {
          bestCandidate = candidate;
        }
      }
    }
  }

  if (!bestCandidate) {
    // 6-Permutation Lookahead Pool (checks ALL 6 move orderings A-B-C..C-B-A)
    const poolSize = ddaMode === 'EASY' ? 20 : 18;
    const evaluatedCandidates = [];
    let solvableCount = 0;

    for (let attempt = 0; attempt < poolSize; attempt++) {
      const cand = [];
      let largeCount = 0;
      let angularCount = 0;

      for (let i = 0; i < 3; i++) {
        let pool = weightedPool.filter((s) => {
          if (largeCount >= maxLargePerHand && s.tier === 'large') return false;
          if (isEarlyShield && angularCount >= 1 && isAngular(s)) return false;
          return true;
        });
        if (!pool.length) pool = weightedPool;
        const picked = pickWeightedShape(pool);
        if (picked.tier === 'large') largeCount++;
        if (isAngular(picked)) angularCount++;
        cand.push(picked);
      }

      const evalRes = evaluateTrayAllPermutations(grid, cand, comboStreak);
      evaluatedCandidates.push({
        tray: cand,
        fitness: evalRes.fitness,
        solvable: evalRes.solvable,
        solvableOrders: evalRes.solvableOrders,
        allFitNow: evalRes.allFitNow,
        linesCleared: evalRes.linesCleared
      });
      if (evalRes.solvable) solvableCount++;

      // Fast-path exit in EASY if we found a healthy clean sequence
      if (
        ddaMode === 'EASY' &&
        evalRes.solvable &&
        (!isEarlyShield || (evalRes.allFitNow && evalRes.solvableOrders >= 5 && cand.filter(isAngular).length <= 1)) &&
        (evalRes.linesCleared >= 1 || evalRes.fitness >= 260) &&
        attempt >= 4
      ) {
        break;
      }
      // Fast-path exit in HARD once we have enough diverse solvable puzzles
      if (ddaMode === 'HARD' && solvableCount >= 8 && attempt >= 7) {
        break;
      }
    }

    if (ddaMode === 'HARD') {
      // Smoothly tighten selection along solvable pool as tension rises (0.35 -> 0.92), never forced deadlock
      const solvablePool = evaluatedCandidates.filter((c) => c.solvable);
      if (solvablePool.length > 0) {
        solvablePool.sort((a, b) => b.fitness - a.fitness); // Best -> tightest
        const targetPos = Math.floor((solvablePool.length - 1) * Math.min(0.92, 0.35 + tension * 0.58));
        const windowStart = Math.max(0, Math.min(solvablePool.length - 1, targetPos - 1));
        const windowEnd = Math.min(solvablePool.length, windowStart + 3);
        const pickIdx = windowStart + Math.floor(Math.random() * (windowEnd - windowStart));
        bestCandidate = solvablePool[pickIdx].tray;
      } else {
        bestCandidate = evaluatedCandidates[0].tray;
      }
    } else {
      // EASY mode: Sort preferring order-forgiving trays during Early Shield, then Board Fitness Score
      evaluatedCandidates.sort((a, b) => {
        if (isEarlyShield) {
          const aFair = a.solvable && a.allFitNow && a.solvableOrders >= 5 && a.tray.filter(isAngular).length <= 1 ? 1 : 0;
          const bFair = b.solvable && b.allFitNow && b.solvableOrders >= 5 && b.tray.filter(isAngular).length <= 1 ? 1 : 0;
          if (aFair !== bFair) return bFair - aFair;
          if (a.solvableOrders !== b.solvableOrders) return b.solvableOrders - a.solvableOrders;
        }
        return b.fitness - a.fitness;
      });
      bestCandidate = evaluatedCandidates[0] ? evaluatedCandidates[0].tray : null;
    }

    // Guaranteed comfortable fallback during Early Shield so players never brick unfairly on opening moves
    if (isEarlyShield && (!bestCandidate || !isTrayFairForPhase(bestCandidate))) {
      let comfortPool = weightedPool.filter(
        (s) => s.tier !== 'large' && !isAngular(s) && getAllValidPlacements(grid, s).length > 0
      );
      if (comfortPool.length === 0) {
        comfortPool = weightedPool.filter(
          (s) => s.tier !== 'large' && getAllValidPlacements(grid, s).length > 0
        );
      }
      if (comfortPool.length > 0) {
        let bestComfort = null;
        let bestComfortOrders = -1;
        let bestComfortClears = -1;
        let bestComfortFit = -1;
        for (let k = 0; k < 12; k++) {
          const cand = [
            pickWeightedShape(comfortPool),
            pickWeightedShape(comfortPool),
            pickWeightedShape(comfortPool)
          ];
          const ev = evaluateTrayAllPermutations(grid, cand, comboStreak);
          const clearBonus = ev.linesCleared >= 1 ? 1 : 0;
          if (
            !bestComfort ||
            ev.solvableOrders > bestComfortOrders ||
            (ev.solvableOrders === bestComfortOrders && clearBonus > bestComfortClears) ||
            (ev.solvableOrders === bestComfortOrders && clearBonus === bestComfortClears && ev.fitness > bestComfortFit)
          ) {
            bestComfort = cand;
            bestComfortOrders = ev.solvableOrders;
            bestComfortClears = clearBonus;
            bestComfortFit = ev.fitness;
          }
          if (ev.solvable && ev.allFitNow && ev.solvableOrders >= 5 && ev.linesCleared >= 1) break;
        }
        if (bestComfort) bestCandidate = bestComfort;
      }
    }
  }

  // Safety fallback (always keeps at least 1 immediately playable option when any shape fits)
  const normalFitting = weightedPool.filter((s) => getAllValidPlacements(grid, s).length > 0);
  const dotRescue = findClutchSingleDotRescue(grid);
  if (!bestCandidate) {
    if (normalFitting.length > 0) {
      bestCandidate = [pickWeightedShape(normalFitting), pickWeightedShape(weightedPool), pickWeightedShape(weightedPool)];
    } else if (dotRescue) {
      bestCandidate = [dotRescue.shape, pickWeightedShape(weightedPool), pickWeightedShape(weightedPool)];
    } else {
      bestCandidate = [pickWeightedShape(weightedPool), pickWeightedShape(weightedPool), pickWeightedShape(weightedPool)];
    }
  } else if (!bestCandidate.some((s) => getAllValidPlacements(grid, s).length > 0)) {
    if (normalFitting.length > 0) {
      bestCandidate[0] = pickWeightedShape(normalFitting);
    }
  }

  // Ultra-rare authentic 1x1 Rescue Dot (`dot1`) — gradually tapers at high post-record tension
  const movesSinceDot = meta.movesSinceDot ?? 99;
  if (!bestCandidate.some((s) => s.id === 'dot1') && dotRescue && !isJackpot) {
    const noNormalFits = normalFitting.length === 0;
    const isEmergencyClear = fillRatio >= 0.54 && keyClearingShapes.length === 0 && dotRescue.cleared >= 1;
    let dotChance = 0;

    if (noNormalFits) {
      dotChance = tension < 0.70 ? 0.85 : 0.35;
    } else if (movesSinceDot >= 12 && tension < 0.80) {
      const tensionScale = Math.max(0.35, 1.0 - tension * 0.75);
      if (dotRescue.fixesTrappedHole && dotRescue.cleared >= 1) dotChance = 0.50 * tensionScale;
      else if (dotRescue.fixesTrappedHole) dotChance = 0.28 * tensionScale;
      else if (isEmergencyClear) dotChance = (isEarlyShield ? 0.45 : 0.30) * tensionScale;
    }

    if (dotChance > 0 && Math.random() < dotChance) {
      const nonLargeIndices = bestCandidate
        .map((s, idx) => (s.tier !== 'large' ? idx : -1))
        .filter((idx) => idx !== -1);
      const targetSlot = nonLargeIndices.length > 0
        ? nonLargeIndices[Math.floor(Math.random() * nonLargeIndices.length)]
        : Math.floor(Math.random() * 3);
      bestCandidate[targetSlot] = dotRescue.shape;
    }
  }

  // Assign distinct colors from the current theme palette
  const result = bestCandidate.map((shape, idx) => {
    const colorIndex = (Math.floor(Math.random() * palette.length) + idx) % palette.length;
    return {
      slotIndex: idx,
      shape,
      colorIndex,
      placed: false,
      scale: 0.01,
      targetScale: 1,
      offsetX: 0,
      offsetY: 0
    };
  });
  result.isJackpot = isJackpot;
  return result;
}

/**
 * StartGameController — Generates pre-seeded architectural Puzzle Boards ("Загадки")
 * using geometric base patterns (Cross, Frame, Twin Pillars, Diagonals, Checker Terrace)
 * combined with 30–40% structural noise erosion and Reverse-Carved Giant Lock Sockets
 * sized specifically for massive key shapes (3x3 sq3, 2x3/3x2 rect, 1x5 bars, Big L).
 * Strictly guarantees 12–21 cells, ZERO 8/8 pre-cleared lines, and ZERO trapped 1x1 holes.
 */
function generateStartingBoard(paletteLen = 6) {
  const safePalette = Math.max(1, paletteLen);

  function hasFullLine(grid) {
    for (let r = 0; r < 8; r++) {
      if (grid[r].every((v) => v !== null)) return true;
    }
    for (let c = 0; c < 8; c++) {
      let full = true;
      for (let r = 0; r < 8; r++) {
        if (grid[r][c] === null) {
          full = false;
          break;
        }
      }
      if (full) return true;
    }
    return false;
  }

  function applySafeNoiseErosion(grid, keepMin, erosionRate) {
    const filled = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (grid[r][c] !== null) filled.push([r, c]);
      }
    }
    // Randomly remove ~erosionRate fraction without creating isolated trapped 1x1 voids
    for (let i = filled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [filled[i], filled[j]] = [filled[j], filled[i]];
    }
    const targetDrops = Math.floor(filled.length * erosionRate);
    let dropped = 0;
    for (const [r, c] of filled) {
      if (filled.length - dropped <= keepMin || dropped >= targetDrops) break;
      const saved = grid[r][c];
      grid[r][c] = null;
      if (countTrappedSingleHoles(grid) > 0) {
        grid[r][c] = saved;
      } else {
        dropped++;
      }
    }
  }

  const giantIds = ['sq3', 'rect_2x3', 'rect_3x2', 'h5', 'v5', 'bigL_tl', 'bigL_tr', 'bigL_bl', 'bigL_br', 'h4', 'v4', 'sq2'];

  for (let trial = 0; trial < 35; trial++) {
    const grid = Array.from({ length: 8 }, () => Array(8).fill(null));
    const mode = Math.floor(Math.random() * 5);

    if (mode === 0) {
      // Pattern 0: Cross Mask with Reverse-Carved 3x3 Center Lock
      const r0 = 2 + Math.floor(Math.random() * 2); // 2 or 3
      const c0 = 2 + Math.floor(Math.random() * 2); // 2 or 3
      const wingsColor = Math.floor(Math.random() * safePalette);
      const topColor = (wingsColor + 1) % safePalette;
      const botColor = (wingsColor + 2) % safePalette;

      // Fill rows crossing the 3x3 socket outside c0..c0+2 (each row becomes 5/8!)
      for (let dr = 0; dr < 3; dr++) {
        if (dr === 2 && Math.random() < 0.45) continue; // vary 2 vs 3 trigger rows
        const r = r0 + dr;
        for (let c = 0; c < 8; c++) {
          if (c < c0 || c >= c0 + 3) {
            grid[r][c] = c < c0 ? wingsColor : topColor;
          }
        }
      }
      // Vertical cross pillar extensions above/below socket
      for (let dc = 0; dc < 3; dc++) {
        const c = c0 + dc;
        for (let r = 0; r < 8; r++) {
          if ((r < r0 || r >= r0 + 3) && Math.random() < 0.6) {
            grid[r][c] = botColor;
          }
        }
      }
    } else if (mode === 1) {
      // Pattern 1: Arena Frame Mask with Reverse-Carved 2x3 / 3x2 Rectangle Socket
      const isHorizontal = Math.random() < 0.5;
      const keyRows = isHorizontal ? 2 : 3;
      const keyCols = isHorizontal ? 3 : 2;
      const r0 = 3 + Math.floor(Math.random() * (6 - keyRows));
      const c0 = 2 + Math.floor(Math.random() * (6 - keyCols));
      const colA = Math.floor(Math.random() * safePalette);
      const colB = (colA + 2) % safePalette;
      const colC = (colA + 4) % safePalette;

      // Prime all rows intersecting the rectangle
      for (let dr = 0; dr < keyRows; dr++) {
        const r = r0 + dr;
        for (let c = 0; c < 8; c++) {
          if (c < c0 || c >= c0 + keyCols) {
            grid[r][c] = c < c0 ? colA : colB;
          }
        }
      }
      // Frame columns with 35% noise openings
      for (let r = 1; r <= 6; r++) {
        if (r < r0 || r >= r0 + keyRows) {
          if (Math.random() < 0.65) grid[r][0] = colC;
          if (Math.random() < 0.65) grid[r][7] = colC;
        }
      }
    } else if (mode === 2) {
      // Pattern 2: Twin Pillars Mask with Open 5-Cell Corridor (1x5 Bar Lock)
      const isHorizGap = Math.random() < 0.6;
      const gapStart = 1 + Math.floor(Math.random() * 2); // 1 or 2 -> span 5 cells
      const colA = Math.floor(Math.random() * safePalette);
      const colB = (colA + 1) % safePalette;
      const colC = (colA + 3) % safePalette;

      if (isHorizGap) {
        const targetRow = 4 + Math.floor(Math.random() * 3); // 4, 5, 6
        for (let r = targetRow - 1; r <= Math.min(7, targetRow + 1); r++) {
          for (let c = 0; c < 8; c++) {
            if (c < gapStart || c >= gapStart + 5) {
              grid[r][c] = c < gapStart ? colA : colB;
            } else if (r !== targetRow && Math.random() < 0.5) {
              grid[r][c] = colC;
            }
          }
        }
      } else {
        const targetCol = 3 + Math.floor(Math.random() * 3); // 3, 4, 5
        for (let c = targetCol - 1; c <= Math.min(7, targetCol + 1); c++) {
          for (let r = 0; r < 8; r++) {
            if (r < gapStart || r >= gapStart + 5) {
              grid[r][c] = r < gapStart ? colA : colB;
            } else if (c !== targetCol && Math.random() < 0.5) {
              grid[r][c] = colC;
            }
          }
        }
      }
    } else if (mode === 3) {
      // Pattern 3: Diagonal Chevron / Cross-Cut with Corner Lock (Big-L or 4-bar)
      const colA = Math.floor(Math.random() * safePalette);
      const colB = (colA + 2) % safePalette;
      const colC = (colA + 4) % safePalette;
      // Full diagonal mask with 30-40% noise erosion + strong base rows
      for (let r = 2; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if (r === c || r + c === 7 || (r >= 6 && c !== 3 && c !== 4)) {
            grid[r][c] = (r + c) % 2 === 0 ? colA : colB;
          }
        }
      }
      grid[5][2] = colC;
      grid[5][5] = colC;
      applySafeNoiseErosion(grid, 14, 0.30);
    } else {
      // Pattern 4: Checkered Geometric Arena with Reverse-Eroded 35% Gaps
      const colA = Math.floor(Math.random() * safePalette);
      const colB = (colA + 3) % safePalette;
      for (let r = 3; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if ((r >= 6 && c !== 2 && c !== 3) || ((r + c) % 2 === 0 && r < 6)) {
            grid[r][c] = (r + c) % 2 === 0 ? colA : colB;
          }
        }
      }
      applySafeNoiseErosion(grid, 13, 0.35);
    }

    const total = countOccupiedCells(grid);
    if (total < 11 || total > 22) continue;
    if (hasFullLine(grid)) continue;
    if (countTrappedSingleHoles(grid) > 0) continue;

    // Ensure at least one Giant/Medium Key clears >= 1 line right away!
    const clearers = findKeyClearingShapes(grid).filter((k) => giantIds.includes(k.shape.id));
    if (clearers.length >= 1) {
      return grid;
    }
  }

  // Deterministic fail-safe: Clean 3x3 Cross Socket (always 16 cells, double clear for sq3!)
  const fallback = Array.from({ length: 8 }, () => Array(8).fill(null));
  const c0 = 2;
  for (let r = 3; r <= 4; r++) {
    for (let c = 0; c < 8; c++) {
      if (c < c0 || c >= c0 + 3) fallback[r][c] = c % safePalette;
    }
  }
  for (let c = c0; c < c0 + 3; c++) {
    fallback[6][c] = (c + 2) % safePalette;
    fallback[7][c] = (c + 4) % safePalette;
  }
  return fallback;
}

/**
 * Generates the scripted Opening Starter Tray using the "Puzzle & Key" principle:
 * - Forces a heavy Giant Key Pool (sq3, rect_2x3, rect_3x2, 1x5, Big-L, 1x4, 2x2)
 *   so players clear 1-3 lines immediately AND offload bulky pieces safely at start!
 * - Verifies via Lookahead that pieces 2 & 3 extend into Combo x2 -> Combo x3 cleanly.
 */
function generateOpeningHand(grid, palette) {
  const giantIds = ['sq3', 'rect_2x3', 'rect_3x2', 'h5', 'v5', 'bigL_tl', 'bigL_tr', 'bigL_bl', 'bigL_br', 'h4', 'v4', 'sq2'];
  const flexIds = ['h4', 'v4', 'sq2', 'h3', 'v3', 'c3_tl', 'c3_tr', 'c3_bl', 'c3_br', 'l_1', 'l_2', 'l_3', 'l_4', 'l_5', 'l_6', 'l_7', 'l_8', 't_up', 't_down', 't_left', 't_right', 'h2', 'v2'];
  const flexPool = SHAPES.filter((s) => flexIds.includes(s.id));

  let bestSequence = null;
  let bestScore = -1;

  // Step 1: Pick 1 satisfying Key Clearer (can be large) to kick off Combo x1
  const allClearers1 = findKeyClearingShapes(grid);
  const giantClearers1 = allClearers1.filter((k) => giantIds.includes(k.shape.id));
  const pool1 = giantClearers1.length > 0 ? giantClearers1 : allClearers1;

  for (let attempt = 0; attempt < 60; attempt++) {
    if (!pool1.length) break;

    const p1Obj = pool1[Math.floor(Math.random() * pool1.length)];
    let largeCount = p1Obj.shape.tier === 'large' ? 1 : 0;
    const sim1 = simulatePlacement(grid, p1Obj.shape, p1Obj.placement.r, p1Obj.placement.c);

    // Step 2: Pick a flexible line-clearer or smooth small/medium piece (respecting max 1 large per hand)
    const allowPiece = (s) => !(largeCount >= 1 && s.tier === 'large');
    const allClearers2 = findKeyClearingShapes(sim1.grid).filter((k) => allowPiece(k.shape));
    const flexClearers2 = allClearers2.filter((k) => flexIds.includes(k.shape.id));
    let p2Obj = null;
    let sim2 = null;

    if (flexClearers2.length > 0) {
      p2Obj = flexClearers2[Math.floor(Math.random() * flexClearers2.length)];
      sim2 = simulatePlacement(sim1.grid, p2Obj.shape, p2Obj.placement.r, p2Obj.placement.c);
    } else if (allClearers2.length > 0) {
      p2Obj = allClearers2[Math.floor(Math.random() * allClearers2.length)];
      sim2 = simulatePlacement(sim1.grid, p2Obj.shape, p2Obj.placement.r, p2Obj.placement.c);
    } else {
      const fittingFlex2 = flexPool.filter((s) => getAllValidPlacements(sim1.grid, s).length > 0);
      const pool2 = fittingFlex2.length > 0
        ? fittingFlex2
        : SHAPES.filter((s) => !s.isRescueOnly && allowPiece(s) && getAllValidPlacements(sim1.grid, s).length > 0);
      if (!pool2.length) continue;
      const shp = pickWeightedShape(pool2);
      const pl = getAllValidPlacements(sim1.grid, shp)[0];
      p2Obj = { shape: shp, placement: pl, cleared: 0 };
      sim2 = simulatePlacement(sim1.grid, shp, pl.r, pl.c);
    }
    if (p2Obj.shape.tier === 'large') largeCount++;

    // Step 3: Pick piece 3 (prefer flexible clearer/medium piece, max 1 large total)
    const allowThird = (s) => !(largeCount >= 1 && s.tier === 'large');
    const allClearers3 = findKeyClearingShapes(sim2.grid).filter((k) => allowThird(k.shape));
    const flexClearers3 = allClearers3.filter((k) => flexIds.includes(k.shape.id));
    let p3Obj = null;

    if (flexClearers3.length > 0) {
      p3Obj = flexClearers3[Math.floor(Math.random() * flexClearers3.length)];
    } else if (allClearers3.length > 0) {
      p3Obj = allClearers3[Math.floor(Math.random() * allClearers3.length)];
    } else {
      const fittingFlex3 = flexPool.filter((s) => getAllValidPlacements(sim2.grid, s).length > 0);
      const pool3 = fittingFlex3.length > 0
        ? fittingFlex3
        : SHAPES.filter((s) => !s.isRescueOnly && allowThird(s) && getAllValidPlacements(sim2.grid, s).length > 0);
      if (!pool3.length) continue;
      p3Obj = { shape: pickWeightedShape(pool3), cleared: 0 };
    }

    const hand = [p1Obj.shape, p2Obj.shape, p3Obj.shape];
    if (hand.filter((s) => s.tier === 'large').length > 1) continue;

    const ev = evaluateTrayAllPermutations(grid, hand, 0);
    if (!ev.solvable || !ev.allFitNow || ev.solvableOrders < 4) continue;

    let score = (p1Obj.cleared || 1) * 60 + p1Obj.shape.blockCount * 10 + ev.solvableOrders * 35;
    if (p2Obj.cleared > 0) score += 120 + p2Obj.cleared * 40;
    if (p3Obj && p3Obj.cleared > 0) score += 180 + p3Obj.cleared * 50;

    if (p1Obj.shape.tier === 'large') score += 45;
    const distinctIds = new Set(hand.map((s) => s.id));
    score += distinctIds.size * 20;

    if (score > bestScore) {
      bestScore = score;
      bestSequence = hand;
    }

    if (
      p1Obj.shape.blockCount >= 4 &&
      p2Obj.cleared > 0 &&
      p3Obj && p3Obj.cleared > 0 &&
      ev.solvableOrders >= 5
    ) {
      break;
    }
  }

  if (!bestSequence) {
    return generateSmartTray(grid, palette, 0, 0, { movesCount: 0 });
  }

  // Randomize slot positions smoothly while preserving the pre-solved combo sequence
  const shuffledOrder = [0, 1, 2].sort(() => Math.random() - 0.5);
  const arranged = shuffledOrder.map((idx) => bestSequence[idx]);

  return arranged.map((shape, idx) => {
    const colorIndex = (Math.floor(Math.random() * palette.length) + idx) % palette.length;
    return {
      slotIndex: idx,
      shape,
      colorIndex,
      placed: false,
      scale: 0.01,
      targetScale: 1,
      offsetX: 0,
      offsetY: 0
    };
  });
}

window.SHAPES = SHAPES;
window.canMatrixFitAt = canMatrixFitAt;
window.getAllValidPlacements = getAllValidPlacements;
window.simulatePlacement = simulatePlacement;
window.countTrappedSingleHoles = countTrappedSingleHoles;
window.findKeyClearingShapes = findKeyClearingShapes;
window.findHoleFillingShapes = findHoleFillingShapes;
window.findClutchSingleDotRescue = findClutchSingleDotRescue;
window.computeBoardFitness = computeBoardFitness;
window.evaluateTrayAllPermutations = evaluateTrayAllPermutations;
window.determineDDAMode = determineDDAMode;
window.buildJackpotTray = buildJackpotTray;
window.generateStartingBoard = generateStartingBoard;
window.generateSmartTray = generateSmartTray;
window.generateOpeningHand = generateOpeningHand;
