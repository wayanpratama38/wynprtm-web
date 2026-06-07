interface TechStackProps {
 text : string;
 icon : string;
 color : colorVariant;
}

interface AchivementCardProps {
 title : string;
 desc : string;
 icon : string;
 href : string;
}


interface TagsProps {
 tag : string;
 color : chipVariant;
}

interface ArticleCardProps { 
 image : string;
 icon : string;
 title : string;
 desc : string;
 tags : readonly TagsProps[];
 href : string;
}

// tags,readingtime,title,desc
interface BlogNotesProps { 
 tags : readonly TagsProps[];
 readingtime : number;
 title : string;
 desc : string;
 href?: string;
}

type colorVariant = 'keyword' | 'var' | 'func' | 'string' | 'comment';
type chipVariant = 'brand' | 'green' | 'yellow' | 'red' | 'purple';

const TechStackCard = ({text,icon,color} : TechStackProps)  => {
 const colorMap : Record<colorVariant, string> = {
  keyword : 'hover:border-syntax-keyword/50',
  var : 'hover:border-syntax-var/50',
  func : 'hover:border-syntax-func/50',
  string : 'hover:border-syntax-string/50',
  comment : 'hover:border-syntax-comment/50'  
 }

 const colorClass = colorMap[color];
 return (
  <div className={`flex items-center gap-2 bg-surface-panel p-2 border border-surface-border ${colorClass} transition-colors`}>
    <img src={icon} className="h-3"/>
    <span className="text-xs font-mono">{text}</span>
  </div>
 )
}


const AchivementCard = ({title,desc,icon,href} : AchivementCardProps) => {
 return (
  <a href={href} target="_blank" >
  <div className="border border-surface-border p-3 hover:bg-surface-panel/40 transition-all flex gap-3 group items-center">
   <img src={icon} className="h-4"/>
   <div className="flex-1 min-w-0">
    <h4 className="h4-custom text-white text-s">{title}</h4>
    <p className="text-[10px] text-content-muted truncate font-mono">{desc}</p>
   </div>
  </div>
  </a>
 )
}

const TagChip = ({tag,color} : TagsProps) => {
 const colorMap = {
  brand : "text-brand-400",
  green : 'text-chip-green-text',
  yellow : 'text-chip-yellow-text',
  red : 'text-chip-red-text',
  purple : 'text-chip-purple-text'
 }

 return(
  <span className={`code-tag-chip border border-surface-border ${colorMap[color]}`}>{tag}</span>
 )
}


const ArticleCard = ({image,icon,title,desc, tags, href} : ArticleCardProps) => {
 return(
  <article  className="group border border-surface-border p-0 hover:border-brand-400/50 transition-color bg-surface-panel/20 cursor-pointer overflow-hidden">
   <a href={href} target="_blank">
   <img src={image} className="w-full object-fit border-b border-surface-border grayscale group-hover:grayscale-0 transition-all "/>
   <div className="p-4">
    <div className="flex items-center gap-2 font-bold text-sm mb-1 text-func">
      <img src={icon} className="h-5"/>
      <h4 className="text-syntax-string">./{title}</h4>
    </div>
    <p className="text-xs text-content-base mb-3 leading-relaxed">{desc}</p>
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag,index)=>(
       <TagChip key={`${tag.tag}-${index}`} tag={tag.tag} color={tag.color} />
      ))}
    </div>
   </div>
   </a>
  </article>
 )
}

const BlogNotesCard = ({tags,readingtime,title,desc,href} : BlogNotesProps) => {
 const content = (
  <>
   <div className="flex justify-between items-start mb-2">
    <div className="flex gap-1">
     {tags.map((tag,index)=>(
      <TagChip key={`${tag.tag}-${index}`} tag={tag.tag} color={tag.color} />
     ))}
    </div>
    <span className="code-tag-chip text-content-muted font-mono">{readingtime}min read</span>
   </div>
   <h4 className="font-bold text-sm text-content-base mb-1 group-hover:text-brand-400 transition-colors">{title}</h4>
   <p className="text-xs text-content-muted line-clamp-3 leading-relaxed">{desc}</p>
  </>
 );

 if (href) {
  return (
   <a href={href} className="block border border-surface-border p-4 hover:border-l-brand-400 hover:border-l-[3px] transition-all bg-surface-panel/10 group cursor-pointer">
    {content}
   </a>
  );
 }

 return (
  <div className="border border-surface-border p-4 hover:border-l-brand-400 hover:border-l-[3px] transition-all bg-surface-panel/10 group cursor-pointer">
   {content}
  </div>
 );
}


export { TechStackCard, AchivementCard, ArticleCard, BlogNotesCard }