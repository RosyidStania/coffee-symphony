import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&family=Playfair+Display:ital,wght@0,700;1,500&display=swap');

  :root {
    --cream: #F5EFE6;
    --warm-white: #FAF7F2;
    --espresso: #2C1810;
    --coffee: #6B3A2A;
    --mocha: #9B6B4F;
    --latte: #C8A882;
    --foam: #E8D5BC;
    --accent: #8B4513;
    --gold: #C9A96E;
    --text-dark: #1C0F08;
    --text-muted: #7A6055;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--warm-white);
    color: var(--text-dark);
    overflow-x: hidden;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes floatBob {
    0%, 100% { transform: translateY(0px) rotate(-2deg); }
    50% { transform: translateY(-12px) rotate(2deg); }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.85); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(-30px); }
    to { opacity: 1; transform: translateX(0); }
  }

  .animate-fade-up { animation: fadeUp 0.9s cubic-bezier(.22,.68,0,1.2) forwards; }
  .animate-fade-in { animation: fadeIn 1.2s ease forwards; }
  .animate-scale-in { animation: scaleIn 0.8s cubic-bezier(.22,.68,0,1.2) forwards; }
  .delay-1 { animation-delay: 0.1s; opacity: 0; }
  .delay-2 { animation-delay: 0.25s; opacity: 0; }
  .delay-3 { animation-delay: 0.4s; opacity: 0; }
  .delay-4 { animation-delay: 0.55s; opacity: 0; }
  .delay-5 { animation-delay: 0.7s; opacity: 0; }

  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 60px;
    background: rgba(250,247,242,0.85);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(201,169,110,0.2);
    transition: all 0.3s ease;
  }
  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px; font-weight: 600; letter-spacing: 2px;
    color: var(--espresso);
    display: flex; align-items: center; gap: 10px;
  }
  .nav-logo span { color: var(--gold); }
  .nav-links {
    display: flex; gap: 36px; list-style: none; align-items: center;
  }
  .nav-links a {
    text-decoration: none; color: var(--text-muted);
    font-size: 14px; font-weight: 400; letter-spacing: 0.5px;
    transition: color 0.3s;
  }
  .nav-links a:hover { color: var(--espresso); }
  .nav-cta {
    background: var(--espresso); color: var(--cream) !important;
    padding: 10px 24px; border-radius: 50px;
    font-weight: 500 !important;
    transition: background 0.3s, transform 0.2s !important;
  }
  .nav-cta:hover { background: var(--coffee) !important; transform: translateY(-1px); }

  .hero {
    min-height: 100vh;
    display: grid; grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 120px 60px 80px;
    position: relative; overflow: hidden;
    background: linear-gradient(135deg, var(--warm-white) 0%, var(--cream) 60%, var(--foam) 100%);
  }
  .hero::before {
    content: '';
    position: absolute; top: -100px; right: -100px;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,169,110,0.15) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-eyebrow {
    font-family: 'DM Sans', sans-serif;
    font-size: 12px; font-weight: 500; letter-spacing: 4px;
    text-transform: uppercase; color: var(--gold);
    margin-bottom: 20px;
  }
  .hero-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(52px, 6vw, 88px);
    font-weight: 600; line-height: 1.0;
    color: var(--espresso);
    margin-bottom: 10px;
  }
  .hero-title em {
    font-style: italic; color: var(--coffee);
    display: block;
  }
  .hero-subtitle {
    font-size: 16px; color: var(--text-muted);
    line-height: 1.7; max-width: 420px;
    margin: 24px 0 40px;
    font-weight: 300;
  }
  .hero-buttons { display: flex; gap: 16px; align-items: center; }
  .btn-primary {
    background: var(--espresso); color: var(--cream);
    border: none; padding: 16px 36px; border-radius: 50px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 500; cursor: pointer;
    transition: all 0.3s;
    letter-spacing: 0.3px;
  }
  .btn-primary:hover { background: var(--coffee); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(44,24,16,0.2); }
  .btn-ghost {
    background: transparent; color: var(--espresso);
    border: 1.5px solid var(--latte); padding: 15px 32px;
    border-radius: 50px; font-family: 'DM Sans', sans-serif;
    font-size: 15px; cursor: pointer; transition: all 0.3s;
  }
  .btn-ghost:hover { border-color: var(--espresso); background: rgba(44,24,16,0.04); }

  .hero-icons {
    display: flex; gap: 20px; margin-top: 48px;
  }
  .hero-icon-item {
    display: flex; flex-direction: column; align-items: center; gap: 6px;
  }
  .hero-icon-circle {
    width: 52px; height: 52px; border-radius: 50%;
    background: rgba(255,255,255,0.7);
    border: 1px solid var(--foam);
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; cursor: pointer; transition: all 0.3s;
    box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  }
  .hero-icon-circle:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(0,0,0,0.1); background: white; }
  .hero-icon-label { font-size: 10px; color: var(--text-muted); letter-spacing: 0.5px; }

  .hero-visual {
    display: flex; align-items: center; justify-content: center;
    position: relative;
  }
  .hero-cup-wrapper {
    position: relative; width: 380px; height: 380px;
    display: flex; align-items: center; justify-content: center;
  }
  .hero-ring {
    position: absolute; inset: 0; border-radius: 50%;
    border: 1px dashed rgba(201,169,110,0.4);
    animation: rotateSlow 30s linear infinite;
  }
  .hero-ring-2 {
    position: absolute; inset: 30px; border-radius: 50%;
    border: 1px solid rgba(201,169,110,0.15);
  }
  .hero-cup-bg {
    position: absolute; width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle at 40% 40%, rgba(255,255,255,0.9), rgba(232,213,188,0.6));
    box-shadow: 0 20px 60px rgba(107,58,42,0.15), inset 0 1px 0 rgba(255,255,255,0.8);
  }
  .hero-cup-emoji {
    font-size: 120px; position: relative; z-index: 2;
    animation: floatBob 4s ease-in-out infinite;
    filter: drop-shadow(0 20px 30px rgba(44,24,16,0.2));
  }
  .hero-price-badge {
    position: absolute; bottom: 40px; right: 20px;
    background: var(--espresso); color: var(--cream);
    padding: 12px 20px; border-radius: 50px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px; font-weight: 600;
    box-shadow: 0 8px 24px rgba(44,24,16,0.3);
    z-index: 3;
  }
  .hero-dot {
    position: absolute; width: 10px; height: 10px; border-radius: 50%;
    background: var(--gold); opacity: 0.7;
  }

  .section { padding: 100px 60px; }
  .section-eyebrow {
    font-size: 11px; font-weight: 500; letter-spacing: 4px;
    text-transform: uppercase; color: var(--gold);
    margin-bottom: 16px;
  }
  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(36px, 4vw, 56px);
    font-weight: 600; line-height: 1.15;
    color: var(--espresso);
  }
  .section-body {
    font-size: 16px; color: var(--text-muted);
    line-height: 1.8; font-weight: 300;
  }

  .menu-section {
    background: var(--warm-white);
  }
  .menu-header {
    display: flex; justify-content: space-between; align-items: flex-end;
    margin-bottom: 60px;
  }
  .menu-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px;
  }
  .menu-card {
    background: white; border-radius: 24px;
    padding: 32px; position: relative; overflow: hidden;
    border: 1px solid rgba(232,213,188,0.5);
    transition: all 0.4s cubic-bezier(.22,.68,0,1.2);
    cursor: pointer;
  }
  .menu-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 24px 60px rgba(107,58,42,0.12);
    border-color: var(--latte);
  }
  .menu-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--coffee), var(--gold));
    opacity: 0; transition: opacity 0.3s;
  }
  .menu-card:hover::before { opacity: 1; }
  .menu-card-emoji {
    font-size: 72px; display: block; margin-bottom: 20px;
    transition: transform 0.3s;
    filter: drop-shadow(0 8px 16px rgba(44,24,16,0.15));
  }
  .menu-card:hover .menu-card-emoji { transform: scale(1.1) rotate(-5deg); }
  .menu-card-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-weight: 600;
    color: var(--espresso); margin-bottom: 8px;
  }
  .menu-card-desc {
    font-size: 13px; color: var(--text-muted);
    line-height: 1.6; margin-bottom: 24px;
    font-weight: 300;
  }
  .menu-card-footer {
    display: flex; justify-content: space-between; align-items: center;
  }
  .menu-card-price {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px; font-weight: 600; color: var(--coffee);
  }
  .menu-card-actions { display: flex; gap: 10px; }
  .card-btn {
    width: 38px; height: 38px; border-radius: 50%;
    border: 1.5px solid var(--foam);
    background: transparent; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; transition: all 0.3s; color: var(--text-muted);
  }
  .card-btn:hover { background: var(--espresso); border-color: var(--espresso); color: white; }
  .menu-card-tag {
    position: absolute; top: 20px; right: 20px;
    background: var(--foam); color: var(--coffee);
    padding: 4px 12px; border-radius: 20px;
    font-size: 11px; font-weight: 500; letter-spacing: 0.5px;
  }

  .story-section {
    background: var(--espresso);
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 80px; align-items: center;
  }
  .story-visual {
    position: relative; height: 500px;
    display: flex; align-items: center; justify-content: center;
  }
  .story-circle-bg {
    width: 360px; height: 360px; border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, rgba(201,169,110,0.25), rgba(107,58,42,0.4));
    border: 1px solid rgba(201,169,110,0.2);
    display: flex; align-items: center; justify-content: center;
    position: relative;
  }
  .story-big-emoji {
    font-size: 100px;
    animation: floatBob 5s ease-in-out infinite;
    filter: drop-shadow(0 16px 32px rgba(0,0,0,0.4));
  }
  .story-stat {
    position: absolute;
    background: rgba(255,255,255,0.08);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 16px; padding: 16px 24px;
  }
  .story-stat-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 32px; font-weight: 600; color: var(--gold);
  }
  .story-stat-label { font-size: 12px; color: rgba(255,255,255,0.5); letter-spacing: 0.5px; }
  .story-stat-1 { top: 30px; right: -20px; }
  .story-stat-2 { bottom: 60px; left: -10px; }
  .story-stat-3 { top: 180px; right: -40px; }
  .story-content .section-eyebrow { color: var(--gold); }
  .story-content .section-title { color: var(--cream); }
  .story-content .section-body { color: rgba(255,255,255,0.55); }
  .story-beans {
    position: absolute; font-size: 18px; opacity: 0.3;
  }

  .features-section {
    background: var(--cream);
  }
  .features-grid {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 24px; margin-top: 60px;
  }
  .feature-card {
    background: white; border-radius: 20px; padding: 32px 24px;
    text-align: center;
    border: 1px solid var(--foam);
    transition: all 0.3s;
  }
  .feature-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(107,58,42,0.1); }
  .feature-icon { font-size: 40px; margin-bottom: 16px; }
  .feature-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px; font-weight: 600; color: var(--espresso);
    margin-bottom: 10px;
  }
  .feature-desc { font-size: 13px; color: var(--text-muted); line-height: 1.7; font-weight: 300; }

  .app-section {
    background: var(--warm-white);
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 80px; align-items: center;
  }
  .app-mockup {
    display: flex; gap: 16px; justify-content: center; align-items: flex-end;
  }
  .phone-frame {
    background: var(--espresso); border-radius: 32px;
    padding: 16px; box-shadow: 0 30px 60px rgba(44,24,16,0.25);
    position: relative; overflow: hidden;
  }
  .phone-frame-main { width: 180px; height: 360px; }
  .phone-frame-secondary { width: 160px; height: 300px; }
  .phone-screen {
    background: var(--cream); border-radius: 20px;
    width: 100%; height: 100%; overflow: hidden;
    padding: 16px;
    display: flex; flex-direction: column; gap: 10px;
  }
  .phone-screen-header {
    font-family: 'Cormorant Garamond', serif;
    font-size: 18px; font-weight: 600; color: var(--espresso);
  }
  .phone-screen-items { display: flex; flex-direction: column; gap: 8px; }
  .phone-screen-item {
    background: white; border-radius: 12px; padding: 10px;
    display: flex; gap: 8px; align-items: center;
    font-size: 11px; color: var(--text-muted);
  }
  .phone-screen-item-emoji { font-size: 24px; }
  .phone-screen-item-name { font-size: 12px; font-weight: 500; color: var(--espresso); }
  .phone-mini-btn {
    background: var(--espresso); color: var(--cream);
    border: none; border-radius: 20px; padding: 6px 14px;
    font-size: 10px; margin-top: 4px; cursor: pointer;
    font-family: 'DM Sans', sans-serif;
  }
  .app-store-btns { display: flex; gap: 12px; margin-top: 28px; flex-wrap: wrap; }
  .store-btn {
    display: flex; align-items: center; gap: 10px;
    background: var(--espresso); color: var(--cream);
    border: none; border-radius: 12px; padding: 12px 20px;
    cursor: pointer; transition: all 0.3s; font-family: 'DM Sans', sans-serif;
  }
  .store-btn:hover { background: var(--coffee); transform: translateY(-2px); }
  .store-btn-icon { font-size: 22px; }
  .store-btn-text { text-align: left; }
  .store-btn-label { font-size: 10px; opacity: 0.7; display: block; }
  .store-btn-name { font-size: 15px; font-weight: 500; }

  .testimonials-section {
    background: var(--foam);
    text-align: center;
  }
  .testimonials-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 24px; margin-top: 60px;
  }
  .testimonial-card {
    background: white; border-radius: 20px; padding: 32px;
    text-align: left; position: relative;
    border: 1px solid rgba(232,213,188,0.5);
    transition: all 0.3s;
  }
  .testimonial-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(107,58,42,0.1); }
  .testimonial-quote {
    font-family: 'Cormorant Garamond', serif;
    font-size: 60px; color: var(--foam); line-height: 1;
    position: absolute; top: 16px; left: 24px;
  }
  .testimonial-text {
    font-size: 15px; color: var(--text-dark); line-height: 1.7;
    font-style: italic; margin-bottom: 20px; margin-top: 20px;
    font-family: 'Cormorant Garamond', serif; font-size: 18px;
  }
  .testimonial-author { display: flex; align-items: center; gap: 12px; }
  .testimonial-avatar { width: 44px; height: 44px; border-radius: 50%; font-size: 22px; background: var(--cream); display: flex; align-items: center; justify-content: center; }
  .testimonial-name { font-size: 14px; font-weight: 500; color: var(--espresso); }
  .testimonial-role { font-size: 12px; color: var(--text-muted); }
  .stars { color: var(--gold); font-size: 12px; margin-bottom: 12px; letter-spacing: 2px; }

  .reserve-section {
    background: linear-gradient(135deg, var(--espresso) 0%, #1a0a04 100%);
    padding: 80px 60px;
    display: flex; align-items: center; justify-content: space-between;
    position: relative; overflow: hidden;
  }
  .reserve-section::before {
    content: '';
    position: absolute; top: -50%; right: -10%;
    width: 500px; height: 500px; border-radius: 50%;
    background: radial-gradient(circle, rgba(201,169,110,0.1), transparent 70%);
  }
  .reserve-eyebrow { font-size: 11px; letter-spacing: 4px; text-transform: uppercase; color: var(--gold); margin-bottom: 12px; }
  .reserve-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 52px); font-weight: 600; color: var(--cream);
    max-width: 500px;
  }
  .btn-gold {
    background: var(--gold); color: var(--espresso);
    border: none; padding: 18px 44px; border-radius: 50px;
    font-family: 'DM Sans', sans-serif;
    font-size: 16px; font-weight: 500; cursor: pointer;
    transition: all 0.3s; white-space: nowrap;
    box-shadow: 0 8px 30px rgba(201,169,110,0.3);
  }
  .btn-gold:hover { background: #d4b47a; transform: translateY(-2px); box-shadow: 0 12px 40px rgba(201,169,110,0.4); }

  footer {
    background: var(--text-dark); padding: 80px 60px 40px;
  }
  .footer-grid {
    display: grid; grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 60px; margin-bottom: 60px;
  }
  .footer-brand-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px; font-weight: 600; color: var(--cream);
    letter-spacing: 2px; margin-bottom: 16px;
  }
  .footer-brand-logo span { color: var(--gold); }
  .footer-brand-desc { font-size: 14px; color: rgba(255,255,255,0.35); line-height: 1.7; max-width: 260px; font-weight: 300; }
  .footer-socials { display: flex; gap: 10px; margin-top: 24px; }
  .social-btn {
    width: 38px; height: 38px; border-radius: 10px;
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; cursor: pointer; transition: all 0.3s;
  }
  .social-btn:hover { background: var(--coffee); border-color: var(--coffee); }
  .footer-col-title {
    font-size: 13px; font-weight: 500; color: var(--cream);
    letter-spacing: 1px; text-transform: uppercase; margin-bottom: 20px;
  }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 12px; }
  .footer-links a {
    text-decoration: none; color: rgba(255,255,255,0.35);
    font-size: 14px; transition: color 0.3s; font-weight: 300;
  }
  .footer-links a:hover { color: var(--gold); }
  .footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.08);
    padding-top: 32px;
    display: flex; justify-content: space-between; align-items: center;
  }
  .footer-copy { font-size: 13px; color: rgba(255,255,255,0.2); font-weight: 300; }

  @media (max-width: 900px) {
    .nav { padding: 16px 24px; }
    .nav-links { display: none; }
    .hero { grid-template-columns: 1fr; padding: 100px 24px 60px; text-align: center; }
    .hero-visual { margin-top: 40px; }
    .hero-buttons { justify-content: center; }
    .hero-icons { justify-content: center; }
    .hero-subtitle { margin: 20px auto 36px; }
    .menu-grid { grid-template-columns: 1fr 1fr; }
    .story-section { grid-template-columns: 1fr; }
    .story-visual { display: none; }
    .features-grid { grid-template-columns: 1fr 1fr; }
    .app-section { grid-template-columns: 1fr; }
    .testimonials-grid { grid-template-columns: 1fr; }
    .reserve-section { flex-direction: column; gap: 32px; text-align: center; }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .section { padding: 60px 24px; }
  }
`;

const menuItems = [
  { id: 1, emoji: "☕", name: "Espresso Forte", desc: "Double shot of our finest single-origin beans, rich & velvety.", price: "$3.50", tag: "Signature" },
  { id: 2, emoji: "🥛", name: "Rose Latte", desc: "Silky oat milk latte with hints of rose water & vanilla.", price: "$5.50", tag: "Popular" },
  { id: 3, emoji: "🍫", name: "Mocha Symphony", desc: "Premium dark chocolate meets espresso, topped with foam art.", price: "$5.00", tag: null },
  { id: 4, emoji: "🌿", name: "Matcha Mist", desc: "Ceremonial-grade matcha whisked with steamed almond milk.", price: "$5.50", tag: null },
  { id: 5, emoji: "🍊", name: "Citrus Cold Brew", desc: "18-hour slow-drip cold brew with orange peel & cardamom.", price: "$4.50", tag: "New" },
  { id: 6, emoji: "🫐", name: "Berry Affogato", desc: "Vanilla bean gelato drowned in espresso, fresh blueberries.", price: "$6.50", tag: null },
];

const testimonials = [
  { text: "My Symphony has completely changed how I think about coffee. Every cup tells a story.", name: "Amara Ndiaye", role: "Food Blogger", avatar: "👩🏽" },
  { text: "The ambiance, the craft, the warmth — this place is pure magic on every visit.", name: "Ryo Tanaka", role: "Architect", avatar: "🧔🏻" },
  { text: "I come here to write and somehow the coffee always makes the words flow beautifully.", name: "Sofia Reyes", role: "Author", avatar: "👩🏻" },
];

export default function MySymphony() {
  const [liked, setLiked] = useState({});
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLike = (id) => setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  const addToCart = () => setCartCount(c => c + 1);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className="nav" style={{ boxShadow: scrolled ? "0 4px 30px rgba(44,24,16,0.08)" : "none" }}>
        <div className="nav-logo">My <span>Symphony</span> ♪</div>
        <ul className="nav-links">
          {["home","menu","story","app"].map(s => (
            <li key={s}>
              <a href="#" className={s === "menu" ? "nav-cta" : ""} onClick={e => { e.preventDefault(); scrollTo(s); }}>
                {s === "home" ? "Home" : s === "menu" ? "Coffee Menu" : s === "story" ? "Our Story" : "App"}
              </a>
            </li>
          ))}
          <li><a href="#" onClick={e => { e.preventDefault(); scrollTo("reserve"); }} style={{ color: "var(--gold)", fontWeight: 500 }}>Reserve →</a></li>
        </ul>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={addToCart} style={{ background: "transparent", border: "1.5px solid var(--foam)", borderRadius: 50, width: 42, height: 42, cursor: "pointer", fontSize: 18, position: "relative" }}>
            🛒
            {cartCount > 0 && <span style={{ position: "absolute", top: -4, right: -4, background: "var(--espresso)", color: "white", borderRadius: "50%", width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{cartCount}</span>}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div>
          <p className="hero-eyebrow animate-fade-up delay-1">☕ Crafted with passion, served with love</p>
          <h1 className="hero-title animate-fade-up delay-2">
            Coffee,
            <em>your daily symphony.</em>
          </h1>
          <p className="hero-subtitle animate-fade-up delay-3">
            Every cup at My Symphony is a carefully orchestrated experience — from single-origin beans to the final pour. Discover coffee as it was meant to be felt.
          </p>
          <div className="hero-buttons animate-fade-up delay-4">
            <button className="btn-primary" onClick={() => scrollTo("menu")}>Explore Menu</button>
            <button className="btn-ghost" onClick={() => scrollTo("story")}>Our Story</button>
          </div>
          <div className="hero-icons animate-fade-up delay-5">
            {[["☕","Espresso"], ["🥛","Latte"], ["🫖","Tea"], ["🍫","Mocha"]].map(([icon, label]) => (
              <div key={label} className="hero-icon-item">
                <div className="hero-icon-circle">{icon}</div>
                <span className="hero-icon-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual animate-scale-in delay-2">
          <div className="hero-cup-wrapper">
            <div className="hero-ring" />
            <div className="hero-ring-2" />
            <div className="hero-cup-bg" />
            <div className="hero-cup-emoji">☕</div>
            <div className="hero-price-badge">from $3.50</div>
            <div className="hero-dot" style={{ top: "10%", left: "20%", width: 8, height: 8, opacity: 0.5 }} />
            <div className="hero-dot" style={{ top: "70%", left: "5%", width: 6, height: 6, background: "var(--coffee)" }} />
            <div className="hero-dot" style={{ top: "20%", right: "10%", width: 12, height: 12, background: "var(--latte)", opacity: 0.6 }} />
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="section menu-section">
        <div className="menu-header">
          <div>
            <p className="section-eyebrow">Our Offerings</p>
            <h2 className="section-title">The Menu</h2>
          </div>
          <p className="section-body" style={{ maxWidth: 340 }}>
            Each drink is composed like a piece of music — notes layered, balanced, and beautiful.
          </p>
        </div>
        <div className="menu-grid">
          {menuItems.map((item, i) => (
            <div key={item.id} className="menu-card animate-fade-up" style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}>
              {item.tag && <span className="menu-card-tag">{item.tag}</span>}
              <span className="menu-card-emoji">{item.emoji}</span>
              <div className="menu-card-name">{item.name}</div>
              <div className="menu-card-desc">{item.desc}</div>
              <div className="menu-card-footer">
                <span className="menu-card-price">{item.price}</span>
                <div className="menu-card-actions">
                  <button className="card-btn" onClick={() => toggleLike(item.id)} style={{ color: liked[item.id] ? "var(--coffee)" : "var(--text-muted)", borderColor: liked[item.id] ? "var(--latte)" : "var(--foam)" }}>
                    {liked[item.id] ? "♥" : "♡"}
                  </button>
                  <button className="card-btn" onClick={addToCart}>＋</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="section story-section">
        <div className="story-visual">
          <div className="story-circle-bg">
            <div className="story-big-emoji">☕</div>
          </div>
          <div className="story-stat story-stat-1">
            <div className="story-stat-num">12+</div>
            <div className="story-stat-label">Years of craft</div>
          </div>
          <div className="story-stat story-stat-2">
            <div className="story-stat-num">50k+</div>
            <div className="story-stat-label">Cups served</div>
          </div>
          <div className="story-stat story-stat-3">
            <div className="story-stat-num">98%</div>
            <div className="story-stat-label">Happy guests</div>
          </div>
          <span className="story-beans" style={{ top: "12%", left: "10%", fontSize: 28 }}>🫘</span>
          <span className="story-beans" style={{ bottom: "15%", right: "8%", fontSize: 20 }}>🫘</span>
          <span className="story-beans" style={{ top: "50%", left: "3%" }}>🫘</span>
        </div>
        <div className="story-content">
          <p className="section-eyebrow">Our Story</p>
          <h2 className="section-title" style={{ color: "var(--cream)", marginBottom: 24 }}>
            Born from a love of music & coffee
          </h2>
          <p className="section-body" style={{ marginBottom: 24 }}>
            My Symphony was founded by a jazz musician who believed that crafting a perfect cup of coffee and composing a piece of music shared the same soul — patience, passion, and precision.
          </p>
          <p className="section-body" style={{ marginBottom: 36 }}>
            We source our beans directly from small farms in Ethiopia, Colombia, and Indonesia, building relationships that span seasons and stories.
          </p>
          <button className="btn-ghost" style={{ borderColor: "rgba(201,169,110,0.4)", color: "var(--cream)" }} onClick={() => scrollTo("reserve")}>Reserve your table →</button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section features-section">
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 0" }}>
          <p className="section-eyebrow">Why Symphony</p>
          <h2 className="section-title">Everything you deserve</h2>
        </div>
        <div className="features-grid">
          {[
            { icon: "🌱", title: "Direct Trade", desc: "We work hand-in-hand with farmers for ethical, traceable sourcing." },
            { icon: "🎨", title: "Latte Art", desc: "Our baristas are artists. Every pour is a small masterpiece." },
            { icon: "🌡️", title: "Perfect Temp", desc: "Precision brewing at the exact temperature for each bean's best expression." },
            { icon: "🎵", title: "Live Music", desc: "Weekly jazz sessions to accompany your perfect cup of coffee." },
          ].map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* APP */}
      <section id="app" className="section app-section">
        <div>
          <p className="section-eyebrow">Mobile App</p>
          <h2 className="section-title" style={{ marginBottom: 20 }}>
            Your symphony, in your pocket.
          </h2>
          <p className="section-body" style={{ maxWidth: 420, marginBottom: 16 }}>
            Order ahead, earn loyalty notes, discover our seasonal offerings, and book your table — all from our beautifully designed app.
          </p>
          <p className="section-body" style={{ maxWidth: 420, marginBottom: 8 }}>
            Available on iOS and Android. Join over 20,000 symphony lovers already using it.
          </p>
          <div className="app-store-btns">
            {[["🍎", "Download on the", "App Store"], ["▶", "Get it on", "Google Play"]].map(([icon, label, name]) => (
              <button key={name} className="store-btn">
                <span className="store-btn-icon">{icon}</span>
                <div className="store-btn-text">
                  <span className="store-btn-label">{label}</span>
                  <span className="store-btn-name">{name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="app-mockup">
          <div className="phone-frame phone-frame-main">
            <div className="phone-screen">
              <div className="phone-screen-header">My Symphony ♪</div>
              <button style={{ background: "var(--espresso)", color: "var(--cream)", border: "none", borderRadius: 20, padding: "8px 16px", fontSize: 11, cursor: "pointer", fontFamily: "DM Sans, sans-serif", marginBottom: 8 }}>View Menu</button>
              <div className="phone-screen-items">
                {menuItems.slice(0, 3).map(item => (
                  <div key={item.id} className="phone-screen-item">
                    <span className="phone-screen-item-emoji">{item.emoji}</span>
                    <div>
                      <div className="phone-screen-item-name">{item.name}</div>
                      <div>{item.price}</div>
                      <button className="phone-mini-btn">Add</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="phone-frame phone-frame-secondary">
            <div className="phone-screen">
              <div style={{ textAlign: "center", paddingTop: 8 }}>
                <div style={{ fontSize: 48 }}>☕</div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 16, fontWeight: 600, color: "var(--espresso)", margin: "10px 0 4px" }}>Rose Latte</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.5, marginBottom: 10 }}>Silky oat milk with rose water & vanilla</div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 22, fontWeight: 600, color: "var(--coffee)", marginBottom: 10 }}>$5.50</div>
                <button style={{ background: "var(--espresso)", color: "var(--cream)", border: "none", borderRadius: 20, padding: "8px 18px", fontSize: 11, cursor: "pointer", fontFamily: "DM Sans, sans-serif" }}>Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <p className="section-eyebrow">Guest Notes</p>
        <h2 className="section-title">What our guests say</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <div className="stars">★★★★★</div>
              <div className="testimonial-text">{t.text}</div>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.avatar}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVE */}
      <section id="reserve" className="reserve-section">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="reserve-eyebrow">Let's meet</div>
          <h2 className="reserve-title">Want to Reserve a Table?</h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", marginTop: 16, maxWidth: 400, fontWeight: 300, lineHeight: 1.7 }}>
            Join us for an unforgettable coffee experience. Book your seat in our warm, music-filled space.
          </p>
        </div>
        <button className="btn-gold" style={{ position: "relative", zIndex: 1 }}>Contact Now →</button>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-grid">
          <div>
            <div className="footer-brand-logo">My <span>Symphony</span> ♪</div>
            <p className="footer-brand-desc">Where every cup is a note, every visit a movement. Crafted coffee for the soulful mind.</p>
            <div className="footer-socials">
              {["📸", "🐦", "📘", "▶"].map((icon, i) => (
                <button key={i} className="social-btn">{icon}</button>
              ))}
            </div>
          </div>
          {[
            { title: "Our Services", links: ["Pricing", "Catering", "Report a Bug", "Terms of Service"] },
            { title: "Our Company", links: ["About Us", "Careers", "Press", "Partners"] },
            { title: "Address", links: ["Jl. Malioboro No. 1", "Yogyakarta, ID", "Open 7am – 10pm", "hello@mysymphony.co"] },
          ].map(col => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              <ul className="footer-links">
                {col.links.map(l => <li key={l}><a href="#">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2026 My Symphony. All rights reserved.</span>
          <span className="footer-copy">Crafted with ☕ & ♥</span>
        </div>
      </footer>
    </>
  );
}
