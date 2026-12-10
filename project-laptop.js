// Load once, then place an <img> inside each <project-laptop> element.
// Optional: set --laptop-fit to "cover" or "contain" (default).
(() => {
  if (customElements.get("project-laptop")) return;

  const rows = [
    "Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 PrtSc Del",
    "~ 1 2 3 4 5 6 7 8 9 0 − = Backspace",
    "Tab Q W E R T Y U I O P [ ] ∖",
    "Caps A S D F G H J K L : ' Enter",
    "Shift Z X C V B N M , . / Shift",
    "Ctrl Fn Win Alt space Alt Ctrl ◀ ↕ ▶"
  ];
  const template = document.createElement("template");
  template.innerHTML = `
    <style>
      :host { display:block; width:100%; min-width:0; }
      .stage { position:relative; width:100%; aspect-ratio:1.42; container-type:inline-size; isolation:isolate; }
      .shadow { position:absolute; inset:80% 4% 3%; background:radial-gradient(ellipse, #090a12a6, transparent 70%); filter:blur(1cqw); transform:rotate(-2deg); }
      .rig { position:absolute; inset:0; perspective:170cqw; }
      .body { position:absolute; inset:0; transform:rotateY(-8deg) rotateZ(-1.2deg); transform-style:preserve-3d; transition:transform .45s ease; }
      @media (hover:hover) and (prefers-reduced-motion:no-preference) {
        :host(:hover) .body { transform:rotateY(-1deg) rotateZ(0); }
      }
      .lid { position:absolute; left:10%; top:3%; width:80%; height:66%;
        box-sizing:border-box; padding:1.35cqw .83cqw 1.36cqw; border-radius:1.12cqw;
        background:linear-gradient(114deg,#303339,#08090b 24%,#101115 78%,#32353a);
        border:.14cqw solid #62666e; box-shadow:inset 0 0 0 .2cqw #16191d,-.24cqw .12cqw 0 #4e5359,.1cqw .12cqw .12cqw #101115; }
      .camera { position:absolute; top:.57cqw; left:49.8%; width:.37cqw; aspect-ratio:1; border-radius:50%;
        background:radial-gradient(circle at 40% 35%,#6b929e 0%,#162333 40%,#08090c 76%); box-shadow:0 0 0 .12cqw #22262b; }
      .screen { position:relative; width:100%; height:100%; overflow:hidden; border-radius:.27cqw; background:#0c0e11; }
      ::slotted(*) { display:block; width:100%; height:100%; margin:0; box-sizing:border-box; }
      ::slotted(img), ::slotted(video) { object-fit:var(--laptop-fit,contain); object-position:var(--laptop-position,center); }
      .deck { position:absolute; left:10%; top:69.2%; width:80%; height:35.8%;
        box-sizing:border-box; transform-origin:center top; transform:perspective(104cqw) rotateX(61deg);
        border-radius:.58cqw .58cqw 1.24cqw 1.24cqw;
        background:linear-gradient(112deg,#34383c 0%,#25282c 13%,#191b1e 55%,#292c30 88%,#383b3f);
        border:.12cqw solid #494c52; box-shadow:0 .2cqw 0 #515459,0 .6cqw 0 #232427,0 1cqw 0 #0b0c0e,0 1.1cqw .14cqw #08090a; }
      .hinge { position:absolute; left:8%; top:-3.1%; width:12%; height:7%; border-radius:.3cqw; background:linear-gradient(#121315,#474a50 38%,#26282b 68%,#0a0b0c); box-shadow:inset 0 .1cqw 0 #62656b; }
      .hinge.second { left:auto; right:8%; }
      .keys { position:absolute; inset:9% 11% 33%; padding:.36cqw; display:flex; flex-direction:column; gap:.25cqw; border-radius:.7cqw; background:#101114; box-shadow:inset 0 .16cqw .4cqw #060709,0 .14cqw .1cqw #43464a; }
      .row { flex:1; min-height:0; display:flex; gap:.29cqw; }
      .key { display:grid; place-items:center; flex:1 1 0; min-width:0; border-radius:.33cqw; color:#c8cbcf; font:500 .63cqw/1 Arial,sans-serif;
        background:linear-gradient(140deg,#2e3136,#1b1d20 80%); box-shadow:inset 0 .09cqw .05cqw #505357,0 .13cqw .1cqw #191b1e; }
      .windows::after { content:""; width:.9cqw; aspect-ratio:1;
        background:#dae1e7;
        mask:linear-gradient(90deg,#000 43%,transparent 43% 56%,#000 56%),linear-gradient(#000 43%,transparent 43% 56%,#000 56%);
        mask-composite:intersect; }
      .power { position:absolute; width:.85cqw; aspect-ratio:1; right:5.3%; top:8%; border-radius:50%; background:#191c20;
        box-shadow:0 0 0 .09cqw #585e65; }
      .power::after { content:""; position:absolute; inset:32%; border-radius:50%; background:#b7d6f5; }
      .wide { flex-grow:1.6; } .space { flex-grow:6; }
      .speaker { position:absolute; top:13%; width:4.8%; height:45%; background:radial-gradient(#070809 22%,transparent 29%) 0 0/.42cqw .42cqw; opacity:.76; }
      .left { left:3.2%; } .right { right:3.2%; }
      .pad { position:absolute; top:71%; bottom:3%; left:33%; right:33%; background:linear-gradient(115deg,#272a2e,#212327); border:.11cqw solid #101113; border-radius:.6cqw; box-shadow:0 .12cqw .08cqw #484b50,inset 0 .1cqw .12cqw #282b2e; }
      .lip { position:absolute; left:42%; right:42%; height:.4cqw; bottom:-.36cqw; background:#111315; border-radius:0 0 .45cqw .45cqw; }
    </style>
    <div class="stage"><div class="shadow" aria-hidden="true"></div><div class="rig"><div class="body">
      <div class="lid"><i class="camera" aria-hidden="true"></i><div class="screen"><slot></slot></div></div>
      <div class="deck" aria-hidden="true"><div class="hinge"></div><div class="hinge second"></div><div class="speaker left"></div><div class="speaker right"></div>
        <i class="power"></i><div class="keys"></div><div class="pad"></div><div class="lip"></div></div>
    </div></div></div>`;

  const keyboard = template.content.querySelector(".keys");
  for (const labels of rows) {
    const row = document.createElement("div");
    row.className = "row";
    for (const label of labels.split(" ")) {
      const key = document.createElement("span");
      key.className = "key";
      if (label === "space") key.classList.add("space");
      else if (label === "Win") key.classList.add("windows");
      else {
        key.textContent = label;
        if (label.length > 2) key.classList.add("wide");
      }
      row.append(key);
    }
    keyboard.append(row);
  }

  customElements.define("project-laptop", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:"open"}).append(template.content.cloneNode(true));
    }
  });
})();
