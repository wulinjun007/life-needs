const flows=[
 {
  "i": 0,
  "title": "LangGraph",
  "scores": [
   39,
   28,
   20,
   9
  ],
  "seq": "状态图→存草稿→中断→续审",
  "host": "Python · 节点指定端点",
  "storage": "SQLite 按 thread_id 存状态",
  "why": "用 interrupt 隔开生成和确认，重开库后只跑复核。",
  "test": "写入 SQLite，复核前抛 TimeoutError，再用原线程恢复，检查写稿调用只有一次。",
  "stars": 46259,
  "url": "https://github.com/langchain-ai/langgraph",
  "sha": "288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db",
  "evidence": "https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/libs/checkpoint-sqlite/README.md",
  "image": "https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/libs/cli/js-examples/static/studio.png",
  "license": "MIT",
  "date": "2026-12-13",
  "mode": "按步骤绑定",
  "tested": true
 },
 {
  "i": 3,
  "title": "Google ADK",
  "scores": [
   38,
   29,
   18,
   8
  ],
  "seq": "起草代理→会话状态→审核代理",
  "host": "Python · 子代理各配端点",
  "storage": "Session 服务，本测仅内存",
  "why": "用 state_delta 明确交接字段。本测 SequentialAgent 已提示弃用，后续评估 Workflow。",
  "test": "把草稿写入 session.state，第二个代理读取并复核，检查两条事件和退回稿。",
  "stars": 22641,
  "url": "https://github.com/google/adk-python",
  "sha": "ca937f769cd52d42bbdb5ee87c51d3014f79171b",
  "evidence": "https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/src/google/adk/agents/sequential_agent.py",
  "image": null,
  "license": "Apache-2.0",
  "date": "2026-12-13",
  "mode": "多角色交接",
  "tested": true
 },
 {
  "i": 1,
  "title": "Pydantic AI",
  "scores": [
   38,
   28,
   18,
   8
  ],
  "seq": "生成→类型约束→传给评审→落盘",
  "host": "Python · Agent 指定模型",
  "storage": "历史需应用或 Harness 保存",
  "why": "把字段校验与文风意见分离，本测为 FunctionModel 桥接。",
  "test": "用两个 Agent 串联，保存判定和原稿，缺地点时必须拦截。",
  "stars": 21672,
  "url": "https://github.com/pydantic/pydantic-ai",
  "sha": "a710693104df41d7b9ba1459b243667735b9641b",
  "evidence": "https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/persistence.md",
  "image": "https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/docs/img/web-chat-ui.png",
  "license": "MIT",
  "date": "2026-12-13",
  "mode": "多角色交接",
  "tested": true
 },
 {
  "i": 5,
  "title": "CrewAI",
  "scores": [
   36,
   26,
   19,
   9
  ],
  "seq": "任务→角色→检查点→恢复",
  "host": "Python · 角色配置模型",
  "storage": "配置 Checkpoint 后端",
  "why": "把检查点放在角色交付后，先验证重启边界。",
  "test": "配置两个 Task 的 context 与 Checkpoint，停在第二步，恢复后比较原稿哈希。",
  "stars": 61814,
  "url": "https://github.com/crewAIInc/crewAI",
  "sha": "a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150",
  "evidence": "https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/docs/edge/en/concepts/checkpointing.mdx",
  "image": null,
  "license": "MIT",
  "date": "2026-12-12",
  "mode": "多角色交接",
  "tested": false
 },
 {
  "i": 15,
  "title": "DeerFlow",
  "scores": [
   35,
   27,
   18,
   9
  ],
  "seq": "主任务→子任务→回传→历史",
  "host": "自托管 Web · 兼容端点",
  "storage": "Gateway 子任务历史需开启",
  "why": "先确认历史开关，再限制子任务可见的原文。",
  "test": "开启子任务历史，委派复核，检查退回后能否定位子任务输入。",
  "stars": 86405,
  "url": "https://github.com/bytedance/deer-flow",
  "sha": "dd044ca27b1f2b2642ff761e95291085b9755acd",
  "evidence": "https://github.com/bytedance/deer-flow/blob/dd044ca27b1f2b2642ff761e95291085b9755acd/docs/guide/subagents.md",
  "image": null,
  "license": "MIT",
  "date": "2026-12-13",
  "mode": "多角色交接",
  "tested": false
 },
 {
  "i": 19,
  "title": "OpenAI Agents SDK",
  "scores": [
   36,
   26,
   18,
   9
  ],
  "seq": "分流→任务转移→专员→审阅",
  "host": "Python · Provider 适配",
  "storage": "Sessions 保存历史，产物另存",
  "why": "Handoff 转交控制权，复核所需字段显式传入。",
  "test": "配置 handoffs 到复核员，用 Session 读回转移记录，禁止发送动作。",
  "stars": 31190,
  "url": "https://github.com/openai/openai-agents-python",
  "sha": "f997fdc44f9a99b6c41d5b75ea59620100144c58",
  "evidence": "https://github.com/openai/openai-agents-python/blob/f997fdc44f9a99b6c41d5b75ea59620100144c58/docs/zh/handoffs.md",
  "image": null,
  "license": "MIT",
  "date": "2026-12-13",
  "mode": "多角色交接",
  "tested": false
 },
 {
  "i": 8,
  "title": "Langflow",
  "scores": [
   36,
   27,
   17,
   8
  ],
  "seq": "输入→模型→人工选择→分支",
  "host": "本机 Web · 画布绑定端点",
  "storage": "服务端流定义，暂停持久性待测",
  "why": "用 Human Input 将修改与通过分开。",
  "test": "连好 Human Input 两个 User Action，选修改时只能走退回分支。",
  "stars": 157246,
  "url": "https://github.com/langflow-ai/langflow",
  "sha": "cd11f71272941a78ba40f7139026988d90a47eaf",
  "evidence": "https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/docs/docs/Components/human-input.mdx",
  "image": "https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/docs/static/img/playground.png",
  "license": "MIT",
  "date": "2026-12-13",
  "mode": "按步骤绑定",
  "tested": false
 },
 {
  "i": 11,
  "title": "n8n",
  "scores": [
   37,
   27,
   18,
   5
  ],
  "seq": "触发→写稿→等待→条件分流",
  "host": "自托管 Web · 节点凭证",
  "storage": "实例执行库，受保留策略影响",
  "why": "Wait 前保存成稿，按任务号去重。",
  "test": "Manual Trigger 接模型与 Wait，恢复后 IF 判断过期词，重复回调不应再写稿。",
  "stars": 214006,
  "url": "https://github.com/n8n-io/n8n",
  "sha": "62f9362faa80d5e1bc160641f6c78eebc75050ef",
  "evidence": "https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/packages/nodes-base/nodes/Wait/Wait.node.ts",
  "image": "https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/assets/n8n-screenshot.png",
  "license": "详查 LICENSE",
  "date": "2026-12-13",
  "mode": "按步骤绑定",
  "tested": false
 },
 {
  "i": 9,
  "title": "Dify",
  "scores": [
   36,
   27,
   17,
   6
  ],
  "seq": "开始→提取→人工输入→结束",
  "host": "自托管 Web · 模型供应商",
  "storage": "实例数据库，文件按部署配置",
  "why": "把审核表单独立于模型节点。",
  "test": "配置 Human Input 退回项，检查 Run History 能否找到原稿和选择。",
  "stars": 162954,
  "url": "https://github.com/langgenius/dify",
  "sha": "1e17da8bd1b4d160431a9d9cee933c7acf0b91d5",
  "evidence": "https://github.com/langgenius/dify/blob/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5/api/models/human_input.py",
  "image": "https://github.com/langgenius/dify/blob/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5/web/public/screenshots/light/Agent.png",
  "license": "详查 LICENSE",
  "date": "2026-12-13",
  "mode": "按步骤绑定",
  "tested": false
 },
 {
  "i": 7,
  "title": "AgentScope",
  "scores": [
   33,
   26,
   16,
   9
  ],
  "seq": "组长→组员→审批请求→组长",
  "host": "Python 服务 · 模型配置",
  "storage": "应用会话，投影不等于备份",
  "why": "让成员的审批在组长会话可见。",
  "test": "让组员提交待审草稿，核对组长会话能看到同一审批号。",
  "stars": 37497,
  "url": "https://github.com/agentscope-ai/agentscope",
  "sha": "64e1ac65338a71e6f115461d03938d3eca522dbf",
  "evidence": "https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/src/agentscope/app/_service/_projectors/_subagent_hitl.py",
  "image": null,
  "license": "Apache-2.0",
  "date": "2026-12-10",
  "mode": "多角色交接",
  "tested": false
 },
 {
  "i": 17,
  "title": "Paperclip",
  "scores": [
   30,
   25,
   19,
   9
  ],
  "seq": "工单→执行器→差异→审批",
  "host": "本地服务 · 外接执行器",
  "storage": "数据库与工作区",
  "why": "保留任务归属和差异。常规内容审核需另配。",
  "test": "创建 T01 工单附两版草稿，退回时核对差异与执行人，不启动外发。",
  "stars": 121407,
  "url": "https://github.com/paperclipai/paperclip",
  "sha": "f2d4938b9530ccd44daf266c736977a928220305",
  "evidence": "https://github.com/paperclipai/paperclip/blob/f2d4938b9530ccd44daf266c736977a928220305/docs/api/approvals.md",
  "image": "https://github.com/paperclipai/paperclip/blob/f2d4938b9530ccd44daf266c736977a928220305/screenshots/PAP-9841-workspace-diff.png",
  "license": "MIT",
  "date": "2026-12-13",
  "mode": "多角色交接",
  "tested": false
 },
 {
  "i": 2,
  "title": "Haystack",
  "scores": [
   33,
   25,
   16,
   9
  ],
  "seq": "组件→工具调用→人工确认→响应",
  "host": "Python · Generator 适配",
  "storage": "管道快照需显式保存",
  "why": "在执行工具前加确认钩子。",
  "test": "用 HumanInTheLoop Hook 拦截模拟展示工具，拒绝后调用次数为零。",
  "stars": 27215,
  "url": "https://github.com/deepset-ai/haystack",
  "sha": "ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72",
  "evidence": "https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/haystack/hooks/human_in_the_loop/hooks.py",
  "image": null,
  "license": "Apache-2.0",
  "date": "2026-12-11",
  "mode": "按步骤绑定",
  "tested": false
 },
 {
  "i": 6,
  "title": "LlamaIndex",
  "scores": [
   32,
   25,
   16,
   9
  ],
  "seq": "事件→请求输入→人工响应→停止",
  "host": "Python · 模型插件",
  "storage": "Context 由应用持久化",
  "why": "只把必需字段交给下一事件。",
  "test": "让 InputRequiredEvent 等待修改，用 HumanResponseEvent 传新稿并核对版本。",
  "stars": 53243,
  "url": "https://github.com/run-llama/llama_index",
  "sha": "abf5e30743f8c2c46fce69c9a935091e10423fb9",
  "evidence": "https://github.com/run-llama/llama_index/blob/abf5e30743f8c2c46fce69c9a935091e10423fb9/llama-index-core/llama_index/core/workflow/events.py",
  "image": null,
  "license": "MIT",
  "date": "2026-12-12",
  "mode": "按步骤绑定",
  "tested": false
 },
 {
  "i": 4,
  "title": "AutoGen",
  "scores": [
   32,
   25,
   15,
   7
  ],
  "seq": "群聊→交接→流式回传→存档",
  "host": "Python 服务 · 模型客户端",
  "storage": "样例会话持久化，按应用检查",
  "why": "把控制权交接记录为可检索事件。",
  "test": "运行流式 Handoffs 样例，检查流末尾有审核角色与结果，重开核对历史。",
  "stars": 61996,
  "url": "https://github.com/microsoft/autogen",
  "sha": "8390985108cb1e3881f5f7297765758d8ad2540c",
  "evidence": "https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/python/samples/core_streaming_handoffs_fastapi/README.md",
  "image": null,
  "license": "CC-BY-4.0 · 代码另核",
  "date": "2026-11-12",
  "mode": "多角色交接",
  "tested": false
 },
 {
  "i": 13,
  "title": "Cherry Studio",
  "scores": [
   29,
   28,
   14,
   7
  ],
  "seq": "桌面选模→对照→分叉→复查",
  "host": "桌面 · Ollama 或云端",
  "storage": "本机客户端，分叉依后端",
  "why": "手动对比两份答复，核查新分支是否独立。",
  "test": "把同一消息分别给两种可用模型，比较过期词，记录分叉前后差异。",
  "stars": 54383,
  "url": "https://github.com/CherryHQ/cherry-studio",
  "sha": "17311fd30c165acdfb4aac585046849e0f77e1e8",
  "evidence": "https://github.com/CherryHQ/cherry-studio/blob/17311fd30c165acdfb4aac585046849e0f77e1e8/src/main/ai/runtime/fork/checkpoint.ts",
  "image": null,
  "license": "AGPL-3.0",
  "date": "2026-12-13",
  "mode": "手动选模",
  "tested": false
 },
 {
  "i": 10,
  "title": "Flowise",
  "scores": [
   32,
   26,
   12,
   6
  ],
  "seq": "画布→模型→条件→人工确认",
  "host": "本地 Web · 节点选模",
  "storage": "流定义可导出，运行状态待测",
  "why": "嵌入组件声明人工节点端到端仍待验证。",
  "test": "先导出 Agentflow，再试 Human Input 退回，刷新后找回原稿才通过。",
  "stars": 55614,
  "url": "https://github.com/FlowiseAI/Flowise",
  "sha": "9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb",
  "evidence": "https://github.com/FlowiseAI/Flowise/blob/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb/packages/agentflow/README.md",
  "image": "https://github.com/FlowiseAI/Flowise/blob/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb/assets/Demo.png",
  "license": "详查 LICENSE",
  "date": "2026-08-13",
  "mode": "按步骤绑定",
  "tested": false
 },
 {
  "i": 12,
  "title": "Open WebUI",
  "scores": [
   29,
   27,
   14,
   5
  ],
  "seq": "会话→委派子任务→回传→核对",
  "host": "自托管 Web · Ollama 或远端",
  "storage": "服务端聊天库，需查子任务保留",
  "why": "核对子代理获得的上下文。",
  "test": "指定复核子任务，记录返回值和会话编号，检验子任务看不到无关记录。",
  "stars": 160940,
  "url": "https://github.com/open-webui/open-webui",
  "sha": "f8e9e6cef585b4bb83029d717ac4bef47ddb2a28",
  "evidence": "https://github.com/open-webui/open-webui/blob/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28/backend/open_webui/utils/subagents.py",
  "image": null,
  "license": "详查 LICENSE",
  "date": "2026-12-13",
  "mode": "多角色交接",
  "tested": false
 },
 {
  "i": 18,
  "title": "LibreChat",
  "scores": [
   28,
   25,
   12,
   9
  ],
  "seq": "选端点→智能体→工具授权→记录",
  "host": "自托管 Web · 端点配置",
  "storage": "服务端数据库，外部模型另计",
  "why": "工具许可与内容批准要分开。",
  "test": "让展示动作显式请求授权，拒绝后核对消息仍在且没有执行。",
  "stars": 48157,
  "url": "https://github.com/LibreChat-AI/LibreChat",
  "sha": "bb784041205eae78eeb96060e8bd9ef45b3cb63a",
  "evidence": "https://github.com/LibreChat-AI/LibreChat/blob/bb784041205eae78eeb96060e8bd9ef45b3cb63a/docs/tool-approval-modes.md",
  "image": null,
  "license": "MIT",
  "date": "2026-12-13",
  "mode": "手动选模",
  "tested": false
 },
 {
  "i": 16,
  "title": "nanobot",
  "scores": [
   26,
   24,
   12,
   9
  ],
  "seq": "主对话→后台任务→结果→确认",
  "host": "本地主机 · Provider",
  "storage": "工作区与会话，任务恢复待测",
  "why": "给后台结果带上来源任务编号。",
  "test": "派发一次子任务，保留 T01 标识，确认返回主会话且无重复回复。",
  "stars": 50732,
  "url": "https://github.com/HKUDS/nanobot",
  "sha": "19ef1f4eafdaab537c65a5adfedef6a843bb5a51",
  "evidence": "https://github.com/HKUDS/nanobot/blob/19ef1f4eafdaab537c65a5adfedef6a843bb5a51/nanobot/agent/subagent.py",
  "image": null,
  "license": "MIT",
  "date": "2026-12-13",
  "mode": "多角色交接",
  "tested": false
 },
 {
  "i": 14,
  "title": "AnythingLLM",
  "scores": [
   25,
   24,
   10,
   9
  ],
  "seq": "工作区→指令块→变量→输出",
  "host": "桌面或容器 · 选供应商",
  "storage": "应用存储与工作区",
  "why": "复用 Agent Flow 变量，另存原始结果。",
  "test": "在 Agent Flow 把草稿传给下一指令块，核对变量映射并手动保存两版。",
  "stars": 69168,
  "url": "https://github.com/Mintplex-Labs/anything-llm",
  "sha": "53ac2230e3c7d90cc66c7cb31a61bab70862bda9",
  "evidence": "https://github.com/Mintplex-Labs/anything-llm/blob/53ac2230e3c7d90cc66c7cb31a61bab70862bda9/server/utils/agentFlows/executor.js",
  "image": null,
  "license": "MIT",
  "date": "2026-12-11",
  "mode": "手动选模",
  "tested": false
 }
]
const sample='原定周五14:00在西门见，改到周五15:30东门。陪同人还没确定。'
function meeting(){
 main.innerHTML=`<section class="small"><a class="back" href="#tool0">‹ 大字沟通板</a>${head('制作见面卡','对照原话，只写现在有效的信息。原话留在编辑页。自填内容请自己核对，只有示例会自动检查。')}
 <form id="build" class="panel"><div class="row"><b>核对见面安排</b><button id="example" type="button">填入示例</button></div>
 <label for="source">原话（可选）</label><textarea id="source" maxlength="600"></textarea>
 ${['日期','当前时间','当前地点','陪同人情况'].map((s,i)=>`<label for="f${i}">${s}</label><input id="f${i}" required maxlength="32" placeholder="${['周五','15:30','东门','陪同人未定'][i]}">`).join('')}
 <div class="result" id="preview"></div><div class="notice" role="alert"></div><label class="check"><input type="checkbox" required id="ack">已核对当前安排和未定事项</label><div class="actions"><button class="btn">展示卡片</button><button type="reset">清空</button></div></form>
 <div class="actions"><button data-record="-1" data-title="见面卡 · 对方能否准确复述">记录复述结果 ›</button><a href="#lab">看看实验 ›</a></div></section>`
 let form=$('#build'),inputs=[0,1,2,3].map(i=>$('#f'+i)),values=()=>inputs.map(e=>e.value.trim()),update=()=>{$('#preview').textContent=values().join(' ');$('#ack').checked=false;$('.notice').textContent=''}
 form.oninput=e=>{if(e.target.id!=='ack')update()}
 form.onreset=()=>{setTimeout(update,0)}
 $('#example').onclick=()=>{$('#source').value=sample;inputs.forEach((el,i)=>el.value=['周五','15:30','东门','陪同人未定'][i]);update()}
 form.onsubmit=e=>{e.preventDefault();let a=values()
 if(a.some(x=>!x)){$('.notice').textContent='请补全四项内容。';return}
 if($('#source').value.trim()===sample && a.some((x,i)=>x!==['周五','15:30','东门','陪同人未定'][i])){$('.notice').textContent='示例核对未通过。请按照示例填写周五、15:30、东门、陪同人未定。';return}
 show(`<b id="dt">见面安排</b><div class="result big">${a.slice(0,2).map(esc).join(' ')}<br>${esc(a[2])}<br><span style="font-size:.55em">${esc(a[3])}</span></div><button class="soft" id="edit">返回修改</button>`);$('#edit').onclick=()=>dialog.close()}
}
const routes=[
 [['读取原话','T01 · 合成样例，不含真实联系人。'],['保留现行安排','周五 15:30 东门，陪同人未定。'],['核对四项','日期、时间、地点、未定事项齐全，未出现旧安排。'],['本人确认','确认后展示，再请对方复述。']],
 [['保存草稿','流程在复核前保留第一稿。'],['复核超时','实测在调用前注入 TimeoutError，尚未调用审核模型。'],['打开检查点','重新打开 SQLite，用相同 thread_id 继续。'],['恢复复核','草稿只生成一次。复核意见仍需独立检查。']],
 [['生成草稿','周五15:30东门，陪同人未定（原定14:00西门）'],['同一模型复核','qwen3:4b 给出“通过”。'],['独立规则拦截','发现西门、14:00。保存第一稿与退回理由。'],['人工修订示例','周五 15:30 东门，陪同人未定。修改后重新核对。']]
]
function labPage(){
 main.innerHTML=`<section><div class="tag">助人产品实验室　/　实验 01</div>${head('地点变了，别跑错门','给同一条通知换了三套工作流，第二轮都保留了旧地点。复核模型却说“通过”。')}
 <div class="band story"><div><b>原始通知 · 合成样本</b><p>${sample}</p><div class="actions"><a class="btn" href="#card">制作见面卡</a></div></div><div class="sample"><s>14:00　西门</s><strong>15:30　东门</strong></div></div>
 <div class="panel"><div class="row"><h3>分支演示</h3><small>本地交互示意 · 不调用模型</small></div><div id="branch" class="choice">${['正常执行','模型超时','人工退回'].map(t=>'<button>'+t+'</button>').join('')}</div><div id="steps"></div><div id="explain" aria-live="polite"></div><div class="actions"><button class="soft" id="prev">上一步</button><button class="btn" id="forward">下一步</button></div></div>
 <div class="panel"><h3>实测与判断</h3><p>同一台机器，同一个 qwen3:4b。第一轮自由输出混入旧信息，第二轮用 JSON 限制格式，仍未消除旧地点。两轮输出上限也有变化。以下为第二轮单次墙钟时间，包含框架开销，不能用来比较速度。</p>
 <div class="runs">${[['单次生成','4.531','含旧地点'],['LangGraph','2.901','恢复后仍误判'],['Google ADK','2.316','退回稿已留存'],['Pydantic AI','7.451','退回稿已留存']].map(a=>'<div><b>'+a[0]+'</b><strong>'+a[1]+' s</strong><small>'+a[2]+'</small></div>').join('')}</div>
 <p>只有 LangGraph 测了故障恢复。退回由脚本模拟，远程推理和真人复述未测。固定样本可以查禁用词，任意通知仍需本人核对。</p><details><summary>怎样验证这张卡真的有用</summary><p>请两人交换角色。分别用备忘录和见面卡传递两条难度相近、地点不同的消息，交替先后顺序。让接收者看完后复述日期、时间、地点和仍未确定的事。记录首次正确项、是否跑错门、求助和耗时。只要卡片引入旧地点，就暂停扩展，先修正。若备忘录同样准确且更快，就保留最简单的展示。</p></details></div></section>
 <section><h2>工作流选型</h2><p class="sub">以制作见面卡为任务，评估 20 个项目。展开查看机制、版本和可复制的试跑指令。</p>
 <small>2026.12.13 · 业务适配 40 / 本地与远程 30 / 追踪恢复 20 / 维护许可 10。适配分为编辑判断，同分按 Star 数排序。未验证自动选模。</small>
 <div class="lead"><input type="search" id="query" aria-label="搜索工作流" placeholder="搜索项目或机制"><select id="kind" aria-label="使用方式"><option value="">全部方式</option><option>多角色交接</option><option>按步骤绑定</option><option>手动选模</option></select></div><div id="ranking"></div></section>`
 let b=2,k=0
 function draw(){
 document.querySelectorAll('#branch button').forEach((el,i)=>{el.setAttribute('aria-pressed',i===b);el.onclick=()=>{b=i;k=0;draw()}})
 $('#steps').innerHTML=routes[b].map(([s],j)=>`<button aria-pressed="${k===j}"><small>0${j+1}</small>${s}</button>`).join('')
 document.querySelectorAll('#steps button').forEach((el,j)=>el.onclick=()=>{k=j;draw()})
 $('#explain').textContent=routes[b][k][1];$('#prev').disabled=!k;$('#forward').textContent=k===3?'重新演示':'下一步'}
 $('#forward').onclick=()=>{k=(k+1)%4;draw()};$('#prev').onclick=()=>{k=Math.max(k-1,0);draw()};draw()
 function render(){
 let q=$('#query').value.trim().toLowerCase(),kind=$('#kind').value
 $('#ranking').innerHTML=flows.map((x,i)=>{
 if((kind&&kind!==x.mode)||![x.title,x.seq,x.why,x.host].join('').toLowerCase().includes(q))return ''
 let cmd='使用 '+x.title+'。输入「'+sample+'」只写一条当前通知。'+x.test+' 应含周五、15:30、东门、陪同人未定，禁止出现西门或14:00。保留输入、输出、退回原因和调用次数，不实际发送。'
 return `<details class="rank"><summary><small>${String(i+1).padStart(2,'0')}</small><b>${x.title}</b><span>${x.mode}</span><small>${x.scores.join(' / ')}</small><strong>${x.scores.reduce((a,b)=>a+b)}</strong></summary><div class="inside"><small>${x.tested?'实测受限':'源码或文档可见'} · 机制示意</small><h3>${x.seq.split('→').join(' → ')}</h3><p>${x.why}</p><p>${x.host}。 ${x.storage}。推理由所选端点执行。<br>${x.scores.join(' / ')} · ${x.license} · ★ ${x.stars}</p><p>${external(x.url,'GitHub')}　${external(x.evidence,'证据 '+x.sha.slice(0,8))}　${x.image?external(x.image,'仓库原图'):''}</p><p class="instruction">${cmd}</p><button class="soft copycmd">复制试跑指令</button></div></details>`}).join('')||'<p class="panel">没有匹配项，试试其他关键词或切回全部方式。</p>'
 document.querySelectorAll('.copycmd').forEach(el=>el.onclick=async()=>{try{await navigator.clipboard.writeText(el.previousElementSibling.textContent);el.textContent='已复制'}catch{el.textContent='请选择上方文字复制'}})}
 $('#query').oninput=$('#kind').onchange=render;render()
}
