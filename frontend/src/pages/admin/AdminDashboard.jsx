import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import StudentManagement, {
  getInitialStudentRecords,
  mergeStudentRecordsWithBackendApplications,
} from "./StudentManagement";
import CourseManagement from "./CourseManagement";
import Transactions from "./Transactions";
import ReportsAnalytics from "./Reportsanalytics";
import Users from "./Users";
import Settings from "./Settings";

const adminStyles = String.raw`

* {
  box-sizing: border-box;
}

@keyframes dashboardFadeUp {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes cardReveal {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes iconPop {
  0% {
    transform: scale(0.88);
  }
  70% {
    transform: scale(1.06);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes chartDraw {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes donutReveal {
  from {
    opacity: 0;
    transform: rotate(-35deg) scale(0.88);
  }
  to {
    opacity: 1;
    transform: rotate(0) scale(1);
  }
}

@keyframes notificationPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.08);
  }
}

@keyframes listReveal {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes loginReveal {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.admin-login-page {
  animation: dashboardFadeUp 0.55s ease both;
}

.login-shell {
  animation: loginReveal 0.65s ease both;
}

.dashboard-home {
  animation: dashboardFadeUp 0.45s ease both;
}

.stat-card {
  animation: cardReveal 0.55s ease both;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.stat-card:nth-child(1) { animation-delay: 0.05s; }
.stat-card:nth-child(2) { animation-delay: 0.10s; }
.stat-card:nth-child(3) { animation-delay: 0.15s; }
.stat-card:nth-child(4) { animation-delay: 0.20s; }
.stat-card:nth-child(5) { animation-delay: 0.25s; }
.stat-card:nth-child(6) { animation-delay: 0.30s; }
.stat-card:nth-child(7) { animation-delay: 0.35s; }
.stat-card:nth-child(8) { animation-delay: 0.40s; }

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(33, 60, 91, 0.09);
}

.stat-card:hover .stat-icon {
  animation: iconPop 0.35s ease both;
}

.analytics-grid,
.recent-leads-card,
.activity-card,
.quick-actions-card {
  animation: cardReveal 0.6s ease both;
}

.analytics-grid {
  animation-delay: 0.28s;
}

.recent-leads-card,
.activity-card {
  animation-delay: 0.38s;
}

.quick-actions-card {
  animation-delay: 0.48s;
}

.dynamic-chart-svg {
  animation: chartReveal 1.1s cubic-bezier(0.22, 0.61, 0.36, 1) both;
}

@keyframes chartReveal {
  from {
    clip-path: inset(-6px 100% -6px -6px);
    opacity: 0.6;
  }
  to {
    clip-path: inset(-6px -6px -6px -6px);
    opacity: 1;
  }
}

.donut-chart {
  animation: donutReveal 0.75s ease both;
}

.notification-button {
  transition: transform 0.2s ease, background 0.2s ease;
}

.notification-button:hover {
  transform: translateY(-1px);
  background: #f4f7fb;
}

.notification-dot {
  animation: notificationPulse 1.8s ease-in-out infinite;
}

.recent-leads-card tbody tr,
.activity-item {
  animation: listReveal 0.4s ease both;
}

.recent-leads-card tbody tr:nth-child(1),
.activity-item:nth-child(1) { animation-delay: 0.05s; }
.recent-leads-card tbody tr:nth-child(2),
.activity-item:nth-child(2) { animation-delay: 0.10s; }
.recent-leads-card tbody tr:nth-child(3),
.activity-item:nth-child(3) { animation-delay: 0.15s; }
.recent-leads-card tbody tr:nth-child(4),
.activity-item:nth-child(4) { animation-delay: 0.20s; }
.recent-leads-card tbody tr:nth-child(5),
.activity-item:nth-child(5) { animation-delay: 0.25s; }
.recent-leads-card tbody tr:nth-child(6),
.activity-item:nth-child(6) { animation-delay: 0.30s; }
.recent-leads-card tbody tr:nth-child(7),
.activity-item:nth-child(7) { animation-delay: 0.35s; }
.recent-leads-card tbody tr:nth-child(8),
.activity-item:nth-child(8) { animation-delay: 0.40s; }
.recent-leads-card tbody tr:nth-child(9),
.activity-item:nth-child(9) { animation-delay: 0.45s; }
.recent-leads-card tbody tr:nth-child(10),
.activity-item:nth-child(10) { animation-delay: 0.50s; }

.quick-actions button {
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.quick-actions button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(33, 60, 91, 0.08);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
.admin-app {
  width: 100vw;
  height: 100vh;          
  overflow: hidden;       
  margin-left: calc(50% - 50vw);
  display: flex;
  background: #f4f7fb;
  color: #16243d;
  font-family: Inter, "Segoe UI", Roboto, Arial, sans-serif;
}

.admin-login-page {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 30px;
  background:
    radial-gradient(circle at top left, rgba(47, 128, 237, 0.13), transparent 32%),
    linear-gradient(135deg, #f6f9ff 0%, #eef4fb 100%);
}

.login-shell {
  position: relative;
  width: 100%;
  max-width: 920px;
  height: 490px;
  display: flex;
  align-items: stretch;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 24px 60px rgba(25, 52, 92, 0.12);
}

.login-rail {
  width: 150px;
  flex-shrink: 0;
  padding: 44px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}

.login-logo-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #eaf3ff;
  font-size: 27px;
}

.login-tab {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #2478e5;
  font-size: 14px;
  font-weight: 600;
}

.login-tab::before {
  content: "";
  position: absolute;
  left: 0;
  top: -8px;
  bottom: -8px;
  width: 6px;
  border-radius: 0 6px 6px 0;
  background: #2478e5;
}

.login-tab svg {
  width: 24px;
  height: 24px;
}

.login-rail-spacer {
  height: 52px;
}

.login-visual {
  position: relative;
  z-index: 2;
  width: 320px;
  height: 530px;
  flex-shrink: 0;
  align-self: center;
  border-radius: 24px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 0 28px;
  color: #ffffff;
  box-shadow: 0 30px 60px rgba(10, 25, 45, 0.35);
  background:
    linear-gradient(180deg, rgba(8, 22, 40, 0.25) 0%, rgba(5, 12, 24, 0.55) 55%, rgba(0, 0, 0, 0.92) 100%),
    url("/login-bg.jpg") center / cover no-repeat,
    linear-gradient(160deg, #2a6f97 0%, #112746 70%);
}

.login-visual h2 {
  margin: 0 0 8px;
  font-size: 30px;
  font-weight: 700;
}

.login-visual p {
  margin: 0;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.85);
}

.login-brand-name {
  margin-top: 26px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.login-brand-name span {
  color: #7db8ff;
}

.login-form-area {
  flex: 1;
  min-width: 0;
  padding: 0 48px 0 36px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-field {
  margin-bottom: 18px;
}

.login-field label {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #33445f;
}

.input-wrapper {
  height: 50px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  border: 2px solid transparent;
  border-radius: 14px;
  background: #f3f5f8;
  transition: 0.2s ease;
}

.input-wrapper:focus-within {
  border-color: #2478e5;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(36, 120, 229, 0.1);
}

.input-wrapper input {
  width: 100%;
  height: 100%;
  border: 0;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: #172b4d;
}

.input-wrapper input::placeholder {
  color: #a5afbe;
}

.input-icon {
  width: 19px;
  height: 19px;
  flex-shrink: 0;
  color: #7b899f;
}

.password-toggle {
  display: flex;
  align-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: #5c6b82;
  cursor: pointer;
}

.password-toggle svg {
  width: 20px;
  height: 20px;
}

.login-error {
  padding: 11px 13px;
  margin-bottom: 14px;
  border-radius: 10px;
  background: #fff0f1;
  color: #d64550;
  font-size: 13px;
}

.login-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 4px 0 22px;
  font-size: 13px;
}

.login-options label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #4a5a72;
  cursor: pointer;
}

.login-options input[type="checkbox"] {
  width: 17px;
  height: 17px;
  accent-color: #2478e5;
}

.login-options button {
  border: 0;
  background: transparent;
  color: #2478e5;
  cursor: pointer;
  font-size: 13px;
}

.admin-login-button {
  width: 100%;
  height: 50px;
  border: 0;
  border-radius: 14px;
  background: #1f2430;
  color: #ffffff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.admin-login-button:hover {
  background: #2478e5;
  transform: translateY(-1px);
}

.login-demo {
  margin: 16px 0 0;
  text-align: center;
  color: #a1adbd;
  font-size: 11px;
}

.login-social-text {
  margin: 18px 0 12px;
  text-align: center;
  color: #8a96a8;
  font-size: 13px;
}

.login-social {
  display: flex;
  justify-content: center;
  gap: 14px;
}

.social-button {
  width: 76px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 14px;
  background: #f3f5f8;
  cursor: pointer;
  transition: 0.2s ease;
}

.social-button:hover {
  background: #ffffff;
  box-shadow: 0 6px 16px rgba(25, 52, 92, 0.14);
  transform: translateY(-2px);
}

.social-button svg {
  width: 24px;
  height: 24px;
}

.social-button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
  transform: none;
  box-shadow: none;
}

.social-button.loading {
  opacity: 1;
  background: #ffffff;
  box-shadow: 0 0 0 2px #2478e5;
  animation: socialPulse 0.9s ease-in-out infinite;
}

@keyframes socialPulse {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.06); }
}

.greeting-accent {
  color: #2478e5;
}

@keyframes greetingSlideIn {
  from { opacity: 0; transform: translateX(-22px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes greetingShimmer {
  0%   { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}

@keyframes greetingBounceIn {
  0%   { opacity: 0; transform: translateY(18px) scale(0.9); }
  60%  { opacity: 1; transform: translateY(-5px) scale(1.04); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes greetingFlow {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}

@keyframes greetingBlurIn {
  from { opacity: 0; filter: blur(8px); letter-spacing: 3px; }
  to   { opacity: 1; filter: blur(0); letter-spacing: normal; }
}

@keyframes greetingGlow {
  0%, 100% { text-shadow: 0 0 4px rgba(124, 58, 237, 0.15); }
  50%      { text-shadow: 0 0 16px rgba(124, 58, 237, 0.55); }
}

.greeting-morning,
.greeting-afternoon,
.greeting-evening {
  display: inline-block;
}

.greeting-morning {
  color: #f59e0b;
  background: linear-gradient(90deg, #f59e0b 0%, #ff7a18 25%, #ffd166 50%, #ff7a18 75%, #f59e0b 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation:
    greetingSlideIn 0.7s ease both,
    greetingShimmer 3s linear 0.7s infinite;
}

.greeting-afternoon {
  color: #10b981;
  background: linear-gradient(90deg, #10b981, #06b6d4, #84cc16, #10b981);
  background-size: 300% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation:
    greetingBounceIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both,
    greetingFlow 4s ease-in-out 0.8s infinite;
}

.greeting-evening {
  color: #7c3aed;
  animation:
    greetingBlurIn 0.9s ease both,
    greetingGlow 2.8s ease-in-out 0.9s infinite;
}

@media (max-width: 860px) {
  .admin-login-page {
    padding: 20px 15px;
    overflow-y: auto;
    align-items: flex-start;
  }

  .login-shell {
    height: auto;
    flex-direction: column;
    overflow: hidden;
  }

  .login-rail {
    display: none;
  }

  .login-visual {
    width: 100%;
    height: 220px;
    border-radius: 24px 24px 0 0;
    box-shadow: none;
  }

  .login-visual h2 {
    font-size: 26px;
  }

  .login-brand-name {
    margin-top: 14px;
  }

  .login-form-area {
    padding: 28px 22px 30px;
  }
}

/* ---------- Login intro: thunder from 4 corners -> ball -> circle loads -> thunder hits ball -> doors open ---------- */

@keyframes gateOpenLeft {
  from { transform: translateX(0); }
  to   { transform: translateX(-101%); }
}

@keyframes gateOpenRight {
  from { transform: translateX(0); }
  to   { transform: translateX(101%); }
}

@keyframes gateBoltIn {
  0%    { stroke-dashoffset: 1; opacity: 0; }
  5%    { opacity: 1; }
  20%   { stroke-dashoffset: 0; opacity: 1; }
  28%   { opacity: 0.25; }
  34%   { opacity: 1; }
  42%   { opacity: 0.15; }
  50%   { stroke-dashoffset: 0; opacity: 0; }
  50.1% { stroke-dashoffset: 1; opacity: 0; }
  54%   { opacity: 1; }
  62%   { stroke-dashoffset: 0; opacity: 1; }
  70%   { opacity: 0.3; }
  78%   { opacity: 1; }
  100%  { stroke-dashoffset: 0; opacity: 0; }
}

@keyframes gateBoltHit {
  0%   { stroke-dashoffset: 1; opacity: 0; }
  8%   { opacity: 1; }
  25%  { stroke-dashoffset: 0; opacity: 1; }
  40%  { opacity: 0.4; }
  52%  { opacity: 1; }
  68%  { opacity: 0.5; }
  82%  { opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}

@keyframes gateCornerCharge {
  0%   { opacity: 0;    transform: scale(0.3); }
  80%  { opacity: 0.85; transform: scale(1); }
  100% { opacity: 0;    transform: scale(1.35); }
}

@keyframes gateBallIn {
  0%   { transform: scale(0); }
  60%  { transform: scale(1.15); }
  100% { transform: scale(1); }
}

@keyframes gateBorn {
  0%   { opacity: 0.8; transform: scale(0.3); }
  100% { opacity: 0;   transform: scale(2.4); }
}

@keyframes gateAura {
  from { transform: scale(0.92); opacity: 0.6; }
  to   { transform: scale(1.18); opacity: 1; }
}

@keyframes gateRingLoad {
  from { stroke-dashoffset: 1; }
  to   { stroke-dashoffset: 0; }
}

@keyframes gateBallHit {
  0%   { transform: translate(0, 0) scale(1);        filter: brightness(1); }
  15%  { transform: translate(-4px, 2px) scale(1.04); filter: brightness(2.6); }
  30%  { transform: translate(4px, -3px) scale(1.06); filter: brightness(1.2); }
  45%  { transform: translate(-3px, 3px) scale(1.05); filter: brightness(2.2); }
  60%  { transform: translate(3px, -2px) scale(1.06); filter: brightness(1.3); }
  80%  { transform: translate(-2px, 1px) scale(1.04); filter: brightness(2); }
  100% { transform: translate(0, 0) scale(1.05);     filter: brightness(1.6); }
}

@keyframes gateBallOut {
  0%   { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.35); }
}

@keyframes gateHitFlash {
  0%   { opacity: 0; transform: scale(0.3); }
  15%  { opacity: 1; }
  100% { opacity: 0; transform: scale(1.6); }
}

@keyframes gateShock {
  0%   { opacity: 0.9; transform: scale(0.5); }
  100% { opacity: 0;   transform: scale(9); }
}

@keyframes gateTagFadeIn {
  from { opacity: 0; transform: translate(-50%, 8px); }
  to   { opacity: 1; transform: translate(-50%, 0); }
}

@keyframes gateTagFadeOut {
  to { opacity: 0; }
}

@keyframes gateGlow {
  0%   { opacity: 0; transform: translateX(-50%) scaleX(0.03); }
  15%  { opacity: 1; }
  100% { opacity: 0; transform: translateX(-50%) scaleX(1); }
}

@keyframes gateSheen {
  from { transform: skewX(-14deg) translateX(0); }
  to   { transform: skewX(-14deg) translateX(700%); }
}

@keyframes gateRise {
  0%   { opacity: 0;   transform: translateY(0) scale(0.6); }
  15%  { opacity: 0.9; }
  100% { opacity: 0;   transform: translateY(-105vh) scale(1.2); }
}

@keyframes gateParticlesOut {
  to { opacity: 0; }
}

@keyframes gateHide {
  to { visibility: hidden; }
}

@keyframes gateDoorInLeft {
  from { transform: translateX(-100%); box-shadow: none; }
  to   { transform: translateX(0); box-shadow: 10px 0 40px rgba(5, 12, 24, 0.45); }
}

@keyframes gateDoorInRight {
  from { transform: translateX(100%); box-shadow: none; }
  to   { transform: translateX(0); box-shadow: -10px 0 40px rgba(5, 12, 24, 0.45); }
}

@keyframes gateParticlesIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes gateBallBlast {
  0%   { transform: scale(1);   opacity: 1; filter: brightness(1.6); }
  35%  { transform: scale(1.4); opacity: 1; filter: brightness(2.8); }
  100% { transform: scale(2.2); opacity: 0; filter: brightness(3.2); }
}

@keyframes gateBurst {
  0%   { opacity: 1; transform: translate(0, 0) rotate(0deg) scale(1); }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)) scale(0.6); }
}

@keyframes gateCardIn {
  from {
    opacity: 0;
    transform: translateY(34px) scale(0.95);
    filter: blur(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

@keyframes gateItemIn {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes loginBlobA {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(90px, 70px) scale(1.15); }
}

@keyframes loginBlobB {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(-80px, -60px) scale(1.2); }
}

.gate-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  pointer-events: none;
  overflow: hidden;
}

/* white screen the thunder first strikes on; the doors close in over it */
.gate-white {
  position: absolute;
  inset: 0;
  background: #ffffff;
  animation: gateHide 0s linear 2.3s forwards;
}

/* light that pours through the gap while the doors open */
.gate-glow {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 90%;
  opacity: 0;
  transform: translateX(-50%) scaleX(0.03);
  background: radial-gradient(
    ellipse at center,
    rgba(255, 255, 255, 0.95) 0%,
    rgba(150, 200, 255, 0.55) 35%,
    transparent 70%
  );
}

.gate-door {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
  overflow: hidden;
  will-change: transform;
}

.gate-door-left {
  left: 0;
  background:
    radial-gradient(circle at 100% 50%, rgba(47, 128, 237, 0.45), transparent 55%),
    linear-gradient(rgba(125, 184, 255, 0.05) 1px, transparent 1px) 0 0 / 52px 52px,
    linear-gradient(90deg, rgba(125, 184, 255, 0.05) 1px, transparent 1px) 0 0 / 52px 52px,
    linear-gradient(160deg, #1b3d6d 0%, #112746 55%, #0a182e 100%);
  box-shadow: 10px 0 40px rgba(5, 12, 24, 0.45);
  animation: gateDoorInLeft 1.2s cubic-bezier(0.2, 0.8, 0.3, 1) 1s backwards;
}

.gate-door-right {
  right: 0;
  background:
    radial-gradient(circle at 0% 50%, rgba(47, 128, 237, 0.45), transparent 55%),
    linear-gradient(rgba(125, 184, 255, 0.05) 1px, transparent 1px) 0 0 / 52px 52px,
    linear-gradient(90deg, rgba(125, 184, 255, 0.05) 1px, transparent 1px) 0 0 / 52px 52px,
    linear-gradient(200deg, #1b3d6d 0%, #112746 55%, #0a182e 100%);
  box-shadow: -10px 0 40px rgba(5, 12, 24, 0.45);
  animation: gateDoorInRight 1.2s cubic-bezier(0.2, 0.8, 0.3, 1) 1s backwards;
}

/* inner decorative frame on each door */
.gate-door::before {
  content: "";
  position: absolute;
  inset: 28px;
  border: 1px solid rgba(125, 184, 255, 0.16);
  border-radius: 20px;
}

/* glowing edge in the middle */
.gate-door::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(
    180deg,
    transparent,
    rgba(160, 208, 255, 0.95) 50%,
    transparent
  );
  box-shadow: 0 0 14px rgba(125, 184, 255, 0.7);
}

.gate-door-left::after  { right: 0; }
.gate-door-right::after { left: 0; }

/* door handles */
.gate-handle {
  position: absolute;
  top: 50%;
  width: 6px;
  height: 96px;
  margin-top: -48px;
  border-radius: 6px;
  background: linear-gradient(180deg, #a9d2ff, #4e93e6);
  box-shadow: 0 0 12px rgba(125, 184, 255, 0.5);
}

.gate-door-left .gate-handle  { right: 42px; }
.gate-door-right .gate-handle { left: 42px; }

/* light sweep across the closed doors */
.gate-sheen {
  position: absolute;
  top: -10%;
  bottom: -10%;
  left: -30%;
  width: 18%;
  background: linear-gradient(
    100deg,
    transparent,
    rgba(255, 255, 255, 0.16),
    transparent
  );
  transform: skewX(-14deg);
  animation: gateSheen 1.9s ease-in-out 1.5s forwards;
}

/* floating particles */
.gate-particles {
  position: absolute;
  inset: 0;
  animation: gateParticlesIn 0.6s ease 1.4s backwards;
}

.gate-particle {
  position: absolute;
  bottom: -20px;
  left: var(--x);
  width: var(--s);
  height: var(--s);
  border-radius: 50%;
  opacity: 0;
  background: #9fd0ff;
  box-shadow: 0 0 10px 2px rgba(125, 184, 255, 0.6);
  animation: gateRise var(--t) ease-in var(--d) infinite;
}

/* thunder (lightning) from the 4 corners, natural electric colour */
.gate-bolts {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 0 8px rgba(47, 128, 237, 0.9));
}

.gate-bolts path {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  opacity: 0;
}

.bolt-glow   { stroke: #2f80ed; stroke-width: 16; stroke-opacity: 0.35; }
.bolt-mid    { stroke: #4f9bff; stroke-width: 5; }
.bolt-core   { stroke: #ffffff; stroke-width: 2.2; }
.bolt-branch { stroke-width: 2.8; }

.gate-bolts-hit .bolt-glow   { stroke-width: 24; }
.gate-bolts-hit .bolt-mid    { stroke-width: 8; }
.gate-bolts-hit .bolt-core   { stroke-width: 3.4; }
.gate-bolts-hit .bolt-branch { stroke-width: 4.2; }

/* second thunder strikes over the dark doors, so it is lighter */
.gate-bolts-hit { filter: drop-shadow(0 0 8px rgba(170, 205, 255, 0.95)); }
.gate-bolts-hit .bolt-glow { stroke: #9ec5ff; }
.gate-bolts-hit .bolt-mid  { stroke: #cfe0ff; }

.gate-bolts-in  path { animation: gateBoltIn 1s linear 0.3s backwards; }
.gate-bolts-in  .gate-bolt:nth-child(2) path { animation-delay: 0.36s; }
.gate-bolts-in  .gate-bolt:nth-child(3) path { animation-delay: 0.42s; }
.gate-bolts-in  .gate-bolt:nth-child(4) path { animation-delay: 0.48s; }

.gate-bolts-hit path { animation: gateBoltHit 0.55s linear 3.3s backwards; }
.gate-bolts-hit .gate-bolt:nth-child(2) path { animation-delay: 3.32s; }
.gate-bolts-hit .gate-bolt:nth-child(3) path { animation-delay: 3.34s; }
.gate-bolts-hit .gate-bolt:nth-child(4) path { animation-delay: 3.36s; }

/* glow that builds in each corner right before a strike */
.gate-corner {
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  opacity: 0;
  background: radial-gradient(circle, rgba(190, 215, 255, 0.9) 0%, transparent 65%);
}

.gate-corner-0 { top: -150px;    left: -150px; }
.gate-corner-1 { top: -150px;    right: -150px; }
.gate-corner-2 { bottom: -150px; right: -150px; }
.gate-corner-3 { bottom: -150px; left: -150px; }

.gate-corner-in  {
  background: radial-gradient(circle, rgba(47, 128, 237, 0.85) 0%, transparent 65%);
  animation: gateCornerCharge 0.35s ease-in 0s backwards;
}
.gate-corner-hit { animation: gateCornerCharge 0.45s ease-in 2.85s backwards; }

/* the ball, with a circular loader around it */
.gate-born {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 176px;
  height: 176px;
  margin: -88px 0 0 -88px;
  border-radius: 50%;
  border: 3px solid #7db8ff;
  opacity: 0;
  animation: gateBorn 0.8s ease-out 1s forwards;
}

.gate-ball-stage {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 224px;
  height: 224px;
  margin: -112px 0 0 -112px;
  animation: gateBallIn 0.6s cubic-bezier(0.2, 0.8, 0.3, 1) 1s backwards;
}

.gate-aura {
  position: absolute;
  inset: -40px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(70, 150, 255, 0.5) 0%, rgba(70, 150, 255, 0.18) 42%, transparent 68%);
  animation: gateAura 0.7s ease-in-out 1.4s infinite alternate backwards;
}

.gate-ball {
  position: absolute;
  inset: 24px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: #ffffff;
  background: radial-gradient(circle at 30% 26%, #7db8ff 0%, #2f80ed 34%, #174a98 68%, #0a1f45 100%);
  box-shadow:
    0 0 50px rgba(47, 128, 237, 0.75),
    inset -14px -18px 32px rgba(3, 12, 36, 0.5),
    inset 10px 12px 24px rgba(255, 255, 255, 0.28);
  animation: gateBallHit 0.65s linear 3.42s forwards;
}

.gate-ball::before {
  content: "";
  position: absolute;
  top: 9%;
  left: 16%;
  width: 40%;
  height: 24%;
  border-radius: 50%;
  background: linear-gradient(rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0));
  transform: rotate(-26deg);
  filter: blur(1px);
}

.gate-ball-icon {
  font-size: 40px;
  line-height: 1;
  margin-bottom: 4px;
}

.gate-ball strong {
  font-size: 21px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px rgba(3, 12, 36, 0.5);
}

.gate-ball strong.gate-accent {
  color: #9fd0ff;
}

.gate-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  overflow: visible;
}

.gate-ring circle {
  fill: none;
  stroke-width: 5;
  stroke-linecap: round;
}

.gate-ring-track {
  stroke: rgba(125, 184, 255, 0.22);
}

.gate-ring-fill {
  stroke: #a9d2ff;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  filter: drop-shadow(0 0 6px rgba(125, 184, 255, 0.95));
  animation: gateRingLoad 1.3s linear 1.65s forwards;
}

.gate-ball-tag {
  position: absolute;
  left: 50%;
  top: calc(50% + 134px);
  transform: translateX(-50%);
  white-space: nowrap;
  font-size: 11px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.7);
  animation:
    gateTagFadeIn 0.6s ease 1.3s backwards,
    gateTagFadeOut 0.3s ease 3.5s forwards;
}

/* flash + shockwave when the thunder hits the ball */
.gate-hit-flash {
  position: absolute;
  inset: 0;
  opacity: 0;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.95) 0%, rgba(160, 205, 255, 0.5) 28%, transparent 60%);
}

.gate-shock {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 120px;
  height: 120px;
  margin: -60px 0 0 -60px;
  border-radius: 50%;
  border: 3px solid rgba(190, 220, 255, 0.95);
  box-shadow: 0 0 22px rgba(160, 205, 255, 0.8);
  opacity: 0;
}

/* drifting colour blobs behind the login card */
.admin-login-page::before,
.admin-login-page::after {
  content: "";
  position: absolute;
  z-index: 0;
  width: 460px;
  height: 460px;
  border-radius: 50%;
  filter: blur(70px);
  pointer-events: none;
}

.admin-login-page::before {
  top: -140px;
  left: -120px;
  background: rgba(47, 128, 237, 0.28);
  animation: loginBlobA 14s ease-in-out infinite alternate;
}

.admin-login-page::after {
  right: -140px;
  bottom: -160px;
  background: rgba(125, 184, 255, 0.4);
  animation: loginBlobB 16s ease-in-out infinite alternate;
}

/* ---------- when the 2nd thunder strikes the ball: blast -> doors open -> login appears ---------- */
.gate-burst span {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 8px;
  height: 14px;
  margin: -7px 0 0 -4px;
  border-radius: 2px;
  opacity: 0;
  background: #ffffff;
}

.gate-burst span:nth-child(3n)   { width: 10px; height: 10px; border-radius: 50%; }
.gate-burst span:nth-child(4n+1) { background: #9fd0ff; }
.gate-burst span:nth-child(4n+2) { background: #ffd166; }
.gate-burst span:nth-child(4n+3) { background: #2f80ed; }

.admin-login-page.gate-opened .gate-ball-stage { animation: gateBallBlast 0.45s ease-out forwards; }
.admin-login-page.gate-opened .gate-hit-flash { animation: gateHitFlash 0.6s ease-out forwards; }
.admin-login-page.gate-opened .gate-shock { animation: gateShock 0.9s cubic-bezier(0.1, 0.7, 0.3, 1) 0.05s forwards; }
.admin-login-page.gate-opened .gate-burst span { animation: gateBurst 1.1s cubic-bezier(0.12, 0.7, 0.3, 1) forwards; }
.admin-login-page.gate-opened .gate-particles { animation: gateParticlesOut 0.6s ease 0.4s forwards; }
.admin-login-page.gate-opened .gate-glow { animation: gateGlow 3.4s ease-in 0.45s forwards; }
.admin-login-page.gate-opened .gate-door-left { animation: gateOpenLeft 3.4s cubic-bezier(0.7, 0, 0.2, 1) 0.45s forwards; }
.admin-login-page.gate-opened .gate-door-right { animation: gateOpenRight 3.4s cubic-bezier(0.7, 0, 0.2, 1) 0.45s forwards; }

/* login card + form items stay hidden until the ball blasts, then appear as the doors open */
.admin-login-page {
  animation: none;
}

.login-shell {
  animation: none;
}

.admin-login-page:not(.gate-opened) .login-shell {
  opacity: 0;
  visibility: hidden;
}

.admin-login-page.gate-opened .login-shell {
  animation: gateCardIn 1.2s cubic-bezier(0.2, 0.7, 0.2, 1) 1.7s backwards;
}

.admin-login-page.gate-opened .login-field,
.admin-login-page.gate-opened .login-options,
.admin-login-page.gate-opened .admin-login-button,
.admin-login-page.gate-opened .login-social-text,
.admin-login-page.gate-opened .login-social {
  animation: gateItemIn 0.7s ease backwards;
}

.admin-login-page.gate-opened .login-field:nth-child(1) { animation-delay: 2.75s; }
.admin-login-page.gate-opened .login-field:nth-child(2) { animation-delay: 2.87s; }
.admin-login-page.gate-opened .login-options            { animation-delay: 2.99s; }
.admin-login-page.gate-opened .admin-login-button       { animation-delay: 3.11s; }
.admin-login-page.gate-opened .login-social-text        { animation-delay: 3.23s; }
.admin-login-page.gate-opened .login-social             { animation-delay: 3.35s; }

@media (prefers-reduced-motion: reduce) {
  .gate-overlay {
    display: none;
  }

  .admin-login-page::before,
  .admin-login-page::after,
  .login-shell,
  .login-field,
  .login-options,
  .admin-login-button,
  .login-social-text,
  .login-social {
    animation: none !important;
  }
}

.admin-sidebar {
  width: 236px;
  min-height: 100vh;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: #112746;
  color: #ffffff;
  position: sticky;
  top: 0;
  height: 100vh;
}

.sidebar-brand {
  height: 82px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.brand-icon {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  font-size: 21px;
}

.sidebar-brand h1 {
  margin: 0;
  color: #ffffff;
  font-size: 16px;
  line-height: 1.2;
}

.sidebar-brand h1 span {
  color: #58a1ff;
}

.sidebar-brand p {
  margin: 3px 0 0;
  color: #91a5c2;
  font-size: 9px;
}

.sidebar-menu {
  flex: 1;
  padding: 24px 12px;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.sidebar-menu::-webkit-scrollbar {
  display: none;
}

.menu-title {
  margin: 0 0 10px;
  text-align: center;
  color: #6f86a7;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
}

.sidebar-item {
  width: 100%;
  height: 43px;
  margin-bottom: 4px;
  padding: 0 13px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #afbdd1;
  display: flex;
  align-items: center;
  gap: 12px;
  text-align: left;
  cursor: pointer;
  font-size: 12px;
  transition: 0.2s ease;
}

.sidebar-item:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.07);
}

.sidebar-item.active {
  color: #ffffff;
  background: #2177e8;
  box-shadow:
    0 6px 18px rgba(33, 119, 232, 0.2);
}

.sidebar-icon {
  width: 20px;
  text-align: center;
  font-size: 16px;
}

.lead-star {
  margin-left: auto;
  color: #f4c44f;
  font-size: 10px;
}

.sidebar-bottom {
  padding: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}

.sidebar-admin-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.055);
}

.admin-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #28558e;
  color: #ffffff;
  font-weight: 700;
  font-size: 12px;
}

.sidebar-admin-card strong {
  display: block;
  color: #ffffff;
  font-size: 12px;
}

.sidebar-admin-card span {
  display: block;
  margin-top: 2px;
  color: #8196b5;
  font-size: 9px;
}

.logout-button {
  width: 100%;
  margin-top: 9px;
  height: 36px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #93a6c0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 11px;
}

.logout-button:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.07);
}

.admin-main {
  min-width: 0;
  flex: 1;
  height: 100vh;          
  overflow-y: auto;       
}

.admin-topbar {
  height: 65px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  border-bottom: 1px solid #e7ecf2;

  position: sticky;
  top: 0;
  z-index: 100;
}

.top-search-container {
  position: relative;
  width: 520px;
  max-width: 520px;
}

.top-search {
  width: 100%;
  height: 40px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  border-radius: 9px;
  background: #f4f7fb;
  color: #7b8da7;
}

.top-search span {
  font-size: 20px;
}

.top-search input {
  width: 100%;
  border: 0;
  outline: none;
  background: transparent;
  color: #253954;
  font-size: 12px;
}

.top-search input::placeholder {
  color: #99a7ba;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.notification-button {
  position: relative;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #61738e;
  font-size: 20px;
  cursor: pointer;
}

.notification-dot {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #f25f68;
}

.top-admin {
  display: flex;
  align-items: center;
  gap: 9px;
}

.top-admin-avatar {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #183f70;
  color: #ffffff;
  font-weight: 700;
  font-size: 12px;
}

.top-admin-details strong {
  display: block;
  color: #233854;
  font-size: 12px;
}

.top-admin-details span {
  display: block;
  color: #8c9aae;
  font-size: 9px;
  margin-top: 2px;
}

.top-admin-menu {
  border: 0;
  background: transparent;
  color: #71839c;
  cursor: pointer;
  font-size: 16px;
}

.admin-content {
  padding: 27px 30px 40px;
}

.dashboard-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 22px;
}

.dashboard-heading h1 {
  margin: 0;
  color: #172d4d;
  font-size: 28px;
  line-height: 1.2;
  font-weight: 750;
}

.dashboard-heading p {
  margin: 7px 0 0;
  color: #8492a7;
  font-size: 12px;
}

.dashboard-date {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #7f8ea3;
  font-size: 11px;
}

.calendar-icon {
  color: #6381a6;
}

.stats-grid {
  display: grid;
  grid-template-columns:
    repeat(4, minmax(0, 1fr));
  gap: 15px;
  margin-bottom: 17px;
}

.stat-card {
  min-height: 126px;
  padding: 20px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  border: 1px solid #e5ebf2;
  border-radius: 12px;
  background: #ffffff;
  box-shadow:
    0 3px 12px rgba(33, 60, 91, 0.035);
}

.stat-icon {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
}

.stat-icon.blue {
  color: #2f80ed;
  background: #eaf3ff;
}

.stat-icon.green {
  color: #18b77c;
  background: #e5f9f1;
}

.stat-icon.purple {
  color: #8b5cf6;
  background: #f1eaff;
}

.stat-icon.orange {
  color: #e9992f;
  background: #fff2dc;
}

.stat-icon.cyan {
  color: #0b9bc1;
  background: #e4f8fd;
}

.stat-icon.gold {
  color: #b98922;
  background: #fff5d8;
}

.stat-icon.pink {
  color: #df5a8c;
  background: #ffeaf2;
}

.stat-icon.red {
  color: #e05b65;
  background: #ffeaed;
}

.stat-content {
  min-width: 0;
}

.stat-content p {
  margin: 0;
  color: #75869e;
  font-size: 11px;
  font-weight: 600;
}

.stat-content h3 {
  margin: 7px 0 6px;
  color: #193252;
  font-size: 24px;
  line-height: 1;
  font-weight: 750;
}

.stat-change {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.stat-change span {
  color: #1eb581;
  font-size: 10px;
  font-weight: 700;
}

.stat-change small {
  color: #a0acba;
  font-size: 9px;
}

.dashboard-card {
  border: 1px solid #e5ebf2;
  border-radius: 12px;
  background: #ffffff;
  box-shadow:
    0 3px 12px rgba(33, 60, 91, 0.035);
}

.card-header {
  min-height: 68px;
  padding: 17px 18px 13px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.card-header h2 {
  margin: 0;
  color: #1d3555;
  font-size: 17px;
  font-weight: 750;
}

.card-header p {
  margin: 4px 0 0;
  color: #97a4b4;
  font-size: 9px;
}

.recent-leads-card .card-header h2,
.activity-card .card-header h2 {
  font-size: 17px;
}

.recent-leads-card .card-header p,
.activity-card .card-header p {
  font-size: 12px;
}

.analytics-grid {
  display: grid;
  grid-template-columns:
    minmax(0, 1.65fr)
    minmax(320px, 0.9fr);
  gap: 15px;
  margin-bottom: 17px;
}

.chart-card {
  min-height: 330px;
}

.chart-filters {
  display: flex;
  gap: 4px;
}

.chart-filters button {
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #8090a5;
  border-radius: 6px;
  padding: 6px 8px;
  min-width: 32px;
  font-size: 9px;
  cursor: pointer;
  outline: none;
  transition: 0.2s ease;
}

.chart-filters button:hover {
  border-color: #267ce9;
  color: #267ce9;
  background: #f5f9ff;
}

.chart-filters button.selected {
  background: #267ce9;
  border-color: #267ce9;
  color: #ffffff;
}

.chart-filters button.selected:hover {
  background: #267ce9;
  border-color: #267ce9;
  color: #ffffff;
}

.dynamic-chart-svg {
  transition: opacity 0.2s ease;
}

.chart-x-axis span {
  min-width: 0;
  white-space: nowrap;
}

.chart-area {
  display: flex;
  height: 245px;
  padding: 0 18px 0;
}

.chart-y-axis {
  width: 32px;
  padding: 5px 0 31px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #94a1b2;
  font-size: 9px;
  text-align: right;
}

.line-chart {
  position: relative;
  flex: 1;
  min-width: 0;
  margin-left: 9px;
}

.line-chart svg {
  position: absolute;
  inset: 8px 0 28px;
  width: 100%;
  height: calc(100% - 36px);
}

.chart-grid-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 0;
  border-top: 1px dashed #e6ebf1;
}

.chart-hover-layer {
  position: absolute;
  inset: 8px 0 28px;
  cursor: crosshair;
  z-index: 3;
}

.chart-crosshair {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 0;
  border-left: 1px dashed #b9c6d8;
  transform: translateX(-0.5px);
  pointer-events: none;
}

.chart-hover-dot {
  position: absolute;
  width: 11px;
  height: 11px;
  border: 2.5px solid #2f80ed;
  border-radius: 50%;
  background: #ffffff;
  transform: translate(-50%, -50%);
  box-shadow: 0 2px 6px rgba(33, 60, 91, 0.18);
  pointer-events: none;
  animation: dotIn 0.18s ease both;
}

@keyframes dotIn {
  from { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

.chart-tooltip {
  position: absolute;
  top: 6px;
  min-width: 128px;
  padding: 9px 11px;
  border: 1px solid #e3eaf2;
  border-radius: 10px;
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(24, 63, 112, 0.14);
  pointer-events: none;
  animation: tooltipIn 0.15s ease both;
}

.chart-tooltip.right { margin-left: 12px; }
.chart-tooltip.left { transform: translateX(-100%); margin-left: -12px; }

@keyframes tooltipIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.chart-tooltip strong {
  display: block;
  margin-bottom: 6px;
  color: #233854;
  font-size: 11px;
}

.chart-tooltip span {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  color: #71839c;
  font-size: 11px;
}

.chart-tooltip span i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.chart-tooltip span b {
  margin-left: auto;
  padding-left: 12px;
  color: #233854;
  font-weight: 700;
}

.line-1 {
  top: 7%;
}

.line-2 {
  top: 28%;
}

.line-3 {
  top: 49%;
}

.line-4 {
  top: 70%;
}

.line-5 {
  top: 91%;
}

.chart-x-axis {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  color: #96a3b3;
  font-size: 8px;
}

.chart-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 18px;
  padding: 0 20px 18px 58px;
  color: #71839c;
  font-size: 11px;
}
.chart-legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.chart-legend i {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
}
@media (max-width: 650px) {
  .chart-legend { padding: 0 12px 16px; gap: 10px 14px; font-size: 10px; }
}

.status-card {
  min-height: 330px;
}

.status-content {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 14px 18px 22px;
}

.donut-wrapper {
  width: 155px;
  display: flex;
  justify-content: center;
}

.donut-chart {
  width: 145px;
  height: 145px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    conic-gradient(
      #f3b436 0 34%,
      #2f80ed 34% 62%,
      #19bb7d 62% 86%,
      #ef626c 86% 100%
    );
  position: relative;
}

.donut-chart::after {
  content: "";
  position: absolute;
  width: 94px;
  height: 94px;
  border-radius: 50%;
  background: #ffffff;
}

.donut-center {
  position: relative;
  z-index: 2;
  text-align: center;
}

.donut-center strong {
  display: block;
  color: #1b3555;
  font-size: 19px;
}

.donut-center span {
  display: block;
  margin-top: 2px;
  color: #8b99aa;
  font-size: 9px;
}

.status-list {
  flex: 1;
}

.status-row {
  display: grid;
  grid-template-columns:
    10px minmax(65px, 1fr) auto auto;
  gap: 7px;
  align-items: center;
  margin-bottom: 15px;
  color: #687a92;
  font-size: 10px;
}

.status-row:last-child {
  margin-bottom: 0;
}

.status-row strong {
  color: #445872;
  font-size: 10px;
}

.status-row small {
  color: #8d9aac;
  font-size: 9px;
}

.status-color {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.status-color.pending {
  background: #f3b436;
}

.status-color.review {
  background: #2f80ed;
}

.status-color.accepted {
  background: #19bb7d;
}

.status-color.rejected {
  background: #ef626c;
}

.lower-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 15px;
  margin-bottom: 17px;
}

.lower-grid > .dashboard-card {
  min-width: 0;
}

.recent-leads-card {
  min-width: 0;
  width: 100%;
}

.view-all-button {
  border: 0;
  background: transparent;
  color: #277ce8;
  font-size: 10px;
  font-weight: 650;
  cursor: pointer;
}

.table-wrapper {
  overflow-x: auto;
  padding: 0 10px 10px;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 650px;
}

thead {
  background: #f7f9fc;
}

th {
  padding: 10px 8px;
  color: #8290a3;
  text-align: left;
font-size: 14px;
  font-weight: 650;
}

td {
  padding: 10px 8px;
  border-top: 1px solid #edf1f5;
  color: #60738e;
font-size: 14px;
  white-space: nowrap;
}

.student-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.student-avatar {
  width: 27px;
  height: 27px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eaf3ff;
  color: #2f80ed;
  font-size: 10px;
  font-weight: 750;
}

.student-cell strong {
  display: block;
  color: #344c6b;
 font-size: 14px;
}

.student-cell span {
  display: block;
  color: #a0abba;
  font-size: 11px;
  margin-top: 2px;
}

.lead-status {
  display: inline-flex;
  padding: 5px 8px;
  border-radius: 20px;
 font-size: 12px;
  font-weight: 700;
}

.lead-status.new {
  color: #b47c14;
  background: #fff3d7;
}

.lead-status.purchased {
  color: #2776d9;
  background: #e9f3ff;
}

.lead-status.converted {
  color: #149d6a;
  background: #e4f9f0;
}

.lead-status.invalid {
  color: #d84c59;
  background: #ffecef;
}

.activity-card {
  min-height: 0;
  height: max-content;
  min-height: unset;
  align-self: start;
}

.activity-list {
  padding: 0 18px 0;
}

.activity-card .card-header {
  min-height: 58px;
  padding-bottom: 8px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 0;
  border-bottom: 1px solid #edf1f5;
}

.activity-item:last-child {
  border-bottom: 0;
}

.activity-icon {
  width: 31px;
  height: 31px;
  flex-shrink: 0;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
}

.activity-icon.green {
  background: #e5f9f0;
  color: #1aac75;
}

.activity-icon.blue {
  background: #eaf3ff;
  color: #2f80ed;
}

.activity-icon.purple {
  background: #f0eaff;
  color: #865cf1;
}

.activity-icon.orange {
  background: #fff2df;
  color: #e49327;
}

.activity-icon.red {
  background: #ffecef;
  color: #dc5862;
}

.activity-details {
  min-width: 0;
}

.activity-details strong {
  display: block;
  color: #4a5d77;
font-size: 14px;
  line-height: 1.4;
}

.activity-details span {
  display: block;
  margin-top: 3px;
  color: #9ba7b7;
 font-size: 11px;
}

.quick-actions-card {
  padding-bottom: 18px;
}

.quick-actions {
  display: grid;
  grid-template-columns:
    repeat(4, minmax(0, 1fr));
  gap: 12px;
  padding: 0 18px;
}

.quick-actions button {
  min-height: 75px;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 13px;
  border: 1px solid #e7edf4;
  border-radius: 10px;
  background: #ffffff;
  text-align: left;
  cursor: pointer;
  transition: 0.2s ease;
}

.quick-actions button:hover {
  transform: translateY(-2px);
  box-shadow:
    0 7px 18px rgba(37, 70, 107, 0.07);
}

.quick-icon {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 700;
}

.quick-icon.blue {
  color: #2f80ed;
  background: #eaf3ff;
}

.quick-icon.green {
  color: #17aa73;
  background: #e5f9f0;
}

.quick-icon.purple {
  color: #885ef2;
  background: #f0eaff;
}

.quick-icon.orange {
  color: #df9025;
  background: #fff2dd;
}

.quick-actions strong {
  display: block;
  color: #435873;
  font-size: 14px;
}

.quick-actions small {
  display: block;
  margin-top: 4px;
  color: #99a6b7;
  font-size: 11px;
}

.quick-actions-card .card-header h2 {
  font-size: 17px;
}

.quick-actions-card .card-header p {
  font-size: 12px;
}

.admin-section-placeholder {
  min-height: calc(100vh - 130px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.placeholder-icon {
  width: 70px;
  height: 70px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eaf3ff;
  color: #287bea;
  font-size: 28px;
  margin-bottom: 20px;
}

.admin-section-placeholder h1 {
  margin: 0;
  color: #193252;
  font-size: 28px;
}

.admin-section-placeholder p {
  margin: 8px 0;
  color: #8795a8;
  font-size: 13px;
}

.admin-section-placeholder span {
  color: #2f80ed;
  font-size: 11px;
}

.search-clear {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  border: 0;
  border-radius: 50%;
  background: #e8eef6;
  color: #61738e;
  font-size: 16px;
  line-height: 20px;
  cursor: pointer;
  transition: 0.2s ease;
}

.search-clear:hover {
  background: #dbe5f1;
  color: #183f70;
}

.search-results {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 100%;
  max-height: 390px;
  overflow-y: auto;
  z-index: 1000;
  padding: 7px;
  background: #ffffff;
  border: 1px solid #e3eaf2;
  border-radius: 12px;
  box-shadow: 0 16px 35px rgba(24, 63, 112, 0.14);
  animation: searchDropIn 0.18s ease-out;
}

@keyframes searchDropIn {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.search-results-heading {
  padding: 7px 10px;
  color: #8a9ab0;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.search-result-item {
  width: 100%;
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr) auto;
  align-items: center;
  gap: 9px;
  padding: 9px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s ease;
}

.search-result-item:hover {
  background: #f4f7fb;
}

.search-result-icon {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: #edf4ff;
  color: #2f80ed;
  font-size: 15px;
}

.search-result-text {
  min-width: 0;
}

.search-result-text strong {
  display: block;
  overflow: hidden;
  color: #233854;
  font-size: 11px;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search-result-text small {
  display: block;
  margin-top: 3px;
  overflow: hidden;
  color: #8c9aae;
  font-size: 8px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search-result-type {
  flex-shrink: 0;
  padding: 4px 7px;
  border-radius: 20px;
  background: #f0f5fa;
  color: #71839c;
  font-size: 7px;
  font-weight: 700;
}

.search-no-results {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 15px;
  text-align: center;
}

.search-no-results > span {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  border-radius: 50%;
  background: #f2f5f9;
  color: #8c9aae;
  font-size: 18px;
}

.search-no-results strong {
  color: #344a66;
  font-size: 11px;
}

.search-no-results small {
  max-width: 230px;
  margin-top: 4px;
  color: #9aa8b9;
  font-size: 8px;
  line-height: 1.5;
}

@media (max-width: 1250px) {

  .stats-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

  .analytics-grid,
  .lower-grid {
    grid-template-columns: 1fr;
  }

  .quick-actions {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

}

@media (max-width: 900px) {

  .admin-sidebar {
    width: 76px;
  }

  .sidebar-brand {
    justify-content: center;
    padding: 0;
  }

  .sidebar-brand > div:last-child,
  .menu-title,
  .sidebar-item span:not(.sidebar-icon),
  .sidebar-admin-card > div:last-child,
  .logout-button span:last-child {
    display: none;
  }

  .sidebar-item {
    justify-content: center;
    padding: 0;
  }

  .sidebar-icon {
    font-size: 18px;
  }

  .sidebar-bottom {
    padding: 10px;
  }

  .sidebar-admin-card {
    justify-content: center;
    padding: 9px;
  }

  .logout-button {
    font-size: 0;
  }

  .logout-button::after {
    content: "↪";
    font-size: 18px;
  }

  .admin-topbar {
    padding: 0 14px;
  }

  .top-search {
    width: 320px;
  }

  .admin-content {
    padding: 22px 20px 35px;
  }

}

@media (max-width: 650px) {

  .top-search-container {
    width: 40px;
  }

  .admin-topbar {
    height: 65px;
  }

  .top-search {
    width: 45px;
    padding: 0;
    justify-content: center;
  }

  .top-search input {
    display: none;
  }

  .search-results {
    position: fixed;
    top: 70px;
    left: 8px;
    right: 8px;
    width: auto;
    max-height: 60vh;
    border-radius: 12px;
  }

  .search-result-item {
    grid-template-columns: 30px minmax(0, 1fr);
  }

  .search-result-type {
    display: none;
  }

  .topbar-right {
    gap: 8px;
  }

  .top-admin-details,
  .top-admin-menu {
    display: none;
  }

  .dashboard-heading {
    display: block;
  }

  .dashboard-date {
    margin-top: 10px;
  }

  .dashboard-heading h1 {
    font-size: 24px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .status-content {
    flex-direction: column;
  }

  .donut-wrapper {
    width: 100%;
  }

  .quick-actions {
    grid-template-columns: 1fr;
  }

  .admin-content {
    padding: 18px 12px 30px;
  }

}

.view-all-button {
  white-space: nowrap;
  min-width: max-content;
  padding: 3px 0;
  -webkit-tap-highlight-color: transparent;
}

.view-all-button:focus-visible {
  outline: 2px solid #267ce9;
  outline-offset: 3px;
  border-radius: 4px;
}

.chart-filters button {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

.dynamic-chart-svg {
  display: block;
}

@media (max-width: 650px) {

  .chart-card .card-header {
    flex-wrap: wrap;
    gap: 10px;
  }

  .chart-card .card-header > div:first-child {
    width: 100%;
  }

  .chart-filters {
    width: 100%;
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .chart-filters::-webkit-scrollbar {
    display: none;
  }

  .chart-filters button {
    flex: 0 0 auto;
    min-width: 42px;
    min-height: 32px;
    padding: 7px 9px;
    font-size: 10px;
  }

  .chart-area {
    min-width: 0;
    padding-left: 10px;
    padding-right: 10px;
  }

  .chart-y-axis {
    width: 25px;
    font-size: 8px;
  }

  .line-chart {
    margin-left: 6px;
    min-width: 0;
  }

  .line-chart svg {
    inset: 8px 0 32px;
    height: calc(100% - 40px);
  }

  .chart-hover-layer {
    inset: 8px 0 32px;
  }

  .chart-x-axis {
    font-size: 7px;
    gap: 3px;
  }

  .chart-x-axis span {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .lower-grid {
    min-width: 0;
  }

  .recent-leads-card,
  .activity-card {
    min-width: 0;
  }

  .recent-leads-card .card-header,
  .activity-card .card-header {
    gap: 8px;
  }

  .view-all-button {
    font-size: 10px;
    flex-shrink: 0;
  }

  .table-wrapper {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
}

.mobile-menu-toggle {
  display: none;
  border: 0;
  background: transparent;
  color: #18304f;
  font-size: 23px;
  line-height: 1;
  padding: 8px;
  cursor: pointer;
  flex-shrink: 0;
}

.mobile-sidebar-overlay {
  display: none;
}

@media (max-width: 900px) {
  .mobile-menu-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .admin-topbar {
    gap: 10px;
  }

  .admin-sidebar {
    position: fixed;
    inset: 0 auto 0 0;
    z-index: 1002;
    width: 236px;
    height: 100dvh;
    min-height: 100dvh;
    transform: translateX(-100%);
    transition: transform 0.25s ease;
    box-shadow: 12px 0 32px rgba(12, 30, 52, 0.18);
  }

  .admin-sidebar.mobile-open {
    transform: translateX(0);
  }

  .admin-sidebar.mobile-open .sidebar-brand {
    justify-content: flex-start;
    padding: 0 20px;
  }

  .admin-sidebar.mobile-open .sidebar-brand > div:last-child,
  .admin-sidebar.mobile-open .menu-title,
  .admin-sidebar.mobile-open .sidebar-item span:not(.sidebar-icon),
  .admin-sidebar.mobile-open .sidebar-admin-card > div:last-child,
  .admin-sidebar.mobile-open .logout-button span:last-child {
    display: block;
  }

  .admin-sidebar.mobile-open .menu-title {
    display: block;
  }

  .admin-sidebar.mobile-open .sidebar-item {
    justify-content: flex-start;
    padding: 0 13px;
  }

  .admin-sidebar.mobile-open .sidebar-bottom {
    padding: 15px;
  }

  .admin-sidebar.mobile-open .sidebar-admin-card {
    justify-content: flex-start;
    padding: 12px;
  }

  .admin-sidebar.mobile-open .logout-button {
    font-size: 11px;
  }

  .admin-sidebar.mobile-open .logout-button::after {
    content: none;
  }

  .mobile-sidebar-overlay {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 1001;
    border: 0;
    background: rgba(12, 24, 40, 0.48);
    cursor: pointer;
  }
}

.stat-card {
  position: relative;
  overflow: hidden;
}

.stat-card .stat-icon,
.stat-card .stat-content {
  position: relative;
  z-index: 1;
}

.stat-card::before,
.stat-card::after {
  content: "";
  position: absolute;
  left: -15%;
  right: -15%;
  bottom: -45%;
  height: 130%;
  z-index: 0;
  pointer-events: none;
  opacity: 0;
  filter: blur(13px);
  will-change: transform, opacity;
}

.stat-card { --smoke: 120, 138, 168; }
.stat-card-blue   { --smoke: 47, 128, 237; }
.stat-card-green  { --smoke: 24, 183, 124; }
.stat-card-purple { --smoke: 139, 92, 246; }
.stat-card-orange { --smoke: 233, 153, 47; }
.stat-card-cyan   { --smoke: 11, 155, 193; }
.stat-card-gold   { --smoke: 185, 137, 34; }
.stat-card-pink   { --smoke: 223, 90, 140; }
.stat-card-red    { --smoke: 224, 91, 101; }

.stat-card::before {
  background:
    radial-gradient(circle at 18% 78%, rgba(var(--smoke), 0.55) 0 14%, transparent 42%),
    radial-gradient(circle at 52% 88%, rgba(var(--smoke), 0.48) 0 16%, transparent 46%),
    radial-gradient(circle at 84% 74%, rgba(var(--smoke), 0.50) 0 13%, transparent 40%);
}

.stat-card::after {
  background:
    radial-gradient(circle at 32% 85%, rgba(var(--smoke), 0.45) 0 15%, transparent 44%),
    radial-gradient(circle at 68% 80%, rgba(var(--smoke), 0.50) 0 14%, transparent 42%),
    radial-gradient(circle at 92% 90%, rgba(var(--smoke), 0.40) 0 12%, transparent 38%);
}

.stat-card:hover::before {
  animation: smokeRiseA 2.4s ease-out infinite;
}

.stat-card:hover::after {
  animation: smokeRiseB 3.1s ease-out infinite;
  animation-delay: 0.7s;
}

@keyframes smokeRiseA {
  0%   { opacity: 0;    transform: translateY(35%) translateX(0) scale(0.8); }
  25%  { opacity: 0.85; }
  100% { opacity: 0;    transform: translateY(-48%) translateX(7%) scale(1.35); }
}

@keyframes smokeRiseB {
  0%   { opacity: 0;    transform: translateY(40%) translateX(0) scale(0.85); }
  30%  { opacity: 0.75; }
  100% { opacity: 0;    transform: translateY(-55%) translateX(-8%) scale(1.45); }
}

.radial-chart {
  position: relative;
  width: 145px;
  height: 145px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: donutReveal 0.75s ease both;
}

.radial-chart svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.radial-track {
  fill: none;
  stroke: #eef2f7;
  stroke-width: 7;
}

.radial-arc {
  fill: none;
  stroke-width: 7;
  stroke-linecap: round;
  animation: radialGrow 1.1s ease-out both;
}

.radial-arc:nth-of-type(2) { animation-delay: 0.05s; }
.radial-arc:nth-of-type(4) { animation-delay: 0.15s; }
.radial-arc:nth-of-type(6) { animation-delay: 0.25s; }
.radial-arc:nth-of-type(8) { animation-delay: 0.35s; }

@keyframes radialGrow {
  from { stroke-dasharray: 0 100; }
}

.radial-center {
  position: relative;
  z-index: 2;
  text-align: center;
}

.radial-center strong {
  display: block;
  color: #1b3555;
  font-size: 17px;
}

.radial-center span {
  display: block;
  margin-top: 2px;
  color: #8b99aa;
  font-size: 9px;
}

.quick-actions button {
  animation: seaWave 3s ease-in-out infinite;
}

.quick-actions button:nth-child(1) { animation-delay: 0s; }
.quick-actions button:nth-child(2) { animation-delay: -0.45s; }
.quick-actions button:nth-child(3) { animation-delay: -0.9s; }
.quick-actions button:nth-child(4) { animation-delay: -1.35s; }

@keyframes seaWave {
  0%   { transform: translateY(0); }
  25%  { transform: translateY(-7px); }
  50%  { transform: translateY(0); }
  75%  { transform: translateY(7px); }
  100% { transform: translateY(0); }
}

.ls-donut {
  position: relative;
  flex-shrink: 0;
  width: 150px;
  height: 150px;
  animation: lsPopIn 0.5s ease both;
}

.ls-donut svg {
  display: block;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  overflow: visible;
}

.ls-track {
  fill: none;
  stroke: #eef2f7;
  stroke-width: 14;
}

.ls-seg {
  fill: none;
  stroke-width: 14;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: stroke-dasharray 1.1s cubic-bezier(0.2, 0.8, 0.2, 1), stroke-width 0.25s, opacity 0.25s;
}

.ls-seg.on { stroke-width: 19; }
.ls-seg.dim { opacity: 0.25; }

.ls-center {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  text-align: center;
  pointer-events: none;
}

.ls-center strong {
  color: #1b3555;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.1;
}

.ls-center span {
  margin-top: 2px;
  color: #8b99aa;
  font-size: 9.5px;
}

.ls-center b {
  margin-top: 3px;
  color: var(--c, #2f80ed);
  font-size: 10.5px;
}

.ls-list {
  flex: 1;
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ls-row {
  padding: 7px 10px;
  background: #ffffff;
  border: 1px solid #e5ebf2;
  border-radius: 10px;
  cursor: pointer;
  animation: lsSlide 0.5s backwards;
  transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
}

.ls-row:hover,
.ls-row.on {
  border-color: var(--c);
  box-shadow: 0 6px 14px rgba(33, 60, 91, 0.08);
  transform: translateX(2px);
}

.ls-row:focus-visible {
  outline: 2px solid var(--c);
  outline-offset: 2px;
}

.ls-row-top {
  display: grid;
  grid-template-columns: 8px minmax(0, 1fr) auto auto;
  gap: 7px;
  align-items: center;
  color: #687a92;
  font-size: 10px;
}

.ls-row-top i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--c);
}

.ls-row-top span {
  overflow: hidden;
  color: #445872;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ls-row-top strong {
  color: #445872;
  font-size: 10px;
}

.ls-row-top small {
  min-width: 26px;
  color: #8d9aac;
  font-size: 9px;
  text-align: right;
}

.ls-bar {
  height: 5px;
  margin-top: 6px;
  overflow: hidden;
  background: #eef2f7;
  border-radius: 99px;
}

.ls-bar i {
  display: block;
  height: 100%;
  background: var(--c);
  border-radius: 99px;
  transform: scaleX(0);
  transform-origin: left;
}

.ls-bar i.go {
  animation: lsBarGrow 1s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes lsPopIn {
  from { opacity: 0; transform: scale(0.94); }
  to { opacity: 1; transform: none; }
}

@keyframes lsSlide {
  from { opacity: 0; transform: translateX(-14px); }
  to { opacity: 1; transform: none; }
}

@keyframes lsBarGrow {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
`;

const SOCIAL_AUTH_URL = "";

const SOCIAL_PROVIDERS = {
  google: "Google",
  facebook: "Facebook",
  apple: "Apple",
};

// Jagged lightning path between two points (deterministic, so it never changes between renders).
function boltPoints(x0, y0, x1, y1, seed, segments, amp) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  let r = seed * 9301 + 49297;
  const rnd = () => {
    r = (r * 9301 + 49297) % 233280;
    return r / 233280;
  };

  const pts = [[x0, y0]];
  for (let i = 1; i < segments; i += 1) {
    const t = i / segments;
    const off = (rnd() - 0.5) * 2 * amp * (1 - t * 0.55);
    pts.push([x0 + dx * t + nx * off, y0 + dy * t + ny * off]);
  }
  pts.push([x1, y1]);
  return pts;
}

const boltPath = (pts) =>
  "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");

// Thunder from each of the 4 screen corners to the centre.
// variant "in": creates the ball. variant "hit": strikes the ball (stops at its ring).
function GateThunder({ variant }) {
  const w = typeof window !== "undefined" ? window.innerWidth : 1280;
  const h = typeof window !== "undefined" ? window.innerHeight : 720;
  const cx = w / 2;
  const cy = h / 2;
  const stop = variant === "hit" ? 100 : 0;
  const corners = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];

  return (
    <>
      {corners.map((_, i) => (
        <span
          key={`corner-${i}`}
          className={`gate-corner gate-corner-${i} gate-corner-${variant}`}
        />
      ))}

      <svg
        className={`gate-bolts gate-bolts-${variant}`}
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
      >
        {corners.map(([x0, y0], i) => {
          const len = Math.hypot(cx - x0, cy - y0) || 1;
          const x1 = cx - ((cx - x0) / len) * stop;
          const y1 = cy - ((cy - y0) / len) * stop;

          const pts = boltPoints(x0, y0, x1, y1, i + (variant === "hit" ? 7 : 3), 10, 44);
          const main = boltPath(pts);

          // a small fork branching off the main bolt
          const [bx, by] = pts[4];
          const ang = Math.atan2(y1 - y0, x1 - x0) + (i % 2 ? 0.6 : -0.6);
          const fork = boltPath(
            boltPoints(bx, by, bx + Math.cos(ang) * len * 0.22, by + Math.sin(ang) * len * 0.22, i + 11, 4, 16)
          );

          return (
            <g key={i} className="gate-bolt">
              <path className="bolt-glow" d={main} pathLength="1" />
              <path className="bolt-mid" d={main} pathLength="1" />
              <path className="bolt-mid bolt-branch" d={fork} pathLength="1" />
              <path className="bolt-core" d={main} pathLength="1" />
            </g>
          );
        })}
      </svg>
    </>
  );
}

function AdminLogin({ onLogin }) {
  // intro: the 2nd thunder strikes the ball -> ball blasts -> doors open -> login appears
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [gateOpened, setGateOpened] = useState(prefersReducedMotion);
  const [gateDone, setGateDone] = useState(prefersReducedMotion);

  useEffect(() => {
    if (gateOpened) return undefined;
    const timer = setTimeout(() => setGateOpened(true), 3800);
    return () => clearTimeout(timer);
  }, [gateOpened]);

  useEffect(() => {
    if (!gateOpened) return undefined;
    const timer = setTimeout(() => setGateDone(true), 4000);
    return () => clearTimeout(timer);
  }, [gateOpened]);

  const [socialLoading, setSocialLoading] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (email === "admin@studentcollege.com" && password === "Admin123") {
      setError("");
      onLogin();
    } else {
      setError("Invalid admin email or password.");
    }
  };

  const handleSocialLogin = (provider) => {
    if (socialLoading) return;

    setError("");
    setSocialLoading(provider);

    if (SOCIAL_AUTH_URL) {
      window.location.href = `${SOCIAL_AUTH_URL}/${provider}`;
      return;
    }

    setTimeout(() => {
      setSocialLoading("");
      onLogin();
    }, 900);
  };

  return (
    <div className={`admin-login-page${gateOpened ? " gate-opened" : ""}`}>
      {/* Intro: white screen -> thunder from 4 corners -> ball + doors -> circle loads -> thunder strikes ball -> blast -> doors open */}
      {!gateDone && (
      <div className="gate-overlay" aria-hidden="true">
        <div className="gate-white" />
        <div className="gate-glow" />

        <div className="gate-door gate-door-left">
          <span className="gate-handle" />
        </div>
        <div className="gate-door gate-door-right">
          <span className="gate-handle" />
        </div>

        <div className="gate-sheen" />

        <div className="gate-particles">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="gate-particle"
              style={{
                "--x": `${(i * 37 + 7) % 100}%`,
                "--s": `${3 + (i % 4) * 2}px`,
                "--t": `${3.2 + (i % 5) * 0.7}s`,
                "--d": `${(i % 7) * 0.35}s`,
              }}
            />
          ))}
        </div>

        {/* 1. thunder from the 4 corners creates the ball */}
        <GateThunder variant="in" />
        <span className="gate-born" />

        {/* 2. the ball, with a circle that loads around it */}
        <div className="gate-ball-stage">
          <span className="gate-aura" />
          <svg className="gate-ring" viewBox="0 0 224 224">
            <circle className="gate-ring-track" cx="112" cy="112" r="106" />
            <circle className="gate-ring-fill" cx="112" cy="112" r="106" pathLength="1" />
          </svg>
          <div className="gate-ball">
            <span className="gate-ball-icon">🎓</span>
            <strong>Student</strong>
            <strong className="gate-accent">College</strong>
          </div>
        </div>
        <div className="gate-ball-tag">Secure Admin Portal</div>

        {/* 3. thunder strikes the ball again -> ball blasts -> doors open */}
        <GateThunder variant="hit" />
        <div className="gate-hit-flash" />
        <span className="gate-shock" />
        <div className="gate-burst">
          {Array.from({ length: 26 }).map((_, i) => {
            const angle = (i / 26) * Math.PI * 2;
            const dist = 200 + (i % 5) * 70;
            return (
              <span
                key={i}
                style={{
                  "--dx": `${Math.round(Math.cos(angle) * dist * 1.25)}px`,
                  "--dy": `${Math.round(Math.sin(angle) * dist)}px`,
                  "--rot": `${(i % 2 ? 1 : -1) * (220 + i * 17)}deg`,
                }}
              />
            );
          })}
        </div>
      </div>
      )}

      <div className="login-shell">
        {}
        <div className="login-rail">
          <div className="login-logo-icon">🎓</div>

          <div className="login-tab">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-1a6 6 0 0 1 6-6h1.5" />
              <path d="m15 18 2 2 4-4" />
            </svg>
            Sign In
          </div>

          <div className="login-rail-spacer" />
        </div>

        {}
        <div className="login-visual">
          <h2>Welcome back</h2>
          <p>Please enter your credentials</p>

          <div className="login-brand-name">
            Student<span>College</span> · Admin
          </div>
        </div>

        {}
        <div className="login-form-area">
          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label>Email</label>

              <div className="input-wrapper">
                <input
                  type="email"
                  placeholder="admin@studentcollege.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <svg
                  className="input-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </div>
            </div>

            <div className="login-field">
              <label>Password</label>

              <div className="input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                    {!showPassword && <path d="M4 4l16 16" />}
                  </svg>
                </button>
              </div>
            </div>

            {error && <div className="login-error">{error}</div>}

            <div className="login-options">
              <label>
                <input type="checkbox" defaultChecked />
                Remember
              </label>

              <button type="button">Forgot password?</button>
            </div>

            <button className="admin-login-button" type="submit">
              Sign In
            </button>

            <p className="login-social-text">
              {socialLoading
                ? `Connecting to ${SOCIAL_PROVIDERS[socialLoading]}...`
                : "Or sign in with"}
            </p>

            <div className="login-social">
              <button
                type="button"
                className={`social-button ${socialLoading === "google" ? "loading" : ""}`}
                aria-label="Sign in with Google"
                disabled={!!socialLoading}
                onClick={() => handleSocialLogin("google")}
              >
                <svg viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
                </svg>
              </button>

              <button
                type="button"
                className={`social-button ${socialLoading === "facebook" ? "loading" : ""}`}
                aria-label="Sign in with Facebook"
                disabled={!!socialLoading}
                onClick={() => handleSocialLogin("facebook")}
              >
                <svg viewBox="0 0 24 24">
                  <path fill="#1877F2" d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
                </svg>
              </button>

              <button
                type="button"
                className={`social-button ${socialLoading === "apple" ? "loading" : ""}`}
                aria-label="Sign in with Apple"
                disabled={!!socialLoading}
                onClick={() => handleSocialLogin("apple")}
              >
                <svg viewBox="0 0 24 24">
                  <path fill="#000000" d="M16.37 1.43c0 1.14-.46 2.22-1.2 3.01-.8.85-2.1 1.5-3.16 1.42-.13-1.1.41-2.25 1.15-3.01.82-.86 2.2-1.5 3.21-1.42zM20.5 17.1c-.55 1.27-.82 1.84-1.53 2.96-1 1.57-2.4 3.52-4.14 3.54-1.55.02-1.95-1-4.05-.99-2.1.01-2.54 1.01-4.09.99-1.74-.02-3.07-1.78-4.07-3.35C-.2 15.9-.5 11.3 1.2 8.7c1.2-1.84 3.1-2.92 4.88-2.92 1.81 0 2.95 1 4.45 1 1.45 0 2.34-1 4.44-1 1.58 0 3.27.86 4.47 2.35-3.93 2.15-3.29 7.76.06 8.97z" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function AdminSidebar({ activePage, setActivePage, onLogout, navigate, isSidebarOpen, setIsSidebarOpen }) {
  const menuItems = [
    { name: "Dashboard", icon: "⌂" },
    { name: "Students", icon: "♙" },
    { name: "Colleges", icon: "▥" },
    { name: "Courses", icon: "▱" },
   { name: "Applications", icon: "✉" },
    { name: "Transactions", icon: "₹" },
    { name: "Reports", icon: "◑" },
    { name: "Users", icon: "♧" },
    { name: "Settings", icon: "⚙" },
  ];

  return (
    <aside className={`admin-sidebar ${isSidebarOpen ? "mobile-open" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-icon">🎓</div>

        <div>
          <h1>
            Student<span>College</span>
          </h1>

          <p>Admission Platform</p>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-title">MAIN MENU</p>

        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`sidebar-item ${
              activePage === item.name ? "active" : ""
            }`}
            onClick={() => {
              setIsSidebarOpen(false);
              if (item.name === "Students") {
                navigate("/admin/students");
              } else if (item.name === "Colleges") {
                navigate("/admin/colleges");
              } else if (item.name === "Applications") {
                navigate("/admin/applications");
              } else if (item.name === "Transactions") {
                navigate("/admin/transactions");
              } else if (item.name === "Reports") {
                navigate("/admin/reports");
              } else if (item.name === "Users") {
                navigate("/admin/users");
              } else if (item.name === "Settings") {
                navigate("/admin/settings");
              } else if (item.name === "Dashboard") {
                navigate("/admin/dashboard");
              } else {
                setActivePage(item.name);
              }
            }}
          >
            <span className="sidebar-icon">{item.icon}</span>

            <span>{item.name}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-admin-card">
          <div className="admin-avatar">A</div>

          <div>
            <strong>Admin</strong>
            <span>Super Admin</span>
          </div>
        </div>

        <button className="logout-button" onClick={onLogout}>
          <span>↪</span>
          Logout
        </button>
      </div>
    </aside>
  );
}

const adminSearchData = [
  {
    title: "Keerthana",
    subtitle: "STU10928 • B.Tech CSE • ABC Engineering College",
    type: "Student Lead",
    page: "Leads",
  },
  {
    title: "Rahul K",
    subtitle: "STU10927 • B.Tech Mechanical • PSG College",
    type: "Student Lead",
    page: "Leads",
  },
  {
    title: "Ananya R",
    subtitle: "STU10926 • BCA • City College",
    type: "Student Lead",
    page: "Leads",
  },
  {
    title: "Arjun P",
    subtitle: "STU10925 • B.Com • St. Joseph's College",
    type: "Student Lead",
    page: "Leads",
  },
  {
    title: "Sneha M",
    subtitle: "STU10924 • B.Sc Nursing • Medical College",
    type: "Student Lead",
    page: "Leads",
  },
  {
    title: "ABC Engineering College",
    subtitle: "College verification and lead management",
    type: "College",
    page: "Colleges",
  },
  {
    title: "PSG College",
    subtitle: "College lead purchases and transactions",
    type: "College",
    page: "Colleges",
  },
  {
    title: "City College",
    subtitle: "BCA applications and student leads",
    type: "College",
    page: "Colleges",
  },
  {
    title: "B.Tech CSE",
    subtitle: "Computer Science and Engineering",
    type: "Course",
    page: "Courses",
  },
  {
    title: "B.Tech Mechanical",
    subtitle: "Mechanical Engineering",
    type: "Course",
    page: "Courses",
  },
  {
    title: "BCA",
    subtitle: "Bachelor of Computer Applications",
    type: "Course",
    page: "Courses",
  },
  {
    title: "B.Com",
    subtitle: "Bachelor of Commerce",
    type: "Course",
    page: "Courses",
  },
  {
    title: "B.Sc Nursing",
    subtitle: "Nursing course and applications",
    type: "Course",
    page: "Courses",
  },
  {
    title: "₹100 Payment",
    subtitle: "Lead purchase transaction",
    type: "Transaction",
    page: "Transactions",
  },
  {
    title: "Lead Reports",
    subtitle: "Student lead and purchase analytics",
    type: "Report",
    page: "Reports",
  },
  {
    title: "Applications",
    subtitle: "Student application management",
    type: "Application",
    page: "Applications",
  },
  {
    title: "Active Users",
    subtitle: "Currently active platform users",
    type: "User",
    page: "Users",
  },
  {
    title: "Total Students",
    subtitle: "25,430 registered students",
    type: "Dashboard",
    page: "Dashboard",
  },
  {
    title: "Total Colleges",
    subtitle: "325 registered colleges",
    type: "Dashboard",
    page: "Dashboard",
  },
  {
    title: "Total Leads",
    subtitle: "18,250 student leads",
    type: "Dashboard",
    page: "Dashboard",
  },
  {
    title: "Purchased Leads",
    subtitle: "12,450 purchased leads",
    type: "Dashboard",
    page: "Dashboard",
  },
  {
    title: "Total Revenue",
    subtitle: "₹12,45,000 platform revenue",
    type: "Dashboard",
    page: "Dashboard",
  },
];

function SearchResult({ item, onSelect }) {
  return (
    <button
      type="button"
      className="search-result-item"
      onClick={() => onSelect(item)}
    >
      <span className="search-result-icon">⌕</span>

      <span className="search-result-text">
        <strong>{item.title}</strong>
        <small>{item.subtitle}</small>
      </span>

      <span className="search-result-type">{item.type}</span>
    </button>
  );
}

function AdminTopbar({ onLogout, searchQuery, setSearchQuery, setActivePage, onToggleSidebar }) {
  const navigate = useNavigate();
  const [showSearchResults, setShowSearchResults] = useState(false);

  const filteredResults = adminSearchData.filter((item) => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return false;
    }

    return (
      item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query) ||
      item.page.toLowerCase().includes(query)
    );
  });

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowSearchResults(true);
  };

  const handleSearchSelect = (item) => {
    setSearchQuery(item.title);
    setShowSearchResults(false);

    if (item.page === "Colleges") {
      navigate("/admin/colleges");
      return;
    }

    if (item.page === "Applications") {
      navigate("/admin/applications");
      return;
    }

    setActivePage(item.page);
  };

  return (
    <header className="admin-topbar">
      <button
        type="button"
        className="mobile-menu-toggle"
        onClick={onToggleSidebar}
        aria-label="Toggle navigation menu"
        aria-expanded={undefined}
      >
        ☰
      </button>
      <div className="top-search-container">
        <div className="top-search">
          <span>⌕</span>

          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setShowSearchResults(true)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setShowSearchResults(false);
              }
            }}
            placeholder="Search students, colleges, leads..."
            aria-label="Search dashboard"
          />

          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => {
                setSearchQuery("");
                setShowSearchResults(false);
              }}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {showSearchResults && searchQuery.trim() && (
          <div className="search-results">
            {filteredResults.length > 0 ? (
              <>
                <div className="search-results-heading">
                  {filteredResults.length} result
                  {filteredResults.length > 1 ? "s" : ""} found
                </div>

                {filteredResults.slice(0, 8).map((item, index) => (
                  <SearchResult
                    key={`${item.title}-${item.type}-${index}`}
                    item={item}
                    onSelect={handleSearchSelect}
                  />
                ))}
              </>
            ) : (
              <div className="search-no-results">
                <span>⌕</span>
                <strong>No results found</strong>
                <small>
                  Try student name, college, course, lead or application.
                </small>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="topbar-right">
        <button className="notification-button">
          ♢<span className="notification-dot"></span>
        </button>

        <div className="top-admin">
          <div className="top-admin-avatar">A</div>

          <div className="top-admin-details">
            <strong>Admin</strong>
            <span>Super Admin</span>
          </div>

          <button className="top-admin-menu" onClick={onLogout} title="Logout">
            ⌄
          </button>
        </div>
      </div>
    </header>
  );
}

function StatCard({ icon, title, value, change, description, iconClass }) {
  return (
    <div className={`stat-card stat-card-${iconClass}`}>
      <div className={`stat-icon ${iconClass}`}>{icon}</div>

      <div className="stat-content">
        <p>{title}</p>

        <h3>{value}</h3>

        <div className="stat-change">
          <span>↑ {change}</span>
          <small>{description}</small>
        </div>
      </div>
    </div>
  );
}

function LeadStatusCard({ students = [] }) {
  const [ready, setReady] = useState(false);
  const [hover, setHover] = useState(null);
  const [selected, setSelected] = useState(null);
  const [total, setTotal] = useState(0);
  const toggle = (key) => setSelected((cur) => (cur === key ? null : key));

  // Match the Student Management tabs: Pending = New Requests, Blocked = Invalid.
  const leadCounts = [
    { key: "New", count: students.filter((student) => student.status === "Pending").length, color: "#f3b436" },
    { key: "Purchased", count: students.filter((student) => student.leadStatus === "Purchased" && student.status !== "Pending" && student.status !== "Blocked").length, color: "#2f80ed" },
    { key: "Converted", count: students.filter((student) => student.leadStatus === "Converted" && student.status !== "Pending" && student.status !== "Blocked").length, color: "#19bb7d" },
    { key: "Invalid", count: students.filter((student) => student.status === "Blocked" || (student.leadStatus === "Invalid" && student.status !== "Pending")).length, color: "#ef626c" },
  ];
  const leadTotal = leadCounts.reduce((sum, lead) => sum + lead.count, 0);
  const LEAD_STATUS = leadCounts.map((lead) => ({
    ...lead,
    pct: leadTotal ? Math.round((lead.count / leadTotal) * 100) : 0,
  }));

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 150);
    const start = performance.now();
    let frame;
    const tick = (time) => {
      const progress = Math.min((time - start) / 1400, 1);
      setTotal(Math.round(leadTotal * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    setTotal(0);
    frame = requestAnimationFrame(tick);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [leadTotal]);

  const shown = hover || selected;
  const active = LEAD_STATUS.find((l) => l.key === shown);
  const R = 52;
  const C = 2 * Math.PI * R;
  const GAP = 6;

  let acc = 0;
  const segs = LEAD_STATUS.map((l) => {
    const len = leadTotal ? (l.count / leadTotal) * C : 0;
    const seg = { ...l, len, offset: acc };
    acc += len;
    return seg;
  });

  return (
    <div className="dashboard-card status-card">
      <div className="card-header">
        <div>
          <h2>Lead Status</h2>
          <p>Current lead distribution</p>
        </div>
      </div>

      <div className="status-content">
        <div className="donut-wrapper">
          <div className="ls-donut">
            <svg viewBox="0 0 140 140" role="img" aria-label="Lead status distribution">
              <circle className="ls-track" cx="70" cy="70" r={R} />
              {segs.map((s) => (
                <circle
                  key={s.key}
                  className={`ls-seg ${shown === s.key ? "on" : ""} ${shown && shown !== s.key ? "dim" : ""}`}
                  cx="70"
                  cy="70"
                  r={R}
                  stroke={s.color}
                  strokeDasharray={`${ready ? Math.max(s.len - GAP, 0) : 0} ${C}`}
                  strokeDashoffset={-(s.offset + GAP / 2)}
                  onMouseEnter={() => setHover(s.key)}
                  onMouseLeave={() => setHover(null)}
                  onClick={() => toggle(s.key)}
                />
              ))}
            </svg>
            <div className="ls-center" style={active ? { "--c": active.color } : undefined}>
              <strong>{(active ? active.count : total).toLocaleString("en-IN")}</strong>
              <span>{active ? `${active.key} leads` : "Total Leads"}</span>
              {active && <b>{active.pct}% of total</b>}
            </div>
          </div>
        </div>

        <div className="ls-list">
          {LEAD_STATUS.map((l, i) => (
            <div
              key={l.key}
              className={`ls-row ${shown === l.key ? "on" : ""}`}
              style={{ "--c": l.color, animationDelay: `${i * 70}ms` }}
              role="button"
              tabIndex={0}
              onMouseEnter={() => setHover(l.key)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(l.key)}
              onBlur={() => setHover(null)}
              onClick={() => toggle(l.key)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggle(l.key);
                }
              }}
            >
              <div className="ls-row-top">
                <i />
                <span>{l.key}</span>
                <strong>{l.count.toLocaleString("en-IN")}</strong>
                <small>{l.pct}%</small>
              </div>
              <div className="ls-bar">
                <i className={ready ? "go" : ""} style={{ width: `${l.pct}%`, animationDelay: `${i * 90}ms` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LiveDateTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const weekday = now.toLocaleDateString("en-US", { weekday: "long" });
  const day = now.getDate();
  const month = now.toLocaleDateString("en-US", { month: "short" });
  const year = now.getFullYear();

  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <div className="dashboard-date">
      <span>
        {weekday}, {day} {month} {year}
      </span>
      <span>•</span>
      <span style={{ fontVariantNumeric: "tabular-nums" }}>{time}</span>
      <span className="calendar-icon">▣</span>
    </div>
  );
}

function DashboardHome() {
  const currentHour = new Date().getHours();

  const greeting =
    currentHour < 12
      ? "Good Morning,"
      : currentHour < 17
        ? "Good Afternoon,"
        : "Good Evening,";

  const greetingClass =
    currentHour < 12
      ? "greeting-morning"
      : currentHour < 17
        ? "greeting-afternoon"
        : "greeting-evening";

  const greetingIcon =
    currentHour < 12 ? "☀️" : currentHour < 17 ? "🌤️" : "🌙";

  const [showAllLeads, setShowAllLeads] = useState(false);
  const [showAllActivities, setShowAllActivities] = useState(false);

  const [dashboardStudents, setDashboardStudents] = useState(() => {
    try {
      const savedStudents = JSON.parse(
        localStorage.getItem("scp_admin_students") || "null",
      );
      return Array.isArray(savedStudents)
        ? savedStudents
        : getInitialStudentRecords();
    } catch {
      return getInitialStudentRecords();
    }
  });

  useEffect(() => {
    const syncStudents = (event) => {
      if (Array.isArray(event?.detail)) {
        setDashboardStudents(event.detail);
        return;
      }

      try {
        const savedStudents = JSON.parse(
          localStorage.getItem("scp_admin_students") || "null",
        );
        if (Array.isArray(savedStudents)) setDashboardStudents(savedStudents);
      } catch (error) {
        console.error("Unable to sync student records:", error);
      }
    };

    window.addEventListener("scp:students-updated", syncStudents);
    window.addEventListener("storage", syncStudents);

    let cancelled = false;
    const loadBackendApplications = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/applications");
        if (!response.ok) {
          throw new Error(`Failed to load applications: ${response.status}`);
        }

        const applications = await response.json();
        if (!cancelled && Array.isArray(applications)) {
          setDashboardStudents((current) =>
            mergeStudentRecordsWithBackendApplications(current, applications),
          );
        }
      } catch (error) {
        console.error("Unable to load student applications:", error);
      }
    };

    loadBackendApplications();

    return () => {
      cancelled = true;
      window.removeEventListener("scp:students-updated", syncStudents);
      window.removeEventListener("storage", syncStudents);
    };
  }, []);

  // Use the exact unique student + unique college lists maintained by Applications.
  const [dashboardApplicationCount, setDashboardApplicationCount] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("scp_admin_application_records") || "null");
      return (Array.isArray(saved?.students) ? saved.students.length : 200) +
        (Array.isArray(saved?.colleges) ? saved.colleges.length : 300);
    } catch {
      return 500;
    }
  });

  useEffect(() => {
    const syncApplicationCount = (event) => {
      let records = event?.detail;
      if (!records || !Array.isArray(records.students) || !Array.isArray(records.colleges)) {
        try {
          records = JSON.parse(localStorage.getItem("scp_admin_application_records") || "null");
        } catch (error) {
          console.error("Unable to sync application count:", error);
          return;
        }
      }
      if (records && Array.isArray(records.students) && Array.isArray(records.colleges)) {
        setDashboardApplicationCount(records.students.length + records.colleges.length);
      }
    };

    syncApplicationCount();
    window.addEventListener("scp:applications-updated", syncApplicationCount);
    window.addEventListener("storage", syncApplicationCount);
    const refreshInterval = window.setInterval(syncApplicationCount, 15000);

    return () => {
      window.removeEventListener("scp:applications-updated", syncApplicationCount);
      window.removeEventListener("storage", syncApplicationCount);
      window.clearInterval(refreshInterval);
    };
  }, []);

  const [chartPeriod, setChartPeriod] = useState("30D");
  const [hoverIndex, setHoverIndex] = useState(null);

  const today = new Date();
  const formatChartDate = (date) =>
    date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
  const makeDayDates = (count, daysBack) =>
    Array.from({ length: count }, (_, index) => {
      const date = new Date(today);
      date.setHours(0, 0, 0, 0);
      date.setDate(
        today.getDate() -
          daysBack +
          Math.round((daysBack * index) / (count - 1)),
      );
      return date;
    });
  const makeDayLabels = (count, daysBack) =>
    makeDayDates(count, daysBack).map(formatChartDate);
  const makeMonthDates = (count) =>
    Array.from({ length: count }, (_, index) =>
      new Date(today.getFullYear(), today.getMonth() - (count - 1 - index), 1),
    );
  const makeMonthLabels = (count) =>
    makeMonthDates(count).map((date) =>
      date.toLocaleDateString("en-GB", {
        month: "short",
        year: count === 12 ? "2-digit" : undefined,
      }),
    );

  const chartData = {
    "7D": {
      values: [120, 210, 180, 360, 310, 470, 540],
      dates: makeDayDates(7, 6),
      labels: makeDayLabels(7, 6),
    },

    "30D": {
      values: [
        80, 150, 320, 240, 420, 370, 480, 430, 610, 500, 660, 550, 720, 680,
        810,
      ],
      dates: makeDayDates(15, 29),
      labels: makeDayLabels(15, 29),
    },

    "3M": {
      values: [180, 260, 220, 390, 340, 480, 430, 560, 510, 640, 590, 710],
      dates: makeDayDates(12, 89),
      labels: makeDayLabels(12, 89),
    },

    "6M": {
      values: [120, 180, 250, 220, 340, 300, 430, 390, 510, 470, 620, 580],
      dates: makeDayDates(12, 182),
      labels: makeDayLabels(12, 182),
    },

    "1Y": {
      values: [100, 180, 150, 240, 300, 270, 390, 450, 420, 560, 650, 810],
      dates: makeMonthDates(12),
      labels: makeMonthLabels(12),
    },
  };

  const activeChart = chartData[chartPeriod];

  const getStudentRegistrationDate = (student) => {
    const rawDate =
      student.registered || student.createdAt || student.created_at || student.appliedOn;
    if (!rawDate) return null;

    // Student Management stores dates such as "29 Sep 2026"; also accept ISO dates.
    const parsedDate = new Date(rawDate);
    if (Number.isNaN(parsedDate.getTime())) return null;
    parsedDate.setHours(0, 0, 0, 0);
    return parsedDate;
  };

  const getStudentActivityValues = () => {
    const values = Array(activeChart.dates.length).fill(0);
    const firstDate = activeChart.dates[0];
    const lastDate = new Date(today);
    lastDate.setHours(23, 59, 59, 999);
    const range = Math.max(lastDate.getTime() - firstDate.getTime(), 1);

    dashboardStudents.forEach((student) => {
      const registeredDate = getStudentRegistrationDate(student);
      if (!registeredDate || registeredDate < firstDate || registeredDate > lastDate) {
        return;
      }
      const position = (registeredDate.getTime() - firstDate.getTime()) / range;
      const bucketIndex = Math.min(
        activeChart.dates.length - 1,
        Math.max(0, Math.round(position * (activeChart.dates.length - 1))),
      );
      values[bucketIndex] += 1;
    });

    return values;
  };

  const chartSeries = [
    { name: "Students", color: "#2f80ed", values: getStudentActivityValues() },
    {
      name: "Colleges",
      color: "#19bb7d",
      values: activeChart.values.map((v, i) =>
        Math.round(v * 0.48 + (i % 3) * 18),
      ),
    },
  ].map((series) => {
    const coords = series.values.map((value, index) => ({
      x: (index / (series.values.length - 1)) * 700,
      y: 255 - (Math.min(value, 1000) / 1000) * 245,
    }));

    let linePath = `M${coords[0].x},${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[i - 1] || coords[i];
      const p1 = coords[i];
      const p2 = coords[i + 1];
      const p3 = coords[i + 2] || p2;
      const t = 0.18;
      const c1x = p1.x + (p2.x - p0.x) * t;
      const c1y = p1.y + (p2.y - p0.y) * t;
      const c2x = p2.x - (p3.x - p1.x) * t;
      const c2y = p2.y - (p3.y - p1.y) * t;
      linePath += ` C${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
    }

    return {
      ...series,
      coords,
      linePath,
      areaPath: `${linePath} L700,260 L0,260 Z`,
    };
  });

  const handleChartMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(
      Math.max((event.clientX - rect.left) / rect.width, 0),
      1,
    );
    setHoverIndex(Math.round(ratio * (activeChart.values.length - 1)));
  };

  const formatLeadDate = (daysAgo) => {
    const date = new Date(today);
    date.setDate(today.getDate() - daysAgo);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const recentLeads = dashboardStudents.map((student) => ({
    id: student.id || "—",
    student: student.name || "—",
    college: student.college || "—",
    course: student.course || "—",
    status: ["New", "Purchased", "Converted", "Invalid"].includes(
      student.leadStatus,
    )
      ? student.leadStatus
      : student.status === "Blocked"
        ? "Invalid"
        : "New",
    date: student.registered || "—",
  }));

  // Show real student records in Recent Activity. Keep the existing
  // college-related activity entries unchanged.
  const studentActivities = [...dashboardStudents]
    .slice(0, 10)
    .map((student) => {
      const status = String(student.status || "").toLowerCase();
      const action =
        status === "pending"
          ? "submitted a new application"
          : status === "blocked"
            ? "application was rejected / blocked"
            : "application was approved";

      return {
        icon: status === "pending" ? "♙" : status === "blocked" ? "×" : "✓",
        title: `${student.name || "Student"} ${action}`,
        time: student.registered || "Date unavailable",
        type: status === "pending" ? "purple" : status === "blocked" ? "red" : "green",
      };
    });

  const activities = [
    ...studentActivities,
    {
      icon: "✓",
      title: "ABC Engineering College approved",
      time: "10 minutes ago",
      type: "green",
    },
    {
      icon: "✓",
      title: "College verification completed",
      time: "1 hour ago",
      type: "orange",
    },
    {
      icon: "✓",
      title: "New college profile verified",
      time: "3 hours ago",
      type: "green",
    },
    {
      icon: "▤",
      title: "New college course added to the platform",
      time: "4 hours ago",
      type: "purple",
    },
    {
      icon: "✓",
      title: "College account activated by Admin",
      time: "6 hours ago",
      type: "green",
    },
  ];

  return (
    <div className="dashboard-home">
      {}

      <div className="dashboard-heading">
        <div>
          <h1>
            <span className={greetingClass}>{greeting}</span>{" "}
            <span className="greeting-accent">Admin</span>{" "}
            <span aria-hidden="true" style={{ marginLeft: "6px" }}>
              {greetingIcon}
            </span>
          </h1>

          <p>
            Manage students, colleges, leads, applications and platform activity
            in one place.
          </p>
        </div>

        <LiveDateTime />
      </div>

      {}

      <div className="stats-grid">
        <StatCard
          icon="♙"
          title="Total Students"
          value={dashboardStudents.length.toLocaleString("en-IN")}
          change="+12%"
          description="vs last month"
          iconClass="blue"
        />

        <StatCard
          icon="▥"
          title="Total Colleges"
          value="900"
          change="+5%"
          description="vs last month"
          iconClass="green"
        />

        <StatCard
          icon="★"
          title="Total Leads"
          value="18,250"
          change="+18%"
          description="vs last month"
          iconClass="purple"
        />

        <StatCard
          icon="✉"
          title="Applications"
          value={dashboardApplicationCount.toLocaleString("en-IN")}
          change="+8%"
          description="vs last month"
          iconClass="orange"
        />

        <StatCard
          icon="🔓"
          title="Purchased Leads"
          value="12,450"
          change="+15%"
          description="vs last month"
          iconClass="cyan"
        />

        <StatCard
          icon="₹"
          title="Total Revenue"
          value="₹12,45,000"
          change="+20%"
          description="vs last month"
          iconClass="gold"
        />

        <StatCard
          icon="♧"
          title="Active Users"
          value="152"
          change="+8%"
          description="vs last month"
          iconClass="pink"
        />

        <StatCard
          icon="⚡"
          title="Recent Activity"
          value="24"
          change="+6"
          description="today"
          iconClass="red"
        />
      </div>

      {}

      <div className="analytics-grid">
        {}

        <div className="dashboard-card chart-card">
          <div className="card-header">
            <div>
              <h2>Leads & Applications Overview</h2>
              <p>Platform activity over the selected period</p>
            </div>

            <div className="chart-filters">
              {["7D", "30D", "3M", "6M", "1Y"].map((period) => (
                <button
                  key={period}
                  type="button"
                  className={chartPeriod === period ? "selected" : ""}
                  onClick={() => {
                    setHoverIndex(null);
                    setChartPeriod(period);
                  }}
                  aria-pressed={chartPeriod === period}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          <div className="chart-area">
            <div className="chart-y-axis">
              <span>1,000</span>
              <span>750</span>
              <span>500</span>
              <span>250</span>
              <span>0</span>
            </div>

            <div className="line-chart">
              <div className="chart-grid-line line-1"></div>
              <div className="chart-grid-line line-2"></div>
              <div className="chart-grid-line line-3"></div>
              <div className="chart-grid-line line-4"></div>
              <div className="chart-grid-line line-5"></div>

              <svg
                viewBox="0 0 700 260"
                preserveAspectRatio="none"
                key={chartPeriod}
                className="dynamic-chart-svg"
              >
                <defs>
                  {chartSeries.map((series, index) => (
                    <linearGradient
                      key={series.name}
                      id={`areaGradient${index}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor={series.color}
                        stopOpacity="0.22"
                      />
                      <stop
                        offset="100%"
                        stopColor={series.color}
                        stopOpacity="0"
                      />
                    </linearGradient>
                  ))}
                </defs>
                {chartSeries.map((series, index) => (
                  <path
                    key={`${series.name}-area`}
                    d={series.areaPath}
                    fill={`url(#areaGradient${index})`}
                    stroke="none"
                  />
                ))}
                {chartSeries.map((series) => (
                  <path
                    key={series.name}
                    d={series.linePath}
                    fill="none"
                    stroke={series.color}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>

              <div
                className="chart-hover-layer"
                onMouseMove={handleChartMove}
                onMouseLeave={() => setHoverIndex(null)}
              >
                {hoverIndex !== null && (
                  <>
                    <div
                      className="chart-crosshair"
                      style={{
                        left: `${(hoverIndex / (activeChart.values.length - 1)) * 100}%`,
                      }}
                    />
                    {chartSeries.map((series) => (
                      <span
                        key={series.name}
                        className="chart-hover-dot"
                        style={{
                          left: `${(hoverIndex / (activeChart.values.length - 1)) * 100}%`,
                          top: `${(series.coords[hoverIndex].y / 260) * 100}%`,
                          borderColor: series.color,
                        }}
                      />
                    ))}
                    <div
                      className={`chart-tooltip ${
                        hoverIndex / (activeChart.values.length - 1) > 0.65
                          ? "left"
                          : "right"
                      }`}
                      style={{
                        left: `${(hoverIndex / (activeChart.values.length - 1)) * 100}%`,
                      }}
                    >
                      <strong>{activeChart.labels[hoverIndex]}</strong>
                      {chartSeries.map((series) => (
                        <span key={series.name}>
                          <i style={{ backgroundColor: series.color }} />
                          {series.name}
                          <b>{series.values[hoverIndex].toLocaleString()}</b>
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="chart-x-axis">
                {activeChart.labels.map((label, index) => (
                  <span key={`${chartPeriod}-label-${index}`}>{label}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="chart-legend">
            {chartSeries.map((series) => (
              <span key={series.name}>
                <i style={{ backgroundColor: series.color }} />
                {series.name}
              </span>
            ))}
          </div>
        </div>

        {}

        <LeadStatusCard students={dashboardStudents} />
      </div>

      {}

      <div className="lower-grid">
        {}

        <div className="dashboard-card activity-card">
          <div className="card-header">
            <div>
              <h2>Recent Activity</h2>
              <p>Latest admin and platform activities</p>
            </div>

            <button
              type="button"
              className="view-all-button"
              onClick={() => setShowAllActivities((previous) => !previous)}
              aria-expanded={showAllActivities}
            >
              {showAllActivities ? "Show Less ←" : "View All →"}
            </button>
          </div>

          <div className="activity-list">
            {activities
              .slice(0, showAllActivities ? activities.length : 7)
              .map((activity, index) => (
                <div className="activity-item" key={index}>
                  <div className={`activity-icon ${activity.type}`}>
                    {activity.icon}
                  </div>

                  <div className="activity-details">
                    <strong>{activity.title}</strong>
                    <span>{activity.time}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {}

        <div className="dashboard-card recent-leads-card">
          <div className="card-header">
            <div>
              <h2>Recent Student Leads</h2>
              <p>Latest student leads received by the platform</p>
            </div>

            <button
              type="button"
              className="view-all-button"
              onClick={() => setShowAllLeads((previous) => !previous)}
              aria-expanded={showAllLeads}
            >
              {showAllLeads ? "Show Less ←" : "View All →"}
            </button>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>College</th>
                  <th>Course</th>
                  <th>Applied On</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentLeads
                  .slice(0, showAllLeads ? recentLeads.length : 5)
                  .map((lead, index) => (
                    <tr key={lead.id}>
                      <td>{index + 1}</td>

                      <td>
                        <div className="student-cell">
                          <div className="student-avatar">
                            {lead.student.charAt(0)}
                          </div>

                          <div>
                            <strong>{lead.student}</strong>
                            <span>{lead.id}</span>
                          </div>
                        </div>
                      </td>

                      <td>{lead.college}</td>

                      <td>{lead.course}</td>

                      <td>{lead.date}</td>

                      <td>
                        <span
                          className={`lead-status ${lead.status.toLowerCase()}`}
                        >
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {}

      <div className="dashboard-card quick-actions-card">
        <div className="card-header">
          <div>
            <h2>Quick Actions</h2>
            <p>Frequently used admin actions</p>
          </div>
        </div>

        <div className="quick-actions">
          <button>
            <span className="quick-icon blue">✓</span>
            <span>
              <strong>Verify Colleges</strong>
              <small>Review pending colleges</small>
            </span>
          </button>

          <button>
            <span className="quick-icon green">★</span>
            <span>
              <strong>View New Leads</strong>
              <small>Check recent student leads</small>
            </span>
          </button>

          <button>
            <span className="quick-icon purple">₹</span>
            <span>
              <strong>Transactions</strong>
              <small>Monitor ₹100 purchases</small>
            </span>
          </button>

          <button>
            <span className="quick-icon orange">▥</span>
            <span>
              <strong>Generate Report</strong>
              <small>Download analytics report</small>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminSection({ title }) {
  return (
    <div className="admin-section-placeholder">
      <div className="placeholder-icon">⚙</div>

      <h1>{title}</h1>

      <p>{title} management page will be connected here.</p>

      <span>Dashboard UI is ready.</span>
    </div>
  );
}

const PATH_TO_PAGE = {
  "/admin": "Dashboard",
  "/admin/dashboard": "Dashboard",
  "/admin/students": "Students",
  "/admin/transactions": "Transactions",
  "/admin/reports": "Reports",
  "/admin/users": "Users",
  "/admin/settings": "Settings",
};

function getPageFromPath(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return PATH_TO_PAGE[clean] || null;
}

function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem("adminLoggedIn") === "true";
  });

  const [activePage, setActivePage] = useState(
    () => getPageFromPath(location.pathname) || "Dashboard"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const page = getPageFromPath(location.pathname);
    if (page) setActivePage(page);
  }, [location.key, location.pathname]);

  const handleLogin = () => {
    sessionStorage.setItem("adminLoggedIn", "true");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminLoggedIn");
    setIsLoggedIn(false);
    setActivePage("Dashboard");
    setSearchQuery("");
    navigate("/admin/dashboard", { replace: true });
  };

  if (!isLoggedIn) {
    return (
      <>
        <style>{adminStyles}</style>
        <AdminLogin onLogin={handleLogin} />
      </>
    );
  }

  return (
    <>
      <style>{adminStyles}</style>
      <div className="admin-app">
        {isSidebarOpen && (
          <button
            type="button"
            className="mobile-sidebar-overlay"
            aria-label="Close navigation menu"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        <AdminSidebar
          activePage={activePage}
          setActivePage={setActivePage}
          onLogout={handleLogout}
          navigate={navigate}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <div className="admin-main">
          <AdminTopbar
            onLogout={handleLogout}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            setActivePage={setActivePage}
            onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
          />

          <main className="admin-content">
            {activePage === "Dashboard" ? (
              <DashboardHome />
            ) : activePage === "Students" ? (
              <StudentManagement embedded />
            ) : activePage === "Courses" ? (
              <CourseManagement />
            ) : activePage === "Transactions" ? (
              <Transactions embedded />
            ) : activePage === "Reports" ? (
              <ReportsAnalytics embedded />
            ) : activePage === "Users" ? (
              <Users embedded />
            ) : activePage === "Settings" ? (
              <Settings embedded />
            ) : (
              <AdminSection title={activePage} />
            )}
          </main>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;