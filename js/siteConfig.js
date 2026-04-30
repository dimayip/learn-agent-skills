// js/siteConfig.js - Agent Skills 学习工坊配置
const siteConfig = {
  // 基础信息
  topic: "Agent Skills",
  siteName: "Agent Skills 学习工坊",
  itemName: "知识点",
  itemCount: 55,

  // 首页 Hero 区
  hero: {
    title: [
      "55 个核心知识点",
      "吃透 Agent Skills",
      "这一个开放标准"
    ],
    subtitle: "从 SKILL.md 到渐进式披露、从触发优化到输出评估 —— 系统学习 agentskills.io 官方规范",
    animation: {
      enabled: true,
      demoCount: 5
    }
  },

  // 统计卡片
  stats: [
    { value: "55", label: "核心知识点" },
    { value: "11", label: "关键主题" },
    { value: "30分钟", label: "核心框架速览" }
  ],

  // 底部介绍
  footer: {
    tagline: "结构化文件夹 · 渐进式披露 · 开放跨平台标准",
    description: "基于 agentskills.io 官方文档整理：Overview、Specification、Quickstart、Best Practices、Optimizing Descriptions、Evaluating Skills、Using Scripts、Client Implementation。55+ 个知识点覆盖 SKILL.md 结构、YAML 前置字段、三层渐进式披露、触发机制、评估闭环、脚本集成到客户端接入。"
  },

  // 按钮文案
  cta: {
    primary: "开始第一个知识点 →",
    secondary: "闪卡复习"
  }
};

if (typeof window !== 'undefined') {
  window.siteConfig = siteConfig;
}
