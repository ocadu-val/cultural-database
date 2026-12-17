"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";

/* ─── Types ─────────────────────────────────────────────────────────────── */

interface TaxNode extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  level: number;
  category: string;
}

interface TaxLink extends d3.SimulationLinkDatum<TaxNode> {
  source: string | TaxNode;
  target: string | TaxNode;
}

type CategoryType = "cultural" | "transversal" | "related";

/* ─── Category colours ───────────────────────────────────────────────────── */

const COLORS: Record<string, string> = {
  root: "#1e293b",
  linguistic: "#0ea5e9",
  "performing-arts": "#6366f1",
  events: "#3b82f6",
  "film-audiovisual": "#f97316",
  "digital-media": "#eab308",
  "written-published": "#22c55e",
  "music-sound": "#14b8a6",
  "heritage-libraries": "#a855f7",
  "visual-arts": "#84cc16",
  "applied-arts": "#ef4444",
  "hip-hop": "#10b981",
  governance: "#64748b",
  education: "#64748b",
  archiving: "#64748b",
  equipment: "#64748b",
  "indigenous-art": "#64748b",
  "public-art": "#64748b",
  "community-art": "#64748b",
  "deaf-disability": "#64748b",
  tourism: "#0d9488",
  sports: "#0d9488",
};

const TRANSVERSAL_CATEGORY_IDS = new Set([
  "governance",
  "education",
  "archiving",
  "equipment",
  "indigenous-art",
  "public-art",
  "community-art",
  "deaf-disability",
]);

const RELATED_CATEGORY_IDS = new Set(["tourism", "sports"]);

const CATEGORY_ORDER = [
  "performing-arts",
  "music-sound",
  "hip-hop",
  "linguistic",
  "events",
  "film-audiovisual",
  "digital-media",
  "written-published",
  "visual-arts",
  "heritage-libraries",
  "applied-arts",
  "governance",
  "education",
  "archiving",
  "equipment",
  "indigenous-art",
  "public-art",
  "community-art",
  "deaf-disability",
  "tourism",
  "sports",
] as const;

const LEGEND = [
  { id: "cultural", label: "Cultural categories", color: "linear-gradient(90deg, #0ea5e9, #6366f1, #22c55e, #f97316)" },
  { id: "transversal", label: "Transversal categories", color: "#64748b" },
  { id: "related", label: "Related categories", color: "#0d9488" },
];

const getCategoryType = (category: string): CategoryType => {
  if (TRANSVERSAL_CATEGORY_IDS.has(category)) return "transversal";
  if (RELATED_CATEGORY_IDS.has(category)) return "related";
  return "cultural";
};

const getNodeFillOpacity = (level: number) => (level === 1 ? 0.88 : level === 2 ? 0.65 : 0.55);
const getBaseLinkStrokeOpacity = (sourceLevel: number) => (sourceLevel === 0 ? 0.18 : sourceLevel === 1 ? 0.5 : 0.35);
const getBaseLinkStrokeWidth = (sourceLevel: number) => (sourceLevel <= 1 ? 1.5 : 1);
const getBaseNodeStrokeWidth = (level: number) => (level === 0 ? 3 : level === 1 ? 1.5 : 0.75);

/* ─── Node radius by level ───────────────────────────────────────────────── */

function nodeRadius(level: number) {
  return [40, 26, 14, 9, 6][level] ?? 5;
}

/* ─── Taxonomy data ──────────────────────────────────────────────────────── */

const RAW_NODES: Array<{ id: string; name: string; level: number; category: string }> = [
  // Root — visible anchor node
  { id: "root", name: "Cultural Taxonomy", level: 0, category: "root" },

  // ── Level 1 ────────────────────────────────────────────────────────────
  { id: "linguistic", name: "Linguistic", level: 1, category: "linguistic" },
  { id: "performing-arts", name: "Performing Arts", level: 1, category: "performing-arts" },
  { id: "events", name: "Events", level: 1, category: "events" },
  { id: "film-audiovisual", name: "Film and Audiovisual", level: 1, category: "film-audiovisual" },
  { id: "digital-media", name: "Digital and Media Arts", level: 1, category: "digital-media" },
  { id: "written-published", name: "Literary Arts and Library", level: 1, category: "written-published" },
  { id: "music-sound", name: "Music and Sound Arts", level: 1, category: "music-sound" },
  { id: "heritage-libraries", name: "Heritage and Libraries", level: 1, category: "heritage-libraries" },
  { id: "visual-arts", name: "Visual Arts", level: 1, category: "visual-arts" },
  { id: "applied-arts", name: "Applied Arts", level: 1, category: "applied-arts" },
  { id: "hip-hop", name: "Hip Hop and Urban Arts", level: 1, category: "hip-hop" },
  { id: "governance", name: "Governance, Funding and Professional Support", level: 1, category: "governance" },
  { id: "education", name: "Education and Training", level: 1, category: "education" },
  { id: "archiving", name: "Archiving and Preserving", level: 1, category: "archiving" },
  { id: "equipment", name: "Equipment and Supporting Materials", level: 1, category: "equipment" },
  { id: "indigenous-art", name: "Indigenous Art", level: 1, category: "indigenous-art" },
  { id: "public-art", name: "Public Art", level: 1, category: "public-art" },
  { id: "community-art", name: "Community Art", level: 1, category: "community-art" },
  { id: "deaf-disability", name: "Deaf and Disability Arts", level: 1, category: "deaf-disability" },
  { id: "tourism", name: "Tourism", level: 1, category: "tourism" },
  { id: "sports", name: "Sports and Recreation", level: 1, category: "sports" },

  // ── Level 2 — Performing Arts ────────────────────────────────────────
  { id: "dance", name: "Dance", level: 2, category: "performing-arts" },
  { id: "theatre", name: "Theatre", level: 2, category: "performing-arts" },
  { id: "circus-art", name: "Circus Art", level: 2, category: "performing-arts" },

  // ── Level 2 — Events ──────────────────────────────────────────────────
  { id: "festivals", name: "Festivals and Celebration", level: 2, category: "events" },
  { id: "live-events", name: "Live Events", level: 2, category: "events" },

  // ── Level 2 — Film and Audiovisual ────────────────────────────────────
  { id: "motion-picture", name: "Motion Picture", level: 2, category: "film-audiovisual" },
  { id: "broadcasting", name: "Broadcasting and Distribution", level: 2, category: "film-audiovisual" },

  // ── Level 2 — Digital and Media Arts ─────────────────────────────────
  { id: "robotics", name: "Robotics", level: 2, category: "digital-media" },
  { id: "game", name: "Game", level: 2, category: "digital-media" },
  { id: "interactive-media", name: "Interactive Media", level: 2, category: "digital-media" },
  { id: "augmented-reality", name: "Augmented Mixed Reality", level: 2, category: "digital-media" },
  { id: "virtual-reality", name: "Virtual Reality", level: 2, category: "digital-media" },
  { id: "animation", name: "Animation", level: 2, category: "digital-media" },

  // ── Level 2 — Written and Published Works ────────────────────────────
  { id: "literature", name: "Literature", level: 2, category: "written-published" },
  { id: "essay", name: "Essay", level: 2, category: "written-published" },
  { id: "periodicals", name: "Periodicals", level: 2, category: "written-published" },
  { id: "collected-info", name: "Collected Information", level: 2, category: "written-published" },
  { id: "books", name: "Books", level: 2, category: "written-published" },
  { id: "other-published", name: "Other Published Works", level: 2, category: "written-published" },
  { id: "story-telling", name: "Story Telling", level: 2, category: "written-published" },
  { id: "spoken-words", name: "Spoken Words", level: 2, category: "written-published" },

  // ── Level 2 — Music and Sound Arts ───────────────────────────────────
  { id: "music-publishing", name: "Music Publishing", level: 2, category: "music-sound" },
  { id: "sound-recording", name: "Sound Recording", level: 2, category: "music-sound" },

  // ── Level 2 — Heritage and Libraries ─────────────────────────────────
  { id: "archives", name: "Archives", level: 2, category: "heritage-libraries" },
  { id: "libraries", name: "Libraries", level: 2, category: "heritage-libraries" },
  { id: "cultural-heritage", name: "Cultural Heritage", level: 2, category: "heritage-libraries" },
  { id: "natural-heritage", name: "Natural Heritage", level: 2, category: "heritage-libraries" },

  // ── Level 2 — Visual Arts ─────────────────────────────────────────────
  { id: "performance-art", name: "Performance", level: 2, category: "visual-arts" },
  { id: "original-visual", name: "Original Visual Art", level: 2, category: "visual-arts" },
  { id: "art-reproductions", name: "Art Reproductions", level: 2, category: "visual-arts" },
  { id: "photography", name: "Photography", level: 2, category: "visual-arts" },
  { id: "sculpture", name: "Sculpture", level: 2, category: "visual-arts" },
  { id: "mixed-media", name: "Mixed Media", level: 2, category: "visual-arts" },
  { id: "textile-art", name: "Textile Art", level: 2, category: "visual-arts" },
  { id: "ceramic-art", name: "Ceramic Art", level: 2, category: "visual-arts" },
  { id: "glass-art", name: "Glass Art", level: 2, category: "visual-arts" },
  { id: "installations", name: "Installations", level: 2, category: "visual-arts" },
  { id: "mural", name: "Mural", level: 2, category: "visual-arts" },
  { id: "printmaking", name: "Printmaking", level: 2, category: "visual-arts" },
  { id: "stencil", name: "Stencil", level: 2, category: "visual-arts" },
  { id: "graffiti", name: "Graffiti and Street Arts", level: 2, category: "visual-arts" },

  // ── Level 2 — Applied Arts ────────────────────────────────────────────
  { id: "graphic-design", name: "Graphic Design", level: 2, category: "applied-arts" },
  { id: "advertising", name: "Advertising", level: 2, category: "applied-arts" },
  { id: "architecture", name: "Architecture", level: 2, category: "applied-arts" },
  { id: "crafts", name: "Crafts", level: 2, category: "applied-arts" },
  { id: "fashion", name: "Fashion", level: 2, category: "applied-arts" },
  { id: "industrial-design", name: "Industrial Design", level: 2, category: "applied-arts" },
  { id: "interior-design", name: "Interior Design", level: 2, category: "applied-arts" },

  // ── Level 2 — Governance ──────────────────────────────────────────────
  { id: "funding-sponsorship", name: "Funding and Sponsorship", level: 2, category: "governance" },
  { id: "professional-support", name: "Professional Support", level: 2, category: "governance" },
  { id: "overview-culture", name: "Overview Culture and Media", level: 2, category: "governance" },
  { id: "governance-node", name: "Governance", level: 2, category: "governance" },
  { id: "culture-health", name: "Culture and Health", level: 2, category: "governance" },
  { id: "culture-economy", name: "Culture Economy", level: 2, category: "governance" },
  { id: "culture-workers", name: "Culture Workers", level: 2, category: "governance" },

  // ── Level 2 — Deaf and Disability Arts ───────────────────────────────
  { id: "deaf-arts", name: "Deaf Arts", level: 2, category: "deaf-disability" },
  { id: "disability-arts", name: "Disability or Mad Arts", level: 2, category: "deaf-disability" },

  // ── Level 2 — Tourism ─────────────────────────────────────────────────
  { id: "tourist-services", name: "Tourist Services", level: 2, category: "tourism" },
  { id: "hospitality", name: "Hospitality and Accommodation", level: 2, category: "tourism" },

  // ── Level 2 — Sports and Recreation ──────────────────────────────────
  { id: "sports-node", name: "Sports", level: 2, category: "sports" },
  { id: "physical-fitness", name: "Physical Fitness and Wellbeing", level: 2, category: "sports" },
  { id: "theme-parks", name: "Amusement and Theme Parks", level: 2, category: "sports" },
  { id: "parks", name: "Parks", level: 2, category: "sports" },
  { id: "gambling", name: "Gambling", level: 2, category: "sports" },

  // ── Level 3 — Film ────────────────────────────────────────────────────
  { id: "feature-films", name: "Feature Films", level: 3, category: "film-audiovisual" },
  { id: "series", name: "Series", level: 3, category: "film-audiovisual" },
  { id: "shorts", name: "Shorts", level: 3, category: "film-audiovisual" },
  { id: "streaming", name: "Streaming", level: 3, category: "film-audiovisual" },

  // ── Level 3 — Written and Published ──────────────────────────────────
  { id: "poetry", name: "Poetry", level: 3, category: "written-published" },
  { id: "novels", name: "Novels", level: 3, category: "written-published" },
  { id: "plays", name: "Plays", level: 3, category: "written-published" },
  { id: "bulletin", name: "Bulletin", level: 3, category: "written-published" },
  { id: "newspapers", name: "Newspapers", level: 3, category: "written-published" },
  { id: "magazines", name: "Magazines", level: 3, category: "written-published" },
  { id: "zines", name: "Zines", level: 3, category: "written-published" },
  { id: "journals", name: "Journals", level: 3, category: "written-published" },
  { id: "folklore", name: "Folklore", level: 3, category: "written-published" },

  // ── Level 3 — Music ───────────────────────────────────────────────────
  { id: "songs", name: "Songs", level: 3, category: "music-sound" },
  { id: "ballads", name: "Ballads", level: 3, category: "music-sound" },
];

const RAW_LINKS: Array<{ source: string; target: string }> = [
  // Root → Level 1
  { source: "root", target: "linguistic" },
  { source: "root", target: "performing-arts" },
  { source: "root", target: "events" },
  { source: "root", target: "film-audiovisual" },
  { source: "root", target: "digital-media" },
  { source: "root", target: "written-published" },
  { source: "root", target: "music-sound" },
  { source: "root", target: "heritage-libraries" },
  { source: "root", target: "visual-arts" },
  { source: "root", target: "applied-arts" },
  { source: "root", target: "hip-hop" },
  { source: "root", target: "governance" },
  { source: "root", target: "education" },
  { source: "root", target: "archiving" },
  { source: "root", target: "equipment" },
  { source: "root", target: "indigenous-art" },
  { source: "root", target: "public-art" },
  { source: "root", target: "community-art" },
  { source: "root", target: "deaf-disability" },
  { source: "root", target: "tourism" },
  { source: "root", target: "sports" },

  // Performing Arts → Level 2
  { source: "performing-arts", target: "dance" },
  { source: "performing-arts", target: "theatre" },
  { source: "performing-arts", target: "circus-art" },

  // Events → Level 2
  { source: "events", target: "festivals" },
  { source: "events", target: "live-events" },

  // Film → Level 2
  { source: "film-audiovisual", target: "motion-picture" },
  { source: "film-audiovisual", target: "broadcasting" },

  // Digital → Level 2
  { source: "digital-media", target: "robotics" },
  { source: "digital-media", target: "game" },
  { source: "digital-media", target: "interactive-media" },
  { source: "digital-media", target: "augmented-reality" },
  { source: "digital-media", target: "virtual-reality" },
  { source: "digital-media", target: "animation" },

  // Written → Level 2
  { source: "written-published", target: "literature" },
  { source: "written-published", target: "essay" },
  { source: "written-published", target: "periodicals" },
  { source: "written-published", target: "collected-info" },
  { source: "written-published", target: "books" },
  { source: "written-published", target: "other-published" },
  { source: "written-published", target: "story-telling" },
  { source: "written-published", target: "spoken-words" },

  // Music → Level 2
  { source: "music-sound", target: "music-publishing" },
  { source: "music-sound", target: "sound-recording" },

  // Heritage → Level 2
  { source: "heritage-libraries", target: "archives" },
  { source: "heritage-libraries", target: "libraries" },
  { source: "heritage-libraries", target: "cultural-heritage" },
  { source: "heritage-libraries", target: "natural-heritage" },

  // Visual Arts → Level 2
  { source: "visual-arts", target: "performance-art" },
  { source: "visual-arts", target: "original-visual" },
  { source: "visual-arts", target: "art-reproductions" },
  { source: "visual-arts", target: "photography" },
  { source: "visual-arts", target: "sculpture" },
  { source: "visual-arts", target: "mixed-media" },
  { source: "visual-arts", target: "textile-art" },
  { source: "visual-arts", target: "ceramic-art" },
  { source: "visual-arts", target: "glass-art" },
  { source: "visual-arts", target: "installations" },
  { source: "visual-arts", target: "mural" },
  { source: "visual-arts", target: "printmaking" },
  { source: "visual-arts", target: "stencil" },
  { source: "visual-arts", target: "graffiti" },

  // Applied Arts → Level 2
  { source: "applied-arts", target: "graphic-design" },
  { source: "applied-arts", target: "advertising" },
  { source: "applied-arts", target: "architecture" },
  { source: "applied-arts", target: "crafts" },
  { source: "applied-arts", target: "fashion" },
  { source: "applied-arts", target: "industrial-design" },
  { source: "applied-arts", target: "interior-design" },

  // Governance → Level 2
  { source: "governance", target: "funding-sponsorship" },
  { source: "governance", target: "professional-support" },
  { source: "governance", target: "overview-culture" },
  { source: "governance", target: "governance-node" },
  { source: "governance", target: "culture-health" },
  { source: "governance", target: "culture-economy" },
  { source: "governance", target: "culture-workers" },

  // Deaf and Disability → Level 2
  { source: "deaf-disability", target: "deaf-arts" },
  { source: "deaf-disability", target: "disability-arts" },

  // Tourism → Level 2
  { source: "tourism", target: "tourist-services" },
  { source: "tourism", target: "hospitality" },

  // Sports → Level 2
  { source: "sports", target: "sports-node" },
  { source: "sports", target: "physical-fitness" },
  { source: "sports", target: "theme-parks" },
  { source: "sports", target: "parks" },
  { source: "sports", target: "gambling" },

  // Motion Picture → Level 3
  { source: "motion-picture", target: "feature-films" },
  { source: "motion-picture", target: "series" },
  { source: "motion-picture", target: "shorts" },

  // Broadcasting → Level 3
  { source: "broadcasting", target: "streaming" },

  // Literature → Level 3
  { source: "literature", target: "poetry" },
  { source: "literature", target: "novels" },
  { source: "literature", target: "plays" },

  // Periodicals → Level 3
  { source: "periodicals", target: "bulletin" },
  { source: "periodicals", target: "newspapers" },
  { source: "periodicals", target: "magazines" },
  { source: "periodicals", target: "zines" },
  { source: "periodicals", target: "journals" },

  // Music Publishing → Level 3
  { source: "music-publishing", target: "songs" },
  { source: "music-publishing", target: "ballads" },

  { source: "performance-art", target: "story-telling" },
  { source: "performance-art", target: "spoken-words" },
  { source: "visual-arts", target: "written-published" },

  // Hip Hop → cross-links
  { source: "hip-hop", target: "dance" },
  { source: "hip-hop", target: "sound-recording" },
  { source: "hip-hop", target: "music-publishing" },

  // Story Telling → Level 4
  { source: "story-telling", target: "folklore" },
];

/* ─── Component ──────────────────────────────────────────────────────────── */

export default function TaxonomyPage() {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const svgEl = svgRef.current;
    if (!wrapper || !svgEl) return;

    const W = wrapper.clientWidth;
    const H = wrapper.clientHeight;

    /* ── SVG root ── */
    const svg = d3.select(svgEl).attr("width", W).attr("height", H);
    svg.selectAll("*").remove();

    /* ── Defs ── */
    const defs = svg.append("defs");

    /* drop-shadow for L1 nodes */
    const shadow = defs.append("filter").attr("id", "shadow").attr("x", "-40%").attr("y", "-40%").attr("width", "180%").attr("height", "180%");
    shadow.append("feDropShadow").attr("dx", 0).attr("dy", 2).attr("stdDeviation", 4).attr("flood-color", "rgba(0,0,0,0.18)");

    /* stronger shadow for root */
    const rootShadow = defs.append("filter").attr("id", "root-shadow").attr("x", "-50%").attr("y", "-50%").attr("width", "200%").attr("height", "200%");
    rootShadow.append("feDropShadow").attr("dx", 0).attr("dy", 4).attr("stdDeviation", 8).attr("flood-color", "rgba(0,0,0,0.25)");

    /* ── Background ── */
    svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#f8fafc");

    /* subtle dot-grid */
    const pattern = defs.append("pattern").attr("id", "dots").attr("patternUnits", "userSpaceOnUse").attr("width", 24).attr("height", 24);
    pattern.append("circle").attr("cx", 1).attr("cy", 1).attr("r", 0.9).attr("fill", "#cbd5e1");
    svg.append("rect").attr("width", W).attr("height", H).attr("fill", "url(#dots)");

    /* ── Zoom layer ── */
    const g = svg.append("g");

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.08, 6])
      .on("zoom", (e) => g.attr("transform", e.transform));

    svg.call(zoom).on("dblclick.zoom", null);

    /* ── Clone data ── */
    const nodes: TaxNode[] = RAW_NODES.map((n) => ({ ...n }));
    const links: TaxLink[] = RAW_LINKS.map((l) => ({ ...l }));

    /* ── Initial positions ── */
    const rootNode = nodes.find((n) => n.id === "root")!;
    rootNode.x = W / 2;
    rootNode.y = H / 2;
    rootNode.fx = W / 2;
    rootNode.fy = H / 2;

    const l1 = nodes
      .filter((n) => n.level === 1)
      .sort((a, b) => CATEGORY_ORDER.indexOf(a.id as (typeof CATEGORY_ORDER)[number]) - CATEGORY_ORDER.indexOf(b.id as (typeof CATEGORY_ORDER)[number]));

    l1.forEach((n, i) => {
      const angle = (i / l1.length) * 2 * Math.PI;
      n.x = W / 2 + 250 * Math.cos(angle);
      n.y = H / 2 + 250 * Math.sin(angle);
    });

    /* ── Simulation ── */
    const sim = d3
      .forceSimulation<TaxNode>(nodes)
      .force(
        "link",
        d3
          .forceLink<TaxNode, TaxLink>(links)
          .id((d) => d.id)
          .distance((d) => {
            const s = d.source as TaxNode;
            const t = d.target as TaxNode;
            if ((s.id === "visual-arts" && t.id === "written-published") || (s.id === "written-published" && t.id === "visual-arts")) return 95;
            if (s.id === "hip-hop" && (t.id === "dance" || t.id === "sound-recording" || t.id === "music-publishing")) return 95;
            if (s.level === 0) return 250;
            if (s.level === 1) return 105;
            if (s.level === 2) return 65;
            return 50;
          })
          .strength(0.85),
      )
      .force(
        "charge",
        d3.forceManyBody<TaxNode>().strength((d) => {
          if (d.level === 0) return -4600;
          if (d.level === 1) return -900;
          if (d.level === 2) return -320;
          return -120;
        }),
      )
      .force("center", d3.forceCenter(W / 2, H / 2).strength(0.05))
      .force(
        "x",
        d3.forceX<TaxNode>((d) => (d.level === 1 ? (d.x ?? W / 2) : W / 2)).strength((d) => (d.level === 1 ? 0.12 : 0.02)),
      )
      .force(
        "y",
        d3.forceY<TaxNode>((d) => (d.level === 1 ? (d.y ?? H / 2) : H / 2)).strength((d) => (d.level === 1 ? 0.12 : 0.02)),
      )
      .force(
        "collide",
        d3.forceCollide<TaxNode>((d) => nodeRadius(d.level) + 6),
      )
      .alphaDecay(0.015);

    const getNodeId = (node: string | TaxNode) => (typeof node === "string" ? node : node.id);
    const neighbors = new Map<string, Set<string>>();
    links.forEach((l) => {
      const sourceId = getNodeId(l.source);
      const targetId = getNodeId(l.target);
      const sourceNeighbors = neighbors.get(sourceId) ?? new Set<string>();
      sourceNeighbors.add(targetId);
      neighbors.set(sourceId, sourceNeighbors);
      const targetNeighbors = neighbors.get(targetId) ?? new Set<string>();
      targetNeighbors.add(sourceId);
      neighbors.set(targetId, targetNeighbors);
    });

    let hoveredNodeId: string | null = null;

    const isNodeConnectedToHovered = (nodeId: string) => {
      if (!hoveredNodeId) return false;
      if (nodeId === hoveredNodeId) return true;
      return neighbors.get(hoveredNodeId)?.has(nodeId) ?? false;
    };

    const isLinkConnectedToHovered = (link: TaxLink) => {
      if (!hoveredNodeId) return false;
      const sourceId = getNodeId(link.source);
      const targetId = getNodeId(link.target);
      return sourceId === hoveredNodeId || targetId === hoveredNodeId;
    };

    /* ── Links ── */
    const linkSel = g
      .append("g")
      .selectAll<SVGLineElement, TaxLink>("line")
      .data(links)
      .enter()
      .append("line")
      .attr("stroke", (d) => {
        const s = d.source as TaxNode;
        return COLORS[s.category] ?? "#94a3b8";
      })
      .attr("stroke-opacity", (d) => {
        const s = d.source as TaxNode;
        return getBaseLinkStrokeOpacity(s.level);
      })
      .attr("stroke-width", (d) => {
        const s = d.source as TaxNode;
        return getBaseLinkStrokeWidth(s.level);
      });

    const applyHighlightStyles = () => {
      linkSel
        .attr("stroke-opacity", (d) => {
          if (!hoveredNodeId) {
            const s = d.source as TaxNode;
            return getBaseLinkStrokeOpacity(s.level);
          }
          return isLinkConnectedToHovered(d) ? 0.95 : 0.08;
        })
        .attr("stroke-width", (d) => {
          if (!hoveredNodeId) {
            const s = d.source as TaxNode;
            return getBaseLinkStrokeWidth(s.level);
          }
          return isLinkConnectedToHovered(d) ? 2.5 : 0.8;
        });

      nodeSel
        .select("circle")
        .attr("opacity", (d) => {
          if (!hoveredNodeId) return 1;
          return isNodeConnectedToHovered(d.id) ? 1 : 0.2;
        })
        .attr("stroke-width", (d) => {
          if (!hoveredNodeId) return getBaseNodeStrokeWidth(d.level);
          return isNodeConnectedToHovered(d.id) ? (d.level === 0 ? 4 : 2) : 0.5;
        });

      nodeSel.selectAll<SVGTextElement, TaxNode>("text").attr("opacity", (d) => {
        if (!hoveredNodeId) return 1;
        return isNodeConnectedToHovered(d.id) ? 1 : 0.25;
      });
    };

    /* ── Nodes (all levels) ── */
    const nodeSel = g
      .append("g")
      .selectAll<SVGGElement, TaxNode>("g")
      .data(nodes)
      .enter()
      .append("g")
      .style("cursor", (d) => (d.level === 0 ? "default" : "grab"))
      .call(
        d3
          .drag<SVGGElement, TaxNode>()
          .on("start", (e, d) => {
            if (d.level === 0) return;
            if (!e.active) sim.alphaTarget(0.25).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (e, d) => {
            if (d.level === 0) return;
            d.fx = e.x;
            d.fy = e.y;
          })
          .on("end", (e, d) => {
            if (d.level === 0) return;
            if (!e.active) sim.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          }),
      );

    /* ── Root node circle (special styling) ── */
    nodeSel
      .filter((d) => d.level === 0)
      .append("circle")
      .attr("r", nodeRadius(0))
      .attr("fill", "#1e293b")
      .attr("stroke", "#334155")
      .attr("stroke-width", 3)
      .attr("filter", "url(#root-shadow)");

    /* root label — two lines */
    const rootG = nodeSel.filter((d) => d.level === 0);
    rootG
      .append("text")
      .text("Cultural")
      .attr("text-anchor", "middle")
      .attr("dy", "-6px")
      .attr("fill", "#f1f5f9")
      .attr("font-size", "9px")
      .attr("font-weight", "700")
      .attr("letter-spacing", "0.06em")
      .attr("font-family", "var(--font-geist-sans), system-ui, sans-serif")
      .style("pointer-events", "none");
    rootG
      .append("text")
      .text("Taxonomy")
      .attr("text-anchor", "middle")
      .attr("dy", "6px")
      .attr("fill", "#94a3b8")
      .attr("font-size", "7.5px")
      .attr("font-weight", "500")
      .attr("letter-spacing", "0.08em")
      .attr("font-family", "var(--font-geist-sans), system-ui, sans-serif")
      .style("pointer-events", "none");

    /* ── Level 1–4 circles ── */
    nodeSel
      .filter((d) => d.level > 0)
      .append("circle")
      .attr("r", (d) => nodeRadius(d.level))
      .attr("fill", (d) => COLORS[d.category] ?? "#64748b")
      .attr("fill-opacity", (d) => getNodeFillOpacity(d.level))
      .attr("stroke", (d) => {
        const c = d3.color(COLORS[d.category] ?? "#64748b");
        return c ? (c as d3.RGBColor).darker(0.3).toString() : "#475569";
      })
      .attr("stroke-width", (d) => getBaseNodeStrokeWidth(d.level))
      .attr("filter", (d) => (d.level === 1 ? "url(#shadow)" : null));

    /* ── L1 labels (always visible, dark) ── */
    nodeSel
      .filter((d) => d.level === 1)
      .append("text")
      .text((d) => d.name)
      .attr("text-anchor", "middle")
      .attr("dy", (d) => nodeRadius(d.level) + 13)
      .attr("fill", "#1e293b")
      .attr("font-size", "9.5px")
      .attr("font-weight", "700")
      .attr("letter-spacing", "0.02em")
      .attr("font-family", "var(--font-geist-sans), system-ui, sans-serif")
      .style("pointer-events", "none");

    /* ── L2 labels (always visible, muted) ── */
    nodeSel
      .filter((d) => d.level === 2)
      .append("text")
      .text((d) => d.name)
      .attr("text-anchor", "middle")
      .attr("dy", (d) => nodeRadius(d.level) + 10)
      .attr("fill", "#475569")
      .attr("font-size", "7px")
      .attr("font-family", "var(--font-geist-sans), system-ui, sans-serif")
      .style("pointer-events", "none");

    /* ── L3+ labels (always visible, subtle) ── */
    nodeSel
      .filter((d) => d.level >= 3)
      .append("text")
      .text((d) => d.name)
      .attr("text-anchor", "middle")
      .attr("dy", (d) => nodeRadius(d.level) + 8)
      .attr("fill", "#64748b")
      .attr("font-size", "6.5px")
      .attr("font-family", "var(--font-geist-sans), system-ui, sans-serif")
      .style("pointer-events", "none");

    /* ── Tooltip ── */
    const tip = d3
      .select(wrapper)
      .append("div")
      .style("position", "absolute")
      .style("background", "rgba(255,255,255,0.95)")
      .style("backdrop-filter", "blur(8px)")
      .style("color", "#0f172a")
      .style("padding", "7px 12px")
      .style("border-radius", "8px")
      .style("font-size", "12px")
      .style("font-family", "var(--font-geist-sans), system-ui, sans-serif")
      .style("pointer-events", "none")
      .style("opacity", "0")
      .style("z-index", "20")
      .style("border", "1px solid #e2e8f0")
      .style("box-shadow", "0 4px 16px rgba(0,0,0,0.10)")
      .style("max-width", "220px")
      .style("line-height", "1.4")
      .style("transition", "opacity 0.15s ease");

    nodeSel
      .filter((d) => d.level > 0)
      .on("mouseover", (e, d) => {
        hoveredNodeId = d.id;
        applyHighlightStyles();
        tip.style("opacity", "1").html(() => {
          const categoryType = getCategoryType(d.category);
          const label = categoryType === "transversal" ? "Transversal" : categoryType === "related" ? "Related" : "Cultural";

          return (
            `<span style="color:${COLORS[d.category]};font-weight:700">${d.name}</span>` +
            `<br/><span style="color:#94a3b8;font-size:10px">Level ${d.level} · ${label}</span>`
          );
        });
        d3.select<SVGGElement, TaxNode>(e.currentTarget)
          .select("circle")
          .interrupt()
          .transition()
          .duration(120)
          .attr("r", nodeRadius(d.level) * 1.35)
          .attr("fill-opacity", 1);
      })
      .on("mousemove", (e) => {
        const rect = wrapper.getBoundingClientRect();
        tip.style("left", `${e.clientX - rect.left + 14}px`).style("top", `${e.clientY - rect.top - 12}px`);
      })
      .on("mouseout", (e, d) => {
        hoveredNodeId = null;
        applyHighlightStyles();
        tip.style("opacity", "0");
        d3.select<SVGGElement, TaxNode>(e.currentTarget)
          .select("circle")
          .interrupt()
          .transition()
          .duration(120)
          .attr("r", nodeRadius(d.level))
          .attr("fill-opacity", getNodeFillOpacity(d.level));
      })
      .on("click", (_, d) => {
        const targetScale = d.level === 0 ? 0.95 : d.level === 1 ? 1.2 : d.level === 2 ? 1.55 : 1.85;
        const x = d.x ?? W / 2;
        const y = d.y ?? H / 2;

        svg
          .transition()
          .duration(650)
          .ease(d3.easeCubicOut)
          .call(
            zoom.transform,
            d3.zoomIdentity
              .translate(W / 2, H / 2)
              .scale(targetScale)
              .translate(-x, -y),
          );
      });

    /* ── Tick (throttled with rAF for smoother rendering) ── */
    let rafId: number | null = null;
    const renderTick = () => {
      linkSel
        .attr("x1", (d) => (d.source as TaxNode).x ?? 0)
        .attr("y1", (d) => (d.source as TaxNode).y ?? 0)
        .attr("x2", (d) => (d.target as TaxNode).x ?? 0)
        .attr("y2", (d) => (d.target as TaxNode).y ?? 0);

      nodeSel.attr("transform", (d) => `translate(${d.x ?? 0},${d.y ?? 0})`);
      rafId = null;
    };

    sim.on("tick", () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(renderTick);
    });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      sim.stop();
      tip.remove();
    };
  }, []);

  return (
    <main className="flex-1 flex flex-col overflow-hidden bg-slate-50">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-white/80 backdrop-blur-sm z-10">
        <div>
          <h1 className="text-lg font-semibold tracking-wide text-slate-900" style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}>
            Cultural Taxonomy
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">Scroll to zoom · drag nodes · click to focus · hover to highlight</p>
        </div>

        {/* Legend */}
        <div className="hidden md:flex flex-wrap gap-x-4 gap-y-1 max-w-xl justify-end">
          {LEGEND.map((item) => (
            <span key={item.id} className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <span className="inline-block w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.color }} />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* Graph */}
      <div ref={wrapperRef} className="relative flex-1 overflow-hidden">
        <svg ref={svgRef} className="w-full h-full" />
      </div>
    </main>
  );
}
