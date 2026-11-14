import { useEffect, useState } from 'react'
import { getSiteContent } from '../data/siteContent.i18n'
import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, parseLanguageCode, type LanguageCode } from '../i18n/language'
import styles from './AcademicHome.module.css'

const copy = {
  en: {
    skip: 'Skip to content', navLabel: 'Main navigation', about: 'About', research: 'Research', publications: 'Publications', education: 'Education', contact: 'Contact',
    personal: 'Personal space', language: 'Language', eyebrow: 'UNIVERSITY OF SCIENCE AND TECHNOLOGY OF CHINA',
    name: 'Fei Zha', chineseName: '查飞', role: 'M.S. Student · Department of Mathematics',
    introduction: 'I am a master’s student at the University of Science and Technology of China, advised by Prof. Juyong Zhang. My research focuses on 3D vision and diffusion-based generation.',
    background: 'I received my B.S. in Computational Mathematics from USTC, where I was part of the Graphics & Geometric Computing Lab.',
    email: 'Email me', github: 'GitHub', researchLabel: 'RESEARCH INTERESTS', interestOne: '3D vision', interestTwo: 'Diffusion & generation',
    researchIntro: 'I am interested in visual computing and generative methods, with a particular focus on 3D representations and editing.',
    topics: [
      { number: '01', title: '3D vision', description: 'Representations and methods for understanding and editing 3D assets.' },
      { number: '02', title: 'Generative models', description: 'Diffusion and flow-based approaches to visual generation.' },
      { number: '03', title: 'Scientific machine learning', description: 'Neural operators and pre-training for partial differential equations.' }
    ],
    publicationsIntro: 'Selected publications', paper: 'Paper', project: 'Project page', code: 'Code',
    educationIntro: 'Academic background', master: 'M.S. Student, Department of Mathematics', bachelor: 'B.S. in Computational Mathematics', present: '2025 – Present', honors: 'Honors & awards',
    awards: ['Freshman Scholarship, Silver Prize', 'University Outstanding Scholarship, Silver Prize', 'National Encouragement Scholarship', 'Second Prize, National College Students Mathematics Competition (Anhui Division)'],
    contactIntro: 'Get in touch', contactBody: 'For research discussions or collaboration, please feel free to reach out by email.',
    footer: 'Fei Zha · University of Science and Technology of China', backTop: 'Back to top'
  },
  zh: {
    skip: '跳至正文', navLabel: '主导航', about: '关于', research: '研究方向', publications: '论文', education: '教育经历', contact: '联系',
    personal: '个人空间', language: '语言切换', eyebrow: '中国科学技术大学',
    name: '查飞', chineseName: 'Fei Zha', role: '硕士研究生 · 数学学院',
    introduction: '我目前是中国科学技术大学的硕士研究生，师从张举勇教授。我的研究方向主要包括三维视觉与基于扩散模型的生成。',
    background: '我在中国科学技术大学获得计算数学学士学位，本科期间在图形与几何计算实验室学习。',
    email: '发送邮件', github: 'GitHub', researchLabel: '研究兴趣', interestOne: '三维视觉', interestTwo: '扩散与生成',
    researchIntro: '我关注视觉计算与生成方法，尤其是三维表示与编辑。',
    topics: [
      { number: '01', title: '三维视觉', description: '三维资产理解与编辑的表示和方法。' },
      { number: '02', title: '生成模型', description: '基于扩散与流模型的视觉生成方法。' },
      { number: '03', title: '科学机器学习', description: '面向偏微分方程的神经算子与预训练。' }
    ],
    publicationsIntro: '部分研究论文', paper: '论文', project: '项目主页', code: '代码',
    educationIntro: '教育背景', master: '硕士研究生，数学学院', bachelor: '计算数学学士', present: '2025 – 至今', honors: '荣誉与奖励',
    awards: ['新生奖学金银奖', '校优秀奖学金银奖', '国家励志奖学金', '全国大学生数学竞赛安徽赛区二等奖'],
    contactIntro: '欢迎联系', contactBody: '如有研究交流或合作意向，欢迎通过邮件与我联系。',
    footer: '查飞 · 中国科学技术大学', backTop: '回到顶部'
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
  const content = getSiteContent(language)
  const papers = [...content.publications].sort((a, b) => Number(b.year) - Number(a.year))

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
      <a className={styles.skip} href="#about">{text.skip}</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#top" aria-label={text.name}>
            <span className={styles.brandMark}>F<span>.</span>Z</span>
            <span className={styles.brandName}>Fei Zha <small>查飞</small></span>
          </a>
          <nav className={styles.nav} aria-label={text.navLabel}>
            <a href="#about">{text.about}</a><a href="#research">{text.research}</a><a href="#publications">{text.publications}</a><a href="#education">{text.education}</a><a href="#contact">{text.contact}</a>
          </nav>
          <div className={styles.headerActions}>
            <div className={styles.language} role="group" aria-label={text.language}>
              <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
              <span aria-hidden="true">/</span>
              <button type="button" aria-pressed={language === 'zh'} onClick={() => setLanguage('zh')}>中</button>
            </div>
            <a className={styles.personalLink} href="?view=personal">{text.personal} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </header>

      <main className={styles.container}>
        <section className={styles.hero} id="about" aria-labelledby="name-heading">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span className={styles.eyebrowLine} />{text.eyebrow}</p>
            <h1 id="name-heading">{text.name} <span>{text.chineseName}</span></h1>
            <p className={styles.role}>{text.role}</p>
            <div className={styles.bio}>
              <p>{text.introduction}</p>
              <p>{text.background}</p>
            </div>
            <div className={styles.heroLinks}>
              <a className={styles.emailButton} href="mailto:zf210033@mail.ustc.edu.cn">{text.email} <span aria-hidden="true">↗</span></a>
              <a className={styles.textLink} href="https://github.com/Char-1232323" target="_blank" rel="noreferrer">{text.github} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <aside className={styles.focusCard} aria-label={text.researchLabel}>
            <div className={styles.focusTop}><span>{text.researchLabel}</span><span>FZ / 01</span></div>
            <div className={styles.diagram} aria-hidden="true">
              <svg viewBox="0 0 260 230" fill="none">
                <circle cx="130" cy="114" r="79" stroke="currentColor" strokeWidth="0.8" />
                <ellipse cx="130" cy="114" rx="79" ry="27" stroke="currentColor" strokeWidth="0.8" />
                <ellipse cx="130" cy="114" rx="32" ry="79" stroke="currentColor" strokeWidth="0.8" />
                <ellipse cx="130" cy="114" rx="79" ry="52" stroke="currentColor" strokeWidth="0.8" transform="rotate(-35 130 114)" />
                <path d="M49 114h162M130 33v162M69 58l122 112M191 58L69 170" stroke="currentColor" strokeWidth="0.6" opacity=".5" />
                <circle cx="130" cy="114" r="4" fill="currentColor" /><circle cx="193" cy="68" r="3" fill="currentColor" /><circle cx="74" cy="165" r="3" fill="currentColor" />
              </svg>
            </div>
            <div className={styles.focusBottom}><span>01 / {text.interestOne}</span><span>02 / {text.interestTwo}</span></div>
          </aside>
        </section>

        <section className={styles.section} id="research" aria-labelledby="research-heading">
          <div className={styles.sectionAside}><span>01 /</span><h2 id="research-heading">{text.research}</h2></div>
          <div><p className={styles.sectionLead}>{text.researchIntro}</p><div className={styles.topics}>
            {text.topics.map((topic) => <article className={styles.topic} key={topic.number}><span className={styles.topicNumber}>{topic.number}</span><h3>{topic.title}</h3><p>{topic.description}</p></article>)}
          </div></div>
        </section>

        <section className={styles.section} id="publications" aria-labelledby="publications-heading">
          <div className={styles.sectionAside}><span>02 /</span><h2 id="publications-heading">{text.publications}</h2></div>
          <div><p className={styles.sectionKicker}>{text.publicationsIntro}</p>
            {papers.map((item) => <article className={styles.paper} key={item.title}>
              <div className={styles.paperYear}>{item.year}</div>
              <div className={styles.paperBody}>
                <p className={styles.venue}>{item.venue.replace(' (Easy3E)', '').replace(' (MoE-POT)', '')}</p>
                <h3>{item.title}</h3>
                <p className={styles.authors}>{item.authors.map((author, i) => <span key={author}>{author === 'Fei Zha' ? <strong>{author}</strong> : author}{i < item.authors.length - 1 ? ', ' : ''}</span>)}</p>
                <div className={styles.paperLinks}>
                  <a href={item.link} target="_blank" rel="noreferrer">{text.paper} <span aria-hidden="true">↗</span></a>
                  {item.year === '2026' ? <a href="https://ustc3dv.github.io/Easy3E/" target="_blank" rel="noreferrer">{text.project} <span aria-hidden="true">↗</span></a> : <a href="https://github.com/haiyangxin/MoEPOT" target="_blank" rel="noreferrer">{text.code} <span aria-hidden="true">↗</span></a>}
                </div>
              </div>
            </article>)}
          </div>
        </section>

        <section className={styles.section} id="education" aria-labelledby="education-heading">
          <div className={styles.sectionAside}><span>03 /</span><h2 id="education-heading">{text.education}</h2></div>
          <div><p className={styles.sectionKicker}>{text.educationIntro}</p>
            <div className={styles.educationItem}><span>{text.present}</span><div><h3>{text.master}</h3><p>{language === 'en' ? 'University of Science and Technology of China' : '中国科学技术大学'}</p></div></div>
            <div className={styles.educationItem}><span>2021 – 2025</span><div><h3>{text.bachelor}</h3><p>{language === 'en' ? 'University of Science and Technology of China' : '中国科学技术大学'}</p></div></div>
            <div className={styles.awards}><h3>{text.honors}</h3><ul>{text.awards.map((award) => <li key={award}>{award}</li>)}</ul></div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.contact}`} id="contact" aria-labelledby="contact-heading">
          <div className={styles.sectionAside}><span>04 /</span><h2 id="contact-heading">{text.contact}</h2></div>
          <div><p className={styles.sectionKicker}>{text.contactIntro}</p><p className={styles.contactBody}>{text.contactBody}</p><a className={styles.contactEmail} href="mailto:zf210033@mail.ustc.edu.cn">zf210033@mail.ustc.edu.cn <span aria-hidden="true">↗</span></a></div>
        </section>
      </main>
      <footer className={styles.footer}><div><span>© {new Date().getFullYear()} {text.footer}</span><a href="#top">{text.backTop} ↑</a></div></footer>
    </div>
  )
}

export default AcademicHome
