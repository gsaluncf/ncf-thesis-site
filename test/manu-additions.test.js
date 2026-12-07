// @vitest-environment jsdom

import { afterEach, describe, expect, it } from "vitest";
import { enhanceDashboard } from "../src/enhance.js";
import { newHandouts, newHelpLinks } from "../src/manu-additions.js";

afterEach(() => {
  document.body.replaceChildren();
});

function resourcesFixture() {
  document.body.innerHTML = `
    <div id="root">
      <nav><button aria-current="page">Resources &amp; Tools</button></nav>
      <main>
        <div class="grid grid-cols-9"><a href="#section-ncf" class="tile">NCF</a><a href="#section-integrity" class="tile">Academic Integrity</a></div>
        <section id="section-ncf"><button>Official NCF Resources</button><div class="rounded-b-xl"><div class="grid"></div></div></section>
        <section id="section-templates"><button>Templates</button><div class="rounded-b-xl"><div class="space-y-3">
          <div class="bg-white rounded-xl"><button><h5>Transforming Weak Verbs to Strong</h5></button></div>
        </div></div></section>
        <section id="section-other"><button>Other</button></section>
        <section id="section-integrity"><button>Academic Integrity</button></section>
        <section id="section-help"><button>Get Help</button><div class="rounded-b-xl"><div class="grid"><a href="https://owl.purdue.edu/" class="help-card">Purdue OWL</a></div></div></section>
      </main>
    </div>`;
}

describe("Manu's December 2026 additions", () => {
  it("adds the statistics and graduate school sections, tiles, handouts, SRTG callout, and help links once", () => {
    resourcesFixture();

    enhanceDashboard(document);
    enhanceDashboard(document);

    const ids = [...document.querySelectorAll("main section[id]")].map((section) => section.id);
    expect(ids.slice(-4, -1)).toEqual(["section-stats", "section-gradschool", "section-integrity"]);
    expect(document.querySelectorAll("[data-thesis-added-tile]")).toHaveLength(2);
    expect(document.querySelector('a[href="#section-integrity"]').previousElementSibling.textContent).toContain("Grad School");
    expect(document.querySelectorAll("[data-thesis-added-handout]")).toHaveLength(newHandouts.length);
    expect(document.querySelectorAll("[data-thesis-added-srtg]")).toHaveLength(1);
    expect(document.querySelectorAll("[data-thesis-added-help]")).toHaveLength(newHelpLinks.length);
    expect(document.querySelector("[data-thesis-added-help]").className).toBe("help-card");
  });

  it("opens added sections from their tile and toggles handout previews", () => {
    resourcesFixture();
    enhanceDashboard(document);

    const stats = document.getElementById("section-stats");
    expect(stats.querySelector(":scope > div").hidden).toBe(true);
    document.querySelector('[data-thesis-added-tile][href="#section-stats"]').click();
    expect(stats.querySelector(":scope > div").hidden).toBe(false);
    expect(stats.querySelector(":scope > button").getAttribute("aria-expanded")).toBe("true");

    const card = document.querySelector('[data-thesis-added-handout="Verb-Tense-Handout.pdf"]');
    card.querySelector(":scope > button").click();
    expect(card.querySelector(":scope > div").hidden).toBe(false);
    expect(card.querySelector('a[href="./handouts/Verb-Tense-Handout.pdf"]').textContent).toContain("Download PDF");
  });
});
