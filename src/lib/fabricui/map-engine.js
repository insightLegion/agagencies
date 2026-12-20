import { ClothDrop } from "./cloth-drop";
import { Dither } from "./dither";

// text that goes into HTML (the title and places can come from data)
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/*
 * map-engine.js — a folded map (see map.css). Needs cloth-drop.js.
 *
 *   const map = new FoldMap(el, { onChange: open => … });
 *   map.open(); map.close();          // unfold / fold back up
 *
 * One sheet of cloth folded like a walking map: rolled in thirds, then in
 * half, with a cover printed on the back. Click the packet and it opens a
 * fold at a time (ClothDrop fold), lies flat and hands off to the live map.
 * On the map, the pin is a drop you drag (goo): it chases your finger with a
 * little give, stretches along its speed, leans into the turn, and lands
 * with a squash and a wobble. Drop it near a place and it hops onto it, and
 * the place's card pops out above it as cloth. Arrow keys hop it place to
 * place. The city itself is a light 1-bit dithered relief.
 */
export class FoldMap {
  static W = 600;
  static H = 400;
  static KM = 0.1043;                   // px per km
  // India, projected onto the sheet (equirectangular at 22 N, 11.6 px per degree of latitude, north up).
  // Outline: Natural Earth 1:10m, India point-of-view boundaries, simplified. AG Agencies edit: the kit ships San Francisco.
  static LAND = [[261.5,55.4,263.4,56.5,267.3,57.0,265.9,59.9,269.0,63.0,267.1,65.3,265.8,64.6,263.6,66.0,263.2,67.2,261.7,67.5,259.9,66.1,259.5,64.2,255.7,65.1,256.5,68.8,259.6,71.9,258.8,74.1,260.4,76.0,259.1,77.2,259.6,79.5,261.5,80.0,263.1,77.7,263.8,78.0,266.7,82.8,268.6,83.8,271.5,83.6,275.5,86.2,275.0,88.2,279.5,89.3,283.9,92.2,282.4,92.4,277.1,97.5,277.3,99.3,275.4,101.4,275.9,103.9,274.5,105.0,273.5,108.2,276.7,110.6,278.4,111.4,279.1,110.0,282.8,112.8,285.7,113.7,287.1,116.4,288.1,116.0,293.1,119.6,294.9,118.9,298.9,121.6,301.9,121.4,302.7,123.7,306.8,124.3,308.4,125.6,309.5,124.0,314.6,125.5,314.3,124.4,317.4,123.5,319.2,125.1,322.7,125.9,323.0,129.2,324.9,129.4,330.0,132.5,333.4,131.2,335.8,134.5,337.8,133.5,340.7,134.0,345.3,136.3,348.8,134.3,349.5,136.4,351.6,137.1,352.9,136.1,354.7,136.7,357.8,135.7,359.2,136.8,361.0,132.4,358.8,128.2,359.4,123.7,360.9,120.5,360.2,118.7,365.5,116.6,367.8,117.8,368.4,119.5,367.1,123.3,368.8,125.8,367.0,127.7,368.1,128.3,368.3,130.1,368.9,129.7,370.9,131.6,373.6,131.2,376.2,132.0,376.5,132.8,378.7,133.0,382.0,132.4,384.4,130.7,388.4,132.2,394.6,132.1,395.9,131.0,397.0,131.8,400.3,131.1,400.9,131.8,401.0,130.9,403.0,130.8,402.0,128.1,403.1,126.1,401.9,124.0,399.2,124.1,397.9,123.3,398.3,120.4,397.5,119.6,401.7,121.1,404.8,119.4,405.4,120.4,406.4,119.6,408.4,119.6,410.1,118.0,409.0,117.2,409.5,116.3,415.2,113.9,414.9,112.9,416.3,110.9,417.7,110.1,422.9,110.0,423.6,108.1,427.4,106.0,426.8,104.6,430.1,102.6,432.0,104.3,438.4,105.9,439.7,105.5,440.5,103.4,442.2,103.7,443.0,102.2,446.7,102.0,447.7,103.5,449.0,103.1,448.7,104.2,447.1,105.0,447.3,107.0,449.1,105.9,450.1,106.3,451.6,109.6,450.6,109.9,448.4,113.0,457.2,113.6,459.4,115.4,459.1,116.8,459.8,117.9,459.5,119.1,458.4,119.0,454.5,122.5,454.7,124.3,457.2,128.5,454.5,127.5,452.8,125.3,446.7,126.5,438.9,132.9,435.8,134.0,434.9,137.7,436.1,140.5,434.4,142.0,434.5,144.1,430.2,148.1,429.6,150.3,431.1,151.1,431.3,152.4,426.9,160.4,425.1,165.9,420.6,164.2,417.8,164.7,416.3,163.5,417.6,168.0,417.0,174.4,415.9,175.8,414.4,175.5,414.8,177.3,413.7,179.4,414.8,184.5,414.5,185.3,413.2,185.1,412.7,187.5,411.6,188.0,409.5,185.7,408.4,187.7,405.0,167.7,404.3,168.4,403.8,167.4,402.4,168.5,401.3,167.5,401.5,170.1,399.4,172.7,400.0,174.8,397.7,176.5,395.7,172.8,395.4,175.2,394.8,174.7,394.5,171.8,392.9,168.6,395.3,163.1,397.7,163.2,398.2,161.8,399.0,162.6,399.3,161.6,400.9,162.4,401.1,160.4,403.3,159.6,404.6,153.9,406.3,154.6,407.4,153.5,402.5,150.6,398.3,151.2,394.0,150.3,384.6,150.9,378.7,149.4,378.8,141.3,376.9,138.5,376.0,139.4,376.5,140.2,375.7,141.5,373.5,141.1,371.2,139.4,370.4,136.7,369.3,136.0,368.7,136.6,370.1,138.4,366.3,138.0,366.8,137.3,366.2,136.3,363.2,134.0,362.5,135.7,364.1,135.8,364.5,137.0,360.9,139.5,360.1,143.0,361.9,143.5,364.9,146.9,367.5,146.9,368.2,148.8,369.7,149.4,369.1,150.7,363.9,150.5,362.6,154.1,360.4,153.6,359.4,156.8,360.3,158.5,364.3,160.6,367.1,160.9,366.8,165.1,365.4,166.0,365.0,168.3,367.4,170.2,366.6,173.0,369.5,173.5,368.2,176.2,369.3,177.6,369.1,181.1,370.8,185.7,370.6,188.2,368.9,187.8,370.8,191.9,368.7,191.5,368.4,190.2,368.4,191.7,367.9,191.1,367.7,192.5,366.8,192.4,367.4,186.0,365.9,188.1,366.3,185.1,365.3,192.6,364.4,192.6,364.5,188.0,364.1,191.8,363.4,192.1,362.7,190.7,362.5,192.0,362.0,189.8,361.9,192.6,360.7,188.0,361.3,185.5,359.3,184.7,358.1,182.6,358.8,184.6,360.6,185.4,360.9,186.4,357.4,190.6,350.6,192.7,347.5,195.3,346.7,198.1,348.0,201.3,347.1,201.6,348.9,202.6,345.7,205.0,345.4,206.4,346.4,205.9,345.1,207.3,345.8,207.0,343.0,208.5,342.2,210.7,339.3,209.0,341.6,211.1,340.5,211.7,332.1,214.6,331.5,214.1,333.1,213.6,333.0,212.1,331.6,211.9,329.8,213.2,328.2,216.7,329.6,214.7,331.1,214.3,330.4,215.6,333.1,214.3,328.8,216.8,324.6,220.9,324.1,220.6,324.1,222.0,317.3,230.4,310.2,234.8,309.0,237.2,308.0,237.2,308.6,237.8,307.9,238.6,298.6,244.2,297.3,246.3,298.0,247.3,298.6,246.5,297.9,250.4,292.1,253.3,288.3,252.6,286.7,253.2,284.0,259.7,282.9,258.8,282.8,256.7,281.8,260.4,281.5,258.4,280.3,258.2,276.1,260.6,273.7,267.6,274.6,273.7,275.2,273.7,275.0,276.3,273.6,277.9,274.6,277.6,276.5,286.8,274.6,283.4,274.6,284.7,274.1,283.8,273.7,284.7,274.4,286.1,276.6,286.9,276.7,289.6,275.0,297.3,272.5,301.0,270.8,306.2,271.2,310.7,269.6,311.6,271.3,311.1,271.6,323.3,269.2,322.9,270.5,323.7,268.3,323.2,268.7,322.7,265.4,323.7,265.4,326.3,261.4,332.8,263.2,334.8,266.0,334.6,267.2,336.4,265.5,335.4,262.2,335.1,256.0,337.1,253.6,339.7,253.3,341.1,253.9,341.0,252.8,342.2,252.2,345.7,246.3,349.0,244.2,348.4,240.8,345.6,235.9,339.3,237.3,338.2,235.8,338.9,234.0,334.5,232.6,327.2,233.7,330.2,234.0,328.8,233.9,332.2,235.5,332.1,234.5,331.7,234.3,328.5,232.1,325.5,232.7,323.9,231.7,324.1,227.2,310.8,222.8,304.7,223.6,303.8,221.4,303.2,217.5,293.9,218.7,293.3,217.4,293.5,216.0,287.5,215.8,284.5,216.5,284.3,216.0,283.6,215.7,284.2,213.9,279.9,213.2,277.5,214.1,277.4,213.0,276.8,212.4,274.4,213.2,274.8,212.4,273.7,211.8,274.2,212.2,273.2,211.5,273.2,211.3,271.9,209.6,271.1,211.1,270.1,209.8,270.5,207.6,267.8,208.2,266.9,207.4,264.7,206.2,263.9,208.2,264.3,206.4,263.5,207.1,262.4,206.1,262.9,205.7,262.0,206.8,261.0,205.5,261.4,202.6,256.3,203.1,254.9,202.6,255.8,201.1,250.9,201.9,251.1,201.2,250.1,201.8,250.0,199.8,241.9,200.5,242.2,199.2,239.0,200.0,238.7,199.1,238.2,198.3,233.1,197.0,231.3,197.2,230.6,198.4,231.7,198.6,230.7,196.9,229.7,196.8,227.8,198.0,228.4,196.3,226.0,197.0,224.3,197.8,225.4,197.6,223.8,196.7,223.5,198.4,222.1,197.7,222.3,197.5,220.4,195.9,223.4,195.4,222.9,195.5,218.6,198.4,219.8,195.3,217.9,195.2,216.7,196.5,216.1,194.8,216.1,195.0,213.2,194.4,213.6,194.1,212.4,197.3,201.9,196.8,200.6,196.1,201.0,196.6,199.3,195.4,198.8,196.2,198.5,195.8,197.6,193.7,197.9,195.0,196.8,193.7,196.1,193.4,195.1,194.0,194.9,193.1,194.6,195.1,193.8,193.3,194.2,195.9,191.6,199.2,190.3,193.0,191.3,193.2,189.2,195.0,187.5,192.9,188.5,192.5,187.8,193.3,185.2,195.1,185.6,196.9,184.3,192.1,184.8,191.3,184.5,191.3,183.2,190.6,184.5,188.7,184.3,190.4,184.8,190.4,186.6,188.9,187.8,188.1,187.4,187.4,188.2,188.8,188.3,188.9,189.3,187.7,188.7,188.2,189.4,187.1,189.1,187.0,189.8,188.9,189.9,190.3,191.8,188.2,196.7,177.8,201.8,173.5,202.3,166.1,197.3,154.2,184.1,155.6,181.9,155.6,182.8,157.0,182.7,157.1,184.3,160.0,183.5,160.4,182.3,161.4,183.4,162.7,181.9,163.4,182.6,165.3,181.2,167.5,181.0,169.6,177.0,171.0,176.1,171.0,174.7,169.8,175.1,169.8,176.6,167.0,176.0,167.0,176.7,163.8,177.5,162.5,178.8,161.1,178.7,153.4,175.6,151.1,174.0,150.7,172.8,150.0,172.9,150.6,172.1,149.8,171.0,148.6,170.7,149.3,169.9,148.5,170.1,148.4,168.7,152.9,165.7,148.6,167.6,147.6,169.1,145.6,168.8,147.0,168.2,145.8,167.1,146.9,165.0,151.8,164.7,152.1,160.4,153.1,161.5,153.8,160.6,154.4,161.3,160.9,161.1,162.5,162.3,165.3,162.4,166.6,160.8,170.0,159.6,171.6,159.4,171.7,161.1,173.7,161.6,177.2,159.5,176.1,158.9,175.8,157.5,177.0,156.4,174.7,150.8,172.6,148.1,172.6,144.9,168.2,144.5,166.3,141.3,167.3,134.9,163.6,134.3,160.2,132.6,160.6,128.0,169.2,117.7,171.3,117.7,173.2,120.9,174.5,121.3,185.7,118.3,186.1,116.3,188.7,113.8,190.9,109.0,197.1,105.7,200.3,100.1,201.8,95.5,208.0,92.5,207.0,90.4,212.0,84.3,215.7,82.1,214.0,81.0,215.2,77.8,213.8,74.8,214.5,73.5,217.5,71.2,222.5,69.8,223.2,68.4,219.6,66.1,216.0,66.0,215.4,64.7,215.8,61.7,214.8,62.8,212.3,62.6,204.5,58.4,204.0,55.4,204.7,53.6,202.1,43.9,202.5,42.2,204.5,41.7,205.8,39.2,208.8,38.1,209.9,35.5,205.6,34.2,205.2,32.5,206.1,30.6,201.1,29.7,199.2,28.3,199.5,27.1,198.8,26.5,195.6,27.0,192.6,26.2,193.4,22.1,197.7,19.6,198.8,18.1,198.7,17.0,207.3,16.8,205.5,14.7,209.0,15.6,215.7,12.8,218.0,14.6,220.4,13.5,223.1,14.5,224.0,16.7,227.2,16.7,229.9,19.9,237.8,23.2,239.1,26.7,245.9,29.1,246.4,31.1,252.7,30.4,254.6,28.6,258.8,26.8,263.8,27.0,265.5,25.3,270.3,27.4,273.2,26.9,274.3,28.8,276.2,29.6,276.6,31.1,273.6,40.5,271.7,40.6,269.9,42.2,270.0,43.5,268.0,43.3,268.3,45.8,266.7,48.0,261.3,48.5,262.5,52.5,261.2,52.7],[413.5,288.6,413.3,291.2,412.3,291.1,411.6,292.8,412.5,293.4,412.8,297.5,412.2,298.6,411.3,298.5,412.0,299.6,411.8,301.1,410.3,302.6,410.1,304.9,410.4,304.2,410.8,304.7,409.5,307.5,410.4,307.4,409.9,309.3,407.8,305.1,408.3,304.3,408.8,305.0,409.5,300.9,410.7,301.1,409.9,296.5,411.3,287.9,412.4,285.6,413.4,285.3,413.8,287.3,412.7,287.9],[422.8,361.2,421.9,364.4,419.9,360.1,421.7,358.7],[408.5,317.7,407.9,320.6,406.3,320.5,406.8,316.8,407.9,316.3]];
  // the hills, as soft bumps: [x, y, radius, height]
  static HILLS = [
    [241, 60, 26, 0.5], [273, 89, 22, 0.5], [316, 112, 20, 0.45], [359, 121, 16, 0.4], [402, 120, 18, 0.4], [434, 112, 16, 0.35],
    [205, 234, 12, 0.18], [219, 280, 12, 0.2], [239, 321, 12, 0.2], [203, 153, 14, 0.1], [273, 187, 26, 0.08],
  ];
  static PARKS = [];
  static LAKES = [];
  static PLACES = [{ id: "kolkata", name: "Kolkata", kind: "Head office", x: 363, y: 181, note: "" }];
  static TRAIL = [];
  static BRIDGES = [];
  static PIN = { drag: { w: 34, z: 0.78 }, glide: { w: 17, z: 0.85 }, lift: 12, g: 1900,
                 squash: { w: 23, z: 0.28 }, lean: { w: 17, z: 0.42 } };

  /**
   * @param {HTMLElement} root
   * @param {{ places?: { id: string, name: string, kind: string, x: number, y: number, note: string, side?: string, water?: boolean }[],
   *   trail?: string[], title?: string, onChange?: (open: boolean) => void }} [options]
   */
  constructor(root, { places = FoldMap.PLACES, trail, title = "India", onChange } = {}) {
    this.root = root;
    this.places = places;
    // San Francisco's walk goes with San Francisco's places; other places have none unless given
    trail ??= places === FoldMap.PLACES ? FoldMap.TRAIL : [];
    this.trail = trail.map(id => places.find(p => p.id === id)).filter(Boolean);
    this.title = title;
    this.onChange = onChange;
    this.reduce = matchMedia("(prefers-reduced-motion: reduce)");
    this.#build();
    this.#pinInit();
    this.#cardInit();

    const { W, H } = FoldMap;
    this.veil = new ClothDrop({ root, body: this.body, inner: this.inner, stage: this.stage, canvas: this.stage.firstChild,
                                tuck: 0, mesh: ClothDrop.foldMesh(W, H), shade: "smooth", pad: 260 });
    this.veil.onFoldShape = b => this.#shape(b);
    this.veil.onUnfolded = () => { this.root.setAttribute("data-open", ""); };
    this.veil.onFolded = () => { this.root.setAttribute("data-folded", ""); this.#packetAt(this.box); };

    this.packet.addEventListener("click", () => this.open());
    this.#grabbing();
    this.packet.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") this.veil.peek(true); });
    this.packet.addEventListener("pointerleave", () => this.veil.peek(false));
    this.ready = this.#start();
  }

  get isOpen() { return this.wantOpen === true; }

  /** The map's inks, from its CSS (--map-* and the theme's text): dark paper by default, light paper in light mode. */
  #pal() {
    const cs = getComputedStyle(this.root), v = n => cs.getPropertyValue(n).trim();
    const rgb = (v("--map-ink-rgb") || "232 232 232").split(/\s+/).join(",");
    return {
      ink: v("--map-ink") || "#e8e8e8", inkRgb: rgb, relief: v("--map-relief") || v("--map-ink") || "#e6e6e6",
      back: v("--map-back") || "#272727", cover: v("--map-cover") || "#2e2e2e", coverInk: v("--map-cover-ink") || "#d8d8d8",
      threadA: v("--map-thread-a") || "rgba(255,255,255,0.022)", threadB: v("--map-thread-b") || "rgba(0,0,0,0.05)",
      text: v("--fabric-text") || "#e0e0e0", mid: v("--fabric-text-mid") || "rgba(224,224,224,0.6)", dim: v("--fabric-text-dim") || "rgba(224,224,224,0.38)",
    };
  }

  async #start() {
    await document.fonts.load("500 16px Geist").catch(() => {});
    await this.terrain.decode?.().catch(() => {});
    if (this.destroyed) return;                              // (taken down while it was getting ready)
    this.veil.setBack(this.#back());
    if (!this.veil.gl) {                                     // no WebGL: just the map
      this.root.setAttribute("data-ready", "");
      this.#shape([0, 0, FoldMap.W, FoldMap.H]);
      this.wantOpen = true;
      return;
    }
    await this.veil.folded();
    if (this.destroyed) return;
    this.root.setAttribute("data-folded", "");
    this.root.setAttribute("data-ready", "");
    this.#packetAt(this.box);
  }

  /**
   * Stop everything it has running (the pin, the cloth's frames and timers)
   * and let its two WebGL contexts go. The component calls it on unmount.
   */
  destroy() {
    this.destroyed = true;
    this.#pinStop();
    for (const c of [this.veil, this.card]) {
      c.token++;                                             // anything it was getting ready for: dropped
      cancelAnimationFrame(c.raf); cancelAnimationFrame(c.craf); cancelAnimationFrame(c.uraf);
      clearTimeout(c.fadeT); clearTimeout(c.preT);
      c.gl?.getExtension("WEBGL_lose_context")?.loseContext();
    }
  }

  /** Unfold it. */
  async open() {
    await this.ready;
    if (this.destroyed || this.wantOpen) return;   // (taken down while it was getting ready)
    this.wantOpen = true;
    this.root.removeAttribute("data-folded");
    this.onChange?.(true);
    if (this.reduce.matches) { this.veil.cut(); this.#shape([0, 0, FoldMap.W, FoldMap.H]); this.root.setAttribute("data-open", ""); return; }
    this.veil.unfold();
    // focus goes onto the map: the pin is the thing to use
    setTimeout(() => this.drop.focus({ preventScroll: true, focusVisible: false }), 30);
  }

  /** Fold it back up. */
  async close() {
    await this.ready;
    if (this.destroyed || !this.wantOpen) return;
    this.wantOpen = false;
    this.root.removeAttribute("data-open");
    this.onChange?.(false);
    this.card.unpop();
    this.#pinStop();
    if (this.reduce.matches) { await this.veil.folded(); this.root.setAttribute("data-folded", ""); this.#packetAt(this.box); return; }
    this.veil.fold();
  }

  /**
   * Once open, the map is cloth to grab and pull: press anywhere on it (not
   * the pin) and that point of the sheet follows your hand, lifting as you
   * pull; fold a corner over, bunch it up; on release it relaxes and lies flat.
   */
  #grabbing() {
    this.root.addEventListener("pointerdown", async e => {
      if (e.button !== 0 || !this.root.hasAttribute("data-open")) return;
      if (e.target.closest(".fmap__drop, .fmap-card, .fmap__packet")) return;
      e.preventDefault();
      const id = e.pointerId, at = ev => { const r = this.root.getBoundingClientRect(), k = FoldMap.W / r.width; return [(ev.clientX - r.left) * k, (ev.clientY - r.top) * k]; };   // k: the sheet may be scaled by CSS zoom
      let last = at(e), up = false;
      const move = ev => { if (ev.pointerId === id) { last = at(ev); this.veil.drag(...last); } };
      const end = ev => {
        if (ev.pointerId !== id) return;
        up = true;
        removeEventListener("pointermove", move, true);
        removeEventListener("pointerup", end, true);
        removeEventListener("pointercancel", end, true);
        this.root.removeAttribute("data-held");
        this.veil.release();
      };
      addEventListener("pointermove", move, true);
      addEventListener("pointerup", end, true);
      addEventListener("pointercancel", end, true);
      this.root.setAttribute("data-held", "");
      this.card.unpop();
      const ok = await this.veil.grab(...last);
      if (!ok) { this.root.removeAttribute("data-held"); return; }
      this.veil.drag(...last);
      if (up) this.veil.release();                   // let go while it was getting ready
    });
  }

  // ---------------------------------------------------------------- the sheet's footprint

  /** Where the sheet lies on the table right now (the folded packet is what you click). */
  #shape(b) { this.box = b; }

  #packetAt(b) {
    if (!b) return;
    Object.assign(this.packet.style, {
      left: b[0] + "px", top: b[1] + "px", width: b[2] - b[0] + "px", height: b[3] - b[1] + "px",
    });
  }

  // ---------------------------------------------------------------- markup

  #build() {
    const { W, H } = FoldMap, r = this.root, el = (tag, cls, html = "") => {
      const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; return e;
    };
    r.setAttribute("role", "region");
    r.setAttribute("aria-label", `${this.title}, a folded map`);
    this.body = el("div", "fmap__body");
    this.inner = el("div", "fmap__inner");
    this.terrain = el("img", "fmap__terrain"); this.terrain.alt = "";
    this.terrain.src = FoldMap.relief(W, H, this.#pal().relief);
    const trail = `<svg class="fmap__trail" viewBox="0 0 ${W} ${H}" aria-hidden="true">${FoldMap.BRIDGES.map(d => `<path class="bridge-halo" d="${d}"/><path class="bridge" d="${d}"/>`).join("")}<path class="halo" d="${FoldMap.#trail(this.trail)}"/><path class="line" d="${FoldMap.#trail(this.trail)}"/></svg>`;
    this.inner.append(this.terrain);
    this.inner.insertAdjacentHTML("beforeend", trail +
      `<div class="fmap__title"><span class="fmap__name">${esc(this.title)}</span><span class="fmap__kind">Delivery map · from Kolkata</span></div>` +
      `<div class="fmap__north" aria-hidden="true"><svg viewBox="0 0 12 18"><path d="M6 1 L10.5 16 L6 12.5 L1.5 16 Z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M6 1 L6 12.5 L1.5 16 Z" fill="currentColor"/></svg>N</div>` +
      `<div class="fmap__scale" aria-hidden="true"><i></i><span><b>0</b><b>500 km</b></span></div>`);
    for (const p of this.places) {
      const s = el("span", "fmap__place", p.name);
      s.style.left = p.x + "px"; s.style.top = p.y + "px";
      if (p.side) s.dataset.side = p.side;
      if (p.water) s.dataset.kind = "water";
      this.inner.append(s);
    }
    this.body.append(this.inner);
    this.stage = el("div", "cloth fmap__cloth", "<canvas></canvas>"); this.stage.setAttribute("aria-hidden", "true");
    this.packet = el("button", "fmap__packet"); this.packet.type = "button";
    this.packet.setAttribute("aria-label", `Open the map of ${this.title}`);
    r.append(this.body, this.stage, this.packet);
  }

  /** A smooth path through the places, in order (Catmull-Rom as cubic Béziers). */
  static #trail(ps) {
    const P = ps.map(p => [p.x, p.y]);
    if (P.length < 1) return "";
    let d = `M${P[0][0]} ${P[0][1]}`;
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], e = P[i + 2] || c;
      d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ` +
           `${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]} ${c[1]}`;
    }
    return d;
  }

  // ---------------------------------------------------------------- the city (dither)

  /**
   * The cloth's weave: very faint threads both ways, so it reads as fabric
   * up close and as a plain surface from a step back. (The live map has the
   * same weave in CSS, so the cloth and the live map match at the hand-off.)
   */
  /** The weave's two thread colours (the theme's: set from the map's CSS before it's drawn). */
  static threads = ["rgba(255,255,255,0.022)", "rgba(0,0,0,0.05)"];

  static weave(g, W, H, x = 0, y = 0, w = W, h = H) {
    g.save();
    g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.fillStyle = FoldMap.threads[0];
    for (let k = Math.ceil(y / 3) * 3; k < y + h; k += 3) g.fillRect(x, k, w, 1);
    g.fillStyle = FoldMap.threads[1];
    for (let k = Math.ceil(x / 3) * 3 + 1; k < x + w; k += 3) g.fillRect(k, y, 1, h);
    g.restore();
  }

  /** The land as a mask: the outline filled (and stroked, closing hairline gaps between neighbourhoods), at 2× and softened. */
  static #mask() {
    if (FoldMap.maskData) return FoldMap.maskData;
    const { W, H } = FoldMap, cv = document.createElement("canvas");
    cv.width = W * 2; cv.height = H * 2;
    const g = cv.getContext("2d", { willReadFrequently: true });
    g.scale(2, 2);
    g.filter = "blur(0.6px)";
    g.fillStyle = g.strokeStyle = "#fff"; g.lineWidth = 3; g.lineJoin = "round";   // wide enough to close the seams between neighbourhoods
    for (const r of FoldMap.LAND) {
      g.beginPath();
      for (let k = 0; k < r.length; k += 2) { if (k) g.lineTo(r[k], r[k + 1]); else g.moveTo(r[k], r[k + 1]); }
      g.closePath(); g.fill(); g.stroke();
    }
    g.globalCompositeOperation = "destination-out";            // the lakes
    for (const [x, y, rx, ry] of FoldMap.LAKES) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
    const d = g.getImageData(0, 0, W * 2, H * 2).data, m = new Float32Array(W * 2 * H * 2);
    for (let k = 0; k < m.length; k++) m[k] = d[k * 4 + 3] / 255;
    return (FoldMap.maskData = m);
  }

  /** Height at (x, y): sea below 0.3, land above it, with the city's hills. Deterministic. */
  static elevation(x, y) {
    const { W, H } = FoldMap, m = FoldMap.#mask(), MW = W * 2, MH = H * 2;
    const fx = Math.max(0, Math.min(MW - 1.001, x * 2 - 0.5)), fy = Math.max(0, Math.min(MH - 1.001, y * 2 - 0.5));
    const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, k = j * MW + i;
    const land = m[k] * (1 - u) * (1 - v) + m[k + 1] * u * (1 - v) + m[k + MW] * (1 - u) * v + m[k + MW + 1] * u * v;
    if (land < 0.5) return 0.2 + land * 0.18;                     // sea (and the shallow edge)
    let e = 0.302 + (land - 0.5) * 0.02;
    for (const [cx, cy, r, h] of FoldMap.HILLS) { const dx = (x - cx) / r, dy = (y - cy) / r; e += h * Math.exp(-(dx * dx + dy * dy)); }
    return e;
  }

  /** Inside a park (stippled as woods)? */
  static park(x, y) { return FoldMap.PARKS.some(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d); }

  /** The city as a light 1-bit dither: a plain sea, a coastline, land stippled by height and light, contours, parks as woods. */
  static relief(W, H, ink = "#e6e6e6") {
    const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1)), cell = 2, T = 0.3;
    const cv = document.createElement("canvas");
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const g = cv.getContext("2d");
    g.scale(dpr, dpr);
    g.fillStyle = ink;
    const BAYER = Dither.T4;
    const E = FoldMap.elevation, nx = Math.ceil(W / cell), ny = Math.ceil(H / cell);
    const grid = new Float32Array((nx + 1) * (ny + 1));
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) grid[j * (nx + 1) + i] = E((i + 0.5) * cell, (j + 0.5) * cell);
    const at = (i, j) => grid[Math.min(ny, Math.max(0, j)) * (nx + 1) + Math.min(nx, Math.max(0, i))];
    // bands: below the sea line, the sea; above it, 20 m contours.
    // A line is drawn where a cell's band differs from a neighbour's: one cell wide, everywhere.
    const band = e => e < T ? -1 - Math.floor((T - e) / 0.045) : Math.floor((e - T) / 0.06);
    const edge = (i, j) => { const b = band(at(i, j)); return b !== band(at(i + 1, j)) || b !== band(at(i, j + 1)); };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const e = at(i, j), x = i * cell, y = j * cell, b = band(e);
      let f;
      if (e < T) {
        // sea: plain, but for the coastline
        const coast = band(at(i + 1, j)) >= 0 || band(at(i, j + 1)) >= 0 || band(at(i - 1, j)) >= 0 || band(at(i, j - 1)) >= 0;
        f = coast ? 1 : 0;
      } else {
        // land: a light stipple, a little denser up high and on the shaded side
        const gx = at(i + 1, j) - at(i - 1, j), gy = at(i, j + 1) - at(i, j - 1);
        const shade = Math.max(-0.06, Math.min(0.08, (-gx * 0.75 - gy) * 3)); // light from the north-west
        f = 0.02 + 0.2 * ((e - T) / 0.4) + shade;             // flat ground stays plain; the hills stipple
        if (FoldMap.park(x, y) && i % 3 === 0 && j % 3 === (i % 6 ? 1 : 0)) f = 0.9;   // woods: a loose stipple of trees
        if (b > 0 && edge(i, j)) f = Math.max(f, 0.5);         // contours
      }
      if (f > BAYER[(j % 4) * 4 + (i % 4)]) g.fillRect(x + 0.3, y + 0.3, cell - 0.6, cell - 0.6);
    }
    return cv.toDataURL();
  }

  /**
   * The sheet's back, printed like a real walking map's: the cover, a key and
   * some notes, each on the panel that shows while it unfolds. A panel's back
   * is seen after it has turned over, so each one is drawn the way it will be
   * seen: the thirds turn side to side (mirrored), the cover end over end
   * (upside down).
   */
  #back() {
    const { W, H } = FoldMap, F = ClothDrop.FOLD, dpr = Math.max(1, devicePixelRatio || 1);
    const cv = document.createElement("canvas");
    cv.width = Math.ceil(W * dpr); cv.height = Math.ceil(H * dpr);
    const g = cv.getContext("2d");
    g.scale(dpr, dpr);
    const P = this.#pal();
    FoldMap.threads = [P.threadA, P.threadB];
    g.beginPath(); g.roundRect(0, 0, W, H, 14); g.clip();
    g.fillStyle = P.back; g.fillRect(0, 0, W, H);
    FoldMap.weave(g, W, H);
    const BAYER = Dither.T4;
    const font = (w, px) => `${w} ${px}px "Helvetica Neue", "TeX Gyre Heros", Helvetica, Arial, sans-serif`;
    const TEXT = P.text, MID = P.mid, DIM = P.dim;
    const dither = (x, y, w, h, f, cell = 1.5) => {
      for (let j = 0; j * cell < h; j++) for (let i = 0; i * cell < w; i++)
        if (f(i * cell, j * cell) > BAYER[(j % 4) * 4 + (i % 4)]) g.fillRect(x + i * cell + 0.2, y + j * cell + 0.2, cell - 0.4, cell - 0.4);
    };
    // a third, seen after turning side to side: drawn mirrored about its middle
    const mirrored = (x0, x1, draw) => { g.save(); g.translate(x0 + x1, 0); g.scale(-1, 1); draw(x0, x1 - x0); g.restore(); };

    // ---- the right third's back (shows first, once the half is open): the key
    mirrored((2 * W) / 3 + F.wr, W, (x) => {
      const L = x + 22;
      g.textBaseline = "alphabetic";
      // (the half fold runs across y 200–258, and the top 58 shows on the folded packet: nothing printed there)
      g.fillStyle = TEXT; g.font = font(500, 13); g.fillText("Key", L, 80);
      const row = (y, label, mark) => { mark(L, y - 4); g.fillStyle = MID; g.font = font(400, 11.5); g.fillText(label, L + 34, y); };
      row(100, "Route", (x, y) => { g.fillStyle = `rgba(${P.inkRgb},0.9)`; for (let k = 0; k < 3; k++) g.fillRect(x + k * 8, y, 4, 1.6); });
      row(117, "City", (x, y) => { g.fillStyle = P.ink; g.beginPath(); g.arc(x + 11, y + 0.8, 3.5, 0, 7); g.fill(); });
      row(134, "Contours", (x, y) => { g.strokeStyle = `rgba(${P.inkRgb},0.45)`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y + 3); g.bezierCurveTo(x + 8, y - 4, x + 16, y + 6, x + 24, y - 1); g.stroke(); });
      g.fillStyle = P.ink;
      const sw = (y, label, f) => { dither(L, y - 9, 24, 12, f); g.fillStyle = MID; g.font = font(400, 11.5); g.fillText(label, L + 34, y); g.fillStyle = P.ink; };
      sw(152, "Low to high", (u) => 0.12 + (u / 24) * 0.6);
      g.fillStyle = TEXT; g.font = font(500, 13); g.fillText("Delivery", L, 284);
      g.fillStyle = MID; g.font = font(400, 11.5);
      ["Orders ship from Kolkata", "to businesses in every", "part of India."]
        .forEach((t, i) => g.fillText(t, L, 305 + i * 17));
    });

    // ---- the left third's back (shows next): notes
    mirrored(0, W / 3 - F.wl, (x) => {
      const L = x + 22;
      g.textBaseline = "alphabetic";
      g.fillStyle = TEXT; g.font = font(500, 13); g.fillText("Good to know", L, 80);
      g.font = font(400, 11.5); g.fillStyle = MID;
      ["Bulk pricing on large orders.", "Logo embroidery and printing.", "Custom packaging.", "Checks on every unit."]
        .forEach((t, i) => g.fillText(t, L, 101 + i * 17));
    });

    // ---- the cover: the bottom-middle panel's back, seen end over end (upside down)
    const x0 = W / 3, y0 = H / 2 + F.wy, cw = W / 3, ch = H - y0;
    g.save();
    g.translate(0, y0 + H); g.scale(1, -1);
    g.fillStyle = P.cover; g.fillRect(x0, y0, cw, ch);
    FoldMap.weave(g, W, H, x0, y0, cw, ch);
    const s = 0.17, ex = x0 + (cw - W * s) / 2, ey = y0 + 14, cell = 1.5;
    g.fillStyle = P.coverInk;
    dither(ex, ey, W * s, H * s, (u, v) => {
      const e = FoldMap.elevation((u + 0.75) / s, (v + 0.75) / s);
      return e < 0.3 ? 0 : e < 0.315 ? 0.9 : 0.2 + (e - 0.3) * 1.2;
    }, cell);
    g.textBaseline = "alphabetic";
    g.fillStyle = TEXT; g.font = font(500, 16);
    g.fillText(this.title, x0 + 16, y0 + ch - 34);
    g.fillStyle = DIM; g.font = font(400, 11);
    g.fillText("Delivery map · from Kolkata", x0 + 16, y0 + ch - 17);
    g.restore();
    return cv;
  }

  // ---------------------------------------------------------------- the pin (goo)

  #pinInit() {
    const home = this.places[0];
    this.pin = { x: home.x, y: home.y, vx: 0, vy: 0, tx: home.x, ty: home.y, lift: 0, vl: 0, s: 0, vs: 0,
                 lean: 0, vlean: 0, held: false, at: home, raf: 0 };
    this.pinEl = document.createElement("div");
    this.pinEl.className = "fmap__pin";
    this.pinEl.innerHTML =
      `<span class="fmap__pin-shadow"></span>` +
      `<button class="fmap__drop" type="button" aria-label="Pin, at ${esc(home.name)}. Drag it, or use the arrow keys to move between places.">` +
      `<svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 31.2C12 31.2 2 19.6 2 12A10 10 0 0 1 22 12C22 19.6 12 31.2 12 31.2Z" style="fill: var(--map-ink)"/>` +
      `<circle cx="12" cy="12" r="3.6" style="fill: var(--map-bg)"/></svg></button>`;
    this.inner.append(this.pinEl);
    this.drop = this.pinEl.querySelector(".fmap__drop");
    this.pinShadow = this.pinEl.querySelector(".fmap__pin-shadow");
    this.pinTick = this.#pinFrame.bind(this);
    this.#pinDraw();

    this.drop.addEventListener("pointerdown", e => {
      if (e.button !== 0 || !this.root.hasAttribute("data-open")) return;
      e.preventDefault();
      this.drop.focus({ preventScroll: true, focusVisible: false });
      const P = this.pin, id = e.pointerId, o = this.root.getBoundingClientRect();
      const k = FoldMap.W / o.width, gx = (e.clientX - o.left) * k - P.x, gy = (e.clientY - o.top) * k - P.y;   // where on the pin it was grabbed
      P.held = true; P.landed = 0;
      this.root.setAttribute("data-dragging", "");
      this.card.unpop();
      const move = ev => {
        if (ev.pointerId !== id) return;
        const r = this.root.getBoundingClientRect();
        P.tx = Math.min(FoldMap.W - 14, Math.max(14, (ev.clientX - r.left) * k - gx));
        P.ty = Math.min(FoldMap.H - 8, Math.max(36, (ev.clientY - r.top) * k - gy));
        this.#pinGo();
      };
      const up = ev => {
        if (ev.pointerId !== id) return;
        removeEventListener("pointermove", move, true);
        removeEventListener("pointerup", up, true);
        removeEventListener("pointercancel", up, true);
        this.root.removeAttribute("data-dragging");
        this.#pinLand();
      };
      addEventListener("pointermove", move, true);
      addEventListener("pointerup", up, true);
      addEventListener("pointercancel", up, true);
      this.#pinGo();
    });
    this.drop.addEventListener("keydown", e => {
      const i = this.places.indexOf(this.pin.at);
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); this.#hop(this.places[(Math.max(0, i) + 1) % this.places.length]); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); this.#hop(this.places[(i - 1 + this.places.length) % this.places.length]); }
      else if (e.key === "Escape" && this.cardRoot.hasAttribute("data-visible")) { e.stopPropagation(); this.card.unpop(); }
    });
    // Enter / Space on the pin (a pointer press lands it instead): show where it is
    this.drop.addEventListener("click", e => { if (e.detail === 0 && this.pin.at && !this.cardRoot.hasAttribute("data-visible")) this.#showCard(this.pin.at); });
  }

  /** Let go: it hops onto a place if one is close, else drops where it is. */
  #pinLand() {
    const P = this.pin;
    P.held = false;
    let best = null, bd = 34;
    for (const p of this.places) { const d = Math.hypot(p.x - P.x, p.y - P.y); if (d < bd) { bd = d; best = p; } }
    P.at = best;
    if (best) { P.tx = best.x; P.ty = best.y; P.vl = Math.max(P.vl, 150); }   // a little hop over to it
    else { P.tx = P.x; P.ty = P.y; }
    this.#pinLabel();
    this.#pinGo();
  }

  #hop(p) {
    const P = this.pin;
    this.card.unpop();
    P.at = p; P.tx = p.x; P.ty = p.y;
    P.vl = Math.max(P.vl, 260 + Math.min(160, Math.hypot(p.x - P.x, p.y - P.y) * 0.9));
    this.#pinLabel();
    this.#pinGo();
  }

  #pinLabel() {
    const at = this.pin.at ? `at ${this.pin.at.name}` : "between places";
    this.drop.setAttribute("aria-label", `Pin, ${at}. Drag it, or use the arrow keys to move between places.`);
  }

  #pinGo() { if (!this.pin.raf) { this.pin.last = performance.now(); this.pin.raf = requestAnimationFrame(this.pinTick); } }
  #pinStop() { cancelAnimationFrame(this.pin.raf); this.pin.raf = 0; }

  #pinFrame(now) {
    const P = this.pin, C = FoldMap.PIN;
    const dt = Math.min(1 / 30, Math.max(0, (now - P.last) / 1000));
    P.last = now;
    const sub = Math.max(1, Math.ceil(dt * 480)), h = dt / sub;
    const sp = P.held ? C.drag : C.glide;
    for (let k = 0; k < sub; k++) {
      // where it is: chases its target, a touch behind (it's a drop, not a cursor)
      P.vx += (-(sp.w * sp.w) * (P.x - P.tx) - 2 * sp.z * sp.w * P.vx) * h;
      P.vy += (-(sp.w * sp.w) * (P.y - P.ty) - 2 * sp.z * sp.w * P.vy) * h;
      P.x += P.vx * h; P.y += P.vy * h;
      // how high: lifted while held; let go, it falls, and lands
      if (P.held) {
        P.vl += (-(26 * 26) * (P.lift - C.lift) - 2 * 0.8 * 26 * P.vl) * h;
        P.lift += P.vl * h;
      } else if (P.lift > 0 || P.vl > 0) {
        P.vl -= C.g * h;
        P.lift += P.vl * h;
        if (P.lift <= 0) {
          P.vs += Math.min(6, -P.vl * 0.012);               // the landing squashes it
          P.lift = 0; P.vl = 0;
          P.landed = now;                                   // its card comes out as it lands, not after the wobble
        }
      }
      // the squash and the lean wobble back on their own springs
      P.vs += (-(C.squash.w * C.squash.w) * P.s - 2 * C.squash.z * C.squash.w * P.vs) * h;
      P.s += P.vs * h;
      const leanTo = Math.max(-22, Math.min(22, P.vx * 0.014));
      P.vlean += (-(C.lean.w * C.lean.w) * (P.lean - leanTo) - 2 * C.lean.z * C.lean.w * P.vlean) * h;
      P.lean += P.vlean * h;
    }
    const speed = Math.hypot(P.vx, P.vy);
    const rest = !P.held && P.lift === 0 && Math.abs(P.s) < 0.002 && Math.abs(P.vs) < 0.03 && speed < 1.5 &&
      Math.abs(P.lean) < 0.05 && Math.abs(P.vlean) < 0.2 && Math.hypot(P.x - P.tx, P.y - P.ty) < 0.15;
    if (P.landed && !P.held && now - P.landed > 110 && Math.hypot(P.x - P.tx, P.y - P.ty) < 1.5) {
      P.landed = 0;
      if (P.at) this.#showCard(P.at);
    }
    if (rest) {
      P.x = P.tx; P.y = P.ty; P.vx = P.vy = P.s = P.vs = P.lean = P.vlean = 0;
      P.raf = 0;
      this.#pinDraw();
      this.veil.prerender();                                // the cloth's picture of the map, with the pin where it is now
      if (P.landed && P.at) { P.landed = 0; this.#showCard(P.at); }
      return;
    }
    this.#pinDraw();
    P.raf = requestAnimationFrame(this.pinTick);
  }

  #pinDraw() {
    const P = this.pin, speed = Math.hypot(P.vx, P.vy);
    const st = Math.min(0.3, speed / 2600), dir = Math.atan2(P.vy, P.vx);
    const sq = Math.max(-0.35, Math.min(0.35, P.s));
    this.pinEl.style.transform = `translate(${P.x.toFixed(2)}px, ${P.y.toFixed(2)}px)`;
    const moving = st > 0.0005 || Math.abs(sq) > 0.0005 || Math.abs(P.lean) > 0.01 || P.lift > 0.01;
    this.drop.style.transform = moving
      ? `translateY(${(-P.lift).toFixed(2)}px) rotate(${P.lean.toFixed(2)}deg) rotate(${dir.toFixed(3)}rad) ` +
        `scale(${(1 + st).toFixed(4)}, ${(1 / (1 + st)).toFixed(4)}) rotate(${(-dir).toFixed(3)}rad) ` +
        `scale(${(1 + sq * 0.8).toFixed(4)}, ${(1 - sq).toFixed(4)})`
      : "";
    const k = Math.min(1, P.lift / 24);
    this.pinShadow.style.transform = k ? `scale(${(1 - 0.35 * k).toFixed(3)})` : "";
    this.pinShadow.style.opacity = k ? (1 - 0.6 * k).toFixed(3) : "";
  }

  // ---------------------------------------------------------------- a place's card (fabric)

  #cardInit() {
    const r = this.cardRoot = document.createElement("div");
    r.className = "fmap-card";
    r.innerHTML = `<div class="cloth" aria-hidden="true"><canvas></canvas></div>` +
      `<div class="fmap-card__body" role="status"><div class="fmap-card__inner"></div></div>`;
    this.root.append(r);
    this.cardBody = r.querySelector(".fmap-card__body");
    this.cardInner = r.querySelector(".fmap-card__inner");
    this.card = new ClothDrop({ root: r, body: this.cardBody, inner: this.cardInner, stage: r.querySelector(".cloth"),
                                canvas: r.querySelector("canvas"), tuck: 0 });
    this.card.popAmount = 0.8;
  }

  #showCard(p) {
    if (!this.root.hasAttribute("data-open")) return;
    const home = this.places[0];
    const km = Math.hypot(p.x - home.x, p.y - home.y) / FoldMap.KM;
    const meta = p === home ? `${esc(p.kind)} · where every order starts` : `${esc(p.kind)} · about ${Math.round(km / 10) * 10} km from ${esc(home.name)}`;
    this.cardInner.innerHTML = `<div class="fmap-card__name">${esc(p.name)}</div><div class="fmap-card__meta">${meta}</div>` +
      `<p class="fmap-card__note">${esc(p.note)}</p>`;
    const w = 232, h = this.cardBody.offsetHeight || 96;
    const left = Math.min(FoldMap.W - w - 10, Math.max(10, p.x - w / 2));
    let top = p.y - 32 - 12 - h;                            // above the pin's head
    if (top < 10) top = p.y + 14;                           // no room: below it
    this.cardRoot.style.left = left + "px";
    this.cardRoot.style.top = top + "px";
    this.card.pop();
  }
}
