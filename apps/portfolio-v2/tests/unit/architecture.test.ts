import { describe, expect, it } from "vitest";
import projects from "../../src/data/projects.json";
import {
  architectureDiagrams,
  edgeLabelPlate,
  getArchitectureDiagram,
} from "../../src/data/architecture-diagrams";

const projectIds = projects.map(({ id }) => id);

describe("architecture diagrams", () => {
  it("covers every documented project with a desktop and compact layout", () => {
    expect(Object.keys(architectureDiagrams).sort()).toEqual(
      [...projectIds].sort(),
    );

    for (const id of projectIds) {
      const diagram = getArchitectureDiagram(id);
      expect(diagram.title.length).toBeGreaterThan(0);
      expect(diagram.legendNote.length).toBeGreaterThan(0);
      expect(diagram.desktop.nodes.length).toBeGreaterThan(1);
      expect(diagram.compact.nodes.length).toBe(diagram.desktop.nodes.length);
    }
  });

  it("keeps connectors, nodes and boundaries inside each canvas", () => {
    for (const diagram of Object.values(architectureDiagrams)) {
      for (const layout of [diagram.desktop, diagram.compact]) {
        const nodeIds = layout.nodes.map(({ id }) => id);
        expect(new Set(nodeIds).size).toBe(nodeIds.length);

        for (const node of layout.nodes) {
          expect(node.x).toBeGreaterThanOrEqual(0);
          expect(node.y).toBeGreaterThanOrEqual(0);
          expect(node.x + node.w).toBeLessThanOrEqual(layout.width);
          expect(node.y + node.h).toBeLessThanOrEqual(layout.height);
          expect(node.title.length).toBeGreaterThan(0);
          expect(node.detail.length).toBeGreaterThan(0);
        }

        for (const zone of layout.zones) {
          expect(zone.x + zone.w).toBeLessThanOrEqual(layout.width);
          expect(zone.y + zone.h).toBeLessThanOrEqual(layout.height);
        }

        for (const edge of layout.edges) {
          expect(nodeIds).toContain(edge.from);
          expect(nodeIds).toContain(edge.to);
          expect(edge.from).not.toBe(edge.to);
        }
      }
    }
  });

  it("keeps connector labels clear of nodes and canvas edges", () => {
    for (const diagram of Object.values(architectureDiagrams)) {
      const layouts = [
        { name: "desktop", layout: diagram.desktop },
        { name: "compact", layout: diagram.compact },
      ];

      for (const { name, layout } of layouts) {
        for (const edge of layout.edges) {
          if (!edge.label) continue;
          if (!edge.labelAt) {
            throw new Error(`Edge ${edge.from} → ${edge.to} needs labelAt.`);
          }

          const [labelX, labelY] = edge.labelAt;
          const plate = edgeLabelPlate(edge.label, name === "compact");
          const left = labelX - plate.width / 2;
          const right = labelX + plate.width / 2;
          const top = labelY - plate.height / 2;
          const bottom = labelY + plate.height / 2;

          expect(left).toBeGreaterThanOrEqual(0);
          expect(right).toBeLessThanOrEqual(layout.width);
          expect(top).toBeGreaterThanOrEqual(0);
          expect(bottom).toBeLessThanOrEqual(layout.height);

          for (const node of layout.nodes) {
            const overlaps =
              left < node.x + node.w &&
              right > node.x &&
              top < node.y + node.h &&
              bottom > node.y;
            expect(
              overlaps,
              `${diagram.id} ${name}: "${edge.label}" overlaps ${node.id}`,
            ).toBe(false);
          }
        }
      }
    }
  });

  it("uses a project-specific palette and texture for every diagram", () => {
    const diagrams = Object.values(architectureDiagrams);
    const backgrounds = new Set(diagrams.map(({ theme }) => theme.background));
    const textures = new Set(diagrams.map(({ theme }) => theme.texture));

    expect(backgrounds.size).toBe(diagrams.length);
    expect(textures.size).toBeGreaterThan(3);
  });
});
