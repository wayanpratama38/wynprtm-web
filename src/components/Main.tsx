import { Link } from 'react-router-dom';
import { ArrowUpDown, Award, CirclePile, Ellipsis, FolderOpenDot, Info, NotebookPen, Search } from "lucide-react";
import profilePic from '../assets/profile.jpg';
import javascript from '../assets/tech-stack/javascript.svg'
import typescript from '../assets/tech-stack/typescript.svg';
import aws from '../assets/tech-stack/aws.svg';
import gcp from '../assets/tech-stack/gcp.svg';
import git from '../assets/tech-stack/git.svg';
import kotlin from '../assets/tech-stack/kotlin.svg';
import expressjs from '../assets/tech-stack/expressjs.svg';
import nodejs from '../assets/tech-stack/nodejs.svg';
import codingcamp from '../assets/achivement/codingcamp.png';
import bangkit from '../assets/achivement/bangkit.png'
import idcamp from '../assets/achivement/idcamp.png'
import untan from '../assets/achivement/untan.png'
import qtancy from '../assets/project/qtancy.png';
import qtancylogo from '../assets/project/qtancy-logo.png';
import soundmood from '../assets/project/soundmood.png';
import soundmoodlogo from '../assets/project/soundmood-logo.png';
import { AchivementCard, ArticleCard, BlogNotesCard, TechStackCard } from "./ui/BentoBox";

const techStack = [
 {
  id : 1,
  icon : javascript,
  text : 'Javascript',
  color : 'keyword'  
 },
 {
  id : 2,
  icon : typescript,
  text : 'Typescript',
  color : 'var' 
 },
 {
  id : 3,
  icon : kotlin,
  text : 'Kotlin',
  color : 'func' 
 },
 {
  id : 4,
  icon : aws,
  text : 'AWS',
  color : 'var' 
 },
 {
  id : 5,
  icon : gcp,
  text : 'Google Cloud',
  color : 'string' 
 },
 {
  id : 6,
  icon : git,
  text : 'Git',
  color : 'comment' 
 },
 {
  id : 7,
  icon : nodejs,
  text : 'NodeJs',
  color : 'keyword' 
 },
 {
  id : 8,
  icon : expressjs,
  text : 'ExpressJs',
  color : 'func' 
 }

] as const;

const achivement = [
 {
  id : 1,
  icon : bangkit,
  title : 'Bangkit 2024 Android Development Graduate',
  desc : 'As a participant in the Independent Study program at Bangkit Academy 2024. I focused on the Android Learning Path, where i gaining extensive expertise in mobile application development using Kotlin, Android Studio, and least Android technologies. Alongside technical skills, we also learn soft skills, english, build a foundational understanding of Artificial Intelligence (AI) and applied Machine Learning (ML) on our capstone project.',
  href : 'https://www.linkedin.com/in/wynprtm/overlay/Position/2487051179/treasury/?profileId=ACoAAEz3V2kBYdIpqBNhvLKq47-Jel_WMwkBRKc'
 },
 {
  id : 2,
  icon : codingcamp,
  title : 'Coding Camp 2025 Front-end and Back-end Development Graduate',
  desc : 'Top 10% among 3.000+ participants in Coding Camp 2025',
  href : 'https://www.linkedin.com/in/wynprtm/overlay/Position/2587202294/treasury/?profileId=ACoAAEz3V2kBYdIpqBNhvLKq47-Jel_WMwkBRKc'
 },
 {
  id : 3,
  icon : idcamp,
  title : 'IDCamp 2025 AI Backend Development',
  desc : 'Selected among 1.269 of 102.865 participant on Backend Development Path',
  href : 'https://www.linkedin.com/posts/wynprtm_tahun-2025-jadi-tahun-yang-cukup-intens-untuk-ugcPost-7419622736739659776-MhcO?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEz3V2kBYdIpqBNhvLKq47-Jel_WMwkBRKc'
 },
 {
  id : 4,
  icon : untan,
  title : 'Bachelor Of Informatic Engineering',
  desc : 'Just barely survived haha',
  href : 'https://www.linkedin.com/in/wynprtm/details/education/edit/forms/1022393445/'
 }
]

const projects = [
 {
  id : 1,
  image : qtancy,
  icon : qtancylogo,
  title : 'QTancy',
  desc : 'Qtancy is an AI-Based Web Application for Transaction Recording and Business Document Management Automation.',
  tags : [
   {
    id : 1,
    tag : 'NextJS',
    color : 'brand'
   },
   {
    id : 2,
    tag : 'Machine Learning',
    color : 'green'
   },
   {
    id : 3,
    tag : 'Finance',
    color : 'yellow'
   },
  ],
  href : 'https://github.com/QTancy'
 },
 {
  id : 2,
  image : soundmood,
  icon : soundmoodlogo,
  title : 'SoundMood',
  desc : 'SoundMood is an AI-Mobile Application that can generate playlists based on your mood.',
  tags : [
   {
    id : 1,
    tag : 'Kotlin',
    color : 'red'
   },
   {
    id : 2,
    tag : 'Machine Learning',
    color : 'green'
   },
   {
    id : 3,
    tag : 'Fun',
    color : 'yellow'
   },
  ],
  href : 'https://github.com/SoundMood'
 }
] as const;

const blogs = [
 {
  id : 1,
  slug: 'kenapa-javascript',
  tags : [
   {
    id : 1,
    tag : '#tech',
    color : 'brand'
   },
   {
    id : 2,
    tag : '#design',
    color : 'purple'
   }
  ],
  readingtime : 5,
  title : 'Kenapa Javascript?',
  desc : 'Kenapa Javascript secara vanila jadi lebih memudahkan bagi pengembangan saat ini?'
 },
 {
  id : 2,
  slug: 'hidup-membosankan',
  tags : [
   {
    id : 1,
    tag : '#life',
    color : 'yellow'
   }
  ],
  readingtime : 10,
  title : 'Hidup Membosankan',
  desc : 'Hidup membosankan terkadang menjadi sebuah tantangan tersendiri di era dimana dopamine bisa didapatkan secara mudah'
 },
 {
  id : 3,
  slug: 'revisit-monster-hunter',
  tags : [
   {
    id : 1,
    tag : '#fun',
    color : 'yellow'
   }
  ],
  readingtime : 7,
  title : 'Revisit Monster Hunter Series',
  desc : 'Seperti comfort food, series ini bikin kembali terus entah di waktu atau masa apapun, selalu menyenangkan dan menjadi fase yang ditunggu dalam hidup.'
 }
] as const;


export default function Main() {
 return(
  <main className="flex-1 w-full max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-3 h-[calc(100vh-65px)] divide-y lg:divide-y-0 lg:divide-x-1 divide-surface-border">
   {/* Introduction Section */}
   <div className="flex flex-col bg-surface-ground overflow-hidden h-full">
    <div className="pane-header">
      <div className="flex gap-2">
       <Info size={16} color="#ff5f56"/>
       <span className="font-mono font-bold">INTRODUCTION</span>
      </div>
      <div className="cursor-pointer text-content-muted hover:text-brand-400">
        <Ellipsis size={16}/>
      </div>
    </div>
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
     <div className="relative group">
      <div className="flex items-start gap-4">
       <div className="relative size-24 shrink-0 border border-surface-border overflow-hidden rounded bg-surface-panel">
        <div className="absolute inset-0 ">
         <img src={profilePic}  className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"></img>
        </div> 
       </div>
       <div>
         <h1 className="font-bold text-main mb-1 ">Wynprtm</h1>
         <p className="text-brand-400 text-[12px] font-mono mb-2">&lt;Lifetime Student /&gt;</p>
         <div className="flex gap-2">
          <a className="custom-action-button" href="/resume.pdf" download="wynprtm_resume.pdf" target="_blank" rel="noopener noreferrer">resume</a>
          <a className="custom-action-button" href="https://www.linkedin.com/in/wynprtm/" target="_blank">linkedIn</a>
          <a className="custom-action-button" href="https://github.com/wayanpratama38" target="_blank">Github</a>
        </div>
        </div>
      </div>
     </div>
     <div className="bg-surface-panel p-3 border border-surface-border rounded text-xs font-mono leading-relaxed overflow-x-auto">
      <span className="text-syntax-keyword">const</span><span className="text-syntax-func"> developer</span> = &#123;<br/>
       &nbsp;&nbsp;<span>name:</span><span className="text-syntax-string text-[11.2px]"> "I Wayan Satya Widhya Putra Pratama"</span>,<br/>
       &nbsp;&nbsp;<span>focus:</span><span className="text-syntax-string text-[11.2px]"> "Build & Maintain Apps"</span>,<br/>
       &nbsp;&nbsp;<span>status:</span><span className="text-[11.2px] text-brand-400"> "Open for Work"</span><br/>
       &#125;
     </div>
        

    <div className="h-px bg-surface-border w-full"></div>
    <div>
     <div className="section-header-wrapper">
      <CirclePile size={16}/>
      <h4 className="h4-custom">TECH STACK</h4>
     </div>
     <div className="grid grid-cols-2 gap-2">
      {techStack.map((stack)=>(
       <TechStackCard key={stack.id} icon={stack.icon} text={stack.text} color={stack.color}/>
      ))}
     </div>
    </div>
    <div className="h-px bg-surface-border w-full"></div>
    <div>
     <div className="section-header-wrapper">
      <Award size={16}/>
      <h4 className="h4-custom">ACHIEVEMENT</h4>
     </div>
     <div className="space-y-3">
      {achivement.map((achive)=>(
       <AchivementCard key={achive.id} href={achive.href} title={achive.title} desc={achive.desc} icon={achive.icon}/>
      ))}
     </div>
    </div>
    <div className="h-px bg-surface-border w-full"></div>
    </div>
   </div>
   {/* Project Section */}
   <div className="flex flex-col bg-surface-ground overflow-hidden h-full">
    <div className="pane-header">
      <div className="flex gap-2">
       <FolderOpenDot size={16} color="#0b58b6"/>
       <span className="font-mono font-bold">PROJECT</span>
      </div>
      <div className="cursor-pointer text-content-muted hover:text-brand-400">
        <ArrowUpDown size={16}/>
      </div>
    </div>
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      {projects.map((project)=>(
       <ArticleCard key={project.id} href={project.href} image={project.image} icon={project.icon} title={project.title} desc={project.desc} tags={project.tags}/>
      ))}
    <div className="h-px bg-surface-border w-full"></div>
    </div>
   </div>
   {/* Blog & Notes Section */}
   <div className="flex flex-col bg-surface-ground overflow-hidden h-full">
    <div className="pane-header">
      <div className="flex gap-2">
       <NotebookPen size={16} color="#b3d109d1"/>
       <span className="font-mono font-bold">BLOG & NOTES</span>
      </div>
      <div className="cursor-pointer text-content-muted hover:text-brand-400">
        <Search size={16}/>
      </div>
    </div>
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      {blogs.map((blog)=> (
       <Link key={blog.id} to={`/blog/${blog.slug}`}>
        <BlogNotesCard href={`/blog/${blog.slug}`} tags={blog.tags} readingtime={blog.readingtime} desc={blog.desc} title={blog.title}/>
       </Link>
      ))}
    <div className="h-px bg-surface-border w-full"></div>
    </div>
   </div>
  </main>
 )
};
