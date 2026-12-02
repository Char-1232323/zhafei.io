import { useEffect, useState } from 'react'
import avatar from '../assets/avatar.jpg'
import { getSiteContent } from '../data/siteContent.i18n'
import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, parseLanguageCode, type LanguageCode } from '../i18n/language'
import styles from './AcademicHome.module.css'

const email = 'zf210033@mail.ustc.edu.cn'
const emailLink = `mailto:${email}`

const copy = {
  en: {
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    about: 'About',
    research: 'Research',
    publications: 'Publications',
    internship: 'Internship',
    education: 'Education',
    contact: 'Contact',
    personal: 'Personal space',
    language: 'Language',
    name: 'Fei Zha',
    alternateName: '查飞',
    alternateLanguage: 'zh',
    avatarAlt: 'Portrait of Fei Zha',
    role: 'M.S. student, Department of Mathematics',
    university: 'University of Science and Technology of China',
    introduction: 'I am advised by Prof. Juyong Zhang. My research focuses on 3D vision and diffusion-based generation.',
    background: 'I received my B.S. in Computational Mathematics from USTC, where I was part of the Graphics & Geometric Computing Lab.',
    email: 'Email',
    researchIntro: 'I am interested in visual computing and generative methods, with a particular focus on 3D representations and editing.',
    topics: [
      { title: '3D vision', description: 'Representations and methods for understanding and editing 3D assets.' },
      { title: 'Generative models', description: 'Diffusion and flow-based approaches to visual generation.' },
      { title: 'Scientific machine learning', description: 'Neural operators and pre-training for partial differential equations.' }
    ],
    paper: 'Paper',
    project: 'Project page',
    equalContribution: '* Equal contribution',
    internshipEmployer: 'Tencent IEG-BST Creative Center',
    internshipPeriod: 'Jul 2026 – Present',
    internshipSummary: 'I build datasets and evaluation benchmarks for streaming video generation in games and investigate memory mechanisms and few-step distillation methods.',
    bachelor: 'B.S. in Computational Mathematics',
    present: '2025 – Present',
    honors: 'Honors and awards',
    awards: [
      'Freshman Scholarship, Silver Prize',
      'University Outstanding Scholarship, Silver Prize',
      'National Encouragement Scholarship',
      'Second Prize, National College Students Mathematics Competition (Anhui Division)'
    ],
    contactBody: 'For research discussions or collaboration, please feel free to reach out by email.',
    backTop: 'Back to top'
  },
  zh: {
    skip: '跳至正文',
    navLabel: '主导航',
    about: '关于',
    research: '研究方向',
    publications: '论文',
    internship: '实习经历',
    education: '教育经历',
    contact: '联系',
    personal: '个人空间',
    language: '语言切换',
    name: '查飞',
    alternateName: 'Fei Zha',
    alternateLanguage: 'en',
    avatarAlt: '查飞的头像',
    role: '数学学院硕士研究生',
    university: '中国科学技术大学',
    introduction: '我师从张举勇教授，主要研究三维视觉与基于扩散模型的生成方法。',
    background: '我在中国科学技术大学获得计算数学学士学位，本科期间在图形与几何计算实验室学习。',
    email: '邮箱',
    researchIntro: '我关注视觉计算与生成方法，尤其是三维表示与编辑。',
    topics: [
      { title: '三维视觉', description: '三维资产理解与编辑的表示和方法。' },
      { title: '生成模型', description: '基于扩散与流模型的视觉生成方法。' },
      { title: '科学机器学习', description: '面向偏微分方程的神经算子与预训练。' }
    ],
    paper: '论文',
    project: '项目主页',
    equalContribution: '* 同等贡献',
    internshipEmployer: '腾讯 IEG-BST 创想中心',
    internshipPeriod: '2026 年 7 月至今',
    internshipSummary: '围绕游戏场景下的流式视频生成，构建数据集与评测基准，并探索记忆机制和少步蒸馏方法。',
    bachelor: '计算数学学士',
    present: '2025 – 至今',
    honors: '荣誉与奖励',
    awards: ['新生奖学金银奖', '校优秀奖学金银奖', '国家励志奖学金', '全国大学生数学竞赛安徽赛区二等奖'],
    contactBody: '如有研究交流或合作意向，欢迎通过邮件与我联系。',
    backTop: '回到顶部'
  }
} as const

function initialLanguage(): LanguageCode {
  try {
    return parseLanguageCode(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)) ?? DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

function AcademicHome() {
  const [language, setLanguage] = useState<LanguageCode>(initialLanguage)
  const text = copy[language]
  const papers = [...getSiteContent(language).publications].sort((a, b) => Number(b.year) - Number(a.year))

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'zh' ? '查飞 | 学术主页' : 'Fei Zha | Academic Homepage'
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      // Language switching remains available when storage is blocked.
    }
  }, [language])

  return (
    <div className={styles.page} id="top">
      <a className={styles.skip} href="#main-content">{text.skip}</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#top">{text.name}</a>
          <nav className={styles.nav} aria-label={text.navLabel}>
            <a href="#about">{text.about}</a>
            <a href="#research">{text.research}</a>
            <a href="#publications">{text.publications}</a>
            <a href="#internship">{text.internship}</a>
            <a href="#education">{text.education}</a>
            <a href="#contact">{text.contact}</a>
          </nav>
          <div className={styles.headerActions}>
            <div className={styles.language} role="group" aria-label={text.language}>
              <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
              <button type="button" lang="zh" aria-pressed={language === 'zh'} onClick={() => setLanguage('zh')}>中</button>
            </div>
            <a href="?view=personal">{text.personal}</a>
          </div>
        </div>
      </header>

      <main className={styles.container} id="main-content" tabIndex={-1}>
        <section className={styles.hero} id="about" aria-labelledby="name-heading">
          <img className={styles.avatar} src={avatar} alt={text.avatarAlt} width={368} height={368} />
          <div className={styles.identity}>
            <h1 id="name-heading" className={styles.name}>
              {text.name} <span lang={text.alternateLanguage}>{text.alternateName}</span>
            </h1>
            <p className={styles.position}>{text.role}</p>
            <p className={styles.affiliation}>{text.university}</p>
          </div>
          <div className={styles.bio}>
            <p>{text.introduction}</p>
            <p>{text.background}</p>
            <div className={styles.heroLinks}>
              <a href={emailLink}>{text.email}</a>
              <a href="https://github.com/Char-1232323" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </section>

        <section className={styles.section} id="research" aria-labelledby="research-heading">
          <h2 id="research-heading">{text.research}</h2>
          <div>
            <p className={styles.sectionIntro}>{text.researchIntro}</p>
            <ul className={styles.topics} role="list">
              {text.topics.map((topic) => (
                <li key={topic.title}>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} id="publications" aria-labelledby="publications-heading">
          <h2 id="publications-heading">{text.publications}</h2>
          <div>
            {papers.some((paper) => paper.equalContributionAuthors?.length) && (
              <p className={styles.contributionNote}>{text.equalContribution}</p>
            )}
            {papers.map((paper) => (
              <article className={styles.paper} key={paper.title}>
                <div className={styles.paperDetails}>
                  <p className={styles.venue} lang="en">{paper.venue.replace(' (Easy3E)', '').replace(' (MoE-POT)', '')}</p>
                  <h3 lang="en">{paper.title}</h3>
                  <p className={styles.authors} lang="en">
                    {paper.authors.map((author, index) => (
                      <span key={author}>
                        {author === 'Fei Zha' ? <strong>{author}</strong> : author}
                        {paper.equalContributionAuthors?.includes(author) && <sup>*</sup>}
                        {index < paper.authors.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                  <div className={styles.paperLinks}>
                    <a href={paper.link} target="_blank" rel="noreferrer">{text.paper}</a>
                    {paper.projectUrl && (
                      <a href={paper.projectUrl} target="_blank" rel="noreferrer">{text.project}</a>
                    )}
                    {paper.repositoryUrl && (
                      <a href={paper.repositoryUrl} target="_blank" rel="noreferrer">GitHub</a>
                    )}
                  </div>
                </div>
                {paper.image && (
                  <img
                    className={styles.paperImage}
                    src={paper.image.src}
                    alt={paper.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="internship" aria-labelledby="internship-heading">
          <h2 id="internship-heading">{text.internship}</h2>
          <div className={styles.timelineItem}>
            <span>{text.internshipPeriod}</span>
            <div>
              <h3>{text.internshipEmployer}</h3>
              <p>{text.internshipSummary}</p>
            </div>
          </div>
        </section>

        <section className={styles.section} id="education" aria-labelledby="education-heading">
          <h2 id="education-heading">{text.education}</h2>
          <div>
            <div className={styles.timelineItem}>
              <span>{text.present}</span>
              <div>
                <h3>{text.role}</h3>
                <p>{text.university}</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <span>2021 – 2025</span>
              <div>
                <h3>{text.bachelor}</h3>
                <p>{text.university}</p>
              </div>
            </div>
            <div className={styles.awards}>
              <h3>{text.honors}</h3>
              <ul>
                {text.awards.map((award) => <li key={award}>{award}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section} id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">{text.contact}</h2>
          <div>
            <p className={styles.sectionIntro}>{text.contactBody}</p>
            <a className={styles.contactEmail} href={emailLink}>{email}</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© {new Date().getFullYear()} {text.name} · {text.university}</span>
          <a href="#top">{text.backTop}</a>
        </div>
      </footer>
    </div>
  )
}

export default AcademicHome
