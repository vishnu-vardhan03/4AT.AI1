// @ts-nocheck
function n(e) {
  this.init(e || {});
}
n.prototype = {
  init: function (e) {
    this.phase = e.phase || 0;
    this.offset = e.offset || 0;
    this.frequency = e.frequency || 0.001;
    this.amplitude = e.amplitude || 1;
  },
  update: function () {
    this.phase += this.frequency;
    return (this.offset + Math.sin(this.phase) * this.amplitude);
  },
  value: function () {
    return this.offset + Math.sin(this.phase) * this.amplitude;
  },
};

function Line(e) {
  this.init(e || {});
}

Line.prototype = {
  init: function (e) {
    this.spring = e.spring + 0.1 * Math.random() - 0.05;
    this.friction = E.friction + 0.01 * Math.random() - 0.005;
    this.nodes = [];
    for (var t, i = 0; i < E.size; i++) {
      t = new Node();
      t.x = pos.x;
      t.y = pos.y;
      this.nodes.push(t);
    }
  },
  update: function () {
    let e = this.spring,
      t = this.nodes[0];
    t.vx += (pos.x - t.x) * e;
    t.vy += (pos.y - t.y) * e;
    for (var i, a = 0, o = this.nodes.length; a < o; a++)
      (t = this.nodes[a]),
        0 < a &&
          ((i = this.nodes[a - 1]),
          (t.vx += (i.x - t.x) * e),
          (t.vy += (i.y - t.y) * e),
          (t.vx += i.vx * E.dampening),
          (t.vy += i.vy * E.dampening)),
        (t.vx *= this.friction),
        (t.vy *= this.friction),
        (t.x += t.vx),
        (t.y += t.vy),
        (e *= E.tension);
  },
  draw: function () {
    let e,
      t,
      i = this.nodes[0].x,
      a = this.nodes[0].y;
    ctx.beginPath();
    ctx.moveTo(i, a);
    for (var o = 1, s = this.nodes.length - 2; o < s; o++) {
      e = this.nodes[o];
      t = this.nodes[o + 1];
      i = 0.5 * (e.x + t.x);
      a = 0.5 * (e.y + t.y);
      ctx.quadraticCurveTo(e.x, e.y, i, a);
    }
    e = this.nodes[o];
    t = this.nodes[o + 1];
    ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
    ctx.stroke();
    ctx.closePath();
  },
};

let ctx: any,
  f: any,
  pos: any = {},
  lines: any[] = [];

const E = {
  debug: true,
  friction: 0.5,
  trails: 80,
  size: 50,
  dampening: 0.025,
  tension: 0.99,
};

function Node() {
  // @ts-ignore
  this.x = 0;
  // @ts-ignore
  this.y = 0;
  // @ts-ignore
  this.vy = 0;
  // @ts-ignore
  this.vx = 0;
}

let mouseMoveHandler: ((e: any) => void) | null = null;
let touchMoveHandler: ((e: any) => void) | null = null;
let touchStartHandler: ((e: any) => void) | null = null;

function onMousemove(e: any) {
  function initLines() {
    lines = [];
    for (let i = 0; i < E.trails; i++)
      lines.push(new (Line as any)({ spring: 0.45 + (i / E.trails) * 0.025 }));
  }
  function c(e: any) {
    e.touches
      ? ((pos.x = e.touches[0].pageX), (pos.y = e.touches[0].pageY))
      : ((pos.x = e.clientX), (pos.y = e.clientY));
    e.preventDefault();
  }
  function l(e: any) {
    if (e.touches.length === 1) {
      pos.x = e.touches[0].pageX;
      pos.y = e.touches[0].pageY;
    }
  }
  document.removeEventListener("mousemove", onMousemove);
  document.removeEventListener("touchstart", onMousemove);

  mouseMoveHandler = c;
  touchMoveHandler = c;
  touchStartHandler = l;

  document.addEventListener("mousemove", c);
  document.addEventListener("touchmove", c);
  document.addEventListener("touchstart", l);
  c(e);
  initLines();
  render();
}

function render() {
  if (ctx && ctx.running) {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = "hsla(" + Math.round(f.update()) + ",100%,50%,0.025)";
    ctx.lineWidth = 10;
    for (var i = 0; i < E.trails; i++) {
      lines[i]?.update();
      lines[i]?.draw();
    }
    ctx.frame++;
    window.requestAnimationFrame(render);
  }
}

function resizeCanvas() {
  if (ctx && ctx.canvas) {
    ctx.canvas.width = window.innerWidth - 20;
    ctx.canvas.height = window.innerHeight;
  }
}

export const renderCanvas = function (canvasId: string = "canvas") {
  const canvasEl = document.getElementById(canvasId) as HTMLCanvasElement | null;
  if (!canvasEl) return () => {};
  ctx = canvasEl.getContext("2d");
  if (!ctx) return () => {};
  ctx.running = true;
  ctx.frame = 1;
  f = new (n as any)({
    phase: Math.random() * 2 * Math.PI,
    amplitude: 85,
    frequency: 0.0015,
    offset: 285,
  });
  document.addEventListener("mousemove", onMousemove);
  document.addEventListener("touchstart", onMousemove);
  document.body.addEventListener("orientationchange", resizeCanvas);
  window.addEventListener("resize", resizeCanvas);

  const handleFocus = () => {
    if (ctx && !ctx.running) {
      ctx.running = true;
      render();
    }
  };
  const handleBlur = () => {
    if (ctx) ctx.running = true;
  };

  window.addEventListener("focus", handleFocus);
  window.addEventListener("blur", handleBlur);
  resizeCanvas();

  return () => {
    if (ctx) ctx.running = false;
    document.removeEventListener("mousemove", onMousemove);
    document.removeEventListener("touchstart", onMousemove);
    if (mouseMoveHandler) document.removeEventListener("mousemove", mouseMoveHandler);
    if (touchMoveHandler) document.removeEventListener("touchmove", touchMoveHandler);
    if (touchStartHandler) document.removeEventListener("touchstart", touchStartHandler);
    document.body.removeEventListener("orientationchange", resizeCanvas);
    window.removeEventListener("resize", resizeCanvas);
    window.removeEventListener("focus", handleFocus);
    window.removeEventListener("blur", handleBlur);
  };
};
