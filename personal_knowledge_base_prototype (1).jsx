import React, { useMemo, useState } from 'react';
import {
  Brain,
  Home,
  Inbox,
  BookOpen,
  FolderKanban,
  Orbit,
  Settings,
  Search,
  Plus,
  Sparkles,
  Link2,
  Mic,
  FileText,
  Lightbulb,
  Clock3,
  Star,
  Calendar,
  Trash2,
  LayoutGrid,
  List,
  Timer,
  ChevronRight,
  FolderOpen,
  Network,
  BarChart3,
  Image as ImageIcon,
  File,
  Type,
  SlidersHorizontal,
  ArrowUpRight,
  Bell,
  Filter,
  Zap,
  Layers3,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { key: 'home', label: '首页', icon: Home },
  { key: 'inbox', label: '收集箱', icon: Inbox },
  { key: 'cards', label: '知识卡片', icon: BookOpen },
  { key: 'topics', label: '主题库', icon: FolderKanban },
  { key: 'map', label: '知识地图', icon: Orbit },
];

const overviewCards = [
  { title: '今日捕获', value: '12', sub: '新增链接、语音与图片素材', icon: Inbox },
  { title: '待整理内容', value: '8', sub: '尚未归类与打标签', icon: Sparkles },
  { title: '本周回顾率', value: '68%', sub: '较上周提升 14%', icon: Clock3 },
  { title: '高价值洞察', value: '9', sub: '被 AI 标记可复用', icon: Lightbulb },
];

const captureEntries = [
  { title: '收藏的文章链接', desc: '自动提取摘要、关键词与来源', icon: Link2, tone: 'bg-blue-50' },
  { title: '语音灵感', desc: '转文字并识别行动线索', icon: Mic, tone: 'bg-violet-50' },
  { title: '读书/课程笔记', desc: '结构化沉淀为知识卡片', icon: FileText, tone: 'bg-amber-50' },
  { title: '随手想法', desc: '快速记录，稍后 AI 整理', icon: Lightbulb, tone: 'bg-emerald-50' },
  { title: '生素材', desc: '插件/微信快捷剪藏但尚未分类', icon: Inbox, tone: 'bg-slate-100' },
];

const weeklyStats = [18, 24, 13, 31, 27, 22, 35];
const hotWords = ['需求洞察', '回顾机制', 'MVP', '用户研究', '知识连接', '行动卡', '认知模型', '增长'];

const reviewItems = [
  { title: '用户访谈：为什么大家收藏了但从不回看？', reason: '已间隔 7 天，适合补充结论', type: '访谈纪要' },
  { title: '反脆弱中的可选性', reason: '与最近“认知模型”主题高相关', type: '阅读笔记' },
  { title: '把碎片信息变成行动卡片', reason: '高价值内容，建议再次提炼', type: '灵感速记' },
];

const inboxFilters = [
  { key: 'all', label: '全部' },
  { key: 'link', label: '链接' },
  { key: 'text', label: '文字' },
  { key: 'audio', label: '语音' },
  { key: 'image', label: '图片' },
  { key: 'file', label: '文件' },
];

const inboxItems = [
  {
    id: 1,
    type: 'link',
    title: 'AIGC 产品竞品分析文章',
    preview: '文章从目标用户、使用场景、AI能力、商业模式四个维度拆解典型产品。',
    source: '来自浏览器插件收藏',
    time: '今天 10:24',
    tags: ['竞品分析', '产品设计'],
    status: '未处理',
    icon: Link2,
  },
  {
    id: 2,
    type: 'audio',
    title: '地铁上录下的创业想法',
    preview: '想做一个让用户把碎片收藏自动转成行动清单的轻量工具。',
    source: '来自语音速记',
    time: '今天 08:40',
    tags: ['创业想法', '行动化'],
    status: '待整理',
    icon: Mic,
  },
  {
    id: 3,
    type: 'image',
    title: '《反脆弱》书页拍照摘录',
    preview: '与其预测未来，不如保留更多可选性，让系统从波动中受益。',
    source: '来自手机图片 OCR',
    time: '昨天 21:16',
    tags: ['阅读笔记', '认知模型'],
    status: '待整理',
    icon: ImageIcon,
  },
  {
    id: 4,
    type: 'file',
    title: '课程讲义：用户研究方法',
    preview: '包括深访、问卷、可用性测试等方法对比及使用条件。',
    source: '来自文件导入',
    time: '昨天 17:30',
    tags: ['用户研究'],
    status: '已提炼',
    icon: File,
  },
  {
    id: 5,
    type: 'text',
    title: '今晚要补充的思考',
    preview: '知识库和笔记软件最大的区别应该在于“回顾机制”和“连接能力”。',
    source: '来自快速输入',
    time: '3月20日',
    tags: ['知识管理'],
    status: '已归档',
    icon: Type,
  },
];

const recommendItems = [
  { title: 'AIGC 产品竞品分析文章', reason: '与当前“产品设计”主题相关' },
  { title: '地铁上录下的创业想法', reason: '收藏次数高，且可直接生成行动卡' },
  { title: '《反脆弱》书页拍照摘录', reason: '内容信息密度高，适合提炼为认知模型' },
];

const knowledgeCards = [
  {
    id: 1,
    title: '为什么收藏内容很少被再次使用？',
    cardType: '洞察卡',
    summary: '真正的问题不是缺少记录，而是缺少触发回顾与复用的机制。',
    tags: ['知识管理', '回顾机制'],
    source: '用户访谈',
    time: '今天',
    status: '待回顾',
    importance: 95,
  },
  {
    id: 2,
    title: '把碎片信息转成行动卡片',
    cardType: '方法卡',
    summary: '将碎片内容拆成观点、待验证问题、下一步动作，减少想法积压。',
    tags: ['产品设计', '行动化'],
    source: '语音灵感',
    time: '昨天',
    status: '已提炼',
    importance: 88,
  },
  {
    id: 3,
    title: '反脆弱中的可选性',
    cardType: '摘录卡',
    summary: '在不确定环境下，保留可选项比精准预测更重要。',
    tags: ['阅读笔记', '认知模型'],
    source: '书籍摘录',
    time: '3月18日',
    status: '已归档',
    importance: 82,
  },
  {
    id: 4,
    title: '适合知识库产品的用户研究框架',
    cardType: '灵感卡',
    summary: '从采集、整理、连接、回顾四阶段梳理用户真实痛点。',
    tags: ['用户研究', '产品设计'],
    source: '课程笔记',
    time: '3月17日',
    status: '待回顾',
    importance: 80,
  },
];

const cardTags = ['全部', '产品设计', '用户研究', '认知模型', '阅读笔记', '创业想法'];
const cardViews = [
  { key: 'grid', label: '卡片视图', icon: LayoutGrid },
  { key: 'list', label: '列表视图', icon: List },
  { key: 'timeline', label: '时间轴视图', icon: Timer },
];

const topics = [
  {
    name: '产品设计',
    desc: '围绕需求洞察、解决方案与 MVP 验证持续积累。',
    count: 32,
    update: '今天',
    keywords: ['需求洞察', '增长', 'MVP'],
    summary: '你正在积累以“用户问题识别”为核心的方法论。',
  },
  {
    name: '用户研究',
    desc: '沉淀访谈、问卷、可用性测试与分析框架。',
    count: 18,
    update: '昨天',
    keywords: ['访谈', '问卷', '可用性'],
    summary: '近期内容集中在“如何让洞察更可落地”。',
  },
  {
    name: '认知模型',
    desc: '将阅读摘录转化为可反复使用的思维模型。',
    count: 14,
    update: '3月19日',
    keywords: ['可选性', '决策', '系统思维'],
    summary: '这一主题正逐渐成为你的长期知识底座。',
  },
];

const topicDetailCards = [
  '知识卡片：把碎片信息转成行动卡片',
  '知识卡片：适合知识库产品的用户研究框架',
  '知识卡片：用户为什么收藏后不再回看',
];

const mapNodes = [
  { id: 'A', label: '收藏后不回看', x: 48, y: 30, size: 92, color: 'bg-slate-900 text-white' },
  { id: 'B', label: '回顾机制', x: 26, y: 56, size: 78, color: 'bg-blue-100 text-slate-800' },
  { id: 'C', label: '行动卡', x: 68, y: 52, size: 74, color: 'bg-amber-100 text-slate-800' },
  { id: 'D', label: '用户研究', x: 18, y: 28, size: 70, color: 'bg-violet-100 text-slate-800' },
  { id: 'E', label: '认知模型', x: 78, y: 26, size: 68, color: 'bg-emerald-100 text-slate-800' },
  { id: 'F', label: '产品设计', x: 50, y: 74, size: 80, color: 'bg-rose-100 text-slate-800' },
];

const mapEdges = [
  ['A', 'B'],
  ['A', 'C'],
  ['A', 'D'],
  ['B', 'F'],
  ['C', 'F'],
  ['E', 'F'],
  ['D', 'B'],
];

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function SurfaceCard({ className = '', children }) {
  return (
    <Card className={cn('rounded-[26px] border border-slate-200/70 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)]', className)}>
      {children}
    </Card>
  );
}

function SectionTitle({ title, desc, extra }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-4">
      <div>
        <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-slate-950">{title}</h3>
        {desc ? <p className="text-[13px] text-slate-500 mt-1">{desc}</p> : null}
      </div>
      {extra}
    </div>
  );
}

function PageShell({ title, subtitle, actions, children }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400 mb-2">Personal Brain</p>
          <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] text-slate-950">{title}</h1>
          {subtitle ? <p className="text-[14px] text-slate-500 mt-2 leading-6 max-w-3xl">{subtitle}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-2.5">{actions}</div> : null}
      </div>
      {children}
    </div>
  );
}

function StatusPill({ children, tone = 'default' }) {
  const toneClass = {
    default: 'bg-slate-100 text-slate-700 border-slate-200',
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  }[tone];
  return <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 text-[12px] font-medium', toneClass)}>{children}</span>;
}

function getInboxTone(status) {
  if (status === '未处理') return 'amber';
  if (status === '待整理') return 'blue';
  if (status === '已提炼') return 'emerald';
  return 'default';
}

function getCardTone(status) {
  if (status === '待回顾') return 'blue';
  if (status === '已提炼') return 'emerald';
  return 'default';
}

function HomePage() {
  return (
    <PageShell
      title="今天想整理哪部分知识？"
      subtitle="把碎片收集、整理、连接与回顾，变成真正可复用的个人知识资产。"
      actions={(
        <>
          <Button variant="outline" className="rounded-2xl h-11 px-4 border-slate-200 text-slate-700"><Bell className="w-4 h-4 mr-2" />提醒</Button>
          <Button className="rounded-2xl h-11 px-4 bg-slate-950 hover:bg-slate-800"><Plus className="w-4 h-4 mr-2" />快速收集</Button>
          <Button variant="outline" className="rounded-2xl h-11 px-4 border-slate-200"><Sparkles className="w-4 h-4 mr-2" />AI整理</Button>
        </>
      )}
    >
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {overviewCards.map((item) => {
          const Icon = item.icon;
          return (
            <SurfaceCard key={item.title}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-medium text-slate-500">{item.title}</p>
                    <p className="text-[30px] leading-none font-semibold tracking-[-0.03em] text-slate-950 mt-2">{item.value}</p>
                    <p className="text-[13px] text-slate-500 mt-3 leading-5">{item.sub}</p>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-slate-700" />
                  </div>
                </div>
              </CardContent>
            </SurfaceCard>
          );
        })}
      </div>

      <div className="grid xl:grid-cols-[1.08fr_0.98fr_0.88fr] gap-5">
        <SurfaceCard>
          <CardContent className="p-5">
            <SectionTitle title="收集 Inbox" desc="先接住碎片，再决定怎么沉淀。" extra={<Button variant="ghost" className="h-auto px-0 text-slate-500">查看全部</Button>} />
            <div className="space-y-2.5">
              {captureEntries.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className={cn('rounded-[20px] p-3.5 flex gap-3 items-start border border-transparent', item.tone)}>
                    <div className="w-9 h-9 rounded-2xl bg-white flex items-center justify-center shadow-sm shrink-0">
                      <Icon className="w-4 h-4 text-slate-700" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-medium text-slate-900">{item.title}</p>
                      <p className="text-[13px] text-slate-600 leading-5 mt-1">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </SurfaceCard>

        <SurfaceCard>
          <CardContent className="p-5 space-y-5">
            <SectionTitle title="知识统计" desc="更接近真实产品控制台的数据概览。" />
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-4 h-4 text-slate-500" />
                <p className="text-[14px] font-medium text-slate-800">本周新增知识量</p>
              </div>
              <div className="flex items-end gap-2 h-36">
                {weeklyStats.map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end gap-2">
                    <div className="w-full rounded-t-[16px] bg-gradient-to-t from-slate-950 to-slate-700" style={{ height: `${v * 2.6}px` }} />
                    <span className="text-[11px] text-slate-400">{['一', '二', '三', '四', '五', '六', '日'][i]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[14px] font-medium text-slate-800 mb-3">高频热词</p>
              <div className="flex flex-wrap gap-2">
                {hotWords.map((w, i) => (
                  <span
                    key={w}
                    className={cn(
                      'rounded-full px-3 py-1.5 leading-none',
                      i === 0 ? 'text-[17px] bg-slate-950 text-white' : i % 3 === 0 ? 'text-[15px] bg-blue-50 text-blue-800' : 'text-[13px] bg-slate-100 text-slate-700'
                    )}
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </SurfaceCard>

        <SurfaceCard>
          <CardContent className="p-5">
            <SectionTitle title="今日回顾" desc="让知识再次被看到、被理解、被使用。" />
            <div className="space-y-3">
              {reviewItems.map((item) => (
                <div key={item.title} className="rounded-[20px] border border-slate-200 bg-slate-50 p-3.5">
                  <Badge variant="outline" className="rounded-full mb-2 text-[11px]">{item.type}</Badge>
                  <p className="text-[14px] font-medium text-slate-900 leading-5">{item.title}</p>
                  <p className="text-[13px] text-slate-600 mt-2 leading-5">{item.reason}</p>
                </div>
              ))}
              <Button className="w-full rounded-2xl h-10 bg-slate-950 hover:bg-slate-800">开始今日复习</Button>
            </div>
          </CardContent>
        </SurfaceCard>
      </div>
    </PageShell>
  );
}

function InboxPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const filtered = useMemo(() => activeFilter === 'all' ? inboxItems : inboxItems.filter((item) => item.type === activeFilter), [activeFilter]);

  return (
    <PageShell
      title="收集箱"
      subtitle="所有尚未整理的碎片信息，先统一进入这里，再转成正式知识。"
      actions={(
        <>
          <Button variant="outline" className="rounded-2xl h-11 px-4 border-slate-200"><Filter className="w-4 h-4 mr-2" />筛选</Button>
          <Button variant="outline" className="rounded-2xl h-11 px-4 border-slate-200">批量整理</Button>
          <Button className="rounded-2xl h-11 px-4 bg-slate-950 hover:bg-slate-800"><Plus className="w-4 h-4 mr-2" />新增内容</Button>
        </>
      )}
    >
      <SurfaceCard>
        <CardContent className="p-4 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {inboxFilters.map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveFilter(item.key)}
                className={cn(
                  'px-3 py-2 rounded-full text-[13px] border transition font-medium',
                  activeFilter === item.key ? 'bg-slate-950 text-white border-slate-950' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="outline" className="rounded-2xl border-slate-200"><SlidersHorizontal className="w-4 h-4 mr-2" />时间</Button>
            <Button variant="outline" className="rounded-2xl border-slate-200">状态</Button>
          </div>
        </CardContent>
      </SurfaceCard>

      <div className="grid xl:grid-cols-[1.22fr_0.78fr] gap-5">
        <div className="space-y-3.5">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <SurfaceCard key={item.id}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-slate-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-[16px] leading-6 font-semibold tracking-[-0.02em] text-slate-950">{item.title}</h3>
                          <p className="text-[12px] text-slate-500 mt-1">{item.source} · {item.time}</p>
                        </div>
                        <StatusPill tone={getInboxTone(item.status)}>{item.status}</StatusPill>
                      </div>
                      <p className="text-[13px] text-slate-600 leading-6 mt-3">{item.preview}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="rounded-full text-[12px]">#{tag}</Badge>
                        ))}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <Button className="rounded-2xl h-9 bg-slate-950 hover:bg-slate-800">AI整理</Button>
                        <Button variant="outline" className="rounded-2xl h-9 border-slate-200">打标签</Button>
                        <Button variant="outline" className="rounded-2xl h-9 border-slate-200">转为知识卡片</Button>
                        <Button variant="ghost" className="rounded-2xl h-9 text-slate-500"><Trash2 className="w-4 h-4 mr-2" />删除</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </SurfaceCard>
            );
          })}

          <Card className="rounded-[26px] border-dashed border border-slate-300 bg-slate-50 shadow-none">
            <CardContent className="p-4 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="text-[14px] font-medium text-slate-900">已选中 3 条内容</p>
                <p className="text-[13px] text-slate-500 mt-1">可以执行批量整理、批量加标签或归档操作</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Button className="rounded-2xl h-9 bg-slate-950 hover:bg-slate-800">批量整理</Button>
                <Button variant="outline" className="rounded-2xl h-9 border-slate-200">批量加标签</Button>
                <Button variant="outline" className="rounded-2xl h-9 border-slate-200">批量归档</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <SurfaceCard className="h-fit">
          <CardContent className="p-5">
            <SectionTitle title="推荐优先整理" desc="AI 根据相关度、信息密度与复用潜力推荐。" />
            <div className="space-y-3">
              {recommendItems.map((item, idx) => (
                <div key={item.title} className="rounded-[20px] bg-slate-50 border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <StatusPill tone={idx === 0 ? 'amber' : idx === 1 ? 'blue' : 'emerald'}>高价值内容 {idx + 1}</StatusPill>
                      <p className="text-[14px] font-medium text-slate-900 mt-3 leading-5">{item.title}</p>
                      <p className="text-[13px] text-slate-600 mt-2 leading-6">推荐原因：{item.reason}</p>
                    </div>
                    <Sparkles className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </SurfaceCard>
      </div>
    </PageShell>
  );
}

function KnowledgeCardsPage() {
  const [activeTag, setActiveTag] = useState('全部');
  const [activeView, setActiveView] = useState('grid');
  const filtered = useMemo(() => activeTag === '全部' ? knowledgeCards : knowledgeCards.filter((item) => item.tags.includes(activeTag)), [activeTag]);

  return (
    <PageShell
      title="知识卡片"
      subtitle="浏览、筛选与复用已经沉淀完成的知识内容。"
      actions={(
        <>
          <div className="relative w-72 max-w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input placeholder="搜索知识卡片" className="pl-9 rounded-2xl h-11 border-slate-200" />
          </div>
          <Button className="rounded-2xl h-11 px-4 bg-slate-950 hover:bg-slate-800"><Plus className="w-4 h-4 mr-2" />新建卡片</Button>
        </>
      )}
    >
      <SurfaceCard>
        <CardContent className="p-4 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {cardTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={cn(
                  'px-3 py-2 rounded-full text-[13px] border transition font-medium',
                  activeTag === tag ? 'bg-slate-950 text-white border-slate-950' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                )}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {cardViews.map((view) => {
              const Icon = view.icon;
              return (
                <button
                  key={view.key}
                  onClick={() => setActiveView(view.key)}
                  className={cn(
                    'px-3 py-2 rounded-2xl text-[13px] border flex items-center gap-2 transition font-medium',
                    activeView === view.key ? 'bg-slate-950 text-white border-slate-950' : 'bg-white border-slate-200 text-slate-600'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {view.label}
                </button>
              );
            })}
          </div>
        </CardContent>
      </SurfaceCard>

      <div className="grid lg:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <SurfaceCard key={item.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <Badge className="rounded-full text-[12px] bg-slate-950 text-white hover:bg-slate-950">{item.cardType}</Badge>
                    <Badge variant="outline" className="rounded-full text-[12px]">{item.source}</Badge>
                    <StatusPill tone={getCardTone(item.status)}>{item.status}</StatusPill>
                  </div>
                  <h3 className="text-[17px] leading-6 font-semibold tracking-[-0.02em] text-slate-950">{item.title}</h3>
                </div>
                <button className="w-9 h-9 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 text-slate-400" />
                </button>
              </div>
              <p className="text-[13px] text-slate-600 leading-6 mt-3">{item.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="rounded-full text-[12px]">#{tag}</Badge>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 flex-wrap text-[12px] text-slate-500">
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{item.time}</span>
                  <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" />重要度 {item.importance}</span>
                </div>
                <Button variant="ghost" className="rounded-2xl h-8 px-0 text-slate-700">打开卡片 <ArrowUpRight className="w-4 h-4 ml-1" /></Button>
              </div>
            </CardContent>
          </SurfaceCard>
        ))}
      </div>
    </PageShell>
  );
}

function TopicsPage() {
  return (
    <PageShell
      title="主题库"
      subtitle="从内容管理升级到主题沉淀，看到自己在某一领域持续积累了什么。"
      actions={(
        <>
          <div className="relative w-72 max-w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input placeholder="搜索主题" className="pl-9 rounded-2xl h-11 border-slate-200" />
          </div>
          <Button className="rounded-2xl h-11 px-4 bg-slate-950 hover:bg-slate-800"><Plus className="w-4 h-4 mr-2" />新建主题</Button>
        </>
      )}
    >
      <div className="grid xl:grid-cols-[1fr_0.95fr] gap-5">
        <div className="space-y-3.5">
          {topics.map((topic) => (
            <SurfaceCard key={topic.name}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <FolderOpen className="w-4 h-4 text-slate-500" />
                      <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-slate-950">{topic.name}</h3>
                    </div>
                    <p className="text-[13px] text-slate-600 leading-6">{topic.desc}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {topic.keywords.map((k) => (
                        <Badge key={k} variant="secondary" className="rounded-full text-[12px]">{k}</Badge>
                      ))}
                    </div>
                    <div className="mt-4 grid md:grid-cols-2 gap-2 text-[12px] text-slate-500">
                      <span>{topic.count} 条内容</span>
                      <span>最近更新：{topic.update}</span>
                    </div>
                    <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-1.5">AI 主题总结</p>
                      <p className="text-[13px] text-slate-700 leading-6">{topic.summary}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                </div>
              </CardContent>
            </SurfaceCard>
          ))}
        </div>

        <div className="space-y-5">
          <SurfaceCard>
            <CardContent className="p-5 space-y-4">
              <SectionTitle title="主题详情：产品设计" desc="当前最活跃的主题空间。" />
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <p className="text-[13px] text-slate-600 leading-6">围绕需求洞察、解决方案设计、MVP 验证与用户反馈闭环持续积累，是当前最活跃的主题空间。</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-1.5">AI 生成总结</p>
                <p className="text-[13px] text-slate-700 leading-6">近期内容集中在“如何从用户碎片反馈中提炼可执行方案”，并逐步形成了以问题识别与行动化为核心的方法框架。</p>
              </div>
              <div>
                <p className="text-[14px] font-medium text-slate-900 mb-3">该主题下的知识卡片</p>
                <div className="space-y-2">
                  {topicDetailCards.map((item) => (
                    <div key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-[13px] text-slate-700 border border-slate-200/70">{item}</div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/70">
                  <p className="text-[12px] text-slate-500 mb-2">高频标签</p>
                  <div className="flex flex-wrap gap-2">
                    {['需求洞察', '增长', 'MVP'].map((t) => <Badge key={t} className="rounded-full text-[12px] bg-slate-950 text-white hover:bg-slate-950">{t}</Badge>)}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/70">
                  <p className="text-[12px] text-slate-500 mb-2">相关主题推荐</p>
                  <div className="space-y-2 text-[13px] text-slate-700">
                    <p>用户研究</p>
                    <p>创业想法</p>
                    <p>认知模型</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </SurfaceCard>

          <SurfaceCard>
            <CardContent className="p-5 space-y-3">
              <SectionTitle title="AI 推荐归类" desc="主题不是静态文件夹，而是动态生长的知识簇。" />
              <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4 text-[13px] leading-6 text-amber-900">最近有 4 条内容建议归入“用户研究”</div>
              <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4 text-[13px] leading-6 text-blue-900">有 2 条内容同时关联“产品设计”和“创业想法”</div>
            </CardContent>
          </SurfaceCard>
        </div>
      </div>
    </PageShell>
  );
}

function KnowledgeMapPage() {
  const nodeMap = Object.fromEntries(mapNodes.map((n) => [n.id, n]));
  const [activeNode, setActiveNode] = useState('A');
  const selected = nodeMap[activeNode];

  return (
    <PageShell
      title="知识地图"
      subtitle="可视化的双向链接关系网，帮助你发现知识之间的关联，减少知识孤岛。"
      actions={(
        <>
          <Button variant="outline" className="rounded-2xl h-11 px-4 border-slate-200"><Layers3 className="w-4 h-4 mr-2" />关系图谱</Button>
          <Button className="rounded-2xl h-11 px-4 bg-slate-950 hover:bg-slate-800"><Network className="w-4 h-4 mr-2" />热力聚类</Button>
        </>
      )}
    >
      <div className="grid xl:grid-cols-[1.16fr_0.84fr] gap-5">
        <SurfaceCard className="overflow-hidden">
          <CardContent className="p-0">
            <div className="relative h-[640px] bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.10),transparent_20%),radial-gradient(circle_at_80%_10%,rgba(168,85,247,0.10),transparent_18%),radial-gradient(circle_at_80%_75%,rgba(16,185,129,0.10),transparent_20%),linear-gradient(180deg,#fbfcfe_0%,#f2f5fa_100%)]">
              <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {mapEdges.map(([from, to], idx) => {
                  const isActive = from === activeNode || to === activeNode;
                  return (
                    <line
                      key={idx}
                      x1={nodeMap[from].x}
                      y1={nodeMap[from].y}
                      x2={nodeMap[to].x}
                      y2={nodeMap[to].y}
                      stroke={isActive ? '#0f172a' : '#cbd5e1'}
                      strokeOpacity={isActive ? '0.9' : '0.55'}
                      strokeWidth={isActive ? '0.85' : '0.45'}
                      strokeDasharray={isActive ? '0' : '2 2'}
                    />
                  );
                })}
              </svg>
              {mapNodes.map((node) => {
                const active = node.id === activeNode;
                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveNode(node.id)}
                    className={cn(
                      'absolute -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center text-center px-3 transition-all duration-200',
                      active ? 'ring-8 ring-white/70 shadow-[0_22px_50px_rgba(15,23,42,0.22)] scale-105 border-white' : 'shadow-[0_14px_34px_rgba(15,23,42,0.10)] border-white/80 hover:scale-[1.03]',
                      node.color
                    )}
                    style={{ left: `${node.x}%`, top: `${node.y}%`, width: `${node.size}px`, height: `${node.size}px` }}
                  >
                    <span className={cn('font-medium', active ? 'text-[13px] leading-4' : 'text-[12px] leading-4')}>{node.label}</span>
                  </button>
                );
              })}
              <div className="absolute left-5 top-5 rounded-2xl bg-white/85 backdrop-blur border border-white px-4 py-3 shadow-sm">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">当前焦点</p>
                <p className="text-[15px] font-semibold text-slate-950 mt-1">{selected.label}</p>
                <p className="text-[12px] text-slate-500 mt-1">与该节点直接相关的连接已高亮显示</p>
              </div>
            </div>
          </CardContent>
        </SurfaceCard>

        <div className="space-y-5">
          <SurfaceCard>
            <CardContent className="p-5 space-y-4">
              <SectionTitle title="节点详情" desc="点击图谱中的节点，查看其连接和说明。" />
              <div className="rounded-[22px] bg-slate-950 text-white p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Selected Node</p>
                <p className="text-[20px] font-semibold tracking-[-0.02em] mt-2">{selected.label}</p>
                <p className="text-[13px] text-slate-300 leading-6 mt-2">这是当前知识网络中的一个重要节点，可用于展开相关笔记、主题和知识簇。</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <p className="text-[12px] text-slate-500">直接连接</p>
                  <p className="text-[24px] leading-none font-semibold tracking-[-0.03em] text-slate-950 mt-2">
                    {mapEdges.filter(([from, to]) => from === activeNode || to === activeNode).length}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <p className="text-[12px] text-slate-500">关联类型</p>
                  <p className="text-[24px] leading-none font-semibold tracking-[-0.03em] text-slate-950 mt-2">语义/引用</p>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="text-[12px] text-slate-500 mb-2">相关节点</p>
                <div className="flex flex-wrap gap-2">
                  {mapEdges
                    .filter(([from, to]) => from === activeNode || to === activeNode)
                    .map(([from, to], idx) => {
                      const other = from === activeNode ? nodeMap[to] : nodeMap[from];
                      return <Badge key={idx} className="rounded-full text-[12px] bg-slate-950 text-white hover:bg-slate-950">{other.label}</Badge>;
                    })}
                </div>
              </div>
              <Button className="w-full rounded-2xl h-10 bg-slate-950 hover:bg-slate-800">打开对应笔记 <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </CardContent>
          </SurfaceCard>

          <SurfaceCard>
            <CardContent className="p-5 space-y-3.5">
              <SectionTitle title="聚类洞察" desc="AI 自动总结当前知识网络中的核心簇。" />
              <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
                <p className="text-[14px] font-medium text-slate-900">高热度知识簇：收藏后不回看</p>
                <p className="text-[13px] text-slate-600 mt-2 leading-6">关联了回顾机制、用户研究、行动卡和产品设计，是当前最核心的话题中心。</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
                <p className="text-[14px] font-medium text-slate-900">次级知识簇：认知模型</p>
                <p className="text-[13px] text-slate-600 mt-2 leading-6">与阅读笔记和产品设计发生交叉，适合进一步扩展为长期主题。</p>
              </div>
            </CardContent>
          </SurfaceCard>
        </div>
      </div>
    </PageShell>
  );
}

export default function PersonalBrainApp() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    if (activePage === 'home') return <HomePage />;
    if (activePage === 'inbox') return <InboxPage />;
    if (activePage === 'cards') return <KnowledgeCardsPage />;
    if (activePage === 'topics') return <TopicsPage />;
    return <KnowledgeMapPage />;
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f6f8fb_0%,#f2f5f9_100%)] text-slate-900">
      <div className="max-w-[1560px] mx-auto p-4 lg:p-6">
        <div className="grid xl:grid-cols-[252px_minmax(0,1fr)] gap-6">
          <aside className="bg-white/92 backdrop-blur rounded-[30px] shadow-[0_14px_40px_rgba(15,23,42,0.06)] border border-slate-200/80 p-5 min-h-[calc(100vh-48px)] flex flex-col sticky top-6">
            <div className="flex items-center gap-3 mb-8 px-1">
              <div className="w-11 h-11 rounded-2xl bg-slate-950 text-white flex items-center justify-center shadow-sm">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[15px] font-semibold tracking-[-0.02em] text-slate-950">知识库</p>
                <p className="text-[12px] text-slate-500">Personal Brain</p>
              </div>
            </div>

            <div className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActivePage(item.key)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition text-[14px] font-medium',
                      active ? 'bg-slate-950 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-[24px] bg-slate-50 border border-slate-200 p-4">
              <p className="text-[12px] font-medium text-slate-500">今日状态</p>
              <p className="text-[28px] leading-none font-semibold tracking-[-0.03em] text-slate-950 mt-2">8 条待整理</p>
              <Progress value={68} className="h-2 mt-4" />
              <p className="text-[12px] text-slate-500 mt-3 leading-5">本周回顾率 68%，继续保持知识吸收节奏。</p>
            </div>

            <div className="mt-auto pt-6">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-600 hover:bg-slate-100 transition text-[14px] font-medium">
                <Settings className="w-4 h-4" />
                <span>设置</span>
              </button>
            </div>
          </aside>

          <main className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
