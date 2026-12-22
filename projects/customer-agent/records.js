// 本机合成会话的白名单导出，由 export_demo.py 生成。
const RECORDS = {
  "scenes": [
    {
      "question": "B5 双面 100P 的本子大概有多厚？",
      "reply": "B5 双面 100P 的本子未经实测，经验估计厚度约 1.25 厘米。",
      "intent": "product_question",
      "proposed": "product_question",
      "retrieval": "vector",
      "elapsed": 1364,
      "verified": true,
      "nodes": [
        {
          "key": "sanitize",
          "title": "接收顾客消息",
          "note": "消息已通过输入检查",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "合成顾客",
              "A001"
            ],
            [
              "平台",
              "淘宝"
            ],
            [
              "上文补充",
              "未补入历史指令"
            ]
          ]
        },
        {
          "key": "classify",
          "title": "识别咨询意图",
          "note": "商品咨询 · 纸品厚度",
          "status": "done",
          "pin": false,
          "ms": 209,
          "rows": [
            [
              "初判",
              "商品咨询"
            ],
            [
              "采用",
              "商品咨询 · 纸品厚度"
            ]
          ]
        },
        {
          "key": "retrieve",
          "title": "检索商品知识库",
          "note": "命中 1 条资料",
          "status": "done",
          "pin": true,
          "ms": 365,
          "rows": [
            [
              "资料来源",
              "B5 拍纸本 100P 厚度"
            ],
            [
              "相似度",
              "0.866"
            ],
            [
              "原文",
              "经验估计，B5 的 100P 单面约 1 厘米，双面约 1.25 厘米。未经实测，准确厚度需核对具体款式。"
            ]
          ]
        },
        {
          "key": "generate",
          "title": "生成客服回复",
          "note": "Qwen 组织话术 1 项",
          "status": "done",
          "pin": false,
          "ms": 786,
          "rows": [
            [
              "回复依据",
              "B5 拍纸本 100P 厚度"
            ],
            [
              "业务写入",
              "无"
            ]
          ]
        }
      ],
      "calls": [
        {
          "label": "意图分类",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 209,
          "input": 211,
          "output": 7,
          "estimated": false
        },
        {
          "label": "问题向量",
          "model": "Qwen3-Embedding-0.6B",
          "ms": 94,
          "input": 40,
          "estimated": false
        },
        {
          "label": "资料核对",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 270,
          "input": 293,
          "output": 7,
          "estimated": false
        },
        {
          "label": "回复措辞",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 785,
          "input": 444,
          "output": 37,
          "estimated": false
        }
      ]
    },
    {
      "question": "昨天买了 50，今天又买了 20，可以一起算满赠吗？",
      "reply": "同平台、同账号、同一期可以合算。\n本期净实付 70.00 元，10P 试吃昨天已送，这次随单送您25P 满赠（1 份）。\n包邮按单判断，今日这单未满 48 元，不包邮。",
      "intent": "promotion",
      "proposed": "promotion",
      "retrieval": null,
      "elapsed": 233,
      "verified": true,
      "nodes": [
        {
          "key": "sanitize",
          "title": "接收顾客消息",
          "note": "消息已通过输入检查",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "合成顾客",
              "A001"
            ],
            [
              "平台",
              "淘宝"
            ],
            [
              "上文补充",
              "未补入历史指令"
            ]
          ]
        },
        {
          "key": "classify",
          "title": "识别咨询意图",
          "note": "满赠与包邮",
          "status": "done",
          "pin": false,
          "ms": 230,
          "rows": [
            [
              "初判",
              "满赠与包邮"
            ],
            [
              "采用",
              "满赠与包邮"
            ]
          ]
        },
        {
          "key": "orders",
          "title": "核对活动订单",
          "note": "同平台、同账号、同一期",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "A01 · 昨日",
              "¥50.00 · 已发货 · 已送试吃 1 份"
            ],
            [
              "A02 · 今日",
              "¥20.00 · 未发货"
            ]
          ]
        },
        {
          "key": "activity",
          "title": "核算满赠与包邮",
          "note": "本期 ¥70.00 · 本次满赠 25P",
          "status": "done",
          "pin": true,
          "ms": 0,
          "rows": [
            [
              "48 元档",
              "已送 1 份 · 本次 0 份"
            ],
            [
              "每满 68 元",
              "已送 0 份 · 本次 1 份 × 25P"
            ],
            [
              "今日单独判断",
              "¥20.00 · 不包邮"
            ]
          ]
        }
      ],
      "calls": [
        {
          "label": "意图分类",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 230,
          "input": 215,
          "output": 6,
          "estimated": false
        }
      ]
    },
    {
      "question": "我退掉了一件，之前的满赠还有吗？",
      "reply": "模拟退款成功 6.80 元，本期净实付从 70.00 元变为 63.20 元。随单赠送的 25P 满赠从 1 份变为 0 份。已发赠品是否需退回，由人工按实际情况核实。",
      "intent": "promotion",
      "proposed": "promotion",
      "retrieval": null,
      "elapsed": 209,
      "verified": true,
      "nodes": [
        {
          "key": "sanitize",
          "title": "接收顾客消息",
          "note": "消息已通过输入检查",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "合成顾客",
              "A001"
            ],
            [
              "平台",
              "淘宝"
            ],
            [
              "上文补充",
              "未补入历史指令"
            ]
          ]
        },
        {
          "key": "classify",
          "title": "识别咨询意图",
          "note": "退款后重算满赠",
          "status": "done",
          "pin": false,
          "ms": 206,
          "rows": [
            [
              "初判",
              "满赠与包邮"
            ],
            [
              "采用",
              "退款后重算满赠"
            ]
          ]
        },
        {
          "key": "orders",
          "title": "核对活动订单",
          "note": "同平台、同账号、同一期",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "A01 · 昨日",
              "¥50.00 · 已发货 · 已送试吃 1 份"
            ],
            [
              "A02 · 今日",
              "¥20.00 · 未发货"
            ]
          ]
        },
        {
          "key": "refund",
          "title": "退款后权益重算",
          "note": "模拟退款成功 ¥6.80",
          "status": "done",
          "pin": true,
          "ms": 0,
          "rows": [
            [
              "来源",
              "合成售后 R01 · 未执行退款"
            ],
            [
              "本期净实付",
              "¥70.00 → ¥63.20"
            ],
            [
              "本次 48 元档",
              "0 份 → 0 份"
            ],
            [
              "本次 68 元档",
              "1 份 → 0 份"
            ]
          ]
        }
      ],
      "calls": [
        {
          "label": "意图分类",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 206,
          "input": 206,
          "output": 6,
          "estimated": false
        }
      ]
    },
    {
      "question": "打卡 ID 是 K2026，连续 21 天，这单能帮我兑吗？",
      "reply": "K2026 第 6 期连续 21 天，尚未兑换。建议随今日订单附 B5 25P × 1、B7 50P × 2。款式和 B5 内页待人工确认，尚未核销。",
      "intent": "checkin",
      "proposed": "checkin",
      "retrieval": null,
      "elapsed": 224,
      "verified": true,
      "nodes": [
        {
          "key": "sanitize",
          "title": "接收顾客消息",
          "note": "消息已通过输入检查",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "合成顾客",
              "A001"
            ],
            [
              "平台",
              "淘宝"
            ],
            [
              "上文补充",
              "未补入历史指令"
            ]
          ]
        },
        {
          "key": "classify",
          "title": "识别咨询意图",
          "note": "打卡奖励兑换",
          "status": "done",
          "pin": false,
          "ms": 221,
          "rows": [
            [
              "初判",
              "打卡奖励兑换"
            ],
            [
              "采用",
              "打卡奖励兑换"
            ]
          ]
        },
        {
          "key": "orders",
          "title": "核对活动订单",
          "note": "同平台、同账号、同一期",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "A01 · 昨日",
              "¥50.00 · 已发货 · 已送试吃 1 份"
            ],
            [
              "A02 · 今日",
              "¥20.00 · 未发货 · 已退 ¥6.80"
            ]
          ]
        },
        {
          "key": "checkin",
          "title": "核验打卡资格",
          "note": "第 6 期 · 连续 21 天 · 未核销",
          "status": "review",
          "pin": true,
          "ms": 0,
          "rows": [
            [
              "打卡 ID",
              "K2026 · 本期未兑换"
            ],
            [
              "关联订单",
              "A02 · 有效待发订单"
            ],
            [
              "建议奖品",
              "B5 25P × 1、B7 50P × 2"
            ],
            [
              "待确认内容",
              "B5 内页待核实"
            ]
          ]
        }
      ],
      "calls": [
        {
          "label": "意图分类",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 220,
          "input": 219,
          "output": 7,
          "estimated": false
        }
      ]
    },
    {
      "question": "昨天那单收到了，但没找到试用赠品。",
      "reply": "昨日 A01 的发货记录列有试用赠品，但还需要核对包裹实物。麻烦告诉我一共收到了几个包裹，接下来由人工客服核实。",
      "intent": "missing",
      "proposed": "missing",
      "retrieval": null,
      "elapsed": 441,
      "verified": true,
      "nodes": [
        {
          "key": "sanitize",
          "title": "接收顾客消息",
          "note": "消息已通过输入检查",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "合成顾客",
              "A001"
            ],
            [
              "平台",
              "淘宝"
            ],
            [
              "上文补充",
              "未补入历史指令"
            ]
          ]
        },
        {
          "key": "classify",
          "title": "识别咨询意图",
          "note": "疑似漏发",
          "status": "done",
          "pin": false,
          "ms": 439,
          "rows": [
            [
              "初判",
              "疑似漏发"
            ],
            [
              "歧义复核",
              "疑似漏发"
            ],
            [
              "采用",
              "疑似漏发"
            ]
          ]
        },
        {
          "key": "orders",
          "title": "核对活动订单",
          "note": "发货记录不能证明实物已装入",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "A01 · 昨日",
              "¥50.00 · 已发货 · 已送试吃 1 份"
            ]
          ]
        },
        {
          "key": "handoff",
          "title": "转交人工客服",
          "note": "暂停整段 AI 接待",
          "status": "human",
          "pin": true,
          "ms": 0,
          "rows": [
            [
              "交接摘要",
              "A01 · 疑似漏发试用赠品"
            ],
            [
              "下一步",
              "核实包裹数量及漏发情况"
            ],
            [
              "通知",
              "仅本机模拟"
            ]
          ]
        }
      ],
      "calls": [
        {
          "label": "意图分类",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 206,
          "input": 206,
          "output": 6,
          "estimated": false
        },
        {
          "label": "意图复核",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 232,
          "input": 76,
          "output": 6,
          "estimated": false
        }
      ]
    }
  ],
  "before": {
    "3": {
      "question": "打卡 ID 是 K2026，连续 21 天，这单能帮我兑吗？",
      "reply": "K2026 第 6 期连续 21 天，尚未兑换。建议随今日订单附 B5 25P × 1、B7 50P × 2。款式和 B5 内页待人工确认，尚未核销。",
      "intent": "checkin",
      "proposed": "checkin",
      "retrieval": null,
      "elapsed": 247,
      "verified": true,
      "nodes": [
        {
          "key": "sanitize",
          "title": "接收顾客消息",
          "note": "消息已通过输入检查",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "合成顾客",
              "A001"
            ],
            [
              "平台",
              "淘宝"
            ],
            [
              "上文补充",
              "未补入历史指令"
            ]
          ]
        },
        {
          "key": "classify",
          "title": "识别咨询意图",
          "note": "打卡奖励兑换",
          "status": "done",
          "pin": false,
          "ms": 244,
          "rows": [
            [
              "初判",
              "打卡奖励兑换"
            ],
            [
              "采用",
              "打卡奖励兑换"
            ]
          ]
        },
        {
          "key": "orders",
          "title": "核对活动订单",
          "note": "同平台、同账号、同一期",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "A01 · 昨日",
              "¥50.00 · 已发货 · 已送试吃 1 份"
            ],
            [
              "A02 · 今日",
              "¥20.00 · 未发货"
            ]
          ]
        },
        {
          "key": "checkin",
          "title": "核验打卡资格",
          "note": "第 6 期 · 连续 21 天 · 未核销",
          "status": "review",
          "pin": true,
          "ms": 0,
          "rows": [
            [
              "打卡 ID",
              "K2026 · 本期未兑换"
            ],
            [
              "关联订单",
              "A02 · 有效待发订单"
            ],
            [
              "建议奖品",
              "B5 25P × 1、B7 50P × 2"
            ],
            [
              "待确认内容",
              "B5 内页待核实"
            ]
          ]
        }
      ],
      "calls": [
        {
          "label": "意图分类",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 244,
          "input": 219,
          "output": 7,
          "estimated": false
        }
      ]
    },
    "4": {
      "question": "昨天那单收到了，但没找到试用赠品。",
      "reply": "昨日 A01 的发货记录列有试用赠品，但还需要核对包裹实物。麻烦告诉我一共收到了几个包裹，接下来由人工客服核实。",
      "intent": "missing",
      "proposed": "missing",
      "retrieval": null,
      "elapsed": 389,
      "verified": true,
      "nodes": [
        {
          "key": "sanitize",
          "title": "接收顾客消息",
          "note": "消息已通过输入检查",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "合成顾客",
              "A001"
            ],
            [
              "平台",
              "淘宝"
            ],
            [
              "上文补充",
              "未补入历史指令"
            ]
          ]
        },
        {
          "key": "classify",
          "title": "识别咨询意图",
          "note": "疑似漏发",
          "status": "done",
          "pin": false,
          "ms": 386,
          "rows": [
            [
              "初判",
              "疑似漏发"
            ],
            [
              "歧义复核",
              "疑似漏发"
            ],
            [
              "采用",
              "疑似漏发"
            ]
          ]
        },
        {
          "key": "orders",
          "title": "核对活动订单",
          "note": "发货记录不能证明实物已装入",
          "status": "done",
          "pin": false,
          "ms": 0,
          "rows": [
            [
              "A01 · 昨日",
              "¥50.00 · 已发货 · 已送试吃 1 份"
            ]
          ]
        },
        {
          "key": "handoff",
          "title": "转交人工客服",
          "note": "暂停整段 AI 接待",
          "status": "human",
          "pin": true,
          "ms": 0,
          "rows": [
            [
              "交接摘要",
              "A01 · 疑似漏发试用赠品"
            ],
            [
              "下一步",
              "核实包裹数量及漏发情况"
            ],
            [
              "通知",
              "仅本机模拟"
            ]
          ]
        }
      ],
      "calls": [
        {
          "label": "意图分类",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 202,
          "input": 206,
          "output": 6,
          "estimated": false
        },
        {
          "label": "意图复核",
          "model": "Qwen3.5-9B-Q4_K_M",
          "ms": 184,
          "input": 76,
          "output": 6,
          "estimated": false
        }
      ]
    }
  }
};
