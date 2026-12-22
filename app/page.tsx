"use client";

/* app/page.tsx — Ismail Ahmad · Front-End Engineer portfolio (single-file, App Router) */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";

const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-mono", display: "swap" });

/* ============================== STYLES ============================== */

const CSS = `
:root{
  --ink:#070B14;--ink2:#0B1120;--surface:#0E1626;--surface2:#121C30;
  --paper:#F4F1E9;--muted:#93A0B4;--faint:#5C6B82;
  --blue:#38B6FF;--violet:#8B7CFF;--magenta:#FF4D9D;--green:#3DDC97;--amber:#FFB454;--red:#FF5C5C;
  --line:rgba(56,182,255,.16);--line2:rgba(244,241,233,.09);
  --disp:var(--font-syne),system-ui,sans-serif;--body:var(--font-inter),system-ui,sans-serif;--mono:var(--font-mono),ui-monospace,monospace;
  --nav-h:64px;--rad:16px;--ease:cubic-bezier(.2,.7,.2,1);
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition-duration:.001s!important}}
body{background:var(--ink);overflow-x:hidden}
.site-root{background:var(--ink);color:var(--paper);font-family:var(--body);font-size:16px;line-height:1.65;min-height:100vh}
::selection{background:var(--blue);color:var(--ink)}
::-webkit-scrollbar{width:10px;height:10px}
::-webkit-scrollbar-track{background:var(--ink2)}
::-webkit-scrollbar-thumb{background:linear-gradient(180deg,var(--blue),var(--violet));border-radius:8px;border:2px solid var(--ink2)}
::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,var(--magenta),var(--violet))}
*{scrollbar-width:thin;scrollbar-color:var(--blue) var(--ink2)}
a{color:inherit;text-decoration:none}
button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit}
img,svg{display:block;max-width:100%}
:focus-visible{outline:2px solid var(--blue);outline-offset:3px;border-radius:4px}
[id]{scroll-margin-top:calc(var(--nav-h) + 22px)}
.wrap{max-width:1180px;margin:0 auto;padding-inline:clamp(20px,5vw,48px)}
.skip{position:fixed;top:-60px;left:16px;z-index:300;background:var(--blue);color:var(--ink);padding:10px 16px;border-radius:8px;font-weight:600;transition:top .2s}
.skip:focus{top:12px}
#progressBar{position:fixed;top:0;left:0;height:2px;width:100%;z-index:210;background:linear-gradient(90deg,var(--blue),var(--magenta),var(--amber));transform-origin:0 50%;transform:scaleX(0)}
.grain{position:fixed;inset:-50%;z-index:190;pointer-events:none;opacity:.05;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E");animation:grain 9s steps(6) infinite}
@keyframes grain{0%,100%{transform:translate(0,0)}20%{transform:translate(-4%,3%)}40%{transform:translate(3%,-5%)}60%{transform:translate(-5%,-2%)}80%{transform:translate(4%,4%)}}
#nav{position:fixed;top:0;left:0;right:0;height:var(--nav-h);z-index:200;display:flex;align-items:center;transition:background .3s,border-color .3s,box-shadow .3s;border-bottom:1px solid transparent}
#nav.scrolled{background:rgba(7,11,20,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom-color:var(--line);box-shadow:0 10px 40px rgba(0,0,0,.35)}
.nav-in{display:flex;align-items:center;justify-content:space-between;width:100%;max-width:1180px;margin:0 auto;padding-inline:clamp(20px,5vw,48px)}
.logo{display:flex;align-items:center;gap:10px;font-family:var(--disp);font-weight:800;font-size:20px;letter-spacing:.5px}
.logo-mark{width:34px;height:34px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,rgba(56,182,255,.18),rgba(255,77,157,.18));border:1px solid var(--line);color:var(--paper);font-size:13px;font-family:var(--mono);font-weight:700}
.nav-links{display:flex;gap:4px;list-style:none}
.nav-links a{position:relative;display:block;padding:8px 13px;font-size:13.5px;font-weight:500;color:var(--muted);border-radius:8px;transition:color .2s}
.nav-links a .n{font-family:var(--mono);font-size:10px;color:var(--blue);margin-right:5px;opacity:.85}
.nav-links a::after{content:"";position:absolute;left:13px;right:13px;bottom:3px;height:2px;border-radius:2px;background:linear-gradient(90deg,var(--blue),var(--magenta));transform:scaleX(0);transform-origin:0 50%;transition:transform .25s var(--ease)}
.nav-links a:hover,.nav-links a.active{color:var(--paper)}
.nav-links a.active::after{transform:scaleX(1)}
.nav-cta{display:flex;gap:10px;align-items:center}
.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;font-size:13.5px;font-weight:600;border:1px solid var(--line);color:var(--paper);transition:transform .2s var(--ease),box-shadow .2s,border-color .2s,background .2s;white-space:nowrap}
.btn:hover{transform:translateY(-2px);border-color:var(--blue);box-shadow:0 8px 26px rgba(56,182,255,.22)}
.btn svg{width:15px;height:15px;flex:none}
.btn-primary{background:linear-gradient(120deg,var(--blue),var(--violet));color:#06101C;border:none}
.btn-primary:hover{box-shadow:0 10px 30px rgba(139,124,255,.4)}
.btn-ghost{background:rgba(56,182,255,.06)}
#menuBtn{display:none;width:42px;height:42px;border:1px solid var(--line);border-radius:10px;place-items:center;background:rgba(56,182,255,.05)}
#menuBtn svg{width:20px;height:20px}
#mobileMenu{position:fixed;inset:0;z-index:205;background:rgba(7,11,20,.97);backdrop-filter:blur(16px);display:flex;flex-direction:column;padding:24px clamp(20px,6vw,40px) 40px;transform:translateY(-102%);transition:transform .4s var(--ease);overflow-y:auto}
#mobileMenu.open{transform:translateY(0)}
.mm-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:34px}
.mm-links{list-style:none;display:flex;flex-direction:column;gap:6px}
.mm-links a{display:flex;align-items:baseline;gap:14px;font-family:var(--disp);font-weight:700;font-size:clamp(28px,7vw,40px);padding:10px 0;border-bottom:1px solid var(--line2);color:var(--paper)}
.mm-links a .n{font-family:var(--mono);font-size:13px;color:var(--blue)}
.mm-foot{margin-top:auto;padding-top:30px;display:flex;flex-wrap:wrap;gap:10px}
body.locked{overflow:hidden}
#top{position:relative;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding-top:calc(var(--nav-h) + 30px);overflow:hidden}
.hero-bg{position:absolute;inset:-12% 0;z-index:0;pointer-events:none;will-change:transform}
.blob{position:absolute;border-radius:50%;filter:blur(75px);opacity:.5;will-change:transform}
.blob-1{width:44vw;height:44vw;min-width:340px;min-height:340px;background:radial-gradient(circle,rgba(56,182,255,.5),transparent 65%);top:-8%;left:-6%;animation:drift1 26s ease-in-out infinite alternate}
.blob-2{width:36vw;height:36vw;min-width:280px;min-height:280px;background:radial-gradient(circle,rgba(255,77,157,.42),transparent 65%);top:22%;right:-8%;animation:drift2 31s ease-in-out infinite alternate}
.blob-3{width:30vw;height:30vw;min-width:240px;min-height:240px;background:radial-gradient(circle,rgba(61,220,151,.3),transparent 65%);bottom:-14%;left:32%;animation:drift3 24s ease-in-out infinite alternate}
@keyframes drift1{to{transform:translate(9vw,7vh) scale(1.15)}}
@keyframes drift2{to{transform:translate(-7vw,-6vh) scale(.9)}}
@keyframes drift3{to{transform:translate(-6vw,-8vh) scale(1.2)}}
.hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(56,182,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(56,182,255,.05) 1px,transparent 1px);background-size:72px 72px;-webkit-mask-image:radial-gradient(ellipse 90% 80% at 50% 40%,#000 30%,transparent 75%);mask-image:radial-gradient(ellipse 90% 80% at 50% 40%,#000 30%,transparent 75%)}
#cursorGlow{position:absolute;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(56,182,255,.09),transparent 65%);pointer-events:none;z-index:1;transform:translate(-50%,-50%);left:50%;top:40%}
.hero-in{position:relative;z-index:2;display:grid;grid-template-columns:1.15fr .85fr;gap:clamp(30px,5vw,70px);align-items:center;width:100%;max-width:1180px;margin:0 auto;padding-inline:clamp(20px,5vw,48px)}
.kicker{font-family:var(--mono);font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--blue);display:flex;align-items:center;gap:12px;margin-bottom:22px}
.kicker::before{content:"";width:34px;height:1px;background:linear-gradient(90deg,var(--blue),var(--magenta))}
.hero-name{font-family:var(--disp);font-weight:800;text-transform:uppercase;line-height:.98;font-size:clamp(46px,8.4vw,104px);letter-spacing:-.01em;margin-bottom:20px}
.hero-name .line{display:block;overflow:hidden;padding-bottom:.06em}
.hero-name .ltr{display:inline-block;transform:translateY(115%);animation:rise .8s var(--ease) forwards;animation-delay:calc(var(--i)*45ms + .15s)}
.hero-name .grad .ltr{background-image:linear-gradient(92deg,var(--blue) 5%,var(--magenta) 55%,var(--amber) 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
@keyframes rise{to{transform:translateY(0)}}
.hero-role{font-family:var(--mono);font-size:clamp(13px,1.6vw,16px);color:var(--amber);margin-bottom:16px;opacity:0;animation:fadeUp .7s var(--ease) .7s forwards}
.hero-role b{color:var(--paper);font-weight:500}
.hero-val{max-width:560px;color:var(--muted);font-size:clamp(15.5px,1.8vw,18px);margin-bottom:28px;opacity:0;animation:fadeUp .7s var(--ease) .85s forwards}
.hero-val strong{color:var(--paper);font-weight:600}
@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
.hero-links{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:26px;opacity:0;animation:fadeUp .7s var(--ease) 1s forwards}
.hero-chips{display:flex;flex-wrap:wrap;gap:10px;opacity:0;animation:fadeUp .7s var(--ease) 1.15s forwards}
.chip{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:11.5px;color:var(--muted);border:1px solid var(--line2);border-radius:999px;padding:7px 13px;background:rgba(14,22,38,.6)}
.chip .dot{width:7px;height:7px;border-radius:50%;background:var(--green);position:relative}
.chip .dot::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:1px solid var(--green);animation:pulse 2s ease-out infinite}
@keyframes pulse{from{transform:scale(.5);opacity:1}to{transform:scale(1.5);opacity:0}}
.chip b{color:var(--paper);font-weight:500}
.term{background:rgba(10,16,30,.88);border:1px solid var(--line);border-radius:var(--rad);overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5),0 0 0 1px rgba(56,182,255,.05),0 0 60px rgba(56,182,255,.07);opacity:0;animation:fadeUp .8s var(--ease) 1.1s forwards;backdrop-filter:blur(6px)}
.term-bar{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--line2);background:rgba(18,28,48,.6)}
.tdot{width:11px;height:11px;border-radius:50%}
.tdot.r{background:var(--red)}.tdot.a{background:var(--amber)}.tdot.g{background:var(--green)}
.term-title{margin-left:8px;font-family:var(--mono);font-size:11.5px;color:var(--faint)}
.term-body{padding:18px 18px 22px;font-family:var(--mono);font-size:13px;line-height:1.9;min-height:236px}
.term-body .p{color:var(--green)}.term-body .cmd{color:var(--paper)}.term-body .out{color:var(--muted)}.term-body .k{color:var(--blue)}.term-body .s{color:var(--amber)}
.caret{display:inline-block;width:8px;height:15px;background:var(--blue);vertical-align:-2px;animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.scroll-cue{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);z-index:2;display:flex;flex-direction:column;align-items:center;gap:8px;font-family:var(--mono);font-size:10px;letter-spacing:.3em;color:var(--faint);text-transform:uppercase}
.scroll-cue span{width:1px;height:38px;background:linear-gradient(180deg,var(--blue),transparent);animation:cue 1.8s ease-in-out infinite}
@keyframes cue{0%{transform:scaleY(0);transform-origin:top}45%{transform:scaleY(1);transform-origin:top}55%{transform:scaleY(1);transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
.marquee{border-block:1px solid var(--line);background:rgba(11,17,32,.7);overflow:hidden;position:relative;z-index:2}
.marquee-track{display:flex;width:max-content;animation:mq 32s linear infinite;padding:13px 0}
.marquee:hover .marquee-track{animation-play-state:paused}
.marquee-track ul{display:flex;list-style:none;gap:38px;padding-right:38px;font-family:var(--mono);font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.marquee-track li b{color:var(--blue);font-weight:500;margin-right:38px}
@keyframes mq{to{transform:translateX(-50%)}}
section{position:relative;padding:clamp(70px,9vw,120px) 0}
section::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(640px 420px at 18% 0%,var(--sec-glow,transparent),transparent 70%)}
.sec-head{margin-bottom:clamp(34px,5vw,56px);position:relative}
.sec-kicker{font-family:var(--mono);font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--sec-acc,var(--blue));display:flex;align-items:center;gap:12px;margin-bottom:14px}
.sec-kicker::after{content:"";flex:0 0 44px;height:1px;background:linear-gradient(90deg,var(--sec-acc,var(--blue)),transparent)}
.sec-title{font-family:var(--disp);font-weight:800;font-size:clamp(30px,4.6vw,52px);line-height:1.06;letter-spacing:-.01em}
.sec-title em{font-style:normal;color:var(--sec-acc,var(--blue))}
.sec-sub{color:var(--muted);max-width:620px;margin-top:14px;font-size:15.5px}
.rv{opacity:0;transform:translateY(26px);transition:opacity .7s var(--ease),transform .7s var(--ease);transition-delay:var(--d,0s)}
.rv.in{opacity:1;transform:translateY(0)}
#about{--sec-acc:var(--green);--sec-glow:rgba(61,220,151,.07)}
.about-grid{display:grid;grid-template-columns:360px 1fr;gap:clamp(30px,5vw,70px);align-items:start}
.about-card{position:sticky;top:calc(var(--nav-h) + 24px);background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px;overflow:hidden}
.about-card::before{content:"";position:absolute;inset:0;background:linear-gradient(160deg,rgba(61,220,151,.08),transparent 45%,rgba(56,182,255,.06));pointer-events:none}
.avatar{width:120px;height:120px;border-radius:28px;margin-bottom:18px;position:relative;background:linear-gradient(135deg,rgba(56,182,255,.16),rgba(255,77,157,.16));border:1px solid var(--line);display:grid;place-items:center}
.about-card h3{font-family:var(--disp);font-size:21px;font-weight:700;margin-bottom:2px}
.about-card .sub{font-family:var(--mono);font-size:11.5px;color:var(--green);margin-bottom:18px}
.fact{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid var(--line2);font-size:13px;position:relative}
.fact .l{color:var(--faint);font-family:var(--mono);font-size:11px;text-transform:uppercase;letter-spacing:.08em;padding-top:2px}
.fact .v{color:var(--paper);text-align:right;font-weight:500}
.fact .v small{display:block;color:var(--muted);font-weight:400;font-size:11.5px}
.about-copy p{font-size:clamp(16px,1.9vw,18.5px);color:#C6CEDC;margin-bottom:20px;max-width:640px}
.about-copy p strong{color:var(--paper);font-weight:600}
.about-copy .hl{color:var(--green);font-weight:500}
.about-copy .hl-b{color:var(--blue);font-weight:500}
.human{background:rgba(61,220,151,.06);border:1px solid rgba(61,220,151,.2);border-radius:var(--rad);padding:18px 20px;font-size:14.5px;color:var(--muted);max-width:640px}
.human b{color:var(--green);font-family:var(--mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;display:block;margin-bottom:6px}
.learning{margin-top:22px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.learning .lbl{font-family:var(--mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--amber);margin-right:6px}
.tag{font-family:var(--mono);font-size:11.5px;padding:6px 12px;border-radius:999px;border:1px solid var(--line2);color:var(--muted);background:rgba(14,22,38,.6);transition:border-color .2s,color .2s,transform .2s}
.tag:hover{border-color:var(--blue);color:var(--paper);transform:translateY(-2px)}
.tag.warn{border-color:rgba(255,180,84,.3);color:var(--amber)}
#skills{--sec-acc:var(--blue);--sec-glow:rgba(56,182,255,.08)}
.skills-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.skill-card{background:var(--surface);border:1px solid var(--line2);border-radius:var(--rad);padding:22px;position:relative;overflow:hidden;transition:transform .3s var(--ease),border-color .3s,box-shadow .3s}
.skill-card:hover{transform:translateY(-5px);border-color:var(--sc);box-shadow:0 18px 44px rgba(0,0,0,.4)}
.skill-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--sc),transparent)}
.skill-card .idx{font-family:var(--mono);font-size:10.5px;color:var(--sc);letter-spacing:.14em;margin-bottom:10px}
.skill-card h3{font-family:var(--disp);font-size:17px;font-weight:700;margin-bottom:14px}
.skill-card ul{list-style:none;display:flex;flex-direction:column;gap:8px}
.skill-card li{font-size:13.5px;color:var(--muted);display:flex;gap:9px;align-items:baseline}
.skill-card li::before{content:"▸";color:var(--sc);font-size:11px}
.skill-card li b{color:var(--paper);font-weight:500}
.skills-note{margin-top:22px;font-family:var(--mono);font-size:12.5px;color:var(--faint);display:flex;gap:10px;align-items:baseline}
.skills-note::before{content:"//";color:var(--blue)}
#projects{--sec-acc:var(--magenta);--sec-glow:rgba(255,77,157,.07)}
.proj{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,4.5vw,64px);align-items:center;padding:clamp(36px,5vw,60px) 0;border-top:1px solid var(--line2)}
.proj.first{border-top:none;padding-top:8px}
.proj .big-num{position:absolute;top:14px;right:-8px;font-family:var(--disp);font-weight:800;font-size:clamp(90px,12vw,150px);line-height:1;color:transparent;-webkit-text-stroke:1px rgba(244,241,233,.07);pointer-events:none;user-select:none}
.proj.flip .big-num{right:auto;left:-8px}
.proj-meta{font-family:var(--mono);font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--pa);display:flex;flex-wrap:wrap;gap:8px 16px;margin-bottom:14px}
.proj-meta .sep{color:var(--faint)}
.proj h3{font-family:var(--disp);font-weight:800;font-size:clamp(24px,3.2vw,36px);line-height:1.1;margin-bottom:8px}
.proj .tagline{font-size:clamp(15px,1.8vw,17.5px);color:var(--pa);font-weight:600;margin-bottom:16px}
.proj .desc{color:var(--muted);font-size:15px;max-width:520px;margin-bottom:18px}
.proj .desc b{color:var(--paper);font-weight:600}
.proj-role{display:flex;gap:10px;align-items:baseline;font-size:13.5px;color:var(--muted);margin-bottom:16px}
.proj-role .l{font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--faint);flex:none}
.proj-stack{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:18px}
.proj-stack .tag{font-size:11px;padding:5px 11px}
.proj-stack .tag:hover{border-color:var(--pa)}
.proj-note{font-size:13px;color:var(--muted);border-left:2px solid var(--pa);padding:6px 0 6px 14px;margin-bottom:20px;max-width:500px}
.proj-note b{color:var(--paper);font-weight:600}
.proj-links{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.btn-pa{border-color:color-mix(in srgb,var(--pa) 45%,transparent);background:color-mix(in srgb,var(--pa) 9%,transparent)}
.btn-pa:hover{border-color:var(--pa);box-shadow:0 8px 26px color-mix(in srgb,var(--pa) 28%,transparent)}
.badge-private{font-family:var(--mono);font-size:11px;color:var(--faint);border:1px dashed var(--line2);padding:8px 13px;border-radius:999px}
.demo-hint{font-family:var(--mono);font-size:11px;color:var(--pa);letter-spacing:.1em;text-transform:uppercase;display:flex;align-items:center;gap:8px;margin-bottom:12px}
.demo-hint::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--pa);animation:blink 1.6s steps(1) infinite}
.proj.flip .proj-copy{order:2}.proj.flip .proj-demo{order:1}
.browser{background:var(--surface);border:1px solid var(--line2);border-radius:var(--rad);overflow:hidden;box-shadow:0 26px 70px rgba(0,0,0,.45)}
.browser-bar{display:flex;align-items:center;gap:7px;padding:11px 14px;background:var(--surface2);border-bottom:1px solid var(--line2)}
.browser-bar .addr{margin-left:10px;flex:1;font-family:var(--mono);font-size:11px;color:var(--faint);background:rgba(7,11,20,.6);border:1px solid var(--line2);border-radius:7px;padding:5px 11px;display:flex;align-items:center;gap:7px;min-width:0}
.browser-bar .addr span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.browser-bar .addr .lock{color:var(--green);flex:none}
.browser-body{padding:20px}
.phone-demo{display:flex;flex-direction:column;align-items:center;gap:16px}
.role-switch{display:flex;gap:6px;background:var(--surface);border:1px solid var(--line2);padding:5px;border-radius:999px}
.role-switch button{font-family:var(--mono);font-size:12px;padding:8px 18px;border-radius:999px;color:var(--muted);transition:all .25s var(--ease)}
.role-switch button:hover{color:var(--paper)}
.role-switch button.on{background:linear-gradient(120deg,var(--blue),var(--violet));color:#06101C;font-weight:700;box-shadow:0 4px 18px rgba(56,182,255,.35)}
.phone{width:296px;max-width:100%;background:#0A1322;border:2px solid rgba(244,241,233,.14);border-radius:38px;padding:12px 12px 14px;position:relative;box-shadow:0 30px 70px rgba(0,0,0,.55),0 0 50px rgba(56,182,255,.08)}
.phone-notch{width:96px;height:22px;background:#060B14;border-radius:999px;margin:0 auto 8px}
.phone-status{display:flex;justify-content:space-between;font-family:var(--mono);font-size:10px;color:var(--faint);padding:0 8px 8px}
.phone-app{background:var(--ink2);border:1px solid var(--line2);border-radius:22px;overflow:hidden;transition:opacity .18s,transform .18s}
.phone-app.switching{opacity:0;transform:translateY(8px)}
.phone-head{display:flex;justify-content:space-between;align-items:center;padding:14px 16px 10px}
.phone-head .app{font-family:var(--disp);font-weight:700;font-size:14px}
.role-badge{font-family:var(--mono);font-size:9px;letter-spacing:.12em;padding:4px 9px;border-radius:999px;border:1px solid;transition:all .3s}
.phone-greet{padding:0 16px 12px;font-size:12px;color:var(--muted)}
.phone-greet b{color:var(--paper)}
.perm-card{margin:0 12px 12px;background:var(--surface);border:1px solid var(--line2);border-radius:14px;padding:13px 14px}
.perm-title{font-family:var(--mono);font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--faint);margin-bottom:9px}
.perm-chips{display:flex;gap:6px;margin-bottom:11px}
.perm{flex:1;text-align:center;font-family:var(--mono);font-size:10.5px;padding:7px 0;border-radius:8px;border:1px solid;transition:all .3s}
.perm.ok{color:var(--green);border-color:rgba(61,220,151,.35);background:rgba(61,220,151,.08)}
.perm.no{color:var(--red);border-color:rgba(255,92,92,.3);background:rgba(255,92,92,.06);opacity:.75}
.phone-cta{width:100%;font-size:12px;font-weight:600;padding:9px 0;border-radius:9px;background:linear-gradient(120deg,var(--blue),var(--violet));color:#06101C;transition:all .3s}
.phone-cta.alt{background:rgba(61,220,151,.14);color:var(--green);border:1px solid rgba(61,220,151,.35)}
.phone-list{list-style:none;padding:0 12px 12px;display:flex;flex-direction:column;gap:7px}
.phone-list li{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--muted);background:rgba(14,22,38,.7);border:1px solid var(--line2);border-radius:10px;padding:9px 12px}
.phone-list .st{font-family:var(--mono);font-size:9px;padding:3px 8px;border-radius:999px}
.st.done{color:var(--green);background:rgba(61,220,151,.1)}.st.prog{color:var(--amber);background:rgba(255,180,84,.1)}
.phone-tabs{display:flex;justify-content:space-around;padding:11px 6px 4px;border-top:1px solid var(--line2);margin-top:2px}
.ptab{display:flex;flex-direction:column;align-items:center;gap:4px;font-family:var(--mono);font-size:8.5px;color:var(--faint);opacity:0;animation:tabIn .4s var(--ease) forwards;animation-delay:calc(var(--ti)*70ms)}
.ptab svg{width:19px;height:19px}
.ptab.act{color:var(--blue)}
@keyframes tabIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.phone-toast{position:absolute;left:50%;bottom:86px;transform:translate(-50%,16px);background:rgba(7,11,20,.95);border:1px solid rgba(61,220,151,.4);color:var(--green);font-family:var(--mono);font-size:10px;padding:8px 14px;border-radius:999px;opacity:0;transition:all .3s var(--ease);pointer-events:none;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.5)}
.phone-toast.show{opacity:1;transform:translate(-50%,0)}
.demo-log{width:100%;max-width:340px;background:rgba(7,11,20,.8);border:1px solid var(--line2);border-radius:12px;padding:12px 14px;font-family:var(--mono);font-size:10.5px;line-height:1.85;color:var(--faint);height:118px;overflow-y:auto}
.demo-log .ok{color:var(--green)}.demo-log .inf{color:var(--blue)}.demo-log .wr{color:var(--amber)}
.mail-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}
.field{display:flex;flex-direction:column;gap:6px}
.field label{font-family:var(--mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--faint)}
.field input,.field textarea{background:rgba(7,11,20,.7);border:1px solid var(--line2);border-radius:10px;padding:11px 13px;color:var(--paper);font-family:var(--body);font-size:13.5px;transition:border-color .2s,box-shadow .2s;width:100%}
.field input:focus,.field textarea:focus{outline:none;border-color:var(--magenta);box-shadow:0 0 0 3px rgba(255,77,157,.14)}
.field input.good{border-color:rgba(61,220,151,.5)}
.field input.bad{border-color:rgba(255,92,92,.55)}
.field .hint{font-family:var(--mono);font-size:10px;min-height:14px;color:var(--faint)}
.field .hint.ok{color:var(--green)}.field .hint.err{color:var(--red)}
.files-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px;min-height:34px}
.file-chip{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:11px;padding:7px 11px;border-radius:999px;border:1px solid rgba(61,220,151,.35);background:rgba(61,220,151,.07);color:var(--green);animation:tabIn .3s var(--ease)}
.file-chip.unnamed{border-color:rgba(255,180,84,.45);background:rgba(255,180,84,.08);color:var(--amber)}
.file-chip small{color:var(--faint)}
.file-chip button{color:inherit;opacity:.7;font-size:13px;line-height:1;padding:0 2px}
.file-chip button:hover{opacity:1}
.add-file{font-family:var(--mono);font-size:11px;padding:7px 13px;border-radius:999px;border:1px dashed rgba(255,77,157,.4);color:var(--magenta);transition:all .2s}
.add-file:hover:not(:disabled){background:rgba(255,77,157,.09)}
.add-file:disabled{opacity:.4;cursor:not-allowed}
.send-btn{width:100%;padding:12px;border-radius:11px;font-weight:700;font-size:14px;background:linear-gradient(120deg,var(--magenta),var(--violet));color:#fff;transition:all .25s var(--ease)}
.send-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 10px 28px rgba(255,77,157,.35)}
.send-btn:disabled{opacity:.4;cursor:not-allowed}
.pipeline{display:flex;flex-direction:column;gap:10px;padding:6px 0}
.pipe-stage{display:flex;align-items:center;gap:12px;font-family:var(--mono);font-size:12px;color:var(--faint);transition:color .3s}
.pipe-stage .ic{width:22px;height:22px;border-radius:50%;border:1px solid var(--line2);display:grid;place-items:center;font-size:11px;flex:none;transition:all .3s}
.pipe-stage.run{color:var(--paper)}
.pipe-stage.run .ic{border-color:var(--amber);color:var(--amber);animation:spinB 1s linear infinite}
@keyframes spinB{50%{transform:rotate(180deg)}}
.pipe-stage.done{color:var(--muted)}
.pipe-stage.done .ic{border-color:rgba(61,220,151,.5);color:var(--green);background:rgba(61,220,151,.1);animation:none}
.mail-success{text-align:center;padding:18px 6px 6px;animation:fadeUp .5s var(--ease)}
.mail-success .big,.contact-success .big{width:52px;height:52px;margin:0 auto 12px;border-radius:50%;background:rgba(61,220,151,.12);border:1px solid rgba(61,220,151,.45);display:grid;place-items:center;color:var(--green);font-size:22px}
.mail-success h4{font-family:var(--disp);font-size:18px;margin-bottom:6px}
.mail-success p{font-size:12.5px;color:var(--muted);margin-bottom:14px}
.mail-log{margin-top:12px;font-family:var(--mono);font-size:10.5px;color:var(--faint);border-top:1px solid var(--line2);padding-top:10px}
.mail-log .ok{color:var(--green)}
.dns-grid{display:grid;grid-template-columns:1.25fr .75fr;gap:18px}
.rec{display:flex;align-items:center;gap:12px;padding:11px 12px;border:1px solid var(--line2);border-radius:11px;margin-bottom:8px;background:rgba(7,11,20,.5);transition:border-color .3s}
.rec .rdot{width:8px;height:8px;border-radius:50%;background:var(--red);flex:none;transition:all .3s}
.rec.on .rdot{background:var(--green);box-shadow:0 0 10px rgba(61,220,151,.6)}
.rec .rinfo{flex:1;min-width:0}
.rec .rname{font-family:var(--mono);font-size:11.5px;font-weight:700;color:var(--paper)}
.rec .rval{font-family:var(--mono);font-size:9.5px;color:var(--faint);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.switch{width:40px;height:22px;border-radius:999px;background:rgba(255,92,92,.18);border:1px solid rgba(255,92,92,.4);position:relative;flex:none;transition:all .3s}
.switch::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--red);transition:all .3s var(--ease)}
.switch[aria-checked="true"]{background:rgba(61,220,151,.18);border-color:rgba(61,220,151,.45)}
.switch[aria-checked="true"]::after{left:20px;background:var(--green)}
.dns-score{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center}
.ring-wrap{position:relative;width:132px;height:132px}
.ring-wrap svg{transform:rotate(-90deg)}
.ring-bg{stroke:rgba(244,241,233,.08)}
.ring-fg{transition:stroke-dashoffset .7s var(--ease),stroke .5s;stroke-linecap:round}
.ring-num{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--disp);font-weight:800;font-size:30px}
.ring-num small{font-size:11px;font-family:var(--mono);color:var(--faint);display:block;text-align:center;font-weight:400}
.dns-verdict{font-family:var(--mono);font-size:11.5px;font-weight:700;padding:7px 14px;border-radius:999px;border:1px solid;transition:all .4s}
.dns-verdict.good{color:var(--green);border-color:rgba(61,220,151,.4);background:rgba(61,220,151,.08)}
.dns-verdict.warn{color:var(--amber);border-color:rgba(255,180,84,.4);background:rgba(255,180,84,.08)}
.dns-verdict.bad{color:var(--red);border-color:rgba(255,92,92,.4);background:rgba(255,92,92,.08)}
.dns-lands{font-size:11.5px;color:var(--muted)}
.dns-lands b{color:var(--paper)}
.meta-proj{margin-top:26px;border:1px dashed var(--line);border-radius:var(--rad);padding:22px 24px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;background:rgba(56,182,255,.04)}
.meta-proj h4{font-family:var(--disp);font-size:17px;margin-bottom:4px}
.meta-proj p{font-size:13px;color:var(--muted);max-width:640px}
.meta-proj p b{color:var(--blue);font-weight:500}
#experience{--sec-acc:var(--amber);--sec-glow:rgba(255,180,84,.07)}
.timeline{position:relative;padding-left:30px;max-width:820px}
.timeline::before{content:"";position:absolute;left:6px;top:8px;bottom:8px;width:2px;background:linear-gradient(180deg,var(--amber),var(--magenta),var(--blue),var(--green))}
.tl-item{position:relative;padding-bottom:clamp(30px,4vw,44px)}
.tl-item:last-child{padding-bottom:0}
.tl-item::before{content:"";position:absolute;left:-30px;top:7px;width:14px;height:14px;border-radius:50%;background:var(--ink);border:3px solid var(--tc,var(--amber));box-shadow:0 0 14px color-mix(in srgb,var(--tc,var(--amber)) 55%,transparent)}
.tl-date{font-family:var(--mono);font-size:11.5px;letter-spacing:.1em;color:var(--tc,var(--amber));margin-bottom:6px}
.tl-item h3{font-family:var(--disp);font-size:clamp(18px,2.4vw,22px);font-weight:700}
.tl-item .co{font-size:13.5px;color:var(--muted);margin-bottom:12px}
.tl-item .co b{color:var(--paper);font-weight:500}
.tl-item ul{list-style:none;display:flex;flex-direction:column;gap:8px}
.tl-item li{font-size:14px;color:var(--muted);padding-left:20px;position:relative;max-width:680px}
.tl-item li::before{content:"→";position:absolute;left:0;color:var(--tc,var(--amber));font-size:12px}
.tl-item li b{color:var(--paper);font-weight:600}
.edu{margin-top:clamp(34px,4vw,48px);display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:820px}
.edu-card{background:var(--surface);border:1px solid var(--line2);border-radius:var(--rad);padding:20px 22px}
.edu-card .l{font-family:var(--mono);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--amber);margin-bottom:8px}
.edu-card p{font-size:13.5px;color:var(--muted)}
.edu-card p b{color:var(--paper);font-weight:500}
.notes{margin-top:clamp(44px,6vw,64px)}
.notes-head{font-family:var(--mono);font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--blue);margin-bottom:18px;display:flex;align-items:center;gap:12px}
.notes-head::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,var(--line),transparent)}
.notes-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.note-card{background:var(--surface);border:1px solid var(--line2);border-radius:var(--rad);padding:22px;display:flex;flex-direction:column;gap:10px;transition:transform .3s var(--ease),border-color .3s,box-shadow .3s}
.note-card:hover{transform:translateY(-5px);border-color:var(--nc);box-shadow:0 16px 40px rgba(0,0,0,.4)}
.note-card .nk{font-family:var(--mono);font-size:10px;letter-spacing:.14em;color:var(--nc);text-transform:uppercase}
.note-card h4{font-family:var(--disp);font-size:16.5px;font-weight:700;line-height:1.3}
.note-card p{font-size:13px;color:var(--muted);flex:1}
.note-card a{font-family:var(--mono);font-size:11.5px;color:var(--nc);display:inline-flex;gap:6px;align-items:center}
.note-card a:hover{text-decoration:underline}
#contact{--sec-acc:var(--blue);--sec-glow:rgba(56,182,255,.1)}
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(30px,5vw,70px);align-items:start}
.contact-left h2{font-family:var(--disp);font-weight:800;font-size:clamp(34px,5.4vw,60px);line-height:1.04;margin-bottom:18px}
.contact-left h2 em{font-style:normal;background:linear-gradient(92deg,var(--blue),var(--magenta));-webkit-background-clip:text;background-clip:text;color:transparent}
.contact-left>p{color:var(--muted);font-size:15.5px;max-width:460px;margin-bottom:26px}
.email-big{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:24px}
.email-big a{font-family:var(--mono);font-size:clamp(14px,2vw,18px);color:var(--paper);border-bottom:2px solid var(--blue);padding-bottom:3px;transition:color .2s,border-color .2s;word-break:break-all}
.email-big a:hover{color:var(--blue);border-color:var(--magenta)}
.copy-btn{font-family:var(--mono);font-size:11px;padding:8px 14px;border-radius:999px;border:1px solid var(--line);color:var(--muted);transition:all .2s}
.copy-btn:hover{color:var(--green);border-color:rgba(61,220,151,.45);background:rgba(61,220,151,.07)}
.contact-socials{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:26px}
.contact-facts{display:flex;flex-direction:column;gap:10px}
.cf{display:flex;gap:10px;align-items:center;font-size:13.5px;color:var(--muted)}
.cf .ic{color:var(--blue);font-size:15px}
.cf b{color:var(--paper);font-weight:500}
.contact-form-card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:clamp(22px,3vw,32px);position:relative;overflow:hidden}
.contact-form-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--blue),var(--magenta),var(--amber))}
.contact-form-card .fh{font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--blue);margin-bottom:18px}
#contactForm{display:flex;flex-direction:column;gap:14px}
#contactForm textarea{resize:vertical;min-height:110px}
#contactForm input:focus,#contactForm textarea:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(56,182,255,.14)}
.form-err{font-family:var(--mono);font-size:10.5px;color:var(--red);min-height:14px}
.contact-success{text-align:center;padding:26px 8px;animation:fadeUp .5s var(--ease)}
.contact-success .big{width:56px;height:56px;font-size:24px;margin-bottom:14px}
.contact-success h4{font-family:var(--disp);font-size:20px;margin-bottom:8px}
.contact-success p{font-size:13.5px;color:var(--muted);margin-bottom:18px}
.contact-success p b{color:var(--paper)}
footer{border-top:1px solid var(--line);background:rgba(11,17,32,.7);padding:44px 0 30px;position:relative}
.foot-grid{display:flex;flex-wrap:wrap;gap:26px;justify-content:space-between;align-items:flex-start;margin-bottom:30px}
.foot-brand p{font-size:13px;color:var(--muted);max-width:340px;margin-top:10px}
.foot-links{display:flex;gap:22px;flex-wrap:wrap}
.foot-links a{font-size:13px;color:var(--muted);transition:color .2s}
.foot-links a:hover{color:var(--blue)}
.foot-meta{font-family:var(--mono);font-size:11.5px;color:var(--faint);text-align:right;line-height:2}
.foot-meta b{color:var(--green);font-weight:500}
.foot-bottom{border-top:1px solid var(--line2);padding-top:20px;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;font-family:var(--mono);font-size:11px;color:var(--faint)}
.foot-bottom a{color:var(--blue)}
#backTop{position:fixed;right:22px;bottom:22px;z-index:180;width:46px;height:46px;border-radius:50%;background:var(--surface2);border:1px solid var(--line);color:var(--blue);display:grid;place-items:center;opacity:0;pointer-events:none;transform:translateY(12px);transition:all .3s var(--ease);box-shadow:0 10px 30px rgba(0,0,0,.4)}
#backTop.show{opacity:1;pointer-events:auto;transform:translateY(0)}
#backTop:hover{border-color:var(--blue);box-shadow:0 10px 30px rgba(56,182,255,.3)}
#toasts{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:220;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none;width:min(92vw,480px)}
.toast{background:rgba(10,16,30,.96);border:1px solid var(--line);border-left:3px solid var(--blue);color:var(--paper);font-size:13px;padding:12px 18px;border-radius:12px;box-shadow:0 16px 44px rgba(0,0,0,.55);animation:toastIn .35s var(--ease);max-width:100%;text-align:center}
.toast.ok{border-left-color:var(--green)}.toast.warn{border-left-color:var(--amber)}
.toast.out{animation:toastOut .3s var(--ease) forwards}
@keyframes toastIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes toastOut{to{opacity:0;transform:translateY(10px)}}
#resume{display:none}
@media print{
  @page{margin:14mm}
  body{background:#fff}
  .site-root{background:#fff;color:#111}
  .site{display:none!important}
  #resume{display:block!important;font-family:var(--body);color:#111;font-size:11.5px;line-height:1.5}
  #resume h1{font-family:var(--disp);font-size:26px;letter-spacing:.5px;margin-bottom:2px}
  #resume .r-title{font-size:13px;font-weight:600;color:#0a58a8;margin-bottom:6px}
  #resume .r-contact{font-size:10.5px;color:#333;margin-bottom:14px}
  #resume h2{font-size:12px;text-transform:uppercase;letter-spacing:.12em;border-bottom:1.5px solid #111;padding-bottom:3px;margin:14px 0 8px}
  #resume p{margin-bottom:6px}
  #resume .r-row{margin-bottom:9px}
  #resume .r-row h3{font-size:12px;display:inline}
  #resume .r-meta{font-size:10px;color:#555}
  #resume ul{margin:3px 0 0 16px}
  #resume li{margin-bottom:2px}
  #resume a{color:#111}
}
@media (max-width:1020px){
  .hero-in{grid-template-columns:1fr;gap:36px}.term{max-width:560px}
  .skills-grid{grid-template-columns:1fr 1fr}
  .proj,.proj.flip{grid-template-columns:1fr}
  .proj.flip .proj-copy{order:1}.proj.flip .proj-demo{order:2}
  .proj .big-num{font-size:90px;top:0}
  .about-grid{grid-template-columns:1fr}.about-card{position:relative;top:0;max-width:460px}
  .contact-grid{grid-template-columns:1fr}.notes-grid{grid-template-columns:1fr 1fr}.edu{grid-template-columns:1fr}
}
@media (max-width:760px){
  .nav-links,.nav-cta .btn-ghost{display:none}
  #menuBtn{display:grid}
  .skills-grid,.notes-grid,.dns-grid,.mail-grid,.edu{grid-template-columns:1fr}
  .scroll-cue{display:none}.foot-meta{text-align:left}
  #backTop{right:14px;bottom:14px}
}
`;

/* ============================== DATA & UTILS ============================== */

const GITHUB = "https://github.com/ismail-ahmad";
const LINKEDIN = "https://www.linkedin.com/in/ismail-ahmad/";
const EMAIL = "ismailahmad0505@gmail.com";
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const vars = (o: Record<string, string | number>) => o as CSSProperties;
const kl = (seconds: boolean) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", ...(seconds ? { second: "2-digit" } : {}), hour12: false }).format(new Date());

type ToastKind = "info" | "ok" | "warn";
type ToastItem = { id: number; msg: string; kind: ToastKind; leaving?: boolean };
const ToastCtx = createContext<(msg: string, kind?: ToastKind) => void>(() => {});
const useNotify = () => useContext(ToastCtx);

const NAV = [
  { id: "about", n: "01", label: "About" },
  { id: "skills", n: "02", label: "Skills" },
  { id: "projects", n: "03", label: "Projects" },
  { id: "experience", n: "04", label: "Experience" },
  { id: "contact", n: "05", label: "Contact" },
];
const MARQUEE = ["TypeScript", "React", "Next.js", "React Native", "Expo", "Node.js", "PostgreSQL", "Session Auth", "RBAC", "Nodemailer", "Railway", "Google Cloud"];

const SKILLS = [
  { idx: "GRP·01", title: "Languages", color: "var(--blue)", items: [["TypeScript", " — daily driver"], ["JavaScript", " (ES2022+)"], ["HTML5", " — semantic first"], ["CSS3", " — layout & motion"], ["SQL", " — PostgreSQL dialect"]] },
  { idx: "GRP·02", title: "Frameworks & Runtimes", color: "var(--magenta)", items: [["React", " — hooks, context"], ["Next.js", " — App Router, API routes"], ["React Native + Expo", ""], ["Node.js 22", ""], ["Nodemailer", " — transactional email"]] },
  { idx: "GRP·03", title: "Auth & Data", color: "var(--green)", items: [["JWT & session auth", " — both, deliberately"], ["RBAC", " — permission-driven UI"], ["Expo Secure Store", ""], ["PostgreSQL", " + psql"], ["REST APIs", " · regex validation"]] },
  { idx: "GRP·04", title: "Tooling & Infra", color: "var(--amber)", items: [["Git & GitHub", " · pnpm"], ["Expo EAS Build", ""], ["Railway", " — app + Postgres hosting"], ["Google Cloud", " — projects & IAM"], ["DNS", " — MX / SPF / DKIM on Squarespace"]] },
];

const EXPERIENCE = [
  { date: "2024 — PRESENT · REMOTE / KUALA LUMPUR", role: "Independent Front-End Engineer", co: "Freelance", sub: " · web & mobile products for clients across time zones", color: "var(--amber)", bullets: [<>Ship production <b>Next.js and React Native apps</b> — from brief to deployed product, owning both UI and the API layer.</>, <>Design auth systems end to end: <b>JWT and server-side sessions</b>, secure token storage, role-based access down to individual buttons.</>, <>Own the boring-but-critical layer: <b>transactional email, upload edge cases, DNS, and deploys</b> on Railway and Google Cloud.</>] },
  { date: "2026 — PRESENT · CONTRACT", role: "Mobile Engineer", co: "UMI Mobile App", sub: " · React Native / Expo", color: "var(--blue)", bullets: [<>Architected <b>role-aware navigation</b>: tab bars and screens derive from server permissions, never hardcoded indexes.</>, <>Migrated JWT auth to <b>session-based auth</b> with device &amp; session tracking in PostgreSQL; tokens in Expo Secure Store.</>] },
  { date: "2026 — PRESENT · CONTRACT", role: "Front-End Engineer", co: "MBL", sub: " · Next.js business platform", color: "var(--magenta)", bullets: [<>Built form → email workflows with <b>Nodemailer</b>: attachment sanitization, deterministic filenames, Malaysian phone validation.</>, <>Hardened UI edge cases — unnamed attachments, embedded-media permissions, <b>type-safe components</b> across the app.</>] },
  { date: "2025 — PRESENT · FOUNDER", role: "Founder & Web Engineer", co: "UMI Consultants", sub: " · umiconsultants.com", color: "var(--green)", bullets: [<>Launched the brand site and manage its <b>DNS, email authentication, and deliverability</b>.</>, <>Run client engagements under the consultancy across <b>web and mobile</b>.</>] },
];

const NOTES = [
  { k: "Auth", color: "var(--blue)", title: "JWTs vs. sessions: why I migrated", body: "Role changes broke my JWTs with 403s — the token said one thing, the server another. Server-side sessions made role sync a non-issue." },
  { k: "React Native", color: "var(--magenta)", title: "Tabs that read permissions", body: "Never hardcode a tab index. Derive the whole navigator from the user's access map, and role changes become a re-render — not a refactor." },
  { k: "Email", color: "var(--green)", title: "The unnamed attachment problem", body: "Nodemailer will happily send a file with no name. Your users' inboxes won't happily receive it. Sanitize before you queue." },
];

/* ============================== ATOMS ============================== */

const GitHubIcon = () => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12v3.14c0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" /></svg>);
const LinkedInIcon = () => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.31h4.52V23H.24V8.31zM8.34 8.31h4.33v2h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.51v-7.13c0-1.7-.03-3.89-2.37-3.89-2.37 0-2.73 1.85-2.73 3.76V23H8.34V8.31z" /></svg>);
const MailIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>);
const DownloadIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" /></svg>);
const ArrowIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14m0 0l-6-6m6 6l-6 6" /></svg>);
const ExternalIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" /></svg>);

function LiveClock({ short = false }: { short?: boolean }) {
  const [t, setT] = useState(short ? "--:--" : "--:--:--");
  useEffect(() => { const f = () => setT(kl(!short)); f(); const id = setInterval(f, 1000); return () => clearInterval(id); }, [short]);
  return <>{t}</>;
}
function CopyButton({ className = "copy-btn" }: { className?: string }) {
  const notify = useNotify();
  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(EMAIL);
      else { const ta = document.createElement("textarea"); ta.value = EMAIL; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
      notify(`Copied — ${EMAIL}`, "ok");
    } catch { notify(`Copy failed — email: ${EMAIL}`, "warn"); }
  };
  return <button type="button" className={className} onClick={copy}>⧉ copy</button>;
}
function PrintButton({ className = "btn", children }: { className?: string; children?: ReactNode }) {
  const notify = useNotify();
  return <button type="button" className={className} title="Opens print dialog — choose 'Save as PDF'" onClick={() => { notify("Print dialog opening — choose “Save as PDF” 📄"); setTimeout(() => window.print(), 450); }}><DownloadIcon />{children ?? "Résumé"}</button>;
}
function SectionHead({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return <div className="sec-head rv"><p className="sec-kicker">{kicker}</p><h2 className="sec-title">{title}</h2>{sub && <p className="sec-sub">{sub}</p>}</div>;
}
function BrowserChrome({ addr, children }: { addr: string; children: ReactNode }) {
  return (
    <div className="browser">
      <div className="browser-bar"><span className="tdot r" /><span className="tdot a" /><span className="tdot g" /><span className="addr"><span className="lock">🔒</span><span>{addr}</span></span></div>
      <div className="browser-body">{children}</div>
    </div>
  );
}

/* ============================== TERMINAL ============================== */

type Seg = { t: string; c?: "k" | "s" };
const TERM: { cmd: string; out: Seg[][] }[] = [
  { cmd: "whoami", out: [[{ t: "ismail ahmad", c: "k" }, { t: " — front-end engineer" }]] },
  { cmd: "cat focus.txt", out: [[{ t: "react · next.js · react-native · typescript" }]] },
  { cmd: "location --now", out: [[{ t: "Kuala Lumpur, MY · " }, { t: "GMT+8", c: "k" }, { t: " · remote-friendly" }]] },
  { cmd: "status", out: [[{ t: "{ open_to_work: " }, { t: "true", c: "s" }, { t: ", reply_time: " }, { t: '"<48h"', c: "s" }, { t: " }" }]] },
];
function Terminal() {
  const [done, setDone] = useState(0);
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let dead = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDone(TERM.length); return; }
    (async () => {
      while (!dead) {
        setDone(0);
        for (const step of TERM) {
          for (let i = 1; i <= step.cmd.length; i++) { if (dead) return; if (!document.hidden) { setTyped(step.cmd.slice(0, i)); await sleep(42); } else await sleep(300); }
          await sleep(260); if (dead) return;
          setTyped(""); setDone((d) => d + 1); await sleep(1000);
        }
        await sleep(3200);
      }
    })();
    return () => { dead = true; };
  }, []);
  return (
    <div className="term" role="img" aria-label="Terminal: ismail ahmad, front-end engineer in Kuala Lumpur, open to work">
      <div className="term-bar"><span className="tdot r" /><span className="tdot a" /><span className="tdot g" /><span className="term-title">ismail@dev — zsh</span></div>
      <div className="term-body">
        {TERM.slice(0, done).map((s, i) => (
          <div key={i}>
            <div><span className="p">➜ ~</span> <span className="cmd">{s.cmd}</span></div>
            {s.out.map((line, j) => <div key={j} className="out">{line.map((seg, k) => <span key={k} className={seg.c}>{seg.t}</span>)}</div>)}
          </div>
        ))}
        <div><span className="p">➜ ~</span> <span className="cmd">{typed}</span><span className="caret" /></div>
      </div>
    </div>
  );
}

/* ============================== PROJECT 01 · PHONE ============================== */

type TabName = "Home" | "Reports" | "Team" | "Settings" | "Tasks";
const TAB_ICONS: Record<TabName, ReactNode> = {
  Home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" /></svg>,
  Reports: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6" /></svg>,
  Team: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4a3 3 0 0 1 0 8M21 20c0-2.5-1.5-4.6-3.6-5.5" /></svg>,
  Settings: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" /></svg>,
  Tasks: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 12l3 3 5-6" /></svg>,
};
const ROLES = {
  admin: { name: "Ismail", badge: "ADMIN", color: "var(--blue)", greet: "full access", tabs: ["Home", "Reports", "Team", "Settings"] as TabName[], active: "Reports" as TabName, perms: { C: true, R: true, U: true, D: true }, cta: "＋ New report", alt: false },
  manager: { name: "Sarah", badge: "MANAGER", color: "var(--amber)", greet: "team-level access", tabs: ["Home", "Reports", "Team"] as TabName[], active: "Reports" as TabName, perms: { C: true, R: true, U: true, D: false }, cta: "＋ New report", alt: false },
  staff: { name: "Danial", badge: "STAFF", color: "var(--green)", greet: "read-only access", tabs: ["Home", "Tasks"] as TabName[], active: "Tasks" as TabName, perms: { C: false, R: true, U: false, D: false }, cta: "View my tasks", alt: true },
};
type RoleKey = keyof typeof ROLES;
const PERM_NAMES = { C: "Create", R: "Read", U: "Update", D: "Delete" } as const;
type LogLine = { id: number; time: string; node: ReactNode };

function PhoneDemo() {
  const [role, setRole] = useState<RoleKey>("admin");
  const [switching, setSwitching] = useState(false);
  const [pt, setPt] = useState("");
  const [ptShow, setPtShow] = useState(false);
  const [log, setLog] = useState<LogLine[]>([]);
  const phoneRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const visible = useRef(true);
  const roleRef = useRef<RoleKey>("admin");
  const seq = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const r = ROLES[role];

  const pushLog = useCallback((node: ReactNode) => {
    setLog((l) => [...l.slice(-4), { id: ++seq.current, time: kl(true), node }]);
  }, []);
  const flash = useCallback((text: string) => {
    setPt(text); setPtShow(true);
    const t = setTimeout(() => setPtShow(false), 2200); timers.current.push(t);
  }, []);
  const switchRole = useCallback((key: RoleKey, animate: boolean) => {
    if (key === roleRef.current) return;
    roleRef.current = key;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && !rm) { setSwitching(true); timers.current.push(setTimeout(() => { setRole(key); setSwitching(false); }, 180)); }
    else setRole(key);
    const cfg = ROLES[key];
    flash(`✓ session refreshed · role: ${cfg.badge.toLowerCase()}`);
    pushLog(<span className="wr">→ role changed: {key}</span>);
    pushLog(<><span className="inf">POST /auth/refresh</span> <span className="ok">200</span> · 84ms</>);
    pushLog(<>session synced · tabs rebuilt ({cfg.tabs.length})</>);
    pushLog(<>🔒 token → Expo SecureStore</>);
  }, [flash, pushLog]);

  useEffect(() => {
    pushLog(<><span className="ok">session established</span> · role: admin</>);
    pushLog(<>🔒 token → Expo SecureStore</>);
    const el = phoneRef.current;
    let io: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) { io = new IntersectionObserver((en) => { visible.current = en[0].isIntersecting; }, { threshold: 0.2 }); io.observe(el); }
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const order: RoleKey[] = ["manager", "staff", "admin"]; let i = 0;
    const id = setInterval(() => { if (touched.current || !visible.current || document.hidden || rm) return; switchRole(order[i++ % order.length], true); }, 5200);
    const tl = timers.current;
    return () => { clearInterval(id); io?.disconnect(); tl.forEach(clearTimeout); };
  }, [pushLog, switchRole]);
  useEffect(() => { const el = logRef.current; if (el) el.scrollTop = el.scrollHeight; }, [log]);

  return (
    <div className="phone-demo">
      <div className="role-switch" role="group" aria-label="Switch signed-in role">
        {(Object.keys(ROLES) as RoleKey[]).map((k) => (
          <button key={k} type="button" className={k === role ? "on" : ""} aria-pressed={k === role} onClick={() => { touched.current = true; switchRole(k, true); }}>
            {k[0].toUpperCase() + k.slice(1)}
          </button>
        ))}
      </div>
      <div className="phone" ref={phoneRef} aria-label="Phone mockup of UMI Field Ops app">
        <div className="phone-notch" />
        <div className="phone-status"><span><LiveClock short /></span><span>5G ▮▮▮ 🔋</span></div>
        <div className={`phone-app${switching ? " switching" : ""}`}>
          <div className="phone-head">
            <span className="app">UMI · Field Ops</span>
            <span className="role-badge" style={{ color: r.color, borderColor: `color-mix(in srgb, ${r.color} 40%, transparent)`, background: `color-mix(in srgb, ${r.color} 12%, transparent)` }}>{r.badge}</span>
          </div>
          <p className="phone-greet">Signed in as <b>{r.name}</b> · {r.greet}</p>
          <div className="perm-card">
            <p className="perm-title">Reports — access level</p>
            <div className="perm-chips">
              {(Object.keys(r.perms) as (keyof typeof PERM_NAMES)[]).map((k) => (
                <span key={k} className={`perm ${r.perms[k] ? "ok" : "no"}`} title={`${PERM_NAMES[k]} — ${r.perms[k] ? "allowed" : "denied"}`}>{k} {r.perms[k] ? "✓" : "✗"}</span>
              ))}
            </div>
            <button type="button" className={`phone-cta${r.alt ? " alt" : ""}`} onClick={() => { flash(r.alt ? "✓ read-only: opening tasks" : "✓ create allowed: new report"); pushLog(r.alt ? <><span className="inf">GET /tasks</span> <span className="ok">200</span></> : <><span className="inf">POST /reports</span> <span className="ok">201</span> · created</>); }}>{r.cta}</button>
          </div>
          <ul className="phone-list">
            <li>Site visit — Tower B <span className="st done">done</span></li>
            <li>Weekly summary <span className="st prog">in progress</span></li>
          </ul>
          <nav className="phone-tabs" aria-label="App tab bar">
            {r.tabs.map((t, i) => <span key={`${role}-${t}`} className={`ptab${t === r.active ? " act" : ""}`} style={vars({ "--ti": i })}>{TAB_ICONS[t]}<span>{t}</span></span>)}
          </nav>
        </div>
        <div className={`phone-toast${ptShow ? " show" : ""}`} role="status">{pt}</div>
      </div>
      <div className="demo-log" ref={logRef} aria-live="polite" aria-label="Auth event log">
        {log.map((l) => <div key={l.id}><span style={{ opacity: 0.55 }}>{l.time}</span> {l.node}</div>)}
      </div>
    </div>
  );
}

/* ============================== PROJECT 02 · MAIL ============================== */

type MailFile = { id: number; name: string; size: string; unnamed: boolean; seq: number };
const FILE_POOL = [{ name: "site-report.pdf", size: "1.2 MB" }, { name: "", size: "480 KB" }, { name: "photos.zip", size: "3.4 MB" }, { name: "invoice-0042.pdf", size: "220 KB" }];
const STAGES = ["Validating inputs", "Sanitizing attachments", "Queuing via Nodemailer", "Delivered to inbox"];
const phoneOK = (v: string) => /^(\+?60|0)1\d{8,9}$/.test(v.replace(/[\s-]/g, ""));

function MailDemo() {
  const notify = useNotify();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [files, setFiles] = useState<MailFile[]>([]);
  const [phase, setPhase] = useState<"idle" | "sending" | "done">("idle");
  const [stageDone, setStageDone] = useState(0);
  const [logMsg, setLogMsg] = useState<ReactNode>(<>nodemailer: <span className="ok">idle</span> · awaiting submission</>);
  const poolIdx = useRef(0);
  const seq = useRef(0);
  const alive = useRef(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => { alive.current = true; const tl = timers.current; return () => { alive.current = false; tl.forEach(clearTimeout); }; }, []);

  const nameOK = name.trim().length >= 2;
  const pState = !phone.trim() ? "empty" : phoneOK(phone) ? "ok" : "bad";
  const canSend = nameOK && pState === "ok" && phase === "idle";

  const addFile = () => {
    const p = FILE_POOL[poolIdx.current++ % FILE_POOL.length];
    const id = ++seq.current;
    setFiles((f) => [...f, { id, name: p.name, size: p.size, unnamed: !p.name, seq: id }]);
    if (!p.name) {
      notify("Unnamed file added — watch the pipeline sanitize it", "warn");
      timers.current.push(setTimeout(() => {
        if (!alive.current) return;
        setFiles((fs) => fs.map((f) => (f.id === id ? { ...f, unnamed: false, name: `attachment-${id}.bin` } : f)));
        setLogMsg(<>nodemailer: <span className="ok">sanitized</span> · unnamed file → attachment-{id}.bin</>);
      }, 900));
    }
  };
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSend) return;
    setPhase("sending"); setStageDone(0);
    for (let i = 0; i < STAGES.length; i++) { await sleep(620); if (!alive.current) return; setStageDone(i + 1); }
    await sleep(350); if (!alive.current) return;
    setPhase("done");
    setLogMsg(<>nodemailer: <span className="ok">250 OK</span> · message queued · attachments={files.length}</>);
    notify("Demo submission delivered ✓", "ok");
  };
  const reset = () => { setPhase("idle"); setStageDone(0); setName(""); setPhone(""); setFiles([]); poolIdx.current = 0; setLogMsg(<>nodemailer: <span className="ok">idle</span> · awaiting submission</>); };

  return (
    <BrowserChrome addr="mbl.app/submit">
      {phase === "idle" && (
        <form onSubmit={submit} noValidate>
          <div className="mail-grid">
            <div className="field">
              <label htmlFor="mName">Full name</label>
              <input id="mName" type="text" placeholder="e.g. Aisha Rahman" autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
              <span className={`hint${nameOK ? " ok" : ""}`}>{nameOK ? "✓ looks good" : ""}</span>
            </div>
            <div className="field">
              <label htmlFor="mPhone">Phone (MY mobile)</label>
              <input id="mPhone" type="tel" placeholder="+60 12-345 6789" autoComplete="off" className={pState === "ok" ? "good" : pState === "bad" ? "bad" : ""} value={phone} onChange={(e) => setPhone(e.target.value)} />
              <span className={`hint${pState === "ok" ? " ok" : pState === "bad" ? " err" : ""}`}>{pState === "empty" ? "format: +60 / 01x…" : pState === "ok" ? "✓ valid MY mobile" : "✗ try +60 12-345 6789"}</span>
            </div>
          </div>
          <div className="files-row">
            {files.map((f) => (
              <span key={f.id} className={`file-chip${f.unnamed ? " unnamed" : ""}`}>
                {f.unnamed ? "⚠ unnamed-file" : `📎 ${f.name}`} <small>{f.size}{!f.unnamed && f.name.startsWith("attachment-") ? " · auto-named ✓" : ""}</small>
                <button type="button" aria-label="Remove attachment" onClick={() => setFiles((fs) => fs.filter((x) => x.id !== f.id))}>✕</button>
              </span>
            ))}
            <button type="button" className="add-file" onClick={addFile} disabled={files.length >= 4}>{files.length >= 4 ? "max 4 files" : "＋ Add file"}</button>
          </div>
          <button type="submit" className="send-btn" disabled={!canSend}>Send submission →</button>
        </form>
      )}
      {phase === "sending" && (
        <div className="pipeline" aria-live="polite">
          {STAGES.map((s, i) => (
            <div key={s} className={`pipe-stage${i < stageDone ? " done" : i === stageDone ? " run" : ""}`}>
              <span className="ic">{i < stageDone ? "✓" : i + 1}</span>
              <span>{s}{i === 1 && files.length ? ` (${files.length})` : ""}</span>
            </div>
          ))}
        </div>
      )}
      {phase === "done" && (
        <div className="mail-success">
          <div className="big">✓</div>
          <h4>Delivered to inbox</h4>
          <p>{name.trim()} · {phone.trim()} · {files.length} attachment{files.length === 1 ? "" : "s"}, all named. Zero silent failures.</p>
          <button type="button" className="btn btn-pa" onClick={reset}>↺ Send another</button>
        </div>
      )}
      <p className="mail-log">{logMsg}</p>
    </BrowserChrome>
  );
}

/* ============================== PROJECT 03 · DNS ============================== */

type RecKey = "mx" | "spf" | "dkim" | "dmarc";
const RECS: { key: RecKey; name: string; val: string; w: number }[] = [
  { key: "mx", name: "MX", val: "aspmx.l.google.com · priority 1", w: 40 },
  { key: "spf", name: "SPF", val: "v=spf1 include:_spf.google.com ~all", w: 20 },
  { key: "dkim", name: "DKIM", val: "google._domainkey · v=DKIM1; k=rsa; p=MI…", w: 25 },
  { key: "dmarc", name: "DMARC", val: "v=DMARC1; p=quarantine; rua=mailto:…", w: 15 },
];
const CIRC = 351.86;
function DnsDemo() {
  const notify = useNotify();
  const [on, setOn] = useState<Record<RecKey, boolean>>({ mx: true, spf: true, dkim: false, dmarc: false });
  let score = RECS.reduce((s, r) => s + (on[r.key] ? r.w : 0), 0);
  let cls: "good" | "warn" | "bad", label: string, land: string, color: string;
  if (!on.mx) { cls = "bad"; label = "Mail bounces"; land = "Nowhere — no MX record"; color = "var(--red)"; score = Math.min(score, 10); }
  else if (score >= 90) { cls = "good"; label = "Inbox-ready"; land = "Inbox, reliably"; color = "var(--green)"; }
  else if (score >= 60) { cls = "warn"; label = "Spam risk"; land = "Spam, sometimes"; color = "var(--amber)"; }
  else { cls = "bad"; label = "Likely spam"; land = "Spam folder"; color = "var(--red)"; }
  const toggle = (k: RecKey) => {
    const next = { ...on, [k]: !on[k] };
    setOn(next);
    if (k === "mx" && !next.mx) notify("MX off — nothing arrives at all now", "warn");
    if (next.mx && next.spf && next.dkim && next.dmarc) notify("Full authentication stack — inbox-ready ✓", "ok");
  };
  return (
    <BrowserChrome addr="umiconsultants.com — DNS & email">
      <div className="dns-grid">
        <div>
          {RECS.map((r) => (
            <div key={r.key} className={`rec${on[r.key] ? " on" : ""}`}>
              <span className="rdot" />
              <div className="rinfo"><p className="rname">{r.name}</p><p className="rval">{r.val}</p></div>
              <button type="button" className="switch" role="switch" aria-checked={on[r.key]} aria-label={`Toggle ${r.name} record`} onClick={() => toggle(r.key)} />
            </div>
          ))}
        </div>
        <div className="dns-score">
          <div className="ring-wrap">
            <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
              <circle className="ring-bg" cx="66" cy="66" r="56" fill="none" strokeWidth="9" />
              <circle className="ring-fg" cx="66" cy="66" r="56" fill="none" strokeWidth="9" strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - score / 100)} style={{ stroke: color }} />
            </svg>
            <div className="ring-num"><span>{score}<small>deliverability</small></span></div>
          </div>
          <span className={`dns-verdict ${cls}`}>{label}</span>
          <p className="dns-lands">→ lands in: <b>{land}</b></p>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* ============================== SECTIONS ============================== */

function Hero() {
  let idx = 0;
  const line = (text: string, grad: boolean) => (
    <span className={`line${grad ? " grad" : ""}`} aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} className="ltr" style={{ ...vars({ "--i": idx++ }), ...(grad ? { backgroundSize: `${text.length * 100}% 100%`, backgroundPosition: `${(i / (text.length - 1)) * 100}% 0` } : {}) }}>{ch}</span>
      ))}
    </span>
  );
  return (
    <header id="top">
      <div className="hero-bg" aria-hidden="true"><div className="blob blob-1" /><div className="blob blob-2" /><div className="blob blob-3" /><div className="hero-grid" /></div>
      <div id="cursorGlow" aria-hidden="true" />
      <div className="hero-in">
        <div>
          <p className="kicker">Front-End Engineer · React &amp; React Native</p>
          <h1 className="hero-name" aria-label="Ismail Ahmad">{line("ISMAIL", false)}{line("AHMAD", true)}</h1>
          <p className="hero-role">$ role → <b>Front-End Engineer</b> · web + mobile · pixel → production</p>
          <p className="hero-val">I build <strong>fast, accessible interfaces</strong> — and the auth, roles, and email systems behind them. React, Next.js, and React Native, <strong>shipped end to end</strong>: from the first component to the deployed product.</p>
          <div className="hero-links">
            <a className="btn btn-primary" href="#projects"><ArrowIcon />See my work</a>
            <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer"><GitHubIcon />GitHub</a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer"><LinkedInIcon />LinkedIn</a>
            <a className="btn" href={`mailto:${EMAIL}`}><MailIcon />Email</a>
            <PrintButton />
          </div>
          <div className="hero-chips">
            <span className="chip"><span className="dot" /><b>Open to opportunities</b></span>
            <span className="chip">📍 Kuala Lumpur, MY</span>
            <span className="chip">🕐 <b><LiveClock /></b>&nbsp;GMT+8</span>
          </div>
        </div>
        <Terminal />
      </div>
      <div className="scroll-cue" aria-hidden="true">scroll<span /></div>
    </header>
  );
}

function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SectionHead kicker="01 — About" title={<>Engineer first,<br /><em>self-taught</em> all the way.</>} />
        <div className="about-grid">
          <aside className="about-card rv" style={vars({ "--d": ".1s" })}>
            <div className="avatar" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs><linearGradient id="avg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#38B6FF" /><stop offset=".55" stopColor="#8B7CFF" /><stop offset="1" stopColor="#FF4D9D" /></linearGradient></defs>
                <rect x="8" y="8" width="104" height="104" rx="24" fill="none" stroke="url(#avg)" strokeWidth="2.5" />
                <path d="M8 40h104M8 80h104M40 8v104M80 8v104" stroke="rgba(56,182,255,.12)" strokeWidth="1" />
                <text x="60" y="72" textAnchor="middle" fontFamily="var(--disp)" fontWeight="800" fontSize="36" fill="#F4F1E9">IA</text>
                <circle cx="97" cy="97" r="7" fill="#3DDC97" /><circle cx="97" cy="97" r="11" fill="none" stroke="#3DDC97" strokeOpacity=".4" />
              </svg>
            </div>
            <h3>Ismail Ahmad</h3>
            <p className="sub">front-end engineer · freelance</p>
            <div className="fact"><span className="l">Location</span><span className="v">Kuala Lumpur, Malaysia<small>DE Rantau nomad pass</small></span></div>
            <div className="fact"><span className="l">Timezone</span><span className="v">GMT+8 · <LiveClock short /><small>async-friendly, overlaps US &amp; EU</small></span></div>
            <div className="fact"><span className="l">Work style</span><span className="v">Remote-first<small>freelance &amp; full-time roles</small></span></div>
            <div className="fact"><span className="l">Status</span><span className="v" style={{ color: "var(--green)" }}>Open to opportunities</span></div>
          </aside>
          <div className="about-copy">
            <p className="rv">I&apos;m a <strong>self-taught front-end engineer who ships whole products, not just screens</strong>. My day-to-day is TypeScript across <span className="hl-b">Next.js</span> on the web and <span className="hl-b">React Native (Expo)</span> on mobile — with a soft spot for the hard parts: authentication, role-based access, and interfaces that reconfigure themselves for whoever signs in.</p>
            <p className="rv" style={vars({ "--d": ".08s" })}>I freelance remotely from <strong>Kuala Lumpur</strong> on Malaysia&apos;s DE Rantau nomad pass, collaborating across time zones with clients far from GMT+8. I care about the unglamorous layer as much as the UI: <span className="hl">secure token storage, session tracking, attachment edge cases, DNS records</span> — the things that make software trustworthy.</p>
            <p className="rv" style={vars({ "--d": ".14s" })}>Right now I&apos;m going deeper on <strong>server-side session security</strong> and React Native navigation architecture — learning the way I always have: by building it, breaking it, and fixing it in public.</p>
            <div className="human rv" style={vars({ "--d": ".2s" })}><b>Off the keyboard</b>I lift (100&nbsp;kg deadlift club, 70&nbsp;kg bench and counting), run 1–8&nbsp;km depending on whether it&apos;s a workout day, and treat KL&apos;s kopi shops as a second office.</div>
            <div className="learning rv" style={vars({ "--d": ".26s" })}>
              <span className="lbl">Currently learning →</span>
              <span className="tag warn">Session auth at scale</span><span className="tag warn">RN navigation patterns</span><span className="tag warn">PostgreSQL performance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead kicker="02 — Skills & Stack" title={<>Tools I <em>actually ship with</em>.</>} sub="Grouped and honest. No progress bars pretending I'm 92% CSS — the projects below are the receipts." />
        <div className="skills-grid">
          {SKILLS.map((g, i) => (
            <div key={g.title} className="skill-card rv" style={vars({ "--sc": g.color, "--d": `${i * 0.07}s` })}>
              <p className="idx">{g.idx}</p><h3>{g.title}</h3>
              <ul>{g.items.map(([b, rest]) => <li key={b}><span><b>{b}</b>{rest}</span></li>)}</ul>
            </div>
          ))}
        </div>
        <p className="skills-note rv">every skill above appears in at least one shipped project below — click through and check.</p>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHead kicker="03 — Selected Projects" title={<>Don&apos;t take my word for it.<br /><em>Try the interfaces.</em></>} sub="Static screenshots hide everything that matters. Each project below ships with a live, working demo of its core mechanic — built right into this page." />

        <article className="proj first rv" style={vars({ "--pa": "var(--blue)" })}>
          <span className="big-num" aria-hidden="true">01</span>
          <div className="proj-copy">
            <p className="proj-meta"><span>Mobile app</span><span className="sep">/</span><span>Contract · 2026</span><span className="sep">/</span><span>React Native</span></p>
            <h3>UMI Mobile App</h3>
            <p className="tagline">One app that reshapes itself for every role.</p>
            <p className="desc">Field teams needed a single app where admins, managers, and staff see <b>completely different tools</b> — without shipping three apps. I built permission-driven navigation: tabs, screens, and CRUD actions render from the signed-in user&apos;s role, backed by secure session auth.</p>
            <p className="proj-role"><span className="l">My role</span>Mobile engineer — auth architecture &amp; adaptive UI</p>
            <div className="proj-stack">{["React Native", "Expo", "TypeScript", "Secure Store", "EAS Build", "Node.js", "PostgreSQL"].map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <p className="proj-note"><b>Craft note:</b> migrated JWT → server-side sessions with device tracking; tokens live in the device secure store, never AsyncStorage. Zero hardcoded tab indexes.</p>
            <div className="proj-links"><a className="btn btn-pa" href={`${GITHUB}?tab=repositories`} target="_blank" rel="noopener noreferrer">GitHub ↗</a><span className="badge-private">🔒 client code — walkthrough on request</span></div>
          </div>
          <div className="proj-demo"><p className="demo-hint">Live demo — switch roles, watch the app rebuild</p><PhoneDemo /></div>
        </article>

        <article className="proj flip rv" style={vars({ "--pa": "var(--magenta)" })}>
          <span className="big-num" aria-hidden="true">02</span>
          <div className="proj-copy">
            <p className="proj-meta"><span>Web platform</span><span className="sep">/</span><span>Contract · 2026</span><span className="sep">/</span><span>Next.js</span></p>
            <h3>MBL</h3>
            <p className="tagline">Forms in, reliable email out — attachments included.</p>
            <p className="desc">MBL needed submissions to become <b>dependable email workflows</b>: validated inputs, safely named attachments, no silent failures. I built the Next.js front end and the Nodemailer pipeline behind it — including the edge cases everyone forgets, like unnamed files.</p>
            <p className="proj-role"><span className="l">My role</span>Front-end engineer — forms, validation &amp; email pipeline</p>
            <div className="proj-stack">{["Next.js", "TypeScript", "Node.js", "Nodemailer", "PostgreSQL", "Railway"].map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <p className="proj-note"><b>Result:</b> every attachment leaves with a deterministic filename; invalid phone numbers never reach the inbox. Try adding the unnamed file in the demo →</p>
            <div className="proj-links"><a className="btn btn-pa" href={`${GITHUB}?tab=repositories`} target="_blank" rel="noopener noreferrer">GitHub ↗</a><span className="badge-private">🔒 client code — walkthrough on request</span></div>
          </div>
          <div className="proj-demo"><p className="demo-hint">Live demo — validate, attach, send</p><MailDemo /></div>
        </article>

        <article className="proj rv" style={vars({ "--pa": "var(--green)" })}>
          <span className="big-num" aria-hidden="true">03</span>
          <div className="proj-copy">
            <p className="proj-meta"><span>Brand &amp; infrastructure</span><span className="sep">/</span><span>Founder · 2025 —</span><span className="sep">/</span><span>Live</span></p>
            <h3>UMI Consultants</h3>
            <p className="tagline">The consultancy&apos;s front door — and its plumbing.</p>
            <p className="desc">A consultancy is only as credible as its site and its email. I designed and shipped <b>umiconsultants.com</b>, then configured the domain&apos;s DNS and email authentication so messages land in <b>inboxes, not spam folders</b>.</p>
            <p className="proj-role"><span className="l">My role</span>Founder — design, build, DNS &amp; deliverability</p>
            <div className="proj-stack">{["Squarespace", "Custom CSS", "DNS · MX", "SPF", "DKIM", "DMARC"].map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <p className="proj-note"><b>Craft note:</b> the site is the easy half. SPF, DKIM and DMARC are why client replies actually arrive — toggle them in the demo and watch deliverability change.</p>
            <div className="proj-links"><a className="btn btn-pa" href="https://umiconsultants.com" target="_blank" rel="noopener noreferrer"><ExternalIcon />Live site ↗</a></div>
          </div>
          <div className="proj-demo"><p className="demo-hint">Live demo — break &amp; fix deliverability</p><DnsDemo /></div>
        </article>

        <div className="meta-proj rv">
          <div>
            <h4>04 · This portfolio <span style={{ color: "var(--blue)" }}>— you&apos;re looking at it</span></h4>
            <p>Built in <b>Next.js + TypeScript</b>. Semantic markup, keyboard-navigable demos, reduced-motion aware, zero trackers. View source — it&apos;s all there.</p>
          </div>
          <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <SectionHead kicker="04 — Experience" title={<>Freelance, <em>end to end</em>.</>} sub="Client contracts and my own consultancy — every role below covers design, build, and the deploy that follows." />
        <div className="timeline">
          {EXPERIENCE.map((e) => (
            <div key={e.role} className="tl-item rv" style={vars({ "--tc": e.color })}>
              <p className="tl-date">{e.date}</p><h3>{e.role}</h3>
              <p className="co"><b>{e.co}</b>{e.sub}</p>
              <ul>{e.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="edu">
          <div className="edu-card rv"><p className="l">Education</p><p><b>Self-taught engineer.</b> Every concept I know came from building it, breaking it, and reading the source — the GitHub log is the transcript.</p></div>
          <div className="edu-card rv" style={vars({ "--d": ".08s" })}><p className="l">Currently learning</p><p><b>Session security at scale</b> · React Native navigation architecture · PostgreSQL query performance — each tied to a live project, not a course certificate.</p></div>
        </div>
        <div className="notes">
          <p className="notes-head rv">Field notes — short write-ups from real bugs I&apos;ve fixed</p>
          <div className="notes-grid">
            {NOTES.map((n, i) => (
              <div key={n.title} className="note-card rv" style={vars({ "--nc": n.color, "--d": `${i * 0.07}s` })}>
                <span className="nk">{n.k}</span><h4>{n.title}</h4><p>{n.body}</p>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer">Notes on GitHub →</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const notify = useNotify();
  const [n, setN] = useState(""); const [e, setE] = useState(""); const [m, setM] = useState("");
  const [errs, setErrs] = useState({ n: "", e: "", m: "" });
  const [sent, setSent] = useState(false);
  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const next = {
      n: n.trim().length < 2 ? "✗ please add your name" : "",
      e: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim()) ? "✗ that email doesn’t look right" : "",
      m: m.trim().length < 10 ? "✗ a few more words (10+ chars) helps me reply well" : "",
    };
    setErrs(next);
    if (next.n || next.e || next.m) return;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Portfolio inquiry — ${n.trim()}`)}&body=${encodeURIComponent(`${m.trim()}\n\n— ${n.trim()}\n${e.trim()}`)}`;
    setSent(true);
    notify("Opening your mail app — message pre-filled ✓", "ok");
  };
  return (
    <section id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-left rv">
            <p className="sec-kicker">05 — Contact</p>
            <h2>Let&apos;s work<br />together<em>.</em></h2>
            <p>I&apos;m open to <strong style={{ color: "var(--paper)" }}>front-end roles</strong> and select freelance projects. Remote-first, comfortable across time zones from GMT+8 — I reply within 24–48 hours.</p>
            <div className="email-big"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><CopyButton /></div>
            <div className="contact-socials">
              <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <PrintButton>Résumé (PDF) ↓</PrintButton>
            </div>
            <div className="contact-facts">
              <p className="cf"><span className="ic">●</span><span><b style={{ color: "var(--green)" }}>Available now</b> — full-time &amp; contract</span></p>
              <p className="cf"><span className="ic">📍</span><span>Kuala Lumpur · <b><LiveClock short /></b> local (GMT+8)</span></p>
              <p className="cf"><span className="ic">🌐</span><span>Remote worldwide · async-friendly</span></p>
            </div>
          </div>
          <div className="contact-form-card rv" style={vars({ "--d": ".1s" })}>
            <p className="fh">// send a message — opens your mail app, nothing stored</p>
            {!sent ? (
              <form id="contactForm" onSubmit={submit} noValidate>
                <div className="field"><label htmlFor="cName">Your name</label><input id="cName" type="text" placeholder="Who's reaching out?" autoComplete="name" value={n} onChange={(ev) => setN(ev.target.value)} /><span className="form-err">{errs.n}</span></div>
                <div className="field"><label htmlFor="cEmail">Your email</label><input id="cEmail" type="email" placeholder="you@company.com" autoComplete="email" value={e} onChange={(ev) => setE(ev.target.value)} /><span className="form-err">{errs.e}</span></div>
                <div className="field"><label htmlFor="cMsg">Message</label><textarea id="cMsg" placeholder="Role, project, or just a hello…" value={m} onChange={(ev) => setM(ev.target.value)} /><span className="form-err">{errs.m}</span></div>
                <button type="submit" className="btn btn-primary" style={{ justifyContent: "center", padding: 13 }}>Let&apos;s work together →</button>
              </form>
            ) : (
              <div className="contact-success">
                <div className="big">✓</div>
                <h4>Your mail app should be open</h4>
                <p>It&apos;s pre-filled and ready to send. No mail app? Write to <b>{EMAIL}</b> — or copy it below.</p>
                <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                  <CopyButton />
                  <button type="button" className="btn" onClick={() => { setSent(false); setN(""); setE(""); setM(""); setErrs({ n: "", e: "", m: "" }); }}>↺ Write another</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ResumeDoc() {
  return (
    <div id="resume">
      <h1>ISMAIL AHMAD</h1>
      <p className="r-title">Front-End Engineer — React · Next.js · React Native</p>
      <p className="r-contact">{EMAIL} · github.com/ismail-ahmad · linkedin.com/in/ismail-ahmad · Kuala Lumpur, MY (GMT+8) · Remote worldwide</p>
      <h2>Summary</h2>
      <p>Self-taught front-end engineer shipping complete web and mobile products in TypeScript. Specializes in authentication (JWT &amp; server-side sessions), role-based access control with permission-driven UI, and reliable transactional email pipelines. Freelances remotely across time zones; owns design, build, and deployment.</p>
      <h2>Skills</h2>
      <p><b>Languages:</b> TypeScript, JavaScript (ES2022+), HTML5, CSS3, SQL · <b>Frameworks:</b> React, Next.js (App Router), React Native + Expo, Node.js 22, Nodemailer · <b>Auth &amp; Data:</b> JWT &amp; session auth, RBAC, Expo Secure Store, PostgreSQL, REST, regex validation · <b>Tooling:</b> Git/GitHub, pnpm, Expo EAS Build, Railway, Google Cloud, DNS (MX/SPF/DKIM/DMARC)</p>
      <h2>Projects</h2>
      <div className="r-row"><h3>UMI Mobile App</h3> <span className="r-meta">— Mobile Engineer (Contract) · React Native, Expo, TypeScript, Secure Store, Node.js, PostgreSQL</span><ul><li>Built permission-driven navigation: tabs, screens, and CRUD actions render from the signed-in user&apos;s role — one codebase, every role.</li><li>Migrated JWT to session-based auth with device/session tracking in PostgreSQL; tokens stored in Expo Secure Store.</li></ul></div>
      <div className="r-row"><h3>MBL</h3> <span className="r-meta">— Front-End Engineer (Contract) · Next.js, TypeScript, Nodemailer, PostgreSQL, Railway</span><ul><li>Built form-to-email workflows with live validation and attachment sanitization, including deterministic naming for unnamed uploads.</li><li>Hardened UI edge cases: Malaysian phone validation, embedded-media permissions, type-safe components.</li></ul></div>
      <div className="r-row"><h3>UMI Consultants — umiconsultants.com</h3> <span className="r-meta">— Founder &amp; Web Engineer · Squarespace, custom CSS, DNS</span><ul><li>Designed and shipped the consultancy site; configured MX, SPF, DKIM, and DMARC for reliable email deliverability.</li></ul></div>
      <h2>Experience</h2>
      <div className="r-row"><h3>Independent Front-End Engineer — Freelance</h3> <span className="r-meta">· 2024 — Present · Remote / Kuala Lumpur</span><ul><li>Ship production Next.js and React Native apps from brief to deployment.</li><li>Design auth end to end: sessions, secure storage, role-based access down to individual controls.</li><li>Own transactional email, upload edge cases, DNS, and deploys on Railway and Google Cloud.</li></ul></div>
      <div className="r-row"><h3>MBL — Contract Front-End Engineer</h3> <span className="r-meta">· 2026 — Present</span><ul><li>Form → email workflows with Nodemailer; attachment sanitization and MY phone validation.</li></ul></div>
      <div className="r-row"><h3>UMI Mobile App — Contract Mobile Engineer</h3> <span className="r-meta">· 2026 — Present</span><ul><li>Role-aware navigation architecture; JWT → session migration with device tracking.</li></ul></div>
      <div className="r-row"><h3>UMI Consultants — Founder &amp; Web Engineer</h3> <span className="r-meta">· 2025 — Present</span><ul><li>Brand site, DNS, and email authentication; client engagements across web and mobile.</li></ul></div>
      <h2>Education</h2>
      <p>Self-taught engineer — continuous learning through building in public. Currently: session security at scale, React Native navigation architecture, PostgreSQL performance.</p>
      <p style={{ marginTop: 8, color: "#555", fontSize: 10 }}>Client code walkthroughs and references available on request.</p>
    </div>
  );
}

/* ============================== PAGE ============================== */

export default function Page() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [year, setYear] = useState(2026);
  const toastSeq = useRef(0);
  const toastTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const notify = useCallback((msg: string, kind: ToastKind = "info") => {
    const id = ++toastSeq.current;
    setToasts((t) => [...t.slice(-2), { id, msg, kind }]);
    toastTimers.current.push(setTimeout(() => setToasts((ts) => ts.map((x) => (x.id === id ? { ...x, leaving: true } : x))), 3100));
    toastTimers.current.push(setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), 3450));
  }, []);
  useEffect(() => { const tl = toastTimers.current; setYear(new Date().getFullYear()); return () => tl.forEach(clearTimeout); }, []);

  /* scrollspy */
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    NAV.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  /* reveals */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* single rAF loop: progress, nav state, back-top, cursor glow, hero parallax */
  useEffect(() => {
    const bar = document.getElementById("progressBar");
    const nav = document.getElementById("nav");
    const top = document.getElementById("backTop");
    const glow = document.getElementById("cursorGlow");
    const heroBg = document.querySelector<HTMLElement>(".hero-bg");
    const hero = document.getElementById("top");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glowOn = !rm && window.matchMedia("(pointer: fine)").matches;
    let raf = 0, gx = window.innerWidth / 2, gy = window.innerHeight * 0.4, tx = gx, ty = gy;
    const onMove = (e: PointerEvent) => { if (!hero) return; const r = hero.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
    if (glowOn && hero) hero.addEventListener("pointermove", onMove);
    if (!glowOn && glow) glow.style.display = "none";
    const frame = () => {
      const y = window.scrollY || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, y / max)})`;
      if (nav) nav.classList.toggle("scrolled", y > 8);
      if (top) top.classList.toggle("show", y > 600);
      if (glowOn && glow) { gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08; glow.style.left = `${gx}px`; glow.style.top = `${gy}px`; }
      if (heroBg && !rm && y < window.innerHeight * 1.2) heroBg.style.transform = `translateY(${y * 0.18}px)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); if (hero) hero.removeEventListener("pointermove", onMove); };
  }, []);

  /* menu lock + escape */
  useEffect(() => {
    document.body.classList.toggle("locked", menuOpen);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => { document.body.classList.remove("locked"); document.removeEventListener("keydown", onKey); };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`${syne.variable} ${inter.variable} ${mono.variable} site-root`}>
      <style>{CSS}</style>
      <title>Ismail Ahmad — Front-End Engineer</title>
      <meta name="description" content="Ismail Ahmad — Front-End Engineer. React, Next.js & React Native. Role-aware UI, secure auth, and email systems that don't fail silently. Kuala Lumpur · remote worldwide." />
      <meta name="theme-color" content="#070B14" />
      <meta property="og:title" content="Ismail Ahmad — Front-End Engineer" />
      <meta property="og:description" content="I build fast, accessible web & mobile interfaces — and the auth, roles, and email systems behind them." />
      <ToastCtx.Provider value={notify}>
        <div className="site">
          <a className="skip" href="#projects">Skip to projects</a>
          <div id="progressBar" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />

          <nav id="nav" aria-label="Primary">
            <div className="nav-in">
              <a className="logo" href="#top" aria-label="Ismail Ahmad — home"><span className="logo-mark">IA</span>Ismail<span style={{ color: "var(--blue)" }}>.</span></a>
              <ul className="nav-links">
                {NAV.map((l) => (
                  <li key={l.id}><a href={`#${l.id}`} className={active === l.id ? "active" : ""} aria-current={active === l.id ? "true" : undefined}><span className="n">{l.n}</span>{l.label}</a></li>
                ))}
              </ul>
              <div className="nav-cta">
                <PrintButton className="btn btn-ghost" />
                <a className="btn btn-primary" href="#contact">Hire me</a>
                <button id="menuBtn" type="button" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobileMenu" onClick={() => setMenuOpen(true)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
                </button>
              </div>
            </div>
          </nav>

          <div id="mobileMenu" className={menuOpen ? "open" : ""} aria-hidden={!menuOpen}>
            <div className="mm-top">
              <span className="logo"><span className="logo-mark">IA</span>Ismail<span style={{ color: "var(--blue)" }}>.</span></span>
              <button type="button" className="btn" aria-label="Close menu" onClick={closeMenu}>✕ Close</button>
            </div>
            <ul className="mm-links">
              {NAV.map((l) => <li key={l.id}><a href={`#${l.id}`} onClick={closeMenu}><span className="n">{l.n}</span>{l.label}</a></li>)}
            </ul>
            <div className="mm-foot">
              <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>GitHub ↗</a>
              <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>LinkedIn ↗</a>
              <PrintButton />
              <a className="btn btn-primary" href={`mailto:${EMAIL}`} onClick={closeMenu}>Email me</a>
            </div>
          </div>

          <main>
            <Hero />
            <div className="marquee" aria-hidden="true">
              <div className="marquee-track">
                {[0, 1].map((k) => <ul key={k}>{MARQUEE.map((m) => <li key={m}><b>✦</b>{m}</li>)}</ul>)}
              </div>
            </div>
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>

          <footer>
            <div className="wrap">
              <div className="foot-grid">
                <div className="foot-brand">
                  <span className="logo"><span className="logo-mark">IA</span>Ismail<span style={{ color: "var(--blue)" }}>.</span></span>
                  <p>Front-end engineer building interfaces — and the systems behind them — from Kuala Lumpur to anywhere.</p>
                </div>
                <nav className="foot-links" aria-label="Footer">
                  {NAV.map((l) => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
                </nav>
                <p className="foot-meta">Kuala Lumpur · GMT+8<br /><b><LiveClock /></b> local time<br /><span style={{ color: "var(--green)" }}>●</span> open to opportunities</p>
              </div>
              <div className="foot-bottom">
                <span>© {year} Ismail Ahmad — built with Next.js. Kuala Lumpur · No trackers.</span>
                <a href="#top">Back to top ↑</a>
              </div>
            </div>
          </footer>

          <button id="backTop" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 19V5m0 0l-6 6m6-6l6 6" /></svg>
          </button>
          <div id="toasts" aria-live="polite" role="status">
            {toasts.map((t) => <div key={t.id} className={`toast ${t.kind}${t.leaving ? " out" : ""}`}>{t.msg}</div>)}
          </div>
        </div>
        <ResumeDoc />
      </ToastCtx.Provider>
    </div>
  );
}