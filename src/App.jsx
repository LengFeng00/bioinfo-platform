import React, { useState } from 'react';
import { FileCode, BookOpen, Search, Plus, Github, User, Calendar, Tag, Eye, Heart, MessageSquare, Filter } from 'lucide-react';

const BioinfoSharePlatform = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [postsList, setPostsList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('bioinfo-posts'));
      return Array.isArray(saved) ? saved : null;
    } catch {
      return null;
    }
  });
  const [newPost, setNewPost] = useState({
    type: 'workflow',
    title: '',
    author: '',
    description: '',
    category: 'transcriptomics',
    tags: '',
    code: '',
    content: ''
  });

  // 示例数据
  const initialPosts = [
    {
      id: 1,
      type: 'workflow',
      title: 'RNA-seq差异表达分析完整流程',
      author: 'Dr. Zhang',
      date: '2024-11-28',
      description: '从原始测序数据到差异表达基因，包含质控、比对、定量和统计分析的完整Pipeline',
      tags: ['RNA-seq', 'DESeq2', 'R语言'],
      views: 1240,
      likes: 89,
      comments: 23,
      code: `# RNA-seq差异表达分析流程
library(DESeq2)
library(ggplot2)

# 1. 读取count矩阵
countData <- read.csv("counts.csv", row.names=1)

# 2. 创建样本信息表
colData <- data.frame(
  condition = factor(c(rep("control", 3), rep("treated", 3)))
)

# 3. 构建DESeq对象
dds <- DESeqDataSetFromMatrix(
  countData = countData,
  colData = colData,
  design = ~ condition
)

# 4. 差异表达分析
dds <- DESeq(dds)
res <- results(dds)

# 5. 火山图可视化
plotVolcano <- function(res) {
  df <- as.data.frame(res)
  df$significant <- ifelse(df$padj < 0.05 & abs(df$log2FoldChange) > 1, 
                           "Significant", "Not Significant")
  ggplot(df, aes(x=log2FoldChange, y=-log10(padj), color=significant)) +
    geom_point(alpha=0.6) +
    theme_minimal() +
    labs(title="Volcano Plot", x="Log2 Fold Change", y="-Log10 Adjusted P-value")
}`,
      category: 'transcriptomics'
    },
    {
      id: 2,
      type: 'literature',
      title: '单细胞测序技术最新进展解读',
      author: 'Prof. Li',
      date: '2024-11-25',
      description: '解读Nature最新发表的空间转录组学技术及其在肿瘤异质性研究中的应用',
      tags: ['单细胞', '空间转录组', '肿瘤'],
      views: 890,
      likes: 67,
      comments: 15,
      content: `# 文献解读：空间转录组学新技术

## 研究背景
空间转录组学技术能够在保留组织空间信息的同时获取基因表达数据...

## 核心技术
1. Slide-seq技术原理
2. 数据分析策略
3. 与传统单细胞测序的对比

## 关键发现
- 肿瘤微环境的空间异质性
- 细胞-细胞相互作用网络
- 预后标志物的发现

## 临床意义
该技术为精准医疗提供了新的维度...`,
      category: 'singlecell'
    },
    {
      id: 3,
      type: 'workflow',
      title: '基因组变异检测Pipeline (GATK最佳实践)',
      author: 'Dr. Wang',
      date: '2024-11-20',
      description: '基于GATK的体细胞和胚系突变检测流程，适用于全基因组和外显子测序',
      tags: ['GATK', 'WGS', '变异检测'],
      views: 1560,
      likes: 112,
      comments: 31,
      code: `#!/bin/bash
# GATK变异检测最佳实践流程

# 1. 质控
fastp -i sample_R1.fq.gz -I sample_R2.fq.gz \\
  -o clean_R1.fq.gz -O clean_R2.fq.gz

# 2. 比对到参考基因组
bwa mem -t 8 -R "@RG\\tID:sample\\tSM:sample\\tPL:ILLUMINA" \\
  hg38.fa clean_R1.fq.gz clean_R2.fq.gz | \\
  samtools sort -@ 8 -o sample.sorted.bam

# 3. 标记重复
gatk MarkDuplicates \\
  -I sample.sorted.bam \\
  -O sample.dedup.bam \\
  -M metrics.txt

# 4. BQSR校准
gatk BaseRecalibrator \\
  -R hg38.fa \\
  -I sample.dedup.bam \\
  --known-sites dbsnp.vcf \\
  -O recal_data.table

gatk ApplyBQSR \\
  -R hg38.fa \\
  -I sample.dedup.bam \\
  --bqsr-recal-file recal_data.table \\
  -O sample.recal.bam

# 5. 变异calling
gatk HaplotypeCaller \\
  -R hg38.fa \\
  -I sample.recal.bam \\
  -O variants.vcf.gz

# 6. 变异过滤
gatk VariantFiltration \\
  -R hg38.fa \\
  -V variants.vcf.gz \\
  --filter-expression "QD < 2.0" --filter-name "QD2" \\
  --filter-expression "FS > 60.0" --filter-name "FS60" \\
  -O variants.filtered.vcf.gz`,
      category: 'genomics'
    },
    {
      id: 4,
      type: 'literature',
      title: 'AlphaFold3蛋白质结构预测突破性研究',
      author: 'Dr. Chen',
      date: '2024-11-15',
      description: 'DeepMind最新发布的AlphaFold3在蛋白质-配体相互作用预测上的重大突破',
      tags: ['AlphaFold', '结构生物学', 'AI'],
      views: 2100,
      likes: 156,
      comments: 42,
      content: `# AlphaFold3：蛋白质结构预测的新纪元

## 技术创新
AlphaFold3相比前代的主要改进...

## 应用场景
1. 药物设计与开发
2. 酶工程改造
3. 疾病机制研究

## 实际案例
使用AlphaFold3预测SARS-CoV-2刺突蛋白与抗体的结合...`,
      category: 'structural'
    }
  ];

  const posts = postsList ?? initialPosts;
  const [openId, setOpenId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const copyCode = async (post) => {
    try {
      await navigator.clipboard.writeText(post.code);
      setCopiedId(post.id);
    } catch {
      alert('复制失败，请手动选择代码复制');
    }
  };

  const categories = [
    { id: 'all', name: '全部', icon: FileCode },
    { id: 'transcriptomics', name: '转录组学', icon: FileCode },
    { id: 'genomics', name: '基因组学', icon: FileCode },
    { id: 'singlecell', name: '单细胞', icon: FileCode },
    { id: 'structural', name: '结构生物学', icon: FileCode }
  ];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTab = activeTab === 'all' || post.type === activeTab;
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesTab && matchesCategory;
  });

  // 处理发布新内容
  const handlePublish = () => {
    if (!newPost.title || !newPost.author || !newPost.description) {
      alert('请填写标题、作者和描述！');
      return;
    }

    const post = {
      id: Date.now(),
      type: newPost.type,
      title: newPost.title,
      author: newPost.author,
      date: new Date().toISOString().split('T')[0],
      description: newPost.description,
      tags: newPost.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      views: 0,
      likes: 0,
      comments: 0,
      category: newPost.category
    };

    if (newPost.type === 'workflow' && newPost.code) {
      post.code = newPost.code;
    }
    if (newPost.type === 'literature' && newPost.content) {
      post.content = newPost.content;
    }

    const next = [post, ...posts];
    setPostsList(next);
    try {
      localStorage.setItem('bioinfo-posts', JSON.stringify(next));
    } catch {
      alert('浏览器无法保存，刷新后这条内容会丢失');
    }
    setShowPublishModal(false);
    setNewPost({
      type: 'workflow',
      title: '',
      author: '',
      description: '',
      category: 'transcriptomics',
      tags: '',
      code: '',
      content: ''
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-teal-950 text-white">
        <div className="flex h-1.5" aria-hidden="true">
          {'ATGCGTACCGATGCTAGGCATCGA'.split('').map((base, i) => (
            <span key={i} className={`flex-1 ${{ A: 'bg-emerald-400', T: 'bg-rose-400', G: 'bg-amber-300', C: 'bg-sky-400' }[base]}`} />
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-white/10 p-3 rounded-xl">
                <FileCode className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-wide">生物信息学分享平台</h1>
                <p className="text-sm text-teal-200">Bioinformatics Code & Literature Hub</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowPublishModal(true)}
                className="flex items-center space-x-2 bg-white text-teal-900 font-semibold px-5 py-2.5 rounded-lg hover:bg-teal-100 transition"
              >
                <Plus size={20} />
                <span>发布内容</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 发布内容模态框 */}
      {showPublishModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 onClick={() => setOpenId(openId === post.id ? null : post.id)} className="text-2xl font-bold text-gray-800">发布新内容</h2>
              <button 
                onClick={() => setShowPublishModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* 内容类型选择 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">内容类型</label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setNewPost({...newPost, type: 'workflow'})}
                    className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 transition ${
                      newPost.type === 'workflow'
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <FileCode size={20} />
                    <span>分析流程</span>
                  </button>
                  <button
                    onClick={() => setNewPost({...newPost, type: 'literature'})}
                    className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 transition ${
                      newPost.type === 'literature'
                        ? 'border-green-600 bg-green-50 text-green-600'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <BookOpen size={20} />
                    <span>文献解读</span>
                  </button>
                </div>
              </div>

              {/* 标题 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">标题 *</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  placeholder="输入标题"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* 作者 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">作者 *</label>
                <input
                  type="text"
                  value={newPost.author}
                  onChange={(e) => setNewPost({...newPost, author: e.target.value})}
                  placeholder="输入作者名称"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* 分类 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">分类</label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="transcriptomics">转录组学</option>
                  <option value="genomics">基因组学</option>
                  <option value="singlecell">单细胞</option>
                  <option value="structural">结构生物学</option>
                </select>
              </div>

              {/* 描述 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">描述 *</label>
                <textarea
                  value={newPost.description}
                  onChange={(e) => setNewPost({...newPost, description: e.target.value})}
                  placeholder="简要描述内容"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* 标签 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">标签</label>
                <input
                  type="text"
                  value={newPost.tags}
                  onChange={(e) => setNewPost({...newPost, tags: e.target.value})}
                  placeholder="输入标签，用逗号分隔（如：RNA-seq, Python, 差异表达）"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* 代码（仅分析流程） */}
              {newPost.type === 'workflow' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">代码</label>
                  <textarea
                    value={newPost.code}
                    onChange={(e) => setNewPost({...newPost, code: e.target.value})}
                    placeholder="粘贴您的分析代码..."
                    rows={10}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                  />
                </div>
              )}

              {/* 内容（仅文献解读） */}
              {newPost.type === 'literature' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">文章内容</label>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                    placeholder="输入文献解读内容，支持Markdown格式..."
                    rows={12}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}

              {/* 按钮 */}
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handlePublish}
                  className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  发布
                </button>
                <button
                  onClick={() => setShowPublishModal(false)}
                  className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 lg:sticky lg:top-8">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                <Filter size={18} className="mr-2" />
                分类筛选
              </h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg transition ${
                      selectedCategory === cat.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <cat.icon size={18} />
                    <span className="text-sm">{cat.name}</span>
                  </button>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-3">热门标签</h3>
                <div className="flex flex-wrap gap-2">
                  {['RNA-seq', 'Python', 'R语言', '机器学习', 'GATK', '单细胞'].map(tag => (
                    <button key={tag} onClick={() => setSearchTerm(searchTerm === tag ? '' : tag)} className={`px-3 py-1 rounded-full text-xs transition ${searchTerm === tag ? 'bg-teal-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-3">关于平台</h3>
                <p className="text-sm text-gray-600 mb-4">
                  专注于生物信息学数据分析流程和前沿文献解读的分享社区
                </p>
                <div className="flex space-x-3">
                  <a href="https://github.com/LengFeng00/bioinfo-platform" target="_blank" rel="noreferrer" aria-label="GitHub 仓库" className="text-gray-600 hover:text-blue-600 transition">
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 min-w-0">
            {/* Search and Tabs */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="搜索分析流程、文献或标签..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                    activeTab === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <FileCode size={18} />
                  <span>全部</span>
                </button>
                <button
                  onClick={() => setActiveTab('workflow')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                    activeTab === 'workflow'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <FileCode size={18} />
                  <span>分析流程</span>
                </button>
                <button
                  onClick={() => setActiveTab('literature')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                    activeTab === 'literature'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <BookOpen size={18} />
                  <span>文献解读</span>
                </button>
              </div>
            </div>

            {/* Posts List */}
            <div className="space-y-4">
              {filteredPosts.map(post => (
                <div key={post.id} className="bg-white rounded-xl border border-slate-200 hover:border-teal-300 transition p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        post.type === 'workflow' 
                          ? 'bg-blue-100 text-blue-600' 
                          : 'bg-green-100 text-green-600'
                      }`}>
                        {post.type === 'workflow' ? <FileCode size={20} /> : <BookOpen size={20} />}
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-gray-800 hover:text-blue-600 cursor-pointer">
                          {post.title}
                        </h2>
                        <div className="flex items-center space-x-3 mt-1 text-sm text-gray-500">
                          <span className="flex items-center">
                            <User size={14} className="mr-1" />
                            {post.author}
                          </span>
                          <span className="flex items-center">
                            <Calendar size={14} className="mr-1" />
                            {post.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{post.description}</p>

                  {post.code && (
                    <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 mb-3 overflow-auto max-h-96 text-sm font-mono leading-relaxed">
                      <code>{openId === post.id || post.code.length <= 300 ? post.code : `${post.code.slice(0, 300)}…`}</code>
                    </pre>
                  )}

                  {openId === post.id && post.content && (
                    <div className="border-l-4 border-fuchsia-300 pl-4 mb-3 whitespace-pre-wrap leading-7 text-slate-700">{post.content}</div>
                  )}

                  {(post.code || post.content) && (
                    <div className="flex gap-4 mb-4 text-sm font-medium text-teal-700">
                      <button onClick={() => setOpenId(openId === post.id ? null : post.id)}>
                        {openId === post.id ? '收起' : post.code ? '查看完整代码' : '阅读全文'}
                      </button>
                      {post.code && (
                        <button onClick={() => copyCode(post)}>{copiedId === post.id ? '已复制' : '复制代码'}</button>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs flex items-center">
                          <Tag size={12} className="mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Eye size={16} className="mr-1" />
                        {post.views}
                      </span>
                      <span className="flex items-center">
                        <Heart size={16} className="mr-1" />
                        {post.likes}
                      </span>
                      <span className="flex items-center">
                        <MessageSquare size={16} className="mr-1" />
                        {post.comments}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <Search size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">没有找到匹配的内容</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BioinfoSharePlatform;