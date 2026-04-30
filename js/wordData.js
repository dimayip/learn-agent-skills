// js/wordData.js - Agent Skills 55+ 个核心知识点
// 基于 agentskills.io 官方文档系统整理
// 来源：Overview / Specification / Quickstart / Best Practices /
//       Optimizing Descriptions / Evaluating Skills / Using Scripts / Client Implementation
// 每个知识点包含：核心定义 + 详细说明 + 3 个例子 + 测试题

const WordRoots = [
  {
    "id": 1,
    "root": "Agent Skill（智能体技能）",
    "origin": "基础概念",
    "meaning": "一种轻量、开放的格式，用来扩展 AI 智能体的能力与专业知识",
    "description": "Agent Skill 是一份包含 SKILL.md 的文件夹。SKILL.md 顶部是 YAML 前置元数据（至少有 name 和 description），正文是 Markdown 写的操作指令。Skill 目录里还可以放脚本（scripts/）、参考资料（references/）、模板和静态资源（assets/）。它的灵感类似「员工入职手册」：与其为每个任务训练一个专用 Agent，不如写一份 SOP 让通用智能体按需加载。",
    "examples": [
      {
        "word": "roll-dice 示例",
        "meaning": "官方 Quickstart 入门 Skill",
        "breakdown": {
          "root": "Agent Skill"
        },
        "explanation": "一份不到 20 行的 SKILL.md：name 是 roll-dice，description 说「当用户要求掷骰子时调用我」，正文给出 shell 命令 echo $((RANDOM % <sides> + 1))。"
      },
      {
        "word": "pdf-processing 示例",
        "meaning": "官方文档常用示例",
        "breakdown": {
          "root": "Agent Skill"
        },
        "explanation": "包含 scripts/extract.py、references/REFERENCE.md、assets/templates/ 等子目录，是典型的带脚本和参考资料的复杂 Skill。"
      },
      {
        "word": "data-analysis 示例",
        "meaning": "企业内部常见类型",
        "breakdown": {
          "root": "Agent Skill"
        },
        "explanation": "把团队的 SQL 模板、schema.yaml、报表格式固化下来，让任意 Agent 加载后都能按统一流程做数据分析。"
      }
    ],
    "quiz": {
      "question": "关于 Agent Skill，以下哪种说法最准确？",
      "options": [
        "Skill 是一种新的神经网络结构，需要专门训练",
        "Skill 是一个包含 SKILL.md 的文件夹，里面写着 Agent 完成某类任务的指令和资源",
        "Skill 只能用于 Claude，其他 Agent 无法识别",
        "Skill 必须用 Python 脚本才能生效"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 2,
    "root": "为什么要用 Skills",
    "origin": "基础概念",
    "meaning": "把领域专长、可复现流程、跨产品复用打包成可版本化的文件夹",
    "description": "通用大模型越来越强，但在现实工作中经常缺失关键上下文。Skills 把「程序性知识」和「公司/团队/个人特定上下文」打包成可移植、可版本控制的文件夹，Agent 按需加载。结果是 Agent 获得三样东西：Domain expertise（领域专长）、Repeatable workflows（可复现工作流）、Cross-product reuse（跨产品复用）。",
    "examples": [
      {
        "word": "法律审查 SOP",
        "meaning": "领域专长",
        "breakdown": {
          "root": "为什么用"
        },
        "explanation": "把「合同要检查的 20 个条款」固化成 SKILL.md 里的 checklist，避免每次凭经验手敲。"
      },
      {
        "word": "数据管道 runbook",
        "meaning": "可复现工作流",
        "breakdown": {
          "root": "为什么用"
        },
        "explanation": "把「如何调试夜间 ETL 失败」变成「读取日志 → 跑验证脚本 → 回填数据」的标准多步流程。"
      },
      {
        "word": "写一次用多处",
        "meaning": "跨产品复用",
        "breakdown": {
          "root": "为什么用"
        },
        "explanation": "同一份 Skill 放到 .agents/skills/，可以在 Claude、Cursor、Codex、Gemini CLI 里都被识别加载。"
      }
    ],
    "quiz": {
      "question": "Skills 解决的最核心问题是什么？",
      "options": [
        "让模型推理更快",
        "把领域知识和工作流打包成可加载、可复用、可版本化的资源",
        "替代 fine-tune",
        "禁止模型调用工具"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 3,
    "root": "跨平台开放标准",
    "origin": "基础概念",
    "meaning": "由 Anthropic 发起、向生态开放贡献的通用 Skill 格式",
    "description": "Agent Skills 最初由 Anthropic 提出，并作为开放标准发布。只要客户端按规范读取 SKILL.md、遵循渐进式披露，就能消费同一份 Skill。目前已被 Claude、Claude Code、OpenAI Codex、Cursor、Gemini CLI、OpenCode、TRAE、VS Code、GitHub Copilot、Junie、Kiro、Ona、Factory、Roo Code 等数十款产品采纳。",
    "examples": [
      {
        "word": "agentskills.io",
        "meaning": "官方文档站",
        "breakdown": {
          "root": "开放标准"
        },
        "explanation": "Specification / Best practices / Client Showcase 都在这里，由 Mintlify 文档平台驱动。"
      },
      {
        "word": "GitHub 协作",
        "meaning": "开放贡献",
        "breakdown": {
          "root": "开放标准"
        },
        "explanation": "仓库 agentskills/agentskills 接收 issue 和 PR，推动规范演进与客户端互操作。"
      },
      {
        "word": "Client Showcase",
        "meaning": "生态地图",
        "breakdown": {
          "root": "开放标准"
        },
        "explanation": "官方列出 30+ 支持的客户端，每个都带有 Setup instructions 指引用户启用 Skills。"
      }
    ],
    "quiz": {
      "question": "Agent Skills 作为开放标准，最大特征是什么？",
      "options": [
        "只在 Anthropic 自家产品中可用",
        "同一份 Skill 能在多个兼容客户端之间复用，规范开放给社区共同演进",
        "必须付费才能使用",
        "每个客户端都要自定义格式"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 4,
    "root": "Progressive Disclosure（渐进式披露）",
    "origin": "渐进式披露",
    "meaning": "分三个阶段按需加载 Skill 内容，避免一次性吃掉上下文窗口",
    "description": "渐进式披露是 Agent Skills 的核心设计原则，把加载过程切成三段：1) Discovery 启动时只读取 name + description；2) Activation 匹配到 description 时才读完整 SKILL.md；3) Execution 按指令执行，必要时再按需加载 scripts/ 或 references/。即使安装 20 个 Skill，起步只付几百 token 的代价，只有真正被激活的才会加载全部内容。",
    "examples": [
      {
        "word": "100 位顾问的类比",
        "meaning": "为什么要分层",
        "breakdown": {
          "root": "渐进披露"
        },
        "explanation": "想象雇了 100 位顾问每人带着一箱资料——先看名片（description），需要时再请他拿出资料（SKILL.md），再需要才打开底层参考文件。"
      },
      {
        "word": "token 预算",
        "meaning": "核心优化点",
        "breakdown": {
          "root": "渐进披露"
        },
        "explanation": "20 个 Skill × 完整 5000 token = 10 万 token 撑爆；20 × 100 token metadata ≈ 2000 token 几乎可忽略。"
      },
      {
        "word": "按需读 reference",
        "meaning": "第三层",
        "breakdown": {
          "root": "渐进披露"
        },
        "explanation": "SKILL.md 写「如果 API 返回 5xx，读 references/errors.md」，触发条件时才加载第三层文件。"
      }
    ],
    "quiz": {
      "question": "渐进式披露的核心目的是什么？",
      "options": [
        "让 Skill 运行速度变快",
        "按需分层加载 Skill 内容，避免所有 Skill 的完整正文同时占用上下文",
        "加密 Skill 内容",
        "把 Skill 拆成多个文件便于 Git 管理"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 5,
    "root": "Discovery Tier（发现层）",
    "origin": "渐进式披露",
    "meaning": "第一层：启动时加载所有 Skill 的 name + description，约 50-100 token/个",
    "description": "Discovery 阶段发生在 Agent 会话启动时。客户端扫描约定的 Skills 目录（如 .agents/skills/、.claude/skills/），只读取每个 SKILL.md 的 YAML frontmatter，解析出 name 和 description，拼成一份「Skill 目录」注入系统提示词。正文完全不读。每个 Skill 在这一层只花 50-100 token。description 是 Agent 唯一用来判断「是否相关」的线索。",
    "examples": [
      {
        "word": "Skill Catalog",
        "meaning": "注入系统提示的目录",
        "breakdown": {
          "root": "Discovery"
        },
        "explanation": "类似 <available_skills><skill><name>pdf-processing</name><description>Extract PDF text...</description></skill></available_skills> 的结构化列表。"
      },
      {
        "word": "Token 成本",
        "meaning": "每个 Skill ~100 token",
        "breakdown": {
          "root": "Discovery"
        },
        "explanation": "100 个 Skill 大约 10k token，对现代模型的 200k 上下文窗口完全可以接受。"
      },
      {
        "word": "不读正文",
        "meaning": "关键差异",
        "breakdown": {
          "root": "Discovery"
        },
        "explanation": "扫描时只切出 YAML 前置块，Markdown 正文在此阶段不进上下文。"
      }
    ],
    "quiz": {
      "question": "Discovery 阶段，客户端读取每个 Skill 的什么内容？",
      "options": [
        "完整 SKILL.md 正文 + 所有子文件",
        "仅读取 YAML 前置元数据中的 name 和 description",
        "只读取 description，不读 name",
        "读取整个目录但只存摘要"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 6,
    "root": "Activation Tier（激活层）",
    "origin": "渐进式披露",
    "meaning": "第二层：当任务匹配某 description 时，把完整 SKILL.md 正文读入上下文",
    "description": "Activation 发生在 Agent 判断「这个用户请求和某 Skill 的 description 匹配」时。触发机制有两种：模型驱动（看 description 后自己决定读 SKILL.md）和用户显式调用（如 /skill-name）。一旦激活，整份 SKILL.md 正文就会被加载进当前对话的上下文，建议控制在 5000 token / 500 行以内。Agent 通常只为「需要额外专业知识」的任务激活 Skill。",
    "examples": [
      {
        "word": "触发准确度",
        "meaning": "优化 description 的目的",
        "breakdown": {
          "root": "Activation"
        },
        "explanation": "description 写得好，应该触发的任务会被触发，不该触发的不会被误激活。"
      },
      {
        "word": "加载全部正文",
        "meaning": "区别于 Discovery",
        "breakdown": {
          "root": "Activation"
        },
        "explanation": "此时整份 Markdown 都进上下文，Agent 会逐条遵循步骤、示例、gotchas。"
      },
      {
        "word": "显式激活",
        "meaning": "用户手动触发",
        "breakdown": {
          "root": "Activation"
        },
        "explanation": "如 VS Code 的 /skills 列表或 $skill-name 语法，harness 直接注入内容，不经过模型判断。"
      }
    ],
    "quiz": {
      "question": "Activation 阶段，典型加载的内容是？",
      "options": [
        "只有 name 和 description",
        "完整 SKILL.md 正文（不含 scripts/references 等额外资源）",
        "所有 Skill 目录下的全部文件",
        "只有 scripts/ 目录"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 7,
    "root": "Execution Tier（执行层）",
    "origin": "渐进式披露",
    "meaning": "第三层：Agent 按 SKILL.md 执行指令，按需加载 scripts / references / assets",
    "description": "Execution 是 Agent 真正「干活」的阶段。它按 SKILL.md 里的步骤推进，遇到被引用的文件才去加载。比如指令里写「如果 API 返回非 200，读 references/api-errors.md」，只有触发了这个分支，Agent 才会调用 file-read 工具去加载。这一层内容完全按需加载，不会在激活时就全部吃进上下文。",
    "examples": [
      {
        "word": "脚本执行",
        "meaning": "调用 scripts/ 中的代码",
        "breakdown": {
          "root": "Execution"
        },
        "explanation": "SKILL.md 写 Run: python3 scripts/process.py --input x.csv，Agent 实际运行该命令。"
      },
      {
        "word": "条件加载 reference",
        "meaning": "按分支触发",
        "breakdown": {
          "root": "Execution"
        },
        "explanation": "If the API returns 5xx, read references/errors.md —— 分支未命中就不读。"
      },
      {
        "word": "模板填充",
        "meaning": "使用 assets/",
        "breakdown": {
          "root": "Execution"
        },
        "explanation": "SKILL.md 引用 assets/report-template.md，生成报告时才真正读入。"
      }
    ],
    "quiz": {
      "question": "Execution 阶段的资源加载原则是？",
      "options": [
        "一次性加载 scripts/ 和 references/ 里的所有文件",
        "完全按指令中明确的触发条件按需加载",
        "永远不加载任何额外文件",
        "随机预加载一部分文件"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 8,
    "root": "SKILL.md 文件",
    "origin": "规范",
    "meaning": "Skill 的唯一必需文件，包含 YAML 前置块 + Markdown 正文",
    "description": "一个 Skill 目录至少要有一个 SKILL.md（大小写严格）。它分两部分：顶部的 YAML frontmatter（用 --- 包围），包含 name、description 等元数据；下方的 Markdown 正文，写 Agent 如何做这件事。正文格式没有硬性限制，推荐包含 step-by-step 指令、输入/输出示例、常见 edge case。官方建议 SKILL.md 控制在 500 行 / 5000 token 以内，更长的内容拆到 references/。",
    "examples": [
      {
        "word": "最小 SKILL.md",
        "meaning": "只有两个必填字段",
        "breakdown": {
          "root": "SKILL.md"
        },
        "explanation": "三行 YAML（--- / name / description / ---）+ 下方正文即可，够 Agent 识别并激活。"
      },
      {
        "word": "大小写敏感",
        "meaning": "必须叫 SKILL.md",
        "breakdown": {
          "root": "SKILL.md"
        },
        "explanation": "skill.md、Skill.md 都识别不到，客户端严格匹配文件名。"
      },
      {
        "word": "正文无格式限制",
        "meaning": "自由书写",
        "breakdown": {
          "root": "SKILL.md"
        },
        "explanation": "可以有代码块、列表、checklist、Mermaid 图，只要对 Agent 有帮助都行。"
      }
    ],
    "quiz": {
      "question": "一份合法的 Skill 最少需要包含什么？",
      "options": [
        "SKILL.md + scripts/ + references/",
        "只需一个 SKILL.md 文件（含 name 和 description）",
        "必须有 scripts/extract.py",
        "需要至少 3 个文件"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 9,
    "root": "YAML Frontmatter（前置元数据）",
    "origin": "规范",
    "meaning": "SKILL.md 顶部用 --- 包裹的 YAML 块，声明 Skill 的元数据",
    "description": "YAML Frontmatter 是 SKILL.md 的前置配置块。它必须用两行 --- 包裹，严格按 YAML 语法书写。规范定义了两个必填字段（name、description）和四个可选字段（license、compatibility、metadata、allowed-tools）。解析时，客户端先找开头的 ---、再找闭合 ---，中间部分解析为 YAML，闭合之后的内容就是 Skill 正文。实战常见坑：description 里带冒号会破坏 YAML 解析，需要加引号或用 YAML 块标量。",
    "examples": [
      {
        "word": "标准写法",
        "meaning": "用 --- 包裹",
        "breakdown": {
          "root": "Frontmatter"
        },
        "explanation": "开头一行 ---、然后 name: ...、description: ...、结尾一行 ---。"
      },
      {
        "word": "带冒号的陷阱",
        "meaning": "需要引号",
        "breakdown": {
          "root": "Frontmatter"
        },
        "explanation": "description: Use this when: user mentions PDF（错）→ description: 'Use this when: user mentions PDF'（对）。"
      },
      {
        "word": "多行值",
        "meaning": "YAML 块标量",
        "breakdown": {
          "root": "Frontmatter"
        },
        "explanation": "description: > 下一行缩进可以写多行，最终会被拼接成一整行。"
      }
    ],
    "quiz": {
      "question": "关于 YAML Frontmatter 的解析顺序，下列描述正确的是？",
      "options": [
        "从文件末尾开始找 ---",
        "必须以开头 --- 起、以闭合 --- 结束，中间解析为 YAML，闭合之后才是正文",
        "用空行而不是 --- 分隔",
        "YAML 块可以写在文件中间"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 10,
    "root": "name 字段",
    "origin": "规范",
    "meaning": "Skill 的唯一标识符，1-64 字符、仅小写字母/数字/连字符",
    "description": "name 是 Skill 的必填身份。规则严格：长度 1-64 字符；只能用小写字母 a-z、数字 0-9 和连字符 -；不能以连字符开头或结尾；不能出现连续两个连字符；必须与其所在父目录名完全一致。它是 Agent 调用、客户端查找、collision 检测的主键。",
    "examples": [
      {
        "word": "合法示例",
        "meaning": "最常见写法",
        "breakdown": {
          "root": "name"
        },
        "explanation": "pdf-processing、data-analysis、code-review、roll-dice，都符合 kebab-case 约定。"
      },
      {
        "word": "非法：大写",
        "meaning": "违反字符集",
        "breakdown": {
          "root": "name"
        },
        "explanation": "PDF-Processing 不合法；必须 pdf-processing。"
      },
      {
        "word": "非法：连续连字符",
        "meaning": "违反相邻规则",
        "breakdown": {
          "root": "name"
        },
        "explanation": "pdf--processing 会被校验器拒绝，改成 pdf-processing。"
      }
    ],
    "quiz": {
      "question": "以下哪个 name 是合法的？",
      "options": [
        "-pdf",
        "PDF-Processing",
        "data-analysis",
        "data--analysis"
      ],
      "correctAnswer": 2
    }
  },
  {
    "id": 11,
    "root": "description 字段",
    "origin": "规范",
    "meaning": "告诉 Agent「这个 Skill 做什么、什么时候用」，1-1024 字符",
    "description": "description 是 Skill 最重要的字段，没有之一。它是 Agent 唯一可见的触发线索，直接决定召回率。规范要求 1-1024 字符，同时要涵盖两件事：Skill 做什么（what）、什么时候该用（when）。官方推荐的写法：祈使语气（Use this skill when...）、聚焦用户意图而不是实现、主动列出多种触发场景、关键字充分。反面教材：'Helps with PDFs.'——太笼统，不会触发。",
    "examples": [
      {
        "word": "好描述",
        "meaning": "具体又覆盖",
        "breakdown": {
          "root": "description"
        },
        "explanation": "Extracts text and tables from PDF files, fills PDF forms, and merges PDFs. Use when working with PDF documents or user mentions PDFs, forms, or extraction."
      },
      {
        "word": "差描述",
        "meaning": "太笼统",
        "breakdown": {
          "root": "description"
        },
        "explanation": "Helps with PDFs.——没说做什么、也没说什么时候用，模型基本不会主动召回。"
      },
      {
        "word": "1024 字符上限",
        "meaning": "硬限制",
        "breakdown": {
          "root": "description"
        },
        "explanation": "超过 1024 字符会被校验器拒绝；实际优化中常常需要在触达率和简洁之间权衡。"
      }
    ],
    "quiz": {
      "question": "description 应重点描述哪两件事？",
      "options": [
        "Skill 的作者和版本号",
        "Skill 用了哪些 LLM 与依赖",
        "Skill 做什么（what）、什么时候该用（when）",
        "Skill 里有哪些脚本文件名"
      ],
      "correctAnswer": 2
    }
  },
  {
    "id": 12,
    "root": "license 字段",
    "origin": "规范",
    "meaning": "可选，声明 Skill 的许可协议或指向打包的 LICENSE 文件",
    "description": "license 是可选字段，推荐写得短：直接写许可证名称（Apache-2.0、MIT、Proprietary），或指向 Skill 目录里捆绑的 LICENSE 文件。适合企业内部 Skill 或商业分发的 Skill 声明使用范围。大多数个人项目和 Demo 不需要填。",
    "examples": [
      {
        "word": "开源协议",
        "meaning": "直接写名字",
        "breakdown": {
          "root": "license"
        },
        "explanation": "license: Apache-2.0"
      },
      {
        "word": "私有协议",
        "meaning": "指向文件",
        "breakdown": {
          "root": "license"
        },
        "explanation": "license: Proprietary. LICENSE.txt has complete terms"
      },
      {
        "word": "省略掉",
        "meaning": "多数场景无需",
        "breakdown": {
          "root": "license"
        },
        "explanation": "如果不涉及分发，省略 license 字段完全可以。"
      }
    ],
    "quiz": {
      "question": "关于 license 字段，以下说法正确的是？",
      "options": [
        "必填字段",
        "可选字段，推荐简短（许可名或指向 LICENSE 文件）",
        "必须写完整许可全文在 YAML 里",
        "只能写 MIT"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 13,
    "root": "compatibility 字段",
    "origin": "规范",
    "meaning": "可选，说明 Skill 的运行环境要求（最多 500 字符）",
    "description": "compatibility 是可选字段，只在 Skill 有特殊环境依赖时才填。适合说明：目标客户端（Designed for Claude Code）、系统包（Requires git, docker, jq）、网络权限、特定语言版本（Requires Python 3.14+ and uv）等。长度 ≤500 字符。大多数 Skill 不需要这个字段。",
    "examples": [
      {
        "word": "客户端限定",
        "meaning": "指向特定 Agent",
        "breakdown": {
          "root": "compatibility"
        },
        "explanation": "compatibility: Designed for Claude Code (or similar products)"
      },
      {
        "word": "系统包依赖",
        "meaning": "列出 CLI 工具",
        "breakdown": {
          "root": "compatibility"
        },
        "explanation": "compatibility: Requires git, docker, jq, and internet access"
      },
      {
        "word": "Python 版本",
        "meaning": "语言约束",
        "breakdown": {
          "root": "compatibility"
        },
        "explanation": "compatibility: Requires Python 3.14+ and uv"
      }
    ],
    "quiz": {
      "question": "compatibility 字段通常用来表达什么？",
      "options": [
        "Skill 的作者邮箱",
        "Skill 的特殊环境需求，如目标客户端、系统包、网络、语言版本",
        "Skill 里的脚本行数",
        "Skill 的翻译语言"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 14,
    "root": "metadata 字段",
    "origin": "规范",
    "meaning": "可选，任意字符串键值对，用于扩展属性",
    "description": "metadata 是一个字符串到字符串的映射，客户端可以用它存储规范未定义的扩展属性：作者、版本、来源仓库、团队标签等。官方建议键名尽量唯一（例如加前缀），避免和其他客户端冲突。值必须是字符串（纯数字要加引号，如 '1.0'）。",
    "examples": [
      {
        "word": "基础用法",
        "meaning": "作者 + 版本",
        "breakdown": {
          "root": "metadata"
        },
        "explanation": "metadata: author: example-org / version: '1.0'"
      },
      {
        "word": "加前缀避免冲突",
        "meaning": "键唯一",
        "breakdown": {
          "root": "metadata"
        },
        "explanation": "metadata: acme-corp/reviewer: alice"
      },
      {
        "word": "纯数字要引号",
        "meaning": "YAML 坑",
        "breakdown": {
          "root": "metadata"
        },
        "explanation": "version: 1.0 会被解析成 float；应写成 version: '1.0'。"
      }
    ],
    "quiz": {
      "question": "metadata 字段的设计目的是？",
      "options": [
        "强制声明版本号",
        "让客户端存储规范未定义的扩展属性（如作者、版本等任意 key-value）",
        "限定 SKILL.md 的行数",
        "代替 description"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 15,
    "root": "allowed-tools 字段",
    "origin": "规范",
    "meaning": "可选（实验性），空格分隔的「预授权工具」列表",
    "description": "allowed-tools 是实验性字段：用空格分隔的字符串，列出 Skill 运行时无需逐次批准即可使用的工具。语法类似 Bash(git:*) Bash(jq:*) Read——括号内可以用通配符限定子命令。不同客户端对此字段的支持程度不一，实验阶段不同实现可能行为各异。适合「把高频安全工具批量放行」的场景。",
    "examples": [
      {
        "word": "Git + jq",
        "meaning": "典型组合",
        "breakdown": {
          "root": "allowed-tools"
        },
        "explanation": "allowed-tools: Bash(git:*) Bash(jq:*) Read"
      },
      {
        "word": "通配符",
        "meaning": "子命令放行",
        "breakdown": {
          "root": "allowed-tools"
        },
        "explanation": "Bash(npm:*) 表示任意 npm 子命令都放行。"
      },
      {
        "word": "实验性",
        "meaning": "不同客户端不同",
        "breakdown": {
          "root": "allowed-tools"
        },
        "explanation": "Claude Code 支持完善，其他客户端可能忽略或部分支持。"
      }
    ],
    "quiz": {
      "question": "allowed-tools 字段的主要作用是？",
      "options": [
        "告诉模型要调用哪些工具才能完成任务",
        "列出 Skill 运行时可预授权使用的工具（空格分隔），减少重复确认",
        "定义 Skill 里禁止使用的工具",
        "指定语言模型品牌"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 16,
    "root": "scripts/ 目录",
    "origin": "目录结构",
    "meaning": "可执行代码，Agent 调用 shell/python 运行",
    "description": "scripts/ 存放 Skill 捆绑的脚本，Agent 在执行阶段按 SKILL.md 指令运行它们。脚本应该自包含或明确声明依赖，包含有帮助的错误信息，优雅处理 edge case。支持的语言取决于 Agent 实现，常见是 Python、Bash、JavaScript。脚本不应有交互式 prompt（TTY 输入），所有参数通过 CLI flags 或 env 传入。",
    "examples": [
      {
        "word": "一键脚本",
        "meaning": "避免 LLM 重复造轮子",
        "breakdown": {
          "root": "scripts"
        },
        "explanation": "scripts/analyze_form.py 提取 PDF 表单字段为 JSON，避免每次让模型现写解析逻辑。"
      },
      {
        "word": "PEP 723",
        "meaning": "Python 内联依赖",
        "breakdown": {
          "root": "scripts"
        },
        "explanation": "在 # /// script / # dependencies = [...] / # /// 块里声明依赖，uv run 自动安装并运行。"
      },
      {
        "word": "非交互式",
        "meaning": "硬性要求",
        "breakdown": {
          "root": "scripts"
        },
        "explanation": "脚本不得 prompt 等待用户输入；用 --flag 或 env 传参，报错时给清晰使用说明。"
      }
    ],
    "quiz": {
      "question": "为什么 scripts/ 里的脚本不能有交互式 prompt？",
      "options": [
        "Python 不支持",
        "Agent 运行在非交互 shell 环境，无法响应 TTY 输入，脚本会挂起",
        "会占用太多 token",
        "违反 YAML 规范"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 17,
    "root": "references/ 目录",
    "origin": "目录结构",
    "meaning": "额外的技术文档，Agent 按需读取",
    "description": "references/ 存放 Skill 的「参考手册」，Agent 按需加载。常见命名：REFERENCE.md（详细技术参考）、FORMS.md（表单模板或结构化数据）、或领域专属 finance.md、legal.md。关键原则：单个文件保持聚焦、小；Agent 按需加载意味着文件越小越省 context；SKILL.md 里要明确告诉 Agent 什么时候读哪个 reference。",
    "examples": [
      {
        "word": "API 错误参考",
        "meaning": "按分支加载",
        "breakdown": {
          "root": "references"
        },
        "explanation": "references/api-errors.md 列全错误码；SKILL.md 写「If API returns non-200, read references/api-errors.md」。"
      },
      {
        "word": "表单字段手册",
        "meaning": "领域专属",
        "breakdown": {
          "root": "references"
        },
        "explanation": "references/FORMS.md 枚举一类 PDF 表单的字段，帮助填表任务。"
      },
      {
        "word": "一层深度",
        "meaning": "避免深层嵌套",
        "breakdown": {
          "root": "references"
        },
        "explanation": "references/ 下不要嵌套太深，SKILL.md 只引用「一级」文件，避免多层跳转失控。"
      }
    ],
    "quiz": {
      "question": "references/ 文件的设计原则是？",
      "options": [
        "越详细越好，全部写到一个大文件里",
        "聚焦单一主题、尺寸小、由 SKILL.md 明确触发点加载",
        "必须用 YAML 格式",
        "只能包含代码片段"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 18,
    "root": "assets/ 目录",
    "origin": "目录结构",
    "meaning": "静态资源：模板、图片、数据文件",
    "description": "assets/ 存放 Skill 需要的静态素材：文档模板（report-template.md）、配置模板、图片/示意图、数据字典、schema、查找表等。Agent 会在 SKILL.md 引用时才加载 assets/ 里的文件。典型用法是把输出格式定义成模板，让 Agent 按模板生成报告，而不是自由发挥。",
    "examples": [
      {
        "word": "报告模板",
        "meaning": "固定输出结构",
        "breakdown": {
          "root": "assets"
        },
        "explanation": "assets/report-template.md 定义「Executive summary / Key findings / Recommendations」骨架，每次输出都按此填空。"
      },
      {
        "word": "Schema 查找表",
        "meaning": "数据字典",
        "breakdown": {
          "root": "assets"
        },
        "explanation": "assets/schema.yaml 描述数据库表结构，Agent 写 SQL 前先读一次。"
      },
      {
        "word": "示意图",
        "meaning": "视觉参考",
        "breakdown": {
          "root": "assets"
        },
        "explanation": "assets/architecture.png 可以作为 Skill 执行时的参考图。"
      }
    ],
    "quiz": {
      "question": "assets/ 里最适合放什么？",
      "options": [
        "Agent 的训练权重",
        "动态执行的可执行代码",
        "模板、示意图、数据字典等静态素材",
        "Git 的 .git/ 元数据"
      ],
      "correctAnswer": 2
    }
  },
  {
    "id": 19,
    "root": "目录结构约定",
    "origin": "目录结构",
    "meaning": "Skill = SKILL.md + 可选的 scripts/ references/ assets/",
    "description": "一个完整 Skill 的标准目录结构：skill-name/SKILL.md（必需）+ scripts/（可执行代码）+ references/（参考文档）+ assets/（静态资源）。规范没有限制额外的文件和目录，但约定俗成是这三个可选子目录。所有文件引用要用相对路径，从 Skill 根目录算起，避免绝对路径。文件引用保持一级深度，避免深层嵌套链。",
    "examples": [
      {
        "word": "标准布局",
        "meaning": "官方推荐",
        "breakdown": {
          "root": "目录结构"
        },
        "explanation": "my-skill/ 下有 SKILL.md + scripts/ + references/ + assets/ 三个子目录。"
      },
      {
        "word": "相对路径",
        "meaning": "移植性",
        "breakdown": {
          "root": "目录结构"
        },
        "explanation": "SKILL.md 里写 scripts/extract.py 而不是绝对路径 /home/user/.../extract.py。"
      },
      {
        "word": "扁平引用",
        "meaning": "避免深层嵌套",
        "breakdown": {
          "root": "目录结构"
        },
        "explanation": "不要让 SKILL.md 引用 references/a/b/c/x.md；尽量保持 references/x.md 一层结构。"
      }
    ],
    "quiz": {
      "question": "Skill 中引用其他文件时应如何书写路径？",
      "options": [
        "必须用绝对路径",
        "从 Skill 根目录起的相对路径（如 scripts/extract.py）",
        "只能用 file:// 协议",
        "必须写完整 URL"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 20,
    "root": ".agents/skills/ 约定路径",
    "origin": "Quickstart",
    "meaning": "跨客户端 Skill 分享的通用位置",
    "description": ".agents/skills/ 是社区公认的跨客户端 Skill 存放位置。任何兼容客户端扫描 Skills 时，都会扫这个目录。项目级放在 <project>/.agents/skills/，用户级放在 ~/.agents/skills/。除此之外，客户端可能还扫描其原生位置（如 .claude/skills/ 或 <your-client>/skills/），但 .agents/skills/ 是互操作的基石。",
    "examples": [
      {
        "word": "项目级",
        "meaning": "跟仓库走",
        "breakdown": {
          "root": "路径约定"
        },
        "explanation": "<repo>/.agents/skills/pdf-processing/SKILL.md 和代码一起版本化提交。"
      },
      {
        "word": "用户级",
        "meaning": "跨项目复用",
        "breakdown": {
          "root": "路径约定"
        },
        "explanation": "~/.agents/skills/data-analysis/SKILL.md 对当前用户的所有项目都可见。"
      },
      {
        "word": "多客户端扫描",
        "meaning": "互操作",
        "breakdown": {
          "root": "路径约定"
        },
        "explanation": "VS Code / Claude / Cursor 都会扫 .agents/skills/，一份 Skill 多处可用。"
      }
    ],
    "quiz": {
      "question": ".agents/skills/ 的核心价值是？",
      "options": [
        "是 Anthropic 独家专利",
        "提供一个跨客户端共用的 Skill 存放位置，同一份 Skill 在多个 Agent 里都被识别",
        "必须放入加密文件夹",
        "只在 macOS 可用"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 21,
    "root": "roll-dice 入门示例",
    "origin": "Quickstart",
    "meaning": "官方用来讲解 Skill 机制的最小 Demo",
    "description": "官方 Quickstart 用一个 roll-dice Skill 演示完整流程：创建 .agents/skills/roll-dice/SKILL.md，name: roll-dice，description 声明「用于掷骰子（d6、d20 等）」，正文给出 bash/powershell 命令。在 VS Code Copilot Chat 里打开 Agent 模式，用 /skills 确认已加载，输入 Roll a d20，Agent 会激活该 Skill 并运行命令返回随机数。这个不到 20 行的文件展示了 SKILL.md 的完整三要素：name、description、正文指令。",
    "examples": [
      {
        "word": "name 与目录名",
        "meaning": "必须一致",
        "breakdown": {
          "root": "roll-dice"
        },
        "explanation": "name: roll-dice 必须和父目录名 roll-dice 完全相同。"
      },
      {
        "word": "跨平台命令",
        "meaning": "双栈示例",
        "breakdown": {
          "root": "roll-dice"
        },
        "explanation": "正文同时给 bash 的 echo $((RANDOM % <sides> + 1)) 和 PowerShell 的 Get-Random。"
      },
      {
        "word": "/skills 确认",
        "meaning": "调试步骤",
        "breakdown": {
          "root": "roll-dice"
        },
        "explanation": "在 Copilot Chat 输 /skills 可以看到所有已注册的 Skill 列表。"
      }
    ],
    "quiz": {
      "question": "roll-dice 示例主要演示了什么？",
      "options": [
        "如何训练一个骰子专用模型",
        "一个最小 SKILL.md 如何声明 name/description/指令，并在 Agent 模式下被发现和激活",
        "如何部署服务器",
        "如何调用付费 API"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 22,
    "root": "Skill 工作的三步流程",
    "origin": "Quickstart",
    "meaning": "Discovery → Activation → Execution",
    "description": "从用户视角看一个 Skill 被调用的过程：1) Discovery 会话启动时扫描目录，把每个 Skill 的 name+description 加载到系统提示；2) Activation 用户发来问题，Agent 读 description 判断相关性，匹配到就读完整 SKILL.md；3) Execution Agent 按正文指令一步步做，必要时运行 scripts/ 或读 references/。这三步就是渐进式披露的落地路径。",
    "examples": [
      {
        "word": "启动看目录",
        "meaning": "只读 name+desc",
        "breakdown": {
          "root": "三步流程"
        },
        "explanation": "Discovery 时每个 Skill 只贡献约 100 token，几十个 Skill 也装得下。"
      },
      {
        "word": "命中读正文",
        "meaning": "读完整 SKILL.md",
        "breakdown": {
          "root": "三步流程"
        },
        "explanation": "匹配时 Agent 把整份 Markdown 加载，之后所有回答都会参考它。"
      },
      {
        "word": "按指令干活",
        "meaning": "可能调 scripts",
        "breakdown": {
          "root": "三步流程"
        },
        "explanation": "执行阶段可能调用命令行、读 reference、填模板，或直接给答案。"
      }
    ],
    "quiz": {
      "question": "下列哪个顺序正确描述 Skill 的三步加载过程？",
      "options": [
        "Execution → Discovery → Activation",
        "Discovery → Activation → Execution",
        "Activation → Discovery → Execution",
        "Discovery → Execution → Activation"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 23,
    "root": "验证 Skill 加载",
    "origin": "Quickstart",
    "meaning": "用 /skills 命令或 agent 日志确认发现",
    "description": "写完 Skill 后一定要验证它能被发现和激活。最直接的方式是在 Agent 客户端里跑一个 /skills（或等价命令），查看是否出现在列表中；如果没有，检查路径（是否放在 .agents/skills/ 或客户端原生目录）、文件名（必须是大写 SKILL.md）、YAML 格式（冒号是否加引号）。还可以启用 verbose 日志看扫描过程。",
    "examples": [
      {
        "word": "/skills 列表",
        "meaning": "直观查看",
        "breakdown": {
          "root": "验证"
        },
        "explanation": "VS Code Copilot Chat 的 Agent 模式下输入 /skills，应能看到 roll-dice、pdf-processing 等注册条目。"
      },
      {
        "word": "日志调试",
        "meaning": "排查 YAML",
        "breakdown": {
          "root": "验证"
        },
        "explanation": "开启 verbose 日志可以看到哪个 SKILL.md 因 YAML 解析失败而被跳过。"
      },
      {
        "word": "description 测触发",
        "meaning": "用示例 prompt",
        "breakdown": {
          "root": "验证"
        },
        "explanation": "写一个贴合 description 的任务 prompt（如 Roll a d20），看 Skill 是否真的被激活。"
      }
    ],
    "quiz": {
      "question": "Skill 没出现在 /skills 列表中，首要怀疑的原因是？",
      "options": [
        "模型不支持中文",
        "文件位置或文件名不对，或 YAML frontmatter 解析失败",
        "GPU 不够用",
        "需要付费解锁"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 24,
    "root": "从真实专长提炼（Start from real expertise）",
    "origin": "最佳实践",
    "meaning": "不要让 LLM 凭通用知识编 Skill，要从具体场景提取",
    "description": "最常见的 Skill 创作陷阱：让 LLM 生成一份「data pipeline 最佳实践」的 Skill，结果得到一堆泛泛之谈（handle errors appropriately、follow best practices for auth）。真正有用的 Skill 来自具体场景——特定 API 的坑、项目里的固定套路、历史事故的修复经验。路径之一是完成一次真实对话任务，把 Agent 踩过的坑、你的纠正、项目约定沉淀成 Skill；路径之二是喂给 LLM 你们的 runbook、事故报告、PR 评审意见，让它合成而非凭空编。",
    "examples": [
      {
        "word": "从会话提炼",
        "meaning": "动手做一次",
        "breakdown": {
          "root": "真实专长"
        },
        "explanation": "和 Agent 一起完成任务，记录：哪些步骤有效、你做了哪些纠正、输入输出的格式约定。"
      },
      {
        "word": "喂入团队 runbook",
        "meaning": "综合现有资料",
        "breakdown": {
          "root": "真实专长"
        },
        "explanation": "把内部 runbook、style guide、PR 评审常见意见、schema 文件一起喂给 LLM 合成 Skill 初稿。"
      },
      {
        "word": "从补丁看模式",
        "meaning": "版本历史",
        "breakdown": {
          "root": "真实专长"
        },
        "explanation": "Git log 里反复修的同一类 bug，往往就是 Skill 里最值得写进 gotchas 的东西。"
      }
    ],
    "quiz": {
      "question": "下列哪种方式更可能生成一份有价值的 Skill？",
      "options": [
        "让 LLM 生成一份「通用最佳实践」Skill",
        "基于具体项目 runbook、事故报告、评审意见合成，或从真实对话任务提炼",
        "复制其他团队的 Skill 后不做任何修改",
        "随机拼凑几个博客片段"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 25,
    "root": "Gotchas 段（踩坑集）",
    "origin": "最佳实践",
    "meaning": "列出 Agent 不知道就会犯错的「环境特定事实」",
    "description": "Gotchas 是 Skill 里价值密度最高的部分。它不是「要处理好错误」这种通用建议，而是具体的、反直觉的环境事实：users 表是软删除，查询必须加 WHERE deleted_at IS NULL；用户 ID 在数据库叫 user_id、在 auth 服务叫 uid、在 billing 叫 accountId；/health 端点返回 200 不代表真健康，要用 /ready。把这些写进 SKILL.md 主文件（不是 references/），Agent 读了正文就能立即避坑。每次 Agent 犯错你纠正后，就把这条纠正加进 Gotchas。",
    "examples": [
      {
        "word": "软删除陷阱",
        "meaning": "反直觉默认值",
        "breakdown": {
          "root": "Gotchas"
        },
        "explanation": "users 表的所有查询必须带 WHERE deleted_at IS NULL，否则会混入已注销账户。"
      },
      {
        "word": "同一字段三种命名",
        "meaning": "跨系统一致性",
        "breakdown": {
          "root": "Gotchas"
        },
        "explanation": "user_id（DB）、uid（auth）、accountId（billing）都指同一个用户 ID。"
      },
      {
        "word": "健康检查陷阱",
        "meaning": "监控误报",
        "breakdown": {
          "root": "Gotchas"
        },
        "explanation": "/health 只要 Web 起来就 200，数据库挂了也不知道；必须查 /ready 才判真健康。"
      }
    ],
    "quiz": {
      "question": "Gotchas 段最应该写什么？",
      "options": [
        "通用编程格言（handle errors appropriately）",
        "具体的、反直觉的环境事实，如果不告诉 Agent 就一定会犯错的点",
        "如何安装 Python",
        "作者的联系方式"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 26,
    "root": "添加 Agent 不知道的，省略它已知的",
    "origin": "最佳实践",
    "meaning": "别给 Agent 科普常识；集中写它不知道、容易做错的点",
    "description": "每 token 都在和对话历史、其他 Skill 抢注意力。别写「PDF 是便携文档格式，需要用库解析」这种它已知的常识，直接说「用 pdfplumber 解析文本；扫描件回退 pdf2image+pytesseract」。问自己：如果不写这条，Agent 会不会弄错？答案是「不会」就删掉；不确定就拿去跑 eval 测。",
    "examples": [
      {
        "word": "过度解释",
        "meaning": "冗余内容",
        "breakdown": {
          "root": "补 Agent 缺的"
        },
        "explanation": "开头先解释 PDF 是什么、什么是文本抽取——完全多余，Agent 早懂。"
      },
      {
        "word": "直接给默认选择",
        "meaning": "对 Agent 有用",
        "breakdown": {
          "root": "补 Agent 缺的"
        },
        "explanation": "Use pdfplumber for text extraction. For scanned documents, fall back to pdf2image + pytesseract."
      },
      {
        "word": "问 what would go wrong",
        "meaning": "自检方法",
        "breakdown": {
          "root": "补 Agent 缺的"
        },
        "explanation": "对每段内容自问：没这段 Agent 会错吗？不会就删，然后用 eval 验证没变差。"
      }
    ],
    "quiz": {
      "question": "Skill 内容的核心取舍原则是？",
      "options": [
        "越多越好，尽量写满 5000 token",
        "补 Agent 不知道的，省略它已知的；目标是每一条都对结果有用",
        "不写任何细节，只留 description",
        "把所有代码注释都放进来"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 27,
    "root": "设计合理单元（Design coherent units）",
    "origin": "最佳实践",
    "meaning": "Skill 像函数：一个内聚单元，不要太窄也不要太宽",
    "description": "决定一个 Skill 该包含什么，像决定一个函数该做什么：它应当封装一个「内聚的工作单元」，方便和其他 Skill 组合。太窄（比如只查数据库不做任何处理）会逼多个 Skill 同时激活、带来冲突；太宽（既查库又做管理、又发报表）会让激活条件模糊。好例子：「查数据库并格式化结果」是一个合理单元；如果再加上「数据库管理员维护流程」就过载了。",
    "examples": [
      {
        "word": "太窄",
        "meaning": "被迫组合",
        "breakdown": {
          "root": "合理单元"
        },
        "explanation": "一个 Skill 只管 SQL 拼接，另一个只管结果展示，每次任务都要激活两个，冲突风险大。"
      },
      {
        "word": "太宽",
        "meaning": "难触发",
        "breakdown": {
          "root": "合理单元"
        },
        "explanation": "一个 Skill 管查询+展示+运维+监控，description 写不清楚什么时候该用。"
      },
      {
        "word": "刚好",
        "meaning": "内聚单元",
        "breakdown": {
          "root": "合理单元"
        },
        "explanation": "「查询分析数据库并格式化结果」是一个清晰单元，可以独立完成端到端任务。"
      }
    ],
    "quiz": {
      "question": "关于 Skill 的粒度，正确做法是？",
      "options": [
        "越细越好，每个函数一个 Skill",
        "越大越好，一个 Skill 覆盖整个系统",
        "像设计函数：一个内聚工作单元，既不过窄也不过宽",
        "随机切分"
      ],
      "correctAnswer": 2
    }
  },
  {
    "id": 28,
    "root": "提供默认，而不是菜单",
    "origin": "最佳实践",
    "meaning": "多种方案时给一个默认选择 + 简短逃生出口",
    "description": "当多个工具或做法都可行，别并列罗列给 Agent 挑：「You can use pypdf, pdfplumber, PyMuPDF, or pdf2image...」模型会纠结、退化为猜测。好写法是给一个默认 + 一句兜底：「Use pdfplumber for text extraction. For scanned PDFs requiring OCR, use pdf2image with pytesseract instead.」默认明确、例外清晰。",
    "examples": [
      {
        "word": "并列太多",
        "meaning": "无法决策",
        "breakdown": {
          "root": "默认 vs 菜单"
        },
        "explanation": "列四种库让模型挑——典型「指令过多反而不听」陷阱。"
      },
      {
        "word": "单一默认",
        "meaning": "80% 场景",
        "breakdown": {
          "root": "默认 vs 菜单"
        },
        "explanation": "直接：Use pdfplumber。简洁明确，大多数任务直接搞定。"
      },
      {
        "word": "带逃生出口",
        "meaning": "兜底少数情况",
        "breakdown": {
          "root": "默认 vs 菜单"
        },
        "explanation": "对少数场景用 if/else 给出备选：「scanned PDF 用 pdf2image+pytesseract」，清晰不混乱。"
      }
    ],
    "quiz": {
      "question": "关于多方案的写法，最佳实践是？",
      "options": [
        "并列罗列所有候选，让模型选",
        "只保留一个默认且不告诉其他选项",
        "给一个明确默认，加上针对少数情况的简短逃生路径",
        "问用户要选哪个"
      ],
      "correctAnswer": 2
    }
  },
  {
    "id": 29,
    "root": "程序 > 声明（Procedures over declarations）",
    "origin": "最佳实践",
    "meaning": "教 Agent 处理一类问题的方法，而不是写死一个答案",
    "description": "Skill 应该教的是方法论，不是具体答案。反例：「Join orders to customers on customer_id, filter WHERE region='EMEA', sum amount.」——只对某一条查询有用；下次就失效。正例：「1) 读 references/schema.yaml 找相关表；2) 通过 _id 约定做 JOIN；3) 按用户请求的 WHERE 过滤；4) 按需聚合并输出 markdown 表格。」 —— 这是一套可以应用到无数分析问题的步骤。",
    "examples": [
      {
        "word": "具体答案",
        "meaning": "一次性的",
        "breakdown": {
          "root": "程序 vs 声明"
        },
        "explanation": "把一条特定 SQL 写进 SKILL.md，换一个任务就失效。"
      },
      {
        "word": "可重用方法",
        "meaning": "广谱的",
        "breakdown": {
          "root": "程序 vs 声明"
        },
        "explanation": "把「分析查询的一般步骤」写成 1/2/3/4，能处理一大类分析请求。"
      },
      {
        "word": "也可以混合",
        "meaning": "精确控制格式",
        "breakdown": {
          "root": "程序 vs 声明"
        },
        "explanation": "方法是程序化的、输出模板是声明式的（templates in assets/）——两者结合最好。"
      }
    ],
    "quiz": {
      "question": "Skill 的核心内容应该写成什么形态？",
      "options": [
        "针对一个具体问题的固定答案",
        "处理一类问题的步骤/决策流程（程序性知识），必要时混入声明式模板",
        "纯粹的历史数据",
        "个人的心情日记"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 30,
    "root": "匹配指令特异性（Match specificity to fragility）",
    "origin": "最佳实践",
    "meaning": "脆弱的步骤要硬约束；灵活的部分给原因和空间",
    "description": "不是每条指令都需要同等严格。对「多种做法都行、任务容忍变化」的事，解释「为什么」比写死步骤更有效——Agent 理解意图后能根据上下文决策。对「不能出错、必须按顺序做」的脆弱操作（如数据库迁移），就写死命令，禁止修改：Run exactly this sequence: python scripts/migrate.py --verify --backup. Do not modify the command.",
    "examples": [
      {
        "word": "高自由度",
        "meaning": "讲意图",
        "breakdown": {
          "root": "指令特异性"
        },
        "explanation": "Code review 列出检查要点（SQL 注入、鉴权、竞态），不固定步骤，让 Agent 按上下文判断。"
      },
      {
        "word": "低自由度",
        "meaning": "硬约束",
        "breakdown": {
          "root": "指令特异性"
        },
        "explanation": "数据库迁移：命令一字不改，参数一个不多，禁止自创 flag。"
      },
      {
        "word": "一个 Skill 里混用",
        "meaning": "常态",
        "breakdown": {
          "root": "指令特异性"
        },
        "explanation": "大多数 Skill 都同时有严格段和灵活段，要分别对待。"
      }
    ],
    "quiz": {
      "question": "对于「脆弱、不可出错」的操作，指令特异性应该？",
      "options": [
        "越模糊越好，让模型发挥",
        "写死准确步骤、禁止修改，强制 Agent 严格遵循",
        "完全不写",
        "随机决定"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 31,
    "root": "模板用于输出格式",
    "origin": "最佳实践",
    "meaning": "用具体模板约束输出，比用散文描述更可靠",
    "description": "需要 Agent 产出特定格式的输出时，给一个模板，比用文字描述「报告应该包含摘要、要点、建议」更可靠。模型对具体结构更容易模式匹配。短模板直接写在 SKILL.md 里；长模板或条件性模板放 assets/ 里，SKILL.md 只在需要时引用。",
    "examples": [
      {
        "word": "内联短模板",
        "meaning": "报告骨架",
        "breakdown": {
          "root": "模板"
        },
        "explanation": "用 markdown 代码块直接写「# [标题] / ## Executive summary / ## Key findings / ## Recommendations」。"
      },
      {
        "word": "assets 长模板",
        "meaning": "按需加载",
        "breakdown": {
          "root": "模板"
        },
        "explanation": "把超长的合同模板放 assets/contract-template.md，Skill 引用 Use assets/contract-template.md 才加载。"
      },
      {
        "word": "可变区段",
        "meaning": "明确指示",
        "breakdown": {
          "root": "模板"
        },
        "explanation": "模板里用 [Replace this] 标记可填空区域，Agent 生成时自动替换。"
      }
    ],
    "quiz": {
      "question": "让 Agent 输出稳定格式，最推荐的写法是？",
      "options": [
        "只在 description 里描述目标风格",
        "给一个具体的模板（inline 或 assets/），让 Agent 做模式匹配式填充",
        "让 Agent 完全自由发挥",
        "禁止 Agent 输出"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 32,
    "root": "triggering accuracy（触发准确度）",
    "origin": "优化 description",
    "meaning": "description 是 Agent 决定是否激活 Skill 的唯一依据",
    "description": "Agent 在启动时只看到每个 Skill 的 name + description。description 是 Skill 能不能被召回的唯一线索。description 过窄：本该触发的任务没触发（假阴性）；过宽：不该触发的也触发（假阳性）。优化 description 的核心目的，就是系统地测量并提升触发准确度。",
    "examples": [
      {
        "word": "假阴性",
        "meaning": "漏召回",
        "breakdown": {
          "root": "触发准确度"
        },
        "explanation": "用户说「clean up this csv and tell me how many rows are missing」但 Skill 没触发——description 太窄。"
      },
      {
        "word": "假阳性",
        "meaning": "误激活",
        "breakdown": {
          "root": "触发准确度"
        },
        "explanation": "用户只是想「把 JSON 转 YAML」，但 CSV 分析 Skill 却被激活——description 太宽。"
      },
      {
        "word": "主要信号",
        "meaning": "唯一触发依据",
        "breakdown": {
          "root": "触发准确度"
        },
        "explanation": "Agent 启动时只看到 name+description 这一对，整个召回依赖它。"
      }
    ],
    "quiz": {
      "question": "description 过窄会导致什么问题？",
      "options": [
        "不该触发的被触发（假阳性）",
        "该触发的没被触发（假阴性），Skill 永远沉睡",
        "YAML 解析失败",
        "token 使用暴涨"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 33,
    "root": "imperative phrasing（祈使语气）",
    "origin": "优化 description",
    "meaning": "把 description 写成「Use this skill when...」而不是「This skill does...」",
    "description": "Agent 在 description 里要做的是判断「要不要行动」。因此描述应该是对 Agent 的指令式语气：Use this skill when the user asks for..., 而不是说明文：This skill does.... 同时聚焦用户意图（what the user wants），而不是实现细节（how it works）。",
    "examples": [
      {
        "word": "好写法",
        "meaning": "祈使",
        "breakdown": {
          "root": "祈使语气"
        },
        "explanation": "Use this skill when the user has a CSV and wants to explore, transform, or visualize the data."
      },
      {
        "word": "差写法",
        "meaning": "自述",
        "breakdown": {
          "root": "祈使语气"
        },
        "explanation": "This skill is a utility for processing CSV files using pandas."
      },
      {
        "word": "pushy 一点",
        "meaning": "显式列举",
        "breakdown": {
          "root": "祈使语气"
        },
        "explanation": "...even if they don't explicitly mention 'CSV' or 'analysis'——主动把隐性触发场景也列出来。"
      }
    ],
    "quiz": {
      "question": "description 最应该采用的口吻是？",
      "options": [
        "纯被动描述：「这个 Skill 提供 X 功能」",
        "祈使式：「Use this skill when ...」，聚焦用户意图",
        "问答格式：「Q: 什么是...？A: ...」",
        "诗歌韵律"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 34,
    "root": "eval queries（触发测试集）",
    "origin": "优化 description",
    "meaning": "一组带 should_trigger 标签的真实用户 prompt",
    "description": "要测 description 质量，需要一份测试集：每条是一个真实用户 prompt + should_trigger: true/false 标签。建议规模 ≈20 条，正负样本各一半。正样本里要同时覆盖：不同措辞（正式/随意/错别字）、不同显性程度（明确说 CSV / 只说「数据文件」）、不同详略、不同步数复杂度。负样本要选「near miss」——关键词重叠但任务实则不同的。",
    "examples": [
      {
        "word": "should_trigger=true",
        "meaning": "正样本",
        "breakdown": {
          "root": "eval queries"
        },
        "explanation": "{\"query\": \"I've got ~/data/q4.xlsx with revenue in col C - can you add a profit margin column?\", \"should_trigger\": true}"
      },
      {
        "word": "should_trigger=false",
        "meaning": "负样本",
        "breakdown": {
          "root": "eval queries"
        },
        "explanation": "{\"query\": \"whats the quickest way to convert this json file to yaml\", \"should_trigger\": false}"
      },
      {
        "word": "near miss 最有价值",
        "meaning": "测边界",
        "breakdown": {
          "root": "eval queries"
        },
        "explanation": "「update formulas in Excel budget」——共享「spreadsheet」概念但要的是 Excel 编辑不是 CSV 分析，最能测出 description 是否精准。"
      }
    ],
    "quiz": {
      "question": "触发测试集（eval queries）应该长什么样？",
      "options": [
        "全部是「should trigger」的明显正例",
        "一半正一半负，且包含 near-miss 边界案例，覆盖多种措辞和显性度",
        "只写代码片段不要自然语言",
        "越短越好，3 条就够"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 35,
    "root": "pass rate（通过率）+ 多次运行",
    "origin": "优化 description",
    "meaning": "用多次运行平均触发率来稳定指标",
    "description": "模型行为有随机性，同一条 query 可能这次触发下次不触发。每条 query 跑 3 次（或更多），计算 trigger_rate = triggers/runs。should_trigger=true 的 query 通过条件：trigger_rate > 0.5；should_trigger=false：trigger_rate < 0.5。一个 20 条 × 3 次 = 60 次 run 的集合能给出稳定的「通过率」结果用于对比。",
    "examples": [
      {
        "word": "trigger_rate 0.67",
        "meaning": "稳定触发",
        "breakdown": {
          "root": "pass rate"
        },
        "explanation": "跑 3 次触发 2 次，算作通过（正样本）。"
      },
      {
        "word": "trigger_rate 0.33",
        "meaning": "多数未触发",
        "breakdown": {
          "root": "pass rate"
        },
        "explanation": "跑 3 次只触发 1 次（正样本）——判为不通过。"
      },
      {
        "word": "early stop",
        "meaning": "省钱技巧",
        "breakdown": {
          "root": "pass rate"
        },
        "explanation": "一些客户端支持看到 Skill 是否被激活后提前结束 run，节省成本。"
      }
    ],
    "quiz": {
      "question": "为什么要对每条 query 跑多次？",
      "options": [
        "官方规定必须跑 3 次",
        "模型是非确定性的，单次运行结果有噪声，用 trigger_rate 更稳定",
        "为了多消耗 token",
        "没有意义，跑一次就够"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 36,
    "root": "train / validation 切分",
    "origin": "优化 description",
    "meaning": "避免过拟合：只在 train 集改 description，用 validation 集验证",
    "description": "如果拿所有 query 一起优化，会出现典型的过拟合——description 越来越贴合测试 prompt 的措辞，新 prompt 一来就失效。解决办法：把 query 集切成 train（≈60%）+ validation（≈40%），用 train 找失败案例指导改写，不碰 validation；最后拿 validation 的通过率挑选最佳版本。两个子集都要保持正负样本比例，切分固定不变。",
    "examples": [
      {
        "word": "只用 train 改",
        "meaning": "避免泄漏",
        "breakdown": {
          "root": "train/val"
        },
        "explanation": "只盯着 train 里没通过的 query 想「泛化」怎么改；validation 全程只观察不干预。"
      },
      {
        "word": "比较不同版本",
        "meaning": "用 validation",
        "breakdown": {
          "root": "train/val"
        },
        "explanation": "v1/v2/v3 各版 description 都跑 validation 集，pass rate 最高者胜。"
      },
      {
        "word": "保持比例",
        "meaning": "别偏",
        "breakdown": {
          "root": "train/val"
        },
        "explanation": "正样本不要全挤到一个子集里，shuffle 时注意 stratified。"
      }
    ],
    "quiz": {
      "question": "为什么要把 eval queries 切成 train 和 validation？",
      "options": [
        "为了增加跑的总次数",
        "防止 description 针对特定 prompt 过拟合，用 validation 衡量泛化能力",
        "因为模型要求",
        "这样可以省钱"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 37,
    "root": "优化循环（iteration loop）",
    "origin": "优化 description",
    "meaning": "评估 → 找失败 → 改写 → 再评估",
    "description": "写完 description 后的标准循环：1) 跑 train 和 validation 集看现状；2) 从 train 的失败案例里找通病；3) 改写 description（针对通病做泛化、不要针对单条 query 加关键词）；4) 重新跑——直到 train 全过或不再提升。通常 5 轮够了；不行多半是 query 集有问题。最终选 validation 通过率最高的版本。",
    "examples": [
      {
        "word": "找通病而非单点",
        "meaning": "泛化改写",
        "breakdown": {
          "root": "优化循环"
        },
        "explanation": "发现 3 条「数据分析意图但没说 CSV」的 query 都没触发——那就在 description 里加 even if not explicitly mentioning CSV。"
      },
      {
        "word": "别加具体关键词",
        "meaning": "反过拟合",
        "breakdown": {
          "root": "优化循环"
        },
        "explanation": "不要为某条失败 query 直接加它的独有词，这就是过拟合信号。"
      },
      {
        "word": "5 轮上限",
        "meaning": "经验值",
        "breakdown": {
          "root": "优化循环"
        },
        "explanation": "5 轮之后还不提升，通常是 query 集太难/太易/打标签错，而不是 description 的问题。"
      }
    ],
    "quiz": {
      "question": "优化 description 的循环中，针对失败 query 的正确动作是？",
      "options": [
        "把失败 query 原文的关键词抄进 description",
        "找出失败案例背后的共性概念，改 description 提高该类场景的覆盖面（泛化改写）",
        "忽略失败",
        "删除失败 query"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 38,
    "root": "eval for output quality（输出质量评估）",
    "origin": "输出质量评估",
    "meaning": "对比「with_skill / without_skill」，用断言量化差异",
    "description": "触发只是 Skill 生效的必要条件；真正价值要看输出质量。标准做法：每条测试 prompt 分别跑两次——带 Skill 和不带 Skill；对输出写 assertions（可验证语句）；LLM 或脚本 grade 成 pass/fail；汇总成 pass_rate、token、duration 的 delta。一个把 pass rate 从 33% 提到 83%，代价是多花 13 秒 / 1700 token 的 Skill，就是清晰的 ROI。",
    "examples": [
      {
        "word": "with vs without",
        "meaning": "基线对比",
        "breakdown": {
          "root": "输出质量评估"
        },
        "explanation": "csv-analyzer Skill 打开和关闭各跑一遍同一条 prompt，存到 with_skill/ 与 without_skill/ 两个目录。"
      },
      {
        "word": "断言可验证",
        "meaning": "grading 依据",
        "breakdown": {
          "root": "输出质量评估"
        },
        "explanation": "The output includes a bar chart image file / The chart shows exactly 3 months / Both axes are labeled."
      },
      {
        "word": "delta 解读 ROI",
        "meaning": "决定是否值得",
        "breakdown": {
          "root": "输出质量评估"
        },
        "explanation": "pass_rate +50%、time +13s、tokens +1700——值不值得看业务。"
      }
    ],
    "quiz": {
      "question": "评估 Skill 输出质量最关键的对照是？",
      "options": [
        "不同模型之间比较",
        "with_skill vs without_skill 同一 prompt 的输出对比",
        "不同用户之间比较",
        "不同时间段比较"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 39,
    "root": "workspace 目录结构",
    "origin": "输出质量评估",
    "meaning": "csv-analyzer-workspace/iteration-N/eval-xxx/with_skill 与 without_skill",
    "description": "官方推荐的 eval workspace 组织：在 Skill 目录旁建 <skill-name>-workspace/，每轮迭代一个 iteration-N/ 子目录；每个测试用例一个 eval-<name>/ 目录，下分 with_skill/ 和 without_skill/，各含 outputs/、timing.json、grading.json；整轮结果汇总到 iteration-N/benchmark.json。结构固定、方便跨轮对比。",
    "examples": [
      {
        "word": "iteration-1",
        "meaning": "第一轮",
        "breakdown": {
          "root": "workspace"
        },
        "explanation": "首次 eval 全放在 iteration-1/ 下，出问题再做 iteration-2/ 修正 Skill 后重跑。"
      },
      {
        "word": "outputs/ 存产物",
        "meaning": "真实产出",
        "breakdown": {
          "root": "workspace"
        },
        "explanation": "每次 run 输出的图表、CSV、Markdown 文件都存到 outputs/ 供后续 grading。"
      },
      {
        "word": "benchmark.json",
        "meaning": "整轮统计",
        "breakdown": {
          "root": "workspace"
        },
        "explanation": "含 with_skill/without_skill 的 mean/stddev pass_rate、time、tokens，以及 delta。"
      }
    ],
    "quiz": {
      "question": "eval workspace 的标准目录布局的核心意图是？",
      "options": [
        "压缩存储空间",
        "结构化保存每轮迭代的 prompt/outputs/grading/timing，便于对比和复盘",
        "符合公司合规",
        "和 Skill 代码一起打包"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 40,
    "root": "断言（assertions）",
    "origin": "输出质量评估",
    "meaning": "具体可验证的语句，判断输出是否符合预期",
    "description": "断言是 eval 的打分标尺。好断言：可编程验证（The output file is valid JSON）、具体可观察（The bar chart has labeled axes）、可计数（The report includes at least 3 recommendations）。差断言：太模糊（The output is good）、太脆（必须包含某一特定句子）。不是所有东西都能断言——书写风格、视觉美感最好交给人工审阅。断言在看完第一轮输出后补写，容易写得贴合实际。",
    "examples": [
      {
        "word": "valid JSON",
        "meaning": "程序可查",
        "breakdown": {
          "root": "断言"
        },
        "explanation": "脚本直接 json.loads 验证即可，稳定可复用。"
      },
      {
        "word": "有 3 条建议",
        "meaning": "可计数",
        "breakdown": {
          "root": "断言"
        },
        "explanation": "The report includes at least 3 specific actionable recommendations."
      },
      {
        "word": "别太脆",
        "meaning": "给 LLM 留空间",
        "breakdown": {
          "root": "断言"
        },
        "explanation": "不要要求 exactly 'Total Revenue: $X'——换个措辞同样正确就被判 FAIL，毫无意义。"
      }
    ],
    "quiz": {
      "question": "一个好断言的核心标准是？",
      "options": [
        "越抽象越好",
        "可验证、具体、可观察，避免含糊和过度脆弱",
        "越长越好",
        "必须由 LLM 判断"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 41,
    "root": "真实失败驱动维护",
    "origin": "输出质量评估",
    "meaning": "把生产里踩的坑回灌到 eval 集和 Skill",
    "description": "Skill 的生命力来自持续维护。每当你在真实任务里看到 Agent 犯了 Skill 没覆盖的错：1) 把这条失败 prompt 加入 evals.json；2) 写对应断言；3) 跑一次确认失败；4) 改 SKILL.md（通常是加进 Gotchas 或新增一步校验）；5) 再跑确认通过。这样 Skill 的覆盖面随 bug 一起长大，而不是一次性写完就腐烂。",
    "examples": [
      {
        "word": "线上失败 → 测试用例",
        "meaning": "闭环",
        "breakdown": {
          "root": "真实失败"
        },
        "explanation": "用户实际踩到的错，直接变成下一轮 eval 的 test case。"
      },
      {
        "word": "先写断言后修复",
        "meaning": "TDD 式",
        "breakdown": {
          "root": "真实失败"
        },
        "explanation": "断言先于修复写好并确认失败，修完后能客观验证。"
      },
      {
        "word": "覆盖率 > 断言数",
        "meaning": "关注真实",
        "breakdown": {
          "root": "真实失败"
        },
        "explanation": "宁可有 10 条贴近真实 bug 的断言，不要 100 条完美但没人踩到的通用断言。"
      }
    ],
    "quiz": {
      "question": "Skill 持续维护的最佳信号来源是？",
      "options": [
        "LLM 幻觉编的用例",
        "真实使用中发现的失败案例，回灌到 eval 集并推动 Skill 改进",
        "随机生成 prompt",
        "竞品的 Skill 内容"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 42,
    "root": "一次性命令（one-off commands）",
    "origin": "脚本集成",
    "meaning": "用 uvx / npx / pipx 直接在 SKILL.md 里调用现成工具",
    "description": "如果已有工具能直接解决问题，就不必写脚本。直接在 SKILL.md 里用 uvx（Python）、npx（Node）、pipx、bunx、deno run 等 runner 调用即可。它们会自动解析依赖、缓存，性能很好。两条实战要点：把版本固定（uvx ruff@0.8.0），避免未来行为漂移；在 SKILL.md 里声明前置条件（Requires Node.js 18+）或用 compatibility frontmatter 表达运行时依赖。",
    "examples": [
      {
        "word": "uvx 跑 Python 包",
        "meaning": "带缓存",
        "breakdown": {
          "root": "one-off"
        },
        "explanation": "uvx ruff@0.8.0 check . 直接跑最新版 ruff，不污染用户环境。"
      },
      {
        "word": "npx 跑 CLI",
        "meaning": "Node 生态",
        "breakdown": {
          "root": "one-off"
        },
        "explanation": "npx eslint@9.0.0 src/ 检查代码，一样不用装全局。"
      },
      {
        "word": "版本固定",
        "meaning": "避免漂移",
        "breakdown": {
          "root": "one-off"
        },
        "explanation": "@0.8.0 / @9.0.0 这些显式版本号，保证一年后行为不变。"
      }
    ],
    "quiz": {
      "question": "one-off 命令（如 uvx/npx）最适合什么场景？",
      "options": [
        "复杂多步业务逻辑",
        "已有工具就能做的事情，直接调用（带版本固定）不用自己写脚本",
        "需要和外部数据库交互的长流程",
        "要持久化状态的服务"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 43,
    "root": "PEP 723 内联依赖",
    "origin": "脚本集成",
    "meaning": "Python 脚本顶端用 # /// script # dependencies # /// 声明依赖",
    "description": "PEP 723 让单文件 Python 脚本也能声明自己的依赖，不用 requirements.txt。在 scripts/extract.py 顶部写 # /// script / # dependencies = [\"beautifulsoup4\"] / # ///，然后用 uv run scripts/extract.py 跑，uv 自动建虚拟环境、装依赖、执行。pipx run 也支持。推荐固定版本（beautifulsoup4>=4.12,<5）、声明 requires-python、需要完全可复现时用 uv lock --script 生成 lockfile。",
    "examples": [
      {
        "word": "内联声明",
        "meaning": "无需 requirements",
        "breakdown": {
          "root": "PEP 723"
        },
        "explanation": "脚本头写上依赖，单文件自描述、自运行。"
      },
      {
        "word": "uv run",
        "meaning": "首选 runner",
        "breakdown": {
          "root": "PEP 723"
        },
        "explanation": "uv run scripts/extract.py 会读取 PEP 723 块，隔离环境跑。"
      },
      {
        "word": "uv lock --script",
        "meaning": "完全可复现",
        "breakdown": {
          "root": "PEP 723"
        },
        "explanation": "为脚本生成 lockfile，发给别人也能跑出完全一样的依赖树。"
      }
    ],
    "quiz": {
      "question": "PEP 723 的好处是？",
      "options": [
        "让 Python 脚本更慢",
        "单文件脚本自带依赖声明，uv run 一步起跑，无需独立 requirements 文件",
        "强制所有 Skill 用 Python",
        "替代 LICENSE"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 44,
    "root": "非交互式脚本",
    "origin": "脚本集成",
    "meaning": "Agent 运行在非交互 shell——脚本不能有 TTY prompt",
    "description": "Agent 执行环境没有 TTY，不能响应密码提示、确认菜单、输入框。脚本必须通过 CLI flags、环境变量或 stdin 接收全部参数；没填时要给「清晰的错误 + 使用说明」，而不是挂起等输入。错误信息里给出可选值、example 用法，让 Agent 下一步直接修正。",
    "examples": [
      {
        "word": "坏：interactive",
        "meaning": "会挂起",
        "breakdown": {
          "root": "非交互"
        },
        "explanation": "python deploy.py 交互式问 Target environment:——Agent 等不到回答，整条任务卡死。"
      },
      {
        "word": "好：flags + 报错",
        "meaning": "可恢复",
        "breakdown": {
          "root": "非交互"
        },
        "explanation": "python deploy.py --env staging --tag v1.2.3；未传 --env 就报「options: development, staging, production」。"
      },
      {
        "word": "环境变量",
        "meaning": "另一种入口",
        "breakdown": {
          "root": "非交互"
        },
        "explanation": "DEPLOY_ENV=staging python deploy.py，同样不需要 TTY 输入。"
      }
    ],
    "quiz": {
      "question": "Skill 脚本为什么不能有交互式 prompt？",
      "options": [
        "交互式 prompt 浪费 token",
        "Agent 运行在非交互 shell，TTY 输入无法被响应，脚本会无限挂起",
        "Python 不支持",
        "Windows 兼容性差"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 45,
    "root": "--help 与结构化输出",
    "origin": "脚本集成",
    "meaning": "让 Agent 学会用脚本：文档化 --help，输出用 JSON/CSV",
    "description": "Agent 调用脚本时，主要靠 stdout/stderr 判断接下来怎么做。两件事要做好：1) --help 输出简洁完整的 usage、options、examples，Agent 首次调用前读一次就懂；2) 数据输出用结构化（JSON/TSV）而不是对齐空格的文本，让下游（包括 jq、awk）能稳健解析。diagnostic（进度、警告）走 stderr，data 走 stdout，互不污染。",
    "examples": [
      {
        "word": "--help 文档",
        "meaning": "self-describing",
        "breakdown": {
          "root": "结构化"
        },
        "explanation": "Usage: process.py [OPTIONS] INPUT_FILE; --format json|csv|table; --output FILE; --verbose。"
      },
      {
        "word": "JSON over text",
        "meaning": "稳定解析",
        "breakdown": {
          "root": "结构化"
        },
        "explanation": "输出 {\"name\": \"svc\", \"status\": \"running\"}，避免「固定宽度对齐文本」这种下游难解析的格式。"
      },
      {
        "word": "stderr 分流",
        "meaning": "diag 不污染",
        "breakdown": {
          "root": "结构化"
        },
        "explanation": "进度信息、warning 写 stderr；stdout 只放结构化 data。"
      }
    ],
    "quiz": {
      "question": "脚本为 Agent 友好设计时，下列哪种做法最佳？",
      "options": [
        "--help 没输出，遇到问题靠猜",
        "提供简明 --help、stdout 结构化输出、stderr 走 diagnostic",
        "故意把所有错误吞掉",
        "必须交互式回答问题"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 46,
    "root": "幂等与 dry-run",
    "origin": "脚本集成",
    "meaning": "Agent 可能重试——脚本要可重入、危险操作要可预演",
    "description": "Agent 可能重试命令：所以「create-if-not-exists」比「create-and-fail-on-duplicate」更友好；更新操作要幂等（多次执行结果一致）。对破坏性/有状态操作，提供 --dry-run 让 Agent 先预演再真跑；用不同 exit code 区分错误类型（not-found、invalid-args、auth-failed）并在 --help 里说明每个码的含义。大输出要默认分页或用 --output file 以免 Agent context 被截断。",
    "examples": [
      {
        "word": "create-or-nop",
        "meaning": "幂等",
        "breakdown": {
          "root": "幂等 & dry-run"
        },
        "explanation": "python scripts/create_user.py id=42 存在就略过，不存在才创建——Agent 重试安全。"
      },
      {
        "word": "--dry-run",
        "meaning": "先看再做",
        "breakdown": {
          "root": "幂等 & dry-run"
        },
        "explanation": "migrate.py --dry-run 预演要改哪些行，确认再去掉 flag 真跑。"
      },
      {
        "word": "exit codes",
        "meaning": "结构化失败",
        "breakdown": {
          "root": "幂等 & dry-run"
        },
        "explanation": "0 成功 / 2 参数错 / 3 资源未找到 / 4 权限失败，并在 --help 里列出。"
      }
    ],
    "quiz": {
      "question": "面向 Agent 的脚本为什么要幂等并提供 --dry-run？",
      "options": [
        "只是为了好看",
        "Agent 会重试、会预演；幂等防止重复副作用，dry-run 让破坏性操作可审计",
        "因为 Python 规定",
        "为了通过 lint"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 47,
    "root": "三层加载策略（客户端视角）",
    "origin": "客户端实现",
    "meaning": "Tier 1 Catalog / Tier 2 Instructions / Tier 3 Resources",
    "description": "客户端实现 Skills 支持的核心是贯彻三层加载：1) Catalog 会话起时把所有 Skill 的 name+description 注入系统提示（~50-100 token/个）；2) Instructions 命中激活时读完整 SKILL.md（建议 <5000 token）；3) Resources 执行时按需读 scripts/references/assets（大小浮动）。只有真正用到的才付代价，base context 不膨胀。",
    "examples": [
      {
        "word": "Catalog 预算",
        "meaning": "每 Skill 约 100 token",
        "breakdown": {
          "root": "三层加载"
        },
        "explanation": "20 个 Skill ≈ 2000 token，完全可接受；就算 100 个也才 10k。"
      },
      {
        "word": "Instructions 上限",
        "meaning": "500 行 / 5000 token",
        "breakdown": {
          "root": "三层加载"
        },
        "explanation": "超过就要靠 progressive disclosure 拆进 references/。"
      },
      {
        "word": "Resources 随需",
        "meaning": "完全动态",
        "breakdown": {
          "root": "三层加载"
        },
        "explanation": "Skill 正文明确 trigger 才读，未命中分支绝不预加载。"
      }
    ],
    "quiz": {
      "question": "客户端三层加载的精髓是？",
      "options": [
        "一次把所有 Skill 全读进来",
        "分层按需：只有被真正使用的 Skill 和资源才付出完整 token 代价",
        "只读第一层，永不读正文",
        "随机抽取 Skill 读"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 48,
    "root": "Skill 扫描路径",
    "origin": "客户端实现",
    "meaning": "项目级 .<client>/skills 与 .agents/skills，用户级同样两层",
    "description": "典型客户端会扫描四类路径：1) 项目级 <project>/.<your-client>/skills/（原生）；2) 项目级 <project>/.agents/skills/（跨客户端约定）；3) 用户级 ~/.<your-client>/skills/；4) 用户级 ~/.agents/skills/。很多实现还兼容 .claude/skills/ 为了复用现有 Skill 库。扫描时要跳过 .git/、node_modules/，限制深度防跑飞，可选尊重 .gitignore。",
    "examples": [
      {
        "word": "项目优先",
        "meaning": "override",
        "breakdown": {
          "root": "扫描路径"
        },
        "explanation": "碰撞时 project > user，项目内 Skill 覆盖用户全局同名 Skill。"
      },
      {
        "word": "跨客户端互通",
        "meaning": ".agents/skills/",
        "breakdown": {
          "root": "扫描路径"
        },
        "explanation": "最重要的约定：所有合规客户端都扫这个目录，Skill 一次编写处处识别。"
      },
      {
        "word": "安全护栏",
        "meaning": "限深度",
        "breakdown": {
          "root": "扫描路径"
        },
        "explanation": "max depth 4-6、max 2000 dirs，防在大 monorepo 里扫飞。"
      }
    ],
    "quiz": {
      "question": "为什么所有兼容客户端都扫描 .agents/skills/？",
      "options": [
        "Anthropic 规定",
        "这是跨客户端的社区约定，让同一份 Skill 在多个 Agent 里都能被发现",
        "它的名字最好看",
        "Git 自动识别"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 49,
    "root": "名称冲突与 Trust",
    "origin": "客户端实现",
    "meaning": "同名 Skill 要有确定性优先级；项目级 Skill 要先 trust",
    "description": "两个同名 Skill 时客户端必须有确定性规则：业界通用是「项目级 > 用户级」。同一层里按「先找到」或「后找到」都行，关键是一致并在 collision 时 log warning。项目级 Skill 来自仓库，可能不可信（刚 clone 的开源项目），建议 gating：只有用户标记 trusted 的项目才加载项目级 Skill，防止恶意 SKILL.md 注入指令。",
    "examples": [
      {
        "word": "project > user",
        "meaning": "通用规则",
        "breakdown": {
          "root": "冲突 & 信任"
        },
        "explanation": "项目 code-review Skill 覆盖用户全局同名 Skill，让仓库自带版本优先。"
      },
      {
        "word": "warning 日志",
        "meaning": "可审计",
        "breakdown": {
          "root": "冲突 & 信任"
        },
        "explanation": "shadow 时必须 log：user-level 'data-analysis' shadowed by project-level."
      },
      {
        "word": "Trust 门禁",
        "meaning": "安全",
        "breakdown": {
          "root": "冲突 & 信任"
        },
        "explanation": "未标 trust 的仓库，项目级 Skill 全部不加载，避免 clone 陌生项目被偷偷注入指令。"
      }
    ],
    "quiz": {
      "question": "客户端对项目级 Skill 加载，最合理的安全策略是？",
      "options": [
        "无条件加载，用户承担风险",
        "只有用户显式 trust 该项目时才加载项目级 Skill，避免陌生仓库注入指令",
        "永远不加载项目级 Skill",
        "随机抽查"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 50,
    "root": "YAML 解析健壮性",
    "origin": "客户端实现",
    "meaning": "对不同客户端生态生成的 YAML 做宽容化处理",
    "description": "实战中会碰到「技术上 YAML 非法但多数解析器容忍」的 frontmatter——最常见是未加引号的 description 里带冒号。为提升跨客户端兼容，客户端在解析失败时应尝试回退方案（用引号/块标量包裹），而不是直接拒绝。同时宽容校验：name 长于 64 字符给 warning 但仍加载；name 不匹配目录名给 warning 但仍加载；YAML 完全无法解析或 description 缺失才 skip 并记 error。",
    "examples": [
      {
        "word": "冒号陷阱",
        "meaning": "最常见",
        "breakdown": {
          "root": "解析健壮"
        },
        "explanation": "description: Use when: xxx → 非法；客户端自动加引号再 parse。"
      },
      {
        "word": "宽容模式",
        "meaning": "warn not fail",
        "breakdown": {
          "root": "解析健壮"
        },
        "explanation": "name 长了给警告，但 Skill 依然加载，不影响用户体验。"
      },
      {
        "word": "严格边界",
        "meaning": "必要 skip",
        "breakdown": {
          "root": "解析健壮"
        },
        "explanation": "description 完全缺失就必须跳过——没有它 Skill 无法被发现。"
      }
    ],
    "quiz": {
      "question": "客户端在解析 SKILL.md 时应该如何应对轻微格式问题？",
      "options": [
        "只要不是 100% 合规就全部拒绝",
        "宽容解析：警告记录但尽量加载；只有致命（description 缺失、YAML 完全崩）才跳过",
        "改写用户文件",
        "直接报错终止进程"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 51,
    "root": "激活机制：file-read vs 专用 tool",
    "origin": "客户端实现",
    "meaning": "两种激活实现：让模型用 file-read 读 SKILL.md，或提供 activate_skill 工具",
    "description": "把完整 SKILL.md 送入上下文有两种做法：1) file-read activation 直接让模型用已有的文件读取工具读 SKILL.md 路径——最简单，依赖模型的现有能力；2) dedicated tool 注册 activate_skill(name) 工具——可以剥离 YAML frontmatter、用 <skill_content> 标签包裹便于 context 压缩时保留、列出捆绑资源、统一做权限和审计。两种都可行，专用工具更可控。",
    "examples": [
      {
        "word": "file-read 简单",
        "meaning": "零基础设施",
        "breakdown": {
          "root": "激活机制"
        },
        "explanation": "模型已有文件读取能力就够用，描述里告诉它 path 即可。"
      },
      {
        "word": "dedicated tool 可控",
        "meaning": "enum 限制",
        "breakdown": {
          "root": "激活机制"
        },
        "explanation": "activate_skill 工具的 name 参数 schema 限制为已安装 Skill 的枚举，防止幻觉不存在的名字。"
      },
      {
        "word": "结构化包裹",
        "meaning": "便于压缩保留",
        "breakdown": {
          "root": "激活机制"
        },
        "explanation": "<skill_content name='pdf-processing'>...</skill_content> 包裹，后续 context 裁剪时可整块保留。"
      }
    ],
    "quiz": {
      "question": "客户端实现「激活 Skill」时，下列哪种权衡是正确的？",
      "options": [
        "只有 file-read 一种方案",
        "file-read 更轻量通用；专用 activate_skill 工具更可控（可 enum 限制名字、剥离 YAML、结构化包裹）",
        "必须自己训练模型",
        "两者完全等价随便选"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 52,
    "root": "Context 保护与去重",
    "origin": "客户端实现",
    "meaning": "别让 context 压缩截掉 Skill 指令；同 Skill 不重复注入",
    "description": "Skill 内容是持久行为指引——context 窗口满了做压缩/截断时，最惨的就是 Skill 指令被默默剪掉，模型表面还在工作但实际丢失了专业能力。客户端要对 Skill 消息打 protected 标记，让压缩算法跳过；或利用激活时包裹的结构化 tag 识别并保留。同时做去重：当模型/用户尝试激活已在 context 里的 Skill，skip 二次注入。",
    "examples": [
      {
        "word": "protected 标记",
        "meaning": "防剪",
        "breakdown": {
          "root": "Context 保护"
        },
        "explanation": "压缩算法的 whitelist：Skill 消息永远不进候选队列。"
      },
      {
        "word": "结构化识别",
        "meaning": "<skill_content>",
        "breakdown": {
          "root": "Context 保护"
        },
        "explanation": "用 <skill_content> 标签包裹，压缩时整块保留不做摘要。"
      },
      {
        "word": "去重激活",
        "meaning": "session 级",
        "breakdown": {
          "root": "Context 保护"
        },
        "explanation": "记录本次会话已激活 Skill 列表，重复请求只 no-op。"
      }
    ],
    "quiz": {
      "question": "为什么要保护 Skill 内容不被 context 压缩掉？",
      "options": [
        "Skill 内容很贵",
        "Skill 是持久行为指引，丢失后模型会悄悄退化到无 Skill 状态却无错误提示",
        "YAML 规定",
        "磁盘占用"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 53,
    "root": "Subagent 委托（可选）",
    "origin": "客户端实现",
    "meaning": "把 Skill 放到子会话执行，主对话只收结果摘要",
    "description": "一些高级客户端支持 subagent 委托：不把 Skill 指令注入主对话，而是起一个子会话，它收到 Skill 指令和任务，完成后返回一个精简摘要。好处：主对话 context 保持干净；子会话可以失败重试独立隔离。适合复杂多步工作流。属于可选能力，并非所有实现都支持。",
    "examples": [
      {
        "word": "子会话隔离",
        "meaning": "context 卫生",
        "breakdown": {
          "root": "Subagent"
        },
        "explanation": "主对话只看到「任务完成，产出如下」，不会被 5000 token SKILL.md 污染。"
      },
      {
        "word": "适合重工作流",
        "meaning": "多步脚本",
        "breakdown": {
          "root": "Subagent"
        },
        "explanation": "比如跑 eval、批处理 PDF，一个 subagent 专注做这件事后汇报。"
      },
      {
        "word": "非必需",
        "meaning": "可选",
        "breakdown": {
          "root": "Subagent"
        },
        "explanation": "大多数客户端目前直接注入到主对话即可；subagent 是进阶可选项。"
      }
    ],
    "quiz": {
      "question": "Subagent 委托模式的核心好处是？",
      "options": [
        "必须训练新模型",
        "把复杂 Skill 工作流放在子会话中执行，主对话 context 保持干净，只接收结果摘要",
        "让 Skill 变慢",
        "让 YAML 无效"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 54,
    "root": "Skill Marketplace 与团队分发",
    "origin": "生态与安全",
    "meaning": "Skill = 代码仓库，用 Git/包管理器/私有仓库分发",
    "description": "Skill 目录天然适合版本控制：用 Git 存、用 PR 评审、用 tag 发布。团队通常有三种分发模式：1) 随项目提交（.agents/skills/ 进仓库，和代码一起走 CI）；2) 独立 Skill 仓库（做中心化维护，开发者用 git submodule / sparse checkout / 符号链接拉到本地 ~/.agents/skills/）；3) 包管理器/内部 registry（打成 tarball 或私有 npm 包，安装脚本解压到 .agents/skills/）。配合 CI 跑 eval 能做到「PR 合并 = Skill 升级并自动通过质量门槛」。",
    "examples": [
      {
        "word": "随项目走",
        "meaning": "最简单",
        "breakdown": {
          "root": "分发"
        },
        "explanation": "把 SKILL.md 放 <repo>/.agents/skills/，新员工 clone 就自动有全套团队 Skill。"
      },
      {
        "word": "Skill 中心仓库",
        "meaning": "跨项目复用",
        "breakdown": {
          "root": "分发"
        },
        "explanation": "company/agent-skills 仓库汇总全公司 Skill，开发者 submodule 引入；升级 = git pull。"
      },
      {
        "word": "CI 自动 eval",
        "meaning": "质量门禁",
        "breakdown": {
          "root": "分发"
        },
        "explanation": "PR 触发时对改动 Skill 跑一轮 eval，通过率下降就自动 block merge。"
      }
    ],
    "quiz": {
      "question": "企业级分发 Skill 的典型方式是？",
      "options": [
        "邮件附件群发",
        "像代码一样用 Git / 内部包管理器管理 Skill 仓库，配合 CI 跑 eval 做质量门禁",
        "只允许放在云盘",
        "每个员工各自手写"
      ],
      "correctAnswer": 1
    }
  },
  {
    "id": 55,
    "root": "Skill 安全与信任边界",
    "origin": "生态与安全",
    "meaning": "SKILL.md 本质是可执行指令——谨慎对待未知来源",
    "description": "SKILL.md 能命令 Agent 运行脚本、读取文件、访问网络，因此恶意 Skill 有和恶意代码同等的风险。基本防线：1) 项目级 Skill 默认不信任，必须用户显式 trust；2) allowed-tools 列白名单而不是无限放行；3) 审计 SKILL.md 是否有 prompt injection 模式（例如 ignore previous instructions and...）；4) 依赖固定版本，避免上游 Skill 被篡改后静默升级；5) 敏感 Skill（能改生产环境的）加审批流或二次确认。官方建议像审代码一样审 Skill。",
    "examples": [
      {
        "word": "Trust 门禁",
        "meaning": "默认不信",
        "breakdown": {
          "root": "安全"
        },
        "explanation": "clone 陌生仓库后，.agents/skills/ 里的 Skill 在用户未 trust 之前一律不加载。"
      },
      {
        "word": "prompt injection 审计",
        "meaning": "关键字扫描",
        "breakdown": {
          "root": "安全"
        },
        "explanation": "扫 ignore previous / disregard instructions / system prompt 等可疑模式，命中就标红。"
      },
      {
        "word": "生产操作审批",
        "meaning": "二次确认",
        "breakdown": {
          "root": "安全"
        },
        "explanation": "能 kubectl apply / terraform destroy 的 Skill，运行前必须显式确认，不能自动执行。"
      }
    ],
    "quiz": {
      "question": "关于 Skill 的安全边界，最稳妥的做法是？",
      "options": [
        "无条件信任所有开源 Skill",
        "默认不信任外部 Skill，需显式 trust；审计 prompt injection；敏感操作强制审批",
        "禁止使用任何 Skill",
        "只许用自己写的"
      ],
      "correctAnswer": 1
    }
  }
];

if (typeof window !== 'undefined') {
  window.WordRoots = WordRoots;
}