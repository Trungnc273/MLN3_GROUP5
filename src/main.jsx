import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUp,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Factory,
  Flag,
  Gavel,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Leaf,
  Menu,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  ClipboardCheck,
  Target,
  Users,
  X,
} from 'lucide-react';
import './styles.css';

const navItems = [
  ['foundation', 'Nền móng'],
  ['political', 'Chính trị'],
  ['economic', 'Kinh tế'],
  ['social', 'Xã hội'],
  ['pillars', '4 trụ cột'],
  ['internal', 'Đối nội'],
  ['external', 'Đối ngoại'],
  ['democracy', 'Dân chủ'],
  ['quiz', 'Quiz'],
  ['summary', 'Tổng kết'],
];

const assets = {
  hero: '/assets/mln-000.jpg',
  party: '/assets/mln-001.jpg',
  digital: '/assets/mln-006.jpg',
  green: '/assets/mln-008.jpg',
  covid: '/assets/mln-009.jpg',
  solidarity: '/assets/mln-010.jpg',
};

const heroStats = [
  ['11', 'chặng nội dung'],
  ['06', 'câu hỏi quiz'],
  ['04', 'trụ cột phát triển'],
];

const storyChapters = [
  ['01', 'Nền móng', 'Điểm xuất phát của tính chính danh và sức mạnh xã hội.', '#foundation'],
  ['02', 'Bản chất', 'Giải mã quyền lực nhân dân trong chính trị, kinh tế, xã hội.', '#political'],
  ['03', 'Vận hành', 'Từ bốn trụ cột đến đối nội, đối ngoại và pháp quyền.', '#pillars'],
  ['04', 'Tự kiểm tra', 'Chốt kiến thức bằng quiz ngắn và thông điệp tổng kết.', '#quiz'],
];

const quizQuestions = [
  { question: 'Quyền lực nhà nước thuộc về ai?', options: ['Một nhóm người', 'Nhân dân', 'Doanh nghiệp', 'Tổ chức quốc tế'], answer: 1, explain: 'Theo bản chất của Nhà nước XHCN Việt Nam, mọi quyền lực nhà nước thuộc về nhân dân.' },
  { question: 'Chức năng đối nội của Nhà nước XHCN là gì?', options: ['Quản lý và phát triển đất nước', 'Chỉ quản lý kinh tế', 'Chỉ quản lý giáo dục', 'Chỉ quản lý văn hóa'], answer: 0, explain: 'Đối nội bao gồm quản lý kinh tế, chính trị, văn hóa, xã hội và bảo đảm trật tự an toàn xã hội.' },
  { question: 'Chức năng đối ngoại của Nhà nước XHCN là gì?', options: ['Chỉ xuất khẩu hàng hóa', 'Bảo vệ Tổ quốc và mở rộng quan hệ quốc tế', 'Chỉ ký hiệp định thương mại', 'Chỉ tham gia tổ chức quốc tế'], answer: 1, explain: 'Nhà nước thực hiện hợp tác quốc tế và bảo vệ chủ quyền quốc gia.' },
  { question: 'Bản chất của Nhà nước XHCN là gì?', options: ['Nhà nước của nhân dân lao động', 'Nhà nước của giai cấp tư sản', 'Nhà nước quân chủ', 'Nhà nước tôn giáo'], answer: 0, explain: 'Nhà nước XHCN đại diện cho lợi ích của giai cấp công nhân và nhân dân lao động.' },
  { question: 'Mục tiêu hoạt động của Nhà nước XHCN là gì?', options: ['Phục vụ thiểu số', 'Xây dựng xã hội công bằng, dân chủ, văn minh', 'Tăng thuế', 'Mở rộng lãnh thổ'], answer: 1, explain: 'Nhà nước hướng tới xây dựng xã hội công bằng, dân chủ, văn minh.' },
  { question: 'Nhân dân thực hiện quyền lực nhà nước bằng cách nào?', options: ['Bầu cử và thông qua cơ quan đại diện', 'Chỉ thông qua mạng xã hội', 'Chỉ thông qua biểu tình', 'Không có quyền'], answer: 0, explain: 'Nhân dân thực hiện quyền lực thông qua bầu cử và các cơ quan đại diện do mình bầu ra.' },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="brand" href="#hero" onClick={() => setOpen(false)}>
        <span className="brand-mark"><Flag size={18} fill="currentColor" /></span>
        <span>MLN131</span>
      </a>
      <nav className={`site-nav ${open ? 'open' : ''}`}>{navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</nav>
      <button className="menu-toggle" type="button" aria-label="Mở menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </header>
  );
}

function SectionHeading({ number, eyebrow, title, children, light = false, center = false }) {
  return <div className={`section-heading ${light ? 'light' : ''} ${center ? 'center' : ''}`}><span className="section-number">{number}</span><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{children && <p className="heading-copy">{children}</p>}</div>;
}

function StoryRail() {
  return (
    <section className="story-rail" aria-label="Lộ trình nội dung">
      <div className="container story-grid reveal">
        {storyChapters.map(([number, title, copy, href]) => (
          <a className="story-card" href={href} key={title}>
            <span>{number}</span>
            <strong>{title}</strong>
            <p>{copy}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function ChapterCta({ href, children }) {
  return <a className="chapter-cta" href={href}><Target size={18} /> {children} <ChevronRight size={18} /></a>;
}

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="texture" />
      <div className="container hero-grid reveal">
        <div className="hero-copy">
          <div className="hero-kicker"><Sparkles size={18} /> Civic atlas / MLN131</div>
          <h1>Nhà nước Xã hội Chủ nghĩa Việt Nam</h1>
          <h2>Một hành trình trực quan về quyền lực nhân dân, pháp quyền và phát triển bền vững.</h2>
          <p>Landing page được dựng như một bảo tàng số: mỗi section là một phòng triển lãm ngắn gọn, có ví dụ, sơ đồ, thẻ ghi nhớ và quiz tương tác để ôn tập nhanh.</p>
          <div className="hero-actions"><a className="btn primary" href="#foundation">Bắt đầu hành trình <ChevronRight size={18} /></a><a className="btn secondary" href="/CHIA MLN NỘI DUNG MKT.pdf" target="_blank" rel="noreferrer">Mở tài liệu PDF</a></div>
          <div className="hero-stats">{heroStats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="orbit-ring" />
          <div className="hero-frame"><img src={assets.hero} alt="" width="900" height="1125" /></div>
          <div className="floating-card top"><Landmark size={22} /> Pháp quyền</div>
          <div className="floating-card mid"><Scale size={22} /> Công bằng</div>
          <div className="floating-card bottom"><Users size={22} /> Nhân dân</div>
        </div>
      </div>
      <div className="ticker"><span>Dân giàu · Nước mạnh · Dân chủ · Công bằng · Văn minh · Nhà nước của Nhân dân · Do Nhân dân · Vì Nhân dân ·</span><span>Dân giàu · Nước mạnh · Dân chủ · Công bằng · Văn minh · Nhà nước của Nhân dân · Do Nhân dân · Vì Nhân dân ·</span></div>
    </section>
  );
}

function Foundation() {
  const cards = [
    { tag: 'Nền tảng 01', icon: <Award />, title: 'Sự lãnh đạo của Đảng Cộng sản Việt Nam', image: assets.party, copy: 'Đảng định hướng chiến lược phát triển đất nước, xây dựng hệ thống chính trị và bảo vệ con đường độc lập dân tộc gắn liền với chủ nghĩa xã hội.', leftTitle: 'Vai trò', left: ['Định hướng chiến lược phát triển đất nước.', 'Hoàn thiện hệ thống chính trị.', 'Lãnh đạo phát triển kinh tế, văn hóa, xã hội.', 'Bảo vệ độc lập và chủ quyền quốc gia.'], rightTitle: 'Dấu ấn thực tiễn', right: ['Chuyển đổi số quốc gia.', 'Phát triển kinh tế xanh.', 'Cải cách hành chính.', 'Phòng chống dịch COVID-19.'] },
    { tag: 'Nền tảng 02', icon: <HeartHandshake />, title: 'Khối đại đoàn kết toàn dân tộc', image: assets.solidarity, copy: 'Nhân dân là chủ thể của quyền lực nhà nước. Sự đoàn kết giữa các dân tộc, tôn giáo và tầng lớp xã hội tạo thành nguồn lực phát triển.', leftTitle: 'Ý nghĩa', left: ['Tạo sức mạnh tổng hợp.', 'Giữ vững ổn định xã hội.', 'Huy động nguồn lực toàn dân.'], rightTitle: 'Biểu hiện', right: ['Xây dựng nông thôn mới.', 'Chung tay vì người nghèo.', 'Hỗ trợ đồng bào thiên tai.', 'Góp ý xây dựng pháp luật.'] },
  ];
  return <section id="foundation" className="section atlas-section"><div className="container reveal"><SectionHeading number="01" eyebrow="Nền móng của Nhà nước XHCN" title="Hai lực đẩy tạo nên tính chính danh">Một bên là định hướng chính trị, một bên là sức mạnh xã hội; khi kết nối, chúng tạo thành nền móng cho Nhà nước của nhân dân.</SectionHeading><div className="foundation-list">{cards.map((card) => <article className="foundation-card" key={card.title}><div className="card-image"><img src={card.image} alt={card.title} width="900" height="620" loading="lazy" /></div><div className="card-content"><span className="pill">{card.tag}</span><div className="card-title-row"><span>{card.icon}</span><h3>{card.title}</h3></div><p>{card.copy}</p><div className="bullet-grid"><BulletGroup title={card.leftTitle} items={card.left} /><BulletGroup title={card.rightTitle} items={card.right} /></div></div></article>)}</div><ChapterCta href="#political">Tiếp tục tới bản chất chính trị</ChapterCta></div></section>;
}

function BulletGroup({ title, items }) {
  return <div><h4>{title}</h4><ul className="clean-list">{items.map((item) => <li key={item}><CheckCircle2 size={16} /> {item}</li>)}</ul></div>;
}

function Political() {
  const items = [
    ['Bản chất giai cấp', 'Mang bản chất của giai cấp công nhân, đại diện cho lợi ích của đa số nhân dân lao động.', <Users />],
    ['Quyền lực nhân dân', 'Quyền lực nhà nước thuộc về nhân dân; Nhà nước hoạt động vì lợi ích chung của xã hội.', <ShieldCheck />],
    ['Tham gia chính sách', 'Người dân góp ý vào dự thảo luật, hiến pháp và chính sách công.', <Gavel />],
    ['Cơ quan đại diện', 'Quốc hội và Hội đồng nhân dân các cấp được bầu trực tiếp bởi nhân dân.', <Building2 />],
  ];
  return <section id="political" className="section warm"><div className="container reveal"><SectionHeading number="02" eyebrow="Bản chất chính trị" title="Quyền lực được đặt ở trung tâm là Nhân dân">Nhà nước xã hội chủ nghĩa khác các kiểu nhà nước bóc lột trong lịch sử ở mục tiêu phục vụ đa số nhân dân, gắn dân chủ với kỷ cương pháp luật.</SectionHeading><div className="people-map"><div className="people-center"><Users size={46} /><strong>Nhân dân</strong><span>chủ thể quyền lực</span></div>{items.map(([title, copy, icon]) => <article key={title} className="map-card"><span>{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><Callout>Luật Đất đai, Luật Căn cước và các dự thảo sửa đổi Hiến pháp được công khai lấy ý kiến nhân dân trước khi ban hành.</Callout><ChapterCta href="#economic">Xem tiếp bản chất kinh tế</ChapterCta></div></section>;
}

function Economic() {
  const items = [['Phát triển bền vững', 'Tăng trưởng kinh tế gắn với tiến bộ xã hội và bảo vệ môi trường.', <CircleDot />], ['Giảm chênh lệch', 'Thu hẹp khác biệt giàu nghèo, vùng miền và cơ hội tiếp cận dịch vụ.', <Leaf />], ['An sinh xã hội', 'Hỗ trợ người lao động, hộ kinh doanh và doanh nghiệp khi khó khăn.', <HeartHandshake />], ['Nhóm yếu thế', 'Đầu tư giáo dục, y tế, giao thông và hỗ trợ nhóm dễ tổn thương.', <Scale />]];
  return <section id="economic" className="section"><div className="container reveal"><div className="split"><SectionHeading number="03" eyebrow="Bản chất kinh tế" title="Tăng trưởng không tách khỏi công bằng xã hội">Nhà nước quản lý và điều tiết kinh tế để phát triển lực lượng sản xuất, bảo đảm an sinh và hướng lợi ích phát triển về phía nhân dân.</SectionHeading><div className="image-stack"><img src={assets.digital} alt="Chuyển đổi số" width="760" height="500" loading="lazy" /><img src={assets.green} alt="Kinh tế xanh" width="760" height="500" loading="lazy" /></div></div><FeatureGrid items={items} /><Callout>Trong đại dịch COVID-19, Nhà nước triển khai các gói hỗ trợ tài chính cho doanh nghiệp, người lao động và hộ kinh doanh bị ảnh hưởng.</Callout><ChapterCta href="#social">Đi tới chiều sâu văn hóa - xã hội</ChapterCta></div></section>;
}

function Social() {
  const items = [['Học tập', 'Tạo điều kiện cho mọi người được học tập và phát triển.', <GraduationCap />], ['Vùng miền', 'Thu hẹp khoảng cách giữa các vùng miền.', <HeartHandshake />], ['Bản sắc', 'Bảo tồn bản sắc văn hóa dân tộc.', <BookOpen />], ['Văn minh', 'Xây dựng xã hội văn minh và tiến bộ.', <ShieldCheck />], ['Nhân văn', 'Hỗ trợ sinh viên, hộ nghèo, đồng bào dân tộc thiểu số.', <Users />]];
  return <section id="social" className="section red-section"><div className="texture" /><div className="container reveal"><SectionHeading number="04" eyebrow="Bản chất văn hóa - xã hội" title="Phát triển toàn diện con người" light center>Không chỉ phát triển kinh tế, Nhà nước XHCN còn nâng cao đời sống văn hóa, giáo dục, y tế và bảo đảm công bằng xã hội.</SectionHeading><div className="social-grid">{items.map(([title, copy, icon]) => <article key={title}><span>{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><Callout light>Xây dựng trường học vùng cao, cấp bảo hiểm y tế cho hộ nghèo và hỗ trợ sinh viên có hoàn cảnh khó khăn.</Callout></div></section>;
}

function Pillars() {
  const pillars = [
    ['Kinh tế', 'Công nghiệp hóa, hiện đại hóa; hội nhập quốc tế; phát triển nền kinh tế độc lập, tự chủ nhưng mở cửa với thế giới.', <Leaf />],
    ['Chính trị', 'Xây dựng Nhà nước pháp quyền XHCN, bảo đảm quyền dân chủ và tăng cường sự tham gia của người dân.', <Landmark />],
    ['Văn hóa', 'Giữ gìn bản sắc dân tộc, phát triển giáo dục, khoa học công nghệ và con người Việt Nam toàn diện.', <BookOpen />],
    ['Xã hội', 'Bảo đảm an sinh, chăm sóc sức khỏe, giảm nghèo bền vững và không để ai bị bỏ lại phía sau.', <HeartHandshake />],
  ];
  return <section id="pillars" className="section pillars-section"><div className="container reveal"><SectionHeading number="05" eyebrow="4 trụ cột" title="Một kiến trúc phát triển toàn diện" center>Bốn trụ cột liên kết như một hệ khung: kinh tế tạo nguồn lực, chính trị tạo ổn định, văn hóa tạo bản sắc, xã hội tạo công bằng.</SectionHeading><FeatureGrid items={pillars} /></div></section>;
}

function InternalExternal() {
  const internal = ['Quản lý kinh tế', 'Phát triển giáo dục', 'Chăm sóc sức khỏe', 'Phát triển văn hóa', 'Khoa học công nghệ', 'Bảo vệ môi trường'];
  const external = ['Thiết lập quan hệ hợp tác với các nước.', 'Hội nhập kinh tế quốc tế.', 'Bảo vệ chủ quyền lãnh thổ.', 'Góp phần giữ gìn hòa bình và ổn định khu vực, thế giới.', 'Tham gia Liên Hợp Quốc, ASEAN, WTO và hoạt động gìn giữ hòa bình.'];
  return <><section id="internal" className="section"><div className="container reveal"><SectionHeading number="06" eyebrow="Chức năng đối nội" title="Bộ điều phối phát triển đất nước" center /><div className="function-wheel"><div className="wheel-center"><Factory size={36} />Đối nội</div>{internal.map((item) => <div key={item} className="wheel-item">{item}</div>)}</div></div></section><section id="external" className="section warm"><div className="container reveal"><div className="split reverse"><div className="image-card"><img src={assets.covid} alt="Hội nhập và bảo vệ Tổ quốc" width="900" height="620" loading="lazy" /></div><div><SectionHeading number="07" eyebrow="Chức năng đối ngoại" title="Hội nhập, hợp tác và bảo vệ Tổ quốc" /><ul className="statement-list">{external.map((item) => <li key={item}><Globe2 size={18} /> {item}</li>)}</ul></div></div></div></section></>;
}

function DemocracyLaw() {
  const lawItems = [['Hiến pháp và pháp luật', 'Quản lý xã hội bằng pháp luật, bảo đảm kỷ cương.', <Gavel />], ['Kiểm soát quyền lực', 'Quyền lực được phân công, phối hợp và kiểm soát.', <Scale />], ['Quyền công dân', 'Bảo đảm công lý, quyền con người và quyền công dân.', <ShieldCheck />], ['Minh bạch hóa', 'Cải cách hành chính, chuyển đổi số, nâng cao hiệu quả.', <Landmark />]];
  return <><section id="democracy" className="section democracy-section"><div className="container reveal"><SectionHeading number="08" eyebrow="Dân chủ xã hội chủ nghĩa" title="Dân chủ là bản chất, pháp luật là phương thức" center>Dân chủ trong Nhà nước XHCN không đứng riêng lẻ; nó vận hành thông qua thiết chế đại diện, góp ý trực tiếp và khuôn khổ pháp quyền.</SectionHeading><div className="compare-grid"><article><Star size={26} /><h3>Dân chủ trực tiếp</h3><p>Nhân dân trực tiếp thảo luận, góp ý, phản ánh kiến nghị và tham gia quyết định những vấn đề ở cơ sở.</p></article><article><Star size={26} /><h3>Dân chủ đại diện</h3><p>Nhân dân thực hiện quyền lực thông qua Quốc hội, Hội đồng nhân dân và các đại biểu do mình bầu ra.</p></article></div></div></section><section id="law-state" className="section warm"><div className="container reveal"><SectionHeading number="09" eyebrow="Nhà nước pháp quyền XHCN" title="Kỷ cương để bảo vệ quyền làm chủ" center /><FeatureGrid items={lawItems} /></div></section></>;
}

function FeatureGrid({ items }) {
  return <div className="feature-grid">{items.map(([title, copy, icon], index) => <article key={title} className="feature-card"><div className="feature-icon">{icon}</div><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>;
}

function Callout({ children, light = false }) {
  return <div className={`example-box ${light ? 'light' : ''}`}><strong>Ghi nhớ từ tài liệu:</strong> {children}</div>;
}

function Quiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = quizQuestions.reduce((total, item, index) => total + (answers[index] === item.answer ? 1 : 0), 0);
  const percent = Math.round((score / quizQuestions.length) * 100);

  return <section id="quiz" className="section quiz-section"><div className="texture" /><div className="container reveal"><div className="quiz-shell"><div className="quiz-intro"><SectionHeading number="10" eyebrow="Mini quiz tương tác" title="Kiểm tra nhanh trước khi rời bảo tàng" light>Bộ câu hỏi được lấy từ Section 7 trong file PDF, giúp bạn tự kiểm tra các khái niệm chính.</SectionHeading><div className="score-card"><ClipboardCheck size={34} /><strong>{submitted ? `${score}/${quizQuestions.length}` : `${Object.keys(answers).length}/${quizQuestions.length}`}</strong><span>{submitted ? `Điểm số: ${percent}%` : 'Câu đã chọn'}</span></div></div><div className="quiz-list">{quizQuestions.map((item, questionIndex) => <article className="quiz-card" key={item.question}><div className="quiz-question"><span>Câu {questionIndex + 1}</span><h3>{item.question}</h3></div><div className="quiz-options">{item.options.map((option, optionIndex) => { const selected = answers[questionIndex] === optionIndex; const correct = submitted && optionIndex === item.answer; const wrong = submitted && selected && optionIndex !== item.answer; return <button key={option} type="button" className={`quiz-option ${selected ? 'selected' : ''} ${correct ? 'correct' : ''} ${wrong ? 'wrong' : ''}`} disabled={submitted} onClick={() => setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))}><span>{String.fromCharCode(65 + optionIndex)}</span>{option}</button>; })}</div>{submitted && <p className="quiz-explain">{item.explain}</p>}</article>)}</div><div className="quiz-actions">{!submitted ? <button className="btn primary" type="button" disabled={Object.keys(answers).length !== quizQuestions.length} onClick={() => setSubmitted(true)}>Nộp bài quiz</button> : <button className="btn secondary solid" type="button" onClick={() => { setAnswers({}); setSubmitted(false); }}>Làm lại quiz</button>}{!submitted && <p>Hãy chọn đủ {quizQuestions.length} câu để nộp bài.</p>}</div></div></div></section>;
}

function Summary() {
  return <section id="summary" className="summary"><div className="texture" /><div className="container reveal"><span className="section-number">11</span><p className="eyebrow">Tổng kết</p><h2>Điểm đến của toàn bộ hành trình</h2><blockquote>“Dân giàu, nước mạnh, dân chủ, công bằng, văn minh”</blockquote><p>Nhà nước XHCN Việt Nam đặt con người làm trung tâm, kết hợp dân chủ, pháp quyền, công bằng xã hội và phát triển bền vững.</p><a className="btn primary" href="#hero">Quay lại đầu trang <ArrowUp size={18} /></a></div></section>;
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const onScroll = () => setShow(window.scrollY > 600); window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll); }, []);
  return <button className={`back-top ${show ? 'show' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Quay lại đầu trang"><ArrowUp size={22} /></button>;
}

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.14 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <><Header /><main id="main-content"><Hero /><StoryRail /><Foundation /><Political /><Economic /><Social /><Pillars /><InternalExternal /><DemocracyLaw /><Quiz /><Summary /></main><footer className="footer">MLN131 · Civic Atlas · Nhà nước Xã hội Chủ nghĩa Việt Nam</footer><BackToTop /></>;
}

createRoot(document.getElementById('root')).render(<App />);
