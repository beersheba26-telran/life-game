import { describe, expect, it } from "vitest";
import LifeGameService from "./LifeGameService";

describe("LifeGameService", () => {
  it("returns a 3x3 bounded matrix for a center cell in a 5x5 matrix", () => {
    const matrix = [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18, 19, 20],
      [21, 22, 23, 24, 25],
    ];

    const service = new LifeGameService(matrix);

    expect(service.getBounderMatrix(2, 2)).toEqual([
      [7, 8, 9],
      [12, 13, 14],
      [17, 18, 19],
    ]);
  });

  it("returns padded bounded matrix data for a corner cell in a 5x5 matrix", () => {
    const matrix = [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18, 19, 20],
      [21, 22, 23, 24, 25],
    ];

    const service = new LifeGameService(matrix);

    expect(service.getBounderMatrix(0, 0)).toEqual([[0], [1, 2], [6, 7]]);
  });

  it("counts neighbours correctly for a center cell in a 5x5 matrix", () => {
    const matrix = [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ];

    const service = new LifeGameService(matrix);

    expect(service.getCountNeighbours(1, 2, 2)).toBe(4);
  });

  it("evolves a 5x5 blinker pattern to the next generation", () => {
    const matrix = [
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ];

    const service = new LifeGameService(matrix);

    expect(service.nextMatrix()).toEqual([
      [0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });

  it("keeps a 2x2 block still-life unchanged in a 5x5 matrix", () => {
    const matrix = [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ];

    const service = new LifeGameService(matrix);

    expect(service.nextMatrix()).toEqual([
      [0, 0, 0, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
    expect(service.matrix).toEqual([
      [0, 0, 0, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });
});
