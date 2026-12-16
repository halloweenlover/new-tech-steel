import json,re,sys
from collections import Counter
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
src=Path(sys.argv[1]) if len(sys.argv)>1 else ROOT.parent/'u698971952_gry3T.sql'
out=Path(sys.argv[2]) if len(sys.argv)>2 else ROOT/'frontend-newtech-new/data/wordpressSnapshot.json'
sql=src.read_text(encoding='utf-8',errors='replace')
wanted={'wp_posts','wp_postmeta','wp_terms','wp_term_taxonomy','wp_term_relationships','wp_yoast_indexable','wp_options'}
tick=chr(96)
escmap={'0':'\0','b':'\b','n':'\n','r':'\r','t':'\t','Z':'\x1a','\\':'\\',"'":"'","\"":"\""}
def end_stmt(start):
 q=e=False
 for i in range(start,len(sql)):
  c=sql[i]
  if q:
   if e:e=False
   elif c=='\\':e=True
   elif c=="'":q=False
  elif c=="'":q=True
  elif c==';':return i+1
 return len(sql)
def parse_rows(st):
 m=re.search(r'\bVALUES\s*',st,re.I)
 if not m:return []
 s=st[m.end():];i=0;out=[]
 while i<len(s):
  while i<len(s) and s[i] in ' \r\n\t,':i+=1
  if i>=len(s) or s[i]==';':break
  if s[i]!='(':i+=1;continue
  i+=1;row=[];v=[];q=e=False
  while i<len(s):
   c=s[i]
   if q:
    if e:v.append(escmap.get(c,c));e=False
    elif c=='\\':e=True
    elif c=="'":
     if i+1<len(s) and s[i+1]=="'":v.append("'");i+=1
     else:q=False
    else:v.append(c)
   elif c=="'":q=True
   elif c==',':row.append(''.join(v).strip());v=[]
   elif c==')':row.append(''.join(v).strip());out.append(row);i+=1;break
   else:v.append(c)
   i+=1
 return out
tables={}
for name in wanted:
 cm=re.search('CREATE TABLE '+tick+re.escape(name)+tick+r'\s*\((.*?)\)\s*ENGINE=',sql,re.S|re.I)
 if not cm:continue
 cols=re.findall(r'^\s*'+tick+r'([^'+tick+r']+)'+tick+r'\s+',cm.group(1),re.M);rows=[]
 for m in re.finditer('INSERT INTO '+tick+re.escape(name)+tick+r'\s+VALUES',sql,re.I):
  rows.extend(parse_rows(sql[m.start():end_stmt(m.start())]))
 tables[name]=[dict(zip(cols,row)) for row in rows]
posts=tables.get('wp_posts',[]);meta={};old_slugs={}
for r in tables.get('wp_postmeta',[]):
 meta.setdefault(r['post_id'],{})[r['meta_key']]=r.get('meta_value') or ''
 if r['meta_key']=='_wp_old_slug' and r['meta_value']:
  old_slugs.setdefault(r['post_id'],[]).append(r['meta_value'])
terms={r['term_id']:r for r in tables.get('wp_terms',[])};tax={r['term_taxonomy_id']:r for r in tables.get('wp_term_taxonomy',[])};by_post={}
for rel in tables.get('wp_term_relationships',[]):
 t=tax.get(rel['term_taxonomy_id']);term=terms.get(t['term_id']) if t else None
 if t and term:by_post.setdefault(rel['object_id'],[]).append({'id':term['term_id'],'name':term['name'],'slug':term['slug'],'taxonomy':t['taxonomy'],'description':t.get('description') or ''})
seo={r.get('object_id'):r for r in tables.get('wp_yoast_indexable',[]) if r.get('object_type')=='post'}
atts={p['ID']:p for p in posts if p.get('post_type')=='attachment'}
def first_img(html):
 m=re.search(r'<img\b[^>]*\bsrc=["\']([^"\']+)',html or '',re.I);return m.group(1) if m else ''
records=[]
for p in posts:
 if p.get('post_status')!='publish' or p.get('post_type') in {'attachment','revision','nav_menu_item','oembed_cache'}:continue
 m=meta.get(p['ID'],{});tid=m.get('_thumbnail_id');att=atts.get(tid,{}) if tid else {};am=meta.get(tid,{}) if tid else {};si=seo.get(p['ID'],{})
 records.append({'id':p['ID'],'type':p['post_type'],'status':p['post_status'],'slug':p.get('post_name') or '','title':p.get('post_title') or '',
 'content':p.get('post_content') or '','excerpt':p.get('post_excerpt') or '','date':p.get('post_date') or '','modified':p.get('post_modified') or '',
 'url':si.get('permalink') or p.get('guid') or '','guid':p.get('guid') or '','parent':p.get('post_parent') or '0',
 'featuredImage':att.get('guid') or first_img(p.get('post_content')),'featuredImageAlt':am.get('_wp_attachment_image_alt') or '',
 'oldSlugs':old_slugs.get(p['ID'],[]),'meta':m,'terms':by_post.get(p['ID'],[]),'seo':si})
media=[]
for a in atts.values():
 m=meta.get(a['ID'],{})
 media.append({'id':a['ID'],'title':a.get('post_title') or '','url':a.get('guid') or '','file':m.get('_wp_attached_file') or '',
 'alt':m.get('_wp_attachment_image_alt') or '','caption':a.get('post_excerpt') or '','description':a.get('post_content') or '','mimeType':a.get('post_mime_type') or ''})
options={r['option_name']:r.get('option_value') or '' for r in tables.get('wp_options',[]) if r.get('option_name') in {'home','siteurl','blogname','permalink_structure'}}
snap={'source':src.name,'site':options.get('home') or options.get('siteurl') or '','siteName':options.get('blogname') or '',
 'permalinkStructure':options.get('permalink_structure') or '/%postname%/','records':records,'attachments':media,
 'taxonomies':[{'id':r['term_taxonomy_id'],'termId':r['term_id'],'name':terms[r['term_id']]['name'],'slug':terms[r['term_id']]['slug'],'taxonomy':r['taxonomy'],'description':r.get('description') or '','parent':r.get('parent') or '0'} for r in tables.get('wp_term_taxonomy',[])]}
out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(snap,ensure_ascii=False),encoding='utf-8')
print('tables:',{k:len(v) for k,v in tables.items()})
print('records:',len(records),dict(Counter(r['type'] for r in records)),'attachments:',len(media),'Yoast indexables:',len(seo))
print('site:',snap['site'],'permalink:',snap['permalinkStructure'],'bytes:',out.stat().st_size)

